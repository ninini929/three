-- 文件名: supabase/ni-seed.sql
-- 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-07
-- 说明: 种子数据（T1R）。须在 ni-schema.sql 之后执行，可重复执行（先清空再插入）。
--       内容: 歌手15 / 歌曲40 / 歌单8 / 歌单歌曲约64 / 播放日志210 / 演示用户与后台管理员。
--       内置账号: 演示用户 ni-demo@example.com / ni_demo123
--                后台管理员 ni-admin@example.com / ni_admin123（ni_role='admin'）
--       执行方式: Supabase Dashboard → SQL Editor → 粘贴本文件全部内容 → Run。

create extension if not exists pgcrypto with schema extensions;

-- ============ 1. 清空旧数据（幂等重跑） ============
truncate table public.ni_play_logs, public.ni_favorites, public.ni_playlist_songs,
               public.ni_playlists, public.ni_songs, public.ni_singers
restart identity cascade;

-- ============ 2. 歌手（15） ============
insert into public.ni_singers (ni_name, ni_region, ni_intro, ni_avatar) values
('周杰伦','华语','华语流行乐坛标志性唱作人，代表作《七里香》《晴天》。','assets/images/ni-singer-1.svg'),
('林俊杰','华语','新加坡唱作歌手，代表作《江南》《修炼爱情》。','assets/images/ni-singer-2.svg'),
('邓紫棋','华语','创作型女歌手，代表作《光年之外》《泡沫》。','assets/images/ni-singer-3.svg'),
('陈奕迅','粤语','香港歌手，代表作《十年》《孤勇者》。','assets/images/ni-singer-4.svg'),
('薛之谦','华语','唱作人，代表作《演员》《认真的雪》。','assets/images/ni-singer-5.svg'),
('Taylor Swift','欧美','美国流行天后，代表作《Love Story》《Anti-Hero》。','assets/images/ni-singer-6.svg'),
('Ed Sheeran','欧美','英国创作歌手，代表作《Shape of You》《Perfect》。','assets/images/ni-singer-7.svg'),
('Billie Eilish','欧美','美国新生代歌手，代表作《Bad Guy》。','assets/images/ni-singer-8.svg'),
('Beyond','粤语','香港摇滚乐队，代表作《海阔天空》《光辉岁月》。','assets/images/ni-singer-9.svg'),
('张学友','粤语','歌神，代表作《吻别》《一千个伤心的理由》。','assets/images/ni-singer-10.svg'),
('王菲','华语','天后歌手，代表作《红豆》《传奇》。','assets/images/ni-singer-11.svg'),
('五月天','华语','台湾摇滚乐队，代表作《倔强》《突然好想你》。','assets/images/ni-singer-12.svg'),
('Alan Walker','电子','挪威电子音乐制作人，代表作《Faded》。','assets/images/ni-singer-13.svg'),
('久石让','轻音乐','日本作曲家，宫崎骏电影配乐大师。','assets/images/ni-singer-14.svg'),
('BTS 防弹少年团','日韩','韩国男子组合，代表作《Dynamite》。','assets/images/ni-singer-15.svg');

