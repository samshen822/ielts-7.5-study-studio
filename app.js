'use strict';
(() => {
  const STORAGE_KEY = 'ielts-prep-studio-v1';
  const WRITING_DRAFT_KEY='ielts-writing-drafts-v1';
  const CAMBRIDGE_KEY='ielts-cambridge-companion-v1';
  const VOCAB_KEY='ielts-vocab-deck-v1';
  const REVIEW_KEY='ielts-review-queue-v1';
  const SKILLS = {reading:{name:'阅读 Reading',icon:'▤'},listening:{name:'听力 Listening',icon:'♫'},writing:{name:'写作 Writing',icon:'✎'},speaking:{name:'口语 Speaking',icon:'◖'}};
  const DEFAULT_PLAN = [
    {day:'一',skill:'reading',title:'阅读 · 定位与判断',detail:'限时完成一组判断题，标出原文依据。',minutes:35},
    {day:'二',skill:'listening',title:'听力 · 场景与拼写',detail:'练习一组 Section 2，复盘同义替换。',minutes:35},
    {day:'三',skill:'writing',title:'写作 · Task 2 论证',detail:'写一个主体段，检查观点、解释和例证。',minutes:40},
    {day:'四',skill:'speaking',title:'口语 · Part 2 连贯表达',detail:'准备提纲并录音 1–2 分钟，回听复盘。',minutes:25},
    {day:'五',skill:'reading',title:'阅读 · 段落匹配',detail:'练习段落主旨题，记录干扰项特征。',minutes:35},
    {day:'六',skill:'listening',title:'听力 · 精听与跟读',detail:'精听错题句，复述关键信息。',minutes:30},
    {day:'日',skill:'writing',title:'轻量复盘 · 查漏补缺',detail:'整理本周错题与表达；可作为休息日。',minutes:20}
  ];
  const YEAR_PLAN = [
    {month:1,phase:'基础搭建',title:'英语从零启动',goal:'熟悉字母音形、核心发音与最基本句型；建立每天学习习惯。',focus:'音素与重音入门｜be/do/have｜高频生活词｜听辨字母、数字与时间',gate:'能读写个人信息和日期；听懂慢速短句关键词；用简单句介绍自己。第一周完成发音、词汇、听力、阅读小测与口语录音留档。'},
    {month:2,phase:'基础搭建',title:'句子与日常沟通',goal:'建立一般现在/过去/将来、疑问句、否定句的基础；短句听读写说。',focus:'基础时态｜常用动词搭配｜生活场景听力｜短文主旨｜每日口头复述',gate:'能写 8–10 句相连的日常经历；听读短材料后说出主题和 3 个事实。'},
    {month:3,phase:'基础搭建',title:'从单句走向短段落',goal:'巩固 A1–A2 基础技能，开始使用连接词和段落表达。',focus:'从句入门｜代词与冠词｜短段落阅读｜精听跟读｜1 分钟口头叙述',gate:'能写一个结构清晰的短段落；能听读熟悉主题并复述要点。若仍需逐词翻译，延长基础阶段。'},
    {month:4,phase:'通用英语提升',title:'扩大词汇与理解力',goal:'积累常见主题词汇，训练句群理解与稳定表达。',focus:'教育、工作、健康主题｜同义表达记录｜分级阅读｜慢速听力笔记',gate:'每周完成 2 篇短文精读、3 次听力复述；词汇以可理解、可造句、可回忆为准，不只背列表。'},
    {month:5,phase:'通用英语提升',title:'连接信息与论证',goal:'读懂较长文本的段落关系，听取观点、原因与例子；建立观点表达。',focus:'因果/转折/举例｜段落主旨｜常见口语问答｜段落写作与改写',gate:'能用主题句—解释—例子写一段；口头回答能持续 60–90 秒并有细节。'},
    {month:6,phase:'通用英语提升',title:'学术英语衔接与诊断',goal:'接触图表、说明文和多观点讨论，为 IELTS 题型训练作准备。',focus:'图表趋势语言｜学术词缀｜长句拆解｜讲座/访谈听力｜完整基础复测',gate:'完成一套不计时的 Academic 阅读/听力诊断及写作、口语样本；找出四科当前强弱项。分数转换只参考官方或可信练习材料。'},
    {month:7,phase:'IELTS 技能入门',title:'熟悉考试结构与题型',goal:'学习听说读写题型、指令和评分维度，练习先准确后计时。',focus:'L/R 题型识别｜Academic Task 1 图表概览｜Task 2 审题立场｜Speaking Part 1–2',gate:'每周每项技能至少一次针对性练习；Task 1/2 均有完整草稿；建立按错因分类的错题本。'},
    {month:8,phase:'IELTS 技能入门',title:'策略训练与逐步限时',goal:'提升定位、同义替换、笔记与段落组织，开始部分限时练习。',focus:'阅读定位与匹配｜听力预测和拼写｜写作结构与任务回应｜口语展开与回听',gate:'对每道错题能说明错误原因与改法；写作由教师/可靠同伴按官方维度反馈，口语回听不能替代发音评估。'},
    {month:9,phase:'IELTS 技能入门',title:'分科模考与反馈循环',goal:'从单项练习过渡到整科模拟，依据数据制定弱项周计划。',focus:'每两周一科完整模考｜错题二次作答｜写作改稿｜Speaking Part 1–3 模拟',gate:'记录每科原始正确数、练习来源、限时情况和主观难度；写作口语至少获取阶段性外部反馈。'},
    {month:10,phase:'目标段冲刺',title:'按弱项定制提分',goal:'围绕正式诊断最弱两项做深度补缺，避免只刷熟悉题型。',focus:'弱项专项占训练时间一半｜其余科目维持｜写作逐稿修改｜口语主题拓展',gate:'连续两次同条件模拟趋势稳定后再增加整套模考；分数波动时先检查错因、疲劳和材料难度。'},
    {month:11,phase:'目标段冲刺',title:'整套模拟与稳定性',goal:'练习考试节奏、体力管理和跨科稳定；完善个人考场策略。',focus:'每周 1 次全套/分日模考｜严格计时｜复盘优先于刷量｜睡眠与错题回顾',gate:'追踪 3 次以上可比模拟的四科成绩；对目标学校/签证确认是否有单项最低要求。'},
    {month:12,phase:'目标段冲刺',title:'考前复核与稳态发挥',goal:'按真实弱项做最后修复，减少新材料和临时套路，留出休息。',focus:'每周至多 1–2 套高质量模拟｜复习个人错误清单｜口语轻量保持｜考前减量',gate:'模考不是正式成绩保证。若四科或单项离要求仍有差距，可调整考试日期或继续学习，不以赶完 12 个月为目标。'}
  ];
  const WEEK_TEMPLATES = {
    foundation:[
      ['一','听说 · 发音与慢速输入','练 2 个发音/重音点；听 15–20 分钟慢速英语并跟读，记录 5 个能听辨的短语。',120,'listening'],
      ['二','阅读 · 基础词汇与句子','学习 15–20 个高频词并造句；读分级短文，标主旨和 3 个事实。',120,'reading'],
      ['三','语法 · 写句子到段落','学习一个基础语法点；改写 8–10 句，写一段并逐句检查。',120,'writing'],
      ['四','听力 · 精听与复述','反复听短片段，核对脚本、标连读与关键词，再脱稿口头复述。',120,'listening'],
      ['五','口语 · 影子跟读与表达','跟读 10 分钟；围绕生活主题录 1 分钟，再听回并记录卡顿/不清处。',120,'speaking'],
      ['六','整合复习 · 小测与错因','复习本周词句；做一组短听读小测，订正并把错题写成新例句。',150,'reading'],
      ['日','休息 / 轻松接触英语','休息；有余力时做 15–20 分钟兴趣听读，不计入最低任务。',0,'writing']
    ],
    bridge:[
      ['一','阅读 · 主旨与证据','读 1 篇分级/入门学术短文；总结各段主旨，划出支持句。',150,'reading'],
      ['二','听力 · 笔记与复述','练 1 段对话/短讲；记主题、原因、例子和数字，口头复述。',150,'listening'],
      ['三','写作 · 段落和图表表达','写一个论证段或 Task 1 小段；检查信息覆盖、逻辑与语法。',150,'writing'],
      ['四','口语 · 结构化回答','练 Part 1/2 风格题；直接回答—理由—细节/例子，录音回听。',150,'speaking'],
      ['五','词汇语法 · 错题回炉','从本周错题提取 10 个词块；复习句式，重做错题并说明依据。',150,'writing'],
      ['六','综合 · 分科小测','完成一组阅读和听力限时小测，整理正确率、错因及下周目标。',180,'listening'],
      ['日','休息 / 轻松输入','留作恢复；自愿看英文短片或读兴趣材料。',0,'speaking']
    ],
    ielts:[
      ['一','阅读 · 题型专项','围绕本月题型练 1–2 篇；每题标原文证据和同义替换。',150,'reading'],
      ['二','听力 · 一节完整练习','做一节计时练习；按漏听、拼写、定位、同义替换分类复盘。',150,'listening'],
      ['三','写作 · Task 2 主练','审题、列提纲、完成正文；使用评分维度清单自检并重写薄弱段。',150,'writing'],
      ['四','口语 · Part 1–3 轮练','练 2–3 个问题，加入解释和例子；录音后检查连贯、词汇、语法并争取外部反馈。',150,'speaking'],
      ['五','写作 Task 1 / 阅读复盘','轮换 Task 1 图表/书信（按考试类型）与阅读错题；记录可重复错误。',150,'writing'],
      ['六','分科模考 + 错题再做','做一整科或两半科计时练习；充分复盘。每两周至少一次综合检查进度。',180,'reading'],
      ['日','休息','保证恢复；若有考试安排按需调整。',0,'reading']
    ],
    sprint:[
      ['一','阅读 · 全科限时 / 弱项','轮换整科计时与最弱题型；每道错题记录证据位置及错因。',150,'reading'],
      ['二','听力 · 全科限时 / 精听','轮换整科计时与错题精听；检查答案转写、拼写及注意力断点。',150,'listening'],
      ['三','写作 · Task 1 + Task 2','按完整考试时长完成组合练习，优先保证任务回应和全文逻辑；获取反馈后重写。',180,'writing'],
      ['四','口语 · 完整模拟与反馈','完成三部分模拟；检查流利连贯、词汇、语法、发音四项，真人反馈发音。',150,'speaking'],
      ['五','弱项修复 · 定向练习','只练前三天暴露的高频问题，先订正再做新题，控制刷题量。',150,'writing'],
      ['六','全真模拟 / 周度复盘','按考试条件做模考（或分日全科组合）；登记四科结果、材料与改进策略。',180,'reading'],
      ['日','休息','留空恢复；考前一周减少练习量，不突击新题。',0,'listening']
    ]
  };
  const CAMBRIDGE_SECTIONS = [
    {number:1,title:'Part 1 · 日常社交对话',hint:'通常为两人交谈，如报名、咨询或预订。',types:'表格/笔记填空、姓名与数字、日期、选择题'},
    {number:2,title:'Part 2 · 日常场景独白',hint:'通常为一位讲话者介绍地点、活动或设施。',types:'地图/平面图标注、匹配、选择题'},
    {number:3,title:'Part 3 · 教育培训讨论',hint:'通常为两至三位说话者讨论学习/项目。',types:'多选、观点匹配、句子填空'},
    {number:4,title:'Part 4 · 学术主题独白',hint:'通常为一位讲话者连续介绍学术主题。',types:'笔记/摘要/句子填空、短答题'}
  ];
  const WRITING_TASKS = {
    academic1:{label:'Task 1 · Academic 图表',minutes:20,minWords:150,title:'Academic Task 1',prompt:`练习图表（原创模拟数据）
某城市公共交通通勤比例：2010 年为 42%，2015 年为 48%，2020 年为 61%；私家车分别为 51%、45%、34%；其他方式分别为 7%、7%、5%。

用自己的话总结主要特征，并在适当处进行比较。写连贯的学术/中性文本，不要列要点。`,checks:['开头准确改写图表主题与单位','Overview 概括 1–2 个最显著趋势/特征','正文选取关键数据作准确比较，而非逐项抄录','检查时态、数字、单位和比较结构']},
    academicMap:{label:'Task 1 · Academic 地图/流程',minutes:20,minWords:150,title:'Academic Task 1 · 地图/流程',prompt:`练习任务（原创文字情境）
一座社区图书馆改建：旧布局有入口、中央借阅台、东侧阅览区、西侧儿童区。改建后，借阅台移至入口旁，儿童区移至楼上；原阅览区改成电脑区，原西侧儿童区增设咖啡角。

总结主要变化，并比较改建前后布局。写连贯的学术/中性文本，不要列要点。`,checks:['开头说明图示内容和时间/布局','Overview 概括最重要变化','方位与变化词表达清楚、准确','检查段落组织、时态和介词']},
    general1:{label:'Task 1 · General Training 书信',minutes:20,minWords:150,title:'General Training Task 1',prompt:`练习任务（原创题）
You recently moved to a new neighbourhood and want to join a local sports club. Write a letter to the club manager. In your letter:
• explain why you are writing
• describe the kind of activities you are interested in
• ask about membership fees and opening times

使用适当的书信语气；覆盖全部要点并写成连贯正文。`,checks:['称呼和语气与收信对象匹配','覆盖题目所有要点且有必要细节','段落安排清楚，目的明确','检查格式、时态、拼写和语气一致']},
    task2:{label:'Task 2 · 议论文',minutes:40,minWords:250,title:'Task 2 · Essay',prompt:`Some people believe that cities should spend more money on public transport than on building new roads. To what extent do you agree or disagree?

解释并论证你的观点，使用相关理由和例子。写成连贯的学术/中性文章，不要使用要点列表。`,checks:['明确回应题目全部要求，立场清晰且一致','主体论点有解释和相关例证','段落逻辑清楚，衔接自然不过度','检查词汇准确度、复杂句范围、语法和标点']}
  };
  const LISTENING_TYPES = {
    choice:{title:'原创多项选择',text:'The museum is open from Tuesday to Sunday. Visitors can enter free of charge on Wednesday afternoons. The guided tour begins at 2:15 p.m. and lasts forty minutes.',question:'哪项信息与说明一致？',options:['博物馆周一开放','周三下午免费入场','导览从下午两点半开始'],answer:'周三下午免费入场',explain:'免费入场时间限定在 Wednesday afternoons；导览为 2:15 开始。'},
    matching:{title:'原创信息匹配',text:'Maya prefers quiet places with access to books. Leo wants somewhere to practise music in the evening. Nina is looking for outdoor activities near the river.',question:'Maya 最需要哪种设施？',options:['图书阅览空间','晚间音乐室','河边户外活动'],answer:'图书阅览空间',explain:'Maya 明确提到 quiet places 和 access to books。'},
    notes:{title:'原创笔记填空',text:'The Green Street community garden meets every Saturday at 9:30 a.m. New volunteers should bring a pair of gloves. Tools and drinking water are provided on site.',question:'新志愿者应自带什么？',answer:'gloves',explain:'笔记关键信息为 bring a pair of gloves。接受带有额外冠词的答案。'}
  };
  const QUESTIONS = {
    reading:[
      {title:'判断题：城市绿地的作用',text:'Passage\nUrban parks are often valued for their recreational facilities. However, recent studies also suggest that tree cover can reduce surface temperatures in nearby streets. The size of this cooling effect varies according to the density of buildings and the type of vegetation.',question:'原文明确表示，所有城市公园都能以相同幅度降低周边气温。',choices:['TRUE','FALSE','NOT GIVEN'],answer:'FALSE',explain:'原文说降温幅度会因建筑密度和植被类型而异，因此“相同幅度”与原文矛盾。'},
      {title:'判断题：远程办公与效率',text:'Passage\nA survey of 1,200 employees found that many appreciated the flexibility of remote work. The survey did not measure changes in overall productivity. Several participants said they found it easier to concentrate at home, while others reported more interruptions.',question:'这项调查证明远程办公提高了员工的整体生产效率。',choices:['TRUE','FALSE','NOT GIVEN'],answer:'FALSE',explain:'原文明确说调查没有测量整体生产效率，不能称为“证明提高”。'},
      {title:'判断题：蜜蜂与导航',text:'Passage\nHoneybees communicate the location of food through movements known as the waggle dance. The direction of the dance relates to the angle between the food source and the sun. Researchers continue to investigate how young bees learn to interpret these signals.',question:'研究人员已经确定年轻蜜蜂如何学会解读摇摆舞信号。',choices:['TRUE','FALSE','NOT GIVEN'],answer:'FALSE',explain:'原文说研究人员仍在调查年轻蜜蜂如何学习，并非已经确定。'}
    ],
    listening:[
      {title:'场景练习：社区课程报名',audio:'The photography class starts on the 14th of May, not the 15th. It runs for six weeks, every Wednesday evening. It is eighty-five pounds, including materials.',text:'听力脚本（先尝试作答，再展开核对）\nStaff: The photography class starts on the 14th of May, not the 15th. It runs for six weeks, every Wednesday evening.\nStudent: And how much is it?\nStaff: It is £ eighty-five, including materials.',question:'课程开始日期是哪一天？（输入数字，例如 14）',answer:'14',explain:'关键信息：the 14th of May；注意说话人先纠正了 15 号。'},
      {title:'场景练习：图书馆借阅',audio:'You can borrow up to eight books. The usual loan period is three weeks, but language-learning materials can be kept for four weeks. Please bring your card when you collect the books.',text:'听力脚本（先尝试作答，再展开核对）\nLibrarian: You can borrow up to eight books. The usual loan period is three weeks, but language-learning materials can be kept for four weeks.\nVisitor: Do I need my card?\nLibrarian: Yes, please bring it when you collect the books.',question:'语言学习材料的借阅期限是几周？（输入数字）',answer:'4',explain:'关键限定词：language-learning materials；期限为 four weeks。'},
      {title:'场景练习：校内讲座',audio:'The lecture will be held in Room 204. Please note the change: it was originally scheduled for Room 240. It begins at six thirty p.m., and registration opens at six.',text:'听力脚本（先尝试作答，再展开核对）\nHost: The lecture will be held in Room 204. Please note the change: it was originally scheduled for Room 240. It begins at 6:30 p.m., and registration opens at 6.',question:'讲座在哪个房间举行？（输入房间号）',answer:'204',explain:'注意更正信息：最终地点是 Room 204，不是原定的 240。'}
    ],
    writing:[
      {title:'Task 2 · 观点展开',text:'题目\nSome people think public transport should be free in cities. To what extent do you agree or disagree?\n\n练习目标\n写一个 80–120 词的主体段：主题句 → 解释原因 → 具体例子 → 回扣观点。使用清晰、准确的表达，不必追求生僻词。',question:'写下你的主体段草稿（自我练习，不会自动评分）。',type:'textarea',answer:null,explain:'自检：每句话是否支持段落中心？例子是否具体？连接词是否自然？留意主谓一致、冠词和可数名词。'},
      {title:'Task 2 · 双边讨论',text:'题目\nSome people prefer to work for a large company, while others prefer to work for a small company. Discuss both views and give your opinion.\n\n练习目标\n用 3 分钟列出双方各一个理由，再写出你自己的立场。',question:'写下你的立场句和双方的核心理由。',type:'textarea',answer:null,explain:'自检：是否回应双方观点？你的立场是否明确且前后一致？理由是否有解释，而不只是罗列？'},
      {title:'Task 1 · 数据概述',text:'图表信息（模拟练习）\nA 城市公交使用率：2010 年 40%，2020 年 55%。\nB 城市公交使用率：2010 年 50%，2020 年 45%。\n\n练习目标\n用 2–3 句话概述主要趋势与对比，不需要逐项重复所有数字。',question:'写下你的 overview 与一个关键对比句。',type:'textarea',answer:null,explain:'自检：有没有概括整体趋势？有没有准确比较起点、终点和变化方向？数字是否照抄无误？'}
    ],
    speaking:[
      {title:'口语 Part 2 · 一次有趣的旅行',text:'Describe a journey that you enjoyed.\nYou should say:\n• where you went\n• who you went with\n• what you did there\nand explain why you enjoyed this journey.\n\n准备 1 分钟，尝试连续表达 1–2 分钟。可录音后回听。',question:'写下关键词提纲，或用手机录音练习后自评。',type:'textarea',answer:null,explain:'自检：是否回答所有提示？故事是否按时间顺序？是否补充了具体细节和感受？'},
      {title:'口语 Part 2 · 一项你学会的新技能',text:'Describe a skill you learned that was useful to you.\nYou should say:\n• what the skill was\n• when and how you learned it\n• who helped you learn it\nand explain why it was useful.\n\n准备 1 分钟，连续表达约 1–2 分钟。',question:'开始录音回答。停止后可查看浏览器语音识别转写和练习型反馈。',type:'speaking',answer:null,explain:'练习型反馈只提供可观察的语言改进提示，不是 IELTS 口语官方评分。'},
      {title:'口语 Part 3 · 城市生活',text:'讨论题\nHow can cities encourage people to use public transport?\n\n尝试先直接回答，再解释原因，最后给一个具体例子或条件。',question:'写下 2–4 个要点，或口头回答后记录复盘。',type:'textarea',answer:null,explain:'自检：观点是否清楚？解释是否展开？有没有比较、因果或例子支撑？'},
      {title:'口语 Part 1 · 阅读习惯',text:'回答问题\nDo you enjoy reading?\nWhat kinds of books do you usually read?\nDo you prefer reading paper books or e-books?\n\n每题尝试回答 2–3 句，并加入个人细节。',question:'写下其中一道题的口语回答提纲。',type:'textarea',answer:null,explain:'自检：是否自然直接作答？有没有补充原因或例子？避免背诵感，注意语速与清晰度。'}
    ]
  };
  const Store = (typeof IELTSStorage !== 'undefined') ? IELTSStorage : null;
  let attempts = [], cambridgeState = {}, writingDrafts = {}, goals = {weeklyMinutes:300,targetBand:7.5};
  let reminders = {enabled:true,dailyTime:'20:00',wrongDue:true,streak:true,weeklyGoal:true,notifications:false,lastNotified:{}};
  let practiceTimer = null, practiceTick = null;
  let storageStatus = {mode:'localstorage', lastSavedAt:null, error:null};
  function initialUnified(){
    if(!Store) return null;
    try{ const cached=JSON.parse(localStorage.getItem(Store.CACHE_KEY)||'null'); if(cached) return Store.normalizeState(cached); }catch(_){}
    const legacy=Store.readLegacy(localStorage);
    return Store.hasLegacyData(legacy) ? Store.normalizeState(legacy) : Store.emptyState();
  }
  const bootState = initialUnified();
  let state = bootState
    ? {sessions:bootState.sessions, plan:bootState.plan.plan.length?bootState.plan.plan:DEFAULT_PLAN, doneDays:bootState.plan.doneDays, selectedMonth:bootState.plan.selectedMonth}
    : {sessions:[], plan:DEFAULT_PLAN, doneDays:[], selectedMonth:1};
  let reviewQueue = bootState ? bootState.reviewQueue : [];
  let vocabDeck = bootState ? bootState.vocabDeck : [];
  if(bootState){ attempts=bootState.attempts; cambridgeState=bootState.cambridge; writingDrafts=bootState.writing.drafts; goals=bootState.goals; reminders=bootState.reminders; }
  let listenType = bootState ? bootState.position.listenType : 'choice';
  let skill = bootState ? bootState.position.skill : 'reading';
  let indexes = bootState ? {...bootState.position.indexes} : {reading:0,listening:0,writing:0,speaking:0};
  let answered=false, toastTimer;
  let listenView = bootState ? bootState.position.listenView : 'quick';
  let writingTrack = bootState ? bootState.writing.track : 'academic';
  let writingView = bootState ? bootState.writing.view : 'task2';
  let writingTimer=null;
  const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>Array.from(root.querySelectorAll(s));
  function collectState(){
    return {schemaVersion:1,
      plan:{selectedMonth:state.selectedMonth, plan:state.plan, doneDays:state.doneDays},
      sessions:state.sessions, attempts, reviewQueue, vocabDeck,
      cambridge:cambridgeState,
      writing:{track:writingTrack, view:writingView, drafts:writingDrafts},
      position:{skill, indexes, listenView, listenType},
      goals, reminders,
      meta:(bootState&&bootState.meta)||{}};
  }
  function applyUnified(u){
    state={sessions:u.sessions, plan:u.plan.plan.length?u.plan.plan:monthWeekPlan(u.plan.selectedMonth), doneDays:u.plan.doneDays, selectedMonth:u.plan.selectedMonth};
    reviewQueue=u.reviewQueue; vocabDeck=u.vocabDeck; attempts=u.attempts;
    cambridgeState=u.cambridge; writingDrafts=u.writing.drafts; goals=u.goals; reminders=u.reminders;
    skill=u.position.skill; indexes={...u.position.indexes}; listenView=u.position.listenView; listenType=u.position.listenType;
    writingTrack=u.writing.track; writingView=u.writing.view;
    $$('.skill-tab').forEach(x=>x.classList.toggle('selected',x.dataset.skill===skill));
  }
  const store = Store ? Store.createStore({
    localStorage,
    indexedDB: (typeof indexedDB!=='undefined') ? indexedDB : null,
    onStatus:(status)=>{ storageStatus=status; renderStorageStatus(); }
  }) : null;
  function persist(){
    if(store){ store.persist(collectState()); return; }
    try{ localStorage.setItem(STORAGE_KEY,JSON.stringify(state)); }catch(_){ notify('无法保存：浏览器本地存储空间不足。'); }
  }
  function save(){ persist(); }
  function saveLocalArray(key,value){
    if(key===REVIEW_KEY) reviewQueue=value;
    if(key===VOCAB_KEY) vocabDeck=value;
    persist(); return true;
  }
  function formatDuration(sec){sec=Math.max(0,Math.round(sec||0));const m=Math.floor(sec/60),r=sec%60;return m?`${m} 分 ${String(r).padStart(2,'0')} 秒`:`${r} 秒`}
  function startPracticeTimer(kind,title){
    const now=new Date();
    practiceTimer={startedAt:now.toISOString(),startedMs:now.getTime(),skill,kind:kind||'practice',title:title||''};
    renderPracticeElapsed();
    if(practiceTick)clearInterval(practiceTick);
    practiceTick=setInterval(renderPracticeElapsed,1000);
  }
  function practiceElapsedSec(){return practiceTimer?Math.max(0,Math.round((Date.now()-practiceTimer.startedMs)/1000)):0}
  function renderPracticeElapsed(){
    const el=$('#practice-elapsed'); if(!el)return;
    if(!practiceTimer){el.textContent='本次练习计时：尚未开始';return}
    const sec=practiceElapsedSec();
    el.textContent=`本次练习计时：${formatDuration(sec)} · 开始 ${new Date(practiceTimer.startedAt).toLocaleTimeString('zh-CN',{hour12:false})}`;
    const input=$('#session-minutes');
    if(input&&document.activeElement!==input)input.value=String(Math.max(1,Math.ceil(sec/60)));
  }
  function finishPracticeTiming(){
    const endedAt=new Date().toISOString();
    return {startedAt:practiceTimer?practiceTimer.startedAt:endedAt,endedAt,durationSec:practiceElapsedSec()};
  }
  function recordAttempt(attemptSkill,kind,title,correct,total){
    const timing=finishPracticeTiming();
    attempts.unshift({id:`a-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,at:timing.endedAt,date:dateKey(),skill:attemptSkill,kind,title,correct,total:total||1,...timing});
    attempts=attempts.slice(0,2000); persist();
  }
  function renderStorageStatus(){
    const label = storageStatus.mode==='indexeddb' ? 'IndexedDB 已落库' : 'localStorage 降级保存';
    const when = storageStatus.lastSavedAt ? ` · 最后保存 ${new Date(storageStatus.lastSavedAt).toLocaleString('zh-CN',{hour12:false})}` : '';
    const err = storageStatus.error ? ` · ${storageStatus.error}` : '';
    $$('[data-storage-status]').forEach(el=>{ el.textContent=`${label}${when}${err}`; });
  }
  function addReview(item){
    reviewQueue = Store ? Store.recordWrong(reviewQueue,item) : [{...item,addedAt:new Date().toISOString(),reviewed:false},...reviewQueue].slice(0,200);
    saveLocalArray(REVIEW_KEY,reviewQueue); renderStudyTools(); renderHome(); renderReminders();
    const saved=reviewQueue.find(x=>x.id===item.id);
    notify(saved&&saved.errorCount>1?`错题已加重：第 ${saved.errorCount} 次错，明天优先复习`:'已加入错题本，明天到期复习');
  }
  function addVocab(word,meaning,note=''){const clean=word.trim();if(!clean)return false;const existing=vocabDeck.find(card=>card.word.toLowerCase()===clean.toLowerCase());if(existing){existing.meaning=meaning.trim();existing.note=note.trim();existing.updatedAt=new Date().toISOString()}else vocabDeck.unshift({id:`v-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,word:clean,meaning:meaning.trim(),note:note.trim(),level:0,dueAt:Date.now(),addedAt:new Date().toISOString()});saveLocalArray(VOCAB_KEY,vocabDeck);renderStudyTools();return true}
  function scheduleVocab(card,rating){const gaps=[0,1,3,7,14,30];card.level=rating==='again'?0:Math.min(5,(Number(card.level)||0)+1);card.dueAt=Date.now()+gaps[card.level]*86400000;if(rating==='again')card.dueAt=Date.now();saveLocalArray(VOCAB_KEY,vocabDeck);renderStudyTools()}
  function renderStudyTools(){
    const mount=$('#study-tools');if(!mount)return;
    const due=vocabDeck.filter(c=>(c.dueAt||0)<=Date.now());
    const queue=Store?Store.sortReview(reviewQueue):reviewQueue;
    const dueWrong=Store?Store.dueReviews(reviewQueue):[];
    const fmt=(iso)=>iso?new Date(iso).toLocaleString('zh-CN',{hour12:false}):'—';
    const wrongHtml=queue.length?queue.map(item=>{
      const isDue=!item.mastered&&item.nextReviewAt&&new Date(item.nextReviewAt).getTime()<=Date.now();
      return `<article class="study-item wrong-item ${(item.mastered||item.reviewed||item.status==='reviewed'||item.status==='mastered')?'is-reviewed':''} ${isDue?'is-due':''}">
        <div><b>${isDue?'⚠ 到期 · ':''}${esc(item.title)}</b>
        <p>错因：${esc(item.reason||item.note||'未添加错因')}</p>
        ${item.myAnswer||item.correctAnswer?`<p>我的答案：<span class="wrong-answer">${esc(item.myAnswer||'（未填）')}</span> · 正确答案：<b>${esc(item.correctAnswer||'—')}</b></p>`:''}
        <small>错 ${item.errorCount||1} 次 · 首次 ${fmt(item.firstWrongAt||item.addedAt)} · 最近 ${fmt(item.lastWrongAt)} · ${item.mastered?'已掌握':`下次复习 ${fmt(item.nextReviewAt)}`}</small></div>
        <div class="wrong-actions">
          ${item.redo?`<button type="button" data-review-redo="${esc(item.id)}">重做</button>`:''}
          ${item.mastered?`<button type="button" data-review-reopen="${esc(item.id)}">重开</button>`:`<button type="button" data-review-done="${esc(item.id)}">已复习</button><button type="button" data-review-mastered="${esc(item.id)}">标记掌握</button>`}
          <button type="button" data-review-delete="${esc(item.id)}" aria-label="删除错题">删除</button>
        </div></article>`}).join(''):'<p class="empty-state">暂时没有错题。答错会自动进错题本并置顶提醒。</p>';
    mount.innerHTML=`<div class="local-study-tools"><div class="local-study-head"><div><span class="eyebrow">WRONG-ANSWER BOOK · LOCAL ONLY</span><h3>错题本与词汇卡</h3><p>答错自动入本、重复错加重；按 1/3/7/14 天间隔复习，到期标红。仅保存在此浏览器。</p></div><button class="button button-outline" id="study-export">导出复习数据</button></div>
    <div class="study-tool-grid"><section class="study-tool-card wrong-card"><h4>错题本 <span class="${dueWrong.length?'due-count':''}">${dueWrong.length} 道到期 · ${queue.filter(x=>!x.mastered).length} 待掌握</span></h4>
    <form id="review-add-form"><label>题目/知识点<input id="review-title" required maxlength="120" placeholder="例如：T/F/NG 判断依据"></label><label>错因或下次提醒<input id="review-note" maxlength="240" placeholder="例如：把未提及误判成 False"></label><button class="button button-dark" type="submit">加入错题本</button></form>
    <div class="study-card-list">${wrongHtml}</div></section>
    <section class="study-tool-card"><h4>个人词汇卡 <span>${due.length} 张待复习</span></h4><form id="vocab-add-form"><label>英文词/短语<input id="vocab-word" required maxlength="100" placeholder="例如：allocate resources"></label><label>中文释义<input id="vocab-meaning" required maxlength="160" placeholder="例如：分配资源"></label><label>个人例句/来源备注<input id="vocab-note" maxlength="240" placeholder="写自己的例句或记录来源"></label><button class="button button-dark" type="submit">保存词卡</button></form><div class="vocab-review-card">${due.length?`<b>${esc(due[0].word)}</b><details><summary>显示释义</summary><p>${esc(due[0].meaning)}</p><small>${esc(due[0].note||'自建词卡')}</small></details><div class="vocab-rating"><button type="button" data-vocab-rate="again">再练</button><button type="button" data-vocab-rate="known">记住了</button></div>`:'<p class="empty-state">暂无到期词卡。可添加自己的生词与例句。</p>'}</div><details class="all-vocab"><summary>词卡列表（${vocabDeck.length}）</summary><ul>${vocabDeck.map(card=>`<li><b>${esc(card.word)}</b> — ${esc(card.meaning)} <button type="button" data-vocab-delete="${esc(card.id)}">删除</button></li>`).join('')}</ul></details></section></div>
    <p class="study-license-note">词卡默认由你自行创建。本功能未内置或转载第三方词典/题目/音频；使用外部开放词汇数据时请先核对其具体许可并保留要求的署名。</p></div>`;
    $('#review-add-form').addEventListener('submit',event=>{event.preventDefault();const title=$('#review-title').value.trim();if(title)addReview({id:`r-${title}`,title,questionTitle:title,note:$('#review-note').value.trim(),reason:$('#review-note').value.trim()});$('#review-title').value='';$('#review-note').value=''});
    $('#vocab-add-form').addEventListener('submit',event=>{event.preventDefault();if(addVocab($('#vocab-word').value,$('#vocab-meaning').value,$('#vocab-note').value)){ $('#vocab-word').value='';$('#vocab-meaning').value='';$('#vocab-note').value=''}});
    const act=(selector,action)=>$$(selector,mount).forEach(button=>button.addEventListener('click',()=>{
      const id=button.dataset.reviewDone||button.dataset.reviewMastered||button.dataset.reviewReopen;
      reviewQueue=Store?Store.markReview(reviewQueue,id,action):reviewQueue;
      saveLocalArray(REVIEW_KEY,reviewQueue);renderStudyTools();renderHome();renderReminders();
      notify(action==='mastered'?'错题已标记掌握':action==='reopen'?'错题已重开，今天到期':'已复习，下次按间隔提醒');
    }));
    act('[data-review-done]','reviewed'); act('[data-review-mastered]','mastered'); act('[data-review-reopen]','reopen');
    $$('[data-review-redo]',mount).forEach(button=>button.addEventListener('click',()=>{
      const item=reviewQueue.find(x=>x.id===button.dataset.reviewRedo); if(!item||!item.redo)return;
      skill=item.redo.skill||skill; if(Number.isInteger(item.redo.index))indexes[skill]=item.redo.index;
      if(item.redo.listenView)listenView=item.redo.listenView; if(item.redo.listenType)listenType=item.redo.listenType;
      $$('.skill-tab').forEach(x=>x.classList.toggle('selected',x.dataset.skill===skill));
      persist(); showPage('practice'); renderQuestion(); notify('已回到这道错题，重做一次');
    }));
    $$('[data-review-delete]',mount).forEach(button=>button.addEventListener('click',()=>{reviewQueue=reviewQueue.filter(x=>x.id!==button.dataset.reviewDelete);saveLocalArray(REVIEW_KEY,reviewQueue);renderStudyTools();renderHome();renderReminders()}));
    $$('[data-vocab-delete]',mount).forEach(button=>button.addEventListener('click',()=>{vocabDeck=vocabDeck.filter(x=>x.id!==button.dataset.vocabDelete);saveLocalArray(VOCAB_KEY,vocabDeck);renderStudyTools()}));
    $$('[data-vocab-rate]',mount).forEach(button=>button.addEventListener('click',()=>{if(due.length)scheduleVocab(due[0],button.dataset.vocabRate)}));
    $('#study-export').addEventListener('click',exportStudyTools);
  }
  function exportStudyTools(){const blob=new Blob([JSON.stringify({exportedAt:new Date().toISOString(),reviewQueue,vocabDeck},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='ielts-personal-review.json';document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);notify('复习数据备份已导出')}
  function recordMissed(q,reason,details={}){
    const itemSkill=details.skill||skill;
    addReview({id:details.id||`q-${itemSkill}-${q.title}`,title:`${SKILLS[itemSkill].name} · ${q.title}`,questionTitle:q.title,skill:itemSkill,
      note:reason||q.explain||'再次复核题目证据',reason:reason||q.explain||'再次复核题目证据',
      myAnswer:details.myAnswer||'',correctAnswer:details.correctAnswer||q.answer||'',
      redo:details.redo||{skill:itemSkill,index:indexes[itemSkill],listenView,listenType}});
  }
  function notify(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2400)}
  function dateKey(date=new Date()){return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`}
  function parseDate(key){const [y,m,d]=key.split('-').map(Number);return new Date(y,m-1,d)}
  function showPage(page){if(page!=='practice'&&activeRecognition)stopSpeechPractice();$$('.page').forEach(p=>p.classList.toggle('active',p.id===`page-${page}`));$$('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.page===page));const names={home:'学习总览',plan:'学习计划',practice:'练习中心',progress:'练习记录'};$('#page-title').textContent=names[page]||names.home;window.scrollTo({top:0,behavior:'smooth'});if(page==='progress')renderProgress();if(page==='plan')renderPlan();if(page==='home')renderHome();renderReminders()}
  function skillKeyName(key){return SKILLS[key]?.name||key}
  function weekStart(date=new Date()){const d=new Date(date.getFullYear(),date.getMonth(),date.getDate());const weekday=(d.getDay()+6)%7;d.setDate(d.getDate()-weekday);return d}
  function currentStreak(){const unique=[...new Set(state.sessions.map(s=>s.date))].sort().reverse();if(!unique.length)return 0;const today=dateKey(),yesterday=dateKey(new Date(Date.now()-86400000));if(unique[0]!==today&&unique[0]!==yesterday)return 0;let count=0,expected=parseDate(unique[0]);for(const key of unique){if(dateKey(expected)!==key)break;count++;expected.setDate(expected.getDate()-1)}return count}

  function currentReminders(){return Store?Store.buildReminders(collectState()):[]}
  function renderReminders(){
    const list=currentReminders();
    const banner=$('#reminder-banner');
    if(banner){
      banner.hidden=!list.length;
      banner.innerHTML=list.length?`<strong>提醒中心</strong>${list.map(r=>`<button type="button" class="reminder-item level-${r.level}" data-reminder-action="${r.action}"><b>${esc(r.title)}</b><span>${esc(r.body)}</span></button>`).join('')}`:'';
      $$('[data-reminder-action]',banner).forEach(b=>b.addEventListener('click',()=>{
        if(b.dataset.reminderAction==='review'){showPage('progress');setTimeout(()=>$('#study-tools')?.scrollIntoView({behavior:'smooth'}),50)}
        else showPage('practice');
      }));
    }
    const center=$('#reminder-center');
    if(center){
      const perm=(typeof Notification!=='undefined')?Notification.permission:'unsupported';
      center.innerHTML=`<div class="panel-heading"><div><span class="eyebrow">REMINDERS</span><h3>提醒中心</h3></div><span class="focus-badge">${list.length} 条待处理</span></div>
      ${list.length?list.map(r=>`<div class="reminder-row level-${r.level}"><b>${esc(r.title)}</b><span>${esc(r.body)}</span></div>`).join(''):'<p class="empty-state">暂无提醒。错题到期、每日练习、连续学习与本周目标会在这里出现。</p>'}
      <div class="reminder-settings">
        <label><input type="checkbox" id="rem-enabled" ${reminders.enabled?'checked':''}> 开启提醒</label>
        <label>每日练习提醒 <input type="time" id="rem-daily-time" value="${esc(reminders.dailyTime)}"></label>
        <label><input type="checkbox" id="rem-wrong" ${reminders.wrongDue?'checked':''}> 错题到期提醒</label>
        <label><input type="checkbox" id="rem-streak" ${reminders.streak?'checked':''}> 连续学习提醒</label>
        <label><input type="checkbox" id="rem-weekly" ${reminders.weeklyGoal?'checked':''}> 本周目标未达提醒</label>
        <label><input type="checkbox" id="rem-notifications" ${reminders.notifications?'checked':''}> 浏览器通知（需授权）</label>
        <button type="button" class="button button-outline" id="rem-permission">开启浏览器通知</button>
        <span id="rem-permission-status">通知权限：${perm==='granted'?'已授权':perm==='denied'?'已拒绝（降级应用内提醒）':perm==='default'?'未授权':'此浏览器不支持（降级应用内提醒）'}</span>
      </div>
      <p class="reminder-note">静态 PWA 无后台推送：提醒在打开应用时检查；浏览器通知也需你授权且应用/浏览器允许，不能保证关掉应用后准时推送。</p>`;
      const bind=(id,fn)=>{const el=$(id);if(el)el.addEventListener('change',()=>{fn(el);persist();renderReminders();maybeNotify()})};
      bind('#rem-enabled',el=>reminders.enabled=el.checked);
      bind('#rem-daily-time',el=>reminders.dailyTime=el.value||'20:00');
      bind('#rem-wrong',el=>reminders.wrongDue=el.checked);
      bind('#rem-streak',el=>reminders.streak=el.checked);
      bind('#rem-weekly',el=>reminders.weeklyGoal=el.checked);
      bind('#rem-notifications',el=>reminders.notifications=el.checked);
      const permBtn=$('#rem-permission');
      if(permBtn)permBtn.addEventListener('click',async()=>{
        if(typeof Notification==='undefined'){notify('此浏览器不支持通知，已降级应用内提醒');return}
        const result=await Notification.requestPermission();
        reminders.notifications=result==='granted'; persist(); renderReminders();
        notify(result==='granted'?'浏览器通知已开启':'未授权通知，已降级应用内提醒');
        maybeNotify(true);
      });
    }
    const dueEl=$('#home-due-wrong');
    if(dueEl){
      const due=Store?Store.dueReviews(reviewQueue):[];
      dueEl.innerHTML=due.length?`<strong>${due.length}</strong><span>道错题到期，先复习再学新题</span>`:`<strong>0</strong><span>道错题到期</span>`;
      dueEl.classList.toggle('has-due',due.length>0);
    }
  }
  function maybeNotify(force){
    if(!reminders.enabled||!reminders.notifications)return;
    if(typeof Notification==='undefined'||Notification.permission!=='granted')return;
    const today=dateKey(); let changed=false;
    for(const r of currentReminders()){
      const key=`${r.id}:${today}`;
      if(!force&&reminders.lastNotified[key])continue;
      try{new Notification(`IELTS 7.5 · ${r.title}`,{body:r.body,tag:key})}catch(_){}
      reminders.lastNotified[key]=new Date().toISOString(); changed=true;
    }
    if(changed)persist();
  }
  function renderHome(){const monday=weekStart();const weekly=state.sessions.filter(s=>parseDate(s.date)>=monday);$('#week-minutes').innerHTML=`${weekly.reduce((n,s)=>n+(Number(s.minutes)||0),0)}<small> 分钟</small>`;$('#week-sessions').textContent=`${weekly.length} 次练习`;const streak=currentStreak();$('#streak-count').innerHTML=`${streak}<small> 天</small>`;$('#streak-dots').innerHTML=Array.from({length:7},(_,i)=>`<i class="${i<Math.min(streak,7)?'on':''}"></i>`).join('');renderReminders()}
  function calculateOverall(scores){const mean=scores.reduce((sum,value)=>sum+Number(value||0),0)/4;const rounded=Math.floor(mean*2+0.5)/2;return{mean,rounded}}
  function updateBandPlanner(){const selects=$$('[data-band]');if(selects.length!==4)return;const scores=selects.map(el=>Number(el.value));const {mean,rounded}=calculateOverall(scores);$('#band-score-result').textContent=`${scores.map(v=>v.toFixed(1)).join(' + ')} = ${scores.reduce((a,b)=>a+b,0).toFixed(1)}；平均 ${mean.toFixed(3).replace(/0+$/,'').replace(/\.$/,'')} → Overall ${rounded.toFixed(1)}`;}
  function monthPhase(month){return month<=3?'foundation':month<=6?'bridge':month<=9?'ielts':'sprint'}
  function monthWeekPlan(month){return WEEK_TEMPLATES[monthPhase(month)].map(([day,title,detail,minutes,skill])=>({day:`${day} · M${month}`,skill,title,detail,minutes}))}
  function renderPlan(){const month=Math.max(1,Math.min(12,Number(state.selectedMonth)||1));const item=YEAR_PLAN[month-1];state.plan=monthWeekPlan(month);const select=$('#plan-month-select');if(select)select.value=String(month);const progress=$('#plan-month-progress');if(progress)progress.textContent=`已选择第 ${month}/12 月 · ${item.phase}`;const intro=$('#plan-current-focus');if(intro)intro.innerHTML=`<strong>第 ${month} 月 · ${esc(item.title)}</strong><p>${esc(item.goal)}</p><p><b>本月重点：</b>${esc(item.focus)}</p><p><b>阶段检查：</b>${esc(item.gate)}</p>`;const roadmap=$('#year-roadmap');if(roadmap)roadmap.innerHTML=YEAR_PLAN.map(m=>`<article class="roadmap-month ${m.month===month?'current':''}"><span class="roadmap-number">${String(m.month).padStart(2,'0')}</span><span class="roadmap-phase">${esc(m.phase)}</span><h4>${esc(m.title)}</h4><p>${esc(m.goal)}</p><details><summary>本月重点与过关自查</summary><p><b>训练：</b>${esc(m.focus)}</p><p><b>自查：</b>${esc(m.gate)}</p></details><button type="button" class="text-button roadmap-select" data-select-month="${m.month}">${m.month===month?'当前月份':'查看本月计划'}</button></article>`).join('');$$('[data-select-month]',roadmap||document).forEach(btn=>btn.addEventListener('click',()=>selectPlanMonth(Number(btn.dataset.selectMonth))));const grid=$('#plan-grid');grid.innerHTML=state.plan.map((p,i)=>`<article class="panel plan-day ${state.doneDays.includes(i)?'done':''}"><div class="day-number">${p.day.split(' · ')[0]}</div><div><h4>${esc(p.title)}</h4><p>${esc(p.detail)}</p></div><button class="text-button" data-toggle-day="${i}" aria-label="标记${esc(p.title)}${state.doneDays.includes(i)?'未完成':'完成'}">${state.doneDays.includes(i)?'撤销':'完成'} · ${p.minutes?`${Math.floor(p.minutes/60)}小时${p.minutes%60?`${p.minutes%60}分钟`:''}`:'休息'}</button></article>`).join('');$$('[data-toggle-day]',grid).forEach(btn=>btn.addEventListener('click',()=>{const i=Number(btn.dataset.toggleDay);state.doneDays=state.doneDays.includes(i)?state.doneDays.filter(x=>x!==i):[...state.doneDays,i];save();renderPlan();notify(state.doneDays.includes(i)?'计划已打卡，做得好！':'已撤销打卡')}))}
  function selectPlanMonth(month){state.selectedMonth=Math.max(1,Math.min(12,month));state.doneDays=[];state.plan=monthWeekPlan(state.selectedMonth);save();renderPlan()}
  function esc(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}

  /* v0.1.6 audio: reliable TTS unlock + recording-first speaking (@Sam) */
  let ttsRate=Number(localStorage.getItem('ielts-tts-rate-v1'))||0.9;
  if(![0.75,0.9,1,1.1].includes(ttsRate))ttsRate=0.9;
  let ttsToken=0,ttsPlaying=false;
  function pickEnglishVoice(){
    const voices=(window.speechSynthesis&&window.speechSynthesis.getVoices&&window.speechSynthesis.getVoices())||[];
    const norm=v=>String(v.lang||'').replace('_','-').toLowerCase();
    return voices.find(v=>norm(v)==='en-gb')||voices.find(v=>norm(v).startsWith('en-gb'))
      ||voices.find(v=>norm(v)==='en-us')||voices.find(v=>norm(v).startsWith('en'))||null;
  }
  function splitSentences(text){
    const parts=String(text||'').replace(/\s+/g,' ').match(/[^.!?]+[.!?]+["']?|[^.!?]+$/g)||[];
    return parts.map(s=>s.trim()).filter(Boolean);
  }
  function ttsControlsHTML(){
    return `<div class="audio-actions"><button class="button button-dark" id="play-audio" type="button">▶ 播放示例朗读</button>`
      +`<button class="button button-outline" id="stop-audio" type="button" disabled>■ 停止</button>`
      +`<button class="button button-outline" id="test-audio" type="button">🔊 测试声音</button>`
      +`<label class="tts-rate-label">语速<select id="tts-rate" aria-label="朗读语速">`
      +[0.75,0.9,1,1.1].map(r=>`<option value="${r}"${r===ttsRate?' selected':''}>${r}×</option>`).join('')
      +`</select></label><button class="text-button" id="toggle-transcript" type="button">显示听力脚本</button></div>`
      +`<p class="tts-status" id="tts-status" role="status" aria-live="polite">点「测试声音」先确认能听到；iPhone 请关闭侧边静音开关并调高音量。</p>`
      +`<details class="transcript-details" id="transcript-details" hidden><summary>听力脚本（听完再展开核对）</summary><div class="transcript-copy"></div></details>`;
  }
  function setTtsStatus(msg){const el=$('#tts-status');if(el)el.textContent=msg;}
  function expandTranscript(){
    const d=$('#transcript-details');if(d)d.hidden=false;
    const b=$('#toggle-transcript');if(b)b.textContent='收起听力脚本';
  }
  function stopTTS(silent){
    ttsToken++;ttsPlaying=false;
    if(window.speechSynthesis)try{window.speechSynthesis.cancel()}catch(_){}
    const stop=$('#stop-audio');if(stop)stop.disabled=true;
    const play=$('#play-audio');if(play)play.textContent='▶ 播放示例朗读';
    if(!silent)setTtsStatus('已停止播放。');
  }
  function speakText(text,opts={}){
    const synth=window.speechSynthesis, Utter=window.SpeechSynthesisUtterance;
    if(!synth||!Utter){
      setTtsStatus('此浏览器不支持语音合成（TTS），已展开脚本，请照脚本练习或换 Safari/Chrome 打开。');
      expandTranscript();notify('浏览器不支持语音合成，已展开脚本');return;
    }
    const sentences=splitSentences(text);
    if(!sentences.length){setTtsStatus('没有可朗读的文本。');return;}
    const token=++ttsToken;
    /* iOS unlock: resume + cancel inside the tap handler, then queue sentences */
    try{synth.resume()}catch(_){}
    try{synth.cancel()}catch(_){}
    const begin=()=>{
      if(token!==ttsToken)return;
      const voice=pickEnglishVoice();
      ttsPlaying=true;
      const stop=$('#stop-audio');if(stop)stop.disabled=false;
      const play=$('#play-audio');if(play)play.textContent='↻ 重播';
      setTtsStatus(voice?`正在朗读（${voice.lang} · ${ttsRate}×）…没声音请关 iPhone 静音开关、调高音量。`
        :'正在朗读（系统默认语音）…没声音请关 iPhone 静音开关、调高音量。');
      let index=0,started=false;
      const watchdog=setTimeout(()=>{
        if(token===ttsToken&&ttsPlaying&&!started){
          setTtsStatus('朗读没有启动：请关 iPhone 静音开关、调高音量，再点「测试声音」；仍无声已展开脚本兜底。');
          expandTranscript();
        }
      },2500);
      const next=()=>{
        if(token!==ttsToken)return;
        if(index>=sentences.length){
          clearTimeout(watchdog);ttsPlaying=false;
          const s=$('#stop-audio');if(s)s.disabled=true;
          setTtsStatus(opts.test?'测试声音播放完毕，能听到就说明声音正常。':'朗读完毕，可点「重播」再听一遍。');
          return;
        }
        const u=new Utter(sentences[index++]);
        u.lang=voice?voice.lang:'en-GB';if(voice)u.voice=voice;
        u.rate=ttsRate;u.volume=1;u.pitch=1;
        u.onstart=()=>{started=true;clearTimeout(watchdog);};
        u.onend=()=>next();
        u.onerror=event=>{
          clearTimeout(watchdog);
          if(token!==ttsToken||event.error==='canceled'||event.error==='interrupted')return;
          ttsPlaying=false;const s=$('#stop-audio');if(s)s.disabled=true;
          setTtsStatus(`朗读失败（${event.error||'未知错误'}），已展开脚本兜底；请关静音开关、调高音量后点「测试声音」重试。`);
          expandTranscript();
        };
        try{synth.resume()}catch(_){}
        synth.speak(u);
      };
      next();
    };
    const voices=synth.getVoices?synth.getVoices():[];
    if(voices&&voices.length){begin();return;}
    /* voices not loaded yet (common on iOS): wait briefly for voiceschanged */
    setTtsStatus('正在加载语音…');
    let done=false;
    const finish=()=>{if(done)return;done=true;begin();};
    if('onvoiceschanged' in synth){
      const prev=synth.onvoiceschanged;
      synth.onvoiceschanged=()=>{if(prev)try{prev()}catch(_){} finish();};
    }
    setTimeout(finish,700);
  }
  function wireTTS(getText,transcriptText){
    const copy=$('#transcript-details .transcript-copy');
    if(copy)copy.textContent=transcriptText;
    const play=$('#play-audio'),stop=$('#stop-audio'),test=$('#test-audio'),rate=$('#tts-rate'),toggle=$('#toggle-transcript');
    if(play)play.addEventListener('click',()=>speakText(getText()));
    if(stop)stop.addEventListener('click',()=>stopTTS());
    if(test)test.addEventListener('click',()=>speakText('This is a sound test, if you can hear this, listening audio is working.',{test:true}));
    if(rate)rate.addEventListener('change',event=>{ttsRate=Number(event.target.value)||0.9;try{localStorage.setItem('ielts-tts-rate-v1',String(ttsRate))}catch(_){}setTtsStatus(`语速已设为 ${ttsRate}×，点播放生效。`);});
    if(toggle)toggle.addEventListener('click',()=>{const d=$('#transcript-details');d.hidden=!d.hidden;toggle.textContent=d.hidden?'显示听力脚本':'收起听力脚本';});
    if(window.speechSynthesis&&window.speechSynthesis.getVoices)window.speechSynthesis.getVoices();
  }
  function renderListeningCompanion(){const tools=$('#audio-tools');const saved=cambridgeState||{};tools.innerHTML=`<div class="cambridge-companion"><div class="cambridge-companion-head"><div><span class="eyebrow">CAMBRIDGE IELTS · ANSWER SHEET</span><h4>真题配套模式</h4></div><label>练习方式<select id="listen-mode-select"><option value="quick">应用内单题听力</option><option value="types">结构化题型练习</option><option value="cambridge" selected>自有 Cambridge IELTS 音频伴练</option></select></label></div><p class="cambridge-notice">⚠️ 本站不提供音频、没有播放按钮：请用你自己的播放器播放合法拥有/借阅的 Cambridge IELTS 配套音频，本页只提供 40 题答题卡、计时与答案核对，也不上传或复制真题。想听应用内朗读请切到「应用内单题听力」。</p><div class="cambridge-book-row"><label>书册/来源<input id="cambridge-book" placeholder="例如 Cambridge IELTS 18" value="${esc(saved.book||'')}"></label><label>Test<input id="cambridge-test" placeholder="例如 Test 2" value="${esc(saved.test||'')}"></label><label>练习范围<select id="cambridge-section"><option value="full">完整 4 sections · 40 题</option>${CAMBRIDGE_SECTIONS.map(section=>`<option value="${section.number}">仅 Section ${section.number}</option>`).join('')}</select></label></div><div class="cambridge-timer-row"><span id="listen-timer-display">完整听力练习建议约 30 分钟；播放原书配套音频并自行控制进度。</span><button type="button" class="button button-outline" id="listen-timer-start">开始 30 分钟计时</button><button type="button" class="text-button" id="listen-timer-reset">重置</button></div><div class="listen-answer-sheet">${CAMBRIDGE_SECTIONS.map(section=>`<section class="listen-section" data-listen-section="${section.number}"><h5>${section.title} <small>10 题</small></h5><p>${section.hint} 常见题型：${section.types}。</p><div class="listen-answer-grid">${Array.from({length:10},(_,i)=>{const n=(section.number-1)*10+i+1;return `<label>${n}<input inputmode="text" autocomplete="off" data-listen-answer="${n}" aria-label="第 ${n} 题作答" value="${esc(saved.answers?.[n-1]||'')}"></label>`}).join('')}</div></section>`).join('')}</div><details class="answer-key-panel"><summary>输入书后答案 key 并核对（选填）</summary><p>粘贴官方答案，按逗号/空格/换行分隔 40 题。若只做一节，请仍按题号顺序输入该节 10 个答案。答案留存在本机浏览器。</p><textarea id="cambridge-key" rows="3" placeholder="例如：A, C, 14, ...">${esc(saved.key||'')}</textarea><button type="button" class="button button-dark" id="listen-check-key">核对答案</button><div id="listen-result" class="band-score-result" aria-live="polite">${esc(saved.result||'尚未核对答案')}</div></details><small class="cambridge-structure">IELTS Listening 官方结构参考：4 个部分、每部分 10 题；Part 1–2 日常社交，Part 3–4 教育培训；录音只播放一次、口音多样。本模式提供答题卡/计时，不会自动验证 Cambridge 真题题目。</small></div>`;
    $('#listen-mode-select').value='cambridge';$('#listen-mode-select').addEventListener('change',event=>{listenView=event.target.value;persist();renderQuestion()});$('#cambridge-section').value=saved.section||'full';$('#cambridge-section').addEventListener('change',event=>{const selected=event.target.value;$$('[data-listen-section]').forEach(part=>part.hidden=selected!=='full'&&part.dataset.listenSection!==selected);markCambridgeDirty()});$$('[data-listen-answer]').forEach(input=>input.addEventListener('input',()=>saveCambridgeInputs()));['cambridge-book','cambridge-test','cambridge-key'].forEach(id=>$( '#'+id).addEventListener('input',()=>saveCambridgeInputs()));$('#listen-timer-start').addEventListener('click',startListeningTimer);$('#listen-timer-reset').addEventListener('click',resetListeningTimer);$('#listen-check-key').addEventListener('click',checkListeningKey);$('#question-content').textContent='本地语音合成只是原练习的辅助朗读，不能代替 Cambridge IELTS 原音频。请用你自己的真题材料完成正式模拟。';$('#answer-area').innerHTML='';$('#check-answer').hidden=true;$('#next-question').hidden=true;$('#feedback').textContent='';$('#feedback').className='feedback';const selected=$('#cambridge-section');$$('[data-listen-section]').forEach(part=>part.hidden=selected.value!=='full'&&part.dataset.listenSection!==selected.value)}
  function renderListeningTypes(){const tools=$('#audio-tools'),item=LISTENING_TYPES[listenType];tools.innerHTML=`<div class="listening-type-workbench"><div class="quick-listen-head"><label>练习模式<select id="listen-mode-select"><option value="quick">应用内原创快速练习</option><option value="types" selected>原创结构化题型</option><option value="cambridge">自有 Cambridge IELTS 音频伴练</option></select></label><label>题型<select id="listen-type-select">${Object.entries(LISTENING_TYPES).map(([key,value])=>`<option value="${key}">${value.title}</option>`).join('')}</select></label></div><p class="original-content-note">以下均为原创短练习，借鉴常见题型，不是 IELTS/Cambridge 真题。先点播放听，再作答；脚本默认折叠。</p>${ttsControlsHTML()}<article class="listen-type-prompt"><h4>${esc(item.title)}</h4><b>${esc(item.question)}</b>${item.options?`<div class="listen-type-options">${item.options.map((option,i)=>`<label><input type="radio" name="listen-type-answer" value="${esc(option)}"> ${String.fromCharCode(65+i)}. ${esc(option)}</label>`).join('')}</div>`:`<input id="listen-type-free" class="short-answer" placeholder="输入答案" aria-label="听力题答案">`}<button type="button" id="listen-type-check" class="button button-dark">核对答案</button><p id="listen-type-feedback" class="band-score-result" aria-live="polite">先作答后查看解释。</p><button type="button" id="listen-type-miss" class="text-button">加入错题复盘</button><button type="button" id="listen-type-next" class="text-button">换一道原创题</button></article></div>`;$('#listen-mode-select').value='types';$('#listen-type-select').value=listenType;$('#listen-mode-select').addEventListener('change',event=>{listenView=event.target.value;persist();renderQuestion()});$('#listen-type-select').addEventListener('change',event=>{listenType=event.target.value;persist();renderListeningTypes();startPracticeTimer('listening-type',LISTENING_TYPES[listenType].title)});wireTTS(()=>item.text,item.text);$('#listen-type-check').addEventListener('click',()=>{const given=item.options?$('input[name="listen-type-answer"]:checked')?.value:$('#listen-type-free').value.trim();if(!given){notify('先提交一个答案');return}const correct=String(given).trim().toLowerCase()===item.answer.toLowerCase()||(!item.options&&String(given).trim().toLowerCase().includes('glove'));const feedback=$('#listen-type-feedback');feedback.textContent=`${correct?'答对了。':'再听/阅读一次。'} ${item.explain}`;feedback.dataset.correct=correct?'true':'false';recordAttempt('listening','listening-type',item.title,correct?1:0,1);if(!correct)recordMissed({title:item.title,explain:item.explain,answer:item.answer},'答案未匹配；复习关键词和限定条件。',{skill:'listening',myAnswer:String(given),correctAnswer:item.answer,redo:{skill:'listening',listenView:'types',listenType}})});$('#listen-type-miss').addEventListener('click',()=>recordMissed({title:item.title,explain:item.explain,answer:item.answer},'手动标记为需复习。',{skill:'listening',correctAnswer:item.answer,redo:{skill:'listening',listenView:'types',listenType}}));$('#listen-type-next').addEventListener('click',()=>{const keys=Object.keys(LISTENING_TYPES);listenType=keys[(keys.indexOf(listenType)+1)%keys.length];persist();renderListeningTypes();startPracticeTimer('listening-type',LISTENING_TYPES[listenType].title)})}
  function saveCambridgeInputs(){const answers=Array.from({length:40},(_,i)=>$(`[data-listen-answer="${i+1}"]`)?.value||'');cambridgeState={...cambridgeState,book:$('#cambridge-book')?.value||'',test:$('#cambridge-test')?.value||'',section:$('#cambridge-section')?.value||'full',answers,key:$('#cambridge-key')?.value||'',result:(cambridgeState&&cambridgeState.result)||'尚未核对答案'};persist()}
  function markCambridgeDirty(){const result=$('#listen-result');if(result)result.textContent='答案或来源已更改，请重新核对。';saveCambridgeInputs()}
  function checkListeningKey(){const key=$('#cambridge-key').value.trim().split(/[,;\n]+/).map(answer=>answer.trim()).filter(Boolean);const section=$('#cambridge-section').value;const start=section==='full'?1:(Number(section)-1)*10+1;const count=section==='full'?40:10;if(key.length!==count){notify(`请按题号输入 ${count} 个答案`);return}let correct=0,attempted=0;const comparisons=[];for(let i=0;i<count;i++){const number=start+i;const input=$(`[data-listen-answer="${number}"]`);const given=(input?.value||'').trim().toLowerCase().replace(/\s+/g,' ');const expected=key[i].trim().toLowerCase().replace(/\s+/g,' ');if(given)attempted++;if(given&&given===expected)correct++;comparisons.push(`${number}:${given||'—'}/${expected}`)}const result=`已作答 ${attempted}/${count}；匹配 ${correct}/${count}。仅为你输入的答案 key 比较，原书/题目与音频未校验，也不据此估算 band。`;$('#listen-result').textContent=result;saveCambridgeInputs();cambridgeState.result=result;cambridgeState.review=comparisons;persist();for(let i=0;i<count;i++){const number=start+i;const given=($(`[data-listen-answer="${number}"]`)?.value||'').trim();const expected=key[i].trim();if(given.toLowerCase().replace(/\s+/g,' ')!==expected.toLowerCase().replace(/\s+/g,' '))recordMissed({title:`Cambridge ${cambridgeState.book||''} ${cambridgeState.test||''} 第 ${number} 题`.trim(),explain:'对照原书答案 key 复核定位与拼写。',answer:expected},'Cambridge 答题卡核对错误。',{skill:'listening',id:`cambridge-${cambridgeState.book||''}-${cambridgeState.test||''}-${number}`,myAnswer:given,correctAnswer:expected,redo:{skill:'listening',listenView:'cambridge'}})}recordAttempt('listening','cambridge',`Cambridge 答题卡 ${cambridgeState.book||''} ${cambridgeState.test||''}`.trim(),correct,count);}
  let listenCountdown=null,listenSeconds=1800;function startListeningTimer(){startPracticeTimer('cambridge','Cambridge 伴练');if(listenCountdown)clearInterval(listenCountdown);listenSeconds=1800;const display=$('#listen-timer-display'),button=$('#listen-timer-start');button.disabled=true;const tick=()=>{const m=Math.floor(listenSeconds/60),sec=listenSeconds%60;display.textContent=`剩余时间 ${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')} · 按原书音频完成练习。`;if(listenSeconds<=0){clearInterval(listenCountdown);listenCountdown=null;button.disabled=false;display.textContent='计时结束。若做纸笔练习，可根据考务说明另行安排誊写时间。';return}listenSeconds--};tick();listenCountdown=setInterval(tick,1000)}function resetListeningTimer(){if(listenCountdown)clearInterval(listenCountdown);listenCountdown=null;listenSeconds=1800;const display=$('#listen-timer-display'),button=$('#listen-timer-start');if(display)display.textContent='完整听力练习建议约 30 分钟；播放原书配套音频并自行控制进度。';if(button)button.disabled=false}
  function writingDefinitions(){return writingTrack==='general'?['general1','task2']:['academic1','academicMap','task2']}
  function renderWritingMode(){if(writingTimer){clearInterval(writingTimer);writingTimer=null}const panel=$('#writing-tools'),defs=writingDefinitions(),current=WRITING_TASKS[currentKeyForView()]||WRITING_TASKS.task2;const saved=writingDrafts;panel.hidden=false;panel.innerHTML=`<div class="writing-workbench"><div class="writing-workbench-head"><div><span class="eyebrow">IELTS WRITING WORKBENCH</span><h4>计时写作 · 草稿本</h4></div><label>考试类型<select id="writing-track"><option value="academic">Academic</option><option value="general">General Training</option></select></label></div><div class="writing-mode-tabs"><button type="button" data-writing-view="task1">Task 1</button><button type="button" data-writing-view="task2">Task 2</button><button type="button" data-writing-view="full">完整 60 分钟</button></div><div class="writing-task-picker" id="writing-task-picker">${defs.map(key=>`<button type="button" class="${writingView===key?'active':''}" data-writing-task="${key}">${WRITING_TASKS[key].label}</button>`).join('')}</div><div class="writing-guidance"><b>${writingView==='full'?'完整写作模拟：60 分钟':current.title+` · 建议 ${current.minutes} 分钟`}</b><p>${writingView==='full'?'按 Academic：Task 1 建议约 20 分钟，Task 2 建议约 40 分钟。Task 2 对 Writing 成绩权重更高；两个任务都要完成。':`最低字数参考：${current.minWords} 词。计时与字数是练习工具，不自动打分。`}</p><div class="writing-prompt" id="writing-prompt"></div></div><div class="writing-timer-bar"><span id="writing-timer-display">${writingView==='full'?'60:00':`${String(current.minutes).padStart(2,'0')}:00`} · 尚未开始</span><button type="button" class="button button-dark" id="writing-start">开始计时</button><button type="button" class="button button-outline" id="writing-stop">暂停</button><button type="button" class="text-button" id="writing-reset">重置</button></div>${writingView==='full'?['academic1','task2'].map(key=>renderWritingEditor(key,saved)).join(''):renderWritingEditor(currentKeyForView(),saved)}<div class="writing-selfcheck" id="writing-selfcheck"></div><p class="writing-feedback-limit">这里只做字数统计、草稿本地保存和自检提醒；不提供 AI 批改或官方 band 分数。建议依据 <a href="https://ielts.org/cdn/Guides/ielts-writing-band-descriptors.pdf" target="_blank" rel="noopener noreferrer">官方 Writing Band Descriptors</a> 或请老师/有经验的导师反馈。优先用自有 Cambridge IELTS 书中试题，本项目示例任务均为原创，不复制版权题目或答案。</p><div class="writing-save-row"><span id="writing-save-status" role="status">草稿自动保存到当前浏览器</span><button type="button" class="button button-outline" id="writing-export">导出草稿 .txt</button></div></div>`;
    $('#writing-track').value=writingTrack;$('#writing-track').addEventListener('change',event=>{writingTrack=event.target.value;writingView='task1';persist();renderQuestion()});$$('[data-writing-view]').forEach(button=>button.addEventListener('click',()=>{const v=button.dataset.writingView;if(v==='task1'){writingView=writingTrack==='general'?'general1':'academic1'}else if(v==='task2')writingView='task2';else writingView='full';persist();renderQuestion()}));$$('[data-writing-task]').forEach(button=>button.addEventListener('click',()=>{writingView=button.dataset.writingTask;persist();renderQuestion()}));$('#writing-prompt').textContent=writingView==='full'?`Task 1\n${WRITING_TASKS.academic1.prompt}\n\nTask 2\n${WRITING_TASKS.task2.prompt}`:current.prompt;wireWritingEditors();wireWritingTimer(writingView==='full'?60:(current.minutes));renderWritingChecks(writingView==='full'?['academic1','task2']:[currentKeyForView()]);$('#writing-export').addEventListener('click',exportWritingDrafts)}
  function currentKeyForView(){if(writingView==='task1')return writingTrack==='general'?'general1':'academic1';return WRITING_TASKS[writingView]?writingView:'task2'}
  function renderWritingEditor(key,saved){const task=WRITING_TASKS[key];const text=saved[key]||'';const words=(text.match(/\b[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*\b/gu)||[]).length;return `<section class="writing-editor-block"><label for="essay-${key}"><b>${task.title}</b><span id="word-count-${key}">${words}/${task.minWords} 词</span></label><textarea id="essay-${key}" data-writing-draft="${key}" rows="12" placeholder="在此写作；草稿会自动保存在本浏览器…">${esc(text)}</textarea><p class="writing-word-hint">${words>=task.minWords?'已达到最低字数参考。':`还差 ${task.minWords-words} 词达到最低字数参考。`} 写作请使用完整段落，避免 bullet points。</p></section>`}
  function wireWritingEditors(){$$('[data-writing-draft]').forEach(textarea=>textarea.addEventListener('input',()=>{const key=textarea.dataset.writingDraft;writingDrafts[key]=textarea.value;persist();const count=(textarea.value.match(/\b[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*\b/gu)||[]).length;const minimum=WRITING_TASKS[key].minWords;const badge=$(`#word-count-${key}`);if(badge)badge.textContent=`${count}/${minimum} 词`;const hint=textarea.parentElement.querySelector('.writing-word-hint');if(hint)hint.textContent=count>=minimum?'已达到最低字数参考。':'还差 '+(minimum-count)+' 词达到最低字数参考。';$('#writing-save-status').textContent='已自动保存 · '+new Date().toLocaleTimeString('zh-CN');}));}
  function renderWritingChecks(keys){const container=$('#writing-selfcheck');container.innerHTML=keys.map(key=>`<fieldset><legend>${WRITING_TASKS[key].title} · 自检（不计分）</legend>${WRITING_TASKS[key].checks.map((item,i)=>`<label><input type="checkbox" data-writing-check="${key}-${i}"> ${item}</label>`).join('')}</fieldset>`).join('')}
  function wireWritingTimer(minutes){if(writingTimer)clearInterval(writingTimer);let remaining=minutes*60;const display=$('#writing-timer-display');const start=$('#writing-start'),stop=$('#writing-stop'),reset=$('#writing-reset');const update=()=>{display.textContent=`${String(Math.floor(remaining/60)).padStart(2,'0')}:${String(remaining%60).padStart(2,'0')} · ${remaining===0?'时间到':'计时中'}`;if(remaining===0){clearInterval(writingTimer);writingTimer=null;start.disabled=false;notify('写作练习时间到；请保存或检查草稿。')}};const pause=()=>{if(writingTimer){clearInterval(writingTimer);writingTimer=null;start.disabled=false;display.textContent=`${String(Math.floor(remaining/60)).padStart(2,'0')}:${String(remaining%60).padStart(2,'0')} · 已暂停`}};start.disabled=false;display.textContent=`${String(minutes).padStart(2,'0')}:00 · 尚未开始`;start.addEventListener('click',()=>{if(writingTimer)return;startPracticeTimer('writing',writingView);start.disabled=true;display.textContent='计时中…';writingTimer=setInterval(()=>{remaining=Math.max(0,remaining-1);update()},1000)});stop.addEventListener('click',pause);reset.addEventListener('click',()=>{pause();remaining=minutes*60;display.textContent=`${String(minutes).padStart(2,'0')}:00 · 已重置`;start.disabled=false})}
  function exportWritingDrafts(){const saved=writingDrafts;const text=Object.entries(saved).map(([key,value])=>`## ${WRITING_TASKS[key]?.title||key}\n${value}`).join('\n\n');const blob=new Blob([text],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='ielts-writing-drafts.txt';document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);notify('写作草稿已导出')}
  function renderQuestion(){startPracticeTimer(skill==='listening'?listenView:skill,QUESTIONS[skill][indexes[skill]%QUESTIONS[skill].length].title);if(skill!=='writing'&&writingTimer){clearInterval(writingTimer);writingTimer=null}if(skill!=='listening'&&listenCountdown){clearInterval(listenCountdown);listenCountdown=null}const list=QUESTIONS[skill],q=list[indexes[skill]%list.length];answered=false;stopTTS(true);cleanupSpeech();$('#practice-kicker').textContent=`${skill.toUpperCase()} · PRACTICE`;$('#question-count').textContent=`练习 ${indexes[skill]%list.length+1} / ${list.length}`;$('#question-title').textContent=q.title;const tools=$('#audio-tools');tools.innerHTML='';const writingTools=$('#writing-tools');writingTools.hidden=true;writingTools.innerHTML='';$('#check-answer').hidden=false;$('#next-question').hidden=false;const speakingTools=$('#speaking-tools');speakingTools.innerHTML='';speakingTools.hidden=true;if(skill==='speaking'){ $('#question-content').textContent=q.text;speakingTools.hidden=false;speakingTools.innerHTML='<div class="speech-controls"><button class="button button-dark" id="speech-start" type="button">● 开始录音</button><button class="button button-outline" id="speech-stop" type="button" disabled>停止并回放</button><span class="speech-timer" id="speech-timer">00:00</span><span class="speech-status" id="speech-status" role="status">点「开始录音」后允许麦克风权限；录音只在本机回放，不上传、不落库。</span></div><audio id="speech-playback" class="speech-playback" controls hidden></audio><p class="speech-privacy">优先录音+回放自听；浏览器支持语音识别时同步转写（iPhone Safari 可能不支持识别，但录音回放可用）。识别服务是否离线取决于浏览器和系统；录音不上传、默认不保存，刷新即消失。</p><label class="field-label" for="speech-transcript">识别转写（可编辑，也可直接粘贴文字）</label><textarea id="speech-transcript" rows="5" placeholder="录音时识别文本会显示在这里（若支持）；也可粘贴自己的回答获取提示。"></textarea><div class="speech-feedback" id="speech-feedback" aria-live="polite"></div>';$('#speech-start').addEventListener('click',()=>startSpeechPractice());$('#speech-stop').addEventListener('click',()=>stopSpeechPractice());$('#speech-transcript').addEventListener('input',()=>{const feedback=analyseSpeaking($('#speech-transcript').value);$('#speech-feedback').innerHTML=feedback.html})}else if(skill==='listening'){if(listenView==='cambridge'){renderListeningCompanion()}else if(listenView==='types'){renderListeningTypes()}else{tools.innerHTML=`<div class="quick-listen-head"><label>练习模式<select id="listen-mode-select"><option value="quick" selected>应用内原创快速练习</option><option value="types">原创结构化题型</option><option value="cambridge">自有 Cambridge IELTS 音频伴练</option></select></label><span class="audio-note">浏览器语音合成朗读原创脚本，非真题音轨</span></div>${ttsControlsHTML()}`;$('#listen-mode-select').value='quick';$('#listen-mode-select').addEventListener('change',event=>{listenView=event.target.value;persist();renderQuestion()});wireTTS(()=>q.audio,q.text.replace(/^听力脚本（先尝试作答，再展开核对）\n/,''));}}else if(skill==='writing'){renderWritingMode()}else $('#question-content').textContent=q.text;$('#feedback').className='feedback';$('#feedback').textContent='';const area=$('#answer-area');if(skill==='writing'){area.innerHTML='';$('#check-answer').hidden=true;$('#next-question').hidden=true}else if(q.choices){area.innerHTML=`<div class="question-prompt">${esc(q.question)}</div><div class="choice-list">${q.choices.map(choice=>`<label class="choice"><input type="radio" name="answer" value="${esc(choice)}"><span>${esc(choice)}</span></label>`).join('')}</div>`}else if(q.type!=='speaking')area.innerHTML=`<div class="question-prompt">${esc(q.question)}</div><textarea class="short-answer" id="free-response" rows="4" placeholder="在这里写下你的想法…"></textarea>`;if(skill==='listening'&&listenView==='cambridge'){area.innerHTML='';$('#check-answer').hidden=true;$('#next-question').hidden=true}else $('#check-answer').textContent=q.answer?'检查答案 →':'查看自检提示 →';if(skill==='writing'||(skill==='listening'&&listenView==='cambridge'))$('#question-content').textContent='';}
  function checkAnswer(){const q=QUESTIONS[skill][indexes[skill]%QUESTIONS[skill].length];const fb=$('#feedback');if(answered){fb.textContent=`参考：${q.explain}`;fb.className='feedback good';return}if(q.answer){const selected=$('input[name="answer"]:checked');if(!selected){notify('先选择一个答案');return}const good=selected.value.toLowerCase()===q.answer.toLowerCase();fb.textContent=(good?'答对了！':'再想一想。')+` ${q.explain}`;fb.className=`feedback ${good?'good':'try'}`;recordAttempt(skill,'practice',q.title,good?1:0,1);if(!good)recordMissed(q,'答错；复习时重新定位原文证据。',{myAnswer:selected.value,correctAnswer:q.answer})}else{const value=$('#free-response').value.trim();if(value.length<10){notify('先写几句想法，再查看自检提示');return}fb.textContent=q.explain;fb.className='feedback good';recordAttempt(skill,'practice',q.title,0,0)}answered=true;$('#check-answer').textContent='再看自检提示 ↻'}

  let activeRecognition=null;
  function analyseSpeaking(raw){const text=String(raw||'').trim();if(!text)return{html:'<p class="speech-hint">转写文本出现后，这里会给出基于文本的练习提示；没有麦克风时也可以粘贴回答。</p>',issues:[]};const words=text.match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g)||[];const sentences=text.split(/[.!?]+/).map(v=>v.trim()).filter(Boolean);const lower=words.map(w=>w.toLowerCase());const issues=[];const correctionRules=[[/\bI am agree\b/gi,'I agree'],[/\bpeople is\b/gi,'people are'],[/\bhe go\b/gi,'he goes'],[/\bshe go\b/gi,'she goes'],[/\byesterday I go\b/gi,'yesterday I went'],[/\bdiscuss about\b/gi,'discuss'],[/\bmore better\b/gi,'better'],[/\bvery enjoy\b/gi,'really enjoy'],[/\bI have went\b/gi,'I have gone'],[/\bshe have\b/gi,'she has'],[/\bhe have\b/gi,'he has']];for(const [pattern,replacement] of correctionRules){if(pattern.test(text)){const matched=text.match(pattern)?.[0]||'';issues.push(`表达修正示例： “${esc(matched)}” → “${esc(replacement)}”（请结合原意自行核对）。`);pattern.lastIndex=0}}if(words.length<35)issues.push('回答偏短：可进一步解释原因，并补一个具体经历或例子。');if(sentences.length<3)issues.push('尝试用至少 3 句展开：直接回答、补充背景、解释感受/结果。');if(words.length>=50&&new Set(lower).size/words.length<0.38)issues.push('同一词重复较多：检查能否用更准确的表达或代词避免重复。');if(words.length>=20&&!/\b(because|so|therefore|as a result|which|that|for example|for instance|although|however)\b/i.test(text))issues.push('可加入清晰的解释、例子或对比连接表达，让观点关系更明确。');const fillers=(text.match(/\b(um+|uh+|erm|you know|like)\b/gi)||[]).length;if(fillers>=3)issues.push(`文本中识别到约 ${fillers} 处填充词；回听时留意停顿是否影响表达。`);const tokens=text.match(/\b[A-Za-z]+(?:['’-][A-Za-z]+)*\b/g)||[];for(let i=0;i<tokens.length-1;i++){if(tokens[i].toLowerCase()===tokens[i+1].toLowerCase()&&tokens[i].length>2){issues.push(`留意连续重复词 “${esc(tokens[i])}”，录音中确认是否为口误。`);break}}if(!issues.length)issues.push('这段转写结构较完整。再听录音，检查重音、语速、发音清晰度及语法准确性。');const html=`<h4>练习型反馈（非官方分数）</h4><ul>${issues.map(item=>`<li>${esc(item)}</li>`).join('')}</ul><p>依据：${words.length} 个识别单词、约 ${sentences.length} 个句子。此工具不能可靠判定发音、语调或真实语法表现。</p>`;return{html,issues,words:words.length,sentences:sentences.length}}
  let mediaRecorder=null,mediaStream=null,recordChunks=[],recordTimer=null,recordStartedAt=0,playbackURL=null;
  function setSpeechUI(recording,status){
    const start=$('#speech-start'),stop=$('#speech-stop'),st=$('#speech-status');
    if(start)start.disabled=!!recording;
    if(stop)stop.disabled=!recording;
    if(st&&status)st.textContent=status;
  }
  function cleanupSpeech(){
    if(recordTimer){clearInterval(recordTimer);recordTimer=null;}
    if(mediaRecorder&&mediaRecorder.state!=='inactive'){try{mediaRecorder.stop()}catch(_){}}
    mediaRecorder=null;
    if(mediaStream){mediaStream.getTracks().forEach(t=>{try{t.stop()}catch(_){}});mediaStream=null;}
    if(activeRecognition){try{activeRecognition.stop()}catch(_){} activeRecognition=null;}
    if(playbackURL){try{URL.revokeObjectURL(playbackURL)}catch(_){} playbackURL=null;}
  }
  function startRecognition(){
    const Ctor=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!Ctor)return false;
    try{
      const recognition=new Ctor();activeRecognition=recognition;
      recognition.lang='en-GB';recognition.continuous=true;recognition.interimResults=true;
      recognition.onresult=event=>{
        let finalText='',interim='';
        for(let k=event.resultIndex;k<event.results.length;k++){
          const piece=event.results[k][0].transcript;
          if(event.results[k].isFinal)finalText+=piece+' ';else interim+=piece;
        }
        const field=$('#speech-transcript');
        if(field&&finalText)field.value=(field.value+' '+finalText).trim();
        if(field){const r=analyseSpeaking(field.value);const fb=$('#speech-feedback');if(fb)fb.innerHTML=r.html;}
        const st=$('#speech-status');
        if(st&&interim)st.textContent=`录音中 · 识别中：${interim}`;
      };
      recognition.onerror=event=>{
        activeRecognition=null;
        const st=$('#speech-status');
        if(st&&mediaRecorder)st.textContent=`录音中（语音识别不可用：${event.error}，可回放自听或粘贴转写）。`;
      };
      recognition.onend=()=>{activeRecognition=null;};
      recognition.start();return true;
    }catch(_){activeRecognition=null;return false;}
  }
  async function startSpeechPractice(){
    cleanupSpeech();
    const nav=window.navigator||{};const canRecord=!!(nav.mediaDevices&&nav.mediaDevices.getUserMedia&&window.MediaRecorder);
    const canRecognize=!!(window.SpeechRecognition||window.webkitSpeechRecognition);
    if(!canRecord&&!canRecognize){
      setSpeechUI(false,'此浏览器不支持录音和语音识别。可在下方粘贴口语转写继续获取练习提示，或换 Safari/Chrome 打开。');
      notify('浏览器不支持录音/识别；可粘贴文字继续');return;
    }
    if(!canRecord){
      setSpeechUI(true,'正在启动语音识别…请用英语回答，结束点「停止并回放」。');
      if(!startRecognition())setSpeechUI(false,'语音识别启动失败，可粘贴转写继续。');
      return;
    }
    setSpeechUI(true,'正在请求麦克风权限…请点「允许」。');
    try{
      mediaStream=await nav.mediaDevices.getUserMedia({audio:true});
    }catch(err){
      const name=err&&err.name;
      setSpeechUI(false,name==='NotAllowedError'||name==='SecurityError'
        ?'麦克风权限被拒绝：请在浏览器地址栏/设置里允许麦克风后重试；也可粘贴转写继续。'
        :`无法打开麦克风（${name||'未知错误'}），可粘贴转写继续。`);
      notify('麦克风未打开，可粘贴文字继续');return;
    }
    try{
      const mime=['audio/mp4','audio/webm;codecs=opus','audio/webm','audio/ogg']
        .find(m=>window.MediaRecorder.isTypeSupported&&window.MediaRecorder.isTypeSupported(m));
      mediaRecorder=new window.MediaRecorder(mediaStream,mime?{mimeType:mime}:undefined);
    }catch(_){
      try{mediaRecorder=new window.MediaRecorder(mediaStream);}catch(__){
        cleanupSpeech();setSpeechUI(false,'录音启动失败，可粘贴转写继续。');return;
      }
    }
    recordChunks=[];
    mediaRecorder.ondataavailable=event=>{if(event.data&&event.data.size)recordChunks.push(event.data);};
    mediaRecorder.onstop=()=>{
      if(recordTimer){clearInterval(recordTimer);recordTimer=null;}
      if(mediaStream){mediaStream.getTracks().forEach(t=>{try{t.stop()}catch(_){}});mediaStream=null;}
      const type=(mediaRecorder&&mediaRecorder.mimeType)||'audio/mp4';
      mediaRecorder=null;
      const blob=new Blob(recordChunks,{type});recordChunks=[];
      const player=$('#speech-playback');
      if(player&&blob.size){
        if(playbackURL)try{URL.revokeObjectURL(playbackURL)}catch(_){}
        playbackURL=URL.createObjectURL(blob);
        player.src=playbackURL;player.hidden=false;
      }
      setSpeechUI(false,blob.size?'录音完成，点下方播放器回放自听；转写可编辑后看反馈。录音不上传、不保存。':'没有录到声音，请检查麦克风后重试。');
      const field=$('#speech-transcript');
      if(field){const r=analyseSpeaking(field.value);const fb=$('#speech-feedback');if(fb)fb.innerHTML=r.html;}
    };
    mediaRecorder.start(250);
    recordStartedAt=Date.now();
    const timerEl=$('#speech-timer');if(timerEl)timerEl.textContent='00:00';
    recordTimer=setInterval(()=>{
      const sec=Math.floor((Date.now()-recordStartedAt)/1000);
      const el=$('#speech-timer');
      if(el)el.textContent=`${String(Math.floor(sec/60)).padStart(2,'0')}:${String(sec%60).padStart(2,'0')}`;
    },500);
    const recognizing=startRecognition();
    setSpeechUI(true,recognizing?'录音中…请用英语回答，结束点「停止并回放」（识别同步转写）。'
      :'录音中…请用英语回答，结束点「停止并回放」。此浏览器不支持语音识别，可回放自听或粘贴转写。');
  }
  function stopSpeechPractice(){
    if(activeRecognition){try{activeRecognition.stop()}catch(_){} activeRecognition=null;}
    if(mediaRecorder&&mediaRecorder.state!=='inactive'){
      setSpeechUI(true,'正在整理录音…');
      try{mediaRecorder.stop();}catch(_){cleanupSpeech();setSpeechUI(false,'录音已停止。');}
      return;
    }
    cleanupSpeech();
    setSpeechUI(false,'练习已结束。复核转写后可编辑文本，再查看反馈。');
    const field=$('#speech-transcript');
    if(field){const r=analyseSpeaking(field.value);const fb=$('#speech-feedback');if(fb)fb.innerHTML=r.html;}
  }
  function saveSession(){
    const timing=finishPracticeTiming();
    const autoMinutes=Math.max(1,Math.ceil(timing.durationSec/60));
    const inputMinutes=Number($('#session-minutes').value);
    const minutes=Number.isInteger(inputMinutes)&&inputMinutes>=1&&inputMinutes<=600?inputMinutes:autoMinutes;
    const note=$('#session-note').value.trim();
    const title=skill==='listening'&&listenView==='cambridge'?`Cambridge 伴练 ${cambridgeState.book||''} ${cambridgeState.test||''}`.trim()
      :skill==='writing'?`写作 ${writingView}`:QUESTIONS[skill][indexes[skill]%QUESTIONS[skill].length].title;
    state.sessions.unshift({id:`${Date.now()}-${Math.random().toString(36).slice(2,7)}`,date:dateKey(),skill,minutes,note,question:title,
      kind:practiceTimer?practiceTimer.kind:skill,...timing});
    save();renderHome();renderReminders();$('#session-note').value='';
    startPracticeTimer(practiceTimer?practiceTimer.kind:skill,title);
    notify(`练习已记录：${formatDuration(timing.durationSec)}，继续保持！`);
  }
  function currentFilters(){
    return {skill:$('#filter-skill')?.value||'all', query:$('#filter-query')?.value||'', from:$('#filter-from')?.value||'', to:$('#filter-to')?.value||''};
  }
  function renderAnalytics(){
    const mount=$('#analytics'); if(!mount||!Store)return;
    const stats=Store.computeStats(collectState());
    const skillName={reading:'阅读',listening:'听力',writing:'写作',speaking:'口语'};
    const heat=stats.heatmap.map(d=>`<i title="${esc(d.date)} · ${d.minutes} 分钟" class="heat-${d.minutes===0?0:d.minutes<20?1:d.minutes<45?2:d.minutes<90?3:4}"></i>`).join('');
    const maxTrend=Math.max(1,...stats.trend.map(d=>d.minutes));
    const trend=stats.trend.map(d=>`<div class="trend-col" title="${esc(d.date)} · ${d.minutes} 分钟 · 作答 ${d.attempts}"><i style="height:${Math.max(4,Math.round(d.minutes/maxTrend*100))}%"></i><small>${esc(d.date.slice(5))}</small></div>`).join('');
    mount.innerHTML=`
      <div class="analytics-grid">
        <article class="panel"><span class="eyebrow">OVERVIEW</span><h3>总览统计</h3>
          <p>累计 <b>${stats.totalMinutes}</b> 分钟 · <b>${stats.totalSessions}</b> 次练习 · 活跃 <b>${stats.activeDays}</b> 天</p>
          <p>作答 <b>${stats.attempts}</b> 题 · 答对 <b>${stats.correct}</b> · 正确率 <b>${stats.accuracy===null?'—':stats.accuracy+'%'}</b></p>
          <p>待掌握错题 <b>${stats.pendingReview}</b> · <b class="due-count">到期错题 ${stats.dueReview||0}</b> · 到期词卡 <b>${stats.dueVocab}</b></p>
          <label class="goal-row">本周目标（分钟）<input id="goal-weekly" type="number" min="10" max="10080" step="10" value="${goals.weeklyMinutes}"></label>
          <div class="meter"><i style="width:${stats.weeklyGoalPercent}%"></i></div>
          <small>近 7 天 ${stats.weekMinutes}/${stats.weeklyGoal} 分钟（${stats.weeklyGoalPercent}%）</small></article>
        <article class="panel"><span class="eyebrow">WRONG-ANSWER ANALYSIS</span><h3>错题与正确率分析</h3>
          ${Object.entries(stats.bySkill).map(([k,v])=>`<div class="skill-meter"><span>${skillName[k]}</span><div class="meter"><i style="width:${v.accuracy||0}%"></i></div><b>${v.accuracy===null?'暂无作答':v.accuracy+'%'} · 待复习 ${v.pendingReview}</b></div>`).join('')}
          <small>正确率来自应用内客观题与 Cambridge 答题卡核对；写作/口语不自动评分。</small></article>
        <article class="panel"><span class="eyebrow">ACHIEVEMENTS</span><h3>成就与目标</h3>
          <ul class="achievement-list">${stats.achievements.map(a=>`<li class="${a.unlocked?'unlocked':''}">${a.unlocked?'★':'☆'} ${esc(a.label)} <small>${a.progress}/${a.target}</small></li>`).join('')}</ul></article>
      </div>
      <article class="panel"><span class="eyebrow">LAST 12 WEEKS</span><h3>练习热力图</h3><div class="heatmap" aria-label="近 84 天练习热力图">${heat}</div></article>
      <article class="panel"><span class="eyebrow">LAST 14 DAYS</span><h3>近期趋势（分钟/天）</h3><div class="trend-chart">${trend}</div></article>`;
    const goalInput=$('#goal-weekly');
    if(goalInput)goalInput.addEventListener('change',()=>{const v=Number(goalInput.value);if(Number.isFinite(v)&&v>=10&&v<=10080){goals.weeklyMinutes=Math.round(v);persist();renderAnalytics();notify('本周目标已保存');}});
  }
  function renderProgress(){renderStudyTools();renderAnalytics();const total=state.sessions.reduce((n,s)=>n+(Number(s.minutes)||0),0);$('#total-hours').innerHTML=`${(total/60).toFixed(total%60===0?0:1)}<span> 小时</span>`;$('#total-summary').textContent=state.sessions.length?`已记录 ${state.sessions.length} 次练习，继续积累。`:'从第一次记录开始，你的练习会显示在这里。';const values=Object.keys(SKILLS).map(k=>[k,state.sessions.filter(s=>s.skill===k).reduce((n,s)=>n+(Number(s.minutes)||0),0)]),max=Math.max(1,...values.map(v=>v[1]));$('#skill-breakdown').innerHTML=values.map(([k,v])=>`<div class="skill-meter"><span>${skillKeyName(k).split(' ')[0]}</span><div class="meter"><i style="width:${Math.round(v/max*100)}%"></i></div><b>${v}m</b></div>`).join('');const history=$('#history-list');const visible=Store?Store.filterSessions(state.sessions,currentFilters()):state.sessions;if(!visible.length){history.innerHTML='<div class="empty-state">没有符合筛选条件的练习记录。</div>';return}history.innerHTML=visible.slice(0,40).map(s=>`<div class="history-item"><div class="history-icon">${SKILLS[s.skill]?.icon||'✎'}</div><div><strong>${esc(s.question||skillKeyName(s.skill))}</strong><p>${esc(s.note||'今天的练习，已完成。')}</p></div><div class="history-meta">${Number(s.minutes)||0} 分钟${s.durationSec?` · ${formatDuration(s.durationSec)}`:''}<small>${esc(s.endedAt?new Date(s.endedAt).toLocaleString('zh-CN',{hour12:false}):s.date)}${s.startedAt?` · 开始 ${new Date(s.startedAt).toLocaleTimeString('zh-CN',{hour12:false})}`:''}</small></div></div>`).join('')}
  function exportData(){
    const backup = Store ? Store.makeBackup(collectState()) : {exportedAt:new Date().toISOString(),sessions:state.sessions,plan:state.plan,doneDays:state.doneDays,selectedMonth:state.selectedMonth,reviewQueue,vocabDeck};
    const blob=new Blob([JSON.stringify(backup,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='ielts-prep-backup.json';document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);notify('完整备份已导出（含完整性校验）');
  }
  async function importDataFile(file){
    if(!file||!Store)return;
    try{
      const restored=Store.parseBackup(await file.text());
      if(!confirm('导入将覆盖当前全部本地状态（计划、记录、错题、词卡、草稿、答题卡）。确定恢复？'))return;
      applyUnified(restored); persist();
      $$('.skill-tab').forEach(x=>x.classList.toggle('selected',x.dataset.skill===skill));
      renderHome();renderPlan();renderQuestion();renderProgress();renderStorageStatus();renderReminders();
      notify('备份已恢复并落库');
    }catch(error){ notify(error.message||'导入失败，未修改现有数据。'); }
  }
  $$('.nav-item').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.page)));$$('[data-go]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.go)));$$('.skill-tab').forEach(b=>b.addEventListener('click',()=>{$$('.skill-tab').forEach(x=>x.classList.toggle('selected',x===b));skill=b.dataset.skill;persist();renderQuestion()}));$('#check-answer').addEventListener('click',checkAnswer);$('#next-question').addEventListener('click',()=>{indexes[skill]=(indexes[skill]+1)%QUESTIONS[skill].length;persist();renderQuestion()});$('#save-session').addEventListener('click',saveSession);$('#export-data').addEventListener('click',exportData);const importInput=$('#import-data-file');if(importInput)importInput.addEventListener('change',()=>{importDataFile(importInput.files&&importInput.files[0]);importInput.value=''});['filter-skill','filter-query','filter-from','filter-to'].forEach(id=>{const el=$('#'+id);if(el)el.addEventListener('input',()=>renderProgress())});$('#reset-plan').addEventListener('click',()=>{if(confirm('将年度计划重置到第 1 月？练习记录不会受影响。')){state.selectedMonth=1;state.plan=monthWeekPlan(1);state.doneDays=[];save();renderPlan();notify('已回到第 1 月计划')}});const monthSelect=$('#plan-month-select');if(monthSelect)monthSelect.addEventListener('change',()=>selectPlanMonth(Number(monthSelect.value)));$$('[data-band]').forEach(el=>el.addEventListener('change',updateBandPlanner));updateBandPlanner();const roadmap=$('#year-roadmap');if(roadmap)roadmap.addEventListener('click',event=>{const button=event.target.closest('[data-select-month]');if(button)selectPlanMonth(Number(button.dataset.selectMonth))});$('#clear-history').addEventListener('click',()=>{if(!state.sessions.length)return notify('目前没有可清空的记录');if(confirm('确定清空所有练习记录吗？此操作无法撤销。')){state.sessions=[];save();renderHome();renderProgress();notify('练习记录已清空')}});
  let deferredInstallPrompt=null;
  window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();deferredInstallPrompt=event;const button=$('#install-app');if(button)button.hidden=false});
  window.addEventListener('appinstalled',()=>{const button=$('#install-app');if(button)button.hidden=true;notify('应用已安装')});
  renderStorageStatus();
  if(store){store.load().then(({state:loaded,source})=>{applyUnified(loaded);renderHome();renderPlan();renderQuestion();renderStorageStatus();renderReminders();maybeNotify();if(source==='legacy-migration')notify('旧数据已迁移到 IndexedDB');}).catch(()=>{storageStatus={mode:'localstorage',lastSavedAt:null,error:'本地数据库打开超时，已降级保存'};renderStorageStatus()});}
  setInterval(()=>{renderReminders();maybeNotify()},60000);
  const today=new Date();$('#today-label').textContent=new Intl.DateTimeFormat('zh-CN',{month:'long',day:'numeric',weekday:'short'}).format(today);renderHome();renderPlan();renderQuestion();const installButton=$('#install-app');if(installButton)installButton.addEventListener('click',async()=>{if(!deferredInstallPrompt){notify('可在浏览器菜单中选择“安装应用”或“添加到主屏幕”');return}deferredInstallPrompt.prompt();await deferredInstallPrompt.userChoice;deferredInstallPrompt=null;installButton.hidden=true});
})();
