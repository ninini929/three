/**
 * 文件名: server/db/ni-seed.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-05
 * 说明: 种子数据脚本。运行 `node server/db/ni-seed.js` 重建全部数据（先清空再插入）。
 *       含演示用户 ni_demo / ni_demo123 与后台管理员 ni_admin / ni_admin123（bcrypt 哈希）。
 *       音频/图片为本地占位路径，实际占位资源在 T2 生成。
 */
const bcrypt = require('bcryptjs');
const niDb = require('./ni-db');

// ---------- 清空（按外键依赖顺序） ----------
niDb.exec(`
DELETE FROM ni_play_logs;
DELETE FROM ni_favorites;
DELETE FROM ni_playlist_songs;
DELETE FROM ni_playlists;
DELETE FROM ni_songs;
DELETE FROM ni_singers;
DELETE FROM ni_users;
DELETE FROM ni_admins;
DELETE FROM sqlite_sequence WHERE name LIKE 'ni_%';
`);

// ---------- 用户与管理员 ----------
const niUserInsert = niDb.prepare(
  'INSERT INTO ni_users (ni_username, ni_password_hash, ni_nickname, ni_avatar) VALUES (?,?,?,?)'
);
niUserInsert.run('ni_demo', bcrypt.hashSync('ni_demo123', 10), '演示用户', 'assets/images/ni-avatar-demo.svg');

const niAdminInsert = niDb.prepare(
  'INSERT INTO ni_admins (ni_username, ni_password_hash) VALUES (?,?)'
);
niAdminInsert.run('ni_admin', bcrypt.hashSync('ni_admin123', 10));

// ---------- 歌手（15 位） ----------
const niSingers = [
  ['周杰伦', '华语', '华语流行乐坛标志性唱作人，代表作《七里香》《晴天》。'],
  ['林俊杰', '华语', '新加坡唱作歌手，代表作《江南》《修炼爱情》。'],
  ['邓紫棋', '华语', '创作型女歌手，代表作《光年之外》《泡沫》。'],
  ['陈奕迅', '粤语', '香港歌手，代表作《十年》《孤勇者》。'],
  ['薛之谦', '华语', '唱作人，代表作《演员》《认真的雪》。'],
  ['Taylor Swift', '欧美', '美国流行天后，代表作《Love Story》《Anti-Hero》。'],
  ['Ed Sheeran', '欧美', '英国创作歌手，代表作《Shape of You》《Perfect》。'],
  ['Billie Eilish', '欧美', '美国新生代歌手，代表作《Bad Guy》。'],
  ['Beyond', '粤语', '香港摇滚乐队，代表作《海阔天空》《光辉岁月》。'],
  ['张学友', '粤语', '歌神，代表作《吻别》《一千个伤心的理由》。'],
  ['王菲', '华语', '天后歌手，代表作《红豆》《传奇》。'],
  ['五月天', '华语', '台湾摇滚乐队，代表作《倔强》《突然好想你》。'],
  ['Alan Walker', '电子', '挪威电子音乐制作人，代表作《Faded》。'],
  ['久石让', '轻音乐', '日本作曲家，宫崎骏电影配乐大师。'],
  [' BTS 防弹少年团', '日韩', '韩国男子组合，代表作《Dynamite》。']
];
const niSingerInsert = niDb.prepare(
  'INSERT INTO ni_singers (ni_name, ni_region, ni_intro, ni_avatar) VALUES (?,?,?,?)'
);
const niSingerIds = niSingers.map((s, i) =>
  niSingerInsert.run(s[0], s[1], s[2], `assets/images/ni-singer-${i + 1}.svg`).lastInsertRowid
);

