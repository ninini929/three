-- 文件名: supabase/ni-fix-auth-users.sql
-- 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-07
-- 说明: 修复 GoTrue "Database error finding users" —— 删除通过 SQL 直插 auth.users 的行
--       （缺少 auth.identities 关联导致 GoTrue 查询 500）。演示账号改由
--       tools/ni-create-demo-users.ps1 通过 Admin API 重建（自动补 identities）。
--       执行方式: Supabase Dashboard → SQL Editor → 粘贴执行。
--       注意: ni_profiles / ni_favorites / ni_play_logs 对 auth.users 有 ON DELETE CASCADE，
--       删除用户会级联清空其资料/收藏/播放日志，随后由脚本重新补种。

delete from auth.users where email in
  ('ni-demo@example.com', 'ni-admin@example.com', 'ni-probe@example.com');

select '剩余 auth.users 数' as item, count(*) as value from auth.users;
