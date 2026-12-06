# 向 7.5 进发 · IELTS Study Studio

一款中文、响应式、无需账号或付费 API 的雅思备考 Web 应用。包含学习总览、每周计划、阅读/听力/写作/口语练习、练习记录与 JSON 备份导出。练习数据只保存在当前浏览器的 `localStorage`。

> 这是一款备考辅助工具，不是官方 IELTS 材料或评分系统。内置练习为简短的自编示例，写作和口语不会自动评分；请结合官方题目、完整模考与可靠反馈准备目标分数。

## 本地运行

需要 Python 3（不需要安装 npm 依赖）：

```bash
python3 -m http.server 8080
```

然后打开 <http://localhost:8080>。也可以用任何静态文件服务器直接提供项目目录。`npm start` 是同一命令的快捷方式（要求 Node.js 与 Python 3）。

## 验证

需要 Node.js 20 或更高版本：

```bash
npm test
```

GitHub Actions 会在推送至 `main`/`master`、Pull Request 和手动触发时运行 JavaScript 语法检查及应用冒烟测试。

## 功能

- 学习总览：本周练习分钟、练习次数和连续学习天数。
- 学习计划：从诊断到目标的 12 个月路线图；逐月查看阶段目标、训练重点和过关自查，阶段切换时自动更新周训练模板，并可逐日打卡。
- 练习中心：四项能力各 3 道简短题目/提示，支持答案解析或自我复盘。
- 学习记录：按能力汇总练习时长、查看近期记录、导出 JSON 备份。
- 响应式界面：桌面侧栏和手机底部导航。

## 数据与边界

- 不连接服务器，不发送练习内容；删除浏览器站点数据会清除本地记录。需要迁移时请先导出 JSON 备份。
- 练习时长和连续天数用于自我追踪，不代表英语水平或考试成绩。
- 听力用浏览器英语语音合成；口语可尝试平台语音识别，也可粘贴转写获取有限的文本练习建议。无专业发音判分、教师级纠错、官方真题或帐号云同步。

## 项目结构

```text
index.html                 应用页面
styles.css                 响应式样式
app.js                     页面交互、练习示例和本地存储
scripts/smoke-test.js      项目结构与安全边界检查
scripts/browser-test.js    交互、本地存储与注入防护测试
.github/workflows/ci.yml   GitHub Actions 验证工作流
```

## GitHub Pages（可选）

这是纯静态站点。推送到 `main` 后，`.github/workflows/deploy.yml` 会先运行测试，然后自动发布到 GitHub Pages；也可以在 Actions 标签手动触发。首次发布前，仓库 Pages 设置可能需要选择 GitHub Actions 作为部署来源。发布状态与站点地址可在 Actions 的 `Deploy IELTS Prep to GitHub Pages` 运行详情及仓库 Settings → Pages 查看。请注意：启用 Pages 会公开站点，按需遵循仓库可见性与组织政策。

## 最新迭代

- 听力练习增加英语朗读按钮（使用浏览器原生 Speech Synthesis）以及可按需展开的听力脚本；脚本默认折叠，练习时可先盲听。具体可用语音取决于设备与浏览器。
- 增加本地交互回归测试：验证页面启动、答案提示、写作复盘、本地存储、统计汇总、笔记转义，以及听力朗读与脚本展开。
- 新增 GitHub Pages 自动发布 workflow：推送 `main` 时先运行测试，再发布静态站点。


## 跨平台使用、安装与口语反馈

这是响应式静态 Web/PWA，可在常见桌面、平板与手机浏览器访问，无需原生客户端。HTTPS 首次在线访问后，支持 Service Worker 的浏览器会缓存应用外壳；安装入口由各浏览器菜单决定，不保证所有系统提供相同的安装或离线体验。练习记录存于当前浏览器 localStorage，不会跨设备自动同步。

口语 Part 2 可在浏览器支持 Web Speech Recognition 时尝试麦克风转写；可编辑转写或粘贴回答，获取长度、结构、重复词、连接表达和常见短语形式的启发式提示与示例改写。语音识别兼容性、权限及是否联网/离线依平台而异，不能保证每个平台都具备。应用不上传或保存音频。反馈不能可靠评定发音、语调或真实语法，不是 IELTS 官方分数或教师评阅；不支持语音识别时仍可粘贴文字练习。

本次迭代增加 PWA manifest、图标、离线缓存和安装入口，并补充口语交互和常见错误修正规则。GitHub Actions 会运行应用与 PWA 测试后自动部署 Pages。


## 12 个月零基础目标路线

