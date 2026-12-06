# 向 7.5 进发 · IELTS 7.5 Study Studio

**版本 v0.1.1（package 0.1.1） · 作者 @Sam**

一款中文、响应式、无需账号或付费 API 的雅思备考 Web 应用（PWA）。包含学习总览、12 个月计划与打卡、阅读/听力/写作/口语练习、练习记录统计分析、错题复盘、个人词卡，以及完整 JSON 备份导出/导入恢复。全部状态落库于本机浏览器，不上传服务器。

> 这是一款备考辅助工具，不是官方 IELTS 材料或评分系统。内置练习为简短的自编示例，写作和口语不会自动评分；请结合官方题目、完整模考与可靠反馈准备目标分数。

## 功能产品列表

| 模块 | 功能 |
| --- | --- |
| 学习总览 | 本周练习分钟/次数、连续学习天数、到期错题数（突出提醒）、目标分数演算 |
| 学习计划 | 12 个月四阶段路线图、逐月目标与过关自查、阶段周模板、逐日打卡 |
| 练习中心 | 阅读判断题、听力快速/结构化题型（多选/匹配/笔记填空）、自有 Cambridge IELTS 音频伴练 40 题答题卡与答案核对、写作 Task 1/Task 2 计时工作台、口语转写与启发式反馈；**每次练习自动记录开始/结束时间与实际用时（秒/分钟）**，手动保存自动带入时间戳与用时，记录列表显示日期时间 |
| 学习记录 | 总览统计（累计分钟/次数/活跃天/作答正确率）、按能力/关键词/日期筛选记录、近 84 天练习热力图、近 14 天趋势、错题与正确率分析、成就与本周分钟目标 |
| 错题本与词卡 | **答错自动进错题本并置顶/高亮**：记录错因、我的答案、正确答案、错误次数、首次/最近错误时间；重复错加重优先级；按 1/3/7/14 天间隔复习，到期标红；可重做、标记已复习/掌握。个人词汇卡与简易间隔复习 |
| 提醒 | 应用内提醒横幅与提醒中心：每日练习提醒时间、错题到期、连续学习、每周目标未达；设置落库；可选浏览器 Notification 授权，无权限降级应用内提醒。静态 PWA 无后台推送，打开应用时检查提醒，不能保证关掉应用后准时推送 |
| 数据备份 | 完整 JSON 导出（含版本、作者、数量清单与完整性校验和）；导入恢复前校验，损坏/篡改/不兼容文件拒绝导入 |
| PWA | manifest、图标、Service Worker 离线缓存、安装入口；桌面侧栏与手机底部导航 |

## 数据落库说明（v0.1.1）

- **主存储 IndexedDB**：数据库 `ielts-7.5-study-studio`，统一保存学习计划与打卡、练习记录、答题尝试与正确率、错题、词卡、Cambridge 答题卡、写作草稿与考试类型、当前练习位置（能力/题号/听力模式/写作任务）、每次练习的开始/结束时间与用时、错题间隔复习状态、提醒设置与本周目标等全部状态。IndexedDB 打开/读写带超时，超时自动降级 localStorage 并更新状态文案，不会长期卡在“正在打开本地数据库…”。
- **localStorage 同步缓存/降级**：每次保存同步写入统一缓存与旧版键镜像；IndexedDB 不可用或写入失败时自动降级为 localStorage 保存，页面侧栏与学习记录页显示落库状态与最后保存时间。
- **旧数据迁移**：首次打开 v0.1 时，旧版 localStorage 数据（计划、记录、错题、词卡、答题卡、草稿）自动迁移进 IndexedDB，不丢失。
- **备份与恢复**：导出文件包含 `version`、`author: @Sam`、schema 版本、各数据数量与 FNV-1a 完整性校验和，并保留旧版顶层字段兼容旧工具；导入时校验应用标识、schema 版本、校验和与数量，全部通过才覆盖恢复。
- 数据只在本机浏览器；清除站点数据会删除本地记录，迁移设备前请先导出备份。无账号、无云同步。

