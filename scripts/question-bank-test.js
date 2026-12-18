'use strict';
/* v0.2.0 complete question-bank validation (@Sam). */
const assert = require('node:assert');
const listening = require('../bank-listening.js');
const reading = require('../bank-reading.js');
const writingSpeaking = require('../bank-writing-speaking.js');
const foundation = require('../bank-foundation.js');
const extra = require('../bank-extra.js');
const path = require('../bank-path.js');

const listeningQuestions = [...listening.sets, extra.listeningSet].flatMap((set) => set.sections.flatMap((section) => section.questions.map((q) => ({ ...q, _script: q.script || section.script }))));
const readingQuestions = [...reading.sets, extra.readingSet].flatMap((set) => set.passages.flatMap((passage) => passage.questions.map((q) => ({ ...q, _text: q.text || passage.text }))));
const writingTasks = Object.entries(writingSpeaking.writingTasks).map(([key, task]) => ({ ...task, key }));
const speaking = writingSpeaking.speaking;
const foundationItems = foundation.items;
const all = [...listeningQuestions, ...readingQuestions, ...writingTasks, ...speaking, ...foundationItems];

function check(condition, message) {
  assert.ok(condition, message);
  console.log(`PASS ${message}`);
}
function countBy(items, fn) {
  return items.reduce((acc, item) => { const k = fn(item); acc[k] = (acc[k] || 0) + 1; return acc; }, {});
}
function stem(q) {
  return String(q.skill === 'speaking' ? (q.text || q.question) : q.skill === 'writing' ? (q.prompt || q.question) : (q.question || q.prompt || q.text || q.title) || '').toLowerCase().replace(/\s+/g, ' ').trim();
}

check(listening.sets.length === 12 && listeningQuestions.length === 520, '听力 13 套完整模考共 520 题');
check([...listening.sets, extra.listeningSet].every((set) => set.sections.length === 4 && set.sections.every((s) => s.questions.length === 10 && s.script && s.script.length > 200)), '听力每套 Section 1-4 各 10 题且脚本非空');
check(reading.sets.length === 12 && readingQuestions.length === 520, '阅读 13 套完整模考共 520 题');
check([...reading.sets, extra.readingSet].every((set) => set.passages.map((p) => p.questions.length).join('/') === '13/13/14'), '阅读每套 Passage 13/13/14 题');
const wordCounts = [...reading.sets, extra.readingSet].flatMap((set) => set.passages.map((p) => p.wordCount || String(p.text).split(/\s+/).filter(Boolean).length));
check(wordCounts.every((n) => n >= 650 && n <= 1000), `阅读文章词数在合理范围（${Math.min(...wordCounts)}-${Math.max(...wordCounts)}）`);
check(writingTasks.length >= 104, `写作任务 ${writingTasks.length} 个（>=104）`);
const writingByTask = countBy(writingTasks, (t) => t.task || (t.key.startsWith('task2') ? 2 : 1));
check(writingByTask[1] >= 52 && writingByTask[2] >= 52, `写作 Task 1/2 各至少 52（${writingByTask[1]}/${writingByTask[2]}）`);
check(speaking.length >= 208, `口语 ${speaking.length} 题（>=208）`);
const speakingByPart = countBy(speaking, (q) => q.part);
check(speakingByPart[1] >= 72 && speakingByPart[2] >= 40 && speakingByPart[3] >= 56, `口语 Part 分布合理（${speakingByPart[1]}/${speakingByPart[2]}/${speakingByPart[3]}）`);
check(foundationItems.length >= 1560, `基础训练 ${foundationItems.length} 项（>=1560）`);
const foundationByCategory = countBy(foundationItems, (q) => q.category);
check(['vocabulary', 'synonym', 'grammar', 'sentence'].every((c) => foundationByCategory[c] >= 390), `基础训练四类各至少 390（${JSON.stringify(foundationByCategory)}）`);

