/**
 * 文件名: assets/js/ni-playlist-detail.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-07
 * 说明: 歌单详情页逻辑（T7）。URL ?id=N 加载 ni_playlists 资料与曲目
 *       （ni_playlist_songs join ni_songs，按 ni_sort 排序），曲目行跳 song-detail.html?id=N。
 *       依赖: supabase.js / ni-config.js / ni-common.js
 */
(function () {
  'use strict';

  var niHeadEl = document.getElementById('niDetailBody');
  var niListEl = document.getElementById('niSongList');

  /* ---------- 加载歌单 ---------- */
  function niLoadPlaylist() {
    var niId = niQuery('id');
    if (!niId) { niShowError('缺少歌单 id 参数，请从歌单列表进入'); return; }
    window.NI_SB.from('ni_playlists')
      .select('*')
      .eq('ni_id', niId)
      .maybeSingle()
      .then(function (niRes) {
        if (niRes.error || !niRes.data) {
          niShowError('歌单不存在（id=' + niEscapeHtml(niId) + '）');
          return;
        }
        niRenderHead(niRes.data);
        niLoadSongs(niRes.data.ni_id);
      });
  }

  function niShowError(niMsg) {
    niHeadEl.innerHTML =
      '<div class="ni-empty" style="padding-top:80px">' + niMsg +
      '<div style="margin-top:14px"><a class="ni-btn ni-btn--ghost" href="playlist-list.html">去歌单列表</a></div></div>';
  }

  function niRenderHead(niP) {
    document.title = niP.ni_title + ' - 酷狗音乐';
    niHeadEl.innerHTML =
      '<div class="ni-detail-head ni-anim-fade">' +
        '<img class="ni-detail-head__cover" src="' + niP.ni_cover + '" alt="' + niEscapeHtml(niP.ni_title) + '">' +
        '<div class="ni-detail-head__info">' +
          '<p class="ni-detail-head__title">' + niEscapeHtml(niP.ni_title) + '</p>' +
          '<p class="ni-detail-head__sub">' + niEscapeHtml(niP.ni_category) + ' · ' + niEscapeHtml(niP.ni_description) + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="ni-sechead">' +
        '<span class="ni-sechead__title">曲目列表</span>' +
      '</div>';
  }

  /* ---------- 加载曲目（join 排序） ---------- */
  function niLoadSongs(niPlaylistId) {
    window.NI_SB.from('ni_playlist_songs')
      .select('ni_sort,ni_songs(ni_id,ni_title,ni_cover,ni_audio,ni_category,ni_singers(ni_name))')
      .eq('ni_playlist_id', niPlaylistId)
      .order('ni_sort', { ascending: true })
      .then(function (niRes) {
        if (niRes.error) {
          niListEl.innerHTML = '<div class="ni-empty">曲目加载失败：' + niEscapeHtml(niRes.error.message) + '</div>';
          return;
        }
        var niRows = (niRes.data || []).map(function (niR) { return niR.ni_songs; }).filter(Boolean);
        if (!niRows.length) {
          niListEl.innerHTML = '<div class="ni-empty">该歌单暂无曲目</div>';
          return;
        }
        niListEl.innerHTML = '';
        niRows.forEach(function (niSong, niIdx) {
          var niSinger = (niSong.ni_singers && niSong.ni_singers.ni_name) || '未知歌手';
          var niRow = document.createElement('a');
          niRow.className = 'ni-songrow ni-anim-fade';
          niRow.href = 'song-detail.html?id=' + niSong.ni_id;
          niRow.innerHTML =
            '<span class="ni-songrow__no">' + (niIdx + 1) + '</span>' +
            '<img class="ni-songrow__cover" src="' + niSong.ni_cover + '" alt="封面">' +
            '<div class="ni-songrow__info">' +
              '<p class="ni-songrow__title">' + niEscapeHtml(niSong.ni_title) + '</p>' +
              '<p class="ni-songrow__singer">' + niEscapeHtml(niSinger) + '</p>' +
            '</div>';
          niListEl.appendChild(niRow);
        });
      });
  }

  niLoadPlaylist();
})();
