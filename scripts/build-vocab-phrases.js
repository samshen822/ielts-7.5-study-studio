// Build vocab-phrases.js (v0.6.0): IELTS short phrases / sentences with linking marks.
// Run: node scripts/build-vocab-phrases.js
// Output entries: {id,en,zh,linked,weak,type,topic,level,note}
//   type: "speaking" | "academic"; level: 6.5 | 7 | 7.5
//   linked: en with "‿" replacing the space at linking boundaries
//   weak: weak-form words occurring in en; note lists every phenomenon present
//   (连读/同化/失爆/滑音 joined by +, plus ·弱读), or 短语/弱读/整句跟读
const fs = require("fs");
const path = require("path");

// Topic content slots. A=actors (plural), I=issues (NP), B=benefits (NP),
// S=solutions (base VP), E=contexts (PP), Q=qualities (NP),
// P=collocations/phrases, X=anchor sentences ["s"|"a", en, zh].
const T = {
education: {
A:[["students","学生"],["teachers","教师"],["parents","家长"],["school leavers","中学毕业生"],["university applicants","大学申请者"],["adult learners","成人学习者"]],
I:[["rising tuition fees","不断上涨的学费"],["unequal access to good schools","获得优质教育的机会不均"],["heavy homework loads","沉重的作业负担"],["a shortage of experienced teachers","经验丰富的教师短缺"],["intense exam pressure","巨大的考试压力"],["outdated teaching materials","过时的教材"],["overcrowded classrooms","拥挤的课堂"],["limited funding for rural schools","农村学校经费有限"],["excessive screen time in class","课堂屏幕时间过长"]],
B:[["better job prospects","更好的就业前景"],["stronger critical thinking","更强的批判性思维"],["greater confidence","更强的自信心"],["useful practical skills","实用的实践技能"],["a wider choice of careers","更广泛的职业选择"],["better communication skills","更好的沟通技能"],["a deeper understanding of society","对社会更深入的理解"]],
S:[["invest in teacher training","投资教师培训"],["reduce class sizes","缩小班级规模"],["provide free textbooks","提供免费教材"],["improve rural school facilities","改善农村学校设施"],["teach digital skills from an early age","从小教授数字技能"],["offer more vocational courses","提供更多职业课程"],["assess students in fairer ways","以更公平的方式评估学生"]],
E:[["in rural areas","在农村地区"],["in large cities","在大城市"],["at primary school","在小学阶段"],["in later life","在日后生活中"]],
Q:[["curiosity","好奇心"],["self-discipline","自律"],["teamwork","团队合作能力"],["creativity","创造力"],["independence","独立性"]],
P:[["access to quality education","获得优质教育的机会"],["a well-rounded education","全面均衡的教育"],["hands-on experience","实践经验"],["rote learning","死记硬背式学习"],["critical thinking skills","批判性思维能力"],["lifelong learning","终身学习"],["equal opportunities for all","人人机会均等"],["learn by doing","在做中学"],["broaden one's horizons","开阔眼界"],["keep up with lessons","跟上课程进度"],["fall behind at school","在学业上落后"],["a gap year","间隔年"],["vocational training","职业培训"],["academic achievement","学业成绩"],["distance learning","远程学习"],["face-to-face teaching","面对面教学"],["a supportive learning environment","支持性的学习环境"],["tuition fees","学费"],["student debt","学生贷款债务"],["a heavy workload","沉重的学习负担"]],
X:[["s","To be honest, I learn much faster when a teacher gives me clear examples.","说实话，老师给出清楚例子时我学得快得多。"],["s","What I liked most at school was working on projects with my classmates.","我在学校最喜欢的是和同学一起做项目。"],["s","If I had more time, I would take an online course in psychology.","如果时间更多，我会上一门心理学在线课程。"],["s","A good teacher can make even a difficult subject feel interesting.","好老师能让难学的科目也变得有趣。"],["a","Access to education should not depend on family income.","受教育机会不应取决于家庭收入。"],["a","Smaller classes allow teachers to give more individual feedback.","较小的班级使教师能给出更多个性化反馈。"],["a","Assessment should measure understanding, not only memory.","评估应衡量理解，而不只是记忆。"],["a","Public investment in early education tends to benefit society as a whole.","对早期教育的公共投资往往使整个社会受益。"]]},
environment: {
A:[["farmers","农民"],["city residents","城市居民"],["conservationists","环保人士"],["factory owners","工厂主"],["fishers","渔民"],["tourists","游客"]],
I:[["air pollution","空气污染"],["rising sea levels","海平面上升"],["plastic waste in oceans","海洋中的塑料垃圾"],["the loss of wildlife habitats","野生动物栖息地丧失"],["extreme heat in summer","夏季极端高温"],["water shortages in dry regions","干旱地区缺水"],["deforestation for farmland","为农田砍伐森林"],["carbon emissions from transport","交通产生的碳排放"],["flooding in low-lying areas","低洼地区洪涝"]],
B:[["cleaner air","更清洁的空气"],["healthier ecosystems","更健康的生态系统"],["lower energy bills","更低的能源账单"],["safer drinking water","更安全的饮用水"],["more green spaces","更多的绿地"],["a more stable climate","更稳定的气候"],["greater protection for wildlife","对野生动物更好的保护"]],
S:[["plant more trees in cities","为城市增添更多树木"],["cut emissions from factories","减少工厂排放"],["recycle household waste","回收家庭垃圾"],["protect wetlands and forests","保护湿地和森林"],["invest in clean energy","投资清洁能源"],["improve public transport","改善公共交通"],["reduce single-use plastic","减少一次性塑料"]],
E:[["in coastal areas","在沿海地区"],["in densely populated cities","在人口稠密的城市"],["during heatwaves","在热浪期间"],["in farming communities","在农业社区"]],
Q:[["patience","耐心"],["responsibility","责任感"],["environmental awareness","环保意识"],["cooperation","合作"],["respect for nature","对自然的尊重"]],
P:[["climate change","气候变化"],["carbon emissions","碳排放"],["renewable energy","可再生能源"],["fossil fuels","化石燃料"],["greenhouse gases","温室气体"],["air quality","空气质量"],["plastic pollution","塑料污染"],["endangered species","濒危物种"],["natural habitats","自然栖息地"],["water scarcity","水资源短缺"],["energy efficiency","能效"],["sustainable development","可持续发展"],["public transport","公共交通"],["green spaces","绿地"],["waste disposal","垃圾处理"],["soil erosion","水土流失"],["extreme weather","极端天气"],["protect the environment","保护环境"],["cut down on waste","减少浪费"],["environmentally friendly","环保的"]],
X:[["s","I try to cycle to work whenever the weather is fine.","天气好时我尽量骑车上班。"],["s","I have noticed hotter summers in my city in recent years.","近年来我注意到我所在城市的夏天更热了。"],["s","Recycling is easy at home, but it is harder when I travel.","在家回收很容易，旅行时就难一些。"],["s","A walk in a local park always helps me clear my head.","在附近公园散步总能帮我清醒头脑。"],["a","Reducing emissions requires action from both governments and industry.","减少排放需要政府和产业共同行动。"],["a","Wetlands protect coastal towns by absorbing flood water.","湿地通过吸收洪水保护沿海城镇。"],["a","Cheap energy is not truly cheap if it damages public health.","如果廉价能源损害公众健康，它就并非真正便宜。"],["a","Protecting forests also protects the species that depend on them.","保护森林也保护依赖森林的物种。"]]},
technology: {
A:[["smartphone users","智能手机用户"],["software developers","软件开发者"],["elderly users","老年用户"],["remote workers","远程工作者"],["online shoppers","网购者"],["data analysts","数据分析师"]],
I:[["data privacy risks","数据隐私风险"],["too much time on social media","在社交媒体上花太多时间"],["job losses caused by automation","自动化导致的失业"],["unreliable internet access","网络连接不稳定"],["the spread of false information","虚假信息传播"],["rising costs of new devices","新设备价格上涨"],["dependence on digital payments","过度依赖数字支付"],["cyber attacks on small companies","针对小公司的网络攻击"],["a lack of digital skills among older people","老年人缺乏数字技能"]],
B:[["faster access to information","更快的信息获取"],["more flexible working hours","更灵活的工作时间"],["lower travel costs","更低的出行成本"],["better medical diagnosis","更好的医疗诊断"],["new business opportunities","新的商业机会"],["easier communication across borders","更便捷的跨境沟通"],["greater convenience in daily life","日常生活更大的便利"]],
S:[["teach digital skills to older people","教老年人数字技能"],["strengthen data protection laws","加强数据保护法律"],["check facts before sharing news","分享新闻前核实事实"],["invest in rural broadband","投资农村宽带"],["design simpler apps for elderly users","为老年用户设计更简单的应用"],["limit screen time for children","限制儿童屏幕时间"],["support workers affected by automation","支持受自动化影响的工人"]],
E:[["in remote villages","在偏远村庄"],["at work","在工作中"],["in everyday life","在日常生活中"],["among teenagers","在青少年中"]],
Q:[["digital literacy","数字素养"],["caution","谨慎"],["adaptability","适应能力"],["creativity","创造力"],["patience","耐心"]],
P:[["artificial intelligence","人工智能"],["social media","社交媒体"],["online shopping","网购"],["digital devices","数字设备"],["data privacy","数据隐私"],["cyber security","网络安全"],["remote working","远程办公"],["screen time","屏幕时间"],["cutting-edge technology","尖端技术"],["user-friendly design","用户友好的设计"],["access the internet","上网"],["keep in touch with friends","与朋友保持联系"],["face-to-face communication","面对面沟通"],["technological advances","技术进步"],["automated systems","自动化系统"],["virtual reality","虚拟现实"],["search engines","搜索引擎"],["mobile apps","手机应用"],["high-speed internet","高速网络"],["become addicted to phones","沉迷手机"]],
X:[["s","I use my phone for almost everything, from banking to booking tickets.","我几乎什么都用手机，从银行服务到订票。"],["s","To be honest, I feel lost without an internet connection.","说实话，没有网络连接我会感到无所适从。"],["s","I prefer video calls because I can see people's reactions.","我更喜欢视频通话，因为能看到对方的反应。"],["s","My grandparents found online banking confusing at first.","我祖父母起初觉得网上银行很难懂。"],["a","Automation often changes the nature of work instead of simply removing jobs.","自动化往往改变工作的性质，而不只是消除岗位。"],["a","Data protection is essential if people are to trust digital services.","要让人们信任数字服务，数据保护必不可少。"],["a","Access to broadband remains uneven between cities and rural areas.","城市与农村之间的宽带接入仍不均衡。"],["a","New technology creates opportunities, but it also creates new risks.","新技术创造机会，也带来新风险。"]]},
health: {
A:[["patients","患者"],["doctors","医生"],["nurses","护士"],["elderly people","老年人"],["teenagers","青少年"],["office workers","办公室职员"]],
I:[["rising rates of obesity","肥胖率上升"],["stress at work","工作压力"],["a shortage of hospital beds","医院床位短缺"],["unhealthy eating habits","不健康的饮食习惯"],["lack of regular exercise","缺乏规律锻炼"],["long waiting lists for treatment","治疗等待名单很长"],["air pollution in big cities","大城市的空气污染"],["mental health problems among students","学生中的心理健康问题"],["the high cost of private healthcare","私人医疗费用高昂"]],
B:[["a longer life expectancy","更长的预期寿命"],["better mental health","更好的心理健康"],["lower medical costs","更低的医疗费用"],["more energy during the day","白天更充沛的精力"],["a stronger immune system","更强的免疫系统"],["faster recovery after illness","病后更快的恢复"],["greater independence in old age","老年时更强的独立性"]],
S:[["encourage regular exercise","鼓励规律锻炼"],["provide free health checks","提供免费健康检查"],["reduce salt and sugar in processed food","减少加工食品中的盐和糖"],["train more nurses and doctors","培养更多护士和医生"],["improve mental health services","改善心理健康服务"],["make healthy food more affordable","让健康食品更便宜"],["build safer cycle lanes","修建更安全的自行车道"]],
E:[["in old age","在老年时"],["at work","在工作中"],["in crowded cities","在拥挤的城市里"],["during winter","在冬季"]],
Q:[["self-discipline","自律"],["patience","耐心"],["empathy","同理心"],["resilience","韧性"],["a sense of balance","平衡感"]],
P:[["a balanced diet","均衡饮食"],["regular exercise","规律锻炼"],["mental health","心理健康"],["public health","公共卫生"],["life expectancy","预期寿命"],["a healthy lifestyle","健康的生活方式"],["medical treatment","医疗治疗"],["health insurance","医疗保险"],["processed food","加工食品"],["stay in shape","保持身材"],["suffer from stress","承受压力"],["recover from illness","从疾病中康复"],["preventive care","预防性医疗"],["chronic diseases","慢性病"],["access to healthcare","获得医疗服务的机会"],["a sedentary lifestyle","久坐的生活方式"],["nutritious meals","营养餐食"],["side effects","副作用"],["keep fit","保持健康"],["well-being","身心健康"]],
X:[["s","I feel much better when I sleep well and exercise regularly.","睡得好又规律锻炼时，我感觉好得多。"],["s","Cooking at home helps me eat less salt and sugar.","在家做饭能让我少吃盐和糖。"],["s","When I am stressed, a short walk usually calms me down.","我压力大时，短暂散步通常能让我平静下来。"],["s","I would rather see a doctor early than wait until I feel worse.","我宁愿早点看医生，也不等到病情加重。"],["a","Prevention is usually cheaper and kinder than late treatment.","预防通常比晚期治疗更便宜、也更人道。"],["a","Regular exercise reduces the risk of several chronic diseases.","规律锻炼能降低多种慢性病的风险。"],["a","Mental health deserves the same attention as physical health.","心理健康应得到与身体健康同样的重视。"],["a","Access to clean water is a basic condition for public health.","获得清洁水是公共卫生的基本条件。"]]},
society: {
A:[["elderly people","老年人"],["young couples","年轻夫妇"],["volunteers","志愿者"],["neighbours","邻居"],["single parents","单亲家长"],["community workers","社区工作者"]],
I:[["loneliness among older people","老年人中的孤独感"],["rising housing costs","不断上涨的住房成本"],["pressure to marry early","早婚压力"],["unequal treatment of women","女性受到的不平等待遇"],["a growing gap between rich and poor","贫富差距扩大"],["lack of affordable childcare","缺乏负担得起的托育服务"],["tension between generations","代际紧张关系"],["discrimination against minorities","少数群体受到的歧视"],["fewer face-to-face conversations","面对面交谈减少"]],
B:[["stronger community ties","更紧密的社区联系"],["greater equality of opportunity","更平等的机会"],["better support for families","对家庭更好的支持"],["a greater sense of belonging","更强的归属感"],["safer neighbourhoods","更安全的社区"],["more trust between neighbours","邻居间更多信任"],["a fairer distribution of income","更公平的收入分配"]],
S:[["support elderly people living alone","支持独居老人"],["provide affordable childcare","提供负担得起的托育服务"],["encourage volunteering in local communities","鼓励在当地社区做志愿者"],["protect the rights of minorities","保护少数群体权利"],["build more affordable homes","修建更多经济适用房"],["promote equal pay for equal work","倡导同工同酬"],["create public spaces where neighbours can meet","创造邻居可以见面的公共空间"]],
E:[["in small towns","在小城镇"],["in big cities","在大城市"],["in later life","在晚年生活中"],["within families","在家庭内部"]],
Q:[["empathy","同理心"],["tolerance","包容"],["responsibility","责任感"],["kindness","善意"],["cooperation","合作"]],
P:[["quality of life","生活质量"],["standard of living","生活水平"],["social inequality","社会不平等"],["gender equality","性别平等"],["an ageing population","人口老龄化"],["community spirit","社区精神"],["a sense of belonging","归属感"],["work-life balance","工作与生活平衡"],["family values","家庭观念"],["peer pressure","同伴压力"],["a close-knit community","关系紧密的社区"],["elderly care","养老照护"],["child care","托育"],["equal rights","平等权利"],["social welfare","社会福利"],["the generation gap","代沟"],["marital status","婚姻状况"],["household income","家庭收入"],["voluntary work","志愿工作"],["social media influence","社交媒体的影响"]],
X:[["s","In my neighbourhood, people still look out for one another.","在我住的社区，人们仍然互相关照。"],["s","I think young people are under more pressure than their parents were.","我认为年轻人承受的压力比父母那代更大。"],["s","Spending time with family matters more to me than earning extra money.","对我来说，与家人相处比多赚钱更重要。"],["s","Volunteering taught me how much small acts of kindness matter.","做志愿者让我明白小小的善举有多重要。"],["a","An ageing society needs both pensions and practical daily support.","老龄化社会既需要养老金，也需要日常实际支持。"],["a","Equality of opportunity does not guarantee equality of outcome.","机会平等并不保证结果平等。"],["a","Strong communities can often solve problems that markets cannot.","强大的社区常常能解决一些市场无法解决的问题。"],["a","Childcare policy affects both family income and gender equality.","托育政策同时影响家庭收入和性别平等。"]]},
economy: {
A:[["small business owners","小企业主"],["workers","工人"],["consumers","消费者"],["investors","投资者"],["farmers","农民"],["exporters","出口商"]],
I:[["rising prices for food and fuel","食品和燃料价格上涨"],["high unemployment among young people","年轻人失业率高"],["a shortage of skilled workers","技术工人短缺"],["dependence on a single industry","过度依赖单一产业"],["rising rents for small shops","小店铺租金上涨"],["slow growth in household incomes","家庭收入增长缓慢"],["uncertainty in global markets","全球市场的不确定性"],["high levels of household debt","家庭债务水平高"],["a decline in manufacturing jobs","制造业岗位减少"]],
B:[["higher household incomes","更高的家庭收入"],["more stable jobs","更稳定的工作"],["lower prices for consumers","消费者更低的价格"],["greater confidence among investors","投资者更强的信心"],["new markets for local products","本地产品的新市场"],["a stronger tax base","更强的税基"],["better services funded by growth","由增长资助的更好服务"]],
S:[["support small businesses with low-interest loans","以低息贷款支持小企业"],["invest in skills training","投资技能培训"],["diversify the local economy","使地方经济多元化"],["reduce red tape for new firms","减少新企业的繁文缛节"],["improve transport links to ports","改善通往港口的交通连接"],["encourage saving among young workers","鼓励年轻工人储蓄"],["attract investment without harming the environment","以不损害环境的方式吸引投资"]],
E:[["in rural regions","在农村地区"],["during a recession","在经济衰退期间"],["in export industries","在出口行业"],["in small towns","在小城镇"]],
Q:[["confidence","信心"],["patience","耐心"],["adaptability","适应能力"],["financial literacy","金融素养"],["long-term thinking","长远思维"]],
P:[["economic growth","经济增长"],["everyday living costs","日常生��成本"],["the unemployment rate","失业率"],["average household income","平均家庭收入"],["small businesses","小企业"],["the job market","就业市场"],["consumer spending","消费支出"],["interest rates","利率"],["the minimum wage","最低工资"],["tax revenue","税收收入"],["supply and demand","供需"],["make ends meet","勉强维持生计"],["earn a living","谋生"],["a steady income","稳定收入"],["financial support","经济支持"],["market competition","市场竞争"],["trade barriers","贸易壁垒"],["an economic downturn","经济低迷"],["purchasing power","购买力"],["a standard of living","生活水平"]],
X:[["s","Prices in my city have risen a lot in the last few years.","过去几年我所在城市的物价涨了很多。"],["s","I try to save a little money every month for emergencies.","我尽量每月存一点钱以备急用。"],["s","A stable job matters more to me than a very high salary.","对我来说，稳定的工作比很高的薪水更重要。"],["s","Small shops in my area struggle to compete with online stores.","我家附近的小店很难与网店竞争。"],["a","Economic growth is valuable only if its benefits are widely shared.","只有当经济增长的收益被广泛分享时，它才有价值。"],["a","Unemployment harms both household income and mental health.","失业既损害家庭收入，也损害心理健康。"],["a","Small firms create many jobs but often lack access to finance.","小企业创造许多岗位，却常常难以获得融资。"],["a","Inflation reduces the purchasing power of fixed incomes.","通货膨胀会降低固定收入的购买力。"]]},
culture: {
A:[["artists","艺术家"],["museum visitors","博物馆参观者"],["local craftspeople","当地手工艺人"],["performers","表演者"],["tourists","游客"],["young creators","年轻创作者"]],
I:[["the loss of traditional crafts","传统手工艺的流失"],["fewer young people learning local dialects","学习当地方言的年轻人减少"],["the commercialisation of festivals","节日的商业化"],["limited funding for the arts","艺术经费有限"],["the influence of foreign media","外国媒体的影响"],["damage to historic buildings","历史建筑受损"],["a lack of affordable studio space","缺乏负担得起的工作室空间"],["changing tastes among young audiences","年轻观众口味的变化"],["overcrowding at famous heritage sites","著名遗产地过度拥挤"]],
B:[["a stronger sense of identity","更强的身份认同感"],["greater respect for other cultures","对其他文化更多的尊重"],["new audiences for local artists","本地艺术家的新观众"],["better protection for historic sites","对历史遗迹更好的保护"],["more income for local communities","当地社区更多收入"],["a richer cultural life","更丰富的文化生活"],["deeper understanding between generations","代际之间更深的理解"]],
S:[["fund local museums and theatres","资助当地博物馆和剧院"],["teach traditional crafts in schools","把传统手工艺带进学校"],["protect historic buildings from demolition","保护历史建筑免遭拆除"],["support young artists with affordable studios","以负担得起的工作室支持年轻艺术家"],["record oral histories from elderly residents","记录老年居民的口述历史"],["promote local festivals without turning them into advertisements","推广当地节日，但不把它们变成广告"],["make cultural events accessible to disabled visitors","让残障参观者也能参加文化活动"]],
E:[["in historic towns","在历史城镇"],["among young people","在年轻人中"],["during festivals","在节日期间"],["in rural communities","在农村社区"]],
Q:[["creativity","创造力"],["respect for tradition","对传统的尊重"],["curiosity","好奇心"],["patience","耐心"],["openness to new ideas","对新观念的开放态度"]],
P:[["cultural heritage","文化遗产"],["traditional customs","传统习俗"],["local festivals","当地节日"],["historic buildings","历史建筑"],["folk music","民间音乐"],["cultural diversity","文化多样性"],["a sense of identity","身份认同感"],["pass down traditions","传承传统"],["a work of art","艺术作品"],["the performing arts","表演艺术"],["cultural exchange","文化交流"],["endangered languages","濒危语言"],["tourist attractions","旅游景点"],["handmade products","手工产品"],["cultural values","文化价值观"],["preserve traditions","保护传统"],["a melting pot","文化大熔炉"],["national identity","民族认同"],["artistic expression","艺术表达"],["heritage sites","遗产地"]],
X:[["s","I love visiting old streets because they tell the story of a city.","我喜欢逛老街，因为它们讲述一座城市的故事。"],["s","My grandmother still cooks traditional dishes on special occasions.","我祖母仍会在特殊场合做传统菜肴。"],["s","Watching a live performance feels very different from watching a screen.","看现场表演的感觉与看屏幕很不一样。"],["s","I think children should learn at least one local tradition.","我认为孩子们至少应该学习一项本地传统。"],["a","Cultural heritage has value beyond its contribution to tourism.","文化遗产的价值不止于它对旅游业的贡献。"],["a","Languages carry ways of seeing the world, not just words.","语言承载看世界的方式，而不只是词语。"],["a","Tourism can fund preservation, but it can also damage fragile sites.","旅游业可以资助保护，也可能损害脆弱的遗迹。"],["a","Art education helps students express ideas that words cannot.","艺术教育帮助学生表达言语难以表达的想法。"]]},
government: {
A:[["voters","选民"],["civil servants","公务员"],["local officials","地方官员"],["taxpayers","纳税人"],["ministers","部长"],["citizens","公民"]],
I:[["corruption in public services","公共服务中的腐败"],["slow decision-making in government","政府决策缓慢"],["a lack of transparency in spending","支出缺乏透明度"],["pressure on public hospitals","公立医院的压力"],["rising demand for pensions","养老金需求上升"],["poor maintenance of public roads","公共道路维护不善"],["low trust in politicians","政治信任度低"],["complex rules for small businesses","小企业面临的复杂规则"],["unequal services between regions","地区间服务不均"]],
B:[["greater public trust","更高的公众信任"],["fairer access to services","更公平地获得服务"],["better value for taxpayers' money","纳税人资金的更高价值"],["faster decisions in emergencies","紧急情况下决策更快"],["cleaner and safer streets","更干净、更安全的街道"],["more accountable local government","更负责任的地方政府"],["a stronger sense of civic duty","更强的公民责任感"]],
S:[["publish spending data online","在网上公布支出数据"],["simplify rules for small businesses","简化小企业规则"],["invest in public hospitals","投资公立医院"],["consult residents before major projects","在重大项目前征求居民意见"],["punish corruption consistently","始终如一地惩治腐败"],["improve training for civil servants","改善公务员培训"],["coordinate services between neighbouring cities","协调邻近城市之间的服务"]],
E:[["at local level","在地方层面"],["in rural districts","在农村地区"],["during emergencies","在紧急情况下"],["in rapidly growing cities","在快速增长的城市里"]],
Q:[["accountability","责任意识"],["transparency","透明度"],["patience","耐心"],["public spirit","公共精神"],["competence","能力"]],
P:[["public services","公共服务"],["government policy","政府政策"],["public spending","公共支出"],["tax revenue and spending","税收与支出"],["local authorities","地方当局"],["freedom of speech","言论自由"],["human rights","人权"],["law enforcement","执法"],["public opinion","公众舆论"],["social welfare programmes","社会福利项目"],["infrastructure projects","基础设施项目"],["election campaigns","竞选活动"],["political stability","政治稳定"],["civic duty","公民义务"],["bureaucratic procedures","官僚程序"],["public trust","公众信任"],["policy makers","政策制定者"],["state funding","国家资助"],["democratic values","民主价值观"],["freedom of the press","新闻自由"]],
X:[["s","I think local government should listen more to ordinary residents.","我认为地方政府应多听普通居民的意见。"],["s","Good public transport is one service I use almost every day.","良好的公共交通是我几乎每天都用的服务。"],["s","I would like clearer information about how taxes are spent.","我希望有更清楚的信息说明税款如何使用。"],["s","When roads are well maintained, daily life simply feels easier.","道路维护得好时，日常生活就是感觉更方便。"],["a","Transparency is a practical safeguard against corruption.","透明度是防止腐败的切实保障。"],["a","Public policy should be judged by outcomes, not intentions.","公共政策应以结果而非意图来评判。"],["a","Local knowledge can improve national policy if officials listen.","如果官员愿意倾听，地方知识能改善国家政策。"],["a","Trust in institutions grows when rules are applied consistently.","当规则被一贯执行时，对机构的信任就会增长。"]]},
media: {
A:[["journalists","记者"],["social media users","社交媒体用户"],["editors","编辑"],["viewers","观众"],["influencers","网红"],["news organisations","新闻机构"]],
I:[["the spread of false news","假新闻传播"],["pressure to publish stories quickly","快速发稿的压力"],["biased reporting on sensitive issues","敏感议题上的偏颇报道"],["too much advertising in online videos","网络视频中广告过多"],["declining trust in traditional media","传统媒体信任度下降"],["online abuse of journalists","记者遭受的网络辱骂"],["a lack of local news coverage","缺乏本地新闻报道"],["addictive short videos","令人上瘾的短视频"],["privacy risks from viral photos","走红照片带来的隐私风险"]],
B:[["better-informed citizens","消息更灵通的公民"],["greater accountability for public figures","对公众人物更多的监督"],["faster warnings during emergencies","紧急情况下更快的警报"],["a wider range of voices","更广泛的声音"],["stronger local communities","更强大的当地社区"],["more support for independent reporting","对独立报道更多的支持"],["a clearer understanding of complex issues","对复杂问题更清楚的理解"]],
S:[["check sources before publishing","发布前核查来源"],["label advertising clearly","清楚标注广告"],["support independent local newspapers","支持独立的本地报纸"],["teach media literacy in schools","把媒介素养带进学校"],["protect journalists from online abuse","保护记者免受网络辱骂"],["correct errors openly and quickly","公开、迅速地更正错误"],["give more space to ordinary voices","给普通人的声音更多空间"]],
E:[["online","在网上"],["in local communities","在当地社区"],["during elections","在选举期间"],["among teenagers","在青少年中"]],
Q:[["critical thinking","批判性思维"],["caution","谨慎"],["curiosity","好奇心"],["responsibility","责任感"],["empathy","同理心"]],
P:[["the mass media","大众传媒"],["social media platforms","社交媒体平台"],["breaking news","突发新闻"],["fake news","假新闻"],["press freedom","新闻自由"],["news coverage","新闻报道"],["biased reporting","偏颇报道"],["advertising campaigns","广告活动"],["go viral","迅速走红"],["keep up with the news","跟上新闻动态"],["reliable sources","可靠来源"],["online platforms","网络平台"],["shifting public opinion","不断变化的公众舆论"],["media literacy","媒介素养"],["the entertainment industry","娱乐业"],["broadcast live","直播"],["headlines","头条新闻"],["a target audience","目标受众"],["sensational stories","耸人听闻的报道"],["freedom of expression","表达自由"]],
X:[["s","I usually check two or three sources before I believe a story.","相信一则报道前，我通常会核查两三个来源。"],["s","Short videos are entertaining, but they rarely explain complex issues.","短视频很有趣，但很少能解释复杂问题。"],["s","I follow a few local accounts to know what is happening nearby.","我关注几个本地账号，了解附近发生的事。"],["s","To be honest, I sometimes spend too long scrolling at night.","说实话，我有时晚上刷手机刷太久。"],["a","A free press can expose problems that officials would rather hide.","自由的新闻界能揭露官员宁愿掩盖的问题。"],["a","Algorithms reward emotion more readily than careful reporting.","算法更容易奖励情绪，而非审慎的报道。"],["a","Local journalism matters a lot because national media rarely cover small towns.","本地新闻业很重要，因为全国媒体很少报道小城镇。"],["a","Media literacy is now a basic skill, not an optional extra.","媒介素养如今是基本技能，而非可有可无的附加项。"]]},
city: {
A:[["commuters","通勤者"],["residents","居民"],["cyclists","骑行者"],["shop owners","店主"],["tenants","租客"],["visitors","游客"]],
I:[["traffic congestion at rush hour","高峰时段交通拥堵"],["rising rents in city centres","市中心租金上涨"],["a lack of green spaces","缺乏绿地"],["noise from construction sites","建筑工地噪音"],["overcrowded buses and trains","拥挤的公交和火车"],["poor air quality near main roads","主干道附近空气质量差"],["a shortage of affordable housing","经济适用房短缺"],["unsafe crossings for pedestrians","行人过街不安全"],["heat trapped by concrete buildings","混凝土建筑困住的热量"]],
B:[["shorter commuting times","更短的通勤时间"],["cleaner air in residential areas","居民区更清洁的空气"],["safer streets for children","对儿童更安全的街道"],["more lively local shops","更活跃的本地商店"],["better access to jobs and services","工作和服务可及性的提升"],["quieter neighbourhoods","更安静的社区"],["greater pride in local areas","对本地地区更强的自豪感"]],
S:[["build more cycle lanes","修建更多自行车道"],["plant trees along main streets","沿主干道种树"],["improve bus services at night","改善夜间公交服务"],["convert empty offices into homes","把空置办公室改成住宅"],["widen pavements in shopping areas","拓宽购物区人行道"],["limit heavy traffic in residential streets","限制居民街道的重型交通"],["create small parks in dense neighbourhoods","为密集社区建小公园"]],
E:[["in city centres","在市中心"],["in suburbs","在郊区"],["at rush hour","在高峰时段"],["in older neighbourhoods","在老社区"]],
Q:[["patience","耐心"],["consideration for others","为他人着想"],["civic pride","城市自豪感"],["cooperation","合作"],["awareness of safety","安全意识"]],
P:[["affordable public transport","负担得起的公共交通"],["traffic congestion","交通拥堵"],["rush hour","高峰时段"],["the city centre","市中心"],["residential areas","居民区"],["urban green spaces","城市绿地"],["affordable housing","经济适用房"],["cycle lanes","自行车道"],["pedestrian crossings","人行横道"],["high-rise buildings","高层建筑"],["urban development","城市发展"],["noise pollution","噪音污染"],["the rising cost of living","不断上涨的生活成本"],["local amenities","本地便利设施"],["shopping districts","购物区"],["a sense of community","社区感"],["densely populated","人口稠密的"],["suburban life","郊区生活"],["inner-city areas","市中心区域"],["well-connected transport links","便利的交通连接"]],
X:[["s","I live close to a metro station, so commuting is quite easy.","我住得离地铁站近，所以通勤挺方便。"],["s","The best thing about my city is that everything is within reach.","我所在城市最好的地方是样样东西都触手可及。"],["s","I would love more parks where children can play safely.","我希望有更多孩子能安全玩耍的公园。"],["s","Rents in the centre have risen too fast for many young workers.","市中心的租金涨得太快，许多年轻工作者负担不起。"],["a","Dense cities can be efficient if transport is well planned.","如果交通规划得当，密集的城市可以很高效。"],["a","Housing policy shapes who gets to live near jobs and schools.","住房政策决定谁能住在工作和学校附近。"],["a","Street trees reduce heat as well as improving air quality.","行道树既能降温，也能改善空气质量。"],["a","A city works best when different ages can share public space.","当不同年龄的人能共享公共空间时，城市运转得最好。"]]},
crime: {
A:[["offenders","罪犯"],["police officers","警员"],["victims","受害者"],["local residents","当地居民"],["judges","法官"],["young people","年轻人"]],
I:[["rising street crime","街头犯罪上升"],["online fraud targeting elderly people","针对老年人的网络诈骗"],["a lack of police patrols at night","夜间缺乏警察巡逻"],["repeat offending by young people","年轻人重复犯罪"],["drug dealing near schools","学校附近贩毒"],["vandalism in public parks","公共公园里的破坏行为"],["fear of crime among elderly residents","老年居民的犯罪恐惧感"],["slow court processes","缓慢的法庭程序"],["poor lighting in quiet streets","安静街道照明不足"]],
B:[["safer streets at night","夜间更安全的街道"],["greater trust in the police","对警察更高的信任"],["fewer repeat offences","更少的重复犯罪"],["better support for victims","对受害者更好的支持"],["calmer neighbourhoods","更安宁的社区"],["more confidence among shop owners","店主更强的信心"],["a fairer justice system","更公平的司法系统"]],
S:[["increase police patrols in high-risk areas","增加高风险地区的警察巡逻"],["improve street lighting in quiet areas","改善安静地区的街道照明"],["teach young people about online fraud","教年轻人认识网络诈骗"],["support victims after a crime","为犯罪受害者提供事后支持"],["offer training and jobs to former offenders","为前罪犯提供培训和工作"],["speed up court processes","加快法庭程序"],["work with schools to prevent gang recruitment","与学校合作防止帮派招募"]],
E:[["in city centres","在市中心"],["at night","在夜间"],["in quiet neighbourhoods","在安静的社区"],["online","在网上"]],
Q:[["responsibility","责任感"],["empathy","同理心"],["self-control","自制力"],["patience","耐心"],["respect for the law","对法律的尊重"]],
P:[["the crime rate","犯罪率"],["effective law enforcement","有效的执法"],["police patrols","警察巡逻"],["street crime","街头犯罪"],["online fraud","网络诈骗"],["a criminal record","犯罪记录"],["prison sentences","监禁刑罚"],["community service","社区服务"],["victim support","受害者支持"],["juvenile crime","青少年犯罪"],["break the law","违法"],["commit a crime","犯罪"],["deter criminals","震慑罪犯"],["public safety","公共安全"],["a fair trial","公平审判"],["repeat offenders","累犯"],["a neighbourhood watch","社区守望"],["security cameras","监控摄像头"],["violent crime","暴力犯罪"],["petty crime","轻微犯罪"]],
X:[["s","I feel safer when streets are well lit and fairly busy.","街道照明好、人也比较多时，我感觉更安全。"],["s","Older people in my area worry most about online scams.","我家附近的老人最担心网络诈骗。"],["s","I think prevention is better than simply building more prisons.","我认为预防比单纯建更多监狱更好。"],["s","A visible police presence can reassure local shop owners.","看得见的警察身影能让本地店主安心。"],["a","Punishment alone rarely addresses the causes of crime.","仅靠惩罚很少能解决犯罪的根源。"],["a","Victims need practical support as well as a fair trial.","受害者既需要公平审判，也需要实际支持。"],["a","Better lighting is a simple measure with measurable effects.","改善照明是一项简单但效果可衡量的措施。"],["a","Rehabilitation reduces reoffending when it includes real job skills.","当改造包含真实的工作技能时，它能减少再犯。"]]},
globalization: {
A:[["multinational companies","跨国公司"],["migrant workers","外来务工人员"],["local producers","本地生产者"],["consumers","消费者"],["international students","国际学生"],["translators","译者"]],
I:[["job losses when factories move abroad","工厂迁往海外导致的失业"],["pressure on local languages","本地语言面临的压力"],["dependence on imported food","过度依赖进口食品"],["cultural homogenisation","文化同质化"],["long supply chains for basic goods","基本商品供应链过长"],["exploitation of workers in poor countries","贫穷国家工人受剥削"],["the rapid spread of diseases across borders","疾病跨境快速传播"],["unequal gains from global trade","全球贸易收益不均"],["carbon emissions from international shipping","国际航运的碳排放"]],
B:[["cheaper goods for consumers","消费者更便宜的商品"],["wider markets for local producers","本地生产者更广阔的市场"],["greater cultural exchange","更多的文化交流"],["faster sharing of medical knowledge","医学知识更快的分享"],["more choices for students","学生更多的选择"],["stronger cooperation on climate change","在气候变化上更强的合作"],["new ideas in business and design","商业和设计中的新想法"]],
S:[["protect workers' rights in supply chains","保护供应链中工人的权利"],["support local languages in schools","为本地语言提供校园支持"],["diversify sources of food and energy","使食品和能源来源多元化"],["share medical research across borders","跨境分享医学研究"],["tax multinational companies fairly","公平地向跨国公司征税"],["help small firms sell products abroad","帮助小企业把产品卖到国外"],["cooperate on climate policy across borders","跨境合作制定气候政策"]],
E:[["in developing countries","在发展中国家"],["in global cities","在全球城市"],["across borders","在跨境层面"],["in small island nations","在小岛国"]],
Q:[["openness","开放态度"],["adaptability","适应能力"],["respect for other cultures","对其他文化的尊重"],["language skills","语言技能"],["long-term thinking","长远思维"]],
P:[["global trade","全球贸易"],["multinational companies","跨国公司"],["cross-cultural exchange","跨文化交流"],["supply chains","供应链"],["imported goods","进口商品"],["local industries","本地产业"],["international cooperation","国际合作"],["cultural diversity worldwide","全球文化多样性"],["global markets","全球市场"],["foreign investment","外国投资"],["language barriers","语言障碍"],["global warming","全球变暖"],["cross-border travel","跨境旅行"],["a global village","地球村"],["economic integration","经济一体化"],["labour migration","劳动力迁移"],["global brands","全球品牌"],["trade agreements","贸易协定"],["cultural homogenisation","文化同质化"],["worldwide cooperation","全球合作"]],
X:[["s","I enjoy eating food from many countries without leaving my city.","不离开我所在的城市，我就能享用许多国家的食物。"],["s","Working with people abroad has improved my English a lot.","与国外的人共事让我的英语进步了很多。"],["s","I worry when local shops disappear and global chains take over.","本地商店消失、全球连锁取而代之时，我会担心。"],["s","Studying abroad would give me a wider view of the world.","出国留学能让我对世界有更广阔的看法。"],["a","Global trade creates wealth, but its gains are unevenly shared.","全球贸易创造财富，但其收益分配不均。"],["a","Supply chains are efficient until a crisis exposes their fragility.","供应链是高效的，直到危机暴露其脆弱性。"],["a","Cultural exchange works best when it is not one-way.","当文化交流不是单向的时，效果最好。"],["a","Climate change is a global problem that no country can solve alone.","气候变化是任何国家都无法独自解决的全球问题。"]]},
daily: {
A:[["busy parents","忙碌的家长"],["commuters","通勤者"],["elderly neighbours","年长的邻居"],["young families","年轻家庭"],["shift workers","轮班工人"],["students living away from home","离家求学的学生"]],
I:[["rising food prices","不断上涨的食品价格"],["a lack of free time","缺乏空闲时间"],["noise from neighbours late at night","深夜邻居的噪音"],["long queues for everyday services","日常服务排长队"],["the cost of heating homes in winter","冬季取暖费用"],["unreliable deliveries","不可靠的快递配送"],["clutter in small flats","小公寓里的杂乱"],["too many household chores","过多的家务"],["poor sleep because of late-night phone use","因深夜用手机而睡眠不足"]],
B:[["more time with family","更多与家人相处的时间"],["lower household bills","更低的家庭开支"],["a calmer morning routine","更从容的晨间安排"],["healthier home-cooked meals","更健康的家常饭菜"],["a tidier and safer home","更整洁安全的家"],["better sleep at night","夜间更好的睡眠"],["less stress in daily life","日常生活中更少的压力"]],
S:[["plan meals for the week ahead","提前规划一周的餐食"],["share household chores more fairly","更公平地分担家务"],["keep phones out of the bedroom at night","夜间把手机放在卧室外"],["buy seasonal food from local markets","在本地市场买时令食物"],["repair household items instead of replacing them","修理家用品而不是直接换新"],["set aside an hour a day for family time","每天留出一小时家庭时间"],["make homes warmer with better insulation","用更好的保温让家里更暖和"]],
E:[["at home","在家里"],["in busy households","在忙碌的家庭里"],["during the working week","在工作日里"],["in small flats","在小公寓里"]],
Q:[["patience","耐心"],["organisation","条理性"],["a sense of humour","幽默感"],["self-discipline","自律"],["kindness","善意"]],
P:[["daily routine","日常作息"],["household chores","家务活"],["a good night's sleep","一夜好眠"],["home-cooked meals","家常饭菜"],["the weekly food budget","日常生��成本"],["weekly shopping","每周采购"],["tidy up the flat","整理公寓"],["wake up early","早起"],["a balanced breakfast","均衡的早餐"],["do the laundry","洗衣服"],["pay the bills","支付账单"],["a quiet neighbourhood","安静的社区"],["fresh groceries","新鲜食材"],["spend time with family","与家人共度时光"],["a comfortable home","舒适的家"],["morning exercise","晨间锻炼"],["save money on food","在食物上省钱"],["a busy schedule","忙碌的日程"],["relax after work","下班后放松"],["keep in touch with neighbours","与邻居保持联系"]],
X:[["s","I usually cook a simple dinner and go for a walk after work.","我通常做一顿简单的晚餐，下班后去散步。"],["s","My morning routine is much calmer when I prepare things the night before.","前一晚把东西准备好时，我的晨间安排从容得多。"],["s","I try to keep my flat tidy, but it is not always easy.","我尽量保持公寓整洁，但并不总是容易。"],["s","Shopping at the local market on Saturdays has become a habit.","周六去本地市场买菜已经成了习惯。"],["a","Small daily habits often shape long-term health more than occasional efforts.","日常小习惯对长期健康的影响常大于偶尔的努力。"],["a","The rising cost of living affects everyday choices in most households.","生活成本上涨影响大多数家庭的日常选择。"],["a","Shared chores can reduce tension within families.","分担家务能减少家庭内部的紧张。"],["a","Adequate sleep is essential for memory, mood and safety.","充足睡眠对记忆、情绪和安全至关重要。"]]},
emotion: {
A:[["teenagers","青少年"],["new parents","新手父母"],["office workers","办公室职员"],["elderly people living alone","独居老人"],["students before exams","考试前的学生"],["people who have lost a job","失业的人"]],
I:[["loneliness in big cities","大城市中的孤独感"],["pressure to appear happy online","在网上显得快乐的压力"],["fear of failure at school","在学校害怕失败"],["anger caused by traffic and delays","交通和延误引起的愤怒"],["grief after losing a loved one","失去亲人后的悲伤"],["anxiety about money","对金钱的焦虑"],["low self-confidence among teenagers","青少年自信心低"],["stress from constant notifications","不断通知带来的压力"],["difficulty expressing feelings openly","难以公开表达感受"]],
B:[["greater emotional resilience","更强的情绪韧性"],["closer relationships with friends","与朋友更亲密的关系"],["better concentration at work","工作中更好的专注力"],["a more positive outlook on life","更积极的人生观"],["less conflict at home","家里更少的冲突"],["stronger self-confidence","更强的自信心"],["a calmer response to setbacks","面对挫折更平静的反应"]],
S:[["talk openly about feelings with trusted people","与信任的人公开谈论感受"],["teach emotional skills at school","在学校教授情绪技能"],["take regular breaks from social media","定期远离社交媒体休息"],["seek professional help early","及早寻求专业帮助"],["spend more time outdoors with friends","多和朋友在户外相处"],["keep a simple daily journal","写简单的日常日记"],["learn to pause before reacting in anger","学会在愤怒反应前先停顿"]],
E:[["in everyday life","在日常生活中"],["at school","在学校里"],["within families","在家庭内部"],["on social media","在社交媒体上"]],
Q:[["empathy","同理心"],["patience","耐心"],["honesty","坦诚"],["self-awareness","自我觉察"],["a sense of humour","幽默感"]],
P:[["feel anxious about the future","对未来感到焦虑"],["a sense of pride","自豪感"],["burst into tears","突然哭起来"],["keep calm under pressure","在压力下保持冷静"],["a close friendship","亲密的友谊"],["feel lonely at times","有时感到孤独"],["express your feelings","表达你的感受"],["a positive attitude","积极的态度"],["lose your temper","发脾气"],["feel grateful for support","感激他人的支持"],["emotional support","情感支持"],["a stressful situation","有压力的情形"],["feel confident in public","在公众场合感到自信"],["a happy childhood memory","快乐的童年记忆"],["worry about money","为钱发愁"],["a sense of relief","如释重负的感觉"],["feel proud of progress","为进步感到自豪"],["deal with disappointment","应对失望"],["a warm welcome","热情的欢迎"],["feel at ease with others","与他人相处自在"]],
X:[["s","I feel nervous before presentations, but practice helps a lot.","演讲前我会紧张，但练习很有帮助。"],["s","Talking to a close friend usually lifts my mood.","和亲密朋友聊天通常能让我心情好起来。"],["s","I was proud of myself when I finished my first long run.","完成第一次长跑时，我为自己感到自豪。"],["s","Music helps me relax when I feel stressed after work.","下班后感到压力时，音乐能帮我放松。"],["a","Emotional well-being affects learning, work and physical health.","情绪健康影响学习、工作和身体健康。"],["a","Loneliness can affect people of any age, not only the elderly.","孤独能影响任何年龄的人，不只是老人。"],["a","Learning to name feelings can make them easier to manage.","学会说出感受能让情绪更容易管理。"],["a","Social support is a strong protection against stress.","社会支持是对抗压力的有力保护。"]]},
science: {
A:[["researchers","研究人员"],["university students","大学生"],["laboratory technicians","实验室技术员"],["science teachers","科学教师"],["medical scientists","医学科学家"],["young inventors","年轻发明家"]],
I:[["a shortage of funding for basic research","基础研究经费短缺"],["misinformation about vaccines","关于疫苗的错误信息"],["the high cost of laboratory equipment","实验室设备费用高昂"],["pressure to publish results quickly","快速发表结果的压力"],["a lack of women in engineering","工程领域女性不足"],["difficulty repeating published experiments","难以重复已发表的实验"],["public distrust of new technology","公众对新技术的不信任"],["ethical questions about gene editing","基因编辑的伦理问题"],["limited access to scientific journals","获取科学期刊的机会有限"]],
B:[["more reliable medical treatments","更可靠的医疗方法"],["a better understanding of climate change","对气候变化更好的理解"],["new materials for clean energy","用于清洁能源的新材料"],["greater public trust in evidence","公众对证据更大的信任"],["more young people choosing science careers","更多年轻人选择科学职业"],["faster progress in disease prevention","疾病预防更快的进展"],["safer food and water supplies","更安全的食物和水供应"]],
S:[["fund long-term research properly","为长期研究提供充足经费"],["teach scientific thinking at school","在学校教授科学思维"],["share research data openly","公开分享研究数据"],["support women in science and engineering","支持女性从事科学和工程"],["check experimental results independently","独立核查实验结果"],["explain science in plain language","用通俗语言解释科学"],["set clear ethical rules for new technology","为新技术制定明确的伦理规则"]],
E:[["in universities","在大学里"],["in laboratories","在实验室里"],["in public debate","在公共讨论中"],["in developing countries","在发展中国家"]],
Q:[["curiosity","好奇心"],["careful observation","细致观察"],["honesty about uncertainty","对不确定性的坦诚"],["patience","耐心"],["logical thinking","逻辑思维"]],
P:[["scientific evidence","科学证据"],["a controlled experiment","对照实验"],["collect reliable data","收集可靠数据"],["test a hypothesis","检验假设"],["publish research findings","发表研究成果"],["a breakthrough in medicine","医学上的突破"],["peer review","同行评审"],["climate models","气候模型"],["genetic research","基因研究"],["laboratory safety","实验室安全"],["a research grant","研究经费"],["scientific method","科学方法"],["analyse the results","分析结果"],["a theory of evolution","进化论"],["space exploration","太空探索"],["artificial intelligence in research","研究中的人工智能"],["renewable energy research","可再生能源研究"],["a vaccine trial","疫苗试验"],["measure temperature accurately","准确测量温度"],["draw a conclusion from data","从数据得出结论"]],
X:[["s","I enjoy science programmes that explain everyday phenomena clearly.","我喜欢把日常现象解释清楚的科学节目。"],["s","At school, simple experiments made physics much easier to understand.","在学校，简单实验让物理更容易理解。"],["s","I check who funded a study before I trust its headline.","在相信一项研究的标题前，我会查看谁资助了它。"],["s","A telescope would be the first thing I would buy for my child.","望远镜会是我给孩子买的第一样东西。"],["a","Good science depends on evidence that others can check.","好的科学依赖他人可以核查的证据。"],["a","Basic research often leads to applications decades later.","基础研究常在几十年后带来应用。"],["a","Uncertainty is a normal part of scientific knowledge.","不确定性是科学知识的正常组成部分。"],["a","Public funding shapes which questions researchers can ask.","公共经费决定研究人员能提出哪些问题。"]]},
thinking: {
A:[["students","学生"],["managers","管理者"],["judges","法官"],["journalists","记者"],["designers","设计师"],["parents","家长"]],
I:[["jumping to conclusions too quickly","过快下结论"],["bias in news reporting","新闻报道中的偏见"],["too much information to process","信息过多难以处理"],["pressure to decide immediately","立即做决定的压力"],["confusing correlation with cause","把相关性与因果混淆"],["relying on first impressions","依赖第一印象"],["a lack of time to reflect","缺乏反思时间"],["misleading statistics in adverts","广告中误导性的统计"],["difficulty changing an opinion","难以改变观点"]],
B:[["better decisions at work","工作中更好的决策"],["fewer costly mistakes","更少代价高昂的错误"],["clearer arguments in essays","文章中更清楚的论证"],["greater tolerance of other views","对其他观点更大的包容"],["more creative solutions to problems","更有创造力的问题解决方案"],["stronger reading comprehension","更强的阅读理解"],["more honest public debate","更诚实的公共讨论"]],
S:[["check sources before sharing claims","分享说法前核查来源"],["consider the opposite point of view","考虑相反的观点"],["separate facts from opinions","把事实与观点分开"],["ask what evidence would change your mind","问什么证据会改变你的想法"],["take time before major decisions","在重大决定前留出时间"],["teach logic and statistics at school","在学校教授逻辑和统计"],["listen carefully before responding","回应前仔细倾听"]],
E:[["at work","在工作中"],["in the classroom","在课堂上"],["in public debate","在公共讨论中"],["in everyday decisions","在日常决定中"]],
Q:[["critical thinking","批判性思维"],["curiosity","好奇心"],["intellectual honesty","智识诚实"],["patience","耐心"],["an open mind","开放的心态"]],
P:[["think critically about claims","批判性地思考说法"],["weigh up the evidence","权衡证据"],["draw a logical conclusion","得出合乎逻辑的结论"],["consider both sides","考虑双方"],["a reasoned argument","有理有据的论证"],["question your assumptions","质疑自己的假设"],["solve problems creatively","创造性地解决问题"],["make a decision carefully","谨慎做决定"],["a clear line of reasoning","清楚的推理线索"],["avoid hasty conclusions","避免仓促结论"],["compare different viewpoints","比较不同观点"],["identify the main cause","找出主要原因"],["a convincing example","有说服力的例子"],["think outside the box","跳出固有思维"],["learn from mistakes","从错误中学习"],["a well-supported opinion","有充分支持的观点"],["analyse an argument","分析一个论证"],["keep an open mind","保持开放心态"],["plan ahead carefully","仔细提前规划"],["reflect on experience","反思经历"]],
X:[["s","I try to sleep on a big decision before I make it.","做重大决定前，我尽量先睡一觉再想。"],["s","Reading two newspapers helps me see different points of view.","读两份报纸能帮我看到不同观点。"],["s","I changed my mind after I looked at the evidence more carefully.","更仔细地看证据后，我改变了想法。"],["s","Making a list of pros and cons usually clears my head.","列出利弊通常能让我的思路清晰起来。"],["a","Critical thinking is a skill that can be taught and practised.","批判性思维是可以教授和练习的技能。"],["a","Correlation alone does not prove that one thing causes another.","仅有相关性不能证明一件事导致另一件事。"],["a","Good decisions require both evidence and clear values.","好的决策既需要证据，也需要清楚的价值观。"],["a","Bias affects experts as well as beginners.","偏见既影响专家，也影响初学者。"]]},
work: {
A:[["office workers","办公室职员"],["small business owners","小企业主"],["nurses","护士"],["factory workers","工厂工人"],["freelancers","自由职业者"],["young graduates","年轻毕业生"]],
I:[["long working hours","工作时间过长"],["low pay in service jobs","服务业工资低"],["a shortage of skilled workers","技术工人短缺"],["pressure to answer messages at night","夜间回复消息的压力"],["unsafe conditions in some factories","一些工厂条件不安全"],["difficulty finding a first job","难以找到第一份工作"],["age discrimination in hiring","招聘中的年龄歧视"],["commuting for two hours a day","每天通勤两小时"],["a lack of training at work","工作中缺乏培训"]],
B:[["higher productivity at work","工作中更高的生产率"],["better job satisfaction","更高的工作满意度"],["more time for family life","更多家庭生活时间"],["safer workplaces for everyone","对所有人更安全的工作场所"],["stronger skills for future jobs","为未来工作更强的技能"],["lower staff turnover","更低的员工流动率"],["fairer pay for essential work","为必要工作更公平的薪酬"]],
S:[["limit working hours by law","依法限制工作时间"],["provide regular training for staff","为员工提供定期培训"],["allow flexible working where possible","在可能时允许灵活工作"],["raise the minimum wage gradually","逐步提高最低工资"],["improve safety checks in factories","加强工厂安全检查"],["support apprenticeships for young people","支持年轻人的学徒制"],["protect workers from unfair dismissal","保护工人免受不公平解雇"]],
E:[["in offices","在办公室里"],["in factories","在工厂里"],["in small businesses","在小企业里"],["in the public sector","在公共部门"]],
Q:[["teamwork","团队合作"],["reliability","可靠性"],["communication skills","沟通技能"],["adaptability","适应能力"],["a sense of responsibility","责任感"]],
P:[["a full-time job","全职工作"],["work experience","工作经验"],["a job interview","工作面试"],["meet a deadline","赶上截止日期"],["a supportive manager","支持下属的经理"],["career development","职业发展"],["work from home","在家工作"],["a monthly salary","月薪"],["job satisfaction","工作满意度"],["a skilled worker","技术工人"],["apply for a promotion","申请晋升"],["a demanding workload","沉重的工作负担"],["team meetings every week","每周的团队会议"],["a secure contract","稳定的合同"],["learn new skills at work","在工作中学习新技能"],["a part-time position","兼职职位"],["retire at sixty","六十岁退休"],["a challenging project","有挑战性的项目"],["balance work and family","平衡工作与家庭"],["a growing company","成长中的公司"]],
X:[["s","I prefer a job with regular hours and a supportive team.","我更喜欢时间规律、团队支持的工作。"],["s","Working from home saves me two hours of commuting a day.","在家工作每天为我省下两小时通勤。"],["s","My first job taught me how to deal with difficult customers.","我的第一份工作教会我如何应对难缠的顾客。"],["s","I would rather have interesting work than a slightly higher salary.","比起略高的工资，我更愿意做有趣的工作。"],["a","Job quality matters as much as the number of jobs created.","工作质量与创造的岗位数量同样重要。"],["a","Training at work benefits both employees and employers.","工作培训对员工和雇主都有益。"],["a","Long hours do not always mean higher productivity.","工作时间长并不总是意味着生产率更高。"],["a","Fair pay helps essential services keep experienced staff.","公平薪酬有助于必要服务留住有经验的员工。"]]},
};


