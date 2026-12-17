<!--
  文件名: spec.md
  作者: 倪铭浩 (niminghao)
  学号: 24001010611
  时间: 2026-12-05
  说明: 三级项目阶段1规划文档 —— 酷狗音乐移动端网站（仅规划，未写任何页面代码）
-->

# 阶段1 规划文档（spec.md）

> 项目：酷狗音乐移动端网站（高级网页设计 三级项目）
> 作者：倪铭浩 学号 24001010611
> 仓库：https://github.com/ninini929/three
> 状态：**待确认 —— 本文档仅为规划，未经确认不得进入阶段2编码**

---

## 1. 项目概述

仿酷狗音乐的移动端音乐网站，375px 基准宽度、固定移动端布局（不做响应式），
含前台（≥8 页）、后台管理（3 实体 CRUD + 仪表盘）、REST API（≥5 个）与
Kimi AI 助手（听歌报告 / 推荐音乐 / 自然语言搜歌）。

## 2. 硬性约束（来自项目规则，编码阶段逐条对照）

| # | 约束 | 落实方式 |
|---|------|---------|
| C1 | 375px 基准、不做响应式、viewport 正确 | body 固定 375px 容器居中，`<meta name="viewport" content="width=device-width, initial-scale=1.0">` |
| C2 | 前台 ≥8 页，必含首页/列表页/详情页/登录页/注册页/个人中心 | 见 §3 页面清单（规划 12 页） |
| C3 | 每页页头/主体/页脚完整 | 统一页头（logo+搜索+返回）、主体、页脚（版权+导航）结构 |
| C4 | 详情页必须 URL 传参按 id 加载 | `song-detail.html?id=xxx`，JS 解析 `location.search` 后调详情接口 |
| C5 | 接口 ≥5 个，含列表/详情/搜索，统一响应 `{code,message,data}` | 见 §5 API 规划 |
| C6 | 后台管理：歌曲/歌手/歌单 3 实体，增删改查+搜索+分页+登录鉴权，未登录 401 | 后台全部管理接口走 token 中间件 |
| C7 | 仪表盘 ECharts 由真实统计接口驱动，不得写死 | `/api/admin/stats` 返回聚合数据，前端渲染 |
| C8 | 登录注册校验 + 登录态保持；密码哈希或图形验证码至少 1 项 | 规划：bcrypt 密码哈希（主）+ canvas 图形验证码（加分项，待确认） |
| C9 | Kimi AI 走服务端代理，Key 只在环境变量，LLM 失败有降级提示 | 后端 `/api/ai/*` 代理转发；Key 仅存 `.env`（不入库）；失败返回降级文案 |
| C10 | JS 效果 ≥6 个，动画 ≥3 处 | 见 §7 |
| C11 | 图片/图标/字体/音频全本地化，禁 CDN、禁 Vue/React/jQuery/Bootstrap/UI 框架 | 资源放 `assets/` 本地目录 |
| C12 | 文件英文命名，首页 `index.html`，CSS 统一 `niminghao.css`，类名/变量/函数/表名 `ni` 前缀 | 全程执行 |
| C13 | 文件头注释含姓名/学号/时间 | 每个 HTML/CSS/JS 文件头注释 |
| C14 | 根目录 agents.md、README.md、prompts.md（≥10 条）、api.md、database.md | 随阶段推进补齐 |
| C15 | Git ≥3 次规范 commit，禁一次性 push；不提交 node_modules、.env、任何 Key | `.gitignore` 先行，分阶段提交 |
| C16 | 交付源码、报告、1–3 分钟 MP4 演示视频、开发过程记录 | 见 §9 |
| C17 | 已泄露的 Kimi Key 必须立即轮换 | **已在对话中明文出现，视为已泄露（见 §6 警告）** |

## 3. 页面清单（前台 12 页 + 后台 3 页）

