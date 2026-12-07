'use strict';
const { chromium } = require('playwright');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const port = Number(process.env.E2E_PORT || 4173);
const baseURL = `http://127.0.0.1:${port}`;
let server, browser, passed = 0;
function check(condition, message) {
  if (!condition) throw new Error(`FAIL ${message}`);
  passed += 1; console.log(`PASS ${message}`);
}
async function text(locator) { return (await locator.innerText()).replace(/\s+/g, ' ').trim(); }

async function waitUntil(page, predicate, message, timeout=10000) {
  const deadline = Date.now() + timeout;
  let lastError;
  while (Date.now() < deadline) {
    try { if (await predicate()) { check(true, message); return; } }
    catch (error) { lastError = error; }
    await page.waitForTimeout(100);
  }
  check(false, `${message}（等待 ${timeout}ms 超时${lastError ? `：${lastError.message}` : ''}）`);
}
async function waitText(page, selector, expected, message, timeout=10000) {
  await waitUntil(page, async () => {
    const value = await text(page.locator(selector).first());
    return expected instanceof RegExp ? expected.test(value) : value.includes(expected);
  }, message, timeout);
}
async function waitVisible(page, selector, message, timeout=10000) {
  await waitUntil(page, () => page.locator(selector).first().isVisible(), message, timeout);
}
async function waitStorageReady(page) {
  // Initial render happens before IndexedDB load resolves; interacting earlier
  // can be overwritten by applyUnified()/renderQuestion() when load completes.
  await page.waitForFunction(() => {
    const el = document.querySelector('.sidebar-foot [data-storage-status]');
    return !!el && el.textContent.includes('IndexedDB');
  }, null, { timeout: 10000, polling: 100 });
}
async function run() {
  server = spawn('python3', ['-m', 'http.server', String(port), '--bind', '127.0.0.1'], { cwd: path.resolve(__dirname, '..'), stdio: 'ignore' });
  for (let i=0;i<60;i++) {
    try { const response=await fetch(baseURL); if(response.ok) break; } catch {}
    await new Promise(resolve=>setTimeout(resolve,250));
  }
  browser = await chromium.launch({headless:true, args:['--no-sandbox']});
  const page = await browser.newPage({ viewport:{width:1365,height:900}, acceptDownloads:true, ignoreHTTPSErrors:true });
  const pageErrors=[]; page.on('pageerror',error=>pageErrors.push(error.message));
  page.on('console',message=>{if(message.type()==='error'&&!message.text().includes('ERR_CERT_AUTHORITY_INVALID'))pageErrors.push(message.text())});
  await page.goto(baseURL,{waitUntil:'domcontentloaded'});
  await waitStorageReady(page);
  await waitVisible(page,'#page-home','首页首次加载且无空白页面');
  await waitUntil(page,async()=>{const t=await text(page.locator('.sidebar-foot').first());return t.includes('v0.5.0')&&t.includes('IndexedDB')&&!t.includes('正在打开本地数据库')&&!t.includes('本地数据库连接中')},'侧栏显示 v0.5.0 且数据库状态不卡住');
  await waitVisible(page,'#home-due-wrong','首页突出到期错题数');
  await waitUntil(page,async()=>await page.locator('.roadmap-month').count()===12,'首页启动时渲染12个月路线图数据');
  await waitText(page,'#band-score-result','Overall 7.5','显示默认 Overall 分数演算');
  await waitText(page,'#cambridge-structure','剑桥雅思结构对照','首页含剑桥雅思结构对照');await waitText(page,'#cambridge-structure','非真题','结构对照标注原创非真题');

  await page.getByRole('button',{name:/52周题库/}).first().click();
  await waitVisible(page,'#page-bank','52周题库页面可打开');
  await waitText(page,'#bank-total','2,832','完整题库总量2832项');
  await waitText(page,'#path-panel','52 周成长路径','52周路径渲染');
  await page.locator('#diag-listening').fill('32');await page.locator('#diag-reading').fill('33');await page.locator('#diag-writing').fill('7');await page.locator('#diag-speaking').fill('7');await page.locator('#diag-save').click();
  await waitText(page,'#diag-result','预计 Overall 7.5','入站诊断换算Band并估算Overall');
  await page.locator('#bank-skill').selectOption('listening');
  await waitText(page,'#bank-result-count','480','题库筛选听力480题');
  await page.locator('#start-listening-set').click();
  await waitText(page,'#question-count','第 1/40 题','听力完整套题进度显示');
  await page.locator('#next-question').click();
  await waitText(page,'#question-count','第 2/40 题','套题下一道连续推进');
  await page.getByRole('button',{name:/阅读 Reading/}).first().click();
  await page.getByRole('button',{name:/学习总览|总览/}).first().click();
  await page.getByRole('button',{name:/开始今天的练习/}).first().click();
  await waitVisible(page,'#page-practice','首页主要行动按钮导航至练习中心');
  await waitText(page,'#question-title','城市绿地','默认阅读练习正确渲染');await waitText(page,'#question-meta','Passage 1','题目卡标注Passage与题型');await waitText(page,'#question-meta','非真题','题目卡标注原创非真题');
  await page.getByRole('button',{name:'检查答案'}).first().click();
  await waitText(page,'#toast','先选择一个答案','阅读题空答案显示校验');
  await page.locator('input[name="answer"][value="FALSE"]').first().check();
  await page.locator("#check-answer").click();
  await waitText(page,'#feedback','答对了','阅读选择题选项可判对并显示解释');
  await waitText(page,'#feedback','解题思路','答后显示判断与解题思路');
  await waitUntil(page,async()=>await page.locator('#next-question.next-ready').count()===1,'答后下一道按钮醒目出现');
  await page.getByRole('button',{name:/下一道/}).first().click();
  await waitText(page,'#question-title','远程办公','阅读题切换进入下一题');
  await waitText(page,'#practice-elapsed','本次练习计时','练习自动计时显示');
  await page.locator('input[name="answer"][value="TRUE"]').first().check();await page.locator('#check-answer').click();
  await waitText(page,'#toast','错题本','答错自动进错题本提醒');

  await page.getByRole('button',{name:/学习计划/}).first().click();
  await page.locator('#plan-month-select').selectOption('7');
  await waitText(page,'#plan-current-focus','第 7 月','计划下拉可切换月份并更新目标');
  await waitText(page,'#plan-grid','题型专项','月计划同步更新阶段周训练模板');
  await page.locator('[data-toggle-day="0"]').first().click();
  await waitText(page,'[data-toggle-day="0"]','撤销','计划每日打卡交互更新状态');
  await page.reload();await waitStorageReady(page);
  await waitUntil(page,async()=>await page.locator('#plan-month-select').first().inputValue()==='7','月份与打卡在重新加载后持久保存');
  await waitText(page,'[data-toggle-day="0"]','撤销','已完成打卡在重新加载后仍保留');
  await page.getByRole('button',{name:/学习计划/}).first().click();
  await page.locator('#plan-month-select').selectOption('4');
  page.once('dialog',dialog=>dialog.accept());
  await page.getByRole('button',{name:/回到第 1 月/}).first().click();
  await waitUntil(page,async()=>await page.locator('#plan-month-select').first().inputValue()==='1','确认重置年度计划回到第1月');

  await page.getByRole('button',{name:/学习记录/}).first().click();
  await waitVisible(page,'#page-progress','主导航切换学习记录页面');

  await waitUntil(page,async()=>{const t=await text(page.locator('#study-tools').first());return t.includes('错题本')&&t.includes('个人词汇卡')},'进度页面提供本地错题本和个人词汇卡');
  await waitUntil(page,async()=>{const t=await text(page.locator('#reminder-center').first());return t.includes('提醒中心')&&t.includes('静态 PWA 无后台推送')},'提醒中心设置与边界说明');
  await waitUntil(page,async()=>{const t=await text(page.locator('#study-tools').first());return t.includes('我的答案：TRUE')&&t.includes('正确答案：FALSE')},'错题本记录我的答案与正确答案');
  await page.locator('#review-title').fill('E2E错题知识点');await page.locator('#review-note').fill('区分未提及与相反');await page.locator('#review-add-form button[type=submit]').first().click();
  await waitText(page,'#study-tools','E2E错题知识点','错题手动添加至本地复盘队列');
  await page.locator('[data-review-done]').first().click();await waitUntil(page,async()=>await page.locator('.study-item.is-reviewed').count()>=1,'错题项目可标记已复习并按间隔排期');
  await page.locator('#vocab-word').fill('allocate resources');await page.locator('#vocab-meaning').fill('分配资源');await page.locator('#vocab-note').fill('原创例句来源自记');await page.locator('#vocab-add-form button[type=submit]').first().click();
  await waitUntil(page,()=>page.evaluate(()=>(JSON.parse(localStorage.getItem('ielts-study-studio-v0.1-state')||'{}').vocabDeck||[]).some(card=>card.word==='allocate resources'&&card.meaning==='分配资源'&&card.note==='原创例句来源自记')),'个人词汇卡可保存英文、释义和备注');
  await page.locator('.all-vocab summary').first().click();await waitText(page,'.all-vocab','allocate resources','词卡列表可查看自建词汇');
  await page.locator('[data-vocab-rate="known"]').first().click();await waitUntil(page,()=>page.evaluate(()=>(JSON.parse(localStorage.getItem('ielts-study-studio-v0.1-state')||'{}').vocabDeck||[]).find(card=>card.word==='allocate resources')?.level===1),'词卡可按自评结果进入下一间隔复习');
  const studyDownloadPromise=page.waitForEvent('download');await page.locator('#study-export').click();const studyDownload=await studyDownloadPromise;check(studyDownload.suggestedFilename()==='ielts-personal-review.json','错题与词卡支持本地 JSON 导出');

  const downloadPromise=page.waitForEvent('download');
  await page.locator('#export-data').click();
  const download = await downloadPromise;
  check(download.suggestedFilename()==='ielts-prep-backup.json','JSON 备份导出触发正确文件名');
  const backupPath=path.join('/tmp',`ielts-e2e-backup-${process.pid}.json`);await download.saveAs(backupPath);
  const backup=JSON.parse(fs.readFileSync(backupPath,'utf8'));
  check(backup.selectedMonth===1&&Array.isArray(backup.doneDays)&&backup.plan.length===7&&Array.isArray(backup.reviewQueue)&&backup.reviewQueue.some(item=>item.title.includes('E2E错题知识点'))&&Array.isArray(backup.vocabDeck)&&backup.vocabDeck.some(card=>card.word==='allocate resources'),'JSON 备份包含计划、完成记录、错题与个人词卡');fs.unlinkSync(backupPath);
  check(backup.version==='0.5.0'&&backup.author==='@Sam'&&typeof backup.checksum==='string'&&backup.data&&Array.isArray(backup.data.attempts),'v0.5.0 完整备份含版本/作者/校验和/答题尝试');
  await waitText(page,'#page-progress [data-storage-status]','IndexedDB','页面显示 IndexedDB 落库状态与最后保存时间');
  await waitUntil(page,()=>page.evaluate(async()=>{const db=await new Promise((res,rej)=>{const r=indexedDB.open('ielts-7.5-study-studio');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});const value=await new Promise((res,rej)=>{const r=db.transaction('kv','readonly').objectStore('kv').get('state-v1');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});return !!value&&Array.isArray(value.sessions)&&Array.isArray(value.attempts)}),'状态已落库 IndexedDB 主存储');
  await waitUntil(page,async()=>{const t=await text(page.locator('#analytics').first());return t.includes('总览统计')&&t.includes('练习热力图')&&t.includes('成就与目标')},'学习记录页含总览统计/热力图/成就目标');
  await page.locator('#filter-skill').selectOption('writing');
  await waitText(page,'#history-list','没有符合筛选条件','练习记录可按能力筛选');
  await page.locator('#filter-skill').selectOption('all');
  const importPath=path.join('/tmp',`ielts-e2e-import-${process.pid}.json`);fs.writeFileSync(importPath,JSON.stringify(backup));
  page.once('dialog',dialog=>dialog.accept());
  await page.locator('#import-data-file').first().setInputFiles(importPath);
  await waitText(page,'#toast','备份已恢复','导入备份经完整性校验后恢复');
  fs.unlinkSync(importPath);

  await page.getByRole('button',{name:/练习中心/}).first().click();
  await page.getByRole('button',{name:/听力 Listening/}).first().click();
  await waitText(page,'#audio-tools','播放示例朗读','听力入口包含播放器');
  await waitUntil(page,async()=>await page.locator('#test-audio').count()===1&&await page.locator('#stop-audio').count()===1&&await page.locator('#tts-rate').count()===1,'听力含测试声音/停止/语速控件');
  const ttsBefore=await text(page.locator('#tts-status').first());
  await page.locator('#test-audio').first().click({timeout:5000});
  await waitUntil(page,async()=>{const t=await text(page.locator('#tts-status').first());return t!==ttsBefore&&/朗读|测试声音|失败|脚本|静音|加载语音/.test(t)},'测试声音点击后显示播放状态或兜底提示',5000);
  await page.locator('#listen-mode-select').selectOption('types');
  await waitUntil(page,async()=>await page.locator('#listen-type-select option').count()===7,'结构化听力包含Section1-4七类原创题型');await waitText(page,'#audio-tools','剑桥雅思风格原创练习，非真题','结构化听力标注原创非真题');
  await page.locator('input[name="listen-type-answer"]').nth(1).check();await page.locator('#listen-type-check').first().click();await waitText(page,'#listen-type-feedback','答对了','结构化听力选择题可以核对并显示解释');await waitText(page,'#listen-type-feedback','精听练习','结构化听力答后显示精听练习');
  // Idempotency: after checking, the button disables itself as 已核对, so a
  // second click would hang on "element is not enabled" — assert instead.
  await waitUntil(page,async()=>await page.locator('#listen-type-check').first().isDisabled()&&(await text(page.locator('#listen-type-check').first()))==='已核对','结构化听力核对后按钮禁用防重复计数');
  await page.locator('#listen-type-select').selectOption('notes');await page.locator('#listen-type-free').first().fill('gloves');await page.locator('#listen-type-check').first().click();
  await waitText(page,'#listen-type-feedback','答对了','结构化听力笔记填空可即时核对');

  await page.locator('#listen-mode-select').selectOption('quick');
  await page.locator('#listen-mode-select').selectOption('cambridge');
  await waitUntil(page,async()=>await page.locator('[data-listen-answer]').count()===40,'Cambridge 伴练渲染4部分共40题答题卡');
  await page.locator('#cambridge-book').fill('Cambridge IELTS 18');await page.locator('#cambridge-test').fill('Test 2');
  await page.locator('[data-listen-answer="1"]').first().fill('B');await page.locator('[data-listen-answer="1"]').first().blur();
  await page.locator('.answer-key-panel summary').first().click();
  await page.locator('#cambridge-key').fill(Array(40).fill('B').join(', '));
  await page.locator('#listen-check-key').click();
  await waitText(page,'#listen-result','匹配 1/40','听力答案 key 支持40题并逐题对照');
  await waitUntil(page,()=>page.evaluate(()=>{try{return JSON.parse(localStorage.getItem('ielts-study-studio-v0.1-state')||'{}').cambridge?.answers?.[0]==='B'}catch{return false}}),'听力答题卡、书册/Test和答案 key 留在本地');
  await page.locator('#cambridge-section').selectOption('3');
  await waitUntil(page,async()=>await page.locator('[data-listen-section]:visible').count()===1&&await page.locator('[data-listen-section="3"] [data-listen-answer]').count()===10,'听力单节筛选只显示目标 Section');
  await page.locator('#listen-timer-start').first().click();await waitText(page,'#listen-timer-display','剩余时间','听力30分钟计时可启动');await page.locator('#listen-timer-reset').first().click();
  await page.reload();await waitStorageReady(page);
  await page.getByRole('button',{name:/练习中心/}).first().click();await page.getByRole('button',{name:/听力 Listening/}).first().click();await page.locator('#listen-mode-select').first().selectOption('cambridge');
  await waitUntil(page,async()=>await page.locator('#cambridge-book').first().inputValue()==='Cambridge IELTS 18'&&await page.locator('[data-listen-answer="1"]').first().inputValue()==='B','重新加载后听力材料来源与答题仍可恢复');

  await page.getByRole('button',{name:/写作 Writing/}).first().click();
  await waitText(page,'#writing-tools','Task 2','写作工作台挂载');
  await waitText(page,'#writing-tools','250 词','Task 2字数最低参考显示');
  const task1=page.locator('[data-writing-task="academic1"]').first();await task1.click();
  await waitText(page,'#writing-tools','150 词','Academic Task 1 显示最低字数');
  const draft='The proportion of public transport users rose steadily between 2010 and 2020.';
  await page.locator('#essay-academic1').fill(draft);
  await waitUntil(page,async()=>(await text(page.locator('#word-count-academic1').first())).startsWith('12/150'),'写作字数统计随输入更新');
  await waitUntil(page,()=>page.evaluate(expected=>{try{return JSON.parse(localStorage.getItem('ielts-study-studio-v0.1-state')||'{}').writing?.drafts?.academic1===expected}catch{return false}},draft),'写作草稿输入后自动保存');
  await page.locator('#writing-start').first().click();await waitText(page,'#writing-timer-display','计时中','写作倒计时可开始');await page.locator('#writing-stop').first().click();await waitText(page,'#writing-timer-display','已暂停','写作倒计时可暂停');
  await page.locator('[data-writing-view="full"]').first().click();
  await waitUntil(page,async()=>await page.locator('#essay-academic1').count()===1&&await page.locator('#essay-task2').count()===1,'完整写作模拟同时显示两任务编辑区');
  await page.locator('#writing-reset').click();
  const draftPromise=page.waitForEvent('download');
  await page.locator('#writing-export').click();
  const draftDownload=await draftPromise;check(draftDownload.suggestedFilename()==='ielts-writing-drafts.txt','写作草稿导出TXT');
  const draftPath=path.join('/tmp',`ielts-e2e-drafts-${process.pid}.txt`);await draftDownload.saveAs(draftPath);check(fs.readFileSync(draftPath,'utf8').includes(draft),'导出文件包含写作草稿');fs.unlinkSync(draftPath);
  await page.locator('#writing-track').selectOption('general');
  await waitText(page,'#writing-tools','General Training Task 1','General Training Task 1 書信任务可切换');
  await waitText(page,'.writing-prompt','You are studying at a language school, but your work schedule has changed','General Training 提示文本正确');
  await waitText(page,'.writing-prompt','ask to move to an evening class','General Training 提示要点完整');
  await page.locator('[data-writing-task="task2"]').first().click();
  await waitText(page,'#writing-tools','250 词','General Training Task 2 仍提供字数提示');
  await page.reload();await waitStorageReady(page);await page.getByRole('button',{name:/练习中心/}).first().click();await page.getByRole('button',{name:/写作 Writing/}).first().click();
  await waitUntil(page,async()=>await page.locator('#writing-track').first().inputValue()==='general','写作类别选择刷新后仍保持General Training');
  await page.locator('[data-writing-task="general1"]').first().click();await waitUntil(page,async()=>await page.locator('#essay-general1').first().inputValue()==='','GT Task1 有独立草稿区域');

  await page.getByRole('button',{name:/口语 Speaking/}).first().click();
  await page.locator('#speech-transcript').fill('I am agree with this idea. People is happy because cities are safer. Yesterday I go to a shop and buy many informations. He go to school in Monday.');
  await waitText(page,'#speech-feedback','I agree','口语文本反馈呈现语法提示');
  await waitText(page,'#speech-feedback','语法分','口语评价给出语法分与Band参考');
  await waitText(page,'#speech-feedback','逐句纠错','口语评价逐句纠错');
  await waitUntil(page,async()=>await page.locator('#speech-transcribe').count()===1&&await page.locator('#speech-save-review').count()===1,'口语含本地AI转写与保存评价入口');
  await page.locator('#speech-transcribe').first().click();
  await waitText(page,'#speech-transcribe-status','还没有录音','无录音点本地转写给出降级提示且不下载模型');
  const speechBefore=await text(page.locator('#speech-status').first());
  await page.locator('#speech-start').first().click({timeout:5000});
  await waitUntil(page,async()=>await page.locator('#speech-playback').count()===1,'口语含录音回放播放器',5000);
  // Status is set synchronously before getUserMedia resolves; require a change
  // (requesting/recording/denied/unsupported) so a pending permission prompt
  // cannot hang the suite, while still proving the flow started.
  await waitUntil(page,async()=>{const t=await text(page.locator('#speech-status').first());const startDisabled=await page.locator('#speech-start').first().isDisabled().catch(()=>false);return (t!==speechBefore||startDisabled)&&/录音|权限|不支持|识别|粘贴|麦克风/.test(t)},'录音按钮启动权限流程或优雅降级提示',5000);
  await page.reload();await waitStorageReady(page);await page.getByRole('button',{name:/练习中心/}).first().click();await page.getByRole('button',{name:/阅读 Reading/}).first().click();
  await page.locator('#session-minutes').fill('25');await page.locator('#session-note').fill('E2E记录备注');await page.locator('#save-session').click();
  await waitText(page,'#toast','练习已记录','学习记录保存成功提示');
  await waitUntil(page,()=>page.evaluate(()=>{try{return JSON.parse(localStorage.getItem('ielts-study-studio-v0.1-state')||'{}').sessions?.[0]?.minutes===25}catch{return false}}),'练习记录分钟数保存在localStorage');
  await waitUntil(page,()=>page.evaluate(()=>{try{return JSON.parse(localStorage.getItem('ielts-study-studio-v0.1-state')||'{}').sessions?.[0]?.note==='E2E记录备注'}catch{return false}}),'练习备注本地保存');
  await waitUntil(page,()=>page.evaluate(()=>{try{const s=JSON.parse(localStorage.getItem('ielts-study-studio-v0.1-state')||'{}').sessions?.[0];return !!s&&!!s.startedAt&&!!s.endedAt&&Number.isInteger(s.durationSec)}catch{return false}}),'练习记录含开始/结束时间与实际用时并落库');
  await page.getByRole('button',{name:/学习记录/}).first().click();
  await waitText(page,'#history-list','E2E记录备注','练习记录出现在历史页面');
  page.once('dialog',dialog=>dialog.accept());await page.locator('#clear-history').first().click();
  await waitUntil(page,()=>page.evaluate(()=>{try{return JSON.parse(localStorage.getItem('ielts-study-studio-v0.1-state')||'{}').sessions?.length===0}catch{return false}}),'清空记录确认后清除练习记录');


  await page.getByRole('button',{name:'字 单词',exact:true}).click();
  await waitVisible(page,'#page-vocab','单词页面可打开');
  const vocabPage=page.locator('#page-vocab');
  await waitUntil(page,async()=>await vocabPage.locator('#vocab-flashcard .vocab-card-word').count()===1,'今日学习闪卡加载词库',15000);
  await waitText(page,'#vocab-today-new','22','今日新词显示每天22词');
  const vocabWord=(await text(vocabPage.locator('#vocab-flashcard .vocab-card-word'))).trim();
  check(!!vocabWord,'闪卡显示今日单词');
  await vocabPage.getByRole('button',{name:'翻面看释义',exact:true}).click();
  await waitText(page,'#vocab-flashcard','记忆钩子','闪卡翻面显示释义与记忆钩子');
  await vocabPage.locator('[data-vocab-step="0"]').getByRole('button',{name:'下一步：选义 →',exact:true}).click();
  await waitUntil(page,async()=>await vocabPage.locator('#vocab-choice-list .vocab-choice').count()===4,'四选一选义显示四个选项');
  await vocabPage.locator('#vocab-choice-list .vocab-choice').first().click();
  await waitUntil(page,async()=>/答对了|答错了/.test(await text(vocabPage.locator('#vocab-choice-feedback'))),'选义给出判断反馈');
  await vocabPage.locator('[data-vocab-step="1"]').getByRole('button',{name:'下一步：听音 →',exact:true}).click();
  await vocabPage.getByLabel('听写拼写',{exact:true}).fill(vocabWord);
  await vocabPage.locator('[data-vocab-step="2"]').getByRole('button',{name:'检查',exact:true}).click();
  await waitText(page,'#vocab-spelling-feedback','答对了','听写拼写可判对');
  await vocabPage.locator('[data-vocab-step="2"]').getByRole('button',{name:'下一步：例句填空 →',exact:true}).click();
  await vocabPage.getByLabel('例句填空',{exact:true}).fill(vocabWord);
  await vocabPage.locator('[data-vocab-step="3"]').getByRole('button',{name:'检查',exact:true}).click();
  await waitUntil(page,async()=>/答对了|答错了/.test(await text(vocabPage.locator('#vocab-cloze-feedback'))),'例句填空给出判断反馈');
  await vocabPage.locator('[data-vocab-step="3"]').getByRole('button',{name:'下一步：熟悉度 →',exact:true}).click();
  await waitUntil(page,async()=>await vocabPage.locator('[data-vocab-step="4"]').isVisible(),'熟悉度步骤显示');
  // Rate buttons append the next-review interval in a <small>, so their
  // accessible name is e.g. “认识3 天后复习”, not exactly “认识”.
  const vocabRateKnown=vocabPage.locator('[data-vocab-step="4"] #vocab-rate-2');
  check((await text(vocabRateKnown)).trim().startsWith('认识'),'熟悉度「认识」按钮显示复习间隔');
  await vocabRateKnown.click();
  await waitUntil(page,()=>page.evaluate(()=>{try{const s=JSON.parse(localStorage.getItem('ielts-study-studio-v0.1-state')||'{}');return s.vocab&&Object.keys(s.vocab.cards||{}).length>=1}catch{return false}}),'熟悉度评分后 SRS 状态落库');
  await waitUntil(page,async()=>(await text(vocabPage.locator('#vocab-phrase-list'))).includes('‿'),'短句列表显示连读标记');
  const firstVocabPhrase=vocabPage.locator('#vocab-phrase-list .vocab-phrase').first();
  check(await firstVocabPhrase.getByRole('button',{name:'▶ 慢速 0.65×',exact:true}).count()===1&&await firstVocabPhrase.getByRole('button',{name:'▶ 常速 0.95×',exact:true}).count()===1,'连读短句含慢速与常速播放按钮');
  await firstVocabPhrase.getByRole('button',{name:'▶ 慢速 0.65×',exact:true}).click();
  await vocabPage.getByLabel('搜索单词',{exact:true}).fill(vocabWord);
  await waitUntil(page,async()=>(await text(vocabPage.locator('#vocab-list'))).toLowerCase().includes(vocabWord.toLowerCase()),'单词搜索可找到当前词');

  const manifestResponse=await page.request.get(`${baseURL}/manifest.webmanifest`);const manifest=await manifestResponse.json();check(manifestResponse.ok()&&manifest.name.includes('IELTS'),'PWA manifest可读取');
  check(manifest.icons.length>=2,'manifest声明多尺寸应用图标');
  await page.goto(baseURL);await waitStorageReady(page);await waitUntil(page,()=>page.evaluate(()=>('serviceWorker'in navigator)),'浏览器支持Service Worker注册接口');
  await page.evaluate(()=>navigator.serviceWorker.register('/service-worker.js'));
  await page.waitForFunction(()=>navigator.serviceWorker.controller||navigator.serviceWorker.ready.then(r=>!!r.active),null,{timeout:10000});
  await waitUntil(page,()=>page.evaluate(async()=>!!navigator.serviceWorker.controller||!!(await navigator.serviceWorker.getRegistration('/'))?.active),'Service Worker成功注册并激活');
  const offlineContext=await browser.newContext({viewport:{width:1280,height:800},ignoreHTTPSErrors:true});
  const offlinePage=await offlineContext.newPage();await offlinePage.goto(baseURL,{waitUntil:'domcontentloaded'});await offlinePage.evaluate(()=>navigator.serviceWorker.ready);await offlineContext.setOffline(true);await offlinePage.reload({waitUntil:'domcontentloaded'});
  await waitVisible(offlinePage,'#page-home','网络离线时 PWA 可通过缓存载入首页');await offlineContext.setOffline(false);await offlineContext.close();

  await page.setViewportSize({width:390,height:844});
  await page.goto(baseURL);await waitStorageReady(page);
  await waitUntil(page,()=>page.locator('.sidebar').first().evaluate(el=>getComputedStyle(el).display==='block'&&getComputedStyle(el).position==='fixed'),'窄屏下导航转为底部固定导航');
  await waitUntil(page,()=>page.locator('body').first().evaluate(el=>el.scrollWidth<=window.innerWidth+1),'窄屏页面无横向溢出');
  check(pageErrors.filter(message=>!message.includes('ERR_CERT_AUTHORITY_INVALID')).length===0,`运行过程中无应用端异常（${pageErrors.filter(message=>!message.includes('ERR_CERT_AUTHORITY_INVALID')).join('; ')||'0'}）`);
  console.log(`\nE2E PASS: ${passed} browser assertions`);
  await browser.close();browser=null;server.kill();server=null;
}
run().catch(async error=>{console.error(error);if(browser)await browser.close();if(server)server.kill();process.exitCode=1});
