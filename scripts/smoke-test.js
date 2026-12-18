'use strict';
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
const css=fs.readFileSync(path.join(root,'styles.css'),'utf8');
const vocabCss=fs.readFileSync(path.join(root,'vocab.css'),'utf8');
const sw=fs.readFileSync(path.join(root,'service-worker.js'),'utf8');
const bank=['bank-listening.js','bank-reading.js','bank-writing-speaking.js','bank-foundation.js','bank-path.js','bank-extra.js'].map(f=>fs.existsSync(path.join(root,f))?fs.readFileSync(path.join(root,f),'utf8'):'').join('\n');
const all=app+'\n'+bank;
const checks=[
 ['入口页面首屏只同步 storage+core-loop+app、题库懒加载',html.includes('href="styles.css"')&&html.includes('href="vocab.css"')&&html.indexOf('src="storage.js"')>-1&&html.indexOf('src="storage.js"')<html.indexOf('src="core-loop.js"')&&html.indexOf('src="core-loop.js"')<html.indexOf('src="app.js"')&&!/<script src="bank-[^"]+"><\/script>/.test(html)&&['bank-listening.js','bank-reading.js','bank-writing-speaking.js','bank-foundation.js','bank-path.js','bank-extra.js'].every(f=>fs.existsSync(path.join(root,f))&&html.includes(f))],
 ['本地错题与自建词卡功能挂载',html.includes('id="study-tools"')&&app.includes('function renderStudyTools')&&app.includes('function recordMissed')&&app.includes('function exportStudyTools')],
 ['原创结构化听力包括三种题型',app.includes('const LISTENING_TYPES')&&app.includes('function renderListeningTypes')&&app.includes('原创结构化题型')],
 ['主备份覆盖错题与词汇卡数据',app.includes('reviewQueue,vocabDeck')&&app.includes('ielts-review-queue-v1')&&app.includes('ielts-vocab-deck-v1')],
 ['四项能力各有练习内容', ['reading','listening','writing','speaking'].every(k=>app.includes(`${k}:[`))&&app.includes('QUESTIONS.foundation')],
 ['每周包含七天学习计划', (app.match(/day:'[一二三四五六日]'/g)||[]).length===7],
 ['练习记录本地读写与 JSON 导出',app.includes('ielts-prep-backup.json')&&app.includes('Store.makeBackup')&&app.includes('Store.parseBackup')],
 ['v0.6.0 IndexedDB 落库与作者标注',html.includes('src="storage.js"')&&html.includes('@Sam')&&html.includes('v0.6.0')&&fs.readFileSync(path.join(root,'storage.js'),'utf8').includes('indexedDB')&&JSON.parse(fs.readFileSync(path.join(root,'package.json'),'utf8')).version==='0.6.0'],
 ['听力支持本机语音朗读和延迟展开原文',app.includes('SpeechSynthesisUtterance')&&app.includes('transcript-details')&&html.includes('id="audio-tools"')],
 ['v0.2.0 听力解锁/口语录音回放',app.includes('test-audio')&&app.includes('pickEnglishVoice')&&app.includes('splitSentences')&&app.includes('MediaRecorder')&&app.includes('getUserMedia')&&app.includes('speech-playback')&&app.includes('本站不提供音频')],
 ['含自动 Pages 部署工作流',fs.existsSync(path.join(root,'.github/workflows/deploy.yml'))],
 ['写作提供 Academic/GT Task 1、Task 2、最低字数与计时草稿',app.includes('WRITING_TASKS')&&all.includes('Writing Task 1')&&all.includes('GT 书信')&&all.includes('minWords": 250')&&app.includes('wireWritingTimer')&&html.includes('id=\"writing-tools\"')],
 ['听力提供 Cambridge 答题卡、题号核对与四部分结构',app.includes('const CAMBRIDGE_SECTIONS')&&app.includes('function checkListeningKey')&&app.includes('答案留存在本机浏览器')&&html.includes('Cambridge IELTS')],
 ['PWA: 导航network-first/静态SWR/分片预缓存/更新横幅',html.includes('navigator.serviceWorker.register')&&html.includes('rel="manifest"')&&html.includes('id="sw-update-banner"')&&html.includes('id="offline-pack"')&&sw.includes('no-store')&&sw.includes('ielts-prep-static-v23')&&sw.includes('ielts-prep-vocab-v1')&&sw.includes('networkFirst')&&sw.includes('staleWhileRevalidate')&&[1,2,3,4,5,6,7,8].every(n=>sw.includes(`vocab-data-${n}.js`))&&!sw.includes("'./scripts/")&&!sw.includes("'./package.json'")],
 ['移动端: viewport-fit/安全区/44px触控/12px字号下限/16px输入',html.includes('viewport-fit=cover')&&css.includes('env(safe-area-inset-bottom)')&&css.includes('--touch-min:44px')&&css.includes('min-height:var(--touch-min)')&&css.includes('font-size:var(--input-font)!important')&&vocabCss.includes('env(safe-area-inset-bottom)')&&!/(?:font-size:|font:(?:\d{3} ))(?:[0-9]|1[01])px/.test(css+vocabCss)&&css.includes('--muted:#5c6a60')],
 ['含跨平台 PWA 图标元数据',fs.existsSync(path.join(root,'icons/icon-192.svg'))&&fs.existsSync(path.join(root,'icons/icon-512.svg'))&&(html.match(/rel=\"apple-touch-icon\"/g)||[]).length===1],
 ['口语包含转写及非官方启发式反馈',app.includes('SpeechRecognition')&&app.includes('analyseSpeaking')&&app.includes('GRAMMAR_RULES')&&app.includes("type:'speaking'")],
 ['v0.2.0 本地AI转写/语法评价/解题思路/下一道',app.includes('speech-transcribe')&&app.includes('Xenova/whisper-tiny.en')&&app.includes('transcribeLocally')&&app.includes('语法分')&&app.includes('Band 参考')&&app.includes('解题思路')&&app.includes('下一道 →')&&app.includes('speech-save-review')],
 ['输入时长具有边界校验',app.includes('inputMinutes<=600')],
 ['v0.2.0 计时/提醒/错题本',html.includes('practice-elapsed')&&html.includes('reminder-center')&&html.includes('home-due-wrong')&&app.includes('startPracticeTimer')&&app.includes('buildReminders')&&app.includes('recordWrong')&&app.includes('data-review-mastered')&&app.includes("item.reviewed||item.status==='reviewed'")],
 ['用户笔记通过 HTML 转义后展示',app.includes("replace(/[&<>\"']/g")&&app.includes('esc(s.note')],
 ['完整的一年路线与分阶段周模板',app.includes('const YEAR_PLAN = [')&&app.includes('const WEEK_TEMPLATES =')&&app.includes('M12')===false&&html.includes('year-roadmap')&&html.includes('plan-month-select')],
 ['展示诊断、过程门槛及条件性目标说明',html.includes('START HERE · WEEK 1')&&html.includes('阶段检查')&&html.includes('不是 12 个月达分承诺')],
 ['四科成绩平均及半分取整示例',app.includes('calculateOverall')&&html.includes('OVERALL SCORE PLANNER')&&html.includes('7.5')],
 ['小屏设备有响应式布局',css.includes('@media(max-width:700px)')&&css.includes('.year-roadmap{grid-template-columns:1fr}')],
 ['v0.2.0 剑桥结构对照与原创标注',html.includes('剑桥雅思结构对照')&&html.includes('剑桥雅思风格原创练习，非真题')&&html.includes('id="question-meta"')&&app.includes('data-practice-skill')],
 ['v0.2.0 听力Section1-4与题型覆盖',['Section 1','Section 2','Section 3','Section 4','地图','流程','匹配','摘要'].every(k=>all.includes(k))],
 ['v0.2.0 阅读Passage1-3与题型覆盖',['Passage 1','Passage 2','Passage 3','标题匹配','摘要','多选'].every(k=>all.includes(k))],
 ['v0.2.0 写作图表与议论文题型',['折线','柱状','饼图','流程','地图','观点','讨论','利弊','问题解决','outline','TA'].every(k=>all.includes(k))],
 ['v0.2.0 口语Part1-3与Cue Card',['Part 1','Part 2','Part 3','Band 7.5'].every(k=>all.includes(k))],
 ['v0.2.0 52周路径与完整题库入口',html.includes('id="page-bank"')&&html.includes('52周题库')&&html.includes('520 题')&&html.includes('1,560')&&app.includes('function renderBank')&&app.includes('function renderPath')&&app.includes('function renderDiagnostic')],
 ['v0.2.0 题库筛选/套题/Band估算',html.includes('id="bank-skill"')&&html.includes('id="start-listening-set"')&&app.includes('function rawToBand')&&app.includes('function openBankQuestion')&&app.includes('本套汇总')],
 ['v0.2.0 题库校验脚本',fs.existsSync(path.join(root,'scripts/question-bank-test.js'))],
 ['失败annotation保留locator关键行并去重重试刷屏',(()=>{try{const {failureAnnotation}=require('./run-tests.js');const lines=['PASS x',"locator.click: Timeout 30000ms exceeded.","Call log:","  - waiting for locator('#listen-type-check')",...Array(57).fill('  - element is not enabled'),'    at run (/x/scripts/e2e-test.js:151:1)'];const a=failureAnnotation('e2e-test',1,lines);return a.includes(encodeURIComponent('#listen-type-check').replace(/%23/g,'#'))&&a.includes('element is not enabled (x57)')&&a.includes('e2e-test.js:151')&&a.length<=4010}catch{return false}})()],
 ['v0.6.0 单词页/词库/短句连读入口',html.includes('data-page="vocab"')&&html.includes('id="page-vocab"')&&html.includes('vocab.css')&&app.includes('renderVocabPage')&&app.includes('vocab-manifest.js')&&fs.existsSync(path.join(root,'vocab.js'))&&fs.existsSync(path.join(root,'vocab-phrases.js'))&&fs.existsSync(path.join(root,'scripts/vocab-bank-test.js'))&&fs.existsSync(path.join(root,'THIRD_PARTY_NOTICES.md'))],
];
let failed=false;
for(const [name,ok] of checks){console.log(`${ok?'PASS':'FAIL'} ${name}`);if(!ok)failed=true}
if(failed)process.exit(1);
