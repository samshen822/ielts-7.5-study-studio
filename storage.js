'use strict';
/*
 * IELTS 7.5 Study Studio v0.3.0 — local persistence layer (author: @Sam).
 * IndexedDB is the primary store; localStorage is a synchronous cache /
 * fallback and the migration source for pre-v0.1 data. No network access.
 * Product ideas (overview stats, record filters, heatmap/trend, wrong-answer
 * analysis, backup/restore, goals) were inspired by gtiipoi/ielts-practice;
 * no code, question sources, word lists or assets were copied from it.
 */
(function (global) {
  const APP_VERSION = '0.3.0';
  const SCHEMA_VERSION = 1;
  const DB_NAME = 'ielts-7.5-study-studio';
  const DB_VERSION = 1;
  const STORE_NAME = 'kv';
  const STATE_KEY = 'state-v1';
  const CACHE_KEY = 'ielts-study-studio-v0.1-state';
  // v0.3 vocab-module mirror. Kept separate from LEGACY_KEYS.vocab, which
  // remains the pre-v0.1 personal vocabDeck array for older builds.
  const VOCAB_STATE_KEY = 'ielts-vocab-state-v1';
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
   *           days; due/last are 'YYYY-MM-DD' or ''.
   *   daily:  { 'YYYY-MM-DD': { new, review, correct, wrong } } counts.
   *   streak / lastStudyDate: consecutive study days and its last date.
   *   settings.newPerDay: daily new-word target (default 22, range 0-200;
   *           0 means review-only).
   * normalizeVocab whitelists and repairs every field, so old states and
   * backups without vocab (or with corrupted vocab) load safely.
   */
  const VOCAB_STATUSES = ['new', 'learning', 'review', 'mastered'];
  const VOCAB_DEFAULT_NEW_PER_DAY = 22;
  const DANGEROUS_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

  function emptyVocab() {
    return { cards: {}, daily: {}, streak: 0, lastStudyDate: '', settings: { newPerDay: VOCAB_DEFAULT_NEW_PER_DAY } };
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
      due: dateField(raw.due),
      interval: intField(raw.interval, 0, 0, 365),
      last: dateField(raw.last),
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
      path: { currentWeek: 1, doneTasks: {}, diagnostic: null, setSession: null },
      goals: { weeklyMinutes: 300, targetBand: 7.5 },
      reminders: { enabled: true, dailyTime: '20:00', wrongDue: true, streak: true, weeklyGoal: true, notifications: false, lastNotified: {} },
      meta: { createdAt: at, updatedAt: at, lastSavedAt: null, migratedFrom: null }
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
      if (item.reviewLevel >= REVIEW_INTERVALS.length - 1) { item.mastered = true; item.reviewed = true; item.status = 'mastered'; item.nextReviewAt = null; }
      else { item.reviewLevel += 1; item.reviewed = true; item.status = 'reviewed'; item.nextReviewAt = new Date(at.getTime() + REVIEW_INTERVALS[item.reviewLevel] * 86400000).toISOString(); }
    }
    if (action === 'reopen') item.lastReviewedAt = null;
    else item.lastReviewedAt = at.toISOString();
    return sortReview(list);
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
    // The localStorage mirror map carries it under VOCAB_STATE_KEY instead.
    base.vocab = normalizeVocab(src.vocab !== undefined ? src.vocab : src[VOCAB_STATE_KEY]);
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
      setSession: isObj(pathRaw.setSession) ? pathRaw.setSession : null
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
      migratedFrom: str(meta.migratedFrom) || null
    };
    return base;
  }

  function hasLegacyData(raw) {
    if (!isObj(raw)) return false;
    return [...Object.values(LEGACY_KEYS), VOCAB_STATE_KEY]
      .some((k) => raw[k] !== undefined && raw[k] !== null && raw[k] !== '');
  }

  function readLegacy(local) {
    const raw = {};
    for (const key of [...Object.values(LEGACY_KEYS), VOCAB_STATE_KEY]) {
      try {
        const value = local.getItem(key);
        if (value === null || value === undefined) continue;
        raw[key] = key === LEGACY_KEYS.writingTrack ? value : JSON.parse(value);
      } catch (_) { /* corrupted legacy entry: skip it, keep the rest */ }
    }
    return raw;
  }

  // Legacy mirrors keep older builds / exports readable and act as the
  // synchronous cache. They are written on every persist.
  function writeMirrors(local, state) {
    const s = normalizeState(state);
    local.setItem(CACHE_KEY, JSON.stringify(s));
    local.setItem(LEGACY_KEYS.main, JSON.stringify({
      sessions: s.sessions, plan: s.plan.plan, doneDays: s.plan.doneDays, selectedMonth: s.plan.selectedMonth
    }));
    local.setItem(LEGACY_KEYS.review, JSON.stringify(s.reviewQueue));
    local.setItem(LEGACY_KEYS.vocab, JSON.stringify(s.vocabDeck));
    local.setItem(LEGACY_KEYS.cambridge, JSON.stringify(s.cambridge));
    local.setItem(LEGACY_KEYS.writingDrafts, JSON.stringify(s.writing.drafts));
    local.setItem(LEGACY_KEYS.writingTrack, s.writing.track);
    // Written last, after every legacy field, so a failure here can never
    // leave older mirrors half-updated. LEGACY_KEYS.vocab above still holds
    // the old vocabDeck array, untouched by the v0.3 vocab module state.
    local.setItem(VOCAB_STATE_KEY, JSON.stringify(s.vocab));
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
      writingDrafts: Object.keys(s.writing.drafts).length,
      cambridgeAnswers: s.cambridge.answers.filter(Boolean).length,
      pathDoneTasks: Object.keys(s.path.doneTasks).length
    };
  }

  function makeBackup(state, exportedAt) {
    const data = normalizeState(state);
    return {
      app: 'ielts-7.5-study-studio',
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

  function parseBackup(input) {
    let raw = input;
    if (typeof input === 'string') {
      try { raw = JSON.parse(input); } catch (_) { throw new Error('备份文件不是有效的 JSON。'); }
    }
    if (!isObj(raw)) throw new Error('备份文件格式不正确。');
    if (raw.app && raw.app !== 'ielts-7.5-study-studio') throw new Error('这不是本应用的备份文件。');
    if (raw.schemaVersion !== undefined && Number(raw.schemaVersion) > SCHEMA_VERSION) {
      throw new Error(`备份 schema v${raw.schemaVersion} 高于当前支持的 v${SCHEMA_VERSION}，请先升级应用。`);
    }
    const data = normalizeState(raw);
    if (raw.checksum !== undefined) {
      const expectedSource = isObj(raw.data) ? normalizeState(raw.data) : data;
      let ok = checksum(expectedSource) === String(raw.checksum);
      if (!ok && isObj(raw.data) && raw.data.vocab === undefined) {
        // Pre-v0.3 backup: its checksum was computed over a state with no
        // vocab field, while normalizeState now adds the default vocab.
        // Accept the legacy checksum only when the file itself carries no
        // vocab, so deleting vocab from a v0.3 backup still fails.
        const legacySource = { ...expectedSource };
        delete legacySource.vocab;
        ok = checksum(legacySource) === String(raw.checksum);
      }
      if (!ok) {
        throw new Error('完整性校验失败：备份文件可能已损坏或被修改，未导入。');
      }
    }
    if (isObj(raw.counts)) {
      const actual = countsOf(data);
      for (const [key, value] of Object.entries(raw.counts)) {
        if (actual[key] !== undefined && actual[key] !== value) {
          throw new Error(`完整性校验失败：${key} 数量不一致，未导入。`);
        }
      }
    }
    return data;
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
   * the localStorage cache, then legacy migration). persist(state) writes
   * the localStorage cache/mirrors synchronously and IndexedDB async.
   * onStatus({mode, lastSavedAt, error}) reports 落库状态.
   */
  function createStore(options) {
    const opts = options || {};
    const local = opts.localStorage || null;
    const idbFactory = opts.indexedDB || null;
    const onStatus = typeof opts.onStatus === 'function' ? opts.onStatus : () => {};
    const timeoutMs = Math.max(50, num(opts.timeoutMs, 2500));
    let dbPromise = null;
    let mode = idbFactory ? 'indexeddb' : 'localstorage';
    let lastSavedAt = null;
    let writeChain = Promise.resolve();

    function report(error) {
      onStatus({ mode, lastSavedAt, error: error ? String(error.message || error) : null });
    }
    function db() {
      if (!dbPromise) dbPromise = openDb(idbFactory, timeoutMs);
      return dbPromise;
    }
    async function idbGet() {
      const database = await db();
      return withTimeout(idbRequest(database.transaction(STORE_NAME, 'readonly').objectStore(STORE_NAME).get(STATE_KEY)), timeoutMs, 'IndexedDB 读取超时，已降级本地保存');
    }
    async function idbPut(state) {
      const database = await db();
      await withTimeout(idbRequest(database.transaction(STORE_NAME, 'readwrite').objectStore(STORE_NAME).put(clone(state), STATE_KEY)), timeoutMs, 'IndexedDB 写入超时，已降级本地保存');
    }

    async function load() {
      let cached = null;
      let legacy = {};
      if (local) {
        try { cached = JSON.parse(local.getItem(CACHE_KEY) || 'null'); } catch (_) { cached = null; }
        legacy = readLegacy(local);
      }
      const localState = cached ? normalizeState(cached)
        : (hasLegacyData(legacy) ? { ...normalizeState(legacy), meta: { ...normalizeState(legacy).meta, migratedFrom: 'localStorage-legacy' } } : null);
      if (!idbFactory) {
        mode = 'localstorage';
        const state = localState || emptyState();
        lastSavedAt = state.meta.lastSavedAt;
        report(null);
        return { state, source: cached ? 'localstorage-cache' : (localState ? 'legacy-migration' : 'fresh') };
      }
      try {
        const stored = await idbGet();
        if (stored) {
          const idbState = normalizeState(stored);
          // A newer synchronous cache (e.g. IDB write was interrupted) wins.
          if (localState && String(localState.meta.updatedAt) > String(idbState.meta.updatedAt)) {
            await idbPut(localState);
            lastSavedAt = localState.meta.lastSavedAt;
            report(null);
            return { state: localState, source: 'localstorage-cache-newer' };
          }
          if (local) { try { writeMirrors(local, idbState); } catch (_) { /* cache refresh is best-effort */ } }
          lastSavedAt = idbState.meta.lastSavedAt;
          report(null);
          return { state: idbState, source: 'indexeddb' };
        }
        const state = localState || emptyState();
        await idbPut(state);
        lastSavedAt = state.meta.lastSavedAt;
        report(null);
        return { state, source: localState ? (cached ? 'localstorage-cache' : 'legacy-migration') : 'fresh' };
      } catch (error) {
        mode = 'localstorage';
        const state = localState || emptyState();
        lastSavedAt = state.meta.lastSavedAt;
        report(error);
        return { state, source: 'localstorage-fallback' };
      }
    }

    function persist(state) {
      const now = new Date().toISOString();
      const normalized = normalizeState(state);
      normalized.meta.updatedAt = now;
      normalized.meta.lastSavedAt = now;
      if (local) {
        try { writeMirrors(local, normalized); } catch (error) { report(error); }
      }
      lastSavedAt = now;
      if (!idbFactory || mode === 'localstorage') { report(null); return Promise.resolve(normalized); }
      writeChain = writeChain.then(() => idbPut(normalized)).then(() => report(null)).catch((error) => {
        mode = 'localstorage';
        report(error);
      });
      return writeChain.then(() => normalized);
    }

    return { load, persist, get mode() { return mode; }, get lastSavedAt() { return lastSavedAt; } };
  }

  const api = {
    APP_VERSION, SCHEMA_VERSION, DB_NAME, CACHE_KEY, LEGACY_KEYS, VOCAB_STATE_KEY, SKILLS,
    emptyState, normalizeState, normalizeVocab, hasLegacyData, readLegacy, writeMirrors,
    checksum, countsOf, makeBackup, parseBackup, computeStats, filterSessions, createStore,
    REVIEW_INTERVALS, normalizeSession, normalizeReview, sortReview, recordWrong, markReview, dueReviews, normalizeReminders, buildReminders
  };
  global.IELTSStorage = api;
  if (typeof globalThis !== 'undefined') globalThis.IELTSStorage = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
