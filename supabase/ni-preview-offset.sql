-- 文件名: supabase/ni-preview-offset.sql
-- 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-12
-- 说明: 每首试听片段在原曲中的起点（秒）。iTunes 规范默认 preview_start_index=45
--       （>75s 曲目）；个别歌曲厂商自定义了预览起点，按听到的首句对应 LRC 时间戳修正。
-- 执行: Supabase Dashboard SQL Editor 或 tools/ni-exec-preview-offset.ps1

ALTER TABLE ni_songs ADD COLUMN IF NOT EXISTS ni_preview_offset integer NOT NULL DEFAULT 45;

-- 修正示例：某首歌试听开头唱的是 LRC 第 N 句，offset = 那句的时间戳（秒）
-- UPDATE ni_songs SET ni_preview_offset = 63 WHERE ni_id = 12;
