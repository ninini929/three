/**
 * 文件名: assets/js/ni-search.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-10
 * 说明: 搜索页逻辑（T8）。防抖搜索（JS效果③）：并行调用 ni-api 统一接口搜索
 *       ni_songs / ni_singers / ni_playlists 三区渲染（P1#5 方案A）；结果行跳对应详情页。
 *       AI 搜歌入口跳 ai.html。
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

  /* ---------- 搜索（统一接口：并行搜歌曲/歌手/歌单三实体） ---------- */
  function niDoSearch(niKw) {
    if (!niKw) {
      niHotsEl.classList.remove('ni-hidden');
      niResultsEl.innerHTML = '';
      return;
    }
    niHotsEl.classList.add('ni-hidden');
    niResultsEl.innerHTML = '<div class="ni-empty">搜索中…</div>';

    Promise.all([
      niApiFn('search', 'songs', { kw: niKw, limit: 10 }),
      niApiFn('search', 'singers', { kw: niKw, limit: 6 }),
      niApiFn('search', 'playlists', { kw: niKw, limit: 6 })
    ]).then(function (niArr) {
      var niSongs = (niArr[0].code === 0 && niArr[0].data.list) || [];
      var niSingers = (niArr[1].code === 0 && niArr[1].data.list) || [];
      var niPlaylists = (niArr[2].code === 0 && niArr[2].data.list) || [];
      if (niArr[0].code !== 0 && niArr[1].code !== 0 && niArr[2].code !== 0) {
        niResultsEl.innerHTML = '<div class="ni-empty">搜索失败，请稍后重试</div>';
        return;
      }
      if (!niSongs.length && !niSingers.length && !niPlaylists.length) {
        niResultsEl.innerHTML = '<div class="ni-empty">没有找到与「' + niEscapeHtml(niKw) + '」相关的内容</div>';
        return;
      }
      niResultsEl.innerHTML = '';
      // 分类 tab（P2#14）：全部/歌曲/歌手/歌单，带每类总数
      var niTabData = [
        { niType: 'all', niLabel: '全部', niCount: niSongs.length + niSingers.length + niPlaylists.length },
        { niType: 'songs', niLabel: '歌曲', niCount: niSongs.length },
        { niType: 'singers', niLabel: '歌手', niCount: niSingers.length },
        { niType: 'playlists', niLabel: '歌单', niCount: niPlaylists.length }
      ].filter(function (niT) { return niT.niType === 'all' || niT.niCount > 0; });
      var niTabBar = document.createElement('div');
      niTabBar.className = 'ni-tabs ni-searchtabs';
      niTabBar.innerHTML = niTabData.map(function (niT, niI) {
        return '<span class="ni-tab' + (niI === 0 ? ' ni-tab--active' : '') +
          '" data-ni-type="' + niT.niType + '">' + niT.niLabel + ' ' + niT.niCount + '</span>';
      }).join('');
      niResultsEl.appendChild(niTabBar);
      niTabBar.querySelectorAll('.ni-tab').forEach(function (niTab) {
        niTab.addEventListener('click', function () {
          niTabBar.querySelectorAll('.ni-tab').forEach(function (niT) { niT.classList.remove('ni-tab--active'); });
          this.classList.add('ni-tab--active');
          var niType = this.getAttribute('data-ni-type');
          niResultsEl.querySelectorAll('.ni-secresult').forEach(function (niSec) {
            niSec.classList.toggle('ni-hidden',
              niType !== 'all' && niSec.getAttribute('data-ni-type') !== niType);
          });
        });
      });
      if (niSongs.length) niRenderSongs(niSongs);
      if (niSingers.length) niRenderSingers(niSingers);
      if (niPlaylists.length) niRenderPlaylists(niPlaylists);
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
    niSec.setAttribute('data-ni-type', 'songs');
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
    niSec.setAttribute('data-ni-type', 'singers');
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
    niSec.setAttribute('data-ni-type', 'playlists');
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