-- ============ 3. 歌曲（40） ============
insert into public.ni_songs (ni_title, ni_singer_id, ni_album, ni_duration, ni_cover, ni_audio, ni_category, ni_play_count) values
('晴天',        (select ni_id from public.ni_singers where ni_name='周杰伦'),'叶惠美',269,'assets/images/ni-song-1.svg','assets/audio/ni-song-1.wav','华语流行',982300),
('七里香',      (select ni_id from public.ni_singers where ni_name='周杰伦'),'七里香',289,'assets/images/ni-song-2.svg','assets/audio/ni-song-2.wav','华语流行',876500),
('稻香',        (select ni_id from public.ni_singers where ni_name='周杰伦'),'魔杰座',223,'assets/images/ni-song-3.svg','assets/audio/ni-song-3.wav','华语流行',765400),
('告白气球',    (select ni_id from public.ni_singers where ni_name='周杰伦'),'周杰伦的床边故事',215,'assets/images/ni-song-4.svg','assets/audio/ni-song-4.wav','华语流行',654300),
('江南',        (select ni_id from public.ni_singers where ni_name='林俊杰'),'第二天堂',262,'assets/images/ni-song-5.svg','assets/audio/ni-song-5.wav','华语流行',543200),
('修炼爱情',    (select ni_id from public.ni_singers where ni_name='林俊杰'),'因你而在',276,'assets/images/ni-song-6.svg','assets/audio/ni-song-6.wav','华语流行',498700),
('那些你很冒险的梦',(select ni_id from public.ni_singers where ni_name='林俊杰'),'学不会',283,'assets/images/ni-song-7.svg','assets/audio/ni-song-7.wav','华语流行',452100),
('光年之外',    (select ni_id from public.ni_singers where ni_name='邓紫棋'),'光年之外',235,'assets/images/ni-song-8.svg','assets/audio/ni-song-8.wav','华语流行',889900),
('泡沫',        (select ni_id from public.ni_singers where ni_name='邓紫棋'),'Xposed',247,'assets/images/ni-song-9.svg','assets/audio/ni-song-9.wav','华语流行',567800),
('句号',        (select ni_id from public.ni_singers where ni_name='邓紫棋'),'摩天动物园',231,'assets/images/ni-song-10.svg','assets/audio/ni-song-10.wav','华语流行',432100),
('十年',        (select ni_id from public.ni_singers where ni_name='陈奕迅'),'黑·白·灰',208,'assets/images/ni-song-11.svg','assets/audio/ni-song-11.wav','粤语经典',786500),
('孤勇者',      (select ni_id from public.ni_singers where ni_name='陈奕迅'),'孤勇者',254,'assets/images/ni-song-12.svg','assets/audio/ni-song-12.wav','华语流行',956700),
('富士山下',    (select ni_id from public.ni_singers where ni_name='陈奕迅'),'What''s Going On...?',258,'assets/images/ni-song-13.svg','assets/audio/ni-song-13.wav','粤语经典',498300),
('演员',        (select ni_id from public.ni_singers where ni_name='薛之谦'),'绅士',246,'assets/images/ni-song-14.svg','assets/audio/ni-song-14.wav','华语流行',876500),
('认真的雪',    (select ni_id from public.ni_singers where ni_name='薛之谦'),'薛之谦',245,'assets/images/ni-song-15.svg','assets/audio/ni-song-15.wav','华语流行',398600),
('暧昧',        (select ni_id from public.ni_singers where ni_name='薛之谦'),'渡',254,'assets/images/ni-song-16.svg','assets/audio/ni-song-16.wav','华语流行',465200),
('Love Story',  (select ni_id from public.ni_singers where ni_name='Taylor Swift'),'Fearless',235,'assets/images/ni-song-17.svg','assets/audio/ni-song-17.wav','欧美',654300),
('Anti-Hero',   (select ni_id from public.ni_singers where ni_name='Taylor Swift'),'Midnights',260,'assets/images/ni-song-18.svg','assets/audio/ni-song-18.wav','欧美',587400),
('Blank Space', (select ni_id from public.ni_singers where ni_name='Taylor Swift'),'1989',231,'assets/images/ni-song-19.svg','assets/audio/ni-song-19.wav','欧美',543200),
('Shape of You',(select ni_id from public.ni_singers where ni_name='Ed Sheeran'),'÷ (Divide)',233,'assets/images/ni-song-20.svg','assets/audio/ni-song-20.wav','欧美',998700),
('Perfect',     (select ni_id from public.ni_singers where ni_name='Ed Sheeran'),'÷ (Divide)',263,'assets/images/ni-song-21.svg','assets/audio/ni-song-21.wav','欧美',765400),
('Thinking Out Loud',(select ni_id from public.ni_singers where ni_name='Ed Sheeran'),'x (Multiply)',281,'assets/images/ni-song-22.svg','assets/audio/ni-song-22.wav','欧美',498700),
('Bad Guy',     (select ni_id from public.ni_singers where ni_name='Billie Eilish'),'WHEN WE ALL FALL ASLEEP...',194,'assets/images/ni-song-23.svg','assets/audio/ni-song-23.wav','欧美',876500),
('Ocean Eyes',  (select ni_id from public.ni_singers where ni_name='Billie Eilish'),'dont smile at me',212,'assets/images/ni-song-24.svg','assets/audio/ni-song-24.wav','欧美',452100),
('海阔天空',    (select ni_id from public.ni_singers where ni_name='Beyond'),'乐与怒',326,'assets/images/ni-song-25.svg','assets/audio/ni-song-25.wav','粤语经典',956700),
('光辉岁月',    (select ni_id from public.ni_singers where ni_name='Beyond'),'命运派对',296,'assets/images/ni-song-26.svg','assets/audio/ni-song-26.wav','粤语经典',812300),
('真的爱你',    (select ni_id from public.ni_singers where ni_name='Beyond'),'Beyond IV',279,'assets/images/ni-song-27.svg','assets/audio/ni-song-27.wav','粤语经典',687500),
('吻别',        (select ni_id from public.ni_singers where ni_name='张学友'),'吻别',289,'assets/images/ni-song-28.svg','assets/audio/ni-song-28.wav','粤语经典',765400),
('一千个伤心的理由',(select ni_id from public.ni_singers where ni_name='张学友'),'真爱新曲+精选',276,'assets/images/ni-song-29.svg','assets/audio/ni-song-29.wav','粤语经典',543200),
('红豆',        (select ni_id from public.ni_singers where ni_name='王菲'),'唱游',258,'assets/images/ni-song-30.svg','assets/audio/ni-song-30.wav','华语流行',654300),
('传奇',        (select ni_id from public.ni_singers where ni_name='王菲'),'传奇',274,'assets/images/ni-song-31.svg','assets/audio/ni-song-31.wav','华语流行',587600),
('倔强',        (select ni_id from public.ni_singers where ni_name='五月天'),'神的孩子都在跳舞',276,'assets/images/ni-song-32.svg','assets/audio/ni-song-32.wav','摇滚',765400),
('突然好想你',  (select ni_id from public.ni_singers where ni_name='五月天'),'后青春期的诗',293,'assets/images/ni-song-33.svg','assets/audio/ni-song-33.wav','摇滚',698300),
('温柔',        (select ni_id from public.ni_singers where ni_name='五月天'),'爱情万岁',289,'assets/images/ni-song-34.svg','assets/audio/ni-song-34.wav','摇滚',543200),
('Faded',       (select ni_id from public.ni_singers where ni_name='Alan Walker'),'Different World',212,'assets/images/ni-song-35.svg','assets/audio/ni-song-35.wav','电子音乐',998800),
('Alone',       (select ni_id from public.ni_singers where ni_name='Alan Walker'),'Alone',162,'assets/images/ni-song-36.svg','assets/audio/ni-song-36.wav','电子音乐',654300),
('Summer',      (select ni_id from public.ni_singers where ni_name='久石让'),'菊次郎的夏天',254,'assets/images/ni-song-37.svg','assets/audio/ni-song-37.wav','轻音乐',786500),
('天空之城',    (select ni_id from public.ni_singers where ni_name='久石让'),'天空之城原声带',246,'assets/images/ni-song-38.svg','assets/audio/ni-song-38.wav','轻音乐',898600),
('Dynamite',    (select ni_id from public.ni_singers where ni_name='BTS 防弹少年团'),'Dynamite',199,'assets/images/ni-song-39.svg','assets/audio/ni-song-39.wav','日韩',876500),
('Butter',      (select ni_id from public.ni_singers where ni_name='BTS 防弹少年团'),'Butter',172,'assets/images/ni-song-40.svg','assets/audio/ni-song-40.wav','日韩',698400);

