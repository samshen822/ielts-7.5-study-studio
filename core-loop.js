'use strict';
/* IELTS 7.5 Study Studio v0.5.0 — core learning loop (@Sam).
 *
 * Pure, dependency-free helpers shared by app.js and Node tests:
 *   diagnostic/attempts -> weakness profile -> daily queue assembly
 *   -> milestone Band gap -> wrong-answer vocabulary seeds.
 * No DOM, no storage, no network: every function is deterministic for
 * a given input so the daily queue can be unit-tested exactly.
 */
(function (global) {
  const arr = (v) => (Array.isArray(v) ? v : []);
  const isObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
  const num = (v, fallback = 0) => (Number.isFinite(Number(v)) ? Number(v) : fallback);
  const str = (v) => (typeof v === 'string' ? v : '');

  /* ------------------------------------------------------------------ */
  /* Topic normalisation                                                 */
  /* Listening/reading topics are per-passage ("wetland birds and        */
  /* migration"), which is far too granular for weakness statistics:     */
  /* one passage = 13 questions on a topic the learner may never see     */
  /* again. Map every topic onto a broad IELTS topic bucket first.       */
  /* ------------------------------------------------------------------ */
  const TOPIC_RULES = [
    ['crime', ['crime', 'criminal', 'prison', 'police', '犯罪']],
    ['education', ['education', 'school', 'university', 'student', 'learning', 'teacher', 'academic', 'classroom', 'library', 'curriculum', 'degree', 'exam', '教育', '学校', '教师', '学习', '学生', '课程', '图书馆', '考试', '学位', '教材', '班级', '留学', '终身学习']],
    ['environment', ['environment', 'climate', 'energy', 'recycl', 'waste', 'plastic', 'carbon', 'wetland', 'glacier', 'coral', 'ocean', 'forest', 'tree', 'garden', 'wildlife', 'biodiversity', 'pollution', 'renewable', 'honeybee', 'desert agriculture', 'green roof', '环保', '环境', '气候', '能源', '回收', '塑料', '自然保护', '绿化', '新能源']],
    ['health', ['health', 'sleep', 'medical', 'doctor', 'hospital', 'therapy', 'vaccine', 'exercise', 'diet', 'mental', 'antibiotic', 'physiotherapy', 'appointment', '健康', '睡眠', '医疗', '运动', '饮食', '心理', '疫苗', '预防医学']],
    ['technology', ['technology', 'artificial intelligence', 'computer', 'digital', 'online', 'internet', 'machine', 'robot', 'software', 'computing', 'chatbot', '科技', '人工智能', '网络', '数字', '机器人', '在线', '隐私']],
    ['media', ['media', 'news', 'social media', 'advertis', '媒体', '新闻', '广告', '社交媒体']],
    ['government', ['government', 'policy', 'law', 'regulation', 'public sector', 'tax', 'moot', '政府', '政策', '法律', '公共空间', '私家车限制']],
    ['economy', ['economy', 'money', 'business', 'market', 'employment', 'gig', 'cashless', 'currency', 'bank', 'salary', 'income', '经济', '商业', '就业', '薪资', '企业', '小企业', '全球化与本地就业']],
    ['culture', ['culture', 'museum', 'history', 'art', 'music', 'theatre', 'language', 'heritage', 'archaeology', 'lighthouse', 'cartography', 'roman', '文化', '博物馆', '历史', '艺术', '音乐', '语言', '传统', '节日', '阅读习惯']],
    ['city', ['city', 'urban', 'transport', 'housing', 'renting', 'traffic', 'cycling', 'infrastructure', 'park', 'neighbourhood', '城市', '交通', '住房', '公园', '社区', '高层建筑', '步行']],
    ['work', ['work', 'career', 'workplace', 'colleague', 'meeting', 'remote work', 'job', '工作', '职业', '同事', '会议', '远程团队', '创业', '退休']],
    ['science', ['science', 'research', 'biology', 'astronomy', 'space', 'engineering', 'volcano', 'oceanography', 'glacier monitoring', '科学', '研究', '工程', '太空']],
    ['society', ['society', 'family', 'children', 'elderly', 'loneliness', 'population', '社会', '家庭', '儿童', '老人', '代际', '育儿', '独居', '邻里']],
    ['language', ['verbs', 'adjectives', 'nouns', 'phrases and linking', 'academic stance', 'agreement', 'articles', 'quantifiers', 'comparison', 'tenses', 'modals', 'passive', 'relative clauses', 'conditionals', 'prepositions', 'linking words', 'reported speech', 'participles', 'grammar', '词汇', '语法']],
    ['daily', ['daily', 'home', 'travel', 'shopping', 'hobby', 'food', 'hotel', 'car rental', '日常', '旅行', '购物', '爱好', '家务', '做饭', '宠物', '季节']]
  ];
  const TOPIC_LABELS = {
    education: '教育', environment: '环境', health: '健康', technology: '科技',
    economy: '经济', society: '社会', culture: '文化', city: '城市与交通',
    work: '工作', government: '政府与政策', media: '媒体', science: '科学',
    crime: '犯罪与法律', language: '语言基础', daily: '日常生活'
  };
  // Broad topic -> vocab-module topic bucket (8008-word lexicon topics).
  const VOCAB_TOPIC = {
    education: 'education', environment: 'environment', health: 'health',
    technology: 'technology', economy: 'economy', society: 'society',
    culture: 'culture', city: 'city', work: 'work', government: 'government',
    media: 'media', science: 'science', crime: 'crime', language: 'thinking',
    daily: 'daily'
  };

  function broadTopic(topic) {
    const text = str(topic).trim().toLowerCase();
    if (!text) return '';
    if (TOPIC_LABELS[text]) return text;
    if (text === 'city and transport') return 'city';
    if (text === 'law and policy') return 'government';
    if (text === 'psychology') return 'health';
    for (const [bucket, keywords] of TOPIC_RULES) {
      if (keywords.some((k) => text.includes(k))) return bucket;
    }
    return text;
  }
  function topicLabel(topic) {
    const broad = broadTopic(topic);
    return TOPIC_LABELS[broad] || str(topic) || '综合';
  }
  function vocabTopicFor(topic) {
    return VOCAB_TOPIC[broadTopic(topic)] || 'society';
  }

  /* ------------------------------------------------------------------ */
  /* Weakness profile                                                    */
  /* ------------------------------------------------------------------ */
  function catalogIndex(catalog) {
    const map = new Map();
    for (const q of arr(catalog)) if (isObj(q) && q.id) map.set(q.id, q);
    return map;
  }

  function analyzeWeakness(attempts, catalog, options) {
    const opts = isObj(options) ? options : {};
    const minSample = Math.max(1, Math.round(num(opts.minSample, 3)));
    const byId = catalogIndex(catalog);
    const groups = new Map();
    const add = (skill, dimension, name, attempt) => {
      if (!name) return;
      const key = `${skill}|${dimension}|${name}`;
      let entry = groups.get(key);
      if (!entry) {
        entry = { skill, dimension, name, done: 0, correct: 0, lastAt: '' };
        groups.set(key, entry);
      }
      entry.done += attempt.total;
      entry.correct += attempt.correct;
      const at = str(attempt.at) || str(attempt.date);
      if (at > entry.lastAt) entry.lastAt = at;
    };
    let totalDone = 0;
    let totalCorrect = 0;
    for (const raw of arr(attempts)) {
      if (!isObj(raw)) continue;
      const total = Math.max(0, Math.round(num(raw.total, 0)));
      if (!total) continue;
      const attempt = {
        skill: str(raw.skill) || 'reading',
        total,
        correct: Math.min(total, Math.max(0, Math.round(num(raw.correct, 0)))),
        at: raw.at, date: raw.date
      };
      const question = raw.questionId ? byId.get(raw.questionId) : null;
      const type = str(raw.questionType) || str(question && question.type);
      const topic = broadTopic(str(raw.topic) || str(question && question.topic));
      totalDone += total;
      totalCorrect += attempt.correct;
      add(attempt.skill, 'skill', attempt.skill, attempt);
      add(attempt.skill, 'type', type, attempt);
      add(attempt.skill, 'topic', topic, attempt);
    }
    const finish = (entry) => {
      const accuracy = entry.done ? entry.correct / entry.done : 0;
      return {
        ...entry,
        accuracy: Math.round(accuracy * 100),
        // Error rate weighted by evidence: 0/3 is a signal, 0/12 is a
        // confirmed hole; 9/10 correct should never outrank either.
        weaknessScore: Math.round((1 - accuracy) * Math.sqrt(entry.done) * 100) / 100,
        label: entry.dimension === 'topic' ? topicLabel(entry.name) : entry.name
      };
    };
    const all = [...groups.values()].map(finish)
      .sort((a, b) => b.weaknessScore - a.weaknessScore || a.accuracy - b.accuracy || b.done - a.done);
    const eligible = all.filter((e) => e.done >= minSample && e.accuracy < 85);
    const byDimension = (dimension) => eligible.filter((e) => e.dimension === dimension);
    const byType = byDimension('type');
    const byTopic = byDimension('topic');
    const bySkill = byDimension('skill');
    // Mixed recommendation list: strongest signals first, but never two
    // entries for the same skill+dimension (already unique by key).
    const weakest = eligible.filter((e) => e.dimension !== 'skill').slice(0, 5);
    return {
      totalDone, totalCorrect,
      accuracy: totalDone ? Math.round(totalCorrect / totalDone * 100) : null,
      minSample,
      byType, byTopic, bySkill, weakest,
      weakestType: byType[0] || null,
      weakestTopic: byTopic[0] || null,
      weakestSkill: bySkill[0] || null,
      hasSignal: weakest.length > 0
    };
  }

  /* ------------------------------------------------------------------ */
  /* Daily queue assembly                                                */
  /* Order of value: due wrong answers first (forgetting curve), then    */
  /* today's 52-week plan, then targeted weak-type/topic drills, then    */
  /* fresh questions. Vocab rides last so a queue run is not interrupted */
  /* mid-way by a page switch. Caps stop any one source flooding the day.*/
  /* ------------------------------------------------------------------ */
  function latestAttempts(attempts) {
    const map = new Map();
    const sorted = [...arr(attempts)].sort((a, b) =>
      String((b && (b.at || b.date)) || '').localeCompare(String((a && (a.at || a.date)) || '')));
    for (const a of sorted) {
      if (isObj(a) && a.questionId && !map.has(a.questionId)) map.set(a.questionId, a);
    }
    return map;
  }

  function buildDailyQueue(input) {
    const opts = isObj(input) ? input : {};
    const catalog = arr(opts.catalog).filter((q) => isObj(q) && q.id);
    const byId = catalogIndex(catalog);
    const limit = Math.min(40, Math.max(1, Math.round(num(opts.limit, 20)) || 20));
    const week = Math.min(52, Math.max(1, Math.round(num(opts.week, 1)) || 1));
    const now = opts.now ? new Date(opts.now) : new Date();
    const latest = latestAttempts(opts.attempts);
    const weakness = opts.weakness && isObj(opts.weakness)
      ? opts.weakness : analyzeWeakness(opts.attempts, catalog);
    const selected = [];
    const seen = new Set();
    const composition = { review: 0, plan: 0, weak: 0, new: 0, vocab: 0 };
    const statusOf = (q) => {
      const a = latest.get(q.id);
      if (!a || !a.total) return 'todo';
      return a.correct >= a.total ? 'correct' : 'wrong';
    };
    const push = (q, source, reason) => {
      if (!q || seen.has(q.id) || selected.length >= limit) return false;
      seen.add(q.id);
      composition[source] += 1;
      selected.push({
        id: q.id, kind: 'question', source, reason,
        skill: q.skill || '', type: q.type || '',
        topic: broadTopic(q.topic), title: q.title || q.question || q.id,
        status: 'pending'
      });
      return true;
    };

    // 1) Due wrong answers, most overdue / most-missed first.
    const dueReviews = arr(opts.reviewQueue)
      .filter((r) => isObj(r) && !r.mastered && r.nextReviewAt
        && new Date(r.nextReviewAt).getTime() <= now.getTime() && byId.has(r.id))
      .sort((a, b) => String(a.nextReviewAt).localeCompare(String(b.nextReviewAt))
        || num(b.errorCount, 1) - num(a.errorCount, 1));
    const reviewCap = Math.min(8, limit);
    for (const review of dueReviews.slice(0, reviewCap)) {
      push(byId.get(review.id), 'review',
        `到期错题 · 已错 ${Math.max(1, Math.round(num(review.errorCount, 1)))} 次，重做答对即推进间隔`);
    }
    const overflowDue = Math.max(0, dueReviews.length - composition.review);

    // 2) Today's plan refs (unattempted first, already-correct last).
    const planRefs = arr(opts.planRefs).filter((id) => byId.has(id));
    const planCap = Math.min(10, limit);
    const planSorted = [...planRefs].sort((a, b) => {
      const rank = (id) => ({ todo: 0, wrong: 1, correct: 2 })[statusOf(byId.get(id))];
      return rank(a) - rank(b);
    });
    let planAdded = 0;
    for (const id of planSorted) {
      if (planAdded >= planCap || selected.length >= limit) break;
      if (push(byId.get(id), 'plan', `W${week} 今日计划`)) planAdded += 1;
    }

    // 3) Weak type/topic drills: fresh questions of the weakest kinds.
    const weakCap = 6;
    const weakSignals = arr(weakness.weakest).slice(0, 3);
    if (weakSignals.length && composition.weak < weakCap) {
      const matches = (q) => weakSignals.some((signal) => {
        if (signal.skill && q.skill !== signal.skill) return false;
        return signal.dimension === 'type'
          ? q.type === signal.name
          : broadTopic(q.topic) === signal.name;
      });
      const candidates = catalog
        .filter((q) => !seen.has(q.id) && q.answer !== null && q.answer !== undefined && matches(q))
        .sort((a, b) => {
          const rank = (q) => ({ todo: 0, wrong: 1, correct: 2 })[statusOf(q)];
          return rank(a) - rank(b)
            || Math.abs(num(a.week, week) - week) - Math.abs(num(b.week, week) - week)
            || String(a.id).localeCompare(String(b.id));
        });
      for (const q of candidates) {
        if (composition.weak >= weakCap || selected.length >= limit) break;
        const signal = weakSignals.find((s) => (!s.skill || q.skill === s.skill)
          && (s.dimension === 'type' ? q.type === s.name : broadTopic(q.topic) === s.name));
        push(q, 'weak',
          `弱项补强 · ${signal ? signal.label : '薄弱题型'}（正确率 ${signal ? signal.accuracy : 0}%）`);
      }
    }

    // 4) Fresh questions near the current week, skill-balanced.
    const vocab = isObj(opts.vocab) ? opts.vocab : {};
    const vocabDue = Math.max(0, Math.round(num(vocab.due, 0)));
    const vocabNew = Math.max(0, Math.round(num(vocab.newRemaining, 0)));
    const vocabSeeds = Math.max(0, Math.round(num(vocab.seeds, 0)));
    const reserveVocab = (vocabDue + vocabNew + vocabSeeds) > 0 && selected.length < limit ? 1 : 0;
    const fresh = catalog
      .filter((q) => !seen.has(q.id) && statusOf(q) === 'todo'
        && q.answer !== null && q.answer !== undefined)
      .sort((a, b) => Math.abs(num(a.week, week) - week) - Math.abs(num(b.week, week) - week)
        || String(a.id).localeCompare(String(b.id)));
    const skillOrder = ['listening', 'reading', 'foundation', 'speaking', 'writing'];
    let freshIndex = 0;
    while (selected.length < limit - reserveVocab && freshIndex < fresh.length) {
      // Round-robin by skill so a fill-up day is not 10 reading questions.
      let progressed = false;
      for (const skillName of skillOrder) {
        if (selected.length >= limit - reserveVocab) break;
        const next = fresh.find((q) => !seen.has(q.id) && q.skill === skillName);
        if (next && push(next, 'new', '新题推进 · 保持四科手感')) progressed = true;
      }
      freshIndex += 1;
      if (!progressed) break;
    }

    // 5) Vocab task last (page switch, so it ends the run cleanly).
    if (reserveVocab && selected.length < limit) {
      composition.vocab += 1;
      selected.push({
        id: 'vocab:today', kind: 'vocab', source: 'vocab',
        reason: `单词 · 到期 ${vocabDue} · 错题生词 ${vocabSeeds} · 今日新词 ${vocabNew}`,
        skill: 'vocab', type: 'vocab', topic: '', title: '今日单词复习与新词',
        status: 'pending', due: vocabDue, newRemaining: vocabNew, seeds: vocabSeeds
      });
    }

    return {
      date: str(opts.date), week, limit,
      items: selected, composition, overflowDue,
      weakness: {
        weakestType: weakness.weakestType || null,
        weakestTopic: weakness.weakestTopic || null,
        weakestSkill: weakness.weakestSkill || null,
        hasSignal: !!weakness.hasSignal
      }
    };
  }

  /* ------------------------------------------------------------------ */
  /* Milestone Band gap                                                  */
  /* Phase anchors follow bank-path.js: W13 ~6.0, W26 ~6.5, W39 ~7.0,    */
  /* W52 7.5. Skill targets mirror the 8/8/7/7 final combination.       */
  /* ------------------------------------------------------------------ */
  const MILESTONE_ANCHORS = [[1, 5.0], [13, 6.0], [26, 6.5], [39, 7.0], [52, 7.5]];
  function milestoneTargetOverall(week) {
    const w = Math.min(52, Math.max(1, num(week, 1)));
    for (let i = 1; i < MILESTONE_ANCHORS.length; i++) {
      const [w1, b1] = MILESTONE_ANCHORS[i - 1];
      const [w2, b2] = MILESTONE_ANCHORS[i];
      if (w <= w2) return Math.round((b1 + (b2 - b1) * (w - w1) / (w2 - w1)) * 2) / 2;
    }
    return 7.5;
  }
  function milestoneGap(input) {
    const opts = isObj(input) ? input : {};
    const week = Math.min(52, Math.max(1, Math.round(num(opts.week, 1)) || 1));
    const milestoneWeek = Math.min(52, Math.ceil(week / 4) * 4);
    const targetOverall = milestoneTargetOverall(milestoneWeek);
    const bands = isObj(opts.bands) ? opts.bands : {};
    const bandOf = (name) => {
      const value = bands[name];
      const band = isObj(value) ? value.band : value;
      return band === null || band === undefined || band === '' || !Number.isFinite(Number(band))
        ? null : Number(band);
    };
    const overallRaw = opts.overall;
    const overall = overallRaw === null || overallRaw === undefined || overallRaw === ''
      || !Number.isFinite(Number(overallRaw)) ? null : Number(overallRaw);
    const skillTargets = {
      listening: Math.min(8, targetOverall + 0.5),
      reading: Math.min(8, targetOverall + 0.5),
      writing: Math.max(0, targetOverall - 0.5),
      speaking: Math.max(0, targetOverall - 0.5)
    };
    const skills = {};
    for (const name of Object.keys(skillTargets)) {
      const band = bandOf(name);
      skills[name] = {
        band, target: skillTargets[name],
        gap: band === null ? null : Math.round(Math.max(0, skillTargets[name] - band) * 10) / 10
      };
    }
    const gap = overall === null ? null
      : Math.round(Math.max(0, targetOverall - overall) * 10) / 10;
    const weeksLeft = Math.max(0, milestoneWeek - week);
    return {
      week, milestoneWeek, weeksLeft, targetOverall, overall, gap, skills,
      finalGap: overall === null ? null
        : Math.round(Math.max(0, 7.5 - overall) * 10) / 10,
      progressPct: overall === null ? null
        : Math.min(100, Math.round(overall / targetOverall * 100)),
      status: gap === null ? 'unknown' : gap <= 0 ? 'ahead' : gap <= 0.5 ? 'on-track' : 'behind',
      // Band points per week needed to close the milestone gap; above
      // ~0.25/week the honest advice is extend the phase, not cram.
      pacePerWeek: gap === null ? null
        : Math.round(gap / Math.max(1, weeksLeft) * 100) / 100
    };
  }

  /* ------------------------------------------------------------------ */
  /* Wrong-answer vocabulary seeds                                       */
  /* ------------------------------------------------------------------ */
  const STOPWORDS = new Set(('the a an and or but if then else when while of at by for with about into through after over between out against during without before under around among is are was were be been being have has had do does did will would shall should can could may might must this that these those i you he she it we they what which who whom whose where why how all any both each few more most other some such no nor not only own same so than too very just as to in on from').split(' '));
  function cleanWord(value) {
    return str(value).trim().toLowerCase().replace(/[^a-z'-]/g, '').replace(/^[-']+|[-']+$/g, '');
  }
  function extractVocabSeeds(question, details) {
    const q = isObj(question) ? question : {};
    const opts = isObj(details) ? details : {};
    const topic = vocabTopicFor(q.topic);
    const seeds = [];
    const seen = new Set();
    const add = (raw, priority) => {
      const phrase = str(raw).trim().toLowerCase();
      if (!phrase || /[^\x00-\x7f]/.test(phrase)) return;
      const words = phrase.split(/\s+/).map(cleanWord).filter(Boolean);
      if (!words.length || words.length > 3) return;
      if (words.every((w) => STOPWORDS.has(w) || w.length < 3)) return;
      const word = words.join(' ');
      if (seen.has(word)) return;
      seen.add(word);
      seeds.push({ word, topic, sourceId: str(q.id), priority });
    };
    // Explicit vocabulary fields and the correct answer are the words the
    // learner demonstrably missed; title keywords are a weaker signal.
    arr(q.vocabulary).forEach((v) => add(v, 0));
    add(opts.correctAnswer || (Array.isArray(q.answer) ? q.answer[0] : q.answer), 1);
    const titleWord = str(q.title).split(/[：:]/).pop();
    if (titleWord && titleWord !== q.title) add(titleWord, 2);
    if (seeds.length < 3) {
      const text = `${str(q.question)} ${str(q.evidence)}`;
      const candidates = text.toLowerCase().match(/[a-z][a-z'-]{4,}/g) || [];
      for (const candidate of candidates) {
        if (seeds.length >= 5) break;
        if (!STOPWORDS.has(candidate)) add(candidate, 3);
      }
    }
    return seeds.sort((a, b) => a.priority - b.priority).slice(0, 5)
      .map(({ word, topic: seedTopic, sourceId }) => ({ word, topic: seedTopic, sourceId }));
  }

  const api = {
    version: '0.5.0',
    broadTopic, topicLabel, vocabTopicFor,
    analyzeWeakness, buildDailyQueue, latestAttempts,
    milestoneTargetOverall, milestoneGap, extractVocabSeeds
  };
  global.IELTS_CORE_LOOP = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
