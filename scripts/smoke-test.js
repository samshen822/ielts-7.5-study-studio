'use strict';
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
const css=fs.readFileSync(path.join(root,'styles.css'),'utf8');
const checks=[
 ['入口页面引用样式和脚本',html.includes('href="styles.css"')&&html.includes('src="app.js"')],
 ['四项能力各有练习内容', ['reading','listening','writing','speaking'].every(k=>app.includes(`${k}:[`))],
 ['每周包含七天学习计划', (app.match(/day:'[一二三四五六日]'/g)||[]).length===7],
 ['练习记录本地读写与 JSON 导出',app.includes('localStorage.setItem')&&app.includes('localStorage.getItem')&&app.includes('ielts-prep-backup.json')],
 ['听力支持本机语音朗读和延迟展开原文',app.includes('SpeechSynthesisUtterance')&&app.includes('transcript-details')&&html.includes('id="audio-tools"')],
 ['含自动 Pages 部署工作流',fs.existsSync(path.join(root,'.github/workflows/deploy.yml'))],
 ['含可离线缓存的 PWA 服务工作线程',fs.existsSync(path.join(root,'service-worker.js'))&&html.includes('navigator.serviceWorker.register')&&html.includes('rel="manifest"')&&fs.existsSync(path.join(root,'scripts/pwa-test.js'))&&fs.readFileSync(path.join(root,'service-worker.js'),'utf8').includes('no-store')],
 ['含跨平台 PWA 图标元数据',fs.existsSync(path.join(root,'icons/icon-192.svg'))&&fs.existsSync(path.join(root,'icons/icon-512.svg'))&&(html.match(/rel=\"apple-touch-icon\"/g)||[]).length===1],
 ['口语包含转写及非官方启发式反馈',app.includes('SpeechRecognition')&&app.includes('analyseSpeaking')&&app.includes('correctionRules')&&app.includes("type:'speaking'")],
 ['输入时长具有边界校验',app.includes('minutes<1||minutes>600')],
 ['用户笔记通过 HTML 转义后展示',app.includes("replace(/[&<>\"']/g")&&app.includes('esc(s.note')],
 ['小屏设备有响应式布局',css.includes('@media(max-width:700px)')]
];
let failed=false;
for(const [name,ok] of checks){console.log(`${ok?'PASS':'FAIL'} ${name}`);if(!ok)failed=true}
if(failed)process.exit(1);
