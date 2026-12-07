<!--
  文件名: README.md
  作者: 倪铭浩 (niminghao)
  学号: 24001010611
  时间: 2026-12-05
  说明: 项目说明文档（骨架，随开发进度补全）
-->

# 酷狗音乐移动端网站

高级网页设计三级项目。仿酷狗音乐的移动端站点（375px 基准），含前台、后台管理与 Kimi AI 助手。

- 作者：倪铭浩
- 学号：24001010611
- 仓库：https://github.com/ninini929/three

## 技术栈
- 前端：原生 HTML + CSS3 + JavaScript（无框架、无 CDN，资源全本地化）
- 后端：Node.js + Express + SQLite（better-sqlite3）
- 鉴权：bcrypt 密码哈希 + JWT 登录态保持
- 图表：ECharts（本地引用，真实统计接口驱动）
- AI：Kimi API（服务端代理，Key 仅存 server/.env）

## 快速开始（待补全运行细节）
```bash
npm install
copy server\.env.example server\.env   # 填入真实 NI_KIMI_API_KEY
npm start                              # 访问 http://localhost:3000/index.html
```

## 目录结构（随开发更新）
```
three/
├── index.html ...            # 前台 12 页
├── admin/                    # 后台 3 页
├── assets/                   # 本地资源（css/js/images/fonts/audio/lib）
├── server/                   # Express 后端
└── spec.md / tasks.md / api.md / database.md / agents.md
```

## 功能清单（详见 spec.md）
- 前台 ≥8 页：首页/歌曲列表/歌曲详情/歌手/歌单/搜索/登录/注册/个人中心/AI 助手
- 后台：歌曲、歌手、歌单 3 实体增删改查 + 搜索 + 分页 + 登录鉴权（未登录 401）
- 仪表盘：ECharts 由真实统计接口驱动
- AI：听歌报告 / 推荐音乐 / 自然语言搜歌（LLM 失败降级提示）
