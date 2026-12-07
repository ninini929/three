/**
 * 文件名: assets/js/ni-index.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-07
 * 说明: 首页逻辑。热门歌曲列表走 Supabase 真实数据（ni_songs join ni_singers），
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
      niSearchIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.5 13.5L12 9l3.5 4.5M9 16h6"/></svg>',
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

  /* ---------- 加载热门歌曲（Supabase 真实数据） ---------- */
  function niLoadHotSongs() {
    var niBox = document.getElementById('niHotSongs');
    niBox.innerHTML = '<div class="ni-empty">加载中…</div>';
    window.NI_SB.from('ni_songs')
      .select('ni_id,ni_title,ni_cover,ni_audio,ni_category,ni_singers(ni_name)')
      .order('ni_play_count', { ascending: false })
      .limit(4)
      .then(function (niRes) {
        if (niRes.error || !niRes.data || !niRes.data.length) {
          niBox.innerHTML = '<div class="ni-empty">歌曲数据加载失败，请稍后重试</div>';
          return;
        }
        niRenderHotSongs(niBox, niRes.data);
      });
  }

  function niRenderHotSongs(niBox, niSongs) {
    niBox.innerHTML = '';
    niSongs.forEach(function (niSong, niIdx) {
      var niSinger = (niSong.ni_singers && niSong.ni_singers.ni_name) || '未知歌手';
      var niRow = document.createElement('div');
      niRow.className = 'ni-songrow ni-anim-fade';
      niRow.innerHTML =
        '<img class="ni-songrow__cover" src="' + niSong.ni_cover + '" alt="封面">' +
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
        if (!niIsLogin()) { niRequireLogin(); return; }
        niToggleFav(this, niSong.ni_id);
      });
      niBox.appendChild(niRow);
    });
    // 登录态：回显本人已有收藏（避免重复 insert 撞唯一约束）
    niMarkFavs(niBox, niSongs);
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

  /** 批量查询当前用户对列表歌曲的收藏，回显红心 */
  function niMarkFavs(niBox, niSongs) {
    var niUser = niGetUser();
    if (!niUser || !niUser.id) return;
    window.NI_SB.from('ni_favorites')
      .select('ni_song_id')
      .eq('ni_user_id', niUser.id)
      .in('ni_song_id', niSongs.map(function (niS) { return niS.ni_id; }))
      .then(function (niRes) {
        if (niRes.error || !niRes.data) return;
        var niSet = {};
        niRes.data.forEach(function (niF) { niSet[niF.ni_song_id] = true; });
        niBox.querySelectorAll('.ni-songrow').forEach(function (niRow, niIdx) {
          if (niSet[niSongs[niIdx].ni_id]) {
            niRow.querySelector('.ni-songrow__fav').classList.add('ni-songrow__fav--active');
          }
        });
      });
  }

  /** 收藏/取消收藏（写 ni_favorites，RLS 仅本人） */
  function niToggleFav(niBtn, niSongId) {
    var niUser = niGetUser();
    if (!niUser || !niUser.id) { niRequireLogin(); return; }
    var niActive = niBtn.classList.contains('ni-songrow__fav--active');
    var niQuery = window.NI_SB.from('ni_favorites');
    if (niActive) {
      niQuery.delete()
        .eq('ni_user_id', niUser.id)
        .eq('ni_song_id', niSongId)
        .then(function (niRes) {
          if (niRes.error) { niToast('取消收藏失败', 'error'); return; }
          niBtn.classList.remove('ni-songrow__fav--active');
          niToast('已取消收藏');
        });
    } else {
      niQuery.insert({ ni_user_id: niUser.id, ni_song_id: niSongId })
        .then(function (niRes) {
          if (niRes.error) { niToast('收藏失败：' + niRes.error.message, 'error'); return; }
          niBtn.classList.add('ni-songrow__fav--active');
          niToast('已收藏');
        });
    }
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
    niFillIcons();
    niLoadHotSongs();
    niAutoCarousel();
  });
})();
