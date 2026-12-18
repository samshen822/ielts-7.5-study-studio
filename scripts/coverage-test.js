'use strict';
/* v0.6.0 coverage audit (@Sam): vocab field coverage, phrase topics,
   question-bank type coverage and 52-week path coverage.
   Thresholds are the v0.6.0 floor; raise them when coverage improves. */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert');
const root = path.resolve(__dirname, '..');

const rows = [];
const ctx = { window: {} };
ctx.window.__IELTS_VOCAB_SHARD__ = (chunk) => rows.push(...chunk);
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'vocab-manifest.js'), 'utf8'), ctx);
const manifest = ctx.window.IELTS_VOCAB_MANIFEST;
for (const shard of manifest.shards) vm.runInContext(fs.readFileSync(path.join(root, shard), 'utf8'), ctx);
const entries = rows.map((r) => Object.fromEntries(manifest.fields.map((f, i) => [f, r[i]])));
const share = (f) => entries.filter((e) => String(e[f] || '').trim()).length / entries.length;
const pct = (x) => (x * 100).toFixed(1) + '%';
function check(cond, msg) { assert.ok(cond, msg); console.log(`PASS ${msg}`); }

check(entries.length >= 8008, `词库 ${entries.length} 词`);
check(share('ipa') === 1, `IPA 覆盖 ${pct(share('ipa'))}`);
check(share('en') >= 0.999, `英文释义覆盖 ${pct(share('en'))} >= 99.9%`);
check(share('col') >= 0.85, `搭配覆盖 ${pct(share('col'))} >= 85%`);
check(share('ex') >= 0.82, `例句覆盖 ${pct(share('ex'))} >= 82%`);
check(share('hook') >= 0.82, `记忆钩子覆盖 ${pct(share('hook'))} >= 82%`);
// Level 1-3 (foundation vocabulary) must be complete for col/ex.
const core = entries.filter((e) => e.level <= 3);
check(core.every((e) => e.col && e.ex), `Level 1-3 搭配/例句全覆盖 ${core.length}/${core.length}`);

const pc = { window: {} };
vm.createContext(pc);
vm.runInContext(fs.readFileSync(path.join(root, 'vocab-phrases.js'), 'utf8'), pc);
const phrases = pc.window.IELTS_VOCAB_PHRASES || [];
const phraseTopics = new Set(phrases.map((p) => p.topic));
const vocabTopics = new Set(entries.map((e) => e.topic));
check(phrases.length >= 2890, `短句 ${phrases.length} 条 >= 2890`);
check([...vocabTopics].every((t) => phraseTopics.has(t)),
  `短句话题覆盖全部 ${vocabTopics.size} 个词库话题（${[...phraseTopics].sort().join('/')}）`);
const linked = phrases.filter((p) => String(p.linked || '').includes('‿')).length;
check(linked >= 2700, `连读标记 ${linked} 条 >= 2700`);

const listening = require(path.join(root, 'bank-listening.js'));
const reading = require(path.join(root, 'bank-reading.js'));
const ws = require(path.join(root, 'bank-writing-speaking.js'));
const foundation = require(path.join(root, 'bank-foundation.js'));
const extra = require(path.join(root, 'bank-extra.js'));
const bankPath = require(path.join(root, 'bank-path.js'));
const types = (qs) => new Set(qs.map((q) => q.type));
const lq = [...listening.sets, extra.listeningSet].flatMap((s) => s.sections.flatMap((sec) => sec.questions));
const rq = [...reading.sets, extra.readingSet].flatMap((s) => s.passages.flatMap((p) => p.questions));
check(types(lq).size >= 11, `听力题型 ${types(lq).size} 种（${[...types(lq)].sort().join('/')}）`);
check(types(rq).size >= 11, `阅读题型 ${types(rq).size} 种（${[...types(rq)].sort().join('/')}）`);
const wt = Object.values(ws.writingTasks);
check(types(wt).size >= 13, `写作题型 ${types(wt).size} 种`);
check(new Set(ws.speaking.map((q) => q.part)).size === 3, '口语 Part 1/2/3 全覆盖');
check(new Set(foundation.items.map((q) => q.category)).size === 4, '基础训练四类全覆盖');
const refs = new Set(bankPath.weeks.flatMap((w) => w.days.flatMap((d) => d.refs)));
const all = [...lq, ...rq, ...wt, ...ws.speaking, ...foundation.items];
check(all.every((q) => refs.has(q.id)), `52 周路径题库全覆盖 ${all.filter((q) => refs.has(q.id)).length}/${all.length}`);

const license = fs.readFileSync(path.join(root, 'LICENSE'), 'utf8');
check(license.includes('MIT License') && license.includes('Copyright (c) 2026 Sam Shen (@Sam)'), 'LICENSE MIT + Sam Shen 版权');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
check(pkg.license === 'MIT' && pkg.author.includes('@Sam') && pkg.version === '0.6.0', 'package.json license/author/version');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
check(html.includes('© 2026 Sam Shen (@Sam)') && html.includes('MIT License') && html.includes('name="copyright"'), '页面页脚/meta 版权行');
const notices = fs.readFileSync(path.join(root, 'THIRD_PARTY_NOTICES.md'), 'utf8');
check(notices.includes('CC BY 4.0') && notices.includes('not Cambridge real exam questions') && notices.includes('not affiliated'), '第三方声明含 CC BY/原创/商标说明');

console.log(`\nCOVERAGE PASS: vocab col=${pct(share('col'))} ex=${pct(share('ex'))} hook=${pct(share('hook'))} en=${pct(share('en'))} phrases=${phrases.length} linked=${linked}`);
