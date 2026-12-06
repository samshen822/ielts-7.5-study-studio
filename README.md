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
- 学习计划：每周 7 日的建议安排，可逐项打卡；支持恢复默认计划。
- 练习中心：四项能力各 3 道简短题目/提示，支持答案解析或自我复盘。
- 学习记录：按能力汇总练习时长、查看近期记录、导出 JSON 备份。
- 响应式界面：桌面侧栏和手机底部导航。

## 数据与边界

- 不连接服务器，不发送练习内容；删除浏览器站点数据会清除本地记录。需要迁移时请先导出 JSON 备份。
- 练习时长和连续天数用于自我追踪，不代表英语水平或考试成绩。
- 不包含真实录制听力音频、语音识别、自动作文评分、官方真题或账号同步；听力使用浏览器内置英语语音合成。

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
