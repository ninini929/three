<!--
  文件名: tasks.md
  作者: 倪铭浩 (niminghao)
  学号: 24001010611
  时间: 2026-12-05
  说明: 阶段2任务拆解 —— 基于 spec.md 拆分，逐任务"人工验收清单先行"，等待确认任务清单后再编码
-->

# 阶段2 任务拆解（tasks.md）

> 状态：**待确认 —— 任务清单经确认后才进入阶段3编码**
> 执行规则（对应阶段3 TDD）：每个任务实现前，先写出该任务的【人工验收清单】，
> 全部验收点通过才算任务完成。

## 任务清单

### T0 工程初始化
- 内容：目录结构搭建；`.gitignore`（node_modules/.env/*.key）；`package.json`（express、better-sqlite3、bcryptjs、jsonwebtoken、dotenv）；下载 echarts.min.js 至 `assets/lib/`；`server/.env.example`；根目录 agents.md / README.md / api.md / database.md 骨架
- 验收清单要点：`npm install` 成功；.gitignore 生效（git status 不出现 node_modules/.env）；echarts.min.js 本地存在

### T1 数据库与种子数据
- 内容：`server/db/` 初始化 SQLite；建表 ni_users / ni_admins / ni_singers / ni_songs / ni_playlists / ni_playlist_songs / ni_favorites / ni_play_logs；插入种子数据（歌手≈15、歌曲≈40、歌单≈8、播放日志≈200 条用于统计）
- 验收清单要点：db 文件生成、各表字段含 ni_ 前缀约束、种子数据可查询

### T2 前端公共骨架
- 内容：`assets/css/niminghao.css`（375px 基准、变量、重置、页头/页脚/卡片/按钮/表单组件样式）；`assets/js/ni-common.js`（统一 API 请求封装、token 登录态、页头页脚注入、返回顶部、防抖工具）；本地占位音频与图片资源
- 验收清单要点：任一页面引入后页头/页脚完整；无 CDN 引用；375px 固定布局

### T3 认证后端（阶段3任务①）
- 内容：POST /api/auth/register、POST /api/auth/login、GET /api/user/profile；bcrypt 哈希；JWT 签发/校验中间件；统一响应 {code,message,data}
- 验收清单要点：注册重复用户名返回 400；登录成功返回 token；带 token 访问 profile 返回 200；不带 token 返回 401

### T4 登录页 + 注册页（阶段3任务②）
- 内容：login.html / register.html；表单实时校验（非空/格式/两次密码一致）；登录态保持（localStorage 存 token）；图形验证码不做（按默认值，仅 bcrypt）
- 验收清单要点：空提交有错误提示；注册成功跳登录；登录成功跳首页；刷新后仍保持登录态；未登录访问个人中心跳登录页

### T5 首页（阶段3任务③）
- 内容：index.html；轮播图（JS 效果①）、推荐歌单、热门歌手、排行榜入口；真实接口驱动
- 验收清单要点：轮播自动播放可切换；数据来自 /api 接口而非写死；页头主体页脚完整

### T6 三个列表页（阶段3任务④）
- 内容：song-list.html / singer-list.html / playlist-list.html；分类 tab 切换（JS 效果②）、防抖搜索（JS 效果③）、分页
- 验收清单要点：tab 切换数据刷新；搜索防抖生效；分页可翻页且总页数正确

### T7 三个详情页（阶段3任务④续）
- 内容：song-detail.html（含播放器 JS 效果④：播放/暂停/进度条）、singer-detail.html、playlist-detail.html；均 URL 传参 id 加载
- 验收清单要点：手动改 URL 的 id 加载对应数据；无 id 或无效 id 有错误提示；歌曲可播放本地音频

### T8 搜索页 + 个人中心（阶段3任务⑤）
- 内容：search.html（关键词搜索 + AI 搜歌入口）；profile.html（个人资料、我的收藏、听歌报告入口、退出登录）
- 验收清单要点：搜索结果正确跳转详情；收藏/取消收藏状态切换（JS 效果⑤）；退出登录清 token

### T9 Kimi AI 助手（阶段3任务⑥）
- 内容：server 端 /api/ai/chat 代理（Key 读 process.env，超时与错误捕获）；ai.html 三个功能（听歌报告/推荐音乐/自然语言搜歌）；LLM 失败降级提示
- 验收清单要点：前端代码与网络请求中不出现 Key（只请求 /api/ai/chat）；断网/错 Key 时展示降级文案而非报错；正常时返回 AI 内容

### T10 后台接口（阶段3任务⑦）
- 内容：POST /api/admin/login；/api/admin/songs|singers|playlists 的 GET(分页+搜索)/POST/PUT/DELETE；GET /api/admin/stats；全部走 JWT 鉴权，未登录 401
- 验收清单要点：未带 token 的增删改查均 401；分页与搜索参数生效；stats 返回真实聚合数据

### T11 后台页面（阶段3任务⑧）
- 内容：admin/login.html；admin/index.html 仪表盘（ECharts 由 /api/admin/stats 驱动，图表≥2 种）；admin/manage.html 单页分 tab 管理 3 实体（增删改查弹窗 + 搜索 + 分页）
- 验收清单要点：图表数据与接口返回一致（非写死）；3 个 tab 均可增删改查；未登录访问后台页跳登录

### T12 代码评审（阶段4）
- 内容：输出评审报告（规范/正确性/安全/约束对照 17 条），修复问题

### T13 人工页面验证（阶段5）
- 内容：提供整体验收清单，用户本地浏览器逐页验证，记录问题并修复

### T14 收尾（阶段6）
- 内容：README.md / api.md / database.md 补全、报告、retrospective.md、录屏脚本（供用户录 1–3 分钟 MP4）、分阶段规范 commit（≥3 次分批提交，不一次性 push）

## 建议的 Git 提交切分（≥3 次，规范 commit）
1. `docs: 阶段1规划文档与提示词记录`（spec.md / niminghao_prompt.md / tasks.md）
2. `chore: 工程初始化与数据库设计`（T0 + T1 + 文档骨架）
3. `feat: 认证与前台页面`（T3–T8）
4. `feat: AI助手与后台管理`（T9–T11）
5. `docs: 报告与收尾`（T14）

> 以上为提交建议，实际 commit 需在你明确要求时执行。

---

# 2026-12-07 变更记录：完整切换路径 B（Supabase）

用户要求后端发布到 Supabase，并确认"完整切换路径B"。任务修订如下：

| 原任务 | 修订后 | 说明 |
|--------|--------|------|
| T0 工程初始化 | 保持 | 已完成；Express 依赖在迁移完成后从 package.json 移除 |
| T1 数据库与种子 | **T1R** | 重做为 `backend/supabase/ni-schema.sql`（Postgres 建表 + RLS）与 `backend/supabase/ni-seed.sql`（种子数据），由用户在 Supabase SQL Editor 执行；SQLite 版本保留为过程记录 |
| T2 前端骨架 | 保持 | 已完成；新增 `assets/lib/supabase.js` 本地化 SDK（无 CDN）与 `ni-config.js`（URL + anon key，公开凭据） |
| T3 认证后端 | **T3R** | Express 认证作废，改用 Supabase Auth（邮箱+密码注册/登录，会话 localStorage 持久化）；密码哈希由 Auth 托管 ✔ |
| T4 登录/注册页 | 微调 | 页面逻辑改为调用 Supabase Auth（校验逻辑保留在表单 + Auth 服务端） |
| T5–T8 前台页面 | 微调 | 数据源从 Express API 改为 Edge Functions（URL/参数不变，仍统一 {code,message,data}） |
| T9 AI 助手 | **T9R** | Kimi 代理改为 Edge Function `ni-ai`；Kimi Key 经 `supabase secrets set` 注入；LLM 失败降级提示保留 |
| T10 后台接口 | **T10R** | Edge Function `ni-admin`（3 实体 CRUD+搜索+分页+stats），内部用 service_role 绕过 RLS，入口校验管理员 JWT，未登录/非管理员返回 401 |
| T11 后台页面 | 保持 | 数据源改为 `ni-admin` Edge Function；ECharts 仍由真实 stats 接口驱动 |
| — | **新增 T15 部署** | 用户在 SQL Editor 执行 schema+seed；`supabase functions deploy` 部署 5 个函数；浏览器实测线上地址 |

执行顺序：T1R → T2 补充（SDK 本地化+配置） → T3R/T4 → T5–T8 → T9R → T10R/T11 → T12–T14 → T15。

**密钥位置指引（用户需知）**：
- anon 公开密钥：Dashboard → 左下 Project Settings → API & Keys → Project API keys → `anon public`（新版为 `sb_publishable_...`）。这是设计上公开的客户端凭据，可发到对话/进前端配置
- service_role 机密密钥：同页 `service_role secret`（新版 `sb_secret_...`）。**机密**：不要发到对话，填入本地 `.env`（NI_SUPABASE_SERVICE_ROLE_KEY）即可
- CLI access token：supabase.com 右上角头像 → Access Tokens → Generate。**机密**：填入本地 `.env`（NI_SUPABASE_ACCESS_TOKEN），部署 Edge Functions 时 CLI 使用
- Kimi Key：部署时经 `supabase secrets set NI_KIMI_API_KEY=...` 注入，同样不进对话与仓库