// ---------- slot compatibility ----------
// Frame generation used to combine any actor/issue/solution/context within a
// topic, producing semantic mismatches (e.g. fishers benefiting from planting
// city trees). COMPAT[topic] = { AI, SI, AS, AE, IE }: maps from a slot index
// to the indices of the other slot it can plausibly combine with. Indices
// follow the slot order in T above. A combination is accepted only if every
// constrained pair present in the frame is compatible.
const COMPAT = {
education: { // A students teachers parents school-leavers applicants adult-learners
  AI: {0:[0,1,2,3,4,5,6,7,8],1:[2,3,5,6,7,8],2:[0,1,2,4,6,7,8],3:[0,1,4,8],4:[0,1,4,7],5:[0,1,5,7,8]},
  SI: {0:[3,5],1:[2,4,6],2:[0,1,7],3:[1,7],4:[8],5:[0,1,4],6:[2,4]},
  AS: {0:[0,1,2,3,4,5,6],1:[0,1,3,6],2:[1,2,5,6],3:[2,5],4:[2,5],5:[2,3,4,5]},
  AE: {0:[0,1,2],1:[0,1,2],2:[0,1],3:[0,1],4:[1],5:[0,1,3]},
  IE: {0:[0,1],1:[0,1],2:[2],3:[0,1],4:[2],5:[0,1,2],6:[2],7:[0],8:[2,3]} },
environment: { // A farmers residents conservationists factory-owners fishers tourists
  AI: {0:[1,3,4,5,6,7,8],1:[0,2,4,7,8],2:[1,2,3,6],3:[0,7],4:[1,2,3,5],5:[0,2,3,4]},
  SI: {0:[0,1,3,4,8],1:[0,7],2:[2],3:[2,3,6],4:[0,1,4,7],5:[0,7,8],6:[2]},
  AS: {0:[0,2,3,4,5,6],1:[0,1,2,5,6],2:[0,2,3,6],3:[1,4],4:[3,6],5:[1,5,6]},
  AE: {0:[0,3],1:[1],2:[0,1,3],3:[1,3],4:[0],5:[0,1]},
  IE: {0:[1,2],1:[0,1],2:[0,1],3:[0,3],4:[1,2],5:[0],6:[0,3],7:[1],8:[0,1]} },
technology: { // A smartphone-users developers elderly-users remote-workers shoppers analysts
  AI: {0:[0,1,3,4,5,6],1:[0,3,7],2:[3,5,6,8],3:[0,2,3,6],4:[0,4,5,6],5:[0,3,7]},
  SI: {0:[8,3],1:[0,7],2:[4],3:[3],4:[8,5],5:[1],6:[2]},
  AS: {0:[1,2,5],1:[1,3],2:[0,4,5],3:[1,3],4:[1,2],5:[1,3]},
  AE: {0:[1,2,3],1:[1,2],2:[1,2],3:[1,2],4:[1,2],5:[1,2]},
  IE: {0:[1,2,3],1:[2,3],2:[1,2],3:[0,1,2],4:[1,2,3],5:[1,2],6:[1,2],7:[1],8:[1,2]} },
health: { // A patients doctors nurses elderly teenagers office-workers
  AI: {0:[2,5,7,8],1:[1,2,5,6],2:[1,2,5,6],3:[0,2,4,6,8],4:[0,1,3,4,7],5:[0,1,3,4,6]},
  SI: {0:[0,3,4],1:[4,7],2:[0,3],3:[2,5],4:[1,7],5:[3,8],6:[4]},
  AS: {0:[1,2,3,4,5,6],1:[3,4],2:[3,4],3:[0,1,2,5],4:[0,4,6],5:[0,4,6]},
  AE: {0:[0,1,2,3],1:[1,2],2:[1,2],3:[0,1,3],4:[1,2],5:[1,2]},
  IE: {0:[1,2],1:[1,2],2:[1,2],3:[1,2],4:[1,2],5:[1,2],6:[2],7:[1,2],8:[1,2]} },
society: { // A elderly couples volunteers neighbours single-parents community-workers
  AI: {0:[0,1,5,6,8],1:[1,2,3,5],2:[0,1,5,7],3:[1,5,6,8],4:[1,3,4,5],5:[0,1,5,7]},
  SI: {0:[0],1:[5],2:[0,8],3:[3,7],4:[1],5:[3,4],6:[0,6,8]},
  AS: {0:[0,4,6],1:[1,4],2:[2,6],3:[2,6],4:[1,4],5:[0,1,2,6]},
  AE: {0:[0,1,2],1:[0,1],2:[0,1],3:[0,1],4:[0,1],5:[0,1]},
  IE: {0:[0,1,2],1:[1],2:[3],3:[0,1,3],4:[0,1],5:[0,1],6:[3],7:[0,1],8:[0,1]} },
economy: { // A small-business workers consumers investors farmers exporters
  AI: {0:[0,2,4,6,7],1:[0,1,2,5,7,8],2:[0,4,7],3:[2,6],4:[0,3,6],5:[3,6]},
  SI: {0:[4,7],1:[1,2,8],2:[3,8],3:[4],4:[3,6],5:[7],6:[6]},
  AS: {0:[0,2,3,6],1:[1,5],2:[0,3,5],3:[0,3],4:[0,2,4,6],5:[0,2,3,4,6]},
  AE: {0:[0,2,3],1:[0,2,3],2:[0,2,3],3:[0,2],4:[0,3],5:[2]},
  IE: {0:[0,1,2,3],1:[0,1,2,3],2:[0,2,3],3:[0,3],4:[2,3],5:[0,1,3],6:[2],7:[0,1,3],8:[0,2,3]} },
culture: { // A artists museum-visitors craftspeople performers tourists young-creators
  AI: {0:[0,3,6,7],1:[4,8],2:[0,1,2,3,6],3:[3,6,7],4:[2,4,5,8],5:[1,3,6,7]},
  SI: {0:[0,1,3,5],1:[0,1],2:[5],3:[3,6],4:[1],5:[2],6:[3]},
  AS: {0:[0,3,5],1:[0,6],2:[1,5],3:[0,3,5],4:[0,5,6],5:[0,3,5]},
  AE: {0:[0,1,2],1:[0,1],2:[0,2],3:[0,1],4:[0,1],5:[0,1]},
  IE: {0:[0,2],1:[0,1,2],2:[0,1],3:[0,1],4:[0,1],5:[0,1],6:[0,1],7:[1],8:[0]} },
government: { // A voters civil-servants officials taxpayers ministers citizens
  AI: {0:[0,2,6],1:[0,1,2,7],2:[0,1,2,8],3:[0,2,3,4,5,8],4:[1,2,3,4,6,8],5:[0,2,3,5,6,8]},
  SI: {0:[0,2],1:[7],2:[3],3:[6,8],4:[0],5:[1,7],6:[5,8]},
  AS: {0:[0,3,4],1:[0,1,5],2:[0,1,5,6],3:[0,1,2,3],4:[0,1,2,3,4,5,6],5:[0,1,2,3,4,6]},
  AE: {0:[0,1,2,3],1:[0,1,3],2:[0,1,3],3:[0,1,3],4:[0,1,3],5:[0,1,2,3]},
  IE: {0:[0,1,3],1:[0,1,3],2:[0,1,3],3:[0,1,3],4:[0,1,3],5:[0,1,3],6:[0,1,3],7:[0,1,3],8:[0,1,3]} },
media: { // A journalists social-media-users editors viewers influencers news-orgs
  AI: {0:[0,1,2,5,6],1:[0,3,4,7,8],2:[0,1,2,6],3:[0,3,4,7,8],4:[0,5,7,8],5:[0,1,2,6]},
  SI: {0:[0,1,2],1:[3],2:[6],3:[0,4],4:[5],5:[0,2],6:[6]},
  AS: {0:[0,2,4,5,6],1:[3,6],2:[0,2,4,5,6],3:[3,6],4:[3,6],5:[0,2,4,5,6]},
  AE: {0:[0,1,2],1:[0,1,3],2:[0,1,2],3:[0,1,3],4:[0,1,3],5:[0,1,2]},
  IE: {0:[0,1,2,3],1:[0,1,2],2:[0,1,2],3:[0,1,3],4:[0,3],5:[0,1,2],6:[1],7:[0,3],8:[0,1,3]} },
city: { // A commuters residents cyclists shop-owners tenants visitors
  AI: {0:[0,3,4,5],1:[1,2,3,5,6,8],2:[0,5,7],3:[0,1,3,5],4:[1,6],5:[0,2,3,5]},
  SI: {0:[0,7],1:[2,8],2:[0,4],3:[6],4:[7],5:[0,3,5],6:[2,8]},
  AS: {0:[0,2,5],1:[0,1,2,3,4,5,6],2:[0,2,4,5],3:[2,3,5,6],4:[3,5],5:[0,1,2,5,6]},
  AE: {0:[0,1,2,3],1:[0,1,3],2:[0,1,2],3:[0,1,3],4:[0,1,3],5:[0,1,2]},
  IE: {0:[0,2],1:[0],2:[0,1,3],3:[0,3],4:[0,2],5:[0],6:[0,1],7:[0,1,3],8:[0,1]} },
crime: { // A offenders police victims residents judges young-people
  AI: {0:[3,7],1:[0,1,2,3,4,5,7],2:[0,1,6],3:[0,1,2,5,6,8],4:[7],5:[1,3,4]},
  SI: {0:[0,2],1:[6,8],2:[1],3:[6],4:[3],5:[7],6:[3,4]},
  AS: {0:[4,5],1:[0,1,2,5,6],2:[0,1,3,5],3:[0,1,2,3,4,5,6],4:[0,1,3,5,6],5:[1,2,4,6]},
  AE: {0:[0,1,2,3],1:[0,1,2,3],2:[0,1,2,3],3:[0,1,2,3],4:[0,1,2,3],5:[0,1,2,3]},
  IE: {0:[0,1,2],1:[3],2:[0,1,2],3:[0,1,2],4:[0,1,2],5:[0,1,2],6:[0,1,2],7:[0,1,2],8:[0,1,2]} },
globalization: { // A multinationals migrant-workers local-producers consumers students translators
  AI: {0:[0,4,7],1:[0,4,6],2:[0,2,3,7],3:[1,2,3,5],4:[1,5],5:[1]},
  SI: {0:[4],1:[1],2:[2,3],3:[6],4:[7],5:[0,7],6:[8]},
  AS: {0:[0,4,6],1:[0,1,2,3],2:[0,2,3,5,6],3:[0,1,2,3,4,5],4:[0,1,2,4,5],5:[0,1,2,5]},
  AE: {0:[0,1,2,3],1:[0,1,2,3],2:[0,1,2,3],3:[0,1,2,3],4:[0,1,2,3],5:[0,1,2,3]},
  IE: {0:[0,1,2,3],1:[0,1,2,3],2:[0,1,2,3],3:[0,1,2,3],4:[0,1,2,3],5:[0,1,2,3],6:[0,1,2,3],7:[0,1,2,3],8:[0,1,2,3]} },
};
function slotsCompatible(topic, slots) {
  const c = COMPAT[topic];
  if (!c) return true;
  const idx = (k) => (slots[k] ? T[topic][k].indexOf(slots[k]) : -1);
  const ok = (map, a, b) => a < 0 || b < 0 || !map[a] || map[a].includes(b);
  return ok(c.AI, idx('A'), idx('I')) && ok(c.SI, idx('S'), idx('I'))
    && ok(c.AS, idx('A'), idx('S')) && ok(c.AE, idx('A'), idx('E'))
    && ok(c.IE, idx('I'), idx('E'));
}

