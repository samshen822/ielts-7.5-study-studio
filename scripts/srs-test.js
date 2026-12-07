'use strict';
/* SRS tests (@Sam): wrong-answer ladder, same-day anti double-click,
 * correct-answer write-off, due times keep time of day. */
const assert = require('node:assert');
const S = require('../storage.js');

const DAY = 86400000;
// Local-time constructors so same-calendar-day checks are TZ-independent.
const at = (day, hour = 10, minute = 30) => new Date(2026, 11, day, hour, minute, 0);

function main() {
  // recordWrong: due exactly +1 day, time of day preserved (not midnight)
  let queue = S.recordWrong([], { id: 'q1', title: '阅读 · 判断题', questionTitle: '判断题', skill: 'reading' }, at(6));
  assert.strictEqual(queue[0].errorCount, 1);
  assert.strictEqual(new Date(queue[0].nextReviewAt).getTime() - at(6).getTime(), DAY);
  assert.strictEqual(S.dueReviews(queue, at(7, 10, 29)).length, 0, '到期时刻前不算到期');
  assert.strictEqual(S.dueReviews(queue, at(7, 10, 30)).length, 1, '到期时刻整算到期');

  // same-day repeat 已复习 clicks do not advance the ladder
  queue = S.markReview(queue, 'q1', 'reviewed', at(7));
  assert.strictEqual(queue[0].reviewLevel, 1);
  assert.strictEqual(new Date(queue[0].nextReviewAt).getTime() - at(7).getTime(), 3 * DAY);
  const afterFirst = JSON.stringify(queue[0]);
  queue = S.markReview(queue, 'q1', 'reviewed', at(7, 10, 31));
  queue = S.markReview(queue, 'q1', 'reviewed', at(7, 23, 59));
  assert.strictEqual(queue[0].reviewLevel, 1, '同日连点不推进');
  assert.strictEqual(JSON.stringify(queue[0]), afterFirst, '同日连点状态不变');
  // next calendar day advances again (early review allowed once per day)
  queue = S.markReview(queue, 'q1', 'reviewed', at(8, 8, 0));
  assert.strictEqual(queue[0].reviewLevel, 2);
  assert.strictEqual(new Date(queue[0].nextReviewAt).getTime() - at(8, 8, 0).getTime(), 7 * DAY);
  console.log('PASS 错题同日连点已复习不推进，次日可推进');

  // ladder walk with a day between clicks reaches mastered at the top
  let ladder = S.recordWrong([], { id: 'q2', title: '听力错题', skill: 'listening' }, at(1));
  const expectedGaps = [3, 7, 14, 30];
  expectedGaps.forEach((gap, i) => {
    ladder = S.markReview(ladder, 'q2', 'reviewed', at(2 + i));
    assert.strictEqual(ladder[0].reviewLevel, i + 1);
    assert.strictEqual(new Date(ladder[0].nextReviewAt).getTime() - at(2 + i).getTime(), gap * DAY);
    assert.strictEqual(ladder[0].mastered, false);
  });
  ladder = S.markReview(ladder, 'q2', 'reviewed', at(6));
  assert.strictEqual(ladder[0].mastered, true, '梯顶再复习一次掌握');
  assert.strictEqual(ladder[0].nextReviewAt, null);
  // mastered is idempotent under further reviewed clicks
  ladder = S.markReview(ladder, 'q2', 'reviewed', at(7));
  assert.strictEqual(ladder[0].mastered, true);
  assert.strictEqual(S.dueReviews(ladder, at(20)).length, 0);
  console.log('PASS SRS 间隔梯 1/3/7/14/30 天到掌握');

  // correct-answer write-off advances one step, same same-day guard
  let redo = S.recordWrong([], { id: 'q3', title: '写作错题', skill: 'writing' }, at(6));
  redo = S.resolveReview(redo, 'q3', at(7));
  assert.strictEqual(redo[0].reviewLevel, 1, '答对销账推进一级');
  assert.strictEqual(redo[0].reviewed, true);
  redo = S.resolveReview(redo, 'q3', at(7, 18, 0));
  assert.strictEqual(redo[0].reviewLevel, 1, '同日重复答对不重复销账');
  assert.strictEqual(S.resolveReview(redo, 'missing', at(8)).length, 1, '未知 id 不报错');
  console.log('PASS 答对销账推进一级且防同日重复');

  // wrong again resets the cycle and clears the same-day guard stamp
  let cycle = S.recordWrong([], { id: 'q4', title: '口语错题', skill: 'speaking' }, at(6));
  cycle = S.markReview(cycle, 'q4', 'reviewed', at(7));
  assert.strictEqual(cycle[0].reviewLevel, 1);
  cycle = S.recordWrong(cycle, { id: 'q4', title: '口语错题', skill: 'speaking' }, at(7, 15, 0));
  assert.strictEqual(cycle[0].errorCount, 2);
  assert.strictEqual(cycle[0].reviewLevel, 0, '再错重置间隔');
  assert.strictEqual(cycle[0].lastReviewedAt, null);
  assert.strictEqual(new Date(cycle[0].nextReviewAt).getTime() - at(7, 15, 0).getTime(), DAY);
  console.log('PASS 再错重置 SRS 周期');

  // reopen: due immediately, level reset, guard cleared
  let reopened = S.markReview(queue, 'q1', 'reopen', at(9));
  assert.strictEqual(reopened[0].reviewLevel, 0);
  assert.strictEqual(reopened[0].lastReviewedAt, null);
  assert.strictEqual(S.dueReviews(reopened, at(9)).length, 1);
  reopened = S.markReview(reopened, 'q1', 'reviewed', at(9, 12, 0));
  assert.strictEqual(reopened[0].reviewLevel, 1, '重开后同日可复习一次');
  console.log('PASS 重开错题立即到期');

  // vocab due/last keep time of day through normalize + backup round-trip
  const vocab = S.normalizeVocab({
    cards: { allocate: { status: 'review', due: '2026-12-09T15:30:00.000Z', last: '2026-12-06T09:15:00.000Z', interval: 3, seen: 2, correct: 2 } },
    updatedAt: '2026-12-06T09:15:00.000Z'
  });
  assert.strictEqual(vocab.cards.allocate.due, '2026-12-09T15:30:00.000Z', '到期不截断为日期');
  assert.strictEqual(vocab.cards.allocate.last, '2026-12-06T09:15:00.000Z');
  assert.strictEqual(vocab.updatedAt, '2026-12-06T09:15:00.000Z');
  const restored = S.parseBackup(JSON.stringify(S.makeBackup(S.normalizeState({ vocab }))));
  assert.deepStrictEqual(restored.vocab, vocab);
  // date-only due stays date-only (legacy data), epoch becomes ISO
  const legacy = S.normalizeVocab({ cards: {
    a: { due: '2026-12-09', last: '' },
    b: { due: Date.UTC(2026, 11, 9, 15, 30), last: null }
  } });
  assert.strictEqual(legacy.cards.a.due, '2026-12-09');
  assert.strictEqual(legacy.cards.b.due, '2026-12-09T15:30:00.000Z');
  console.log('PASS 单词到期时间保留时分');

  console.log('\nSRS PASS');
}
main();
