/**
 * 文件名: assets/js/ni-search.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-07
 * 说明: 搜索页逻辑（T8）。防抖搜索（JS效果③）：并行查询 ni_songs（标题）/
 *       ni_singers（名字）/ ni_playlists（标题）三区渲染；结果行跳对应详情页。
 *       AI 搜歌入口 T9 上线后跳 ai.html。
 *       依赖: supabase.js / ni-config.js / ni-common.js
 */
(function () {
  'use strict';

  var NI_HOT_WORDS = ['晴天', '周杰伦', 'Faded', '华语经典', '轻音乐', '学习'];
  var niInputEl = document.getElementById('niSearchInput');
  var niHotsEl = document.getElementById('niHots');
  var niResultsEl = document.getElementById('niResults');

  /* ---------- 静态图标 ---------- */
  document.getElementById('niSearchIcon').innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>';
  document.getElementById('niAiIcon').innerHTML =
    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l1.8 4.6L18.5 6l-2.4 4 4 2.4-4.6 1.8L17 19l-4-2.4L10.6 21 9 16.6 4.5 18.5 6.9 14 3 12l4.6-1.8L6 6l4 2.4z"/></svg>';

  /* ---------- 热门词 ---------- */
  var niChipsEl = document.getElementById('niHotChips');
  niChipsEl.innerHTML = NI_HOT_WORDS.map(function (niW) {
    return '<span class="ni-hots__chip" data-ni-w="' + niW + '">' + niEscapeHtml(niW) + '</span>';
  }).join('');
  niChipsEl.querySelectorAll('.ni-hots__chip').forEach(function (niChip) {
    niChip.addEventListener('click', function () {
      niInputEl.value = this.getAttribute('data-ni-w');
      niDoSearch(this.getAttribute('data-ni-w'));
    });
  });

  /* ---------- AI 入口（跳 ai.html，T9 已上线） ---------- */
  document.getElementById('niAiBanner').addEventListener('click', function () {
    location.href = 'ai.html';
  });

  /* ---------- 搜索（先查歌手拿 id，歌曲按标题或歌手匹配） ---------- */
  function niDoSearch(niKw) {
    if (!niKw) {
      niHotsEl.classList.remove('ni-hidden');
      niResultsEl.innerHTML = '';
      return;
    }
    niHotsEl.classList.add('ni-hidden');
    niResultsEl.innerHTML = '<div class="ni-empty">搜索中…</div>';

    // kw 清理（or 条件不含逗号/括号字符，避免破坏语法）
    var niSafeKw = niKw.replace(/[,()]/g, '');

    Promise.all([
      window.NI_SB.from('ni_singers')
        .select('ni_id,ni_name,ni_avatar,ni_region')
        .ilike('ni_name', '*' + niKw + '*')
        .limit(6),
      window.NI_SB.from('ni_playlists')
        .select('ni_id,ni_title,ni_cover,ni_category')
        .ilike('ni_title', '*' + niKw + '*')
        .limit(6)
    ]).then(function (niArr) {
      var niSingers = niArr[0].data || [];
      var niPlaylists = niArr[1].data || [];

      // 歌曲：标题匹配 或 属于匹配到的歌手（同表 or）
      var niOr = ['ni_title.ilike.*' + niSafeKw + '*'];
      var niIds = niSingers.map(function (niS) { return niS.ni_id; });
      if (niIds.length) niOr.push('ni_singer_id.in.(' + niIds.join(',') + ')');

      return window.NI_SB.from('ni_songs')
        .select('ni_id,ni_title,ni_cover,ni_audio,ni_category,ni_singers(ni_name)')
        .or(niOr.join(','))
        .order('ni_play_count', { ascending: false })
        .limit(10)
        .then(function (niSongsRes) {
          // 评审修复#2：查询失败时明确提示，不伪装成无结果（评审问题#2）
          if (niSongsRes.error) {
            niResultsEl.innerHTML = '<div class="ni-empty">搜索失败，请稍后重试</div>';
            return;
          }
          var niSongs = niSongsRes.data || [];
          if (!niSongs.length && !niSingers.length && !niPlaylists.length) {
            niResultsEl.innerHTML = '<div class="ni-empty">没有找到与「' + niEscapeHtml(niKw) + '」相关的内容</div>';
            return;
          }
          niResultsEl.innerHTML = '';
          if (niSongs.length) niRenderSongs(niSongs);
          if (niSingers.length) niRenderSingers(niSingers);
          if (niPlaylists.length) niRenderPlaylists(niPlaylists);
        });
    }).catch(function () {
      niResultsEl.innerHTML = '<div class="ni-empty">网络异常，请稍后重试</div>';
    });
  }

  function niSecTitle(niText) {
    var niEl = document.createElement('div');
    niEl.className = 'ni-sechead';
    niEl.innerHTML = '<span class="ni-sechead__title">' + niText + '</span>';
    return niEl;
  }

  function niRenderSongs(niSongs) {
    var niSec = document.createElement('div');
    niSec.className = 'ni-secresult';
    niSec.appendChild(niSecTitle('歌曲'));
    niSongs.forEach(function (niSong) {
      var niSinger = (niSong.ni_singers && niSong.ni_singers.ni_name) || '未知歌手';
      var niRow = document.createElement('a');
      niRow.className = 'ni-songrow';
      niRow.href = 'song-detail.html?id=' + niSong.ni_id;
      niRow.innerHTML =
        '<img class="ni-songrow__cover" src="' + niSong.ni_cover + '" alt="封面">' +
        '<div class="ni-songrow__info">' +
          '<p class="ni-songrow__title">' + niEscapeHtml(niSong.ni_title) + '</p>' +
          '<p class="ni-songrow__singer">' + niEscapeHtml(niSinger) + ' · ' + niEscapeHtml(niSong.ni_category) + '</p>' +
        '</div>';
      niSec.appendChild(niRow);
    });
    niResultsEl.appendChild(niSec);
  }

  function niRenderSingers(niSingers) {
    var niSec = document.createElement('div');
    niSec.className = 'ni-secresult';
    niSec.appendChild(niSecTitle('歌手'));
    niSingers.forEach(function (niS) {
      var niRow = document.createElement('a');
      niRow.className = 'ni-songrow';
      niRow.href = 'singer-detail.html?id=' + niS.ni_id;
      niRow.innerHTML =
        '<img class="ni-songrow__cover" style="border-radius:50%" src="' + niS.ni_avatar + '" alt="' + niEscapeHtml(niS.ni_name) + '">' +
        '<div class="ni-songrow__info">' +
          '<p class="ni-songrow__title">' + niEscapeHtml(niS.ni_name) + '</p>' +
          '<p class="ni-songrow__singer">' + niEscapeHtml(niS.ni_region) + '</p>' +
        '</div>';
      niSec.appendChild(niRow);
    });
    niResultsEl.appendChild(niSec);
  }

  function niRenderPlaylists(niPlaylists) {
    var niSec = document.createElement('div');
    niSec.className = 'ni-secresult';
    niSec.appendChild(niSecTitle('歌单'));
    niPlaylists.forEach(function (niP) {
      var niRow = document.createElement('a');
      niRow.className = 'ni-songrow';
      niRow.href = 'playlist-detail.html?id=' + niP.ni_id;
      niRow.innerHTML =
        '<img class="ni-songrow__cover" src="' + niP.ni_cover + '" alt="封面">' +
        '<div class="ni-songrow__info">' +
          '<p class="ni-songrow__title">' + niEscapeHtml(niP.ni_title) + '</p>' +
          '<p class="ni-songrow__singer">' + niEscapeHtml(niP.ni_category) + '</p>' +
        '</div>';
      niSec.appendChild(niRow);
    });
    niResultsEl.appendChild(niSec);
  }

  /* ---------- 防抖搜索（JS效果③） ---------- */
  niInputEl.addEventListener('input', niDebounce(function () {
    niDoSearch(this.value.trim());
  }, 300));
})();