const ids = all.map((q) => q.id);
check(ids.every(Boolean) && new Set(ids).size === ids.length, `全部 ${ids.length} 项 ID 非空且全局唯一`);
const stems = all.map(stem).filter(Boolean);
const duplicateStems = stems.filter((s, i) => stems.indexOf(s) !== i);
check(duplicateStems.length === 0, `题干无重复（重复 ${duplicateStems.length}）`);
check(all.every((q) => q.type && q.difficulty && q.topic && Number(q.week) >= 1 && Number(q.week) <= 52), '每题有题型/难度/话题/建议周次');
check([...listeningQuestions, ...readingQuestions, ...foundationItems].every((q) => q.answer !== undefined && q.answer !== null && q.answer !== '' && q.explain && q.approach), '客观题答案/解析/解题思路非空');
check(all.filter((q) => q.choices).every((q) => (Array.isArray(q.answer) ? q.answer : [q.answer]).every((a) => q.choices.includes(a))), '选择题答案都在选项内');
check(listeningQuestions.every((q) => q._script && q.evidence && q._script.includes(q.evidence)), '听力每题脚本证据可在脚本中核实');
check(readingQuestions.every((q) => q.locator && q.locator.paragraph && q.locator.quote && q._text.includes(q.locator.quote)), '阅读每题定位段落/句可在文章中核实');
check(writingTasks.every((t) => t.prompt && t.minutes && t.minWords && t.outline && t.expressions && (t.scoring || t.scoringPoints) && t.checks && t.checks.length), '写作每题有题面/字数时间/提纲/表达/评分要点/自检');
check(speaking.every((q) => q.text && q.framework && q.band75 && q.vocabulary && q.approach && q.explain), '口语每题有框架/Band 7.5 要点/词汇/思路');
check(speaking.filter((q) => q.part === 2).every((q) => /1 分钟|1 minute/i.test(q.text) && /2 分钟|2 minutes|1–2/.test(q.text)), '口语 Part 2 含准备与作答时间提示');

check(path.weeks.length === 52 && path.weeks.every((w) => w.days.length === 6 && w.goal && w.rescue && w.weeklyMinutes > 0), '52 周路径每周 6 天任务、周目标与补救建议');
check(path.weeks.filter((w) => w.week % 4 === 0).every((w) => w.milestone), '每 4 周有里程碑与 Band 目标');
const idSet = new Set(ids);
const pathRefs = path.weeks.flatMap((w) => w.days.flatMap((d) => d.refs));
const missingRefs = [...new Set(pathRefs.filter((id) => !idSet.has(id)))];
check(missingRefs.length === 0, `52 周任务引用 ID 全部存在（引用 ${pathRefs.length} 次，缺失 ${missingRefs.length}${missingRefs.length ? '：' + missingRefs.slice(0, 10).join(',') : ''}）`);
/* Coverage: decoupled set/section rotation must schedule every
   listening and reading question at least once (regression: the old
   lock-step modulo left 680 questions unreachable). */
const uniquePathRefs = new Set(pathRefs);
const listeningCovered = listeningQuestions.filter((q) => uniquePathRefs.has(q.id)).length;
const readingCovered = readingQuestions.filter((q) => uniquePathRefs.has(q.id)).length;
check(listeningCovered === 520, `52 周路径听力全覆盖 ${listeningCovered}/520`);
check(readingCovered === 520, `52 周路径阅读全覆盖 ${readingCovered}/520`);
const writingCovered = writingTasks.filter((t) => uniquePathRefs.has(t.id)).length;
const speakingCovered = speaking.filter((q) => uniquePathRefs.has(q.id)).length;
const foundationCovered = foundationItems.filter((q) => uniquePathRefs.has(q.id)).length;
check(writingCovered === writingTasks.length && speakingCovered === speaking.length && foundationCovered === foundationItems.length,
  `52 周路径写/说/基础全覆盖（${writingCovered}/${writingTasks.length}、${speakingCovered}/${speaking.length}、${foundationCovered}/${foundationItems.length}）`);

console.log(`\nQUESTION BANK PASS: listening=${listeningQuestions.length} reading=${readingQuestions.length} writing=${writingTasks.length} speaking=${speaking.length} foundation=${foundationItems.length} total=${all.length}`);
console.log(`Listening types: ${JSON.stringify(countBy(listeningQuestions, (q) => q.type))}`);
console.log(`Reading types: ${JSON.stringify(countBy(readingQuestions, (q) => q.type))}`);
console.log(`Writing types: ${JSON.stringify(countBy(writingTasks, (q) => q.type))}`);
console.log(`Speaking parts: ${JSON.stringify(speakingByPart)}`);
