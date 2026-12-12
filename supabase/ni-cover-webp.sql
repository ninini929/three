-- 文件名: supabase/ni-cover-webp.sql
-- 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-11
-- 说明: 封面体积优化（用户要求 050）：本地文件已转 webp（tools/ni-convert-covers.ps1），
--       将 DB 中封面/头像/歌单路径 .jpg 统一替换为 .webp。
-- 执行方式: powershell -ExecutionPolicy Bypass -File tools\ni-exec-cover-webp.ps1

update ni_songs set ni_cover = replace(ni_cover, '.jpg', '.webp') where ni_cover like '%.jpg';
update ni_singers set ni_avatar = replace(ni_avatar, '.jpg', '.webp') where ni_avatar like '%.jpg';
update ni_playlists set ni_cover = replace(ni_cover, '.jpg', '.webp') where ni_cover like '%.jpg';
