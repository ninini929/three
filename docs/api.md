<!--
  文件名: api.md
  作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-10
  说明: 接口文档（与代码实现对齐）。后端为 Supabase（路径 B）：
        公开读取统一走 ni-api Edge Function；后台管理走 ni-admin；
        AI 走 ni-ai；登录注册用 Supabase Auth；收藏/播放日志由前端经 PostgREST
        直写（RLS 仅本人）。所有响应统一 {code, message, data}。
-->

# API 接口文档

统一响应格式：

```json
{ "code": 0, "message": "ok", "data": {} }
```

code 约定：0 成功 / 400 参数错误 / 401 未登录或登录态无效 / 403 无权限（非管理员）/
404 不存在 / 405 方法不支持 / 500 服务异常。

Base URL（Supabase 项目）：`https://kcrtuxumkuvyygxsochv.supabase.co`
Edge Function 路径：`/functions/v1/{ni-api|ni-admin|ni-ai}`，请求方式一律 `POST`，
Content-Type: application/json，需要携带 anon key（公开客户端凭据）：
`apikey: <SUPABASE_ANON_KEY>`。前端封装见 `assets/js/ni-common.js` 的 `niApiFn`。

## 1. 公开数据接口（ni-api，匿名可读，无需用户登录）

POST `/functions/v1/ni-api`，请求体：

```json
{ "ni_action": "list | detail | search", "ni_entity": "songs | singers | playlists", "ni_params": {} }
```

| ni_action | ni_entity | ni_params | 说明 |
|-----------|-----------|-----------|------|
| list | songs | page, page_size(≤100), kw, ni_category, ni_singer_id | 歌曲分页列表，按播放量降序 |
| list | singers | page, page_size, kw, ni_region | 歌手分页列表 |
| list | playlists | page, page_size, kw, ni_category | 歌单分页列表 |
| detail | songs | ni_id | 歌曲详情（含 ni_lyric LRC 歌词） |
| detail | singers | ni_id | 歌手详情 + data.songs 该歌手全部歌曲 |
| detail | playlists | ni_id | 歌单详情 + data.songs 曲目列表（按 ni_sort） |
| search | songs/singers/playlists | kw, limit(≤50) | 关键词搜索（歌曲会连带匹配歌手名） |

list/search 统一返回 `data:{list, total, page, page_size}`；detail 返回 `data:{item, songs?}`。

请求示例（歌曲列表）：

```json
POST /functions/v1/ni-api
{ "ni_action": "list", "ni_entity": "songs", "ni_params": { "page": 1, "page_size": 12 } }
```

响应示例（节选）：

```json
{
  "code": 0, "message": "ok",
  "data": {
    "list": [
      { "ni_id": 1, "ni_title": "晴天", "ni_cover": "assets/images/covers/ni-cover-1.webp",
        "ni_audio": "assets/audio/ni-audio-1.m4a", "ni_category": "华语流行",
        "ni_duration": 30, "ni_play_count": 98210, "ni_lyric": "[00:28.90]故事的小黃花…",
        "ni_singers": { "ni_name": "周杰伦" } }
    ],
    "total": 81, "page": 1, "page_size": 12
  }
}
```

说明：封面为真实专辑图本地存储（webp/jpg），音频为原版 30 秒试听（本地 m4a），
ni_lyric 为原版 LRC 歌词；三者在初始化 SQL（ni-real-assets.sql / ni-audio-preview.sql /
ni-lyric-fix.sql）中写入。

错误示例：`{ "code": 404, "message": "歌曲不存在或已下架", "data": null }`。

## 2. 认证接口（Supabase Auth，前端 supabase-js 调用）

