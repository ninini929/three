-- 文件名: supabase/ni-singer-enhance.sql
-- 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-15
-- 说明: 歌手页还原参考图所需的数据增强：
--       1) ni_singers 加 性别/粉丝数/已入驻/首字母 四列并填 15 位歌手数据
--       2) 新建 ni_follows 关注表（用户↔歌手，唯一约束，RLS 仅本人）
-- 执行: Supabase SQL Editor 或 tools/ni-exec-singer-enhance.ps1

-- ---------- 1. ni_singers 新列 ----------
ALTER TABLE ni_singers ADD COLUMN IF NOT EXISTS ni_gender   text    NOT NULL DEFAULT '男';
ALTER TABLE ni_singers ADD COLUMN IF NOT EXISTS ni_fans     bigint  NOT NULL DEFAULT 0;
ALTER TABLE ni_singers ADD COLUMN IF NOT EXISTS ni_verified boolean NOT NULL DEFAULT false;
ALTER TABLE ni_singers ADD COLUMN IF NOT EXISTS ni_initial  text    NOT NULL DEFAULT '#';

UPDATE ni_singers SET ni_gender = v.ni_gender, ni_fans = v.ni_fans, ni_verified = v.ni_verified, ni_initial = v.ni_initial
FROM (VALUES
  (1,  '男', 26083000, false, 'Z'),  -- 周杰伦
  (2,  '男', 14315000, true,  'L'),  -- 林俊杰
  (3,  '女', 15798000, true,  'D'),  -- 邓紫棋
  (4,  '男', 8524000,  false, 'C'),  -- 陈奕迅
  (5,  '男', 20223000, true,  'X'),  -- 薛之谦
  (6,  '女', 45200000, false, 'T'),  -- Taylor Swift
  (7,  '男', 11560000, false, 'E'),  -- Ed Sheeran
  (8,  '女', 8930000,  false, 'B'),  -- Billie Eilish
  (9,  '组合', 3610000, false, 'B'), -- Beyond
  (10, '男', 18930000, false, 'Z'),  -- 张学友
  (11, '女', 3114000,  true,  'W'),  -- 王菲
  (12, '组合', 22410000, false, 'W'),-- 五月天
  (13, '男', 12800000, false, 'A'),  -- Alan Walker
  (14, '男', 3210000,  false, 'J'),  -- 久石让
  (15, '组合', 48520000, false, 'B') -- BTS 防弹少年团
) AS v(ni_id, ni_gender, ni_fans, ni_verified, ni_initial)
WHERE ni_singers.ni_id = v.ni_id;

-- ---------- 2. ni_follows 关注表 ----------
CREATE TABLE IF NOT EXISTS ni_follows (
  ni_id        bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  ni_user_id   uuid   NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  ni_singer_id bigint NOT NULL REFERENCES ni_singers(ni_id) ON DELETE CASCADE,
  ni_created_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS ni_idx_follows_user_singer ON ni_follows(ni_user_id, ni_singer_id);
CREATE INDEX IF NOT EXISTS ni_idx_follows_singer ON ni_follows(ni_singer_id);
ALTER TABLE ni_follows ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "ni_follows_select_own" ON ni_follows;
DROP POLICY IF EXISTS "ni_follows_insert_own" ON ni_follows;
DROP POLICY IF EXISTS "ni_follows_delete_own" ON ni_follows;
CREATE POLICY "ni_follows_select_own" ON ni_follows FOR SELECT USING (ni_user_id = auth.uid());
CREATE POLICY "ni_follows_insert_own" ON ni_follows FOR INSERT WITH CHECK (ni_user_id = auth.uid());
CREATE POLICY "ni_follows_delete_own" ON ni_follows FOR DELETE USING (ni_user_id = auth.uid());
