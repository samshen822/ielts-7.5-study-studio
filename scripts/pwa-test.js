'use strict';
/* PWA service-worker tests (@Sam): precache manifest, cache-retention on
 * version bump, navigate network-first, static/vocab stale-while-revalidate,
 * deferred phrases/bank, and the offline-pack message. */
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('service-worker.js', 'utf8');

class MockResponse {
  constructor(body, init = {}) {
    this.body = body;
    this.status = init.status || 200;
    this.ok = this.status >= 200 && this.status < 300;
    this.headers = init.headers || {};
  }
  clone() { return new MockResponse(this.body, { status: this.status, headers: this.headers }); }
}
MockResponse.error = () => new MockResponse('', { status: 0 });

const keyOf = (req) => {
  const raw = String((req && req.url) || req);
  return raw.startsWith('./') ? `https://example.test/${raw.slice(2)}` : raw;
};
const stores = new Map(); // cache name -> Map(url -> response)
const deleted = [];
const added = []; // [cacheName, url]
function cacheFor(name) {
  if (!stores.has(name)) stores.set(name, new Map());
  const store = stores.get(name);
  return {
    addAll: async (urls) => { for (const u of urls) { added.push([name, u]); store.set(keyOf(u), new MockResponse(`precached:${u}`)); } },
    add: async (u) => { added.push([name, u]); store.set(keyOf(u), new MockResponse(`added:${u}`)); },
    put: async (req, res) => { store.set(keyOf(req), res); },
    match: async (req) => store.get(keyOf(req)),
  };
}
const caches = {
  open: async (name) => cacheFor(name),
  keys: async () => [...stores.keys()],
  delete: async (name) => { deleted.push(name); return stores.delete(name); },
  match: async (req) => {
    for (const store of stores.values()) if (store.has(keyOf(req))) return store.get(keyOf(req));
    return undefined;
  },
};

let fetchHandler = async () => new MockResponse('network');
const listeners = {};
const posted = [];
let skipWaitingCalls = 0;
let claimCalls = 0;
const scope = {
  addEventListener: (name, fn) => { listeners[name] = fn; },
  skipWaiting: async () => { skipWaitingCalls += 1; },
  clients: {
    claim: async () => { claimCalls += 1; },
    matchAll: async () => [{ postMessage: (msg) => posted.push(msg) }],
  },
  caches,
  location: { origin: 'https://example.test' },
};
vm.runInNewContext(source, {
  self: scope, caches, URL, Response: MockResponse, Promise,
  fetch: (req) => fetchHandler(req),
});

function check(value, message) { if (!value) throw Error(message); console.log(`PASS ${message}`); }
function fire(type, event) {
  const waits = [];
  event.waitUntil = (p) => waits.push(Promise.resolve(p));
  listeners[type](event);
  return Promise.all(waits);
}
async function fireFetch(request) {
  let responsePromise = null;
  const waits = [];
  listeners.fetch({
    request,
    respondWith: (p) => { responsePromise = Promise.resolve(p); },
    waitUntil: (p) => waits.push(Promise.resolve(p)),
  });
  if (!responsePromise) return { intercepted: false };
  const response = await responsePromise;
  await Promise.all(waits);
  return { intercepted: true, response };
}
const req = (path, extra = {}) => ({ method: 'GET', url: `https://example.test/${path}`, mode: 'cors', ...extra });

