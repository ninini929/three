<!--
  文件名: api.md
  作者: 倪铭浩 (niminghao)
  学号: 24001010611
  时间: 2026-12-05
  说明: 接口文档（骨架，随 T3/T9/T10 实现逐个补全请求/响应示例）
-->

# API 接口文档

统一响应格式：

```json
{ "code": 200, "message": "success", "data": {} }
```

code 约定：200 成功 / 400 参数错误 / 401 未登录 / 404 不存在 / 500 服务器错误。

## 1. 公开接口（前台）

| 方法 | 路径 | 说明 | 状态 |
|------|------|------|------|
| GET | /api/songs | 歌曲列表（?page=&pageSize=&category=&keyword=） | 待实现 T6 |
| GET | /api/songs/:id | 歌曲详情 | 待实现 T7 |
| GET | /api/singers | 歌手列表（分页+搜索） | 待实现 T6 |
| GET | /api/singers/:id | 歌手详情 | 待实现 T7 |
| GET | /api/playlists | 歌单列表（分页+分类） | 待实现 T6 |
| GET | /api/playlists/:id | 歌单详情（含曲目） | 待实现 T7 |
| GET | /api/search | 全局搜索（?keyword=&type=song/singer/playlist） | 待实现 T8 |
| POST | /api/auth/register | 注册（用户名/密码/昵称，服务端校验） | 已实现 T3 ✔ |
| POST | /api/auth/login | 登录（返回 JWT token） | 已实现 T3 ✔ |

## 2. 用户接口（需 JWT，未登录 401）

| 方法 | 路径 | 说明 | 状态 |
|------|------|------|------|
| GET | /api/user/profile | 个人资料与收藏统计 | 已实现 T3 ✔ |
| GET | /api/user/reports | 听歌报告数据 | 待实现 T8 |
| POST | /api/favorites | 收藏/取消收藏歌曲 | 待实现 T8 |

## 3. AI 接口（需 JWT，服务端代理 Kimi）

| 方法 | 路径 | 说明 | 状态 |
|------|------|------|------|
| POST | /api/ai/chat | 听歌报告/推荐音乐/自然语言搜歌；Key 仅服务端环境变量；LLM 失败返回降级文案 | 待实现 T9 |

请求示例（待实现后补全真实示例）：

```json
{ "mode": "report", "question": "生成本周听歌报告" }
```

## 4. 后台接口（需管理员 JWT，未登录 401）

| 方法 | 路径 | 说明 | 状态 |
|------|------|------|------|
| POST | /api/admin/login | 后台登录 | 待实现 T10 |
| GET | /api/admin/songs | 歌曲分页列表（?page=&pageSize=&keyword=） | 待实现 T10 |
| POST | /api/admin/songs | 新增歌曲 | 待实现 T10 |
| PUT | /api/admin/songs/:id | 修改歌曲 | 待实现 T10 |
| DELETE | /api/admin/songs/:id | 删除歌曲 | 待实现 T10 |
| GET/POST/PUT/DELETE | /api/admin/singers… | 歌手同上 | 待实现 T10 |
| GET/POST/PUT/DELETE | /api/admin/playlists… | 歌单同上 | 待实现 T10 |
| GET | /api/admin/stats | 仪表盘统计（ECharts 数据源，真实聚合） | 待实现 T10 |
