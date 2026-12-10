/**
 * 文件名: tools/ni-fetch-audio.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-10
 * 说明: 抓取原版音乐试听（用户要求 045/046）：iTunes 官方公开的 30 秒 m4a 试听
 *       （previewUrl），下载到 assets/audio/ 本地存储（铁律5：不引 CDN）。
 *       产出: 1) assets/audio/ni-audio-{id}.m4a
 *             2) tools/ni-real-audio.json（抓取报告）
 *             3) supabase/ni-audio-preview.sql（更新 ni_audio / ni_duration=30）
 *       运行: node tools/ni-fetch-audio.js
 */
const fs = require('fs');
const path = require('path');

const NI_API = 'https://kcrtuxumkuvyygxsochv.supabase.co/functions/v1/ni-api';
const NI_AUDIO_DIR = path.join(__dirname, '..', 'assets', 'audio');
const NI_UA = 'KugouCloneCourseProject/1.0 (student assignment; local assets only)';
fs.mkdirSync(NI_AUDIO_DIR, { recursive: true });

const niSleep = ms => new Promise(r => setTimeout(r, ms));

async function niFetchJson(url) {
  const niRes = await fetch(url, { headers: { 'User-Agent': NI_UA }, signal: AbortSignal.timeout(20000) });
  if (!niRes.ok) throw new Error('HTTP ' + niRes.status);
  return niRes.json();
}

/** iTunes 搜索（TW 优先，回退默认区）：返回 previewUrl */
async function niFindPreview(niTitle, niSinger) {
  const niTerm = encodeURIComponent(niTitle + ' ' + niSinger);
  for (const niCountry of ['&country=TW', '']) {
    try {
      const niData = await niFetchJson('https://itunes.apple.com/search?term=' + niTerm + '&media=music&entity=song&limit=1' + niCountry);
      if (niData.results && niData.results.length && niData.results[0].previewUrl) {
        return { url: niData.results[0].previewUrl, album: niData.results[0].collectionName || '' };
      }
      if (niData.results && niData.results.length) return null; // 有结果但无试听
    } catch (niE) { /* 下一个区 */ }
  }
  return null;
}

async function niMain() {
  const niRes = await fetch(NI_API, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ni_action: 'list', ni_entity: 'songs', ni_params: { page: 1, page_size: 100 } })
  }).then(r => r.json());
  if (niRes.code !== 0) throw new Error('ni-api list failed');
  const niSongs = niRes.data.list;
  console.log('songs fetched: ' + niSongs.length);

  const niReport = [];
  const niSqlParts = [];
  let niOk = 0;

  for (const niS of niSongs) {
    const niSinger = (niS.ni_singers && niS.ni_singers.ni_name) || '';
    const niRow = { ni_id: niS.ni_id, title: niS.ni_title, singer: niSinger, audio: '', album: '', note: '' };
    try {
      const niHit = await niFindPreview(niS.ni_title, niSinger);
      if (niHit) {
        const niFile = path.join(NI_AUDIO_DIR, 'ni-audio-' + niS.ni_id + '.m4a');
        const niR = await fetch(niHit.url, { headers: { 'User-Agent': NI_UA }, signal: AbortSignal.timeout(40000) });
        if (!niR.ok) throw new Error('audio HTTP ' + niR.status);
        const niBuf = Buffer.from(await niR.arrayBuffer());
        if (niBuf.length < 20480) throw new Error('audio too small ' + niBuf.length);
        fs.writeFileSync(niFile, niBuf);
        niRow.audio = 'assets/audio/ni-audio-' + niS.ni_id + '.m4a';
        niRow.album = niHit.album;
        niOk++;
        niSqlParts.push('update ni_songs set ni_audio = \'' + niRow.audio + '\', ni_duration = 30 where ni_id = ' + niS.ni_id + ';');
      } else { niRow.note = 'no-preview'; }
    } catch (niE) { niRow.note = 'fail: ' + niE.message; }
    niReport.push(niRow);
    console.log('[' + niS.ni_id + '] ' + niS.ni_title + ' - ' + niSinger + ' | ' + (niRow.audio ? 'OK ' + niRow.album : 'MISS' + (niRow.note ? ' (' + niRow.note + ')' : '')));
    await niSleep(180);
  }

  fs.writeFileSync(path.join(__dirname, 'ni-real-audio.json'), JSON.stringify(niReport, null, 2));
  const niSql = '-- 文件名: supabase/ni-audio-preview.sql\n-- 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-10\n' +
    '-- 说明: 原版音乐 30 秒试听（iTunes previewUrl，本地 m4a）替换 4 秒样音，ni_duration 同步为 30。\n--       执行方式: powershell -ExecutionPolicy Bypass -File tools\\ni-exec-audio.ps1\n\n' +
    niSqlParts.join('\n\n') + '\n';
  fs.writeFileSync(path.join(__dirname, '..', 'supabase', 'ni-audio-preview.sql'), niSql);
  console.log('----');
  console.log('audio ok: ' + niOk + ' / ' + niSongs.length);
}

niMain().catch(e => { console.error('FATAL', e); process.exit(1); });
