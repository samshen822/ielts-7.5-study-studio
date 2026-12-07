#!/usr/bin/env node
/* Content cleaning P0+P1 for the v0.4.0 vocabulary shards (@Sam).
 *
 * Principle: a collocation / example / hook that cannot be made true by a
 * corpus attestation or a part-of-speech + semantic-class rule is blanked
 * rather than taught wrong. vocab.js renders col/ex/hook/en only when
 * non-empty (conditional blocks) and its cloze step falls back to a
 * Chinese-meaning prompt when ex is empty, so blank fields are safe.
 *
 * Idempotent: running it on already-cleaned shards is a no-op in effect.
 * Usage: node scripts/clean-content.js [--dry-run]
 */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const DRY = process.argv.includes('--dry-run');

// ---------- load shards ----------
const rows = [];
const ctx = { window: { __IELTS_VOCAB_SHARD__: (c) => rows.push(...c) } };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'vocab-manifest.js'), 'utf8'), ctx);
const manifest = ctx.window.IELTS_VOCAB_MANIFEST;
const shardRows = manifest.shards.map((shard) => {
  const before = rows.length;
  vm.runInContext(fs.readFileSync(path.join(ROOT, shard), 'utf8'), ctx);
  return rows.slice(before);
});
const F = manifest.fields;
const entries = rows.map((r) => Object.fromEntries(F.map((f, i) => [f, r[i]])));
const byWord = new Map(entries.map((e) => [e.w.toLowerCase(), e]));
const stats = { moved: {}, blanked: { col: 0, ex: 0, hook: 0, en: 0 }, rescued: { colCorpus: 0, colRule: 0, exCorpus: 0, hookAffix: 0, hookStress: 0 }, ipaFilled: 0, zhCleaned: 0, enCleaned: 0, exStarStripped: 0, topicMoved: 0 };
const bump = (obj, k) => { obj[k] = (obj[k] || 0) + 1; };

function snapshot(list) {
  const cov = (f) => list.filter((e) => String(e[f] || '').trim()).length;
  const topics = {};
  list.forEach((e) => bump(topics, e.topic));
  return {
    total: list.length,
    col: cov('col'), ex: cov('ex'), hook: cov('hook'), en: cov('en'), ipa: cov('ipa'),
    templateCol: list.filter(isTemplateCol).length,
    templateEx: list.filter(isTemplateEx).length,
    templateHook: list.filter(isTemplateHook).length,
    topics,
  };
}

// ---------- template detection (mirrors the old build-vocab-bank.py fallbacks) ----------
function isTemplateCol(e) {
  const w = e.w.toLowerCase(); const c = String(e.col || '').toLowerCase();
  return c === `a new ${w}` || c === `${w} effectively` || c === `${w} important`
    || c === `public ${w}` || c === `a major ${w}` || c === `social ${w}` || c === `a local ${w}`
    || (/^(a|an) .+ approach$/.test(c) && c.includes(w))
    || c.includes('in a sentence');
}
const EX_TEMPLATE = [
  /important to .+ carefully in /, /People may .+ when conditions change/,
  /report explains how to .+ effectively/, /We need to .+ before making/,
  /^This is an? .+ issue in /, /^The result was .+ for many people\.$/,
  /approach can improve the outcome/, /^The situation became .+ over time\.$/,
  /^The policy changed .+ over time\.$/, /result was .+ different from earlier findings/,
  /People responded .+ to the new policy/, /factor is .+ important in/,
  /Use .+ carefully in academic writing/, /spoke about .+ at the meeting/,
  /is located near the city centre/, /has become a major topic in/,
  /People disagree about the/, /can affect everyday life/,
  /Researchers are studying the/,
];
function isTemplateEx(e) { return EX_TEMPLATE.some((p) => p.test(e.ex || '')); }
function isTemplateHook(e) {
  return /^按音节 .* 读，联想/.test(e.hook || '')
    || /^[a-z-]+ [^→]+( \+ [a-z-]+ [^→]+)? → /.test(e.hook || '');
}
const before = snapshot(entries);

