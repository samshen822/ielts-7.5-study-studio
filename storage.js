'use strict';
/*
 * IELTS 7.5 Study Studio v0.5.0 — local persistence layer (author: @Sam).
 * IndexedDB is the primary store; localStorage holds ONE synchronous cache
 * copy (CACHE_KEY) as fallback / migration source for pre-v0.1 data.
 * Legacy split mirrors are read for migration but no longer written, so a
 * large state is not duplicated several times against the ~5MB quota.
 * No network access.
 * Product ideas (overview stats, record filters, heatmap/trend, wrong-answer
 * analysis, backup/restore, goals) were inspired by gtiipoi/ielts-practice;
 * no code, question sources, word lists or assets were copied from it.
 */
(function (global) {
  const APP_ID = 'ielts-7.5-study-studio';
  const APP_VERSION = '0.5.0';
  const SCHEMA_VERSION = 1;
  const DB_NAME = 'ielts-7.5-study-studio';
  const DB_VERSION = 1;
  const STORE_NAME = 'kv';
  const STATE_KEY = 'state-v1';
  const CACHE_KEY = 'ielts-study-studio-v0.1-state';
  // v0.3 vocab-module mirror. Kept separate from LEGACY_KEYS.vocab, which
  // remains the pre-v0.1 personal vocabDeck array for older builds.
  const VOCAB_STATE_KEY = 'ielts-vocab-state-v1';
  // vocab.js keeps its own safety-net mirror under this key. It is a second
  // copy of state.vocab, so import/replace MUST clear it (see
  // clearVocabMirrors / store.importBackup) or the vocab module resurrects
  // pre-import cards by preferring the richer mirror on remount.
  const VOCAB_MIRROR_KEY = 'ielts-vocab-v030-v1';
  const VOCAB_MIRROR_KEYS = [VOCAB_STATE_KEY, VOCAB_MIRROR_KEY];
  // Tiny cross-tab signal key: writing it fires a `storage` event in other
  // tabs even when the full cache write failed on quota.
  const SIGNAL_KEY = 'ielts-study-studio-signal-v1';
  const CHANNEL_NAME = 'ielts-7.5-study-studio-storage';
  const REMOUNT_EVENT = 'ielts-storage-remount';
  const LOCAL_QUOTA_LIMIT_BYTES = 5 * 1024 * 1024;
  const QUOTA_WARN_RATIO = 0.8;
  const LEGACY_KEYS = {
    main: 'ielts-prep-studio-v1',
    review: 'ielts-review-queue-v1',
    vocab: 'ielts-vocab-deck-v1',
    cambridge: 'ielts-cambridge-companion-v1',
    writingDrafts: 'ielts-writing-drafts-v1',
    writingTrack: 'ielts-writing-track-v1'
  };
  const SKILLS = ['reading', 'listening', 'writing', 'speaking', 'foundation'];

  const isObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
  const arr = (v) => (Array.isArray(v) ? v : []);
  const str = (v, fallback = '') => (typeof v === 'string' ? v : fallback);
  const num = (v, fallback = 0) => (Number.isFinite(Number(v)) ? Number(v) : fallback);
  const clone = (v) => JSON.parse(JSON.stringify(v));

  /*
   * v0.3 vocab module state:
   *   cards:  { [wordId]: { status, fav, hard, wrong, due, interval, last,
   *                         seen, correct } }
   *           status: 'new' | 'learning' | 'review' | 'mastered';
   *           fav/hard booleans; wrong/seen/correct counts; interval in
   *           days; due/last keep their time of day (ISO datetime), a
   *           date-only value stays date-only, '' when unset.
   *   daily:  { 'YYYY-MM-DD': { new, review, correct, wrong } } counts.
   *   streak / lastStudyDate: consecutive study days and its last date.
   *   updatedAt: ISO datetime of the last vocab change ('' when unknown);
   *           preserved verbatim so mirror/host freshness checks work.
   *   settings.newPerDay: daily new-word target (default 22, range 0-200;
   *           0 means review-only).
   * normalizeVocab whitelists and repairs every field, so old states and
   * backups without vocab (or with corrupted vocab) load safely.
   */
  const VOCAB_STATUSES = ['new', 'learning', 'review', 'mastered'];
  const VOCAB_DEFAULT_NEW_PER_DAY = 22;
  const DANGEROUS_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

  function emptyVocab() {
    return { cards: {}, daily: {}, streak: 0, lastStudyDate: '', settings: { newPerDay: VOCAB_DEFAULT_NEW_PER_DAY }, updatedAt: '', seeds: [] };
  }
  // Strict integer field: numeric strings coerce, but booleans/null/objects
  // (which Number() would turn into 1/0) fall back instead.
  function intField(v, fallback, min, max) {
    if (typeof v !== 'number' && typeof v !== 'string') return fallback;
    if (typeof v === 'string' && v.trim() === '') return fallback;
    const n = Number(v);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, Math.round(n)));
  }
  // Accepts 'YYYY-MM-DD', an ISO datetime (date part kept), or epoch ms.
  // Returns '' for anything else, including impossible dates (2026-02-30).
  function dateField(v) {
    if (typeof v === 'number' && Number.isFinite(v) && v > 0) return dateKey(new Date(v));
    if (typeof v !== 'string') return '';
    const m = /^(\d{4})-(\d{2})-(\d{2})(?:[T ].*)?$/.exec(v.trim());
    if (!m) return '';
    const y = Number(m[1]); const mo = Number(m[2]); const d = Number(m[3]);
    const dt = new Date(y, mo - 1, d);
    if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return '';
    return `${m[1]}-${m[2]}-${m[3]}`;
  }
  // Like dateField but preserves the time of day: an ISO datetime stays a
  // full ISO datetime (due times must not collapse to midnight), a
  // date-only value stays date-only, epoch ms becomes ISO.
  function dateTimeField(v) {
    if (typeof v === 'number' && Number.isFinite(v) && v > 0) return new Date(v).toISOString();
    if (typeof v !== 'string') return '';
    const text = v.trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return dateField(text);
    if (!/^\d{4}-\d{2}-\d{2}[T ]/.test(text) || !dateField(text)) return '';
    const t = new Date(text).getTime();
    return Number.isFinite(t) ? new Date(t).toISOString() : '';
  }
  function normalizeVocabCard(raw) {
    if (!isObj(raw)) return null;
    const correct = intField(raw.correct, 0, 0, 100000);
    const wrong = intField(raw.wrong, 0, 0, 100000);
    // seen covers every answered exposure, so it can never be below
    // correct + wrong; repair upward rather than dropping answer counts.
    const seen = Math.max(intField(raw.seen, 0, 0, 100000), correct + wrong);
    return {
      status: VOCAB_STATUSES.includes(raw.status) ? raw.status : (seen > 0 ? 'learning' : 'new'),
      fav: raw.fav === true,
      hard: raw.hard === true,
      wrong,
      due: dateTimeField(raw.due),
      interval: intField(raw.interval, 0, 0, 365),
      last: dateTimeField(raw.last),
      seen,
      correct
    };
  }
  function normalizeVocabDaily(raw) {
    const daily = {};
    if (!isObj(raw)) return daily;
    // Keep the most recent ~2 years of day counts; keys sort chronologically.
    for (const key of Object.keys(raw).sort().slice(-730)) {
      const date = dateField(key);
      if (!date || date !== key) continue;
      const entry = raw[key];
      if (typeof entry === 'number' || typeof entry === 'string') {
        // Shorthand: a bare number counts as that day's new words.
        daily[date] = { new: intField(entry, 0, 0, 10000), review: 0, correct: 0, wrong: 0 };
      } else if (isObj(entry)) {
        daily[date] = {
          new: intField(entry.new, 0, 0, 10000),
          review: intField(entry.review, 0, 0, 10000),
          correct: intField(entry.correct, 0, 0, 10000),
          wrong: intField(entry.wrong, 0, 0, 10000)
        };
      }
    }
    return daily;
  }
  // Wrong-answer vocabulary seeds (v0.5.0): words extracted from missed
  // questions, consumed by vocab.js once the lexicon shards load. Kept
  // in unified state so they survive reloads and ride along in backups.
  function normalizeVocabSeeds(raw) {
    const seeds = [];
    const seen = new Set();
    for (const entry of arr(raw)) {
      if (!isObj(entry)) continue;
      const word = str(entry.word).trim().toLowerCase().slice(0, 80);
      if (!word || /[^a-z'\- ]/.test(word)) continue;
      const sourceId = str(entry.sourceId).slice(0, 80);
      const key = `${word}|${sourceId}`;
      if (seen.has(key)) continue;
      seen.add(key);
      seeds.push({
        word,
        topic: str(entry.topic).slice(0, 40),
        sourceId,
        addedAt: dateTimeField(entry.addedAt) || ''
      });
      if (seeds.length >= 200) break;
    }
    return seeds;
  }
  function normalizeVocab(raw) {
    const vocab = emptyVocab();
    if (!isObj(raw)) return vocab;
    // cards is a map by word id; an array of cards (id/word keyed) is also
    // accepted so hand-edited or early-draft data still loads.
    const entries = Array.isArray(raw.cards)
      ? raw.cards.map((c, i) => [isObj(c) ? str(c.id) || str(c.word) || String(i) : String(i), c])
      : (isObj(raw.cards) ? Object.entries(raw.cards) : []);
    for (const [key, value] of entries) {
      const id = str(key).trim();
      if (!id || DANGEROUS_KEYS.has(id)) continue;
      const card = normalizeVocabCard(value);
      if (card) vocab.cards[id] = card;
    }
    vocab.daily = normalizeVocabDaily(raw.daily);
    vocab.streak = intField(raw.streak, 0, 0, 10000);
    vocab.lastStudyDate = dateField(raw.lastStudyDate);
    const settings = isObj(raw.settings) ? raw.settings : {};
    vocab.settings = { newPerDay: intField(settings.newPerDay, VOCAB_DEFAULT_NEW_PER_DAY, 0, 200) };
    vocab.updatedAt = dateTimeField(raw.updatedAt);
    vocab.seeds = normalizeVocabSeeds(raw.seeds);
    return vocab;
  }

  function emptyState(now) {
    const at = now || new Date().toISOString();
    return {
      schemaVersion: SCHEMA_VERSION,
      plan: { selectedMonth: 1, plan: [], doneDays: [] },
      sessions: [],
      attempts: [],
      reviewQueue: [],
      vocabDeck: [],
      vocab: emptyVocab(),
      cambridge: { book: '', test: '', section: 'full', answers: Array(40).fill(''), key: '', result: '', review: [] },
      writing: { track: 'academic', view: 'task2', drafts: {} },
      position: { skill: 'reading', indexes: { reading: 0, listening: 0, writing: 0, speaking: 0, foundation: 0 }, listenView: 'quick', listenType: 'choice' },
      path: { currentWeek: 1, doneTasks: {}, diagnostic: null, setSession: null, dailyQueue: null },
      goals: { weeklyMinutes: 300, targetBand: 7.5 },
      reminders: { enabled: true, dailyTime: '20:00', wrongDue: true, streak: true, weeklyGoal: true, notifications: false, lastNotified: {} },
      meta: { createdAt: at, updatedAt: at, lastSavedAt: null, migratedFrom: null, revision: 0 }
    };
  }

  function normalizeAttempt(a) {
    if (!isObj(a)) return null;
    const total = Math.max(0, Math.round(num(a.total, 1)));
    const correct = Math.min(total, Math.max(0, Math.round(num(a.correct, a.correct === true ? 1 : 0))));
    return {
      id: str(a.id) || `a-${str(a.at) || Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      at: str(a.at) || new Date().toISOString(),
      date: str(a.date) || str(a.at).slice(0, 10),
      skill: SKILLS.includes(a.skill) ? a.skill : 'reading',
      kind: str(a.kind, 'practice'),
      title: str(a.title),
      correct,
      total,
      startedAt: str(a.startedAt) || null,
      endedAt: str(a.endedAt) || str(a.at) || null,
      durationSec: Math.max(0, Math.round(num(a.durationSec, 0))),
      questionId: str(a.questionId), questionType: str(a.questionType), topic: str(a.topic),
      set: Math.max(0, Math.round(num(a.set, 0))), group: str(a.group)
    };
  }


  function normalizeSession(x) {
    if (!isObj(x)) return null;
    const startedAt = str(x.startedAt) || null;
    const endedAt = str(x.endedAt) || str(x.at) || null;
    let durationSec = Math.max(0, Math.round(num(x.durationSec, 0)));
    if (!durationSec && startedAt && endedAt) durationSec = Math.max(0, Math.round((new Date(endedAt) - new Date(startedAt)) / 1000) || 0);
    const minutes = Math.min(600, Math.max(0, num(x.minutes, durationSec ? Math.ceil(durationSec / 60) : 0)));
    return { ...x, id: str(x.id) || `s-${endedAt || Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      date: str(x.date) || (endedAt || startedAt || '').slice(0, 10), skill: SKILLS.includes(x.skill) ? x.skill : 'reading',
      minutes, durationSec, startedAt, endedAt, question: str(x.question), note: str(x.note), kind: str(x.kind, 'practice') };
  }
  const REVIEW_INTERVALS = [1, 3, 7, 14, 30];
  function normalizeReview(r, now) {
    if (!isObj(r)) return null;
    const at = now ? new Date(now) : new Date();
    const first = str(r.firstWrongAt) || str(r.addedAt) || at.toISOString();
    const last = str(r.lastWrongAt) || first;
    const errorCount = Math.max(1, Math.round(num(r.errorCount, 1)));
    const level = Math.min(REVIEW_INTERVALS.length, Math.max(0, Math.round(num(r.reviewLevel, 0))));
    const mastered = r.mastered === true || r.status === 'mastered';
    const reviewed = mastered || r.reviewed === true || r.status === 'reviewed';
    let next = str(r.nextReviewAt) || null;
    if (!next && !mastered) next = new Date(new Date(last).getTime() + REVIEW_INTERVALS[Math.min(level, REVIEW_INTERVALS.length - 1)] * 86400000).toISOString();
    return { ...r, id: str(r.id) || `r-${first}-${Math.random().toString(36).slice(2, 7)}`,
      title: str(r.title, '未命名错题'), note: str(r.note), reason: str(r.reason) || str(r.note),
      skill: SKILLS.includes(r.skill) ? r.skill : null, questionTitle: str(r.questionTitle) || str(r.title),
      myAnswer: str(r.myAnswer), correctAnswer: str(r.correctAnswer), errorCount,
      firstWrongAt: first, lastWrongAt: last, addedAt: str(r.addedAt) || first,
      nextReviewAt: mastered ? null : next, reviewLevel: level,
      priority: Math.max(errorCount, Math.round(num(r.priority, errorCount))),
      reviewed, mastered, status: mastered ? 'mastered' : (reviewed ? 'reviewed' : 'pending'),
      lastReviewedAt: str(r.lastReviewedAt) || null,
      redo: isObj(r.redo) ? r.redo : null };
  }
  function sortReview(queue) {
    const now = Date.now();
    return [...queue].sort((a, b) => {
      const rank = (x) => x.mastered ? 3 : ((x.nextReviewAt && new Date(x.nextReviewAt).getTime() <= now) ? 0 : (x.reviewed ? 2 : 1));
      return rank(a) - rank(b) || (b.priority || 0) - (a.priority || 0) || String(b.lastWrongAt || '').localeCompare(String(a.lastWrongAt || ''));
    });
  }
  function recordWrong(queue, item, now) {
    const at = (now ? new Date(now) : new Date()).toISOString();
    const list = arr(queue).map((r) => normalizeReview(r, at)).filter(Boolean);
    const key = str(item.id) || `${item.skill || ''}:${item.questionTitle || item.title || ''}`;
    const existing = list.find((r) => r.id === key || (item.skill && r.skill === item.skill && r.questionTitle === (item.questionTitle || item.title)));
    if (existing) {
      existing.errorCount += 1; existing.priority = existing.errorCount;
      existing.lastWrongAt = at; existing.myAnswer = str(item.myAnswer) || existing.myAnswer;
      existing.correctAnswer = str(item.correctAnswer) || existing.correctAnswer;
      existing.reason = str(item.reason) || str(item.note) || existing.reason; existing.note = existing.reason;
      existing.reviewLevel = 0; existing.reviewed = false; existing.mastered = false; existing.status = 'pending';
      existing.lastReviewedAt = null; // new wrong answer: fresh SRS cycle
      existing.nextReviewAt = new Date(new Date(at).getTime() + 86400000).toISOString();
      if (item.redo) existing.redo = item.redo;
    } else {
      list.unshift(normalizeReview({ ...item, id: key, errorCount: 1, priority: 1, firstWrongAt: at, lastWrongAt: at,
        nextReviewAt: new Date(new Date(at).getTime() + 86400000).toISOString(), reviewed: false, mastered: false }, at));
    }
    return sortReview(list).slice(0, 500);
  }
  function markReview(queue, id, action, now) {
    const at = now ? new Date(now) : new Date();
    const list = arr(queue).map((r) => normalizeReview(r, at)).filter(Boolean);
    const item = list.find((r) => r.id === id);
    if (!item) return sortReview(list);
    if (action === 'mastered') { item.mastered = true; item.reviewed = true; item.status = 'mastered'; item.nextReviewAt = null; }
    else if (action === 'reopen') { item.mastered = false; item.reviewed = false; item.status = 'pending'; item.reviewLevel = 0; item.nextReviewAt = at.toISOString(); }
    else { // reviewed: advance 1 -> 3 -> 7 -> 14 -> 30 days, then mastered
      // Anti double-click / same-day farming: one advance per calendar
      // day. Repeat clicks today (or on an already-mastered item) are a
      // no-op, so mashing 已复习 cannot walk the ladder to mastered.
      // Due times keep their time of day; nothing is truncated to a date.
      if (item.mastered) return sortReview(list);
      if (item.lastReviewedAt && dateKey(new Date(item.lastReviewedAt)) === dateKey(at)) return sortReview(list);
      if (item.reviewLevel >= REVIEW_INTERVALS.length - 1) { item.mastered = true; item.reviewed = true; item.status = 'mastered'; item.nextReviewAt = null; }
      else { item.reviewLevel += 1; item.reviewed = true; item.status = 'reviewed'; item.nextReviewAt = new Date(at.getTime() + REVIEW_INTERVALS[item.reviewLevel] * 86400000).toISOString(); }
    }
    if (action === 'reopen') item.lastReviewedAt = null;
    else item.lastReviewedAt = at.toISOString();
    return sortReview(list);
  }
  // Correct-answer write-off (答对销账): answering a queued question
  // correctly advances it one SRS step exactly like 已复习 (same same-day
  // guard), reaching mastered at the top of the ladder instead of being
  // deleted outright after a single correct answer.
  function resolveReview(queue, id, now) {
    return markReview(queue, id, 'reviewed', now);
  }
  function dueReviews(queue, now) {
    const t = (now ? new Date(now) : new Date()).getTime();
    return sortReview(arr(queue).map((r) => normalizeReview(r, t)).filter(Boolean))
      .filter((r) => !r.mastered && r.nextReviewAt && new Date(r.nextReviewAt).getTime() <= t);
  }
  function normalizeReminders(raw) {
    const r = isObj(raw) ? raw : {};
    const time = /^\d{2}:\d{2}$/.test(str(r.dailyTime)) ? r.dailyTime : '20:00';
    return { enabled: r.enabled !== false, dailyTime: time, wrongDue: r.wrongDue !== false,
      streak: r.streak !== false, weeklyGoal: r.weeklyGoal !== false,
      notifications: r.notifications === true, lastNotified: isObj(r.lastNotified) ? r.lastNotified : {} };
  }
  function buildReminders(state, now) {
    const s = normalizeState(state);
    const at = now ? new Date(now) : new Date();
    const today = dateKey(at);
    if (!s.reminders.enabled) return [];
    const out = [];
    const practicedToday = s.sessions.some((x) => x.date === today);
    const [hh, mm] = s.reminders.dailyTime.split(':').map(Number);
    if (!practicedToday && at.getHours() * 60 + at.getMinutes() >= hh * 60 + mm) {
      out.push({ id: 'daily', level: 'info', title: '今日练习提醒', body: `已到 ${s.reminders.dailyTime}，今天还没记录练习。`, action: 'practice' });
    }
    if (s.reminders.wrongDue) {
      const due = dueReviews(s.reviewQueue, at);
      if (due.length) out.push({ id: 'wrong-due', level: 'danger', title: '错题到期复习', body: `${due.length} 道错题已到期，优先复习：${due[0].title}（错 ${due[0].errorCount} 次）。`, action: 'review', count: due.length });
    }
    if (s.reminders.streak && !practicedToday) {
      const dates = new Set(s.sessions.map((x) => x.date));
      const yesterday = dateKey(new Date(at.getFullYear(), at.getMonth(), at.getDate() - 1));
      if (dates.has(yesterday)) out.push({ id: 'streak', level: 'warn', title: '连续学习别断', body: '昨天已练习，今天还没记录，完成一次练习保住连续天数。', action: 'practice' });
    }
    if (s.reminders.weeklyGoal) {
      const stats = computeStats(s, at);
      if (stats.weekMinutes < stats.weeklyGoal) out.push({ id: 'weekly-goal', level: 'info', title: '本周目标未达', body: `近 7 天 ${stats.weekMinutes}/${stats.weeklyGoal} 分钟，还差 ${stats.weeklyGoal - stats.weekMinutes} 分钟。`, action: 'practice' });
    }
    return out;
  }

  // Daily queue (v0.5.0): today's assembled task list with per-item
  // status, so a queue run survives reloads and resumes where it stopped.
  function normalizeDailyQueue(raw) {
    if (!isObj(raw) || !Array.isArray(raw.items)) return null;
    const items = [];
    const seen = new Set();
    for (const entry of raw.items) {
      if (!isObj(entry)) continue;
      const id = str(entry.id).slice(0, 80);
      if (!id || seen.has(id)) continue;
      seen.add(id);
      items.push({
        id,
        kind: entry.kind === 'vocab' ? 'vocab' : 'question',
        source: ['review', 'plan', 'weak', 'new', 'vocab'].includes(entry.source) ? entry.source : 'new',
        reason: str(entry.reason).slice(0, 160),
        skill: str(entry.skill).slice(0, 40),
        type: str(entry.type).slice(0, 80),
        topic: str(entry.topic).slice(0, 80),
        title: str(entry.title).slice(0, 200),
        status: ['pending', 'done', 'skipped'].includes(entry.status) ? entry.status : 'pending'
      });
      if (items.length >= 40) break;
    }
    if (!items.length) return null;
    const composition = isObj(raw.composition) ? raw.composition : {};
    return {
      date: dateField(raw.date),
      dayId: str(raw.dayId).slice(0, 80),
      week: Math.min(52, Math.max(1, Math.round(num(raw.week, 1)) || 1)),
      items,
      composition: Object.fromEntries(['review', 'plan', 'weak', 'new', 'vocab']
        .map((k) => [k, Math.max(0, Math.round(num(composition[k], 0)))])),
      overflowDue: Math.max(0, Math.round(num(raw.overflowDue, 0))),
      createdAt: dateTimeField(raw.createdAt) || '',
      completedAt: dateTimeField(raw.completedAt) || ''
    };
  }

  // Accepts the v0.1 unified shape, a legacy backup export, or a legacy
  // localStorage key map. Always returns a complete, safe state object.
  function normalizeState(raw, now) {
    const base = emptyState(now);
    if (!isObj(raw)) return base;
    const src = isObj(raw.data) && raw.app ? raw.data : raw; // backup envelope
    const legacyMain = isObj(src[LEGACY_KEYS.main]) ? src[LEGACY_KEYS.main] : null;
    const planSrc = isObj(src.plan) && !Array.isArray(src.plan) ? src.plan : null;
    const main = legacyMain || src;
    const selectedMonth = num(planSrc ? planSrc.selectedMonth : main.selectedMonth, 1);
    base.plan = {
      selectedMonth: Math.min(12, Math.max(1, Math.round(selectedMonth) || 1)),
      plan: arr(planSrc ? planSrc.plan : main.plan),
      doneDays: arr(planSrc ? planSrc.doneDays : main.doneDays).filter((d) => Number.isInteger(d) && d >= 0 && d <= 6)
    };
    base.sessions = arr(main.sessions).map(normalizeSession).filter(Boolean);
    base.attempts = arr(src.attempts).map(normalizeAttempt).filter(Boolean);
    base.reviewQueue = sortReview(arr(src.reviewQueue !== undefined ? src.reviewQueue : src[LEGACY_KEYS.review]).map((r) => normalizeReview(r)).filter(Boolean));
    base.vocabDeck = arr(src.vocabDeck !== undefined ? src.vocabDeck : src[LEGACY_KEYS.vocab]).filter(isObj);
    // Old states/backups have no vocab: normalizeVocab supplies defaults.
    // The localStorage mirror map carries it under VOCAB_STATE_KEY (or the
    // vocab module's own VOCAB_MIRROR_KEY) instead.
    base.vocab = normalizeVocab(src.vocab !== undefined ? src.vocab
      : (src[VOCAB_STATE_KEY] !== undefined ? src[VOCAB_STATE_KEY] : src[VOCAB_MIRROR_KEY]));
    const cam = isObj(src.cambridge) ? src.cambridge : (isObj(src[LEGACY_KEYS.cambridge]) ? src[LEGACY_KEYS.cambridge] : {});
    base.cambridge = {
      book: str(cam.book), test: str(cam.test),
      section: ['full', '1', '2', '3', '4'].includes(String(cam.section)) ? String(cam.section) : 'full',
      answers: Array.from({ length: 40 }, (_, i) => str(arr(cam.answers)[i])),
      key: str(cam.key), result: str(cam.result), review: arr(cam.review).map((v) => str(v))
    };
    const writing = isObj(src.writing) ? src.writing : {};
    const drafts = isObj(writing.drafts) ? writing.drafts
      : (isObj(src[LEGACY_KEYS.writingDrafts]) ? src[LEGACY_KEYS.writingDrafts] : {});
    const trackRaw = writing.track || src[LEGACY_KEYS.writingTrack];
    base.writing = {
      track: trackRaw === 'general' ? 'general' : 'academic',
      view: str(writing.view, 'task2') || 'task2',
      drafts: Object.fromEntries(Object.entries(drafts).filter(([, v]) => typeof v === 'string'))
    };
    const pos = isObj(src.position) ? src.position : {};
    const indexes = isObj(pos.indexes) ? pos.indexes : {};
    base.position = {
      skill: SKILLS.includes(pos.skill) ? pos.skill : 'reading',
      indexes: Object.fromEntries(SKILLS.map((k) => [k, Math.max(0, Math.round(num(indexes[k], 0)))])),
      listenView: ['quick', 'types', 'cambridge'].includes(pos.listenView) ? pos.listenView : 'quick',
      listenType: ['choice','matching','notes','form','map','flow','summary'].includes(pos.listenType) ? pos.listenType : 'choice'
    };
    const pathRaw = isObj(src.path) ? src.path : {};
    base.path = {
      currentWeek: Math.min(52, Math.max(1, Math.round(num(pathRaw.currentWeek, 1)) || 1)),
      doneTasks: isObj(pathRaw.doneTasks) ? Object.fromEntries(Object.entries(pathRaw.doneTasks).filter(([, v]) => v === true)) : {},
      diagnostic: isObj(pathRaw.diagnostic) ? pathRaw.diagnostic : null,
      setSession: isObj(pathRaw.setSession) ? pathRaw.setSession : null,
      dailyQueue: normalizeDailyQueue(pathRaw.dailyQueue)
    };
    const goals = isObj(src.goals) ? src.goals : {};
    base.goals = {
      weeklyMinutes: Math.min(10080, Math.max(10, Math.round(num(goals.weeklyMinutes, 300)) || 300)),
      targetBand: Math.min(9, Math.max(0, num(goals.targetBand, 7.5)))
    };
    base.reminders = normalizeReminders(src.reminders);
    const meta = isObj(src.meta) ? src.meta : {};
    base.meta = {
      createdAt: str(meta.createdAt) || base.meta.createdAt,
      updatedAt: str(meta.updatedAt) || base.meta.updatedAt,
      lastSavedAt: str(meta.lastSavedAt) || null,
      migratedFrom: str(meta.migratedFrom) || null,
      // Monotonic save counter: a persist carrying an older revision than
      // the store has already seen is stale and must not overwrite newer.
      revision: intField(meta.revision, 0, 0, 1000000000)
    };
    return base;
  }

  function hasLegacyData(raw) {
    if (!isObj(raw)) return false;
    return [...Object.values(LEGACY_KEYS), ...VOCAB_MIRROR_KEYS]
      .some((k) => raw[k] !== undefined && raw[k] !== null && raw[k] !== '');
  }

  function readLegacy(local) {
    const raw = {};
    for (const key of [...Object.values(LEGACY_KEYS), ...VOCAB_MIRROR_KEYS]) {
      try {
        const value = local.getItem(key);
        if (value === null || value === undefined) continue;
        raw[key] = key === LEGACY_KEYS.writingTrack ? value : JSON.parse(value);
      } catch (_) { /* corrupted legacy entry: skip it, keep the rest */ }
    }
    return raw;
  }

  const STALE_MIRROR_KEYS = [...Object.values(LEGACY_KEYS), ...VOCAB_MIRROR_KEYS];
  function removeKeys(local, keys) {
    const removed = [];
    if (!local || typeof local.removeItem !== 'function') return removed;
    for (const key of keys) {
      try { if (local.getItem(key) !== null && local.getItem(key) !== undefined) removed.push(key); local.removeItem(key); } catch (_) { /* best effort */ }
    }
    return removed;
  }
  // Clear both vocab mirrors. Required on import/replace: the vocab module
  // prefers the richer mirror, so a stale mirror resurrects old cards.
  function clearVocabMirrors(local) {
    return removeKeys(local, VOCAB_MIRROR_KEYS);
  }
  // Write both vocab mirrors from a vocab state. Only for callers that
  // import outside store.replaceState/importBackup; it duplicates vocab
  // against quota, so clearing + one cache copy is preferred.
  function syncVocabMirror(local, vocab) {
    const text = JSON.stringify(normalizeVocab(vocab));
    for (const key of VOCAB_MIRROR_KEYS) local.setItem(key, text);
    return VOCAB_MIRROR_KEYS.slice();
  }
  // Rough localStorage usage in bytes (UTF-16, 2 bytes per code unit).
  function estimateLocalUsage(local) {
    if (!local) return 0;
    let bytes = 0;
    const add = (k, v) => { bytes += (String(k).length + String(v || '').length) * 2; };
    try {
      if (typeof local.length === 'number' && typeof local.key === 'function') {
        for (let i = 0; i < local.length; i++) { const k = local.key(i); if (k) add(k, local.getItem(k)); }
        return bytes;
      }
    } catch (_) { /* fall through to known keys */ }
    for (const key of [CACHE_KEY, SIGNAL_KEY, ...STALE_MIRROR_KEYS]) {
      try { const v = local.getItem(key); if (v !== null && v !== undefined) add(key, v); } catch (_) { /* ignore */ }
    }
    return bytes;
  }
  function quotaInfo(local, options) {
    const opts = options || {};
    const limitBytes = Math.max(1024, num(opts.quotaLimitBytes, LOCAL_QUOTA_LIMIT_BYTES));
    const warnRatio = Math.min(1, Math.max(0, num(opts.quotaWarnRatio, QUOTA_WARN_RATIO)));
    const bytes = estimateLocalUsage(local);
    const ratio = limitBytes ? bytes / limitBytes : 0;
    return {
      bytes, limitBytes, ratio,
      warning: ratio >= warnRatio
        ? `本地存储已用约 ${Math.round(ratio * 100)}%（${Math.round(bytes / 1024)}KB/${Math.round(limitBytes / 1024)}KB），接近配额上限，请导出备份并清理。`
        : null
    };
  }
  function isQuotaError(error) {
    return !!error && (error.name === 'QuotaExceededError' || error.code === 22 || error.code === 1014
      || /quota/i.test(String(error.message || error)));
  }
  /*
   * ONE localStorage copy: the full state under CACHE_KEY. The old split
   * legacy mirrors + vocab mirrors duplicated the state 2-3x and blew the
   * quota silently. Stale duplicate keys are removed (before a retry when
   * the first write hits quota, otherwise right after a successful write).
   * Returns {bytes, cacheBytes, quota, quotaWarning}; throws an enriched
   * error (code 'QUOTA_EXCEEDED' on quota) when even the single copy
   * cannot be written — callers must surface it, never swallow it.
   */
  function writeMirrors(local, state, options) {
    const s = normalizeState(state);
    const text = JSON.stringify(s);
    try {
      local.setItem(CACHE_KEY, text);
    } catch (firstError) {
      removeKeys(local, STALE_MIRROR_KEYS); // reclaim duplicated mirrors
      try {
        local.setItem(CACHE_KEY, text);
      } catch (error) {
        const quota = quotaInfo(local, options);
        const wrapped = new Error(isQuotaError(error)
          ? `本地存储配额不足：单份缓存约 ${Math.round((text.length * 2) / 1024)}KB 仍写不下（已用约 ${Math.round(quota.bytes / 1024)}KB），请导出备份并清理浏览器数据。`
          : `本地缓存写入失败：${String(error.message || error)}`);
        wrapped.code = isQuotaError(error) ? 'QUOTA_EXCEEDED' : 'MIRROR_WRITE_FAILED';
        wrapped.cause = error;
        wrapped.quota = quota;
        throw wrapped;
      }
    }
    removeKeys(local, STALE_MIRROR_KEYS);
    const quota = quotaInfo(local, options);
    return { key: CACHE_KEY, cacheBytes: text.length * 2, bytes: quota.bytes, quota, quotaWarning: quota.warning };
  }

  function stateTuple(s) {
    const meta = isObj(s && s.meta) ? s.meta : {};
    return [intField(meta.revision, 0, 0, 1000000000), str(meta.updatedAt)];
  }
  function compareTuple(a, b) {
    const ta = stateTuple(a); const tb = stateTuple(b);
    return ta[0] - tb[0] || (ta[1] < tb[1] ? -1 : (ta[1] > tb[1] ? 1 : 0));
  }
  /*
   * Union-merge two states (base = authoritative/older, overlay = newer
   * in-memory work, e.g. answers given before IndexedDB finished loading).
   * Record lists union by id so neither side's answers are lost; vocab
   * cards keep the more-progressed copy; scalar sections follow the newer
   * (revision, updatedAt) tuple. NOT used for import — import replaces.
   * Note: union merge can resurrect items deleted on one side, which is
   * why it is scoped to startup/external reconciliation, not restore.
   */
  function mergeStates(baseRaw, overlayRaw) {
    const base = normalizeState(baseRaw);
    const overlay = normalizeState(overlayRaw);
    const newer = compareTuple(overlay, base) >= 0 ? overlay : base;
    const older = newer === overlay ? base : overlay;
    // Overlay copy wins per id; overlay order first, base extras appended.
    const unionById = (baseList, overlayList) => {
      const map = new Map();
      for (const item of overlayList) map.set(item.id, item);
      for (const item of baseList) if (!map.has(item.id)) map.set(item.id, item);
      return [...map.values()];
    };
    const byTimeDesc = (list) => list.slice().sort((a, b) =>
      String(b.endedAt || b.at || b.date || '').localeCompare(String(a.endedAt || a.at || a.date || '')));
    const merged = normalizeState(newer);
    merged.sessions = byTimeDesc(unionById(base.sessions, overlay.sessions));
    merged.attempts = byTimeDesc(unionById(base.attempts, overlay.attempts));
    merged.reviewQueue = sortReview(unionById(base.reviewQueue, overlay.reviewQueue));
    merged.vocabDeck = unionById(base.vocabDeck.filter((c) => isObj(c) && c.id), overlay.vocabDeck.filter((c) => isObj(c) && c.id))
      .concat(overlay.vocabDeck.filter((c) => !isObj(c) || !c.id));
    merged.writing = {
      track: newer.writing.track, view: newer.writing.view,
      drafts: { ...older.writing.drafts, ...newer.writing.drafts }
    };
    // Daily queue: keep whichever copy has more completed items (a fresh
    // empty state must not wipe today's queue progress on merge).
    const queueScore = (q) => (q ? q.items.filter((i) => i.status === 'done').length * 1000 + q.items.length : -1);
    const dailyQueue = queueScore(overlay.path.dailyQueue) >= queueScore(base.path.dailyQueue)
      ? overlay.path.dailyQueue : base.path.dailyQueue;
    merged.path = { ...newer.path, doneTasks: { ...base.path.doneTasks, ...overlay.path.doneTasks }, dailyQueue };
    // Vocab: per-card keep the copy with more answered exposures.
    const cards = {};
    for (const id of new Set([...Object.keys(base.vocab.cards), ...Object.keys(overlay.vocab.cards)])) {
      const a = base.vocab.cards[id]; const b = overlay.vocab.cards[id];
      if (!a) { cards[id] = b; continue; }
      if (!b) { cards[id] = a; continue; }
      const score = (c) => [c.seen, c.correct + c.wrong, String(c.last || '')];
      const sa = score(a); const sb = score(b);
      cards[id] = (sb[0] - sa[0] || sb[1] - sa[1] || (sb[2] < sa[2] ? -1 : sb[2] > sa[2] ? 1 : 0)) >= 0 ? b : a;
    }
    const daily = {};
    for (const day of new Set([...Object.keys(base.vocab.daily), ...Object.keys(overlay.vocab.daily)])) {
      const a = base.vocab.daily[day] || { new: 0, review: 0, correct: 0, wrong: 0 };
      const b = overlay.vocab.daily[day] || { new: 0, review: 0, correct: 0, wrong: 0 };
      daily[day] = { new: Math.max(a.new, b.new), review: Math.max(a.review, b.review), correct: Math.max(a.correct, b.correct), wrong: Math.max(a.wrong, b.wrong) };
    }
    const vocabNewer = String(overlay.vocab.updatedAt || '') >= String(base.vocab.updatedAt || '') ? overlay.vocab : base.vocab;
    const streakSource = String(overlay.vocab.lastStudyDate || '') > String(base.vocab.lastStudyDate || '') ? overlay.vocab
      : (String(base.vocab.lastStudyDate || '') > String(overlay.vocab.lastStudyDate || '') ? base.vocab
        : (overlay.vocab.streak >= base.vocab.streak ? overlay.vocab : base.vocab));
    const seedMap = new Map();
    for (const seed of [...base.vocab.seeds, ...overlay.vocab.seeds]) {
      seedMap.set(`${seed.word}|${seed.sourceId}`, seed);
    }
    merged.vocab = {
      cards, daily, seeds: [...seedMap.values()].slice(-200),
      streak: streakSource.streak, lastStudyDate: streakSource.lastStudyDate,
      settings: { ...vocabNewer.settings },
      updatedAt: String(overlay.vocab.updatedAt || '') > String(base.vocab.updatedAt || '') ? overlay.vocab.updatedAt : base.vocab.updatedAt
    };
    merged.meta = {
      createdAt: String(base.meta.createdAt) < String(overlay.meta.createdAt) ? base.meta.createdAt : overlay.meta.createdAt,
      updatedAt: String(base.meta.updatedAt) > String(overlay.meta.updatedAt) ? base.meta.updatedAt : overlay.meta.updatedAt,
      lastSavedAt: [base.meta.lastSavedAt, overlay.meta.lastSavedAt].filter(Boolean).sort().pop() || null,
      migratedFrom: overlay.meta.migratedFrom || base.meta.migratedFrom,
      revision: Math.max(base.meta.revision, overlay.meta.revision)
    };
    return merged;
  }

  function stableStringify(value) {
    if (Array.isArray(value)) return `[${value.map(stableStringify).join(',')}]`;
    if (isObj(value)) {
      return `{${Object.keys(value).sort().map((k) => `${JSON.stringify(k)}:${stableStringify(value[k])}`).join(',')}}`;
    }
    return JSON.stringify(value);
  }

  // FNV-1a 32-bit over the canonical JSON: tamper/corruption detection for
  // backups (integrity check, not a security signature). The canonical form
  // covers the whole normalized state, vocab included.
  function checksum(data) {
    const text = stableStringify(data);
    let hash = 0x811c9dc5;
    for (let i = 0; i < text.length; i++) {
      hash ^= text.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193) >>> 0;
    }
    return hash.toString(16).padStart(8, '0');
  }

  function countsOf(s) {
    const vocab = normalizeVocab(s && s.vocab);
    return {
      sessions: s.sessions.length, attempts: s.attempts.length,
      reviewQueue: s.reviewQueue.length, vocabDeck: s.vocabDeck.length,
      vocabCards: Object.keys(vocab.cards).length,
      vocabDailyDays: Object.keys(vocab.daily).length,
      vocabSeeds: vocab.seeds.length,
      writingDrafts: Object.keys(s.writing.drafts).length,
      cambridgeAnswers: s.cambridge.answers.filter(Boolean).length,
      pathDoneTasks: Object.keys(s.path.doneTasks).length
    };
  }

  function makeBackup(state, exportedAt) {
    const data = normalizeState(state);
    return {
      app: APP_ID,
      version: APP_VERSION,
      author: '@Sam',
      schemaVersion: SCHEMA_VERSION,
      exportedAt: exportedAt || new Date().toISOString(),
      counts: countsOf(data),
      checksum: checksum(data),
      data,
      // Legacy top-level mirrors so pre-v0.1 tooling can still read the file.
      // vocab rides along too: data (and therefore the checksum and counts
      // above) already includes it, this copy only helps tools that read
      // top-level fields.
      sessions: data.sessions, plan: data.plan.plan, doneDays: data.plan.doneDays,
      selectedMonth: data.plan.selectedMonth, reviewQueue: data.reviewQueue, vocabDeck: data.vocabDeck,
      vocab: data.vocab
    };
  }

  const STATE_FIELDS = ['sessions', 'attempts', 'reviewQueue', 'vocabDeck', 'vocab',
    'plan', 'cambridge', 'writing', 'position', 'path', 'goals', 'reminders'];
  function looksLikeState(obj) {
    return isObj(obj) && STATE_FIELDS.some((k) => obj[k] !== undefined);
  }
  // Pre-app-identifier exports that are still legal backups:
  //  - full legacy export: sessions + plan + reviewQueue arrays
  //  - study-tools export: exportedAt + reviewQueue + vocabDeck arrays
  //  - legacy localStorage key map with a plausible main entry
  // Anything else without `app` is arbitrary JSON and must be rejected
  // instead of normalizing to an empty state that overwrites everything.
  function legacyBackupKind(raw) {
    if (Array.isArray(raw.sessions) && Array.isArray(raw.plan) && Array.isArray(raw.reviewQueue)) return 'legacy-full';
    if (typeof raw.exportedAt === 'string' && Array.isArray(raw.reviewQueue) && Array.isArray(raw.vocabDeck)) return 'legacy-study-tools';
    const main = raw[LEGACY_KEYS.main];
    if (isObj(main) && Array.isArray(main.sessions)) return 'legacy-key-map';
    return null;
  }
  function parseBackupRaw(input) {
    let raw = input;
    if (typeof input === 'string') {
      try { raw = JSON.parse(input); } catch (_) { throw new Error('备份文件不是有效的 JSON。'); }
    }
    if (!isObj(raw)) throw new Error('备份文件格式不正确。');
    if (raw.app !== undefined && raw.app !== APP_ID) throw new Error('这不是本应用的备份文件。');
    if (raw.schemaVersion !== undefined && Number(raw.schemaVersion) > SCHEMA_VERSION) {
      throw new Error(`备份 schema v${raw.schemaVersion} 高于当前支持的 v${SCHEMA_VERSION}，请先升级应用。`);
    }
    let legacy = null;
    if (raw.app === APP_ID) {
      if (raw.data !== undefined && !isObj(raw.data)) throw new Error('备份文件格式不正确：data 不是对象，未导入。');
      if (!looksLikeState(raw.data) && !legacyBackupKind(raw)) {
        throw new Error('备份文件缺少状态数据，未导入。');
      }
    } else {
      legacy = legacyBackupKind(raw);
      if (!legacy) {
        throw new Error('这不是本应用的备份文件（缺少 app 标识且不符合旧版备份格式），未导入。');
      }
    }
    const data = normalizeState(raw);
    if (raw.checksum !== undefined) {
      const expectedSource = isObj(raw.data) ? normalizeState(raw.data) : data;
      // Legacy checksum variants: fields normalizeState now adds but the
      // exporting version did not have. Each deletion is only allowed when
      // the file itself lacks that field, so stripping data from a current
      // backup still fails verification.
      const deletions = [];
      if (isObj(raw.data) && raw.data.vocab === undefined) deletions.push((v) => { delete v.vocab; });
      else if (isObj(raw.data) && isObj(raw.data.vocab) && raw.data.vocab.updatedAt === undefined) {
        deletions.push((v) => { if (isObj(v.vocab)) delete v.vocab.updatedAt; });
      }
      if (isObj(raw.data) && (!isObj(raw.data.meta) || raw.data.meta.revision === undefined)) {
        deletions.push((v) => { if (isObj(v.meta)) delete v.meta.revision; });
      }
      let ok = checksum(expectedSource) === String(raw.checksum);
      for (let mask = 1; !ok && mask < (1 << deletions.length); mask++) {
        const variant = clone(expectedSource);
        deletions.forEach((del, i) => { if (mask & (1 << i)) del(variant); });
        ok = checksum(variant) === String(raw.checksum);
      }
      if (!ok) {
        throw new Error('完整性校验失败：备份文件可能已损坏或被修改，未导入。');
      }
    }
    if (raw.counts !== undefined && !isObj(raw.counts)) throw new Error('完整性校验失败：counts 格式不正确，未导入。');
    if (isObj(raw.counts)) {
      const actual = countsOf(data);
      for (const [key, value] of Object.entries(raw.counts)) {
        if (actual[key] !== undefined && actual[key] !== value) {
          throw new Error(`完整性校验失败：${key} 数量不一致，未导入。`);
        }
      }
    }
    return { raw, data, legacy };
  }
  function parseBackup(input) {
    return parseBackupRaw(input).data;
  }
  // Counts comparison for the import confirm dialog: what the backup holds
  // vs what is currently stored, per collection, with shrink warnings.
  function compareCounts(currentState, incomingState) {
    const currentCounts = countsOf(normalizeState(currentState));
    const counts = countsOf(normalizeState(incomingState));
    const diff = {};
    const warnings = [];
    for (const key of Object.keys(counts)) {
      diff[key] = { before: currentCounts[key], after: counts[key], delta: counts[key] - currentCounts[key] };
      if (diff[key].delta < 0) warnings.push(`${key} 将从 ${currentCounts[key]} 减少到 ${counts[key]}`);
    }
    return { counts, currentCounts, diff, warnings };
  }
  /*
   * Validate a backup WITHOUT applying it. Returns the restored state plus
   * metadata and (when currentState is given) counts/diff/warnings so the
   * UI can show exactly what an import would replace.
   */
  function inspectBackup(input, currentState) {
    const { raw, data, legacy } = parseBackupRaw(input);
    const comparison = currentState ? compareCounts(currentState, data)
      : { counts: countsOf(data), currentCounts: null, diff: null, warnings: [] };
    return {
      state: data,
      app: raw.app || null,
      version: str(raw.version) || null,
      schemaVersion: raw.schemaVersion === undefined ? null : Number(raw.schemaVersion),
      exportedAt: str(raw.exportedAt) || null,
      legacy,
      ...comparison
    };
  }
  // Pre-import snapshot: a normal backup of the current state, restorable
  // through parseBackup/importBackup if the import turns out wrong.
  function createImportSnapshot(state, exportedAt) {
    return makeBackup(state, exportedAt);
  }

  function dateKey(date) {
    const d = date instanceof Date ? date : new Date(date);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function computeStats(state, now) {
    const s = normalizeState(state);
    const today = now ? new Date(now) : new Date();
    const totalMinutes = s.sessions.reduce((n, x) => n + (num(x.minutes) || 0), 0);
    const correct = s.attempts.reduce((n, a) => n + a.correct, 0);
    const attempted = s.attempts.reduce((n, a) => n + a.total, 0);
    const bySkill = Object.fromEntries(SKILLS.map((k) => {
      const sessions = s.sessions.filter((x) => x.skill === k);
      const attempts = s.attempts.filter((a) => a.skill === k);
      const c = attempts.reduce((n, a) => n + a.correct, 0);
      const t = attempts.reduce((n, a) => n + a.total, 0);
      return [k, {
        minutes: sessions.reduce((n, x) => n + (num(x.minutes) || 0), 0),
        sessions: sessions.length, attempts: t, correct: c,
        accuracy: t ? Math.round((c / t) * 100) : null,
        pendingReview: s.reviewQueue.filter((r) => !r.mastered && r.skill === k).length + s.reviewQueue.filter((r) => !r.mastered && !r.skill && String(r.title || '').includes(
          { reading: '阅读', listening: '听力', writing: '写作', speaking: '口语' }[k])).length
      }];
    }));
    const days = [];
    for (let i = 83; i >= 0; i--) {
      const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
      const key = dateKey(d);
      const minutes = s.sessions.filter((x) => x.date === key).reduce((n, x) => n + (num(x.minutes) || 0), 0);
      const dayAttempts = s.attempts.filter((a) => a.date === key);
      days.push({
        date: key, minutes,
        attempts: dayAttempts.reduce((n, a) => n + a.total, 0),
        correct: dayAttempts.reduce((n, a) => n + a.correct, 0)
      });
    }
    const weekMinutes = days.slice(-7).reduce((n, d) => n + d.minutes, 0);
    const activeDays = new Set(s.sessions.map((x) => x.date).filter(Boolean)).size;
    const pendingReview = s.reviewQueue.filter((r) => !r.mastered).length;
    const dueReview = dueReviews(s.reviewQueue, today).length;
    const dueVocab = s.vocabDeck.filter((c) => (num(c.dueAt) || 0) <= today.getTime()).length;
    const achievements = [
      { id: 'first-session', label: '完成第一次练习记录', unlocked: s.sessions.length >= 1, progress: Math.min(1, s.sessions.length), target: 1 },
      { id: 'sessions-10', label: '累计 10 次练习', unlocked: s.sessions.length >= 10, progress: Math.min(10, s.sessions.length), target: 10 },
      { id: 'minutes-600', label: '累计练习 600 分钟', unlocked: totalMinutes >= 600, progress: Math.min(600, totalMinutes), target: 600 },
      { id: 'attempts-50', label: '累计作答 50 题', unlocked: attempted >= 50, progress: Math.min(50, attempted), target: 50 },
      { id: 'accuracy-80', label: '作答 20 题以上且正确率 ≥80%', unlocked: attempted >= 20 && attempted > 0 && correct / attempted >= 0.8, progress: Math.min(20, attempted), target: 20 },
      { id: 'vocab-20', label: '自建词卡 20 张', unlocked: s.vocabDeck.length >= 20, progress: Math.min(20, s.vocabDeck.length), target: 20 },
      { id: 'review-clear', label: '错题队列全部复习完', unlocked: s.reviewQueue.length > 0 && pendingReview === 0, progress: s.reviewQueue.length - pendingReview, target: Math.max(1, s.reviewQueue.length) },
      { id: 'weekly-goal', label: '达成本周分钟目标', unlocked: weekMinutes >= s.goals.weeklyMinutes, progress: Math.min(s.goals.weeklyMinutes, weekMinutes), target: s.goals.weeklyMinutes }
    ];
    return {
      totalMinutes, totalSessions: s.sessions.length, activeDays,
      attempts: attempted, correct, accuracy: attempted ? Math.round((correct / attempted) * 100) : null,
      bySkill, heatmap: days, trend: days.slice(-14),
      weekMinutes, weeklyGoal: s.goals.weeklyMinutes,
      weeklyGoalPercent: Math.min(100, Math.round((weekMinutes / s.goals.weeklyMinutes) * 100)),
      pendingReview, dueReview, dueVocab, achievements
    };
  }

  function filterSessions(sessions, filters) {
    const f = filters || {};
    const query = str(f.query).trim().toLowerCase();
    return arr(sessions).filter((s) => {
      if (f.skill && f.skill !== 'all' && s.skill !== f.skill) return false;
      if (f.from && String(s.date || '') < f.from) return false;
      if (f.to && String(s.date || '') > f.to) return false;
      if (query && !`${s.question || ''} ${s.note || ''}`.toLowerCase().includes(query)) return false;
      return true;
    });
  }

  function idbRequest(request) {
    return new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('IndexedDB 请求失败'));
    });
  }

  function withTimeout(promise, ms, message) {
    let timer;
    return Promise.race([promise, new Promise((_, reject) => { timer = setTimeout(() => reject(new Error(message)), ms); })])
      .finally(() => clearTimeout(timer));
  }
  function openDb(indexedDB, timeoutMs) {
    return withTimeout(new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME);
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('IndexedDB 打开失败'));
      request.onblocked = () => reject(new Error('IndexedDB 被其他页面占用'));
    }), timeoutMs || 2500, 'IndexedDB 打开超时，已降级本地保存');
  }

  /*
   * Store: load() resolves the authoritative state (IndexedDB first, then
   * the single localStorage cache, then legacy migration). persist(state)
   * writes the cache synchronously and IndexedDB async.
   *
   * Guarantees:
   *  - Errors are sticky per subsystem: a mirror (quota) error is only
   *    cleared by a later mirror success, an IndexedDB error only by a
   *    later IndexedDB success. onStatus({mode, lastSavedAt, error,
   *    mirrorError, idbError, quotaWarning, quota, revision, ...}).
   *  - IndexedDB failure is not permanent: the failed connection is
   *    dropped and retried (backoff, scheduled) on later saves/loads.
   *  - Saves carry meta.revision/updatedAt. A persist whose revision is
   *    older than one this store has already seen (own save or another
   *    tab's) is rejected with code STALE_REVISION instead of overwriting
   *    newer data. Callers must adopt the returned state's meta (or
   *    store.meta()) for their next save. {force:true} overrides.
   *  - persist() before load() resolves is queued and union-merged with
   *    the loaded state, so answers given during startup are not lost.
   *  - Cross-tab: BroadcastChannel + `storage` events announce saves and
   *    replacements; onExternalChange({state, revision, remount, reason})
   *    fires in other tabs. replaceState/importBackup additionally emit a
   *    remount signal (REMOUNT_EVENT on the event target + onRemount) so
   *    the vocab module re-resolves instead of keeping stale cards.
   */
  function createStore(options) {
    const opts = options || {};
    const local = opts.localStorage || null;
    const idbFactory = opts.indexedDB || null;
    const onStatus = typeof opts.onStatus === 'function' ? opts.onStatus : () => {};
    const onExternalChange = typeof opts.onExternalChange === 'function' ? opts.onExternalChange : null;
    const onRemount = typeof opts.onRemount === 'function' ? opts.onRemount : null;
    const timeoutMs = Math.max(50, num(opts.timeoutMs, 2500));
    const quotaOpts = { quotaLimitBytes: opts.quotaLimitBytes, quotaWarnRatio: opts.quotaWarnRatio };
    const idbRetryDelayMs = opts.idbRetryDelayMs === undefined ? 1000 : Math.max(0, num(opts.idbRetryDelayMs, 1000));
    const idbMaxRetries = Math.max(0, Math.round(num(opts.idbMaxRetries, 5)));
    const sourceId = str(opts.sourceId) || `tab-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    let dbPromise = null;
    let dbInstance = null;
    let mode = idbFactory ? 'indexeddb' : 'localstorage';
    let lastSavedAt = null;
    let writeChain = Promise.resolve();
    let mirrorError = null;
    let idbError = null;
    let quotaWarning = null;
    let quota = null;
    let currentState = null;
    let knownRevision = 0;
    let knownUpdatedAt = '';
    let loaded = false;
    let loadPromise = null;
    let pending = []; // persists issued before load resolved
    let idbFailures = 0;
    let idbRetryAt = 0;
    let idbRetryTimer = null;
    let scheduledRetries = 0;

    function status() {
      return {
        mode, lastSavedAt,
        error: mirrorError || idbError || null,
        mirrorError, idbError, quotaWarning, quota,
        revision: knownRevision, updatedAt: knownUpdatedAt || null,
        pending: pending.length, idbFailures, idbRetryAt: idbRetryAt || null
      };
    }
    function report() { onStatus(status()); }
    function noteKnown(state) {
      currentState = state;
      knownRevision = Math.max(knownRevision, state.meta.revision || 0);
      if (String(state.meta.updatedAt || '') > knownUpdatedAt) knownUpdatedAt = String(state.meta.updatedAt);
      if (state.meta.lastSavedAt) lastSavedAt = state.meta.lastSavedAt;
    }
    function nextStamp(state) {
      let now = Date.now();
      const knownMs = knownUpdatedAt ? new Date(knownUpdatedAt).getTime() : 0;
      if (Number.isFinite(knownMs) && now <= knownMs) now = knownMs + 1;
      const at = new Date(now).toISOString();
      state.meta.revision = Math.max(knownRevision, state.meta.revision || 0) + 1;
      state.meta.updatedAt = at;
      state.meta.lastSavedAt = at;
      return at;
    }
    function isStale(state) {
      if (!loaded || !currentState) return false;
      if ((state.meta.revision || 0) < knownRevision) return true;
      return (state.meta.revision || 0) === knownRevision
        && !!state.meta.updatedAt && !!knownUpdatedAt
        && String(state.meta.updatedAt) < knownUpdatedAt
        && checksum(state) !== checksum(currentState);
    }
    function staleError(state) {
      const error = new Error(`保存被拒绝：当前数据已更新到 revision ${knownRevision}，本次保存基于旧版本 revision ${state.meta.revision || 0}，请先同步最新状态再保存。`);
      error.code = 'STALE_REVISION';
      error.knownRevision = knownRevision;
      error.state = currentState;
      return error;
    }

    /* ---- cross-tab broadcast ---- */
    let channel = opts.broadcastChannel || null;
    if (!channel && opts.broadcast !== false && typeof document !== 'undefined'
      && typeof BroadcastChannel !== 'undefined') {
      try { channel = new BroadcastChannel(opts.channelName || CHANNEL_NAME); } catch (_) { channel = null; }
    }
    const eventTarget = opts.eventTarget
      || (typeof document !== 'undefined' && typeof global.addEventListener === 'function' ? global : null);
    function broadcast(message) {
      const msg = { ...message, sourceId, revision: knownRevision, updatedAt: knownUpdatedAt, at: new Date().toISOString() };
      if (channel && typeof channel.postMessage === 'function') {
        try { channel.postMessage(msg); } catch (_) { /* other tabs still get the storage event */ }
      }
      if (local) {
        try { local.setItem(SIGNAL_KEY, JSON.stringify(msg)); } catch (_) { /* cache write itself fires storage */ }
      }
      return msg;
    }
    function emitRemount(detail) {
      if (onRemount) { try { onRemount(detail); } catch (_) { /* listener errors are theirs */ } }
      if (eventTarget && typeof eventTarget.dispatchEvent === 'function' && typeof CustomEvent !== 'undefined') {
        try { eventTarget.dispatchEvent(new CustomEvent(REMOUNT_EVENT, { detail })); } catch (_) { /* ignore */ }
      }
    }
    function readCacheState() {
      if (!local) return null;
      try {
        const cached = JSON.parse(local.getItem(CACHE_KEY) || 'null');
        return cached ? normalizeState(cached) : null;
      } catch (_) { return null; }
    }
    function handleExternal(message) {
      if (!isObj(message) || message.sourceId === sourceId) return;
      const revision = intField(message.revision, 0, 0, 1000000000);
      if (revision <= knownRevision) return;
      const cached = readCacheState();
      const state = cached && (cached.meta.revision || 0) >= revision ? cached : null;
      if (state) noteKnown(state);
      else { knownRevision = revision; if (message.updatedAt) knownUpdatedAt = String(message.updatedAt); }
      report();
      const detail = { state, revision, updatedAt: message.updatedAt || null, reason: message.type || 'state-saved', remount: message.remount === true };
      if (onExternalChange) { try { onExternalChange(detail); } catch (_) { /* ignore */ } }
      if (detail.remount) emitRemount(detail);
    }
    const onChannelMessage = (event) => handleExternal(event && event.data);
    if (channel) {
      if (typeof channel.addEventListener === 'function') channel.addEventListener('message', onChannelMessage);
      else channel.onmessage = onChannelMessage;
    }
    const onStorageEvent = (event) => {
      if (!event || (event.key !== CACHE_KEY && event.key !== SIGNAL_KEY)) return;
      try {
        if (event.key === SIGNAL_KEY && event.newValue) { handleExternal(JSON.parse(event.newValue)); return; }
        const cached = event.newValue ? normalizeState(JSON.parse(event.newValue)) : readCacheState();
        if (cached) handleExternal({ type: 'state-saved', revision: cached.meta.revision, updatedAt: cached.meta.updatedAt });
      } catch (_) { /* corrupted external write: ignore */ }
    };
    if (eventTarget && typeof eventTarget.addEventListener === 'function' && opts.listenStorage !== false) {
      eventTarget.addEventListener('storage', onStorageEvent);
    }

    /* ---- IndexedDB with retry ---- */
    function dropDb() {
      if (dbInstance && typeof dbInstance.close === 'function') { try { dbInstance.close(); } catch (_) { /* ignore */ } }
      dbInstance = null;
      dbPromise = null;
    }
    function db() {
      if (!dbPromise) {
        dbPromise = openDb(idbFactory, timeoutMs).then((database) => {
          dbInstance = database;
          if (database && typeof database === 'object') {
            database.onversionchange = () => dropDb();
            database.onclose = () => { dbInstance = null; dbPromise = null; };
          }
          return database;
        }).catch((error) => { dbPromise = null; throw error; });
      }
      return dbPromise;
    }
    function noteIdbSuccess() {
      idbFailures = 0; idbRetryAt = 0; scheduledRetries = 0;
      idbError = null; mode = 'indexeddb';
    }
    function noteIdbFailure(error) {
      idbFailures += 1;
      const backoff = idbRetryDelayMs * Math.min(32, 2 ** Math.min(5, idbFailures - 1));
      idbRetryAt = Date.now() + backoff;
      idbError = `IndexedDB 暂不可用，已降级本地保存并将自动重试：${String(error.message || error)}`;
      mode = 'localstorage';
      dropDb();
    }
    async function idbGet() {
      try {
        const database = await db();
        const value = await withTimeout(
          idbRequest(database.transaction(STORE_NAME, 'readonly').objectStore(STORE_NAME).get(STATE_KEY)),
          timeoutMs, 'IndexedDB 读取超时，已降级本地保存');
        noteIdbSuccess();
        return value;
      } catch (error) { noteIdbFailure(error); throw error; }
    }
    async function idbPut(state) {
      try {
        const database = await db();
        await withTimeout(
          idbRequest(database.transaction(STORE_NAME, 'readwrite').objectStore(STORE_NAME).put(clone(state), STATE_KEY)),
          timeoutMs, 'IndexedDB 写入超时，已降级本地保存');
        noteIdbSuccess();
      } catch (error) { noteIdbFailure(error); throw error; }
    }
    function scheduleIdbRetry() {
      if (!idbFactory || idbRetryTimer || scheduledRetries >= idbMaxRetries) return;
      const delay = Math.max(0, idbRetryAt - Date.now());
      idbRetryTimer = setTimeout(() => {
        idbRetryTimer = null;
        scheduledRetries += 1;
        if (!currentState) return;
        queueIdbPut(currentState).catch(() => scheduleIdbRetry());
      }, delay);
      if (idbRetryTimer && typeof idbRetryTimer.unref === 'function') idbRetryTimer.unref();
    }
    function queueIdbPut(state) {
      const run = writeChain.then(() => idbPut(state));
      writeChain = run.catch(() => {}); // one failure must not poison the chain
      return run.then(() => { report(); return state; }, (error) => { report(); scheduleIdbRetry(); throw error; });
    }

    function writeCache(state) {
      if (!local) return true;
      try {
        const info = writeMirrors(local, state, quotaOpts);
        mirrorError = null;
        quota = info.quota;
        quotaWarning = info.quotaWarning;
        return true;
      } catch (error) {
        mirrorError = String(error.message || error);
        quota = error.quota || quotaInfo(local, quotaOpts);
        quotaWarning = quota.warning;
        return false;
      }
    }
    function readLocalState() {
      if (!local) return { state: null, cached: false };
      const cachedState = readCacheState();
      if (cachedState) return { state: cachedState, cached: true };
      const legacy = readLegacy(local);
      if (hasLegacyData(legacy)) {
        const migrated = normalizeState(legacy);
        migrated.meta.migratedFrom = 'localStorage-legacy';
        return { state: migrated, cached: false };
      }
      return { state: null, cached: false };
    }

    async function finishLoad(authoritative, source) {
      let state = authoritative;
      const queued = pending;
      pending = [];
      const mergedPending = queued.length > 0;
      if (mergedPending) {
        for (const entry of queued) state = mergeStates(state, entry.state);
        nextStamp(state);
      }
      loaded = true;
      noteKnown(state);
      if (mergedPending || source === 'indexeddb' || source === 'localstorage-cache-newer') writeCache(state);
      if (mergedPending && idbFactory && Date.now() >= idbRetryAt) {
        try { await queueIdbPut(state); } catch (_) { /* cache holds it; retry scheduled */ }
      } else if (mergedPending && idbFactory) {
        scheduleIdbRetry();
      }
      report();
      for (const entry of queued) entry.resolve(state);
      return { state, source, mergedPending, revision: knownRevision };
    }

    function load() {
      if (loadPromise) return loadPromise;
      loadPromise = (async () => {
        const { state: localState, cached } = readLocalState();
        if (!idbFactory) {
          mode = 'localstorage';
          return finishLoad(localState || emptyState(),
            cached ? 'localstorage-cache' : (localState ? 'legacy-migration' : 'fresh'));
        }
        let stored;
        try {
          stored = await idbGet();
        } catch (_) {
          return finishLoad(localState || emptyState(), 'localstorage-fallback');
        }
        if (stored) {
          const idbState = normalizeState(stored);
          if (localState && pending.length) {
            // Startup answers pending: union-merge both stores so neither
            // side loses records, then merge the pending work on top.
            const merged = compareTuple(localState, idbState) >= 0
              ? mergeStates(idbState, localState) : mergeStates(localState, idbState);
            return finishLoad(merged, 'indexeddb');
          }
          if (localState && compareTuple(localState, idbState) > 0) {
            try { await queueIdbPut(localState); } catch (_) { /* retry scheduled */ }
            return finishLoad(localState, 'localstorage-cache-newer');
          }
          return finishLoad(idbState, 'indexeddb');
        }
        const state = localState || emptyState();
        if (!pending.length) {
          try { await queueIdbPut(state); } catch (_) { /* cache holds it; retry scheduled */ }
        }
        return finishLoad(state, localState ? (cached ? 'localstorage-cache' : 'legacy-migration') : 'fresh');
      })();
      // A failed load must not wedge the store: allow a later retry.
      loadPromise.catch(() => { loadPromise = null; loaded = false; });
      return loadPromise;
    }
    function reload() {
      if (loadPromise && !loaded) return loadPromise;
      loadPromise = null;
      loaded = false;
      return load();
    }

    function persist(state, persistOpts) {
      const popts = persistOpts || {};
      const normalized = normalizeState(state);
      if (!loaded) {
        // Startup race: queue and merge with the loaded state instead of
        // overwriting it (or being overwritten by it). Also write a merged
        // cache copy synchronously so a tab close during load keeps it.
        const { state: localState } = readLocalState();
        const forCache = localState ? mergeStates(localState, normalized) : normalized;
        writeCache(forCache);
        report();
        const queuedPromise = new Promise((resolve, reject) => {
          pending.push({ state: normalized, resolve, reject });
        });
        load().catch((error) => {
          const queued = pending; pending = [];
          for (const entry of queued) entry.reject(error);
        });
        return queuedPromise;
      }
      if (!popts.force && isStale(normalized)) {
        const error = staleError(normalized);
        report();
        return Promise.reject(error);
      }
      nextStamp(normalized);
      const cacheOk = writeCache(normalized);
      noteKnown(normalized);
      broadcast({ type: 'state-saved' });
      report();
      if (!idbFactory) {
        if (!cacheOk) {
          const error = new Error(mirrorError || '本地保存失败。');
          error.code = 'SAVE_FAILED';
          return Promise.reject(error);
        }
        return Promise.resolve(normalized);
      }
      if (Date.now() < idbRetryAt) {
        scheduleIdbRetry();
        if (!cacheOk) {
          const error = new Error(mirrorError || '本地保存失败。');
          error.code = 'SAVE_FAILED';
          return Promise.reject(error);
        }
        return Promise.resolve(normalized);
      }
      return queueIdbPut(normalized).then(() => normalized, (error) => {
        if (!cacheOk) {
          const combined = new Error(`保存失败：${mirrorError}；${String(error.message || error)}`);
          combined.code = 'SAVE_FAILED';
          throw combined;
        }
        return normalized; // cache copy saved; IDB retry is scheduled
      });
    }

    /*
     * Replace the whole state (import/restore). Clears both vocab mirrors
     * BEFORE writing so stale cards cannot resurrect, bumps revision past
     * anything seen, and broadcasts a remount signal for the vocab module.
     */
    async function replaceState(state, replaceOpts) {
      const ropts = replaceOpts || {};
      if (!loaded) await load();
      const normalized = normalizeState(state);
      nextStamp(normalized);
      if (local) clearVocabMirrors(local);
      const cacheOk = writeCache(normalized);
      noteKnown(normalized);
      const detail = broadcast({ type: 'state-replaced', remount: true, reason: ropts.reason || 'replace' });
      emitRemount({ ...detail, state: normalized, remount: true });
      report();
      if (idbFactory && Date.now() >= idbRetryAt) {
        try { await queueIdbPut(normalized); } catch (error) {
          if (!cacheOk) {
            const combined = new Error(`保存失败：${mirrorError}；${String(error.message || error)}`);
            combined.code = 'SAVE_FAILED';
            throw combined;
          }
        }
      } else if (idbFactory) {
        scheduleIdbRetry();
        if (!cacheOk) {
          const error = new Error(mirrorError || '本地保存失败。');
          error.code = 'SAVE_FAILED';
          throw error;
        }
      } else if (!cacheOk) {
        const error = new Error(mirrorError || '本地保存失败。');
        error.code = 'SAVE_FAILED';
        throw error;
      }
      return normalized;
    }

    /*
     * Import a backup end-to-end: validate (app identifier / legacy shape,
     * checksum, counts), snapshot the current state first, then replace.
     * Returns {state, snapshot, counts, currentCounts, diff, warnings,
     * legacy, version, exportedAt}. opts.allowShrink === false refuses an
     * import that would shrink any collection (error.snapshot attached).
     */
    async function importBackup(input, importOpts) {
      const iopts = importOpts || {};
      if (!loaded) await load();
      const inspected = inspectBackup(input, currentState || emptyState());
      const snapshot = iopts.snapshot === false ? null : createImportSnapshot(currentState || emptyState());
      if (iopts.allowShrink === false && inspected.warnings.length) {
        const error = new Error(`导入将减少现有数据（${inspected.warnings.join('；')}），已取消。`);
        error.code = 'IMPORT_SHRINKS';
        error.snapshot = snapshot;
        error.warnings = inspected.warnings;
        throw error;
      }
      const state = await replaceState(inspected.state, { reason: 'import' });
      return { ...inspected, state, snapshot };
    }

    function snapshot() {
      if (currentState) return createImportSnapshot(currentState);
      const { state } = readLocalState();
      return createImportSnapshot(state || emptyState());
    }
    function close() {
      if (idbRetryTimer) { clearTimeout(idbRetryTimer); idbRetryTimer = null; }
      if (channel) {
        if (typeof channel.removeEventListener === 'function') channel.removeEventListener('message', onChannelMessage);
        if (typeof channel.close === 'function') { try { channel.close(); } catch (_) { /* ignore */ } }
      }
      if (eventTarget && typeof eventTarget.removeEventListener === 'function') {
        eventTarget.removeEventListener('storage', onStorageEvent);
      }
      dropDb();
    }

    return {
      load, reload, persist, replaceState, importBackup, snapshot, close,
      inspectBackup: (input) => inspectBackup(input, currentState || emptyState()),
      broadcastRemount: (reason) => {
        const detail = broadcast({ type: 'state-replaced', remount: true, reason: reason || 'remount' });
        emitRemount({ ...detail, state: currentState, remount: true });
        return detail;
      },
      meta: () => (currentState ? { ...currentState.meta } : null),
      status,
      get mode() { return mode; },
      get lastSavedAt() { return lastSavedAt; },
      get revision() { return knownRevision; },
      get state() { return currentState; },
      get loaded() { return loaded; }
    };
  }

  const api = {
    APP_ID, APP_VERSION, SCHEMA_VERSION, DB_NAME, CACHE_KEY, LEGACY_KEYS, VOCAB_STATE_KEY,
    VOCAB_MIRROR_KEY, VOCAB_MIRROR_KEYS, SIGNAL_KEY, CHANNEL_NAME, REMOUNT_EVENT,
    LOCAL_QUOTA_LIMIT_BYTES, QUOTA_WARN_RATIO, SKILLS,
    emptyState, emptyVocab, normalizeState, normalizeVocab, normalizeVocabSeeds, normalizeDailyQueue, hasLegacyData, readLegacy, writeMirrors,
    clearVocabMirrors, syncVocabMirror, estimateLocalUsage, quotaInfo, mergeStates,
    checksum, countsOf, compareCounts, makeBackup, parseBackup, inspectBackup, createImportSnapshot,
    computeStats, filterSessions, createStore,
    REVIEW_INTERVALS, normalizeSession, normalizeReview, sortReview, recordWrong, markReview,
    resolveReview, dueReviews, normalizeReminders, buildReminders
  };
  global.IELTSStorage = api;
  if (typeof globalThis !== 'undefined') globalThis.IELTSStorage = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
