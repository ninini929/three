/**
 * 文件名: tools/ni-fetch-real-assets.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-10
 * 说明: 抓取专辑原版封面与原版歌词（用户要求 045，覆盖此前"禁真实专辑图"约束）。
 *       封面来源: iTunes Search API 公开接口（artwork 600x600，下载存本地 assets/images/covers/）。
 *       歌词来源: lrclib.net 公开歌词库（优先同步 LRC，其次纯文本），写入 ni_songs.ni_lyric。
 *       产出: 1) assets/images/covers/ni-cover-{id}.jpg
 *             2) tools/ni-real-assets.json（抓取结果报告）
 *             3) supabase/ni-real-assets.sql（更新 ni_cover / ni_lyric 的 SQL）
 *       运行: node tools/ni-fetch-real-assets.js
 *       注意: 全程本地化存储，运行时不引用任何外链（铁律5）。匹配失败保留原封面/空歌词。
 */
const fs = require('fs');
const path = require('path');

const NI_API = 'https://kcrtuxumkuvyygxsochv.supabase.co/functions/v1/ni-api';
const NI_COVER_DIR = path.join(__dirname, '..', 'assets', 'images', 'covers');
const NI_UA = 'KugouCloneCourseProject/1.0 (student assignment; local assets only)';
fs.mkdirSync(NI_COVER_DIR, { recursive: true });

const niSleep = ms => new Promise(r => setTimeout(r, ms));

async function niFetchJson(url, opts) {
  const niRes = await fetch(url, Object.assign(
    { headers: { 'User-Agent': NI_UA }, signal: AbortSignal.timeout(20000) }, opts || {}));
  if (!niRes.ok) throw new Error('HTTP ' + niRes.status + ' ' + url.slice(0, 90));
  return niRes.json();
}

/** iTunes：返回 {cover, album} 或 null。CN 区中文曲库不全，优先 TW 区，无结果回退默认（US）区 */
async function niFetchCover(niTitle, niSinger) {
  const niTerm = encodeURIComponent(niTitle + ' ' + niSinger);
  let niData = null;
  for (const niCountry of ['&country=TW', '']) {
    try {
      niData = await niFetchJson('https://itunes.apple.com/search?term=' + niTerm + '&media=music&entity=song&limit=1' + niCountry);
      if (niData.results && niData.results.length) break;
    } catch (niE) { /* 换下一个区 */ }
  }
  if (!niData || !niData.results || !niData.results.length) return null;
  const niHit = niData.results[0];
  const niUrl600 = String(niHit.artworkUrl100 || '').replace('100x100', '600x600');
  if (!niUrl600) return null;
  return { cover: niUrl600, album: niHit.collectionName || '', artistOk: (niHit.artistName || '') === niSinger };
}

/** lrclib：优先同步 LRC，其次纯文本 */
async function niFetchLyric(niTitle, niSinger) {
  const niUrl = 'https://lrclib.net/api/search?track_name=' + encodeURIComponent(niTitle) +
    '&artist_name=' + encodeURIComponent(niSinger);
  const niArr = await niFetchJson(niUrl);
  if (!Array.isArray(niArr) || !niArr.length) return '';
  const niHit = niArr.find(x => x.syncedLyrics) || niArr.find(x => x.plainLyrics) || niArr[0];
  const niText = niHit.syncedLyrics || niHit.plainLyrics || '';
  return String(niText).replace(/\r/g, '').trim();
}

async function niDownload(niUrl, niFile) {
  const niRes = await fetch(niUrl, { headers: { 'User-Agent': NI_UA }, signal: AbortSignal.timeout(30000) });
  if (!niRes.ok) throw new Error('image HTTP ' + niRes.status);
  fs.writeFileSync(niFile, Buffer.from(await niRes.arrayBuffer()));
}

async function niMain() {
  // 1. 拉取全部歌曲（ni-api，含歌手名）
  const niRes = await fetch(NI_API, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ni_action: 'list', ni_entity: 'songs', ni_params: { page: 1, page_size: 100 } })
  }).then(r => r.json());
  if (niRes.code !== 0) throw new Error('ni-api list failed');
  const niSongs = niRes.data.list;
  console.log('songs fetched: ' + niSongs.length);

  const niReport = [];
  const niSqlParts = [];
  let niCoverOk = 0, niLyricOk = 0;

  for (const niS of niSongs) {
    const niSinger = (niS.ni_singers && niS.ni_singers.ni_name) || '';
    const niRow = { ni_id: niS.ni_id, title: niS.ni_title, singer: niSinger, cover: '', lyric: '', album: '', note: '' };
    try {
      // 2. 封面（iTunes → 本地 jpg）
      const niC = await niFetchCover(niS.ni_title, niSinger);
      if (niC) {
        const niFile = path.join(NI_COVER_DIR, 'ni-cover-' + niS.ni_id + '.jpg');
        await niDownload(niC.cover, niFile);
        niRow.cover = 'assets/images/covers/ni-cover-' + niS.ni_id + '.jpg';
        niRow.album = niC.album;
        if (!niC.artistOk) niRow.note = 'artist-mismatch';
        niCoverOk++;
      } else { niRow.note = 'no-itunes-hit'; }
    } catch (niE) { niRow.note = 'cover-fail: ' + niE.message; }
    await niSleep(180);
    try {
      // 3. 歌词（lrclib）
      const niL = await niFetchLyric(niS.ni_title, niSinger);
      if (niL) { niRow.lyric = niL; niLyricOk++; }
      else if (!niRow.note) niRow.note = 'no-lyric';
    } catch (niE) { if (!niRow.note) niRow.note = 'lyric-fail: ' + niE.message; }
    await niSleep(180);

    // 4. 生成 SQL（有任一更新才写；歌词单引号转义）
    if (niRow.cover || niRow.lyric) {
      const niCoverSql = niRow.cover ? ("ni_cover = '" + niRow.cover + "'") : 'ni_cover = ni_cover';
      const niLyricSql = niRow.lyric ? ("ni_lyric = '" + niRow.lyric.replace(/'/g, "''") + "'") : 'ni_lyric = ni_lyric';
      niSqlParts.push('update ni_songs set ' + niCoverSql + ', ' + niLyricSql + " where ni_id = " + niS.ni_id + ';');
    }
    niReport.push(niRow);
    console.log('[' + niS.ni_id + '] ' + niS.ni_title + ' - ' + niSinger +
      ' | cover=' + (niRow.cover ? 'OK' : 'MISS') + ' lyric=' + (niRow.lyric ? niRow.lyric.length + 'B' : 'MISS') +
      (niRow.note ? ' (' + niRow.note + ')' : ''));
  }

  fs.writeFileSync(path.join(__dirname, 'ni-real-assets.json'), JSON.stringify(niReport, null, 2));
  const niSql = '-- 文件名: supabase/ni-real-assets.sql\n-- 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-10\n' +
    '-- 说明: 专辑原版封面（本地 assets/images/covers/）与原版歌词（lrclib 抓取）写入 ni_songs。\n--       执行方式: powershell -ExecutionPolicy Bypass -File tools\\ni-exec-real-assets.ps1\n\n' +
    niSqlParts.join('\n\n') + '\n';
  fs.writeFileSync(path.join(__dirname, '..', 'supabase', 'ni-real-assets.sql'), niSql);
  console.log('----');
  console.log('cover ok: ' + niCoverOk + ' / ' + niSongs.length + ', lyric ok: ' + niLyricOk + ' / ' + niSongs.length);
}

niMain().catch(e => { console.error('FATAL', e); process.exit(1); });