## 本地运行

运行应用需要 Python 3（或任意静态文件服务器）：

```bash
python3 -m http.server 8080
# 打开 http://localhost:8080
```

`npm start` 是同一命令的快捷方式（要求 Node.js 与 Python 3）。

## 测试

需要 Node.js 20 或更高版本：

```bash
npm test
```

依次运行：`storage.js`/`app.js` 语法检查、存储层单元测试（IndexedDB 主存储、localStorage 缓存/降级、旧数据迁移、备份完整性校验、统计/筛选/成就）、静态冒烟检查、交互与本地保存回归、PWA Service Worker 测试，以及 Playwright Chromium E2E（导航、四科练习、落库状态、统计面板、筛选、导入恢复、离线与窄屏布局）。E2E 需要先 `npm ci && npx playwright install chromium`；未安装 Playwright 时其余测试仍可单独运行，例如 `node scripts/storage-test.js`。

## 借鉴与边界

- 产品思路借鉴自 [gtiipoi/ielts-practice](https://github.com/gtiipoi/ielts-practice)（IELTS Atlas）：总览统计、练习记录筛选、热力图/趋势、错题分析、数据备份恢复、成就/目标。**仅借鉴产品思路，未复制其 GPL 代码、题源、词表或素材**；本项目代码与内置练习均为原创实现。
- Cambridge 伴练只提供答题卡、计时与答案字符串核对，不提供、不上传真题/音频/答案；请使用本人合法取得的材料。
- 练习时长、正确率与成就用于自我追踪，不代表英语水平或考试成绩；听力朗读与口语识别依赖浏览器能力，无专业发音判分与教师级纠错。

## 项目结构

```text
index.html                 应用页面（v0.1.1 · 作者 @Sam）
styles.css                 响应式样式
storage.js                 IndexedDB 落库、迁移、备份校验与统计逻辑
app.js                     页面交互与原创练习
manifest.webmanifest       PWA 元数据（version 0.1.1 / author @Sam）
service-worker.js          离线缓存
scripts/storage-test.js    存储层单元测试
scripts/smoke-test.js      项目结构与安全边界检查
scripts/browser-test.js    交互、本地存储与注入防护测试
scripts/pwa-test.js        Service Worker 测试
scripts/e2e-test.js        Playwright Chromium 全局浏览器 E2E
```

## GitHub Pages（可选）

这是纯静态站点。推送到 `main` 后，`.github/workflows/deploy.yml` 会先运行测试，然后自动发布到 GitHub Pages；也可以在 Actions 标签手动触发。首次发布前，仓库 Pages 设置可能需要选择 GitHub Actions 作为部署来源。请注意：启用 Pages 会公开站点，按需遵循仓库可见性与组织政策。

## 跨平台使用、安装与口语反馈

这是响应式静态 Web/PWA，可在常见桌面、平板与手机浏览器访问，无需原生客户端。HTTPS 首次在线访问后，支持 Service Worker 的浏览器会缓存应用外壳；安装入口由各浏览器菜单决定，不保证所有系统提供相同的安装或离线体验。练习记录落库于当前浏览器 IndexedDB（localStorage 同步缓存/降级），不会跨设备自动同步。

口语 Part 2 可在浏览器支持 Web Speech Recognition 时尝试麦克风转写；可编辑转写或粘贴回答，获取长度、结构、重复词、连接表达和常见短语形式的启发式提示与示例改写。语音识别兼容性、权限及是否联网/离线依平台而异，不能保证每个平台都具备。应用不上传或保存音频。反馈不能可靠评定发音、语调或真实语法，不是 IELTS 官方分数或教师评阅；不支持语音识别时仍可粘贴文字练习。

本次迭代增加 PWA manifest、图标、离线缓存和安装入口，并补充口语交互和常见错误修正规则。GitHub Actions 会运行应用与 PWA 测试后自动部署 Pages。


## 12 个月零基础目标路线

打开「学习计划」查看完整路线。它按四阶段、12 个逐月主题、每月过关自查及随阶段切换的六日周模板组织；包含第一周四科诊断、周日休息/缓冲、预估训练时长和 Overall 7.5 四科算术规划器。默认时间预算约为第 1–3 月每周 12.5 小时、第 4–9 月 15.5 小时、第 10–12 月 16 小时，仅对应当前示范周模板的安排，不是官方学习时数或提分承诺。请依据阶段诊断延长或调整；写作、口语需获得适当真人反馈。

路线按学习基础分为：第 1–3 月从发音、基础句法、生活词汇和短句起步；第 4–6 月提升通用听读、词汇、段落和学术衔接；第 7–9 月熟悉 IELTS 题型与计时练习；第 10–12 月依据模考薄弱项强化并稳定表现。进入下一阶段前先检查路线图所列阶段门槛。此路线不等于对「零基础一年达 Overall 7.5」的保证；真实进度取决于起点、每周时间、学习质量和反馈条件。

评分解释依据：<https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail>、<https://ielts.org/cdn/Guides/ielts-writing-band-descriptors.pdf>、<https://ielts.org/cdn/ielts-guides/ielts-speaking-band-descriptors.pdf>。官方说明 overall 为四科平均并取最近半分，Writing Task 2 权重高于 Task 1；具体单项门槛以申请机构要求为准。

## 本地错题复盘、词汇卡与结构化听力

练习记录页新增错题复盘队列和个人词汇卡：可手动记下题目/知识点、错因、英文词与自己的释义/例句，按复习状态管理错题，使用简易间隔复习安排词卡，并导出个人复习数据。四选项等客观题、结构化听力与 Cambridge 核对答错时自动加入错题本，记录我的答案/正确答案/错因/次数与下次复习时间。数据落库于本机 IndexedDB，可随完整 JSON 备份导出；清除浏览器站点数据会删除本地内容，因此请自行备份。应用没有接入外部词典、自动评分服务或任何付费 API。

听力新增三种短小原创练习：多项选择、信息匹配、笔记填空，提供答案解释及错题复盘入口。这些是对一般题型练习流程的借鉴，不是 IELTS 官方题目、答案或音频。

## 听力：Cambridge IELTS 自有材料伴练

练习中心 → 听力 →「自有 Cambridge IELTS 音频伴练」可为完整 40 题或单个 Section 打开答题卡，分为 4 部分，每节 10 题；记录书册/Test、填答案、限时约 30 分钟，并可把自己手中书籍的答案 key 粘贴后在本机逐题比对。官方 IELTS Listening 包含日常社交与教育培训场景，题型包括多选、匹配、地图/图表标注、表格/笔记/流程图补全、句子完成及短答。使用本人合法取得的 Cambridge IELTS 书和配套音频：本站不提供真题、音频或答案，不上传材料；答案对照只是字符串匹配，不会检查真题或预测 band。练习器不会控制原书音频，也不能取代正式考试单次播放、当场读题等条件。

## 写作：Task 1/Task 2 计时工作台

练习中心 → 写作可切换 Academic 或 General Training；Academic 提供图表、地图/流程类原创 Task 1，以及 Task 2；General Training 提供原创书信 Task 1 及 Task 2。单任务建议时长分别为 20/40 分钟，也可选完整 60 分钟模拟；最低字数提示分别为 150/250 词。草稿按任务自动落库于本机 IndexedDB，可自检、暂停/重置计时及导出 `.txt`；应用不自动评分/批改，字数提示不保证分数。官方说明 Writing 两个任务都必须完成、Task 2 权重为 Task 1 两倍，Task 1 大约 20 分钟且至少 150 词、Task 2 大约 40 分钟且至少 250 词。不同 Task 1 和不同考试类型要求不一样，请以题目为准。

以上新增题目均为原创模拟，不是 Cambridge/IELTS 真题；官方格式参考：[IELTS Listening](https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-listening)、[IELTS Academic Writing](https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-writing)。
