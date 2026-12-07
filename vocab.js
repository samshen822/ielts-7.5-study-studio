'use strict';
/*
 * IELTS 7.5 Study Studio v0.5.0 — vocabulary module (author: @Sam).
 *
 * Integration contract (main app):
 *   1. Load the manifest first:  window.IELTS_VOCAB_MANIFEST =
 *        { total, shards: [url, ...], topics: [...], version }
 *      Each shard is a JS file that calls
 *        window.__IELTS_VOCAB_SHARD__( [ {id,w,ipa,pos,zh,en,col,ex,exZh,
 *                                          hook,topic,level,week}, ... ] )
 *      This module defines __IELTS_VOCAB_SHARD__ and lazy-loads the shards
 *      from IELTSVocab.load(), so shard <script> tags must NOT be placed in
 *      index.html before vocab.js.
 *   2. Optionally load phrases:   window.IELTS_VOCAB_PHRASES =
 *        [ {id,en,zh,linked,weak:[words],type:'spoken'|'academic',topic,level} ]
 *      (linked uses the U+203F "‿" mark between linked words.)
 *   3. Optionally provide the host bridge before mount():
 *        window.IELTSVocabHost = { getState(), saveState(), speak(text, rate),
 *                                  notify(msg) }
 *      getState() may return the whole app state (vocab state lives at
 *      state.vocab) or the vocab state object itself. saveState() is called
 *      after this module mutates that object in place; the mutated object is
 *      also passed as an argument for hosts that prefer it. speak(text, rate)
 *      MUST honour `rate` (0.65 slow / 0.95 normal for phrases) — wrapping
 *      app.js speakText() as-is is not enough because it ignores rate.
 *      The host state is authoritative whenever getState() returns an
 *      object: this module never resurrects progress from its own
 *      localStorage mirror over the host (e.g. after a backup import), and
 *      it clears that mirror instead of keeping a duplicate full copy.
 *      The mirror is only used standalone (no host), where it is the sole
 *      persistence; write failures there are surfaced, not swallowed.
 *      Without a host, TTS uses the built-in speechSynthesis.
 *   4. window.IELTSVocab = { mount(root), render(), load(), remount(root?),
 *        reset(), getDueCount(), getReminderData(), startTopic(topic, limit),
 *        consumeSeeds() }
 *      load() returns a Promise resolving to the loaded word array (partial
 *      results resolve too; failures are shown in the UI with a retry).
 *      After the host replaces its state (backup import / clear), call
 *      remount() (rebuild UI from host state) or reset() (re-read host
 *      state, drop the in-memory session); neither deletes host progress —
 *      to wipe progress, replace the host vocab with an empty one first,
 *      then call reset()/remount(). getDueCount()/getReminderData() expose
 *      due/wrong counts for the reminder centre without opening this page
 *      (they work from card state even before the lexicon shards load).
 *      Phrases are lazy: word cards render first, then the phrase list is
 *      rendered (and vocab-phrases.js fetched, unless already present or
 *      manifest.phrasesUrl says otherwise) on idle, never blocking words.
 *
 * Vocab state shape (state.vocab):
 *   { cards: { id: {status:'new'|'learning'|'mastered', fav, hard, wrong,
 *                   due (ISO string|null), interval (days), last (ISO|null),
 *                   seen, correct} },
 *     daily: { 'YYYY-MM-DD': {new, review, correct, wrong} },
 *     streak, lastStudyDate ('YYYY-MM-DD'|null),
 *     settings: { newPerDay: 22 },
 *     seeds: [{word, topic, sourceId, addedAt}] }  // v0.5.0 wrong-answer
 *   seeds are consumed into due wrong-book cards once shards load.
 *   correct/wrong counters are per answered step (choice / spelling / cloze);
 *   daily.new / daily.review count cards completed (rated) that day.
 *   One interval口径 everywhere (LADDER 0/1/3/7/14/30/60 days): any wrong
 *   step or a 不认识 rating is a lapse — interval resets to 0 and due is
 *   10 minutes later (relearn today); due/last keep full ISO date-times.
 *   The wrong book holds cards with wrong > 0 that are not yet mastered;
 *   reaching mastered (interval >= 30) exits it, a later lapse re-enters.
 *   Phrase-cloze misses queue as cards keyed 'phrase:<phraseId>' with the
 *   same lapse/advance rules, counted separately from word cards.
 */