### 前台（≥8 页 ✔）
| 文件 | 页面 | 说明 |
|------|------|------|
| index.html | 首页 | 轮播图 + 推荐歌单 + 热门歌手 + 排行榜入口 |
| song-list.html | 歌曲列表页 | 分类 tab + 搜索 + 分页 |
| song-detail.html | 歌曲详情页 | **URL 传参 id 加载**，封面/歌词/播放/所属歌单 |
| singer-list.html | 歌手列表页 | 字母索引/搜索 + 分页 |
| singer-detail.html | 歌手详情页 | URL 传参 id，歌手信息 + 代表作 |
| playlist-list.html | 歌单列表页 | 分类 + 搜索 + 分页 |
| playlist-detail.html | 歌单详情页 | URL 传参 id，歌单信息 + 曲目列表 |
| login.html | 登录页 | 表单校验 + 登录态保持 |
| register.html | 注册页 | 表单校验（+图形验证码，待确认） |
| profile.html | 个人中心 | 个人信息 / 我的收藏 / 听歌报告入口 |
| search.html | 搜索页 | 关键词搜索 + AI 自然语言搜歌入口 |
| ai.html | AI 助手页 | 听歌报告 / 推荐音乐 / 自然语言搜歌 |

### 后台
| 文件 | 页面 | 说明 |
|------|------|------|
| admin/login.html | 后台登录 | 鉴权入口 |
| admin/index.html | 仪表盘 | ECharts（真实统计接口驱动） |
| admin/manage.html | 实体管理 | 歌曲/歌手/歌单 3 实体 CRUD + 搜索 + 分页（单页分 tab 或 3 页，待确认） |

## 4. 后端架构（路径 A / B 二选一，待确认）

### 路径 A（Node.js + Express + SQLite）—— 推荐理由
- 部署简单（SQLite 单文件，无需装 MySQL 服务），课程演示友好
- 服务端代理 Kimi 用一个 Express 路由即可实现，等同满足"云函数代理"意图
- JWT 签发/校验自控，401 逻辑清晰

技术栈：Express + better-sqlite3 + bcryptjs + jsonwebtoken + dotenv
（如需 MySQL，换 mysql2，表结构不变）

### 路径 B（Supabase）—— ✔ 已选定（2026-12-07 变更）
- **Supabase Auth**：注册/登录/登录态（JWT 会话），密码哈希由 Auth 托管（满足密码哈希要求）
- **Postgres + RLS**：ni_ 前缀表迁移至 Supabase Postgres，行级安全控制读写
- **Edge Functions**：全部业务接口（统一响应 {code,message,data}）+ Kimi 代理 + 后台管理鉴权（未登录 401）
- Kimi Key 通过 `supabase secrets set` 存入函数环境变量，前端与仓库文件不出现
- 项目 URL：https://kcrtuxumkuvyygxsochv.supabase.co

> 2026-12-07 决策：由路径 A 完整切换为路径 B。T3 已实现的 Express 认证代码保留为
> 过程记录，不再作为交付路径；server/ 目录在迁移完成后清理。

### 目录结构（路径 B 草案）
```
three/
├── index.html ...（前台页面）
├── admin/
├── assets/ (css/niminghao.css, js/, images/, fonts/, audio/, lib/echarts.min.js)
├── supabase/
│   ├── functions/ (ni-songs/, ni-singers/, ni-playlists/, ni-admin/, ni-ai/)
│   ├── ni-schema.sql      # 建表 + RLS（用户在 SQL Editor 执行）
│   └── ni-seed.sql        # 种子数据（SQL Editor 执行）
├── tools/（占位资源生成、测试脚本）
├── server/（路径 A 遗留，迁移完成后清理）
├── agents.md / README.md / api.md / database.md / spec.md / tasks.md
├── .gitignore
└── package.json（仅保留 CLI 工具链，Express 依赖迁移后移除）
```

## 5. API 规划（统一响应 `{code, message, data}`；≥5 个 ✔ 规划 14 个）

