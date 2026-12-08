/**
 * 文件名: assets/js/ni-fav.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-08
 * 说明: 我喜欢页逻辑（T16）。真实收藏列表（ni_favorites join ni_songs join
 *       ni_singers，按收藏月份分组）；分类横滑卡按歌手分组（点击过滤）；
 *       「播放全部」把整表写入播放队列并播第一首（niSetQueue + niPlaySong）；
 *       行内红心可取消收藏（移除行并同步计数）。未登录跳登录页。
 */
(function () {
  'use strict';

  var niFavs = [];           // 收藏歌曲（含 ni_created_at）
  var niCurSinger = '全部';

  function niFillIcons() {
    var niIcons = {
      niFavBack: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 18l-6-6 6-6"/></svg>',
      niFavHeadset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><circle cx="12" cy="9" r="6"/><path d="M12 15c0 3-2 5-5 5M9 11c1 1.2 5 1.2 6 0"/></svg>',
      niFavSearch: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
      niFavPlayIcon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5l11 6.5-11 6.5z"/></svg>',
      niFavHeartAll: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 12h4l2-5 3 10 2-5h5"/></svg>',
      niFavFilter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg>',
      niFavSort: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 4v14M8 18l-3-3M8 18l3-3M16 20V6M16 6l-3 3M16 6l3 3"/></svg>',
      niFavVipCrown: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 8l4 3 5-6 5 6 4-3v9H3z"/></svg>'
    };
    Object.keys(niIcons).forEach(function (niId) {
      var niEl = document.getElementById(niId);
      if (niEl) niEl.innerHTML = niIcons[niId];
    });
  }

  /* ---------- 加载收藏列表 ---------- */
  function niLoadFavs() {
    var niUser = niGetUser();
    window.NI_SB.from('ni_favorites')
      .select('ni_created_at,ni_songs(ni_id,ni_title,ni_cover,ni_audio,ni_category,ni_singers(ni_name))')
      .eq('ni_user_id', niUser.id)
      .order('ni_created_at', { ascending: false })
      .then(function (niRes) {
        niFavs = (niRes.data || [])
          .map(function (niR) { return niR.ni_songs ? niR : null; })
          .filter(Boolean);
        document.getElementById('niFavCount').textContent = niFavs.length;
        document.getElementById('niFavAllCount').textContent = niFavs.length;
        var niVipN = Math.max(0, niFavs.length - Math.floor(niFavs.length / 3));
        document.getElementById('niFavVipN').textContent = niVipN;
        niRenderCats();
        niRenderList();
      });
  }

  /* ---------- 分类横滑卡（全部 + 歌手分组） ---------- */
  function niRenderCats() {
    var niBox = document.getElementById('niFavCats');
    var niBySinger = {};
    niFavs.forEach(function (niR) {
      var niName = (niR.ni_songs.ni_singers && niR.ni_songs.ni_singers.ni_name) || '未知歌手';
      if (!niBySinger[niName]) niBySinger[niName] = [];
      niBySinger[niName].push(niR);
    });
    var niNames = Object.keys(niBySinger).slice(0, 3);
    var niHtml = '<span class="ni-favcat ni-favcat--all ni-favcat--on" data-ni-cat="全部">' +
      '<span class="ni-favcat__gridicon"><i></i><i></i><i></i><i></i></span><span>全部</span></span>';
    niNames.forEach(function (niName) {
      niHtml += '<span class="ni-favcat" data-ni-cat="' + niEscapeHtml(niName) + '">' +
        '<span class="ni-favcat__info"><b>' + niEscapeHtml(niName) + '</b><i>' + niBySinger[niName].length + '首</i></span>' +
        '<img class="ni-favcat__cover" src="' + niBySinger[niName][0].ni_songs.ni_cover + '" alt="封面"></span>';
    });
    niBox.innerHTML = niHtml;
    niBox.querySelectorAll('.ni-favcat').forEach(function (niCat) {
      niCat.addEventListener('click', function () {
        niBox.querySelectorAll('.ni-favcat').forEach(function (x) { x.classList.remove('ni-favcat--on'); });
        niCat.classList.add('ni-favcat--on');
        niCurSinger = niCat.getAttribute('data-ni-cat');
        niRenderList();
      });
    });
  }

  /* ---------- 按月分组渲染列表 ---------- */
  function niRenderList() {
    var niBox = document.getElementById('niFavList');
    var niList = niFavs.filter(function (niR) {
      if (niCurSinger === '全部') return true;
      return (niR.ni_songs.ni_singers && niR.ni_songs.ni_singers.ni_name) === niCurSinger;
    });
    niBox.innerHTML = '';
    if (!niList.length) {
      niBox.innerHTML = '<div class="ni-empty">还没有收藏歌曲，去<a href="song-list.html" style="color:var(--ni-primary)">乐库</a>看看</div>';
      return;
    }
    // 按月份分组（2026年6月 格式）
    var niGroups = {};
    var niOrder = [];
    niList.forEach(function (niR) {
      var niD = niR.ni_created_at ? new Date(niR.ni_created_at) : new Date();
      var niKey = niD.getFullYear() + '年' + (niD.getMonth() + 1) + '月';
      if (!niGroups[niKey]) { niGroups[niKey] = []; niOrder.push(niKey); }
      niGroups[niKey].push(niR);
    });
    niOrder.forEach(function (niKey) {
      var niHead = document.createElement('p');
      niHead.className = 'ni-favmonth';
      niHead.textContent = niKey;
      niBox.appendChild(niHead);
      niGroups[niKey].forEach(function (niR) {
        var niSong = niR.ni_songs;
        var niSinger = (niSong.ni_singers && niSong.ni_singers.ni_name) || '未知歌手';
        var niRow = document.createElement('div');
        niRow.className = 'ni-favrow';
        niRow.innerHTML =
          '<img class="ni-favrow__cover" src="' + niSong.ni_cover + '" alt="封面">' +
          '<div class="ni-favrow__info">' +
            '<p class="ni-favrow__title">' + niEscapeHtml(niSong.ni_title) + '</p>' +
            '<p class="ni-favrow__singer">' + niEscapeHtml(niSinger) +
              ' <i class="ni-favrow__viptag">VIP</i><i class="ni-favrow__viptag">蜻蜓母带</i><i class="ni-favrow__mv">MV</i></p>' +
          '</div>' +
          '<span class="ni-favrow__op" data-ni-op="bell"></span>' +
          '<button class="ni-favrow__heart ni-favrow__heart--active" aria-label="取消收藏">' +
            '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20s-7.5-4.6-9.3-9.3C1.5 7.4 3.7 4.5 6.9 4.5c2 0 3.6 1.1 4.6 2.7a5.5 5.5 0 0 1 4.6-2.7c3.2 0 5.4 2.9 4.2 6.2C19.5 15.4 12 20 12 20z"/></svg>' +
          '</button>';
        // 点行：写队列（我喜欢 整表）并播放该歌
        niRow.querySelector('.ni-favrow__info').addEventListener('click', function () {
          niSetQueueByFavs(niSong.ni_id);
          niPlaySong({
            ni_id: niSong.ni_id,
            ni_title: niSong.ni_title,
            ni_singer: niSinger,
            ni_cover: niSong.ni_cover,
            ni_audio: niSong.ni_audio
          });
          niToast('播放：「' + niSong.ni_title + '」（已生成播放列表）');
        });
        // 铃铛占位
        niRow.querySelector('[data-ni-op="bell"]').addEventListener('click', function () {
          niToast('设为铃声（演示）');
        });
        // 取消收藏
        niRow.querySelector('.ni-favrow__heart').addEventListener('click', function () {
          niToggleFavSong(this, niSong.ni_id);
          setTimeout(function () {
            niFavs = niFavs.filter(function (x) { return x.ni_songs.ni_id !== niSong.ni_id; });
            document.getElementById('niFavCount').textContent = niFavs.length;
            document.getElementById('niFavAllCount').textContent = niFavs.length;
            niRenderCats();
            niRenderList();
          }, 600);
        });
        niBox.appendChild(niRow);
      });
    });
  }

  /** 把「我喜欢」整表写入播放队列（供播放列表页与上/下一曲） */
  function niSetQueueByFavs(niFirstId) {
    var niQueue = niFavs.map(function (niR) {
      var niS = niR.ni_songs;
      return {
        ni_id: niS.ni_id,
        ni_title: niS.ni_title,
        ni_singer: (niS.ni_singers && niS.ni_singers.ni_name) || '未知歌手',
        ni_cover: niS.ni_cover,
        ni_audio: niS.ni_audio
      };
    });
    if (niFirstId) {
      var niIdx = niQueue.findIndex(function (s) { return s.ni_id === niFirstId; });
      if (niIdx > 0) niQueue.unshift(niQueue.splice(niIdx, 1)[0]);
    }
    niSetQueue(niQueue, '我喜欢');
  }

  /* ---------- 播放全部 ---------- */
  function niBind() {
    document.getElementById('niFavPlayAll').addEventListener('click', function () {
      if (!niFavs.length) { niToast('还没有收藏歌曲'); return; }
      niSetQueueByFavs(null);
      var niFirst = niFavs[0].ni_songs;
      niPlaySong({
        ni_id: niFirst.ni_id,
        ni_title: niFirst.ni_title,
        ni_singer: (niFirst.ni_singers && niFirst.ni_singers.ni_name) || '未知歌手',
        ni_cover: niFirst.ni_cover,
        ni_audio: niFirst.ni_audio
      });
      niToast('播放全部 ' + niFavs.length + ' 首（已生成播放列表）');
    });
    // 专辑 tab（演示提示）
    document.querySelector('.ni-favtabs').addEventListener('click', function () {
      niToast('专辑视图为演示功能');
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    niFillIcons();
    niRestoreAuth().then(function (niSession) {
      if (!niSession) { niRequireLogin(); return; }
      niBind();
      niLoadFavs();
    });
  });
})();
