/* v0.6.0 vocabulary bank validation (@Sam). */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert');

const root = path.resolve(__dirname, '..');
const rows = [];
const context = { window: {} };
context.window.__IELTS_VOCAB_SHARD__ = (chunk) => rows.push(...chunk);
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(root, 'vocab-manifest.js'), 'utf8'), context);
const manifest = context.window.IELTS_VOCAB_MANIFEST;
assert(manifest && manifest.total >= 8000, 'manifest total >= 8000');
for (const shard of manifest.shards) {
  vm.runInContext(fs.readFileSync(path.join(root, shard), 'utf8'), context);
}
assert.strictEqual(rows.length, manifest.total, 'shard rows match manifest');
assert(rows.length >= 8000, 'at least 8000 entries');

const fields = manifest.fields;
const entries = rows.map((row) => Object.fromEntries(fields.map((f, i) => [f, row[i]])));
assert.strictEqual(new Set(entries.map((e) => e.id)).size, entries.length, 'ids unique');
assert.strictEqual(new Set(entries.map((e) => e.w.toLowerCase())).size, entries.length, 'lemmas unique');
for (const e of entries) {
  // col/ex/hook/en may be blank after content cleaning (blank beats wrong;
  // vocab.js renders them conditionally). Core fields stay mandatory.
  for (const f of ['id', 'w', 'pos', 'zh', 'topic']) {
    assert(String(e[f] || '').trim(), `${e.id} ${f} non-empty`);
  }
  // No template collocation/example/hook may come back.
  assert(e.col.toLowerCase() !== `a new ${e.w.toLowerCase()}`, `${e.id} no a-new template collocation`);
  assert(!/can affect everyday life|has become a major topic in|Researchers are studying the|People disagree about the|spoke about .+ at the meeting|Use .+ carefully in academic writing/.test(e.ex),
    `${e.id} no template example`);
  assert(!/^按音节 .* 读，联想/.test(e.hook), `${e.id} no syllable-template hook`);
  assert(!e.ex.includes('*') && !e.ex.includes('['), `${e.id} example has no * or bracket markers`);
  assert(!/^A useful IELTS word meaning/.test(e.en), `${e.id} no placeholder en definition`);
  const zhSenses = e.zh.split(/[；;]/).map((x) => x.trim()).filter(Boolean);
  assert.strictEqual(new Set(zhSenses).size, zhSenses.length, `${e.id} zh senses not duplicated`);
  assert(e.level >= 1 && e.level <= 5, `${e.id} level`);
  assert(e.week >= 1 && e.week <= 52, `${e.id} week`);
  const stem = e.w.toLowerCase().replace(/[^a-z'-]/g, '');
  const ex = e.ex.toLowerCase();
  const irregular = {draw:'drew',get:'got',make:'made',shine:'shone',fight:'fought',steal:'stole',sink:'sank',blow:'blew',swing:'swung',dig:'dug',lead:'led',spy:'spied',cling:'clung',overcome:'overcame',withhold:'withheld',weep:'wept',underwrite:'underwrote'};
  if (e.ex) {
    assert(ex.includes(stem) || ex.includes(stem.replace(/e$/, '')) || ex.includes(stem.slice(0, Math.max(3, stem.length - 2))) || (irregular[stem] && ex.includes(irregular[stem])),
      `${e.id} example contains target or a reasonable form`);
  }
}
for (let week = 1; week <= 52; week += 1) {
  assert(entries.some((e) => e.week === week), `week ${week} mapped`);
}
const topics = new Set(entries.map((e) => e.topic));
for (const topic of ['education', 'environment', 'technology', 'health', 'society', 'economy', 'culture', 'government', 'media', 'city', 'crime', 'globalization']) {
  assert(topics.has(topic), `topic ${topic} covered`);
}
// Topic balance cap: no single topic may dominate the lexicon again
// (society was 49.5% before cleaning; general vocabulary keeps it largest).
const topicCounts = {};
entries.forEach((e) => { topicCounts[e.topic] = (topicCounts[e.topic] || 0) + 1; });
for (const [topic, count] of Object.entries(topicCounts)) {
  assert(count / entries.length <= 0.45, `topic ${topic} share ${(count / entries.length * 100).toFixed(1)}% <= 45%`);
}
// Known garbage entries stay fixed.
const byWord = new Map(entries.map((e) => [e.w.toLowerCase(), e]));
assert(byWord.get('gdp').zh.includes('国内生产总值'), 'GDP is gross domestic product, not guanosine diphosphate');
assert.strictEqual(byWord.get('tion').pos, 'suffix', 'tion is labelled a suffix, not a word');
assert(!byWord.get('capt').zh.includes('caption') && !byWord.get('capt').zh.includes('Canon'), 'Capt not truncated/wrong');
for (const contraction of ["can't", "won't", "don't", "isn't", "aren't", "doesn't", "didn't", "couldn't", "shouldn't", "wouldn't", "haven't", "hasn't", "hadn't", "wasn't", "weren't"]) {
  assert.strictEqual(byWord.get(contraction).pos, 'aux.', `${contraction} pos is aux.`);
}
assert(entries.every((e) => e.ipa), 'every entry has IPA');

const phraseContext = { window: {} };
vm.createContext(phraseContext);
vm.runInContext(fs.readFileSync(path.join(root, 'vocab-phrases.js'), 'utf8'), phraseContext);
const phrases = phraseContext.window.IELTS_VOCAB_PHRASES || [];
assert(phrases.length >= 2000, 'at least 2000 phrases');
assert.strictEqual(new Set(phrases.map((p) => p.id)).size, phrases.length, 'phrase ids unique');
assert.strictEqual(new Set(phrases.map((p) => p.en.toLowerCase())).size, phrases.length, 'phrases unique');
const linked = phrases.filter((p) => String(p.linked || '').includes('‿'));
assert(linked.length >= 1000, 'at least 1000 linked-speech sentences');
for (const p of phrases) {
  assert(p.en && p.zh && p.linked && p.topic && p.type, `${p.id} phrase fields`);
  assert(Array.isArray(p.weak), `${p.id} weak array`);
}
const spoken = phrases.filter((p) => p.type === 'spoken' || p.type === 'speaking').length;
const academic = phrases.filter((p) => p.type === 'academic').length;
assert(spoken >= 800 && academic >= 800, 'spoken/academic balance');
// Linking notes distinguish phenomena instead of one label for most entries.
const noteCounts = {};
phrases.forEach((p) => { noteCounts[p.note] = (noteCounts[p.note] || 0) + 1; });
assert(Math.max(...Object.values(noteCounts)) / phrases.length < 0.5,
  `largest linking-note share ${Math.max(...Object.values(noteCounts))}/${phrases.length} < 50%`);
assert(Object.keys(noteCounts).some((n) => n.includes('+')), 'multi-phenomenon linking notes present');

// Reading answer distribution cannot be guessed from position/base rate.
const reading = require(path.join(root, 'bank-reading.js'));
const readingQs = reading.sets.flatMap((set) => set.passages.flatMap((passage) => passage.questions));
const countBy = (arr, fn) => arr.reduce((m, q) => { const k = fn(q); m[k] = (m[k] || 0) + 1; return m; }, {});
const tfng = countBy(readingQs.filter((q) => q.type === 'true-false-not-given'), (q) => q.answer);
assert.strictEqual(tfng.True, tfng.False, 'TFNG True/False balanced');
assert.strictEqual(tfng.True, tfng['Not Given'], 'TFNG True/Not Given balanced');
const infoAnswers = countBy(readingQs.filter((q) => q.type === 'matching-information'), (q) => q.answer);
for (const letter of 'ABCDEFG') assert(infoAnswers[letter] >= 8, `matching-information answer ${letter} occurs (${infoAnswers[letter] || 0})`);
const headingQs = readingQs.filter((q) => q.type === 'matching-headings');
assert(headingQs.every((q) => q.choices.length >= 9 && q.choices.includes(q.answer)),
  'matching-headings has distractor headings beyond the seven paragraph headings');

console.log(`PASS v0.6.0 词库 ${entries.length} 词 / 短句 ${phrases.length} / 连读 ${linked.length} / 52周映射`);