| # | 方法 | 路径 | 说明 | 鉴权 |
|---|------|------|------|------|
| 1 | GET | /api/songs | 歌曲列表（分页+分类） | 否 |
| 2 | GET | /api/songs/:id | 歌曲详情 | 否 |
| 3 | GET | /api/search | 关键词搜索（歌曲/歌手/歌单） | 否 |
| 4 | GET | /api/singers | 歌手列表（分页） | 否 |
| 5 | GET | /api/singers/:id | 歌手详情 | 否 |
| 6 | GET | /api/playlists | 歌单列表（分页） | 否 |
| 7 | GET | /api/playlists/:id | 歌单详情 | 否 |
| 8 | POST | /api/auth/register | 注册（校验） | 否 |
| 9 | POST | /api/auth/login | 登录（返回 token） | 否 |
| 10 | GET | /api/user/profile | 个人中心数据 | 是 |
| 11 | GET | /api/user/reports | 听歌报告数据 | 是 |
| 12 | POST | /api/ai/chat | Kimi 代理：听歌报告/推荐/自然语言搜歌 | 是 |
| 13 | POST | /api/admin/login | 后台登录 | 否 |
| 14 | GET/POST/PUT/DELETE | /api/admin/songs·singers·playlists | 3 实体 CRUD+搜索+分页 | 是（未登录 401） |
| 15 | GET | /api/admin/stats | 仪表盘统计（ECharts 数据源） | 是 |

code 约定：200 成功 / 400 参数错误 / 401 未登录 / 404 不存在 / 500 服务器错误。

## 6. Kimi AI 与 Key 安全（重要警告）

> ⚠️ **该 Kimi Key 已在对话提示词中明文出现，按规则视为已泄露，必须立即在
> Kimi 开放平台轮换（作废旧 Key、生成新 Key）。新 Key 只写入 `server/.env`
> （该文件不提交 Git），仓库仅提供 `.env.example` 占位。本规划文档与
> prompts.md 中一律以 `[REDACTED]` 记录，全仓库任何文件不出现真实 Key。**

- 代理方式：路径 A → Express 路由服务端转发；路径 B → Supabase Edge Function
- 前端只请求 `/api/ai/chat`，Key 仅存在于服务端环境变量
- LLM 失败降级：接口超时/报错时返回固定降级文案（如"AI 助手开小差了，稍后再试"），
  前端展示降级提示而非报错堆栈

## 7. JS 效果（≥6）与动画（≥3）规划

### JS 效果
1. 首页轮播图（自动播放 + 手势/点击切换）
2. 表单实时校验（登录/注册：非空、格式、两次密码一致）
3. 搜索联想/防抖搜索（input 防抖 + 关键词高亮）
4. 歌曲播放器（audio 控制：播放/暂停/进度条/进度拖拽）
5. 收藏与登录态保持（localStorage token + 收藏状态切换）
6. 分页组件（后台与前台的通用分页交互）
7. 返回顶部按钮（滚动监听显隐）
8. 歌词滚动同步/列表 tab 切换

### 动画
1. 轮播图滑动过渡动画（transform 过渡）
2. 卡片 hover/点击缩放动画（CSS transition/animation）
3. 页面骨架/加载 loading 动画（CSS keyframes）
4. 播放中封面旋转动画（加分）

## 8. 数据库设计（草案，表名 ni_ 前缀，详见后续 database.md）

| 表 | 字段草案 |
|----|---------|
| ni_users | id, username, password_hash, nickname, avatar, created_at |
| ni_singers | id, name, avatar, intro, region |
| ni_songs | id, title, singer_id, album, duration, cover, audio_url, category, play_count, created_at |
| ni_playlists | id, title, cover, description, category, created_at |
| ni_playlist_songs | id, playlist_id, song_id, sort |
| ni_favorites | id, user_id, song_id, created_at |
| ni_play_logs | id, user_id, song_id, played_at（支撑听歌报告与统计） |
| ni_admins | id, username, password_hash（后台管理员，或复用 ni_users 加角色字段，待确认） |