(async () => {
  /* ---- install: shell + vocab shards precached, heavy/test files not ---- */
  await fire('install', {});
  const precached = added.map(([, u]) => u);
  check(['./index.html', './styles.css', './vocab.css', './storage.js', './core-loop.js', './app.js',
    './vocab-manifest.js', './vocab.js', './manifest.webmanifest']
    .every((u) => precached.includes(u)), '预缓存应用外壳与单词页资源');
  check([1, 2, 3, 4, 5, 6, 7, 8].every((n) => precached.includes(`./vocab-data-${n}.js`)),
    '单词分片 vocab-data-1..8 全部预缓存（离线单词页可用）');
  check(!precached.some((u) => u.includes('scripts/') || u.includes('package')),
    '测试脚本与 package 元数据不进预缓存');
  check(!precached.includes('./vocab-phrases.js') && !precached.some((u) => u.includes('bank-')),
    '736KB 短句与题库延后加载、不预缓存');
  check(skipWaitingCalls >= 1, 'install 后 skipWaiting，新版不卡在 waiting');

  /* ---- activate: bump clears old static only, keeps vocab/runtime ---- */
  stores.set('ielts-prep-static-v9', new Map());
  stores.set('ielts-prep-runtime-v1', stores.get('ielts-prep-runtime-v1') || new Map());
  stores.set('someone-elses-cache', new Map());
  await fire('activate', {});
  check(deleted.includes('ielts-prep-static-v9'), '激活时清理旧版静态缓存');
  check(!deleted.includes('ielts-prep-vocab-v1') && stores.has('ielts-prep-vocab-v1'),
    '版本 bump 不清单词分片缓存');
  check(!deleted.includes('ielts-prep-runtime-v1') && !deleted.includes('someone-elses-cache'),
    '激活保留离线包运行时缓存与第三方缓存');
  check(claimCalls >= 1 && posted.some((m) => m.type === 'IELTS_SW_ACTIVATED'),
    '激活后 claim 并 postMessage 通知页面弹更新横幅');

  /* ---- navigate: network-first, offline fallback to cached shell ---- */
  fetchHandler = async () => new MockResponse('fresh-index');
  let r = await fireFetch(req('', { mode: 'navigate' }));
  check(r.response.body === 'fresh-index', '导航 network-first 拿到新版 index');
  check((await caches.match('./index.html')).body === 'fresh-index', '导航响应刷新缓存的 index');
  fetchHandler = async () => { throw Error('offline'); };
  r = await fireFetch(req('index.html', { mode: 'navigate' }));
  check(r.response.body === 'fresh-index', '离线导航回退缓存 index');

  /* ---- static: stale-while-revalidate ---- */
  fetchHandler = async () => new MockResponse('new-styles');
  r = await fireFetch(req('styles.css'));
  check(r.response.body === 'precached:./styles.css', '静态资源先返回缓存（SWR）');
  check((await caches.match(req('styles.css'))).body === 'new-styles', '静态资源后台 revalidate 更新缓存');

  /* ---- vocab shard: served from vocab cache, refreshed in background ---- */
  fetchHandler = async () => new MockResponse('new-shard');
  r = await fireFetch(req('vocab-data-1.js'));
  check(r.response.body === 'added:./vocab-data-1.js', '单词分片离线可读（预缓存命中）');
  check(stores.get('ielts-prep-vocab-v1').get(keyOf(req('vocab-data-1.js'))).body === 'new-shard',
    '单词分片 revalidate 写回分片缓存而非静态缓存');

  /* ---- deferred phrases: runtime-cached online, stub offline ---- */
  fetchHandler = async () => new MockResponse('phrases-data');
  r = await fireFetch(req('vocab-phrases.js'));
  check(r.response.body === 'phrases-data'
    && stores.get('ielts-prep-runtime-v1').has(keyOf(req('vocab-phrases.js'))),
  '短句首次在线加载后进运行时缓存');
  stores.get('ielts-prep-runtime-v1').delete(keyOf(req('vocab-phrases.js')));
  fetchHandler = async () => { throw Error('offline'); };
  r = await fireFetch(req('vocab-phrases.js'));
  check(r.response.ok && r.response.body.includes('IELTS_VOCAB_PHRASES'),
    '短句未下载且离线时返回空 stub，单词页不整体失败');
  check(!stores.get('ielts-prep-runtime-v1').has(keyOf(req('vocab-phrases.js'))),
    '短句 stub 不写入缓存');

  /* ---- passthrough: POST / no-store / cross-origin / test scripts ---- */
  check(!(await fireFetch({ method: 'POST', url: 'https://example.test/save', mode: 'cors' })).intercepted,
    'POST 请求不会被离线缓存拦截');
  check(!(await fireFetch(req('health-check', { cache: 'no-store' })).intercepted),
    'no-store 请求不会被 service worker 拦截');
  check(!(await fireFetch({ method: 'GET', url: 'https://other.test/app.js', mode: 'cors' })).intercepted,
    '跨源请求不拦截');
  check(!(await fireFetch(req('scripts/smoke-test.js')).intercepted),
    '测试脚本不拦截不缓存');

  /* ---- messages: SKIP_WAITING + offline pack download ---- */
  const before = skipWaitingCalls;
  await fire('message', { data: { type: 'SKIP_WAITING' } });
  check(skipWaitingCalls === before + 1, 'SKIP_WAITING 消息触发 skipWaiting');
  const replies = [];
  await fire('message', {
    data: { type: 'CACHE_OFFLINE_PACK' },
    ports: [{ postMessage: (m) => replies.push(m) }],
  });
  const pack = stores.get('ielts-prep-runtime-v1');
  check(replies.length === 1 && replies[0].ok && replies[0].cached === replies[0].total,
    '离线包下载完成并回执');
  check(pack.has(keyOf(req('vocab-phrases.js'))) && pack.has(keyOf(req('bank-listening.js')))
    && pack.has(keyOf(req('bank-path.js'))), '离线包含短句与全部题库文件');
})().catch((error) => { console.error(error); process.exitCode = 1; });