| 接口 | 端点 | 说明 |
|------|------|------|
| 注册 | POST `/auth/v1/signup` | { email, password, data:{ ni_nickname } }；昵称写入 user_metadata，登录后同步 ni_profiles |
| 登录 | POST `/auth/v1/token?grant_type=password` | { email, password }；返回 access_token（JWT），前端存 localStorage（ni_token/ni_user） |
| 登出 | POST `/auth/v1/logout` | 携带 Bearer token |
| 获取用户 | GET `/auth/v1/user` | 携带 Bearer token |

前端逻辑见 `assets/js/ni-login.js` / `ni-register.js`；登录成功后支持
`login.html?ni_redirect=admin.html` 回跳后台（P0#3）。

## 3. 用户数据写入（PostgREST 直写，RLS 仅本人）

前端 `ni-common.js` 持用户 JWT 直接调用 PostgREST（`/rest/v1/...`）：

| 表 | 操作 | RLS 规则 |
|----|------|----------|
| ni_favorites | SELECT / INSERT / DELETE | 仅 ni_user_id = auth.uid() 的行 |
| ni_play_logs | SELECT / INSERT / DELETE | 仅本人记录；匿名播放不落库 |
| ni_profiles | SELECT / INSERT / UPDATE | 仅本人资料 |

示例：新增收藏

```
POST /rest/v1/ni_favorites
Headers: Authorization: Bearer <用户JWT>, apikey: <anon key>, Prefer: return=minimal
Body: { "ni_song_id": 1 }
冲突（重复收藏）返回 409，前端捕获后按取消收藏处理（DELETE）。
```

## 4. AI 接口（ni-ai，需用户登录）

POST `/functions/v1/ni-ai`，Header 需 `Authorization: Bearer <用户JWT>`（未登录 401）。

| ni_action | 说明 |
|-----------|------|
| chat | 自然语言搜歌/推荐音乐，body: { "ni_action": "chat", "ni_prompt": "想听安静的钢琴曲" } |
| report | 听歌报告（基于本人 ni_play_logs 真实统计 + Kimi 生成文案），body: { "ni_action": "report" } |

响应示例（chat，节选）：

```json
{ "code": 0, "message": "ok", "data": { "ni_reply": "为你推荐：《安静的夜》…", "ni_songs": [ ... ] } }
```

Kimi Key 仅存于 Supabase secrets（部署注入）与本地 .env，绝不进前端代码（铁律6）。

## 5. 后台管理接口（ni-admin，需管理员 JWT，未登录 401 / 非管理员 403）

POST `/functions/v1/ni-admin`，Header：`Authorization: Bearer <管理员JWT>`。
管理员判定：ni_profiles.ni_role = 'admin'（service_role 查询）。

| ni_action | ni_entity | ni_params | 说明 |
|-----------|-----------|-----------|------|
| list | songs/singers/playlists | page, page_size, kw | 后台分页列表 |
| create | songs/singers/playlists | 各实体字段 | 新增 |
| update | 同上 | ni_id + 字段 | 修改 |
| delete | 同上 | ni_id | 删除 |
| stats | （可省略） | — | 仪表盘统计（ECharts 数据源，真实聚合） |

请求示例（新增歌曲）：

```json
{ "ni_action": "create", "ni_entity": "songs",
  "ni_params": { "ni_title": "测试歌曲", "ni_singer_id": 1, "ni_category": "华语流行",
                 "ni_cover": "assets/images/covers/ni-cover-40.webp", "ni_audio": "assets/audio/ni-audio-40.m4a",
                 "ni_duration": 30 } }
```

stats 响应结构：

```json
{ "code": 0, "message": "ok", "data": {
  "ni_totals": { "ni_songs": 81, "ni_singers": 15, "ni_playlists": 8,
                 "ni_users": 3, "ni_favorites": 4, "ni_play_logs": 261 },
  "ni_category_dist": [ { "ni_category": "华语流行", "ni_count": 30 } ],
  "ni_daily_plays":   [ { "ni_date": "2026-12-04", "ni_count": 42 } ],
  "ni_trend_truncated": false
} }
```