// ---------- 歌曲（40 首） ----------
// [标题, 歌手下标(0起), 专辑, 时长秒, 分类, 播放量]
const niSongs = [
  ['晴天', 0, '叶惠美', 269, '华语流行', 982300],
  ['七里香', 0, '七里香', 289, '华语流行', 876500],
  ['稻香', 0, '魔杰座', 223, '华语流行', 765400],
  ['告白气球', 0, '周杰伦的床边故事', 215, '华语流行', 654300],
  ['江南', 1, '第二天堂', 262, '华语流行', 543200],
  ['修炼爱情', 1, '因你而在', 276, '华语流行', 498700],
  ['那些你很冒险的梦', 1, '学不会', 283, '华语流行', 452100],
  ['光年之外', 2, '光年之外', 235, '华语流行', 889900],
  ['泡沫', 2, 'Xposed', 247, '华语流行', 567800],
  ['句号', 2, '摩天动物园', 231, '华语流行', 432100],
  ['十年', 3, '黑·白·灰', 208, '粤语经典', 786500],
  ['孤勇者', 3, '孤勇者', 254, '华语流行', 956700],
  ['富士山下', 3, 'What\'s Going On...?', 258, '粤语经典', 498300],
  ['演员', 4, '绅士', 246, '华语流行', 876500],
  ['认真的雪', 4, '薛之谦', 245, '华语流行', 398600],
  ['暧昧', 4, '渡', 254, '华语流行', 465200],
  ['Love Story', 5, 'Fearless', 235, '欧美', 654300],
  ['Anti-Hero', 5, 'Midnights', 260, '欧美', 587400],
  ['Blank Space', 5, '1989', 231, '欧美', 543200],
  ['Shape of You', 6, '÷ (Divide)', 233, '欧美', 998700],
  ['Perfect', 6, '÷ (Divide)', 263, '欧美', 765400],
  ['Thinking Out Loud', 6, 'x (Multiply)', 281, '欧美', 498700],
  ['Bad Guy', 7, 'WHEN WE ALL FALL ASLEEP...', 194, '欧美', 876500],
  ['Ocean Eyes', 7, 'dont smile at me', 212, '欧美', 452100],
  ['海阔天空', 8, '乐与怒', 326, '粤语经典', 956700],
  ['光辉岁月', 8, '命运派对', 296, '粤语经典', 812300],
  ['真的爱你', 8, 'Beyond IV', 279, '粤语经典', 687500],
  ['吻别', 9, '吻别', 289, '粤语经典', 765400],
  ['一千个伤心的理由', 9, '真爱新曲+精选', 276, '粤语经典', 543200],
  ['红豆', 10, '唱游', 258, '华语流行', 654300],
  ['传奇', 10, '传奇', 274, '华语流行', 587600],
  ['倔强', 11, '神的孩子都在跳舞', 276, '摇滚', 765400],
  ['突然好想你', 11, '后青春期的诗', 293, '摇滚', 698300],
  ['温柔', 11, '爱情万岁', 289, '摇滚', 543200],
  ['Faded', 12, 'Different World', 212, '电子音乐', 998800],
  ['Alone', 12, 'Alone', 162, '电子音乐', 654300],
  ['Summer', 13, '菊次郎的夏天', 254, '轻音乐', 786500],
  ['天空之城', 13, '天空之城原声带', 246, '轻音乐', 898600],
  ['Dynamite', 14, 'Dynamite', 199, '日韩', 876500],
  ['Butter', 14, 'Butter', 172, '日韩', 698400]
];
const niSongInsert = niDb.prepare(
  'INSERT INTO ni_songs (ni_title, ni_singer_id, ni_album, ni_duration, ni_cover, ni_audio, ni_category, ni_play_count) VALUES (?,?,?,?,?,?,?,?)'
);
const niSongIds = niSongs.map((s, i) =>
  niSongInsert.run(
    s[0], niSingerIds[s[1]], s[2], s[3],
    `assets/images/ni-song-${i + 1}.svg`,
    `assets/audio/ni-song-${i + 1}.wav`,
    s[4], s[5]
  ).lastInsertRowid
);

