/**
 * 文件名: tools/ni-append-dongwu.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-11
 * 说明: 追加《动物世界》原版歌词（lrclib 繁体曲名命中）到 ni-lyric-fix.sql。
 * 运行: node tools/ni-append-dongwu.js
 */
const NI_UA = 'KugouCloneCourseProject/1.0';
(async () => {
  const arr = await fetch('https://lrclib.net/api/search?track_name=' + encodeURIComponent('動物世界'),
    { headers: { 'User-Agent': NI_UA } }).then(r => r.json());
  const hit = arr.find(x => x.syncedLyrics) || arr.find(x => x.plainLyrics);
  if (!hit) { console.error('MISS'); process.exit(1); }
  const txt = (hit.syncedLyrics || hit.plainLyrics).replace(/\r/g, '').trim().replace(/'/g, "''");
  const fs = require('fs');
  const path = require('path');
  fs.appendFileSync(path.join(__dirname, '..', 'supabase', 'ni-lyric-fix.sql'),
    "\n\n-- 115 动物世界（lrclib 繁体曲名命中）\nupdate ni_songs set ni_lyric = '" + txt + "' where ni_id = 115;\n");
  console.log('appended', txt.length, 'chars');
})();
