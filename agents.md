<!--
  文件名: agents.md
  作者: 倪铭浩 (niminghao)
  学号: 24001010611
  时间: 2026-12-05
  说明: 本仓库的 Agent 协作规范 —— 任何 AI 参与本项目开发前必读
-->

# agents.md（Agent 协作规范）

## 项目背景
- 项目：酷狗音乐移动端网站（高级网页设计 三级项目）
- 作者：倪铭浩，学号 24001010611
- 技术栈：原生 HTML + CSS3 + JavaScript（前端）；Supabase（Auth + Postgres + RLS + Edge Functions，路径 B）
- 明确禁止：CDN、Vue/React/jQuery/Bootstrap/任何 UI 框架

## 铁律（违反即返工）
1. 命名：CSS 类名、id、JS 变量/函数、数据表名及字段一律以 `ni` 前缀（如 `ni-header`、`niGetSongs`、`ni_songs`）
2. CSS 只有一个文件 `assets/css/niminghao.css`；首页必须是 `index.html`；所有文件英文命名
3. 每个代码文件头注释必须含：姓名（倪铭浩/niminghao）、学号（24001010611）、时间
4. 375px 基准固定布局，不做响应式；viewport 必须正确
5. 所有图片/图标/字体/音频本地化，禁止任何 CDN 引用
6. Kimi Key 只允许存在于 `supabase secrets`（部署注入）与本地 `.env`；service_role key 与
   CLI access token 同级机密，一律不进对话、仓库文件与前端代码。anon key 为公开客户端凭据除外
7. 禁止提交 node_modules、.env、任何 Key 到 Git
8. 详情页必须 URL 传参 id 加载（如 `song-detail.html?id=1`）
9. 接口统一响应格式 `{code, message, data}`；后台管理接口未登录返回 401
10. 仪表盘 ECharts 数据必须来自真实统计接口，禁止写死

## 工作流程（6 阶段，禁止跳过）
1. Brainstorming：需求研讨 → spec.md，等用户确认
2. writing-plans：任务拆解 → tasks.md，等用户确认
3. TDD：每个任务先写人工验收清单，再实现
4. Code-review：输出评审报告并修复问题
5. Manual Verification：用户本地浏览器逐页验收
6. Git 收尾：分阶段规范 commit（≥3 次，禁止一次性 push）、报告、retrospective.md

## 每轮汇报格式
先列假设与待确认项 → 变更文件清单 → 完整代码/文档 → 测试截图点 → 自检清单 → 建议 commit。
不得编造运行结果或截图。

## 参考文档
- 规划：docs/spec.md；任务：docs/tasks.md；接口：docs/api.md；数据库：docs/database.md
- 提示词记录：docs/niminghao_prompt.md（每条用户提示词执行前追加）
