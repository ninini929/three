<!--
  文件名: database.md
  作者: 倪铭浩 (niminghao)
  学号: 24001010611
  时间: 2026-12-05
  说明: 数据库设计文档。已随 T1 建表完成，使用 Node.js 内置 node:sqlite（无需原生编译）。
-->

# 数据库设计文档（SQLite）

数据库文件：`server/data/ni_music.db`（已被 .gitignore 排除，不入库）
驱动：Node.js 内置 `node:sqlite` 模块（Node 22+ 自带，连接封装见 server/db/ni-db.js）
种子数据：`node server/db/ni-seed.js`（重建全部数据）
当前状态（2026-12-05 实测）：ni_users=1 / ni_admins=1 / ni_singers=15 / ni_songs=40 /
ni_playlists=8 / ni_playlist_songs=61 / ni_favorites=5 / ni_play_logs=210
内置账号：演示用户 ni_demo / ni_demo123；后台管理员 ni_admin / ni_admin123（bcrypt 哈希）

所有表名、字段名以 `ni` 前缀命名。

## 1. 表结构

### ni_users（前台用户）
| 字段 | 类型 | 说明 |
|------|------|------|
| ni_id | INTEGER PK | 自增主键 |
| ni_username | TEXT UNIQUE | 用户名 |
| ni_password_hash | TEXT | bcrypt 哈希 |
| ni_nickname | TEXT | 昵称 |
| ni_avatar | TEXT | 头像路径（本地资源） |
| ni_created_at | TEXT | 注册时间 |

### ni_admins（后台管理员）
| 字段 | 类型 | 说明 |
|------|------|------|
| ni_id | INTEGER PK | 自增主键 |
| ni_username | TEXT UNIQUE | 管理员账号 |
| ni_password_hash | TEXT | bcrypt 哈希 |
| ni_created_at | TEXT | 创建时间 |

### ni_singers（歌手）
ni_id / ni_name / ni_avatar / ni_intro / ni_region

### ni_songs（歌曲）
ni_id / ni_title / ni_singer_id(FK) / ni_album / ni_duration / ni_cover / ni_audio / ni_category / ni_play_count / ni_created_at

### ni_playlists（歌单）
ni_id / ni_title / ni_cover / ni_description / ni_category / ni_created_at

### ni_playlist_songs（歌单-歌曲关联）
ni_id / ni_playlist_id(FK) / ni_song_id(FK) / ni_sort

### ni_favorites（收藏）
ni_id / ni_user_id(FK) / ni_song_id(FK) / ni_created_at

### ni_play_logs（播放日志，支撑听歌报告与仪表盘统计）
ni_id / ni_user_id(FK) / ni_song_id(FK) / ni_played_at

## 2. 种子数据计划（T1）
- 歌手 ≈ 15 条、歌曲 ≈ 40 条、歌单 ≈ 8 条、播放日志 ≈ 200 条（近 7 天分布，供统计图表）

## 3. 建表 SQL（T1 实现后补全完整语句与索引）