// Sentence frames: [enTemplate, zhTemplate]; placeholders {A}{I}{B}{S}{E}{Q}
// are replaced by the topic slot's en (in en) / zh (in zh) respectively.
const SPEAKING = [
["I worry about {I} more than I used to, especially {E}.","我比以前更担心{I}，尤其{E}。"],
["In my experience, {A} often have to deal with {I}.","以我的经验，{A}常常不得不应对{I}。"],
["What concerns me most is {I}, particularly {E}.","我最担心的是{I}，尤其{E}。"],
["I think {A} would benefit a lot if we could {S}.","我认为如果我们能{S}，{A}会受益很多。"],
["One practical step would be to {S}.","一个实际的步骤是{S}。"],
["If I had to choose, I would rather {S} than ignore {I}.","如果必须选，我宁愿{S}，也不忽视{I}。"],
["A good job has been done in some places, but concern about {I} remains, especially {E}.","一些地方已经做得不错，但对{I}的担忧仍然存在，尤其{E}。"],
["The last time I considered this, {I} seemed less serious than now.","上次我考虑这个问题时，{I}似乎没有现在这么严重。"],
["Next time I discuss this topic, I will mention {I} as an example.","下次讨论这个话题时，我会把{I}作为例子提及。"],
["Would you say {A} are better off than they were ten years ago?","你会说{A}比十年前过得更好吗？"],
["Did you know how strongly {I} can affect {A} in many countries?","你知道{I}在许多国家对{A}的影响有多大吗？"],
["I used to underestimate {I}, but I have changed my mind.","我过去低估了{I}，但我改变了想法。"],
["{A} have to make difficult choices when they face {I}.","面对{I}时，{A}不得不做出艰难选择。"],
["To be fair, concern about {I} is not the only challenge facing {A}.","公平地说，对{I}的担忧不是{A}面临的唯一挑战。"],
["What I like about recent changes is that they can bring {B}.","我喜欢近期变化的一点是，它们能带来{B}。"],
["I would love to see {B} in my own community.","我很希望在自己社区看到{B}。"],
["In the long run, efforts to {S} should pay off.","从长远看，为{S}所做的努力应该会有回报。"],
["It is not easy to {S}, but it is worth trying.","{S}并不容易，但值得尝试。"],
["One reason I support this idea is that it can lead to {B}.","我支持这个想法的一个原因是，它能带来{B}。"],
["Another point is that {A} need {Q} when they deal with {I}.","另一点是，{A}应对{I}时需要{Q}。"],
["Personally, I value {Q} far more than quick results in the short term.","就我个人而言，我看重{Q}远胜于短期快速结果。"],
["I have noticed that {A} talk about {I} much more often these days.","我注意到{A}如今谈论{I}的次数多得多。"],
["{A} {E} now have more choice than before, but also more pressure.","与过去相比，{E}的{A}如今选择更多，压力也更大。"],
["If things continue this way, {I} will affect even more {A}.","如果情况继续这样，{I}会影响更多{A}。"],
["I hope that in ten years' time we will see {B}.","我希望十年后我们能看到{B}。"],
["The main advantage, as I see it, is {B}.","在我看来，主要优势是{B}。"],
["The downside is that {I} can make life harder for {A}.","缺点是{I}会让{A}的生活更艰难。"],
["Change can bring {B}, although concern about {I} remains.","变化能带来{B}，尽管对{I}的担忧仍然存在。"],
["Although concern about {I} is real, I am fairly optimistic about the future.","尽管对{I}的担忧是真实的，我对未来还是相当乐观。"],
["For example, {A} {E} often mention {I} when they talk about daily life.","例如，{E}的{A}谈到日常生活时常提到{I}。"],
["A clear example is the effect of {I} on {A} {E}.","一个清楚的例子是{I}对{E}的{A}的影响。"],
["I read recently that {A} are calling for action on {I}.","我最近读到{A}呼吁就{I}采取行动。"],
["People often say that {Q} matters, and I completely agree.","人们常说{Q}重要，我完全同意。"],
["It depends, but concern about {I} is usually part of the picture.","这取决于情况，但对{I}的担忧通常是其中一部分。"],
["As far as I am concerned, we should {S} as soon as possible.","就我而言，我们应尽快{S}。"],
["I am no expert, but {I} can clearly harm ordinary people.","我不是专家，但{I}显然会伤害普通人。"],
["The way I see it, {A} deserve more support when they face {I}.","在我看来，{A}面对{I}时应得到更多支持。"],
["I would rather act now and {S} than react to {I} too late.","我宁愿现在就行动并{S}，也不愿对{I}反应太晚。"],
["Good communication helps {A} cope with {I}.","良好的沟通帮助{A}应对{I}。"],
["Hard work alone cannot solve {I}; policy has to change as well.","仅靠努力工作无法解决{I}；政策也必须改变。"],
["First of all, {A} need clear information about {I}.","首先，{A}需要关于{I}的清楚信息。"],
["At the end of the day, what matters most is {B}.","归根结底，最重要的是{B}。"],
["In a way, concern about {I} shows how quickly society is changing.","在某种程度上，对{I}的担忧显示了社会变化之快。"],
["I suppose {A} will adapt, but {I} will not disappear overnight.","我想{A}会适应，但{I}不会一夜消失。"],
["If I were in charge, my first priority would be to {S}.","如果由我负责，我的首要任务会是{S}。"],
["What would help most, in my view, is an effort to {S}.","在我看来，最有帮助的是努力{S}。"],
["I feel quite strongly that {A} should not have to cope with {I} alone.","我强烈认为{A}不应独自应对{I}。"],
["To put it simply, {B} would make a real difference to {A}.","简单说，{B}会对{A}产生真正影响。"],
["I have mixed feelings: change brings {B}, but it also creates uncertainty.","我心情复杂：变化带来{B}，但也带来不确定性。"],
["The older I get, the more I value {Q} and {B}.","年纪越大，我越看重{Q}和{B}。"],
["When I was younger, I rarely thought about {I}.","年轻时，我很少考虑{I}。"],
["These days, I hear {A} mention {I} almost every week.","如今，我几乎每周都听到{A}提到{I}。"],
["I try to keep an open mind when {A} disagree about {I}.","当{A}对{I}意见不一时，我尽量保持开放心态。"],
["It is easy to talk about {I}, but harder to {S}.","谈论{I}容易，要{S}却更难。"],
["A lot of people underestimate how much {Q} matters in daily life.","很多人低估了{Q}在日常生活中的重要性。"],
["I am more interested in practical results, such as {B}, than in slogans.","比起口号，我更关心实际结果，比如{B}。"],
["If we do nothing, {I} will probably get worse {E}.","如果我们什么都不做，{E}的{I}很可能变得更糟。"],
["My advice to {A} would be to develop {Q} and ask for help early.","我给{A}的建议是培养{Q}，并尽早寻求帮助。"],
["The situation is not hopeless, because efforts to {S} are already helping.","情况并非无望，因为为{S}所做的努力已经在起作用。"],
["Overall, I think the benefits, especially {B}, outweigh the drawbacks.","总体而言，我认为收益，尤其{B}，大于缺点。"],
];
const ACADEMIC = [
["Evidence suggests that {I} can reduce quality of life {E}.","证据表明，{E}，{I}会降低生活质量。"],
["Research indicates that {A} are strongly affected by {I}.","研究表明，{A}受到{I}的强烈影响。"],
["One major cause of concern is {I}, particularly {E}.","一个主要担忧是{I}，尤其{E}。"],
["The impact of {I} on {A} deserves closer attention.","{I}对{A}的影响值得更密切关注。"],
["Policies designed to {S} are likely to produce long-term benefits.","旨在{S}的政策很可能带来长期收益。"],
["A key objective should be to {S} without creating new inequalities.","一个关键目标应是{S}，同时不制造新的不平等。"],
["It is widely argued that dealing with {I} requires a coordinated response.","人们普遍认为应对{I}需要协调一致的行动。"],
["Concern about {I} is now a prominent public issue.","如今，对{I}的担忧已成为突出的公共议题。"],
["The trend is especially visible {E}, where {A} face {I} directly.","这一趋势{E}尤其明显，那里的{A}直接面对{I}。"],
["Failure to address {I} may lead to higher costs in the future.","不解决{I}可能导致未来成本更高。"],
["Addressing {I} requires both funding and political will.","解决{I}既需要资金，也需要政治意愿。"],
["Measures to {S} can contribute to {B}.","为{S}而采取的措施有助于带来{B}。"],
["The benefits include {B}, although results vary by region.","收益包括{B}，尽管结果因地区而异。"],
["A balanced approach combines efforts to {S} with support for {A}.","平衡的方法把为{S}所做的努力与对{A}的支持结合起来。"],
["Critics argue that focusing only on {I} ignores wider social causes.","批评者认为只关注{I}会忽视更广泛的社会原因。"],
["Supporters point to {B} as evidence that reform can work.","支持者把{B}作为改革能奏效的证据。"],
["The relationship between {I} and {B} is complex and context-dependent.","{I}与{B}之间的关系复杂且取决于情境。"],
["{A} {E} now face different pressures from earlier generations.","与前几代人相比，{E}的{A}如今面临不同的压力。"],
["Economic incentives alone are unlikely to solve {I}.","仅靠经济激励不太可能解决{I}。"],
["Public investment is justified when it leads to {B}.","当公共投资带来{B}时，它是合理的。"],
["The data reveal significant differences in how {A} experience {I}.","数据显示{A}经历{I}的方式存在显著差异。"],
["A long-term strategy should prioritise efforts to {S}.","长期战略应优先考虑为{S}所做的努力。"],
["Short-term measures may ease {I}, but they rarely remove the underlying causes.","短期措施可能缓解{I}，但很少能消除根本原因。"],
["The issue is not simply {I}, but how the costs are distributed.","问题不只是{I}，还在于成本如何分配。"],
["Effective policy must take account of {I} as well as local conditions.","有效政策必须考虑{I}和当地情况。"],
["There is a clear link between {Q} and successful outcomes.","{Q}与成功结果之间有明确联系。"],
["Developing {Q} among {A} should be an explicit goal.","在{A}中培养{Q}应成为明确目标。"],
["The role of {Q} is often underestimated in debates about {I}.","在关于{I}的讨论中，{Q}的作用常被低估。"],
["Authorities can encourage change through efforts to {S}.","当局可以通过为{S}所做的努力鼓励变革。"],
["Local initiatives to {S} often succeed where national campaigns fail.","旨在{S}的地方倡议常在全国性活动失败之处取得成功。"],
["The costs of inaction include lost opportunities and {I}.","不作为的代价包括失去机会和{I}。"],
["A preventive approach is generally more effective than reacting to {I}.","预防性方法通常比对{I}作出反应更有效。"],
["Access to support remains uneven, particularly {E}.","获得支持的机会仍不均衡，尤其{E}。"],
["The evidence on {I} is mixed, so conclusions should be cautious.","关于{I}的证据不一，因此结论应谨慎。"],
["Further research is needed into the effects of {I} on {A}.","需要进一步研究{I}对{A}的影响。"],
["It would be misleading to attribute {I} to a single cause.","把{I}归因于单一原因是误导性的。"],
["Multiple factors contribute to {I}, including economic and social pressures.","多种因素导致{I}，包括经济和社会压力。"],
["The consequences of {I} extend beyond {A} to society as a whole.","{I}的影响超出了{A}，波及整个社会。"],
["Policies should be evaluated by whether they deliver {B}.","政策应以是否带来{B}来评估。"],
["A narrow focus on costs may undermine {B} in the long term.","过于关注成本可能在长期损害{B}。"],
["The case for reform rests largely on {I}.","改革的理由在很大程度上基于{I}。"],
["Opposition often reflects concern about costs, not disagreement about {I}.","反对意见往往反映对成本的担忧，而非对{I}的分歧。"],
["Implementation matters as much as design when authorities {S}.","当当局{S}时，执行与设计同样重要。"],
["Without adequate funding, attempts to {S} are unlikely to succeed.","没有充足资金，旨在{S}的尝试不太可能成功。"],
["Coordination between agencies is essential if action on {I} is to succeed.","如果针对{I}的行动要成功，机构间协调必不可少。"],
["The distribution of benefits matters: {B} should not be limited to a few.","收益分配很重要：{B}不应只限于少数人。"],
["A useful indicator is whether {A} {E} report greater confidence about the future.","一个有用指标是{E}的{A}是否对未来更有信心。"],
["Historical experience shows that {I} can be reduced by sustained investment.","历史经验表明，持续投资可以减少{I}。"],
["The debate often contrasts {B} with the risks associated with {I}.","讨论常把{B}与{I}相关的风险相对比。"],
["A more nuanced view recognises both {B} and the persistence of {I}.","更细致的看法既承认{B}，也承认{I}的持续存在。"],
["Regulation can help, provided it is designed to {S} in practice.","监管能起作用，前提是它在实践中旨在{S}。"],
["Voluntary action by {A} is valuable, but it cannot replace public policy.","{A}的自愿行动有价值，但不能取代公共政策。"],
["The priority should be prevention, especially in areas most affected by {I}.","优先事项应是预防，尤其在受{I}影响最严重的地区。"],
["Investment in developing {Q} yields benefits that are difficult to measure.","投资培养{Q}带来的收益难以衡量。"],
["A society that values {Q} is better equipped to handle {I}.","重视{Q}的社会更有能力应对{I}。"],
["The long-term aim should be {B}, not merely short-term relief.","长期目标应是{B}，而不只是短期缓解。"],
["Data collection should include the experiences of {A} {E}.","数据收集应包括{E}的{A}的经历。"],
["Reform is more likely to succeed when {A} are involved in its design.","当{A}参与改革设计时，改革更可能成功。"],
["The central question is how to {S} fairly and efficiently.","核心问题是如何公平、高效地{S}。"],
["Overall, tackling {I} while pursuing {B} is the most credible path forward.","总体而言，在追求{B}的同时解决{I}，是最可信的前进道路。"],
];


