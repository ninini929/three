-- 文件名: supabase/ni-duration-fix.sql
-- 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-10
-- 说明: P0#4 时长统一。本地音频为 4 秒样音，将 ni_songs.ni_duration 统一改为 4，
--       与实际音频一致；前端播放页 loadedmetadata 后以真实 duration 为准。
--       执行方式: tools 一键脚本或 SQL Editor。

update public.ni_songs set ni_duration = 4 where ni_duration <> 4;
