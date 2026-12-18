'use strict';
/* 52-week path coverage: every listening/reading question must be
   scheduled at least once. Regression guard for the old lock-step
   rotation (set and section/passage both derived from week-1), which
   left 680 of 960 listening/reading questions unreachable. */
const assert = require('node:assert');
const path = require('../bank-path.js');
const listening = require('../bank-listening.js');
const reading = require('../bank-reading.js');
const writingSpeaking = require('../bank-writing-speaking.js');
const foundation = require('../bank-foundation.js');
const extra = require('../bank-extra.js');

function check(condition, message) {
  assert.ok(condition, message);
  console.log(`PASS ${message}`);
}

const refs = path.weeks.flatMap((w) => w.days.flatMap((d) => d.refs));
const uniqueRefs = new Set(refs);

const listeningIds = [...listening.sets, extra.listeningSet].flatMap((set) =>
  set.sections.flatMap((section) => section.questions.map((q) => q.id)));
const readingIds = [...reading.sets, extra.readingSet].flatMap((set) =>
  set.passages.flatMap((passage) => passage.questions.map((q) => q.id)));
const writingIds = Object.values(writingSpeaking.writingTasks).map((t) => t.id);
const speakingIds = writingSpeaking.speaking.map((q) => q.id);
const foundationIds = foundation.items.map((q) => q.id);

function coverage(name, ids) {
  const covered = ids.filter((id) => uniqueRefs.has(id));
  const missing = ids.filter((id) => !uniqueRefs.has(id));
  check(missing.length === 0,
    `${name} 52 周路径全覆盖 ${covered.length}/${ids.length}${missing.length ? `，缺失 ${missing.length}（如 ${missing.slice(0, 5).join(',')}）` : ''}`);
  return covered.length;
}

check(path.weeks.length === 52 && path.weeks.every((w) => w.days.length === 6),
  '52 周路径每周 6 天');
const listeningCovered = coverage('听力', listeningIds);
const readingCovered = coverage('阅读', readingIds);
check(listeningCovered === 520 && readingCovered === 520,
  `听力/阅读覆盖率均为 520/520（${listeningCovered}/${readingCovered}）`);
coverage('写作', writingIds);
coverage('口语', speakingIds);
coverage('基础训练', foundationIds);

const allIds = new Set([...listeningIds, ...readingIds, ...writingIds, ...speakingIds, ...foundationIds]);
const unknownRefs = [...uniqueRefs].filter((id) => !allIds.has(id));
check(unknownRefs.length === 0,
  `路径引用 ID 全部存在于题库（唯一引用 ${uniqueRefs.size}，未知 ${unknownRefs.length}）`);

console.log(`\nPATH COVERAGE PASS: listening=${listeningCovered}/520 reading=${readingCovered}/520 uniqueRefs=${uniqueRefs.size} totalRefs=${refs.length}`);
