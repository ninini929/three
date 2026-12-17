-- 文件名: supabase/ni-avatar-playlist.sql
-- 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-11
-- 说明: 素材统一（用户要求 050）——歌手头像与歌单封面派生为真实专辑图，不留占位 SVG。
--       歌手头像 = 该歌手播放量最高歌曲的封面（前端圆形裁切展示）；
--       歌单封面 = 前 4 首歌封面合成的 2x2 网格图（tools/ni-composite-playlists.js 本地合成）。
--       执行方式: powershell -ExecutionPolicy Bypass -File tools\ni-exec-avatars-playlists.ps1
--       （脚本按本地生成的 ni-playlist-N.jpg 动态生成下半段）

-- 1) 歌手头像
update ni_singers s
set ni_avatar = (
  select so.ni_cover from ni_songs so
  where so.ni_singer_id = s.ni_id
  order by so.ni_play_count desc
  limit 1
);

-- 2) 歌单封面（2x2 拼图，文件见 assets/images/covers/ni-playlist-{1..8}.jpg）
update ni_playlists set ni_cover = 'assets/images/covers/ni-playlist-1.jpg' where ni_id = 1;
update ni_playlists set ni_cover = 'assets/images/covers/ni-playlist-2.jpg' where ni_id = 2;
update ni_playlists set ni_cover = 'assets/images/covers/ni-playlist-3.jpg' where ni_id = 3;
update ni_playlists set ni_cover = 'assets/images/covers/ni-playlist-4.jpg' where ni_id = 4;
update ni_playlists set ni_cover = 'assets/images/covers/ni-playlist-5.jpg' where ni_id = 5;
update ni_playlists set ni_cover = 'assets/images/covers/ni-playlist-6.jpg' where ni_id = 6;
update ni_playlists set ni_cover = 'assets/images/covers/ni-playlist-7.jpg' where ni_id = 7;
update ni_playlists set ni_cover = 'assets/images/covers/ni-playlist-8.jpg' where ni_id = 8;
