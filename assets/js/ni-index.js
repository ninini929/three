/**
 * 文件名: assets/js/ni-index.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-10
 * 说明: 首页逻辑。热门歌曲走 ni-api 统一接口真实数据（P1#5 方案A），
 *       收藏切换（JS效果⑤，未登录跳登录页），活动卡自动轮播（JS效果①），
 *       默认播放歌曲写入全局播放条。依赖 ni-common.js 的 NI_SB 工具。
 */
(function () {
  'use strict';

  var NI_FAV_POOL = ['这音色纯粹天真', '中慢速的节奏', '副歌一开口就沦陷', '前奏一响就回忆', '单曲循环中', '治愈系推荐'];

  /* ---------- 填充页面内的静态小图标 ---------- */
  function niFillIcons() {
    var niIcons = {
      niTopMenu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
      niSearchIcon: '<svg viewBox="0 0 24 24" fill="none"><path d="M6.2 5.6 4.2 1.8l4.9 1.9z" fill="#2f6fb8"/><path d="M17.8 5.6l2-3.8-4.9 1.9z" fill="#2f6fb8"/><rect x="3" y="4.4" width="18" height="14.6" rx="7" fill="#3b8fe3"/><circle cx="9" cy="10.6" r="1.7" fill="#fff"/><circle cx="9.5" cy="11" r="0.9" fill="#22324a"/><circle cx="15" cy="10.6" r="1.7" fill="#fff"/><circle cx="15.5" cy="11" r="0.9" fill="#22324a"/><path d="M10.4 13.6c.7.8 2.5.8 3.2 0" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/><rect x="14.2" y="15.2" width="7.6" height="6.4" rx="2.4" fill="#ffb400"/><text x="18" y="19.6" font-size="4.6" font-weight="700" fill="#fff" text-anchor="middle" font-family="Arial">AI</text></svg>',
      niScanIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M20 17v2a1 1 0 0 1-1 1h-2M7 20H5a1 1 0 0 1-1-1v-2M7 12h10"/></svg>',
      niSetIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 14c2-3.5 4.5-5 8-5s6 1.5 8 5M12 9v-1M7 15l-1 1M17 15l1 1"/></svg>',
      niDocIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/></svg>',
      niQuadPlay: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5l11 6.5-11 6.5z"/></svg>',
      niQuadRank: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 20h14v-2H5zM7 16h3V9H7zM11 16h3V4h-3zM15 16h3v-5h-3z"/></svg>',
      niQuadFav: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20s-7.5-4.6-9.3-9.3C1.5 7.4 3.7 4.5 6.9 4.5c2 0 3.6 1.1 4.6 2.7a5.5 5.5 0 0 1 4.6-2.7c3.2 0 5.4 2.9 4.2 6.2C19.5 15.4 12 20 12 20z"/></svg>',
      niQuadLive: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 8.5l6 3.5-6 3.5z"/></svg>',
      niQuadAi: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l1.8 4.6L18.5 6l-2.4 4 4 2.4-4.6 1.8L17 19l-4-2.4L10.6 21 9 16.6 4.5 18.5 6.9 14 3 12l4.6-1.8L6 6l4 2.4z"/></svg>',
      niSecIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
      niSecPlay: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5l11 6.5-11 6.5z"/></svg>'
    };
    ['niTopMenu', 'niSearchIcon', 'niScanIcon', 'niSetIcon', 'niDocIcon', 'niSecIcon', 'niSecPlay'].forEach(function (niId) {
      var niEl = document.getElementById(niId);
      if (niEl) niEl.innerHTML = niIcons[niId];
    });
    ['niQuadPlay1', 'niQuadPlay2', 'niQuadPlay3', 'niQuadPlay4'].forEach(function (niId) {
      var niEl = document.getElementById(niId);
      if (niEl) niEl.innerHTML = niIcons.niQuadPlay;
    });
    ['niQuadIconRank', 'niQuadIconFav', 'niQuadIconLive', 'niQuadIconAi'].forEach(function (niId, niIdx) {
      var niEl = document.getElementById(niId);
      var niKeys = ['niQuadRank', 'niQuadFav', 'niQuadLive', 'niQuadAi'];
      if (niEl) niEl.innerHTML = niIcons[niKeys[niIdx]];
    });
  }

  /* ---------- 随机洗牌（Fisher-Yates）：让首页每次进入内容都不同 ---------- */
  function niShuffle(niArr) {
    var niA = niArr.slice();
    for (var niI = niA.length - 1; niI > 0; niI--) {
      var niJ = Math.floor(Math.random() * (niI + 1));
      var niT = niA[niI]; niA[niI] = niA[niJ]; niA[niJ] = niT;
    }
    return niA;
  }

  /* ---------- 加载热门歌曲（Supabase 真实数据，随机抽取 4 首） ---------- */
  function niLoadHotSongs() {
    var niBox = document.getElementById('niHotSongs');
    niBox.innerHTML = '<div class="ni-empty">加载中…</div>';
    niApiFn('list', 'songs', { page: 1, page_size: 12 }).then(function (niRes) {
      if (niRes.code !== 0 || !niRes.data.list || !niRes.data.list.length) {
        niBox.innerHTML = '<div class="ni-empty">歌曲数据加载失败，请稍后重试</div>';
        return;
      }
      niRenderHotSongs(niBox, niShuffle(niRes.data.list).slice(0, 4));
    });
  }

  function niRenderHotSongs(niBox, niSongs) {
    niBox.innerHTML = '';
    niSongs.forEach(function (niSong, niIdx) {
      var niSinger = (niSong.ni_singers && niSong.ni_singers.ni_name) || '未知歌手';
      var niRow = document.createElement('div');
      niRow.className = 'ni-songrow ni-anim-fade';
      niRow.innerHTML =
        '<img class="ni-songrow__cover" src="' + niSong.ni_cover + '" alt="封面" loading="lazy" width="600" height="600">' +
        '<div class="ni-songrow__info">' +
          '<p class="ni-songrow__title">' + niEscapeHtml(niSong.ni_title) +
            '<span class="ni-songrow__tag">"' + NI_FAV_POOL[niIdx % NI_FAV_POOL.length] + '"</span></p>' +
          '<p class="ni-songrow__singer">' + niEscapeHtml(niSinger) + '</p>' +
        '</div>' +
        '<button class="ni-songrow__fav" aria-label="收藏">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20s-7.5-4.6-9.3-9.3C1.5 7.4 3.7 4.5 6.9 4.5c2 0 3.6 1.1 4.6 2.7a5.5 5.5 0 0 1 4.6-2.7c3.2 0 5.4 2.9 4.2 6.2C19.5 15.4 12 20 12 20z"/></svg>' +
        '</button>';
      niRow.querySelector('.ni-songrow__info').addEventListener('click', function () {
        niSetNow({
          ni_id: niSong.ni_id,
          ni_title: niSong.ni_title,
          ni_singer: niSinger,
          ni_cover: niSong.ni_cover,
          ni_audio: niSong.ni_audio
        });
        niToast('已选：「' + niSong.ni_title + '」，点播放条试听');
      });
      // 收藏切换（JS效果⑤）：未登录跳登录页
      niRow.querySelector('.ni-songrow__fav').addEventListener('click', function () {
        niToggleFavSong(this, niSong.ni_id);
      });
      niBox.appendChild(niRow);
    });
    // 登录态：回显本人已有收藏（避免重复 insert 撞唯一约束）
    niMarkSongFavs(niBox, niSongs);
    // 首次进入：默认选播放条歌曲（还原“手写的从前”常驻播放条效果）
    if (!niGetNow()) {
      var niFirst = niSongs[0];
      niSetNow({
        ni_id: niFirst.ni_id,
        ni_title: niFirst.ni_title,
        ni_singer: (niFirst.ni_singers && niFirst.ni_singers.ni_name) || '未知歌手',
        ni_cover: niFirst.ni_cover,
        ni_audio: niFirst.ni_audio
      });
    }
  }

  /* ---------- 编辑精选：随机封面卡网格，每次进入都不同 ---------- */
  function niLoadEditorGrid() {
    var niBox = document.getElementById('niEditorGrid');
    if (!niBox) return;
    niBox.innerHTML = '<div class="ni-empty">加载中…</div>';
    niApiFn('list', 'songs', { page: 1, page_size: 60 }).then(function (niRes) {
      if (niRes.code !== 0 || !niRes.data.list || !niRes.data.list.length) {
        niBox.innerHTML = '<div class="ni-empty">数据加载失败</div>';
        return;
      }
      niBox.innerHTML = '';
      // 活动卡封面改接口数据填充（050：避免写死 ni-cover-1/2/12.jpg 在 DB 变动时错图）
      var niQuadMap = { niQuadCover1: 1, niQuadCover2: 2, niQuadCover4: 12 };
      Object.keys(niQuadMap).forEach(function (niElId) {
        var niHit = niRes.data.list.find(function (niS) { return niS.ni_id === niQuadMap[niElId]; });
        var niImg = document.getElementById(niElId);
        if (niHit && niImg) niImg.src = niHit.ni_cover;
      });
      niShuffle(niRes.data.list).slice(0, 6).forEach(function (niSong) {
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

  /* ---------- 活动卡自动轮播（JS效果①）：每 4 秒平滑横滑一屏 ---------- */
  function niAutoCarousel() {
    var niBox = document.getElementById('niQuad');
    if (!niBox) return;
    var niStep = 312;                       // 一屏（两张宽卡+窄列）
    var niMax = 0;
    setInterval(function () {
      niMax = niBox.scrollWidth - niBox.clientWidth;
      var niNext = niBox.scrollLeft >= niMax - 4 ? 0 : niBox.scrollLeft + niStep;
      niBox.scrollTo({ left: Math.min(niNext, niMax), behavior: 'smooth' });
    }, 4000);
  }

  /* ---------- 初始化 ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    // 首次访问先看欢迎页（welcome.html 会写 ni_welcomed 标记后跳回）
    try {
      if (!sessionStorage.getItem('ni_welcomed')) {
        location.replace('welcome.html');
        return;
      }
    } catch (e) {}
    niFillIcons();
    niLoadHotSongs();
    niLoadEditorGrid();
    niAutoCarousel();
    // 「换一换」重新随机编辑精选（050 死按钮接事件）
    var niShuffleBtn = document.getElementById('niEditorShuffle');
    if (niShuffleBtn) niShuffleBtn.addEventListener('click', niLoadEditorGrid);
    // 运营位「✕」关闭对应广告卡（050 死按钮接事件）
    document.querySelectorAll('.ni-promo__close').forEach(function (niX) {
      niX.addEventListener('click', function () {
        niX.closest('.ni-promo').style.display = 'none';
        niToast('已关闭该推荐位');
      });
    });
  });
})();
