<!--
  文件名: database.md
  作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-10
  说明: 数据库设计文档（与代码实现对齐）。后端为 Supabase Postgres（路径 B），
        7 张业务表 + RLS 行级安全。建表/策略 SQL 见 backend/supabase/ni-schema.sql，
        种子数据见 backend/supabase/ni-seed.sql（ni-seed-songs.sql 为歌曲种子脚本）。
        所有表名、字段名以 ni 前缀命名。
-->

# 数据库设计文档（Supabase Postgres）

数据库：Supabase 托管 Postgres（项目 ref：kcrtuxumkuvyygxsochv，本地不落库文件）
建表与 RLS：`backend/supabase/ni-schema.sql`（Dashboard SQL Editor 执行）
种子数据：`backend/supabase/ni-seed.sql`；歌曲补充：`backend/supabase/ni-seed-songs.sql`；
歌词列与数据：`backend/supabase/ni-lyric-update.sql`（P0#2，ni_lyric 列 + 自写占位 LRC）；
真实素材入库：`ni-real-assets.sql`（81 张专辑原版封面 + 68 首原版歌词，045）→
`ni-audio-preview.sql`（原版 30 秒试听 81 首，ni_duration=30）→
`ni-lyric-fix.sql`（补 7 首人声歌原版歌词，050）→
`ni-avatar-playlist.sql`（歌手头像派生 + 歌单 2x2 拼图封面）→
`ni-cover-webp.sql`（封面路径 .jpg → .webp）

当前数据量（2026-12-11 实测）：ni_profiles=3 / ni_singers=15 / ni_songs=81 /
ni_playlists=8 / ni_playlist_songs≈60 / ni_favorites=4 / ni_play_logs=261

内置账号（Supabase Auth 邮箱注册，角色存 ni_profiles.ni_role）：
- 演示用户：ni-demo@example.com / ni_demo123（role=user）
- 管理员：ni-admin@example.com / ni_admin123（role=admin）

## 1. 表结构（7 张）

### ni_profiles（用户资料，1:1 关联 auth.users）
| 字段 | 类型 | 说明 |
|------|------|------|
| ni_id | uuid PK | = auth.users.id，级联删除 |
| ni_nickname | text | 昵称（默认 ''） |
| ni_avatar | text | 头像路径（本地资源） |
| ni_role | text | 'user' \| 'admin'，后台接口按此鉴权 |
| ni_created_at | timestamptz | 注册时间 |

### ni_singers（歌手）
ni_id(bigint identity PK) / ni_name / ni_avatar / ni_intro / ni_region(默认'华语') / ni_created_at

### ni_songs（歌曲）
ni_id(PK) / ni_title / ni_singer_id(FK→ni_singers) / ni_album / ni_duration(秒，30 秒试听为 30) /
ni_cover / ni_audio / ni_category(默认'华语流行') / ni_play_count / ni_lyric(原版 LRC，纯音乐为空) / ni_created_at

### ni_playlists（歌单）
ni_id(PK) / ni_title / ni_cover / ni_description / ni_category(默认'推荐') / ni_created_at

### ni_playlist_songs（歌单-歌曲关联）
ni_id(PK) / ni_playlist_id(FK, 级联删除) / ni_song_id(FK) / ni_sort

### ni_favorites（收藏，唯一约束 ni_user_id+ni_song_id）
ni_id(PK) / ni_user_id(FK→auth.users, 级联删除) / ni_song_id(FK) / ni_created_at

### ni_play_logs（播放日志，支撑听歌报告与仪表盘统计）
ni_id(PK) / ni_user_id(FK→auth.users，可为 null=匿名播放) / ni_song_id(FK) / ni_played_at

## 2. 索引

ni_idx_songs_singer(ni_songs.ni_singer_id) / ni_idx_songs_category(ni_category) /
ni_idx_ps_playlist(ni_playlist_songs.ni_playlist_id) / ni_idx_fav_user(ni_favorites.ni_user_id) /
ni_idx_logs_user / ni_idx_logs_time(ni_play_logs.ni_played_at)

## 3. RLS 行级安全（全部 7 表启用）

| 表 | SELECT | INSERT/UPDATE/DELETE |
|----|--------|----------------------|
| ni_singers / ni_songs / ni_playlists / ni_playlist_songs | 所有人（公开读策略） | 仅 service_role（经 ni-admin Edge Function） |
| ni_profiles | 仅本人（ni_id = auth.uid()） | 仅本人 |
| ni_favorites | 仅本人 | 仅本人 |
| ni_play_logs | 仅本人 | 仅本人（匿名统计经 service_role） |

## 4. 说明
- 用户身份不建本地用户表：注册/登录由 Supabase Auth（auth.users）完成，
  业务侧资料放 ni_profiles（含 admin 角色），与铁律"接口未登录 401"配套。
- 歌曲音频统一为本地 30 秒原版试听 m4a（64kbps 单声道），ni_duration=30 与实际一致。
- 歌手头像为该歌手播放量最高歌曲的专辑封面（前端圆形展示）；歌单封面为
  前 4 首歌封面合成的 2x2 网格图（backend/tools/ni-composite-playlists.js 本地合成）。
- 专辑封面/歌词/音频仅用于课程学习演示，版权归原权利人所有。