(function (global) {
  var MIRROR_KEY = 'ielts-vocab-v030-v1';
  var LADDER = [0, 1, 3, 7, 14, 30, 60]; // SRS intervals in days
  var PAGE_SIZE = 50;
  var PHRASE_PAGE_SIZE = 20;
  var DAY_MS = 86400000;

  /* ---------------- small helpers ---------------- */
  function isObj(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function str(v, fb) { return typeof v === 'string' ? v : (fb || ''); }
  function num(v, fb) { var n = Number(v); return Number.isFinite(n) ? n : (fb || 0); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function dateKey(d) {
    var x = d instanceof Date ? d : new Date(d || Date.now());
    var m = String(x.getMonth() + 1).padStart(2, '0');
    var day = String(x.getDate()).padStart(2, '0');
    return x.getFullYear() + '-' + m + '-' + day;
  }
  function addDaysKey(key, days) {
    var p = String(key).split('-').map(Number);
    return dateKey(new Date(p[0], p[1] - 1, p[2] + days));
  }
  function parseTime(v) {
    if (v == null || v === '') return null;
    if (typeof v === 'number') return Number.isFinite(v) ? v : null;
    // Legacy date-only values mean local midnight, not UTC midnight.
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(v).trim());
    if (m) return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])).getTime();
    var t = new Date(v).getTime();
    return Number.isFinite(t) ? t : null;
  }
  // Keep the full date-time (时分) as an ISO string; never truncate to a date.
  function normalizeDateTime(v) {
    var t = parseTime(v);
    return t == null ? null : new Date(t).toISOString();
  }
  function hashCode(s) {
    var h = 2166136261;
    s = String(s);
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  // Deterministic shuffle so re-renders never reshuffle options mid-question.
  function seededShuffle(list, seedText) {
    var a = list.slice();
    var seed = hashCode(seedText) || 1;
    function rnd() {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  function normAnswer(s) {
    return String(s || '').toLowerCase().replace(/[’]/g, "'")
      .replace(/[^a-z0-9' -]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  /* ---------------- module state ---------------- */
  var rootEl = null;
  var words = [];            // loaded word entries, curriculum order
  var byId = new Map();
  var loadPromise = null;
  var loadState = 'idle';    // idle | loading | ready | error
  var loadError = '';
  var shardBuckets = {};     // shard url -> entries (filled by the callback)
  var shardOrder = [];       // urls in manifest order
  var vocab = null;          // resolved state.vocab object (mutated in place)
  var hostStateRef = null;   // object returned by host.getState(), if any
  var hostVocabRef = null;   // raw host vocab object last adopted (import detector)
  var hostAuthoritative = false; // host getState() returned an object
  var hostCanSave = false;   // host provides saveState()
  var saveError = '';        // last persistence failure, shown in the UI
  var phrasesRendered = false;   // phrase list rendered at least once
  var phraseRenderScheduled = false;
  var phrasesLoadPromise = null;
  var phraseLoadError = '';
  var phraseAttempts = {};   // phraseId -> {wrongCounted, correctCounted}
  var lastRateAt = 0;        // 防连点 time window for rate/skip
  var session = null;        // active study session
  var autoStarted = false;
  var shadowTimer = null;    // {phraseId, startedAt, handle}
  var ui = {
    query: '', topic: '', level: '', week: '', status: '', page: 1,
    phraseType: '', phrasePage: 1, selectedId: ''
  };

  function manifest() { return isObj(global.IELTS_VOCAB_MANIFEST) ? global.IELTS_VOCAB_MANIFEST : null; }
  function phrases() { return arr(global.IELTS_VOCAB_PHRASES).filter(isObj); }
  function host() { return isObj(global.IELTSVocabHost) ? global.IELTSVocabHost : null; }

  /* ---------------- vocab state (host / localStorage) ---------------- */
  function emptyVocab() {
    return {
      cards: {}, daily: {}, streak: 0, lastStudyDate: null,
      settings: { newPerDay: 22 }, updatedAt: null, seeds: []
    };
  }
  function normalizeVocab(raw) {
    var v = emptyVocab();
    if (!isObj(raw)) return v;
    if (isObj(raw.cards)) {
      Object.keys(raw.cards).forEach(function (id) {
        var c = raw.cards[id];
        if (!isObj(c)) return;
        v.cards[id] = {
          status: ['new', 'learning', 'mastered'].indexOf(c.status) >= 0 ? c.status : 'learning',
          fav: c.fav === true, hard: c.hard === true,
          wrong: Math.max(0, Math.round(num(c.wrong))),
          due: normalizeDateTime(c.due),
          interval: Math.max(0, num(c.interval)),
          last: normalizeDateTime(c.last),
          seen: Math.max(0, Math.round(num(c.seen))),
          correct: Math.max(0, Math.round(num(c.correct)))
        };
      });
    }
    if (isObj(raw.daily)) {
      Object.keys(raw.daily).forEach(function (k) {
        var d = raw.daily[k];
        if (!isObj(d)) return;
        v.daily[k] = {
          new: Math.max(0, Math.round(num(d.new))),
          review: Math.max(0, Math.round(num(d.review))),
          correct: Math.max(0, Math.round(num(d.correct))),
          wrong: Math.max(0, Math.round(num(d.wrong)))
        };
      });
    }
    v.streak = Math.max(0, Math.round(num(raw.streak)));
    v.lastStudyDate = typeof raw.lastStudyDate === 'string' ? raw.lastStudyDate : null;
    var per = Math.round(num(isObj(raw.settings) ? raw.settings.newPerDay : 22, 22));
    v.settings.newPerDay = Math.min(200, Math.max(1, per || 22));
    v.updatedAt = typeof raw.updatedAt === 'string' ? raw.updatedAt : null;
    var seedSeen = {};
    arr(raw.seeds).forEach(function (entry) {
      if (!isObj(entry) || v.seeds.length >= 200) return;
      var word = str(entry.word).trim().toLowerCase().slice(0, 80);
      if (!word || /[^a-z'\- ]/.test(word)) return;
      var sourceId = str(entry.sourceId).slice(0, 80);
      var key = word + '|' + sourceId;
      if (seedSeen[key]) return;
      seedSeen[key] = true;
      v.seeds.push({
        word: word, topic: str(entry.topic).slice(0, 40), sourceId: sourceId,
        addedAt: typeof entry.addedAt === 'string' ? entry.addedAt : ''
      });
    });
    return v;
  }
  function readMirror() {
    try {
      var raw = global.localStorage && global.localStorage.getItem(MIRROR_KEY);
      return raw ? normalizeVocab(JSON.parse(raw)) : null;
    } catch (_) { return null; }
  }
  function clearMirror() {
    try {
      if (global.localStorage) global.localStorage.removeItem(MIRROR_KEY);
    } catch (_) { /* host stays authoritative; mirror is never read over it */ }
  }
  // Standalone-only persistence. Returns false (and records a visible
  // saveError) instead of silently swallowing quota/private-mode failures.
  function writeMirror() {
    try {
      if (!global.localStorage) throw new Error('localStorage unavailable');
      global.localStorage.setItem(MIRROR_KEY, JSON.stringify(vocab));
      return true;
    } catch (_) {
      if (!saveError) {
        notify('单词进度本地保存失败（存储空间不足），请导出备份或清理浏览器存储。');
      }
      saveError = '本地保存失败';
      return false;
    }
  }
  function readHost() {
    var h = host();
    if (!h || typeof h.getState !== 'function') return null;
    try {
      var state = h.getState();
      return isObj(state) ? state : null;
    } catch (_) { return null; }
  }
  function rawHostVocab(state) {
    if (!state) return null;
    if (isObj(state.vocab)) return state.vocab;
    if (isObj(state.cards)) return state; // host returned vocab itself
    return null;
  }

  // Resolve the live vocab object. A host that returns a state object is
  // authoritative — even when its vocab is empty (fresh import / cleared
  // progress) — so the localStorage mirror can never resurrect old cards
  // over it; the mirror is cleared and no duplicate full copy is kept.
  // Only standalone use (no host state) reads/writes the mirror.
  function resolveVocab() {
    var state = readHost();
    hostStateRef = state;
    hostAuthoritative = !!state;
    var h = host();
    hostCanSave = !!(h && typeof h.saveState === 'function');
    if (state) {
      var raw = rawHostVocab(state);
      vocab = normalizeVocab(raw);
      pushToHost();
      // Remember the exact object the host now holds so a later import
      // (host swaps in a different vocab object) is detectable.
      hostVocabRef = isObj(state.vocab) ? state.vocab : raw;
      if (hostCanSave) clearMirror();
    } else {
      hostVocabRef = null;
      vocab = readMirror() || emptyVocab();
    }
    return vocab;
  }
  function pushToHost() {
    if (!vocab || !hostStateRef || !isObj(hostStateRef)) return;
    if (!isObj(hostStateRef.cards)) hostStateRef.vocab = vocab;
  }
  // Detect the host replacing its state behind our back (backup import
  // swaps vocabHostState.vocab; a new getState() object counts too) and
  // re-adopt the host copy. Returns true when state was re-resolved.
  function syncHost(clearSession) {
    var state = readHost();
    if (!state) {
      if (hostAuthoritative) { resolveVocab(); return 'replaced'; }
      return false;
    }
    var raw = rawHostVocab(state);
    if (raw && (raw === hostVocabRef || raw === vocab)) {
      // Same vocab object (host may return a fresh wrapper, or may have
      // adopted the object we handed to saveState): nothing was replaced.
      hostStateRef = state;
      hostVocabRef = raw;
      hostAuthoritative = true;
      var h = host();
      hostCanSave = !!(h && typeof h.saveState === 'function');
      return false;
    }
    if (!raw && hostAuthoritative && vocab) {
      // Host wrapper without a vocab field: keep ours rather than wiping
      // progress on an unstable host; explicit remount()/reset() still
      // re-reads the host as authoritative (including an empty vocab).
      hostStateRef = state;
      pushToHost();
      hostVocabRef = isObj(state.vocab) ? state.vocab : hostVocabRef;
      return false;
    }
    resolveVocab();
    if (clearSession) { session = null; autoStarted = false; }
    return 'replaced';
  }
  function save() {
    if (!vocab) return;
    // If the host state was replaced (import), the pending mutation sits
    // on the stale object: drop it rather than pushing it over the import.
    if (syncHost(false)) return;
    vocab.updatedAt = new Date().toISOString();
    if (hostAuthoritative && hostCanSave) {
      pushToHost();
      try {
        host().saveState(hostStateRef || vocab);
        saveError = '';
      } catch (_) {
        if (!saveError) notify('单词进度保存失败，请导出备份后重试。');
        saveError = '保存失败';
      }
    } else if (writeMirror()) {
      saveError = '';
    }
  }
  function V() { return vocab || resolveVocab(); }
  function cardOf(id) { return V().cards[id] || null; }
  function ensureCard(id) {
    var v = V();
    if (!v.cards[id]) {
      v.cards[id] = {
        status: 'new', fav: false, hard: false, wrong: 0, due: null,
        interval: 0, last: null, seen: 0, correct: 0
      };
    }
    return v.cards[id];
  }
  function todayDaily() {
    var v = V();
    var k = dateKey();
    if (!v.daily[k]) v.daily[k] = { new: 0, review: 0, correct: 0, wrong: 0 };
    return v.daily[k];
  }
  function effectiveStreak() {
    var v = V();
    if (!v.lastStudyDate) return 0;
    var today = dateKey();
    if (v.lastStudyDate === today || v.lastStudyDate === addDaysKey(today, -1)) return v.streak;
    return 0;
  }
  function touchStreak() {
    var v = V();
    var today = dateKey();
    if (v.lastStudyDate === today) return;
    v.streak = (v.lastStudyDate === addDaysKey(today, -1)) ? v.streak + 1 : 1;
    v.lastStudyDate = today;
  }

  /* ---------------- speak / notify ---------------- */
  function speakOwn(text, rate) {
    var synth = global.speechSynthesis;
    var Utter = global.SpeechSynthesisUtterance;
    if (!synth || !Utter) { notify('此浏览器不支持语音合成（TTS），请照文本跟读。'); return; }
    try {
      synth.cancel();
      var u = new Utter(String(text || ''));
      var voices = (synth.getVoices && synth.getVoices()) || [];
      var norm = function (v) { return String(v.lang || '').replace('_', '-').toLowerCase(); };
      var voice = voices.filter(function (v) { return norm(v) === 'en-gb'; })[0]
        || voices.filter(function (v) { return norm(v).indexOf('en-gb') === 0; })[0]
        || voices.filter(function (v) { return norm(v) === 'en-us'; })[0]
        || voices.filter(function (v) { return norm(v).indexOf('en') === 0; })[0] || null;
      if (voice) { u.voice = voice; u.lang = voice.lang; } else { u.lang = 'en-GB'; }
      u.rate = Math.min(1.5, Math.max(0.5, num(rate, 0.95) || 0.95));
      synth.speak(u);
    } catch (_) { notify('朗读失败，请检查音量后重试。'); }
  }
  function speak(text, rate) {
    var clean = String(text || '').replace(/‿/g, ' ').trim();
    if (!clean) return;
    var h = host();
    if (h && typeof h.speak === 'function') {
      try { h.speak(clean, rate); return; } catch (_) { /* fall back below */ }
    }
    speakOwn(clean, rate);
  }
  function notify(msg) {
    var h = host();
    if (h && typeof h.notify === 'function') {
      try { h.notify(msg); return; } catch (_) { /* fall back below */ }
    }
    if (!rootEl) return;
    var el = rootEl.querySelector('.vocab-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('vocab-toast-show');
    clearTimeout(notify._t);
    notify._t = setTimeout(function () { el.classList.remove('vocab-toast-show'); }, 2400);
  }

  /* ---------------- shard loading ---------------- */
  global.__IELTS_VOCAB_SHARD__ = function (entries) {
    var list = arr(entries).filter(function (e) { return isObj(e) || Array.isArray(e); });
    var src = '';
    try {
      var cs = global.document && global.document.currentScript;
      if (cs && cs.src) src = cs.src;
    } catch (_) { /* ignore */ }
    var key = src || ('bucket-' + Object.keys(shardBuckets).length);
    shardBuckets[key] = (shardBuckets[key] || []).concat(list);
  };

  var DEFAULT_FIELDS = ['id', 'w', 'ipa', 'pos', 'zh', 'en', 'col', 'ex',
    'hook', 'topic', 'level', 'week'];
  function normalizeWord(rawIn, order) {
    var raw = rawIn;
    if (Array.isArray(rawIn)) {
      // Positional shard rows; column order comes from manifest.fields.
      var fields = arr(manifest() && manifest().fields);
      if (!fields.length) fields = DEFAULT_FIELDS;
      raw = {};
      fields.forEach(function (f, i) { raw[f] = rawIn[i]; });
    }
    return {
      id: str(raw.id) || ('w-' + order),
      w: str(raw.w), ipa: str(raw.ipa), pos: str(raw.pos),
      zh: str(raw.zh), en: str(raw.en), col: str(raw.col),
      ex: str(raw.ex), exZh: str(raw.exZh), hook: str(raw.hook),
      topic: str(raw.topic),
      level: Math.min(5, Math.max(1, Math.round(num(raw.level, 1)) || 1)),
      week: Math.max(0, Math.round(num(raw.week))),
      _order: order
    };
  }
  function ingest(list) {
    var seen = {};
    var out = [];
    list.forEach(function (raw, i) {
      var w = normalizeWord(raw, i);
      if (!w.w || seen[w.id]) return;
      seen[w.id] = true;
      out.push(w);
    });
    // Curriculum order: week, then level, then shard order (stable).
    out.sort(function (a, b) {
      return (a.week || 999) - (b.week || 999) || a.level - b.level || a._order - b._order;
    });
    words = out;
    byId = new Map(out.map(function (w) { return [w.id, w]; }));
    return words;
  }
  function loadScript(url) {
    return new Promise(function (resolve, reject) {
      var doc = global.document;
      if (!doc) { reject(new Error('no document')); return; }
      var s = doc.createElement('script');
      var done = false;
      var timer = setTimeout(function () {
        if (!done) { done = true; reject(new Error('timeout: ' + url)); }
      }, 20000);
      s.src = url;
      s.async = true;
      s.onload = function () { if (!done) { done = true; clearTimeout(timer); resolve(url); } };
      s.onerror = function () {
        if (!done) { done = true; clearTimeout(timer); reject(new Error('load failed: ' + url)); }
      };
      (doc.head || doc.documentElement).appendChild(s);
    });
  }
  function load(force) {
    if (loadPromise && !force) {
      var retryable = loadState === 'error' && manifest() && arr(manifest().shards).length;
      if (!retryable) return loadPromise;
    }
    loadState = 'loading';
    loadError = '';
    renderLoadStatus();
    loadPromise = (async function () {
      var m = manifest();
      // Preloaded word array (tests / alternative integration).
      if (!m && Array.isArray(global.IELTS_VOCAB_WORDS)) {
        ingest(global.IELTS_VOCAB_WORDS);
        loadState = 'ready';
        afterLoad();
        return words;
      }
      if (!m || !arr(m.shards).length) {
        loadState = 'error';
        loadError = '词库清单未找到（window.IELTS_VOCAB_MANIFEST），请确认词库脚本已引入。';
        afterLoad();
        return words;
      }
      shardBuckets = {};
      shardOrder = arr(m.shards).map(function (s) {
        return typeof s === 'string' ? s : str(s && (s.url || s.src));
      }).filter(Boolean);
      var results = await Promise.allSettled(shardOrder.map(loadScript));
      var failed = results.filter(function (r) { return r.status === 'rejected'; }).length;
      // Reassemble in manifest order; currentScript.src is absolute, so match
      // buckets by suffix against each manifest url.
      var all = [];
      var usedKeys = {};
      shardOrder.forEach(function (url) {
        var key = Object.keys(shardBuckets).filter(function (k) {
          return !usedKeys[k] && (k === url || k.slice(-url.length) === url);
        })[0];
        if (key) { usedKeys[key] = true; all = all.concat(shardBuckets[key]); }
      });
      Object.keys(shardBuckets).forEach(function (k) {
        if (!usedKeys[k]) all = all.concat(shardBuckets[k]);
      });
      ingest(all);
      if (failed && !words.length) {
        loadState = 'error';
        loadError = '词库分片加载失败（' + failed + '/' + shardOrder.length + '），请检查网络后重试。';
      } else if (failed) {
        loadState = 'ready';
        loadError = '有 ' + failed + ' 个词库分片加载失败，当前词量可能不完整，可点重试补齐。';
      } else {
        loadState = 'ready';
      }
      // Phrases load lazily on idle after words render (see
      // schedulePhraseRender); never block the word cards on them.
      afterLoad();
      return words;
    })();
    return loadPromise;
  }
  function afterLoad() {
    consumeSeeds();
    if (!rootEl) return;
    renderFilters();
    if (!autoStarted && words.length && !session) {
      autoStarted = true;
      startSession('today', { silent: true, noRender: true });
    }
    render();
    schedulePhraseRender();
  }

  /* ---------------- wrong-answer seeds & topic packs (v0.5.0) -------- */
  // Seeds arrive from missed questions (app.js) before the lexicon is
  // loaded, keyed by lemma. Once shards land, matched seeds become due
  // wrong-book cards so they enter today's queue; unmatched seeds stay
  // pending (visible in reminder data) instead of being silently dropped.
  function consumeSeeds() {
    var v = V();
    if (!words.length || !arr(v.seeds).length) return { matched: 0, pending: arr(v.seeds).length };
    var byLemma = {};
    words.forEach(function (w) { byLemma[String(w.w || '').toLowerCase()] = w; });
    var variants = function (word) {
      var out = [word];
      if (/ies$/.test(word)) out.push(word.slice(0, -3) + 'y');
      if (/es$/.test(word)) out.push(word.slice(0, -2));
      if (/s$/.test(word)) out.push(word.slice(0, -1));
      if (/ing$/.test(word)) { out.push(word.slice(0, -3)); out.push(word.slice(0, -3) + 'e'); }
      if (/ed$/.test(word)) { out.push(word.slice(0, -2)); out.push(word.slice(0, -1)); }
      return out;
    };
    var matched = 0;
    var pending = [];
    v.seeds.forEach(function (seed) {
      var word = null;
      variants(seed.word).some(function (candidate) {
        word = byLemma[candidate] || null;
        return !!word;
      });
      if (!word) { pending.push(seed); return; }
      matched++;
      var card = ensureCard(word.id);
      if (card.status !== 'mastered') {
        card.status = 'learning';
        card.hard = true;
        card.wrong = Math.max(1, card.wrong);
        card.interval = 0;
        card.due = new Date().toISOString();
      }
    });
    if (matched) {
      v.seeds = pending;
      save();
    }
    return { matched: matched, pending: pending.length };
  }
  // Topic word pack: due/wrong first, then unseen, then learning —
  // the pack for the learner's weakest broad topic.
  function topicPackIds(topic, limit) {
    var cap = Math.min(60, Math.max(1, Math.round(num(limit, 22)) || 22));
    var now = Date.now();
    var rank = function (w) {
      var c = cardOf(w.id);
      if (isDue(w.id, now)) return 0;
      if (isWrongCard(c)) return 1;
      if (!isSeen(w.id)) return 2;
      if (c && c.status !== 'mastered') return 3;
      return 4;
    };
    return words.filter(function (w) { return w.topic === topic; })
      .sort(function (a, b) {
        return rank(a) - rank(b)
          || num(a.week, 99) - num(b.week, 99)
          || String(a.id).localeCompare(String(b.id));
      })
      .slice(0, cap).map(function (w) { return w.id; });
  }
  function startTopic(topic, limit) {
    var run = function () {
      consumeSeeds();
      var ids = topicPackIds(topic, limit);
      if (!ids.length) { notify('该话题暂无可用词包。'); return ids; }
      MODE_LABEL['topic:' + topic] = '话题词包';
      startSession('topic:' + topic, { ids: ids });
      return ids;
    };
    if (words.length) return Promise.resolve(run());
    return load().then(run);
  }

  /* ---------------- stats & queues ---------------- */
  function isSeen(id) { var c = cardOf(id); return !!c && c.seen > 0; }
  function isPhraseCardId(id) { return String(id).indexOf('phrase:') === 0; }
  function isDueCard(c, now) {
    if (!c || (c.seen === 0 && c.wrong === 0)) return false;
    var due = parseTime(c.due);
    return due != null && due <= (now || Date.now());
  }
  function isDue(id, now) { return isDueCard(cardOf(id), now); }
  // Wrong-book membership: outstanding misses not yet mastered. Reaching
  // mastered exits the book; a later lapse (status back to learning)
  // re-enters it. The cumulative wrong counter itself is kept for stats.
  function isWrongCard(c) { return !!c && c.wrong > 0 && c.status !== 'mastered'; }
  function computeStats() {
    var v = V();
    var now = Date.now();
    var total = words.length || num(manifest() && manifest().total);
    var mastered = 0, learning = 0, due = 0, wrong = 0, favHard = 0, seenCount = 0;
    var phraseDue = 0, phraseWrong = 0;
    // Card-based (not word-list-based) so reminder counts are correct even
    // before the lexicon shards have loaded.
    Object.keys(v.cards).forEach(function (id) {
      var c = v.cards[id];
      if (isPhraseCardId(id)) {
        if (isDueCard(c, now)) phraseDue++;
        if (isWrongCard(c)) phraseWrong++;
        return;
      }
      if (c.seen > 0) {
        seenCount++;
        if (c.status === 'mastered') mastered++; else learning++;
      }
      if (isDueCard(c, now)) due++;
      if (isWrongCard(c)) wrong++;
      if (c.fav || c.hard) favHard++;
    });
    var daily = v.daily[dateKey()] || { new: 0, review: 0, correct: 0, wrong: 0 };
    var quota = v.settings.newPerDay;
    var unseen = Math.max(0, total - seenCount);
    var newRemaining = Math.min(unseen, Math.max(0, quota - daily.new));
    var daysLeft = unseen === 0 ? 0 : Math.ceil(unseen / quota);
    return {
      total: total, mastered: mastered, learning: learning, unseen: unseen,
      seenCount: seenCount, due: due, wrong: wrong, favHard: favHard,
      phraseDue: phraseDue, phraseWrong: phraseWrong,
      daily: daily, quota: quota, newRemaining: newRemaining, seeds: arr(v.seeds).length,
      streak: effectiveStreak(), daysLeft: daysLeft,
      finishDate: daysLeft ? addDaysKey(dateKey(), daysLeft - 1) : null
    };
  }
  function queueFor(mode) {
    var now = Date.now();
    var v = V();
    var dueIds = words.filter(function (w) { return isDue(w.id, now); })
      .sort(function (a, b) {
        var ca = v.cards[a.id], cb = v.cards[b.id];
        return (parseTime(ca.due) || 0) - (parseTime(cb.due) || 0) || cb.wrong - ca.wrong;
      }).map(function (w) { return w.id; });
    var stats = computeStats();
    var newIds = words.filter(function (w) { return !isSeen(w.id); })
      .slice(0, stats.newRemaining).map(function (w) { return w.id; });
    if (mode === 'new') return newIds;
    if (mode === 'due') return dueIds;
    if (mode === 'wrong') {
      return words.filter(function (w) { return isWrongCard(cardOf(w.id)); })
        .sort(function (a, b) { return cardOf(b.id).wrong - cardOf(a.id).wrong; })
        .map(function (w) { return w.id; });
    }
    if (mode === 'fav') {
      return words.filter(function (w) { var c = cardOf(w.id); return c && (c.fav || c.hard); })
        .map(function (w) { return w.id; });
    }
    // today: due reviews first, then today's new words.
    var seen = {};
    return dueIds.concat(newIds).filter(function (id) {
      if (seen[id]) return false; seen[id] = true; return true;
    });
  }

  /* ---------------- study session ---------------- */
  var MODE_LABEL = {
    today: '今日学习', new: '今日新词', due: '到期复习',
    wrong: '错词本', fav: '收藏 / 难词', single: '单练此词'
  };
  function startSession(mode, opts) {
    opts = opts || {};
    var queue = opts.ids ? opts.ids.slice() : queueFor(mode);
    if (!queue.length) {
      session = null;
      if (!opts.silent) {
        notify(mode === 'due' ? '暂无到期复习，干得好。'
          : mode === 'wrong' ? '错词本是空的。'
          : mode === 'fav' ? '还没有收藏或标记难词。'
          : '今日新词已学完，明天继续。');
      }
      if (!opts.noRender) render();
      return;
    }
    session = { mode: mode, queue: queue, idx: 0, done: 0, current: null };
    initCurrent();
    if (!opts.noRender) render();
  }
  function currentWord() {
    if (!session || !session.current) return null;
    return byId.get(session.current.id) || null;
  }
  function distractors(word, field, count) {
    var pool = words.filter(function (w) {
      return w.id !== word.id && w[field] && w[field] !== word[field];
    });
    var sameTopic = pool.filter(function (w) { return w.topic && w.topic === word.topic; });
    var sameLevel = pool.filter(function (w) { return w.level === word.level; });
    var seed = word.id + ':' + field + ':' + dateKey();
    var picked = [];
    var used = {};
    [sameTopic, sameLevel, pool].forEach(function (group) {
      seededShuffle(group, seed).forEach(function (w) {
        if (picked.length >= count || used[w[field]]) return;
        used[w[field]] = true;
        picked.push(w);
      });
    });
    return picked;
  }
  function makeChoice(word, field) {
    var options = distractors(word, field, 3).map(function (w) {
      return { text: w[field], correct: false };
    });
    options.push({ text: word[field], correct: true });
    return {
      options: seededShuffle(options, word.id + ':opt:' + field + ':' + dateKey()),
      answered: false, picked: -1, correct: false
    };
  }
  function clozeOf(word) {
    var ex = word.ex || '';
    var base = word.w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    var re = new RegExp('\\b(' + base + '(?:s|es|ed|ing|d)?)\\b', 'i');
    var m = ex.match(re);
    if (m) {
      return { text: ex.replace(re, '_____'), answer: m[1], hint: word.zh };
    }
    return {
      text: (word.exZh ? '根据中文提示填入英文词：' + word.exZh : '填入表示「' + word.zh + '」的英文词'),
      answer: word.w, hint: word.zh
    };
  }
  function initCurrent() {
    var id = session.queue[session.idx];
    var word = byId.get(id);
    if (!word) { session.current = null; return; }
    session.current = {
      id: id, step: 0, flipped: false, errors: 0,
      choice: makeChoice(word, 'zh'),
      listenMode: 'spelling',
      listenChoice: makeChoice(word, 'w'),
      spelling: { answered: false, correct: false, value: '' },
      cloze: { answered: false, correct: false, value: '', data: clozeOf(word) }
    };
    ui.selectedId = id;
  }
  // Single lapse口径 for word steps, ratings and phrase cloze: interval
  // resets to LADDER[0] and the card is due again in 10 minutes.
  function applyLapse(card) {
    card.interval = 0;
    card.status = 'learning';
    card.last = new Date().toISOString();
    card.due = new Date(Date.now() + 10 * 60000).toISOString();
  }
  function recordAnswer(correct) {
    var cur = session && session.current;
    if (!cur) return;
    var card = ensureCard(cur.id);
    var daily = todayDaily();
    if (card.status === 'new') card.status = 'learning';
    if (correct) { card.correct++; daily.correct++; }
    else {
      card.wrong++; daily.wrong++; cur.errors++;
      // Queue the miss immediately (wrong book + due), even if the user
      // abandons the session before the rating step.
      applyLapse(card);
    }
    save();
  }
  function nextInterval(interval, rating, hadError) {
    // Any wrong step is a lapse, same as rating 不认识: back to LADDER[0].
    if (hadError || rating === 0) return 0;
    var idx = 0;
    LADDER.forEach(function (d, i) { if (interval >= d) idx = i; });
    if (rating === 1) return LADDER[Math.max(1, idx - 1)];
    if (rating === 2) return LADDER[Math.min(LADDER.length - 1, idx + 1)];
    return LADDER[Math.min(LADDER.length - 1, idx + 2)];
  }
  function rate(rating) {
    var cur = session && session.current;
    // 防连点: one rating per card, and no second rating landing on the
    // next card from the same double-click.
    if (!cur || cur.rated || Date.now() - lastRateAt < 350) return;
    cur.rated = true;
    lastRateAt = Date.now();
    var card = ensureCard(cur.id);
    var wasNew = card.seen === 0;
    var hadError = cur.errors > 0;
    if (rating === 0 && !hadError) {
      card.wrong++;
      todayDaily().wrong++;
    }
    var interval = nextInterval(card.interval, rating, hadError);
    card.interval = interval;
    card.seen++;
    card.last = new Date().toISOString();
    card.due = interval === 0
      ? new Date(Date.now() + 10 * 60000).toISOString() // relearn today
      : new Date(Date.now() + interval * DAY_MS).toISOString();
    card.status = interval >= 30 ? 'mastered' : 'learning';
    var daily = todayDaily();
    if (wasNew) daily.new++; else daily.review++;
    touchStreak();
    save();
    session.done++;
    session.idx++;
    if (session.idx >= session.queue.length) {
      var mode = session.mode;
      session = null;
      notify('本轮' + (MODE_LABEL[mode] || '学习') + '完成，连续学习 ' + effectiveStreak() + ' 天。');
      render();
      return;
    }
    initCurrent();
    render();
  }
  function skipCurrent() {
    if (!session || !session.current || session.current.rated
        || Date.now() - lastRateAt < 350) return;
    session.current.rated = true; // 防连点: one skip per card
    lastRateAt = Date.now();
    session.idx++;
    if (session.idx >= session.queue.length) { session = null; render(); return; }
    initCurrent();
    render();
  }

  /* ---------------- rendering: skeleton ---------------- */
  function skeletonHTML() {
    return ''
    + '<div class="vocab-app">'
    +   '<div class="vocab-head">'
    +     '<div><span class="vocab-eyebrow">VOCABULARY · 8000 WORDS</span>'
    +     '<h2 class="vocab-title">单词学习</h2>'
    +     '<p class="vocab-subtitle" id="vocab-subtitle">闪卡 → 选义 → 听写 → 例句填空 → 间隔复习</p></div>'
    +     '<div class="vocab-load-box"><span id="vocab-load-status" role="status">词库待加载</span>'
    +     '<button type="button" class="vocab-btn vocab-btn-ghost" id="vocab-retry" hidden>重试加载</button></div>'
    +   '</div>'

    +   '<div class="vocab-stats" role="group" aria-label="今日单词统计">'
    +     '<button type="button" class="vocab-stat vocab-stat-main" id="vocab-today-new" data-vocab-start="new">'
    +       '<span class="vocab-stat-label">今日新词</span><strong class="vocab-stat-num">–</strong>'
    +       '<span class="vocab-stat-sub"></span></button>'
    +     '<button type="button" class="vocab-stat vocab-stat-due" id="vocab-due" data-vocab-start="due">'
    +       '<span class="vocab-stat-label">到期复习</span><strong class="vocab-stat-num">–</strong>'
    +       '<span class="vocab-stat-sub">点此开始复习</span></button>'
    +     '<button type="button" class="vocab-stat" id="vocab-stat-wrong" data-vocab-start="wrong">'
    +       '<span class="vocab-stat-label">错词本</span><strong class="vocab-stat-num">–</strong>'
    +       '<span class="vocab-stat-sub">答错自动收录</span></button>'
    +     '<button type="button" class="vocab-stat" id="vocab-stat-fav" data-vocab-start="fav">'
    +       '<span class="vocab-stat-label">收藏 / 难词</span><strong class="vocab-stat-num">–</strong>'
    +       '<span class="vocab-stat-sub">点此专项练习</span></button>'
    +     '<div class="vocab-stat vocab-stat-plain" id="vocab-streak">'
    +       '<span class="vocab-stat-label">连续学习</span><strong class="vocab-stat-num">0 天</strong>'
    +       '<span class="vocab-stat-sub">每天学一点</span></div>'
    +     '<div class="vocab-stat vocab-stat-plain" id="vocab-mastery">'
    +       '<span class="vocab-stat-label">掌握情况</span><strong class="vocab-stat-num">–</strong>'
    +       '<span class="vocab-stat-sub"></span></div>'
    +   '</div>'

    +   '<div class="vocab-progress-card">'
    +     '<div class="vocab-progress-row"><span id="vocab-today-progress-text">今日进度</span>'
    +     '<span id="vocab-estimate"></span></div>'
    +     '<div class="vocab-progress" aria-hidden="true"><i id="vocab-today-progress-bar"></i></div>'
    +     '<label class="vocab-setting">每日新词'
    +       '<input id="vocab-new-per-day" type="number" min="1" max="200" step="1" inputmode="numeric"> 个'
    +     '</label>'
    +   '</div>'

    +   '<section class="vocab-panel vocab-session" aria-label="单词学习流程">'
    +     '<div class="vocab-panel-head"><h3>学习流程</h3>'
    +       '<span class="vocab-session-info" id="vocab-session-info"></span></div>'
    +     '<div class="vocab-start-row">'
    +       '<button type="button" class="vocab-btn vocab-btn-dark" data-vocab-start="today">开始今日学习</button>'
    +       '<button type="button" class="vocab-btn" data-vocab-start="new">只学新词</button>'
    +       '<button type="button" class="vocab-btn" data-vocab-start="due">到期复习</button>'
    +       '<button type="button" class="vocab-btn" data-vocab-start="wrong">错词本</button>'
    +       '<button type="button" class="vocab-btn" data-vocab-start="fav">收藏 / 难词</button>'
    +       '<button type="button" class="vocab-btn vocab-btn-ghost" id="vocab-session-exit">结束本轮</button>'
    +     '</div>'
    +     '<ol class="vocab-steps" id="vocab-steps">'
    +       '<li>闪卡</li><li>四选一选义</li><li>听音 / 听写</li><li>例句填空</li><li>熟悉度</li>'
    +     '</ol>'

    +     '<div class="vocab-step-panel" data-vocab-step="0">'
    +       '<div class="vocab-flashcard" id="vocab-flashcard"></div>'
    +       '<div class="vocab-step-actions">'
    +         '<button type="button" class="vocab-btn" id="vocab-flip">翻面看释义</button>'
    +         '<button type="button" class="vocab-btn vocab-btn-dark" data-vocab-next="1">下一步：选义 →</button>'
    +       '</div>'
    +     '</div>'

    +     '<div class="vocab-step-panel" data-vocab-step="1" hidden>'
    +       '<p class="vocab-prompt" id="vocab-choice-prompt"></p>'
    +       '<div class="vocab-choice-list" id="vocab-choice-list"></div>'
    +       '<p class="vocab-feedback" id="vocab-choice-feedback" role="status"></p>'
    +       '<div class="vocab-step-actions">'
    +         '<button type="button" class="vocab-btn vocab-btn-ghost" data-vocab-next="0">← 闪卡</button>'
    +         '<button type="button" class="vocab-btn vocab-btn-dark" data-vocab-next="2">下一步：听音 →</button>'
    +       '</div>'
    +     '</div>'

    +     '<div class="vocab-step-panel" data-vocab-step="2" hidden>'
    +       '<p class="vocab-prompt">听发音，拼出这个词（或切换为听音选词）</p>'
    +       '<div class="vocab-step-actions vocab-listen-actions">'
    +         '<button type="button" class="vocab-btn vocab-btn-dark" id="vocab-listen-play">▶ 播放单词</button>'
    +         '<button type="button" class="vocab-btn" id="vocab-listen-mode">切换为听音选词</button>'
    +       '</div>'
    +       '<div class="vocab-spelling-row" id="vocab-spelling-row">'
    +         '<input id="vocab-spelling-input" type="text" autocomplete="off" autocapitalize="none"'
    +         ' spellcheck="false" placeholder="输入听到的单词" aria-label="听写拼写">'
    +         '<button type="button" class="vocab-btn" id="vocab-spelling-check">检查</button>'
    +         '<button type="button" class="vocab-btn vocab-btn-ghost" id="vocab-spelling-reveal">看答案</button>'
    +       '</div>'
    +       '<div class="vocab-choice-list vocab-listen-choice-list" id="vocab-listen-choice-list" hidden></div>'
    +       '<p class="vocab-feedback" id="vocab-spelling-feedback" role="status"></p>'
    +       '<div class="vocab-step-actions">'
    +         '<button type="button" class="vocab-btn vocab-btn-ghost" data-vocab-next="1">← 选义</button>'
    +         '<button type="button" class="vocab-btn vocab-btn-dark" data-vocab-next="3">下一步：例句填空 →</button>'
    +       '</div>'
    +     '</div>'

    +     '<div class="vocab-step-panel" data-vocab-step="3" hidden>'
    +       '<p class="vocab-prompt">例句填空</p>'
    +       '<p class="vocab-cloze-text" id="vocab-cloze-text"></p>'
    +       '<div class="vocab-spelling-row">'
    +         '<input id="vocab-cloze-input" type="text" autocomplete="off" autocapitalize="none"'
    +         ' spellcheck="false" placeholder="填入空缺的词" aria-label="例句填空">'
    +         '<button type="button" class="vocab-btn" id="vocab-cloze-check">检查</button>'
    +         '<button type="button" class="vocab-btn vocab-btn-ghost" id="vocab-cloze-reveal">看答案</button>'
    +       '</div>'
    +       '<p class="vocab-feedback" id="vocab-cloze-feedback" role="status"></p>'
    +       '<div class="vocab-step-actions">'
    +         '<button type="button" class="vocab-btn vocab-btn-ghost" data-vocab-next="2">← 听音</button>'
    +         '<button type="button" class="vocab-btn vocab-btn-dark" data-vocab-next="4">下一步：熟悉度 →</button>'
    +       '</div>'
    +     '</div>'

    +     '<div class="vocab-step-panel" data-vocab-step="4" hidden>'
    +       '<p class="vocab-prompt" id="vocab-rate-prompt">这个词你有多熟？</p>'
    +       '<div class="vocab-rate-row">'
    +         '<button type="button" class="vocab-rate vocab-rate-0" id="vocab-rate-0" data-vocab-rate="0">不认识</button>'
    +         '<button type="button" class="vocab-rate vocab-rate-1" id="vocab-rate-1" data-vocab-rate="1">模糊</button>'
    +         '<button type="button" class="vocab-rate vocab-rate-2" id="vocab-rate-2" data-vocab-rate="2">认识</button>'
    +         '<button type="button" class="vocab-rate vocab-rate-3" id="vocab-rate-3" data-vocab-rate="3">熟练</button>'
    +       '</div>'
    +       '<p class="vocab-feedback" id="vocab-rate-note" role="status"></p>'
    +       '<div class="vocab-step-actions">'
    +         '<button type="button" class="vocab-btn vocab-btn-ghost" data-vocab-next="3">← 例句填空</button>'
    +         '<button type="button" class="vocab-btn vocab-btn-ghost" id="vocab-skip">跳过此词</button>'
    +       '</div>'
    +     '</div>'
    +   '</section>'

    +   '<section class="vocab-panel vocab-browse" aria-label="词库浏览">'
    +     '<div class="vocab-panel-head"><h3>词库浏览</h3>'
    +       '<span class="vocab-session-info" id="vocab-list-info"></span></div>'
    +     '<div class="vocab-filters">'
    +       '<input id="vocab-search" type="search" placeholder="搜索英文 / 中文 / 搭配" aria-label="搜索单词">'
    +       '<select id="vocab-filter-topic" aria-label="按话题筛选"><option value="">全部话题</option></select>'
    +       '<select id="vocab-filter-level" aria-label="按难度筛选"><option value="">全部难度</option>'
    +         [1, 2, 3, 4, 5].map(function (n) {
              return '<option value="' + n + '">难度 ' + n + '</option>';
            }).join('')
    +       '</select>'
    +       '<select id="vocab-filter-week" aria-label="按周次筛选"><option value="">全部周次</option></select>'
    +       '<select id="vocab-filter-status" aria-label="按状态筛选">'
    +         '<option value="">全部状态</option><option value="new">未学</option>'
    +         '<option value="learning">学习中</option><option value="mastered">已掌握</option>'
    +         '<option value="due">到期复习</option><option value="wrong">错词</option>'
    +         '<option value="fav">收藏</option><option value="hard">难词</option>'
    +       '</select>'
    +     '</div>'
    +     '<div class="vocab-list" id="vocab-list"></div>'
    +     '<div class="vocab-pager">'
    +       '<button type="button" class="vocab-btn" id="vocab-page-prev">← 上一页</button>'
    +       '<span id="vocab-page-info"></span>'
    +       '<button type="button" class="vocab-btn" id="vocab-page-next">下一页 →</button>'
    +     '</div>'
    +     '<div class="vocab-detail" id="vocab-detail"></div>'
    +   '</section>'

    +   '<section class="vocab-panel vocab-phrases" aria-label="短句连读">'
    +     '<div class="vocab-panel-head"><h3>短句连读</h3>'
    +       '<span class="vocab-session-info" id="vocab-phrase-info"></span></div>'
    +     '<p class="vocab-phrase-legend"><span class="vocab-linked">pick‿it‿up</span> 表示连读，'
    +       '<span class="vocab-weak">灰色词</span> 是弱读。慢速 0.65× 先听清连读，常速 0.95× 再跟读。</p>'
    +     '<div class="vocab-filters vocab-phrase-filters">'
    +       '<select id="vocab-phrase-type" aria-label="按短句类型筛选">'
    +         '<option value="">全部短句</option><option value="spoken">口语短句</option>'
    +         '<option value="academic">学术短句</option>'
    +       '</select>'
    +     '</div>'
    +     '<div class="vocab-phrase-list" id="vocab-phrase-list"></div>'
    +     '<div class="vocab-pager">'
    +       '<button type="button" class="vocab-btn" id="vocab-phrase-prev">← 上一页</button>'
    +       '<span id="vocab-phrase-page-info"></span>'
    +       '<button type="button" class="vocab-btn" id="vocab-phrase-next">下一页 →</button>'
    +     '</div>'
    +   '</section>'

    +   '<div class="vocab-toast" role="status" aria-live="polite"></div>'
    + '</div>';
  }

  function $(sel) { return rootEl ? rootEl.querySelector(sel) : null; }
  function $$(sel) { return rootEl ? Array.from(rootEl.querySelectorAll(sel)) : []; }

  function renderLoadStatus() {
    var el = $('#vocab-load-status');
    if (!el) return;
    var m = manifest();
    var total = m ? num(m.total) : 0;
    if (loadState === 'loading') el.textContent = '词库加载中…';
    else if (loadState === 'error') el.textContent = loadError;
    else if (loadState === 'ready') {
      el.textContent = '已加载 ' + words.length + ' 词'
        + (total && total !== words.length ? '（清单共 ' + total + ' 词）' : '')
        + (m && m.version ? ' · 词库 v' + m.version : '')
        + (loadError ? ' · ' + loadError : '');
    } else el.textContent = '词库待加载';
    if (saveError) el.textContent += ' · ' + saveError + '，请导出备份';
    var retry = $('#vocab-retry');
    if (retry) retry.hidden = !(loadState === 'error' || loadError);
  }

  function renderStats() {
    var s = computeStats();
    var setStat = function (sel, numText, subText) {
      var el = $(sel);
      if (!el) return;
      var n = el.querySelector('.vocab-stat-num');
      var sub = el.querySelector('.vocab-stat-sub');
      if (n) n.textContent = numText;
      if (sub && subText != null) sub.textContent = subText;
    };
    setStat('#vocab-today-new', String(s.newRemaining),
      '已学 ' + s.daily.new + ' / ' + s.quota + ' 个');
    setStat('#vocab-due', String(s.due), s.due ? '点此开始复习' : '暂无到期复习');
    setStat('#vocab-stat-wrong', String(s.wrong), s.wrong ? '点此重练错词' : '答错自动收录');
    setStat('#vocab-stat-fav', String(s.favHard), s.favHard ? '点此专项练习' : '在词条上点收藏 / 难词');
    setStat('#vocab-streak', s.streak + ' 天', s.streak ? '保持节奏' : '今天学一个词开始');
    setStat('#vocab-mastery', s.mastered + ' / ' + s.total,
      '已掌握 ' + s.mastered + ' · 学习中 ' + s.learning + ' · 未学 ' + s.unseen);
    var dueBtn = $('#vocab-due');
    if (dueBtn) dueBtn.classList.toggle('vocab-has-due', s.due > 0);

    var pct = s.quota ? Math.min(100, Math.round(s.daily.new / s.quota * 100)) : 0;
    var bar = $('#vocab-today-progress-bar');
    if (bar) bar.style.width = pct + '%';
    var text = $('#vocab-today-progress-text');
    if (text) {
      text.textContent = '今日进度：新词 ' + s.daily.new + '/' + s.quota
        + ' · 复习 ' + s.daily.review + ' · 答对 ' + s.daily.correct
        + ' · 答错 ' + s.daily.wrong + '（' + pct + '%）';
    }
    var est = $('#vocab-estimate');
    if (est) {
      est.textContent = !s.total ? ''
        : s.unseen === 0 ? '全部新词已学完，进入复习巩固阶段'
        : '按每天 ' + s.quota + ' 个新词，预计 ' + s.finishDate
          + ' 学完全部新词（还需约 ' + s.daysLeft + ' 天）';
    }
    var perDay = $('#vocab-new-per-day');
    if (perDay && global.document.activeElement !== perDay) perDay.value = String(s.quota);
    var sub = $('#vocab-subtitle');
    if (sub && s.total) {
      sub.textContent = '共 ' + s.total + ' 词 · 闪卡 → 选义 → 听写 → 例句填空 → 间隔复习（0/1/3/7/14/30/60 天）';
    }
  }

  /* ---------------- rendering: session ---------------- */
  function wordMetaHTML(w) {
    return '<span class="vocab-chip">' + esc(topicLabel(w.topic)) + '</span>'
      + '<span class="vocab-chip">难度 ' + w.level + '</span>'
      + (w.week ? '<span class="vocab-chip">第 ' + w.week + ' 周</span>' : '');
  }
  function favHardButtonsHTML(w) {
    var c = cardOf(w.id);
    return '<button type="button" class="vocab-mini-btn' + (c && c.fav ? ' vocab-on' : '')
      + '" data-vocab-fav="' + esc(w.id) + '" aria-pressed="' + !!(c && c.fav) + '">'
      + (c && c.fav ? '★ 已收藏' : '☆ 收藏') + '</button>'
      + '<button type="button" class="vocab-mini-btn' + (c && c.hard ? ' vocab-on' : '')
      + '" data-vocab-hard="' + esc(w.id) + '" aria-pressed="' + !!(c && c.hard) + '">'
      + (c && c.hard ? '难词 ✓' : '标为难词') + '</button>';
  }
  function renderFlashcard() {
    var box = $('#vocab-flashcard');
    if (!box) return;
    var w = currentWord();
    var flip = $('#vocab-flip');
    if (!w) {
      box.innerHTML = '<p class="vocab-empty">'
        + (loadState === 'loading' ? '词库加载中…'
          : !words.length ? '词库尚未加载，加载后点「开始今日学习」。'
          : '本轮已完成。点上方按钮开始新一轮，或到下方词库浏览。')
        + '</p>';
      if (flip) { flip.disabled = true; flip.textContent = '翻面看释义'; }
      return;
    }
    var cur = session.current;
    if (flip) {
      flip.disabled = false;
      flip.textContent = cur.flipped ? '翻回正面' : '翻面看释义';
    }
    box.classList.toggle('vocab-flipped', cur.flipped);
    if (!cur.flipped) {
      box.innerHTML = '<div class="vocab-card-face vocab-card-front">'
        + '<div class="vocab-card-meta">' + wordMetaHTML(w) + '</div>'
        + '<div class="vocab-card-word">' + esc(w.w) + '</div>'
        + '<div class="vocab-card-ipa">' + esc(w.ipa) + (w.pos ? ' · ' + esc(w.pos) : '') + '</div>'
        + '<div class="vocab-card-actions">'
        +   '<button type="button" class="vocab-btn" data-vocab-speak-word="' + esc(w.id) + '">▶ 听发音</button>'
        +   favHardButtonsHTML(w)
        + '</div>'
        + '<p class="vocab-card-hint">先自己回忆中文意思，再翻面核对。</p>'
        + '</div>';
    } else {
      box.innerHTML = '<div class="vocab-card-face vocab-card-back">'
        + '<div class="vocab-card-meta">' + wordMetaHTML(w) + '</div>'
        + '<div class="vocab-card-word vocab-card-word-small">' + esc(w.w)
        +   ' <span class="vocab-card-ipa">' + esc(w.ipa) + ' ' + esc(w.pos) + '</span></div>'
        + '<p class="vocab-card-zh">' + esc(w.zh) + '</p>'
        + (w.en ? '<p class="vocab-card-en">' + esc(w.en) + '</p>' : '')
        + (w.col ? '<p class="vocab-card-line"><b>搭配</b>' + esc(w.col)
          + ' <button type="button" class="vocab-mini-btn" data-vocab-speak-col="' + esc(w.id) + '">▶ 听搭配</button></p>' : '')
        + (w.ex ? '<p class="vocab-card-line"><b>例句</b>' + esc(w.ex)
          + ' <button type="button" class="vocab-mini-btn" data-vocab-speak-ex="' + esc(w.id) + '">▶ 听例句</button></p>' : '')
        + (w.exZh ? '<p class="vocab-card-line vocab-muted">' + esc(w.exZh) + '</p>' : '')
        + (w.hook ? '<p class="vocab-card-hook">记忆钩子：' + esc(w.hook) + '</p>' : '')
        + '<div class="vocab-card-actions">'
        +   '<button type="button" class="vocab-btn" data-vocab-speak-word="' + esc(w.id) + '">▶ 听发音</button>'
        +   favHardButtonsHTML(w)
        + '</div>'
        + '</div>';
    }
  }
  function choiceListHTML(choice, kind) {
    return choice.options.map(function (opt, i) {
      var cls = 'vocab-choice';
      if (choice.answered && opt.correct) cls += ' vocab-choice-correct';
      if (choice.answered && i === choice.picked && !opt.correct) cls += ' vocab-choice-wrong';
      return '<button type="button" class="' + cls + '" data-vocab-choice="' + kind + ':' + i + '"'
        + (choice.answered ? ' disabled' : '') + '>'
        + '<span class="vocab-choice-key">' + 'ABCD'[i] + '</span>' + esc(opt.text) + '</button>';
    }).join('');
  }
  function feedbackHTML(state, correctText) {
    if (!state.answered) return '';
    return state.correct
      ? '<span class="vocab-ok">答对了。</span>'
      : '<span class="vocab-bad">答错了，已进错词本。</span> 正确答案：<b>' + esc(correctText) + '</b>';
  }
  function renderSession() {
    var info = $('#vocab-session-info');
    var w = currentWord();
    if (info) {
      info.textContent = session && w
        ? (MODE_LABEL[session.mode] || '学习') + ' · 第 ' + (session.idx + 1)
          + ' / ' + session.queue.length + ' 个'
        : (words.length ? '点「开始今日学习」进入流程' : '');
    }
    var step = session && session.current ? session.current.step : 0;
    $$('.vocab-step-panel').forEach(function (panel) {
      panel.hidden = Number(panel.getAttribute('data-vocab-step')) !== step;
    });
    $$('#vocab-steps li').forEach(function (li, i) {
      li.classList.toggle('vocab-step-active', i === step && !!w);
      li.classList.toggle('vocab-step-done', i < step && !!w);
    });
    renderFlashcard();
    if (!w) {
      var cl = $('#vocab-choice-list'); if (cl) cl.innerHTML = '';
      var lcl = $('#vocab-listen-choice-list'); if (lcl) lcl.innerHTML = '';
      return;
    }
    var cur = session.current;
    // Step 1: four-choice meaning.
    var prompt = $('#vocab-choice-prompt');
    if (prompt) {
      prompt.innerHTML = '<b>' + esc(w.w) + '</b> ' + esc(w.ipa) + ' ' + esc(w.pos)
        + ' 的中文意思是？';
    }
    var list = $('#vocab-choice-list');
    if (list) list.innerHTML = choiceListHTML(cur.choice, 'meaning');
    var cf = $('#vocab-choice-feedback');
    if (cf) cf.innerHTML = feedbackHTML(cur.choice, w.zh);
    // Step 2: listening (spelling by default, or listen-and-choose).
    var modeBtn = $('#vocab-listen-mode');
    if (modeBtn) {
      modeBtn.textContent = cur.listenMode === 'spelling' ? '切换为听音选词' : '切换为听写拼写';
    }
    var spellRow = $('#vocab-spelling-row');
    if (spellRow) spellRow.hidden = cur.listenMode !== 'spelling';
    var listenList = $('#vocab-listen-choice-list');
    if (listenList) {
      listenList.hidden = cur.listenMode !== 'choice';
      listenList.innerHTML = choiceListHTML(cur.listenChoice, 'listen');
    }
    var spellInput = $('#vocab-spelling-input');
    if (spellInput) {
      if (global.document.activeElement !== spellInput) spellInput.value = cur.spelling.value;
      spellInput.disabled = cur.spelling.answered;
    }
    var sf = $('#vocab-spelling-feedback');
    if (sf) {
      sf.innerHTML = cur.listenMode === 'choice'
        ? feedbackHTML(cur.listenChoice, w.w)
        : feedbackHTML(cur.spelling, w.w);
    }
    // Step 3: cloze.
    var clozeText = $('#vocab-cloze-text');
    if (clozeText) {
      clozeText.innerHTML = esc(cur.cloze.data.text)
        + (cur.cloze.data.hint ? ' <span class="vocab-muted">（' + esc(cur.cloze.data.hint) + '）</span>' : '');
    }
    var clozeInput = $('#vocab-cloze-input');
    if (clozeInput) {
      if (global.document.activeElement !== clozeInput) clozeInput.value = cur.cloze.value;
      clozeInput.disabled = cur.cloze.answered;
    }
    var zf = $('#vocab-cloze-feedback');
    if (zf) zf.innerHTML = feedbackHTML(cur.cloze, cur.cloze.data.answer);
    // Step 4: rating with next-interval preview.
    var card = cardOf(w.id);
    var interval = card ? card.interval : 0;
    var labels = ['不认识', '模糊', '认识', '熟练'];
    labels.forEach(function (label, r) {
      var btn = $('#vocab-rate-' + r);
      if (!btn) return;
      var next = nextInterval(interval, r, cur.errors > 0);
      btn.disabled = !!cur.rated;
      btn.innerHTML = label + '<small>'
        + (next === 0 ? '今天再练' : next + ' 天后复习') + '</small>';
    });
    var ratePrompt = $('#vocab-rate-prompt');
    if (ratePrompt) {
      ratePrompt.innerHTML = '<b>' + esc(w.w) + '</b>（' + esc(w.zh) + '）你有多熟？';
    }
    var note = $('#vocab-rate-note');
    if (note) {
      note.innerHTML = cur.errors > 0
        ? '<span class="vocab-bad">本词有 ' + cur.errors + ' 处答错，已进错词本，复习间隔将缩短。</span>'
        : '按真实熟悉度选，下次复习时间会自动排好。';
    }
  }

  /* ---------------- rendering: browse & detail ---------------- */
  var TOPIC_LABEL = {
    city: '城市', crime: '犯罪与法律', culture: '文化', daily: '日常生活',
    economy: '经济', education: '教育', emotion: '情感', environment: '环境',
    globalization: '全球化', government: '政府与社会', health: '健康',
    media: '媒体', science: '科学', society: '社会', technology: '科技',
    thinking: '思维', work: '工作'
  };
  function topicLabel(t) { return TOPIC_LABEL[t] || t || '综合'; }
  function topicList() {
    var m = manifest();
    var fromManifest = arr(m && m.topics).map(function (t) {
      return typeof t === 'string' ? t : str(t && (t.name || t.id || t.topic));
    }).filter(Boolean);
    if (fromManifest.length) return fromManifest;
    var seen = {};
    words.forEach(function (w) { if (w.topic) seen[w.topic] = true; });
    return Object.keys(seen).sort();
  }
  function renderFilters() {
    var topicSel = $('#vocab-filter-topic');
    if (topicSel) {
      var curTopic = ui.topic;
      topicSel.innerHTML = '<option value="">全部话题</option>' + topicList().map(function (t) {
        return '<option value="' + esc(t) + '">' + esc(topicLabel(t)) + '</option>';
      }).join('');
      topicSel.value = curTopic;
      ui.topic = topicSel.value;
    }
    var weekSel = $('#vocab-filter-week');
    if (weekSel) {
      var weeks = {};
      words.forEach(function (w) { if (w.week) weeks[w.week] = true; });
      var curWeek = ui.week;
      weekSel.innerHTML = '<option value="">全部周次</option>'
        + Object.keys(weeks).map(Number).sort(function (a, b) { return a - b; })
          .map(function (n) { return '<option value="' + n + '">第 ' + n + ' 周</option>'; }).join('');
      weekSel.value = curWeek;
      ui.week = weekSel.value;
    }
  }
  function statusOf(w) {
    var c = cardOf(w.id);
    if (!c || c.seen === 0) return 'new';
    return c.status === 'mastered' ? 'mastered' : 'learning';
  }
  function statusLabel(w) {
    var c = cardOf(w.id);
    var s = statusOf(w);
    var label = s === 'mastered' ? '已掌握' : s === 'learning' ? '学习中' : '未学';
    if (isWrongCard(c)) label += ' · 错 ' + c.wrong;
    if (isDue(w.id)) label += ' · 到期';
    return label;
  }
  function filteredWords() {
    var q = ui.query.trim().toLowerCase();
    return words.filter(function (w) {
      if (ui.topic && w.topic !== ui.topic) return false;
      if (ui.level && w.level !== Number(ui.level)) return false;
      if (ui.week && w.week !== Number(ui.week)) return false;
      if (ui.status) {
        var c = cardOf(w.id);
        if (ui.status === 'due') { if (!isDue(w.id)) return false; }
        else if (ui.status === 'wrong') { if (!isWrongCard(c)) return false; }
        else if (ui.status === 'fav') { if (!c || !c.fav) return false; }
        else if (ui.status === 'hard') { if (!c || !c.hard) return false; }
        else if (statusOf(w) !== ui.status) return false;
      }
      if (q) {
        var hay = (w.w + ' ' + w.zh + ' ' + w.en + ' ' + w.col + ' ' + w.topic + ' ' + topicLabel(w.topic)).toLowerCase();
        if (hay.indexOf(q) < 0) return false;
      }
      return true;
    });
  }
  function renderList() {
    var box = $('#vocab-list');
    if (!box) return;
    var list = filteredWords();
    var pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
    if (ui.page > pages) ui.page = pages;
    if (ui.page < 1) ui.page = 1;
    var start = (ui.page - 1) * PAGE_SIZE;
    var pageItems = list.slice(start, start + PAGE_SIZE);
    var info = $('#vocab-list-info');
    if (info) {
      info.textContent = words.length
        ? '筛选出 ' + list.length + ' 词 · 每页 ' + PAGE_SIZE + ' 个'
        : '';
    }
    if (!pageItems.length) {
      box.innerHTML = '<p class="vocab-empty">'
        + (words.length ? '没有符合条件的词，换个关键词或筛选试试。' : '词库加载后这里会列出全部单词。')
        + '</p>';
    } else {
      box.innerHTML = pageItems.map(function (w) {
        var c = cardOf(w.id);
        return '<article class="vocab-item' + (ui.selectedId === w.id ? ' vocab-item-selected' : '')
          + '" data-vocab-select="' + esc(w.id) + '" tabindex="0" role="button" aria-label="查看 '
          + esc(w.w) + ' 详情">'
          + '<div class="vocab-item-main"><b>' + esc(w.w) + '</b>'
          +   '<span class="vocab-item-ipa">' + esc(w.ipa) + ' ' + esc(w.pos) + '</span>'
          +   '<span class="vocab-item-zh">' + esc(w.zh) + '</span></div>'
          + '<div class="vocab-item-meta">' + wordMetaHTML(w)
          +   '<span class="vocab-chip vocab-chip-status vocab-status-' + statusOf(w) + '">'
          +   esc(statusLabel(w)) + '</span>'
          +   (c && c.fav ? '<span class="vocab-chip">★</span>' : '')
          +   (c && c.hard ? '<span class="vocab-chip">难</span>' : '')
          + '</div>'
          + '<div class="vocab-item-actions">'
          +   '<button type="button" class="vocab-mini-btn" data-vocab-speak-word="' + esc(w.id) + '">▶</button>'
          +   favHardButtonsHTML(w)
          + '</div>'
          + '</article>';
      }).join('');
    }
    var pageInfo = $('#vocab-page-info');
    if (pageInfo) pageInfo.textContent = '第 ' + ui.page + ' / ' + pages + ' 页';
    var prev = $('#vocab-page-prev');
    var next = $('#vocab-page-next');
    if (prev) prev.disabled = ui.page <= 1;
    if (next) next.disabled = ui.page >= pages;
  }
  function renderDetail() {
    var box = $('#vocab-detail');
    if (!box) return;
    var w = byId.get(ui.selectedId) || filteredWords()[0] || words[0];
    if (!w) { box.innerHTML = ''; return; }
    ui.selectedId = w.id;
    var c = cardOf(w.id);
    var dueText = c && parseTime(c.due)
      ? new Date(parseTime(c.due)).toLocaleString('zh-CN', { hour12: false }) : '—';
    box.innerHTML = '<div class="vocab-detail-head"><div>'
      + '<span class="vocab-eyebrow">词条详情</span>'
      + '<h4>' + esc(w.w) + ' <span class="vocab-item-ipa">' + esc(w.ipa) + ' ' + esc(w.pos) + '</span></h4>'
      + '</div><div class="vocab-item-meta">' + wordMetaHTML(w)
      + '<span class="vocab-chip vocab-chip-status vocab-status-' + statusOf(w) + '">'
      + esc(statusLabel(w)) + '</span></div></div>'
      + '<p class="vocab-card-zh">' + esc(w.zh) + '</p>'
      + (w.en ? '<p class="vocab-card-en">' + esc(w.en) + '</p>' : '')
      + (w.col ? '<p class="vocab-card-line"><b>搭配</b>' + esc(w.col) + '</p>' : '')
      + (w.ex ? '<p class="vocab-card-line"><b>例句</b>' + esc(w.ex) + '</p>' : '')
      + (w.exZh ? '<p class="vocab-card-line vocab-muted">' + esc(w.exZh) + '</p>' : '')
      + (w.hook ? '<p class="vocab-card-hook">记忆钩子：' + esc(w.hook) + '</p>' : '')
      + '<p class="vocab-detail-srs">已学 ' + (c ? c.seen : 0) + ' 次 · 答对 ' + (c ? c.correct : 0)
      + ' · 答错 ' + (c ? c.wrong : 0) + ' · 当前间隔 ' + (c ? c.interval : 0)
      + ' 天 · 下次复习 ' + dueText + '</p>'
      + '<div class="vocab-card-actions">'
      +   '<button type="button" class="vocab-btn" data-vocab-speak-word="' + esc(w.id) + '">▶ 听单词</button>'
      +   (w.col ? '<button type="button" class="vocab-btn" data-vocab-speak-col="' + esc(w.id) + '">▶ 听搭配</button>' : '')
      +   (w.ex ? '<button type="button" class="vocab-btn" data-vocab-speak-ex="' + esc(w.id) + '">▶ 听例句</button>' : '')
      +   favHardButtonsHTML(w)
      +   '<button type="button" class="vocab-btn vocab-btn-dark" data-vocab-study-one="' + esc(w.id) + '">立即学习此词</button>'
      + '</div>';
  }

  /* ---------------- rendering: phrases ---------------- */
  function weakSet(p) {
    var set = {};
    arr(p.weak).forEach(function (w) { set[normAnswer(w)] = true; });
    return set;
  }
  function linkedHTML(p) {
    var weak = weakSet(p);
    var text = str(p.linked) || str(p.en);
    return text.split(/\s+/).filter(Boolean).map(function (token) {
      var parts = token.split('‿');
      if (parts.length > 1) {
        var inner = parts.map(function (part) {
          var clean = normAnswer(part);
          return weak[clean]
            ? '<span class="vocab-weak">' + esc(part) + '</span>'
            : esc(part);
        }).join('<span class="vocab-link-mark">‿</span>');
        return '<span class="vocab-linked">' + inner + '</span>';
      }
      return weak[normAnswer(token)]
        ? '<span class="vocab-weak">' + esc(token) + '</span>'
        : esc(token);
    }).join(' ');
  }
  // Dictation cloze: blank the weak words (fallback: linked parts, else the
  // last content word). Returns {text, answers:[...]}.
  function phraseCloze(p) {
    var weak = weakSet(p);
    var tokens = str(p.en).split(/\s+/).filter(Boolean);
    var answers = [];
    var blanked = tokens.map(function (token) {
      var m = token.match(/^([^A-Za-z']*)([A-Za-z']+)([^A-Za-z']*)$/);
      if (m && weak[normAnswer(m[2])]) {
        answers.push(m[2]);
        return m[1] + '_____' + m[3];
      }
      return token;
    });
    if (!answers.length && tokens.length) {
      for (var i = tokens.length - 1; i >= 0; i--) {
        var m2 = tokens[i].match(/^([^A-Za-z']*)([A-Za-z']+)([^A-Za-z']*)$/);
        if (m2 && m2[2].length > 2) {
          answers.push(m2[2]);
          blanked[i] = m2[1] + '_____' + m2[3];
          break;
        }
      }
    }
    return { text: blanked.join(' '), answers: answers };
  }
  function filteredPhrases() {
    return phrases().filter(function (p) {
      if (!ui.phraseType) return true;
      if (ui.phraseType === 'spoken') return p.type === 'spoken' || p.type === 'speaking';
      return p.type === ui.phraseType;
    });
  }
  // Phrase list renders (and its data file loads) only on idle after the
  // word cards are on screen, so it never blocks entering the vocab page.
  function ensurePhrases() {
    if (phrases().length) return Promise.resolve(phrases());
    if (phrasesLoadPromise) return phrasesLoadPromise;
    var m = manifest();
    var url = str(m && (m.phrasesUrl || m.phrases)) || (m ? 'vocab-phrases.js' : '');
    if (!url) return Promise.resolve(phrases());
    phrasesLoadPromise = loadScript(url)
      .then(function () { phraseLoadError = ''; return phrases(); })
      .catch(function () {
        phrasesLoadPromise = null; // allow a later retry
        phraseLoadError = '短句加载失败，可刷新重试';
        return phrases();
      });
    return phrasesLoadPromise;
  }
  function schedulePhraseRender() {
    if (!rootEl || phrasesRendered || phraseRenderScheduled) return;
    if (loadState !== 'ready' && loadState !== 'error') return;
    phraseRenderScheduled = true;
    var run = function () {
      phraseRenderScheduled = false;
      if (!rootEl || phrasesRendered) return;
      ensurePhrases().then(function () {
        if (rootEl && !phrasesRendered) renderPhrases();
      });
    };
    if (typeof global.requestIdleCallback === 'function') {
      global.requestIdleCallback(run, { timeout: 800 });
    } else {
      setTimeout(run, 50);
    }
  }
  function renderPhrases() {
    var box = $('#vocab-phrase-list');
    if (!box) return;
    phrasesRendered = true;
    var list = filteredPhrases();
    var pages = Math.max(1, Math.ceil(list.length / PHRASE_PAGE_SIZE));
    if (ui.phrasePage > pages) ui.phrasePage = pages;
    if (ui.phrasePage < 1) ui.phrasePage = 1;
    var start = (ui.phrasePage - 1) * PHRASE_PAGE_SIZE;
    var pageItems = list.slice(start, start + PHRASE_PAGE_SIZE);
    var info = $('#vocab-phrase-info');
    if (info) {
      var phraseWrong = computeStats().phraseWrong;
      info.textContent = phrases().length
        ? '共 ' + phrases().length + ' 句 · 筛选出 ' + list.length + ' 句'
          + (phraseWrong ? ' · 短句复习 ' + phraseWrong + ' 句' : '')
        : phraseLoadError;
    }
    if (!pageItems.length) {
      box.innerHTML = '<p class="vocab-empty">短句数据尚未加载（window.IELTS_VOCAB_PHRASES）。</p>';
    } else {
      box.innerHTML = pageItems.map(function (p) {
        var cloze = phraseCloze(p);
        var timing = shadowTimer && shadowTimer.phraseId === String(p.id);
        return '<article class="vocab-phrase" data-vocab-phrase="' + esc(p.id) + '">'
          + '<div class="vocab-phrase-meta">'
          +   '<span class="vocab-chip">' + (p.type === 'academic' ? '学术' : '口语') + '</span>'
          +   (p.topic ? '<span class="vocab-chip">' + esc(topicLabel(p.topic)) + '</span>' : '')
          +   (p.level ? '<span class="vocab-chip">'
          +     (num(p.level) > 5 ? 'Band ' + esc(p.level) : '难度 ' + esc(p.level))
          +     '</span>' : '')
          + '</div>'
          + '<p class="vocab-phrase-en">' + linkedHTML(p) + '</p>'
          + '<p class="vocab-phrase-zh">' + esc(p.zh) + '</p>'
          + (p.note ? '<p class="vocab-phrase-note">' + esc(p.note) + '</p>' : '')
          + '<div class="vocab-phrase-actions">'
          +   '<button type="button" class="vocab-btn" data-vocab-phrase-speak="' + esc(p.id) + ':0.65">▶ 慢速 0.65×</button>'
          +   '<button type="button" class="vocab-btn" data-vocab-phrase-speak="' + esc(p.id) + ':0.95">▶ 常速 0.95×</button>'
          +   '<button type="button" class="vocab-btn" data-vocab-shadow="' + esc(p.id) + '">'
          +     (timing ? '■ 停止跟读' : '跟读计时') + '</button>'
          +   '<span class="vocab-shadow-time" data-vocab-shadow-time="' + esc(p.id) + '">'
          +     (timing ? '00:00.0' : '') + '</span>'
          + '</div>'
          + '<div class="vocab-phrase-dictation">'
          +   '<p class="vocab-cloze-text">' + esc(cloze.text) + '</p>'
          +   '<div class="vocab-spelling-row">'
          +     '<input class="vocab-phrase-input" type="text" autocomplete="off" autocapitalize="none"'
          +     ' spellcheck="false" placeholder="听写填空：填入空缺词（多个用空格隔开）"'
          +     ' aria-label="短句听写填空" data-vocab-phrase-input="' + esc(p.id) + '">'
          +     '<button type="button" class="vocab-btn" data-vocab-phrase-check="' + esc(p.id) + '">检查</button>'
          +   '</div>'
          +   '<p class="vocab-feedback" data-vocab-phrase-feedback="' + esc(p.id) + '" role="status"></p>'
          + '</div>'
          + '</article>';
      }).join('');
    }
    var pageInfo = $('#vocab-phrase-page-info');
    if (pageInfo) pageInfo.textContent = '第 ' + ui.phrasePage + ' / ' + pages + ' 页';
    var prev = $('#vocab-phrase-prev');
    var next = $('#vocab-phrase-next');
    if (prev) prev.disabled = ui.phrasePage <= 1;
    if (next) next.disabled = ui.phrasePage >= pages;
  }

  /* ---------------- events ---------------- */
  function speakWordPart(id, part) {
    var w = byId.get(id);
    if (!w) return;
    if (part === 'col') speak(w.col.replace(/[;；、/]/g, '. '), 0.9);
    else if (part === 'ex') speak(w.ex, 0.9);
    else speak(w.w, 0.85);
  }
  function toggleFlag(id, flag) {
    var card = ensureCard(id);
    card[flag] = !card[flag];
    save();
    render();
  }
  function answerChoice(kind, index) {
    var cur = session && session.current;
    var w = currentWord();
    if (!cur || !w) return;
    var choice = kind === 'listen' ? cur.listenChoice : cur.choice;
    if (choice.answered) return;
    choice.answered = true;
    choice.picked = index;
    choice.correct = !!(choice.options[index] && choice.options[index].correct);
    recordAnswer(choice.correct);
    render();
  }
  function checkSpelling(reveal) {
    var cur = session && session.current;
    var w = currentWord();
    if (!cur || !w || cur.spelling.answered) return;
    var input = $('#vocab-spelling-input');
    cur.spelling.value = input ? input.value : '';
    cur.spelling.answered = true;
    cur.spelling.correct = !reveal && normAnswer(cur.spelling.value) === normAnswer(w.w);
    recordAnswer(cur.spelling.correct);
    render();
  }
  function checkCloze(reveal) {
    var cur = session && session.current;
    if (!cur || cur.cloze.answered) return;
    var input = $('#vocab-cloze-input');
    cur.cloze.value = input ? input.value : '';
    cur.cloze.answered = true;
    cur.cloze.correct = !reveal
      && normAnswer(cur.cloze.value) === normAnswer(cur.cloze.data.answer);
    recordAnswer(cur.cloze.correct);
    render();
  }
  function attrSel(name, value) {
    return '[' + name + '="' + String(value).replace(/["\\]/g, '\\$&') + '"]';
  }
  function phraseById(id) {
    return phrases().filter(function (p) { return String(p.id) === String(id); })[0] || null;
  }
  function stopShadow() {
    if (shadowTimer) {
      clearInterval(shadowTimer.handle);
      shadowTimer = null;
    }
  }
  function toggleShadow(id) {
    if (shadowTimer && shadowTimer.phraseId === String(id)) {
      stopShadow();
      renderPhrases();
      return;
    }
    stopShadow();
    var startedAt = Date.now();
    shadowTimer = { phraseId: String(id), startedAt: startedAt, handle: null };
    shadowTimer.handle = setInterval(function () {
      var el = rootEl && rootEl.querySelector(attrSel('data-vocab-shadow-time', id));
      if (!el) { stopShadow(); return; }
      var sec = (Date.now() - startedAt) / 1000;
      var m = String(Math.floor(sec / 60)).padStart(2, '0');
      var s = (sec % 60).toFixed(1).padStart(4, '0');
      el.textContent = m + ':' + s;
    }, 100);
    renderPhrases();
  }
  function checkPhrase(id) {
    var p = phraseById(id);
    if (!p || !rootEl) return;
    var input = rootEl.querySelector(attrSel('data-vocab-phrase-input', id));
    var fb = rootEl.querySelector(attrSel('data-vocab-phrase-feedback', id));
    var cloze = phraseCloze(p);
    var ok = normAnswer(input ? input.value : '') === normAnswer(cloze.answers.join(' '));
    var attempt = phraseAttempts[String(id)]
      || (phraseAttempts[String(id)] = { wrongCounted: false, correctCounted: false });
    if (ok) {
      if (fb) {
        fb.innerHTML = '<span class="vocab-ok">填对了，跟读一遍巩固连读。</span>';
      }
      if (!attempt.correctCounted) {
        attempt.correctCounted = true;
        attempt.wrongCounted = false;
        var existing = cardOf('phrase:' + id);
        if (existing && isWrongCard(existing)) {
          // Advance along the same LADDER; mastered exits the queue.
          var next = nextInterval(existing.interval, 2, false);
          existing.interval = next;
          existing.seen++;
          existing.correct++;
          existing.last = new Date().toISOString();
          existing.due = new Date(Date.now() + next * DAY_MS).toISOString();
          existing.status = next >= 30 ? 'mastered' : 'learning';
          todayDaily().correct++;
        }
        touchStreak(); save(); renderStats();
      }
    } else {
      if (fb) {
        fb.innerHTML = '<span class="vocab-bad">不对，已进短句复习队列。</span> 空缺词是：<b>'
          + esc(cloze.answers.join(' ')) + '</b>';
      }
      if (!attempt.wrongCounted) {
        attempt.wrongCounted = true;
        attempt.correctCounted = false;
        var card = ensureCard('phrase:' + id);
        card.wrong++;
        card.seen++;
        todayDaily().wrong++;
        applyLapse(card); // same口径 as word misses: due in 10 minutes
        touchStreak(); save(); renderStats();
      }
    }
  }

  function onClick(event) {
    if (event.currentTarget && event.currentTarget !== rootEl) return;
    var t = event.target;
    var closest = function (sel) { return t.closest ? t.closest(sel) : null; };
    var el;

    if ((el = closest('[data-vocab-start]'))) {
      startSession(el.getAttribute('data-vocab-start'));
      return;
    }
    if (closest('#vocab-retry')) { load(true); return; }
    if (closest('#vocab-session-exit')) { session = null; render(); return; }
    if (closest('#vocab-flip')) {
      if (session && session.current) {
        session.current.flipped = !session.current.flipped;
        renderSession();
      }
      return;
    }
    if ((el = closest('[data-vocab-next]'))) {
      if (session && session.current) {
        session.current.step = Number(el.getAttribute('data-vocab-next'));
        renderSession();
        if (session.current.step === 2) {
          var w = currentWord();
          if (w) speak(w.w, 0.85);
        }
      }
      return;
    }
    if ((el = closest('[data-vocab-choice]'))) {
      var parts = el.getAttribute('data-vocab-choice').split(':');
      answerChoice(parts[0], Number(parts[1]));
      return;
    }
    if (closest('#vocab-listen-play')) {
      var lw = currentWord();
      if (lw) speak(lw.w, 0.85);
      return;
    }
    if (closest('#vocab-listen-mode')) {
      if (session && session.current) {
        session.current.listenMode =
          session.current.listenMode === 'spelling' ? 'choice' : 'spelling';
        renderSession();
      }
      return;
    }
    if (closest('#vocab-spelling-check')) { checkSpelling(false); return; }
    if (closest('#vocab-spelling-reveal')) { checkSpelling(true); return; }
    if (closest('#vocab-cloze-check')) { checkCloze(false); return; }
    if (closest('#vocab-cloze-reveal')) { checkCloze(true); return; }
    if ((el = closest('[data-vocab-rate]'))) {
      rate(Number(el.getAttribute('data-vocab-rate')));
      return;
    }
    if (closest('#vocab-skip')) { skipCurrent(); return; }
    if ((el = closest('[data-vocab-speak-word]'))) {
      speakWordPart(el.getAttribute('data-vocab-speak-word'), 'word'); return;
    }
    if ((el = closest('[data-vocab-speak-col]'))) {
      speakWordPart(el.getAttribute('data-vocab-speak-col'), 'col'); return;
    }
    if ((el = closest('[data-vocab-speak-ex]'))) {
      speakWordPart(el.getAttribute('data-vocab-speak-ex'), 'ex'); return;
    }
    if ((el = closest('[data-vocab-fav]'))) { toggleFlag(el.getAttribute('data-vocab-fav'), 'fav'); return; }
    if ((el = closest('[data-vocab-hard]'))) { toggleFlag(el.getAttribute('data-vocab-hard'), 'hard'); return; }
    if ((el = closest('[data-vocab-study-one]'))) {
      startSession('single', { ids: [el.getAttribute('data-vocab-study-one')] });
      var panel = $('.vocab-session');
      if (panel && panel.scrollIntoView) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if ((el = closest('[data-vocab-phrase-speak]'))) {
      var raw = el.getAttribute('data-vocab-phrase-speak');
      var cut = raw.lastIndexOf(':');
      var phrase = phraseById(raw.slice(0, cut));
      if (phrase) speak(phrase.en, Number(raw.slice(cut + 1)) || 0.95);
      return;
    }
    if ((el = closest('[data-vocab-shadow]'))) {
      toggleShadow(el.getAttribute('data-vocab-shadow')); return;
    }
    if ((el = closest('[data-vocab-phrase-check]'))) {
      checkPhrase(el.getAttribute('data-vocab-phrase-check')); return;
    }
    if (closest('#vocab-page-prev')) { ui.page--; renderList(); return; }
    if (closest('#vocab-page-next')) { ui.page++; renderList(); return; }
    if (closest('#vocab-phrase-prev')) { stopShadow(); ui.phrasePage--; renderPhrases(); return; }
    if (closest('#vocab-phrase-next')) { stopShadow(); ui.phrasePage++; renderPhrases(); return; }
    if ((el = closest('[data-vocab-select]'))) {
      ui.selectedId = el.getAttribute('data-vocab-select');
      renderList();
      renderDetail();
    }
  }

  var searchTimer = null;
  function onInput(event) {
    if (event.currentTarget && event.currentTarget !== rootEl) return;
    var t = event.target;
    if (t.id === 'vocab-search') {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(function () {
        ui.query = t.value;
        ui.page = 1;
        renderList();
      }, 120);
    } else if (t.id === 'vocab-spelling-input' && session && session.current) {
      session.current.spelling.value = t.value;
    } else if (t.id === 'vocab-cloze-input' && session && session.current) {
      session.current.cloze.value = t.value;
    }
  }
  function onChange(event) {
    if (event.currentTarget && event.currentTarget !== rootEl) return;
    var t = event.target;
    if (t.id === 'vocab-filter-topic') { ui.topic = t.value; ui.page = 1; renderList(); }
    else if (t.id === 'vocab-filter-level') { ui.level = t.value; ui.page = 1; renderList(); }
    else if (t.id === 'vocab-filter-week') { ui.week = t.value; ui.page = 1; renderList(); }
    else if (t.id === 'vocab-filter-status') { ui.status = t.value; ui.page = 1; renderList(); }
    else if (t.id === 'vocab-phrase-type') {
      stopShadow(); ui.phraseType = t.value; ui.phrasePage = 1; renderPhrases();
    } else if (t.id === 'vocab-new-per-day') {
      var n = Math.min(200, Math.max(1, Math.round(num(t.value, 22)) || 22));
      V().settings.newPerDay = n;
      save();
      notify('每日新词已设为 ' + n + ' 个。');
      render();
    }
  }
  function onKeydown(event) {
    if (event.currentTarget && event.currentTarget !== rootEl) return;
    var t = event.target;
    if (event.key === 'Enter') {
      if (t.id === 'vocab-spelling-input') { event.preventDefault(); checkSpelling(false); }
      else if (t.id === 'vocab-cloze-input') { event.preventDefault(); checkCloze(false); }
      else if (t.classList && t.classList.contains('vocab-phrase-input')) {
        event.preventDefault();
        checkPhrase(t.getAttribute('data-vocab-phrase-input'));
      } else if (t.id === 'vocab-search') {
        event.preventDefault();
        ui.query = t.value; ui.page = 1; renderList();
      }
    }
    if ((event.key === 'Enter' || event.key === ' ')
        && t.getAttribute && t.getAttribute('data-vocab-select')
        && t.tagName !== 'BUTTON' && t.tagName !== 'INPUT') {
      event.preventDefault();
      ui.selectedId = t.getAttribute('data-vocab-select');
      renderList();
      renderDetail();
    }
  }

  /* ---------------- public API ---------------- */
  function getReminderData() {
    if (!vocab) resolveVocab(); else syncHost(false);
    var s = computeStats();
    return {
      due: s.due, wrong: s.wrong,
      phraseDue: s.phraseDue, phraseWrong: s.phraseWrong,
      totalDue: s.due + s.phraseDue,
      newRemaining: s.newRemaining, streak: s.streak, seeds: s.seeds,
      dailyNew: s.daily.new, quota: s.quota,
      updatedAt: V().updatedAt || null
    };
  }
  function getDueCount() { return getReminderData().due; }
  function render() {
    if (!rootEl) return;
    // Pick up a host registered after mount, or host state replaced by an
    // import: host wins, the stale session is dropped, mirror stays clear.
    var replaced = !vocab ? (resolveVocab(), false) : syncHost(true) === 'replaced';
    if (replaced && words.length && !session) {
      autoStarted = true;
      startSession('today', { silent: true, noRender: true });
    }
    renderLoadStatus();
    renderStats();
    renderSession();
    renderList();
    renderDetail();
    if (phrasesRendered) renderPhrases(); else schedulePhraseRender();
  }
  function resetUiState() {
    session = null;
    autoStarted = false;
    stopShadow();
    phraseAttempts = {};
    ui = {
      query: '', topic: '', level: '', week: '', status: '', page: 1,
      phraseType: '', phrasePage: 1, selectedId: ''
    };
  }
  // Re-read host state as authoritative (clears the own mirror, drops the
  // in-memory session) and re-render. Call after a backup import / clear.
  // Does not delete host progress by itself.
  function reset() {
    resetUiState();
    resolveVocab();
    if (rootEl && words.length) {
      autoStarted = true;
      startSession('today', { silent: true, noRender: true });
    }
    render();
    return getReminderData();
  }
  // Full remount: reset() plus a fresh skeleton (optionally on a new root).
  function remount(root) {
    var target = root || rootEl;
    if (!target) return reset();
    var sameRoot = target === rootEl && !!target.querySelector('.vocab-app');
    resetUiState();
    phrasesRendered = false;
    rootEl = target;
    resolveVocab();
    rootEl.innerHTML = skeletonHTML();
    if (!sameRoot) {
      rootEl.addEventListener('click', onClick);
      rootEl.addEventListener('input', onInput);
      rootEl.addEventListener('change', onChange);
      rootEl.addEventListener('keydown', onKeydown);
    }
    renderFilters();
    if (words.length) {
      autoStarted = true;
      startSession('today', { silent: true, noRender: true });
    }
    render();
    load();
    return getReminderData();
  }
  function mount(root) {
    if (!root) return;
    if (rootEl === root && root.querySelector('.vocab-app')) { render(); return; }
    stopShadow();
    rootEl = root;
    phrasesRendered = false;
    resolveVocab();
    rootEl.innerHTML = skeletonHTML();
    rootEl.addEventListener('click', onClick);
    rootEl.addEventListener('input', onInput);
    rootEl.addEventListener('change', onChange);
    rootEl.addEventListener('keydown', onKeydown);
    renderFilters();
    render();
    load();
  }

  global.IELTSVocab = {
    mount: mount, render: render, load: load,
    remount: remount, reset: reset,
    getDueCount: getDueCount, getReminderData: getReminderData,
    startTopic: startTopic, consumeSeeds: consumeSeeds
  };

  // Convenience: auto-mount when the host page provides a container.
  function autoMount() {
    var el = global.document
      && (global.document.querySelector('#vocab-root')
        || global.document.querySelector('[data-vocab-root]'));
    if (el && !rootEl) mount(el);
  }
  if (global.document) {
    if (global.document.readyState === 'loading') {
      global.document.addEventListener('DOMContentLoaded', autoMount);
    } else {
      autoMount();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