// ---------- 歌单（8 个） ----------
const niPlaylists = [
  ['华语经典 · 岁月留声', '华语', '穿越时光的华语金曲，重温经典旋律。'],
  ['深夜学习 · 专注陪伴', '轻音乐', '轻音乐与白噪音，陪你度过每一个专注的夜晚。'],
  ['欧美热榜 · 环球节拍', '欧美', '最热欧美单曲精选，感受环球音乐节拍。'],
  ['粤语怀旧 · 光辉岁月', '粤语', '致敬香港乐坛黄金年代。'],
  ['运动充电 · 能量满格', '电子', '高能电子乐，跑步健身必备 BGM。'],
  ['午后咖啡 · 慢生活', '轻音乐', '慵懒午后，一杯咖啡一首歌。'],
  ['K-Pop 派对', '日韩', '韩流舞曲集合，派对气氛拉满。'],
  ['摇滚青春 · 不散场', '摇滚', '摇滚不死，青春万岁。']
];
const niPlaylistInsert = niDb.prepare(
  'INSERT INTO ni_playlists (ni_title, ni_category, ni_description, ni_cover) VALUES (?,?,?,?)'
);
const niPlaylistIds = niPlaylists.map((p, i) =>
  niPlaylistInsert.run(p[0], p[1], p[2], `assets/images/ni-playlist-${i + 1}.svg`).lastInsertRowid
);

// 歌单-歌曲关联：每个歌单随机 6~10 首
const niPlaylistSongInsert = niDb.prepare(
  'INSERT INTO ni_playlist_songs (ni_playlist_id, ni_song_id, ni_sort) VALUES (?,?,?)'
);
niPlaylistIds.forEach(pid => {
  const niCount = 6 + Math.floor(Math.random() * 5);
  const niPicked = [...niSongIds].sort(() => Math.random() - 0.5).slice(0, niCount);
  niPicked.forEach((sid, idx) => niPlaylistSongInsert.run(pid, sid, idx + 1));
});

// ---------- 播放日志（≈210 条，近 7 天分布，支撑听歌报告与统计图表） ----------
const niDemoUserId = niDb.prepare('SELECT ni_id FROM ni_users WHERE ni_username=?').get('ni_demo').ni_id;
const niLogInsert = niDb.prepare(
  'INSERT INTO ni_play_logs (ni_user_id, ni_song_id, ni_played_at) VALUES (?,?,?)'
);
const niLogTotal = 210;
for (let i = 0; i < niLogTotal; i++) {
  const niSongId = niSongIds[Math.floor(Math.random() * niSongIds.length)];
  // 近 7 天随机时刻
  const niOffsetSec = Math.floor(Math.random() * 7 * 24 * 3600);
  const niTime = new Date(Date.now() - niOffsetSec * 1000)
    .toISOString().slice(0, 19).replace('T', ' ');
  // 演示用户占大多数，少量匿名播放（user_id 为 NULL，用于全站统计）
  const niUid = Math.random() < 0.85 ? niDemoUserId : null;
  niLogInsert.run(niUid, niSongId, niTime);
}

// ---------- 演示收藏 ----------
const niFavInsert = niDb.prepare(
  'INSERT INTO ni_favorites (ni_user_id, ni_song_id) VALUES (?,?)'
);
[0, 4, 11, 24, 34].forEach(i => niFavInsert.run(niDemoUserId, niSongIds[i]));

// ---------- 输出统计 ----------
const niCount = (t) => niDb.prepare(`SELECT COUNT(*) AS c FROM ${t}`).get().c;
console.log('种子数据完成：');
console.log(`  ni_users=${niCount('ni_users')} ni_admins=${niCount('ni_admins')} ni_singers=${niCount('ni_singers')}`);
console.log(`  ni_songs=${niCount('ni_songs')} ni_playlists=${niCount('ni_playlists')} ni_playlist_songs=${niCount('ni_playlist_songs')}`);
console.log(`  ni_favorites=${niCount('ni_favorites')} ni_play_logs=${niCount('ni_play_logs')}`);
