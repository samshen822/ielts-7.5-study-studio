/* v0.3.0 vocabulary bank validation (@Sam). */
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
  for (const f of ['id', 'w', 'pos', 'zh', 'en', 'col', 'ex', 'hook', 'topic']) {
    assert(String(e[f] || '').trim(), `${e.id} ${f} non-empty`);
  }
  assert(e.level >= 1 && e.level <= 5, `${e.id} level`);
  assert(e.week >= 1 && e.week <= 52, `${e.id} week`);
  const stem = e.w.toLowerCase().replace(/[^a-z'-]/g, '');
  const ex = e.ex.toLowerCase();
  const irregular = {draw:'drew',get:'got',make:'made',shine:'shone',fight:'fought',steal:'stole',sink:'sank',blow:'blew',swing:'swung',dig:'dug',lead:'led',spy:'spied',cling:'clung'};
  assert(ex.includes(stem) || ex.includes(stem.replace(/e$/, '')) || ex.includes(stem.slice(0, Math.max(3, stem.length - 2))) || (irregular[stem] && ex.includes(irregular[stem])),
    `${e.id} example contains target or a reasonable form`);
}
for (let week = 1; week <= 52; week += 1) {
  assert(entries.some((e) => e.week === week), `week ${week} mapped`);
}
const topics = new Set(entries.map((e) => e.topic));
for (const topic of ['education', 'environment', 'technology', 'health', 'society', 'economy', 'culture', 'government', 'media', 'city', 'crime', 'globalization']) {
  assert(topics.has(topic), `topic ${topic} covered`);
}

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

console.log(`PASS v0.3.0 词库 ${entries.length} 词 / 短句 ${phrases.length} / 连读 ${linked.length} / 52周映射`);
