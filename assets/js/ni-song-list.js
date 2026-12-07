/**
 * 文件名: assets/js/ni-song-list.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-07
 * 说明: 乐库列表页逻辑（T6）。分类 tab（JS效果②）+ 防抖搜索（JS效果③）+ 分页。
 *       查询 ni_songs join ni_singers，按播放量排序；支持 URL 传参 ?tab=类别。
 *       依赖: supabase.js / ni-config.js / ni-common.js
 */
(function () {
  'use strict';

  var NI_TABS = ['全部', '华语流行', '粤语经典', '欧美', '摇滚', '电子音乐', '轻音乐', '日韩'];
  var NI_PAGE_SIZE = 10;
  var NI_TAG_POOL = ['这音色纯粹天真', '中慢速的节奏', '副歌一开口就沦陷', '前奏一响就回忆', '单曲循环中', '治愈系推荐', '百听不厌', '深夜必听'];

  var niTabsEl = document.getElementById('niTabs');
  var niListEl = document.getElementById('niList');
  var niPagerEl = document.getElementById('niPager');
  var niSearchEl = document.getElementById('niSearchInput');

  var niState = { niPage: 1, niTab: niQuery('tab') && NI_TABS.indexOf(niQuery('tab')) > 0 ? niQuery('tab') : '全部', niKw: '', niTotal: 0 };

  /* ---------- 搜索图标 ---------- */
  document.getElementById('niSearchIcon').innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>';

  /* ---------- 渲染 tab（JS效果②） ---------- */
  function niRenderTabs() {
    niTabsEl.innerHTML = NI_TABS.map(function (niT) {
      return '<button class="ni-tab' + (niT === niState.niTab ? ' ni-tab--active' : '') + '" data-ni-tab="' + niT + '">' + niT + '</button>';
    }).join('');
    niTabsEl.querySelectorAll('.ni-tab').forEach(function (niBtn) {
      niBtn.addEventListener('click', function () {
        if (niState.niTab === this.getAttribute('data-ni-tab')) return;
        niState.niTab = this.getAttribute('data-ni-tab');
        niState.niPage = 1;
        niRenderTabs();
        niLoad();
      });
    });
  }

  /* ---------- 加载列表（分页 + 过滤 + 搜索） ---------- */
  function niLoad() {
    niListEl.innerHTML = '<div class="ni-empty">加载中…</div>';
    var niFrom = (niState.niPage - 1) * NI_PAGE_SIZE;
    var niQ = window.NI_SB
      .from('ni_songs')
      .select('ni_id,ni_title,ni_cover,ni_audio,ni_category,ni_singers(ni_name)', { count: 'exact' });
    if (niState.niTab !== '全部') niQ = niQ.eq('ni_category', niState.niTab);
    if (niState.niKw) niQ = niQ.ilike('ni_title', '*' + niState.niKw + '*');
    niQ.order('ni_play_count', { ascending: false })
      .range(niFrom, niFrom + NI_PAGE_SIZE - 1)
      .then(function (niRes) {
        if (niRes.error) {
          niListEl.innerHTML = '<div class="ni-empty">加载失败：' + niEscapeHtml(niRes.error.message) + '</div>';
          niRenderPager();
          return;
        }
        niState.niTotal = niRes.count || 0;
        niRenderList(niRes.data || []);
        niRenderPager();
      });
  }

  function niRenderList(niSongs) {
    if (!niSongs.length) {
      niListEl.innerHTML = '<div class="ni-empty">没有找到相关歌曲</div>';
      return;
    }
    niListEl.innerHTML = '';
    niSongs.forEach(function (niSong, niIdx) {
      var niSinger = (niSong.ni_singers && niSong.ni_singers.ni_name) || '未知歌手';
      var niRow = document.createElement('div');
      niRow.className = 'ni-songrow ni-anim-fade';
      niRow.innerHTML =
        '<img class="ni-songrow__cover" src="' + niSong.ni_cover + '" alt="封面">' +
        '<div class="ni-songrow__info">' +
          '<p class="ni-songrow__title">' + niEscapeHtml(niSong.ni_title) +
            '<span class="ni-songrow__tag">"' + NI_TAG_POOL[(niSong.ni_id + niIdx) % NI_TAG_POOL.length] + '"</span></p>' +
          '<p class="ni-songrow__singer">' + niEscapeHtml(niSinger) + ' · ' + niEscapeHtml(niSong.ni_category) + '</p>' +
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
      niRow.querySelector('.ni-songrow__fav').addEventListener('click', function () {
        niToggleFavSong(this, niSong.ni_id);
      });
      niListEl.appendChild(niRow);
    });
    niMarkSongFavs(niListEl, niSongs);
  }

  /* ---------- 分页 ---------- */
  function niRenderPager() {
    var niTotalPages = Math.max(1, Math.ceil(niState.niTotal / NI_PAGE_SIZE));
    niPagerEl.innerHTML =
      '<button class="ni-pagination__btn" id="niPrev" ' + (niState.niPage <= 1 ? 'disabled' : '') + '>上一页</button>' +
      '<span class="ni-pagination__info">第 ' + niState.niPage + ' / ' + niTotalPages + ' 页 · 共 ' + niState.niTotal + ' 首</span>' +
      '<button class="ni-pagination__btn" id="niNext" ' + (niState.niPage >= niTotalPages ? 'disabled' : '') + '>下一页</button>';
    var niPrev = document.getElementById('niPrev');
    var niNext = document.getElementById('niNext');
    if (niPrev) niPrev.addEventListener('click', function () { niState.niPage--; niLoad(); niScrollTop(); });
    if (niNext) niNext.addEventListener('click', function () { niState.niPage++; niLoad(); niScrollTop(); });
  }

  function niScrollTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }

  /* ---------- 防抖搜索（JS效果③） ---------- */
  niSearchEl.addEventListener('input', niDebounce(function () {
    niState.niKw = this.value.trim();
    niState.niPage = 1;
    niLoad();
  }, 300));

  /* ---------- 初始化 ---------- */
  niRenderTabs();
  niLoad();
})();
