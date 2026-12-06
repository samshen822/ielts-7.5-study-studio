'use strict';
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
const css=fs.readFileSync(path.join(root,'styles.css'),'utf8');
const checks=[
 ['入口页面引用样式和脚本',html.includes('href="styles.css"')&&html.includes('src="app.js"')],
 ['本地错题与自建词卡功能挂载',html.includes('id="study-tools"')&&app.includes('function renderStudyTools')&&app.includes('function recordMissed')&&app.includes('function exportStudyTools')],
 ['原创结构化听力包括三种题型',app.includes('const LISTENING_TYPES')&&app.includes('function renderListeningTypes')&&app.includes('原创结构化题型')],
 ['主备份覆盖错题与词汇卡数据',app.includes('reviewQueue,vocabDeck')&&app.includes('ielts-review-queue-v1')&&app.includes('ielts-vocab-deck-v1')],
 ['四项能力各有练习内容', ['reading','listening','writing','speaking'].every(k=>app.includes(`${k}:[`))],
 ['每周包含七天学习计划', (app.match(/day:'[一二三四五六日]'/g)||[]).length===7],
 ['练习记录本地读写与 JSON 导出',app.includes('ielts-prep-backup.json')&&app.includes('Store.makeBackup')&&app.includes('Store.parseBackup')],
 ['v0.1.8 IndexedDB 落库与作者标注',html.includes('src="storage.js"')&&html.includes('@Sam')&&html.includes('v0.1')&&fs.readFileSync(path.join(root,'storage.js'),'utf8').includes('indexedDB')&&JSON.parse(fs.readFileSync(path.join(root,'package.json'),'utf8')).version==='0.1.8'],
 ['听力支持本机语音朗读和延迟展开原文',app.includes('SpeechSynthesisUtterance')&&app.includes('transcript-details')&&html.includes('id="audio-tools"')],
 ['v0.1.8 听力解锁/口语录音回放',app.includes('test-audio')&&app.includes('pickEnglishVoice')&&app.includes('splitSentences')&&app.includes('MediaRecorder')&&app.includes('getUserMedia')&&app.includes('speech-playback')&&app.includes('本站不提供音频')],
 ['含自动 Pages 部署工作流',fs.existsSync(path.join(root,'.github/workflows/deploy.yml'))],
 ['写作提供 Academic/GT Task 1、Task 2、最低字数与计时草稿',app.includes('const WRITING_TASKS')&&app.includes('Academic Task 1')&&app.includes('General Training Task 1')&&app.includes('minWords:250')&&app.includes('wireWritingTimer')&&html.includes('id=\"writing-tools\"')],
 ['听力提供 Cambridge 答题卡、题号核对与四部分结构',app.includes('const CAMBRIDGE_SECTIONS')&&app.includes('function checkListeningKey')&&app.includes('答案留存在本机浏览器')&&html.includes('Cambridge IELTS')],
 ['含可离线缓存的 PWA 服务工作线程',fs.existsSync(path.join(root,'service-worker.js'))&&html.includes('navigator.serviceWorker.register')&&html.includes('rel="manifest"')&&fs.existsSync(path.join(root,'scripts/pwa-test.js'))&&fs.readFileSync(path.join(root,'service-worker.js'),'utf8').includes('no-store')&&fs.readFileSync(path.join(root,'service-worker.js'),'utf8').includes('ielts-prep-static-v18')],
 ['含跨平台 PWA 图标元数据',fs.existsSync(path.join(root,'icons/icon-192.svg'))&&fs.existsSync(path.join(root,'icons/icon-512.svg'))&&(html.match(/rel=\"apple-touch-icon\"/g)||[]).length===1],
 ['口语包含转写及非官方启发式反馈',app.includes('SpeechRecognition')&&app.includes('analyseSpeaking')&&app.includes('GRAMMAR_RULES')&&app.includes("type:'speaking'")],
 ['v0.1.8 本地AI转写/语法评价/解题思路/下一道',app.includes('speech-transcribe')&&app.includes('Xenova/whisper-tiny.en')&&app.includes('transcribeLocally')&&app.includes('语法分')&&app.includes('Band 参考')&&app.includes('解题思路')&&app.includes('下一道 →')&&app.includes('speech-save-review')],
 ['输入时长具有边界校验',app.includes('inputMinutes<=600')],
 ['v0.1.8 计时/提醒/错题本',html.includes('practice-elapsed')&&html.includes('reminder-center')&&html.includes('home-due-wrong')&&app.includes('startPracticeTimer')&&app.includes('buildReminders')&&app.includes('recordWrong')&&app.includes('data-review-mastered')&&app.includes("item.reviewed||item.status==='reviewed'")],
 ['用户笔记通过 HTML 转义后展示',app.includes("replace(/[&<>\"']/g")&&app.includes('esc(s.note')],
 ['完整的一年路线与分阶段周模板',app.includes('const YEAR_PLAN = [')&&app.includes('const WEEK_TEMPLATES =')&&app.includes('M12')===false&&html.includes('year-roadmap')&&html.includes('plan-month-select')],
 ['展示诊断、过程门槛及条件性目标说明',html.includes('START HERE · WEEK 1')&&html.includes('阶段检查')&&html.includes('不是 12 个月达分承诺')],
 ['四科成绩平均及半分取整示例',app.includes('calculateOverall')&&html.includes('OVERALL SCORE PLANNER')&&html.includes('7.5')],
 ['小屏设备有响应式布局',css.includes('@media(max-width:700px)')&&css.includes('.year-roadmap{grid-template-columns:1fr}')],
 ['v0.1.8 剑桥结构对照与原创标注',html.includes('剑桥雅思结构对照')&&html.includes('剑桥雅思风格原创练习，非真题')&&html.includes('id="question-meta"')&&app.includes('data-practice-skill')],
 ['v0.1.8 听力Section1-4与题型覆盖',['Section 1','Section 2','Section 3','Section 4','地图/平面图标注','流程图填空','信息匹配','摘要填空'].every(k=>app.includes(k))],
 ['v0.1.8 阅读Passage1-3与题型覆盖',['Passage 1','Passage 2','Passage 3','段落标题匹配','摘要填空','多项选择'].every(k=>app.includes(k))],
 ['v0.1.8 写作图表与议论文题型',['折线图','柱状图','饼图','流程图','地图题','观点类','讨论类','利弊类','问题解决类','范文提纲','TA/TR'].every(k=>app.includes(k))],
 ['v0.1.8 口语Part1-3与Cue Card',['Speaking Part 1','Speaking Part 2 · Cue Card','Speaking Part 3','Band 7.5'].every(k=>app.includes(k))],
];
let failed=false;
for(const [name,ok] of checks){console.log(`${ok?'PASS':'FAIL'} ${name}`);if(!ok)failed=true}
if(failed)process.exit(1);
