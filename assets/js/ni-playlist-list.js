/**
 * 文件名: assets/js/ni-playlist-list.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-07
 * 说明: 歌单列表页逻辑（T6）。分类 tab（JS效果②）+ 防抖搜索（JS效果③）+ 分页，
 *       2 列封面网格。查询 ni_playlists；详情入口 T7 上线后跳 playlist-detail.html?id=N。
 *       依赖: supabase.js / ni-config.js / ni-common.js
 */
(function () {
  'use strict';

  var NI_TABS = ['全部', '华语', '粤语', '欧美', '摇滚', '电子', '轻音乐', '日韩'];
  var NI_PAGE_SIZE = 6;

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

  /* ---------- 加载列表 ---------- */
  function niLoad() {
    niListEl.innerHTML = '<div class="ni-empty" style="grid-column:1/-1">加载中…</div>';
    var niFrom = (niState.niPage - 1) * NI_PAGE_SIZE;
    var niQ = window.NI_SB
      .from('ni_playlists')
      .select('ni_id,ni_title,ni_cover,ni_description,ni_category', { count: 'exact' });
    if (niState.niTab !== '全部') niQ = niQ.eq('ni_category', niState.niTab);
    if (niState.niKw) niQ = niQ.ilike('ni_title', '*' + niState.niKw + '*');
    niQ.order('ni_id', { ascending: true })
      .range(niFrom, niFrom + NI_PAGE_SIZE - 1)
      .then(function (niRes) {
        if (niRes.error) {
          niListEl.innerHTML = '<div class="ni-empty" style="grid-column:1/-1">加载失败：' + niEscapeHtml(niRes.error.message) + '</div>';
          niRenderPager();
          return;
        }
        niState.niTotal = niRes.count || 0;
        niRenderList(niRes.data || []);
        niRenderPager();
      });
  }

  function niRenderList(niPlaylists) {
    if (!niPlaylists.length) {
      niListEl.innerHTML = '<div class="ni-empty" style="grid-column:1/-1">没有找到相关歌单</div>';
      return;
    }
    niListEl.innerHTML = '';
    niPlaylists.forEach(function (niP) {
      var niCard = document.createElement('a');
      niCard.className = 'ni-card ni-anim-fade';
      niCard.innerHTML =
        '<img class="ni-card__cover" src="' + niP.ni_cover + '" alt="' + niEscapeHtml(niP.ni_title) + '">' +
        '<div class="ni-card__body">' +
          '<p class="ni-card__title">' + niEscapeHtml(niP.ni_title) + '</p>' +
          '<p class="ni-card__sub">' + niEscapeHtml(niP.ni_description) + '</p>' +
        '</div>';
      niCard.addEventListener('click', function () {
        niToast('歌单详情页开发中（T7）：playlist-detail.html?id=' + niP.ni_id);
      });
      niListEl.appendChild(niCard);
    });
  }

  /* ---------- 分页 ---------- */
  function niRenderPager() {
    var niTotalPages = Math.max(1, Math.ceil(niState.niTotal / NI_PAGE_SIZE));
    niPagerEl.innerHTML =
      '<button class="ni-pagination__btn" id="niPrev" ' + (niState.niPage <= 1 ? 'disabled' : '') + '>上一页</button>' +
      '<span class="ni-pagination__info">第 ' + niState.niPage + ' / ' + niTotalPages + ' 页 · 共 ' + niState.niTotal + ' 个</span>' +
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