// ---------- corpus attestation (other question banks in this repo) ----------
const STOP = new Set('the a an and or of to in on for with as by at from is are was were be been being this that these those it its their they we you he she i'.split(' '));
const corpusSents = [];
for (const file of fs.readdirSync(ROOT).filter((f) => /^bank-.*\.js$/.test(f))) {
  const text = fs.readFileSync(path.join(ROOT, file), 'utf8');
  const quoted = [...text.matchAll(/"([^"\\]{25,300})"/g), ...text.matchAll(/'([^'\\]{25,300})'/g)];
  for (const m of quoted) {
    if (/[一-鿿]/.test(m[1])) continue;
    for (const s of m[1].split(/(?<=[.!?])\s+/)) {
      const words = s.match(/[A-Za-z][A-Za-z'-]*/g) || [];
      if (words.length >= 6 && words.length <= 26) corpusSents.push(s.replace(/\*/g, '').trim());
    }
  }
}
const sentByWord = new Map(); const bigramByWord = new Map();
for (const s of new Set(corpusSents)) {
  if (/\[|____|Correct the|Choose the correct/.test(s)) continue;
  const ws = (s.match(/[A-Za-z][A-Za-z'-]*/g) || []).map((x) => x.toLowerCase());
  for (const w of new Set(ws)) {
    if (!sentByWord.has(w)) sentByWord.set(w, []);
    if (sentByWord.get(w).length < 3) sentByWord.get(w).push(s);
  }
  for (let i = 0; i < ws.length - 1; i++) {
    const a = ws[i]; const b = ws[i + 1];
    if (STOP.has(a) || STOP.has(b) || a.length < 3 || b.length < 3) continue;
    for (const k of [a, b]) {
      if (!bigramByWord.has(k)) bigramByWord.set(k, new Map());
      const m = bigramByWord.get(k);
      m.set(`${a} ${b}`, (m.get(`${a} ${b}`) || 0) + 1);
    }
  }
}
function corpusCollocation(e) {
  const m = bigramByWord.get(e.w.toLowerCase());
  if (!m) return '';
  const cands = [...m.entries()].filter(([phrase, count]) => {
    if (count < 1) return false;
    const [a, b] = phrase.split(' ');
    const partner = a === e.w.toLowerCase() ? b : a;
    const pe = byWord.get(partner);
    if (!pe || !['adj.', 'n.', 'v.', 'adv.'].includes(pe.pos)) return false;
    if (phrase === `new ${e.w.toLowerCase()}`) return false; // the template itself
    // partner must modify / be modified plausibly: adj+noun, noun+noun, adv+verb, verb+adv
    const pair = `${a === e.w.toLowerCase() ? e.pos : pe.pos}+${b === e.w.toLowerCase() ? e.pos : pe.pos}`;
    return ['adj.+n.', 'n.+n.', 'adv.+v.', 'v.+adv.', 'adj.+adj.'].includes(pair);
  }).sort((x, y) => y[1] - x[1]);
  return cands.length ? cands[0][0] : '';
}
function corpusExample(e) {
  const list = sentByWord.get(e.w.toLowerCase()) || [];
  // Prefer a sentence where the word is not in a clearly different role:
  // for nouns, reject "would/to/can + word" (verb use); for verbs reject
  // "the/a + word" (noun use) at the match position.
  for (const s of list) {
    const m = new RegExp(`\\b(\\w+)\\s+${e.w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').exec(s);
    const prev = m ? m[1].toLowerCase() : '';
    if (e.pos === 'n.' && ['would', 'to', 'can', 'could', 'will', 'must', 'should'].includes(prev)) continue;
    if (e.pos === 'v.' && ['the', 'a', 'an', 'this', 'that'].includes(prev)) continue;
    return s;
  }
  return '';
}

// ---------- semantic-class collocation rules ----------
const zhHas = (e, re) => re.test(e.zh);
const firstSense = (e) => e.zh.split(/[；;]/)[0];
function article(w) { return /^[aeiou]/i.test(w) ? 'an' : 'a'; }

function nounCollocation(e) {
  const w = e.w; const z = e.zh; const f = e.zh.split(/[；;]/).slice(0, 2).join('；');
  const fixed = [
    [/决定|决策/, `make a ${w}`], [/选择/, `make a ${w}`], [/错误|差错/, `make a ${w}`],
    [/努力/, `make an ${w}`], [/进步|进展/, `make ${w}`], [/区别|差异/, `make a ${w}`],
    [/问题/, `a serious ${w}`], [/风险|危机|挑战|困难|威胁|冲突|压力|担忧|忧虑|丑闻|事故|灾难/, `a serious ${w}`],
    [/反对|抗议/, `public ${w}`], [/反应/, `a positive ${w}`],
    [/政策|计划|方案|制度|系统|方法|措施|策略|项目|工程/, `introduce a ${w}`],
    [/课程/, `take a ${w}`], [/会议|活动|比赛|婚礼|葬礼|音乐会|表演|节日/, `attend a ${w}`], [/考试/, `take an ${w}`],
    [/想法|主意|意见/, `a good ${w}`], [/机会/, `a good ${w}`],
    [/调查/, `conduct a ${w}`], [/报告/, `publish a ${w}`],
    [/增长|下降|发展|变化|扩张|减少|增加|提高|改善/, `rapid ${w}`],
    [/影响|效果|作用/, `a significant ${w}`],
    [/疾病|癌症|感染|疼痛|症状/, `a serious ${w}`],
    [/公司|组织|机构|团队|团体|委员会|部门|人群|家庭|社区|观众|听众/, `a large ${w}`],
    [/价格|成本|费用|工资|收入|质量|速度|温度/, `high ${w}`],
    [/力量|能力|技能|强度/, `great ${w}`],
    [/工作|职业|职位/, `a full-time ${w}`],
    [/歌曲|电影|故事|小说|书籍/, `a popular ${w}`],
    [/文章|新闻|信件|邮件/, `read a ${w}`],
    [/语言/, `speak ${w}`],
    [/茶|咖啡/, `a cup of ${w}`], [/酒(?!店)/, `a glass of ${w}`],
    [/水果|蔬菜|食物|肉|面包|蛋糕|汤/, `fresh ${w}`],
    [/学校|医院|商店|图书馆|餐馆|酒店|市场|公园|车站|机场|银行|办公室|工厂|农场|村庄|城镇|城市|地区|博物馆|剧院|教堂|寺庙/, `a local ${w}`],
    [/权利|自由/, `protect ${w}`],
    [/工具|仪器|设备|机器|装置|铅笔|钢笔|刀|钥匙/, `use a ${w}`],
    [/汽车|公共汽车|火车|飞机|轮船|自行车|摩托车/, `travel by ${w}`],
    [/材料|金属|木头|石头|玻璃|塑料|皮革|钢铁|黄金|白银/, `made of ${w}`],
    [/动物|狗|猫|鸟|马|牛|羊|猪|鸡|鸭|蛇|熊|狼|老虎|狮子|大象|猴子|兔子|老鼠|蜜蜂|蝴蝶/, `a young ${w}`],
    [/植物|花朵|树木|种子/, `grow a ${w}`],
    [/星期|月份|年份|季节|夜晚/, `last ${w}`],
    [/金钱|货币/, `earn ${w}`], [/税收|债务|贷款/, `pay ${w}`],
    [/快乐|悲伤|恐惧|愤怒|幸福|孤独|痛苦|羞耻|骄傲|希望/, `a feeling of ${w}`],
    [/知识|信息|证据|家具|交通|音乐|艺术|文学/, ''],
  ];
  for (const [re, col] of fixed) if (re.test(f)) return col;
  if (/(教师|医生|护士|律师|工程师|教授|专家|记者|作家|演员|歌手|经理|官员|警察|士兵|工人|农民|法官|教练|司机|厨师|设计师|科学家|商人|领导|校长|导演|画家|运动员|小说家|学徒)/.test(f)) {
    return `an experienced ${w}`;
  }
  if (/(居民|公民|学生|游客|顾客|乘客|读者|观众|邻居|志愿者|成员|儿童|婴儿|男孩|女孩|男人|女人|朋友|客人|对手|敌人|难民|移民|小偷|罪犯|同时代的人)/.test(f)) {
    return `a local ${w}`;
  }
  if (/(者|员|师|家|生|民|工|手|长|官|兵|警)$/.test(e.zh.split(/[；;]/)[0]) && !/(家庭|国家)/.test(f)) return `a local ${w}`;
  if (/ist$/i.test(w) && /(人|者|家|师|主义者)/.test(z)) return `a local ${w}`;
  if (/(tion|sion|ment|ity|ness|ism)$/i.test(w)) {
    if (/(社会|文化|经济|政治|教育|环境|公共|社区|人口|性别|种族|宗教|道德|法律|政策)/.test(z)) return `social ${w}`;
    return '';
  }
  return '';
}
function verbCollocation(e) {
  const w = e.w; const f = e.zh.split(/[；;]/).slice(0, 2).join('；');
  if (/(理解|明白|懂得)/.test(f)) return `${w} fully`;
  if (/(记得|记住)/.test(f)) return `${w} clearly`;
  if (/(努力|试图|尝试|奋斗|争取)/.test(f)) return `${w} hard`;
  if (/(爆发|发生|出现|消失)/.test(f)) return `${w} suddenly`;
  if (/(说|讲|谈|解释|描述|表达|讨论|宣布|介绍|回答|询问|朗读|演讲|争论|辩论|谈判)/.test(f)) return `${w} clearly`;
  if (/(写|翻译|拼写)/.test(f)) return `${w} clearly`;
  if (/(增加|减少|增长|下降|发展|改善|提高|扩大|缩小|上升|降低|改变|变成|恢复|软化|扩散|积累)/.test(f)) return `${w} gradually`;
  if (/(思考|考虑|决定|选择|计划|检查|研究|分析|比较|评估|判断)/.test(f)) return `${w} carefully`;
  if (/(工作|管理|经营|处理|应对|解决|使用|利用|运行|运作|沟通|交流|合作|竞争|学习|教学|培训|组织|控制|防止|保护|促进|生产|制造|建造|修理|设计|完成|实现|提供|服务|支持|帮助)/.test(f)) return `${w} effectively`;
  if (/(走|跑|飞|游|移动|迁移|旅行|到达|离开|进入|返回|通过|跟随|追赶|逃跑|爬|跳)/.test(f)) return `${w} quickly`;
  return '';
}
function adjCollocation(e) {
  const w = e.w; const f = e.zh.split(/[；;]/).slice(0, 2).join('；');
  if (/(声音|沙哑|响亮|尖刻|悲哀的叫声)/.test(f)) return `${article(w)} ${w} voice`;
  if (/(天气|炎热|寒冷|多雨|多雪|有风|干燥|潮湿)/.test(f)) return `${w} weather`;
  if (/(味道|甜|酸|苦|辣|咸)/.test(f) && /(的|味)/.test(f)) return `${article(w)} ${w} taste`;
  // Academic/domain adjectives and methodological evaluatives modify "approach".
  if (/(学|技术|科学|经济|政治|社会|文化|历史|地理|生物|化学|物理|医学|教育|环境|法律|商业|工业|农业|军事|宗教|心理|语言)的/.test(f)
    || /(有效|重要|不同|相似|简单|复杂|直接|间接|积极|消极|谨慎|灵活|实用|系统|全面|合理|创新|传统|现代|正式|非正式|公开|独立|独特|特殊|普通|常见|主要|基本|必要|可能|确定|清楚|明显|适当|合适|安全|危险|保守|激进|完整|部分|临时|永久|长期|短期|次要|罕见|相反|相关|有用|无用|合法|非法|道德|公平|敌对|武断)/.test(f)) {
    return `${article(w)} ${w} approach`;
  }
  if (/(礼貌|客气|粗鲁|友好|邪恶|残忍|善良|诚实|勇敢|胆小|害羞|自信|谦虚|骄傲|嫉妒|贪婪|慷慨|自私|懒惰|勤奋|聪明|愚蠢|幽默|严肃|活泼|安静|耐心|急躁|严格|宽容|乐观|悲观|紧张|兴奋|无聊|快乐|悲伤|生气|害怕|惊讶|失望|满意|幸福|孤独|年轻|年老|高|矮|胖|瘦|强壮|虚弱|健康|生病|漂亮|丑陋|著名|成功|富裕|贫穷|已婚|单身|怀孕|活跃|敏感|粗心|仔细|认真|负责|可靠|忠诚|固执|保守|开放|时尚|难取悦|活动过度|彬彬有礼|受欢迎)/.test(f)) {
    return `${article(w)} ${w} person`;
  }
  return '';
}
function advCollocation(e) {
  const w = e.w; const f = e.zh.split(/[；;]/).slice(0, 2).join('；');
  if (/(很|非常|极其|特别|相当|十分|太|如此|格外|完全|全部|真正|确实)/.test(f)) return `${w} important`;
  if (/(清楚地|清晰地|大声地|安静地|慢慢地|快速地|小心地|谨慎地|礼貌地|友好地|严肃地|幽默地)/.test(f)) return `speak ${w}`;
  return '';
}

function ruleCollocation(e) {
  if (e.pos === 'n.') return nounCollocation(e);
  if (e.pos === 'v.') return verbCollocation(e);
  if (e.pos === 'adj.') return adjCollocation(e);
  if (e.pos === 'adv.') return advCollocation(e);
  return '';
}

// ---------- hook validation ----------
const PREFIX = {
  inter: ['inter- 之间', /间|际|互相/], trans: ['trans- 跨越', /跨|转|传|移/],
  over: ['over- 过多/上方', /过|上方|过度|超/], under: ['under- 不足/下方', /不足|下|低|欠/],
  anti: ['anti- 反对', /反|抗/], auto: ['auto- 自动', /自动|自/],
  micro: ['micro- 微小', /微/], multi: ['multi- 多', /多/],
  pre: ['pre- 之前', /预|前|先/], pro: ['pro- 支持/向前', /支持|赞成|向前|亲|拥护/],
  sub: ['sub- 下/次级', /下|次|副|亚|低于/], super: ['super- 超级', /超|超级/],
  un: ['un- 不/相反', /不|无|非|未|解|撤销|打开/], in: ['in- 不/进入', /不|无|非|进入|入|内/],
  im: ['im- 不/进入', /不|无|非|进入|入|内/], dis: ['dis- 不/分开', /不|无|消失|分开|取消|否认|不满/],
  mis: ['mis- 错误', /误|错/], re: ['re- 再次/回来', /再|重新|回|恢复|重复|重/],
  de: ['de- 去除/下降', /去|除|减少|下降|解|拆|降低/], co: ['co- 共同', /共同|合作|合|共/],
  bi: ['bi- 两', /两|双|二/],
};
const SUFFIX = {
  tion: ['-tion 名词', 'n.'], sion: ['-sion 名词', 'n.'], ness: ['-ness 状态', 'n.'],
  ment: ['-ment 名词', 'n.'], ity: ['-ity 性质', 'n.'], ism: ['-ism 主义/现象', 'n.'],
  ist: ['-ist 人', 'n.'], able: ['-able 能够', 'adj.'], ible: ['-ible 能够', 'adj.'],
  ful: ['-ful 充满', 'adj.'], less: ['-less 没有', 'adj.'], ous: ['-ous 充满/具有', 'adj.'],
  ive: ['-ive 倾向于', 'adj.'], ize: ['-ize 使成为', 'v.'], ise: ['-ise 使成为', 'v.'],
  ify: ['-ify 使成为', 'v.'], ology: ['-ology 学科', 'n.'], graph: ['-graph 记录', 'n.'],
  scope: ['-scope 观察', 'n.'], phobia: ['-phobia 恐惧', 'n.'], ly: ['-ly 副词', 'adv.'],
};
function stemKnown(w, affix, isPrefix) {
  const stem = isPrefix ? w.slice(affix.length) : w.slice(0, -affix.length);
  const cands = [stem, `${stem}e`, stem.replace(/i$/, 'y'), stem.replace(/([bcdfgklmnprstz])\1$/, '$1')];
  return cands.some((c) => byWord.has(c));
}
function cleanAffixHook(e) {
  const core = firstSense(e);
  const parts = e.hook.split('→')[0].split('+').map((s) => s.trim().split(' ')[0].replace(/^-|-$/g, ''));
  const kept = [];
  for (const a of parts) {
    const w = e.w.toLowerCase();
    if (PREFIX[a] && w.startsWith(a) && w.length > a.length + 2
      && stemKnown(w, a, true) && PREFIX[a][1].test(e.zh)) kept.push(PREFIX[a][0]);
    else if (SUFFIX[a] && w.endsWith(a) && w.length > a.length + 2 && SUFFIX[a][1] === e.pos) kept.push(SUFFIX[a][0]);
  }
  return kept.length ? `${kept.join(' + ')} → ${core}` : '';
}
function stressHook(e) {
  // Factual pronunciation cue, only when stress is not on the first syllable.
  if (!e.ipa || /[^\w\sˈˌːɑæʌəɜɪʊɒɔeiaʊəʊaɪɔɪeəɪəʊəptkbdɡfvθðszʃʒhmnŋlrwj/]/.test(e.ipa)) return '';
  const body = e.ipa.replace(/\//g, '');
  const idx = body.indexOf('ˈ');
  if (idx < 0) return '';
  const beforeStress = body.slice(0, idx);
  const nuclei = (beforeStress.match(/[ɑæʌəɜɪʊɒɔeia]/g) || []).length;
  if (nuclei < 1) return '';
  return `重音在第${nuclei + 1}音节：${e.ipa}`;
}

// ---------- zh / en / ipa cleaning ----------
function cleanZh(e) {
  let zh = String(e.zh || '');
  const senses = [];
  for (let s of zh.split(/[；;]/)) {
    s = s.trim()
      .replace(/^(n|v|vt|vi|adj|adv|prep|conj|pron|num|art|aux|int|abbr|interj|pl)\.\s*/i, '')
      .replace(/^(n|v|vt|vi|adj|adv|prep|conj|pron|num|art|aux|int|abbr|interj|pl)\.\s*/i, '')
      .trim();
    // Drop a truncated tail sense with unbalanced brackets (42-char slice artefact).
    const open = (s.match(/[（(]/g) || []).length; const close = (s.match(/[）)]/g) || []).length;
    if (open > close) s = s.slice(0, s.search(/[（(]/)).trim();
    if (s && !senses.includes(s)) senses.push(s);
  }
  zh = senses.slice(0, 4).join('；');
  if (zh !== e.zh) stats.zhCleaned++;
  e.zh = zh;
}
function cleanEn(e) {
  let en = String(e.en || '').trim();
  if (/^A useful IELTS word meaning/.test(en)) { if (en) stats.blanked.en++; e.en = ''; return; }
  // WordNet gloss truncated at 150 chars: keep only complete leading clauses.
  if (en.length >= 140 && !/[.!?]["']?$/.test(en.replace(/\.$/, ''))) { /* handled below */ }
  if (en.length >= 140) {
    const clauses = en.split(/;\s*/).filter((c) => c.length >= 25 && !/\b[a-z]{1,3}$/.test(c.trim()));
    const first = en.split(/;\s*/)[0];
    if (first.length >= 25 && first.length < 140 && !/(e\.g|etc|i\.e)$/.test(first.trim())) {
      en = `${first.replace(/\.?$/, '')}.`;
    } else if (clauses.length) {
      en = `${clauses[0].replace(/\.?$/, '')}.`;
    } else { stats.blanked.en++; e.en = ''; return; }
  }
  en = en.replace(/\s+(etc|e\.g|i\.e)\.$/, '.').replace(/\.\.$/, '.');
  if (en !== e.en) stats.enCleaned++;
  e.en = en;
}
const IPA_FIX = {
  God: '/ɡɒd/', Muslim: '/ˈmʊzlɪm/', goodwill: '/ɡʊdˈwɪl/', pornography: '/pɔːˈnɒɡrəfi/',
  grandchild: '/ˈɡræntʃaɪld/', grate: '/ɡreɪt/', reggae: '/ˈreɡeɪ/', backlog: '/ˈbæklɒɡ/',
  gelding: '/ˈɡeldɪŋ/', autobiographical: '/ˌɔːtəbaɪəˈɡræfɪkl/', burglary: '/ˈbɜːɡləri/',
  pragmatic: '/præɡˈmætɪk/', boogie: '/ˈbuːɡi/', fungal: '/ˈfʌŋɡl/',
  electromagnetic: '/ɪˌlektrəʊmæɡˈnetɪk/', gynaecology: '/ˌɡaɪnəˈkɒlədʒi/',
  'self-governing': '/ˌselfˈɡʌvənɪŋ/', postgraduate: '/ˌpəʊstˈɡrædʒuət/',
  exhibitor: '/ɪɡˈzɪbɪtə/', hotelier: '/həʊˈtelieɪ/', occupier: '/ˈɒkjupaɪə/',
  'cross-country': '/ˌkrɒsˈkʌntri/', overdraft: '/ˈəʊvədrɑːft/',
  hyperactive: '/ˌhaɪpərˈæktɪv/', perversion: '/pəˈvɜːʃn/', renewable: '/rɪˈnjuːəbl/',
};
const IPA_FILL = {
  earlier: '/ˈɜːliə/', privatize: '/ˈpraɪvətaɪz/', takeover: '/ˈteɪkəʊvə/',
  telecommunications: '/ˌtelikəˌmjuːnɪˈkeɪʃnz/', girlfriend: '/ˈɡɜːlfrend/', axe: '/æks/',
  workforce: '/ˈwɜːkfɔːs/', sweatshirt: '/ˈswetʃɜːt/', shoplift: '/ˈʃɒplɪft/', mews: '/mjuːz/',
  craftsmanship: '/ˈkrɑːftsmənʃɪp/', meteorological: '/ˌmiːtiərəˈlɒdʒɪkl/',
  physiotherapist: '/ˌfɪziəʊˈθerəpɪst/', biodiversity: '/ˌbaɪəʊdaɪˈvɜːsəti/',
  tropics: '/ˈtrɒpɪks/', freelance: '/ˈfriːlɑːns/', segregated: '/ˈseɡrɪɡeɪtɪd/',
  redevelopment: '/ˌriːdɪˈveləpmənt/', remotely: '/rɪˈməʊtli/', wildly: '/ˈwaɪldli/',
  destined: '/ˈdestɪnd/', dealings: '/ˈdiːlɪŋz/', ibid: '/ˈɪbɪd/', Midlands: '/ˈmɪdləndz/',
  Thurs: '/θɜːz/', etc: '/ɪtˈsetərə/', vs: '/ˈvɜːsəs/', marginally: '/ˈmɑːdʒɪnəli/',
  unfavourable: '/ʌnˈfeɪvərəbl/', gruelling: '/ˈɡruːəlɪŋ/', additionally: '/əˈdɪʃənəli/',
  planning: '/ˈplænɪŋ/', hostilities: '/hɒˈstɪlətiz/', freshman: '/ˈfreʃmən/',
  crossroads: '/ˈkrɒsrəʊdz/', traditionalist: '/trəˈdɪʃənəlɪst/', "he'd": '/hiːd/',
  "he'll": '/hiːl/', "shouldn't": '/ˈʃʊdnt/', Co: '/kəʊ/', km: '/ˌkeɪˈem/', ft: '/fiːt/',
  DNA: '/ˌdiːenˈeɪ/', GDP: '/ˌdʒiːdiːˈpiː/', Capt: '/ˈkæptɪn/', Aug: '/ɔːɡ/', min: '/mɪn/',
  raf: '/ˌɑːreɪˈef/', ecu: '/ˈekjuː/', ple: '/ˌpiːelˈiː/', plc: '/ˌpiːelˈsiː/',
  cfc: '/ˌsiːefˈsiː/', mba: '/ˌembiːˈeɪ/', phd: '/ˌpiːeɪtʃˈdiː/', ext: '/ɪkˈstenʃn/',
  tion: '/ʃn/', 'good-looking': '/ˌɡʊdˈlʊkɪŋ/', 'decision-making': '/dɪˈsɪʒnˌmeɪkɪŋ/',
  'pre-tax': '/ˌpriːˈtæks/', 'light-hearted': '/ˌlaɪtˈhɑːtɪd/', 'air-conditioned': '/ˈeəkəndɪʃnd/',
  'all-rounder': '/ˌɔːlˈraʊndə/', 'mother-in-law': '/ˈmʌðərɪnlɔː/', 'up-and-coming': '/ˌʌpənˈkʌmɪŋ/',
  'law-abiding': '/ˈlɔːəbaɪdɪŋ/', 'odds-on': '/ˌɒdzˈɒn/', 'half-hearted': '/ˌhɑːfˈhɑːtɪd/',
  'open-minded': '/ˌəʊpənˈmaɪndɪd/', 'high-ranking': '/ˌhaɪˈræŋkɪŋ/', 'non-proliferation': '/ˌnɒnprəlɪfəˈreɪʃn/',
};
function fillIpa(e) {
  if (IPA_FIX[e.w]) { e.ipa = IPA_FIX[e.w]; return; }
  if (e.ipa) return;
  if (IPA_FILL[e.w]) { e.ipa = IPA_FILL[e.w]; stats.ipaFilled++; return; }
  // Hyphenated compounds: compose from component entries already in the lexicon.
  if (e.w.includes('-')) {
    const parts = e.w.toLowerCase().split('-');
    const ipas = parts.map((p) => {
      const pe = byWord.get(p);
      return pe && pe.ipa ? pe.ipa.replace(/\//g, '').split(/[,;]/)[0].trim() : null;
    });
    if (ipas.every(Boolean)) { e.ipa = `/${ipas.join(' ')}/`; stats.ipaFilled++; }
  }
}

// ---------- known garbage / abbreviation / contraction overrides ----------
const OVERRIDES = {
  GDP: { pos: 'n.', zh: '国内生产总值', en: 'Gross domestic product: the total value of goods and services produced in a country in a year.', col: 'GDP growth', ex: 'GDP growth slowed last year.', hook: 'GDP = gross domestic product（国内生产总值）', topic: 'economy' },
  tion: { pos: 'suffix', zh: '名词后缀（如 information）', en: 'A suffix that forms nouns, as in information and education.', col: '-tion suffix', ex: 'The suffix -tion forms nouns such as information.', hook: '-tion 是名词后缀，不是独立单词', topic: 'education' },
  Capt: { pos: 'abbr.', zh: '船长；队长（Captain 的缩写）', en: 'Abbreviation for Captain.', col: 'Capt. Smith', ex: 'Capt. Smith led the team.', hook: 'Capt. = Captain（船长/队长）', topic: 'work' },
  DNA: { zh: '脱氧核糖核酸', col: 'DNA test', topic: 'science' },
  cfc: { w: 'CFC', pos: 'abbr.', zh: '氯氟烃', en: 'Chlorofluorocarbon, a gas once used in fridges and sprays.', col: '', ex: '', hook: 'CFC = chlorofluorocarbon（氯氟烃）', topic: 'environment' },
  mba: { w: 'MBA', pos: 'abbr.', zh: '工商管理硕士', en: 'Master of Business Administration.', col: 'an MBA degree', ex: '', hook: 'MBA = Master of Business Administration', topic: 'education' },
  phd: { w: 'PhD', pos: 'abbr.', zh: '博士学位', en: 'Doctor of Philosophy, the highest university degree.', col: 'a PhD student', ex: '', hook: 'PhD = Doctor of Philosophy', topic: 'education' },
  gcse: { w: 'GCSE', pos: 'abbr.', zh: '普通中等教育证书', en: 'General Certificate of Secondary Education, a UK school exam.', col: 'GCSE exams', ex: '', hook: 'GCSE 是英国中学考试证书', topic: 'education' },
  raf: { w: 'RAF', pos: 'abbr.', zh: '英国皇家空军', en: 'Royal Air Force.', col: '', ex: '', hook: 'RAF = Royal Air Force', topic: 'government' },
  ecu: { w: 'ECU', pos: 'abbr.', zh: '欧洲货币单位', en: 'European Currency Unit, used before the euro.', col: '', ex: '', hook: 'ECU 是欧元前身的欧洲货币单位', topic: 'economy' },
  ple: { w: 'PLE', pos: 'abbr.', zh: '个性化学习环境', en: 'Personal learning environment.', col: '', ex: '', hook: '', topic: 'education' },
  plc: { w: 'PLC', pos: 'abbr.', zh: '可编程逻辑控制器', en: 'Programmable logic controller.', col: '', ex: '', hook: '', topic: 'technology' },
  ext: { pos: 'abbr.', zh: '分机号；扩展名（extension 的缩写）', en: 'Abbreviation for extension.', col: '', ex: '', hook: 'ext. = extension', topic: 'technology' },
  min: { pos: 'abbr.', zh: '分钟；最小值（minute/minimum 的缩写）', en: 'Abbreviation for minute or minimum.', col: '', ex: '', hook: 'min = minute/minimum', topic: 'daily' },
  Aug: { pos: 'abbr.', zh: '八月（August 的缩写）', en: 'Abbreviation for August.', col: '', ex: '', hook: 'Aug. = August', topic: 'daily' },
  Thurs: { pos: 'abbr.', zh: '星期四（Thursday 的缩写）', en: 'Abbreviation for Thursday.', col: '', ex: '', hook: 'Thurs. = Thursday', topic: 'daily' },
  etc: { pos: 'abbr.', zh: '等等', en: 'And so on; and other similar things.', col: 'and so on', ex: 'We bought fruit, bread, etc.', hook: 'etc. = et cetera（等等）', topic: 'daily' },
  vs: { pos: 'prep.', zh: '对；与……相比', en: 'Versus: against, or compared with.', col: 'A vs B', ex: 'It is quality vs quantity.', hook: 'vs = versus', topic: 'daily' },
  km: { pos: 'abbr.', zh: '千米；公里', en: 'Kilometre.', col: '5 km', ex: '', hook: 'km = kilometre', topic: 'city' },
  ft: { pos: 'abbr.', zh: '英尺', en: 'Foot or feet, a unit of length.', col: '6 ft tall', ex: '', hook: 'ft = foot/feet', topic: 'daily' },
  Co: { pos: 'n.', zh: '钴（化学符号）', en: 'The chemical symbol for cobalt.', col: '', ex: '', hook: 'Co 是钴的元素符号', topic: 'science' },
  oh: { pos: 'int.', zh: '哦；啊', en: 'Used to express surprise or understanding.', col: '', ex: 'Oh, I see.', hook: '' },
  hi: { pos: 'int.', zh: '你好；喂', en: 'A greeting.', col: 'say hi', ex: 'Hi, how are you?', hook: '' },
  eh: { pos: 'int.', zh: '啊；嗯', en: 'Used to ask for repetition or agreement.', col: '', ex: '', hook: '' },
  hello: { pos: 'int.', zh: '你好；喂' },
  bye: { pos: 'int.', zh: '再见' },
  goodbye: { pos: 'int.', zh: '再见' },
  no: { pos: 'adv.', zh: '不；没有', en: 'Used to give a negative answer.', col: 'say no', ex: 'No, thank you.', hook: '' },
  "can't": { pos: 'aux.', zh: '不能（can not）', en: 'Contraction of cannot.', col: "can't wait", ex: "I can't wait to see you.", hook: "can't = cannot" },
  "won't": { pos: 'aux.', zh: '将不会（will not）', en: 'Contraction of will not.', col: "won't work", ex: "That plan won't work.", hook: "won't = will not" },
  "don't": { pos: 'aux.', zh: '不；不要（do not）', en: 'Contraction of do not.', col: "don't worry", ex: "Don't worry about it.", hook: "don't = do not" },
  "isn't": { pos: 'aux.', zh: '不是（is not）', en: 'Contraction of is not.', col: "isn't it", ex: "It isn't ready yet.", hook: "isn't = is not" },
  "aren't": { pos: 'aux.', zh: '不是（are not）', en: 'Contraction of are not.', col: "aren't you", ex: "They aren't at home.", hook: "aren't = are not" },
  "doesn't": { pos: 'aux.', zh: '不（does not）', en: 'Contraction of does not.', col: "doesn't matter", ex: "It doesn't matter.", hook: "doesn't = does not" },
  "didn't": { pos: 'aux.', zh: '没有（did not）', en: 'Contraction of did not.', col: "didn't know", ex: "I didn't know that.", hook: "didn't = did not" },
  "couldn't": { pos: 'aux.', zh: '不能（could not）', en: 'Contraction of could not.', col: "couldn't agree more", ex: "I couldn't agree more.", hook: "couldn't = could not" },
  "shouldn't": { pos: 'aux.', zh: '不应该（should not）', en: 'Contraction of should not.', col: "shouldn't worry", ex: "You shouldn't worry.", hook: "shouldn't = should not" },
  "wouldn't": { pos: 'aux.', zh: '不会；不愿（would not）', en: 'Contraction of would not.', col: "wouldn't mind", ex: "I wouldn't mind a coffee.", hook: "wouldn't = would not" },
  "haven't": { pos: 'aux.', zh: '还没有（have not）', en: 'Contraction of have not.', col: "haven't seen", ex: "I haven't seen him today.", hook: "haven't = have not" },
  "hasn't": { pos: 'aux.', zh: '还没有（has not）', en: 'Contraction of has not.', col: "hasn't finished", ex: "She hasn't finished yet.", hook: "hasn't = has not" },
  "hadn't": { pos: 'aux.', zh: '当时还没有（had not）', en: 'Contraction of had not.', col: "hadn't expected", ex: "We hadn't expected that.", hook: "hadn't = had not" },
  "wasn't": { pos: 'aux.', zh: '当时不是（was not）', en: 'Contraction of was not.', col: "wasn't ready", ex: "He wasn't ready.", hook: "wasn't = was not" },
  "weren't": { pos: 'aux.', zh: '当时不是（were not）', en: 'Contraction of were not.', col: "weren't there", ex: "They weren't there.", hook: "weren't = were not" },
  "you're": { pos: 'pron.+aux.', zh: '你是；你们是（you are）', en: 'Contraction of you are.', col: "you're welcome", ex: "You're welcome.", hook: "you're = you are" },
  "you've": { pos: 'pron.+aux.', zh: '你已经（you have）', en: 'Contraction of you have.', col: "you've got it", ex: "You've got it right.", hook: "you've = you have" },
  "they're": { pos: 'pron.+aux.', zh: '他们是（they are）', en: 'Contraction of they are.', col: "they're ready", ex: "They're ready to go.", hook: "they're = they are" },
  "we're": { pos: 'pron.+aux.', zh: '我们是（we are）', en: 'Contraction of we are.', col: "we're ready", ex: "We're ready now.", hook: "we're = we are" },
  "we've": { pos: 'pron.+aux.', zh: '我们已经（we have）', en: 'Contraction of we have.', col: "we've finished", ex: "We've finished the work.", hook: "we've = we have" },
  "he'd": { pos: 'pron.+aux.', zh: '他会；他已经（he would/had）', en: 'Contraction of he would or he had.', col: "he'd like", ex: "He'd like some tea.", hook: "he'd = he would/had" },
  "she'd": { pos: 'pron.+aux.', zh: '她会；她已经（she would/had）', en: 'Contraction of she would or she had.', col: "she'd like", ex: "She'd like some tea.", hook: "she'd = she would/had" },
  "they'll": { pos: 'pron.+aux.', zh: '他们将（they will）', en: 'Contraction of they will.', col: "they'll come", ex: "They'll come tomorrow.", hook: "they'll = they will" },
  "they've": { pos: 'pron.+aux.', zh: '他们已经（they have）', en: 'Contraction of they have.', col: "they've arrived", ex: "They've arrived already.", hook: "they've = they have" },
  "we'll": { pos: 'pron.+aux.', zh: '我们将（we will）', en: 'Contraction of we will.', col: "we'll see", ex: "We'll see you soon.", hook: "we'll = we will" },
  "they'd": { pos: 'pron.+aux.', zh: '他们会；他们已经（they would/had）', en: 'Contraction of they would or they had.', col: "they'd like", ex: "They'd like to stay.", hook: "they'd = they would/had" },
  "we'd": { pos: 'pron.+aux.', zh: '我们会；我们已经（we would/had）', en: 'Contraction of we would or we had.', col: "we'd like", ex: "We'd like to stay.", hook: "we'd = we would/had" },
  "he'll": { pos: 'pron.+aux.', zh: '他将（he will）', en: 'Contraction of he will.', col: "he'll come", ex: "He'll come tomorrow.", hook: "he'll = he will" },
  "it'll": { pos: 'pron.+aux.', zh: '它将（it will）', en: 'Contraction of it will.', col: "it'll rain", ex: "It'll rain later.", hook: "it'll = it will" },
  "ain't": { pos: 'aux.', zh: '不是；没有（非标准口语）', en: 'Non-standard contraction for is not, are not, or have not.', col: '', ex: '', hook: "ain't 是非标准口语，正式写作避免" },
};

// ---------- topic re-tagging by keyword score ----------
const TOPIC_ZH = {
  education: '学校 学生 教师 大学 教育 考试 课程 学位 课堂 学习 教授 讲座 文凭 幼儿园 小学 中学 学院 图书馆 教学 教材 学术 毕业 读书 识字 研究生 本科 词汇 语法 读书 写字 阅读 写作 听力 口语 翻译 字典 课本 笔记 复习 预习 课堂 校园 校长 老师 同学 学费 奖学金 毕业 升学 入学 退学 请假 迟到 早退 成绩 分数 排名 竞争 合作 提问 解释 叙述 议论',
  environment: '环境 气候 污染 生态 碳排放 森林 海洋 回收 能源 野生动物 栖息地 温室 洪水 干旱 地震 火山 河流 湖泊 沙漠 冰川 物种 植物 动物 天气 季节 自然 空气 土地 阳光 雨水 雪花 冰雪 河流 湖泊 海洋 沙滩 岛屿 山脉 森林 草原 沙漠 土地 土壤 岩石 矿物 煤炭 石油 天然气 电力 太阳能 风能 水力 核能 垃圾 废物 污水 废气 噪音 绿化 植树 野生 珍稀 濒危 繁殖 生长 发育 进化 适应 生存 灭绝',
  technology: '计算机 电脑 软件 互联网 数字 电子 机器人 手机 网络 数据 机器 设备 通信 人工智能 程序网站 屏幕 电池 电力 发明 工程 机械 科技 技术 自动化 虚拟 电话 电视 冰箱 空调 洗衣机 照相机 录音机 打印机 键盘 鼠标 显示器 硬盘 内存 芯片 电路 电压 电流 电阻 磁铁 激光 雷达 卫星 火箭 飞船 机器人 自动化 智能化 信息化 网络化 数字化 电子化 机械化 工业化 现代化',
  health: '健康 医疗 疾病 医生 医院 病人 药物 治疗 营养 疼痛 血液 心脏 大脑 骨骼 肌肉 皮肤 手术 癌症 病毒 感染 饮食 睡眠 心理 肥胖 吸烟 身体 头部 脸部 眼睛 耳朵 鼻子 嘴巴 牙齿 头发 脖子 肩膀 胳膊 手指 腿部 脚趾 背部 胸部 腹部 腰部 血液 骨头 肌肉 皮肤 心脏 肝脏 肺部 胃部 肾脏 神经 血管 细胞 器官 系统 功能 代谢 免疫 预防 诊断 化验 手术 麻醉 康复 出院 住院 门诊 急诊 药房 药物 药品 维生素 蛋白质 脂肪 碳水化合物 矿物质',
  economy: '经济 市场 金融 银行 投资 贸易 商业 公司 价格 收入 工资 税收 货币 成本 利润 债务 贷款 保险 股票 销售 顾客 企业 工厂 农业 工业 消费 就业 失业 买卖 交易 商品 产品 价格 成本 费用 收入 支出 利润 亏损 投资 融资 贷款 存款 取款 汇款 转账 支付 结算 预算 决算 审计 会计 出纳 财务 税务 税收 税率 关税 增值税 所得税 工资 薪水 奖金 津贴 福利 保险 养老 医疗 失业 工伤 生育 住房 公积金',
  culture: '文化 艺术 音乐 电影 文学 博物馆 戏剧 节日 传统 故事 小说 诗歌 歌曲 舞蹈 绘画 宗教 教堂 寺庙 婚礼 历史 语言 习俗 遗产 文学 艺术 音乐 美术 书法 绘画 雕塑 建筑 设计 装饰 服饰 饮食 茶文化 酒文化 戏曲 话剧 歌剧 舞剧 杂技 魔术 相声 小品 评书 故事 传说 神话 童话 寓言 小说 散文 诗歌 词曲 歌谣 民歌 民谣 童谣 绕口令 谜语 对联 春联 福字 红包 鞭炮 烟花 灯笼 月饼 粽子 饺子',
  government: '政府 选举 议会 法院 政治 政策 民主 官员 军队 法律 权利 公民 总统 部长 国王 女王 权力 制度 行政 议员 投票 国家 政府 机关 部门 组织 学会 基金会 委员会 代表大会 人民代表 政协 人大 国务院 部委 厅局 处室 科室 街道 社区 村委会 居委会 派出所 法院 检察院 司法 公安 武警 军队 军人 士兵 军官 将军 元帅 司令 政委 参谋',
  media: '新闻 媒体 记者 广告 报纸 杂志 广播 报道 采访 出版 电视 观众 听众 读者 头条 直播 报纸 杂志 期刊 图书 出版 发行 印刷 排版 编辑 校对 记者 通讯员 特约 评论 社论 专栏 专访 采访 报道 新闻 消息 通讯 特写 专题 节目 频道 栏目 主持 播音 录制 直播 转播 重播 点播 回放 弹幕 评论区 粉丝 关注 点赞 转发 收藏',
  city: '城市 交通 道路 建筑 住房 街道 桥梁 机场 车辆 房子 公寓 公园 商店 酒店 餐馆 车站 公共汽车 出租车 自行车 地铁 农村 郊区 市中心 城市 城镇 乡村 农村 郊区 市区 城区 街道 马路 公路 高速 铁路 地铁 轻轨 公交 出租 共享 单车 电动车 摩托车 汽车 火车 飞机 轮船 码头 港口 机场 车站 桥梁 隧道 立交 高架 天桥 地下通道 人行道 斑马线 红绿灯 路灯 指示牌 广告牌 垃圾桶 公厕 停车场 加油站 充电桩',
  crime: '犯罪 警察 监狱 盗窃 欺诈 毒品 武器 暴力 法官 律师 罪犯 小偷 枪支 攻击 惩罚 腐败 杀人 抢劫 谋杀 犯罪 违法 违规 违纪 违章 处罚 罚款 拘留 逮捕 审判 判决 刑罚 监禁 有期徒刑 无期徒刑 死刑 缓刑 假释 减刑 释放 出狱 服刑 罪犯 犯人 嫌疑人 被告 原告 证人 证据 证词 口供 笔录 现场 勘查 鉴定 化验 指纹 血迹 凶器 赃物 赃款',
  globalization: '全球 国际 跨国 移民 进口 出口 海外 殖民 外国 护照 签证 边界 民族 全球化 世界 国际 世界 全球 各国 外国 海外 国外 境外 跨境 跨国 跨洲 跨洋 进口 出口 外贸 外汇 外资 合资 独资 跨国公司 世界贸易 世界银行 国际货币 联合国 世界卫生 世界气象 国际奥委会 奥运会 世界杯 博览会 展览会 交易会 洽谈会 研讨会 论坛 峰会',
  work: '工作 职业 员工 老板 办公室 面试 退休 经理 任务 项目 会议 同事 雇主 雇员 劳动 加班 假期 辞职 升职 工作 劳动 职业 行业 岗位 职位 职务 职称 职级 工资 薪酬 待遇 福利 奖金 津贴 补贴 加班 夜班 倒班 轮班 值班 休假 请假 病假 事假 产假 婚假 丧假 年假 调休 补休 退休 离休 退职 辞职 辞退 解雇 开除 处分 记过 降级 撤职',
  science: '科学 实验 化学 物理 生物 宇宙 实验室 理论 研究 物质 能量 温度 测量 发现 材料 金属 元素 原子 基因 蛋白质 细菌 科学 技术 科研 研究 开发 试验 实验 观察 测量 计算 分析 综合 归纳 演绎 推理 证明 论证 假设 理论 定律 定理 公式 方程 函数 变量 常量 参数 系数 指数 对数 概率 统计 平均 方差 标准差 相关 回归 模型 模拟 仿真 优化 算法 程序 代码 软件 硬件 系统 网络 数据 信息',
  emotion: '情感 情绪 快乐 悲伤 恐惧 愤怒 希望 担心 幸福 孤独 高兴 难过 生气 害怕 紧张 兴奋 无聊 惊讶 骄傲 羞愧 痛苦 爱情 喜欢 讨厌 高兴 快乐 愉快 欢乐 喜悦 兴奋 激动 感动 感谢 感激 感恩 满意 满足 自豪 骄傲 光荣 荣幸 幸福 幸运 走运 倒霉 不幸 悲伤 难过 伤心 痛苦 悲痛 哀伤 忧伤 忧愁 忧虑 担心 担忧 焦虑 紧张 害怕 恐惧 惊恐 慌张 慌乱 混乱 茫然 迷茫 困惑 疑惑 怀疑 猜疑 嫉妒 羡慕 忌妒 恨意 仇恨 愤怒 生气 气愤 恼怒 恼火 发火 动怒 暴怒 狂怒',
  thinking: '思想 观点 概念 判断 记忆 理解 逻辑 意识 理由 想法 意见 相信 记得 忘记 决定 选择 原因 结果 意思 怀疑 猜测 知识 智慧 知道 认识 理解 明白 懂得 记得 忘记 相信 怀疑 猜测 想象 意识 思想 观点 概念 判断 理由 原因 结果 目的 方法 方式 问题 答案 选择 决定 计划 目标 重要 可能 确定 也许 大概 似乎 好像 认为 觉得 希望 愿意 需要 应该 必须 能够 开始 继续 结束 改变 发展 增加 减少 提高 降低 改善 影响 作用 区别 相同 不同 相似 相反 比较 程度 范围 方面 情况 条件 过程 阶段',
};
const TOPIC_EN = {
  education: 'school student teacher university education exam course degree classroom learn professor lecture homework academic graduate literacy',
  environment: 'environment climate pollution ecology carbon forest ocean recycle energy wildlife habitat greenhouse flood drought species plant animal weather nature',
  technology: 'computer software internet digital electronic robot phone network data machine device artificial program website screen battery engineer technology automatic',
  health: 'health medical disease doctor hospital patient drug treatment nutrition pain blood heart brain bone muscle skin surgery cancer virus infection diet sleep',
  economy: 'economy market finance bank investment trade business company price income wage tax money cost profit debt loan insurance stock sale customer factory',
  culture: 'culture art music film literature museum drama festival tradition story novel poem song dance painting religion church wedding history language',
  government: 'government election parliament court politics policy democracy official army law right citizen president minister king queen power vote',
  media: 'news media journalist advertisement newspaper magazine broadcast report interview publish television audience reader headline',
  city: 'city transport road building housing street bridge airport vehicle house apartment park shop hotel restaurant station bus taxi bicycle rural suburb',
  crime: 'crime police prison theft fraud drug weapon violence judge lawyer criminal thief gun attack punishment corruption murder',
  globalization: 'global international multinational immigrant import export overseas colonial foreign passport visa border nation worldwide',
  work: 'work career employee employer office interview retire manager task project meeting colleague labour holiday profession',
  science: 'science experiment chemical physical biological universe laboratory theory research substance energy temperature measure material metal element atom molecule gene bacteria',
  emotion: 'emotion feeling happy sad fear anger hope worry joy lonely angry afraid nervous excited bored surprise proud shame pain love',
  thinking: 'idea concept judgement memory understand logic conscious reason opinion believe remember forget decide choose cause result meaning doubt knowledge',
};
const TOPIC_STEM = {
  education: /^(educat|universit|academ|scholar|curricul|literac|numerac|kindergarten)/,
  environment: /^(environ|climat|pollut|ecolog|biodivers|carbon|recycl|sustainab)/,
  technology: /^(technolog|comput|digit|electron|internet|robot|automat|software|smartphone)/,
  health: /^(medic|diseas|hospital|patient|nutr|vaccin|antibiot|diabet|cancer)/,
  economy: /^(econom|financ|market|bank|invest|trade|business|commercial|industr|agricultur)/,
  culture: /^(cultur|artist|music|liter|museum|festival|tradition|relig)/,
  government: /^(govern|polit|elect|parliament|democrac|minister|legislat|constitution)/,
  media: /^(media|journal|news|advert|broadcast|newspaper|magazine)/,
  city: /^(urban|transport|traffic|housing|suburb|metropol)/,
  crime: /^(crim|police|prison|theft|fraud|murder|violent|weapon)/,
  globalization: /^(global|internation|immigr|migration|multinational|worldwide|foreign)/,
  work: /^(work|career|employ|office|profession|retire)/,
  science: /^(scien|experiment|chem|physic|biolog|laborator|astronom|geolog)/,
  emotion: /^(emot|feel|happy|sad|fear|anger|joy|grief)/,
  thinking: /^(idea|concept|logic|memory|conscious|belief|opinion)/,
};
function topicScore(e) {
  const first = firstSense(e);
  const enWords = new Set((`${e.w} ${e.en}`.toLowerCase().match(/[a-z]+/g) || []));
  const scores = {}; const zhScores = {};
  for (const topic of Object.keys(TOPIC_ZH)) {
    let s = 0; let zs = 0;
    for (const k of TOPIC_ZH[topic].split(' ')) {
      if (first.includes(k)) { s += 3; zs += 3; }
      else if (e.zh.includes(k)) { s += 1; zs += 1; }
    }
    zhScores[topic] = zs;
    for (const k of TOPIC_EN[topic].split(' ')) {
      for (const w of enWords) if (w.length >= 4 && w.startsWith(k)) { s += 2; break; }
    }
    if (TOPIC_STEM[topic].test(e.w.toLowerCase())) s += 4;
    scores[topic] = s;
  }
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  return { best: sorted[0][0], bestScore: sorted[0][1], secondScore: sorted[1][1], zhScore: zhScores[sorted[0][0]] };
}

// ---------- main cleaning pass ----------
for (const e of entries) {
  const override = OVERRIDES[e.w];
  cleanZh(e);
  cleanEn(e);
  fillIpa(e);
  if (override) Object.assign(e, override);
  if (!e.ipa) fillIpa(e);

  // Example: strip * markers; blank meta-exercise and template sentences.
  if (e.ex && e.ex.includes('*')) { e.ex = e.ex.replace(/\*/g, ''); stats.exStarStripped++; }
  if (e.ex && (/\[|____|Correct the|Choose the correct/.test(e.ex) || isTemplateEx(e))) {
    const rescued = corpusExample(e);
    if (rescued) { e.ex = rescued; stats.rescued.exCorpus++; }
    else { e.ex = ''; stats.blanked.ex++; }
  }

  // Collocation: corpus attestation, then semantic rule, else blank.
  if (e.col && isTemplateCol(e)) {
    const corpus = corpusCollocation(e);
    const rule = corpus ? '' : ruleCollocation(e);
    if (corpus) { e.col = corpus; stats.rescued.colCorpus++; }
    else if (rule) { e.col = rule; stats.rescued.colRule++; }
    else { e.col = ''; stats.blanked.col++; }
  }

  // Hook: validate affix hooks, blank syllable templates (stress cue if notable).
  if (e.hook && /^按音节 .* 读，联想/.test(e.hook)) {
    const stress = stressHook(e);
    if (stress) { e.hook = stress; stats.rescued.hookStress++; }
    else { e.hook = ''; stats.blanked.hook++; }
  } else if (e.hook && /^[a-z-]+ [^→]+( \+ [a-z-]+ [^→]+)? → /.test(e.hook)) {
    const cleaned = cleanAffixHook(e);
    if (cleaned) { if (cleaned !== e.hook) stats.rescued.hookAffix++; e.hook = cleaned; }
    else {
      const stress = stressHook(e);
      if (stress) { e.hook = stress; stats.rescued.hookStress++; }
      else { e.hook = ''; stats.blanked.hook++; }
    }
  }
}

// Topic re-tagging: only out of the two over-represented buckets, only on a
// clear keyword win. General vocabulary with no topical signal stays put.
for (const e of entries) {
  if (e.topic !== 'society' && e.topic !== 'daily') continue;
  if (OVERRIDES[e.w] && OVERRIDES[e.w].topic) continue;
  const s = topicScore(e);
  if (s.best !== e.topic && ((s.zhScore >= 3 && s.bestScore - s.secondScore >= 1) || (s.bestScore >= 5 && s.zhScore >= 1 && s.bestScore - s.secondScore >= 2))) {
    bump(stats.moved, `${e.topic}->${s.best}`);
    (stats.movedSamples = stats.movedSamples || {});
    const mk = `${e.topic}->${s.best}`;
    if ((stats.movedSamples[mk] = stats.movedSamples[mk] || []).length < 4) stats.movedSamples[mk].push(`${e.w}(${e.zh.split(/[；;]/)[0]},${s.bestScore}/${s.secondScore})`);
    e.topic = s.best;
    stats.topicMoved++;
  }
}

const after = snapshot(entries);
const missingIpa = entries.filter((e) => !e.ipa).map((e) => e.w);
const pct = (n) => `${(n / after.total * 100).toFixed(1)}%`;
console.log(JSON.stringify({
  dryRun: DRY,
  before: { ...before, colPct: pct(before.col), exPct: pct(before.ex), hookPct: pct(before.hook) },
  after: { ...after, colPct: pct(after.col), exPct: pct(after.ex), hookPct: pct(after.hook), enPct: pct(after.en), ipaPct: pct(after.ipa) },
  stats, missingIpa,
}, null, 1));

if (!DRY) {
  let offset = 0;
  manifest.shards.forEach((shard, i) => {
    const chunk = entries.slice(offset, offset + shardRows[i].length);
    offset += shardRows[i].length;
    const rowsOut = chunk.map((e) => F.map((f) => e[f]));
    const header = `/* IELTS vocabulary shard ${i + 1}/${manifest.shards.length} v0.4.0 (@Sam). See THIRD_PARTY_NOTICES.md. */\n`;
    fs.writeFileSync(path.join(ROOT, shard),
      `${header}window.__IELTS_VOCAB_SHARD__(${JSON.stringify(rowsOut)});\n`);
  });
  console.log('shards written:', manifest.shards.join(', '));
}
