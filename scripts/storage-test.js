'use strict';
/* v0.4.0 storage tests (@Sam): IndexedDB primary store, localStorage cache /
 * fallback, legacy migration, backup integrity, stats, filters and the
 * v0.3 vocab module state. */
const assert = require('node:assert');
const S = require('../storage.js');

function fakeLocal(seed = {}, capacityBytes = Infinity) {
  const map = new Map(Object.entries(seed));
  const local = {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => {
      const next = new Map(map); next.set(k, String(v));
      let bytes = 0;
      for (const [key, value] of next) bytes += (key.length + value.length) * 2;
      if (bytes > capacityBytes) {
        const error = new Error('quota exceeded'); error.name = 'QuotaExceededError'; throw error;
      }
      map.set(k, String(v));
    },
    removeItem: (k) => map.delete(k),
    key: (i) => [...map.keys()][i] ?? null,
    _map: map,
    _setCapacity: (n) => { capacityBytes = n; }
  };
  Object.defineProperty(local, 'length', { get: () => map.size });
  return local;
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
  assert.deepStrictEqual(migrated.vocab, { cards: {}, daily: {}, streak: 0, lastStudyDate: '', settings: { newPerDay: 22 }, updatedAt: '', seeds: [] });
  console.log('PASS 旧 localStorage 数据迁移为统一状态');

  // backup round-trip + integrity
  const state = S.normalizeState({
    ...migrated,
    attempts: [{ skill: 'reading', kind: 'practice', title: '判断题', correct: 1, total: 1, date: '2026-12-06', at: '2026-12-06T10:00:00.000Z' }],
    position: { skill: 'listening', indexes: { listening: 2 }, listenView: 'cambridge', listenType: 'notes' }
  });
  const backup = S.makeBackup(state, '2026-12-06T12:00:00.000Z');
  assert.strictEqual(S.APP_VERSION, '0.5.0');
  assert.strictEqual(backup.version, '0.5.0');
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
  assert.strictEqual(local.getItem(S.LEGACY_KEYS.main), null, '旧键镜像不再写入（只留一份缓存）');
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

  // v0.4.0 vocab module: backup round-trip, old-state compat, field cleaning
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
  assert.deepStrictEqual(S.emptyState().vocab, { cards: {}, daily: {}, streak: 0, lastStudyDate: '', settings: { newPerDay: 22 }, updatedAt: '', seeds: [] });
  const vocabBackup = S.makeBackup(vocabState, '2026-12-06T12:00:00.000Z');
  assert.strictEqual(vocabBackup.version, '0.5.0');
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
  console.log('PASS v0.4.0 单词状态备份往返（counts/checksum 含 vocab）');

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
  console.log('PASS v0.4.0 旧状态/旧备份兼容（默认 vocab、旧 checksum 可验）');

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
  assert.strictEqual(dirty.cards.inconsistent.due, '2026-12-07T08:00:00.000Z'); // ISO datetime keeps time of day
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
  console.log('PASS v0.4.0 单词非法字段清洗（status/fav/hard/计数/日期/设置范围）');

  // mirrors: ONE localStorage copy (CACHE_KEY). Stale split legacy mirrors
  // and both vocab mirrors are removed so state is not duplicated 2-3x
  // against quota; legacy keys remain readable for migration only.
  const mirrorLocal = fakeLocal({
    [S.LEGACY_KEYS.main]: '{"sessions":[]}',
    [S.LEGACY_KEYS.vocab]: '[]',
    [S.VOCAB_STATE_KEY]: '{"cards":{"ghost":{}}}',
    [S.VOCAB_MIRROR_KEY]: '{"cards":{"ghost":{}}}'
  });
  const mirrorInfo = S.writeMirrors(mirrorLocal, vocabState);
  assert.deepStrictEqual(JSON.parse(mirrorLocal.getItem(S.CACHE_KEY)).vocab, vocabState.vocab);
  assert.deepStrictEqual(JSON.parse(mirrorLocal.getItem(S.CACHE_KEY)).vocabDeck, vocabState.vocabDeck);
  for (const key of [...Object.values(S.LEGACY_KEYS), ...S.VOCAB_MIRROR_KEYS]) {
    assert.strictEqual(mirrorLocal.getItem(key), null, `stale mirror removed: ${key}`);
  }
  assert.ok(mirrorInfo.cacheBytes > 0 && mirrorInfo.quotaWarning === null);
  const corruptLocal = fakeLocal({ [S.VOCAB_STATE_KEY]: '{bad json', [S.LEGACY_KEYS.writingTrack]: 'general' });
  assert.deepStrictEqual(S.normalizeState(S.readLegacy(corruptLocal)).vocab, S.normalizeVocab(null));
  console.log('PASS 镜像只留一份缓存（旧拆分镜像与单词镜像清理）');

  // ---- P0: arbitrary JSON must not overwrite state; legacy shapes pass ----
  assert.throws(() => S.parseBackup('{}'), /缺少 app 标识/);
  assert.throws(() => S.parseBackup('{"foo":1}'), /缺少 app 标识/);
  assert.throws(() => S.parseBackup('{"sessions":[]}'), /缺少 app 标识/);
  assert.throws(() => S.parseBackup('[1,2,3]'), /格式不正确/);
  assert.throws(() => S.parseBackup({ app: 'ielts-7.5-study-studio' }), /缺少状态数据/);
  assert.throws(() => S.parseBackup({ app: 'ielts-7.5-study-studio', data: { foo: 1 } }), /缺少状态数据/);
  assert.throws(() => S.parseBackup({ app: 'ielts-7.5-study-studio', data: 'x' }), /data 不是对象/);
  const studyTools = S.parseBackup({ exportedAt: '2026-12-01T00:00:00.000Z', reviewQueue: [{ id: 'r9', title: '错题' }], vocabDeck: [{ id: 'v9', word: 'x' }] });
  assert.strictEqual(studyTools.reviewQueue.length, 1);
  assert.strictEqual(S.inspectBackup({ exportedAt: 'x', reviewQueue: [], vocabDeck: [] }).legacy, 'legacy-study-tools');
  assert.strictEqual(S.inspectBackup(backup).legacy, null);
  console.log('PASS 误导入拒绝（任意 JSON/缺 app/空 data）与旧版合法备份兼容');

  // v0.3 backup without vocab.updatedAt / meta.revision still verifies
  const preFixData = JSON.parse(JSON.stringify(vocabState));
  delete preFixData.vocab.updatedAt;
  delete preFixData.meta.revision;
  const preFixBackup = { app: 'ielts-7.5-study-studio', version: '0.3.0', author: '@Sam', schemaVersion: 1,
    exportedAt: '2026-12-06T12:00:00.000Z', counts: S.countsOf(vocabState), checksum: S.checksum(preFixData), data: preFixData };
  assert.strictEqual(S.parseBackup(JSON.stringify(preFixBackup)).vocab.cards.allocate.correct, 3);
  // vocab.updatedAt + due time-of-day survive normalize/backup round-trip
  const timedVocab = S.normalizeVocab({ cards: { a: { status: 'learning', due: '2026-12-09T15:30:00.000Z', last: '2026-12-06T09:15:00.000Z', seen: 1, correct: 1 } },
    updatedAt: '2026-12-06T09:15:00.000Z' });
  assert.strictEqual(timedVocab.cards.a.due, '2026-12-09T15:30:00.000Z');
  assert.strictEqual(timedVocab.updatedAt, '2026-12-06T09:15:00.000Z');
  const timedRestored = S.parseBackup(JSON.stringify(S.makeBackup(S.normalizeState({ vocab: timedVocab }))));
  assert.deepStrictEqual(timedRestored.vocab, timedVocab);
  console.log('PASS 旧 checksum 兼容 + vocab.updatedAt/到期时分保留');

  // counts comparison / inspect / snapshot APIs
  const inspected = S.inspectBackup(backup, vocabState);
  assert.strictEqual(inspected.counts.sessions, 1);
  assert.strictEqual(inspected.currentCounts.vocabCards, 2);
  assert.strictEqual(inspected.diff.vocabCards.delta, -2);
  assert.ok(inspected.warnings.some((w) => w.includes('vocabCards')));
  const snapshotBackup = S.createImportSnapshot(vocabState, '2026-12-07T00:00:00.000Z');
  assert.strictEqual(S.parseBackup(JSON.stringify(snapshotBackup)).vocab.cards.allocate.correct, 3);
  console.log('PASS inspectBackup counts 对比与导入前快照 API');

  // ---- P0: quota failure is visible and sticky; warning before full ----
  const quotaLocal = fakeLocal({}, 400); // far too small for the cache copy
  const quotaStatuses = [];
  const quotaStore = S.createStore({ localStorage: quotaLocal, indexedDB: fakeIndexedDB(), onStatus: (s) => quotaStatuses.push(s) });
  const quotaLoaded = await quotaStore.load();
  const quotaSaved = await quotaStore.persist({ ...quotaLoaded.state, sessions: [{ date: '2026-12-06', skill: 'reading', minutes: 30, note: 'x'.repeat(500) }] });
  assert.ok(quotaSaved.meta.revision >= 1);
  let lastStatus = quotaStatuses[quotaStatuses.length - 1];
  assert.strictEqual(lastStatus.mode, 'indexeddb', 'IDB 成功');
  assert.ok(lastStatus.mirrorError && /配额不足/.test(lastStatus.mirrorError), '配额失败可见');
  assert.ok(lastStatus.error === lastStatus.mirrorError, 'IDB 成功不清除镜像错误');
  quotaLocal._setCapacity(Infinity);
  await quotaStore.persist({ ...quotaSaved, sessions: quotaSaved.sessions });
  lastStatus = quotaStatuses[quotaStatuses.length - 1];
  assert.strictEqual(lastStatus.mirrorError, null, '镜像成功后才清除镜像错误');
  assert.strictEqual(lastStatus.error, null);
  assert.throws(() => S.writeMirrors(fakeLocal({}, 10), vocabState), (e) => e.code === 'QUOTA_EXCEEDED');
  const warnInfo = S.writeMirrors(fakeLocal(), vocabState, { quotaLimitBytes: 1000, quotaWarnRatio: 0.5 });
  assert.ok(warnInfo.quotaWarning && /接近配额/.test(warnInfo.quotaWarning), '配额预警');
  assert.ok(S.estimateLocalUsage(quotaLocal) > 0);
  console.log('PASS 配额失败可见/粘性错误/配额预警');

  // ---- P0: import clears vocab mirrors (no resurrection) + remount ----
  const richVocab = { cards: { allocate: { status: 'review', due: '2026-12-09T10:00:00.000Z', interval: 3, last: '2026-12-06T10:00:00.000Z', seen: 4, correct: 3, wrong: 1 } },
    daily: {}, streak: 3, lastStudyDate: '2026-12-06', settings: { newPerDay: 22 }, updatedAt: '2026-12-06T10:00:00.000Z' };
  const importLocal = fakeLocal({
    [S.VOCAB_MIRROR_KEY]: JSON.stringify(richVocab),
    [S.VOCAB_STATE_KEY]: JSON.stringify(richVocab)
  });
  const remounts = [];
  const importStore = S.createStore({ localStorage: importLocal, indexedDB: fakeIndexedDB(), onRemount: (d) => remounts.push(d) });
  const beforeImport = await importStore.load();
  assert.strictEqual(Object.keys(beforeImport.state.vocab.cards).length, 1, '镜像单词先被迁移');
  // simulate vocab.js writing its mirror again after load
  importLocal.setItem(S.VOCAB_MIRROR_KEY, JSON.stringify(richVocab));
  importLocal.setItem(S.VOCAB_STATE_KEY, JSON.stringify(richVocab));
  const emptyBackup = S.makeBackup(S.normalizeState({ sessions: [{ date: '2026-12-01', skill: 'reading', minutes: 10 }] }));
  const importResult = await importStore.importBackup(JSON.stringify(emptyBackup));
  assert.deepStrictEqual(importResult.state.vocab.cards, {});
  assert.strictEqual(importLocal.getItem(S.VOCAB_MIRROR_KEY), null, 'vocab 镜像已清除');
  assert.strictEqual(importLocal.getItem(S.VOCAB_STATE_KEY), null, 'storage 单词镜像已清除');
  assert.deepStrictEqual(JSON.parse(importLocal.getItem(S.CACHE_KEY)).vocab.cards, {});
  assert.strictEqual(remounts.length, 1, '发出 remount 信号');
  assert.strictEqual(remounts[0].reason, 'import');
  assert.strictEqual(importResult.snapshot.counts.vocabCards, 1, '导入前快照保留旧单词');
  assert.strictEqual(S.parseBackup(JSON.stringify(importResult.snapshot)).vocab.cards.allocate.correct, 3);
  assert.ok(importResult.warnings.some((w) => w.includes('vocabCards')));
  const shrinkStore = S.createStore({ localStorage: fakeLocal(), indexedDB: fakeIndexedDB() });
  await shrinkStore.load();
  await shrinkStore.persist({ ...shrinkStore.state, vocab: richVocab });
  await assert.rejects(() => shrinkStore.importBackup(JSON.stringify(emptyBackup), { allowShrink: false }),
    (e) => e.code === 'IMPORT_SHRINKS' && e.snapshot.counts.vocabCards === 1);
  assert.strictEqual(Object.keys(shrinkStore.state.vocab.cards).length, 1, '拒绝后状态不变');
  console.log('PASS 导入清单词镜像防复活 + remount + 快照 + allowShrink');

  // ---- P0: multi-tab broadcast + stale revision rejected ----
  const bus = new Set();
  const fakeChannel = () => {
    const ch = { listeners: new Set(),
      postMessage: (msg) => { for (const other of bus) if (other !== ch) for (const fn of other.listeners) fn({ data: msg }); },
      addEventListener: (type, fn) => ch.listeners.add(fn),
      removeEventListener: (type, fn) => ch.listeners.delete(fn),
      close: () => bus.delete(ch) };
    bus.add(ch);
    return ch;
  };
  const sharedLocal = fakeLocal();
  const sharedIdb = fakeIndexedDB();
  const externalSeen = [];
  const tabA = S.createStore({ localStorage: sharedLocal, indexedDB: sharedIdb, broadcastChannel: fakeChannel() });
  const tabB = S.createStore({ localStorage: sharedLocal, indexedDB: sharedIdb, broadcastChannel: fakeChannel(),
    onExternalChange: (d) => externalSeen.push(d) });
  const aLoaded = await tabA.load();
  const bLoaded = await tabB.load();
  const aSaved = await tabA.persist({ ...aLoaded.state, sessions: [{ date: '2026-12-06', skill: 'reading', minutes: 20 }] });
  assert.strictEqual(externalSeen.length, 1, 'B 收到跨标签广播');
  assert.strictEqual(externalSeen[0].state.sessions.length, 1);
  assert.strictEqual(tabB.revision, aSaved.meta.revision);
  await assert.rejects(() => tabB.persist({ ...bLoaded.state, sessions: [] }),
    (e) => e.code === 'STALE_REVISION', '旧 revision 保存被拒绝');
  assert.strictEqual(JSON.parse(sharedLocal.getItem(S.CACHE_KEY)).sessions.length, 1, '新数据未被旧标签覆盖');
  const bSaved = await tabB.persist({ ...externalSeen[0].state, sessions: [...externalSeen[0].state.sessions, { date: '2026-12-06', skill: 'listening', minutes: 15 }] });
  assert.ok(bSaved.meta.revision > aSaved.meta.revision, '采用新 meta 后可保存且 revision 单调');
  tabA.close(); tabB.close();
  console.log('PASS 多标签广播 + revision 防旧覆盖新');

  // storage-event path (no BroadcastChannel): signal key drives sync
  const storageListeners = new Set();
  const fakeTarget = { addEventListener: (t, fn) => storageListeners.add(fn),
    removeEventListener: (t, fn) => storageListeners.delete(fn), dispatchEvent: () => true };
  const eventLocal = fakeLocal();
  const eventSeen = [];
  const eventStore = S.createStore({ localStorage: eventLocal, indexedDB: null, eventTarget: fakeTarget,
    onExternalChange: (d) => eventSeen.push(d) });
  await eventStore.load();
  const otherState = S.normalizeState({ sessions: [{ date: '2026-12-06', skill: 'writing', minutes: 5 }],
    meta: { revision: 9, updatedAt: '2026-12-06T12:00:00.000Z' } });
  eventLocal.setItem(S.CACHE_KEY, JSON.stringify(otherState));
  for (const fn of storageListeners) fn({ key: S.SIGNAL_KEY, newValue: JSON.stringify({ type: 'state-replaced', remount: true, revision: 9, updatedAt: otherState.meta.updatedAt, sourceId: 'other-tab' }) });
  assert.strictEqual(eventSeen.length, 1);
  assert.strictEqual(eventSeen[0].remount, true);
  assert.strictEqual(eventStore.state.sessions.length, 1);
  eventStore.close();
  console.log('PASS storage 事件广播同步');

  // ---- P0: answers before IDB load resolves are merged, not lost ----
  const slowIdb = fakeIndexedDB();
  const seededState = S.normalizeState({ sessions: [{ id: 's-old', date: '2026-12-05', skill: 'reading', minutes: 30 }],
    vocab: richVocab, meta: { revision: 3, updatedAt: '2026-12-05T10:00:00.000Z' } });
  slowIdb._stores.set('kv', new Map([['state-v1', seededState]]));
  const origOpen = slowIdb.open.bind(slowIdb);
  slowIdb.open = () => {
    const req = origOpen();
    const origSuccess = () => {};
    void origSuccess;
    // delay the get by wrapping transaction
    const db = req.result;
    const origTx = db.transaction.bind(db);
    db.transaction = (name, mode) => {
      const tx = origTx(name, mode);
      const origStore = tx.objectStore.bind(tx);
      tx.objectStore = () => {
        const store = origStore();
        const origGet = store.get.bind(store);
        store.get = (key) => {
          const inner = origGet(key);
          const delayed = { result: undefined, error: null };
          setTimeout(() => { delayed.result = inner.result; if (delayed.onsuccess) delayed.onsuccess(); }, 30);
          return delayed;
        };
        return store;
      };
      return tx;
    };
    return req;
  };
  const raceStore = S.createStore({ localStorage: fakeLocal(), indexedDB: slowIdb });
  const raceLoad = raceStore.load();
  const racePersist = raceStore.persist(S.normalizeState({
    attempts: [{ id: 'a-early', skill: 'reading', correct: 1, total: 1, date: '2026-12-06', at: '2026-12-06T10:00:00.000Z' }]
  }));
  const raceResult = await raceLoad;
  const raceSaved = await racePersist;
  assert.strictEqual(raceResult.mergedPending, true);
  assert.strictEqual(raceResult.state.attempts.length, 1, '加载前作答保留');
  assert.strictEqual(raceResult.state.sessions.length, 1, 'IDB 旧记录保留');
  assert.strictEqual(Object.keys(raceResult.state.vocab.cards).length, 1, 'IDB 单词保留');
  assert.strictEqual(raceSaved.attempts.length, 1);
  console.log('PASS IDB 加载前作答合并队列');

  // ---- P0: IDB failure retries instead of permanent degrade ----
  let openAttempts = 0;
  const flakyBase = fakeIndexedDB();
  const flakyIdb = { open: () => {
    openAttempts += 1;
    if (openAttempts === 1) {
      const req = { error: new Error('blocked once') };
      queueMicrotask(() => req.onerror && req.onerror());
      return req;
    }
    return flakyBase.open();
  } };
  const flakyStatuses = [];
  const flakyStore = S.createStore({ localStorage: fakeLocal(), indexedDB: flakyIdb, idbRetryDelayMs: 0,
    onStatus: (s) => flakyStatuses.push(s) });
  const flakyLoaded = await flakyStore.load();
  assert.strictEqual(flakyLoaded.source, 'localstorage-fallback');
  assert.strictEqual(flakyStore.mode, 'localstorage');
  assert.ok(flakyStatuses[flakyStatuses.length - 1].idbError, 'IDB 错误可见');
  await flakyStore.persist({ ...flakyLoaded.state, sessions: [{ date: '2026-12-06', skill: 'speaking', minutes: 10 }] });
  assert.strictEqual(flakyStore.mode, 'indexeddb', '下一次保存重试 IDB 并恢复');
  assert.strictEqual(flakyStatuses[flakyStatuses.length - 1].idbError, null);
  assert.ok(flakyBase._stores.get('kv').has('state-v1'));
  console.log('PASS IDB 失败重试恢复（非永久降级）');

  // mergeStates union semantics
  const merged = S.mergeStates(
    S.normalizeState({ attempts: [{ id: 'a1', skill: 'reading', correct: 1, total: 1, at: '2026-12-05T10:00:00.000Z', date: '2026-12-05' }], vocab: richVocab }),
    S.normalizeState({ attempts: [{ id: 'a2', skill: 'reading', correct: 0, total: 1, at: '2026-12-06T10:00:00.000Z', date: '2026-12-06' }] }));
  assert.strictEqual(merged.attempts.length, 2);
  assert.strictEqual(Object.keys(merged.vocab.cards).length, 1);
  console.log('PASS mergeStates 并集合并');

  console.log('\nSTORAGE PASS');
}
main().catch((error) => { console.error(error); process.exit(1); });
