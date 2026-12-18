'use strict';
(() => {
  const STORAGE_KEY = 'ielts-prep-studio-v1';
  const WRITING_DRAFT_KEY='ielts-writing-drafts-v1';
  const CAMBRIDGE_KEY='ielts-cambridge-companion-v1';
  const VOCAB_KEY='ielts-vocab-deck-v1';
  const REVIEW_KEY='ielts-review-queue-v1';
  const SKILLS = {reading:{name:'阅读 Reading',icon:'▤'},listening:{name:'听力 Listening',icon:'♫'},writing:{name:'写作 Writing',icon:'✎'},speaking:{name:'口语 Speaking',icon:'◖'},foundation:{name:'基础训练 Foundation',icon:'◆'}};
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
  let WRITING_TASKS = {}; // populated by rebuildBankCatalog() after lazy bank load
  const LISTENING_TYPES = {
    choice:{meta:'Section 2 · 多项选择',title:'原创多项选择',text:'The museum is open from Tuesday to Sunday. Visitors can enter free of charge on Wednesday afternoons. The guided tour begins at 2:15 p.m. and lasts forty minutes.',question:'哪项信息与说明一致？',options:['博物馆周一开放','周三下午免费入场','导览从下午两点半开始'],answer:'周三下午免费入场',approach:'精听练习：逐句听辨时间限定词，free 只对应 Wednesday afternoons；对照脚本核对 2:15 与开放日。',explain:'免费入场时间限定在 Wednesday afternoons；导览为 2:15 开始。'},
    matching:{meta:'Section 3 · 信息匹配',title:'原创信息匹配',text:'Maya prefers quiet places with access to books. Leo wants somewhere to practise music in the evening. Nina is looking for outdoor activities near the river.',question:'Maya 最需要哪种设施？',options:['图书阅览空间','晚间音乐室','河边户外活动'],answer:'图书阅览空间',approach:'精听练习：逐句听辨人物与需求，Maya = quiet + books；对照脚本核对每个人对应的设施。',explain:'Maya 明确提到 quiet places 和 access to books。'},
    notes:{meta:'Section 4 · 笔记填空',title:'原创笔记填空',text:'The Green Street community garden meets every Saturday at 9:30 a.m. New volunteers should bring a pair of gloves. Tools and drinking water are provided on site.',question:'新志愿者应自带什么？',answer:'gloves',approach:'精听练习：先预判空格词性（物品名词），逐句听 bring a pair of gloves，对照脚本核对自带与已提供项。',explain:'笔记关键信息为 bring a pair of gloves。接受带有额外冠词的答案。'},
    form:{meta:'Section 1 · 表格填空',title:'原创表格填空：健身房会员',text:'Receptionist: The monthly membership is thirty-two pounds. Students pay twenty-five pounds, but they must show a student card. The gym opens at six in the morning.',question:'学生会员每月多少钱？（输入数字）',answer:'25',approach:'精听练习：先看空格单位（金额），逐句听 students pay twenty-five，对照脚本核对普通价与学生价。',explain:'学生价为 £25，需出示学生证。'},
    map:{meta:'Section 2 · 地图/平面图标注（文字版）',title:'原创地图标注：社区中心',text:'As you enter the community centre, the reception desk is directly in front of you. The cafe is on your left, next to the entrance. The sports hall is at the far end of the building, behind the library.',question:'咖啡馆位于哪里？',options:['入口左侧','接待台后方','图书馆后方'],answer:'入口左侧',approach:'精听练习：以 entrance 为方位锚点，逐句听 left/right/behind，对照脚本复述各地点位置。',explain:'原文：The cafe is on your left, next to the entrance。'},
    flow:{meta:'Section 4 · 流程图填空（文字版）',title:'原创流程填空：雨水回收',text:'Rainwater is first collected from the roof. It then passes through a filter to remove leaves. After that, it is stored in an underground tank before being used to water the garden.',question:'雨水过滤后储存在哪里？',options:['屋顶水箱','地下水箱','花园水池'],answer:'地下水箱',approach:'精听练习：按 first/then/after that 逐句跟听顺序，对照脚本核对过滤后的储存位置。',explain:'顺序：收集→过滤→地下水箱储存→浇灌。'},
    summary:{meta:'Section 3 · 摘要填空',title:'原创摘要填空：小组项目',text:'Tutor: Your group should divide the research into three parts. Tom will collect statistics, while Ana interviews local residents. Please submit a draft by Friday so I can check the structure.',question:'小组应在周几前提交草稿？（输入英文星期）',answer:'Friday',approach:'精听练习：预判时间词，逐句听 submit a draft by Friday，对照脚本核对截止星期。',explain:'草稿截止时间为 Friday。'}
  };
  const QUESTIONS = {
    reading:[
      {meta:'Passage 1 · 判断题 TRUE/FALSE/NOT GIVEN',title:'判断题：城市绿地的作用',text:'Passage\nUrban parks are often valued for their recreational facilities. However, recent studies also suggest that tree cover can reduce surface temperatures in nearby streets. The size of this cooling effect varies according to the density of buildings and the type of vegetation.',question:'原文明确表示，所有城市公园都能以相同幅度降低周边气温。',choices:['TRUE','FALSE','NOT GIVEN'],answer:'FALSE',approach:'定位：先圈题干绝对词“所有/相同幅度”，回原文找 varies according to——幅度因条件而异，与“相同”矛盾，排除 TRUE；原文有明确相反信息，选 FALSE 而非 NOT GIVEN。',explain:'原文说降温幅度会因建筑密度和植被类型而异，因此“相同幅度”与原文矛盾。'},
      {meta:'Passage 2 · 判断题 TRUE/FALSE/NOT GIVEN',title:'判断题：远程办公与效率',text:'Passage\nA survey of 1,200 employees found that many appreciated the flexibility of remote work. The survey did not measure changes in overall productivity. Several participants said they found it easier to concentrate at home, while others reported more interruptions.',question:'这项调查证明远程办公提高了员工的整体生产效率。',choices:['TRUE','FALSE','NOT GIVEN'],answer:'FALSE',approach:'定位：找 productivity 所在句，原文说 did not measure——没测过就谈不上“证明提高”，与题干矛盾选 FALSE。注意 distinguish“未提及”与“明确否定”。',explain:'原文明确说调查没有测量整体生产效率，不能称为“证明提高”。'},
      {meta:'Passage 3 · 判断题 TRUE/FALSE/NOT GIVEN',title:'判断题：蜜蜂与导航',text:'Passage\nHoneybees communicate the location of food through movements known as the waggle dance. The direction of the dance relates to the angle between the food source and the sun. Researchers continue to investigate how young bees learn to interpret these signals.',question:'研究人员已经确定年轻蜜蜂如何学会解读摇摆舞信号。',choices:['TRUE','FALSE','NOT GIVEN'],answer:'FALSE',approach:'定位：找 learn/interpret 句，continue to investigate 表示仍在研究，与“已经确定”矛盾，选 FALSE。',explain:'原文说研究人员仍在调查年轻蜜蜂如何学习，并非已经确定。'},
      {meta:'Passage 1 · 段落标题匹配',title:'标题匹配：城市农场',text:'Passage\nA. City farms bring food production closer to consumers and can reduce the distance fresh vegetables travel.\nB. They also create learning spaces where children can see how plants grow and where their food comes from.',question:'B 段最合适的标题是？',choices:['缩短食物运输距离','儿童的食物教育空间','城市土地价格上涨'],answer:'儿童的食物教育空间',approach:'标题匹配看段落主旨而非单个词：B 段核心是 children/learning spaces，A 段才是运输距离。',explain:'B 段强调儿童学习植物生长与食物来源。'},
      {meta:'Passage 2 · 摘要填空',title:'摘要填空：街道树木',text:'Passage\nStreet trees do more than decorate roads. Their leaves provide shade for pedestrians, while their roots help rainwater soak into the soil instead of running into drains.',question:'树叶为行人提供 ______。（输入一个英文词）',answer:'shade',approach:'摘要填空回原文定位 provide 后名词 shade；roots/drains 是后半句信息。',explain:'定位句：Their leaves provide shade for pedestrians。'},
      {meta:'Passage 3 · 多项选择',title:'选择题：睡眠与记忆',text:'Passage\nIn one experiment, students who slept after learning a list of words remembered more the next day than students who stayed awake. The researchers cautioned, however, that sleep did not help when the words had not been understood in the first place.',question:'作者对实验结果的态度是？',choices:['睡眠能替代理解','睡眠有助于巩固已理解的内容','熬夜更利于记忆'],answer:'睡眠有助于巩固已理解的内容',approach:'选择题抓限定 however：睡眠有效的前提是先理解，排除绝对化选项。',explain:'睡眠帮助记忆，但不能替代最初的理解。'},
      {meta:'Passage 2 · 段落标题匹配',title:'标题匹配：远程医疗',text:'Passage\nA. Online consultations can save patients a long journey, especially in rural areas.\nB. Yet doctors warn that some symptoms still require a physical examination, and poor internet connections can interrupt appointments.',question:'B 段最合适的标题是？',choices:['远程医疗的局限','乡村交通的改善','网上预约的方法'],answer:'远程医疗的局限',approach:'看转折词 Yet：B 段讲仍需面诊与网络问题，主旨是局限。',explain:'B 段以 Yet 转折，列举远程医疗的限制。'}
    ],
    listening:[
      {meta:'Section 1 · 表格/笔记填空',title:'场景练习：社区课程报名',audio:'The photography class starts on the 14th of May, not the 15th. It runs for six weeks, every Wednesday evening. It is eighty-five pounds, including materials.',text:'听力脚本（先尝试作答，再展开核对）\nStaff: The photography class starts on the 14th of May, not the 15th. It runs for six weeks, every Wednesday evening.\nStudent: And how much is it?\nStaff: It is £ eighty-five, including materials.',question:'课程开始日期是哪一天？（输入数字，例如 14）',answer:'14',approach:'精听练习：预判日期数字，逐句听辨 the 14th of May，对照脚本核对完整日期并跟读。',explain:'脚本证据：the 14th of May。'},
      {meta:'Section 1 · 笔记填空',title:'场景练习：图书馆借阅',audio:'You can borrow up to eight books. The usual loan period is three weeks, but language-learning materials can be kept for four weeks. Please bring your card when you collect the books.',text:'听力脚本（先尝试作答，再展开核对）\nLibrarian: You can borrow up to eight books. The usual loan period is three weeks, but language-learning materials can be kept for four weeks.\nVisitor: Do I need my card?\nLibrarian: Yes, please bring it when you collect the books.',question:'语言学习材料的借阅期限是几周？（输入数字）',answer:'4',approach:'精听练习：先听限定词 language-learning materials，再听其后数字 four weeks，对照脚本核对两类借阅期限。',explain:'关键限定词：language-learning materials；期限为 four weeks。'},
      {meta:'Section 2 · 句子填空',title:'场景练习：校内讲座',audio:'The lecture will be held in Room 204. Please note the change: it was originally scheduled for Room 240. It begins at six thirty p.m., and registration opens at six.',text:'听力脚本（先尝试作答，再展开核对）\nHost: The lecture will be held in Room 204. Please note the change: it was originally scheduled for Room 240. It begins at 6:30 p.m., and registration opens at 6.',question:'讲座在哪个房间举行？（输入房间号）',answer:'204',approach:'精听练习：逐句听辨房间号与时间，对照脚本核对 Room 204 与 6:30 p.m. 并跟读。',explain:'脚本证据：The lecture will be held in Room 204。'},
      {meta:'Section 1 · 表格填空',title:'Section 1：语言课程登记',audio:'The evening Spanish course begins on the third of October. Classes are held in Room 12, and the course fee is one hundred and twenty pounds.',text:'听力脚本（先尝试作答，再展开核对）\nReceptionist: The evening Spanish course begins on the third of October. Classes are held in Room 12, and the course fee is £120.',question:'课程费用是多少英镑？（输入数字）',answer:'120',approach:'精听练习：预判金额，逐句听 fee is one hundred and twenty pounds，对照脚本核对日期与房间号。',explain:'费用 £120；10 月 3 日开课，Room 12。'},
      {meta:'Section 2 · 地图/平面图标注（文字版）',title:'Section 2：公园导览',audio:'Welcome to Riverside Park. The visitor centre is beside the main gate. Cross the bridge and you will find the boating lake on your right. The picnic area is beyond the lake, near the tall trees.',text:'听力脚本（先尝试作答，再展开核对）\nGuide: The visitor centre is beside the main gate. Cross the bridge and you will find the boating lake on your right. The picnic area is beyond the lake, near the tall trees.',question:'野餐区位于哪里？',choices:['大门旁','湖的另一侧、高树附近','桥的左侧'],answer:'湖的另一侧、高树附近',approach:'精听练习：跟随 gate→bridge→lake on right→beyond the lake 逐句听路线，对照脚本复述位置。',explain:'原文：picnic area is beyond the lake, near the tall trees。'},
      {meta:'Section 3 · 信息匹配',title:'Section 3：论文选题讨论',audio:'Professor: Your first idea is interesting, but the sample is too small. The second topic is more practical because the data are already available. The third would take too long to complete.',text:'听力脚本（先尝试作答，再展开核对）\nProfessor: Your first idea is interesting, but the sample is too small. The second topic is more practical because the data are already available. The third would take too long.',question:'教授认为哪个选题更可行？',choices:['第一个','第二个','第三个'],answer:'第二个',approach:'精听练习：逐句听每个选题的评价（small / practical / too long），对照脚本核对教授的结论。',explain:'第二个选题数据现成，因此 more practical。'},
      {meta:'Section 4 · 摘要填空',title:'Section 4：湿地讲座',audio:'Wetlands act like natural sponges. They absorb flood water during heavy rain and release it slowly during dry periods. They also provide a home for many species of birds.',text:'听力脚本（先尝试作答，再展开核对）\nLecturer: Wetlands act like natural sponges. They absorb flood water during heavy rain and release it slowly during dry periods. They also provide a home for many species of birds.',question:'湿地在暴雨时吸收 ______。（输入英文词组）',answer:'flood water',approach:'精听练习：逐句听 absorb 后的宾语 flood water，对照脚本核对吸收与释放两个阶段。',explain:'脚本证据：absorb flood water during heavy rain。'}
    ],
    writing:[
      {meta:'Writing Task 2 · 观点类',title:'Task 2 · 观点展开',text:'题目\nSome people think public transport should be free in cities. To what extent do you agree or disagree?\n\n练习目标\n写一个 80–120 词的主体段：主题句 → 解释原因 → 具体例子 → 回扣观点。使用清晰、准确的表达，不必追求生僻词。',question:'写下你的主体段草稿（自我练习，不会自动评分）。',type:'textarea',answer:null,approach:'思路：立场句先行，每段一个中心句，解释“为什么”再给具体例子，最后回扣立场；检查连接词与主谓一致。',explain:'自检：每句话是否支持段落中心？例子是否具体？连接词是否自然？留意主谓一致、冠词和可数名词。'},
      {meta:'Writing Task 2 · 讨论类',title:'Task 2 · 双边讨论',text:'题目\nSome people prefer to work for a large company, while others prefer to work for a small company. Discuss both views and give your opinion.\n\n练习目标\n用 3 分钟列出双方各一个理由，再写出你自己的立场。',question:'写下你的立场句和双方的核心理由。',type:'textarea',answer:null,approach:'思路：双方各一个理由并展开，你的立场单独成段且前后一致，避免只罗列不解释。',explain:'自检：是否回应双方观点？你的立场是否明确且前后一致？理由是否有解释，而不只是罗列？'},
      {meta:'Writing Task 1 · 图表概述',title:'Task 1 · 数据概述',text:'图表信息（模拟练习）\nA 城市公交使用率：2010 年 40%，2020 年 55%。\nB 城市公交使用率：2010 年 50%，2020 年 45%。\n\n练习目标\n用 2–3 句话概述主要趋势与对比，不需要逐项重复所有数字。',question:'写下你的 overview 与一个关键对比句。',type:'textarea',answer:null,approach:'思路：overview 先概括总体趋势（A 升 B 降），再挑起点/终点关键数字对比，不逐项抄数。',explain:'自检：有没有概括整体趋势？有没有准确比较起点、终点和变化方向？数字是否照抄无误？'}
    ],
    speaking:[
      {meta:'Speaking Part 2 · Cue Card',title:'口语 Part 2 · 一次有趣的旅行',text:'Describe a journey that you enjoyed.\nYou should say:\n• where you went\n• who you went with\n• what you did there\nand explain why you enjoyed this journey.\n\n准备 1 分钟，尝试连续表达 1–2 分钟。可录音后回听。',question:'写下关键词提纲，或用手机录音练习后自评。',type:'textarea',answer:null,approach:'思路：按提示点顺序讲，时间线串联，细节（人物/地点/活动）+ 感受收尾，讲满 1–2 分钟。',explain:'自检：是否回答所有提示？故事是否按时间顺序？是否补充了具体细节和感受？'},
      {meta:'Speaking Part 2 · Cue Card',title:'口语 Part 2 · 一项你学会的新技能',text:'Describe a skill you learned that was useful to you.\nYou should say:\n• what the skill was\n• when and how you learned it\n• who helped you learn it\nand explain why it was useful.\n\n准备 1 分钟，连续表达约 1–2 分钟。',question:'开始录音回答。停止后可查看浏览器语音识别转写和练习型反馈。',type:'speaking',answer:null,approach:'思路：是什么→何时如何学→谁帮的→为什么有用，每点补一句具体细节，避免背诵腔。',explain:'练习型反馈只提供可观察的语言改进提示，不是 IELTS 口语官方评分。'},
      {meta:'Speaking Part 3 · 抽象讨论',title:'口语 Part 3 · 城市生活',text:'讨论题\nHow can cities encourage people to use public transport?\n\n尝试先直接回答，再解释原因，最后给一个具体例子或条件。',question:'写下 2–4 个要点，或口头回答后记录复盘。',type:'textarea',answer:null,approach:'思路：直接回答→原因→例子/条件，用 however、for example 显形逻辑。',explain:'自检：观点是否清楚？解释是否展开？有没有比较、因果或例子支撑？'},
      {meta:'Speaking Part 1 · 日常话题',title:'口语 Part 1 · 阅读习惯',text:'回答问题\nDo you enjoy reading?\nWhat kinds of books do you usually read?\nDo you prefer reading paper books or e-books?\n\n每题尝试回答 2–3 句，并加入个人细节。',question:'写下其中一道题的口语回答提纲。',type:'textarea',answer:null,approach:'思路：每题 2–3 句，直接答+原因+个人细节，自然口语化。',explain:'自检：是否自然直接作答？有没有补充原因或例子？避免背诵感，注意语速与清晰度。'},
      {meta:'Speaking Part 1 · 日常话题',title:'口语 Part 1 · 居住地',text:'回答问题\nWhere do you live?\nWhat do you like about your neighbourhood?\nIs there anything you would like to change about it?\n\n每题 2–3 句，直接回答+原因+细节。',question:'录音回答，或写下提纲。',type:'speaking',answer:null,approach:'框架：直接答→一个原因→具体细节；Band 7.5 要点：自然展开、词汇准确、少停顿找词。',explain:'自检：是否每题都展开而非一词回答？有没有具体细节？'},
      {meta:'Speaking Part 1 · 日常话题',title:'口语 Part 1 · 科技使用',text:'回答问题\nHow often do you use the internet?\nWhat do you usually do online?\nDo you think you spend too much time on your phone?\n\n每题 2–3 句。',question:'录音回答，或写下提纲。',type:'speaking',answer:null,approach:'框架：频率词开头（almost every day）→用途举例→感受；Band 7.5：搭配自然（spend time on）。',explain:'自检：频率表达是否准确？有没有例子支撑？'},
      {meta:'Speaking Part 2 · Cue Card',title:'口语 Part 2 · 一个帮助过你的人',text:'Describe a person who has helped you.\nYou should say:\n• who this person is\n• how you know them\n• how they helped you\nand explain how you felt about their help.\n\n准备 1 分钟，连续表达 1–2 分钟。',question:'录音回答，停止后转写评价。',type:'speaking',answer:null,approach:'框架：人物→关系→具体事件→感受收尾；Band 7.5：过去时叙事准确、细节具体、连接自然。',explain:'自检：四个提示点是否都覆盖？讲满 1 分钟以上？'},
      {meta:'Speaking Part 2 · Cue Card',title:'口语 Part 2 · 一个想去的地方',text:'Describe a place you would like to visit.\nYou should say:\n• where it is\n• how you know about it\n• what you would do there\nand explain why you want to visit it.\n\n准备 1 分钟，连续表达 1–2 分钟。',question:'录音回答，停止后转写评价。',type:'speaking',answer:null,approach:'框架：地点→信息来源→计划活动→原因；Band 7.5：would like to / I would 条件句运用准确。',explain:'自检：条件句是否准确？理由是否展开？'},
      {meta:'Speaking Part 3 · 抽象讨论',title:'口语 Part 3 · 教育与科技',text:'讨论题\nHow has technology changed the way students learn?\nDo you think online learning will replace classrooms?\n\n先直接回答，再解释原因，最后举例或让步。',question:'录音回答，或写下要点。',type:'speaking',answer:null,approach:'框架：观点→原因→例子→让步（however）；Band 7.5：抽象词汇、比较与条件结构、逻辑显形。',explain:'自检：是否从个人经验上升到普遍讨论？有没有让步与对比？'},
      {meta:'Speaking Part 3 · 抽象讨论',title:'口语 Part 3 · 环境责任',text:'讨论题\nWho should be responsible for protecting the environment, individuals or governments?\nWhat can ordinary people do in daily life?\n\n观点+理由+例子。',question:'录音回答，或写下要点。',type:'speaking',answer:null,approach:'框架：立场→双方责任分工→日常例子；Band 7.5：情态动词（should/ought to）与被动结构准确。',explain:'自检：立场是否清晰？例子是否具体可行？'}
    ]
  };
  /* Lazy question bank (@Sam): bank-*.js are NOT loaded on the home
     screen. index.html must therefore omit the five bank script tags
     (bank-listening.js, bank-reading.js, bank-writing-speaking.js,
     bank-foundation.js, bank-path.js); this loader fetches each file on
     demand (entering the bank page loads all five, entering practice
     loads only that skill's file). If the tags are still present, the
     globals are detected and nothing is fetched twice. Legacy quick
     questions stay first so old indexes / wrong-answer redo links keep
     pointing at the same items; the 12-set bank is appended after them. */
  const BANK_SCRIPTS = {
    listening: { src: 'bank-listening.js', globalName: 'IELTS_BANK_LISTENING' },
    reading: { src: 'bank-reading.js', globalName: 'IELTS_BANK_READING' },
    writingSpeaking: { src: 'bank-writing-speaking.js', globalName: 'IELTS_BANK_WRITING_SPEAKING' },
    foundation: { src: 'bank-foundation.js', globalName: 'IELTS_BANK_FOUNDATION' },
    extra: { src: 'bank-extra.js', globalName: 'IELTS_BANK_EXTRA' },
    path: { src: 'bank-path.js', globalName: 'IELTS_BANK_PATH' }
  };
  const BANK_SKILL_FILES = { listening: ['listening', 'extra'], reading: ['reading', 'extra'], writing: ['writingSpeaking'], speaking: ['writingSpeaking'], foundation: ['foundation'] };
  const BANK_ALL_FILES = Object.keys(BANK_SCRIPTS);
  const BANK_KNOWN_COUNTS = { listening: 520, reading: 520, writing: 104, speaking: 208, foundation: 1560, total: 2912 };
  const bankGlobal = (name) => {
    const key = BANK_SCRIPTS[name].globalName;
    return (typeof window !== 'undefined' ? window[key] : globalThis[key]) || null;
  };
  let BANK_LISTENING = { sets: [] }, BANK_READING = { sets: [] };
  let BANK_WS = { writingTasks: {}, speaking: [] }, BANK_FOUNDATION = { items: [] };
  let BANK_PATH = { weeks: [], phases: [], disclaimer: '' };
  let bankListeningQuestions = [], bankReadingQuestions = [], bankWritingItems = [];
  let BANK_CATALOG = [], BANK_BY_ID = new Map();
  const LEGACY_QUESTIONS = { reading: QUESTIONS.reading.slice(), listening: QUESTIONS.listening.slice(), speaking: QUESTIONS.speaking.slice() };
  const LEGACY_COUNTS = { reading: LEGACY_QUESTIONS.reading.length, listening: LEGACY_QUESTIONS.listening.length };
  const bankLoaded = {}, bankLoadPromises = {};
  function rebuildBankCatalog() {
    BANK_LISTENING = bankGlobal('listening') || { sets: [] };
    BANK_READING = bankGlobal('reading') || { sets: [] };
    const extraBank = bankGlobal('extra');
    if (extraBank && extraBank.listeningSet && !(BANK_LISTENING.sets || []).some((x) => x.set === 13)) {
      BANK_LISTENING = { ...BANK_LISTENING, sets: [...(BANK_LISTENING.sets || []), extraBank.listeningSet] };
    }
    if (extraBank && extraBank.readingSet && !(BANK_READING.sets || []).some((x) => x.set === 13)) {
      BANK_READING = { ...BANK_READING, sets: [...(BANK_READING.sets || []), extraBank.readingSet] };
    }
    BANK_WS = bankGlobal('writingSpeaking') || { writingTasks: {}, speaking: [] };
    BANK_FOUNDATION = bankGlobal('foundation') || { items: [] };
    BANK_PATH = bankGlobal('path') || { weeks: [], phases: [], disclaimer: '' };
    for (const name of BANK_ALL_FILES) if (bankGlobal(name)) bankLoaded[name] = true;
    WRITING_TASKS = BANK_WS.writingTasks || {};
    bankListeningQuestions = (BANK_LISTENING.sets || []).flatMap(set => (set.sections || []).flatMap(section => (section.questions || []).map(q => ({
      ...q, skill: 'listening', set: q.set || set.set, section: q.section || section.section,
      group: q.group || `Section ${q.section || section.section}`,
      meta: q.meta || `Listening Set ${q.set || set.set} · Section ${q.section || section.section} · ${q.type || ''}`,
      script: q.script || section.script || '', audio: q.audio || q.script || section.script || '',
      text: q.text || `听力脚本（先尝试作答，再展开核对）\n${q.script || section.script || ''}`
    }))));
    bankReadingQuestions = (BANK_READING.sets || []).flatMap(set => (set.passages || []).flatMap(passage => (passage.questions || []).map(q => ({
      ...q, skill: 'reading', set: q.set || set.set, passage: q.passage || passage.passage,
      group: q.group || `Passage ${q.passage || passage.passage}`,
      meta: q.meta || `Reading Set ${q.set || set.set} · Passage ${q.passage || passage.passage} · ${q.type || ''}`,
      text: q.text || passage.text || ''
    }))));
    QUESTIONS.listening = [...LEGACY_QUESTIONS.listening, ...bankListeningQuestions];
    QUESTIONS.reading = [...LEGACY_QUESTIONS.reading, ...bankReadingQuestions];
    const bankSpeaking = (BANK_WS.speaking || []).map(q => ({
      ...q, skill: 'speaking', group: q.group || `Part ${q.part || ''}`,
      meta: q.meta || `Speaking Part ${q.part || ''} · ${q.topic || q.type || ''}`,
      type: q.type || 'speaking', answer: q.answer ?? null
    }));
    QUESTIONS.speaking = bankSpeaking.length ? bankSpeaking : LEGACY_QUESTIONS.speaking.slice();
    QUESTIONS.foundation = (BANK_FOUNDATION.items || []).map(q => ({
      ...q, skill: 'foundation', difficulty: typeof q.difficulty === 'number' ? `Level ${q.difficulty}` : q.difficulty, group: q.group || q.category || '基础训练',
      meta: q.meta || `基础训练 · ${q.type || q.category || ''} · ${q.topic || ''}`,
      text: q.text || q.question || ''
    }));
    bankWritingItems = Object.entries(WRITING_TASKS).map(([key, task]) => ({
      ...task, id: task.id || key, key, skill: 'writing',
      group: task.group || `Task ${task.task || (key.startsWith('task2') ? 2 : 1)}`,
      type: task.type || task.label || task.meta || '写作任务',
      title: task.title || task.label || key,
      question: task.prompt || '', text: task.prompt || ''
    }));
    BANK_CATALOG = [...bankListeningQuestions, ...bankReadingQuestions, ...bankWritingItems,
      ...(bankSpeaking.length ? bankSpeaking : []), ...QUESTIONS.foundation];
    BANK_BY_ID = new Map(BANK_CATALOG.map(q => [q.id, q]));
    if (typeof document !== 'undefined' && document.querySelectorAll) {
      document.querySelectorAll('#bank-set, #bank-group, #bank-type, #bank-difficulty')
        .forEach(el => { if (el.dataset) delete el.dataset.filled; });
    }
  }
  function bankIsLoaded(name) { return !!bankLoaded[name] || !!bankGlobal(name); }
  function skillBankLoaded(skillName) { return (BANK_SKILL_FILES[skillName] || []).every(bankIsLoaded); }
  function ensureBank(names) {
    const wanted = (Array.isArray(names) ? names : [names]).filter(n => BANK_SCRIPTS[n]);
    return Promise.all(wanted.map(name => {
      if (bankGlobal(name)) { bankLoaded[name] = true; return Promise.resolve(); }
      if (!bankLoadPromises[name]) {
        bankLoadPromises[name] = loadScriptOnce(BANK_SCRIPTS[name].src)
          .then(() => { bankLoaded[name] = true; rebuildBankCatalog(); })
          .catch(err => { delete bankLoadPromises[name]; throw err; });
      }
      return bankLoadPromises[name];
    })).then(() => { rebuildBankCatalog(); });
  }
  function ensureSkillBank(skillName) { return ensureBank(BANK_SKILL_FILES[skillName] || []); }
  function ensureAllBank() { return ensureBank(BANK_ALL_FILES); }
  rebuildBankCatalog();
  const Store = (typeof IELTSStorage !== 'undefined') ? IELTSStorage : null;
  const Core = (typeof IELTS_CORE_LOOP !== 'undefined') ? IELTS_CORE_LOOP : null;
  let dailyQueueActive = false;
  let attempts = [], cambridgeState = {}, writingDrafts = {}, goals = {weeklyMinutes:300,targetBand:7.5};
  let pathState = {currentWeek:1,doneTasks:{},diagnostic:null,setSession:null,dailyQueue:null};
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
  let vocabState = bootState ? (bootState.vocab || {cards:{},daily:{},streak:0,lastStudyDate:'',settings:{newPerDay:22}}) : {cards:{},daily:{},streak:0,lastStudyDate:'',settings:{newPerDay:22}};
  let vocabHostState = {vocab:vocabState}; // replaced wholesale on import/load so vocab.js sees a new host state
  if(bootState){ vocabState=bootState.vocab||vocabState; pathState=bootState.path||pathState; attempts=bootState.attempts; cambridgeState=bootState.cambridge; writingDrafts=bootState.writing.drafts; goals=bootState.goals; reminders=bootState.reminders; }
  let listenType = bootState ? bootState.position.listenType : 'choice';
  let skill = bootState ? bootState.position.skill : 'reading';
  let indexes = bootState ? {reading:0,listening:0,writing:0,speaking:0,foundation:0,...bootState.position.indexes} : {reading:0,listening:0,writing:0,speaking:0,foundation:0};
  let answered=false, toastTimer;
  let listenView = bootState ? bootState.position.listenView : 'quick';
  let writingTrack = bootState ? bootState.writing.track : 'academic';
  let writingView = bootState ? bootState.writing.view : 'task2';
  let writingTimer=null;
  /* Storage revision guard: collectState must carry the latest meta
     (revision/updatedAt) or persist() is rejected as stale. Adopt the
     store's meta after every save / load / import. */
  let stateMeta=(bootState&&bootState.meta)?{...bootState.meta}:{};
  const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>Array.from(root.querySelectorAll(s));
  function collectState(){
    return {schemaVersion:1,
      plan:{selectedMonth:state.selectedMonth, plan:state.plan, doneDays:state.doneDays},
      sessions:state.sessions, attempts, reviewQueue, vocabDeck, vocab:vocabState,
      cambridge:cambridgeState,
      writing:{track:writingTrack, view:writingView, drafts:writingDrafts},
      position:{skill, indexes, listenView, listenType},
      goals, reminders, path:pathState,
      meta:stateMeta};
  }
  function applyUnified(u){
    state={sessions:u.sessions, plan:u.plan.plan.length?u.plan.plan:monthWeekPlan(u.plan.selectedMonth), doneDays:u.plan.doneDays, selectedMonth:u.plan.selectedMonth};
    reviewQueue=u.reviewQueue; vocabDeck=u.vocabDeck; vocabState=u.vocab||vocabState; vocabHostState={vocab:vocabState}; attempts=u.attempts;
    cambridgeState=u.cambridge; writingDrafts=u.writing.drafts; goals=u.goals; reminders=u.reminders; pathState=u.path||pathState;
    skill=u.position.skill; indexes={reading:0,listening:0,writing:0,speaking:0,foundation:0,...u.position.indexes}; listenView=u.position.listenView; listenType=u.position.listenType;
    writingTrack=u.writing.track; writingView=u.writing.view;
    if(u.meta)stateMeta={...u.meta};
    syncPathWeekFromAnchor();
    $$('.skill-tab').forEach(x=>x.classList.toggle('selected',x.dataset.skill===skill));
  }
  const store = Store ? Store.createStore({
    localStorage,
    indexedDB: (typeof indexedDB!=='undefined') ? indexedDB : null,
    onStatus:(status)=>{ storageStatus=status; renderStorageStatus(); },
    onExternalChange:(detail)=>{
      if(detail&&detail.state){
        applyUnified(detail.state);
        renderHome();renderPlan();renderQuestion();renderProgress();renderDiagnostic();renderPath();renderBank();renderReminders();
      }
      if(detail&&detail.remount)forceVocabRemount();
    },
    onRemount:()=>{ /* same-tab replace/import: app import flow remounts after applyUnified */ }
  }) : null;
  function persist(){
    if(store){
      const result=store.persist(collectState());
      if(typeof store.meta==='function'){const meta=store.meta();if(meta)stateMeta={...meta};}
      if(result&&typeof result.catch==='function'){
        result.catch(error=>{
          if(error&&error.code==='STALE_REVISION'&&error.state){
            applyUnified(error.state);
            renderHome();renderPlan();renderQuestion();renderProgress();renderReminders();
            notify('数据已在其他页面更新，已同步最新状态，请重试刚才的操作');
          }else if(error){
            notify(error.message||'保存失败，请检查浏览器存储空间');
          }
        });
      }
      return;
    }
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

  /* v0.6.0 core learning loop (@Sam): weakness profile -> daily queue
     -> wrong-answer resolution + vocab seeds -> milestone gap. */
  const TYPE_LABELS={'form-completion':'表格填空','table-completion':'表格填空','sentence-completion':'句子填空','notes-completion':'笔记填空','multiple-choice':'多项选择','matching':'信息匹配','matching-information':'信息匹配','matching-headings':'段落标题匹配','map-labelling':'地图标注','summary-completion':'摘要填空','flow-chart-completion':'流程图填空','true-false-not-given':'判断题 T/F/NG','gap-fill':'填空','speaking':'口语','writing':'写作'};
  const typeLabel=(t)=>TYPE_LABELS[t]||t||'综合题型';
  function weaknessProfile(){
    if(!Core)return{byType:[],byTopic:[],bySkill:[],weakest:[],weakestType:null,weakestTopic:null,weakestSkill:null,hasSignal:false};
    return Core.analyzeWeakness(attempts,BANK_CATALOG);
  }
  function todayPlanDay(week){
    const days=(week&&week.days)||[];
    if(!days.length)return null;
    const weekday=new Date().getDay(); // 0 Sun .. 6 Sat; plan days are 1..6
    const wanted=weekday===0?6:weekday;
    return days.find(d=>d.day===wanted&&!pathState.doneTasks[d.id])
      || days.find(d=>!pathState.doneTasks[d.id]) || days[wanted-1] || days[0];
  }
  function vocabQueueCounts(){
    const today=dateKey();
    const daily=(vocabState&&vocabState.daily&&vocabState.daily[today])||{new:0};
    const quota=Number(vocabState&&vocabState.settings&&vocabState.settings.newPerDay)||22;
    return{due:vocabDueCount(),seeds:((vocabState&&vocabState.seeds)||[]).length,
      newRemaining:Math.max(0,quota-(daily.new||0))};
  }
  function ensureDailyQueue(force){
    const today=dateKey();
    const existing=pathState.dailyQueue;
    if(!force&&existing&&existing.date===today&&existing.items&&existing.items.length)return existing;
    if(!Core||!BANK_CATALOG.length)return existing&&existing.date===today?existing:null;
    const week=(BANK_PATH.weeks||[])[pathState.currentWeek-1];
    const day=todayPlanDay(week);
    const built=Core.buildDailyQueue({
      catalog:BANK_CATALOG,attempts,reviewQueue,
      planRefs:day?day.refs:[],week:pathState.currentWeek,date:today,
      weakness:weaknessProfile(),vocab:vocabQueueCounts(),limit:20
    });
    pathState.dailyQueue={...built,dayId:day?day.id:'',createdAt:new Date().toISOString(),completedAt:''};
    persist();
    return pathState.dailyQueue;
  }
  function queueRemaining(queue){
    return queue?queue.items.filter(i=>i.status==='pending').length:0;
  }
  function markQueueItem(id,status){
    const queue=pathState.dailyQueue;
    if(!queue||queue.date!==dateKey())return;
    const item=queue.items.find(i=>i.id===id);
    if(item&&item.status!==status){item.status=status;persist();}
  }
  function finishDailyQueue(){
    const queue=pathState.dailyQueue;
    dailyQueueActive=false;
    if(queue&&!queue.completedAt){
      queue.completedAt=new Date().toISOString();
      if(queue.dayId)pathState.doneTasks[queue.dayId]=true;
      persist();
    }
    notify('今日核心队列完成：到期复习、计划新题、弱项补强与单词已闭环。');
    renderPath();renderYearOverview();renderReminders();
  }
  function openQueueItem(item){
    if(!item){finishDailyQueue();return;}
    if(item.kind==='vocab'){
      markQueueItem(item.id,'done');
      showPage('vocab');
      notify('队列最后一项：今日单词。学完即完成今日核心队列。');
      const queue=pathState.dailyQueue;
      if(queue&&queueRemaining(queue)===0&&!queue.completedAt){
        queue.completedAt=new Date().toISOString();
        if(queue.dayId)pathState.doneTasks[queue.dayId]=true;
        persist();
      }
      dailyQueueActive=false;
      return;
    }
    openBankQuestion(item.id);
  }
  function startDailyQueue(force){
    ensureAllBank().then(()=>{
      const queue=ensureDailyQueue(!!force);
      if(!queue||!queue.items.length){notify('今日队列暂不可用，请先进入题库加载。');return;}
      const next=queue.items.find(i=>i.status==='pending');
      if(!next){finishDailyQueue();return;}
      dailyQueueActive=true;
      openQueueItem(next);
    }).catch(err=>notify(`题库加载失败：${err.message}，请刷新重试`));
  }
  function advanceDailyQueue(currentId){
    const queue=pathState.dailyQueue;
    if(!dailyQueueActive||!queue||queue.date!==dateKey())return false;
    const current=queue.items.find(i=>i.id===currentId);
    if(!current)return false;
    markQueueItem(currentId,'done');
    const next=queue.items.find(i=>i.status==='pending');
    if(!next){finishDailyQueue();showPage('bank');return true;}
    openQueueItem(next);
    return true;
  }
  function dailyQueueHTML(){
    const queue=pathState.dailyQueue&&pathState.dailyQueue.date===dateKey()?pathState.dailyQueue:null;
    if(!queue){
      return `<section class="core-queue" aria-label="今日核心队列">
        <div class="core-queue-head"><div><span class="eyebrow">TODAY · CORE LOOP</span><h4>今日核心队列</h4>
        <p>一键按「到期错题 → 今日计划 → 弱项补强 → 新题 → 单词」自动组卷（约 20 项）。</p></div>
        <button type="button" class="button button-dark" data-daily-queue-start>开始今日队列 →</button></div>
      </section>`;
    }
    const done=queue.items.filter(i=>i.status==='done').length;
    const c=queue.composition||{};
    const sourceName={review:'到期错题',plan:'今日计划',weak:'弱项补强',new:'新题',vocab:'单词'};
    return `<section class="core-queue" aria-label="今日核心队列">
      <div class="core-queue-head"><div><span class="eyebrow">TODAY · CORE LOOP</span><h4>今日核心队列 ${done}/${queue.items.length}</h4>
      <p>到期错题 ${c.review||0} · 今日计划 ${c.plan||0} · 弱项补强 ${c.weak||0} · 新题 ${c.new||0} · 单词 ${c.vocab||0}${queue.overflowDue?` · 另有 ${queue.overflowDue} 道到期错题顺延明天`:''}</p></div>
      <div class="core-queue-actions">
        <button type="button" class="button button-dark" data-daily-queue-start>${done?'继续今日队列 →':'开始今日队列 →'}</button>
        <button type="button" class="button button-outline" data-daily-queue-rebuild>按最新数据重组</button>
      </div></div>
      <div class="core-queue-bar" aria-hidden="true"><i style="width:${queue.items.length?Math.round(done/queue.items.length*100):0}%"></i></div>
      <ol class="core-queue-list">${queue.items.map(item=>`<li class="${item.status==='done'?'done':''}">
        <span class="core-queue-source source-${esc(item.source)}">${esc(sourceName[item.source]||item.source)}</span>
        <span class="core-queue-title">${esc(item.kind==='vocab'?item.title:`${item.id} · ${item.title}`)}</span>
        <small>${esc(item.reason||'')}</small>
        ${item.status==='pending'?`<button type="button" class="text-button" data-queue-open="${esc(item.id)}">开始</button>`:'<span class="core-queue-done">✓</span>'}
      </li>`).join('')}</ol>
    </section>`;
  }
  function bindDailyQueue(root){
    const scope=root||document;
    $$('[data-daily-queue-start]',scope).forEach(b=>b.addEventListener('click',()=>startDailyQueue(false)));
    $$('[data-daily-queue-rebuild]',scope).forEach(b=>b.addEventListener('click',()=>startDailyQueue(true)));
    $$('[data-queue-open]',scope).forEach(b=>b.addEventListener('click',()=>{
      const queue=pathState.dailyQueue;
      const item=queue&&queue.items.find(i=>i.id===b.dataset.queueOpen);
      if(item){dailyQueueActive=true;openQueueItem(item);}
    }));
  }
  function milestoneHTML(){
    if(!Core)return'';
    const detail=estimatedBandDetail();
    const gap=Core.milestoneGap({week:pathState.currentWeek,overall:detail.overall,bands:detail});
    const names={listening:'听力',reading:'阅读',writing:'写作',speaking:'口语'};
    const statusText={ahead:'已达里程碑目标', 'on-track':'在轨道上',behind:'落后里程碑',unknown:'待诊断后估算'};
    return `<section class="milestone-gap" aria-label="里程碑差距">
      <div class="milestone-gap-head"><b>W${gap.milestoneWeek} 里程碑目标 Band ${gap.targetOverall.toFixed(1)}</b>
      <span>${statusText[gap.status]}${gap.gap!==null?` · 还差 ${gap.gap.toFixed(1)}` : ''} · 距里程碑 ${gap.weeksLeft} 周${gap.finalGap!==null?` · 距 7.5 还差 ${gap.finalGap.toFixed(1)}`:''}</span></div>
      ${gap.progressPct!==null?`<div class="core-queue-bar" aria-hidden="true"><i style="width:${gap.progressPct}%"></i></div>`:''}
      <div class="milestone-skill-grid">${Object.entries(gap.skills).map(([name,s])=>`<article>
        <span>${names[name]}</span><strong>${s.band===null?'—':s.band.toFixed(1)} / ${s.target.toFixed(1)}</strong>
        <small>${s.gap===null?'待估算':s.gap>0?`差 ${s.gap.toFixed(1)}`:'已达标'}</small>
        <div class="core-queue-bar" aria-hidden="true"><i style="width:${s.band===null?0:Math.min(100,Math.round(s.band/s.target*100))}%"></i></div>
      </article>`).join('')}</div>
      ${gap.pacePerWeek!==null&&gap.gap>0?`<p class="muted">按里程碑倒推需约 ${gap.pacePerWeek.toFixed(2)} Band/周${gap.pacePerWeek>0.25?'，节奏偏紧：优先补最弱科与到期错题，必要时延长本阶段而非硬赶。':'，保持每日队列即可。'}</p>`:''}
    </section>`;
  }
  function recordAttempt(attemptSkill,kind,title,correct,total,meta={}){
    const timing=finishPracticeTiming();
    attempts.unshift({id:`a-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,at:timing.endedAt,date:dateKey(),skill:attemptSkill,kind,title,correct,total:total||1,questionId:meta.questionId||meta.id||'',questionType:meta.questionType||meta.type||'',topic:meta.topic||'',set:meta.set||0,group:meta.group||'',...timing});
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
    // v0.6.0 单词联动：错题生词入单词复习 seeds，词库加载后自动进错词本。
    if(Core&&q&&q.id){
      const seeds=Core.extractVocabSeeds(q,{correctAnswer:details.correctAnswer||q.answer});
      if(seeds.length){
        if(!Array.isArray(vocabState.seeds))vocabState.seeds=[];
        const seen=new Set(vocabState.seeds.map(x=>`${x.word}|${x.sourceId}`));
        for(const seed of seeds){
          const key=`${seed.word}|${seed.sourceId}`;
          if(!seen.has(key)){vocabState.seeds.push({...seed,addedAt:new Date().toISOString()});seen.add(key);}
        }
        vocabState.seeds=vocabState.seeds.slice(-200);
      }
    }
    addReview({id:details.id||q.id||`q-${itemSkill}-${q.title}`,title:`${SKILLS[itemSkill].name} · ${q.title}`,questionTitle:q.title,skill:itemSkill,
      note:reason||q.explain||'再次复核题目证据',reason:reason||q.explain||'再次复核题目证据',
      myAnswer:details.myAnswer||'',correctAnswer:details.correctAnswer||q.answer||'',
      redo:details.redo||{skill:itemSkill,index:indexes[itemSkill],listenView,listenType}});
  }
  function notify(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2400)}
  function dateKey(date=new Date()){return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`}
  function parseDate(key){const [y,m,d]=key.split('-').map(Number);return new Date(y,m-1,d)}

  /* v0.4.0 vocabulary module: lazy-load lexicon shards only on the vocab page (@Sam) */
  let vocabLoadPromise=null;
  function loadScriptOnce(src){
    return new Promise((resolve,reject)=>{
      const existing=document.querySelector(`script[src="${src}"]`);
      if(existing&&existing.dataset&&existing.dataset.lazyLoaded==='1'){resolve();return;}
      const el=document.createElement('script');el.src=src;
      el.onload=()=>{if(el.dataset)el.dataset.lazyLoaded='1';resolve();};
      el.onerror=()=>reject(new Error(`加载失败：${src}`));
      (document.head||document.body).appendChild(el);
    });
  }
  /* Force vocab.js to re-resolve host state (e.g. after import): a fresh
     host-state object plus a cleared root makes mount() rebuild instead
     of render()-ing the stale in-module vocab/session. */
  function forceVocabRemount(){
    vocabHostState={vocab:vocabState};
    const root=$('#vocab-root'); if(!root)return;
    window.IELTSVocabHost={
      getState:()=>vocabHostState,
      saveState:(next)=>{ if(next&&next.vocab)vocabState=next.vocab; else if(next&&next.cards)vocabState=next; vocabHostState.vocab=vocabState; persist(); },
      speak:(text,rate)=>speakText(text,{rate:rate||0.9}),
      notify,
    };
    if(window.IELTSVocab&&typeof window.IELTSVocab.mount==='function'){
      root.innerHTML='';
      window.IELTSVocab.mount(root);
      if(typeof window.IELTSVocab.render==='function')window.IELTSVocab.render();
    }else{
      root.innerHTML='<p class="muted">打开单词页后按需加载词库…</p>';
    }
  }
  let bankPlaceholderShown=false;
  function questionNeedsBank(){
    if(skillBankLoaded(skill))return false;
    if(skill==='writing'||skill==='foundation')return true;
    if(skill==='listening'&&listenView!=='quick')return false;
    const legacyLength=skill==='speaking'?LEGACY_QUESTIONS.speaking.length:(LEGACY_COUNTS[skill]||0);
    return (indexes[skill]||0)>=legacyLength;
  }
  function loadSkillBankInBackground(){
    if(skillBankLoaded(skill))return;
    const wantedSkill=skill;
    ensureSkillBank(wantedSkill).then(()=>{
      if(skill===wantedSkill&&bankPlaceholderShown)renderQuestion();
    }).catch(err=>notify(`题库加载失败：${err.message}，请刷新重试`));
  }
  function renderVocabPage(){
    const root=$('#vocab-root'); if(!root)return;
    window.IELTSVocabHost={
      getState:()=>vocabHostState,
      saveState:(next)=>{ if(next&&next.vocab)vocabState=next.vocab; else if(next&&next.cards)vocabState=next; vocabHostState.vocab=vocabState; persist(); },
      speak:(text,rate)=>speakText(text,{rate:rate||0.9}),
      notify,
    };
    if(window.IELTSVocab){window.IELTSVocab.mount(root);return;}
    if(!vocabLoadPromise){
      root.innerHTML='<p class="muted">正在加载 8,008 词库与短句连读…</p>';
      vocabLoadPromise=(async()=>{
        await loadScriptOnce('vocab-manifest.js');
        /* vocab-phrases.js is fetched lazily by vocab.js after cards render */
        await loadScriptOnce('vocab.js');
      })();
    }
    vocabLoadPromise.then(()=>{if(window.IELTSVocab)window.IELTSVocab.mount(root);})
      .catch(err=>{root.innerHTML=`<p class="muted">单词模块加载失败：${esc(err.message)}。请刷新重试。</p>`;vocabLoadPromise=null;});
  }
  function showPage(page){
    if(page!=='practice'&&activeRecognition)stopSpeechPractice();
    $$('.page').forEach(p=>p.classList.toggle('active',p.id===`page-${page}`));
    $$('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.page===page));
    const names={home:'学习总览',plan:'学习计划',practice:'练习中心',bank:'52周题库',vocab:'单词',progress:'练习记录'};
    $('#page-title').textContent=names[page]||names.home;
    window.scrollTo({top:0,behavior:'smooth'});
    if(page==='progress')renderProgress();
    if(page==='plan')renderPlan();
    if(page==='home')renderHome();
    if(page==='bank'){
      renderDiagnostic();renderPath();renderBank();
      if(!BANK_ALL_FILES.every(bankIsLoaded)){
        ensureAllBank().then(()=>{renderDiagnostic();renderPath();renderBank();renderYearOverview();})
          .catch(err=>notify(`题库加载失败：${err.message}，请刷新重试`));
      }
    }
    if(page==='practice'){renderQuestion();loadSkillBankInBackground();}
    if(page==='vocab')renderVocabPage();
    renderReminders();
  }
  function skillKeyName(key){return SKILLS[key]?.name||key}
  function weekStart(date=new Date()){const d=new Date(date.getFullYear(),date.getMonth(),date.getDate());const weekday=(d.getDay()+6)%7;d.setDate(d.getDate()-weekday);return d}
  function activeDateKeys(){
    const keys=new Set(state.sessions.map(x=>x.date).filter(Boolean));
    for(const a of attempts)if(a.date)keys.add(a.date);
    const daily=(vocabState&&vocabState.daily)||{};
    for(const [day,entry] of Object.entries(daily)){
      if(entry&&((entry.new||0)+(entry.review||0)+(entry.correct||0)+(entry.wrong||0)>0))keys.add(day);
    }
    if(vocabState&&vocabState.lastStudyDate)keys.add(vocabState.lastStudyDate);
    return keys;
  }
  function currentStreak(){const unique=[...activeDateKeys()].sort().reverse();if(!unique.length)return 0;const today=dateKey(),yesterday=dateKey(new Date(Date.now()-86400000));if(unique[0]!==today&&unique[0]!==yesterday)return 0;let count=0,expected=parseDate(unique[0]);for(const key of unique){if(dateKey(expected)!==key)break;count++;expected.setDate(expected.getDate()-1)}return count}

  /* Reminder口径: answering questions and studying vocab count as
     today's activity (not only saved sessions), and due vocab cards
     remind alongside due wrong answers. storage.buildReminders only
     knows sessions/wrong-due, so app.js layers the rest on top. */
  function activityOn(day){
    const vocabEntry=((vocabState&&vocabState.daily)||{})[day]||{};
    return {
      sessions:state.sessions.filter(x=>x.date===day).length,
      answered:attempts.filter(a=>a.date===day).reduce((n,a)=>n+(a.total||0),0),
      vocabNew:vocabEntry.new||0,
      vocabReview:vocabEntry.review||0,
      vocabStudied:(vocabEntry.new||0)+(vocabEntry.review||0)
    };
  }
  function vocabDueCount(){
    const today=dateKey();
    const cards=Object.values((vocabState&&vocabState.cards)||{});
    const dueCards=cards.filter(c=>c&&c.status!=='mastered'&&c.due&&String(c.due).slice(0,10)<=today).length;
    const dueDeck=vocabDeck.filter(c=>(c.dueAt||0)<=Date.now()).length;
    return dueCards+dueDeck;
  }
  function currentReminders(){
    if(!reminders.enabled)return[];
    const today=dateKey();
    const activity=activityOn(today);
    const activeToday=activity.sessions>0||activity.answered>0||activity.vocabStudied>0
      ||(vocabState&&vocabState.lastStudyDate===today);
    let list=Store?Store.buildReminders(collectState()):[];
    list=list.filter(r=>!(activeToday&&(r.id==='daily'||r.id==='streak')));
    list=list.map(r=>{
      if(r.id==='daily')return{...r,body:`已到 ${reminders.dailyTime}，今天还没练习（答题、背词或保存练习记录均算）。`};
      if(r.id==='streak')return{...r,body:'昨天已练习，今天还没记录；答几道题或背一组单词即可保住连续天数。'};
      if(r.id==='weekly-goal'){
        const weekStartKey=dateKey(new Date(Date.now()-6*86400000));
        const answered=attempts.filter(a=>a.date>=weekStartKey).reduce((n,a)=>n+(a.total||0),0);
        const vocabWeek=Object.entries((vocabState&&vocabState.daily)||{})
          .filter(([day])=>day>=weekStartKey)
          .reduce((n,[,e])=>n+((e&&e.new)||0)+((e&&e.review)||0),0);
        return{...r,body:`${r.body} 近 7 天已答题 ${answered} 题、背词 ${vocabWeek} 个。`};
      }
      return r;
    });
    const queue=pathState.dailyQueue&&pathState.dailyQueue.date===today?pathState.dailyQueue:null;
    const queueLeft=queueRemaining(queue);
    if(queueLeft>0)list.unshift({id:'daily-queue',level:'info',title:'今日核心队列',body:`还剩 ${queueLeft} 项（到期错题+计划+弱项+单词），一键继续。`,action:'bank',count:queueLeft});
    const seedCount=((vocabState&&vocabState.seeds)||[]).length;
    if(reminders.wrongDue){
      const dueVocab=vocabDueCount();
      if(dueVocab>0||seedCount>0)list.push({id:'vocab-due',level:'warn',title:'单词到期复习',body:`${dueVocab} 个单词/词卡已到期${seedCount?`，另有 ${seedCount} 个错题生词待入复习`:''}，先复习再学新词。`,action:'vocab',count:dueVocab+seedCount});
    }
    const [hh,mm]=String(reminders.dailyTime||'20:00').split(':').map(Number);
    const now=new Date();
    const newPerDay=Number(vocabState&&vocabState.settings&&vocabState.settings.newPerDay);
    if(now.getHours()*60+now.getMinutes()>=(hh||20)*60+(mm||0)
      &&activity.vocabStudied===0&&Number.isFinite(newPerDay)&&newPerDay>0
      &&!list.some(r=>r.id==='vocab-due')){
      list.push({id:'vocab-today',level:'info',title:'今日背词提醒',body:`今天还没背词，目标新词 ${newPerDay} 个；到期复习优先。`,action:'vocab'});
    }
    return list;
  }
  function renderReminders(){
    const list=currentReminders();
    const banner=$('#reminder-banner');
    if(banner){
      banner.hidden=!list.length;
      banner.innerHTML=list.length?`<strong>提醒中心</strong>${list.map(r=>`<button type="button" class="reminder-item level-${r.level}" data-reminder-action="${r.action}"><b>${esc(r.title)}</b><span>${esc(r.body)}</span></button>`).join('')}`:'';
      $$('[data-reminder-action]',banner).forEach(b=>b.addEventListener('click',()=>{
        if(b.dataset.reminderAction==='review'){showPage('progress');setTimeout(()=>$('#study-tools')?.scrollIntoView({behavior:'smooth'}),50)}
        else if(b.dataset.reminderAction==='vocab')showPage('vocab');
        else if(b.dataset.reminderAction==='bank'){showPage('bank');startDailyQueue(false)}
        else showPage('practice');
      }));
    }
    const center=$('#reminder-center');
    if(center){
      const perm=(typeof Notification!=='undefined')?Notification.permission:'unsupported';
      center.innerHTML=`<div class="panel-heading"><div><span class="eyebrow">REMINDERS</span><h3>提醒中心</h3></div><span class="focus-badge">${list.length} 条待处理</span></div>
      ${list.length?list.map(r=>`<div class="reminder-row level-${r.level}"><b>${esc(r.title)}</b><span>${esc(r.body)}</span></div>`).join(''):'<p class="empty-state">暂无提醒。错题/单词到期、每日练习（答题/背词均算）、连续学习与本周目标会在这里出现。</p>'}
      <div class="reminder-settings">
        <label><input type="checkbox" id="rem-enabled" ${reminders.enabled?'checked':''}> 开启提醒</label>
        <label>每日练习提醒（答题/背词均算） <input type="time" id="rem-daily-time" value="${esc(reminders.dailyTime)}"></label>
        <label><input type="checkbox" id="rem-wrong" ${reminders.wrongDue?'checked':''}> 错题/单词到期提醒</label>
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
  function renderHome(){renderYearOverview();const monday=weekStart();const weekly=state.sessions.filter(s=>parseDate(s.date)>=monday);$('#week-minutes').innerHTML=`${weekly.reduce((n,s)=>n+(Number(s.minutes)||0),0)}<small> 分钟</small>`;$('#week-sessions').textContent=`${weekly.length} 次练习`;const streak=currentStreak();$('#streak-count').innerHTML=`${streak}<small> 天</small>`;$('#streak-dots').innerHTML=Array.from({length:7},(_,i)=>`<i class="${i<Math.min(streak,7)?'on':''}"></i>`).join('');renderReminders()}
  function calculateOverall(scores){const mean=scores.reduce((sum,value)=>sum+Number(value||0),0)/4;const rounded=Math.floor(mean*2+0.5)/2;return{mean,rounded}}
  function updateBandPlanner(){const selects=$$('[data-band]');if(selects.length!==4)return;const scores=selects.map(el=>Number(el.value));const {mean,rounded}=calculateOverall(scores);$('#band-score-result').textContent=`${scores.map(v=>v.toFixed(1)).join(' + ')} = ${scores.reduce((a,b)=>a+b,0).toFixed(1)}；平均 ${mean.toFixed(3).replace(/0+$/,'').replace(/\.$/,'')} → Overall ${rounded.toFixed(1)}`;}
  function monthPhase(month){return month<=3?'foundation':month<=6?'bridge':month<=9?'ielts':'sprint'}
  function monthWeekPlan(month){return WEEK_TEMPLATES[monthPhase(month)].map(([day,title,detail,minutes,skill])=>({day:`${day} · M${month}`,skill,title,detail,minutes}))}
  function renderPlan(){const month=Math.max(1,Math.min(12,Number(state.selectedMonth)||1));const item=YEAR_PLAN[month-1];state.plan=monthWeekPlan(month);const select=$('#plan-month-select');if(select)select.value=String(month);const progress=$('#plan-month-progress');if(progress)progress.textContent=`已选择第 ${month}/12 月 · ${item.phase}`;const intro=$('#plan-current-focus');if(intro)intro.innerHTML=`<strong>第 ${month} 月 · ${esc(item.title)}</strong><p>${esc(item.goal)}</p><p><b>本月重点：</b>${esc(item.focus)}</p><p><b>阶段检查：</b>${esc(item.gate)}</p>`;const roadmap=$('#year-roadmap');if(roadmap)roadmap.innerHTML=YEAR_PLAN.map(m=>`<article class="roadmap-month ${m.month===month?'current':''}"><span class="roadmap-number">${String(m.month).padStart(2,'0')}</span><span class="roadmap-phase">${esc(m.phase)}</span><h4>${esc(m.title)}</h4><p>${esc(m.goal)}</p><details><summary>本月重点与过关自查</summary><p><b>训练：</b>${esc(m.focus)}</p><p><b>自查：</b>${esc(m.gate)}</p></details><button type="button" class="text-button roadmap-select" data-select-month="${m.month}">${m.month===month?'当前月份':'查看本月计划'}</button></article>`).join('');$$('[data-select-month]',roadmap||document).forEach(btn=>btn.addEventListener('click',()=>selectPlanMonth(Number(btn.dataset.selectMonth))));const grid=$('#plan-grid');grid.innerHTML=state.plan.map((p,i)=>`<article class="panel plan-day ${state.doneDays.includes(i)?'done':''}"><div class="day-number">${p.day.split(' · ')[0]}</div><div><h4>${esc(p.title)}</h4><p>${esc(p.detail)}</p></div><button class="text-button" data-toggle-day="${i}" aria-label="标记${esc(p.title)}${state.doneDays.includes(i)?'未完成':'完成'}">${state.doneDays.includes(i)?'撤销':'完成'} · ${p.minutes?`${Math.floor(p.minutes/60)}小时${p.minutes%60?`${p.minutes%60}分钟`:''}`:'休息'}</button></article>`).join('');$$('[data-toggle-day]',grid).forEach(btn=>btn.addEventListener('click',()=>{const i=Number(btn.dataset.toggleDay);state.doneDays=state.doneDays.includes(i)?state.doneDays.filter(x=>x!==i):[...state.doneDays,i];save();renderPlan();notify(state.doneDays.includes(i)?'计划已打卡，做得好！':'已撤销打卡')}))}
  function selectPlanMonth(month){state.selectedMonth=Math.max(1,Math.min(12,month));state.doneDays=[];state.plan=monthWeekPlan(state.selectedMonth);save();renderPlan()}
  function esc(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}

  /* v0.2.0 question bank / 52-week path / diagnostic (@Sam) */
  function rawToBand(skillName, raw) {
    const n = Math.max(0, Math.min(40, Number(raw) || 0));
    const listening = [[39,9],[37,8.5],[35,8],[32,7.5],[30,7],[26,6.5],[23,6],[18,5.5],[16,5],[13,4.5],[10,4],[6,3.5],[4,3],[0,2.5]];
    const reading = [[39,9],[37,8.5],[35,8],[33,7.5],[30,7],[27,6.5],[23,6],[19,5.5],[15,5],[13,4.5],[10,4],[6,3.5],[4,3],[0,2.5]];
    const table = skillName === 'listening' ? listening : reading;
    return table.find(([min]) => n >= min)[1];
  }
  function answerText(q) { return Array.isArray(q.answer) ? q.answer.join(' / ') : String(q.answer ?? '—'); }
  function normalizeAnswer(v) { return String(v ?? '').toLowerCase().replace(/[£$]/g, '').replace(/\s+/g, ' ').trim().replace(/^the /, ''); }
  function isCorrectAnswer(q, given) {
    if (Array.isArray(q.answer)) {
      const got = (Array.isArray(given) ? given : [given]).map(normalizeAnswer).sort();
      const want = q.answer.map(normalizeAnswer).sort();
      return got.length === want.length && got.every((v, i) => v === want[i]);
    }
    const options = [q.answer, ...(q.accept || [])];
    return options.some((a) => normalizeAnswer(a) === normalizeAnswer(given));
  }
  function latestAttemptByQuestion() {
    const map = new Map();
    for (const a of attempts) if (a.questionId && !map.has(a.questionId)) map.set(a.questionId, a);
    return map;
  }
  function questionStatus(q, latest) {
    if (q.skill === 'writing') return writingDrafts[q.key] ? 'done' : 'todo';
    const wrong = reviewQueue.some((r) => r.id === q.id && !r.mastered);
    if (wrong) return 'wrong';
    const a = (latest || latestAttemptByQuestion()).get(q.id);
    if (!a) return 'todo';
    return a.total && a.correct >= a.total ? 'correct' : 'done';
  }
  function bankCounts() {
    const counts = {
      listening: bankIsLoaded('listening') ? bankListeningQuestions.length : BANK_KNOWN_COUNTS.listening,
      reading: bankIsLoaded('reading') ? bankReadingQuestions.length : BANK_KNOWN_COUNTS.reading,
      writing: bankIsLoaded('writingSpeaking') ? bankWritingItems.length : BANK_KNOWN_COUNTS.writing,
      speaking: bankIsLoaded('writingSpeaking') ? QUESTIONS.speaking.length : BANK_KNOWN_COUNTS.speaking,
      foundation: bankIsLoaded('foundation') ? QUESTIONS.foundation.length : BANK_KNOWN_COUNTS.foundation
    };
    counts.total = counts.listening + counts.reading + counts.writing + counts.speaking + counts.foundation;
    return counts;
  }
  /* Date anchor: diagnostic (or a manual week pick) anchors a calendar
     date to a path week; the current week then advances automatically
     every 7 days. The anchor is stored inside path.diagnostic because
     storage.normalizeState whitelists path fields and would drop a
     top-level anchorDate; top-level fields are also set defensively in
     case storage grows support for them. */
  function pathAnchor() {
    const d = (pathState && pathState.diagnostic) || {};
    const date = pathState.anchorDate || d.anchorDate || '';
    const week = Number(pathState.anchorWeek || d.anchorWeek || 0);
    return /^\d{4}-\d{2}-\d{2}$/.test(date) && week >= 1
      ? { date, week: Math.min(52, Math.round(week)) } : null;
  }
  function setPathAnchor(week, dateStr) {
    const anchorDate = dateStr || dateKey();
    const anchorWeek = Math.min(52, Math.max(1, Math.round(Number(week) || 1)));
    pathState.anchorDate = anchorDate;
    pathState.anchorWeek = anchorWeek;
    const existing = (pathState.diagnostic && typeof pathState.diagnostic === 'object')
      ? pathState.diagnostic : { anchorOnly: true };
    pathState.diagnostic = { ...existing, anchorDate, anchorWeek };
  }
  function syncPathWeekFromAnchor() {
    const anchor = pathAnchor();
    if (!anchor) return false;
    const days = Math.round((parseDate(dateKey()) - parseDate(anchor.date)) / 86400000);
    if (!Number.isFinite(days) || days < 0) return false;
    const week = Math.min(52, anchor.week + Math.floor(days / 7));
    if (week !== pathState.currentWeek) { pathState.currentWeek = week; return true; }
    return false;
  }
  function finiteBand(value) {
    return value !== null && value !== undefined && value !== '' && Number.isFinite(Number(value))
      ? Number(value) : null;
  }
  function diagnosticBands() {
    const d = (pathState && pathState.diagnostic) || {};
    const listening = finiteBand(d.listeningBand) ?? (finiteBand(d.listeningRaw) !== null ? rawToBand('listening', d.listeningRaw) : null);
    const reading = finiteBand(d.readingBand) ?? (finiteBand(d.readingRaw) !== null ? rawToBand('reading', d.readingRaw) : null);
    return { listening, reading, writing: finiteBand(d.writingBand), speaking: finiteBand(d.speakingBand) };
  }
  function hasDiagnostic() {
    const bands = diagnosticBands();
    return Object.values(bands).every((v) => v !== null);
  }
  /* Rolling Band: listening/reading blend the diagnostic prior
     (weight = 10 questions) with the most recent <=40 answered
     questions, so the estimate moves with practice instead of staying
     at the diagnostic value forever. Writing/speaking have no objective
     score in-app, so they stay at the diagnostic self-rating; with no
     diagnostic they are unknown (null) rather than a default 6.5, and
     Overall is then not estimated. */
  function recentSkillBand(skillName, diagBand) {
    const sorted = [...attempts]
      .filter((a) => a.skill === skillName && a.total > 0)
      .sort((a, b) => String(b.at || b.date || '').localeCompare(String(a.at || a.date || '')));
    const seen = new Set();
    let sample = 0, correct = 0;
    for (const a of sorted) {
      if (sample >= 40) break;
      if (a.questionId) { if (seen.has(a.questionId)) continue; seen.add(a.questionId); }
      const take = Math.min(a.total, 40 - sample);
      correct += (a.correct || 0) * (take / a.total);
      sample += take;
    }
    if (!sample) return { band: diagBand, source: diagBand !== null ? '诊断' : '无数据', sample: 0 };
    const recentBand = rawToBand(skillName, Math.round(correct / sample * 40));
    if (diagBand === null) {
      return sample >= 10
        ? { band: recentBand, source: `近期 ${sample} 题`, sample, recentBand }
        : { band: null, source: `近期仅 ${sample} 题，数据不足`, sample, recentBand };
    }
    const blended = (diagBand * 10 + recentBand * sample) / (10 + sample);
    return { band: Math.round(blended * 2) / 2, source: `诊断+近期 ${sample} 题滚动`, sample, recentBand };
  }
  function estimatedBandDetail() {
    const diag = diagnosticBands();
    const detail = {
      listening: recentSkillBand('listening', diag.listening),
      reading: recentSkillBand('reading', diag.reading),
      writing: { band: diag.writing, source: diag.writing !== null ? '诊断自评' : '待诊断', sample: 0 },
      speaking: { band: diag.speaking, source: diag.speaking !== null ? '诊断自评' : '待诊断', sample: 0 }
    };
    const bands = [detail.listening.band, detail.reading.band, detail.writing.band, detail.speaking.band];
    detail.overall = bands.every((v) => v !== null) ? calculateOverall(bands).rounded : null;
    detail.hasDiagnostic = hasDiagnostic();
    return detail;
  }
  function estimatedBand() { return estimatedBandDetail().overall; }
  function diagnosticRecommendation() {
    if (!hasDiagnostic()) return null;
    const bands = diagnosticBands();
    const names = { listening: '听力', reading: '阅读', writing: '写作', speaking: '口语' };
    const actions = {
      listening: '精听练习：盲听作答后逐句对照脚本核对证据句，标漏听词与数字。',
      reading: '限时整篇练习：每题回定位段落，T/F/NG 区分未提及与相反。',
      writing: '计时写作+自检清单，优先保证任务回应与段落逻辑，并争取真人反馈。',
      speaking: '录音回放+转写纠错，按直接回答→理由→例子展开。'
    };
    const sorted = Object.entries(bands).sort((a, b) => a[1] - b[1]);
    const [weakest, weakestBand] = sorted[0];
    const [second, secondBand] = sorted[1];
    const detail = estimatedBandDetail();
    const overall = detail.overall;
    const profile = weaknessProfile();
    const weakSignal = profile.weakestType
      ? `近期数据：${SKILLS[profile.weakestType.skill]?.name||profile.weakestType.skill}「${typeLabel(profile.weakestType.name)}」正确率 ${profile.weakestType.accuracy}%（${profile.weakestType.correct}/${profile.weakestType.done}），今日队列已自动加练该题型。`
      : profile.weakestTopic
        ? `近期数据：「${profile.weakestTopic.label}」话题正确率 ${profile.weakestTopic.accuracy}%，今日队列已自动加练并配话题词包。`
        : '';
    return {
      weakest, weakestBand, second, secondBand, overall,
      startWeek: (pathState.diagnostic && pathState.diagnostic.startWeek) || pathState.currentWeek,
      text: `诊断推荐：最弱项${names[weakest]}（Band ${weakestBand.toFixed(1)}），其次${names[second]}（Band ${secondBand.toFixed(1)}）。`
        + `建议本周约 40% 时间给${names[weakest]}、25% 给${names[second]}，其余两科保持手感。${actions[weakest]}`
        + (overall !== null ? `当前预计 Overall ${overall.toFixed(1)}，距离 7.5 还差 ${Math.max(0, 7.5 - overall).toFixed(1)}。` : '') + weakSignal
    };
  }
  function renderYearOverview() {
    const mount = $('#year-overview'); if (!mount) return;
    if (syncPathWeekFromAnchor()) persist();
    const counts = bankCounts();
    const total = attempts.reduce((n, a) => n + (a.total || 0), 0);
    const correct = attempts.reduce((n, a) => n + (a.correct || 0), 0);
    const accuracy = total ? Math.round(correct / total * 100) : null;
    const detail = estimatedBandDetail();
    const band = detail.overall;
    const week = (BANK_PATH.weeks || [])[pathState.currentWeek - 1];
    const phaseFallback = pathState.currentWeek <= 13 ? '基础夯实' : pathState.currentWeek <= 26 ? '技能突破'
      : pathState.currentWeek <= 39 ? '考试技巧' : '全真模考冲刺';
    const bandText = (v) => v === null ? '—' : v.toFixed(1);
    const recommendation = diagnosticRecommendation();
    mount.innerHTML = `<div class="panel-heading"><div><span class="eyebrow">52-WEEK BAND 7.5 SYSTEM</span><h3>一年冲刺总览</h3></div><button class="text-button" data-go-bank>进入 52 周题库 →</button></div>
      <div class="year-overview-grid">
        <article><span>当前周</span><strong>W${pathState.currentWeek} / 52</strong><small>${esc(week ? week.phase : phaseFallback)}${pathAnchor() ? ' · 按日期锚点自动进周' : ''}</small></article>
        <article><span>完整题库</span><strong>${counts.total.toLocaleString()} 项</strong><small>听 ${counts.listening} · 读 ${counts.reading} · 写 ${counts.writing} · 说 ${counts.speaking} · 基础 ${counts.foundation}</small></article>
        <article><span>累计作答</span><strong>${total} 题</strong><small>正确率 ${accuracy === null ? '暂无' : accuracy + '%'}</small></article>
        <article><span>预计 Band（滚动）</span><strong>${band === null ? '待诊断' : band.toFixed(1)}</strong><small>${band === null ? '完成四科诊断后估算（写/说不默认 6.5）' : `距离 7.5 还差 ${Math.max(0, 7.5 - band).toFixed(1)}`}<br>听 ${bandText(detail.listening.band)}（${esc(detail.listening.source)}）· 读 ${bandText(detail.reading.band)}（${esc(detail.reading.source)}）· 写 ${bandText(detail.writing.band)} · 说 ${bandText(detail.speaking.band)}</small></article>
      </div>
      ${milestoneHTML()}
      ${dailyQueueHTML()}
      ${recommendation ? `<p class="muted">${esc(recommendation.text)}</p>` : ''}
      <p class="muted">${esc(BANK_PATH.disclaimer || '52 周路径提供支持一年冲刺 Band 7.5 的训练量与顺序，不承诺任何人必达；实际进度取决于起点、投入、反馈质量与考试状态。')}</p>`;
    const btn = mount.querySelector('[data-go-bank]');
    if (btn) btn.addEventListener('click', () => showPage('bank'));
    bindDailyQueue(mount);
  }
  function renderDiagnostic() {
    const mount = $('#diagnostic-panel'); if (!mount) return;
    const d = pathState.diagnostic || {};
    const recommendation = diagnosticRecommendation();
    const anchor = pathAnchor();
    mount.innerHTML = `<div class="panel-heading"><div><span class="eyebrow">ENTRY DIAGNOSTIC</span><h3>入站诊断 · 决定起始阶段</h3></div><span class="focus-badge">听/读原始分 + 写/说自评</span></div>
      <p class="muted">先做一套听力与阅读（各 40 题），填原始分；写作/口语填自评 Band（口语可参考本站语法评价）。四项必须完整填写，空值不能保存。系统换算预计 Overall、给出最弱项推荐，并以保存日为日期锚点自动进周。</p>
      <div class="diagnostic-grid">
        <label>听力原始分 /40<input id="diag-listening" type="number" min="0" max="40" value="${esc(d.listeningRaw ?? '')}"></label>
        <label>阅读原始分 /40<input id="diag-reading" type="number" min="0" max="40" value="${esc(d.readingRaw ?? '')}"></label>
        <label>写作自评 Band<input id="diag-writing" type="number" min="0" max="9" step="0.5" value="${esc(d.writingBand ?? '')}"></label>
        <label>口语自评 Band<input id="diag-speaking" type="number" min="0" max="9" step="0.5" value="${esc(d.speakingBand ?? '')}"></label>
        <label>口语语法分 /100（选填）<input id="diag-grammar" type="number" min="0" max="100" value="${esc(d.grammarScore ?? '')}"></label>
      </div>
      <div class="bank-actions"><button class="button button-dark" id="diag-save" type="button">保存诊断并定起始周</button><span id="diag-result" role="status">${hasDiagnostic() ? `预计 Overall ${estimatedBand().toFixed(1)}（滚动更新）· 建议从 W${d.startWeek || pathState.currentWeek} 开始 · 当前 W${pathState.currentWeek}${anchor ? ` · 锚点 ${anchor.date}（W${anchor.week}）自动进周` : ''}` : '尚未诊断'}</span></div>
      ${recommendation ? `<p class="milestone-note">${esc(recommendation.text)} <button type="button" class="text-button" data-diag-practice="${esc(recommendation.weakest)}">去练最弱项 →</button></p>` : ''}`;
    const practiceBtn = mount.querySelector('[data-diag-practice]');
    if (practiceBtn) practiceBtn.addEventListener('click', () => {
      skill = practiceBtn.dataset.diagPractice;
      $$('.skill-tab').forEach((x) => x.classList.toggle('selected', x.dataset.skill === skill));
      persist(); showPage('practice');
    });
    const save = $('#diag-save');
    if (save) save.addEventListener('click', () => {
      const rawValues = {
        listening: $('#diag-listening').value.trim(),
        reading: $('#diag-reading').value.trim(),
        writing: $('#diag-writing').value.trim(),
        speaking: $('#diag-speaking').value.trim(),
        grammar: $('#diag-grammar').value.trim()
      };
      const fail = (message) => { notify(message); const el = $('#diag-result'); if (el) el.textContent = message; };
      if (!rawValues.listening || !rawValues.reading || !rawValues.writing || !rawValues.speaking) {
        fail('四项诊断需完整填写：听力、阅读、写作、口语缺一不可（空值不能保存）'); return;
      }
      const listeningRaw = Number(rawValues.listening), readingRaw = Number(rawValues.reading);
      const writingBand = Number(rawValues.writing), speakingBand = Number(rawValues.speaking);
      const grammarScore = rawValues.grammar === '' ? null : Number(rawValues.grammar);
      if (![listeningRaw, readingRaw].every((v) => Number.isFinite(v) && v >= 0 && v <= 40)
        || ![writingBand, speakingBand].every((v) => Number.isFinite(v) && v >= 0 && v <= 9 && Number.isInteger(v * 2))
        || (grammarScore !== null && !(Number.isFinite(grammarScore) && grammarScore >= 0 && grammarScore <= 100))) {
        fail('请检查诊断分数范围：听/读 0–40，写/说 Band 0–9（0.5 步进），语法分 0–100'); return;
      }
      const listeningBand = rawToBand('listening', listeningRaw), readingBand = rawToBand('reading', readingRaw);
      const overall = calculateOverall([listeningBand, readingBand, writingBand, speakingBand]).rounded;
      const startWeek = overall < 5 ? 1 : overall < 5.5 ? 5 : overall < 6 ? 14 : overall < 6.5 ? 27 : overall < 7 ? 40 : 46;
      pathState.diagnostic = { listeningRaw, readingRaw, listeningBand, readingBand, writingBand, speakingBand, grammarScore, overall, startWeek, at: new Date().toISOString() };
      pathState.currentWeek = startWeek;
      setPathAnchor(startWeek);
      persist(); renderDiagnostic(); renderPath(); renderYearOverview();
      const rec = diagnosticRecommendation();
      notify(`诊断完成：预计 Overall ${overall.toFixed(1)}，建议从 W${startWeek} 开始${rec ? `；最弱项优先练` : ''}`);
    });
  }
  function renderPath() {
    const mount = $('#path-panel'); if (!mount) return;
    if (syncPathWeekFromAnchor()) persist();
    const weeks = BANK_PATH.weeks || [];
    const week = weeks[pathState.currentWeek - 1] || weeks[0];
    if (!week) { mount.innerHTML = '<p class="empty-state">52 周路径按需加载中…</p>'; return; }
    const doneCount = Object.keys(pathState.doneTasks || {}).length;
    const anchor = pathAnchor();
    mount.innerHTML = `<div class="panel-heading"><div><span class="eyebrow">52-WEEK PATH</span><h3>52 周成长路径</h3></div><label>当前周<select id="path-week-select">${weeks.map((w) => `<option value="${w.week}"${w.week === week.week ? ' selected' : ''}>W${w.week} · ${esc(w.phase)}</option>`).join('')}</select></label></div>
      <div class="phase-grid">${(BANK_PATH.phases || []).map((p) => `<article class="${week.phase === p.name ? 'current' : ''}"><strong>W${p.weeks[0]}–${p.weeks[1]} ${esc(p.name)}</strong><p>${esc(p.focus)}</p><small>${esc(p.band)}</small></article>`).join('')}</div>
      <p><b>${esc(week.title)}</b> · 本周约 ${week.weeklyMinutes} 分钟 · 已打卡 ${doneCount}/312 天${anchor ? ` · 日期锚点 ${esc(anchor.date)}（W${anchor.week}），每 7 天自动进一周` : ''}</p>
      <p class="muted">${esc(week.goal)}</p>
      ${week.milestone ? `<p class="milestone-note">★ ${esc(week.milestone)}</p>` : ''}
      <p class="muted">${esc(week.rescue)}</p>
      ${dailyQueueHTML()}
      <div class="path-days">${week.days.map((day) => `<article class="path-day ${pathState.doneTasks[day.id] ? 'done' : ''}">
        <label><input type="checkbox" data-path-done="${esc(day.id)}" ${pathState.doneTasks[day.id] ? 'checked' : ''}> Day ${day.day} · ${esc(day.title)}</label>
        <small>${day.minutes} 分钟 · 本日队列 ${day.refs.length} 项（全部可点）</small>
        <p>${esc(day.detail)}</p>
        <div class="path-refs">${day.refs.map((id) => `<button type="button" class="text-button" data-bank-open="${esc(id)}">${esc(id)}</button>`).join('')}</div>
      </article>`).join('')}</div>`;
    const select = $('#path-week-select');
    if (select) select.addEventListener('change', () => {
      pathState.currentWeek = Number(select.value) || 1;
      setPathAnchor(pathState.currentWeek);
      persist(); renderPath(); renderYearOverview();
    });
    $$('[data-path-done]', mount).forEach((box) => box.addEventListener('change', () => {
      if (box.checked) pathState.doneTasks[box.dataset.pathDone] = true; else delete pathState.doneTasks[box.dataset.pathDone];
      persist(); renderPath();
    }));
    $$('[data-bank-open]', mount).forEach((btn) => btn.addEventListener('click', () => openBankQuestion(btn.dataset.bankOpen)));
    bindDailyQueue(mount);
  }
  function populateBankFilters() {
    if (!BANK_CATALOG.length) return; // lazy bank not loaded yet
    const fill = (id, values) => {
      const el = $(id); if (!el || el.dataset.filled) return;
      const current = el.value;
      el.innerHTML = '<option value="all">全部</option>' + [...new Set(values.filter(Boolean))].sort().map((v) => `<option value="${esc(v)}">${esc(v)}</option>`).join('');
      el.value = Array.from(el.options || []).some((o) => o.value === current) ? current : 'all';
      el.dataset.filled = '1';
    };
    fill('#bank-set', BANK_CATALOG.map((q) => q.set ? `Set ${q.set}` : q.skill === 'writing' ? q.group : ''));
    fill('#bank-group', BANK_CATALOG.map((q) => q.group));
    fill('#bank-type', BANK_CATALOG.map((q) => q.type));
    fill('#bank-difficulty', BANK_CATALOG.map((q) => q.difficulty));
  }
  function masteryHTML() {
    const profile = weaknessProfile();
    if (!profile.hasSignal) return '<p class="muted">掌握度：完成至少 3 道同题型/话题题后，这里会给出薄弱项，并自动驱动今日队列组卷与话题词包。</p>';
    const skillName = (name) => SKILLS[name]?.name || name;
    const cards = profile.weakest.map((w) => {
      const label = w.dimension === 'type' ? typeLabel(w.name) : w.label;
      const topic = w.dimension === 'topic' ? w.name : '';
      return `<article><strong>${esc(skillName(w.skill))} · ${esc(label)}</strong>
        <span>${w.accuracy}% · ${w.correct}/${w.done}</span>
        <small>${w.dimension === 'type' ? '题型弱项：今日队列自动加练同题型新题。' : '话题弱项：今日队列加练同话题题，并可一键开话题词包。'}</small>
        <div class="mastery-actions">
          <button type="button" class="text-button" data-weak-drill="${esc(w.skill)}|${esc(w.dimension)}|${esc(w.name)}">加练弱项 →</button>
          ${topic && Core ? `<button type="button" class="text-button" data-topic-pack="${esc(Core.vocabTopicFor(topic))}">话题词包 →</button>` : ''}
        </div></article>`;
    }).join('');
    return `<h4>薄弱项推荐（按题型/话题正确率，已驱动今日队列）</h4><div class="mastery-grid">${cards}</div>`;
  }
  function bindMasteryActions(root) {
    $$('[data-weak-drill]', root).forEach((btn) => btn.addEventListener('click', () => {
      startDailyQueue(true);
    }));
    $$('[data-topic-pack]', root).forEach((btn) => btn.addEventListener('click', () => {
      const topic = btn.dataset.topicPack;
      showPage('vocab');
      const start = () => {
        if (window.IELTSVocab && typeof window.IELTSVocab.startTopic === 'function') {
          window.IELTSVocab.startTopic(topic, 22);
        }
      };
      if (window.IELTSVocab) start();
      else setTimeout(start, 600);
    }));
  }
  function renderBank() {
    if (!BANK_ALL_FILES.every(bankIsLoaded)) {
      const counts = bankCounts();
      const totalEl = $('#bank-total'); if (totalEl) totalEl.textContent = `共 ${counts.total.toLocaleString()} 项（按需加载中）`;
      const summary = $('#bank-summary');
      if (summary) summary.innerHTML = [['听力', counts.listening], ['阅读', counts.reading], ['写作', counts.writing], ['口语', counts.speaking], ['基础训练', counts.foundation]]
        .map(([name, n]) => `<article><span>${name}</span><strong>${n.toLocaleString()}</strong></article>`).join('');
      const list = $('#bank-list'); if (list) list.innerHTML = '<p class="empty-state">题库按需加载中…</p>';
      const bankPage = $('#page-bank');
      if (bankPage && bankPage.classList && typeof bankPage.classList.contains === 'function' && bankPage.classList.contains('active')) {
        ensureAllBank().then(() => { renderPath(); renderBank(); })
          .catch(err => notify(`题库加载失败：${err.message}，请刷新重试`));
      }
      return;
    }
    populateBankFilters();
    const counts = bankCounts();
    const totalEl = $('#bank-total'); if (totalEl) totalEl.textContent = `共 ${counts.total.toLocaleString()} 项`;
    const summary = $('#bank-summary');
    if (summary) summary.innerHTML = [['听力', counts.listening], ['阅读', counts.reading], ['写作', counts.writing], ['口语', counts.speaking], ['基础训练', counts.foundation]]
      .map(([name, n]) => `<article><span>${name}</span><strong>${n.toLocaleString()}</strong></article>`).join('');
    const mastery = $('#mastery-panel'); if (mastery) { mastery.innerHTML = masteryHTML(); bindMasteryActions(mastery); }
    const skillFilter = $('#bank-skill')?.value || 'all';
    const setFilter = $('#bank-set')?.value || 'all';
    const groupFilter = $('#bank-group')?.value || 'all';
    const typeFilter = $('#bank-type')?.value || 'all';
    const difficultyFilter = $('#bank-difficulty')?.value || 'all';
    const topicFilter = ($('#bank-topic')?.value || '').trim().toLowerCase();
    const weekFilter = Number($('#bank-week')?.value || 0);
    const statusFilter = $('#bank-status')?.value || 'all';
    const query = ($('#bank-query')?.value || '').trim().toLowerCase();
    const latest = latestAttemptByQuestion();
    const filtered = BANK_CATALOG.filter((q) => {
      if (skillFilter !== 'all' && q.skill !== skillFilter) return false;
      if (setFilter !== 'all' && (q.set ? `Set ${q.set}` : q.group) !== setFilter) return false;
      if (groupFilter !== 'all' && q.group !== groupFilter) return false;
      if (typeFilter !== 'all' && q.type !== typeFilter) return false;
      if (difficultyFilter !== 'all' && q.difficulty !== difficultyFilter) return false;
      if (topicFilter && !String(q.topic || '').toLowerCase().includes(topicFilter)) return false;
      if (weekFilter && Number(q.week) !== weekFilter) return false;
      if (statusFilter !== 'all' && questionStatus(q, latest) !== statusFilter) return false;
      if (query && !`${q.id} ${q.title || ''} ${q.topic || ''} ${q.question || ''}`.toLowerCase().includes(query)) return false;
      return true;
    });
    const resultCount = $('#bank-result-count');
    if (resultCount) resultCount.textContent = `筛选结果 ${filtered.length.toLocaleString()} 项${filtered.length > 120 ? '（先显示前 120 项）' : ''}`;
    const list = $('#bank-list'); if (!list) return;
    const statusName = { todo: '未做', done: '已做', correct: '答对', wrong: '错题' };
    list.innerHTML = filtered.slice(0, 120).map((q) => {
      const status = questionStatus(q, latest);
      return `<article class="bank-item"><div><b>${esc(q.id)} · ${esc(q.title || q.question || '')}</b>
        <p>${esc(SKILLS[q.skill]?.name || q.skill)} · ${esc(q.set ? `Set ${q.set} · ` : '')}${esc(q.group || '')} · ${esc(q.type || '')} · ${esc(q.difficulty || '')} · ${esc(q.topic || '')}${q.week ? ` · 建议 W${q.week}` : ''}</p></div>
        <span class="bank-status status-${status}">${statusName[status]}</span>
        <button type="button" class="button button-outline" data-bank-open="${esc(q.id)}">进入题目</button></article>`;
    }).join('') || '<p class="empty-state">没有符合筛选条件的题目。</p>';
    $$('[data-bank-open]', list).forEach((btn) => btn.addEventListener('click', () => openBankQuestion(btn.dataset.bankOpen)));
  }
  function openBankQuestion(id) {
    const q = BANK_BY_ID.get(id);
    if (!q) {
      if (!BANK_ALL_FILES.every(bankIsLoaded)) {
        ensureAllBank().then(() => openBankQuestion(id))
          .catch(err => notify(`题库加载失败：${err.message}，请刷新重试`));
        return;
      }
      notify(`题库中找不到 ${id}`); return;
    }
    if (q.skill === 'writing') {
      skill = 'writing';
      writingTrack = q.key === 'general1' ? 'general' : 'academic';
      writingView = q.key;
    } else if (q.skill === 'listening' || q.skill === 'reading') {
      skill = q.skill;
      if (skill === 'listening') listenView = 'quick';
      const bankList = skill === 'listening' ? bankListeningQuestions : bankReadingQuestions;
      indexes[skill] = LEGACY_COUNTS[skill] + bankList.findIndex((x) => x.id === id);
      if (!pathState.setSession || pathState.setSession.skill !== skill || pathState.setSession.set !== q.set) {
        pathState.setSession = { skill, set: q.set, results: {}, startedAt: new Date().toISOString() };
      }
    } else {
      skill = q.skill;
      indexes[skill] = QUESTIONS[skill].findIndex((x) => x.id === id);
    }
    $$('.skill-tab').forEach((x) => x.classList.toggle('selected', x.dataset.skill === skill));
    persist(); showPage('practice'); renderQuestion();
  }
  function startSet(skillName) {
    if (!skillBankLoaded(skillName)) {
      ensureSkillBank(skillName).then(() => startSet(skillName))
        .catch(err => notify(`题库加载失败：${err.message}，请刷新重试`));
      return;
    }
    const setValue = $('#bank-set')?.value || '';
    const set = Number(String(setValue).replace(/\D/g, '')) || 1;
    const first = (skillName === 'listening' ? bankListeningQuestions : bankReadingQuestions).find((q) => q.set === set && q.number === 1);
    if (!first) { notify('该套题暂不可用'); return; }
    pathState.setSession = { skill: skillName, set, results: {}, startedAt: new Date().toISOString() };
    persist(); openBankQuestion(first.id);
    notify(`已开始${skillName === 'listening' ? '听力' : '阅读'} Set ${set} 完整套题（40 题）`);
  }
  function setSummaryText(skillName, set, results) {
    const values = Object.values(results || {});
    const correct = values.filter(Boolean).length;
    const band = rawToBand(skillName, correct);
    return `本套汇总：${skillName === 'listening' ? '听力' : '阅读'} Set ${set} 已答 ${values.length}/40，答对 ${correct}/40，正确率 ${values.length ? Math.round(correct / values.length * 100) : 0}%，原始分 ${correct} 对应 Band 约 ${band.toFixed(1)}。`;
  }
  function nextQuestion() {
    if (questionNeedsBank()) { loadSkillBankInBackground(); return; }
    const q = QUESTIONS[skill][indexes[skill] % QUESTIONS[skill].length];
    if (q && q.id && advanceDailyQueue(q.id)) return;
    if (skill === 'writing') {
      const defs = writingDefinitions();
      const current = currentKeyForView();
      writingView = defs[(defs.indexOf(current) + 1) % defs.length];
      persist(); renderQuestion(); return;
    }
    if ((skill === 'listening' || skill === 'reading') && q && q.set && q.number) {
      if (q.number >= 40) {
        const results = pathState.setSession?.results || {};
        $('#feedback').innerHTML = `<b>${esc(setSummaryText(skill, q.set, results))}</b><br><span class="next-hint">可回 52 周题库开始下一套，或重做错题队列。</span>`;
        $('#feedback').className = 'feedback good';
        notify(setSummaryText(skill, q.set, results));
        return;
      }
      const bankList = skill === 'listening' ? bankListeningQuestions : bankReadingQuestions;
      const next = bankList.find((x) => x.set === q.set && x.number === q.number + 1);
      if (next) { openBankQuestion(next.id); return; }
    }
    const last = indexes[skill] % QUESTIONS[skill].length === QUESTIONS[skill].length - 1;
    indexes[skill] = (indexes[skill] + 1) % QUESTIONS[skill].length;
    persist(); renderQuestion();
    if (last) notify('本组题目做完啦，已回到第一题，可再练一轮');
  }

  /* v0.1.7 audio: reliable TTS unlock + recording-first speaking (@Sam) */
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
        u.rate=(opts&&opts.rate)||ttsRate;u.volume=1;u.pitch=1;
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
  function renderListeningTypes(){const tools=$('#audio-tools'),item=LISTENING_TYPES[listenType];tools.innerHTML=`<div class="listening-type-workbench"><div class="quick-listen-head"><label>练习模式<select id="listen-mode-select"><option value="quick">应用内原创快速练习</option><option value="types" selected>原创结构化题型</option><option value="cambridge">自有 Cambridge IELTS 音频伴练</option></select></label><label>题型<select id="listen-type-select">${Object.entries(LISTENING_TYPES).map(([key,value])=>`<option value="${key}">${value.title}</option>`).join('')}</select></label></div><p class="original-content-note">剑桥雅思风格原创练习，非真题：只参考考试结构与题型，题目全部原创。先点播放听，再作答；脚本默认折叠。</p>${ttsControlsHTML()}<article class="listen-type-prompt"><p class="question-meta">${esc(item.meta||'')} · 剑桥雅思风格原创练习，非真题</p><h4>${esc(item.title)}</h4><b>${esc(item.question)}</b>${item.options?`<div class="listen-type-options">${item.options.map((option,i)=>`<label><input type="radio" name="listen-type-answer" value="${esc(option)}"> ${String.fromCharCode(65+i)}. ${esc(option)}</label>`).join('')}</div>`:`<input id="listen-type-free" class="short-answer" placeholder="输入答案" aria-label="听力题答案">`}<button type="button" id="listen-type-check" class="button button-dark">核对答案</button><p id="listen-type-feedback" class="band-score-result" aria-live="polite">先作答后查看解释。</p><button type="button" id="listen-type-miss" class="text-button">加入错题复盘</button><button type="button" id="listen-type-next" class="text-button">下一道原创题 →</button></article></div>`;$('#listen-mode-select').value='types';$('#listen-type-select').value=listenType;$('#listen-mode-select').addEventListener('change',event=>{listenView=event.target.value;persist();renderQuestion()});$('#listen-type-select').addEventListener('change',event=>{listenType=event.target.value;persist();renderListeningTypes();startPracticeTimer('listening-type',LISTENING_TYPES[listenType].title)});wireTTS(()=>item.text,item.text);$('#listen-type-check').addEventListener('click',event=>{const checkBtn=event.currentTarget||$('#listen-type-check');if(checkBtn.dataset.checked==='1'){notify('本题已核对，未重复计数；点下一道继续');return}const given=item.options?$('input[name="listen-type-answer"]:checked')?.value:$('#listen-type-free').value.trim();if(!given){notify('先提交一个答案');return}const correct=String(given).trim().toLowerCase()===item.answer.toLowerCase()||(!item.options&&String(given).trim().toLowerCase().includes('glove'));const feedback=$('#listen-type-feedback');feedback.innerHTML=`<b>${correct?'✓ 答对了':'✗ 答错了'}</b> · 正确答案：<b>${esc(item.answer)}</b><br><span class="approach"><b>精听练习：</b>${esc(String(item.approach||'逐句听辨限定词，再对照脚本核对证据句。').replace(/^精听练习：/,''))}</span><br>${esc(item.explain)}<br><span class="next-hint">点「下一道原创题 →」继续。</span>`;{const nb=$('#listen-type-next');if(nb)nb.classList.add('next-ready');}feedback.dataset.correct=correct?'true':'false';checkBtn.dataset.checked='1';checkBtn.disabled=true;checkBtn.textContent='已核对';recordAttempt('listening','listening-type',item.title,correct?1:0,1);if(!correct)recordMissed({title:item.title,explain:item.explain,answer:item.answer},'答案未匹配；复习关键词和限定条件。',{skill:'listening',myAnswer:String(given),correctAnswer:item.answer,redo:{skill:'listening',listenView:'types',listenType}});const missBtn=$('#listen-type-miss');if(missBtn){missBtn.dataset.added='1';missBtn.disabled=true;missBtn.textContent='已加入错题复盘'}});$('#listen-type-miss').addEventListener('click',event=>{const missBtn=event.currentTarget||$('#listen-type-miss');if(missBtn.dataset.added==='1'){notify('已加入错题复盘，未重复计数');return}missBtn.dataset.added='1';missBtn.disabled=true;missBtn.textContent='已加入错题复盘';recordMissed({title:item.title,explain:item.explain,answer:item.answer},'手动标记为需复习。',{skill:'listening',correctAnswer:item.answer,redo:{skill:'listening',listenView:'types',listenType}})});$('#listen-type-next').addEventListener('click',()=>{const keys=Object.keys(LISTENING_TYPES);listenType=keys[(keys.indexOf(listenType)+1)%keys.length];persist();renderListeningTypes();startPracticeTimer('listening-type',LISTENING_TYPES[listenType].title)})}
  function cambridgeFingerprint(book,test,section,answers,key){
    return JSON.stringify([book||'',test||'',section||'full',answers||[],key||'']);
  }
  function saveCambridgeInputs(){
    const answers=Array.from({length:40},(_,i)=>$(`[data-listen-answer="${i+1}"]`)?.value||'');
    const book=$('#cambridge-book')?.value||'',test=$('#cambridge-test')?.value||'';
    const section=$('#cambridge-section')?.value||'full',key=$('#cambridge-key')?.value||'';
    const checkedFingerprint=cambridgeState&&cambridgeState.checkedFingerprint;
    const changed=checkedFingerprint&&cambridgeFingerprint(book,test,section,answers,key)!==checkedFingerprint;
    cambridgeState={...cambridgeState,book,test,section,answers,key,
      result:changed?'答案或来源已更改，请重新核对。':((cambridgeState&&cambridgeState.result)||'尚未核对答案')};
    if(changed){const resultEl=$('#listen-result');if(resultEl)resultEl.textContent=cambridgeState.result;}
    persist();
  }
  function markCambridgeDirty(){saveCambridgeInputs()}
  function checkListeningKey(){
    const key=$('#cambridge-key').value.trim().split(/[,;\n]+/).map(answer=>answer.trim()).filter(Boolean);
    const section=$('#cambridge-section').value;
    const start=section==='full'?1:(Number(section)-1)*10+1;
    const count=section==='full'?40:10;
    if(key.length!==count){notify(`请按题号输入 ${count} 个答案`);return}
    const normalize=v=>String(v||'').trim().toLowerCase().replace(/\s+/g,' ');
    const givenAnswers=Array.from({length:count},(_,i)=>($(`[data-listen-answer="${start+i}"]`)?.value||'').trim());
    const attempted=givenAnswers.filter(Boolean).length;
    if(!attempted){notify(`先作答再核对：${count} 空不计分，也不生成错题`);return}
    let correct=0;const comparisons=[],wrongNumbers=[],blankNumbers=[];
    for(let i=0;i<count;i++){
      const number=start+i,given=givenAnswers[i],expected=key[i].trim();
      if(!given)blankNumbers.push(number);
      else if(normalize(given)===normalize(expected))correct++;
      else wrongNumbers.push(number);
      comparisons.push(`${number}:${given||'—'}/${expected}`);
    }
    const result=`已作答 ${attempted}/${count}；匹配 ${correct}/${count}${blankNumbers.length?`；未作答 ${blankNumbers.length} 题（题号 ${blankNumbers.join('、')}，不单独生成错题）`:''}。仅为你输入的答案 key 比较，原书/题目与音频未校验，也不据此估算 band。`;
    const book=$('#cambridge-book')?.value||'',test=$('#cambridge-test')?.value||'';
    const allAnswers=Array.from({length:40},(_,i)=>$(`[data-listen-answer="${i+1}"]`)?.value||'');
    const fingerprint=cambridgeFingerprint(book,test,section,allAnswers,$('#cambridge-key').value||'');
    const alreadyChecked=cambridgeState.checkedFingerprint===fingerprint
      ||(cambridgeState.result===result&&JSON.stringify(cambridgeState.review||[])===JSON.stringify(comparisons));
    $('#listen-result').textContent=result;
    if(alreadyChecked){notify('已核对过，未重复计数；改答案或来源后可重新核对');return}
    saveCambridgeInputs();
    cambridgeState.result=result;cambridgeState.review=comparisons;cambridgeState.checkedFingerprint=fingerprint;persist();
    if(wrongNumbers.length){
      const label=`Cambridge ${book} ${test}`.trim();
      recordMissed(
        {title:`${label} ${section==='full'?'完整套题':`Section ${section}`} 核对错题（${wrongNumbers.length} 题）`.trim(),
         explain:`错题题号：${wrongNumbers.join('、')}。对照原书答案 key 逐题复核。${blankNumbers.length?`未作答题号：${blankNumbers.join('、')}（未单独生成错题）。`:''}`,
         answer:wrongNumbers.map(n=>`${n}:${key[n-start]}`).join('；')},
        'Cambridge 答题卡核对错误（聚合为一条错题）。',
        {skill:'listening',id:`cambridge-${book}-${test}-${section}-aggregate`,
         myAnswer:wrongNumbers.map(n=>`${n}:${givenAnswers[n-start]}`).join('；'),
         correctAnswer:wrongNumbers.map(n=>`${n}:${key[n-start]}`).join('；'),
         redo:{skill:'listening',listenView:'cambridge'}});
    }
    recordAttempt('listening','cambridge',`Cambridge 答题卡 ${book} ${test}`.trim(),correct,count);
  }
  let listenCountdown=null,listenSeconds=1800;function startListeningTimer(){startPracticeTimer('cambridge','Cambridge 伴练');if(listenCountdown)clearInterval(listenCountdown);listenSeconds=1800;const display=$('#listen-timer-display'),button=$('#listen-timer-start');button.disabled=true;const tick=()=>{const m=Math.floor(listenSeconds/60),sec=listenSeconds%60;display.textContent=`剩余时间 ${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')} · 按原书音频完成练习。`;if(listenSeconds<=0){clearInterval(listenCountdown);listenCountdown=null;button.disabled=false;display.textContent='计时结束。若做纸笔练习，可根据考务说明另行安排誊写时间。';return}listenSeconds--};tick();listenCountdown=setInterval(tick,1000)}function resetListeningTimer(){if(listenCountdown)clearInterval(listenCountdown);listenCountdown=null;listenSeconds=1800;const display=$('#listen-timer-display'),button=$('#listen-timer-start');if(display)display.textContent='完整听力练习建议约 30 分钟；播放原书配套音频并自行控制进度。';if(button)button.disabled=false}
  function writingDefinitions(){const keys=Object.keys(WRITING_TASKS);const taskOf=key=>WRITING_TASKS[key].task||(key.startsWith('task2')?2:1);return keys.filter(key=>taskOf(key)===2||(writingTrack==='general'?key==='general1':key!=='general1'))}
  function renderWritingMode(){if(writingTimer){clearInterval(writingTimer);writingTimer=null}const panel=$('#writing-tools'),defs=writingDefinitions(),current=WRITING_TASKS[currentKeyForView()]||WRITING_TASKS.task2;const saved=writingDrafts;panel.hidden=false;{const qm=$('#question-meta');if(qm)qm.textContent=(writingView==='full'?'Writing Task 1+2 · 完整模拟':(current.meta||current.title))+' · 剑桥雅思风格原创练习，非真题';}panel.innerHTML=`<div class="writing-workbench"><div class="writing-workbench-head"><div><span class="eyebrow">IELTS WRITING WORKBENCH</span><h4>计时写作 · 草稿本</h4></div><label>考试类型<select id="writing-track"><option value="academic">Academic</option><option value="general">General Training</option></select></label></div><div class="writing-mode-tabs"><button type="button" data-writing-view="task1">Task 1</button><button type="button" data-writing-view="task2">Task 2</button><button type="button" data-writing-view="full">完整 60 分钟</button></div><div class="writing-task-picker" id="writing-task-picker">${defs.filter(key=>['academic1','academicBar','academicPie','academicProcess','academicMap','general1','task2','task2Discussion','task2Advantages','task2Problem'].includes(key)).map(key=>`<button type="button" class="${writingView===key?'active':''}" data-writing-task="${key}">${WRITING_TASKS[key].label}</button>`).join('')}</div><label class="writing-task-select-label">全部写作任务（104）<select id="writing-task-select">${defs.map(key=>`<option value="${key}">${esc(WRITING_TASKS[key].id||key)} · ${esc(WRITING_TASKS[key].label||WRITING_TASKS[key].title||key)}</option>`).join('')}</select></label><div class="writing-guidance"><b>${writingView==='full'?'完整写作模拟：60 分钟':(current.key==='general1'?'General Training Task 1':current.title)+` · 建议 ${current.minutes} 分钟`}</b><p>${writingView==='full'?'按 Academic：Task 1 建议约 20 分钟，Task 2 建议约 40 分钟。Task 2 对 Writing 成绩权重更高；两个任务都要完成。':`最低字数参考：${current.minWords} 词。计时与字数是练习工具，不自动打分。`}</p><div class="writing-prompt" id="writing-prompt"></div></div><div class="writing-timer-bar"><span id="writing-timer-display">${writingView==='full'?'60:00':`${String(current.minutes).padStart(2,'0')}:00`} · 尚未开始</span><button type="button" class="button button-dark" id="writing-start">开始计时</button><button type="button" class="button button-outline" id="writing-stop">暂停</button><button type="button" class="text-button" id="writing-reset">重置</button></div>${writingView==='full'?['academic1','task2'].map(key=>renderWritingEditor(key,saved)).join(''):renderWritingEditor(currentKeyForView(),saved)}<div class="writing-selfcheck" id="writing-selfcheck"></div><p class="writing-feedback-limit">这里只做字数统计、草稿本地保存和自检提醒；不提供 AI 批改或官方 band 分数。建议依据 <a href="https://ielts.org/cdn/Guides/ielts-writing-band-descriptors.pdf" target="_blank" rel="noopener noreferrer">官方 Writing Band Descriptors</a> 或请老师/有经验的导师反馈。优先用自有 Cambridge IELTS 书中试题，本项目示例任务均为原创，不复制版权题目或答案。</p><div class="writing-save-row"><span id="writing-save-status" role="status">草稿自动保存到当前浏览器</span><button type="button" class="button button-outline" id="writing-export">导出草稿 .txt</button></div></div>`;
    $('#writing-track').value=writingTrack;$('#writing-track').addEventListener('change',event=>{writingTrack=event.target.value;writingView='task1';persist();renderQuestion()});$$('[data-writing-view]').forEach(button=>button.addEventListener('click',()=>{const v=button.dataset.writingView;if(v==='task1'){writingView=writingTrack==='general'?'general1':'academic1'}else if(v==='task2')writingView='task2';else writingView='full';persist();renderQuestion()}));$$('[data-writing-task]').forEach(button=>button.addEventListener('click',()=>{writingView=button.dataset.writingTask;persist();renderQuestion()}));{const sel=$('#writing-task-select');if(sel){sel.value=currentKeyForView();sel.addEventListener('change',()=>{writingView=sel.value;persist();renderQuestion()});}}$('#writing-prompt').textContent=writingView==='full'?`Task 1\n${WRITING_TASKS.academic1.prompt}\n\nTask 2\n${WRITING_TASKS.task2.prompt}`:`${current.prompt}\n\n提纲：${[].concat(current.outline||[]).join(' → ')}\n关键表达：${[].concat(current.expressions||[]).join('；')}\n评分要点：${current.scoring?Object.entries(current.scoring).map(([k,v])=>`${k} ${v}`).join('；'):[].concat(current.scoringPoints||[]).join('；')}`;wireWritingEditors();wireWritingTimer(writingView==='full'?60:(current.minutes));renderWritingChecks(writingView==='full'?['academic1','task2']:[currentKeyForView()]);$('#writing-export').addEventListener('click',exportWritingDrafts)}
  function currentKeyForView(){if(writingView==='task1')return writingTrack==='general'?'general1':'academic1';return WRITING_TASKS[writingView]?writingView:'task2'}
  function renderWritingEditor(key,saved){const task=WRITING_TASKS[key];const text=saved[key]||'';const words=(text.match(/\b[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*\b/gu)||[]).length;return `<section class="writing-editor-block"><label for="essay-${key}"><b>${key==='general1'?'General Training Task 1':task.title}</b><span id="word-count-${key}">${words}/${task.minWords} 词</span></label><textarea id="essay-${key}" data-writing-draft="${key}" rows="12" placeholder="在此写作；草稿会自动保存在本浏览器…">${esc(text)}</textarea><p class="writing-word-hint">${words>=task.minWords?'已达到最低字数参考。':`还差 ${task.minWords-words} 词达到最低字数参考。`} 写作请使用完整段落，避免 bullet points。</p></section>`}
  function wireWritingEditors(){$$('[data-writing-draft]').forEach(textarea=>textarea.addEventListener('input',()=>{const key=textarea.dataset.writingDraft;writingDrafts[key]=textarea.value;persist();const count=(textarea.value.match(/\b[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*\b/gu)||[]).length;const minimum=WRITING_TASKS[key].minWords;const badge=$(`#word-count-${key}`);if(badge)badge.textContent=`${count}/${minimum} 词`;const hint=textarea.parentElement.querySelector('.writing-word-hint');if(hint)hint.textContent=count>=minimum?'已达到最低字数参考。':'还差 '+(minimum-count)+' 词达到最低字数参考。';$('#writing-save-status').textContent='已自动保存 · '+new Date().toLocaleTimeString('zh-CN');}));}
  function renderWritingChecks(keys){const container=$('#writing-selfcheck');container.innerHTML='<p class="approach"><b>解题思路：</b>先审题圈关键词与任务要求，再列提纲（立场/趋势→理由→例子），写完按下面清单自检：回应题目、连贯衔接、词汇与句式多样、语法准确。</p>'+keys.map(key=>`<fieldset><legend>${WRITING_TASKS[key].title} · 自检（不计分）</legend>${(WRITING_TASKS[key].checks||[]).map((item,i)=>`<label><input type="checkbox" data-writing-check="${key}-${i}"> ${item}</label>`).join('')}</fieldset>`).join('')}
  function wireWritingTimer(minutes){if(writingTimer)clearInterval(writingTimer);let remaining=minutes*60;const display=$('#writing-timer-display');const start=$('#writing-start'),stop=$('#writing-stop'),reset=$('#writing-reset');const update=()=>{display.textContent=`${String(Math.floor(remaining/60)).padStart(2,'0')}:${String(remaining%60).padStart(2,'0')} · ${remaining===0?'时间到':'计时中'}`;if(remaining===0){clearInterval(writingTimer);writingTimer=null;start.disabled=false;notify('写作练习时间到；请保存或检查草稿。')}};const pause=()=>{if(writingTimer){clearInterval(writingTimer);writingTimer=null;start.disabled=false;display.textContent=`${String(Math.floor(remaining/60)).padStart(2,'0')}:${String(remaining%60).padStart(2,'0')} · 已暂停`}};start.disabled=false;display.textContent=`${String(minutes).padStart(2,'0')}:00 · 尚未开始`;start.addEventListener('click',()=>{if(writingTimer)return;startPracticeTimer('writing',writingView);start.disabled=true;display.textContent='计时中…';writingTimer=setInterval(()=>{remaining=Math.max(0,remaining-1);update()},1000)});stop.addEventListener('click',pause);reset.addEventListener('click',()=>{pause();remaining=minutes*60;display.textContent=`${String(minutes).padStart(2,'0')}:00 · 已重置`;start.disabled=false})}
  function exportWritingDrafts(){const saved=writingDrafts;const text=Object.entries(saved).map(([key,value])=>`## ${WRITING_TASKS[key]?.title||key}\n${value}`).join('\n\n');const blob=new Blob([text],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='ielts-writing-drafts.txt';document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);notify('写作草稿已导出')}
  function renderQuestion(){
    if(questionNeedsBank()||!QUESTIONS[skill]||!QUESTIONS[skill].length){
      bankPlaceholderShown=true;
      $('#practice-kicker').textContent=`${skill.toUpperCase()} · PRACTICE`;
      $('#question-count').textContent='题库按需加载中';
      $('#question-title').textContent='正在加载本题库…';
      const qm=$('#question-meta');if(qm)qm.textContent='首屏不预载题库，进入练习后按需加载。';
      $('#audio-tools').innerHTML='';
      const wt=$('#writing-tools');wt.hidden=true;wt.innerHTML='';
      const st=$('#speaking-tools');st.hidden=true;st.innerHTML='';
      $('#question-content').textContent='';
      $('#answer-area').innerHTML='';
      $('#feedback').textContent='';$('#feedback').className='feedback';
      $('#check-answer').hidden=true;$('#next-question').hidden=true;
      return;
    }
    bankPlaceholderShown=false;
    startPracticeTimer(skill==='listening'?listenView:skill,QUESTIONS[skill][indexes[skill]%QUESTIONS[skill].length].title);if(skill!=='writing'&&writingTimer){clearInterval(writingTimer);writingTimer=null}if(skill!=='listening'&&listenCountdown){clearInterval(listenCountdown);listenCountdown=null}const list=QUESTIONS[skill],q=list[indexes[skill]%list.length];answered=false;stopTTS(true);cleanupSpeech();{const nx=$('#next-question');if(nx){nx.textContent='下一道 →';nx.classList.remove('next-ready');}}$('#practice-kicker').textContent=`${skill.toUpperCase()} · PRACTICE`;$('#question-count').textContent=(q.set&&q.number)?`${skill==='listening'?'听力':'阅读'} Set ${q.set} · 第 ${q.number}/40 题`:`练习 ${indexes[skill]%list.length+1} / ${list.length}`;$('#question-title').textContent=q.title;{const qm=$('#question-meta');if(qm)qm.textContent=[q.id,q.meta,q.topic,q.difficulty,q.week?`建议 W${q.week}`:''].filter(Boolean).join(' · ')+' · 剑桥雅思风格原创练习，非真题';}const tools=$('#audio-tools');tools.innerHTML='';const writingTools=$('#writing-tools');writingTools.hidden=true;writingTools.innerHTML='';$('#check-answer').hidden=false;$('#next-question').hidden=false;const speakingTools=$('#speaking-tools');speakingTools.innerHTML='';speakingTools.hidden=true;if(skill==='speaking'){ $('#question-content').textContent=q.text;speakingTools.hidden=false;speakingTools.innerHTML='<div class="speech-controls"><button class="button button-dark" id="speech-start" type="button">● 开始录音</button><button class="button button-outline" id="speech-stop" type="button" disabled>停止并回放</button><span class="speech-timer" id="speech-timer">00:00</span><span class="speech-status" id="speech-status" role="status">点「开始录音」后允许麦克风权限；录音只在本机回放，不上传、不落库。</span></div><audio id="speech-playback" class="speech-playback" controls hidden></audio><div class="speech-transcribe-row"><button class="button button-outline" id="speech-transcribe" type="button">本地 AI 转写（Whisper）</button><span class="speech-status" id="speech-transcribe-status" role="status">录音后点此在本机转写并评价语法；首次需下载模型约 40MB，录音不上传。</span></div><p class="speech-privacy">优先录音+回放自听；浏览器支持语音识别时同步转写（iPhone Safari 可能不支持识别），也可用本地 AI 转写（端侧 Whisper，模型只在点击后加载）。录音不上传、默认不保存，刷新即消失。</p><label class="field-label" for="speech-transcript">识别转写（可编辑，也可直接粘贴文字）</label><textarea id="speech-transcript" rows="5" placeholder="录音时识别文本会显示在这里（若支持）；也可粘贴自己的回答获取提示。"></textarea><div class="speech-feedback" id="speech-feedback" aria-live="polite"></div>';$('#speech-start').addEventListener('click',()=>startSpeechPractice());$('#speech-stop').addEventListener('click',()=>stopSpeechPractice());$('#speech-transcribe').addEventListener('click',()=>transcribeLocally());$('#speech-transcript').addEventListener('input',()=>{const feedback=analyseSpeaking($('#speech-transcript').value);$('#speech-feedback').innerHTML=feedback.html});$('#speech-feedback').addEventListener('click',event=>{if(event.target&&event.target.id==='speech-save-review'){const r=analyseSpeaking($('#speech-transcript').value);addReview({id:`speech-${Date.now()}`,title:'口语 · 语法评价复盘',questionTitle:q.title,skill:'speaking',note:`语法分 ${r.grammarScore}/100，${r.corrections.length} 处纠错：${r.corrections.map(c=>c.category).join('、')||'无'}`,reason:`语法分 ${r.grammarScore}/100，Band 参考 ${r.band.toFixed(1)}–${Math.min(8,r.band+0.5).toFixed(1)}`,myAnswer:$('#speech-transcript').value.slice(0,300),correctAnswer:r.correctedText.slice(0,300)});recordAttempt('speaking','grammar-review',q.title,r.corrections.length?0:1,1);}})}else if(skill==='listening'){if(listenView==='cambridge'){renderListeningCompanion()}else if(listenView==='types'){renderListeningTypes()}else{tools.innerHTML=`<div class="quick-listen-head"><label>练习模式<select id="listen-mode-select"><option value="quick" selected>应用内原创快速练习</option><option value="types">原创结构化题型</option><option value="cambridge">自有 Cambridge IELTS 音频伴练</option></select></label><span class="audio-note">剑桥雅思风格原创练习，非真题 · 语音合成朗读原创脚本</span></div>${ttsControlsHTML()}`;$('#listen-mode-select').value='quick';$('#listen-mode-select').addEventListener('change',event=>{listenView=event.target.value;persist();renderQuestion()});wireTTS(()=>q.audio||q.script||'',(q.text||'').replace(/^听力脚本（先尝试作答，再展开核对）\n/,''));}}else if(skill==='writing'){renderWritingMode()}else $('#question-content').textContent=q.text;$('#feedback').className='feedback';$('#feedback').textContent='';const area=$('#answer-area');if(skill==='writing'){area.innerHTML='';$('#check-answer').hidden=true;$('#next-question').hidden=false;$('#next-question').textContent='下一写作任务 →'}else if(q.choices){area.innerHTML=`<div class="question-prompt">${esc(q.question)}</div><div class="choice-list">${q.choices.map(choice=>`<label class="choice"><input type="${q.multiple?'checkbox':'radio'}" name="answer" value="${esc(choice)}"><span>${esc(choice)}</span></label>`).join('')}</div>`}else if(q.type!=='speaking')area.innerHTML=`<div class="question-prompt">${esc(q.question)}</div><textarea class="short-answer" id="free-response" rows="4" placeholder="在这里写下你的想法…"></textarea>`;if(skill==='listening'&&listenView==='cambridge'){area.innerHTML='';$('#check-answer').hidden=true;$('#next-question').hidden=true}else $('#check-answer').textContent=q.answer?'检查答案 →':'查看自检提示 →';if(skill==='writing'||(skill==='listening'&&listenView==='cambridge'))$('#question-content').textContent='';if(skill==='speaking'){$('#feedback').innerHTML=`<b>自检思路：</b>${esc(q.approach||q.explain)}${q.framework?`<br><b>答题框架：</b>${esc([].concat(q.framework).join(' → '))}`:''}${q.band75?`<br><b>Band 7.5 要点：</b>${esc([].concat(q.band75).join('；'))}`:''}${q.vocabulary?`<br><b>可用词汇/连接：</b>${esc([].concat(q.vocabulary).join('、'))}`:''}`;$('#feedback').className='feedback';}}
  function markNextReady(){const next=$('#next-question');if(next&&!next.hidden){next.textContent='下一道 →';next.classList.add('next-ready');}}
  /* Listening feedback is framed as intensive-listening practice: the
     bank templates claim distractor/correction design that the scripts
     do not necessarily contain, so app.js overrides that wording. */
  function isListeningQuestion(q){return skill==='listening'||(q&&q.skill==='listening')}
  function approachText(q){
    return isListeningQuestion(q)
      ? '先盲听作答，再逐句对照脚本核对证据句，标出漏听的词、数字与限定词并跟读一遍。'
      : (q.approach||'先定位题干关键词，再回原文找对应证据。');
  }
  function explainText(q){
    if(!isListeningQuestion(q))return q.explain||'';
    const cleaned=String(q.explain||'')
      .replace(/[；;]注意[^。]*。?$/,'')
      .replace(/更正\/否定信息/g,'限定信息')
      .replace(/干扰项|干扰数字|干扰信息|干扰/g,'其他信息')
      .replace(/更正信号|更正信息|更正/g,'脚本信息');
    return cleaned||(q.evidence?`脚本证据：${q.evidence}`:'对照脚本逐句核对。');
  }
  function feedbackHTML(good,q,given){const evidence=q.evidence?`<br><b>脚本证据：</b>${esc(q.evidence)}`:q.locator?`<br><b>定位：</b>${esc(q.locator.paragraph||'')} ${esc(q.locator.quote||'')}`:'';const summary=(q.set&&q.number===40&&pathState.setSession)?`<br><b>${esc(setSummaryText(skill,q.set,pathState.setSession.results))}</b>`:'';return `<b>${good?'✓ 答对了':'✗ 答错了'}</b> · 正确答案：<b>${esc(answerText(q))}</b>${given&&!good?` · 你的答案：${esc(Array.isArray(given)?given.join(' / '):given)}`:''}<br><span class="approach"><b>${isListeningQuestion(q)?'精听练习':'解题思路'}：</b>${esc(approachText(q))}</span><br>${esc(explainText(q))}${evidence}${summary}<br><span class="next-hint">做完啦，点下方「下一道 →」继续。</span>`;}
  function checkAnswer(){const q=QUESTIONS[skill][indexes[skill]%QUESTIONS[skill].length];const fb=$('#feedback');if(answered){fb.innerHTML=`<b>参考判断：</b>正确答案 <b>${esc(answerText(q))}</b><br><span class="approach"><b>${isListeningQuestion(q)?'精听练习':'解题思路'}：</b>${esc(approachText(q))}</span><br>${esc(explainText(q))}`;fb.className='feedback good';markNextReady();return}if(q.answer!==null&&q.answer!==undefined&&q.answer!==''){const checked=$$('input[name="answer"]:checked');const free=$('#free-response');const given=q.multiple?checked.map(x=>x.value):(checked[0]?checked[0].value:(free?free.value.trim():''));if(!given||(Array.isArray(given)&&!given.length)){notify(q.choices?'先选择一个答案':'先填写你的答案');return}const good=isCorrectAnswer(q,given);if(q.set&&q.number){if(!pathState.setSession||pathState.setSession.skill!==skill||pathState.setSession.set!==q.set)pathState.setSession={skill,set:q.set,results:{},startedAt:new Date().toISOString()};pathState.setSession.results[q.id]=good;}fb.innerHTML=feedbackHTML(good,q,given);fb.className=`feedback ${good?'good':'try'}`;
      recordAttempt(skill,q.set?'set':'practice',q.title,good?1:0,1,q);
      markQueueItem(q.id,'done');
      if(good&&Store&&q.id&&reviewQueue.some(x=>x.id===q.id&&!x.mastered)){
        const before=reviewQueue.find(x=>x.id===q.id);
        reviewQueue=Store.resolveReview(reviewQueue,q.id);
        const after=reviewQueue.find(x=>x.id===q.id);
        saveLocalArray(REVIEW_KEY,reviewQueue);persist();
        fb.innerHTML+=`<br><span class="next-hint">${after&&after.mastered?'错题重做答对，已掌握销账。':`错题重做答对，已销账推进：下次复习 ${after?new Date(after.nextReviewAt).toLocaleDateString('zh-CN'):''}（原错 ${before?before.errorCount||1:1} 次）。`}</span>`;
        renderStudyTools();renderHome();renderReminders();
      }
      if(!good){recordMissed(q,isListeningQuestion(q)?'答错；精听练习：逐句对照脚本核对证据句。':'答错；按解题思路重新定位证据。',{myAnswer:Array.isArray(given)?given.join(' / '):given,correctAnswer:answerText(q),redo:{skill,index:indexes[skill],listenView,listenType}});
        const seedCount=((vocabState&&vocabState.seeds)||[]).length;
        if(seedCount)fb.innerHTML+=`<br><span class="next-hint">本题生词已加入单词复习（待入 ${seedCount} 个），打开单词页自动进错词本。</span>`;}}else{const value=$('#free-response')?$('#free-response').value.trim():'';if(skill!=='speaking'&&value.length<10){notify('先写几句想法，再查看自检思路');return}fb.innerHTML=`<b>自检思路：</b>${esc(approachText(q))}<br>${esc(explainText(q))}<br><span class="next-hint">点下方「下一道 →」继续。</span>`;fb.className='feedback good';recordAttempt(skill,'practice',q.title,0,0,q)}answered=true;$('#check-answer').textContent='再看解题思路 ↻';markNextReady()}

  let activeRecognition=null;
  /* v0.1.7 speaking: local grammar engine + optional on-device Whisper (@Sam) */
  const GRAMMAR_RULES=[
    ['主谓一致',/\b(he|she|it) (go|do|have|say|make|take|come|want|need|like|think|know|play|live|work)\b/gi,(m,p,v)=>`${p} ${{go:'goes',do:'does',have:'has'}[v.toLowerCase()]||v+'s'}`,'第三人称单数主语后，动词要用第三人称单数形式。'],
    ['主谓一致',/\b(people|they|we|you) (is|was)\b/gi,(m,p,v)=>`${p} ${v.toLowerCase()==='is'?'are':'were'}`,'复数主语（people/they/we/you）后用 are/were。'],
    ['主谓一致',/\bI (is|are)\b/g,()=>'I am','I 后用 am。'],
    ['主谓一致',/\b(he|she|it) are\b/gi,(m,p)=>`${p} is`,'单数主语后用 is。'],
    ['主谓一致',/\bthere (is) (many|two|three|four|five|several|a lot of)\b/gi,()=>'there are $2','there be 句型中 be 动词与后面的名词单复数一致。'],
    ['动词搭配',/\bI am agree\b/gi,()=>'I agree','agree 是动词，不需要再加 am。'],
    ['动词搭配',/\bI am (disagree|believe|think|hope)\b/gi,(m,v)=>`I ${v}`,'这些词本身是动词，前面不加 am。'],
    ['时态',/\b(yesterday|last night|last week|last year) I (go|come|see|eat|buy)\b/gi,(m,t,v)=>`${t} I ${{go:'went',come:'came',see:'saw',eat:'ate',buy:'bought'}[v.toLowerCase()]}`,'有明确过去时间（yesterday/last…）时用过去式。'],
    ['时态',/\bI (go|come) (yesterday|last night|last week)\b/gi,(m,v,t)=>`I ${v.toLowerCase()==='go'?'went':'came'} ${t}`,'句末有过去时间状语，动词要用过去式。'],
    ['时态',/\b(have|has|had) (went|saw|did|ate|came)\b/gi,(m,h,v)=>`${h} ${{went:'gone',saw:'seen',did:'done',ate:'eaten',came:'come'}[v.toLowerCase()]}`,'完成时（have/has/had）后要用过去分词，不是过去式。'],
    ['时态',/\b(didn't|did not|doesn't|does not|don't|do not) (went|goes|came|saw|did)\b/gi,(m,a,v)=>`${a} ${{went:'go',goes:'go',came:'come',saw:'see',did:'do'}[v.toLowerCase()]}`,'助动词 did/does 后用动词原形。'],
    ['时态',/\bI (live|work|study) here since (\d{4})\b/gi,(m,v,y)=>`I have ${{live:'lived',work:'worked',study:'studied'}[v.toLowerCase()]} here since ${y}`,'since + 时间点表示持续到现在，用现在完成时。'],
    ['情态动词',/\b(can|could|will|would|must|should|may|might) to ([a-z]+)\b/gi,(m,a,v)=>`${a} ${v}`,'情态动词后直接加动词原形，不加 to。'],
    ['情态动词',/\b(can|could|will|would|must|should) (goes|does|has|is)\b/gi,(m,a,v)=>`${a} ${{goes:'go',does:'do',has:'have',is:'be'}[v.toLowerCase()]}`,'情态动词后用动词原形。'],
    ['比较级',/\bmore (better|worse|easier|happier|bigger|faster|cheaper)\b/gi,(m,v)=>v,'形容词已有比较级形式时不再加 more（双重比较级）。'],
    ['比较级',/\bmost (easiest|best|biggest|happiest)\b/gi,(m,v)=>`the ${v}`,'最高级前用 the，不再加 most。'],
    ['比较级',/\bmore good than\b/gi,()=>'better than','good 的比较级是 better。'],
    ['冠词',/\ba (apple|orange|hour|honest|umbrella|egg|idea|answer|exam|exercise|interesting|important|easy|old)\b/gi,(m,w)=>`an ${w}`,'元音音素开头的词前用 an。'],
    ['冠词',/\ban (book|car|dog|university|one|european|useful|user|unit)\b/gi,(m,w)=>`a ${w}`,'辅音音素（含 university/one 的 /j/、/w/ 音）开头的词前用 a。'],
    ['冠词',/\b(am|is|are) (student|teacher|doctor|engineer|driver|worker|singer|writer)\b/gi,(m,b,j)=>`${b} a ${j}`,'单数可数名词作表语时前面加 a/an。'],
    ['冠词',/\bin (morning|afternoon|evening)\b/gi,(m,w)=>`in the ${w}`,'in the morning/afternoon/evening 是固定搭配。'],
    ['介词搭配',/\bdiscuss about\b/gi,()=>'discuss','discuss 是及物动词，直接加宾语。'],
    ['介词搭配',/\bdepend of\b/gi,()=>'depend on','depend on 是固定搭配。'],
    ['介词搭配',/\binterested about\b/gi,()=>'interested in','be interested in 是固定搭配。'],
    ['介词搭配',/\bgood in (english|maths|math|science|sport|sports)\b/gi,(m,w)=>`good at ${w}`,'擅长某事用 be good at。'],
    ['介词搭配',/\bmarried with\b/gi,()=>'married to','be married to 是固定搭配。'],
    ['介词搭配',/\blisten (music|the radio|english)\b/gi,(m,w)=>`listen to ${w}`,'listen 后加宾语时要用 listen to。'],
    ['介词搭配',/\bwait me\b/gi,()=>'wait for me','wait for somebody 表示等某人。'],
    ['介词搭配',/\barrive to (the )?(city|school|station|airport|office)\b/gi,(m,t,w)=>`arrive at ${t||''}${w}`,'arrive at + 小地点，arrive in + 大地点。'],
    ['介词时间',/\bin (monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/gi,(m,d)=>`on ${d}`,'星期几前用 on。'],
    ['介词时间',/\bat (morning|afternoon|evening)\b/gi,(m,w)=>`in the ${w}`,'上午/下午/晚上用 in the…，at night 是例外。'],
    ['介词时间',/\bin night\b/gi,()=>'at night','at night 是固定搭配。'],
    ['单复数',/\bmany (money|time|information|advice|water|work|homework)\b/gi,(m,w)=>`much ${w}`,'不可数名词前用 much，不用 many。'],
    ['单复数',/\bmuch (people|students|books|friends|children)\b/gi,(m,w)=>`many ${w}`,'可数名词复数前用 many，不用 much。'],
    ['单复数',/\b(informations|advices|furnitures|equipments|homeworks|knowledges)\b/gi,m=>m.slice(0,-1),'这些是不可数名词，没有复数形式。'],
    ['单复数',/\b(childs|peoples|mans|womans|tooths)\b/gi,m=>({childs:'children',peoples:'people',mans:'men',womans:'women',tooths:'teeth'}[m.toLowerCase()]),'不规则复数要单独记。'],
    ['单复数',/\b(two|three|four|five|six|seven|eight|nine|ten) (book|day|year|student|friend|hour|week|month)\b/gi,(m,n,w)=>`${n} ${w}s`,'数词大于 1 时后面的可数名词用复数。'],
    ['单复数',/\ba (advice|information|furniture|equipment)\b/gi,(m,w)=>`some ${w}`,'不可数名词前不能直接加 a/an，可用 some 或 a piece of。'],
    ['数量表达',/\bless (people|students|books|cars)\b/gi,(m,w)=>`fewer ${w}`,'可数名词用 fewer，不可数名词用 less。'],
    ['数量表达',/\bamount of (people|students)\b/gi,(m,w)=>`number of ${w}`,'可数名词的数量用 number of。'],
    ['从句',/\bthe reason is because\b/gi,()=>'the reason is that','the reason is that… 避免 reason 与 because 重复。'],
    ['从句',/^Because ([^,]+), so\b/gi,(m,c)=>`Because ${c},`,'because 与 so 不能在同一句里同时引导因果。'],
    ['从句',/^Although ([^,]+), but\b/gi,(m,c)=>`Although ${c},`,'although 与 but 不能同时使用。'],
    ['从句',/\bif I will (go|come|have|be)\b/gi,(m,v)=>`if I ${v}`,'条件句中 if 从句用现在时表示将来。'],
    ['关系从句',/\b(which|that) I (bought|read|saw|like|love|chose) it\b/gi,(m,r,v)=>`${r} I ${v}`,'关系代词已作宾语，后面不再加 it。'],
    ['词序',/\bI (go|eat|read|study|work) always\b/gi,(m,v)=>`I always ${v}`,'频度副词 always 放在实义动词前。'],
    ['词序',/\bI very (like|enjoy|love)\b/gi,(m,v)=>`I really ${v}`,'very 不直接修饰动词，可用 really 或句末 very much。'],
    ['动词搭配',/\bmake (homework|exercise)\b/gi,(m,w)=>`do ${w}`,'do homework / do exercise 是固定搭配。'],
    ['动词搭配',/\bdo a mistake\b/gi,()=>'make a mistake','make a mistake 是固定搭配。'],
    ['动名词',/\benjoy to (swim|read|play|watch|listen|travel|cook)\b/gi,(m,v)=>`enjoy ${v.endsWith('e')?v.slice(0,-1)+'ing':v+'ing'}`,'enjoy 后接动名词（-ing），不接 to do。'],
    ['动名词',/\blook forward to (see|meet|hear|visit)\b/gi,(m,v)=>`look forward to ${v.endsWith('e')?v.slice(0,-1)+'ing':v+'ing'}`,'look forward to 中 to 是介词，后接 -ing。'],
    ['双重否定',/\b(don't|doesn't|didn't) have nothing\b/gi,(m,a)=>`${a} have anything`,'否定句中用 anything，避免双重否定。'],
    ['形容词/副词',/\bspeak english good\b/gi,()=>'speak English well','修饰动词 speak 用副词 well。'],
    ['形容词/副词',/\bdrive (careful|slow|quick)\b/gi,(m,w)=>`drive ${w==='slow'?'slowly':w+'ly'}`,'修饰动词要用副词形式。'],
    ['被动语态',/\bwas borned\b/gi,()=>'was born','born 是过去分词，be born 表示出生。'],
    ['句子完整性',/^Is (very|really|quite) (important|useful|difficult|easy)\b/g,(m,a,w)=>`It is ${a} ${w}`,'英语句子需要主语，这里补形式主语 It。'],
    ['大小写',/\bi (am|have|think|like|went|live|work)\b/g,(m,v)=>`I ${v}`,'人称代词 I 永远大写。'],
    ['重复词',/\b(the|a|an|is|are|to|of) \1\b/gi,m=>m.split(' ')[0],'连续重复同一个词，多半是口误或转写重复。']
  ];
  function analyseSpeaking(raw,opts={}){
    const text=String(raw||'').trim();
    if(!text)return{html:'<p class="speech-hint">转写文本出现后，这里会给出逐句纠错与语法评价；没有麦克风时也可以粘贴回答，或录音后点「本地 AI 转写」。</p>',issues:[],corrections:[]};
    const words=text.match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g)||[];
    const rawSentences=text.match(/[^.!?]+[.!?]?/g)?.map(v=>v.trim()).filter(Boolean)||[text];
    const corrections=[];const sentenceReports=[];
    for(const sentence of rawSentences){
      let fixed=sentence;const found=[];
      for(const [category,pattern,replacement,reason] of GRAMMAR_RULES){
        pattern.lastIndex=0;
        fixed=fixed.replace(pattern,(...args)=>{
          const matched=args[0];const groups=args.slice(1,-2);
          let to=typeof replacement==='function'?replacement(matched,...groups):replacement;
          to=String(to).replace(/\$(\d)/g,(_,n)=>groups[Number(n)-1]||'');
          if(to!==matched)found.push({category,from:matched,to,reason});
          return to;
        });
      }
      if(/^because\b[^.!?]*[.!?]?$/i.test(sentence)&&words.length>3)found.push({category:'句子完整性',from:sentence,to:'并入主句：…, because …',reason:'because 引导的是从句，单独成句不完整。'});
      corrections.push(...found);
      sentenceReports.push({original:sentence,fixed,found});
    }
    const lower=words.map(w=>w.toLowerCase());
    const uniqueRatio=words.length?new Set(lower).size/words.length:0;
    const connectors=['because','so','therefore','however','although','for example','for instance','firstly','secondly','finally','in addition','as a result','in my opinion','on the other hand','which','while'];
    const connectorHits=connectors.filter(c=>new RegExp(`\\b${c}\\b`,'i').test(text));
    const fillers=(text.match(/\b(um+|uh+|erm|you know)\b/gi)||[]).length;
    const durationSec=Number(opts.durationSec)||Number(speechDurationSec)||0;
    const wpm=durationSec>=5?Math.round(words.length/(durationSec/60)):null;
    const avgSentence=rawSentences.length?words.length/rawSentences.length:0;
    const grammarScore=Math.max(0,Math.min(100,Math.round(100-corrections.length*11-Math.max(0,fillers-2)*2)));
    let band=5.0+(grammarScore>=90?1.0:grammarScore>=75?0.5:grammarScore>=55?0:-0.5)+(words.length>=80?0.5:words.length>=45?0.25:0)+(uniqueRatio>=0.55?0.5:uniqueRatio>=0.42?0.25:0)+(connectorHits.length>=4?0.5:connectorHits.length>=2?0.25:0);
    band=Math.max(4.0,Math.min(7.5,Math.round(band*2)/2));
    const issues=[];
    if(words.length<35)issues.push('回答偏短：补原因 + 具体经历/例子，Part 2 目标 120–180 词。');
    if(rawSentences.length<3)issues.push('至少用 3 句展开：直接回答 → 背景/原因 → 感受或结果。');
    if(words.length>=50&&uniqueRatio<0.38)issues.push('词汇重复较多：用代词、同义替换或更具体的词避免重复。');
    if(words.length>=20&&connectorHits.length<2)issues.push('连接词偏少：加入 because / however / for example 等让逻辑显形。');
    if(fillers>=3)issues.push(`填充词约 ${fillers} 处，回听时留意停顿位置。`);
    if(wpm&&wpm<90)issues.push(`语速约 ${wpm} 词/分钟，偏慢：先保证连贯，再逐步提速。`);
    if(wpm&&wpm>175)issues.push(`语速约 ${wpm} 词/分钟，偏快：适当停顿，保清晰度。`);
    const upgrades=corrections.length?[]:['表达基本准确。可以升级：good → beneficial / worthwhile，very → particularly，I think → From my perspective，a lot of → a wide range of。','再加一句让步或对比（Although…, …）能展示更复杂的句式。'];
    const correctedText=sentenceReports.map(s=>s.fixed).join(' ');
    const sentenceHtml=sentenceReports.map(s=>`<li><span class="speech-original">${esc(s.original)}</span>${s.found.length?` → <b>${esc(s.fixed)}</b><ul>${s.found.map(c=>`<li>[${esc(c.category)}] “${esc(c.from)}” → “${esc(c.to)}”：${esc(c.reason)}</li>`).join('')}</ul>`:' <span class="speech-ok">✓ 本句未发现规则内错误</span>'}</li>`).join('');
    const html=`<h4>语法评价（本地规则 · 非官方分数）</h4>
      <p class="speech-metrics">语法分 <b>${grammarScore}/100</b> · Band 参考 <b>${band.toFixed(1)}–${Math.min(8,band+0.5).toFixed(1)}</b> · ${words.length} 词 / ${rawSentences.length} 句（句均 ${avgSentence.toFixed(1)} 词）${wpm?` · 语速约 ${wpm} 词/分钟`:''} · 词汇多样性 ${(uniqueRatio*100).toFixed(0)}% · 连接词 ${connectorHits.length} 类${connectorHits.length?`（${esc(connectorHits.join(', '))}）`:''}</p>
      <p><b>逐句纠错</b>（共 ${corrections.length} 处，${GRAMMAR_RULES.length} 类规则）</p><ol class="speech-sentences">${sentenceHtml}</ol>
      ${issues.length?`<p><b>流利度与展开建议</b></p><ul>${issues.map(i=>`<li>${esc(i)}</li>`).join('')}</ul>`:''}
      ${upgrades.length?`<p><b>肯定与升级表达</b></p><ul>${upgrades.map(i=>`<li>${esc(i)}</li>`).join('')}</ul>`:''}
      <button type="button" class="button button-outline" id="speech-save-review">保存评价到错题复盘</button>
      <p class="speech-hint">规则引擎只能抓常见模式，不能判定发音、语调；Band 仅为练习参考。</p>`;
    return{html,issues,corrections,words:words.length,sentences:rawSentences.length,grammarScore,band,wpm,uniqueRatio,connectors:connectorHits,correctedText};
  }
  let speechBlob=null,speechDurationSec=0,whisperPipeline=null,whisperLoading=null;
  function setTranscribeStatus(message){const el=$('#speech-transcribe-status');if(el)el.textContent=message;}
  async function transcribeLocally(){
    const btn=$('#speech-transcribe');
    if(!speechBlob||!speechBlob.size){setTranscribeStatus('还没有录音：先点「开始录音」说一段，停止后再点本地 AI 转写；也可以直接粘贴转写文本。');notify('先录音，再本地转写');return;}
    if(btn)btn.disabled=true;
    try{
      if(!whisperPipeline){
        setTranscribeStatus('正在加载本地转写模型（首次需下载约 40MB，之后浏览器缓存；录音不上传）…');
        if(!whisperLoading){
          whisperLoading=(async()=>{
            const mod=await import('https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2/dist/transformers.min.js');
            mod.env.allowLocalModels=false;
            return mod.pipeline('automatic-speech-recognition','Xenova/whisper-tiny.en',{quantized:true,progress_callback:p=>{
              if(p&&p.status==='progress'&&p.file)setTranscribeStatus(`下载模型 ${p.file}：${Math.round(p.progress||0)}%（仅首次，录音不上传）`);
              else if(p&&p.status==='ready')setTranscribeStatus('模型就绪，开始转写…');
            }});
          })();
        }
        whisperPipeline=await whisperLoading;
      }
      setTranscribeStatus('本地转写中…（端侧运行，长录音可能需要几十秒，请勿切走页面）');
      const audioCtx=new (window.AudioContext||window.webkitAudioContext)({sampleRate:16000});
      const decoded=await audioCtx.decodeAudioData(await speechBlob.arrayBuffer());
      const channel=decoded.getChannelData(0);
      const result=await whisperPipeline(channel,{chunk_length_s:30,stride_length_s:5});
      const transcript=String((result&&result.text)||'').trim();
      if(!transcript)throw new Error('未识别到语音内容');
      const field=$('#speech-transcript');
      if(field){field.value=transcript;const r=analyseSpeaking(transcript);const fb=$('#speech-feedback');if(fb)fb.innerHTML=r.html;}
      setTranscribeStatus('本地转写完成，已自动评价语法。可编辑转写后重新查看反馈。');
    }catch(err){
      whisperLoading=null;
      setTranscribeStatus(`本地转写失败（${(err&&err.message)||err}）。可重试，或回放自听后粘贴转写文本继续评价；iPhone 内存不足时建议录短一点（1 分钟内）。`);
    }finally{if(btn)btn.disabled=false;}
  }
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
    speechBlob=null;speechDurationSec=0;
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
      const blob=new Blob(recordChunks,{type});recordChunks=[];speechBlob=blob.size?blob:null;speechDurationSec=recordStartedAt?Math.max(0,(Date.now()-recordStartedAt)/1000):0;
      const player=$('#speech-playback');
      if(player&&blob.size){
        if(playbackURL)try{URL.revokeObjectURL(playbackURL)}catch(_){}
        playbackURL=URL.createObjectURL(blob);
        player.src=playbackURL;player.hidden=false;
      }
      setSpeechUI(false,blob.size?'录音完成，可回放自听；点「本地 AI 转写」在本机转写并评价语法。录音不上传、不保存。':'没有录到声音，请检查麦克风后重试。');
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
  /* Import helpers: use storage counts/snapshot APIs when present
     (countsOf exists today; snapshot-style APIs are probed defensively
     by name and shape so a parallel storage change can land without
     breaking import), with local fallbacks otherwise. */
  function storageSnapshot(stateLike){
    if(!Store)return null;
    const names=['createImportSnapshot','snapshotState','makeSnapshot','createSnapshot','backupSnapshot','summarizeState','stateSummary'];
    for(const name of names){
      if(typeof Store[name]==='function'){
        try{const snap=Store[name](stateLike);if(snap&&typeof snap==='object')return snap;}catch(_){/* fall through */}
      }
    }
    return null;
  }
  function storageCounts(stateLike){
    const snap=storageSnapshot(stateLike);
    if(snap){
      const counts=snap.counts||snap;
      if(counts&&typeof counts==='object'&&('sessions' in counts||'attempts' in counts))return counts;
    }
    if(Store&&typeof Store.countsOf==='function'){
      try{return Store.countsOf(stateLike);}catch(_){/* fall through */}
    }
    if(Store&&typeof Store.counts==='function'){
      try{return Store.counts(stateLike);}catch(_){/* fall through */}
    }
    const u=stateLike||{};
    return {
      sessions:(u.sessions||[]).length,
      attempts:(u.attempts||[]).length,
      reviewQueue:(u.reviewQueue||[]).length,
      vocabDeck:(u.vocabDeck||[]).length,
      vocabCards:Object.keys((u.vocab&&u.vocab.cards)||{}).length,
      writingDrafts:Object.keys((u.writing&&u.writing.drafts)||{}).length,
      pathDoneTasks:Object.keys((u.path&&u.path.doneTasks)||{}).length
    };
  }
  function countsSummary(counts){
    if(!counts)return '数量未知';
    const parts=[
      ['练习记录',counts.sessions],['作答',counts.attempts],['错题',counts.reviewQueue],
      ['单词卡',counts.vocabCards],['个人词卡',counts.vocabDeck],
      ['写作草稿',counts.writingDrafts],['路径打卡',counts.pathDoneTasks]
    ].filter(([,n])=>Number.isFinite(Number(n)));
    return parts.map(([name,n])=>`${name} ${n}`).join(' · ')||'数量未知';
  }
  async function importDataFile(file){
    if(!file||!Store)return;
    try{
      const text=await file.text();
      const current=collectState();
      let restored,restoredCounts,currentCounts,warnings=[];
      if(typeof Store.inspectBackup==='function'){
        const inspected=Store.inspectBackup(text,current);
        restored=inspected.state;
        restoredCounts=inspected.counts||storageCounts(restored);
        currentCounts=inspected.currentCounts||storageCounts(current);
        warnings=inspected.warnings||[];
      }else{
        restored=Store.parseBackup(text);
        restoredCounts=storageCounts(restored);
        currentCounts=storageCounts(current);
      }
      if(!confirm(`导入将覆盖当前全部本地状态（计划、记录、错题、词卡、草稿、答题卡）。\n备份内容：${countsSummary(restoredCounts)}\n当前内容：${countsSummary(currentCounts)}${warnings.length?`\n注意：${warnings.join('；')}`:''}\n确定恢复？`))return;
      let snapshot=null;
      if(store&&typeof store.importBackup==='function'){
        const result=await store.importBackup(text);
        restored=result.state;
        snapshot=result.snapshot||null;
        restoredCounts=result.counts||restoredCounts;
      }else{
        snapshot=storageSnapshot(current)
          ||(typeof Store.makeBackup==='function'?Store.makeBackup(current):null);
        applyUnified(restored); persist();
      }
      let snapshotSaved=false;
      if(snapshot){
        try{
          localStorage.setItem('ielts-pre-import-snapshot-v1',
            JSON.stringify({savedAt:new Date().toISOString(),snapshot}));
          snapshotSaved=true;
        }catch(_){snapshotSaved=false;}
      }
      applyUnified(restored);
      $$('.skill-tab').forEach(x=>x.classList.toggle('selected',x.dataset.skill===skill));
      forceVocabRemount();
      renderHome();renderPlan();renderQuestion();renderProgress();renderDiagnostic();renderPath();renderBank();renderStorageStatus();renderReminders();
      notify(`备份已恢复并落库（${countsSummary(restoredCounts)}）${snapshotSaved?'；导入前快照已保存':''}`);
    }catch(error){ notify(error.message||'导入失败，未修改现有数据。'); }
  }
  $$('.nav-item').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.page)));$$('[data-go]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.go)));$$('[data-practice-skill]').forEach(b=>b.addEventListener('click',()=>{skill=b.dataset.practiceSkill;$$('.skill-tab').forEach(x=>x.classList.toggle('selected',x.dataset.skill===skill));persist();showPage('practice')}));$$('.skill-tab').forEach(b=>b.addEventListener('click',()=>{$$('.skill-tab').forEach(x=>x.classList.toggle('selected',x===b));skill=b.dataset.skill;persist();renderQuestion();loadSkillBankInBackground()}));$('#check-answer').addEventListener('click',checkAnswer);$('#next-question').addEventListener('click',nextQuestion);$('#save-session').addEventListener('click',saveSession);$('#export-data').addEventListener('click',exportData);const importInput=$('#import-data-file');if(importInput)importInput.addEventListener('change',()=>{importDataFile(importInput.files&&importInput.files[0]);importInput.value=''});['filter-skill','filter-query','filter-from','filter-to'].forEach(id=>{const el=$('#'+id);if(el)el.addEventListener('input',()=>renderProgress())});$('#reset-plan').addEventListener('click',()=>{if(confirm('将年度计划重置到第 1 月？练习记录不会受影响。')){state.selectedMonth=1;state.plan=monthWeekPlan(1);state.doneDays=[];save();renderPlan();notify('已回到第 1 月计划')}});const monthSelect=$('#plan-month-select');if(monthSelect)monthSelect.addEventListener('change',()=>selectPlanMonth(Number(monthSelect.value)));$$('[data-band]').forEach(el=>el.addEventListener('change',updateBandPlanner));updateBandPlanner();const roadmap=$('#year-roadmap');if(roadmap)roadmap.addEventListener('click',event=>{const button=event.target.closest('[data-select-month]');if(button)selectPlanMonth(Number(button.dataset.selectMonth))});$('#clear-history').addEventListener('click',()=>{if(!state.sessions.length)return notify('目前没有可清空的记录');if(confirm('确定清空所有练习记录吗？此操作无法撤销。')){state.sessions=[];save();renderHome();renderProgress();notify('练习记录已清空')}});
  ['bank-skill','bank-set','bank-group','bank-type','bank-difficulty','bank-topic','bank-week','bank-status','bank-query'].forEach(id=>{const el=$('#'+id);if(el)el.addEventListener('input',renderBank);if(el)el.addEventListener('change',renderBank);});
  {const a=$('#start-listening-set');if(a)a.addEventListener('click',()=>startSet('listening'));const b=$('#start-reading-set');if(b)b.addEventListener('click',()=>startSet('reading'));}
  let deferredInstallPrompt=null;
  window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();deferredInstallPrompt=event;const button=$('#install-app');if(button)button.hidden=false});
  window.addEventListener('appinstalled',()=>{const button=$('#install-app');if(button)button.hidden=true;notify('应用已安装')});
  renderStorageStatus();
  if(store){store.load().then(({state:loaded,source})=>{applyUnified(loaded);renderHome();renderPlan();renderQuestion();renderStorageStatus();renderReminders();maybeNotify();{const vr=$('#vocab-root');if(vr&&vr.querySelector&&vr.querySelector('.vocab-app'))forceVocabRemount();}if(source==='legacy-migration')notify('旧数据已迁移到 IndexedDB');}).catch(()=>{storageStatus={mode:'localstorage',lastSavedAt:null,error:'本地数据库打开超时，已降级保存'};renderStorageStatus()});}
  setInterval(()=>{renderReminders();maybeNotify()},60000);
  const today=new Date();$('#today-label').textContent=new Intl.DateTimeFormat('zh-CN',{month:'long',day:'numeric',weekday:'short'}).format(today);renderHome();renderPlan();renderQuestion();const installButton=$('#install-app');if(installButton)installButton.addEventListener('click',async()=>{if(!deferredInstallPrompt){notify('可在浏览器菜单中选择“安装应用”或“添加到主屏幕”');return}deferredInstallPrompt.prompt();await deferredInstallPrompt.userChoice;deferredInstallPrompt=null;installButton.hidden=true});
})();
