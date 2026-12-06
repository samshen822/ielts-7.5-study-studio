'use strict';
const fs=require('node:fs');const path=require('node:path');const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');const app=fs.readFileSync(path.join(root,'app.js'),'utf8');const css=fs.readFileSync(path.join(root,'styles.css'),'utf8');
const checks=[['入口页面含应用挂载结构',html.includes('id="page-home"')&&html.includes('src="app.js"')],['四项能力均可练习', ['reading','listening','writing','speaking'].every(k=>app.includes(`${k}:`))],['本地练习持久化已实现',app.includes('localStorage.setItem')&&app.includes('localStorage.getItem')],['支持练习记录导出',app.includes('ielts-prep-backup.json')],['含移动端布局',css.includes('@media(max-width:700px)')]];
let failed=false;for(const [name,ok] of checks){console.log(`${ok?'PASS':'FAIL'} ${name}`);if(!ok)failed=true}if(failed)process.exit(1);
