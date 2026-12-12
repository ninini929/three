/**
 * 文件名: assets/js/ni-library.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-10
 * 说明: 乐库页逻辑（T16）。填充静态图标 + 编辑精选随机歌曲卡（ni-api 统一接口真实数据，
 *       P1#5 方案A；Fisher-Yates 洗牌，每次进入不同）。点击卡片写入全局播放条。
 */
(function () {
  'use strict';

  function niShuffle(niArr) {
    var niA = niArr.slice();
    for (var niI = niA.length - 1; niI > 0; niI--) {
      var niJ = Math.floor(Math.random() * (niI + 1));
      var niT = niA[niI]; niA[niI] = niA[niJ]; niA[niJ] = niT;
    }
    return niA;
  }

  function niFillIcons() {
    var niIcons = {
      niTopMenu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
      niSearchIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
      niScanIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M20 17v2a1 1 0 0 1-1 1h-2M7 20H5a1 1 0 0 1-1-1v-2M7 12h10"/></svg>',
      niSetIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/></svg>',
      niQkSort: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg>',
      niQkRank: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 20h16v-2H4zM6 16h3V9H6zM10.5 16h3V4h-3zM15 16h3v-6h-3z"/></svg>',
      niQkSinger: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5z"/></svg>',
      niQkFree: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
      niQkPl: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 5h16v2H4zM4 11h16v2H4zM4 17h9v2H4z"/><circle cx="17" cy="18" r="3"/></svg>'
    };
    Object.keys(niIcons).forEach(function (niId) {
      var niEl = document.getElementById(niId);
      if (niEl) niEl.innerHTML = niIcons[niId];
    });
  }

  /* ---------- 编辑精选：随机 6 张歌曲卡 ---------- */
  function niLoadGrid() {
    var niBox = document.getElementById('niLibGrid');
    niBox.innerHTML = '<div class="ni-empty">加载中…</div>';
    niApiFn('list', 'songs', { page: 1, page_size: 60 }).then(function (niRes) {
      if (niRes.code !== 0 || !niRes.data.list || !niRes.data.list.length) {
        niBox.innerHTML = '<div class="ni-empty">歌曲数据加载失败，请稍后重试</div>';
        return;
      }
      niBox.innerHTML = '';
      niShuffle(niRes.data.list).slice(0, 9).forEach(function (niSong) {
          var niSinger = (niSong.ni_singers && niSong.ni_singers.ni_name) || '未知歌手';
          var niWan = Math.round((niSong.ni_play_count || 0) / 10000);
          var niCard = document.createElement('div');
          niCard.className = 'ni-editorcard ni-anim-fade';
          niCard.innerHTML =
            '<div class="ni-editorcard__coverbox">' +
              '<img class="ni-editorcard__cover" src="' + niSong.ni_cover + '" alt="封面" loading="lazy" width="600" height="600">' +
              '<span class="ni-editorcard__count">' + niWan + '万</span>' +
              '<span class="ni-editorcard__play"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5l11 6.5-11 6.5z"/></svg></span>' +
            '</div>' +
            '<p class="ni-editorcard__title">' + niEscapeHtml(niSong.ni_title) + '</p>' +
            '<p class="ni-editorcard__singer">' + niEscapeHtml(niSinger) + '</p>';
          niCard.addEventListener('click', function () {
            niSetNow({
              ni_id: niSong.ni_id,
              ni_title: niSong.ni_title,
              ni_singer: niSinger,
              ni_cover: niSong.ni_cover,
              ni_audio: niSong.ni_audio
            });
            niToast('已选：「' + niSong.ni_title + '」，点播放条试听');
          });
          niBox.appendChild(niCard);
        });
      });
  }

  document.addEventListener('DOMContentLoaded', function () {
    niFillIcons();
    niLoadGrid();
    // 「换一换」重新随机编辑精选（050 死按钮接事件）
    var niShuffleBtn = document.getElementById('niEditorShuffle');
    if (niShuffleBtn) niShuffleBtn.addEventListener('click', niLoadGrid);
  });
})();
