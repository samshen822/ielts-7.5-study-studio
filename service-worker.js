/* IELTS 7.5 Study Studio — service worker (@Sam).
 *
 * Update strategy (P0 fix: the old worker was pure cache-first with a manual
 * cache-name bump, so installed clients could stay on a stale shell forever):
 *   - Navigations: network-first, falling back to the cached index.html
 *     offline. A fresh deploy is picked up on the next navigation even if
 *     nobody bumps the cache name.
 *   - Static assets + vocab shards: stale-while-revalidate — serve the cache
 *     immediately, refresh it in the background for the next load.
 *   - The vocab shard cache and the deferred-data runtime cache live under
 *     their own names and are NOT deleted when the static cache is bumped,
 *     so a version bump never forces a re-download of the ~2 MB lexicon.
 *     Shard contents still stay fresh via stale-while-revalidate.
 *   - Heavy deferred data (question bank ~3 MB, vocab phrases ~736 KB) is
 *     NOT precached: it is runtime-cached on first online use, or fetched
 *     on demand via the "下载离线包" button (CACHE_OFFLINE_PACK message).
 *     Test scripts / package metadata are never cached.
 *   - Update prompt: install calls skipWaiting + clients.claim so existing
 *     clients are unstuck immediately, then posts IELTS_SW_ACTIVATED to open
 *     pages; index.html shows a refresh banner instead of reloading under
 *     the user (an in-progress practice answer is never thrown away).
 *     SKIP_WAITING is also honoured for a future waiting-worker flow.
 *
 * Bumping: change STATIC_CACHE only (main release process owns the version).
 */
'use strict';

const STATIC_CACHE = 'ielts-prep-static-v23';
const VOCAB_CACHE = 'ielts-prep-vocab-v1';
const RUNTIME_CACHE = 'ielts-prep-runtime-v1';
const KEEP_CACHES = [STATIC_CACHE, VOCAB_CACHE, RUNTIME_CACHE];

/* App shell + everything the vocab page needs offline except the shards. */
const APP_SHELL = [
  './',
  './index.html',
  './styles.css',
  './vocab.css',
  './storage.js',
  './core-loop.js',
  './app.js',
  './vocab-manifest.js',
  './vocab.js',
  './manifest.webmanifest',
  './icons/icon-192.svg',
  './icons/icon-512.svg',
];

/* 8,008-word lexicon shards: precached so the vocab page works offline
 * after install, without first having to open it online. */
const VOCAB_SHARDS = [
  './vocab-data-1.js',
  './vocab-data-2.js',
  './vocab-data-3.js',
  './vocab-data-4.js',
  './vocab-data-5.js',
  './vocab-data-6.js',
  './vocab-data-7.js',
  './vocab-data-8.js',
];

/* Deferred heavy data: runtime-cached on first use / offline-pack download. */
const OFFLINE_PACK = [
  './vocab-phrases.js',
  './bank-listening.js',
  './bank-reading.js',
  './bank-writing-speaking.js',
  './bank-foundation.js',
  './bank-path.js',
  './bank-extra.js',
];

function isVocabShard(pathname) {
  return /\/vocab-data-\d+\.js$/.test(pathname);
}

function isDeferredData(pathname) {
  return /\/(vocab-phrases|bank-[\w-]+)\.js$/.test(pathname);
}

/* Never cache: the worker itself, test/build scripts, package metadata. */
function isNeverCache(pathname) {
  return pathname.endsWith('/service-worker.js')
    || pathname.includes('/scripts/')
    || /\/(package(-lock)?\.json|THIRD_PARTY_NOTICES\.md)$/.test(pathname);
}

function cacheNameFor(url) {
  if (isVocabShard(url.pathname)) return VOCAB_CACHE;
  if (isDeferredData(url.pathname)) return RUNTIME_CACHE;
  return STATIC_CACHE;
}

async function putInCache(cacheName, request, response) {
  if (!response || !response.ok) return;
  const cache = await caches.open(cacheName);
  await cache.put(request, response.clone());
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const shell = await caches.open(STATIC_CACHE);
    await shell.addAll(APP_SHELL);
    /* Shards are best-effort per file: one failed shard must not abort the
     * whole install (that would strand clients on the old worker). Any
     * missing shard is runtime-cached on first online vocab visit. */
    const vocab = await caches.open(VOCAB_CACHE);
    await Promise.allSettled(VOCAB_SHARDS.map((url) => vocab.add(url)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter((key) => key.startsWith('ielts-prep-') && !KEEP_CACHES.includes(key))
      .map((key) => caches.delete(key)));
    await self.clients.claim();
    const clients = await self.clients.matchAll({ type: 'window' });
    for (const client of clients) {
      client.postMessage({ type: 'IELTS_SW_ACTIVATED', cache: STATIC_CACHE });
    }
  })());
});

self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type === 'SKIP_WAITING') {
    event.waitUntil(self.skipWaiting());
    return;
  }
  if (data.type === 'CACHE_OFFLINE_PACK') {
    const reply = (payload) => {
      if (event.ports && event.ports[0]) event.ports[0].postMessage(payload);
      else if (event.source) event.source.postMessage(payload);
    };
    event.waitUntil((async () => {
      const cache = await caches.open(RUNTIME_CACHE);
      const results = await Promise.allSettled(OFFLINE_PACK.map((url) => cache.add(url)));
      const cached = results.filter((r) => r.status === 'fulfilled').length;
      reply({
        type: 'IELTS_OFFLINE_PACK_DONE',
        ok: cached === OFFLINE_PACK.length,
        cached,
        total: OFFLINE_PACK.length,
      });
    })());
  }
});

/* Navigations: network-first so deploys land immediately; offline falls
 * back to the cached shell. */
async function networkFirst(request) {
  try {
    const response = await fetch(request);
    await putInCache(STATIC_CACHE, './index.html', response);
    return response;
  } catch (_) {
    const cached = (await caches.match('./index.html')) || (await caches.match('./'));
    return cached || Response.error();
  }
}

/* Static assets / shards / deferred data: stale-while-revalidate. */
async function staleWhileRevalidate(event, request, url) {
  const cacheName = cacheNameFor(url);
  const cached = await caches.match(request);
  const network = fetch(request)
    .then(async (response) => {
      await putInCache(cacheName, request, response);
      return response;
    })
    .catch(() => null);
  if (cached) {
    event.waitUntil(network);
    return cached;
  }
  const response = await network;
  if (response) return response;
  /* Phrases are deferred (not precached) but app.js currently awaits
   * vocab-phrases.js before vocab.js; offline before first phrases
   * download, serve an empty stub (never cached) so the vocab page still
   * opens with words instead of failing outright. */
  if (url.pathname.endsWith('/vocab-phrases.js')) {
    return new Response('window.IELTS_VOCAB_PHRASES=window.IELTS_VOCAB_PHRASES||[];', {
      status: 200,
      headers: { 'Content-Type': 'text/javascript; charset=utf-8' },
    });
  }
  return Response.error();
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || request.cache === 'no-store') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (isNeverCache(url.pathname)) return;
  if (request.mode === 'navigate') {
    event.respondWith(networkFirst(request));
    return;
  }
  event.respondWith(staleWhileRevalidate(event, request, url));
});
