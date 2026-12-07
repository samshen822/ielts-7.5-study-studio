'use strict';
/* v0.3.0 storage tests (@Sam): IndexedDB primary store, localStorage cache /
 * fallback, legacy migration, backup integrity, stats, filters and the
 * v0.3 vocab module state. */
const assert = require('node:assert');
const S = require('../storage.js');

function fakeLocal(seed = {}) {
  const map = new Map(Object.entries(seed));
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    _map: map
  };
}

// Minimal IndexedDB fake covering open/upgrade/transaction get+put.
function fakeIndexedDB() {
  const stores = new Map();
  const request = (result) => {
    const req = { result, error: null };
    queueMicrotask(() => req.onsuccess && req.onsuccess());
    return req;
  };
  return {
    _stores: stores,
    open() {
      const db = {
        objectStoreNames: { contains: (n) => stores.has(n) },
        createObjectStore: (n) => stores.set(n, new Map()),
        transaction: (name) => ({
          objectStore: () => ({
            get: (key) => request(stores.get(name).get(key)),
            put: (value, key) => { stores.get(name).set(key, value); return request(key); }
          })
        })
      };
      const req = { result: db, error: null };
      queueMicrotask(() => { if (req.onupgradeneeded) req.onupgradeneeded(); if (req.onsuccess) req.onsuccess(); });
      return req;
    }
  };
}

