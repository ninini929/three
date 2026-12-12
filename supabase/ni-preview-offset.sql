-- 文件名: supabase/ni-preview-offset.sql
-- 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-12
-- 说明: 每首试听片段在原曲中的起点（秒）。iTunes 规范默认 preview_start_index=45
--       （>75s 曲目）；个别歌曲厂商自定义了预览起点，按听到的首句对应 LRC 时间戳修正。
-- 执行: Supabase Dashboard SQL Editor 或 tools/ni-exec-preview-offset.ps1

ALTER TABLE ni_songs ADD COLUMN IF NOT EXISTS ni_preview_offset integer NOT NULL DEFAULT 45;

-- 实际修正（056，试听开头唱的第一句 ↔ LRC 时间戳反算）：
-- 25 海阔天空：试听开头为副歌"原諒我這一生不羈放縱愛自由"（LRC 70s）
-- 8 光年之外：试听开头为"我沒想到 為了你 我能瘋狂到"（LRC 65s）
UPDATE ni_songs SET ni_preview_offset = 70 WHERE ni_id = 25;
UPDATE ni_songs SET ni_preview_offset = 65 WHERE ni_id = 8;

-- 后续修正模板：试听开头唱的是 LRC 第 N 句 → offset = 那句的时间戳（秒）
-- UPDATE ni_songs SET ni_preview_offset = <秒> WHERE ni_id = <id>;
