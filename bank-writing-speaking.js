'use strict';
/* v0.2.0 IELTS Writing & Speaking bank (@Sam).
   Cambridge IELTS-style original practice material, NOT official IELTS / Cambridge
   past-paper questions. Writing: 104 tasks (Task 1 x52, Task 2 x52; legacy keys
   academic1..task2Problem kept as the first 10). Speaking: 208 items
   (Part 1 x96, Part 2 x48, Part 3 x64; first 10 keep the previous titles/order).
   IDs W-T1-01/W-T2-01/SP-P1-001... align with the 52-week path (week = task
   number for writing; speaking weeks follow bank-path speakingRefs). */
(function (global) {
  const writingTasks = {
 "academic1": {
  "id": "W-T1-01",
  "key": "academic1",
  "skill": "writing",
  "task": 1,
  "type": "line-graph",
  "topic": "Renewable electricity",
  "difficulty": "Band 6.0",
  "week": 1,
  "meta": "Writing Task 1 · 折线图 Line Graph",
  "label": "Task 1 · 折线图 Line Graph",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 折线图 Line Graph · 沿海地区可再生电力占比变化",
  "prompt": "The line graph shows the percentage of electricity generated from three renewable sources in a coastal region between 2005 and 2025. Wind power rose from 8% in 2005 to 18% in 2015 and 34% in 2025. Solar power increased from 2% to 9% and then 21% over the same years, while hydroelectric power fell from 26% to 22% and then 15%. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：主题、单位与时间范围",
   "Overview：风电与太阳能持续上升并先后超过水电，水电则稳步下降",
   "主体段一：分组比较最高/最低或主要类别（带关键数据）",
   "主体段二：补充其余类别、例外与差距"
  ],
  "expressions": [
   "generate electricity",
   "renewable sources",
   "overtake",
   "a steady decline",
   "rise steadily",
   "reach a peak"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Renewable electricity」的主要特征（风电与太阳能持续上升并先后超过水电，水电则稳步下降），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Renewable electricity」的主要特征（风电与太阳能持续上升并先后超过水电，水电则稳步下降），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Renewable electricity」的主要特征（风电与太阳能持续上升并先后超过水电，水电则稳步下降），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "academicBar": {
  "id": "W-T1-02",
  "key": "academicBar",
  "skill": "writing",
  "task": 1,
  "type": "bar-chart",
  "topic": "Museum visitors by age",
  "difficulty": "Band 6.0",
  "week": 2,
  "meta": "Writing Task 1 · 柱状图 Bar Chart",
  "label": "Task 1 · 柱状图 Bar Chart",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 柱状图 Bar Chart · 博物馆不同年龄段参观人数",
  "prompt": "The bar chart compares the average number of visitors to a city museum on weekdays and at weekends, by age group. On weekdays, visitors numbered 120 aged under 18, 260 aged 18-35, 340 aged 36-60 and 410 aged over 60. At weekends the figures were 480, 520, 390 and 300 respectively. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：主题、单位与时间范围",
   "Overview：工作日以年长参观者为主，周末则以儿童和青年参观者最多",
   "主体段一：分组比较最高/最低或主要类别（带关键数据）",
   "主体段二：补充其余类别、例外与差距"
  ],
  "expressions": [
   "visitor numbers",
   "age group",
   "respectively",
   "at weekends",
   "considerably higher than",
   "the corresponding figure"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Museum visitors by age」的主要特征（工作日以年长参观者为主，周末则以儿童和青年参观者最多），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Museum visitors by age」的主要特征（工作日以年长参观者为主，周末则以儿童和青年参观者最多），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Museum visitors by age」的主要特征（工作日以年长参观者为主，周末则以儿童和青年参观者最多），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "academicPie": {
  "id": "W-T1-03",
  "key": "academicPie",
  "skill": "writing",
  "task": 1,
  "type": "pie-chart",
  "topic": "Household water use",
  "difficulty": "Band 6.0",
  "week": 3,
  "meta": "Writing Task 1 · 饼图 Pie Chart",
  "label": "Task 1 · 饼图 Pie Chart",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 饼图 Pie Chart · 家庭用水构成",
  "prompt": "The pie chart shows how water was used in an average household in a dry region in 2024. Bathrooms accounted for 38% of total use, gardens 27%, kitchens 16%, laundry 12% and other purposes 7%. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：主题、单位与时间范围",
   "Overview：浴室用水占比最高，花园次之，其他用途最少",
   "主体段一：分组比较最高/最低或主要类别（带关键数据）",
   "主体段二：补充其余类别、例外与差距"
  ],
  "expressions": [
   "account for",
   "total consumption",
   "the largest share",
   "other purposes",
   "account for",
   "the largest proportion"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Household water use」的主要特征（浴室用水占比最高，花园次之，其他用途最少），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Household water use」的主要特征（浴室用水占比最高，花园次之，其他用途最少），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Household water use」的主要特征（浴室用水占比最高，花园次之，其他用途最少），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "academicProcess": {
  "id": "W-T1-04",
  "key": "academicProcess",
  "skill": "writing",
  "task": 1,
  "type": "process",
  "topic": "Recycling glass bottles",
  "difficulty": "Band 6.0",
  "week": 4,
  "meta": "Writing Task 1 · 流程图 Process",
  "label": "Task 1 · 流程图 Process",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 流程图 Process · 玻璃瓶回收流程",
  "prompt": "The diagram shows how used glass bottles are recycled. Bottles are first collected from recycling banks and sorted by colour. They are then washed, crushed into small pieces and melted in a furnace at a high temperature. The molten glass is shaped into new bottles, which are inspected, filled and sent to shops. Summarise the information by selecting and reporting the main features.",
  "outline": [
   "改写题干：说明流程对象与起止",
   "Overview：概括阶段数与总体走向",
   "主体段一：前半程步骤（六个阶段：收集分拣、清洗粉碎、熔化成型、检验灌装后上市）",
   "主体段二：后半程步骤与最终结果"
  ],
  "expressions": [
   "be sorted by colour",
   "be crushed",
   "molten glass",
   "be inspected",
   "be then + past participle",
   "finally"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Recycling glass bottles」的主要特征（六个阶段：收集分拣、清洗粉碎、熔化成型、检验灌装后上市），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Recycling glass bottles」的主要特征（六个阶段：收集分拣、清洗粉碎、熔化成型、检验灌装后上市），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Recycling glass bottles」的主要特征（六个阶段：收集分拣、清洗粉碎、熔化成型、检验灌装后上市），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "academicMap": {
  "id": "W-T1-05",
  "key": "academicMap",
  "skill": "writing",
  "task": 1,
  "type": "map",
  "topic": "Village centre changes",
  "difficulty": "Band 6.0",
  "week": 5,
  "meta": "Writing Task 1 · 地图题 Map",
  "label": "Task 1 · 地图题 Map",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 地图题 Map · 村中心布局变化",
  "prompt": "The maps show a village centre in 2010 and today. In 2010, a post office stood north of the main square, a bakery was on the east side, and open fields lay to the south. Today, the post office has been replaced by a health clinic, the bakery has expanded into the neighbouring shop, and the southern fields contain a car park and a children's playground. The main square and the church to its west remain unchanged. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：说明地点与两个时间/方案",
   "Overview：概括最显著的布局变化",
   "主体段一：按方位描述主要变化（南侧空地与邮局功能变化最大，广场与教堂保持不变）",
   "主体段二：补充未变化部分并对比"
  ],
  "expressions": [
   "be replaced by",
   "expand into",
   "remain unchanged",
   "to the south of",
   "be replaced by",
   "remain unchanged"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Village centre changes」的主要特征（南侧空地与邮局功能变化最大，广场与教堂保持不变），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Village centre changes」的主要特征（南侧空地与邮局功能变化最大，广场与教堂保持不变），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Village centre changes」的主要特征（南侧空地与邮局功能变化最大，广场与教堂保持不变），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "general1": {
  "id": "W-T1-06",
  "key": "general1",
  "skill": "writing",
  "task": 1,
  "type": "gt-letter",
  "topic": "Letter to a language school",
  "difficulty": "Band 6.0",
  "week": 6,
  "meta": "Writing Task 1 · GT 书信 Letter",
  "label": "Task 1 · GT 书信 Letter",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · GT 书信 Letter · 致语言学校：申请换课",
  "prompt": "You are studying at a language school, but your work schedule has changed and you can no longer attend your morning class. Write a letter to the school manager. In your letter: explain your situation; ask to move to an evening class; ask whether you need to pay any extra fee. Write at least 150 words. You do NOT need to write any addresses. Begin your letter as follows: Dear Sir or Madam,",
  "outline": [
   "称呼与开头：点明写信目的",
   "主体段一：交代背景与具体情况",
   "主体段二：逐一覆盖题目要点并补充细节",
   "结尾：礼貌收束（半正式书信：说明工作变动、申请转晚班、询问是否补费）"
  ],
  "expressions": [
   "work schedule",
   "move to an evening class",
   "an extra fee",
   "I would be grateful if",
   "I am writing to",
   "I would be grateful if you could"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Letter to a language school」的主要特征（半正式书信：说明工作变动、申请转晚班、询问是否补费），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Letter to a language school」的主要特征（半正式书信：说明工作变动、申请转晚班、询问是否补费），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Letter to a language school」的主要特征（半正式书信：说明工作变动、申请转晚班、询问是否补费），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "task2": {
  "id": "W-T2-01",
  "key": "task2",
  "skill": "writing",
  "task": 2,
  "type": "opinion",
  "topic": "Public transport versus roads",
  "difficulty": "Band 6.0",
  "week": 1,
  "meta": "Writing Task 2 · 观点类 Opinion",
  "label": "Task 2 · 观点类 Opinion",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 观点类 Opinion · 公共交通与道路投入",
  "prompt": "Some people believe that governments should spend more money on public transport than on building new roads. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：改写题目并亮明立场",
   "主体段一：核心理由+解释+例子",
   "主体段二：让步对方观点并反驳/限定",
   "结论：重申立场",
   "论证要点参考：公交效率与公平、减少拥堵排放；让步：乡村仍需道路维护"
  ],
  "expressions": [
   "public transport",
   "traffic congestion",
   "road network",
   "carbon emissions",
   "I largely agree that",
   "a further argument is that"
  ],
  "scoring": {
   "TA": "TR：完整回应「Public transport versus roads」的全部问法，立场/判断清晰且前后一致（公交效率与公平、减少拥堵排放；让步：乡村仍需道路维护）",
   "TR": "TR：完整回应「Public transport versus roads」的全部问法，立场/判断清晰且前后一致（公交效率与公平、减少拥堵排放；让步：乡村仍需道路维护）",
   "TA/TR": "TR：完整回应「Public transport versus roads」的全部问法，立场/判断清晰且前后一致（公交效率与公平、减少拥堵排放；让步：乡村仍需道路维护）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "task2Discussion": {
  "id": "W-T2-02",
  "key": "task2Discussion",
  "skill": "writing",
  "task": 2,
  "type": "discussion",
  "topic": "School starting age",
  "difficulty": "Band 6.0",
  "week": 2,
  "meta": "Writing Task 2 · 讨论类 Discussion",
  "label": "Task 2 · 讨论类 Discussion",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 讨论类 Discussion · 入学年龄早晚之争",
  "prompt": "Some people think children should start school at a very early age, while others believe they should start later. Discuss both views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：引出争议",
   "主体段一：第一种观点+理由+例子",
   "主体段二：第二种观点+理由+例子",
   "个人立场段+结论",
   "论证要点参考：早入学：社交与学习习惯；晚入学：玩耍与身心成熟；个人立场需明确"
  ],
  "expressions": [
   "early education",
   "social skills",
   "emotional maturity",
   "play-based learning",
   "on the one hand",
   "in my view"
  ],
  "scoring": {
   "TA": "TR：完整回应「School starting age」的全部问法，立场/判断清晰且前后一致（早入学：社交与学习习惯；晚入学：玩耍与身心成熟；个人立场需明确）",
   "TR": "TR：完整回应「School starting age」的全部问法，立场/判断清晰且前后一致（早入学：社交与学习习惯；晚入学：玩耍与身心成熟；个人立场需明确）",
   "TA/TR": "TR：完整回应「School starting age」的全部问法，立场/判断清晰且前后一致（早入学：社交与学习习惯；晚入学：玩耍与身心成熟；个人立场需明确）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "task2Advantages": {
  "id": "W-T2-03",
  "key": "task2Advantages",
  "skill": "writing",
  "task": 2,
  "type": "advantages-disadvantages",
  "topic": "Working from home",
  "difficulty": "Band 6.0",
  "week": 3,
  "meta": "Writing Task 2 · 利弊类 Advantages & Disadvantages",
  "label": "Task 2 · 利弊类 Advantages & Disadvantages",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 利弊类 Advantages & Disadvantages · 居家办公利弊",
  "prompt": "More and more people are working from home. Do the advantages of this development outweigh the disadvantages? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：背景+明确权衡结论",
   "主体段一：主要优势+例子",
   "主体段二：主要弊端+为何可控/较轻",
   "结论：重申 outweigh 判断",
   "论证要点参考：优势：通勤与灵活；弊端：孤立与协作；权衡后下结论"
  ],
  "expressions": [
   "remote work",
   "commuting time",
   "work-life balance",
   "social isolation",
   "the main benefit is",
   "on balance"
  ],
  "scoring": {
   "TA": "TR：完整回应「Working from home」的全部问法，立场/判断清晰且前后一致（优势：通勤与灵活；弊端：孤立与协作；权衡后下结论）",
   "TR": "TR：完整回应「Working from home」的全部问法，立场/判断清晰且前后一致（优势：通勤与灵活；弊端：孤立与协作；权衡后下结论）",
   "TA/TR": "TR：完整回应「Working from home」的全部问法，立场/判断清晰且前后一致（优势：通勤与灵活；弊端：孤立与协作；权衡后下结论）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "task2Problem": {
  "id": "W-T2-04",
  "key": "task2Problem",
  "skill": "writing",
  "task": 2,
  "type": "problem-solution",
  "topic": "Traffic congestion",
  "difficulty": "Band 6.0",
  "week": 4,
  "meta": "Writing Task 2 · 问题解决类 Problem & Solution",
  "label": "Task 2 · 问题解决类 Problem & Solution",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 问题解决类 Problem & Solution · 城市交通拥堵的成因与对策",
  "prompt": "Traffic congestion in large cities is getting worse. What are the causes of this problem and what measures could be taken to solve it? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：点明问题",
   "主体段一：主要原因+解释",
   "主体段二：对应措施+可行性",
   "结论：概括因果与对策",
   "论证要点参考：原因：私家车增长、规划不足；措施：公交投资、拥堵收费，与原因对应"
  ],
  "expressions": [
   "traffic congestion",
   "private cars",
   "congestion charge",
   "urban planning",
   "one major cause is",
   "a practical measure would be"
  ],
  "scoring": {
   "TA": "TR：完整回应「Traffic congestion」的全部问法，立场/判断清晰且前后一致（原因：私家车增长、规划不足；措施：公交投资、拥堵收费，与原因对应）",
   "TR": "TR：完整回应「Traffic congestion」的全部问法，立场/判断清晰且前后一致（原因：私家车增长、规划不足；措施：公交投资、拥堵收费，与原因对应）",
   "TA/TR": "TR：完整回应「Traffic congestion」的全部问法，立场/判断清晰且前后一致（原因：私家车增长、规划不足；措施：公交投资、拥堵收费，与原因对应）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w1-train-passengers": {
  "id": "W-T1-07",
  "key": "w1-train-passengers",
  "skill": "writing",
  "task": 1,
  "type": "line-graph",
  "topic": "Train passengers in three cities",
  "difficulty": "Band 6.0",
  "week": 7,
  "meta": "Writing Task 1 · 折线图 Line Graph",
  "label": "Task 1 · 折线图 Line Graph",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 折线图 Line Graph · 三座城市火车乘客量",
  "prompt": "The line graph shows annual train passenger numbers, in millions, in three cities between 2012 and 2024. In City A, numbers rose steadily from 42 million to 68 million. In City B, they increased from 55 million to 63 million by 2018 before falling to 51 million. In City C, they remained between 28 and 31 million throughout the period. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：主题、单位与时间范围",
   "Overview：A 城持续增长并成为最高，B 城先升后降，C 城基本稳定",
   "主体段一：分组比较最高/最低或主要类别（带关键数据）",
   "主体段二：补充其余类别、例外与差距"
  ],
  "expressions": [
   "passenger numbers",
   "rise steadily",
   "throughout the period",
   "remain stable",
   "rise steadily",
   "reach a peak"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Train passengers in three cities」的主要特征（A 城持续增长并成为最高，B 城先升后降，C 城基本稳定），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Train passengers in three cities」的主要特征（A 城持续增长并成为最高，B 城先升后降，C 城基本稳定），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Train passengers in three cities」的主要特征（A 城持续增长并成为最高，B 城先升后降，C 城基本稳定），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-rental-prices": {
  "id": "W-T1-08",
  "key": "w1-rental-prices",
  "skill": "writing",
  "task": 1,
  "type": "line-graph",
  "topic": "Rental prices in two districts",
  "difficulty": "Band 6.0",
  "week": 8,
  "meta": "Writing Task 1 · 折线图 Line Graph",
  "label": "Task 1 · 折线图 Line Graph",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 折线图 Line Graph · 两区月租金变化",
  "prompt": "The line graph compares average monthly rents for one-bedroom flats in a city centre and its suburbs from 2015 to 2025. City-centre rents rose from £950 to £1,250 in 2020 and £1,580 in 2025. Suburban rents increased more slowly, from £720 to £860 and then £1,040. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：主题、单位与时间范围",
   "Overview：市中心租金始终更高且涨幅更大，两区差距扩大",
   "主体段一：分组比较最高/最低或主要类别（带关键数据）",
   "主体段二：补充其余类别、例外与差距"
  ],
  "expressions": [
   "monthly rent",
   "one-bedroom flat",
   "the gap widened",
   "increase more slowly",
   "rise steadily",
   "reach a peak"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Rental prices in two districts」的主要特征（市中心租金始终更高且涨幅更大，两区差距扩大），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Rental prices in two districts」的主要特征（市中心租金始终更高且涨幅更大，两区差距扩大），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Rental prices in two districts」的主要特征（市中心租金始终更高且涨幅更大，两区差距扩大），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-grocery-shopping": {
  "id": "W-T1-09",
  "key": "w1-grocery-shopping",
  "skill": "writing",
  "task": 1,
  "type": "line-graph",
  "topic": "Online and in-store grocery shopping",
  "difficulty": "Band 6.0",
  "week": 9,
  "meta": "Writing Task 1 · 折线图 Line Graph",
  "label": "Task 1 · 折线图 Line Graph",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 折线图 Line Graph · 线上与线下食品购物占比",
  "prompt": "The line graph shows the percentage of grocery shopping done online and in physical stores in one country from 2016 to 2026. Online shopping accounted for 9% in 2016, 24% in 2021 and 37% in 2026. Shopping in physical stores fell from 91% to 76% and then 63% over the same period. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：主题、单位与时间范围",
   "Overview：线上占比快速上升但仍低于线下，线下持续下降",
   "主体段一：分组比较最高/最低或主要类别（带关键数据）",
   "主体段二：补充其余类别、例外与差距"
  ],
  "expressions": [
   "account for",
   "physical stores",
   "over the same period",
   "still below",
   "rise steadily",
   "reach a peak"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Online and in-store grocery shopping」的主要特征（线上占比快速上升但仍低于线下，线下持续下降），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Online and in-store grocery shopping」的主要特征（线上占比快速上升但仍低于线下，线下持续下降），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Online and in-store grocery shopping」的主要特征（线上占比快速上升但仍低于线下，线下持续下降），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-garden-zoo-visitors": {
  "id": "W-T1-10",
  "key": "w1-garden-zoo-visitors",
  "skill": "writing",
  "task": 1,
  "type": "line-graph",
  "topic": "Monthly visitors to a garden and a zoo",
  "difficulty": "Band 6.0",
  "week": 10,
  "meta": "Writing Task 1 · 折线图 Line Graph",
  "label": "Task 1 · 折线图 Line Graph",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 折线图 Line Graph · 植物园与动物园月参观人数",
  "prompt": "The line graph shows monthly visitor numbers, in thousands, at a botanical garden and a zoo during 2024. Garden visitors rose from 18,000 in January to a peak of 74,000 in July, then fell to 22,000 in December. Zoo visitors ranged from 35,000 in January to 58,000 in August and ended the year at 38,000. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：主题、单位与时间范围",
   "Overview：两者夏季达峰，植物园季节波动明显大于动物园",
   "主体段一：分组比较最高/最低或主要类别（带关键数据）",
   "主体段二：补充其余类别、例外与差距"
  ],
  "expressions": [
   "reach a peak",
   "seasonal variation",
   "range from",
   "end the year at",
   "rise steadily",
   "reach a peak"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Monthly visitors to a garden and a zoo」的主要特征（两者夏季达峰，植物园季节波动明显大于动物园），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Monthly visitors to a garden and a zoo」的主要特征（两者夏季达峰，植物园季节波动明显大于动物园），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Monthly visitors to a garden and a zoo」的主要特征（两者夏季达峰，植物园季节波动明显大于动物园），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-employment-sectors": {
  "id": "W-T1-11",
  "key": "w1-employment-sectors",
  "skill": "writing",
  "task": 1,
  "type": "line-graph",
  "topic": "Employment by sector",
  "difficulty": "Band 6.0",
  "week": 11,
  "meta": "Writing Task 1 · 折线图 Line Graph",
  "label": "Task 1 · 折线图 Line Graph",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 折线图 Line Graph · 三大产业就业占比变化",
  "prompt": "The line graph shows the percentage of workers employed in agriculture, manufacturing and services in one country between 1990 and 2020. Agriculture fell from 34% to 11%, manufacturing declined from 29% to 18%, and services rose from 37% to 71% over the thirty years. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：主题、单位与时间范围",
   "Overview：服务业成为绝对主导，农业降幅最大",
   "主体段一：分组比较最高/最低或主要类别（带关键数据）",
   "主体段二：补充其余类别、例外与差距"
  ],
  "expressions": [
   "be employed in",
   "the service sector",
   "over three decades",
   "decline sharply",
   "rise steadily",
   "reach a peak"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Employment by sector」的主要特征（服务业成为绝对主导，农业降幅最大），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Employment by sector」的主要特征（服务业成为绝对主导，农业降幅最大），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Employment by sector」的主要特征（服务业成为绝对主导，农业降幅最大），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-smartphone-age": {
  "id": "W-T1-12",
  "key": "w1-smartphone-age",
  "skill": "writing",
  "task": 1,
  "type": "line-graph",
  "topic": "Smartphone ownership by age",
  "difficulty": "Band 6.0",
  "week": 12,
  "meta": "Writing Task 1 · 折线图 Line Graph",
  "label": "Task 1 · 折线图 Line Graph",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 折线图 Line Graph · 各年龄组智能手机拥有率",
  "prompt": "The line graph shows smartphone ownership among three age groups between 2013 and 2023. Ownership among people aged 18-34 rose from 72% to 96%, among those aged 35-54 from 54% to 91%, and among those aged 55 and over from 21% to 68%. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：主题、单位与时间范围",
   "Overview：各年龄组均上升，年长组增幅最大但仍最低",
   "主体段一：分组比较最高/最低或主要类别（带关键数据）",
   "主体段二：补充其余类别、例外与差距"
  ],
  "expressions": [
   "ownership rate",
   "age group",
   "the largest increase",
   "still the lowest",
   "rise steadily",
   "reach a peak"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Smartphone ownership by age」的主要特征（各年龄组均上升，年长组增幅最大但仍最低），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Smartphone ownership by age」的主要特征（各年龄组均上升，年长组增幅最大但仍最低），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Smartphone ownership by age」的主要特征（各年龄组均上升，年长组增幅最大但仍最低），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-carbon-per-capita": {
  "id": "W-T1-13",
  "key": "w1-carbon-per-capita",
  "skill": "writing",
  "task": 1,
  "type": "line-graph",
  "topic": "Carbon emissions per person",
  "difficulty": "Band 6.0",
  "week": 13,
  "meta": "Writing Task 1 · 折线图 Line Graph",
  "label": "Task 1 · 折线图 Line Graph",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 折线图 Line Graph · 四国人均碳排放",
  "prompt": "The line graph compares carbon dioxide emissions per person, in tonnes, in four countries between 2000 and 2020. Country A fell from 18 to 11 tonnes, Country B from 10 to 7, Country C rose from 3 to 6, and Country D remained at about 5 tonnes throughout. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：主题、单位与时间范围",
   "Overview：高排放国下降、低排放的 C 国上升，D 国保持稳定",
   "主体段一：分组比较最高/最低或主要类别（带关键数据）",
   "主体段二：补充其余类别、例外与差距"
  ],
  "expressions": [
   "emissions per person",
   "in tonnes",
   "remain at about",
   "throughout",
   "rise steadily",
   "reach a peak"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Carbon emissions per person」的主要特征（高排放国下降、低排放的 C 国上升，D 国保持稳定），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Carbon emissions per person」的主要特征（高排放国下降、低排放的 C 国上升，D 国保持稳定），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Carbon emissions per person」的主要特征（高排放国下降、低排放的 C 国上升，D 国保持稳定），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-subject-choice-gender": {
  "id": "W-T1-14",
  "key": "w1-subject-choice-gender",
  "skill": "writing",
  "task": 1,
  "type": "bar-chart",
  "topic": "Subject choices by gender",
  "difficulty": "Band 6.5",
  "week": 14,
  "meta": "Writing Task 1 · 柱状图 Bar Chart",
  "label": "Task 1 · 柱状图 Bar Chart",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 柱状图 Bar Chart · 男女学生选科比例",
  "prompt": "The bar chart shows the percentage of male and female students choosing four university subjects in 2024. Among female students, 62% chose biology, 24% physics, 71% art and 48% economics. The corresponding figures for male students were 45%, 58%, 29% and 55%. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：主题、单位与时间范围",
   "Overview：女生偏生物与艺术，男生偏物理，经济学差距最小",
   "主体段一：分组比较最高/最低或主要类别（带关键数据）",
   "主体段二：补充其余类别、例外与差距"
  ],
  "expressions": [
   "choose a subject",
   "corresponding figures",
   "a gender gap",
   "the smallest difference",
   "considerably higher than",
   "the corresponding figure"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Subject choices by gender」的主要特征（女生偏生物与艺术，男生偏物理，经济学差距最小），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Subject choices by gender」的主要特征（女生偏生物与艺术，男生偏物理，经济学差距最小），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Subject choices by gender」的主要特征（女生偏生物与艺术，男生偏物理，经济学差距最小），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-weekly-exercise": {
  "id": "W-T1-15",
  "key": "w1-weekly-exercise",
  "skill": "writing",
  "task": 1,
  "type": "bar-chart",
  "topic": "Weekly exercise by age",
  "difficulty": "Band 6.5",
  "week": 15,
  "meta": "Writing Task 1 · 柱状图 Bar Chart",
  "label": "Task 1 · 柱状图 Bar Chart",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 柱状图 Bar Chart · 各年龄组每周运动时长",
  "prompt": "The bar chart compares the average minutes of exercise per week for men and women in four age groups. Men aged 18-29 exercised for 210 minutes, those aged 30-44 for 160, those aged 45-59 for 130 and those aged 60 and over for 95. For women, the figures were 185, 150, 145 and 110 minutes respectively. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：主题、单位与时间范围",
   "Overview：运动量随年龄下降，年轻男性最高、年长女性反超男性",
   "主体段一：分组比较最高/最低或主要类别（带关键数据）",
   "主体段二：补充其余类别、例外与差距"
  ],
  "expressions": [
   "minutes per week",
   "on average",
   "decline with age",
   "overtake",
   "considerably higher than",
   "the corresponding figure"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Weekly exercise by age」的主要特征（运动量随年龄下降，年轻男性最高、年长女性反超男性），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Weekly exercise by age」的主要特征（运动量随年龄下降，年轻男性最高、年长女性反超男性），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Weekly exercise by age」的主要特征（运动量随年龄下降，年轻男性最高、年长女性反超男性），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-university-choice-reasons": {
  "id": "W-T1-16",
  "key": "w1-university-choice-reasons",
  "skill": "writing",
  "task": 1,
  "type": "bar-chart",
  "topic": "Reasons for choosing a university",
  "difficulty": "Band 6.5",
  "week": 16,
  "meta": "Writing Task 1 · 柱状图 Bar Chart",
  "label": "Task 1 · 柱状图 Bar Chart",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 柱状图 Bar Chart · 选择大学的原因变化",
  "prompt": "The bar chart shows the percentage of students who gave four reasons for choosing a university in 2014 and 2024. Course quality was chosen by 68% in 2014 and 61% in 2024, location by 45% and 52%, low fees by 31% and 49%, and university reputation by 57% and 44%. Students could choose more than one reason. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：主题、单位与时间范围",
   "Overview：学费与地点重要性上升，声誉与课程质量下降",
   "主体段一：分组比较最高/最低或主要类别（带关键数据）",
   "主体段二：补充其余类别、例外与差距"
  ],
  "expressions": [
   "give a reason",
   "low fees",
   "reputation",
   "choose more than one",
   "considerably higher than",
   "the corresponding figure"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Reasons for choosing a university」的主要特征（学费与地点重要性上升，声誉与课程质量下降），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Reasons for choosing a university」的主要特征（学费与地点重要性上升，声誉与课程质量下降），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Reasons for choosing a university」的主要特征（学费与地点重要性上升，声誉与课程质量下降），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-coffee-consumption": {
  "id": "W-T1-17",
  "key": "w1-coffee-consumption",
  "skill": "writing",
  "task": 1,
  "type": "bar-chart",
  "topic": "Coffee consumption in five countries",
  "difficulty": "Band 6.5",
  "week": 17,
  "meta": "Writing Task 1 · 柱状图 Bar Chart",
  "label": "Task 1 · 柱状图 Bar Chart",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 柱状图 Bar Chart · 五国咖啡消费量",
  "prompt": "The bar chart compares average coffee consumption, in cups per person per week, in five countries. People in Finland drank 21 cups, in Sweden 17, in Italy 14, in the United States 12 and in Japan 8. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：主题、单位与时间范围",
   "Overview：芬兰最高、日本最低，北欧两国居前",
   "主体段一：分组比较最高/最低或主要类别（带关键数据）",
   "主体段二：补充其余类别、例外与差距"
  ],
  "expressions": [
   "cups per person",
   "on average",
   "the highest figure",
   "be followed by",
   "considerably higher than",
   "the corresponding figure"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Coffee consumption in five countries」的主要特征（芬兰最高、日本最低，北欧两国居前），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Coffee consumption in five countries」的主要特征（芬兰最高、日本最低，北欧两国居前），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Coffee consumption in five countries」的主要特征（芬兰最高、日本最低，北欧两国居前），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-library-purposes": {
  "id": "W-T1-18",
  "key": "w1-library-purposes",
  "skill": "writing",
  "task": 1,
  "type": "bar-chart",
  "topic": "Reasons for library visits",
  "difficulty": "Band 6.5",
  "week": 18,
  "meta": "Writing Task 1 · 柱状图 Bar Chart",
  "label": "Task 1 · 柱状图 Bar Chart",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 柱状图 Bar Chart · 儿童与成人去图书馆的目的",
  "prompt": "The bar chart shows why children and adults visited a public library in 2024, as percentages of each group. Children went to borrow books (74%), attend activities (52%), study (28%) and use computers (19%). Adults went to borrow books (58%), attend activities (21%), study (36%) and use computers (44%). Visitors could give more than one reason. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：主题、单位与时间范围",
   "Overview：借书是两组首要目的，儿童重活动、成人重电脑与学习",
   "主体段一：分组比较最高/最低或主要类别（带关键数据）",
   "主体段二：补充其余类别、例外与差距"
  ],
  "expressions": [
   "borrow books",
   "attend activities",
   "more than one reason",
   "the main purpose",
   "considerably higher than",
   "the corresponding figure"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Reasons for library visits」的主要特征（借书是两组首要目的，儿童重活动、成人重电脑与学习），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Reasons for library visits」的主要特征（借书是两组首要目的，儿童重活动、成人重电脑与学习），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Reasons for library visits」的主要特征（借书是两组首要目的，儿童重活动、成人重电脑与学习），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-recycling-materials": {
  "id": "W-T1-19",
  "key": "w1-recycling-materials",
  "skill": "writing",
  "task": 1,
  "type": "bar-chart",
  "topic": "Recycling rates by material",
  "difficulty": "Band 6.5",
  "week": 19,
  "meta": "Writing Task 1 · 柱状图 Bar Chart",
  "label": "Task 1 · 柱状图 Bar Chart",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 柱状图 Bar Chart · 两镇不同材料回收率",
  "prompt": "The bar chart compares recycling rates for four materials in two towns. In Town A, 82% of paper, 76% of glass, 54% of plastic and 63% of metal were recycled. In Town B, the rates were 69%, 71%, 48% and 80% respectively. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：主题、单位与时间范围",
   "Overview：A 镇纸与塑料回收更高，B 镇金属最高，塑料两镇都最低",
   "主体段一：分组比较最高/最低或主要类别（带关键数据）",
   "主体段二：补充其余类别、例外与差距"
  ],
  "expressions": [
   "recycling rate",
   "respectively",
   "the lowest rate",
   "by contrast",
   "considerably higher than",
   "the corresponding figure"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Recycling rates by material」的主要特征（A 镇纸与塑料回收更高，B 镇金属最高，塑料两镇都最低），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Recycling rates by material」的主要特征（A 镇纸与塑料回收更高，B 镇金属最高，塑料两镇都最低），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Recycling rates by material」的主要特征（A 镇纸与塑料回收更高，B 镇金属最高，塑料两镇都最低），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-commuting-time": {
  "id": "W-T1-20",
  "key": "w1-commuting-time",
  "skill": "writing",
  "task": 1,
  "type": "bar-chart",
  "topic": "Commuting time by transport",
  "difficulty": "Band 6.5",
  "week": 20,
  "meta": "Writing Task 1 · 柱状图 Bar Chart",
  "label": "Task 1 · 柱状图 Bar Chart",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 柱状图 Bar Chart · 不同交通方式通勤时长",
  "prompt": "The bar chart shows the average one-way commuting time, in minutes, by five forms of transport in a large city. Travelling by bus took 52 minutes, by car 47, by train 38, by bicycle 29 and on foot 24. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：主题、单位与时间范围",
   "Overview：公交最慢、步行最快，火车快于汽车",
   "主体段一：分组比较最高/最低或主要类别（带关键数据）",
   "主体段二：补充其余类别、例外与差距"
  ],
  "expressions": [
   "one-way journey",
   "commuting time",
   "on foot",
   "faster than",
   "considerably higher than",
   "the corresponding figure"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Commuting time by transport」的主要特征（公交最慢、步行最快，火车快于汽车），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Commuting time by transport」的主要特征（公交最慢、步行最快，火车快于汽车），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Commuting time by transport」的主要特征（公交最慢、步行最快，火车快于汽车），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-island-electricity": {
  "id": "W-T1-21",
  "key": "w1-island-electricity",
  "skill": "writing",
  "task": 1,
  "type": "pie-chart",
  "topic": "Electricity sources on an island",
  "difficulty": "Band 6.5",
  "week": 21,
  "meta": "Writing Task 1 · 饼图 Pie Chart",
  "label": "Task 1 · 饼图 Pie Chart",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 饼图 Pie Chart · 海岛电力来源构成",
  "prompt": "The pie chart shows the sources of electricity on an island in 2024. Diesel generators provided 41% of electricity, solar panels 26%, wind turbines 18%, hydroelectric plants 9% and geothermal energy 6%. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：主题、单位与时间范围",
   "Overview：柴油仍占最大份额，太阳能与风能合计超过四成",
   "主体段一：分组比较最高/最低或主要类别（带关键数据）",
   "主体段二：补充其余类别、例外与差距"
  ],
  "expressions": [
   "diesel generators",
   "solar panels",
   "combined",
   "the largest source",
   "account for",
   "the largest proportion"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Electricity sources on an island」的主要特征（柴油仍占最大份额，太阳能与风能合计超过四成），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Electricity sources on an island」的主要特征（柴油仍占最大份额，太阳能与风能合计超过四成），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Electricity sources on an island」的主要特征（柴油仍占最大份额，太阳能与风能合计超过四成），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-student-budget": {
  "id": "W-T1-22",
  "key": "w1-student-budget",
  "skill": "writing",
  "task": 1,
  "type": "pie-chart",
  "topic": "Student monthly budget",
  "difficulty": "Band 6.5",
  "week": 22,
  "meta": "Writing Task 1 · 饼图 Pie Chart",
  "label": "Task 1 · 饼图 Pie Chart",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 饼图 Pie Chart · 学生月度预算构成",
  "prompt": "The pie chart shows how university students in one city spent their monthly budget in 2024. Rent took 44%, food 23%, transport 11%, study materials 9%, entertainment 8% and other items 5%. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：主题、单位与时间范围",
   "Overview：房租接近一半，食物次之，其余各项均在一成左右或以下",
   "主体段一：分组比较最高/最低或主要类别（带关键数据）",
   "主体段二：补充其余类别、例外与差距"
  ],
  "expressions": [
   "monthly budget",
   "rent",
   "study materials",
   "other items",
   "account for",
   "the largest proportion"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Student monthly budget」的主要特征（房租接近一半，食物次之，其余各项均在一成左右或以下），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Student monthly budget」的主要特征（房租接近一半，食物次之，其余各项均在一成左右或以下），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Student monthly budget」的主要特征（房租接近一半，食物次之，其余各项均在一成左右或以下），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-park-land-use": {
  "id": "W-T1-23",
  "key": "w1-park-land-use",
  "skill": "writing",
  "task": 1,
  "type": "pie-chart",
  "topic": "Land use in a national park",
  "difficulty": "Band 6.5",
  "week": 23,
  "meta": "Writing Task 1 · 饼图 Pie Chart",
  "label": "Task 1 · 饼图 Pie Chart",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 饼图 Pie Chart · 国家公园土地用途",
  "prompt": "The pie chart shows land use in a national park. Forest covered 46% of the park, grassland 24%, wetlands 13%, farmland 10%, and lakes and rivers 7%. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：主题、单位与时间范围",
   "Overview：森林近半，草原约四分之一，水域占比最小",
   "主体段一：分组比较最高/最低或主要类别（带关键数据）",
   "主体段二：补充其余类别、例外与差距"
  ],
  "expressions": [
   "be covered by",
   "grassland",
   "wetlands",
   "just under half",
   "account for",
   "the largest proportion"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Land use in a national park」的主要特征（森林近半，草原约四分之一，水域占比最小），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Land use in a national park」的主要特征（森林近半，草原约四分之一，水域占比最小），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Land use in a national park」的主要特征（森林近半，草原约四分之一，水域占比最小），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-tourist-reasons": {
  "id": "W-T1-24",
  "key": "w1-tourist-reasons",
  "skill": "writing",
  "task": 1,
  "type": "pie-chart",
  "topic": "Reasons for visiting a coastal town",
  "difficulty": "Band 6.5",
  "week": 24,
  "meta": "Writing Task 1 · 饼图 Pie Chart",
  "label": "Task 1 · 饼图 Pie Chart",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 饼图 Pie Chart · 游客到访海滨小镇的原因",
  "prompt": "The pie chart shows the main reason tourists gave for visiting a coastal town in a 2024 survey. Beaches were chosen by 39% of visitors, historic sites by 22%, food by 17%, outdoor activities by 14% and festivals by 8%. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：主题、单位与时间范围",
   "Overview：海滩是首要吸引力，历史景点与美食居中",
   "主体段一：分组比较最高/最低或主要类别（带关键数据）",
   "主体段二：补充其余类别、例外与差距"
  ],
  "expressions": [
   "the main reason",
   "historic sites",
   "outdoor activities",
   "be chosen by",
   "account for",
   "the largest proportion"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Reasons for visiting a coastal town」的主要特征（海滩是首要吸引力，历史景点与美食居中），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Reasons for visiting a coastal town」的主要特征（海滩是首要吸引力，历史景点与美食居中），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Reasons for visiting a coastal town」的主要特征（海滩是首要吸引力，历史景点与美食居中），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-office-waste": {
  "id": "W-T1-25",
  "key": "w1-office-waste",
  "skill": "writing",
  "task": 1,
  "type": "pie-chart",
  "topic": "Office waste composition",
  "difficulty": "Band 6.5",
  "week": 25,
  "meta": "Writing Task 1 · 饼图 Pie Chart",
  "label": "Task 1 · 饼图 Pie Chart",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 饼图 Pie Chart · 办公楼垃圾构成",
  "prompt": "The pie chart shows the composition of waste produced by an office building in one month. Paper made up 34% of the waste, food waste 27%, plastic 18%, glass 9%, metal 7% and other materials 5%. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：主题、单位与时间范围",
   "Overview：纸张与食物垃圾合计超过六成",
   "主体段一：分组比较最高/最低或主要类别（带关键数据）",
   "主体段二：补充其余类别、例外与差距"
  ],
  "expressions": [
   "make up",
   "food waste",
   "combined",
   "composition",
   "account for",
   "the largest proportion"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Office waste composition」的主要特征（纸张与食物垃圾合计超过六成），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Office waste composition」的主要特征（纸张与食物垃圾合计超过六成），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Office waste composition」的主要特征（纸张与食物垃圾合计超过六成），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-after-school-time": {
  "id": "W-T1-26",
  "key": "w1-after-school-time",
  "skill": "writing",
  "task": 1,
  "type": "pie-chart",
  "topic": "After-school activities",
  "difficulty": "Band 6.5",
  "week": 26,
  "meta": "Writing Task 1 · 饼图 Pie Chart",
  "label": "Task 1 · 饼图 Pie Chart",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 饼图 Pie Chart · 儿童放学后活动时间构成",
  "prompt": "The pie chart shows how children aged 8-12 in one town spent their time after school on weekdays. Homework took 31% of the time, outdoor play 26%, screen-based entertainment 24%, organised sports 12% and reading for pleasure 7%. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：主题、单位与时间范围",
   "Overview：作业占比最高，户外玩耍与屏幕娱乐接近，阅读最少",
   "主体段一：分组比较最高/最低或主要类别（带关键数据）",
   "主体段二：补充其余类别、例外与差距"
  ],
  "expressions": [
   "after school",
   "outdoor play",
   "screen-based entertainment",
   "reading for pleasure",
   "account for",
   "the largest proportion"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「After-school activities」的主要特征（作业占比最高，户外玩耍与屏幕娱乐接近，阅读最少），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「After-school activities」的主要特征（作业占比最高，户外玩耍与屏幕娱乐接近，阅读最少），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「After-school activities」的主要特征（作业占比最高，户外玩耍与屏幕娱乐接近，阅读最少），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-city-climate-table": {
  "id": "W-T1-27",
  "key": "w1-city-climate-table",
  "skill": "writing",
  "task": 1,
  "type": "table",
  "topic": "Climate in three cities",
  "difficulty": "Band 7.0",
  "week": 27,
  "meta": "Writing Task 1 · 表格 Table",
  "label": "Task 1 · 表格 Table",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 表格 Table · 三座城市气候数据表",
  "prompt": "The table compares average temperatures and rainfall in three cities in January and July. City A averaged 4°C with 68 mm of rain in January and 24°C with 35 mm in July. City B averaged 11°C and 92 mm in January and 29°C and 18 mm in July. City C averaged -2°C and 41 mm in January and 19°C and 77 mm in July. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：主题、单位与时间范围",
   "Overview：B 城最暖且冬季最湿，C 城夏季降雨最多、冬季最冷",
   "主体段一：分组比较最高/最低或主要类别（带关键数据）",
   "主体段二：补充其余类别、例外与差距"
  ],
  "expressions": [
   "average temperature",
   "rainfall",
   "in millimetres",
   "the wettest",
   "in comparison with",
   "on average"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Climate in three cities」的主要特征（B 城最暖且冬季最湿，C 城夏季降雨最多、冬季最冷），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Climate in three cities」的主要特征（B 城最暖且冬季最湿，C 城夏季降雨最多、冬季最冷），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Climate in three cities」的主要特征（B 城最暖且冬季最湿，C 城夏季降雨最多、冬季最冷），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-library-branches": {
  "id": "W-T1-28",
  "key": "w1-library-branches",
  "skill": "writing",
  "task": 1,
  "type": "table",
  "topic": "Facilities in four library branches",
  "difficulty": "Band 7.0",
  "week": 28,
  "meta": "Writing Task 1 · 表格 Table",
  "label": "Task 1 · 表格 Table",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 表格 Table · 四家图书馆分馆设施",
  "prompt": "The table gives information about four branches of a city library. The Central branch has 420 seats, 85 computers and opens 72 hours a week. The North branch has 180 seats, 40 computers and opens 54 hours. The East branch has 240 seats, 35 computers and opens 60 hours. The South branch has 150 seats, 55 computers and opens 48 hours. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：主题、单位与时间范围",
   "Overview：中央馆规模与开放时长居首，南馆电脑多但开放最短",
   "主体段一：分组比较最高/最低或主要类别（带关键数据）",
   "主体段二：补充其余类别、例外与差距"
  ],
  "expressions": [
   "seats",
   "opening hours",
   "branch",
   "the longest hours",
   "in comparison with",
   "on average"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Facilities in four library branches」的主要特征（中央馆规模与开放时长居首，南馆电脑多但开放最短），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Facilities in four library branches」的主要特征（中央馆规模与开放时长居首，南馆电脑多但开放最短），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Facilities in four library branches」的主要特征（中央馆规模与开放时长居首，南馆电脑多但开放最短），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-theatre-tickets": {
  "id": "W-T1-29",
  "key": "w1-theatre-tickets",
  "skill": "writing",
  "task": 1,
  "type": "table",
  "topic": "Theatre ticket prices",
  "difficulty": "Band 7.0",
  "week": 29,
  "meta": "Writing Task 1 · 表格 Table",
  "label": "Task 1 · 表格 Table",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 表格 Table · 剧院票价表",
  "prompt": "The table shows theatre ticket prices, in pounds, for three groups on weekdays and at weekends. Adults paid £28 on weekdays and £36 at weekends, children paid £14 and £18, and senior citizens paid £20 and £25. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：主题、单位与时间范围",
   "Overview：周末票价全面更高，儿童票始终为成人票一半",
   "主体段一：分组比较最高/最低或主要类别（带关键数据）",
   "主体段二：补充其余类别、例外与差距"
  ],
  "expressions": [
   "ticket prices",
   "senior citizens",
   "at weekends",
   "half the price",
   "in comparison with",
   "on average"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Theatre ticket prices」的主要特征（周末票价全面更高，儿童票始终为成人票一半），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Theatre ticket prices」的主要特征（周末票价全面更高，儿童票始终为成人票一半），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Theatre ticket prices」的主要特征（周末票价全面更高，儿童票始终为成人票一半），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-appliance-ownership": {
  "id": "W-T1-30",
  "key": "w1-appliance-ownership",
  "skill": "writing",
  "task": 1,
  "type": "table",
  "topic": "Household appliance ownership",
  "difficulty": "Band 7.0",
  "week": 30,
  "meta": "Writing Task 1 · 表格 Table",
  "label": "Task 1 · 表格 Table",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 表格 Table · 家电拥有率变化表",
  "prompt": "The table shows the percentage of households owning four items in one country in 2005 and 2025. Refrigerator ownership rose from 89% to 97%, washing machines from 72% to 88%, computers from 41% to 83% and air conditioners from 18% to 56%. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：主题、单位与时间范围",
   "Overview：四项均上升，空调与电脑增幅最大、冰箱接近普及",
   "主体段一：分组比较最高/最低或主要类别（带关键数据）",
   "主体段二：补充其余类别、例外与差距"
  ],
  "expressions": [
   "household ownership",
   "air conditioner",
   "nearly universal",
   "the biggest rise",
   "in comparison with",
   "on average"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Household appliance ownership」的主要特征（四项均上升，空调与电脑增幅最大、冰箱接近普及），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Household appliance ownership」的主要特征（四项均上升，空调与电脑增幅最大、冰箱接近普及），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Household appliance ownership」的主要特征（四项均上升，空调与电脑增幅最大、冰箱接近普及），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-regional-tourism": {
  "id": "W-T1-31",
  "key": "w1-regional-tourism",
  "skill": "writing",
  "task": 1,
  "type": "table",
  "topic": "Tourism in four regions",
  "difficulty": "Band 7.0",
  "week": 31,
  "meta": "Writing Task 1 · 表格 Table",
  "label": "Task 1 · 表格 Table",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 表格 Table · 四地区旅游数据表",
  "prompt": "The table compares tourism in four regions in 2024. The coast received 5.2 million visitors who stayed 4.1 nights on average; the mountains 2.8 million and 3.4 nights; the capital 6.7 million and 2.6 nights; and the countryside 1.9 million and 5.0 nights. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：主题、单位与时间范围",
   "Overview：首都游客最多但停留最短，乡村游客最少但停留最久",
   "主体段一：分组比较最高/最低或主要类别（带关键数据）",
   "主体段二：补充其余类别、例外与差距"
  ],
  "expressions": [
   "receive visitors",
   "average stay",
   "nights",
   "by contrast",
   "in comparison with",
   "on average"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Tourism in four regions」的主要特征（首都游客最多但停留最短，乡村游客最少但停留最久），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Tourism in four regions」的主要特征（首都游客最多但停留最短，乡村游客最少但停留最久），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Tourism in four regions」的主要特征（首都游客最多但停留最短，乡村游客最少但停留最久），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-cereal-nutrition": {
  "id": "W-T1-32",
  "key": "w1-cereal-nutrition",
  "skill": "writing",
  "task": 1,
  "type": "table",
  "topic": "Nutrition in three cereals",
  "difficulty": "Band 7.0",
  "week": 32,
  "meta": "Writing Task 1 · 表格 Table",
  "label": "Task 1 · 表格 Table",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 表格 Table · 三种早餐谷物营养表",
  "prompt": "The table compares the nutritional content of three breakfast cereals per 100 grams. Cereal A contains 380 kilocalories, 7 grams of protein, 22 grams of sugar and 4 grams of fibre. Cereal B contains 350 kilocalories, 11 grams of protein, 9 grams of sugar and 12 grams of fibre. Cereal C contains 410 kilocalories, 6 grams of protein, 28 grams of sugar and 3 grams of fibre. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：主题、单位与时间范围",
   "Overview：B 的蛋白与纤维最高、糖最低，C 热量与糖最高",
   "主体段一：分组比较最高/最低或主要类别（带关键数据）",
   "主体段二：补充其余类别、例外与差距"
  ],
  "expressions": [
   "per 100 grams",
   "protein",
   "fibre",
   "sugar content",
   "in comparison with",
   "on average"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Nutrition in three cereals」的主要特征（B 的蛋白与纤维最高、糖最低，C 热量与糖最高），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Nutrition in three cereals」的主要特征（B 的蛋白与纤维最高、糖最低，C 热量与糖最高），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Nutrition in three cereals」的主要特征（B 的蛋白与纤维最高、糖最低，C 热量与糖最高），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-town-employment": {
  "id": "W-T1-33",
  "key": "w1-town-employment",
  "skill": "writing",
  "task": 1,
  "type": "table",
  "topic": "Employment in a town",
  "difficulty": "Band 7.0",
  "week": 33,
  "meta": "Writing Task 1 · 表格 Table",
  "label": "Task 1 · 表格 Table",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 表格 Table · 小镇就业结构表",
  "prompt": "The table shows the number of people employed in four sectors in a town in 2010 and 2020, with a forecast for 2030. Manufacturing employed 8,400 people in 2010, 6,900 in 2020 and is forecast to employ 5,600 in 2030. Retail employed 5,100, 5,800 and a forecast 6,200. Healthcare employed 3,600, 4,900 and a forecast 6,400. Tourism employed 2,200, 3,100 and a forecast 4,000. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：主题、单位与时间范围",
   "Overview：制造业持续萎缩，医疗与旅游增长最快并将反超零售",
   "主体段一：分组比较最高/最低或主要类别（带关键数据）",
   "主体段二：补充其余类别、例外与差距"
  ],
  "expressions": [
   "be forecast to",
   "healthcare",
   "retail",
   "overtake",
   "in comparison with",
   "on average"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Employment in a town」的主要特征（制造业持续萎缩，医疗与旅游增长最快并将反超零售），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Employment in a town」的主要特征（制造业持续萎缩，医疗与旅游增长最快并将反超零售），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Employment in a town」的主要特征（制造业持续萎缩，医疗与旅游增长最快并将反超零售），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-olive-oil": {
  "id": "W-T1-34",
  "key": "w1-olive-oil",
  "skill": "writing",
  "task": 1,
  "type": "process",
  "topic": "Producing olive oil",
  "difficulty": "Band 7.0",
  "week": 34,
  "meta": "Writing Task 1 · 流程图 Process",
  "label": "Task 1 · 流程图 Process",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 流程图 Process · 橄榄油生产流程",
  "prompt": "The diagram shows how olive oil is produced. Ripe olives are harvested and washed to remove leaves and dirt. They are then crushed into a paste, which is slowly mixed so that oil droplets join together. The paste is pressed, separating the oil from water and solid waste. Finally, the oil is filtered and bottled. Summarise the information by selecting and reporting the main features.",
  "outline": [
   "改写题干：说明流程对象与起止",
   "Overview：概括阶段数与总体走向",
   "主体段一：前半程步骤（采摘清洗、压榨成糊、搅拌聚合、压榨分离、过滤装瓶）",
   "主体段二：后半程步骤与最终结果"
  ],
  "expressions": [
   "ripe olives",
   "be crushed into a paste",
   "oil droplets",
   "be filtered",
   "be then + past participle",
   "finally"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Producing olive oil」的主要特征（采摘清洗、压榨成糊、搅拌聚合、压榨分离、过滤装瓶），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Producing olive oil」的主要特征（采摘清洗、压榨成糊、搅拌聚合、压榨分离、过滤装瓶），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Producing olive oil」的主要特征（采摘清洗、压榨成糊、搅拌聚合、压榨分离、过滤装瓶），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-water-purification": {
  "id": "W-T1-35",
  "key": "w1-water-purification",
  "skill": "writing",
  "task": 1,
  "type": "process",
  "topic": "Purifying drinking water",
  "difficulty": "Band 7.0",
  "week": 35,
  "meta": "Writing Task 1 · 流程图 Process",
  "label": "Task 1 · 流程图 Process",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 流程图 Process · 饮用水净化流程",
  "prompt": "The diagram shows how river water is purified for a town supply. Water is pumped from the river into storage tanks, where large particles settle. It then passes through sand filters and is treated with chlorine to kill bacteria. After quality tests, the clean water is pumped to homes and businesses. Summarise the information by selecting and reporting the main features.",
  "outline": [
   "改写题干：说明流程对象与起止",
   "Overview：概括阶段数与总体走向",
   "主体段一：前半程步骤（抽水沉淀、砂滤、氯消毒、质检后输送到用户）",
   "主体段二：后半程步骤与最终结果"
  ],
  "expressions": [
   "storage tanks",
   "settle",
   "be treated with chlorine",
   "quality tests",
   "be then + past participle",
   "finally"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Purifying drinking water」的主要特征（抽水沉淀、砂滤、氯消毒、质检后输送到用户），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Purifying drinking water」的主要特征（抽水沉淀、砂滤、氯消毒、质检后输送到用户），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Purifying drinking water」的主要特征（抽水沉淀、砂滤、氯消毒、质检后输送到用户），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-recycled-paper": {
  "id": "W-T1-36",
  "key": "w1-recycled-paper",
  "skill": "writing",
  "task": 1,
  "type": "process",
  "topic": "Making recycled paper",
  "difficulty": "Band 7.0",
  "week": 36,
  "meta": "Writing Task 1 · 流程图 Process",
  "label": "Task 1 · 流程图 Process",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 流程图 Process · 再生纸制造流程",
  "prompt": "The diagram shows how recycled paper is made. Used paper is collected, sorted and mixed with water to form a pulp. Ink and dirt are removed from the pulp, which is then cleaned and bleached. The pulp is spread on a moving screen, pressed to remove water, dried and cut into sheets. Summarise the information by selecting and reporting the main features.",
  "outline": [
   "改写题干：说明流程对象与起止",
   "Overview：概括阶段数与总体走向",
   "主体段一：前半程步骤（回收分拣、制浆去墨、漂白、铺网压榨干燥裁切）",
   "主体段二：后半程步骤与最终结果"
  ],
  "expressions": [
   "form a pulp",
   "ink removal",
   "be bleached",
   "cut into sheets",
   "be then + past participle",
   "finally"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Making recycled paper」的主要特征（回收分拣、制浆去墨、漂白、铺网压榨干燥裁切），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Making recycled paper」的主要特征（回收分拣、制浆去墨、漂白、铺网压榨干燥裁切），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Making recycled paper」的主要特征（回收分拣、制浆去墨、漂白、铺网压榨干燥裁切），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-salmon-life-cycle": {
  "id": "W-T1-37",
  "key": "w1-salmon-life-cycle",
  "skill": "writing",
  "task": 1,
  "type": "process",
  "topic": "Life cycle of salmon",
  "difficulty": "Band 7.0",
  "week": 37,
  "meta": "Writing Task 1 · 流程图 Process",
  "label": "Task 1 · 流程图 Process",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 流程图 Process · 鲑鱼生命周期",
  "prompt": "The diagram shows the life cycle of salmon. Adult salmon lay eggs in shallow river gravel. The eggs hatch into young fish, which remain in the river for about a year before swimming downstream to the sea. There they grow for several years. Mature salmon then return to the river where they were born in order to breed. Summarise the information by selecting and reporting the main features.",
  "outline": [
   "改写题干：说明流程对象与起止",
   "Overview：概括阶段数与总体走向",
   "主体段一：前半程步骤（河中产卵孵化、幼鱼入海生长、成鱼洄游繁殖的循环）",
   "主体段二：后半程步骤与最终结果"
  ],
  "expressions": [
   "lay eggs",
   "hatch",
   "swim downstream",
   "return to breed",
   "be then + past participle",
   "finally"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Life cycle of salmon」的主要特征（河中产卵孵化、幼鱼入海生长、成鱼洄游繁殖的循环），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Life cycle of salmon」的主要特征（河中产卵孵化、幼鱼入海生长、成鱼洄游繁殖的循环），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Life cycle of salmon」的主要特征（河中产卵孵化、幼鱼入海生长、成鱼洄游繁殖的循环），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-geothermal-power": {
  "id": "W-T1-38",
  "key": "w1-geothermal-power",
  "skill": "writing",
  "task": 1,
  "type": "process",
  "topic": "Geothermal electricity generation",
  "difficulty": "Band 7.0",
  "week": 38,
  "meta": "Writing Task 1 · 流程图 Process",
  "label": "Task 1 · 流程图 Process",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 流程图 Process · 地热发电流程",
  "prompt": "The diagram shows how a geothermal power station generates electricity. Cold water is pumped deep underground, where hot rocks heat it and turn it into steam. The steam rises through a pipe and drives a turbine connected to a generator. After passing through the turbine, the steam is cooled back into water and pumped underground again. Summarise the information by selecting and reporting the main features.",
  "outline": [
   "改写题干：说明流程对象与起止",
   "Overview：概括阶段数与总体走向",
   "主体段一：前半程步骤（冷水注入地下受热成蒸汽、驱动涡轮发电、冷凝后循环）",
   "主体段二：后半程步骤与最终结果"
  ],
  "expressions": [
   "hot rocks",
   "steam",
   "drive a turbine",
   "be cooled back into water",
   "be then + past participle",
   "finally"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Geothermal electricity generation」的主要特征（冷水注入地下受热成蒸汽、驱动涡轮发电、冷凝后循环），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Geothermal electricity generation」的主要特征（冷水注入地下受热成蒸汽、驱动涡轮发电、冷凝后循环），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Geothermal electricity generation」的主要特征（冷水注入地下受热成蒸汽、驱动涡轮发电、冷凝后循环），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-cheese-production": {
  "id": "W-T1-39",
  "key": "w1-cheese-production",
  "skill": "writing",
  "task": 1,
  "type": "process",
  "topic": "Making cheese from milk",
  "difficulty": "Band 7.0",
  "week": 39,
  "meta": "Writing Task 1 · 流程图 Process",
  "label": "Task 1 · 流程图 Process",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 流程图 Process · 奶酪制作流程",
  "prompt": "The diagram shows how cheese is made from milk. Fresh milk is heated and a starter culture is added. The milk thickens into curds, which are cut into small pieces so that liquid whey can drain away. The curds are pressed into moulds, salted and left to mature for several months before being packaged and sold. Summarise the information by selecting and reporting the main features.",
  "outline": [
   "改写题干：说明流程对象与起止",
   "Overview：概括阶段数与总体走向",
   "主体段一：前半程步骤（加热加菌、凝结切块、排乳清、压模盐渍熟成）",
   "主体段二：后半程步骤与最终结果"
  ],
  "expressions": [
   "starter culture",
   "curds",
   "whey",
   "be left to mature",
   "be then + past participle",
   "finally"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Making cheese from milk」的主要特征（加热加菌、凝结切块、排乳清、压模盐渍熟成），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Making cheese from milk」的主要特征（加热加菌、凝结切块、排乳清、压模盐渍熟成），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Making cheese from milk」的主要特征（加热加菌、凝结切块、排乳清、压模盐渍熟成），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-park-redevelopment": {
  "id": "W-T1-40",
  "key": "w1-park-redevelopment",
  "skill": "writing",
  "task": 1,
  "type": "map",
  "topic": "Town park redevelopment",
  "difficulty": "Band 7.5",
  "week": 40,
  "meta": "Writing Task 1 · 地图题 Map",
  "label": "Task 1 · 地图题 Map",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 地图题 Map · 城镇公园改造地图",
  "prompt": "The maps show a town park in 2005 and after redevelopment. In 2005, a lake occupied the centre, tennis courts were in the north-east corner, and a car park stood by the southern entrance. After redevelopment, the lake is smaller, the tennis courts have been replaced by a skate park, a cafe has been built beside the lake, and the car park has moved to the western entrance. Woodland in the north-west remains unchanged. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：说明地点与两个时间/方案",
   "Overview：概括最显著的布局变化",
   "主体段一：按方位描述主要变化（湖面缩小、网球场变滑板公园、停车场西移，林地不变）",
   "主体段二：补充未变化部分并对比"
  ],
  "expressions": [
   "occupy the centre",
   "be replaced by",
   "beside the lake",
   "remain unchanged",
   "be replaced by",
   "remain unchanged"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Town park redevelopment」的主要特征（湖面缩小、网球场变滑板公园、停车场西移，林地不变），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Town park redevelopment」的主要特征（湖面缩小、网球场变滑板公园、停车场西移，林地不变），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Town park redevelopment」的主要特征（湖面缩小、网球场变滑板公园、停车场西移，林地不变），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-campus-expansion": {
  "id": "W-T1-41",
  "key": "w1-campus-expansion",
  "skill": "writing",
  "task": 1,
  "type": "map",
  "topic": "University campus expansion",
  "difficulty": "Band 7.5",
  "week": 41,
  "meta": "Writing Task 1 · 地图题 Map",
  "label": "Task 1 · 地图题 Map",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 地图题 Map · 大学校园扩建地图",
  "prompt": "The maps show a university campus in 2015 and its planned layout for 2030. In 2015, lecture buildings stood in the centre, student housing was in the east, and playing fields covered the north. By 2030, a new library will replace part of the playing fields, student housing will expand southwards, and a bus station will be built at the western entrance. The central lecture buildings will remain. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：说明地点与两个时间/方案",
   "Overview：概括最显著的布局变化",
   "主体段一：按方位描述主要变化（北侧球场建新图书馆、宿舍南扩、西门建公交站）",
   "主体段二：补充未变化部分并对比"
  ],
  "expressions": [
   "planned layout",
   "expand southwards",
   "be built",
   "will remain",
   "be replaced by",
   "remain unchanged"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「University campus expansion」的主要特征（北侧球场建新图书馆、宿舍南扩、西门建公交站），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「University campus expansion」的主要特征（北侧球场建新图书馆、宿舍南扩、西门建公交站），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「University campus expansion」的主要特征（北侧球场建新图书馆、宿舍南扩、西门建公交站），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-coastal-village": {
  "id": "W-T1-42",
  "key": "w1-coastal-village",
  "skill": "writing",
  "task": 1,
  "type": "map",
  "topic": "Coastal village development",
  "difficulty": "Band 7.5",
  "week": 42,
  "meta": "Writing Task 1 · 地图题 Map",
  "label": "Task 1 · 地图题 Map",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 地图题 Map · 海滨村庄二十年变化",
  "prompt": "The maps show a coastal village in 2000 and today. In 2000, fishing boats used a small harbour in the south, houses lined the main road, and farmland covered the north. Today, the harbour has been enlarged for tourist boats, hotels stand along the eastern beach, and much of the northern farmland has become a nature reserve. The village school beside the main road is unchanged. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：说明地点与两个时间/方案",
   "Overview：概括最显著的布局变化",
   "主体段一：按方位描述主要变化（渔港扩为旅游港、东岸建酒店、北部农田变自然保护区）",
   "主体段二：补充未变化部分并对比"
  ],
  "expressions": [
   "line the main road",
   "be enlarged",
   "nature reserve",
   "along the beach",
   "be replaced by",
   "remain unchanged"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Coastal village development」的主要特征（渔港扩为旅游港、东岸建酒店、北部农田变自然保护区），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Coastal village development」的主要特征（渔港扩为旅游港、东岸建酒店、北部农田变自然保护区），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Coastal village development」的主要特征（渔港扩为旅游港、东岸建酒店、北部农田变自然保护区），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-shopping-centre": {
  "id": "W-T1-43",
  "key": "w1-shopping-centre",
  "skill": "writing",
  "task": 1,
  "type": "map",
  "topic": "Shopping centre changes",
  "difficulty": "Band 7.5",
  "week": 43,
  "meta": "Writing Task 1 · 地图题 Map",
  "label": "Task 1 · 地图题 Map",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 地图题 Map · 购物中心楼层变化",
  "prompt": "The plans show the ground floor of a shopping centre before and after renovation. Before renovation, a supermarket occupied the whole eastern side, small shops lined the northern corridor, and the food court was beside the southern entrance. After renovation, the supermarket is half its former size, a cinema occupies the north-east corner, and the food court has moved to the centre. The southern entrance remains in the same place. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：说明地点与两个时间/方案",
   "Overview：概括最显著的布局变化",
   "主体段一：按方位描述主要变化（超市缩小、东北角建影院、美食广场移至中央）",
   "主体段二：补充未变化部分并对比"
  ],
  "expressions": [
   "occupy",
   "half its former size",
   "corridor",
   "in the same place",
   "be replaced by",
   "remain unchanged"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Shopping centre changes」的主要特征（超市缩小、东北角建影院、美食广场移至中央），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Shopping centre changes」的主要特征（超市缩小、东北角建影院、美食广场移至中央），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Shopping centre changes」的主要特征（超市缩小、东北角建影院、美食广场移至中央），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-island-tourism-plan": {
  "id": "W-T1-44",
  "key": "w1-island-tourism-plan",
  "skill": "writing",
  "task": 1,
  "type": "map",
  "topic": "Proposed island tourist facilities",
  "difficulty": "Band 7.5",
  "week": 44,
  "meta": "Writing Task 1 · 地图题 Map",
  "label": "Task 1 · 地图题 Map",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 地图题 Map · 海岛旅游设施规划图",
  "prompt": "The map shows an island and a proposed plan for tourist facilities. At present, the island has a village in the west, a lighthouse on the northern cliffs and farmland in the centre. Under the plan, a hotel and marina will be built on the southern beach, a visitor centre will stand near the lighthouse, and walking paths will cross the farmland to connect the village with the beach. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：说明地点与两个时间/方案",
   "Overview：概括最显著的布局变化",
   "主体段一：按方位描述主要变化（南岸建酒店与码头、灯塔旁建游客中心、步道贯穿农田）",
   "主体段二：补充未变化部分并对比"
  ],
  "expressions": [
   "proposed plan",
   "marina",
   "walking paths",
   "connect with",
   "be replaced by",
   "remain unchanged"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Proposed island tourist facilities」的主要特征（南岸建酒店与码头、灯塔旁建游客中心、步道贯穿农田），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Proposed island tourist facilities」的主要特征（南岸建酒店与码头、灯塔旁建游客中心、步道贯穿农田），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Proposed island tourist facilities」的主要特征（南岸建酒店与码头、灯塔旁建游客中心、步道贯穿农田），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-school-grounds": {
  "id": "W-T1-45",
  "key": "w1-school-grounds",
  "skill": "writing",
  "task": 1,
  "type": "map",
  "topic": "School grounds redesign",
  "difficulty": "Band 7.5",
  "week": 45,
  "meta": "Writing Task 1 · 地图题 Map",
  "label": "Task 1 · 地图题 Map",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · 地图题 Map · 校园场地重新设计",
  "prompt": "The maps show school grounds in 2012 and today. In 2012, a concrete playground covered most of the site, with classrooms along the northern edge and a small garden in the south-east. Today, part of the playground has become an outdoor classroom and vegetable beds, trees have been planted along the western fence, and a cycle shelter stands beside the main gate. The classroom block is unchanged. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  "outline": [
   "改写题干：说明地点与两个时间/方案",
   "Overview：概括最显著的布局变化",
   "主体段一：按方位描述主要变化（混凝土操场部分变户外课堂与菜畦，西侧种树、校门建车棚）",
   "主体段二：补充未变化部分并对比"
  ],
  "expressions": [
   "concrete playground",
   "vegetable beds",
   "cycle shelter",
   "along the fence",
   "be replaced by",
   "remain unchanged"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「School grounds redesign」的主要特征（混凝土操场部分变户外课堂与菜畦，西侧种树、校门建车棚），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「School grounds redesign」的主要特征（混凝土操场部分变户外课堂与菜畦，西侧种树、校门建车棚），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「School grounds redesign」的主要特征（混凝土操场部分变户外课堂与菜畦，西侧种树、校门建车棚），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-friend-visit-letter": {
  "id": "W-T1-46",
  "key": "w1-friend-visit-letter",
  "skill": "writing",
  "task": 1,
  "type": "gt-letter",
  "topic": "Letter inviting a friend to stay",
  "difficulty": "Band 7.5",
  "week": 46,
  "meta": "Writing Task 1 · GT 书信 Letter",
  "label": "Task 1 · GT 书信 Letter",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · GT 书信 Letter · 致朋友：邀请来住",
  "prompt": "A friend from another country is planning to visit your city. Write a letter to your friend. In your letter: invite your friend to stay with you; suggest two places you could visit together; explain what your friend should bring for the weather. Write at least 150 words. You do NOT need to write any addresses. Begin your letter as follows: Dear ...,",
  "outline": [
   "称呼与开头：点明写信目的",
   "主体段一：交代背景与具体情况",
   "主体段二：逐一覆盖题目要点并补充细节",
   "结尾：礼貌收束（非正式书信：邀请入住、建议两处游览、提醒衣物）"
  ],
  "expressions": [
   "stay with me",
   "places to visit",
   "bring warm clothes",
   "looking forward to",
   "I am writing to",
   "I would be grateful if you could"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Letter inviting a friend to stay」的主要特征（非正式书信：邀请入住、建议两处游览、提醒衣物），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Letter inviting a friend to stay」的主要特征（非正式书信：邀请入住、建议两处游览、提醒衣物），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Letter inviting a friend to stay」的主要特征（非正式书信：邀请入住、建议两处游览、提醒衣物），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-hotel-complaint-letter": {
  "id": "W-T1-47",
  "key": "w1-hotel-complaint-letter",
  "skill": "writing",
  "task": 1,
  "type": "gt-letter",
  "topic": "Letter complaining to a hotel",
  "difficulty": "Band 7.5",
  "week": 47,
  "meta": "Writing Task 1 · GT 书信 Letter",
  "label": "Task 1 · GT 书信 Letter",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · GT 书信 Letter · 致酒店经理：投诉噪音",
  "prompt": "You recently stayed at a hotel and were disturbed by noise from building work early every morning. Write a letter to the hotel manager. In your letter: explain when you stayed and what the problem was; describe how it affected your stay; say what you would like the hotel to do. Write at least 150 words. You do NOT need to write any addresses. Begin your letter as follows: Dear Sir or Madam,",
  "outline": [
   "称呼与开头：点明写信目的",
   "主体段一：交代背景与具体情况",
   "主体段二：逐一覆盖题目要点并补充细节",
   "结尾：礼貌收束（正式投诉信：说明入住时间与噪音问题、影响、诉求）"
  ],
  "expressions": [
   "be disturbed by",
   "building work",
   "affect my stay",
   "a partial refund",
   "I am writing to",
   "I would be grateful if you could"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Letter complaining to a hotel」的主要特征（正式投诉信：说明入住时间与噪音问题、影响、诉求），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Letter complaining to a hotel」的主要特征（正式投诉信：说明入住时间与噪音问题、影响、诉求），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Letter complaining to a hotel」的主要特征（正式投诉信：说明入住时间与噪音问题、影响、诉求），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-working-hours-letter": {
  "id": "W-T1-48",
  "key": "w1-working-hours-letter",
  "skill": "writing",
  "task": 1,
  "type": "gt-letter",
  "topic": "Letter requesting flexible hours",
  "difficulty": "Band 7.5",
  "week": 48,
  "meta": "Writing Task 1 · GT 书信 Letter",
  "label": "Task 1 · GT 书信 Letter",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · GT 书信 Letter · 致雇主：申请弹性工时",
  "prompt": "You would like to change your working hours so that you can attend a part-time course. Write a letter to your employer. In your letter: explain which course you want to take; say how you would like your hours to change; explain how the change would benefit the company. Write at least 150 words. You do NOT need to write any addresses. Begin your letter as follows: Dear ...,",
  "outline": [
   "称呼与开头：点明写信目的",
   "主体段一：交代背景与具体情况",
   "主体段二：逐一覆盖题目要点并补充细节",
   "结尾：礼貌收束（半正式书信：说明课程、期望工时调整、对公司的益处）"
  ],
  "expressions": [
   "part-time course",
   "flexible hours",
   "benefit the company",
   "make up the time",
   "I am writing to",
   "I would be grateful if you could"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Letter requesting flexible hours」的主要特征（半正式书信：说明课程、期望工时调整、对公司的益处），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Letter requesting flexible hours」的主要特征（半正式书信：说明课程、期望工时调整、对公司的益处），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Letter requesting flexible hours」的主要特征（半正式书信：说明课程、期望工时调整、对公司的益处），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-apology-letter": {
  "id": "W-T1-49",
  "key": "w1-apology-letter",
  "skill": "writing",
  "task": 1,
  "type": "gt-letter",
  "topic": "Letter apologising to a friend",
  "difficulty": "Band 7.5",
  "week": 49,
  "meta": "Writing Task 1 · GT 书信 Letter",
  "label": "Task 1 · GT 书信 Letter",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · GT 书信 Letter · 致朋友：为错过生日致歉",
  "prompt": "You were unable to attend a close friend's birthday party. Write a letter to your friend. In your letter: apologise for missing the party; explain why you could not go; suggest another time to celebrate together. Write at least 150 words. You do NOT need to write any addresses. Begin your letter as follows: Dear ...,",
  "outline": [
   "称呼与开头：点明写信目的",
   "主体段一：交代背景与具体情况",
   "主体段二：逐一覆盖题目要点并补充细节",
   "结尾：礼貌收束（非正式致歉信：道歉、解释原因、另约庆祝）"
  ],
  "expressions": [
   "apologise for",
   "be unable to attend",
   "make it up to you",
   "celebrate together",
   "I am writing to",
   "I would be grateful if you could"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Letter apologising to a friend」的主要特征（非正式致歉信：道歉、解释原因、另约庆祝），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Letter apologising to a friend」的主要特征（非正式致歉信：道歉、解释原因、另约庆祝），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Letter apologising to a friend」的主要特征（非正式致歉信：道歉、解释原因、另约庆祝），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-bus-stop-letter": {
  "id": "W-T1-50",
  "key": "w1-bus-stop-letter",
  "skill": "writing",
  "task": 1,
  "type": "gt-letter",
  "topic": "Letter suggesting a bus stop improvement",
  "difficulty": "Band 7.5",
  "week": 50,
  "meta": "Writing Task 1 · GT 书信 Letter",
  "label": "Task 1 · GT 书信 Letter",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · GT 书信 Letter · 致市政部门：建议改善公交站",
  "prompt": "The bus stop near your home is in poor condition and has no shelter. Write a letter to your local council. In your letter: describe the current problems; explain how they affect local residents; suggest improvements you would like to see. Write at least 150 words. You do NOT need to write any addresses. Begin your letter as follows: Dear Sir or Madam,",
  "outline": [
   "称呼与开头：点明写信目的",
   "主体段一：交代背景与具体情况",
   "主体段二：逐一覆盖题目要点并补充细节",
   "结尾：礼貌收束（正式建议信：描述公交站问题、居民影响、改善建议）"
  ],
  "expressions": [
   "in poor condition",
   "no shelter",
   "local residents",
   "install lighting",
   "I am writing to",
   "I would be grateful if you could"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Letter suggesting a bus stop improvement」的主要特征（正式建议信：描述公交站问题、居民影响、改善建议），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Letter suggesting a bus stop improvement」的主要特征（正式建议信：描述公交站问题、居民影响、改善建议），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Letter suggesting a bus stop improvement」的主要特征（正式建议信：描述公交站问题、居民影响、改善建议），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-pet-care-letter": {
  "id": "W-T1-51",
  "key": "w1-pet-care-letter",
  "skill": "writing",
  "task": 1,
  "type": "gt-letter",
  "topic": "Letter asking a neighbour for help",
  "difficulty": "Band 7.5",
  "week": 51,
  "meta": "Writing Task 1 · GT 书信 Letter",
  "label": "Task 1 · GT 书信 Letter",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · GT 书信 Letter · 致邻居：请帮忙照看宠物",
  "prompt": "You are going on holiday and would like your neighbour to look after your cat. Write a letter to your neighbour. In your letter: explain when you will be away; describe what your cat needs each day; say how you will thank your neighbour. Write at least 150 words. You do NOT need to write any addresses. Begin your letter as follows: Dear ...,",
  "outline": [
   "称呼与开头：点明写信目的",
   "主体段一：交代背景与具体情况",
   "主体段二：逐一覆盖题目要点并补充细节",
   "结尾：礼貌收束（友好书信：说明出行时间、猫的日常需求、致谢方式）"
  ],
  "expressions": [
   "look after",
   "be away",
   "feed twice a day",
   "in return",
   "I am writing to",
   "I would be grateful if you could"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Letter asking a neighbour for help」的主要特征（友好书信：说明出行时间、猫的日常需求、致谢方式），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Letter asking a neighbour for help」的主要特征（友好书信：说明出行时间、猫的日常需求、致谢方式），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Letter asking a neighbour for help」的主要特征（友好书信：说明出行时间、猫的日常需求、致谢方式），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w1-volunteer-letter": {
  "id": "W-T1-52",
  "key": "w1-volunteer-letter",
  "skill": "writing",
  "task": 1,
  "type": "gt-letter",
  "topic": "Letter asking about volunteering",
  "difficulty": "Band 7.5",
  "week": 52,
  "meta": "Writing Task 1 · GT 书信 Letter",
  "label": "Task 1 · GT 书信 Letter",
  "minutes": 20,
  "minWords": 150,
  "title": "Writing Task 1 · GT 书信 Letter · 致慈善机构：询问志愿者机会",
  "prompt": "You would like to volunteer at a local charity that supports elderly people. Write a letter to the charity. In your letter: explain why you want to volunteer; describe the skills and experience you can offer; ask about training and the hours required. Write at least 150 words. You do NOT need to write any addresses. Begin your letter as follows: Dear Sir or Madam,",
  "outline": [
   "称呼与开头：点明写信目的",
   "主体段一：交代背景与具体情况",
   "主体段二：逐一覆盖题目要点并补充细节",
   "结尾：礼貌收束（正式询问信：志愿动机、可提供技能、培训与时长）"
  ],
  "expressions": [
   "volunteer",
   "elderly people",
   "skills and experience",
   "training required",
   "I am writing to",
   "I would be grateful if you could"
  ],
  "scoring": {
   "TA": "TA/TR：完整覆盖「Letter asking about volunteering」的主要特征（正式询问信：志愿动机、可提供技能、培训与时长），Overview 清晰，数据/步骤/要点无遗漏",
   "TR": "TA/TR：完整覆盖「Letter asking about volunteering」的主要特征（正式询问信：志愿动机、可提供技能、培训与时长），Overview 清晰，数据/步骤/要点无遗漏",
   "TA/TR": "TA/TR：完整覆盖「Letter asking about volunteering」的主要特征（正式询问信：志愿动机、可提供技能、培训与时长），Overview 清晰，数据/步骤/要点无遗漏",
   "CC": "CC：段落按逻辑分组（总述→分组比较/顺序/方位），衔接自然不堆砌连接词",
   "LR": "LR：准确使用本题型词汇与话题搭配，比例/趋势/方位表达多样",
   "GRA": "GRA：时态与题意一致，比较结构、被动语态与复杂句准确"
  },
  "checks": [
   "Overview 概括最显著特征，而非逐项抄录",
   "关键数据/步骤/要点完整且准确",
   "分组或顺序逻辑清楚",
   "检查时态、单位、比较结构与拼写"
  ]
 },
 "w2-free-university": {
  "id": "W-T2-05",
  "key": "w2-free-university",
  "skill": "writing",
  "task": 2,
  "type": "opinion",
  "topic": "Free university education",
  "difficulty": "Band 6.0",
  "week": 5,
  "meta": "Writing Task 2 · 观点类 Opinion",
  "label": "Task 2 · 观点类 Opinion",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 观点类 Opinion · 大学教育应否免费",
  "prompt": "Some people believe that university education should be free for all students. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：改写题目并亮明立场",
   "主体段一：核心理由+解释+例子",
   "主体段二：让步对方观点并反驳/限定",
   "结论：重申立场",
   "论证要点参考：机会公平与人才培养；财政负担与名额竞争的让步"
  ],
  "expressions": [
   "tuition fees",
   "equal access",
   "public funding",
   "graduate employment",
   "I largely agree that",
   "a further argument is that"
  ],
  "scoring": {
   "TA": "TR：完整回应「Free university education」的全部问法，立场/判断清晰且前后一致（机会公平与人才培养；财政负担与名额竞争的让步）",
   "TR": "TR：完整回应「Free university education」的全部问法，立场/判断清晰且前后一致（机会公平与人才培养；财政负担与名额竞争的让步）",
   "TA/TR": "TR：完整回应「Free university education」的全部问法，立场/判断清晰且前后一致（机会公平与人才培养；财政负担与名额竞争的让步）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-foreign-language-primary": {
  "id": "W-T2-06",
  "key": "w2-foreign-language-primary",
  "skill": "writing",
  "task": 2,
  "type": "opinion",
  "topic": "Foreign languages in primary school",
  "difficulty": "Band 6.0",
  "week": 6,
  "meta": "Writing Task 2 · 观点类 Opinion",
  "label": "Task 2 · 观点类 Opinion",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 观点类 Opinion · 小学应否学外语",
  "prompt": "Children should begin learning a foreign language in primary school rather than waiting until secondary school. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：改写题目并亮明立场",
   "主体段一：核心理由+解释+例子",
   "主体段二：让步对方观点并反驳/限定",
   "结论：重申立场",
   "论证要点参考：儿童语言敏感期与文化意识；师资与母语基础的让步"
  ],
  "expressions": [
   "foreign language",
   "primary school",
   "language acquisition",
   "mother tongue",
   "I largely agree that",
   "a further argument is that"
  ],
  "scoring": {
   "TA": "TR：完整回应「Foreign languages in primary school」的全部问法，立场/判断清晰且前后一致（儿童语言敏感期与文化意识；师资与母语基础的让步）",
   "TR": "TR：完整回应「Foreign languages in primary school」的全部问法，立场/判断清晰且前后一致（儿童语言敏感期与文化意识；师资与母语基础的让步）",
   "TA/TR": "TR：完整回应「Foreign languages in primary school」的全部问法，立场/判断清晰且前后一致（儿童语言敏感期与文化意识；师资与母语基础的让步）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-four-day-week": {
  "id": "W-T2-07",
  "key": "w2-four-day-week",
  "skill": "writing",
  "task": 2,
  "type": "opinion",
  "topic": "Four-day working week",
  "difficulty": "Band 6.0",
  "week": 7,
  "meta": "Writing Task 2 · 观点类 Opinion",
  "label": "Task 2 · 观点类 Opinion",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 观点类 Opinion · 雇主应否实行四天工作制",
  "prompt": "Employers should allow all employees to work four days a week instead of five. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：改写题目并亮明立场",
   "主体段一：核心理由+解释+例子",
   "主体段二：让步对方观点并反驳/限定",
   "结论：重申立场",
   "论证要点参考：效率与健康、吸引人才；服务行业覆盖与成本的让步"
  ],
  "expressions": [
   "four-day week",
   "productivity",
   "employee wellbeing",
   "staff coverage",
   "I largely agree that",
   "a further argument is that"
  ],
  "scoring": {
   "TA": "TR：完整回应「Four-day working week」的全部问法，立场/判断清晰且前后一致（效率与健康、吸引人才；服务行业覆盖与成本的让步）",
   "TR": "TR：完整回应「Four-day working week」的全部问法，立场/判断清晰且前后一致（效率与健康、吸引人才；服务行业覆盖与成本的让步）",
   "TA/TR": "TR：完整回应「Four-day working week」的全部问法，立场/判断清晰且前后一致（效率与健康、吸引人才；服务行业覆盖与成本的让步）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-closing-zoos": {
  "id": "W-T2-08",
  "key": "w2-closing-zoos",
  "skill": "writing",
  "task": 2,
  "type": "opinion",
  "topic": "Closing zoos",
  "difficulty": "Band 6.0",
  "week": 8,
  "meta": "Writing Task 2 · 观点类 Opinion",
  "label": "Task 2 · 观点类 Opinion",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 观点类 Opinion · 动物园应否关闭",
  "prompt": "Zoos serve no useful purpose in modern society and should all be closed. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：改写题目并亮明立场",
   "主体段一：核心理由+解释+例子",
   "主体段二：让步对方观点并反驳/限定",
   "结论：重申立场",
   "论证要点参考：动物福利与圈养问题；保护繁育与教育的让步"
  ],
  "expressions": [
   "animal welfare",
   "captivity",
   "conservation breeding",
   "endangered species",
   "I largely agree that",
   "a further argument is that"
  ],
  "scoring": {
   "TA": "TR：完整回应「Closing zoos」的全部问法，立场/判断清晰且前后一致（动物福利与圈养问题；保护繁育与教育的让步）",
   "TR": "TR：完整回应「Closing zoos」的全部问法，立场/判断清晰且前后一致（动物福利与圈养问题；保护繁育与教育的让步）",
   "TA/TR": "TR：完整回应「Closing zoos」的全部问法，立场/判断清晰且前后一致（动物福利与圈养问题；保护繁育与教育的让步）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-advertising-children": {
  "id": "W-T2-09",
  "key": "w2-advertising-children",
  "skill": "writing",
  "task": 2,
  "type": "opinion",
  "topic": "Advertising aimed at children",
  "difficulty": "Band 6.0",
  "week": 9,
  "meta": "Writing Task 2 · 观点类 Opinion",
  "label": "Task 2 · 观点类 Opinion",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 观点类 Opinion · 应否禁止面向儿童的广告",
  "prompt": "Advertising aimed at children should be banned. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：改写题目并亮明立场",
   "主体段一：核心理由+解释+例子",
   "主体段二：让步对方观点并反驳/限定",
   "结论：重申立场",
   "论证要点参考：儿童易受影响与健康消费；企业自由与家长责任的让步"
  ],
  "expressions": [
   "advertising",
   "impressionable",
   "unhealthy food",
   "parental responsibility",
   "I largely agree that",
   "a further argument is that"
  ],
  "scoring": {
   "TA": "TR：完整回应「Advertising aimed at children」的全部问法，立场/判断清晰且前后一致（儿童易受影响与健康消费；企业自由与家长责任的让步）",
   "TR": "TR：完整回应「Advertising aimed at children」的全部问法，立场/判断清晰且前后一致（儿童易受影响与健康消费；企业自由与家长责任的让步）",
   "TA/TR": "TR：完整回应「Advertising aimed at children」的全部问法，立场/判断清晰且前后一致（儿童易受影响与健康消费；企业自由与家长责任的让步）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-later-retirement": {
  "id": "W-T2-10",
  "key": "w2-later-retirement",
  "skill": "writing",
  "task": 2,
  "type": "opinion",
  "topic": "Later retirement",
  "difficulty": "Band 6.0",
  "week": 10,
  "meta": "Writing Task 2 · 观点类 Opinion",
  "label": "Task 2 · 观点类 Opinion",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 观点类 Opinion · 寿命延长与推迟退休",
  "prompt": "As people live longer, they should be expected to retire at a later age. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：改写题目并亮明立场",
   "主体段一：核心理由+解释+例子",
   "主体段二：让步对方观点并反驳/限定",
   "结论：重申立场",
   "论证要点参考：养老金压力与经验价值；体力行业与健康差异的让步"
  ],
  "expressions": [
   "life expectancy",
   "retirement age",
   "pension system",
   "physical labour",
   "I largely agree that",
   "a further argument is that"
  ],
  "scoring": {
   "TA": "TR：完整回应「Later retirement」的全部问法，立场/判断清晰且前后一致（养老金压力与经验价值；体力行业与健康差异的让步）",
   "TR": "TR：完整回应「Later retirement」的全部问法，立场/判断清晰且前后一致（养老金压力与经验价值；体力行业与健康差异的让步）",
   "TA/TR": "TR：完整回应「Later retirement」的全部问法，立场/判断清晰且前后一致（养老金压力与经验价值；体力行业与健康差异的让步）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-space-exploration": {
  "id": "W-T2-11",
  "key": "w2-space-exploration",
  "skill": "writing",
  "task": 2,
  "type": "opinion",
  "topic": "Spending on space exploration",
  "difficulty": "Band 6.0",
  "week": 11,
  "meta": "Writing Task 2 · 观点类 Opinion",
  "label": "Task 2 · 观点类 Opinion",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 观点类 Opinion · 太空探索是否浪费资金",
  "prompt": "Spending large amounts of money on space exploration is a waste of resources. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：改写题目并亮明立场",
   "主体段一：核心理由+解释+例子",
   "主体段二：让步对方观点并反驳/限定",
   "结论：重申立场",
   "论证要点参考：科技溢出与科学认知；地球问题优先的让步"
  ],
  "expressions": [
   "space exploration",
   "scientific research",
   "technological spin-offs",
   "public resources",
   "I largely agree that",
   "a further argument is that"
  ],
  "scoring": {
   "TA": "TR：完整回应「Spending on space exploration」的全部问法，立场/判断清晰且前后一致（科技溢出与科学认知；地球问题优先的让步）",
   "TR": "TR：完整回应「Spending on space exploration」的全部问法，立场/判断清晰且前后一致（科技溢出与科学认知；地球问题优先的让步）",
   "TA/TR": "TR：完整回应「Spending on space exploration」的全部问法，立场/判断清晰且前后一致（科技溢出与科学认知；地球问题优先的让步）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-school-uniforms": {
  "id": "W-T2-12",
  "key": "w2-school-uniforms",
  "skill": "writing",
  "task": 2,
  "type": "opinion",
  "topic": "School uniforms",
  "difficulty": "Band 6.0",
  "week": 12,
  "meta": "Writing Task 2 · 观点类 Opinion",
  "label": "Task 2 · 观点类 Opinion",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 观点类 Opinion · 学生应否穿校服",
  "prompt": "All school students should be required to wear a uniform. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：改写题目并亮明立场",
   "主体段一：核心理由+解释+例子",
   "主体段二：让步对方观点并反驳/限定",
   "结论：重申立场",
   "论证要点参考：减少攀比与归属感；个性表达与费用的让步"
  ],
  "expressions": [
   "school uniform",
   "peer pressure",
   "sense of belonging",
   "self-expression",
   "I largely agree that",
   "a further argument is that"
  ],
  "scoring": {
   "TA": "TR：完整回应「School uniforms」的全部问法，立场/判断清晰且前后一致（减少攀比与归属感；个性表达与费用的让步）",
   "TR": "TR：完整回应「School uniforms」的全部问法，立场/判断清晰且前后一致（减少攀比与归属感；个性表达与费用的让步）",
   "TA/TR": "TR：完整回应「School uniforms」的全部问法，立场/判断清晰且前后一致（减少攀比与归属感；个性表达与费用的让步）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-sugary-drinks-tax": {
  "id": "W-T2-13",
  "key": "w2-sugary-drinks-tax",
  "skill": "writing",
  "task": 2,
  "type": "opinion",
  "topic": "Taxing sugary drinks",
  "difficulty": "Band 6.0",
  "week": 13,
  "meta": "Writing Task 2 · 观点类 Opinion",
  "label": "Task 2 · 观点类 Opinion",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 观点类 Opinion · 应否对含糖饮料重税",
  "prompt": "Governments should introduce heavy taxes on sugary drinks to improve public health. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：改写题目并亮明立场",
   "主体段一：核心理由+解释+例子",
   "主体段二：让步对方观点并反驳/限定",
   "结论：重申立场",
   "论证要点参考：减少糖摄入与医疗负担；低收入群体负担的让步"
  ],
  "expressions": [
   "sugary drinks",
   "public health",
   "obesity",
   "healthcare costs",
   "I largely agree that",
   "a further argument is that"
  ],
  "scoring": {
   "TA": "TR：完整回应「Taxing sugary drinks」的全部问法，立场/判断清晰且前后一致（减少糖摄入与医疗负担；低收入群体负担的让步）",
   "TR": "TR：完整回应「Taxing sugary drinks」的全部问法，立场/判断清晰且前后一致（减少糖摄入与医疗负担；低收入群体负担的让步）",
   "TA/TR": "TR：完整回应「Taxing sugary drinks」的全部问法，立场/判断清晰且前后一致（减少糖摄入与医疗负担；低收入群体负担的让步）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-city-countryside-young": {
  "id": "W-T2-14",
  "key": "w2-city-countryside-young",
  "skill": "writing",
  "task": 2,
  "type": "discussion",
  "topic": "City or countryside for young adults",
  "difficulty": "Band 6.5",
  "week": 14,
  "meta": "Writing Task 2 · 讨论类 Discussion",
  "label": "Task 2 · 讨论类 Discussion",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 讨论类 Discussion · 年轻人住城市还是乡村",
  "prompt": "Some people think young adults benefit more from living in a city, while others believe life in the countryside is better for them. Discuss both views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：引出争议",
   "主体段一：第一种观点+理由+例子",
   "主体段二：第二种观点+理由+例子",
   "个人立场段+结论",
   "论证要点参考：城市：就业与社交；乡村：成本与健康；结合职业阶段下结论"
  ],
  "expressions": [
   "job opportunities",
   "cost of living",
   "social life",
   "quality of life",
   "on the one hand",
   "in my view"
  ],
  "scoring": {
   "TA": "TR：完整回应「City or countryside for young adults」的全部问法，立场/判断清晰且前后一致（城市：就业与社交；乡村：成本与健康；结合职业阶段下结论）",
   "TR": "TR：完整回应「City or countryside for young adults」的全部问法，立场/判断清晰且前后一致（城市：就业与社交；乡村：成本与健康；结合职业阶段下结论）",
   "TA/TR": "TR：完整回应「City or countryside for young adults」的全部问法，立场/判断清晰且前后一致（城市：就业与社交；乡村：成本与健康；结合职业阶段下结论）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-salary-satisfaction": {
  "id": "W-T2-15",
  "key": "w2-salary-satisfaction",
  "skill": "writing",
  "task": 2,
  "type": "discussion",
  "topic": "Salary versus job satisfaction",
  "difficulty": "Band 6.5",
  "week": 15,
  "meta": "Writing Task 2 · 讨论类 Discussion",
  "label": "Task 2 · 讨论类 Discussion",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 讨论类 Discussion · 选工作看薪资还是满足感",
  "prompt": "Some people choose a job mainly for its salary, while others value job satisfaction more highly. Discuss both views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：引出争议",
   "主体段一：第一种观点+理由+例子",
   "主体段二：第二种观点+理由+例子",
   "个人立场段+结论",
   "论证要点参考：薪资保障生活与选择；满足感影响长期投入；两者平衡"
  ],
  "expressions": [
   "salary",
   "job satisfaction",
   "career choice",
   "long-term motivation",
   "on the one hand",
   "in my view"
  ],
  "scoring": {
   "TA": "TR：完整回应「Salary versus job satisfaction」的全部问法，立场/判断清晰且前后一致（薪资保障生活与选择；满足感影响长期投入；两者平衡）",
   "TR": "TR：完整回应「Salary versus job satisfaction」的全部问法，立场/判断清晰且前后一致（薪资保障生活与选择；满足感影响长期投入；两者平衡）",
   "TA/TR": "TR：完整回应「Salary versus job satisfaction」的全部问法，立场/判断清晰且前后一致（薪资保障生活与选择；满足感影响长期投入；两者平衡）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-behaviour-responsibility": {
  "id": "W-T2-16",
  "key": "w2-behaviour-responsibility",
  "skill": "writing",
  "task": 2,
  "type": "discussion",
  "topic": "Responsibility for children behaviour",
  "difficulty": "Band 6.5",
  "week": 16,
  "meta": "Writing Task 2 · 讨论类 Discussion",
  "label": "Task 2 · 讨论类 Discussion",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 讨论类 Discussion · 儿童行为谁负责",
  "prompt": "Some people believe parents are responsible for teaching children how to behave, while others think schools should take this responsibility. Discuss both views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：引出争议",
   "主体段一：第一种观点+理由+例子",
   "主体段二：第二种观点+理由+例子",
   "个人立场段+结论",
   "论证要点参考：家长以身作则与早期影响；学校规则与同伴环境；共同责任"
  ],
  "expressions": [
   "parental responsibility",
   "discipline",
   "role models",
   "school rules",
   "on the one hand",
   "in my view"
  ],
  "scoring": {
   "TA": "TR：完整回应「Responsibility for children behaviour」的全部问法，立场/判断清晰且前后一致（家长以身作则与早期影响；学校规则与同伴环境；共同责任）",
   "TR": "TR：完整回应「Responsibility for children behaviour」的全部问法，立场/判断清晰且前后一致（家长以身作则与早期影响；学校规则与同伴环境；共同责任）",
   "TA/TR": "TR：完整回应「Responsibility for children behaviour」的全部问法，立场/判断清晰且前后一致（家长以身作则与早期影响；学校规则与同伴环境；共同责任）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-online-traditional-news": {
  "id": "W-T2-17",
  "key": "w2-online-traditional-news",
  "skill": "writing",
  "task": 2,
  "type": "discussion",
  "topic": "Online versus traditional news",
  "difficulty": "Band 6.5",
  "week": 17,
  "meta": "Writing Task 2 · 讨论类 Discussion",
  "label": "Task 2 · 讨论类 Discussion",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 讨论类 Discussion · 网络新闻与传统媒体",
  "prompt": "Some people prefer to get news online, while others trust traditional newspapers and television more. Discuss both views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：引出争议",
   "主体段一：第一种观点+理由+例子",
   "主体段二：第二种观点+理由+例子",
   "个人立场段+结论",
   "论证要点参考：网络速度与多样；传统媒体核查与深度；媒介素养立场"
  ],
  "expressions": [
   "online news",
   "traditional media",
   "misinformation",
   "editorial standards",
   "on the one hand",
   "in my view"
  ],
  "scoring": {
   "TA": "TR：完整回应「Online versus traditional news」的全部问法，立场/判断清晰且前后一致（网络速度与多样；传统媒体核查与深度；媒介素养立场）",
   "TR": "TR：完整回应「Online versus traditional news」的全部问法，立场/判断清晰且前后一致（网络速度与多样；传统媒体核查与深度；媒介素养立场）",
   "TA/TR": "TR：完整回应「Online versus traditional news」的全部问法，立场/判断清晰且前后一致（网络速度与多样；传统媒体核查与深度；媒介素养立场）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-competition-cooperation": {
  "id": "W-T2-18",
  "key": "w2-competition-cooperation",
  "skill": "writing",
  "task": 2,
  "type": "discussion",
  "topic": "Competition versus cooperation",
  "difficulty": "Band 6.5",
  "week": 18,
  "meta": "Writing Task 2 · 讨论类 Discussion",
  "label": "Task 2 · 讨论类 Discussion",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 讨论类 Discussion · 竞争与合作孰更重要",
  "prompt": "Some people believe competition is the best way to motivate students and workers, while others argue that cooperation produces better results. Discuss both views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：引出争议",
   "主体段一：第一种观点+理由+例子",
   "主体段二：第二种观点+理由+例子",
   "个人立场段+结论",
   "论证要点参考：竞争激励个人表现；合作解决复杂问题；场景化结论"
  ],
  "expressions": [
   "competition",
   "cooperation",
   "motivation",
   "teamwork",
   "on the one hand",
   "in my view"
  ],
  "scoring": {
   "TA": "TR：完整回应「Competition versus cooperation」的全部问法，立场/判断清晰且前后一致（竞争激励个人表现；合作解决复杂问题；场景化结论）",
   "TR": "TR：完整回应「Competition versus cooperation」的全部问法，立场/判断清晰且前后一致（竞争激励个人表现；合作解决复杂问题；场景化结论）",
   "TA/TR": "TR：完整回应「Competition versus cooperation」的全部问法，立场/判断清晰且前后一致（竞争激励个人表现；合作解决复杂问题；场景化结论）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-owning-renting": {
  "id": "W-T2-19",
  "key": "w2-owning-renting",
  "skill": "writing",
  "task": 2,
  "type": "discussion",
  "topic": "Owning versus renting a home",
  "difficulty": "Band 6.5",
  "week": 19,
  "meta": "Writing Task 2 · 讨论类 Discussion",
  "label": "Task 2 · 讨论类 Discussion",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 讨论类 Discussion · 买房与租房之争",
  "prompt": "Some people think it is better to buy a home, while others prefer to rent throughout their lives. Discuss both views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：引出争议",
   "主体段一：第一种观点+理由+例子",
   "主体段二：第二种观点+理由+例子",
   "个人立场段+结论",
   "论证要点参考：买房稳定与资产；租房灵活与低首付；结合收入与城市"
  ],
  "expressions": [
   "home ownership",
   "rent",
   "mortgage",
   "financial flexibility",
   "on the one hand",
   "in my view"
  ],
  "scoring": {
   "TA": "TR：完整回应「Owning versus renting a home」的全部问法，立场/判断清晰且前后一致（买房稳定与资产；租房灵活与低首付；结合收入与城市）",
   "TR": "TR：完整回应「Owning versus renting a home」的全部问法，立场/判断清晰且前后一致（买房稳定与资产；租房灵活与低首付；结合收入与城市）",
   "TA/TR": "TR：完整回应「Owning versus renting a home」的全部问法，立场/判断清晰且前后一致（买房稳定与资产；租房灵活与低首付；结合收入与城市）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-punishment-rehabilitation": {
  "id": "W-T2-20",
  "key": "w2-punishment-rehabilitation",
  "skill": "writing",
  "task": 2,
  "type": "discussion",
  "topic": "Punishment versus rehabilitation",
  "difficulty": "Band 6.5",
  "week": 20,
  "meta": "Writing Task 2 · 讨论类 Discussion",
  "label": "Task 2 · 讨论类 Discussion",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 讨论类 Discussion · 惩罚与改造罪犯",
  "prompt": "Some people believe criminals should receive strict punishments, while others think rehabilitation is more effective. Discuss both views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：引出争议",
   "主体段一：第一种观点+理由+例子",
   "主体段二：第二种观点+理由+例子",
   "个人立场段+结论",
   "论证要点参考：惩罚威慑与公正；改造降低再犯；按罪行区分"
  ],
  "expressions": [
   "strict punishment",
   "rehabilitation",
   "reoffending",
   "deterrent",
   "on the one hand",
   "in my view"
  ],
  "scoring": {
   "TA": "TR：完整回应「Punishment versus rehabilitation」的全部问法，立场/判断清晰且前后一致（惩罚威慑与公正；改造降低再犯；按罪行区分）",
   "TR": "TR：完整回应「Punishment versus rehabilitation」的全部问法，立场/判断清晰且前后一致（惩罚威慑与公正；改造降低再犯；按罪行区分）",
   "TA/TR": "TR：完整回应「Punishment versus rehabilitation」的全部问法，立场/判断清晰且前后一致（惩罚威慑与公正；改造降低再犯；按罪行区分）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-practical-academic-subjects": {
  "id": "W-T2-21",
  "key": "w2-practical-academic-subjects",
  "skill": "writing",
  "task": 2,
  "type": "discussion",
  "topic": "Practical versus academic subjects",
  "difficulty": "Band 6.5",
  "week": 21,
  "meta": "Writing Task 2 · 讨论类 Discussion",
  "label": "Task 2 · 讨论类 Discussion",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 讨论类 Discussion · 实用技能与学术科目",
  "prompt": "Some people think schools should focus on practical skills, while others believe academic subjects are more important. Discuss both views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：引出争议",
   "主体段一：第一种观点+理由+例子",
   "主体段二：第二种观点+理由+例子",
   "个人立场段+结论",
   "论证要点参考：实用技能就业与生活；学术科目思维与升学；课程平衡"
  ],
  "expressions": [
   "practical skills",
   "academic subjects",
   "employability",
   "critical thinking",
   "on the one hand",
   "in my view"
  ],
  "scoring": {
   "TA": "TR：完整回应「Practical versus academic subjects」的全部问法，立场/判断清晰且前后一致（实用技能就业与生活；学术科目思维与升学；课程平衡）",
   "TR": "TR：完整回应「Practical versus academic subjects」的全部问法，立场/判断清晰且前后一致（实用技能就业与生活；学术科目思维与升学；课程平衡）",
   "TA/TR": "TR：完整回应「Practical versus academic subjects」的全部问法，立场/判断清晰且前后一致（实用技能就业与生活；学术科目思维与升学；课程平衡）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-studying-abroad": {
  "id": "W-T2-22",
  "key": "w2-studying-abroad",
  "skill": "writing",
  "task": 2,
  "type": "advantages-disadvantages",
  "topic": "Studying abroad",
  "difficulty": "Band 6.5",
  "week": 22,
  "meta": "Writing Task 2 · 利弊类 Advantages & Disadvantages",
  "label": "Task 2 · 利弊类 Advantages & Disadvantages",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 利弊类 Advantages & Disadvantages · 出国留学利弊",
  "prompt": "Increasing numbers of students choose to study in a foreign country. Do the advantages of this development outweigh the disadvantages? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：背景+明确权衡结论",
   "主体段一：主要优势+例子",
   "主体段二：主要弊端+为何可控/较轻",
   "结论：重申 outweigh 判断",
   "论证要点参考：优势：语言与视野、独立；弊端：费用与适应；权衡结论"
  ],
  "expressions": [
   "study abroad",
   "cultural awareness",
   "tuition fees",
   "homesickness",
   "the main benefit is",
   "on balance"
  ],
  "scoring": {
   "TA": "TR：完整回应「Studying abroad」的全部问法，立场/判断清晰且前后一致（优势：语言与视野、独立；弊端：费用与适应；权衡结论）",
   "TR": "TR：完整回应「Studying abroad」的全部问法，立场/判断清晰且前后一致（优势：语言与视野、独立；弊端：费用与适应；权衡结论）",
   "TA/TR": "TR：完整回应「Studying abroad」的全部问法，立场/判断清晰且前后一致（优势：语言与视野、独立；弊端：费用与适应；权衡结论）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-high-rise-living": {
  "id": "W-T2-23",
  "key": "w2-high-rise-living",
  "skill": "writing",
  "task": 2,
  "type": "advantages-disadvantages",
  "topic": "High-rise apartment living",
  "difficulty": "Band 6.5",
  "week": 23,
  "meta": "Writing Task 2 · 利弊类 Advantages & Disadvantages",
  "label": "Task 2 · 利弊类 Advantages & Disadvantages",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 利弊类 Advantages & Disadvantages · 高层公寓居住利弊",
  "prompt": "More people are living in high-rise apartment buildings in large cities. Do the advantages of this development outweigh the disadvantages? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：背景+明确权衡结论",
   "主体段一：主要优势+例子",
   "主体段二：主要弊端+为何可控/较轻",
   "结论：重申 outweigh 判断",
   "论证要点参考：优势：土地效率与便利；弊端：拥挤与社区感弱；权衡结论"
  ],
  "expressions": [
   "high-rise buildings",
   "land use",
   "population density",
   "sense of community",
   "the main benefit is",
   "on balance"
  ],
  "scoring": {
   "TA": "TR：完整回应「High-rise apartment living」的全部问法，立场/判断清晰且前后一致（优势：土地效率与便利；弊端：拥挤与社区感弱；权衡结论）",
   "TR": "TR：完整回应「High-rise apartment living」的全部问法，立场/判断清晰且前后一致（优势：土地效率与便利；弊端：拥挤与社区感弱；权衡结论）",
   "TA/TR": "TR：完整回应「High-rise apartment living」的全部问法，立场/判断清晰且前后一致（优势：土地效率与便利；弊端：拥挤与社区感弱；权衡结论）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-tablets-classroom": {
  "id": "W-T2-24",
  "key": "w2-tablets-classroom",
  "skill": "writing",
  "task": 2,
  "type": "advantages-disadvantages",
  "topic": "Tablets in the classroom",
  "difficulty": "Band 6.5",
  "week": 24,
  "meta": "Writing Task 2 · 利弊类 Advantages & Disadvantages",
  "label": "Task 2 · 利弊类 Advantages & Disadvantages",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 利弊类 Advantages & Disadvantages · 课堂使用平板利弊",
  "prompt": "Many schools now give students tablet computers to use in class. Do the advantages of this development outweigh the disadvantages? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：背景+明确权衡结论",
   "主体段一：主要优势+例子",
   "主体段二：主要弊端+为何可控/较轻",
   "结论：重申 outweigh 判断",
   "论证要点参考：优势：互动资源与反馈；弊端：分心与视力；管理条件下权衡"
  ],
  "expressions": [
   "tablet computers",
   "interactive learning",
   "distraction",
   "screen time",
   "the main benefit is",
   "on balance"
  ],
  "scoring": {
   "TA": "TR：完整回应「Tablets in the classroom」的全部问法，立场/判断清晰且前后一致（优势：互动资源与反馈；弊端：分心与视力；管理条件下权衡）",
   "TR": "TR：完整回应「Tablets in the classroom」的全部问法，立场/判断清晰且前后一致（优势：互动资源与反馈；弊端：分心与视力；管理条件下权衡）",
   "TA/TR": "TR：完整回应「Tablets in the classroom」的全部问法，立场/判断清晰且前后一致（优势：互动资源与反馈；弊端：分心与视力；管理条件下权衡）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-remote-tourism": {
  "id": "W-T2-25",
  "key": "w2-remote-tourism",
  "skill": "writing",
  "task": 2,
  "type": "advantages-disadvantages",
  "topic": "Tourism in remote areas",
  "difficulty": "Band 6.5",
  "week": 25,
  "meta": "Writing Task 2 · 利弊类 Advantages & Disadvantages",
  "label": "Task 2 · 利弊类 Advantages & Disadvantages",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 利弊类 Advantages & Disadvantages · 偏远地区旅游开发利弊",
  "prompt": "Tourism is increasing in remote areas that were previously difficult to visit. Do the advantages of this development outweigh the disadvantages? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：背景+明确权衡结论",
   "主体段一：主要优势+例子",
   "主体段二：主要弊端+为何可控/较轻",
   "结论：重申 outweigh 判断",
   "论证要点参考：优势：收入与就业；弊端：环境与文化冲击；可持续条件"
  ],
  "expressions": [
   "remote areas",
   "local income",
   "environmental damage",
   "cultural impact",
   "the main benefit is",
   "on balance"
  ],
  "scoring": {
   "TA": "TR：完整回应「Tourism in remote areas」的全部问法，立场/判断清晰且前后一致（优势：收入与就业；弊端：环境与文化冲击；可持续条件）",
   "TR": "TR：完整回应「Tourism in remote areas」的全部问法，立场/判断清晰且前后一致（优势：收入与就业；弊端：环境与文化冲击；可持续条件）",
   "TA/TR": "TR：完整回应「Tourism in remote areas」的全部问法，立场/判断清晰且前后一致（优势：收入与就业；弊端：环境与文化冲击；可持续条件）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-factory-automation": {
  "id": "W-T2-26",
  "key": "w2-factory-automation",
  "skill": "writing",
  "task": 2,
  "type": "advantages-disadvantages",
  "topic": "Automation in factories",
  "difficulty": "Band 6.5",
  "week": 26,
  "meta": "Writing Task 2 · 利弊类 Advantages & Disadvantages",
  "label": "Task 2 · 利弊类 Advantages & Disadvantages",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 利弊类 Advantages & Disadvantages · 工厂自动化利弊",
  "prompt": "Factories are increasingly using robots and automated systems instead of human workers. Do the advantages of this development outweigh the disadvantages? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：背景+明确权衡结论",
   "主体段一：主要优势+例子",
   "主体段二：主要弊端+为何可控/较轻",
   "结论：重申 outweigh 判断",
   "论证要点参考：优势：效率与安全；弊端：岗位流失与再培训；权衡结论"
  ],
  "expressions": [
   "automation",
   "productivity",
   "job losses",
   "retraining",
   "the main benefit is",
   "on balance"
  ],
  "scoring": {
   "TA": "TR：完整回应「Automation in factories」的全部问法，立场/判断清晰且前后一致（优势：效率与安全；弊端：岗位流失与再培训；权衡结论）",
   "TR": "TR：完整回应「Automation in factories」的全部问法，立场/判断清晰且前后一致（优势：效率与安全；弊端：岗位流失与再培训；权衡结论）",
   "TA/TR": "TR：完整回应「Automation in factories」的全部问法，立场/判断清晰且前后一致（优势：效率与安全；弊端：岗位流失与再培训；权衡结论）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-gap-year": {
  "id": "W-T2-27",
  "key": "w2-gap-year",
  "skill": "writing",
  "task": 2,
  "type": "advantages-disadvantages",
  "topic": "Taking a gap year",
  "difficulty": "Band 7.0",
  "week": 27,
  "meta": "Writing Task 2 · 利弊类 Advantages & Disadvantages",
  "label": "Task 2 · 利弊类 Advantages & Disadvantages",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 利弊类 Advantages & Disadvantages · 间隔年利弊",
  "prompt": "Some students take a year out between school and university to travel or work. Do the advantages of this development outweigh the disadvantages? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：背景+明确权衡结论",
   "主体段一：主要优势+例子",
   "主体段二：主要弊端+为何可控/较轻",
   "结论：重申 outweigh 判断",
   "论证要点参考：优势：成熟与方向感；弊端：学习节奏与费用；有计划则利大于弊"
  ],
  "expressions": [
   "gap year",
   "maturity",
   "work experience",
   "lose momentum",
   "the main benefit is",
   "on balance"
  ],
  "scoring": {
   "TA": "TR：完整回应「Taking a gap year」的全部问法，立场/判断清晰且前后一致（优势：成熟与方向感；弊端：学习节奏与费用；有计划则利大于弊）",
   "TR": "TR：完整回应「Taking a gap year」的全部问法，立场/判断清晰且前后一致（优势：成熟与方向感；弊端：学习节奏与费用；有计划则利大于弊）",
   "TA/TR": "TR：完整回应「Taking a gap year」的全部问法，立场/判断清晰且前后一致（优势：成熟与方向感；弊端：学习节奏与费用；有计划则利大于弊）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-online-shopping-shops": {
  "id": "W-T2-28",
  "key": "w2-online-shopping-shops",
  "skill": "writing",
  "task": 2,
  "type": "advantages-disadvantages",
  "topic": "Online shopping and local shops",
  "difficulty": "Band 7.0",
  "week": 28,
  "meta": "Writing Task 2 · 利弊类 Advantages & Disadvantages",
  "label": "Task 2 · 利弊类 Advantages & Disadvantages",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 利弊类 Advantages & Disadvantages · 网购取代本地商店利弊",
  "prompt": "Online shopping is replacing local shops in many towns. Do the advantages of this development outweigh the disadvantages? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：背景+明确权衡结论",
   "主体段一：主要优势+例子",
   "主体段二：主要弊端+为何可控/较轻",
   "结论：重申 outweigh 判断",
   "论证要点参考：优势：价格与便利；弊端：街道活力与就业；权衡结论"
  ],
  "expressions": [
   "online shopping",
   "local shops",
   "convenience",
   "high street",
   "the main benefit is",
   "on balance"
  ],
  "scoring": {
   "TA": "TR：完整回应「Online shopping and local shops」的全部问法，立场/判断清晰且前后一致（优势：价格与便利；弊端：街道活力与就业；权衡结论）",
   "TR": "TR：完整回应「Online shopping and local shops」的全部问法，立场/判断清晰且前后一致（优势：价格与便利；弊端：街道活力与就业；权衡结论）",
   "TA/TR": "TR：完整回应「Online shopping and local shops」的全部问法，立场/判断清晰且前后一致（优势：价格与便利；弊端：街道活力与就业；权衡结论）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-students-away-home": {
  "id": "W-T2-29",
  "key": "w2-students-away-home",
  "skill": "writing",
  "task": 2,
  "type": "advantages-disadvantages",
  "topic": "Students living away from home",
  "difficulty": "Band 7.0",
  "week": 29,
  "meta": "Writing Task 2 · 利弊类 Advantages & Disadvantages",
  "label": "Task 2 · 利弊类 Advantages & Disadvantages",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 利弊类 Advantages & Disadvantages · 大学生离家居住利弊",
  "prompt": "Many university students live away from their family home while studying. Do the advantages of this development outweigh the disadvantages? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：背景+明确权衡结论",
   "主体段一：主要优势+例子",
   "主体段二：主要弊端+为何可控/较轻",
   "结论：重申 outweigh 判断",
   "论证要点参考：优势：独立与社交；弊端：费用与孤独；权衡结论"
  ],
  "expressions": [
   "live away from home",
   "independence",
   "living costs",
   "loneliness",
   "the main benefit is",
   "on balance"
  ],
  "scoring": {
   "TA": "TR：完整回应「Students living away from home」的全部问法，立场/判断清晰且前后一致（优势：独立与社交；弊端：费用与孤独；权衡结论）",
   "TR": "TR：完整回应「Students living away from home」的全部问法，立场/判断清晰且前后一致（优势：独立与社交；弊端：费用与孤独；权衡结论）",
   "TA/TR": "TR：完整回应「Students living away from home」的全部问法，立场/判断清晰且前后一致（优势：独立与社交；弊端：费用与孤独；权衡结论）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-plastic-oceans": {
  "id": "W-T2-30",
  "key": "w2-plastic-oceans",
  "skill": "writing",
  "task": 2,
  "type": "problem-solution",
  "topic": "Plastic waste in oceans",
  "difficulty": "Band 7.0",
  "week": 30,
  "meta": "Writing Task 2 · 问题解决类 Problem & Solution",
  "label": "Task 2 · 问题解决类 Problem & Solution",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 问题解决类 Problem & Solution · 海洋塑料污染的成因与对策",
  "prompt": "Plastic waste in the oceans is increasing. What are the causes of this problem and what measures could be taken to solve it? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：点明问题",
   "主体段一：主要原因+解释",
   "主体段二：对应措施+可行性",
   "结论：概括因果与对策",
   "论证要点参考：原因：一次性塑料、回收不足；措施：禁限、回收体系、生产者责任"
  ],
  "expressions": [
   "plastic waste",
   "single-use plastic",
   "recycling system",
   "marine life",
   "one major cause is",
   "a practical measure would be"
  ],
  "scoring": {
   "TA": "TR：完整回应「Plastic waste in oceans」的全部问法，立场/判断清晰且前后一致（原因：一次性塑料、回收不足；措施：禁限、回收体系、生产者责任）",
   "TR": "TR：完整回应「Plastic waste in oceans」的全部问法，立场/判断清晰且前后一致（原因：一次性塑料、回收不足；措施：禁限、回收体系、生产者责任）",
   "TA/TR": "TR：完整回应「Plastic waste in oceans」的全部问法，立场/判断清晰且前后一致（原因：一次性塑料、回收不足；措施：禁限、回收体系、生产者责任）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-affordable-housing": {
  "id": "W-T2-31",
  "key": "w2-affordable-housing",
  "skill": "writing",
  "task": 2,
  "type": "problem-solution",
  "topic": "Shortage of affordable housing",
  "difficulty": "Band 7.0",
  "week": 31,
  "meta": "Writing Task 2 · 问题解决类 Problem & Solution",
  "label": "Task 2 · 问题解决类 Problem & Solution",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 问题解决类 Problem & Solution · 城市住房负担问题",
  "prompt": "In many cities, ordinary workers cannot afford to buy or rent a home. What are the causes of this problem and what measures could be taken to solve it? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：点明问题",
   "主体段一：主要原因+解释",
   "主体段二：对应措施+可行性",
   "结论：概括因果与对策",
   "论证要点参考：原因：供给不足、投资投机；措施：建保障房、规划与租赁规范"
  ],
  "expressions": [
   "affordable housing",
   "housing supply",
   "rent",
   "property investment",
   "one major cause is",
   "a practical measure would be"
  ],
  "scoring": {
   "TA": "TR：完整回应「Shortage of affordable housing」的全部问法，立场/判断清晰且前后一致（原因：供给不足、投资投机；措施：建保障房、规划与租赁规范）",
   "TR": "TR：完整回应「Shortage of affordable housing」的全部问法，立场/判断清晰且前后一致（原因：供给不足、投资投机；措施：建保障房、规划与租赁规范）",
   "TA/TR": "TR：完整回应「Shortage of affordable housing」的全部问法，立场/判断清晰且前后一致（原因：供给不足、投资投机；措施：建保障房、规划与租赁规范）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-youth-exercise": {
  "id": "W-T2-32",
  "key": "w2-youth-exercise",
  "skill": "writing",
  "task": 2,
  "type": "problem-solution",
  "topic": "Lack of exercise among young people",
  "difficulty": "Band 7.0",
  "week": 32,
  "meta": "Writing Task 2 · 问题解决类 Problem & Solution",
  "label": "Task 2 · 问题解决类 Problem & Solution",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 问题解决类 Problem & Solution · 年轻人缺乏运动",
  "prompt": "Many young people do not get enough physical exercise. What are the causes of this problem and what measures could be taken to solve it? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：点明问题",
   "主体段一：主要原因+解释",
   "主体段二：对应措施+可行性",
   "结论：概括因果与对策",
   "论证要点参考：原因：屏幕时间、设施不足；措施：学校体育、社区设施、主动出行"
  ],
  "expressions": [
   "physical exercise",
   "screen time",
   "sports facilities",
   "active travel",
   "one major cause is",
   "a practical measure would be"
  ],
  "scoring": {
   "TA": "TR：完整回应「Lack of exercise among young people」的全部问法，立场/判断清晰且前后一致（原因：屏幕时间、设施不足；措施：学校体育、社区设施、主动出行）",
   "TR": "TR：完整回应「Lack of exercise among young people」的全部问法，立场/判断清晰且前后一致（原因：屏幕时间、设施不足；措施：学校体育、社区设施、主动出行）",
   "TA/TR": "TR：完整回应「Lack of exercise among young people」的全部问法，立场/判断清晰且前后一致（原因：屏幕时间、设施不足；措施：学校体育、社区设施、主动出行）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-elderly-loneliness": {
  "id": "W-T2-33",
  "key": "w2-elderly-loneliness",
  "skill": "writing",
  "task": 2,
  "type": "problem-solution",
  "topic": "Loneliness among elderly people",
  "difficulty": "Band 7.0",
  "week": 33,
  "meta": "Writing Task 2 · 问题解决类 Problem & Solution",
  "label": "Task 2 · 问题解决类 Problem & Solution",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 问题解决类 Problem & Solution · 老年人孤独问题",
  "prompt": "Loneliness among elderly people is becoming more common. What are the causes of this problem and what measures could be taken to solve it? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：点明问题",
   "主体段一：主要原因+解释",
   "主体段二：对应措施+可行性",
   "结论：概括因果与对策",
   "论证要点参考：原因：独居、子女远离、行动不便；措施：社区活动、志愿探访、数字包容"
  ],
  "expressions": [
   "loneliness",
   "elderly people",
   "community activities",
   "social contact",
   "one major cause is",
   "a practical measure would be"
  ],
  "scoring": {
   "TA": "TR：完整回应「Loneliness among elderly people」的全部问法，立场/判断清晰且前后一致（原因：独居、子女远离、行动不便；措施：社区活动、志愿探访、数字包容）",
   "TR": "TR：完整回应「Loneliness among elderly people」的全部问法，立场/判断清晰且前后一致（原因：独居、子女远离、行动不便；措施：社区活动、志愿探访、数字包容）",
   "TA/TR": "TR：完整回应「Loneliness among elderly people」的全部问法，立场/判断清晰且前后一致（原因：独居、子女远离、行动不便；措施：社区活动、志愿探访、数字包容）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-local-languages": {
  "id": "W-T2-34",
  "key": "w2-local-languages",
  "skill": "writing",
  "task": 2,
  "type": "problem-solution",
  "topic": "Decline of local languages",
  "difficulty": "Band 7.0",
  "week": 34,
  "meta": "Writing Task 2 · 问题解决类 Problem & Solution",
  "label": "Task 2 · 问题解决类 Problem & Solution",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 问题解决类 Problem & Solution · 地方语言衰落",
  "prompt": "Many local languages are disappearing as younger generations stop speaking them. What are the causes of this problem and what measures could be taken to solve it? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：点明问题",
   "主体段一：主要原因+解释",
   "主体段二：对应措施+可行性",
   "结论：概括因果与对策",
   "论证要点参考：原因：主流语言教育与就业；措施：学校课程、媒体与记录"
  ],
  "expressions": [
   "local languages",
   "mother tongue",
   "cultural heritage",
   "language courses",
   "one major cause is",
   "a practical measure would be"
  ],
  "scoring": {
   "TA": "TR：完整回应「Decline of local languages」的全部问法，立场/判断清晰且前后一致（原因：主流语言教育与就业；措施：学校课程、媒体与记录）",
   "TR": "TR：完整回应「Decline of local languages」的全部问法，立场/判断清晰且前后一致（原因：主流语言教育与就业；措施：学校课程、媒体与记录）",
   "TA/TR": "TR：完整回应「Decline of local languages」的全部问法，立场/判断清晰且前后一致（原因：主流语言教育与就业；措施：学校课程、媒体与记录）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-food-waste": {
  "id": "W-T2-35",
  "key": "w2-food-waste",
  "skill": "writing",
  "task": 2,
  "type": "problem-solution",
  "topic": "Food waste",
  "difficulty": "Band 7.0",
  "week": 35,
  "meta": "Writing Task 2 · 问题解决类 Problem & Solution",
  "label": "Task 2 · 问题解决类 Problem & Solution",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 问题解决类 Problem & Solution · 食物浪费问题",
  "prompt": "Large amounts of food are wasted by supermarkets, restaurants and households. What are the causes of this problem and what measures could be taken to solve it? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：点明问题",
   "主体段一：主要原因+解释",
   "主体段二：对应措施+可行性",
   "结论：概括因果与对策",
   "论证要点参考：原因：过量采购、日期标签误解；措施：折扣清仓、捐赠、计划购物"
  ],
  "expressions": [
   "food waste",
   "supermarkets",
   "date labels",
   "donate surplus food",
   "one major cause is",
   "a practical measure would be"
  ],
  "scoring": {
   "TA": "TR：完整回应「Food waste」的全部问法，立场/判断清晰且前后一致（原因：过量采购、日期标签误解；措施：折扣清仓、捐赠、计划购物）",
   "TR": "TR：完整回应「Food waste」的全部问法，立场/判断清晰且前后一致（原因：过量采购、日期标签误解；措施：折扣清仓、捐赠、计划购物）",
   "TA/TR": "TR：完整回应「Food waste」的全部问法，立场/判断清晰且前后一致（原因：过量采购、日期标签误解；措施：折扣清仓、捐赠、计划购物）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-employee-burnout": {
  "id": "W-T2-36",
  "key": "w2-employee-burnout",
  "skill": "writing",
  "task": 2,
  "type": "problem-solution",
  "topic": "Employee stress and burnout",
  "difficulty": "Band 7.0",
  "week": 36,
  "meta": "Writing Task 2 · 问题解决类 Problem & Solution",
  "label": "Task 2 · 问题解决类 Problem & Solution",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 问题解决类 Problem & Solution · 员工压力与职业倦怠",
  "prompt": "Stress and burnout among employees are increasing in many workplaces. What are the causes of this problem and what measures could be taken to solve it? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：点明问题",
   "主体段一：主要原因+解释",
   "主体段二：对应措施+可行性",
   "结论：概括因果与对策",
   "论证要点参考：原因：工作量、随时在线；措施：合理排班、休息边界、管理培训"
  ],
  "expressions": [
   "burnout",
   "workload",
   "work-life balance",
   "mental health",
   "one major cause is",
   "a practical measure would be"
  ],
  "scoring": {
   "TA": "TR：完整回应「Employee stress and burnout」的全部问法，立场/判断清晰且前后一致（原因：工作量、随时在线；措施：合理排班、休息边界、管理培训）",
   "TR": "TR：完整回应「Employee stress and burnout」的全部问法，立场/判断清晰且前后一致（原因：工作量、随时在线；措施：合理排班、休息边界、管理培训）",
   "TA/TR": "TR：完整回应「Employee stress and burnout」的全部问法，立场/判断清晰且前后一致（原因：工作量、随时在线；措施：合理排班、休息边界、管理培训）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-water-scarcity": {
  "id": "W-T2-37",
  "key": "w2-water-scarcity",
  "skill": "writing",
  "task": 2,
  "type": "problem-solution",
  "topic": "Water scarcity",
  "difficulty": "Band 7.0",
  "week": 37,
  "meta": "Writing Task 2 · 问题解决类 Problem & Solution",
  "label": "Task 2 · 问题解决类 Problem & Solution",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 问题解决类 Problem & Solution · 干旱地区缺水问题",
  "prompt": "Water shortages are becoming more serious in dry regions. What are the causes of this problem and what measures could be taken to solve it? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：点明问题",
   "主体段一：主要原因+解释",
   "主体段二：对应措施+可行性",
   "结论：概括因果与对策",
   "论证要点参考：原因：气候、农业耗水、浪费；措施：节水灌溉、雨水回收、定价"
  ],
  "expressions": [
   "water scarcity",
   "drought",
   "irrigation",
   "rainwater harvesting",
   "one major cause is",
   "a practical measure would be"
  ],
  "scoring": {
   "TA": "TR：完整回应「Water scarcity」的全部问法，立场/判断清晰且前后一致（原因：气候、农业耗水、浪费；措施：节水灌溉、雨水回收、定价）",
   "TR": "TR：完整回应「Water scarcity」的全部问法，立场/判断清晰且前后一致（原因：气候、农业耗水、浪费；措施：节水灌溉、雨水回收、定价）",
   "TA/TR": "TR：完整回应「Water scarcity」的全部问法，立场/判断清晰且前后一致（原因：气候、农业耗水、浪费；措施：节水灌溉、雨水回收、定价）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-working-abroad": {
  "id": "W-T2-38",
  "key": "w2-working-abroad",
  "skill": "writing",
  "task": 2,
  "type": "two-part",
  "topic": "Moving abroad for work",
  "difficulty": "Band 7.0",
  "week": 38,
  "meta": "Writing Task 2 · 双问类 Two-part Question",
  "label": "Task 2 · 双问类 Two-part Question",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 双问类 Two-part Question · 出国工作的原因与影响",
  "prompt": "Many people move to another country for work. Why do they do this, and what effects does this have on their home country? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：背景并预告两问",
   "主体段一：完整回答第一问+例子",
   "主体段二：完整回答第二问+例子",
   "结论：回扣两问",
   "论证要点参考：原因：薪资与机会；影响：汇款与人才流失并存，两问都答"
  ],
  "expressions": [
   "move abroad",
   "job opportunities",
   "remittances",
   "brain drain",
   "there are two main reasons",
   "as a result"
  ],
  "scoring": {
   "TA": "TR：完整回应「Moving abroad for work」的全部问法，立场/判断清晰且前后一致（原因：薪资与机会；影响：汇款与人才流失并存，两问都答）",
   "TR": "TR：完整回应「Moving abroad for work」的全部问法，立场/判断清晰且前后一致（原因：薪资与机会；影响：汇款与人才流失并存，两问都答）",
   "TA/TR": "TR：完整回应「Moving abroad for work」的全部问法，立场/判断清晰且前后一致（原因：薪资与机会；影响：汇款与人才流失并存，两问都答）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-children-outdoors": {
  "id": "W-T2-39",
  "key": "w2-children-outdoors",
  "skill": "writing",
  "task": 2,
  "type": "two-part",
  "topic": "Children spending less time outdoors",
  "difficulty": "Band 7.0",
  "week": 39,
  "meta": "Writing Task 2 · 双问类 Two-part Question",
  "label": "Task 2 · 双问类 Two-part Question",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 双问类 Two-part Question · 儿童户外时间减少",
  "prompt": "Children today spend less time playing outdoors than in the past. Why is this happening, and how could children be encouraged to spend more time outside? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：背景并预告两问",
   "主体段一：完整回答第一问+例子",
   "主体段二：完整回答第二问+例子",
   "结论：回扣两问",
   "论证要点参考：原因：屏幕、安全担忧；鼓励：安全公园、学校户外活动"
  ],
  "expressions": [
   "play outdoors",
   "screen time",
   "safety concerns",
   "green spaces",
   "there are two main reasons",
   "as a result"
  ],
  "scoring": {
   "TA": "TR：完整回应「Children spending less time outdoors」的全部问法，立场/判断清晰且前后一致（原因：屏幕、安全担忧；鼓励：安全公园、学校户外活动）",
   "TR": "TR：完整回应「Children spending less time outdoors」的全部问法，立场/判断清晰且前后一致（原因：屏幕、安全担忧；鼓励：安全公园、学校户外活动）",
   "TA/TR": "TR：完整回应「Children spending less time outdoors」的全部问法，立场/判断清晰且前后一致（原因：屏幕、安全担忧；鼓励：安全公园、学校户外活动）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-museum-visits": {
  "id": "W-T2-40",
  "key": "w2-museum-visits",
  "skill": "writing",
  "task": 2,
  "type": "two-part",
  "topic": "Attracting museum visitors",
  "difficulty": "Band 7.5",
  "week": 40,
  "meta": "Writing Task 2 · 双问类 Two-part Question",
  "label": "Task 2 · 双问类 Two-part Question",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 双问类 Two-part Question · 如何吸引博物馆参观者",
  "prompt": "Many people never visit museums. Why is this the case, and how could museums attract more visitors? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：背景并预告两问",
   "主体段一：完整回答第一问+例子",
   "主体段二：完整回答第二问+例子",
   "结论：回扣两问",
   "论证要点参考：原因：兴趣、票价、形象陈旧；吸引：互动展览、免费时段、社区活动"
  ],
  "expressions": [
   "museums",
   "exhibitions",
   "admission fees",
   "interactive displays",
   "there are two main reasons",
   "as a result"
  ],
  "scoring": {
   "TA": "TR：完整回应「Attracting museum visitors」的全部问法，立场/判断清晰且前后一致（原因：兴趣、票价、形象陈旧；吸引：互动展览、免费时段、社区活动）",
   "TR": "TR：完整回应「Attracting museum visitors」的全部问法，立场/判断清晰且前后一致（原因：兴趣、票价、形象陈旧；吸引：互动展览、免费时段、社区活动）",
   "TA/TR": "TR：完整回应「Attracting museum visitors」的全部问法，立场/判断清晰且前后一致（原因：兴趣、票价、形象陈旧；吸引：互动展览、免费时段、社区活动）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-learning-online-videos": {
  "id": "W-T2-41",
  "key": "w2-learning-online-videos",
  "skill": "writing",
  "task": 2,
  "type": "two-part",
  "topic": "Learning skills from online videos",
  "difficulty": "Band 7.5",
  "week": 41,
  "meta": "Writing Task 2 · 双问类 Two-part Question",
  "label": "Task 2 · 双问类 Two-part Question",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 双问类 Two-part Question · 看视频学技能",
  "prompt": "Increasing numbers of people learn practical skills by watching online videos. Why is this happening, and is it an effective way to learn? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：背景并预告两问",
   "主体段一：完整回答第一问+例子",
   "主体段二：完整回答第二问+例子",
   "结论：回扣两问",
   "论证要点参考：原因：免费灵活、可重复看；效果：适合入门、缺反馈与练习"
  ],
  "expressions": [
   "online videos",
   "practical skills",
   "self-paced learning",
   "feedback",
   "there are two main reasons",
   "as a result"
  ],
  "scoring": {
   "TA": "TR：完整回应「Learning skills from online videos」的全部问法，立场/判断清晰且前后一致（原因：免费灵活、可重复看；效果：适合入门、缺反馈与练习）",
   "TR": "TR：完整回应「Learning skills from online videos」的全部问法，立场/判断清晰且前后一致（原因：免费灵活、可重复看；效果：适合入门、缺反馈与练习）",
   "TA/TR": "TR：完整回应「Learning skills from online videos」的全部问法，立场/判断清晰且前后一致（原因：免费灵活、可重复看；效果：适合入门、缺反馈与练习）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-ageing-population": {
  "id": "W-T2-42",
  "key": "w2-ageing-population",
  "skill": "writing",
  "task": 2,
  "type": "two-part",
  "topic": "People living longer",
  "difficulty": "Band 7.5",
  "week": 42,
  "meta": "Writing Task 2 · 双问类 Two-part Question",
  "label": "Task 2 · 双问类 Two-part Question",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 双问类 Two-part Question · 人口老龄化的挑战与准备",
  "prompt": "People are living longer than ever before. What challenges does this create for society, and how should governments prepare for them? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：背景并预告两问",
   "主体段一：完整回答第一问+例子",
   "主体段二：完整回答第二问+例子",
   "结论：回扣两问",
   "论证要点参考：挑战：医疗与养老金、照护人力；准备：健康老龄化、养老金改革"
  ],
  "expressions": [
   "ageing population",
   "healthcare",
   "pensions",
   "care workers",
   "there are two main reasons",
   "as a result"
  ],
  "scoring": {
   "TA": "TR：完整回应「People living longer」的全部问法，立场/判断清晰且前后一致（挑战：医疗与养老金、照护人力；准备：健康老龄化、养老金改革）",
   "TR": "TR：完整回应「People living longer」的全部问法，立场/判断清晰且前后一致（挑战：医疗与养老金、照护人力；准备：健康老龄化、养老金改革）",
   "TA/TR": "TR：完整回应「People living longer」的全部问法，立场/判断清晰且前后一致（挑战：医疗与养老金、照护人力；准备：健康老龄化、养老金改革）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-local-shops-closing": {
  "id": "W-T2-43",
  "key": "w2-local-shops-closing",
  "skill": "writing",
  "task": 2,
  "type": "two-part",
  "topic": "Local shops closing",
  "difficulty": "Band 7.5",
  "week": 43,
  "meta": "Writing Task 2 · 双问类 Two-part Question",
  "label": "Task 2 · 双问类 Two-part Question",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 双问类 Two-part Question · 本地商店关闭的原因与影响",
  "prompt": "Local shops are closing in many neighbourhoods. Why is this happening, and what effects does it have on local communities? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：背景并预告两问",
   "主体段一：完整回答第一问+例子",
   "主体段二：完整回答第二问+例子",
   "结论：回扣两问",
   "论证要点参考：原因：网购与租金；影响：便利与社区纽带减弱"
  ],
  "expressions": [
   "local shops",
   "online shopping",
   "rising rents",
   "community ties",
   "there are two main reasons",
   "as a result"
  ],
  "scoring": {
   "TA": "TR：完整回应「Local shops closing」的全部问法，立场/判断清晰且前后一致（原因：网购与租金；影响：便利与社区纽带减弱）",
   "TR": "TR：完整回应「Local shops closing」的全部问法，立场/判断清晰且前后一致（原因：网购与租金；影响：便利与社区纽带减弱）",
   "TA/TR": "TR：完整回应「Local shops closing」的全部问法，立场/判断清晰且前后一致（原因：网购与租金；影响：便利与社区纽带减弱）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-subject-salary-choice": {
  "id": "W-T2-44",
  "key": "w2-subject-salary-choice",
  "skill": "writing",
  "task": 2,
  "type": "two-part",
  "topic": "Choosing subjects for salary",
  "difficulty": "Band 7.5",
  "week": 44,
  "meta": "Writing Task 2 · 双问类 Two-part Question",
  "label": "Task 2 · 双问类 Two-part Question",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 双问类 Two-part Question · 按薪资选专业",
  "prompt": "Many students choose university subjects mainly because they lead to well-paid jobs. Why do they do this, and is this a positive development? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：背景并预告两问",
   "主体段一：完整回答第一问+例子",
   "主体段二：完整回答第二问+例子",
   "结论：回扣两问",
   "论证要点参考：原因：学费与就业压力；评价：务实但可能错配兴趣与能力"
  ],
  "expressions": [
   "well-paid jobs",
   "tuition fees",
   "personal interest",
   "career prospects",
   "there are two main reasons",
   "as a result"
  ],
  "scoring": {
   "TA": "TR：完整回应「Choosing subjects for salary」的全部问法，立场/判断清晰且前后一致（原因：学费与就业压力；评价：务实但可能错配兴趣与能力）",
   "TR": "TR：完整回应「Choosing subjects for salary」的全部问法，立场/判断清晰且前后一致（原因：学费与就业压力；评价：务实但可能错配兴趣与能力）",
   "TA/TR": "TR：完整回应「Choosing subjects for salary」的全部问法，立场/判断清晰且前后一致（原因：学费与就业压力；评价：务实但可能错配兴趣与能力）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-cheap-international-travel": {
  "id": "W-T2-45",
  "key": "w2-cheap-international-travel",
  "skill": "writing",
  "task": 2,
  "type": "two-part",
  "topic": "Cheaper international travel",
  "difficulty": "Band 7.5",
  "week": 45,
  "meta": "Writing Task 2 · 双问类 Two-part Question",
  "label": "Task 2 · 双问类 Two-part Question",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 双问类 Two-part Question · 国际旅行变便宜",
  "prompt": "International travel has become cheaper and more accessible. Why has this happened, and what problems can it cause? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：背景并预告两问",
   "主体段一：完整回答第一问+例子",
   "主体段二：完整回答第二问+例子",
   "结论：回扣两问",
   "论证要点参考：原因：廉价航空与竞争；问题：排放、过度旅游"
  ],
  "expressions": [
   "international travel",
   "budget airlines",
   "carbon emissions",
   "overtourism",
   "there are two main reasons",
   "as a result"
  ],
  "scoring": {
   "TA": "TR：完整回应「Cheaper international travel」的全部问法，立场/判断清晰且前后一致（原因：廉价航空与竞争；问题：排放、过度旅游）",
   "TR": "TR：完整回应「Cheaper international travel」的全部问法，立场/判断清晰且前后一致（原因：廉价航空与竞争；问题：排放、过度旅游）",
   "TA/TR": "TR：完整回应「Cheaper international travel」的全部问法，立场/判断清晰且前后一致（原因：廉价航空与竞争；问题：排放、过度旅游）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-electric-bicycles": {
  "id": "W-T2-46",
  "key": "w2-electric-bicycles",
  "skill": "writing",
  "task": 2,
  "type": "positive-negative",
  "topic": "Electric bicycles in cities",
  "difficulty": "Band 7.5",
  "week": 46,
  "meta": "Writing Task 2 · 积极/消极发展 Positive or Negative Development",
  "label": "Task 2 · 积极/消极发展 Positive or Negative Development",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 积极/消极发展 Positive or Negative Development · 城市电动自行车普及",
  "prompt": "Electric bicycles are becoming a common form of transport in many cities. Is this a positive or negative development? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：背景+积极/消极判断",
   "主体段一：主要积极面+例子",
   "主体段二：消极面+限定条件",
   "结论：重申总体判断",
   "论证要点参考：积极：替代汽车、扩大骑行人群；消极：速度与电池回收，需管理"
  ],
  "expressions": [
   "electric bicycles",
   "urban transport",
   "road safety",
   "battery recycling",
   "this is largely a positive development",
   "a possible drawback is"
  ],
  "scoring": {
   "TA": "TR：完整回应「Electric bicycles in cities」的全部问法，立场/判断清晰且前后一致（积极：替代汽车、扩大骑行人群；消极：速度与电池回收，需管理）",
   "TR": "TR：完整回应「Electric bicycles in cities」的全部问法，立场/判断清晰且前后一致（积极：替代汽车、扩大骑行人群；消极：速度与电池回收，需管理）",
   "TA/TR": "TR：完整回应「Electric bicycles in cities」的全部问法，立场/判断清晰且前后一致（积极：替代汽车、扩大骑行人群；消极：速度与电池回收，需管理）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-children-smartphones": {
  "id": "W-T2-47",
  "key": "w2-children-smartphones",
  "skill": "writing",
  "task": 2,
  "type": "positive-negative",
  "topic": "Children owning smartphones",
  "difficulty": "Band 7.5",
  "week": 47,
  "meta": "Writing Task 2 · 积极/消极发展 Positive or Negative Development",
  "label": "Task 2 · 积极/消极发展 Positive or Negative Development",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 积极/消极发展 Positive or Negative Development · 儿童更早拥有智能手机",
  "prompt": "Children are being given their own smartphones at younger and younger ages. Is this a positive or negative development? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：背景+积极/消极判断",
   "主体段一：主要积极面+例子",
   "主体段二：消极面+限定条件",
   "结论：重申总体判断",
   "论证要点参考：积极：联系与学习工具；消极：成瘾、内容与社交压力，结论偏负面"
  ],
  "expressions": [
   "smartphones",
   "screen time",
   "online safety",
   "peer pressure",
   "this is largely a positive development",
   "a possible drawback is"
  ],
  "scoring": {
   "TA": "TR：完整回应「Children owning smartphones」的全部问法，立场/判断清晰且前后一致（积极：联系与学习工具；消极：成瘾、内容与社交压力，结论偏负面）",
   "TR": "TR：完整回应「Children owning smartphones」的全部问法，立场/判断清晰且前后一致（积极：联系与学习工具；消极：成瘾、内容与社交压力，结论偏负面）",
   "TA/TR": "TR：完整回应「Children owning smartphones」的全部问法，立场/判断清晰且前后一致（积极：联系与学习工具；消极：成瘾、内容与社交压力，结论偏负面）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-ai-chatbots": {
  "id": "W-T2-48",
  "key": "w2-ai-chatbots",
  "skill": "writing",
  "task": 2,
  "type": "positive-negative",
  "topic": "AI chatbots in customer service",
  "difficulty": "Band 7.5",
  "week": 48,
  "meta": "Writing Task 2 · 积极/消极发展 Positive or Negative Development",
  "label": "Task 2 · 积极/消极发展 Positive or Negative Development",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 积极/消极发展 Positive or Negative Development · 客服使用 AI 聊天机器人",
  "prompt": "Many companies now use artificial intelligence chatbots to deal with customers instead of human staff. Is this a positive or negative development? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：背景+积极/消极判断",
   "主体段一：主要积极面+例子",
   "主体段二：消极面+限定条件",
   "结论：重申总体判断",
   "论证要点参考：积极：全天候与成本；消极：复杂问题与共情不足，混合模式"
  ],
  "expressions": [
   "chatbots",
   "customer service",
   "round the clock",
   "complex problems",
   "this is largely a positive development",
   "a possible drawback is"
  ],
  "scoring": {
   "TA": "TR：完整回应「AI chatbots in customer service」的全部问法，立场/判断清晰且前后一致（积极：全天候与成本；消极：复杂问题与共情不足，混合模式）",
   "TR": "TR：完整回应「AI chatbots in customer service」的全部问法，立场/判断清晰且前后一致（积极：全天候与成本；消极：复杂问题与共情不足，混合模式）",
   "TA/TR": "TR：完整回应「AI chatbots in customer service」的全部问法，立场/判断清晰且前后一致（积极：全天候与成本；消极：复杂问题与共情不足，混合模式）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-freelance-work": {
  "id": "W-T2-49",
  "key": "w2-freelance-work",
  "skill": "writing",
  "task": 2,
  "type": "positive-negative",
  "topic": "Growth of freelance work",
  "difficulty": "Band 7.5",
  "week": 49,
  "meta": "Writing Task 2 · 积极/消极发展 Positive or Negative Development",
  "label": "Task 2 · 积极/消极发展 Positive or Negative Development",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 积极/消极发展 Positive or Negative Development · 自由职业增长",
  "prompt": "More people are working as freelancers rather than as permanent employees. Is this a positive or negative development? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：背景+积极/消极判断",
   "主体段一：主要积极面+例子",
   "主体段二：消极面+限定条件",
   "结论：重申总体判断",
   "论证要点参考：积极：自主与多样；消极：收入与保障不稳定，结论需权衡"
  ],
  "expressions": [
   "freelancers",
   "permanent employees",
   "job security",
   "flexibility",
   "this is largely a positive development",
   "a possible drawback is"
  ],
  "scoring": {
   "TA": "TR：完整回应「Growth of freelance work」的全部问法，立场/判断清晰且前后一致（积极：自主与多样；消极：收入与保障不稳定，结论需权衡）",
   "TR": "TR：完整回应「Growth of freelance work」的全部问法，立场/判断清晰且前后一致（积极：自主与多样；消极：收入与保障不稳定，结论需权衡）",
   "TA/TR": "TR：完整回应「Growth of freelance work」的全部问法，立场/判断清晰且前后一致（积极：自主与多样；消极：收入与保障不稳定，结论需权衡）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-car-parks-green-spaces": {
  "id": "W-T2-50",
  "key": "w2-car-parks-green-spaces",
  "skill": "writing",
  "task": 2,
  "type": "positive-negative",
  "topic": "Replacing car parks with green spaces",
  "difficulty": "Band 7.5",
  "week": 50,
  "meta": "Writing Task 2 · 积极/消极发展 Positive or Negative Development",
  "label": "Task 2 · 积极/消极发展 Positive or Negative Development",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 积极/消极发展 Positive or Negative Development · 停车场改绿地",
  "prompt": "Some cities are replacing car parks with parks and other green spaces. Is this a positive or negative development? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：背景+积极/消极判断",
   "主体段一：主要积极面+例子",
   "主体段二：消极面+限定条件",
   "结论：重申总体判断",
   "论证要点参考：积极：空气、健康与社区；消极：停车与商业影响，需配套公交"
  ],
  "expressions": [
   "green spaces",
   "car parks",
   "air quality",
   "public transport",
   "this is largely a positive development",
   "a possible drawback is"
  ],
  "scoring": {
   "TA": "TR：完整回应「Replacing car parks with green spaces」的全部问法，立场/判断清晰且前后一致（积极：空气、健康与社区；消极：停车与商业影响，需配套公交）",
   "TR": "TR：完整回应「Replacing car parks with green spaces」的全部问法，立场/判断清晰且前后一致（积极：空气、健康与社区；消极：停车与商业影响，需配套公交）",
   "TA/TR": "TR：完整回应「Replacing car parks with green spaces」的全部问法，立场/判断清晰且前后一致（积极：空气、健康与社区；消极：停车与商业影响，需配套公交）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-online-exams-home": {
  "id": "W-T2-51",
  "key": "w2-online-exams-home",
  "skill": "writing",
  "task": 2,
  "type": "positive-negative",
  "topic": "Online exams at home",
  "difficulty": "Band 7.5",
  "week": 51,
  "meta": "Writing Task 2 · 积极/消极发展 Positive or Negative Development",
  "label": "Task 2 · 积极/消极发展 Positive or Negative Development",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 积极/消极发展 Positive or Negative Development · 在家参加在线考试",
  "prompt": "Increasing numbers of students take exams online at home rather than in an exam hall. Is this a positive or negative development? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：背景+积极/消极判断",
   "主体段一：主要积极面+例子",
   "主体段二：消极面+限定条件",
   "结论：重申总体判断",
   "论证要点参考：积极：便利与可及性；消极：作弊与技术不公平，结论偏谨慎"
  ],
  "expressions": [
   "online exams",
   "exam hall",
   "academic integrity",
   "internet access",
   "this is largely a positive development",
   "a possible drawback is"
  ],
  "scoring": {
   "TA": "TR：完整回应「Online exams at home」的全部问法，立场/判断清晰且前后一致（积极：便利与可及性；消极：作弊与技术不公平，结论偏谨慎）",
   "TR": "TR：完整回应「Online exams at home」的全部问法，立场/判断清晰且前后一致（积极：便利与可及性；消极：作弊与技术不公平，结论偏谨慎）",
   "TA/TR": "TR：完整回应「Online exams at home」的全部问法，立场/判断清晰且前后一致（积极：便利与可及性；消极：作弊与技术不公平，结论偏谨慎）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 },
 "w2-influencer-product-info": {
  "id": "W-T2-52",
  "key": "w2-influencer-product-info",
  "skill": "writing",
  "task": 2,
  "type": "positive-negative",
  "topic": "Influencers as product information",
  "difficulty": "Band 7.5",
  "week": 52,
  "meta": "Writing Task 2 · 积极/消极发展 Positive or Negative Development",
  "label": "Task 2 · 积极/消极发展 Positive or Negative Development",
  "minutes": 40,
  "minWords": 250,
  "title": "Writing Task 2 · 积极/消极发展 Positive or Negative Development · 网红成为产品信息来源",
  "prompt": "Social media influencers have become a major source of information about products for many consumers. Is this a positive or negative development? Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  "outline": [
   "引言：背景+积极/消极判断",
   "主体段一：主要积极面+例子",
   "主体段二：消极面+限定条件",
   "结论：重申总体判断",
   "论证要点参考：积极：真实演示与小众品牌；消极：付费推广不透明，结论偏负面"
  ],
  "expressions": [
   "influencers",
   "consumers",
   "sponsored content",
   "trust",
   "this is largely a positive development",
   "a possible drawback is"
  ],
  "scoring": {
   "TA": "TR：完整回应「Influencers as product information」的全部问法，立场/判断清晰且前后一致（积极：真实演示与小众品牌；消极：付费推广不透明，结论偏负面）",
   "TR": "TR：完整回应「Influencers as product information」的全部问法，立场/判断清晰且前后一致（积极：真实演示与小众品牌；消极：付费推广不透明，结论偏负面）",
   "TA/TR": "TR：完整回应「Influencers as product information」的全部问法，立场/判断清晰且前后一致（积极：真实演示与小众品牌；消极：付费推广不透明，结论偏负面）",
   "CC": "CC：每段一个中心论点，解释—例子—回扣的论证链完整",
   "LR": "LR：话题词汇准确自然，避免背诵套话与生僻词误用",
   "GRA": "GRA：条件句、让步从句、名词化等复杂结构准确，主谓一致无误"
  },
  "checks": [
   "完整回应题目问法，立场/判断一致",
   "每个论点有解释和具体例子",
   "段落衔接自然，不过度使用连接词",
   "检查词汇搭配、复杂句与标点"
  ]
 }
};
  const speaking = [
 {
  "id": "SP-P2-001",
  "skill": "speaking",
  "part": 2,
  "group": "Events & Experiences",
  "type": "cue-card",
  "topic": "一次有趣的旅行",
  "difficulty": "Band 6.0",
  "week": 1,
  "title": "口语 Part 2 · 一次有趣的旅行",
  "text": "Describe a journey that you enjoyed.\nYou should say:\n• where you went\n• who you went with\n• what you did there\nand explain why you enjoyed this journey.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一次有趣的旅行」（where you went；who you went with；what you did there），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：memorable journey",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "memorable journey",
   "scenic route",
   "travel together"
  ]
 },
 {
  "id": "SP-P2-002",
  "skill": "speaking",
  "part": 2,
  "group": "Skills & Activities",
  "type": "cue-card",
  "topic": "一项你学会的新技能",
  "difficulty": "Band 6.0",
  "week": 2,
  "title": "口语 Part 2 · 一项你学会的新技能",
  "text": "Describe a skill you learned that was useful to you.\nYou should say:\n• what the skill was\n• when and how you learned it\n• who helped you learn it\nand explain why it was useful.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一项你学会的新技能」（what the skill was；when and how you learned it；who helped you learn it），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：practical skill",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "practical skill",
   "practise regularly",
   "useful in daily life"
  ]
 },
 {
  "id": "SP-P3-001",
  "skill": "speaking",
  "part": 3,
  "group": "Cities & Transport",
  "type": "part3-discussion",
  "topic": "城市生活",
  "difficulty": "Band 6.0",
  "week": 1,
  "title": "口语 Part 3 · 城市生活",
  "text": "How can cities encourage people to use public transport?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「城市生活」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「public transport」并作对比或让步？",
  "framework": [
   "Direct answer 直接答",
   "Reason 原因",
   "Evidence / example 例证",
   "However... 对比"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：public transport",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "public transport",
   "frequent services",
   "affordable fares"
  ]
 },
 {
  "id": "SP-P1-001",
  "skill": "speaking",
  "part": 1,
  "group": "Arts & Media",
  "type": "part1-question",
  "topic": "阅读习惯",
  "difficulty": "Band 6.0",
  "week": 1,
  "title": "口语 Part 1 · 阅读习惯",
  "text": "Do you enjoy reading? What kinds of books do you usually read? Do you prefer reading paper books or e-books?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「阅读习惯」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「reading habits」是否用得自然？",
  "framework": [
   "Answer first 先答",
   "Because... 给理由",
   "For example... 举例"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：reading habits",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "reading habits",
   "paper books",
   "e-books"
  ]
 },
 {
  "id": "SP-P1-002",
  "skill": "speaking",
  "part": 1,
  "group": "Home & Daily Life",
  "type": "part1-question",
  "topic": "居住地",
  "difficulty": "Band 6.0",
  "week": 1,
  "title": "口语 Part 1 · 居住地",
  "text": "Where do you live? What do you like about your neighbourhood? Is there anything you would like to change about it?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「居住地」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「neighbourhood」是否用得自然？",
  "framework": [
   "Short answer 简答",
   "Detail 细节",
   "Feeling / habit 感受或习惯"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：neighbourhood",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "neighbourhood",
   "convenient",
   "quiet streets"
  ]
 },
 {
  "id": "SP-P1-003",
  "skill": "speaking",
  "part": 1,
  "group": "Technology",
  "type": "part1-question",
  "topic": "科技使用",
  "difficulty": "Band 6.0",
  "week": 2,
  "title": "口语 Part 1 · 科技使用",
  "text": "How often do you use the internet? What do you usually do online? Do you think you spend too much time on your phone?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「科技使用」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「use the internet」是否用得自然？",
  "framework": [
   "Direct answer 直接回答",
   "Reason 补原因",
   "Personal example 个人例子"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：use the internet",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "use the internet",
   "spend time online",
   "social media"
  ]
 },
 {
  "id": "SP-P2-003",
  "skill": "speaking",
  "part": 2,
  "group": "People",
  "type": "cue-card",
  "topic": "一个帮助过你的人",
  "difficulty": "Band 6.0",
  "week": 3,
  "title": "口语 Part 2 · 一个帮助过你的人",
  "text": "Describe a person who has helped you.\nYou should say:\n• who this person is\n• how you know them\n• how they helped you\nand explain how you felt about their help.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一个帮助过你的人」（who this person is；how you know them；how they helped you），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：give me a hand",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "give me a hand",
   "grateful",
   "support"
  ]
 },
 {
  "id": "SP-P2-004",
  "skill": "speaking",
  "part": 2,
  "group": "Places",
  "type": "cue-card",
  "topic": "一个想去的地方",
  "difficulty": "Band 6.0",
  "week": 4,
  "title": "口语 Part 2 · 一个想去的地方",
  "text": "Describe a place you would like to visit.\nYou should say:\n• where it is\n• how you know about it\n• what you would do there\nand explain why you want to visit it.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一个想去的地方」（where it is；how you know about it；what you would do there），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：would like to visit",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "would like to visit",
   "famous for",
   "scenery"
  ]
 },
 {
  "id": "SP-P3-002",
  "skill": "speaking",
  "part": 3,
  "group": "Education & Learning",
  "type": "part3-discussion",
  "topic": "教育与科技",
  "difficulty": "Band 6.0",
  "week": 2,
  "title": "口语 Part 3 · 教育与科技",
  "text": "How has technology changed the way students learn? Do you think online learning will replace classrooms?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「教育与科技」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「online learning」并作对比或让步？",
  "framework": [
   "View 观点",
   "Cause / effect 因果",
   "Concrete case 具体情形",
   "Conclusion 小结"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：online learning",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "online learning",
   "digital resources",
   "face-to-face teaching"
  ]
 },
 {
  "id": "SP-P3-003",
  "skill": "speaking",
  "part": 3,
  "group": "Environment",
  "type": "part3-discussion",
  "topic": "环境责任",
  "difficulty": "Band 6.0",
  "week": 3,
  "title": "口语 Part 3 · 环境责任",
  "text": "Who should be responsible for protecting the environment, individuals or governments? What can ordinary people do in daily life?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「环境责任」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「protect the environment」并作对比或让步？",
  "framework": [
   "Position 立场",
   "Explanation 解释",
   "Example 例子",
   "Qualification 让步限定"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：protect the environment",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "protect the environment",
   "government policy",
   "daily habits"
  ]
 },
 {
  "id": "SP-P1-004",
  "skill": "speaking",
  "part": 1,
  "group": "Home & Daily Life",
  "type": "part1-question",
  "topic": "早晨习惯",
  "difficulty": "Band 6.0",
  "week": 2,
  "title": "口语 Part 1 · 早晨习惯",
  "text": "What do you usually do first after you wake up in the morning?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「早晨习惯」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「wake up」是否用得自然？",
  "framework": [
   "Answer first 先答",
   "Because... 给理由",
   "For example... 举例"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：wake up",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "wake up",
   "get ready",
   "a morning routine"
  ]
 },
 {
  "id": "SP-P1-005",
  "skill": "speaking",
  "part": 1,
  "group": "Home & Daily Life",
  "type": "part1-question",
  "topic": "家务分工",
  "difficulty": "Band 6.0",
  "week": 3,
  "title": "口语 Part 1 · 家务分工",
  "text": "Which household chore do you dislike doing the most, and why?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「家务分工」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「household chores」是否用得自然？",
  "framework": [
   "Short answer 简答",
   "Detail 细节",
   "Feeling / habit 感受或习惯"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：household chores",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "household chores",
   "do the washing-up",
   "tidy up"
  ]
 },
 {
  "id": "SP-P1-006",
  "skill": "speaking",
  "part": 1,
  "group": "Home & Daily Life",
  "type": "part1-question",
  "topic": "邻里关系",
  "difficulty": "Band 6.0",
  "week": 3,
  "title": "口语 Part 1 · 邻里关系",
  "text": "How well do you know the people who live near you?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「邻里关系」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「neighbours」是否用得自然？",
  "framework": [
   "Direct answer 直接回答",
   "Reason 补原因",
   "Personal example 个人例子"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：neighbours",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "neighbours",
   "get on well with",
   "say hello to"
  ]
 },
 {
  "id": "SP-P1-007",
  "skill": "speaking",
  "part": 1,
  "group": "Home & Daily Life",
  "type": "part1-question",
  "topic": "喜欢的房间",
  "difficulty": "Band 6.0",
  "week": 4,
  "title": "口语 Part 1 · 喜欢的房间",
  "text": "Which room in your home do you spend the most time in?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「喜欢的房间」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「spend time in」是否用得自然？",
  "framework": [
   "Answer first 先答",
   "Because... 给理由",
   "For example... 举例"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：spend time in",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "spend time in",
   "comfortable",
   "natural light"
  ]
 },
 {
  "id": "SP-P1-008",
  "skill": "speaking",
  "part": 1,
  "group": "Home & Daily Life",
  "type": "part1-question",
  "topic": "周末作息",
  "difficulty": "Band 6.0",
  "week": 4,
  "title": "口语 Part 1 · 周末作息",
  "text": "How is your weekend routine different from your weekday routine?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「周末作息」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「weekday routine」是否用得自然？",
  "framework": [
   "Short answer 简答",
   "Detail 细节",
   "Feeling / habit 感受或习惯"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：weekday routine",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "weekday routine",
   "sleep in",
   "take things slowly"
  ]
 },
 {
  "id": "SP-P1-009",
  "skill": "speaking",
  "part": 1,
  "group": "Home & Daily Life",
  "type": "part1-question",
  "topic": "家居布置",
  "difficulty": "Band 6.0",
  "week": 5,
  "title": "口语 Part 1 · 家居布置",
  "text": "Would you like to change anything about the decoration of your home?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「家居布置」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「decoration」是否用得自然？",
  "framework": [
   "Direct answer 直接回答",
   "Reason 补原因",
   "Personal example 个人例子"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：decoration",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "decoration",
   "furniture",
   "make a room brighter"
  ]
 },
 {
  "id": "SP-P1-010",
  "skill": "speaking",
  "part": 1,
  "group": "Home & Daily Life",
  "type": "part1-question",
  "topic": "家中噪音",
  "difficulty": "Band 6.0",
  "week": 5,
  "title": "口语 Part 1 · 家中噪音",
  "text": "Is your home a quiet place to relax or study?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「家中噪音」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「quiet」是否用得自然？",
  "framework": [
   "Answer first 先答",
   "Because... 给理由",
   "For example... 举例"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：quiet",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "quiet",
   "concentrate",
   "background noise"
  ]
 },
 {
  "id": "SP-P1-011",
  "skill": "speaking",
  "part": 1,
  "group": "Work & Study",
  "type": "part1-question",
  "topic": "工作或学习",
  "difficulty": "Band 6.0",
  "week": 6,
  "title": "口语 Part 1 · 工作或学习",
  "text": "Are you working or studying at the moment?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「工作或学习」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「at the moment」是否用得自然？",
  "framework": [
   "Short answer 简答",
   "Detail 细节",
   "Feeling / habit 感受或习惯"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：at the moment",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "at the moment",
   "full-time",
   "a degree in"
  ]
 },
 {
  "id": "SP-P1-012",
  "skill": "speaking",
  "part": 1,
  "group": "Work & Study",
  "type": "part1-question",
  "topic": "工作场所",
  "difficulty": "Band 6.0",
  "week": 6,
  "title": "口语 Part 1 · 工作场所",
  "text": "What do you like most about your workplace or place of study?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「工作场所」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「workplace」是否用得自然？",
  "framework": [
   "Direct answer 直接回答",
   "Reason 补原因",
   "Personal example 个人例子"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：workplace",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "workplace",
   "atmosphere",
   "supportive colleagues"
  ]
 },
 {
  "id": "SP-P1-013",
  "skill": "speaking",
  "part": 1,
  "group": "Work & Study",
  "type": "part1-question",
  "topic": "同事同学",
  "difficulty": "Band 6.0",
  "week": 7,
  "title": "口语 Part 1 · 同事同学",
  "text": "Do you prefer to work alone or with other people?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「同事同学」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「work alone」是否用得自然？",
  "framework": [
   "Answer first 先答",
   "Because... 给理由",
   "For example... 举例"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：work alone",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "work alone",
   "teamwork",
   "share ideas"
  ]
 },
 {
  "id": "SP-P1-014",
  "skill": "speaking",
  "part": 1,
  "group": "Work & Study",
  "type": "part1-question",
  "topic": "会议讨论",
  "difficulty": "Band 6.0",
  "week": 7,
  "title": "口语 Part 1 · 会议讨论",
  "text": "How often do you have meetings or group discussions?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「会议讨论」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「meetings」是否用得自然？",
  "framework": [
   "Short answer 简答",
   "Detail 细节",
   "Feeling / habit 感受或习惯"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：meetings",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "meetings",
   "discuss progress",
   "take notes"
  ]
 },
 {
  "id": "SP-P1-015",
  "skill": "speaking",
  "part": 1,
  "group": "Work & Study",
  "type": "part1-question",
  "topic": "截止日期",
  "difficulty": "Band 6.0",
  "week": 8,
  "title": "口语 Part 1 · 截止日期",
  "text": "How do you usually organise your work when you have a deadline?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「截止日期」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「deadline」是否用得自然？",
  "framework": [
   "Direct answer 直接回答",
   "Reason 补原因",
   "Personal example 个人例子"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：deadline",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "deadline",
   "prioritise tasks",
   "in advance"
  ]
 },
 {
  "id": "SP-P1-016",
  "skill": "speaking",
  "part": 1,
  "group": "Work & Study",
  "type": "part1-question",
  "topic": "工作技能",
  "difficulty": "Band 6.0",
  "week": 8,
  "title": "口语 Part 1 · 工作技能",
  "text": "Which skill is most useful in your job or studies?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「工作技能」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「useful skill」是否用得自然？",
  "framework": [
   "Answer first 先答",
   "Because... 给理由",
   "For example... 举例"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：useful skill",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "useful skill",
   "communication",
   "problem-solving"
  ]
 },
 {
  "id": "SP-P1-017",
  "skill": "speaking",
  "part": 1,
  "group": "Work & Study",
  "type": "part1-question",
  "topic": "学习地点",
  "difficulty": "Band 6.0",
  "week": 9,
  "title": "口语 Part 1 · 学习地点",
  "text": "Where do you find it easiest to concentrate on studying?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「学习地点」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「concentrate」是否用得自然？",
  "framework": [
   "Short answer 简答",
   "Detail 细节",
   "Feeling / habit 感受或习惯"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：concentrate",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "concentrate",
   "distractions",
   "a quiet corner"
  ]
 },
 {
  "id": "SP-P1-018",
  "skill": "speaking",
  "part": 1,
  "group": "Work & Study",
  "type": "part1-question",
  "topic": "未来职业",
  "difficulty": "Band 6.0",
  "week": 9,
  "title": "口语 Part 1 · 未来职业",
  "text": "What kind of work would you like to do in the future?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「未来职业」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「career plans」是否用得自然？",
  "framework": [
   "Direct answer 直接回答",
   "Reason 补原因",
   "Personal example 个人例子"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：career plans",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "career plans",
   "in the future",
   "gain experience"
  ]
 },
 {
  "id": "SP-P1-019",
  "skill": "speaking",
  "part": 1,
  "group": "Food & Drink",
  "type": "part1-question",
  "topic": "早餐习惯",
  "difficulty": "Band 6.0",
  "week": 10,
  "title": "口语 Part 1 · 早餐习惯",
  "text": "What do you usually eat for breakfast?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「早餐习惯」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「for breakfast」是否用得自然？",
  "framework": [
   "Answer first 先答",
   "Because... 给理由",
   "For example... 举例"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：for breakfast",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "for breakfast",
   "a light meal",
   "skip breakfast"
  ]
 },
 {
  "id": "SP-P1-020",
  "skill": "speaking",
  "part": 1,
  "group": "Food & Drink",
  "type": "part1-question",
  "topic": "自己做饭",
  "difficulty": "Band 6.0",
  "week": 10,
  "title": "口语 Part 1 · 自己做饭",
  "text": "How often do you cook meals at home?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「自己做饭」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「cook at home」是否用得自然？",
  "framework": [
   "Short answer 简答",
   "Detail 细节",
   "Feeling / habit 感受或习惯"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：cook at home",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "cook at home",
   "follow a recipe",
   "fresh ingredients"
  ]
 },
 {
  "id": "SP-P1-021",
  "skill": "speaking",
  "part": 1,
  "group": "Food & Drink",
  "type": "part1-question",
  "topic": "外出就餐",
  "difficulty": "Band 6.0",
  "week": 11,
  "title": "口语 Part 1 · 外出就餐",
  "text": "What kind of restaurants do you enjoy going to?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「外出就餐」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「eat out」是否用得自然？",
  "framework": [
   "Direct answer 直接回答",
   "Reason 补原因",
   "Personal example 个人例子"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：eat out",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "eat out",
   "local restaurants",
   "book a table"
  ]
 },
 {
  "id": "SP-P1-022",
  "skill": "speaking",
  "part": 1,
  "group": "Food & Drink",
  "type": "part1-question",
  "topic": "辛辣食物",
  "difficulty": "Band 6.0",
  "week": 11,
  "title": "口语 Part 1 · 辛辣食物",
  "text": "Do you enjoy spicy food?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「辛辣食物」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「spicy food」是否用得自然？",
  "framework": [
   "Answer first 先答",
   "Because... 给理由",
   "For example... 举例"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：spicy food",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "spicy food",
   "hot peppers",
   "mild flavours"
  ]
 },
 {
  "id": "SP-P1-023",
  "skill": "speaking",
  "part": 1,
  "group": "Food & Drink",
  "type": "part1-question",
  "topic": "茶与咖啡",
  "difficulty": "Band 6.0",
  "week": 12,
  "title": "口语 Part 1 · 茶与咖啡",
  "text": "Do you prefer tea or coffee during the day?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「茶与咖啡」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「a cup of tea」是否用得自然？",
  "framework": [
   "Short answer 简答",
   "Detail 细节",
   "Feeling / habit 感受或习惯"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：a cup of tea",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "a cup of tea",
   "strong coffee",
   "keep me awake"
  ]
 },
 {
  "id": "SP-P1-024",
  "skill": "speaking",
  "part": 1,
  "group": "Food & Drink",
  "type": "part1-question",
  "topic": "健康饮食",
  "difficulty": "Band 6.0",
  "week": 12,
  "title": "口语 Part 1 · 健康饮食",
  "text": "Do you try to eat healthily?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「健康饮食」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「eat healthily」是否用得自然？",
  "framework": [
   "Direct answer 直接回答",
   "Reason 补原因",
   "Personal example 个人例子"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：eat healthily",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "eat healthily",
   "balanced diet",
   "avoid junk food"
  ]
 },
 {
  "id": "SP-P1-025",
  "skill": "speaking",
  "part": 1,
  "group": "Food & Drink",
  "type": "part1-question",
  "topic": "街头小吃",
  "difficulty": "Band 6.0",
  "week": 13,
  "title": "口语 Part 1 · 街头小吃",
  "text": "Have you ever tried street food in another city or country?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「街头小吃」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「street food」是否用得自然？",
  "framework": [
   "Answer first 先答",
   "Because... 给理由",
   "For example... 举例"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：street food",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "street food",
   "food stalls",
   "local specialities"
  ]
 },
 {
  "id": "SP-P1-026",
  "skill": "speaking",
  "part": 1,
  "group": "Food & Drink",
  "type": "part1-question",
  "topic": "家人聚餐",
  "difficulty": "Band 6.0",
  "week": 13,
  "title": "口语 Part 1 · 家人聚餐",
  "text": "How often do you eat together with your family or friends?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「家人聚餐」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「eat together」是否用得自然？",
  "framework": [
   "Short answer 简答",
   "Detail 细节",
   "Feeling / habit 感受或习惯"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：eat together",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "eat together",
   "share dishes",
   "catch up with"
  ]
 },
 {
  "id": "SP-P1-027",
  "skill": "speaking",
  "part": 1,
  "group": "Travel & Transport",
  "type": "part1-question",
  "topic": "日常出行",
  "difficulty": "Band 6.5",
  "week": 14,
  "title": "口语 Part 1 · 日常出行",
  "text": "How do you usually travel to work or school?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「日常出行」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「travel by bus」是否用得自然？",
  "framework": [
   "Direct answer 直接回答",
   "Reason 补原因",
   "Personal example 个人例子"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：travel by bus",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "travel by bus",
   "commute",
   "rush hour"
  ]
 },
 {
  "id": "SP-P1-028",
  "skill": "speaking",
  "part": 1,
  "group": "Travel & Transport",
  "type": "part1-question",
  "topic": "城市交通",
  "difficulty": "Band 6.5",
  "week": 14,
  "title": "口语 Part 1 · 城市交通",
  "text": "Is traffic a serious problem where you live?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「城市交通」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「heavy traffic」是否用得自然？",
  "framework": [
   "Answer first 先答",
   "Because... 给理由",
   "For example... 举例"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：heavy traffic",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "heavy traffic",
   "traffic jams",
   "peak hours"
  ]
 },
 {
  "id": "SP-P1-029",
  "skill": "speaking",
  "part": 1,
  "group": "Travel & Transport",
  "type": "part1-question",
  "topic": "骑自行车",
  "difficulty": "Band 6.5",
  "week": 15,
  "title": "口语 Part 1 · 骑自行车",
  "text": "Do you enjoy riding a bicycle in your city?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「骑自行车」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「ride a bicycle」是否用得自然？",
  "framework": [
   "Short answer 简答",
   "Detail 细节",
   "Feeling / habit 感受或习惯"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：ride a bicycle",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "ride a bicycle",
   "cycle lanes",
   "fresh air"
  ]
 },
 {
  "id": "SP-P1-030",
  "skill": "speaking",
  "part": 1,
  "group": "Travel & Transport",
  "type": "part1-question",
  "topic": "火车旅行",
  "difficulty": "Band 6.5",
  "week": 15,
  "title": "口语 Part 1 · 火车旅行",
  "text": "When did you last travel by train, and where did you go?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「火车旅行」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「travel by train」是否用得自然？",
  "framework": [
   "Direct answer 直接回答",
   "Reason 补原因",
   "Personal example 个人例子"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：travel by train",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "travel by train",
   "a long journey",
   "window seat"
  ]
 },
 {
  "id": "SP-P1-031",
  "skill": "speaking",
  "part": 1,
  "group": "Travel & Transport",
  "type": "part1-question",
  "topic": "国内度假",
  "difficulty": "Band 6.5",
  "week": 16,
  "title": "口语 Part 1 · 国内度假",
  "text": "Where do people in your country usually go on holiday?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「国内度假」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「go on holiday」是否用得自然？",
  "framework": [
   "Answer first 先答",
   "Because... 给理由",
   "For example... 举例"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：go on holiday",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "go on holiday",
   "popular destinations",
   "seaside towns"
  ]
 },
 {
  "id": "SP-P1-032",
  "skill": "speaking",
  "part": 1,
  "group": "Travel & Transport",
  "type": "part1-question",
  "topic": "独自旅行",
  "difficulty": "Band 6.5",
  "week": 16,
  "title": "口语 Part 1 · 独自旅行",
  "text": "Would you like to travel alone one day?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「独自旅行」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「travel alone」是否用得自然？",
  "framework": [
   "Short answer 简答",
   "Detail 细节",
   "Feeling / habit 感受或习惯"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：travel alone",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "travel alone",
   "independent",
   "meet new people"
  ]
 },
 {
  "id": "SP-P1-033",
  "skill": "speaking",
  "part": 1,
  "group": "Travel & Transport",
  "type": "part1-question",
  "topic": "看地图导航",
  "difficulty": "Band 6.5",
  "week": 17,
  "title": "口语 Part 1 · 看地图导航",
  "text": "Do you use maps on your phone when you visit a new place?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「看地图导航」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「navigation app」是否用得自然？",
  "framework": [
   "Direct answer 直接回答",
   "Reason 补原因",
   "Personal example 个人例子"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：navigation app",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "navigation app",
   "find my way",
   "get lost"
  ]
 },
 {
  "id": "SP-P1-034",
  "skill": "speaking",
  "part": 1,
  "group": "Travel & Transport",
  "type": "part1-question",
  "topic": "机场体验",
  "difficulty": "Band 6.5",
  "week": 17,
  "title": "口语 Part 1 · 机场体验",
  "text": "What do you usually do while waiting at an airport?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「机场体验」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「waiting at the airport」是否用得自然？",
  "framework": [
   "Answer first 先答",
   "Because... 给理由",
   "For example... 举例"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：waiting at the airport",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "waiting at the airport",
   "departure lounge",
   "duty-free shops"
  ]
 },
 {
  "id": "SP-P1-035",
  "skill": "speaking",
  "part": 1,
  "group": "Technology",
  "type": "part1-question",
  "topic": "社交媒体",
  "difficulty": "Band 6.5",
  "week": 18,
  "title": "口语 Part 1 · 社交媒体",
  "text": "Which social media apps do you use most often?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「社交媒体」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「social media」是否用得自然？",
  "framework": [
   "Short answer 简答",
   "Detail 细节",
   "Feeling / habit 感受或习惯"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：social media",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "social media",
   "keep in touch",
   "share photos"
  ]
 },
 {
  "id": "SP-P1-036",
  "skill": "speaking",
  "part": 1,
  "group": "Technology",
  "type": "part1-question",
  "topic": "网上购物",
  "difficulty": "Band 6.5",
  "week": 18,
  "title": "口语 Part 1 · 网上购物",
  "text": "What kinds of things do you buy online?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「网上购物」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「buy online」是否用得自然？",
  "framework": [
   "Direct answer 直接回答",
   "Reason 补原因",
   "Personal example 个人例子"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：buy online",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "buy online",
   "delivery",
   "compare prices"
  ]
 },
 {
  "id": "SP-P1-037",
  "skill": "speaking",
  "part": 1,
  "group": "Technology",
  "type": "part1-question",
  "topic": "常用应用",
  "difficulty": "Band 6.5",
  "week": 19,
  "title": "口语 Part 1 · 常用应用",
  "text": "Is there an app on your phone that you could not live without?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「常用应用」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「could not live without」是否用得自然？",
  "framework": [
   "Answer first 先答",
   "Because... 给理由",
   "For example... 举例"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：could not live without",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "could not live without",
   "useful app",
   "daily life"
  ]
 },
 {
  "id": "SP-P1-038",
  "skill": "speaking",
  "part": 1,
  "group": "Technology",
  "type": "part1-question",
  "topic": "视频通话",
  "difficulty": "Band 6.5",
  "week": 19,
  "title": "口语 Part 1 · 视频通话",
  "text": "How often do you make video calls to family or friends?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「视频通话」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「video calls」是否用得自然？",
  "framework": [
   "Short answer 简答",
   "Detail 细节",
   "Feeling / habit 感受或习惯"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：video calls",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "video calls",
   "face to face",
   "stay in contact"
  ]
 },
 {
  "id": "SP-P1-039",
  "skill": "speaking",
  "part": 1,
  "group": "Technology",
  "type": "part1-question",
  "topic": "账号安全",
  "difficulty": "Band 6.5",
  "week": 20,
  "title": "口语 Part 1 · 账号安全",
  "text": "How do you keep your online accounts safe?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「账号安全」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「passwords」是否用得自然？",
  "framework": [
   "Direct answer 直接回答",
   "Reason 补原因",
   "Personal example 个人例子"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：passwords",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "passwords",
   "two-step verification",
   "personal information"
  ]
 },
 {
  "id": "SP-P1-040",
  "skill": "speaking",
  "part": 1,
  "group": "Technology",
  "type": "part1-question",
  "topic": "家用机器人",
  "difficulty": "Band 6.5",
  "week": 20,
  "title": "口语 Part 1 · 家用机器人",
  "text": "Would you like a robot to help with housework at home?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「家用机器人」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「housework」是否用得自然？",
  "framework": [
   "Answer first 先答",
   "Because... 给理由",
   "For example... 举例"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：housework",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "housework",
   "vacuum cleaner",
   "save time"
  ]
 },
 {
  "id": "SP-P1-041",
  "skill": "speaking",
  "part": 1,
  "group": "Technology",
  "type": "part1-question",
  "topic": "在线学习工具",
  "difficulty": "Band 6.5",
  "week": 21,
  "title": "口语 Part 1 · 在线学习工具",
  "text": "Have you ever learned something new from an online course or video?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「在线学习工具」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「online course」是否用得自然？",
  "framework": [
   "Short answer 简答",
   "Detail 细节",
   "Feeling / habit 感受或习惯"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：online course",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "online course",
   "learn at my own pace",
   "tutorials"
  ]
 },
 {
  "id": "SP-P1-042",
  "skill": "speaking",
  "part": 1,
  "group": "Health & Sport",
  "type": "part1-question",
  "topic": "日常锻炼",
  "difficulty": "Band 6.5",
  "week": 21,
  "title": "口语 Part 1 · 日常锻炼",
  "text": "How often do you exercise each week?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「日常锻炼」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「exercise regularly」是否用得自然？",
  "framework": [
   "Direct answer 直接回答",
   "Reason 补原因",
   "Personal example 个人例子"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：exercise regularly",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "exercise regularly",
   "keep fit",
   "a weekly routine"
  ]
 },
 {
  "id": "SP-P1-043",
  "skill": "speaking",
  "part": 1,
  "group": "Health & Sport",
  "type": "part1-question",
  "topic": "睡眠习惯",
  "difficulty": "Band 6.5",
  "week": 22,
  "title": "口语 Part 1 · 睡眠习惯",
  "text": "Do you usually get enough sleep?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「睡眠习惯」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「get enough sleep」是否用得自然？",
  "framework": [
   "Answer first 先答",
   "Because... 给理由",
   "For example... 举例"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：get enough sleep",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "get enough sleep",
   "stay up late",
   "feel tired"
  ]
 },
 {
  "id": "SP-P1-044",
  "skill": "speaking",
  "part": 1,
  "group": "Health & Sport",
  "type": "part1-question",
  "topic": "观看体育",
  "difficulty": "Band 6.5",
  "week": 22,
  "title": "口语 Part 1 · 观看体育",
  "text": "Which sports do you enjoy watching on television?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「观看体育」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「watch matches」是否用得自然？",
  "framework": [
   "Short answer 简答",
   "Detail 细节",
   "Feeling / habit 感受或习惯"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：watch matches",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "watch matches",
   "support a team",
   "live broadcasts"
  ]
 },
 {
  "id": "SP-P1-045",
  "skill": "speaking",
  "part": 1,
  "group": "Health & Sport",
  "type": "part1-question",
  "topic": "户外活动",
  "difficulty": "Band 6.5",
  "week": 23,
  "title": "口语 Part 1 · 户外活动",
  "text": "What outdoor activities do you like doing in your free time?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「户外活动」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「outdoor activities」是否用得自然？",
  "framework": [
   "Direct answer 直接回答",
   "Reason 补原因",
   "Personal example 个人例子"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：outdoor activities",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "outdoor activities",
   "hiking",
   "get some fresh air"
  ]
 },
 {
  "id": "SP-P1-046",
  "skill": "speaking",
  "part": 1,
  "group": "Health & Sport",
  "type": "part1-question",
  "topic": "健康习惯",
  "difficulty": "Band 6.5",
  "week": 23,
  "title": "口语 Part 1 · 健康习惯",
  "text": "What do you do to stay healthy besides exercise?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「健康习惯」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「stay healthy」是否用得自然？",
  "framework": [
   "Answer first 先答",
   "Because... 给理由",
   "For example... 举例"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：stay healthy",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "stay healthy",
   "drink enough water",
   "regular meals"
  ]
 },
 {
  "id": "SP-P1-047",
  "skill": "speaking",
  "part": 1,
  "group": "Health & Sport",
  "type": "part1-question",
  "topic": "散步",
  "difficulty": "Band 6.5",
  "week": 24,
  "title": "口语 Part 1 · 散步",
  "text": "Do you enjoy going for a walk after meals?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「散步」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「go for a walk」是否用得自然？",
  "framework": [
   "Short answer 简答",
   "Detail 细节",
   "Feeling / habit 感受或习惯"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：go for a walk",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "go for a walk",
   "after dinner",
   "clear my head"
  ]
 },
 {
  "id": "SP-P1-048",
  "skill": "speaking",
  "part": 1,
  "group": "Health & Sport",
  "type": "part1-question",
  "topic": "团队运动",
  "difficulty": "Band 6.5",
  "week": 24,
  "title": "口语 Part 1 · 团队运动",
  "text": "Have you ever played a team sport regularly?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「团队运动」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「team sport」是否用得自然？",
  "framework": [
   "Direct answer 直接回答",
   "Reason 补原因",
   "Personal example 个人例子"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：team sport",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "team sport",
   "teammates",
   "train together"
  ]
 },
 {
  "id": "SP-P1-049",
  "skill": "speaking",
  "part": 1,
  "group": "Health & Sport",
  "type": "part1-question",
  "topic": "运动场所",
  "difficulty": "Band 6.5",
  "week": 25,
  "title": "口语 Part 1 · 运动场所",
  "text": "Are there good places to exercise near your home?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「运动场所」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「sports centre」是否用得自然？",
  "framework": [
   "Answer first 先答",
   "Because... 给理由",
   "For example... 举例"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：sports centre",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "sports centre",
   "running track",
   "public parks"
  ]
 },
 {
  "id": "SP-P1-050",
  "skill": "speaking",
  "part": 1,
  "group": "Nature & Weather",
  "type": "part1-question",
  "topic": "喜欢的季节",
  "difficulty": "Band 6.5",
  "week": 25,
  "title": "口语 Part 1 · 喜欢的季节",
  "text": "Which season do you like best, and why?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「喜欢的季节」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「season」是否用得自然？",
  "framework": [
   "Short answer 简答",
   "Detail 细节",
   "Feeling / habit 感受或习惯"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：season",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "season",
   "mild weather",
   "longer days"
  ]
 },
 {
  "id": "SP-P1-051",
  "skill": "speaking",
  "part": 1,
  "group": "Nature & Weather",
  "type": "part1-question",
  "topic": "下雨天",
  "difficulty": "Band 6.5",
  "week": 26,
  "title": "口语 Part 1 · 下雨天",
  "text": "How does rainy weather affect your daily plans?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「下雨天」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「rainy weather」是否用得自然？",
  "framework": [
   "Direct answer 直接回答",
   "Reason 补原因",
   "Personal example 个人例子"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：rainy weather",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "rainy weather",
   "change plans",
   "carry an umbrella"
  ]
 },
 {
  "id": "SP-P1-052",
  "skill": "speaking",
  "part": 1,
  "group": "Nature & Weather",
  "type": "part1-question",
  "topic": "城市公园",
  "difficulty": "Band 6.5",
  "week": 26,
  "title": "口语 Part 1 · 城市公园",
  "text": "How often do you go to a park near your home?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「城市公园」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「public park」是否用得自然？",
  "framework": [
   "Answer first 先答",
   "Because... 给理由",
   "For example... 举例"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：public park",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "public park",
   "green space",
   "relax outdoors"
  ]
 },
 {
  "id": "SP-P1-053",
  "skill": "speaking",
  "part": 1,
  "group": "Nature & Weather",
  "type": "part1-question",
  "topic": "宠物",
  "difficulty": "Band 7.0",
  "week": 27,
  "title": "口语 Part 1 · 宠物",
  "text": "Have you ever kept a pet at home?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「宠物」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「keep a pet」是否用得自然？",
  "framework": [
   "Short answer 简答",
   "Detail 细节",
   "Feeling / habit 感受或习惯"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：keep a pet",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "keep a pet",
   "look after",
   "companionship"
  ]
 },
 {
  "id": "SP-P1-054",
  "skill": "speaking",
  "part": 1,
  "group": "Nature & Weather",
  "type": "part1-question",
  "topic": "种植物",
  "difficulty": "Band 7.0",
  "week": 27,
  "title": "口语 Part 1 · 种植物",
  "text": "Do you enjoy growing plants or flowers?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「种植物」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「grow plants」是否用得自然？",
  "framework": [
   "Direct answer 直接回答",
   "Reason 补原因",
   "Personal example 个人例子"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：grow plants",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "grow plants",
   "balcony garden",
   "water the plants"
  ]
 },
 {
  "id": "SP-P1-055",
  "skill": "speaking",
  "part": 1,
  "group": "Nature & Weather",
  "type": "part1-question",
  "topic": "海边与山里",
  "difficulty": "Band 7.0",
  "week": 28,
  "title": "口语 Part 1 · 海边与山里",
  "text": "Do you prefer spending holidays by the sea or in the mountains?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「海边与山里」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「by the sea」是否用得自然？",
  "framework": [
   "Answer first 先答",
   "Because... 给理由",
   "For example... 举例"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：by the sea",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "by the sea",
   "mountain scenery",
   "peaceful"
  ]
 },
 {
  "id": "SP-P1-056",
  "skill": "speaking",
  "part": 1,
  "group": "Nature & Weather",
  "type": "part1-question",
  "topic": "天气预报",
  "difficulty": "Band 7.0",
  "week": 28,
  "title": "口语 Part 1 · 天气预报",
  "text": "Do you check the weather forecast before going out?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「天气预报」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「weather forecast」是否用得自然？",
  "framework": [
   "Short answer 简答",
   "Detail 细节",
   "Feeling / habit 感受或习惯"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：weather forecast",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "weather forecast",
   "check the temperature",
   "dress appropriately"
  ]
 },
 {
  "id": "SP-P1-057",
  "skill": "speaking",
  "part": 1,
  "group": "Nature & Weather",
  "type": "part1-question",
  "topic": "日常环保",
  "difficulty": "Band 7.0",
  "week": 29,
  "title": "口语 Part 1 · 日常环保",
  "text": "What small things do you do to protect the environment?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「日常环保」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「recycle」是否用得自然？",
  "framework": [
   "Direct answer 直接回答",
   "Reason 补原因",
   "Personal example 个人例子"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：recycle",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "recycle",
   "save water",
   "reusable bags"
  ]
 },
 {
  "id": "SP-P1-058",
  "skill": "speaking",
  "part": 1,
  "group": "Arts & Media",
  "type": "part1-question",
  "topic": "听音乐",
  "difficulty": "Band 7.0",
  "week": 29,
  "title": "口语 Part 1 · 听音乐",
  "text": "What kind of music do you listen to when you relax?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「听音乐」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「listen to music」是否用得自然？",
  "framework": [
   "Answer first 先答",
   "Because... 给理由",
   "For example... 举例"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：listen to music",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "listen to music",
   "relaxing",
   "favourite singer"
  ]
 },
 {
  "id": "SP-P1-059",
  "skill": "speaking",
  "part": 1,
  "group": "Arts & Media",
  "type": "part1-question",
  "topic": "看电影",
  "difficulty": "Band 7.0",
  "week": 30,
  "title": "口语 Part 1 · 看电影",
  "text": "How often do you watch films, and where do you watch them?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「看电影」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「watch films」是否用得自然？",
  "framework": [
   "Short answer 简答",
   "Detail 细节",
   "Feeling / habit 感受或习惯"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：watch films",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "watch films",
   "at the cinema",
   "streaming platforms"
  ]
 },
 {
  "id": "SP-P1-060",
  "skill": "speaking",
  "part": 1,
  "group": "Arts & Media",
  "type": "part1-question",
  "topic": "摄影",
  "difficulty": "Band 7.0",
  "week": 30,
  "title": "口语 Part 1 · 摄影",
  "text": "Do you enjoy taking photographs when you travel?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「摄影」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「take photographs」是否用得自然？",
  "framework": [
   "Direct answer 直接回答",
   "Reason 补原因",
   "Personal example 个人例子"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：take photographs",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "take photographs",
   "scenery",
   "share online"
  ]
 },
 {
  "id": "SP-P1-061",
  "skill": "speaking",
  "part": 1,
  "group": "Arts & Media",
  "type": "part1-question",
  "topic": "参观博物馆",
  "difficulty": "Band 7.0",
  "week": 31,
  "title": "口语 Part 1 · 参观博物馆",
  "text": "When did you last visit a museum or art gallery?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「参观博物馆」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「museum」是否用得自然？",
  "framework": [
   "Answer first 先答",
   "Because... 给理由",
   "For example... 举例"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：museum",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "museum",
   "exhibition",
   "historical objects"
  ]
 },
 {
  "id": "SP-P1-062",
  "skill": "speaking",
  "part": 1,
  "group": "Arts & Media",
  "type": "part1-question",
  "topic": "获取新闻",
  "difficulty": "Band 7.0",
  "week": 31,
  "title": "口语 Part 1 · 获取新闻",
  "text": "How do you usually get news about current events?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「获取新闻」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「current events」是否用得自然？",
  "framework": [
   "Short answer 简答",
   "Detail 细节",
   "Feeling / habit 感受或习惯"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：current events",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "current events",
   "news apps",
   "headlines"
  ]
 },
 {
  "id": "SP-P1-063",
  "skill": "speaking",
  "part": 1,
  "group": "Arts & Media",
  "type": "part1-question",
  "topic": "电视节目",
  "difficulty": "Band 7.0",
  "week": 32,
  "title": "口语 Part 1 · 电视节目",
  "text": "Is there a television programme you watch regularly?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「电视节目」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「TV programme」是否用得自然？",
  "framework": [
   "Direct answer 直接回答",
   "Reason 补原因",
   "Personal example 个人例子"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：TV programme",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "TV programme",
   "series",
   "episodes"
  ]
 },
 {
  "id": "SP-P1-064",
  "skill": "speaking",
  "part": 1,
  "group": "Arts & Media",
  "type": "part1-question",
  "topic": "绘画手工",
  "difficulty": "Band 7.0",
  "week": 32,
  "title": "口语 Part 1 · 绘画手工",
  "text": "Did you enjoy drawing or making things when you were a child?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「绘画手工」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「drawing」是否用得自然？",
  "framework": [
   "Answer first 先答",
   "Because... 给理由",
   "For example... 举例"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：drawing",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "drawing",
   "make things by hand",
   "creative"
  ]
 },
 {
  "id": "SP-P1-065",
  "skill": "speaking",
  "part": 1,
  "group": "Shopping & Money",
  "type": "part1-question",
  "topic": "购物频率",
  "difficulty": "Band 7.0",
  "week": 33,
  "title": "口语 Part 1 · 购物频率",
  "text": "How often do you go shopping for clothes?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「购物频率」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「go shopping」是否用得自然？",
  "framework": [
   "Short answer 简答",
   "Detail 细节",
   "Feeling / habit 感受或习惯"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：go shopping",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "go shopping",
   "try on clothes",
   "sales"
  ]
 },
 {
  "id": "SP-P1-066",
  "skill": "speaking",
  "part": 1,
  "group": "Shopping & Money",
  "type": "part1-question",
  "topic": "传统市场",
  "difficulty": "Band 7.0",
  "week": 33,
  "title": "口语 Part 1 · 传统市场",
  "text": "Do you prefer shopping in markets or in large shopping centres?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「传统市场」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「local markets」是否用得自然？",
  "framework": [
   "Direct answer 直接回答",
   "Reason 补原因",
   "Personal example 个人例子"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：local markets",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "local markets",
   "shopping centres",
   "fresh produce"
  ]
 },
 {
  "id": "SP-P1-067",
  "skill": "speaking",
  "part": 1,
  "group": "Shopping & Money",
  "type": "part1-question",
  "topic": "存钱习惯",
  "difficulty": "Band 7.0",
  "week": 34,
  "title": "口语 Part 1 · 存钱习惯",
  "text": "Do you find it easy to save money each month?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「存钱习惯」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「save money」是否用得自然？",
  "framework": [
   "Answer first 先答",
   "Because... 给理由",
   "For example... 举例"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：save money",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "save money",
   "monthly budget",
   "unnecessary spending"
  ]
 },
 {
  "id": "SP-P1-068",
  "skill": "speaking",
  "part": 1,
  "group": "Shopping & Money",
  "type": "part1-question",
  "topic": "送礼物",
  "difficulty": "Band 7.0",
  "week": 34,
  "title": "口语 Part 1 · 送礼物",
  "text": "What kinds of gifts do you usually give to friends?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「送礼物」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「give gifts」是否用得自然？",
  "framework": [
   "Short answer 简答",
   "Detail 细节",
   "Feeling / habit 感受或习惯"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：give gifts",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "give gifts",
   "birthdays",
   "something practical"
  ]
 },
 {
  "id": "SP-P1-069",
  "skill": "speaking",
  "part": 1,
  "group": "Shopping & Money",
  "type": "part1-question",
  "topic": "品牌选择",
  "difficulty": "Band 7.0",
  "week": 35,
  "title": "口语 Part 1 · 品牌选择",
  "text": "Do you care about brand names when you buy things?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「品牌选择」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「brand names」是否用得自然？",
  "framework": [
   "Direct answer 直接回答",
   "Reason 补原因",
   "Personal example 个人例子"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：brand names",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "brand names",
   "quality",
   "value for money"
  ]
 },
 {
  "id": "SP-P1-070",
  "skill": "speaking",
  "part": 1,
  "group": "Shopping & Money",
  "type": "part1-question",
  "topic": "二手物品",
  "difficulty": "Band 7.0",
  "week": 35,
  "title": "口语 Part 1 · 二手物品",
  "text": "Have you ever bought anything second-hand?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「二手物品」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「second-hand」是否用得自然？",
  "framework": [
   "Answer first 先答",
   "Because... 给理由",
   "For example... 举例"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：second-hand",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "second-hand",
   "in good condition",
   "save money"
  ]
 },
 {
  "id": "SP-P1-071",
  "skill": "speaking",
  "part": 1,
  "group": "Shopping & Money",
  "type": "part1-question",
  "topic": "支付方式",
  "difficulty": "Band 7.0",
  "week": 36,
  "title": "口语 Part 1 · 支付方式",
  "text": "Do you prefer to pay in cash or by card or phone?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「支付方式」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「pay in cash」是否用得自然？",
  "framework": [
   "Short answer 简答",
   "Detail 细节",
   "Feeling / habit 感受或习惯"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：pay in cash",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "pay in cash",
   "mobile payment",
   "convenient"
  ]
 },
 {
  "id": "SP-P1-072",
  "skill": "speaking",
  "part": 1,
  "group": "Shopping & Money",
  "type": "part1-question",
  "topic": "广告影响",
  "difficulty": "Band 7.0",
  "week": 36,
  "title": "口语 Part 1 · 广告影响",
  "text": "Do advertisements influence what you buy?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「广告影响」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「advertisements」是否用得自然？",
  "framework": [
   "Direct answer 直接回答",
   "Reason 补原因",
   "Personal example 个人例子"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：advertisements",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "advertisements",
   "influence",
   "special offers"
  ]
 },
 {
  "id": "SP-P1-073",
  "skill": "speaking",
  "part": 1,
  "group": "People & Relationships",
  "type": "part1-question",
  "topic": "朋友相处",
  "difficulty": "Band 7.0",
  "week": 37,
  "title": "口语 Part 1 · 朋友相处",
  "text": "How often do you meet your close friends?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「朋友相处」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「close friends」是否用得自然？",
  "framework": [
   "Answer first 先答",
   "Because... 给理由",
   "For example... 举例"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：close friends",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "close friends",
   "meet up",
   "catch up"
  ]
 },
 {
  "id": "SP-P1-074",
  "skill": "speaking",
  "part": 1,
  "group": "People & Relationships",
  "type": "part1-question",
  "topic": "家人时光",
  "difficulty": "Band 7.0",
  "week": 37,
  "title": "口语 Part 1 · 家人时光",
  "text": "What do you enjoy doing together with your family?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「家人时光」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「spend time together」是否用得自然？",
  "framework": [
   "Short answer 简答",
   "Detail 细节",
   "Feeling / habit 感受或习惯"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：spend time together",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "spend time together",
   "family meals",
   "day trips"
  ]
 },
 {
  "id": "SP-P1-075",
  "skill": "speaking",
  "part": 1,
  "group": "People & Relationships",
  "type": "part1-question",
  "topic": "童年朋友",
  "difficulty": "Band 7.0",
  "week": 38,
  "title": "口语 Part 1 · 童年朋友",
  "text": "Are you still in touch with any friends from childhood?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「童年朋友」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「childhood friends」是否用得自然？",
  "framework": [
   "Direct answer 直接回答",
   "Reason 补原因",
   "Personal example 个人例子"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：childhood friends",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "childhood friends",
   "keep in touch",
   "grow up together"
  ]
 },
 {
  "id": "SP-P1-076",
  "skill": "speaking",
  "part": 1,
  "group": "People & Relationships",
  "type": "part1-question",
  "topic": "结识新人",
  "difficulty": "Band 7.0",
  "week": 38,
  "title": "口语 Part 1 · 结识新人",
  "text": "Do you find it easy to talk to people you have just met?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「结识新人」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「meet new people」是否用得自然？",
  "framework": [
   "Answer first 先答",
   "Because... 给理由",
   "For example... 举例"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：meet new people",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "meet new people",
   "start a conversation",
   "shy"
  ]
 },
 {
  "id": "SP-P1-077",
  "skill": "speaking",
  "part": 1,
  "group": "People & Relationships",
  "type": "part1-question",
  "topic": "帮助他人",
  "difficulty": "Band 7.0",
  "week": 39,
  "title": "口语 Part 1 · 帮助他人",
  "text": "When did you last help someone you did not know well?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「帮助他人」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「help a stranger」是否用得自然？",
  "framework": [
   "Short answer 简答",
   "Detail 细节",
   "Feeling / habit 感受或习惯"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：help a stranger",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "help a stranger",
   "give directions",
   "lend a hand"
  ]
 },
 {
  "id": "SP-P1-078",
  "skill": "speaking",
  "part": 1,
  "group": "People & Relationships",
  "type": "part1-question",
  "topic": "庆祝节日",
  "difficulty": "Band 7.0",
  "week": 39,
  "title": "口语 Part 1 · 庆祝节日",
  "text": "How do you usually celebrate important festivals with others?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「庆祝节日」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「celebrate festivals」是否用得自然？",
  "framework": [
   "Direct answer 直接回答",
   "Reason 补原因",
   "Personal example 个人例子"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：celebrate festivals",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "celebrate festivals",
   "traditional food",
   "family gatherings"
  ]
 },
 {
  "id": "SP-P1-079",
  "skill": "speaking",
  "part": 1,
  "group": "People & Relationships",
  "type": "part1-question",
  "topic": "榜样人物",
  "difficulty": "Band 7.5",
  "week": 40,
  "title": "口语 Part 1 · 榜样人物",
  "text": "Is there a person whose life or work you admire?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「榜样人物」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「admire」是否用得自然？",
  "framework": [
   "Answer first 先答",
   "Because... 给理由",
   "For example... 举例"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：admire",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "admire",
   "role model",
   "hard-working"
  ]
 },
 {
  "id": "SP-P1-080",
  "skill": "speaking",
  "part": 1,
  "group": "People & Relationships",
  "type": "part1-question",
  "topic": "倾听与建议",
  "difficulty": "Band 7.5",
  "week": 40,
  "title": "口语 Part 1 · 倾听与建议",
  "text": "Do your friends often ask you for advice?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「倾听与建议」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「ask for advice」是否用得自然？",
  "framework": [
   "Short answer 简答",
   "Detail 细节",
   "Feeling / habit 感受或习惯"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：ask for advice",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "ask for advice",
   "listen carefully",
   "personal problems"
  ]
 },
 {
  "id": "SP-P1-081",
  "skill": "speaking",
  "part": 1,
  "group": "Education",
  "type": "part1-question",
  "topic": "校园回忆",
  "difficulty": "Band 7.5",
  "week": 41,
  "title": "口语 Part 1 · 校园回忆",
  "text": "What is your happiest memory from your school days?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「校园回忆」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「school days」是否用得自然？",
  "framework": [
   "Direct answer 直接回答",
   "Reason 补原因",
   "Personal example 个人例子"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：school days",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "school days",
   "classmates",
   "school trips"
  ]
 },
 {
  "id": "SP-P1-082",
  "skill": "speaking",
  "part": 1,
  "group": "Education",
  "type": "part1-question",
  "topic": "喜欢的科目",
  "difficulty": "Band 7.5",
  "week": 41,
  "title": "口语 Part 1 · 喜欢的科目",
  "text": "Which subject did you enjoy most at school?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「喜欢的科目」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「favourite subject」是否用得自然？",
  "framework": [
   "Answer first 先答",
   "Because... 给理由",
   "For example... 举例"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：favourite subject",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "favourite subject",
   "interesting lessons",
   "good teacher"
  ]
 },
 {
  "id": "SP-P1-083",
  "skill": "speaking",
  "part": 1,
  "group": "Education",
  "type": "part1-question",
  "topic": "家庭作业",
  "difficulty": "Band 7.5",
  "week": 42,
  "title": "口语 Part 1 · 家庭作业",
  "text": "Did you spend much time on homework as a child?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「家庭作业」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「homework」是否用得自然？",
  "framework": [
   "Short answer 简答",
   "Detail 细节",
   "Feeling / habit 感受或习惯"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：homework",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "homework",
   "after school",
   "parents helped"
  ]
 },
 {
  "id": "SP-P1-084",
  "skill": "speaking",
  "part": 1,
  "group": "Education",
  "type": "part1-question",
  "topic": "学英语",
  "difficulty": "Band 7.5",
  "week": 42,
  "title": "口语 Part 1 · 学英语",
  "text": "Why did you decide to learn English?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「学英语」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「learn English」是否用得自然？",
  "framework": [
   "Direct answer 直接回答",
   "Reason 补原因",
   "Personal example 个人例子"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：learn English",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "learn English",
   "future career",
   "travel abroad"
  ]
 },
 {
  "id": "SP-P1-085",
  "skill": "speaking",
  "part": 1,
  "group": "Education",
  "type": "part1-question",
  "topic": "考试感受",
  "difficulty": "Band 7.5",
  "week": 43,
  "title": "口语 Part 1 · 考试感受",
  "text": "How do you usually feel before an important exam?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「考试感受」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「before an exam」是否用得自然？",
  "framework": [
   "Answer first 先答",
   "Because... 给理由",
   "For example... 举例"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：before an exam",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "before an exam",
   "nervous",
   "well prepared"
  ]
 },
 {
  "id": "SP-P1-086",
  "skill": "speaking",
  "part": 1,
  "group": "Education",
  "type": "part1-question",
  "topic": "难忘老师",
  "difficulty": "Band 7.5",
  "week": 43,
  "title": "口语 Part 1 · 难忘老师",
  "text": "Can you remember a teacher who influenced you a lot?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「难忘老师」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「influential teacher」是否用得自然？",
  "framework": [
   "Short answer 简答",
   "Detail 细节",
   "Feeling / habit 感受或习惯"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：influential teacher",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "influential teacher",
   "encourage students",
   "patient"
  ]
 },
 {
  "id": "SP-P1-087",
  "skill": "speaking",
  "part": 1,
  "group": "Education",
  "type": "part1-question",
  "topic": "在线课程",
  "difficulty": "Band 7.5",
  "week": 44,
  "title": "口语 Part 1 · 在线课程",
  "text": "Do you prefer learning in a classroom or online?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「在线课程」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「classroom learning」是否用得自然？",
  "framework": [
   "Direct answer 直接回答",
   "Reason 补原因",
   "Personal example 个人例子"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：classroom learning",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "classroom learning",
   "online lessons",
   "ask questions"
  ]
 },
 {
  "id": "SP-P1-088",
  "skill": "speaking",
  "part": 1,
  "group": "Education",
  "type": "part1-question",
  "topic": "图书馆学习",
  "difficulty": "Band 7.5",
  "week": 44,
  "title": "口语 Part 1 · 图书馆学习",
  "text": "Did you use the school or university library very often?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「图书馆学习」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「library」是否用得自然？",
  "framework": [
   "Answer first 先答",
   "Because... 给理由",
   "For example... 举例"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：library",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "library",
   "borrow books",
   "quiet study space"
  ]
 },
 {
  "id": "SP-P1-089",
  "skill": "speaking",
  "part": 1,
  "group": "Town & Community",
  "type": "part1-question",
  "topic": "家乡介绍",
  "difficulty": "Band 7.5",
  "week": 45,
  "title": "口语 Part 1 · 家乡介绍",
  "text": "What is your hometown famous for?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「家乡介绍」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「hometown」是否用得自然？",
  "framework": [
   "Short answer 简答",
   "Detail 细节",
   "Feeling / habit 感受或习惯"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：hometown",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "hometown",
   "famous for",
   "local food"
  ]
 },
 {
  "id": "SP-P1-090",
  "skill": "speaking",
  "part": 1,
  "group": "Town & Community",
  "type": "part1-question",
  "topic": "本地商店",
  "difficulty": "Band 7.5",
  "week": 45,
  "title": "口语 Part 1 · 本地商店",
  "text": "Are there enough shops near where you live?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「本地商店」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「local shops」是否用得自然？",
  "framework": [
   "Direct answer 直接回答",
   "Reason 补原因",
   "Personal example 个人例子"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：local shops",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "local shops",
   "daily necessities",
   "within walking distance"
  ]
 },
 {
  "id": "SP-P1-091",
  "skill": "speaking",
  "part": 1,
  "group": "Town & Community",
  "type": "part1-question",
  "topic": "本地节日",
  "difficulty": "Band 7.5",
  "week": 46,
  "title": "口语 Part 1 · 本地节日",
  "text": "Are there any festivals or events in your town each year?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「本地节日」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「local festivals」是否用得自然？",
  "framework": [
   "Answer first 先答",
   "Because... 给理由",
   "For example... 举例"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：local festivals",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "local festivals",
   "street performances",
   "community events"
  ]
 },
 {
  "id": "SP-P1-092",
  "skill": "speaking",
  "part": 1,
  "group": "Town & Community",
  "type": "part1-question",
  "topic": "社区设施",
  "difficulty": "Band 7.5",
  "week": 46,
  "title": "口语 Part 1 · 社区设施",
  "text": "What public facilities does your neighbourhood have?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「社区设施」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「public facilities」是否用得自然？",
  "framework": [
   "Short answer 简答",
   "Detail 细节",
   "Feeling / habit 感受或习惯"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：public facilities",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "public facilities",
   "community centre",
   "sports ground"
  ]
 },
 {
  "id": "SP-P1-093",
  "skill": "speaking",
  "part": 1,
  "group": "Town & Community",
  "type": "part1-question",
  "topic": "社区安全",
  "difficulty": "Band 7.5",
  "week": 47,
  "title": "口语 Part 1 · 社区安全",
  "text": "Do you feel safe walking in your neighbourhood at night?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「社区安全」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「feel safe」是否用得自然？",
  "framework": [
   "Direct answer 直接回答",
   "Reason 补原因",
   "Personal example 个人例子"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：feel safe",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "feel safe",
   "street lighting",
   "quiet streets"
  ]
 },
 {
  "id": "SP-P1-094",
  "skill": "speaking",
  "part": 1,
  "group": "Town & Community",
  "type": "part1-question",
  "topic": "小镇变化",
  "difficulty": "Band 7.5",
  "week": 47,
  "title": "口语 Part 1 · 小镇变化",
  "text": "How has your town or neighbourhood changed in recent years?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「小镇变化」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「changed a lot」是否用得自然？",
  "framework": [
   "Answer first 先答",
   "Because... 给理由",
   "For example... 举例"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：changed a lot",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "changed a lot",
   "new buildings",
   "more convenient"
  ]
 },
 {
  "id": "SP-P1-095",
  "skill": "speaking",
  "part": 1,
  "group": "Town & Community",
  "type": "part1-question",
  "topic": "志愿服务",
  "difficulty": "Band 7.5",
  "week": 48,
  "title": "口语 Part 1 · 志愿服务",
  "text": "Have you ever done any volunteer work in your community?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「志愿服务」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「volunteer work」是否用得自然？",
  "framework": [
   "Short answer 简答",
   "Detail 细节",
   "Feeling / habit 感受或习惯"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：volunteer work",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "volunteer work",
   "help elderly people",
   "community service"
  ]
 },
 {
  "id": "SP-P1-096",
  "skill": "speaking",
  "part": 1,
  "group": "Town & Community",
  "type": "part1-question",
  "topic": "公共空间",
  "difficulty": "Band 7.5",
  "week": 48,
  "title": "口语 Part 1 · 公共空间",
  "text": "Where do people in your area usually meet to relax outdoors?\n\n每题尝试回答 2–3 句：直接回答，再补充原因或个人细节。",
  "question": "录音回答，或先写关键词提纲再口头练习。",
  "answer": null,
  "approach": "思路：围绕「公共空间」先直接回答，再用 because 补原因，最后给一个个人例子；不要只答一两个词。",
  "explain": "自检：是否直接回答了问题？是否展开了原因或例子？搭配「meet outdoors」是否用得自然？",
  "framework": [
   "Direct answer 直接回答",
   "Reason 补原因",
   "Personal example 个人例子"
  ],
  "band75": [
   "自然展开 2–3 句，不背诵整段",
   "准确使用搭配：meet outdoors",
   "用 because / for example 显形逻辑，少停顿找词"
  ],
  "vocabulary": [
   "meet outdoors",
   "town square",
   "riverside path"
  ]
 },
 {
  "id": "SP-P2-005",
  "skill": "speaking",
  "part": 2,
  "group": "People",
  "type": "cue-card",
  "topic": "一位影响你的老师",
  "difficulty": "Band 6.0",
  "week": 5,
  "title": "口语 Part 2 · 一位影响你的老师",
  "text": "Describe a teacher who influenced you.\nYou should say:\n• who the teacher was\n• what subject they taught\n• how they taught their lessons\nand explain how this teacher influenced you.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一位影响你的老师」（who the teacher was；what subject they taught；how they taught their lessons），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：encouraging",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "encouraging",
   "explain clearly",
   "build confidence"
  ]
 },
 {
  "id": "SP-P2-006",
  "skill": "speaking",
  "part": 2,
  "group": "People",
  "type": "cue-card",
  "topic": "一位善于倾听的朋友",
  "difficulty": "Band 6.0",
  "week": 6,
  "title": "口语 Part 2 · 一位善于倾听的朋友",
  "text": "Describe a friend who is a good listener.\nYou should say:\n• who this friend is\n• how you became friends\n• what you usually talk about\nand explain why you enjoy talking to this friend.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一位善于倾听的朋友」（who this friend is；how you became friends；what you usually talk about），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：a good listener",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "a good listener",
   "trustworthy",
   "give advice"
  ]
 },
 {
  "id": "SP-P2-007",
  "skill": "speaking",
  "part": 2,
  "group": "People",
  "type": "cue-card",
  "topic": "一位你敬佩的长者",
  "difficulty": "Band 6.0",
  "week": 7,
  "title": "口语 Part 2 · 一位你敬佩的长者",
  "text": "Describe an elderly person you admire.\nYou should say:\n• who this person is\n• how you know them\n• what their daily life is like\nand explain why you admire this person.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一位你敬佩的长者」（who this person is；how you know them；what their daily life is like），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：wise",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "wise",
   "energetic",
   "life experience"
  ]
 },
 {
  "id": "SP-P2-008",
  "skill": "speaking",
  "part": 2,
  "group": "People",
  "type": "cue-card",
  "topic": "一个你认识的孩子",
  "difficulty": "Band 6.0",
  "week": 8,
  "title": "口语 Part 2 · 一个你认识的孩子",
  "text": "Describe a child you know well.\nYou should say:\n• who the child is\n• how you know the child\n• what you do together\nand explain what you enjoy about spending time with this child.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一个你认识的孩子」（who the child is；how you know the child；what you do together），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：curious",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "curious",
   "full of energy",
   "imagination"
  ]
 },
 {
  "id": "SP-P2-009",
  "skill": "speaking",
  "part": 2,
  "group": "People",
  "type": "cue-card",
  "topic": "一位想见的名人",
  "difficulty": "Band 6.0",
  "week": 9,
  "title": "口语 Part 2 · 一位想见的名人",
  "text": "Describe a famous person you would like to meet.\nYou should say:\n• who this person is\n• why they are famous\n• what you would ask them\nand explain why you would like to meet this person.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一位想见的名人」（who this person is；why they are famous；what you would ask them），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：well known for",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "well known for",
   "achievements",
   "in person"
  ]
 },
 {
  "id": "SP-P2-010",
  "skill": "speaking",
  "part": 2,
  "group": "People",
  "type": "cue-card",
  "topic": "一位合作愉快的伙伴",
  "difficulty": "Band 6.0",
  "week": 10,
  "title": "口语 Part 2 · 一位合作愉快的伙伴",
  "text": "Describe a colleague or classmate you enjoy working with.\nYou should say:\n• who this person is\n• what you work on together\n• how they help the team\nand explain why you enjoy working with them.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一位合作愉快的伙伴」（who this person is；what you work on together；how they help the team），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：reliable",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "reliable",
   "share ideas",
   "meet deadlines"
  ]
 },
 {
  "id": "SP-P2-011",
  "skill": "speaking",
  "part": 2,
  "group": "People",
  "type": "cue-card",
  "topic": "一位喜欢的邻居",
  "difficulty": "Band 6.0",
  "week": 11,
  "title": "口语 Part 2 · 一位喜欢的邻居",
  "text": "Describe a neighbour you like.\nYou should say:\n• who this neighbour is\n• how long you have known them\n• what you do for each other\nand explain why you get on well with this neighbour.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一位喜欢的邻居」（who this neighbour is；how long you have known them；what you do for each other），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：friendly",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "friendly",
   "helpful",
   "look out for each other"
  ]
 },
 {
  "id": "SP-P2-012",
  "skill": "speaking",
  "part": 2,
  "group": "Places",
  "type": "cue-card",
  "topic": "一个安静放松的地方",
  "difficulty": "Band 6.0",
  "week": 12,
  "title": "口语 Part 2 · 一个安静放松的地方",
  "text": "Describe a quiet place where you like to relax.\nYou should say:\n• where this place is\n• how often you go there\n• what you do there\nand explain why you find this place relaxing.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一个安静放松的地方」（where this place is；how often you go there；what you do there），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：peaceful atmosphere",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "peaceful atmosphere",
   "escape from noise",
   "recharge"
  ]
 },
 {
  "id": "SP-P2-013",
  "skill": "speaking",
  "part": 2,
  "group": "Places",
  "type": "cue-card",
  "topic": "一座参观过的历史建筑",
  "difficulty": "Band 6.0",
  "week": 13,
  "title": "口语 Part 2 · 一座参观过的历史建筑",
  "text": "Describe a historic building you have visited.\nYou should say:\n• where the building is\n• when you visited it\n• what it looks like\nand explain what you learned from the visit.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一座参观过的历史建筑」（where the building is；when you visited it；what it looks like），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：historic building",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "historic building",
   "architecture",
   "guided tour"
  ]
 },
 {
  "id": "SP-P2-014",
  "skill": "speaking",
  "part": 2,
  "group": "Places",
  "type": "cue-card",
  "topic": "城市里的一座公园",
  "difficulty": "Band 6.5",
  "week": 14,
  "title": "口语 Part 2 · 城市里的一座公园",
  "text": "Describe a park in your city that you enjoy.\nYou should say:\n• where the park is\n• what facilities it has\n• who usually goes there\nand explain why you enjoy spending time there.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「城市里的一座公园」（where the park is；what facilities it has；who usually goes there），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：green space",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "green space",
   "walking paths",
   "fresh air"
  ]
 },
 {
  "id": "SP-P2-015",
  "skill": "speaking",
  "part": 2,
  "group": "Places",
  "type": "cue-card",
  "topic": "一个热闹的市场",
  "difficulty": "Band 6.5",
  "week": 15,
  "title": "口语 Part 2 · 一个热闹的市场",
  "text": "Describe a market you have visited.\nYou should say:\n• where the market is\n• what is sold there\n• what the atmosphere is like\nand explain why you enjoyed visiting this market.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一个热闹的市场」（where the market is；what is sold there；what the atmosphere is like），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：stalls",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "stalls",
   "bargain",
   "lively atmosphere"
  ]
 },
 {
  "id": "SP-P2-016",
  "skill": "speaking",
  "part": 2,
  "group": "Places",
  "type": "cue-card",
  "topic": "一处自然风景",
  "difficulty": "Band 6.5",
  "week": 16,
  "title": "口语 Part 2 · 一处自然风景",
  "text": "Describe a place in nature you have visited.\nYou should say:\n• where it is\n• when you went there\n• what you saw and did\nand explain how you felt during the visit.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一处自然风景」（where it is；when you went there；what you saw and did），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：natural scenery",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "natural scenery",
   "breathtaking views",
   "wildlife"
  ]
 },
 {
  "id": "SP-P2-017",
  "skill": "speaking",
  "part": 2,
  "group": "Places",
  "type": "cue-card",
  "topic": "一家喜欢的咖啡馆",
  "difficulty": "Band 6.5",
  "week": 17,
  "title": "口语 Part 2 · 一家喜欢的咖啡馆",
  "text": "Describe a cafe or restaurant you like.\nYou should say:\n• where it is\n• what food or drinks it serves\n• who you go there with\nand explain why you like this place.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一家喜欢的咖啡馆」（where it is；what food or drinks it serves；who you go there with），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：cosy",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "cosy",
   "friendly service",
   "reasonable prices"
  ]
 },
 {
  "id": "SP-P2-018",
  "skill": "speaking",
  "part": 2,
  "group": "Places",
  "type": "cue-card",
  "topic": "家乡的一条街道",
  "difficulty": "Band 6.5",
  "week": 18,
  "title": "口语 Part 2 · 家乡的一条街道",
  "text": "Describe a street in your hometown that you know well.\nYou should say:\n• where the street is\n• what buildings and shops are there\n• how it has changed\nand explain why this street is special to you.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「家乡的一条街道」（where the street is；what buildings and shops are there；how it has changed），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：main street",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "main street",
   "local shops",
   "childhood memories"
  ]
 },
 {
  "id": "SP-P2-019",
  "skill": "speaking",
  "part": 2,
  "group": "Objects",
  "type": "cue-card",
  "topic": "一件实用的电子设备",
  "difficulty": "Band 6.5",
  "week": 19,
  "title": "口语 Part 2 · 一件实用的电子设备",
  "text": "Describe a useful piece of electronic equipment you own.\nYou should say:\n• what it is\n• when you got it\n• how you use it every day\nand explain why it is useful to you.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一件实用的电子设备」（what it is；when you got it；how you use it every day），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：electronic device",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "electronic device",
   "save time",
   "essential"
  ]
 },
 {
  "id": "SP-P2-020",
  "skill": "speaking",
  "part": 2,
  "group": "Objects",
  "type": "cue-card",
  "topic": "一份收到的礼物",
  "difficulty": "Band 6.5",
  "week": 20,
  "title": "口语 Part 2 · 一份收到的礼物",
  "text": "Describe a gift you received that you liked.\nYou should say:\n• what the gift was\n• who gave it to you\n• when you received it\nand explain why you liked this gift.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一份收到的礼物」（what the gift was；who gave it to you；when you received it），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：thoughtful gift",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "thoughtful gift",
   "surprise",
   "sentimental value"
  ]
 },
 {
  "id": "SP-P2-021",
  "skill": "speaking",
  "part": 2,
  "group": "Objects",
  "type": "cue-card",
  "topic": "一件喜欢的衣服",
  "difficulty": "Band 6.5",
  "week": 21,
  "title": "口语 Part 2 · 一件喜欢的衣服",
  "text": "Describe an item of clothing you enjoy wearing.\nYou should say:\n• what it looks like\n• where you bought it\n• when you wear it\nand explain why you enjoy wearing it.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一件喜欢的衣服」（what it looks like；where you bought it；when you wear it），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：comfortable",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "comfortable",
   "goes well with",
   "good quality"
  ]
 },
 {
  "id": "SP-P2-022",
  "skill": "speaking",
  "part": 2,
  "group": "Objects",
  "type": "cue-card",
  "topic": "一张重要的照片",
  "difficulty": "Band 6.5",
  "week": 22,
  "title": "口语 Part 2 · 一张重要的照片",
  "text": "Describe a photograph that is important to you.\nYou should say:\n• what the photograph shows\n• when it was taken\n• where you keep it\nand explain why this photograph is important to you.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一张重要的照片」（what the photograph shows；when it was taken；where you keep it），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：bring back memories",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "bring back memories",
   "family photo",
   "framed"
  ]
 },
 {
  "id": "SP-P2-023",
  "skill": "speaking",
  "part": 2,
  "group": "Objects",
  "type": "cue-card",
  "topic": "一件用了很久的旧物",
  "difficulty": "Band 6.5",
  "week": 23,
  "title": "口语 Part 2 · 一件用了很久的旧物",
  "text": "Describe something old that your family has kept.\nYou should say:\n• what the object is\n• how old it is\n• how your family got it\nand explain why your family has kept it.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一件用了很久的旧物」（what the object is；how old it is；how your family got it），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：passed down",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "passed down",
   "antique",
   "family history"
  ]
 },
 {
  "id": "SP-P2-024",
  "skill": "speaking",
  "part": 2,
  "group": "Objects",
  "type": "cue-card",
  "topic": "一件想买的东西",
  "difficulty": "Band 6.5",
  "week": 24,
  "title": "口语 Part 2 · 一件想买的东西",
  "text": "Describe something you would like to buy in the future.\nYou should say:\n• what it is\n• how much it might cost\n• how you would use it\nand explain why you want to buy it.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一件想买的东西」（what it is；how much it might cost；how you would use it），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：save up for",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "save up for",
   "good value",
   "in the future"
  ]
 },
 {
  "id": "SP-P2-025",
  "skill": "speaking",
  "part": 2,
  "group": "Objects",
  "type": "cue-card",
  "topic": "一件借来或借出的物品",
  "difficulty": "Band 6.5",
  "week": 25,
  "title": "口语 Part 2 · 一件借来或借出的物品",
  "text": "Describe something you borrowed from another person.\nYou should say:\n• what you borrowed\n• who you borrowed it from\n• why you needed it\nand explain how you felt about borrowing it.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一件借来或借出的物品」（what you borrowed；who you borrowed it from；why you needed it），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：borrow",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "borrow",
   "return on time",
   "grateful"
  ]
 },
 {
  "id": "SP-P2-026",
  "skill": "speaking",
  "part": 2,
  "group": "Events & Experiences",
  "type": "cue-card",
  "topic": "一次难忘的庆祝",
  "difficulty": "Band 6.5",
  "week": 26,
  "title": "口语 Part 2 · 一次难忘的庆祝",
  "text": "Describe a celebration you enjoyed.\nYou should say:\n• what you were celebrating\n• where it took place\n• who was there\nand explain why you enjoyed this celebration.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一次难忘的庆祝」（what you were celebrating；where it took place；who was there），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：celebrate",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "celebrate",
   "special occasion",
   "festive atmosphere"
  ]
 },
 {
  "id": "SP-P2-027",
  "skill": "speaking",
  "part": 2,
  "group": "Events & Experiences",
  "type": "cue-card",
  "topic": "一场观看过的体育赛事",
  "difficulty": "Band 7.0",
  "week": 27,
  "title": "口语 Part 2 · 一场观看过的体育赛事",
  "text": "Describe a sports event you watched.\nYou should say:\n• what the event was\n• where you watched it\n• who took part\nand explain how you felt while watching it.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一场观看过的体育赛事」（what the event was；where you watched it；who took part），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：live match",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "live match",
   "supporters",
   "exciting finish"
  ]
 },
 {
  "id": "SP-P2-028",
  "skill": "speaking",
  "part": 2,
  "group": "Events & Experiences",
  "type": "cue-card",
  "topic": "一次天气打乱计划",
  "difficulty": "Band 7.0",
  "week": 28,
  "title": "口语 Part 2 · 一次天气打乱计划",
  "text": "Describe a time when bad weather changed your plans.\nYou should say:\n• when it happened\n• what your original plan was\n• what you did instead\nand explain how you felt about the change.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一次天气打乱计划」（when it happened；what your original plan was；what you did instead），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：bad weather",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "bad weather",
   "change plans",
   "make the best of it"
  ]
 },
 {
  "id": "SP-P2-029",
  "skill": "speaking",
  "part": 2,
  "group": "Events & Experiences",
  "type": "cue-card",
  "topic": "一次公共交通延误",
  "difficulty": "Band 7.0",
  "week": 29,
  "title": "口语 Part 2 · 一次公共交通延误",
  "text": "Describe a journey that did not go as planned.\nYou should say:\n• where you were travelling\n• what went wrong\n• how you solved the problem\nand explain what you learned from the experience.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一次公共交通延误」（where you were travelling；what went wrong；how you solved the problem），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：delayed",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "delayed",
   "miss a connection",
   "stay calm"
  ]
 },
 {
  "id": "SP-P2-030",
  "skill": "speaking",
  "part": 2,
  "group": "Events & Experiences",
  "type": "cue-card",
  "topic": "一次参加过的聚会",
  "difficulty": "Band 7.0",
  "week": 30,
  "title": "口语 Part 2 · 一次参加过的聚会",
  "text": "Describe a party you attended.\nYou should say:\n• whose party it was\n• where it was held\n• what happened at the party\nand explain why you remember this party.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一次参加过的聚会」（whose party it was；where it was held；what happened at the party），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：host a party",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "host a party",
   "guests",
   "enjoyable evening"
  ]
 },
 {
  "id": "SP-P2-031",
  "skill": "speaking",
  "part": 2,
  "group": "Events & Experiences",
  "type": "cue-card",
  "topic": "一次参加过的比赛",
  "difficulty": "Band 7.0",
  "week": 31,
  "title": "口语 Part 2 · 一次参加过的比赛",
  "text": "Describe a competition you took part in.\nYou should say:\n• what the competition was\n• when you took part\n• how you prepared\nand explain how you felt about the result.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一次参加过的比赛」（what the competition was；when you took part；how you prepared），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：take part in",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "take part in",
   "prepare for",
   "win a prize"
  ]
 },
 {
  "id": "SP-P2-032",
  "skill": "speaking",
  "part": 2,
  "group": "Events & Experiences",
  "type": "cue-card",
  "topic": "一次社区志愿经历",
  "difficulty": "Band 7.0",
  "week": 32,
  "title": "口语 Part 2 · 一次社区志愿经历",
  "text": "Describe a time when you helped your local community.\nYou should say:\n• what you did\n• who you helped\n• when it happened\nand explain how you felt about helping.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一次社区志愿经历」（what you did；who you helped；when it happened），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：volunteer",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "volunteer",
   "local community",
   "make a difference"
  ]
 },
 {
  "id": "SP-P2-033",
  "skill": "speaking",
  "part": 2,
  "group": "Events & Experiences",
  "type": "cue-card",
  "topic": "一个重要决定",
  "difficulty": "Band 7.0",
  "week": 33,
  "title": "口语 Part 2 · 一个重要决定",
  "text": "Describe an important decision you made.\nYou should say:\n• what the decision was\n• when you made it\n• who helped you decide\nand explain why this decision was important.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一个重要决定」（what the decision was；when you made it；who helped you decide），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：make a decision",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "make a decision",
   "weigh up options",
   "turn out well"
  ]
 },
 {
  "id": "SP-P2-034",
  "skill": "speaking",
  "part": 2,
  "group": "Skills & Activities",
  "type": "cue-card",
  "topic": "一项喜欢的运动",
  "difficulty": "Band 7.0",
  "week": 34,
  "title": "口语 Part 2 · 一项喜欢的运动",
  "text": "Describe a sport or physical activity you enjoy.\nYou should say:\n• what the activity is\n• how often you do it\n• who you do it with\nand explain why you enjoy this activity.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一项喜欢的运动」（what the activity is；how often you do it；who you do it with），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：keep fit",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "keep fit",
   "regular exercise",
   "relieve stress"
  ]
 },
 {
  "id": "SP-P2-035",
  "skill": "speaking",
  "part": 2,
  "group": "Skills & Activities",
  "type": "cue-card",
  "topic": "一个新开始的爱好",
  "difficulty": "Band 7.0",
  "week": 35,
  "title": "口语 Part 2 · 一个新开始的爱好",
  "text": "Describe a hobby you started recently.\nYou should say:\n• what the hobby is\n• when you started it\n• how you learned the basics\nand explain why you chose this hobby.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一个新开始的爱好」（what the hobby is；when you started it；how you learned the basics），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：take up a hobby",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "take up a hobby",
   "beginner",
   "in my spare time"
  ]
 },
 {
  "id": "SP-P2-036",
  "skill": "speaking",
  "part": 2,
  "group": "Skills & Activities",
  "type": "cue-card",
  "topic": "一次学语言的经历",
  "difficulty": "Band 7.0",
  "week": 36,
  "title": "口语 Part 2 · 一次学语言的经历",
  "text": "Describe your experience of learning a language.\nYou should say:\n• which language you learned\n• how you studied it\n• what was difficult\nand explain what helped you make progress.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一次学语言的经历」（which language you learned；how you studied it；what was difficult），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：vocabulary",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "vocabulary",
   "practise speaking",
   "make progress"
  ]
 },
 {
  "id": "SP-P2-037",
  "skill": "speaking",
  "part": 2,
  "group": "Skills & Activities",
  "type": "cue-card",
  "topic": "一道学会做的菜",
  "difficulty": "Band 7.0",
  "week": 37,
  "title": "口语 Part 2 · 一道学会做的菜",
  "text": "Describe a dish you learned to cook.\nYou should say:\n• what the dish is\n• who taught you to make it\n• what ingredients it needs\nand explain why you enjoy cooking this dish.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一道学会做的菜」（what the dish is；who taught you to make it；what ingredients it needs），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：ingredients",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "ingredients",
   "follow a recipe",
   "homemade"
  ]
 },
 {
  "id": "SP-P2-038",
  "skill": "speaking",
  "part": 2,
  "group": "Skills & Activities",
  "type": "cue-card",
  "topic": "一个喜欢玩的游戏",
  "difficulty": "Band 7.0",
  "week": 38,
  "title": "口语 Part 2 · 一个喜欢玩的游戏",
  "text": "Describe a game you enjoy playing.\nYou should say:\n• what the game is\n• who you play it with\n• how the game is played\nand explain why you enjoy this game.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一个喜欢玩的游戏」（what the game is；who you play it with；how the game is played），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：board game",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "board game",
   "rules",
   "competitive"
  ]
 },
 {
  "id": "SP-P2-039",
  "skill": "speaking",
  "part": 2,
  "group": "Skills & Activities",
  "type": "cue-card",
  "topic": "一项手工或艺术活动",
  "difficulty": "Band 7.0",
  "week": 39,
  "title": "口语 Part 2 · 一项手工或艺术活动",
  "text": "Describe an art or craft activity you have tried.\nYou should say:\n• what the activity was\n• when you tried it\n• what you made\nand explain how you felt while doing it.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一项手工或艺术活动」（what the activity was；when you tried it；what you made），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：handmade",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "handmade",
   "creative",
   "patience"
  ]
 },
 {
  "id": "SP-P2-040",
  "skill": "speaking",
  "part": 2,
  "group": "Skills & Activities",
  "type": "cue-card",
  "topic": "一个想学的未来技能",
  "difficulty": "Band 7.5",
  "week": 40,
  "title": "口语 Part 2 · 一个想学的未来技能",
  "text": "Describe a skill you would like to learn in the future.\nYou should say:\n• what the skill is\n• how you would learn it\n• how long it might take\nand explain why you want to learn this skill.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一个想学的未来技能」（what the skill is；how you would learn it；how long it might take），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：in the future",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "in the future",
   "take lessons",
   "useful for work"
  ]
 },
 {
  "id": "SP-P2-041",
  "skill": "speaking",
  "part": 2,
  "group": "Skills & Activities",
  "type": "cue-card",
  "topic": "一次团队活动",
  "difficulty": "Band 7.5",
  "week": 41,
  "title": "口语 Part 2 · 一次团队活动",
  "text": "Describe a team activity you took part in.\nYou should say:\n• what the activity was\n• who was in your team\n• what your role was\nand explain what you learned from working in a team.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一次团队活动」（what the activity was；who was in your team；what your role was），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：teamwork",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "teamwork",
   "cooperate",
   "achieve a goal"
  ]
 },
 {
  "id": "SP-P2-042",
  "skill": "speaking",
  "part": 2,
  "group": "Media & Ideas",
  "type": "cue-card",
  "topic": "一部喜欢的电影",
  "difficulty": "Band 7.5",
  "week": 42,
  "title": "口语 Part 2 · 一部喜欢的电影",
  "text": "Describe a film you enjoyed watching.\nYou should say:\n• what the film was about\n• when you watched it\n• who you watched it with\nand explain why you enjoyed this film.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一部喜欢的电影」（what the film was about；when you watched it；who you watched it with），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：plot",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "plot",
   "main character",
   "moving ending"
  ]
 },
 {
  "id": "SP-P2-043",
  "skill": "speaking",
  "part": 2,
  "group": "Media & Ideas",
  "type": "cue-card",
  "topic": "一首喜欢的歌",
  "difficulty": "Band 7.5",
  "week": 43,
  "title": "口语 Part 2 · 一首喜欢的歌",
  "text": "Describe a song or piece of music you like.\nYou should say:\n• what the music is\n• when you first heard it\n• when you listen to it\nand explain why you like this music.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一首喜欢的歌」（what the music is；when you first heard it；when you listen to it），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：lyrics",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "lyrics",
   "melody",
   "bring back memories"
  ]
 },
 {
  "id": "SP-P2-044",
  "skill": "speaking",
  "part": 2,
  "group": "Media & Ideas",
  "type": "cue-card",
  "topic": "一个有用的网站",
  "difficulty": "Band 7.5",
  "week": 44,
  "title": "口语 Part 2 · 一个有用的网站",
  "text": "Describe a website you find useful.\nYou should say:\n• what the website is\n• how often you use it\n• what information it provides\nand explain why you find it useful.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一个有用的网站」（what the website is；how often you use it；what information it provides），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：reliable information",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "reliable information",
   "easy to use",
   "save time"
  ]
 },
 {
  "id": "SP-P2-045",
  "skill": "speaking",
  "part": 2,
  "group": "Media & Ideas",
  "type": "cue-card",
  "topic": "一则难忘的广告",
  "difficulty": "Band 7.5",
  "week": 45,
  "title": "口语 Part 2 · 一则难忘的广告",
  "text": "Describe an advertisement you remember well.\nYou should say:\n• what product it advertised\n• where you saw it\n• what happened in the advertisement\nand explain why you remember it.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一则难忘的广告」（what product it advertised；where you saw it；what happened in the advertisement），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：advertisement",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "advertisement",
   "catchy slogan",
   "memorable"
  ]
 },
 {
  "id": "SP-P2-046",
  "skill": "speaking",
  "part": 2,
  "group": "Media & Ideas",
  "type": "cue-card",
  "topic": "一个听过的故事",
  "difficulty": "Band 7.5",
  "week": 46,
  "title": "口语 Part 2 · 一个听过的故事",
  "text": "Describe a story or legend you heard as a child.\nYou should say:\n• what the story was about\n• who told it to you\n• how it ended\nand explain why you still remember this story.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一个听过的故事」（what the story was about；who told it to you；how it ended），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：legend",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "legend",
   "moral of the story",
   "imagination"
  ]
 },
 {
  "id": "SP-P2-047",
  "skill": "speaking",
  "part": 2,
  "group": "Media & Ideas",
  "type": "cue-card",
  "topic": "一条你认同的规则",
  "difficulty": "Band 7.5",
  "week": 47,
  "title": "口语 Part 2 · 一条你认同的规则",
  "text": "Describe a rule at school or work that you think is a good idea.\nYou should say:\n• what the rule is\n• who has to follow it\n• how it is enforced\nand explain why you think this rule is a good idea.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一条你认同的规则」（what the rule is；who has to follow it；how it is enforced），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：follow rules",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "follow rules",
   "fair",
   "for safety reasons"
  ]
 },
 {
  "id": "SP-P2-048",
  "skill": "speaking",
  "part": 2,
  "group": "Media & Ideas",
  "type": "cue-card",
  "topic": "一项改变生活的发明",
  "difficulty": "Band 7.5",
  "week": 48,
  "title": "口语 Part 2 · 一项改变生活的发明",
  "text": "Describe an invention that has changed daily life.\nYou should say:\n• what the invention is\n• when it became common\n• how people use it\nand explain how it has changed daily life.\n\n准备 1 分钟，连续表达 1–2 分钟。可先写关键词提纲，再录音练习。",
  "question": "准备 1 分钟后录音连续表达 1–2 分钟，停止后回听自评。",
  "answer": null,
  "approach": "思路：按提示点顺序讲「一项改变生活的发明」（what the invention is；when it became common；how people use it），每点补一句具体细节，最后用感受或意义收尾，讲满 1–2 分钟。",
  "explain": "自检：四个提示点是否都覆盖？叙述顺序是否清楚？是否讲满 1 分钟以上且有具体细节？",
  "framework": [
   "Opening 开场点题",
   "Details in order 按提示展开",
   "Feeling / significance 感受或意义",
   "Closing 收尾"
  ],
  "band75": [
   "时态与题意匹配（经历用过去时、愿望用 would）",
   "准确使用搭配：invention",
   "连接自然（first / then / in the end），不逐词背诵"
  ],
  "vocabulary": [
   "invention",
   "daily life",
   "convenient"
  ]
 },
 {
  "id": "SP-P3-004",
  "skill": "speaking",
  "part": 3,
  "group": "Education & Learning",
  "type": "part3-discussion",
  "topic": "在线学位的价值",
  "difficulty": "Band 6.0",
  "week": 4,
  "title": "口语 Part 3 · 在线学位的价值",
  "text": "Do you think online degrees are as valuable as degrees from traditional universities?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「在线学位的价值」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「online degrees」并作对比或让步？",
  "framework": [
   "Direct answer 直接答",
   "Reason 原因",
   "Evidence / example 例证",
   "However... 对比"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：online degrees",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "online degrees",
   "employers",
   "practical training"
  ]
 },
 {
  "id": "SP-P3-005",
  "skill": "speaking",
  "part": 3,
  "group": "Education & Learning",
  "type": "part3-discussion",
  "topic": "教师角色变化",
  "difficulty": "Band 6.0",
  "week": 5,
  "title": "口语 Part 3 · 教师角色变化",
  "text": "How might the role of teachers change in the next twenty years?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「教师角色变化」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「role of teachers」并作对比或让步？",
  "framework": [
   "View 观点",
   "Cause / effect 因果",
   "Concrete case 具体情形",
   "Conclusion 小结"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：role of teachers",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "role of teachers",
   "guide learning",
   "artificial intelligence"
  ]
 },
 {
  "id": "SP-P3-006",
  "skill": "speaking",
  "part": 3,
  "group": "Education & Learning",
  "type": "part3-discussion",
  "topic": "考试压力",
  "difficulty": "Band 6.0",
  "week": 6,
  "title": "口语 Part 3 · 考试压力",
  "text": "Why do many students feel under so much pressure during exams?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「考试压力」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「exam pressure」并作对比或让步？",
  "framework": [
   "Position 立场",
   "Explanation 解释",
   "Example 例子",
   "Qualification 让步限定"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：exam pressure",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "exam pressure",
   "expectations",
   "competition"
  ]
 },
 {
  "id": "SP-P3-007",
  "skill": "speaking",
  "part": 3,
  "group": "Education & Learning",
  "type": "part3-discussion",
  "topic": "终身学习",
  "difficulty": "Band 6.0",
  "week": 7,
  "title": "口语 Part 3 · 终身学习",
  "text": "Why is it important for adults to continue learning after leaving school?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「终身学习」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「lifelong learning」并作对比或让步？",
  "framework": [
   "Direct answer 直接答",
   "Reason 原因",
   "Evidence / example 例证",
   "However... 对比"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：lifelong learning",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "lifelong learning",
   "update skills",
   "changing jobs"
  ]
 },
 {
  "id": "SP-P3-008",
  "skill": "speaking",
  "part": 3,
  "group": "Education & Learning",
  "type": "part3-discussion",
  "topic": "学校与就业技能",
  "difficulty": "Band 6.0",
  "week": 8,
  "title": "口语 Part 3 · 学校与就业技能",
  "text": "Do schools teach the skills that employers actually need?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「学校与就业技能」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「employers」并作对比或让步？",
  "framework": [
   "View 观点",
   "Cause / effect 因果",
   "Concrete case 具体情形",
   "Conclusion 小结"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：employers",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "employers",
   "practical skills",
   "curriculum"
  ]
 },
 {
  "id": "SP-P3-009",
  "skill": "speaking",
  "part": 3,
  "group": "Education & Learning",
  "type": "part3-discussion",
  "topic": "留学回国",
  "difficulty": "Band 6.0",
  "week": 9,
  "title": "口语 Part 3 · 留学回国",
  "text": "What benefits can a country gain when students return after studying abroad?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「留学回国」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「study abroad」并作对比或让步？",
  "framework": [
   "Position 立场",
   "Explanation 解释",
   "Example 例子",
   "Qualification 让步限定"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：study abroad",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "study abroad",
   "return home",
   "new ideas"
  ]
 },
 {
  "id": "SP-P3-010",
  "skill": "speaking",
  "part": 3,
  "group": "Education & Learning",
  "type": "part3-discussion",
  "topic": "班级规模",
  "difficulty": "Band 6.0",
  "week": 10,
  "title": "口语 Part 3 · 班级规模",
  "text": "How does class size affect the quality of education?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「班级规模」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「class size」并作对比或让步？",
  "framework": [
   "Direct answer 直接答",
   "Reason 原因",
   "Evidence / example 例证",
   "However... 对比"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：class size",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "class size",
   "individual attention",
   "teaching quality"
  ]
 },
 {
  "id": "SP-P3-011",
  "skill": "speaking",
  "part": 3,
  "group": "Education & Learning",
  "type": "part3-discussion",
  "topic": "免费教材资源",
  "difficulty": "Band 6.0",
  "week": 11,
  "title": "口语 Part 3 · 免费教材资源",
  "text": "Should all learning materials be available free of charge online?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「免费教材资源」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「learning materials」并作对比或让步？",
  "framework": [
   "View 观点",
   "Cause / effect 因果",
   "Concrete case 具体情形",
   "Conclusion 小结"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：learning materials",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "learning materials",
   "free access",
   "publishers"
  ]
 },
 {
  "id": "SP-P3-012",
  "skill": "speaking",
  "part": 3,
  "group": "Cities & Transport",
  "type": "part3-discussion",
  "topic": "高层建筑与城市生活",
  "difficulty": "Band 6.0",
  "week": 12,
  "title": "口语 Part 3 · 高层建筑与城市生活",
  "text": "How do high-rise buildings affect life in large cities?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「高层建筑与城市生活」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「high-rise buildings」并作对比或让步？",
  "framework": [
   "Position 立场",
   "Explanation 解释",
   "Example 例子",
   "Qualification 让步限定"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：high-rise buildings",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "high-rise buildings",
   "population density",
   "public space"
  ]
 },
 {
  "id": "SP-P3-013",
  "skill": "speaking",
  "part": 3,
  "group": "Cities & Transport",
  "type": "part3-discussion",
  "topic": "私家车限制",
  "difficulty": "Band 6.0",
  "week": 13,
  "title": "口语 Part 3 · 私家车限制",
  "text": "Should city centres ban private cars completely?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「私家车限制」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「ban private cars」并作对比或让步？",
  "framework": [
   "Direct answer 直接答",
   "Reason 原因",
   "Evidence / example 例证",
   "However... 对比"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：ban private cars",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "ban private cars",
   "air quality",
   "local businesses"
  ]
 },
 {
  "id": "SP-P3-014",
  "skill": "speaking",
  "part": 3,
  "group": "Cities & Transport",
  "type": "part3-discussion",
  "topic": "乡村人口流失",
  "difficulty": "Band 6.5",
  "week": 14,
  "title": "口语 Part 3 · 乡村人口流失",
  "text": "Why are many young people leaving rural areas for cities?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「乡村人口流失」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「rural areas」并作对比或让步？",
  "framework": [
   "View 观点",
   "Cause / effect 因果",
   "Concrete case 具体情形",
   "Conclusion 小结"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：rural areas",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "rural areas",
   "job opportunities",
   "public services"
  ]
 },
 {
  "id": "SP-P3-015",
  "skill": "speaking",
  "part": 3,
  "group": "Cities & Transport",
  "type": "part3-discussion",
  "topic": "公共空间设计",
  "difficulty": "Band 6.5",
  "week": 15,
  "title": "口语 Part 3 · 公共空间设计",
  "text": "What makes a public space successful in a city?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「公共空间设计」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「public space」并作对比或让步？",
  "framework": [
   "Position 立场",
   "Explanation 解释",
   "Example 例子",
   "Qualification 让步限定"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：public space",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "public space",
   "seating",
   "safety"
  ]
 },
 {
  "id": "SP-P3-016",
  "skill": "speaking",
  "part": 3,
  "group": "Cities & Transport",
  "type": "part3-discussion",
  "topic": "电动交通普及",
  "difficulty": "Band 6.5",
  "week": 16,
  "title": "口语 Part 3 · 电动交通普及",
  "text": "What would encourage more people to use electric vehicles?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「电动交通普及」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「electric vehicles」并作对比或让步？",
  "framework": [
   "Direct answer 直接答",
   "Reason 原因",
   "Evidence / example 例证",
   "However... 对比"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：electric vehicles",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "electric vehicles",
   "charging points",
   "purchase price"
  ]
 },
 {
  "id": "SP-P3-017",
  "skill": "speaking",
  "part": 3,
  "group": "Cities & Transport",
  "type": "part3-discussion",
  "topic": "城市绿化",
  "difficulty": "Band 6.5",
  "week": 17,
  "title": "口语 Part 3 · 城市绿化",
  "text": "How important are parks and trees in a modern city?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「城市绿化」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「green spaces」并作对比或让步？",
  "framework": [
   "View 观点",
   "Cause / effect 因果",
   "Concrete case 具体情形",
   "Conclusion 小结"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：green spaces",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "green spaces",
   "air quality",
   "mental health"
  ]
 },
 {
  "id": "SP-P3-018",
  "skill": "speaking",
  "part": 3,
  "group": "Cities & Transport",
  "type": "part3-discussion",
  "topic": "住房可负担性",
  "difficulty": "Band 6.5",
  "week": 18,
  "title": "口语 Part 3 · 住房可负担性",
  "text": "Why has housing become so expensive in many large cities?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「住房可负担性」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「housing costs」并作对比或让步？",
  "framework": [
   "Position 立场",
   "Explanation 解释",
   "Example 例子",
   "Qualification 让步限定"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：housing costs",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "housing costs",
   "demand",
   "limited land"
  ]
 },
 {
  "id": "SP-P3-019",
  "skill": "speaking",
  "part": 3,
  "group": "Cities & Transport",
  "type": "part3-discussion",
  "topic": "步行友好城市",
  "difficulty": "Band 6.5",
  "week": 19,
  "title": "口语 Part 3 · 步行友好城市",
  "text": "How can cities be designed to encourage walking?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「步行友好城市」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「pedestrians」并作对比或让步？",
  "framework": [
   "Direct answer 直接答",
   "Reason 原因",
   "Evidence / example 例证",
   "However... 对比"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：pedestrians",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "pedestrians",
   "pavements",
   "short distances"
  ]
 },
 {
  "id": "SP-P3-020",
  "skill": "speaking",
  "part": 3,
  "group": "Environment",
  "type": "part3-discussion",
  "topic": "企业环保责任",
  "difficulty": "Band 6.5",
  "week": 20,
  "title": "口语 Part 3 · 企业环保责任",
  "text": "What responsibility do large companies have to reduce pollution?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「企业环保责任」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「large companies」并作对比或让步？",
  "framework": [
   "View 观点",
   "Cause / effect 因果",
   "Concrete case 具体情形",
   "Conclusion 小结"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：large companies",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "large companies",
   "reduce pollution",
   "regulations"
  ]
 },
 {
  "id": "SP-P3-021",
  "skill": "speaking",
  "part": 3,
  "group": "Environment",
  "type": "part3-discussion",
  "topic": "一次性塑料",
  "difficulty": "Band 6.5",
  "week": 21,
  "title": "口语 Part 3 · 一次性塑料",
  "text": "Should governments ban all single-use plastic products?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「一次性塑料」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「single-use plastic」并作对比或让步？",
  "framework": [
   "Position 立场",
   "Explanation 解释",
   "Example 例子",
   "Qualification 让步限定"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：single-use plastic",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "single-use plastic",
   "alternatives",
   "waste"
  ]
 },
 {
  "id": "SP-P3-022",
  "skill": "speaking",
  "part": 3,
  "group": "Environment",
  "type": "part3-discussion",
  "topic": "气候教育",
  "difficulty": "Band 6.5",
  "week": 22,
  "title": "口语 Part 3 · 气候教育",
  "text": "How can schools help children understand climate change?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「气候教育」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「climate change」并作对比或让步？",
  "framework": [
   "Direct answer 直接答",
   "Reason 原因",
   "Evidence / example 例证",
   "However... 对比"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：climate change",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "climate change",
   "school curriculum",
   "practical projects"
  ]
 },
 {
  "id": "SP-P3-023",
  "skill": "speaking",
  "part": 3,
  "group": "Environment",
  "type": "part3-discussion",
  "topic": "旅游与自然保护",
  "difficulty": "Band 6.5",
  "week": 23,
  "title": "口语 Part 3 · 旅游与自然保护",
  "text": "Can tourism help to protect natural areas, or does it mainly cause damage?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「旅游与自然保护」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「tourism」并作对比或让步？",
  "framework": [
   "View 观点",
   "Cause / effect 因果",
   "Concrete case 具体情形",
   "Conclusion 小结"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：tourism",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "tourism",
   "natural areas",
   "conservation funding"
  ]
 },
 {
  "id": "SP-P3-024",
  "skill": "speaking",
  "part": 3,
  "group": "Environment",
  "type": "part3-discussion",
  "topic": "食物与环境",
  "difficulty": "Band 6.5",
  "week": 24,
  "title": "口语 Part 3 · 食物与环境",
  "text": "How does the food people eat affect the environment?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「食物与环境」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「food production」并作对比或让步？",
  "framework": [
   "Position 立场",
   "Explanation 解释",
   "Example 例子",
   "Qualification 让步限定"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：food production",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "food production",
   "meat consumption",
   "food miles"
  ]
 },
 {
  "id": "SP-P3-025",
  "skill": "speaking",
  "part": 3,
  "group": "Environment",
  "type": "part3-discussion",
  "topic": "回收制度",
  "difficulty": "Band 6.5",
  "week": 25,
  "title": "口语 Part 3 · 回收制度",
  "text": "Why do recycling systems work better in some places than in others?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「回收制度」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「recycling systems」并作对比或让步？",
  "framework": [
   "Direct answer 直接答",
   "Reason 原因",
   "Evidence / example 例证",
   "However... 对比"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：recycling systems",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "recycling systems",
   "clear rules",
   "public awareness"
  ]
 },
 {
  "id": "SP-P3-026",
  "skill": "speaking",
  "part": 3,
  "group": "Environment",
  "type": "part3-discussion",
  "topic": "新能源转型",
  "difficulty": "Band 6.5",
  "week": 26,
  "title": "口语 Part 3 · 新能源转型",
  "text": "What are the main obstacles to replacing fossil fuels with renewable energy?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「新能源转型」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「fossil fuels」并作对比或让步？",
  "framework": [
   "View 观点",
   "Cause / effect 因果",
   "Concrete case 具体情形",
   "Conclusion 小结"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：fossil fuels",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "fossil fuels",
   "renewable energy",
   "storage"
  ]
 },
 {
  "id": "SP-P3-027",
  "skill": "speaking",
  "part": 3,
  "group": "Work & Economy",
  "type": "part3-discussion",
  "topic": "自动化与就业",
  "difficulty": "Band 7.0",
  "week": 27,
  "title": "口语 Part 3 · 自动化与就业",
  "text": "Which jobs are most likely to disappear because of automation?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「自动化与就业」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「automation」并作对比或让步？",
  "framework": [
   "Position 立场",
   "Explanation 解释",
   "Example 例子",
   "Qualification 让步限定"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：automation",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "automation",
   "repetitive tasks",
   "retraining"
  ]
 },
 {
  "id": "SP-P3-028",
  "skill": "speaking",
  "part": 3,
  "group": "Work & Economy",
  "type": "part3-discussion",
  "topic": "远程团队管理",
  "difficulty": "Band 7.0",
  "week": 28,
  "title": "口语 Part 3 · 远程团队管理",
  "text": "What challenges do managers face when their team works remotely?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「远程团队管理」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「remote team」并作对比或让步？",
  "framework": [
   "Direct answer 直接答",
   "Reason 原因",
   "Evidence / example 例证",
   "However... 对比"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：remote team",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "remote team",
   "communication",
   "trust"
  ]
 },
 {
  "id": "SP-P3-029",
  "skill": "speaking",
  "part": 3,
  "group": "Work & Economy",
  "type": "part3-discussion",
  "topic": "小企业生存",
  "difficulty": "Band 7.0",
  "week": 29,
  "title": "口语 Part 3 · 小企业生存",
  "text": "Why do many small businesses fail in their first few years?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「小企业生存」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「small businesses」并作对比或让步？",
  "framework": [
   "View 观点",
   "Cause / effect 因果",
   "Concrete case 具体情形",
   "Conclusion 小结"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：small businesses",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "small businesses",
   "cash flow",
   "competition"
  ]
 },
 {
  "id": "SP-P3-030",
  "skill": "speaking",
  "part": 3,
  "group": "Work & Economy",
  "type": "part3-discussion",
  "topic": "工作与生活平衡",
  "difficulty": "Band 7.0",
  "week": 30,
  "title": "口语 Part 3 · 工作与生活平衡",
  "text": "Has modern technology made work-life balance better or worse?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「工作与生活平衡」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「work-life balance」并作对比或让步？",
  "framework": [
   "Position 立场",
   "Explanation 解释",
   "Example 例子",
   "Qualification 让步限定"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：work-life balance",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "work-life balance",
   "always connected",
   "flexible hours"
  ]
 },
 {
  "id": "SP-P3-031",
  "skill": "speaking",
  "part": 3,
  "group": "Work & Economy",
  "type": "part3-discussion",
  "topic": "薪资差距",
  "difficulty": "Band 7.0",
  "week": 31,
  "title": "口语 Part 3 · 薪资差距",
  "text": "Why do some jobs pay much more than others that seem equally important?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「薪资差距」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「pay gap」并作对比或让步？",
  "framework": [
   "Direct answer 直接答",
   "Reason 原因",
   "Evidence / example 例证",
   "However... 对比"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：pay gap",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "pay gap",
   "market demand",
   "social value"
  ]
 },
 {
  "id": "SP-P3-032",
  "skill": "speaking",
  "part": 3,
  "group": "Work & Economy",
  "type": "part3-discussion",
  "topic": "创业风险",
  "difficulty": "Band 7.0",
  "week": 32,
  "title": "口语 Part 3 · 创业风险",
  "text": "What qualities does a person need to start a successful business?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「创业风险」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「start a business」并作对比或让步？",
  "framework": [
   "View 观点",
   "Cause / effect 因果",
   "Concrete case 具体情形",
   "Conclusion 小结"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：start a business",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "start a business",
   "take risks",
   "persistence"
  ]
 },
 {
  "id": "SP-P3-033",
  "skill": "speaking",
  "part": 3,
  "group": "Work & Economy",
  "type": "part3-discussion",
  "topic": "退休年龄",
  "difficulty": "Band 7.0",
  "week": 33,
  "title": "口语 Part 3 · 退休年龄",
  "text": "Should people be allowed to continue working after the usual retirement age?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「退休年龄」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「retirement age」并作对比或让步？",
  "framework": [
   "Position 立场",
   "Explanation 解释",
   "Example 例子",
   "Qualification 让步限定"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：retirement age",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "retirement age",
   "experience",
   "health"
  ]
 },
 {
  "id": "SP-P3-034",
  "skill": "speaking",
  "part": 3,
  "group": "Work & Economy",
  "type": "part3-discussion",
  "topic": "全球化与本地就业",
  "difficulty": "Band 7.0",
  "week": 34,
  "title": "口语 Part 3 · 全球化与本地就业",
  "text": "How does global trade affect jobs in local communities?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「全球化与本地就业」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「global trade」并作对比或让步？",
  "framework": [
   "Direct answer 直接答",
   "Reason 原因",
   "Evidence / example 例证",
   "However... 对比"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：global trade",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "global trade",
   "local jobs",
   "manufacturing"
  ]
 },
 {
  "id": "SP-P3-035",
  "skill": "speaking",
  "part": 3,
  "group": "Technology & Media",
  "type": "part3-discussion",
  "topic": "社交媒体与新闻",
  "difficulty": "Band 7.0",
  "week": 35,
  "title": "口语 Part 3 · 社交媒体与新闻",
  "text": "How has social media changed the way people follow the news?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「社交媒体与新闻」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「social media」并作对比或让步？",
  "framework": [
   "View 观点",
   "Cause / effect 因果",
   "Concrete case 具体情形",
   "Conclusion 小结"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：social media",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "social media",
   "news sources",
   "misinformation"
  ]
 },
 {
  "id": "SP-P3-036",
  "skill": "speaking",
  "part": 3,
  "group": "Technology & Media",
  "type": "part3-discussion",
  "topic": "人工智能创作",
  "difficulty": "Band 7.0",
  "week": 36,
  "title": "口语 Part 3 · 人工智能创作",
  "text": "Should works created by artificial intelligence be treated as art?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「人工智能创作」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「artificial intelligence」并作对比或让步？",
  "framework": [
   "Position 立场",
   "Explanation 解释",
   "Example 例子",
   "Qualification 让步限定"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：artificial intelligence",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "artificial intelligence",
   "creativity",
   "originality"
  ]
 },
 {
  "id": "SP-P3-037",
  "skill": "speaking",
  "part": 3,
  "group": "Technology & Media",
  "type": "part3-discussion",
  "topic": "隐私与便利",
  "difficulty": "Band 7.0",
  "week": 37,
  "title": "口语 Part 3 · 隐私与便利",
  "text": "Are people giving up too much privacy for the convenience of technology?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「隐私与便利」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「privacy」并作对比或让步？",
  "framework": [
   "Direct answer 直接答",
   "Reason 原因",
   "Evidence / example 例证",
   "However... 对比"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：privacy",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "privacy",
   "personal data",
   "convenience"
  ]
 },
 {
  "id": "SP-P3-038",
  "skill": "speaking",
  "part": 3,
  "group": "Technology & Media",
  "type": "part3-discussion",
  "topic": "儿童屏幕时间",
  "difficulty": "Band 7.0",
  "week": 38,
  "title": "口语 Part 3 · 儿童屏幕时间",
  "text": "How much screen time should children be allowed each day?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「儿童屏幕时间」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「screen time」并作对比或让步？",
  "framework": [
   "View 观点",
   "Cause / effect 因果",
   "Concrete case 具体情形",
   "Conclusion 小结"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：screen time",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "screen time",
   "guidelines",
   "physical activity"
  ]
 },
 {
  "id": "SP-P3-039",
  "skill": "speaking",
  "part": 3,
  "group": "Technology & Media",
  "type": "part3-discussion",
  "topic": "传统媒体未来",
  "difficulty": "Band 7.0",
  "week": 39,
  "title": "口语 Part 3 · 传统媒体未来",
  "text": "Will printed newspapers disappear completely in the future?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「传统媒体未来」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「printed newspapers」并作对比或让步？",
  "framework": [
   "Position 立场",
   "Explanation 解释",
   "Example 例子",
   "Qualification 让步限定"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：printed newspapers",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "printed newspapers",
   "digital media",
   "older readers"
  ]
 },
 {
  "id": "SP-P3-040",
  "skill": "speaking",
  "part": 3,
  "group": "Technology & Media",
  "type": "part3-discussion",
  "topic": "网络购物与小店",
  "difficulty": "Band 7.5",
  "week": 40,
  "title": "口语 Part 3 · 网络购物与小店",
  "text": "What will happen to small local shops as online shopping grows?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「网络购物与小店」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「online shopping」并作对比或让步？",
  "framework": [
   "Direct answer 直接答",
   "Reason 原因",
   "Evidence / example 例证",
   "However... 对比"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：online shopping",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "online shopping",
   "local shops",
   "delivery services"
  ]
 },
 {
  "id": "SP-P3-041",
  "skill": "speaking",
  "part": 3,
  "group": "Technology & Media",
  "type": "part3-discussion",
  "topic": "机器人照护",
  "difficulty": "Band 7.5",
  "week": 41,
  "title": "口语 Part 3 · 机器人照护",
  "text": "Could robots play a useful role in caring for elderly people?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「机器人照护」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「robots」并作对比或让步？",
  "framework": [
   "View 观点",
   "Cause / effect 因果",
   "Concrete case 具体情形",
   "Conclusion 小结"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：robots",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "robots",
   "elderly care",
   "human contact"
  ]
 },
 {
  "id": "SP-P3-042",
  "skill": "speaking",
  "part": 3,
  "group": "Technology & Media",
  "type": "part3-discussion",
  "topic": "数字鸿沟",
  "difficulty": "Band 7.5",
  "week": 42,
  "title": "口语 Part 3 · 数字鸿沟",
  "text": "Why do some people find it difficult to use new technology?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「数字鸿沟」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「digital divide」并作对比或让步？",
  "framework": [
   "Position 立场",
   "Explanation 解释",
   "Example 例子",
   "Qualification 让步限定"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：digital divide",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "digital divide",
   "confidence",
   "access to devices"
  ]
 },
 {
  "id": "SP-P3-043",
  "skill": "speaking",
  "part": 3,
  "group": "Health & Society",
  "type": "part3-discussion",
  "topic": "预防医学",
  "difficulty": "Band 7.5",
  "week": 43,
  "title": "口语 Part 3 · 预防医学",
  "text": "Should governments spend more on preventing illness than on treating it?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「预防医学」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「prevent illness」并作对比或让步？",
  "framework": [
   "Direct answer 直接答",
   "Reason 原因",
   "Evidence / example 例证",
   "However... 对比"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：prevent illness",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "prevent illness",
   "public health",
   "healthcare costs"
  ]
 },
 {
  "id": "SP-P3-044",
  "skill": "speaking",
  "part": 3,
  "group": "Health & Society",
  "type": "part3-discussion",
  "topic": "快餐与健康",
  "difficulty": "Band 7.5",
  "week": 44,
  "title": "口语 Part 3 · 快餐与健康",
  "text": "How can governments encourage people to eat less fast food?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「快餐与健康」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「fast food」并作对比或让步？",
  "framework": [
   "View 观点",
   "Cause / effect 因果",
   "Concrete case 具体情形",
   "Conclusion 小结"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：fast food",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "fast food",
   "healthy choices",
   "advertising"
  ]
 },
 {
  "id": "SP-P3-045",
  "skill": "speaking",
  "part": 3,
  "group": "Health & Society",
  "type": "part3-discussion",
  "topic": "心理健康支持",
  "difficulty": "Band 7.5",
  "week": 45,
  "title": "口语 Part 3 · 心理健康支持",
  "text": "Why is mental health support still difficult for many people to access?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「心理健康支持」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「mental health」并作对比或让步？",
  "framework": [
   "Position 立场",
   "Explanation 解释",
   "Example 例子",
   "Qualification 让步限定"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：mental health",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "mental health",
   "stigma",
   "shortage of professionals"
  ]
 },
 {
  "id": "SP-P3-046",
  "skill": "speaking",
  "part": 3,
  "group": "Health & Society",
  "type": "part3-discussion",
  "topic": "运动设施投入",
  "difficulty": "Band 7.5",
  "week": 46,
  "title": "口语 Part 3 · 运动设施投入",
  "text": "Is it worth spending public money on sports facilities?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「运动设施投入」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「sports facilities」并作对比或让步？",
  "framework": [
   "Direct answer 直接答",
   "Reason 原因",
   "Evidence / example 例证",
   "However... 对比"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：sports facilities",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "sports facilities",
   "public money",
   "community health"
  ]
 },
 {
  "id": "SP-P3-047",
  "skill": "speaking",
  "part": 3,
  "group": "Health & Society",
  "type": "part3-discussion",
  "topic": "老龄化医疗",
  "difficulty": "Band 7.5",
  "week": 47,
  "title": "口语 Part 3 · 老龄化医疗",
  "text": "How will an ageing population affect healthcare systems?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「老龄化医疗」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「ageing population」并作对比或让步？",
  "framework": [
   "View 观点",
   "Cause / effect 因果",
   "Concrete case 具体情形",
   "Conclusion 小结"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：ageing population",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "ageing population",
   "healthcare systems",
   "chronic illness"
  ]
 },
 {
  "id": "SP-P3-048",
  "skill": "speaking",
  "part": 3,
  "group": "Health & Society",
  "type": "part3-discussion",
  "topic": "工作压力",
  "difficulty": "Band 7.5",
  "week": 48,
  "title": "口语 Part 3 · 工作压力",
  "text": "What can employers do to reduce stress among their staff?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「工作压力」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「reduce stress」并作对比或让步？",
  "framework": [
   "Position 立场",
   "Explanation 解释",
   "Example 例子",
   "Qualification 让步限定"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：reduce stress",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "reduce stress",
   "workload",
   "flexible working"
  ]
 },
 {
  "id": "SP-P3-049",
  "skill": "speaking",
  "part": 3,
  "group": "Health & Society",
  "type": "part3-discussion",
  "topic": "睡眠与生产力",
  "difficulty": "Band 7.5",
  "week": 49,
  "title": "口语 Part 3 · 睡眠与生产力",
  "text": "How does lack of sleep affect people at work or school?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「睡眠与生产力」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「lack of sleep」并作对比或让步？",
  "framework": [
   "Direct answer 直接答",
   "Reason 原因",
   "Evidence / example 例证",
   "However... 对比"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：lack of sleep",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "lack of sleep",
   "concentration",
   "productivity"
  ]
 },
 {
  "id": "SP-P3-050",
  "skill": "speaking",
  "part": 3,
  "group": "Health & Society",
  "type": "part3-discussion",
  "topic": "疫苗与公共信任",
  "difficulty": "Band 7.5",
  "week": 49,
  "title": "口语 Part 3 · 疫苗与公共信任",
  "text": "Why do some people distrust medical advice from authorities?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「疫苗与公共信任」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「medical advice」并作对比或让步？",
  "framework": [
   "View 观点",
   "Cause / effect 因果",
   "Concrete case 具体情形",
   "Conclusion 小结"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：medical advice",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "medical advice",
   "trust",
   "misinformation"
  ]
 },
 {
  "id": "SP-P3-051",
  "skill": "speaking",
  "part": 3,
  "group": "Culture & Leisure",
  "type": "part3-discussion",
  "topic": "传统节日保护",
  "difficulty": "Band 7.5",
  "week": 49,
  "title": "口语 Part 3 · 传统节日保护",
  "text": "How can traditional festivals survive in modern society?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「传统节日保护」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「traditional festivals」并作对比或让步？",
  "framework": [
   "Position 立场",
   "Explanation 解释",
   "Example 例子",
   "Qualification 让步限定"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：traditional festivals",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "traditional festivals",
   "younger generations",
   "tourism"
  ]
 },
 {
  "id": "SP-P3-052",
  "skill": "speaking",
  "part": 3,
  "group": "Culture & Leisure",
  "type": "part3-discussion",
  "topic": "博物馆免费开放",
  "difficulty": "Band 7.5",
  "week": 49,
  "title": "口语 Part 3 · 博物馆免费开放",
  "text": "Should museums and galleries be free for everyone?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「博物馆免费开放」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「museums」并作对比或让步？",
  "framework": [
   "Direct answer 直接答",
   "Reason 原因",
   "Evidence / example 例证",
   "However... 对比"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：museums",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "museums",
   "admission fees",
   "public funding"
  ]
 },
 {
  "id": "SP-P3-053",
  "skill": "speaking",
  "part": 3,
  "group": "Culture & Leisure",
  "type": "part3-discussion",
  "topic": "全球文化影响",
  "difficulty": "Band 7.5",
  "week": 50,
  "title": "口语 Part 3 · 全球文化影响",
  "text": "Does global entertainment threaten local cultures?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「全球文化影响」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「global entertainment」并作对比或让步？",
  "framework": [
   "View 观点",
   "Cause / effect 因果",
   "Concrete case 具体情形",
   "Conclusion 小结"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：global entertainment",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "global entertainment",
   "local culture",
   "language"
  ]
 },
 {
  "id": "SP-P3-054",
  "skill": "speaking",
  "part": 3,
  "group": "Culture & Leisure",
  "type": "part3-discussion",
  "topic": "阅读习惯变化",
  "difficulty": "Band 7.5",
  "week": 50,
  "title": "口语 Part 3 · 阅读习惯变化",
  "text": "Why are fewer people reading books for pleasure nowadays?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「阅读习惯变化」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「reading for pleasure」并作对比或让步？",
  "framework": [
   "Position 立场",
   "Explanation 解释",
   "Example 例子",
   "Qualification 让步限定"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：reading for pleasure",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "reading for pleasure",
   "competing entertainment",
   "free time"
  ]
 },
 {
  "id": "SP-P3-055",
  "skill": "speaking",
  "part": 3,
  "group": "Culture & Leisure",
  "type": "part3-discussion",
  "topic": "体育与民族认同",
  "difficulty": "Band 7.5",
  "week": 50,
  "title": "口语 Part 3 · 体育与民族认同",
  "text": "How can sport bring people in a country together?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「体育与民族认同」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「national team」并作对比或让步？",
  "framework": [
   "Direct answer 直接答",
   "Reason 原因",
   "Evidence / example 例证",
   "However... 对比"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：national team",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "national team",
   "shared identity",
   "major events"
  ]
 },
 {
  "id": "SP-P3-056",
  "skill": "speaking",
  "part": 3,
  "group": "Culture & Leisure",
  "type": "part3-discussion",
  "topic": "旅游真实性",
  "difficulty": "Band 7.5",
  "week": 50,
  "title": "口语 Part 3 · 旅游真实性",
  "text": "Do tourists get a realistic picture of a country when they visit?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「旅游真实性」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「tourists」并作对比或让步？",
  "framework": [
   "View 观点",
   "Cause / effect 因果",
   "Concrete case 具体情形",
   "Conclusion 小结"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：tourists",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "tourists",
   "realistic picture",
   "tourist areas"
  ]
 },
 {
  "id": "SP-P3-057",
  "skill": "speaking",
  "part": 3,
  "group": "Culture & Leisure",
  "type": "part3-discussion",
  "topic": "艺术教育价值",
  "difficulty": "Band 7.5",
  "week": 51,
  "title": "口语 Part 3 · 艺术教育价值",
  "text": "Why should children learn art and music at school?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「艺术教育价值」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「art and music」并作对比或让步？",
  "framework": [
   "Position 立场",
   "Explanation 解释",
   "Example 例子",
   "Qualification 让步限定"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：art and music",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "art and music",
   "creativity",
   "self-expression"
  ]
 },
 {
  "id": "SP-P3-058",
  "skill": "speaking",
  "part": 3,
  "group": "Family & Relationships",
  "type": "part3-discussion",
  "topic": "家庭规模变化",
  "difficulty": "Band 7.5",
  "week": 51,
  "title": "口语 Part 3 · 家庭规模变化",
  "text": "Why are families becoming smaller in many countries?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「家庭规模变化」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「smaller families」并作对比或让步？",
  "framework": [
   "Direct answer 直接答",
   "Reason 原因",
   "Evidence / example 例证",
   "However... 对比"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：smaller families",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "smaller families",
   "housing costs",
   "career choices"
  ]
 },
 {
  "id": "SP-P3-059",
  "skill": "speaking",
  "part": 3,
  "group": "Family & Relationships",
  "type": "part3-discussion",
  "topic": "代际同住",
  "difficulty": "Band 7.5",
  "week": 51,
  "title": "口语 Part 3 · 代际同住",
  "text": "What are the advantages and disadvantages of three generations living together?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「代际同住」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「three generations」并作对比或让步？",
  "framework": [
   "View 观点",
   "Cause / effect 因果",
   "Concrete case 具体情形",
   "Conclusion 小结"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：three generations",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "three generations",
   "childcare",
   "privacy"
  ]
 },
 {
  "id": "SP-P3-060",
  "skill": "speaking",
  "part": 3,
  "group": "Family & Relationships",
  "type": "part3-discussion",
  "topic": "友谊维持",
  "difficulty": "Band 7.5",
  "week": 51,
  "title": "口语 Part 3 · 友谊维持",
  "text": "How do friendships change as people get older?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「友谊维持」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「friendships」并作对比或让步？",
  "framework": [
   "Position 立场",
   "Explanation 解释",
   "Example 例子",
   "Qualification 让步限定"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：friendships",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "friendships",
   "busy lives",
   "keep in touch"
  ]
 },
 {
  "id": "SP-P3-061",
  "skill": "speaking",
  "part": 3,
  "group": "Family & Relationships",
  "type": "part3-discussion",
  "topic": "育儿分工",
  "difficulty": "Band 7.5",
  "week": 52,
  "title": "口语 Part 3 · 育儿分工",
  "text": "Should parents share childcare equally when both of them work?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「育儿分工」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「share childcare」并作对比或让步？",
  "framework": [
   "Direct answer 直接答",
   "Reason 原因",
   "Evidence / example 例证",
   "However... 对比"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：share childcare",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "share childcare",
   "working parents",
   "parental leave"
  ]
 },
 {
  "id": "SP-P3-062",
  "skill": "speaking",
  "part": 3,
  "group": "Family & Relationships",
  "type": "part3-discussion",
  "topic": "婚礼花费",
  "difficulty": "Band 7.5",
  "week": 52,
  "title": "口语 Part 3 · 婚礼花费",
  "text": "Why do some couples spend a lot of money on their wedding?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「婚礼花费」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「wedding costs」并作对比或让步？",
  "framework": [
   "View 观点",
   "Cause / effect 因果",
   "Concrete case 具体情形",
   "Conclusion 小结"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：wedding costs",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "wedding costs",
   "social pressure",
   "celebration"
  ]
 },
 {
  "id": "SP-P3-063",
  "skill": "speaking",
  "part": 3,
  "group": "Family & Relationships",
  "type": "part3-discussion",
  "topic": "邻里互助",
  "difficulty": "Band 7.5",
  "week": 52,
  "title": "口语 Part 3 · 邻里互助",
  "text": "Has the sense of community in neighbourhoods become weaker?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「邻里互助」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「sense of community」并作对比或让步？",
  "framework": [
   "Position 立场",
   "Explanation 解释",
   "Example 例子",
   "Qualification 让步限定"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：sense of community",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "sense of community",
   "neighbours",
   "busy lifestyles"
  ]
 },
 {
  "id": "SP-P3-064",
  "skill": "speaking",
  "part": 3,
  "group": "Family & Relationships",
  "type": "part3-discussion",
  "topic": "独居生活",
  "difficulty": "Band 7.5",
  "week": 52,
  "title": "口语 Part 3 · 独居生活",
  "text": "Why are more young adults choosing to live alone?\n\n尝试先直接回答，再解释原因，最后给具体例子或作让步比较。",
  "question": "录音回答，或写下要点后口头展开。",
  "answer": null,
  "approach": "思路：围绕「独居生活」先表明立场，再解释原因，给一个具体例子，最后用 however 作让步或限定；从个人经验上升到普遍讨论。",
  "explain": "自检：立场是否清晰？例子是否具体？是否用上抽象词汇「live alone」并作对比或让步？",
  "framework": [
   "Direct answer 直接答",
   "Reason 原因",
   "Evidence / example 例证",
   "However... 对比"
  ],
  "band75": [
   "抽象话题词汇准确，不停留在个人 anecdote",
   "准确使用搭配：live alone",
   "比较、条件与让步结构（however / if / whereas）运用自然"
  ],
  "vocabulary": [
   "live alone",
   "independence",
   "housing costs"
  ]
 }
];
  const api = { writingTasks, speaking };
  global.IELTS_BANK_WRITING_SPEAKING = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
