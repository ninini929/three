<!--
  文件名: README.md
  作者: 倪铭浩 (niminghao)
  学号: 24001010611
  时间: 2026-12-10
  说明: 项目说明文档（与当前实现保持一致）
-->

# 酷狗音乐移动端网站

高级网页设计三级项目。仿酷狗音乐的移动端站点（375px 基准），含前台 24 页、后台 1 页与 Kimi AI 助手。

- 作者：倪铭浩
- 学号：24001010611
- 仓库：https://github.com/ninini929/three

## 技术栈
- 前端：原生 HTML + CSS3 + JavaScript（无框架、无 CDN，图片/图标/音频全本地化）
- 后端：Supabase（Auth 邮箱密码登录 + Postgres 7 表 + RLS 行级安全 + Edge Functions）
- Edge Functions：`ni-admin`（后台 CRUD/统计）、`ni-api`（前台公开数据统一接口）、`ni-ai`（Kimi 代理），统一响应 `{code,message,data}`
- 图表：ECharts（本地引用，真实统计接口驱动）
- AI：Kimi API（Edge Function 服务端代理，Key 仅存 Supabase secrets）

## 快速开始
```bash
# 1. 静态托管任意方式均可，在仓库根目录执行：
python -m http.server 8611
# 2. 浏览器访问 http://localhost:8611/index.html （入口壳，自动进入 frontend/index.html）
```
- 无需本地数据库：Supabase 项目远程托管（连接配置见 `frontend/assets/js/ni-config.js` 的公开 anon key）。
- 数据初始化脚本（管理员手动执行，见 backend/supabase/ 目录）：`ni-schema.sql` → `ni-seed.sql` → `ni-seed-songs.sql` → `ni-lyric-update.sql` → `ni-real-assets.sql`（专辑原版封面+歌词）→ `ni-audio-preview.sql`（原版 30 秒试听）→ `ni-lyric-fix.sql`（补 7 首）→ `ni-avatar-playlist.sql`（歌手头像/歌单拼图封面）→ `ni-cover-webp.sql`（封面转 webp）。
- Edge Function 部署脚本见 `backend/tools/ni-deploy-*.ps1`（需要 `.env` 中的 access token）。

## 演示账号
| 角色 | 邮箱 | 密码 | 用途 |
| ---- | ---- | ---- | ---- |
| 管理员 | `ni-admin@example.com` | `ni_admin123` | 打开 `admin.html` 看仪表盘（6 统计卡 + 饼图/折线图）与三实体增删改查 |
| 普通用户 | `ni-demo@example.com` | `ni_demo123` | 前台全流程：播放/收藏/个人中心/AI 助手；进后台会看到友好 403 提示 |

- 后台入口：个人中心「后台管理」卡片（仅管理员可见），或直接访问 `admin.html`（未登录会先跳登录页，登录成功后自动回跳后台）。

## 目录结构（前后端分离）
```
three/
├── index.html                # 入口壳：根路径访问自动进入 frontend/index.html
├── frontend/                 # ★ 前端（25 个页面 HTML 互相跳转 + 全部本地资源）
│   ├── index.html ...        #    首页/乐库/听书/播放器/搜索/登录/注册/个人中心等 24 页
│   ├── admin.html            #    管理后台（仪表盘 + 三实体 CRUD）
│   └── assets/               #    本地资源（css/js/images/audio/lib，唯一 CSS: niminghao.css）
├── backend/                  # ★ 后端（Supabase 云端产物源码与运维脚本）
│   ├── supabase/functions/   #    Edge Functions：ni-api / ni-admin / ni-ai（Deno 源码）
│   ├── supabase/ni-*.sql     #    建表/RLS/种子/素材入库 SQL（初始化链见上）
│   └── tools/                #    SQL 执行/部署/素材生成脚本（开发期使用）
├── docs/                     # 项目文档（spec/tasks/api/database/提示词记录/路径A遗留）
└── agents.md                 # Agent 协作规范（根目录固定）
```
- 页面在 `frontend/` 内互相跳转、引用 `assets/` 相对路径，整体同移因此无需改动；
  数据库 `ni_cover`/`ni_audio` 存的 `assets/...` 路径同样相对 `frontend/` 解析，不受影响。
- 后端部署依赖 Supabase CLI 的 `supabase/functions` 惯例目录，故 `backend/supabase/` 保留该结构
  （部署脚本从 `backend/` 目录运行 CLI）。

## 功能清单（详见 spec.md）
- 前台 24 页：首页/乐库/听书/刷歌/直播/会员/赚钱/歌曲列表/播放器歌词页/歌手/歌单/搜索/登录/注册/个人中心/AI 助手等
- 播放器：封面旋转 + 进度条 + 歌词逐行高亮居中滚动（LRC 同步）+ 播放队列
- 后台：歌曲、歌手、歌单 3 实体增删改查 + 搜索 + 分页 + 登录鉴权（未登录 401，普通用户 403）
- 仪表盘：ECharts 由真实统计接口驱动
- AI：听歌报告 / 推荐音乐 / 自然语言搜歌（LLM 失败降级提示）

## 版权声明

专辑封面、歌词与音频片段（iTunes 官方公开 30 秒试听）仅用于本课程学习演示，版权均归原权利人所有。
