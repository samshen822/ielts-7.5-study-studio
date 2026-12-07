'use strict';
/* v0.5.0 core-loop tests (@Sam): weakness profile, daily queue assembly,
   milestone Band gap, wrong-answer vocab seeds. Pure functions only. */
const assert = require('node:assert');
const Core = require('../core-loop.js');
const Store = require('../storage.js');

let passed = 0;
function check(name, fn) {
  fn();
  passed += 1;
  console.log(`PASS ${name}`);
}

const catalog = [];
for (let i = 1; i <= 30; i++) {
  catalog.push({
    id: `R${i}`, skill: 'reading', type: i % 2 ? 'true-false-not-given' : 'matching-headings',
    topic: i % 3 ? 'urban parks and tree cover' : 'online learning at university',
    week: 10, title: `Reading ${i}`, answer: 'TRUE'
  });
}
for (let i = 1; i <= 20; i++) {
  catalog.push({
    id: `L${i}`, skill: 'listening', type: 'form-completion',
    topic: 'community garden volunteers', week: 10, title: `Listening ${i}`, answer: 'gloves'
  });
}
for (let i = 1; i <= 20; i++) {
  catalog.push({
    id: `F${i}`, skill: 'foundation', type: 'academic vocabulary',
    topic: 'education', week: 10, title: `Foundation ${i}`, answer: 'allocate'
  });
}

check('话题归一到大类', () => {
  assert.strictEqual(Core.broadTopic('urban parks and tree cover'), 'environment');
  assert.strictEqual(Core.broadTopic('online learning at university'), 'education');
  assert.strictEqual(Core.broadTopic('city and transport'), 'city');
  assert.strictEqual(Core.topicLabel('climate policy'), '环境');
  assert.strictEqual(Core.vocabTopicFor('verbs and tenses'), 'thinking');
});

check('弱项识别：题型/话题正确率 + 样本门槛', () => {
  const attempts = [
    ...Array.from({ length: 6 }, (_, i) => ({
      questionId: `R${2 * i + 1}`, skill: 'reading', correct: i < 2 ? 1 : 0, total: 1,
      at: `2026-12-0${i + 1}T10:00:00Z`
    })),
    { questionId: 'L1', skill: 'listening', correct: 0, total: 1, at: '2026-12-01T10:00:00Z' },
    { questionId: 'L2', skill: 'listening', correct: 0, total: 1, at: '2026-12-01T11:00:00Z' }
  ];
  const profile = Core.analyzeWeakness(attempts, catalog);
  assert.strictEqual(profile.hasSignal, true);
  assert.strictEqual(profile.weakestType.name, 'true-false-not-given');
  assert.strictEqual(profile.weakestType.accuracy, 33);
  // Listening 0/2 is below the sample floor: not a confirmed weakness.
  assert.ok(!profile.byType.some((e) => e.skill === 'listening'));
  assert.ok(profile.weakestTopic);
});

check('每日组卷：到期错题优先、配额与去重、单词收尾', () => {
  const now = new Date('2026-12-07T09:00:00Z');
  const reviewQueue = Array.from({ length: 12 }, (_, i) => ({
    id: `R${i + 1}`, errorCount: i + 1,
    nextReviewAt: new Date(now.getTime() - (12 - i) * 3600000).toISOString()
  }));
  const attempts = Array.from({ length: 6 }, (_, i) => ({
    questionId: `R${2 * i + 1}`, skill: 'reading', correct: 0, total: 1,
    at: '2026-12-01T10:00:00Z'
  }));
  const queue = Core.buildDailyQueue({
    catalog, attempts, reviewQueue, now, date: '2026-12-07', week: 10, limit: 20,
    planRefs: ['L1', 'L2', 'L3', 'R1'],
    vocab: { due: 5, newRemaining: 22, seeds: 2 }
  });
  assert.strictEqual(queue.items.length, 20);
  assert.strictEqual(new Set(queue.items.map((i) => i.id)).size, 20);
  assert.strictEqual(queue.composition.review, 8);
  assert.strictEqual(queue.overflowDue, 4);
  assert.ok(queue.composition.plan >= 3);
  assert.ok(queue.composition.weak >= 1);
  assert.strictEqual(queue.items[queue.items.length - 1].kind, 'vocab');
  assert.strictEqual(queue.items[0].source, 'review');
});

check('每日组卷：无数据时新题填充且不超限', () => {
  const queue = Core.buildDailyQueue({
    catalog, attempts: [], reviewQueue: [], week: 10, limit: 10, planRefs: [],
    vocab: { due: 0, newRemaining: 0, seeds: 0 }
  });
  assert.strictEqual(queue.items.length, 10);
  assert.ok(queue.items.every((i) => i.source === 'new'));
});

