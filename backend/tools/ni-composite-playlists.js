/**
 * 文件名: tools/ni-composite-playlists.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-11
 * 说明: 歌单封面统一（用户要求 050）：用歌单前 4 首歌的真实专辑封面合成 2x2 网格封面
 *       （jpeg-js 纯 JS 解码/编码，本地合成，不引用任何新素材）。
 *       产出: assets/images/covers/ni-playlist-{id}.jpg + tools/ni-playlist-covers.json
 * 依赖: %TEMP%/ni-tools/node_modules/jpeg-js（npm install --no-save，不进仓库）
 * 运行: node tools/ni-composite-playlists.js
 */
const fs = require('fs');
const path = require('path');
const NI_TOOLS = path.join(process.env.TEMP || process.env.TMP, 'ni-tools');
const jpeg = require(path.join(NI_TOOLS, 'node_modules', 'jpeg-js'));
const NI_API = 'https://kcrtuxumkuvyygxsochv.supabase.co/functions/v1/ni-api';
const NI_COVER_DIR = path.join(__dirname, '..', 'assets', 'images', 'covers');

const NI_G = 300; // 每格边长（合成 600x600）

/** 中心裁方 + 最近邻缩放到 G x G，返回 RGBA */
function niSquareResize(niData, niW, niH) {
  var niSide = Math.min(niW, niH);
  var niX0 = Math.floor((niW - niSide) / 2), niY0 = Math.floor((niH - niSide) / 2);
  var niOut = Buffer.alloc(NI_G * NI_G * 4);
  for (var niY = 0; niY < NI_G; niY++) {
    var niSY = niY0 + Math.floor(niY * niSide / NI_G);
    for (var niX = 0; niX < NI_G; niX++) {
      var niSX = niX0 + Math.floor(niX * niSide / NI_G);
      var niSi = (niSY * niW + niSX) * 4, niDi = (niY * NI_G + niX) * 4;
      niOut[niDi] = niData[niSi]; niOut[niDi + 1] = niData[niSi + 1];
      niOut[niDi + 2] = niData[niSi + 2]; niOut[niDi + 3] = 255;
    }
  }
  return niOut;
}

async function niApi(niAction, niEntity, niParams) {
  var niRes = await fetch(NI_API, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ni_action: niAction, ni_entity: niEntity, ni_params: niParams || {} })
  }).then(function (r) { return r.json(); });
  if (niRes.code !== 0) throw new Error('ni-api ' + niEntity + ' ' + niAction + ' failed: ' + niRes.message);
  return niRes.data;
}

async function niMain() {
  var niList = await niApi('list', 'playlists', { page: 1, page_size: 20 });
  var niReport = [];
  for (var niP of niList.list) {
    var niDetail = await niApi('detail', 'playlists', { ni_id: niP.ni_id });
    var niSongs = (niDetail.songs || []).slice(0, 4);
    if (niSongs.length < 1) { niReport.push({ ni_id: niP.ni_id, title: niP.ni_title, ok: false, note: 'no-songs' }); console.log('[' + niP.ni_id + '] ' + niP.ni_title + ' => 无歌曲'); continue; }
    var niCell = Math.max(niSongs.length, 1);
    var niCanvas = Buffer.alloc(600 * 600 * 4, 235);
    for (var niI = 0; niI < 4; niI++) {
      var niSrc = niSongs[niI % niSongs.length] ? niSongs[niI % niSongs.length].ni_cover : null;
      if (!niSrc || !fs.existsSync(path.join(__dirname, '..', niSrc))) continue;
      var niRaw = jpeg.decode(fs.readFileSync(path.join(__dirname, '..', niSrc)), { useTArray: true, maxMemoryUsageInMB: 1024 });
      var niSq = niSquareResize(niRaw.data, niRaw.width, niRaw.height);
      var niCol = niI % 2, niRow = Math.floor(niI / 2);
      for (var niY = 0; niY < NI_G; niY++) {
        var niSrcRow = niY * NI_G * 4;
        var niDstRow = ((niRow * NI_G + niY) * 600 + niCol * NI_G) * 4;
        niSq.copy(niCanvas, niDstRow, niSrcRow, niSrcRow + NI_G * 4);
      }
    }
    var niJpg = jpeg.encode({ data: niCanvas, width: 600, height: 600 }, 80);
    var niFile = 'ni-playlist-' + niP.ni_id + '.jpg';
    fs.writeFileSync(path.join(NI_COVER_DIR, niFile), niJpg.data);
    niReport.push({ ni_id: niP.ni_id, title: niP.ni_title, ok: true, file: 'assets/images/covers/' + niFile, songs: niSongs.length });
    console.log('[' + niP.ni_id + '] ' + niP.ni_title + ' => ' + niFile + ' (' + Math.round(niJpg.data.length / 1024) + 'KB)');
  }
  fs.writeFileSync(path.join(__dirname, 'ni-playlist-covers.json'), JSON.stringify(niReport, null, 2));
  console.log('---- done: ' + niReport.filter(function (r) { return r.ok; }).length + ' / ' + niReport.length);
}

niMain().catch(function (e) { console.error('FATAL', e); process.exit(1); });