async function main() {
  // normalize: unified + legacy shapes, unsafe values repaired
  const legacy = {
    [S.LEGACY_KEYS.main]: { sessions: [{ date: '2026-12-01', skill: 'reading', minutes: 30 }], plan: [{ day: '一' }], doneDays: [0, 9, 'x'], selectedMonth: 99 },
    [S.LEGACY_KEYS.review]: [{ id: 'r1', title: '阅读 · 判断题', reviewed: false }],
    [S.LEGACY_KEYS.vocab]: [{ id: 'v1', word: 'allocate', meaning: '分配', dueAt: 0 }],
    [S.LEGACY_KEYS.cambridge]: { book: 'Cambridge IELTS 18', test: 'Test 2', section: '3', answers: ['B'], key: 'B', result: '匹配 1/10' },
    [S.LEGACY_KEYS.writingDrafts]: { task2: 'draft text' },
    [S.LEGACY_KEYS.writingTrack]: 'general'
  };
  const migrated = S.normalizeState(legacy);
  assert.strictEqual(migrated.plan.selectedMonth, 12);
  assert.deepStrictEqual(migrated.plan.doneDays, [0]);
  assert.strictEqual(migrated.cambridge.answers.length, 40);
  assert.strictEqual(migrated.cambridge.answers[0], 'B');
  assert.strictEqual(migrated.writing.track, 'general');
  assert.strictEqual(migrated.writing.drafts.task2, 'draft text');
  assert.strictEqual(migrated.vocabDeck.length, 1); // old personal deck kept
  assert.deepStrictEqual(migrated.vocab, { cards: {}, daily: {}, streak: 0, lastStudyDate: '', settings: { newPerDay: 22 } });
  console.log('PASS 旧 localStorage 数据迁移为统一状态');

  // backup round-trip + integrity
  const state = S.normalizeState({
    ...migrated,
    attempts: [{ skill: 'reading', kind: 'practice', title: '判断题', correct: 1, total: 1, date: '2026-12-06', at: '2026-12-06T10:00:00.000Z' }],
    position: { skill: 'listening', indexes: { listening: 2 }, listenView: 'cambridge', listenType: 'notes' }
  });
  const backup = S.makeBackup(state, '2026-12-06T12:00:00.000Z');
  assert.strictEqual(S.APP_VERSION, '0.3.0');
  assert.strictEqual(backup.version, '0.3.0');
  assert.strictEqual(backup.author, '@Sam');
  assert.strictEqual(backup.selectedMonth, 12); // legacy mirror readable by old tooling
  const restored = S.parseBackup(JSON.stringify(backup));
  assert.strictEqual(restored.attempts.length, 1);
  assert.strictEqual(restored.position.skill, 'listening');
  assert.strictEqual(restored.position.indexes.listening, 2);
  console.log('PASS 完整 JSON 导出/导入恢复（含练习位置）');

  const tampered = JSON.parse(JSON.stringify(backup));
  tampered.data.sessions[0].minutes = 999;
  assert.throws(() => S.parseBackup(tampered), /完整性校验失败/);
  assert.throws(() => S.parseBackup('{bad json'), /不是有效的 JSON/);
  assert.throws(() => S.parseBackup({ app: 'other-app', data: {} }), /不是本应用/);
  assert.throws(() => S.parseBackup({ app: 'ielts-7.5-study-studio', schemaVersion: 99, data: {} }), /高于当前支持/);
  const legacyBackup = S.parseBackup({ exportedAt: 'x', sessions: [], plan: [], doneDays: [], selectedMonth: 3, reviewQueue: [], vocabDeck: [] });
  assert.strictEqual(legacyBackup.plan.selectedMonth, 3);
  assert.deepStrictEqual(legacyBackup.vocab, S.normalizeVocab(null)); // pre-vocab backup gets defaults
  console.log('PASS 备份完整性校验与旧版备份兼容');

  // stats / filters / achievements
  const today = new Date(2026, 11, 6, 12, 0, 0);
  const statsState = S.normalizeState({
    sessions: [
      { date: '2026-12-06', skill: 'reading', minutes: 40, question: '判断题', note: '定位' },
      { date: '2026-12-05', skill: 'listening', minutes: 20, question: 'Section 1', note: '' },
      { date: '2026-10-01', skill: 'reading', minutes: 60, question: '旧记录', note: '' }
    ],
    attempts: [
      { skill: 'reading', correct: 3, total: 4, date: '2026-12-06' },
      { skill: 'listening', correct: 1, total: 2, date: '2026-12-05' }
    ],
    reviewQueue: [{ title: '阅读 · 判断题', reviewed: false }],
    goals: { weeklyMinutes: 100, targetBand: 7.5 }
  });
  const stats = S.computeStats(statsState, today);
  assert.strictEqual(stats.totalMinutes, 120);
  assert.strictEqual(stats.accuracy, 67);
  assert.strictEqual(stats.bySkill.reading.accuracy, 75);
  assert.strictEqual(stats.bySkill.reading.pendingReview, 1);
  assert.strictEqual(stats.heatmap.length, 84);
  assert.strictEqual(stats.trend.length, 14);
  assert.strictEqual(stats.weekMinutes, 60);
  assert.strictEqual(stats.weeklyGoalPercent, 60);
  assert.ok(stats.achievements.find((a) => a.id === 'first-session').unlocked);
  assert.strictEqual(S.filterSessions(statsState.sessions, { skill: 'reading' }).length, 2);
  assert.strictEqual(S.filterSessions(statsState.sessions, { query: '定位' }).length, 1);
  assert.strictEqual(S.filterSessions(statsState.sessions, { from: '2026-12-01' }).length, 2);
  console.log('PASS 总览统计/热力图/趋势/错题分析/成就/记录筛选');

  // IndexedDB primary + legacy migration on first load
  const local = fakeLocal(Object.fromEntries(Object.entries(legacy).map(([k, v]) => [k, typeof v === 'string' ? v : JSON.stringify(v)])));
  const idb = fakeIndexedDB();
  const statuses = [];
  const store = S.createStore({ localStorage: local, indexedDB: idb, onStatus: (s) => statuses.push(s) });
  const first = await store.load();
  assert.strictEqual(first.source, 'legacy-migration');
  assert.strictEqual(first.state.writing.drafts.task2, 'draft text');
  assert.ok(idb._stores.get('kv').has('state-v1'), '迁移后写入 IndexedDB');
  console.log('PASS 首次加载迁移旧数据并落库 IndexedDB');

  first.state.sessions.push({ date: '2026-12-06', skill: 'writing', minutes: 25 });
  await store.persist(first.state);
  assert.strictEqual(store.mode, 'indexeddb');
  assert.ok(store.lastSavedAt);
  assert.ok(JSON.parse(local.getItem(S.CACHE_KEY)).sessions.length === 2, 'localStorage 同步缓存');
  assert.ok(JSON.parse(local.getItem(S.LEGACY_KEYS.main)).sessions.length === 2, '旧键镜像同步');
  const second = await S.createStore({ localStorage: fakeLocal(), indexedDB: idb }).load();
  assert.strictEqual(second.source, 'indexeddb');
  assert.strictEqual(second.state.sessions.length, 2);
  console.log('PASS IndexedDB 为主存储，localStorage 同步缓存/镜像');

  // fallback when IndexedDB is unavailable or broken
  const noIdbLocal = fakeLocal();
  const fallback = S.createStore({ localStorage: noIdbLocal, indexedDB: null });
  const fbState = (await fallback.load()).state;
  fbState.sessions.push({ date: '2026-12-06', skill: 'speaking', minutes: 10 });
  await fallback.persist(fbState);
  assert.strictEqual(fallback.mode, 'localstorage');
  assert.strictEqual(JSON.parse(noIdbLocal.getItem(S.CACHE_KEY)).sessions.length, 1);
  const broken = S.createStore({
    localStorage: fakeLocal(),
    indexedDB: { open() { const req = { error: new Error('blocked') }; queueMicrotask(() => req.onerror && req.onerror()); return req; } }
  });
  assert.strictEqual((await broken.load()).source, 'localstorage-fallback');
  console.log('PASS IndexedDB 不可用时降级 localStorage');


  // v0.2.0: timing fields, wrong-answer intervals, reminders, IDB timeout
  const timed = S.normalizeState({ sessions: [{ skill: 'reading', minutes: 2, startedAt: '2026-12-06T10:00:00.000Z', endedAt: '2026-12-06T10:01:30.000Z' }],
    attempts: [{ skill: 'reading', correct: 0, total: 1, startedAt: '2026-12-06T10:00:00.000Z', endedAt: '2026-12-06T10:00:45.000Z', durationSec: 45 }] });
  assert.strictEqual(timed.sessions[0].durationSec, 90);
  assert.strictEqual(timed.attempts[0].durationSec, 45);
  let queue = S.recordWrong([], { id: 'q1', title: '阅读 · 判断题', questionTitle: '判断题', skill: 'reading', myAnswer: 'TRUE', correctAnswer: 'FALSE', reason: '定位错' }, new Date('2026-12-06T10:00:00Z'));
  assert.strictEqual(queue[0].errorCount, 1);
  assert.strictEqual(queue[0].nextReviewAt, '2026-12-07T10:00:00.000Z');
  queue = S.recordWrong(queue, { id: 'q1', title: '阅读 · 判断题', questionTitle: '判断题', skill: 'reading', myAnswer: 'NOT GIVEN', correctAnswer: 'FALSE' }, new Date('2026-12-07T10:00:00Z'));
  assert.strictEqual(queue.length, 1); assert.strictEqual(queue[0].errorCount, 2); assert.strictEqual(queue[0].priority, 2);
  assert.strictEqual(S.dueReviews(queue, new Date('2026-12-08T10:00:00Z')).length, 1);
  queue = S.markReview(queue, 'q1', 'reviewed', new Date('2026-12-08T10:00:00Z'));
  assert.strictEqual(queue[0].reviewed, true);
  assert.strictEqual(queue[0].status, 'reviewed');
  assert.strictEqual(queue[0].lastReviewedAt, '2026-12-08T10:00:00.000Z');
  assert.strictEqual(queue[0].nextReviewAt, '2026-12-11T10:00:00.000Z'); // 3-day interval
  assert.strictEqual(S.normalizeReview({ id: 'q3', title: '旧错题', status: 'reviewed' }).reviewed, true);
  const reopened = S.markReview(queue, 'q1', 'reopen', new Date('2026-12-09T10:00:00Z'));
  assert.strictEqual(reopened[0].reviewed, false);
  assert.strictEqual(reopened[0].status, 'pending');
  assert.strictEqual(reopened[0].lastReviewedAt, null);
  queue = S.markReview(queue, 'q1', 'mastered', new Date('2026-12-11T10:00:00Z'));
  assert.strictEqual(queue[0].mastered, true); assert.strictEqual(S.dueReviews(queue, new Date('2027-01-01Z')).length, 0);
  const reminders = S.buildReminders({ sessions: [{ date: '2026-12-05', skill: 'reading', minutes: 30 }],
    reviewQueue: [{ id: 'q2', title: '听力错题', nextReviewAt: '2026-12-06T09:00:00.000Z' }],
    reminders: { enabled: true, dailyTime: '20:00' }, goals: { weeklyMinutes: 300 } }, new Date(2026, 11, 6, 21, 0));
  assert.deepStrictEqual(reminders.map((r) => r.id), ['daily', 'wrong-due', 'streak', 'weekly-goal']);
  assert.strictEqual(S.normalizeState({ reminders: { dailyTime: 'bad' } }).reminders.dailyTime, '20:00');
  const hanging = S.createStore({ localStorage: fakeLocal(), timeoutMs: 50,
    indexedDB: { open() { return { error: null }; } } });
  const hung = await hanging.load();
  assert.strictEqual(hung.source, 'localstorage-fallback');
  assert.strictEqual(hanging.mode, 'localstorage');
  assert.deepStrictEqual(S.REVIEW_INTERVALS,[1,3,7,14,30]);
  const pathState=S.normalizeState({path:{currentWeek:99,doneTasks:{'W01-D1':true,'W01-D2':false},diagnostic:{overall:7.5},setSession:{skill:'listening',set:1,results:{}}},attempts:[{skill:'foundation',correct:1,total:1,questionId:'F-VOC-001',questionType:'词汇',topic:'education',set:0,group:'vocabulary'}],position:{skill:'foundation',indexes:{foundation:12},listenType:'map'}});
  assert.strictEqual(pathState.path.currentWeek,52);assert.deepStrictEqual(pathState.path.doneTasks,{'W01-D1':true});
  assert.strictEqual(pathState.attempts[0].questionId,'F-VOC-001');assert.strictEqual(pathState.position.indexes.foundation,12);assert.strictEqual(pathState.position.listenType,'map');
  console.log('PASS v0.2.0 计时字段/错题间隔复习/提醒规则/IndexedDB 超时降级/52周路径状态');

  // v0.3.0 vocab module: backup round-trip, old-state compat, field cleaning
  const vocabState = S.normalizeState({
    vocabDeck: [{ id: 'v1', word: 'allocate', meaning: '分配', dueAt: 0 }],
    vocab: {
      cards: {
        allocate: { status: 'review', fav: true, hard: false, wrong: 1, due: '2026-12-09', interval: 3, last: '2026-12-06', seen: 4, correct: 3 },
        abandon: { status: 'new', fav: false, hard: true, wrong: 0, due: '', interval: 0, last: '', seen: 0, correct: 0 }
      },
      daily: { '2026-12-06': { new: 22, review: 5, correct: 20, wrong: 7 } },
      streak: 6, lastStudyDate: '2026-12-06', settings: { newPerDay: 30 }
    }
  });
  assert.deepStrictEqual(S.emptyState().vocab, { cards: {}, daily: {}, streak: 0, lastStudyDate: '', settings: { newPerDay: 22 } });
  const vocabBackup = S.makeBackup(vocabState, '2026-12-06T12:00:00.000Z');
  assert.strictEqual(vocabBackup.version, '0.3.0');
  assert.strictEqual(vocabBackup.counts.vocabCards, 2);
  assert.strictEqual(vocabBackup.counts.vocabDailyDays, 1);
  assert.deepStrictEqual(vocabBackup.vocab, vocabState.vocab); // top-level mirror
  assert.deepStrictEqual(S.countsOf(vocabState).vocabCards, 2);
  const vocabRestored = S.parseBackup(JSON.stringify(vocabBackup));
  assert.deepStrictEqual(vocabRestored.vocab, vocabState.vocab);
  assert.strictEqual(vocabRestored.vocabDeck.length, 1); // old deck untouched
  // checksum covers vocab: changing a card changes it, tampering is caught
  const vocabChanged = S.normalizeState({ ...vocabState, vocab: { ...vocabState.vocab, streak: 7 } });
  assert.notStrictEqual(S.checksum(vocabChanged), S.checksum(vocabState));
  const vocabTampered = JSON.parse(JSON.stringify(vocabBackup));
  vocabTampered.data.vocab.cards.allocate.correct = 99;
  assert.throws(() => S.parseBackup(vocabTampered), /完整性校验失败/);
  const vocabCountTampered = JSON.parse(JSON.stringify(vocabBackup));
  vocabCountTampered.counts.vocabCards = 5;
  assert.throws(() => S.parseBackup(vocabCountTampered), /vocabCards 数量不一致/);
  console.log('PASS v0.3.0 单词状态备份往返（counts/checksum 含 vocab）');

  // pre-v0.3 state and backup (no vocab anywhere) still load with defaults;
  // the old checksum was computed without a vocab field and must verify.
  const oldState = S.normalizeState({ sessions: [{ date: '2026-12-01', skill: 'reading', minutes: 10 }] });
  assert.deepStrictEqual(oldState.vocab, S.normalizeVocab(undefined));
  const oldData = JSON.parse(JSON.stringify(oldState));
  delete oldData.vocab;
  const oldCounts = S.countsOf(oldState);
  delete oldCounts.vocabCards; delete oldCounts.vocabDailyDays;
  const oldBackup = { app: 'ielts-7.5-study-studio', version: '0.2.0', author: '@Sam', schemaVersion: 1,
    exportedAt: '2026-12-01T12:00:00.000Z', counts: oldCounts, checksum: S.checksum(oldData), data: oldData };
  const oldRestored = S.parseBackup(JSON.stringify(oldBackup));
  assert.strictEqual(oldRestored.sessions.length, 1);
  assert.deepStrictEqual(oldRestored.vocab, S.normalizeVocab(null));
  // ...but stripping vocab out of a v0.3 backup is tampering, not legacy
  const stripped = JSON.parse(JSON.stringify(vocabBackup));
  delete stripped.data.vocab;
  assert.throws(() => S.parseBackup(stripped), /完整性校验失败/);
  console.log('PASS v0.3.0 旧状态/旧备份兼容（默认 vocab、旧 checksum 可验）');

  // illegal vocab fields are cleaned, never trusted as-is
  const dirty = S.normalizeVocab(JSON.parse(`{
    "cards": {
      "good": {"status":"mastered","fav":true,"hard":true,"wrong":2,"due":"2026-12-10","interval":14,"last":"2026-11-26","seen":9,"correct":7,"junk":"x"},
      "bad-status": {"status":"known","fav":"yes","hard":1,"wrong":-3,"due":"2026-02-30","interval":9999,"last":"not-a-date","seen":"x","correct":null},
      "inconsistent": {"status":"learning","wrong":2,"due":"2026-12-07T08:00:00.000Z","interval":-1,"last":"","seen":1,"correct":3},
      "not-a-card": 42,
      "__proto__": {"status":"new"},
      "": {"status":"new"}
    },
    "daily": {
      "2026-12-06": {"new":22,"review":-1,"correct":"18","wrong":true},
      "2026-12-05": 15,
      "2026-13-01": {"new":5},
      "garbage": {"new":5}
    },
    "streak": -4, "lastStudyDate": "2026-02-30", "settings": {"newPerDay": 9999}
  }`));
  assert.deepStrictEqual(Object.keys(dirty.cards).sort(), ['bad-status', 'good', 'inconsistent']);
  assert.deepStrictEqual(dirty.cards.good, { status: 'mastered', fav: true, hard: true, wrong: 2, due: '2026-12-10', interval: 14, last: '2026-11-26', seen: 9, correct: 7 });
  assert.deepStrictEqual(dirty.cards['bad-status'], { status: 'new', fav: false, hard: false, wrong: 0, due: '', interval: 365, last: '', seen: 0, correct: 0 });
  assert.strictEqual(dirty.cards.inconsistent.seen, 5); // repaired to correct + wrong
  assert.strictEqual(dirty.cards.inconsistent.interval, 0);
  assert.strictEqual(dirty.cards.inconsistent.due, '2026-12-07'); // ISO datetime -> date
  assert.deepStrictEqual(dirty.daily, {
    '2026-12-05': { new: 15, review: 0, correct: 0, wrong: 0 },
    '2026-12-06': { new: 22, review: 0, correct: 18, wrong: 0 }
  });
  assert.strictEqual(dirty.streak, 0);
  assert.strictEqual(dirty.lastStudyDate, '');
  assert.strictEqual(dirty.settings.newPerDay, 200); // clamped to range
  assert.strictEqual(S.normalizeVocab({ settings: { newPerDay: 'abc' } }).settings.newPerDay, 22);
  assert.strictEqual(S.normalizeVocab({ settings: { newPerDay: 0 } }).settings.newPerDay, 0); // review-only allowed
  assert.strictEqual(S.normalizeVocab({ settings: { newPerDay: -5 } }).settings.newPerDay, 0);
  assert.strictEqual(S.normalizeVocab({ streak: 3.6 }).streak, 4);
  assert.deepStrictEqual(S.normalizeVocab('nope'), S.normalizeVocab(null));
  assert.deepStrictEqual(S.normalizeState({ vocab: [1, 2] }).vocab, S.normalizeVocab(null));
  console.log('PASS v0.3.0 单词非法字段清洗（status/fav/hard/计数/日期/设置范围）');

  // mirrors: vocab round-trips via its own key, legacy fields keep old shape
  const mirrorLocal = fakeLocal();
  S.writeMirrors(mirrorLocal, vocabState);
  assert.deepStrictEqual(JSON.parse(mirrorLocal.getItem(S.LEGACY_KEYS.vocab)), vocabState.vocabDeck);
  assert.deepStrictEqual(JSON.parse(mirrorLocal.getItem(S.VOCAB_STATE_KEY)), vocabState.vocab);
  assert.deepStrictEqual(JSON.parse(mirrorLocal.getItem(S.CACHE_KEY)).vocab, vocabState.vocab);
  const mirrorRestored = S.normalizeState(S.readLegacy(mirrorLocal));
  assert.deepStrictEqual(mirrorRestored.vocab, vocabState.vocab);
  assert.deepStrictEqual(mirrorRestored.vocabDeck, vocabState.vocabDeck);
  assert.strictEqual(S.hasLegacyData(S.readLegacy(mirrorLocal)), true);
  const corruptLocal = fakeLocal({ [S.VOCAB_STATE_KEY]: '{bad json', [S.LEGACY_KEYS.writingTrack]: 'general' });
  assert.deepStrictEqual(S.normalizeState(S.readLegacy(corruptLocal)).vocab, S.normalizeVocab(null));
  console.log('PASS v0.3.0 镜像读写不破坏旧字段（vocab 独立键、旧词卡数组不变）');

  console.log('\nSTORAGE PASS');
}
main().catch((error) => { console.error(error); process.exit(1); });