check('里程碑差距：目标/四科/节奏', () => {
  assert.strictEqual(Core.milestoneTargetOverall(13), 6.0);
  assert.strictEqual(Core.milestoneTargetOverall(52), 7.5);
  const gap = Core.milestoneGap({
    week: 24, overall: 6.0,
    bands: { listening: 6.5, reading: 6.0, writing: 5.5, speaking: 6.0 }
  });
  assert.strictEqual(gap.milestoneWeek, 24);
  assert.strictEqual(gap.targetOverall, 6.5);
  assert.strictEqual(gap.gap, 0.5);
  assert.strictEqual(gap.finalGap, 1.5);
  assert.strictEqual(gap.skills.listening.target, 7.0);
  assert.strictEqual(gap.skills.writing.target, 6.0);
  assert.strictEqual(gap.status, 'on-track');
  const unknown = Core.milestoneGap({ week: 1, overall: null, bands: {} });
  assert.strictEqual(unknown.status, 'unknown');
  assert.strictEqual(unknown.gap, null);
});

check('错题生词提取：答案/词汇优先、过滤中文与停用词', () => {
  const seeds = Core.extractVocabSeeds({
    id: 'F1', topic: 'education', title: '学术词汇：allocate resources',
    vocabulary: ['allocate', 'resources'], answer: 'allocate',
    question: 'Choose the word that means to distribute resources for education.'
  }, { correctAnswer: 'allocate' });
  assert.ok(seeds.some((s) => s.word === 'allocate'));
  assert.ok(seeds.every((s) => s.topic === 'education' && s.sourceId === 'F1'));
  assert.ok(seeds.length <= 5);
  const chinese = Core.extractVocabSeeds(
    { id: 'R1', topic: 'environment', title: '判断题', answer: 'FALSE' },
    { correctAnswer: 'FALSE' });
  assert.ok(chinese.every((s) => /^[a-z' -]+$/.test(s.word)));
});

check('storage：dailyQueue 与 vocab seeds 落库/备份往返', () => {
  const state = Store.emptyState();
  state.path.dailyQueue = {
    date: '2026-12-07', dayId: 'w10d1', week: 10,
    items: [
      { id: 'R1', kind: 'question', source: 'review', reason: '到期', skill: 'reading', type: 'true-false-not-given', topic: 'environment', title: 'R1', status: 'done' },
      { id: 'vocab:today', kind: 'vocab', source: 'vocab', reason: '单词', skill: 'vocab', type: 'vocab', topic: '', title: '今日单词', status: 'pending' }
    ],
    composition: { review: 1, vocab: 1 }, overflowDue: 2,
    createdAt: '2026-12-07T01:00:00.000Z', completedAt: ''
  };
  state.vocab.seeds = [
    { word: 'allocate', topic: 'education', sourceId: 'F1', addedAt: '2026-12-07T01:00:00.000Z' },
    { word: 'allocate', topic: 'education', sourceId: 'F1', addedAt: '2026-12-07T02:00:00.000Z' },
    { word: '坏词', topic: 'education', sourceId: 'F2', addedAt: '' }
  ];
  const backup = Store.makeBackup(state, '2026-12-07T03:00:00.000Z');
  assert.strictEqual(backup.version, '0.5.0');
  assert.strictEqual(backup.counts.vocabSeeds, 1);
  const parsed = Store.parseBackup(JSON.stringify(backup));
  assert.strictEqual(parsed.path.dailyQueue.items.length, 2);
  assert.strictEqual(parsed.path.dailyQueue.dayId, 'w10d1');
  assert.strictEqual(parsed.vocab.seeds.length, 1);
  assert.strictEqual(parsed.vocab.seeds[0].word, 'allocate');
  const merged = Store.mergeStates(Store.emptyState(), parsed);
  assert.strictEqual(merged.vocab.seeds.length, 1);
  assert.strictEqual(merged.path.dailyQueue.items[0].status, 'done');
});

check('错题重做销账：resolveReview 推进与梯顶掌握', () => {
  const now = new Date('2026-12-07T09:00:00Z');
  let queue = Store.recordWrong([], { id: 'R1', title: 'R1' }, now);
  queue = Store.resolveReview(queue, 'R1', new Date(now.getTime() + 86400000));
  assert.strictEqual(queue[0].mastered, false);
  assert.ok(new Date(queue[0].nextReviewAt) > new Date(now.getTime() + 86400000));
  const sameDay = Store.resolveReview(queue, 'R1', new Date(now.getTime() + 86400000 + 3600000));
  assert.strictEqual(sameDay[0].nextReviewAt, queue[0].nextReviewAt);
});

console.log(`\ncore-loop-test: ${passed} checks passed.`);