打开「学习计划」查看完整路线。它按四阶段、12 个逐月主题、每月过关自查及随阶段切换的六日周模板组织；包含第一周四科诊断、周日休息/缓冲、预估训练时长和 Overall 7.5 四科算术规划器。默认时间预算约为第 1–3 月每周 12.5 小时、第 4–9 月 15.5 小时、第 10–12 月 16 小时，仅对应当前示范周模板的安排，不是官方学习时数或提分承诺。请依据阶段诊断延长或调整；写作、口语需获得适当真人反馈。

路线按学习基础分为：第 1–3 月从发音、基础句法、生活词汇和短句起步；第 4–6 月提升通用听读、词汇、段落和学术衔接；第 7–9 月熟悉 IELTS 题型与计时练习；第 10–12 月依据模考薄弱项强化并稳定表现。进入下一阶段前先检查路线图所列阶段门槛。此路线不等于对「零基础一年达 Overall 7.5」的保证；真实进度取决于起点、每周时间、学习质量和反馈条件。

评分解释依据：<https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail>、<https://ielts.org/cdn/Guides/ielts-writing-band-descriptors.pdf>、<https://ielts.org/cdn/ielts-guides/ielts-speaking-band-descriptors.pdf>。官方说明 overall 为四科平均并取最近半分，Writing Task 2 权重高于 Task 1；具体单项门槛以申请机构要求为准。

## 听力：Cambridge IELTS 自有材料伴练

练习中心 → 听力 →「自有 Cambridge IELTS 音频伴练」可为完整 40 题或单个 Section 打开答题卡，分为 4 部分，每节 10 题；记录书册/Test、填答案、限时约 30 分钟，并可把自己手中书籍的答案 key 粘贴后在本机逐题比对。官方 IELTS Listening 包含日常社交与教育培训场景，题型包括多选、匹配、地图/图表标注、表格/笔记/流程图补全、句子完成及短答。使用本人合法取得的 Cambridge IELTS 书和配套音频：本站不提供真题、音频或答案，不上传材料；答案对照只是字符串匹配，不会检查真题或预测 band。练习器不会控制原书音频，也不能取代正式考试单次播放、当场读题等条件。

## 写作：Task 1/Task 2 计时工作台

练习中心 → 写作可切换 Academic 或 General Training；Academic 提供图表、地图/流程类原创 Task 1，以及 Task 2；General Training 提供原创书信 Task 1 及 Task 2。单任务建议时长分别为 20/40 分钟，也可选完整 60 分钟模拟；最低字数提示分别为 150/250 词。草稿按任务自动保存在当前浏览器，可自检、暂停/重置计时及导出 `.txt`；应用不自动评分/批改，字数提示不保证分数。官方说明 Writing 两个任务都必须完成、Task 2 权重为 Task 1 两倍，Task 1 大约 20 分钟且至少 150 词、Task 2 大约 40 分钟且至少 250 词。不同 Task 1 和不同考试类型要求不一样，请以题目为准。

以上新增题目均为原创模拟，不是 Cambridge/IELTS 真题；官方格式参考：[IELTS Listening](https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-listening)、[IELTS Academic Writing](https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-writing)。

## 听力：Cambridge IELTS 自有材料伴练

练习中心 → 听力 →「自有 Cambridge IELTS 音频伴练」可为完整 40 题或单个 Section 打开答题卡，分为 4 部分，每节 10 题；记录书册/Test、填答案、限时约 30 分钟，并可把自己手中书籍的答案 key 粘贴后在本机逐题比对。官方 IELTS Listening 包含日常社交与教育培训场景，题型包括多选、匹配、地图/图表标注、表格/笔记/流程图补全、句子完成及短答。使用本人合法取得的 Cambridge IELTS 书和配套音频：本站不提供真题、音频或答案，不上传材料；答案对照只是字符串匹配，不会检查真题或预测 band。练习器不会控制原书音频，也不能取代正式考试单次播放、当场读题等条件。

## 写作：Task 1/Task 2 计时工作台

练习中心 → 写作可切换 Academic 或 General Training；Academic 提供图表、地图/流程类原创 Task 1，以及 Task 2；General Training 提供原创书信 Task 1 及 Task 2。单任务建议时长分别为 20/40 分钟，也可选完整 60 分钟模拟；最低字数提示分别为 150/250 词。草稿按任务自动保存在当前浏览器，可自检、暂停/重置计时及导出 `.txt`；应用不自动评分/批改，字数提示不保证分数。官方说明 Writing 两个任务都必须完成、Task 2 权重为 Task 1 两倍，Task 1 大约 20 分钟且至少 150 词、Task 2 大约 40 分钟且至少 250 词。不同 Task 1 和不同考试类型要求不一样，请以题目为准。

以上新增题目均为原创模拟，不是 Cambridge/IELTS 真题；官方格式参考：[IELTS Listening](https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-listening)、[IELTS Academic Writing](https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-writing)。
