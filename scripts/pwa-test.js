'use strict';
const fs=require('node:fs');
const vm=require('node:vm');
const source=fs.readFileSync('service-worker.js','utf8');
const listeners={};const responses=[];const cacheStore=new Map();
const cache={addAll:async urls=>{responses.push(['addAll',urls])},put:async(req,res)=>cacheStore.set(String(req.url||req),res)};
const caches={open:async()=>cache,keys:async()=>['old-cache','ielts-prep-static-v9','ielts-prep-static-v10'],delete:async name=>{responses.push(['delete',name])},match:async req=>cacheStore.get(String(req.url||req))};
globalThis.__mockFetch=async()=>({ok:true,clone(){return this}});
const scope={addEventListener:(name,fn)=>listeners[name]=fn,skipWaiting:async()=>{},clients:{claim:async()=>{}},caches,location:{origin:'https://example.test'},Response:{error:()=>({error:true})}};
vm.runInNewContext(source,{self:scope,caches,URL,Response:scope.Response,Promise,fetch:async()=>({ok:true,clone(){return this}})});
function check(value,message){if(!value)throw Error(message);console.log(`PASS ${message}`)}
let installPromise;listeners.install({waitUntil:p=>installPromise=p});
installPromise.then(async()=>{
 check(responses[0][0]==='addAll'&&responses[0][1].includes('./manifest.webmanifest')&&responses[0][1].includes('./storage.js')&&responses[0][1].includes('./scripts/e2e-test.js')&&responses[0][1].includes('./scripts/smoke-test.js')&&responses[0][1].includes('./scripts/browser-test.js')&&responses[0][1].includes('./scripts/pwa-test.js')&&responses[0][1].includes('./bank-listening.js')&&responses[0][1].includes('./bank-reading.js')&&responses[0][1].includes('./bank-path.js')&&responses[0][1].includes('./vocab.js')&&responses[0][1].includes('./vocab-phrases.js')&&responses[0][1].includes('./vocab.css'),'安装时预缓存应用外壳');
 let activatePromise;listeners.activate({waitUntil:p=>activatePromise=p});await activatePromise;
 check(responses.some(x=>x[0]==='delete'&&x[1]==='ielts-prep-static-v9'),'激活时清理旧版应用缓存');
 const cachedResponse={ok:true,clone(){return this}};
 let fetchPromise;listeners.fetch({request:{method:'GET',url:'https://example.test/app.js',mode:'cors',destination:'script'},respondWith:p=>fetchPromise=p});
 await fetchPromise;
 check(cacheStore.has('https://example.test/app.js'),'同源 GET 资源可缓存');
 let prevented=false;listeners.fetch({request:{method:'POST',url:'https://example.test/save',mode:'cors'},respondWith(){throw Error('POST must not be intercepted')}});
 check(true,'POST 请求不会被离线缓存拦截');
 let noStoreIntercepted=false;listeners.fetch({request:{method:'GET',cache:'no-store',url:'https://example.test/health-check',mode:'cors'},respondWith(){noStoreIntercepted=true}});
 check(!noStoreIntercepted,'no-store 请求不会被 service worker 拦截');
}).catch(error=>{console.error(error);process.exitCode=1});
