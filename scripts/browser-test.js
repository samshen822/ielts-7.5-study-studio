'use strict';
const fs=require('node:fs');
const vm=require('node:vm');
/* Bank files are concatenated here to simulate app.js's lazy loader having
 * fetched them; index.html itself must NOT load them synchronously. */
const app=['storage.js','core-loop.js','bank-listening.js','bank-reading.js','bank-writing-speaking.js','bank-foundation.js','bank-path.js','bank-extra.js','app.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n');
const indexHtml=fs.readFileSync('index.html','utf8');
const elements=new Map();
class El {
  constructor(id=''){this.id=id;this.dataset={};this.value=id==='session-minutes'?'20':'';this.textContent='';this._html='';this.className='';this.hidden=false;this.listeners={};this.children=[];this.checked=false;this.classList={add(){},remove(){},toggle(){}};}
  set innerHTML(value){this._html=String(value);if(this.id==='audio-tools'){for(const match of this._html.matchAll(/id="([^"]+)"/g))get(match[1]);allSelectors['[data-listen-section]']=Array.from(this._html.matchAll(/data-listen-section="(\d+)"/g),m=>{const e=new El();e.dataset.listenSection=m[1];return e});allSelectors['[data-listen-answer]']=Array.from(this._html.matchAll(/data-listen-answer="(\d+)"/g),m=>{const e=get(`listen-answer-${m[1]}`);e.dataset.listenAnswer=m[1];return e});}if(this.id==='writing-tools'){for(const match of this._html.matchAll(/id="([^"]+)"/g))get(match[1]);get('writing-task-picker')._html=this._html.match(/<div class="writing-task-picker" id="writing-task-picker">([\s\S]*?)<\/div>/)?.[1]||'';get('writing-task-picker').innerHTML=get('writing-task-picker')._html;allSelectors['[data-writing-view]']=Array.from(this._html.matchAll(/data-writing-view="([^"]+)"/g),m=>{const e=new El();e.dataset.writingView=m[1];return e});allSelectors['[data-writing-task]']=Array.from(this._html.matchAll(/data-writing-task="([^"]+)"/g),m=>{const e=new El();e.dataset.writingTask=m[1];return e});allSelectors['[data-writing-draft]']=Array.from(this._html.matchAll(/data-writing-draft="([^"]+)"/g),m=>{const e=get(`essay-${m[1]}`);e.dataset.writingDraft=m[1];e.parentElement={querySelector:()=>null};return e});}if(this.id==='year-roadmap'){this.children=[];for(const match of this._html.matchAll(/data-select-month=\"(\d+)\"/g)){const el=new El();el.dataset.month=match[1];el.dataset.selectMonth=match[1];el.listeners={};el.addEventListener=El.prototype.addEventListener;this.children.push(el)}allSelectors['[data-select-month]']=this.children;}if(this.id==='plan-grid'){this.children=[];for(const match of this._html.matchAll(/data-toggle-day=\"(\d+)\"/g)){const el=new El();el.dataset.toggleDay=match[1];this.children.push(el)}allSelectors['[data-toggle-day]']=this.children;}for(const match of this._html.matchAll(/id="([^"]+)"/g)){const el=get(match[1]);if(match[1]==='transcript-details')el.hidden=true;}const copy=this._html.match(/<div class="transcript-copy">([\s\S]*?)<\/div>/);if(copy)get('transcript-details .transcript-copy').textContent=copy[1];}
  get innerHTML(){return this._html;}
  addEventListener(type,fn){this.listeners[type]=fn;}
  querySelectorAll(){return [];}
  querySelector(selector){return get(selector.startsWith('#')?selector.slice(1):selector);}
  closest(selector){return selector==='[data-select-month]'&&this.dataset.selectMonth?this:null;}
  click(){this.listeners.click?.({target:this});}
  remove(){}
  appendChild(node){this.children.push(node);}
  setAttribute(){}
}
const get=id=>{if(!elements.has(id))elements.set(id,new El(id));return elements.get(id);};
get('plan-grid');get('audio-tools');get('writing-tools');get('writing-prompt');get('writing-task-picker');get('writing-timer-display');get('writing-selfcheck');get('year-roadmap');get('plan-current-focus');get('plan-month-select').value='1';get('plan-month-progress');get('band-score-result');
const pages=['home','plan','practice','bank','progress'].map(p=>{const e=get(`page-${p}`);e.id=`page-${p}`;return e;});
const nav=['home','plan','practice','bank','progress'].map(p=>{const e=new El();e.dataset.page=p;return e;});
const skills=['reading','listening','writing','speaking','foundation'].map(s=>{const e=new El();e.dataset.skill=s;return e;});
const planGrid=get('plan-grid');get('check-answer');get('next-question');get('question-content');const scoreSelects=[8,8,7,7].map((score,i)=>{const el=new El();el.dataset.band=['listening','reading','writing','speaking'][i];el.value=String(score);return el});const allSelectors={'.page':pages,'.nav-item':nav,'[data-go]':[] ,'.skill-tab':skills,'[data-toggle-day]':planGrid.children,'[data-select-month]':get('year-roadmap').children,'[data-band]':scoreSelects,'[data-writing-view]':[],'[data-writing-task]':[],'[data-writing-draft]':[],'[data-writing-check]':[],'[data-listen-section]':[],'[data-listen-answer]':[]};
const document={querySelector(sel){const m=sel.match(/^\[data-listen-answer="(\d+)"\]$/);if(m)return get(`listen-answer-${m[1]}`);return sel.startsWith('#')?get(sel.slice(1)):null;},querySelectorAll(sel){return allSelectors[sel]||[];},createElement(){return new El();},body:new El('body')};
get('page-title').textContent='学习总览';
const local={'ielts-prep-studio-v1':'{}'};const store={getItem:k=>local[k]??null,setItem:(k,v)=>{local[k]=v;}};
const spoken=[];const speechSynthesis={cancel(){},resume(){},getVoices(){return[{lang:'en-US',name:'US'},{lang:'en-GB',name:'GB'}];},speak(utterance){spoken.push(utterance);}};
class SpeechSynthesisUtterance{constructor(text){this.text=text;this.lang='';}}
const context={document,localStorage:store,window:{scrollTo(){},addEventListener(){},speechSynthesis,SpeechSynthesisUtterance},SpeechSynthesisUtterance,Date,Intl,Math,JSON,Array,String,Number,Blob:class{},URL:{createObjectURL:()=>'',revokeObjectURL(){}},setTimeout:()=>0,clearTimeout(){},setInterval:()=>1,clearInterval(){},confirm:()=>true,console};
vm.runInNewContext(app,context,{timeout:1000});


function assert(ok,msg){if(!ok)throw Error(msg);console.log(`PASS ${msg}`);}
assert(get('page-title').textContent==='学习总览','页面初始化并显示总览');
assert(get('week-minutes').innerHTML.startsWith('0'),'空记录时本周练习统计为零');
assert(get('question-title').textContent.includes('城市绿地'),'默认展示阅读题');
assert(get('question-meta').textContent.includes('Passage 1')&&get('question-meta').textContent.includes('剑桥雅思风格原创练习，非真题'),'题目卡标注Passage/题型与原创非真题');
get('check-answer').click();assert(get('toast').textContent==='先选择一个答案','空答案给出校验提示');
get('free-response').value='FALSE';get('check-answer').click();
assert(get('feedback').innerHTML.includes('答对了')&&get('feedback').innerHTML.includes('解题思路')&&get('feedback').innerHTML.includes('正确答案'),'答后给出判断、正确答案与解题思路');
assert(get('next-question').textContent.includes('下一道'),'答后下一道按钮出现');
get('next-question').click();assert(get('question-title').textContent.includes('远程办公'),'点下一道进入下一题并重置');
skills.find(x=>x.dataset.skill==='writing').click();
assert(get('writing-tools').innerHTML.includes('Task 1')&&get('writing-tools').innerHTML.includes('60 分钟'),'写作练习展示 Task 1/Task 2 及完整限时模式');
assert(['折线图','柱状图','饼图','流程图','地图题','观点类','讨论类','利弊类','问题解决类'].every(k=>get('writing-tools').innerHTML.includes(k)),'写作题型选择覆盖图表五类与议论文四类');

assert(get('writing-tools').innerHTML.includes('最低字数参考：250 词'),'Task 2 显示 250 词最低字数参考');
allSelectors['[data-writing-task]'].find(x=>x.dataset.writingTask==='academic1').click();
assert(get('writing-tools').innerHTML.includes('最低字数参考：150 词'),'Task 1 显示 150 词最低字数参考');
get('essay-academic1').value='Overall, public transport use increased over the period.';get('essay-academic1').listeners.input();assert(JSON.parse(local['ielts-study-studio-v0.1-state']).writing.drafts.academic1.includes('Overall'),'写作草稿输入后自动保存在本机');
allSelectors['[data-writing-view]'].find(x=>x.dataset.writingView==='full').click();assert(get('writing-tools').innerHTML.includes('essay-academic1')&&get('writing-tools').innerHTML.includes('essay-task2'),'完整模拟模式同时提供两项草稿区');
get('writing-start').click();assert(get('writing-timer-display').textContent.includes('计时中'),'写作计时器可启动');get('writing-stop').click();assert(get('writing-timer-display').textContent.includes('已暂停'),'写作计时器可暂停');
get('writing-track').value='general';get('writing-track').listeners.change({target:get('writing-track')});assert(get('writing-tools').innerHTML.includes('General Training Task 1'),'可切换 General Training 书信题型');


get('session-minutes').value='25';get('session-note').value='<script>note</script>';get('save-session').click();
const saved=JSON.parse(local['ielts-study-studio-v0.1-state']);
assert(saved.sessions.length===1&&saved.sessions[0].minutes===25&&saved.sessions[0].skill==='writing','练习记录正确写入本地存储');
const unified=JSON.parse(local['ielts-study-studio-v0.1-state']);
assert(unified.sessions[0].startedAt&&unified.sessions[0].endedAt&&Number.isInteger(unified.sessions[0].durationSec),'手动保存自动带入开始/结束时间与实际用时');
assert(get('practice-elapsed').textContent.includes('本次练习计时'),'练习中心显示自动计时');
assert(get('reminder-center').innerHTML.includes('提醒中心')&&get('reminder-center').innerHTML.includes('静态 PWA 无后台推送'),'提醒中心与无后台推送说明渲染');
nav.find(x=>x.dataset.page==='progress').click();
assert(get('total-hours').innerHTML.includes('0.4'),'学习记录页汇总时长');
assert(get('history-list').innerHTML.includes('&lt;script&gt;'),'复盘文字转义防止 HTML 注入');
assert(get('skill-breakdown').innerHTML.includes('写作'),'按能力显示练习分布');
assert(get('year-roadmap').innerHTML.includes('>01<')&&get('year-roadmap').innerHTML.includes('>12<'),'展示覆盖 12 个月的路线图');
assert(get('plan-grid').innerHTML.includes('每日发音')||get('plan-grid').innerHTML.includes('发音与慢速输入'),'基础期周计划展示每日训练内容');
get('plan-month-select').value='7';get('plan-month-select').listeners.change();
assert(get('plan-current-focus').innerHTML.includes('第 7 月')&&get('plan-grid').innerHTML.includes('题型专项'),'切换月份后阶段目标与周任务同步更新');
const roadmapMonth7=get('year-roadmap').children.find(x=>x.dataset.selectMonth==='7');roadmapMonth7.click();
assert(get('plan-current-focus').innerHTML.includes('第 7 月'),'路线图月份卡片可选择并联动');
assert(get('plan-month-progress').textContent.includes('7/12'),'路线图保留当前月份选择');
assert(get('band-score-result').textContent.includes('Overall 7.5'),'四科分数演算默认目标示例');
scoreSelects[3].value='6.0';scoreSelects[3].listeners.change();
assert(get('band-score-result').textContent.includes('7.25')&&get('band-score-result').textContent.includes('Overall 7.5'),'按 IELTS 四科均分规则将 7.25 取整至 7.5');
scoreSelects[2].value='7.5';scoreSelects[3].value='7.5';scoreSelects[2].listeners.change();
assert(get('band-score-result').textContent.includes('7.75')&&get('band-score-result').textContent.includes('Overall 8.0'),'按 IELTS 四科均分规则将 7.75 取整至 8.0');
skills.find(x=>x.dataset.skill==='listening').click();
assert(get('audio-tools').innerHTML.includes('play-audio')&&get('audio-tools').innerHTML.includes('test-audio')&&get('audio-tools').innerHTML.includes('stop-audio')&&get('audio-tools').innerHTML.includes('tts-rate'),'听力题提供播放/停止/测试声音/语速控件');
get('play-audio').click();assert(spoken.length>=1&&spoken[0].lang==='en-GB','播放分句调用本机英语语音合成并优先 en-GB');
assert(get('tts-status').textContent.includes('正在朗读'),'播放状态可见');
const beforeTest=spoken.length;get('test-audio').click();assert(spoken.length>beforeTest&&spoken[spoken.length-1].text.includes('sound test'),'测试声音按钮可朗读');
get('stop-audio').click();assert(get('tts-status').textContent.includes('已停止'),'停止按钮生效');
get('toggle-transcript').click();
assert(!get('transcript-details').hidden&&get('transcript-details .transcript-copy').textContent.includes('photography class'),'听力脚本可按需展开核对');
get('listen-mode-select').value='cambridge';get('listen-mode-select').listeners.change({target:get('listen-mode-select')});
assert(get('audio-tools').innerHTML.includes('第 40 题作答')&&get('audio-tools').innerHTML.includes('Section 4'),'Cambridge 伴练生成四节四十题答题卡');
assert(get('audio-tools').innerHTML.includes('本站不提供音频')&&get('audio-tools').innerHTML.includes('没有播放按钮'),'Cambridge 明确本站无音频需用自有音频');
get('cambridge-section').value='full';get('cambridge-key').value=Array(40).fill('A').join(',');get('cambridge-book').value='Cambridge IELTS 18';get('cambridge-test').value='Test 2';
allSelectors['[data-listen-answer]'].forEach(input=>{input.value='B'});get('listen-check-key').click();assert(get('listen-result').textContent.includes('匹配 0/40'),'Cambridge 答案核对使用本地题号答题卡/答案 key');
const wrongs=JSON.parse(local['ielts-study-studio-v0.1-state']).reviewQueue;
assert(wrongs.length===1&&wrongs[0].nextReviewAt&&(wrongs[0].correctAnswer==='A'||JSON.stringify(wrongs[0]).includes('A')),'Cambridge 答错聚合为一条错题并记录复习时间');
skills.find(x=>x.dataset.skill==='speaking').click();
assert(!get('speaking-tools').hidden&&get('speech-start')&&get('speaking-tools').innerHTML.includes('speech-playback')&&get('speaking-tools').innerHTML.includes('开始录音'),'口语录音+回放界面可初始化');
get('speech-start').click();assert(get('speech-status').textContent.includes('不支持')||get('speech-status').textContent.includes('粘贴'),'无录音/识别环境优雅降级提示');
const sample='I am agree with this idea. People is happy because cities are safer. Yesterday I go to a shop and buy many informations. He go to school in Monday. I have went there because it is more better.';
get('speech-transcript').value=sample;get('speech-transcript').listeners.input();
assert(get('speech-feedback').innerHTML.includes('语法评价'),'口语文本实时显示建议');
assert(get('speech-feedback').innerHTML.includes('词 /'),'口语分析提供可核对的文本统计');
assert(get('speech-feedback').innerHTML.includes('I agree')&&get('speech-feedback').innerHTML.includes('People are'),'口语反馈提供常见语法修正示例');


assert(get('speech-feedback').innerHTML.includes('语法分')&&get('speech-feedback').innerHTML.includes('Band 参考'),'口语评价给出语法分与Band参考区间');
assert(get('speech-feedback').innerHTML.includes('逐句纠错')&&get('speech-feedback').innerHTML.includes('主谓一致')&&get('speech-feedback').innerHTML.includes('时态'),'口语评价逐句纠错并标注错误类别');
assert(get('speech-feedback').innerHTML.includes('词汇多样性')&&get('speech-feedback').innerHTML.includes('连接词'),'口语评价含词汇多样性与连接词指标');
assert(get('speaking-tools').innerHTML.includes('speech-transcribe')&&get('speaking-tools').innerHTML.includes('本地 AI 转写'),'口语含本地AI转写按钮');
get('speech-transcribe').click();
assert(get('speech-transcribe-status').textContent.includes('还没有录音'),'无录音点本地转写降级提示且不加载模型');
assert(get('speech-feedback').innerHTML.includes('speech-save-review'),'口语评价可保存到错题复盘');

nav.find(x=>x.dataset.page==='bank').click();
assert(get('bank-total').textContent.includes('2,912'),'完整题库总量 2912 项');
assert(get('bank-summary').innerHTML.includes('520')&&get('bank-summary').innerHTML.includes('1,560'),'题库汇总显示听读520与基础1560');
assert(get('path-panel').innerHTML.includes('52 周成长路径')&&get('path-panel').innerHTML.includes('W1'),'52周路径渲染当前周');
assert(get('diagnostic-panel').innerHTML.includes('入站诊断'),'入站诊断渲染');
get('diag-listening').value='32';get('diag-reading').value='33';get('diag-writing').value='7';get('diag-speaking').value='7';get('diag-save').click();
assert(get('diag-result').textContent.includes('预计 Overall 7.5')||get('toast').textContent.includes('预计 Overall'),'诊断原始分换算Band并估算Overall');
get('bank-skill').value='listening';get('bank-skill').listeners.input();
assert(get('bank-result-count').textContent.includes('520'),'题库按科目筛选听力520题');
get('start-listening-set').click();
assert(get('question-count').textContent.includes('Set 1')&&get('question-count').textContent.includes('第 1/40 题'),'开始听力完整套题显示进度');
get('next-question').click();
assert(get('question-count').textContent.includes('第 2/40 题'),'套题下一道连续推进');
skills.find(x=>x.dataset.skill==='foundation').click();
assert(get('question-meta').textContent.includes('基础训练'),'基础训练可进入练习');

assert(app.includes('renderVocabPage')&&app.includes('vocab:vocabState')&&app.includes('IELTSVocabHost'),'v0.6.0 单词模块接入统一状态与懒加载');
assert(!/<script src="bank-[^"]+"><\/script>/.test(indexHtml)&&indexHtml.indexOf('src="storage.js"')<indexHtml.indexOf('src="core-loop.js"')&&indexHtml.indexOf('src="core-loop.js"')<indexHtml.indexOf('src="app.js"'),'首屏不含题库同步脚本且 storage 在 app 之前');
assert(indexHtml.includes('viewport-fit=cover')&&indexHtml.includes('id="sw-update-banner"')&&indexHtml.includes('id="offline-pack"'),'移动端 viewport-fit 与 PWA 更新横幅/离线包入口存在');
