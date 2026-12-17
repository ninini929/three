/**
 * 文件名: assets/js/ni-playlist.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-08
 * 说明: 播放列表页逻辑（T16）。三个 tab：正在播放（读 ni-common 队列，可切歌/
 *       收藏/移除）、单曲足迹（本人播放日志去重）、歌单足迹（ni_playlists）。
 *       收藏复用 niToggleFavSong；切歌用 niPlaySong。
 */
(function () {
  'use strict';

  var niBodyEl = document.getElementById('niQBody');
  var niCountEl = document.getElementById('niQCount');
  var niSourceEl = document.getElementById('niQSourceLink');

  function niFillIcons() {
    var niIcons = {
      niQVipCrown: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 8l4 3 5-6 5 6 4-3v9H3z"/></svg>',
      niQIconOrder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h12M4 17h8"/><path d="M16 15l3 3 3-3" transform="translate(-3 0)"/></svg>',
      niQIconEdit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 20h16"/><path d="M6 16l10-10 3 3-10 10H6z"/></svg>',
      niQIconRecent: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 13h5"/></svg>',
      niQIconDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg>'
    };
    Object.keys(niIcons).forEach(function (niId) {
      var niEl = document.getElementById(niId);
      if (niEl) niEl.innerHTML = niIcons[niId];
    });
  }

  /* ---------- 歌曲行（队列/足迹共用） ---------- */
  function niSongRow(niSong, niOpts) {
    var niRow = document.createElement('div');
    niRow.className = 'ni-qlist__row' + (niOpts.niActive ? ' ni-qlist__row--active' : '');
    var niSinger = niSong.ni_singer || (niSong.ni_singers && niSong.ni_singers.ni_name) || '未知歌手';
    niRow.innerHTML =
      '<img class="ni-qlist__cover" src="' + niSong.ni_cover + '" alt="封面">' +
      '<div class="ni-qlist__info">' +
        '<p class="ni-qlist__title">' + niEscapeHtml(niSong.ni_title) + '</p>' +
        '<p class="ni-qlist__singer">' + niEscapeHtml(niSinger) + ' <i class="ni-qlist__viptag">VIP</i></p>' +
      '</div>' +
      '<button class="ni-qlist__heart" aria-label="收藏">' +
        '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20s-7.5-4.6-9.3-9.3C1.5 7.4 3.7 4.5 6.9 4.5c2 0 3.6 1.1 4.6 2.7a5.5 5.5 0 0 1 4.6-2.7c3.2 0 5.4 2.9 4.2 6.2C19.5 15.4 12 20 12 20z"/></svg>' +
      '</button>' +
      (niOpts.niRemovable ? '<button class="ni-qlist__remove" aria-label="移除">✕</button>' : '');
    // 点击切歌
    niRow.querySelector('.ni-qlist__info').addEventListener('click', function () {
      niPlaySong({
        ni_id: niSong.ni_id,
        ni_title: niSong.ni_title,
        ni_singer: niSinger,
        ni_cover: niSong.ni_cover,
        ni_audio: niSong.ni_audio
      });
      niOpts.niOnPlay && niOpts.niOnPlay();
    });
    // 红心收藏
    niRow.querySelector('.ni-qlist__heart').addEventListener('click', function () {
      this.classList.add('ni-qlist__heart--active');
      niToggleFavSong(this, niSong.ni_id);
    });
    // 移除
    var niRm = niRow.querySelector('.ni-qlist__remove');
    if (niRm) {
      niRm.addEventListener('click', function () {
        var niQueue = niGetQueue();
        var niNext = niQueue.filter(function (s) { return s.ni_id !== niSong.ni_id; });
        niSetQueue(niNext, niGetQueueSource());
        niRenderQueue();
        niToast('已从列表移除');
      });
    }
    return niRow;
  }

  /* ---------- tab1：正在播放（队列） ---------- */
  function niRenderQueue() {
    var niQueue = niGetQueue();
    var niCur = niGetNow();
    niSourceEl.textContent = '来自：' + (niGetQueueSource() || '最近播放');
    niCountEl.textContent = '已播 ' + Math.max(0, niQueue.length - 1) + '/' + niQueue.length;
    niBodyEl.innerHTML = '';
    if (!niQueue.length) {
      niBodyEl.innerHTML = '<div class="ni-empty">队列空空如也，去<a href="song-list.html" style="color:var(--ni-primary)">乐库</a>挑一首吧</div>';
      return;
    }
    niQueue.forEach(function (niSong) {
      var niRow = niSongRow(niSong, {
        niActive: niCur && niCur.ni_id === niSong.ni_id,
        niRemovable: true,
        niOnPlay: niRenderQueue
      });
      niBodyEl.appendChild(niRow);
    });
  }

  /* ---------- tab2：单曲足迹（播放日志去重） ---------- */
  function niRenderSongTrail() {
    var niUser = niGetUser();
    niSourceEl.textContent = '来自：单曲足迹';
    niBodyEl.innerHTML = '<div class="ni-empty">加载中…</div>';
    if (!niUser || !niUser.id) {
      niBodyEl.innerHTML = '<div class="ni-empty">登录后可查看听歌足迹</div>';
      niCountEl.textContent = '';
      return;
    }
    window.NI_SB.from('ni_play_logs')
      .select('ni_songs(ni_id,ni_title,ni_cover,ni_audio,ni_singers(ni_name))')
      .eq('ni_user_id', niUser.id)
      .order('ni_played_at', { ascending: false })
      .limit(30)
      .then(function (niRes) {
        var niSeen = {};
        var niSongs = [];
        (niRes.data || []).forEach(function (niR) {
          var niS = niR.ni_songs;
          if (niS && !niSeen[niS.ni_id]) { niSeen[niS.ni_id] = true; niSongs.push(niS); }
        });
        niCountEl.textContent = '共 ' + niSongs.length + ' 首';
        niBodyEl.innerHTML = '';
        if (!niSongs.length) {
          niBodyEl.innerHTML = '<div class="ni-empty">还没有播放记录</div>';
          return;
        }
        niSongs.forEach(function (niSong) {
          niBodyEl.appendChild(niSongRow(niSong, { niActive: false, niRemovable: false }));
        });
      });
  }

  /* ---------- tab3：歌单足迹（歌单列表） ---------- */
  function niRenderPlTrail() {
    niSourceEl.textContent = '来自：歌单足迹';
    niCountEl.textContent = '';
    niBodyEl.innerHTML = '<div class="ni-empty">加载中…</div>';
    window.NI_SB.from('ni_playlists')
      .select('ni_id,ni_title,ni_cover,ni_category')
      .order('ni_id')
      .then(function (niRes) {
        niBodyEl.innerHTML = '';
        if (niRes.error || !niRes.data || !niRes.data.length) {
          niBodyEl.innerHTML = '<div class="ni-empty">歌单数据加载失败</div>';
          return;
        }
        niCountEl.textContent = '共 ' + niRes.data.length + ' 个';
        niRes.data.forEach(function (niPl) {
          var niRow = document.createElement('a');
          niRow.className = 'ni-qlist__row';
          niRow.href = 'playlist-detail.html?id=' + niPl.ni_id;
          niRow.innerHTML =
            '<img class="ni-qlist__cover" src="' + niPl.ni_cover + '" alt="封面">' +
            '<div class="ni-qlist__info">' +
              '<p class="ni-qlist__title">' + niEscapeHtml(niPl.ni_title) + '</p>' +
              '<p class="ni-qlist__singer">' + niEscapeHtml(niPl.ni_category || '歌单') + '</p>' +
            '</div>';
          niBodyEl.appendChild(niRow);
        });
      });
  }

  function niBind() {
    // tab 切换
    var niTabs = document.getElementById('niQTabs');
    niTabs.addEventListener('click', function (niEv) {
      var niT = niEv.target.closest('.ni-qlist__tab');
      if (!niT) return;
      niTabs.querySelectorAll('.ni-qlist__tab').forEach(function (x) { x.classList.remove('ni-qlist__tab--on'); });
      niT.classList.add('ni-qlist__tab--on');
      var niKey = niT.getAttribute('data-ni-qtab');
      if (niKey === 'now') niRenderQueue();
      else if (niKey === 'song') niRenderSongTrail();
      else niRenderPlTrail();
    });
    // 底部操作
    document.getElementById('niQOrder').addEventListener('click', function () { niToast('顺序播放'); });
    document.getElementById('niQEdit').addEventListener('click', function () { niToast('点歌曲右侧 ✕ 即可移除'); });
    document.getElementById('niQRecent').addEventListener('click', function () {
      document.querySelector('[data-ni-qtab="song"]').click();
    });
    document.getElementById('niQCollapse').addEventListener('click', function () {
      if (history.length > 1) history.back();
      else location.href = 'index.html';
    });
    document.getElementById('niQVipBtn').addEventListener('click', function () {
      location.href = 'vip.html';
    });
    document.getElementById('niQSourceLink').addEventListener('click', function () {
      location.href = 'fav.html';
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    niFillIcons();
    niBind();
    niRenderQueue();
  });
})();
