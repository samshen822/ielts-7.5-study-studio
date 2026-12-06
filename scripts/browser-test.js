'use strict';
const fs=require('node:fs');
const vm=require('node:vm');
const app=fs.readFileSync('app.js','utf8');
const elements=new Map();
class El {
  constructor(id=''){this.id=id;this.dataset={};this.value=id==='session-minutes'?'20':'';this.textContent='';this._html='';this.className='';this.hidden=false;this.listeners={};this.children=[];this.checked=false;this.classList={add(){},remove(){},toggle(){}};}
  set innerHTML(value){this._html=String(value);if(this.id==='year-roadmap'){this.children=[];for(const match of this._html.matchAll(/data-select-month=\"(\d+)\"/g)){const el=new El();el.dataset.month=match[1];el.dataset.selectMonth=match[1];el.listeners={};el.addEventListener=El.prototype.addEventListener;this.children.push(el)}allSelectors['[data-select-month]']=this.children;}if(this.id==='plan-grid'){this.children=[];for(const match of this._html.matchAll(/data-toggle-day=\"(\d+)\"/g)){const el=new El();el.dataset.toggleDay=match[1];this.children.push(el)}allSelectors['[data-toggle-day]']=this.children;}for(const match of this._html.matchAll(/id="([^"]+)"/g)){const el=get(match[1]);if(match[1]==='transcript-details')el.hidden=true;}const copy=this._html.match(/<div class="transcript-copy">([\s\S]*?)<\/div>/);if(copy)get('transcript-details .transcript-copy').textContent=copy[1];}
  get innerHTML(){return this._html;}
  addEventListener(type,fn){this.listeners[type]=fn;}
  querySelectorAll(){return [];}
  querySelector(selector){return get(selector.startsWith('#')?selector.slice(1):selector);}
  click(){this.listeners.click?.({target:this});}
  remove(){}
  appendChild(node){this.children.push(node);}
  setAttribute(){}
}
const get=id=>{if(!elements.has(id))elements.set(id,new El(id));return elements.get(id);};
get('plan-grid');get('year-roadmap');get('plan-current-focus');get('plan-month-select').value='1';get('plan-month-progress');get('band-score-result');
const pages=['home','plan','practice','progress'].map(p=>{const e=get(`page-${p}`);e.id=`page-${p}`;return e;});
const nav=['home','plan','practice','progress'].map(p=>{const e=new El();e.dataset.page=p;return e;});
const skills=['reading','listening','writing','speaking'].map(s=>{const e=new El();e.dataset.skill=s;return e;});
const planGrid=get('plan-grid');const scoreSelects=[8,8,7,7].map((score,i)=>{const el=new El();el.dataset.band=['listening','reading','writing','speaking'][i];el.value=String(score);return el});const allSelectors={'.page':pages,'.nav-item':nav,'[data-go]':[] ,'.skill-tab':skills,'[data-toggle-day]':planGrid.children,'[data-select-month]':get('year-roadmap').children,'[data-band]':scoreSelects};
const document={querySelector(sel){return sel.startsWith('#')?get(sel.slice(1)):null;},querySelectorAll(sel){return allSelectors[sel]||[];},createElement(){return new El();},body:new El('body')};
get('page-title').textContent='学习总览';
const local={};const store={getItem:k=>local[k]??null,setItem:(k,v)=>{local[k]=v;}};
const spoken=[];const speechSynthesis={cancel(){},speak(utterance){spoken.push(utterance);}};
class SpeechSynthesisUtterance{constructor(text){this.text=text;this.lang='';}}
const context={document,localStorage:store,window:{scrollTo(){},addEventListener(){},speechSynthesis,SpeechSynthesisUtterance},SpeechSynthesisUtterance,Date,Intl,Math,JSON,Array,String,Number,Blob:class{},URL:{createObjectURL:()=>'',revokeObjectURL(){}},setTimeout:()=>0,clearTimeout(){},confirm:()=>true,console};
vm.runInNewContext(app,context,{timeout:1000});


function assert(ok,msg){if(!ok)throw Error(msg);console.log(`PASS ${msg}`);}
assert(get('page-title').textContent==='学习总览','页面初始化并显示总览');
assert(get('week-minutes').innerHTML.startsWith('0'),'空记录时本周练习统计为零');
assert(get('question-title').textContent.includes('城市绿地'),'默认展示阅读题');
get('check-answer').click();assert(get('toast').textContent==='先选择一个答案','空答案给出校验提示');
skills.find(x=>x.dataset.skill==='writing').click();
assert(get('question-title').textContent.includes('Task 2'),'切换写作题成功');
get('free-response').value='I agree because public transport is useful for people.';get('check-answer').click();
assert(get('feedback').textContent.includes('自检'),'写作提示支持自评反馈');
get('session-minutes').value='25';get('session-note').value='<script>note</script>';get('save-session').click();
const saved=JSON.parse(local['ielts-prep-studio-v1']);
assert(saved.sessions.length===1&&saved.sessions[0].minutes===25&&saved.sessions[0].skill==='writing','练习记录正确写入本地存储');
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
assert(get('audio-tools').innerHTML.includes('play-audio'),'听力题提供朗读控件');
get('play-audio').click();assert(spoken.length===1&&spoken[0].lang==='en-GB','播放调用本机英语语音合成');
get('toggle-transcript').click();
assert(!get('transcript-details').hidden&&get('transcript-details .transcript-copy').textContent.includes('photography class'),'听力脚本可按需展开核对');
skills.find(x=>x.dataset.skill==='speaking').click();
assert(!get('speaking-tools').hidden&&get('speech-start'),'口语练习界面可初始化');
const sample='I am agree with this idea. People is happy because cities are safer. Yesterday I go to a shop. I enjoy this very much.';
get('speech-transcript').value=sample;get('speech-transcript').listeners.input();
assert(get('speech-feedback').innerHTML.includes('回答偏短')||get('speech-feedback').innerHTML.includes('重复词')||get('speech-feedback').innerHTML.includes('完整')||get('speech-feedback').innerHTML.includes('基于转写'),'口语文本实时显示建议');
assert(get('speech-feedback').innerHTML.includes('单词'),'口语分析提供可核对的文本统计');
assert(get('speech-feedback').innerHTML.includes('I agree')&&get('speech-feedback').innerHTML.includes('people are'),'口语反馈提供常见语法修正示例');