-- ============ 4. 歌单（8） ============
insert into public.ni_playlists (ni_title, ni_category, ni_description, ni_cover) values
('华语经典 · 岁月留声','华语','穿越时光的华语金曲，重温经典旋律。','assets/images/ni-playlist-1.svg'),
('深夜学习 · 专注陪伴','轻音乐','轻音乐与白噪音，陪你度过每一个专注的夜晚。','assets/images/ni-playlist-2.svg'),
('欧美热榜 · 环球节拍','欧美','最热欧美单曲精选，感受环球音乐节拍。','assets/images/ni-playlist-3.svg'),
('粤语怀旧 · 光辉岁月','粤语','致敬香港乐坛黄金年代。','assets/images/ni-playlist-4.svg'),
('运动充电 · 能量满格','电子','高能电子乐，跑步健身必备 BGM。','assets/images/ni-playlist-5.svg'),
('午后咖啡 · 慢生活','轻音乐','慵懒午后，一杯咖啡一首歌。','assets/images/ni-playlist-6.svg'),
('K-Pop 派对','日韩','韩流舞曲集合，派对气氛拉满。','assets/images/ni-playlist-7.svg'),
('摇滚青春 · 不散场','摇滚','摇滚不死，青春万岁。','assets/images/ni-playlist-8.svg');

