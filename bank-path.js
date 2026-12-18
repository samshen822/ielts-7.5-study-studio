'use strict';
/* v0.2.0 52-week Band 7.5 training path (@Sam).
   Original Cambridge-style training plan, not official IELTS material.
   This is a training-volume path designed to support a one-year attempt
   at Band 7.5; it does not promise that any individual will reach it. */
(function (global) {
  const pad = (n, w = 2) => String(n).padStart(w, '0');
  const phases = [
    { weeks: [1, 13], name: '基础夯实', focus: '词汇、语法、句法与四科基本方法；先把听懂、读懂、写完整、说连贯做稳。', minutes: [90, 105, 90, 75, 105, 120], band: '阶段目标：四科基础约 Band 5.5–6.0' },
    { weeks: [14, 26], name: '技能突破', focus: '按题型与话题补弱项；听读定位速度、写作段落论证、口语展开同步提升。', minutes: [120, 120, 105, 90, 135, 150], band: '阶段目标：听读约 Band 6.5，写说约 Band 6.0–6.5' },
    { weeks: [27, 39], name: '考试技巧', focus: '限时套题、错因分类、同义替换与时间分配；把会做的题稳定拿分。', minutes: [135, 135, 120, 105, 150, 165], band: '阶段目标：听读约 Band 7.0–7.5，写说约 Band 6.5–7.0' },
    { weeks: [40, 52], name: '全真模考冲刺', focus: '完整套题与复盘交替；只修高频错因，保持节奏、准确率与临场稳定性。', minutes: [150, 150, 135, 120, 180, 180], band: '阶段目标：综合表现向 Overall Band 7.5 靠近' }
  ];
  const phaseFor = (week) => phases.find((p) => week >= p.weeks[0] && week <= p.weeks[1]);
  const foundationRefs = (week, offset, count) => {
    const cats = [['VOC', 'vocabulary'], ['SYN', 'synonym'], ['GRA', 'grammar'], ['SEN', 'sentence']];
    const refs = [];
    for (let i = 0; i < count; i++) {
      const globalIndex = (week - 1) * 30 + offset + i; // 52*30 = 1560 foundation items
      const cat = cats[globalIndex % 4];
      refs.push(`F-${cat[0]}-${pad(Math.floor(globalIndex / 4) + 1, 3)}`);
    }
    return refs;
  };
  /* Rotation is decoupled: the section/passage cycles every week while the
     set advances only after a full section/passage cycle. The old scheme
     advanced set and section/passage in lock-step (both from week-1), so
     only 12 of 48 listening sections and 12 of 36 reading passages were
     ever scheduled (680 questions unreachable). Now weeks 1-48 cover all
     12x4 listening sections (480 questions) and weeks 1-36 cover all
     12x3 reading passages (480 questions); later weeks are review repeats.
     Coverage is asserted in scripts/path-coverage-test.js. */
  const listeningRefs = (week) => {
    if (week >= 49) { // v0.6.0 Set 13 (missing-type coverage) in W49-52
      const section = week - 48;
      return Array.from({ length: 10 }, (_, i) => `L-S13-Q${pad((section - 1) * 10 + i + 1)}`);
    }
    const index = week - 1;
    const section = (index % 4) + 1;
    const set = (Math.floor(index / 4) % 12) + 1;
    return Array.from({ length: 10 }, (_, i) => `L-S${pad(set)}-Q${pad((section - 1) * 10 + i + 1)}`);
  };
  const readingRefs = (week) => {
    if (week >= 49 && week <= 51) { // v0.6.0 Set 13 passages in W49-51
      const passage = week - 48;
      const start = passage === 1 ? 1 : passage === 2 ? 14 : 27;
      const count = passage === 3 ? 14 : 13;
      return Array.from({ length: count }, (_, i) => `R-S13-Q${pad(start + i)}`);
    }
    const index = week - 1;
    const passage = (index % 3) + 1;
    const set = (Math.floor(index / 3) % 12) + 1;
    const start = passage === 1 ? 1 : passage === 2 ? 14 : 27;
    const count = passage === 3 ? 14 : 13;
    return Array.from({ length: count }, (_, i) => `R-S${pad(set)}-Q${pad(start + i)}`);
  };
  const speakingRefs = (week) => {
    // 4 per week * 52 = 208: Part 1 x96, Part 2 x48, Part 3 x64 overall.
    if (week <= 24) return [`SP-P1-${pad((week - 1) * 2 + 1, 3)}`, `SP-P1-${pad((week - 1) * 2 + 2, 3)}`, `SP-P2-${pad(week, 3)}`, `SP-P3-${pad(week, 3)}`];
    if (week <= 48) return [`SP-P1-${pad(48 + (week - 25) * 2 + 1, 3)}`, `SP-P1-${pad(48 + (week - 25) * 2 + 2, 3)}`, `SP-P2-${pad(week, 3)}`, `SP-P3-${pad(week, 3)}`];
    const base = week - 49;
    return [`SP-P3-${pad(49 + base * 4, 3)}`, `SP-P3-${pad(50 + base * 4, 3)}`, `SP-P3-${pad(51 + base * 4, 3)}`, `SP-P3-${pad(52 + base * 4, 3)}`];
  };
  const rescue = [
    '落后补救：先补本周错题与基础训练，听读套题可顺延；不要用熬夜追量。',
    '落后补救：把任务拆成 25 分钟小块，先完成定位题与错题复盘，再补写作/口语。',
    '落后补救：若正确率连续两周未升，回到上一阶段同题型做精练，并复盘同义替换。',
    '落后补救：模考周只保留一套完整听读与一次写说，优先睡眠与错因修复。'
  ];
  const weeks = Array.from({ length: 52 }, (_, idx) => {
    const week = idx + 1;
    const phase = phaseFor(week);
    const phaseIndex = phases.indexOf(phase);
    const milestone = week % 4 === 0;
    const listening = listeningRefs(week);
    const reading = readingRefs(week);
    const speaking = speakingRefs(week);
    const writing1 = `W-T1-${pad(week)}`;
    const writing2 = `W-T2-${pad(week)}`;
    const days = [
      { day: 1, title: '听力 Section 精练 + 学术词汇', minutes: phase.minutes[0], refs: [...listening, ...foundationRefs(week, 0, 5)], detail: '精听练习：先盲听作答，再逐句对照脚本核对证据句，标出漏听的词、数字与限定词并跟读。' },
      { day: 2, title: '阅读 Passage 限时 + 同义替换', minutes: phase.minutes[1], refs: [...reading, ...foundationRefs(week, 5, 5)], detail: '限时完成整篇；每题回定位段落/句，T/F/NG 严格区分未提及与相反。' },
      { day: 3, title: '写作 Task 1 + 语法纠错', minutes: phase.minutes[2], refs: [writing1, ...foundationRefs(week, 10, 5)], detail: '先列提纲与 Overview，再计时写作；按 TA/TR、CC、LR、GRA 自检并保存草稿。' },
      { day: 4, title: '口语 Part 1/2/3 + 长难句', minutes: phase.minutes[3], refs: speaking.slice(0, 2), detail: '录音、回放、本地转写与语法评价；Part 2 严格 1 分钟准备、1–2 分钟作答。', extraRefs: foundationRefs(week, 15, 5) },
      { day: 5, title: week >= 40 ? '听读套题推进 + 错题队列' : '听读弱项回炉 + 基础训练', minutes: phase.minutes[4], refs: [...listening.slice(0, 5), ...reading.slice(0, 5), ...foundationRefs(week, 20, 5)], detail: '重做到期错题（1/3/7/14/30 天队列），再做同题型新题验证是否真正修复。' },
      { day: 6, title: '写作 Task 2 + 口语复盘 + 周总结', minutes: phase.minutes[5], refs: [writing2, ...speaking.slice(2), ...foundationRefs(week, 25, 5)], detail: '计时完成 Task 2；口语录音复盘；记录本周正确率、最弱题型与下周唯一优先项。' }
    ].map((d) => ({ ...d, refs: [...d.refs, ...(d.extraRefs || [])], id: `W${pad(week)}-D${d.day}` }));
    return {
      week,
      phase: phase.name,
      title: `第 ${week} 周 · ${phase.name}`,
      goal: milestone ? `里程碑周：完成一套听力/阅读阶段核对，复盘四科差距。${phase.band}。` : `${phase.focus} 本周完成听力 10 题、阅读整篇、写作 Task 1+2、口语 4 题与基础训练 30 项。`,
      bandTarget: phase.band,
      milestone: milestone ? `每 4 周里程碑（W${week}）：听/读原始分换算 Band，写/说自评与语法评价对照；未达目标先执行补救，不盲目加速。` : '',
      rescue: rescue[phaseIndex],
      weeklyMinutes: days.reduce((n, d) => n + d.minutes, 0),
      days
    };
  });
  const api = {
    version: '0.6.0',
    disclaimer: '52 周路径提供支持一年冲刺 Band 7.5 的训练量与顺序，不承诺任何人必达；实际进度取决于起点、投入、反馈质量与考试状态。',
    phases: phases.map((p) => ({ name: p.name, weeks: p.weeks, focus: p.focus, band: p.band })),
    weeks
  };
  global.IELTS_BANK_PATH = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
