/**
 * 文件名: tools/ni-fetch-missing-lyrics.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-11
 * 说明: 补抓 7 首有人声但 lrclib 首次未命中的原版歌词（倔强/稻香/Butter/动物世界/暧昧/句号/人间）。
 *       策略：简体/繁体、track_name+artist 与仅 track_name 多种变体依次尝试。
 *       产出: supabase/ni-lyric-fix.sql + tools/ni-missing-lyrics.json；执行用 tools/ni-exec-lyrics-fix.ps1。
 * 运行: node tools/ni-fetch-missing-lyrics.js
 */
const fs = require('fs');
const path = require('path');

const NI_UA = 'KugouCloneCourseProject/1.0 (student assignment; local assets only)';
const NI_MISSING = [
  { ni_id: 32, title: '倔强', singer: '五月天', variants: [['倔强', '五月天'], ['倔強', '五月天'], ['倔強', '五月天五月天阿信'], ['倔强', '']] },
  { ni_id: 3, title: '稻香', singer: '周杰伦', variants: [['稻香', '周杰伦'], ['稻香', '周杰倫'], ['稻香', '']] },
  { ni_id: 40, title: 'Butter', singer: 'BTS 防弹少年团', variants: [['Butter', 'BTS'], ['Butter', 'BTS防弹少年团'], ['Butter', '']] },
  { ni_id: 115, title: '动物世界', singer: '薛之谦', variants: [['动物世界', '薛之谦'], ['動物世界', '薛之謙'], ['动物世界', '']] },
  { ni_id: 16, title: '暧昧', singer: '薛之谦', variants: [['暧昧', '薛之谦'], ['曖昧', '薛之謙'], ['暧昧', '']] },
  { ni_id: 10, title: '句号', singer: '邓紫棋', variants: [['句号', '邓紫棋'], ['句號', '鄧紫棋'], ['句号', 'G.E.M.'], ['句号', '']] },
  { ni_id: 131, title: '人间', singer: '王菲', variants: [['人间', '王菲'], ['人間', '王菲'], ['人间', '']] }
];

const niSleep = ms => new Promise(r => setTimeout(r, ms));

async function niSearch(track, artist) {
  let url = 'https://lrclib.net/api/search?track_name=' + encodeURIComponent(track);
  if (artist) url += '&artist_name=' + encodeURIComponent(artist);
  const niRes = await fetch(url, { headers: { 'User-Agent': NI_UA }, signal: AbortSignal.timeout(20000) });
  if (!niRes.ok) throw new Error('HTTP ' + niRes.status);
  const niArr = await niRes.json();
  if (!Array.isArray(niArr) || !niArr.length) return '';
  // 优先：artist 匹配 + 有 LRC 的结果；其次有词的
  const niLower = (artist || track).toLowerCase();
  const niScored = niArr.filter(x => x.syncedLyrics || x.plainLyrics);
  if (!niScored.length) return '';
  const niPref = niScored.find(x => (x.artistName || '').toLowerCase().includes(niLower) && x.syncedLyrics) ||
    niScored.find(x => (x.artistName || '').toLowerCase().includes(niLower)) ||
    niScored.find(x => x.syncedLyrics) || niScored[0];
  return String(niPref.syncedLyrics || niPref.plainLyrics).replace(/\r/g, '').trim();
}

async function niMain() {
  const niReport = [];
  const niSqlParts = [];
  for (const niM of NI_MISSING) {
    let niLyric = '', niUsed = '';
    for (const [niT, niA] of niM.variants) {
      try {
        niLyric = await niSearch(niT, niA);
        if (niLyric) { niUsed = niT + ' / ' + (niA || '(仅曲名)'); break; }
      } catch (niE) { /* 继续下一个变体 */ }
      await niSleep(200);
    }
    niReport.push({ ni_id: niM.ni_id, title: niM.title, singer: niM.singer, found: !!niLyric, via: niUsed, len: niLyric.length });
    console.log('[' + niM.ni_id + '] ' + niM.title + ' - ' + niM.singer + ' => ' + (niLyric ? 'OK ' + niLyric.length + 'B via ' + niUsed : 'MISS'));
    if (niLyric) {
      niSqlParts.push("update ni_songs set ni_lyric = '" + niLyric.replace(/'/g, "''") + "' where ni_id = " + niM.ni_id + ';');
    }
    await niSleep(200);
  }
  fs.writeFileSync(path.join(__dirname, 'ni-missing-lyrics.json'), JSON.stringify(niReport, null, 2));
  const niSql = '-- 文件名: supabase/ni-lyric-fix.sql\n-- 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-11\n' +
    '-- 说明: 补抓 7 首有人声歌曲的原版歌词（lrclib 变体重试）。\n--       执行方式: powershell -ExecutionPolicy Bypass -File tools\\ni-exec-lyrics-fix.ps1\n\n' +
    niSqlParts.join('\n\n') + '\n';
  fs.writeFileSync(path.join(__dirname, '..', 'supabase', 'ni-lyric-fix.sql'), niSql);
  console.log('----');
  console.log('found: ' + niReport.filter(r => r.found).length + ' / ' + niReport.length);
}

niMain().catch(e => { console.error('FATAL', e); process.exit(1); });