-- ============ 5. 歌单-歌曲关联（每个歌单 8 首，确定性分配，可重现） ============
insert into public.ni_playlist_songs (ni_playlist_id, ni_song_id, ni_sort)
select p.ni_id, ranked.ni_id, k.n
from public.ni_playlists p
cross join generate_series(1, 8) as k(n)
join lateral (
  select ni_id from (
    select ni_id, row_number() over (order by ni_id) as rn
    from public.ni_songs
  ) t
  where t.rn = ((p.ni_id - 1) * 5 + k.n - 1) % 40 + 1
) ranked on true;

-- ============ 6. 内置账号（改由 Admin API 创建，勿用 SQL 直插 auth.users） ============
-- 注意: SQL 直插 auth.users 缺少 auth.identities 关联，会导致 GoTrue 查询 500
--       （登录报 "Database error finding users"）。
-- 演示账号改由脚本 tools/ni-create-demo-users.ps1 通过 Admin API 创建：
--   演示用户 ni-demo@example.com / ni_demo123（ni_role='user'）
--   后台管理员 ni-admin@example.com / ni_admin123（ni_role='admin'）
-- 本文件第 7/8 节的播放日志与收藏依赖演示用户存在，请先运行上述脚本再执行本文件，
-- 或直接使用脚本第 3/4 步的 REST 补种（等效实现）。

-- ============ 7. 播放日志（210 条，近7天，85% 归属演示用户） ============
insert into public.ni_play_logs (ni_user_id, ni_song_id, ni_played_at)
select case when random() < 0.85
            then (select id from auth.users where email = 'ni-demo@example.com') end,
       s.ni_id,
       now() - (random() * interval '7 days')
from generate_series(1, 210) as g(n)
join lateral (
  select ni_id from public.ni_songs order by random() limit 1
) s on true;

-- ============ 8. 演示收藏（5 首） ============
insert into public.ni_favorites (ni_user_id, ni_song_id)
select u.id, s.ni_id
from auth.users u
join public.ni_songs s on s.ni_id in (1, 5, 12, 25, 35)
where u.email = 'ni-demo@example.com'
on conflict (ni_user_id, ni_song_id) do nothing;

-- ============ 9. 结果统计 ============
select 'ni_singers' as tbl, count(*) from public.ni_singers
union all select 'ni_songs', count(*) from public.ni_songs
union all select 'ni_playlists', count(*) from public.ni_playlists
union all select 'ni_playlist_songs', count(*) from public.ni_playlist_songs
union all select 'ni_profiles', count(*) from public.ni_profiles
union all select 'ni_favorites', count(*) from public.ni_favorites
union all select 'ni_play_logs', count(*) from public.ni_play_logs;