// ---------- linking / weak-form annotation ----------
// Phenomena are distinguished, not collapsed into one label:
//   连读  consonant + vowel across the boundary (incl. linking /r/)
//   滑音  /j/ or /w/ glide + vowel
//   同化  place assimilation (n->m before p/b/m, n->ŋ before k/g) and
//         coalescence before you/your (t/d/s/z + /j/)
//   失爆  final /t/ or /d/ unreleased before a consonant
const WEAK = new Set("a an the to of for and or but can could should would is are was were be been have has had do does in on at from with as than that".split(" "));
const clean = w => w.toLowerCase().replace(/[^a-z'-]/g, "");
function finalClass(w) { // "C" consonant, "J" /j/-glide, "W" /w/-glide, "R" linking-r, "V" other vowel
  if (/(the|be|she|he|we|me)$/.test(w) && w.length <= 3) return "J";
  if (/^(a|an)$/.test(w)) return "V";
  if (/(to|do|who|you|too|two)$/.test(w)) return "W";
  if (/r$/.test(w) || /re$/.test(w)) return "R";            // far, centre, more + vowel -> linking /r/
  if (/(igh|ough|augh)$/.test(w)) return "V";
  if (/(ee|ea|ey|ay|ai|ei|ie|y)$/.test(w)) return "J";     // see, day, quality, my
  if (/(oo|ow|ou|au|aw|ew|ue|o)$/.test(w)) return "W";     // go, now, too, value
  if (/[^aeiou]e$/.test(w) && w.length > 2) return "C";     // make, improve, change (silent e)
  if (/[aeiou]$/.test(w)) return "V";
  return "C";
}
function initialVowel(w) {
  if (/^(uni|use|usu|euro|one|once)/.test(w)) return false; // /j/ or /w/ onset
  if (/^(hour|honest|honour)/.test(w)) return true;
  return /^[aeiou]/.test(w);
}
function annotate(en) {
  const words = en.split(" ");
  const marks = new Map(); // boundary index -> kind
  for (let i = 0; i < words.length - 1; i++) {
    if (/[,;:]$/.test(words[i])) continue;                  // pause: no linking
    const w1 = clean(words[i]), w2 = clean(words[i + 1]);
    if (!w1 || !w2) continue;
    let kind = null;
    if (/n$/.test(w1) && /^[pbm]/.test(w2)) kind = "同化";            // in my, ten bikes
    else if (/n$/.test(w1) && /^[kg]/.test(w2)) kind = "同化";        // in class
    else if (/[tdsz]$/.test(w1) && /^(you|your|yet)$/.test(w2)) kind = "同化"; // would you, miss you
    else if (w1 === "good" && w2 === "job") kind = "同化";
    else if (/[td]$/.test(w1) && !initialVowel(w2) && !/^(h)/.test(w2)) kind = "失爆"; // last time, hard work
    else if ((finalClass(w1) === "C" || finalClass(w1) === "R") && initialVowel(w2)) kind = "连读";
    else if ((finalClass(w1) === "J" || finalClass(w1) === "W") && initialVowel(w2)) kind = "滑音";
    if (kind) marks.set(i, kind);
  }
  // keep at most 6 marks, preferring assimilation/elision, then earliest
  let idx = [...marks.keys()];
  if (idx.length > 6) {
    const pri = i => (marks.get(i) === "同化" || marks.get(i) === "失爆") ? 0 : 1;
    idx = idx.sort((x, y) => pri(x) - pri(y) || x - y).slice(0, 6).sort((x, y) => x - y);
  }
  const kinds = ["连读", "同化", "失爆", "滑音"].filter(k => idx.some(i => marks.get(i) === k));
  let linked = "";
  words.forEach((w, i) => { linked += w; if (i < words.length - 1) linked += idx.includes(i) ? "‿" : " "; });
  const weak = [];
  for (const w of words) { const c = clean(w); if (WEAK.has(c) && !weak.includes(c) && weak.length < 4) weak.push(c); }
  const isSentence = /[.?!]$/.test(en);
  let note = kinds.join("+") || (isSentence ? (weak.length ? "弱读" : "整句跟读") : "短语");
  if (kinds.length && weak.length) note += "·弱读";
  return { linked, weak, note, marks: idx.length };
}

// ---------- generation ----------
function mulberry32(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const rand = mulberry32(20261207);
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(rand() * a.length)];
const LEVELS = [6.5, 7, 7.5];
const PER_TOPIC = 170;              // 85 speaking + 85 academic
const GENERATED_PER_TYPE = 71;      // + 10 phrases + 4 anchors = 85 per type
const tokenSet = s => new Set(s.toLowerCase().replace(/[^a-z ]/g, "").split(/\s+/).filter(Boolean));
const jaccard = (a, b) => { let n = 0; for (const x of a) if (b.has(x)) n++; return n / (a.size + b.size - n); };

const seenEn = new Set();
const frameUse = new Map();
const repeatUse = new Map();
function makeEntry(en, zh, type, topic, level) {
  const key = en.toLowerCase();
  if (seenEn.has(key)) throw new Error("duplicate en: " + en);
  seenEn.add(key);
  const { linked, weak, note } = annotate(en);
  return { en, zh, linked, weak, type, topic, level, note };
}
function fill(tpl, slots, lang) {
  return tpl.replace(/\{([A-Z])\}/g, (_, k) => slots[k][lang]);
}
const entries = [];
const BASE_ORDER = { speaking: shuffle(SPEAKING.map((_, i) => i)), academic: shuffle(ACADEMIC.map((_, i) => i)) };
let topicIndex = 0;
for (const [topic, d] of Object.entries(T)) {
  const byType = { speaking: [], academic: [] };
  const topicTokenSets = [];
  const addChecked = (e) => { byType[e.type].push(e); topicTokenSets.push(tokenSet(e.en)); };
  d.P.forEach(([en, zh], i) => addChecked(makeEntry(en, zh, i % 2 ? "academic" : "speaking", topic, LEVELS[i % 3])));
  d.X.forEach(([t, en, zh], i) => addChecked(makeEntry(en, zh, t === "s" ? "speaking" : "academic", topic, i % 2 ? 7.5 : 7)));
  for (const [type, frames] of [["speaking", SPEAKING], ["academic", ACADEMIC]]) {
    const base = BASE_ORDER[type], rot = (topicIndex * (GENERATED_PER_TYPE - frames.length)) % frames.length;
    const rotated = base.slice(rot).concat(base.slice(0, rot));
    // second use within a topic only for multi-slot frames (avoid one-word swaps)
    const repeatPool = base.filter(fi => { const ks = [...new Set([...frames[fi][0].matchAll(/\{([A-Z])\}/g)].map(m => m[1]))]; return ks.length >= 2 || "SIB".includes(ks[0]); });
    const repeats = shuffle(repeatPool)
      .sort((x, y) => (repeatUse.get(type + x) || 0) - (repeatUse.get(type + y) || 0))
      .slice(0, GENERATED_PER_TYPE - frames.length);
    repeats.forEach(fi => repeatUse.set(type + fi, (repeatUse.get(type + fi) || 0) + 1));
    const order = rotated.concat(repeats);
    const comboSeen = new Set();
    for (let n = 0; n < GENERATED_PER_TYPE; n++) {
      const fi = order[n % order.length];
      const [enTpl, zhTpl] = frames[fi];
      const keys = [...new Set([...enTpl.matchAll(/\{([A-Z])\}/g)].map(m => m[1]))];
      let placed = null;
      for (let attempt = 0; attempt < 400 && !placed; attempt++) {
        const slots = {};
        for (const k of keys) slots[k] = pick(d[k]);
        if (!slotsCompatible(topic, slots)) continue;
        const combo = fi + "|" + keys.map(k => slots[k][0]).join("|");
        if (comboSeen.has(combo)) continue;
        let en = fill(enTpl, slots, 0), zh = fill(zhTpl, slots, 1);
        en = en.charAt(0).toUpperCase() + en.slice(1);
        if (seenEn.has(en.toLowerCase())) continue;
        if (/\b(\w+) \1\b/i.test(en)) continue;              // e.g. slot adverb + frame adverb
        if (/\ba [aeiou]/i.test(en) && !/\ba (university|useful|one|once|european)/i.test(en)) continue;
        if (!annotate(en).linked.includes("‿")) continue;   // every generated sentence must link
        const ts = tokenSet(en);
        if (topicTokenSets.some(other => jaccard(ts, other) > 0.82)) continue;
        comboSeen.add(combo);
        placed = makeEntry(en, zh, type, topic, LEVELS[fi % 3]);
      }
      if (!placed) throw new Error(`could not place ${topic}/${type} frame ${fi}`);
      frameUse.set(type + fi, (frameUse.get(type + fi) || 0) + 1);
      addChecked(placed);
    }
  }
  if (byType.speaking.length !== PER_TOPIC / 2 || byType.academic.length !== PER_TOPIC / 2)
    throw new Error(topic + " count " + byType.speaking.length + "/" + byType.academic.length);
  for (let i = 0; i < PER_TOPIC / 2; i++) entries.push(byType.speaking[i], byType.academic[i]);
  topicIndex++;
}
entries.forEach((e, i) => { e.id = "VP" + String(i + 1).padStart(4, "0"); });

// ---------- validation ----------
const fail = m => { throw new Error("validation: " + m); };
if (entries.length < 2000) fail("total < 2000");
if (new Set(entries.map(e => e.en.toLowerCase())).size !== entries.length) fail("en not unique");
const isSentence = e => /[.?!]$/.test(e.en);
const linkingSentences = entries.filter(e => isSentence(e) && e.linked.includes("‿"));
if (linkingSentences.length < 1000) fail("linking sentences < 1000");
for (const e of entries) {
  for (const f of ["id", "en", "zh", "linked", "weak", "type", "topic", "level", "note"])
    if (e[f] === undefined || e[f] === "") fail("missing " + f + " in " + e.id);
  if (!Array.isArray(e.weak)) fail("weak not array " + e.id);
  if (e.linked.replace(/‿/g, " ") !== e.en) fail("linked != en+marks " + e.id);
  if (/\{[A-Z]\}|  | [,.?!;:]/.test(e.en + e.zh)) fail("placeholder/space " + e.id + " " + e.en);
  if (/\b(\w+) \1\b/i.test(e.en)) fail("repeated word " + e.id + " " + e.en);
  if (/\ba [aeiou]/i.test(e.en) && !/\ba (university|useful|one|once|european)/i.test(e.en)) fail("a+vowel " + e.id + " " + e.en);
  if (/\ban [^aeiou]/i.test(e.en) && !/\ban (hour|honest)/i.test(e.en)) fail("an+consonant " + e.id + " " + e.en);
  if (isSentence(e) && !/^[A-Z]/.test(e.en)) fail("sentence not capitalised " + e.id);
  if (e.en.split(" ").length > 26) fail("too long " + e.id);
  for (const w of e.weak) if (!e.en.toLowerCase().includes(w)) fail("weak not in en " + e.id);
}
const count = (arr, f) => arr.reduce((m, e) => (m[f(e)] = (m[f(e)] || 0) + 1, m), {});
const stats = {
  total: entries.length,
  byType: count(entries, e => e.type),
  byTopic: count(entries, e => e.topic),
  byLevel: count(entries, e => e.level),
  byNote: count(entries, e => e.note),
  sentences: entries.filter(isSentence).length,
  phrases: entries.filter(e => !isSentence(e)).length,
  linkingSentences: linkingSentences.length,
  linkedEntries: entries.filter(e => e.linked.includes("‿")).length,
  uniqueEn: new Set(entries.map(e => e.en.toLowerCase())).size,
  maxFrameUse: Math.max(...frameUse.values()),
  avgWords: +(entries.reduce((s, e) => s + e.en.split(" ").length, 0) / entries.length).toFixed(1),
};

// ---------- write ----------
const ser = e => `{id:${JSON.stringify(e.id)},en:${JSON.stringify(e.en)},zh:${JSON.stringify(e.zh)},linked:${JSON.stringify(e.linked)},weak:${JSON.stringify(e.weak)},type:${JSON.stringify(e.type)},topic:${JSON.stringify(e.topic)},level:${e.level},note:${JSON.stringify(e.note)}}`;
const header = `// IELTS vocab phrases v0.6.0 — original short phrases/sentences for speaking & writing.\n// ${stats.total} entries (${stats.byType.speaking} speaking / ${stats.byType.academic} academic), ${stats.linkingSentences} linking sentences.\n// linked: "‿" marks linking (连读 C+V / 同化 assimilation / 失爆 elision / 滑音 glide); weak: weak-form words.\n// Generated by scripts/build-vocab-phrases.js — edit that file, not this one.\n`;
const out = header + "window.IELTS_VOCAB_PHRASES=[\n" + entries.map(ser).join(",\n") + "\n];\n";
const outPath = path.join(__dirname, "..", "vocab-phrases.js");
fs.writeFileSync(outPath, out);
stats.fileBytes = Buffer.byteLength(out);
console.log(JSON.stringify(stats, null, 1));
console.log("samples:");
for (let i = 0; i < entries.length; i += 173) { const e = entries[i]; console.log(e.id, e.type, e.topic, "|", e.linked, "|", e.zh, "| weak:", e.weak.join(","), "|", e.note); }