## 9. 交付物

1. 源码（前台 12 页 + 后台 3 页 + server/ + assets/ 全本地化）
2. 文档：agents.md、README.md、prompts.md（≥10 条）、api.md、database.md、spec.md、报告
3. 演示视频：1–3 分钟 MP4（用户本地录屏，Agent 不代录、不编造）
4. 开发过程记录（prompts.md + Git 提交历史 + 报告中的过程章节）

## 10. 阶段推进计划（对应 6 阶段流程）

| 阶段 | 内容 | 产出 |
|------|------|------|
| 1 规划（本轮） | 需求研讨、确认路径/页面/API/表结构 | spec.md ✔ + 待确认项 |
| 2 任务拆解 | 按 spec 拆分任务清单 | tasks 计划 |
| 3 测试先行+实现 | 每任务先出人工验收清单再编码 | 页面与接口 |
| 4 代码评审 | 评审报告 + 修复 | 评审报告 |
| 5 人工验证 | 用户本地浏览器逐页验收 | 验收记录 |
| 6 收尾 | 分阶段 commit/push + 报告 + retrospective.md + 视频 | 最终交付 |

## 11. 待确认项（进入阶段2前必须逐条确认）

1. **后端路径**：✔ 已确认 —— 路径 A（Node.js Express + SQLite）。
2. **Kimi Key**：✔ 已确认沿用现有 Key。Key 只写入本地 `server/.env`（不提交 Git），
   仓库仅提供 `.env.example` 占位；本仓库任何文件不出现真实 Key。
   注：该 Key 曾在对话中明文出现，存在泄露风险，仅限本项目使用，切勿提交到仓库。
3. **提示词记录文件名**：✔ 已确认使用 `niminghao_prompt.md`（原 prompts.md 已重命名并追加记录）。
4. **注册安全项**：只做 bcrypt 密码哈希，还是哈希 + canvas 图形验证码两项都做？
5. **后台管理形态**：单页 manage.html 分 tab 管理 3 实体，还是 3 个独立页面？
6. **管理员账号**：ni_admins 独立管理员表，还是 ni_users 加 role 字段？建议独立表。
7. **数据来源**：歌曲/歌手/歌单数据由我生成种子数据（n 条本地示例，音频用本地占位音频），
   还是用户提供真实数据文件？
8. **音频资源**：本地占位短音频（自备几段免版权 mp3/由我生成占位）是否可接受？
9. **演示视频**：由你本地录屏（Agent 提供录屏脚本清单）是否确认？
10. **ECharts 本地化**：需下载 echarts.min.js 到 assets/lib/（一次性下载，属本地化资源而非 CDN 引用），确认可行。

## 12. 确认记录

- 2026-12-05：第 1 项确认路径 A；第 2 项确认沿用现有 Kimi Key（只入 .env）；第 3 项确认
  提示词文件为 niminghao_prompt.md。第 4–10 项未逐条回复，按以下默认值执行，如有异议随时指出：
  4→bcrypt 密码哈希（验证码暂不做）；5→后台单页 manage.html 分 tab 管理 3 实体；
  6→独立 ni_admins 管理员表；7→由 Agent 生成种子数据；8→本地占位短音频；9→用户本地录屏；
  10→ECharts 下载到 assets/lib/ 本地引用。
- 2026-12-07：**架构变更为路径 B（Supabase）**。用户要求后端发布到 Supabase 并选择
  "完整切换"。Supabase 项目 URL 已提供；anon/service_role 密钥与 CLI access token 待用户提供或
  自行填入。密钥分级约定：anon key 为公开客户端凭据可进前端配置；service_role key、
  CLI access token、Kimi Key 为机密，仅存 .env / supabase secrets，严禁出现在对话、
  仓库文件与前端代码中。密码哈希改由 Supabase Auth 托管。
