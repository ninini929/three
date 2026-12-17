/**
 * 文件名: assets/js/ni-singer-list.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-15
 * 说明: 歌手分类页逻辑（还原酷狗参考图）。地区+性别双行筛选（JS效果②）+ 防抖搜索（JS效果③）
 *       + 单列行式列表（圆头像/粉丝数/已入驻/关注按钮）+ 右侧字母索引定位。
 *       关注写 ni_follows（RLS 仅本人，未登录引导去登录页）；?mine=1 只看已关注。
 *       数据统一走 ni-api（ni_singers 新列 ni_gender/ni_fans/ni_verified/ni_initial）。
 *       依赖: supabase.js / ni-config.js / ni-common.js
 */
(function () {
  'use strict';

  var NI_REGIONS = ['全部', '华语', '粤语', '欧美', '电子', '轻音乐', '日韩'];
  var NI_GENDERS = ['全部', '男', '女', '组合'];
  var NI_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#'.split('');

  var niRegionEl = document.getElementById('niRegionTabs');
  var niGenderEl = document.getElementById('niGenderTabs');
  var niListEl = document.getElementById('niList');
  var niAlphaEl = document.getElementById('niAlphaBar');
  var niSearchEl = document.getElementById('niSearchInput');

  var niState = {
    niRegion: niQuery('tab') && NI_REGIONS.indexOf(niQuery('tab')) > 0 ? niQuery('tab') : '全部',
    niGender: '全部',
    niKw: '',
    niMine: niQuery('mine') === '1',
    niFollowSet: {},   // ni_singer_id -> true（已关注）
    niList: []         // 当前接口返回（mine 模式下前端过滤）
  };

  /* ---------- 搜索图标 ---------- */
  document.getElementById('niSearchIcon').innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>';

  /* ---------- 双行筛选 chips（JS效果②） ---------- */
  function niRenderChips(niEl, niArr, niCur, niKey) {
    niEl.innerHTML = niArr.map(function (niT) {
      return '<button class="ni-tab' + (niT === niCur ? ' ni-tab--active' : '') + '" data-ni-key="' + niKey + '" data-ni-val="' + niT + '">' + niT + '</button>';
    }).join('');
    niEl.querySelectorAll('.ni-tab').forEach(function (niBtn) {
      niBtn.addEventListener('click', function () {
        var niVal = this.getAttribute('data-ni-val');
        var niK = this.getAttribute('data-ni-key');
        if (niState[niK] === niVal) return;
        niState[niK] = niVal;
        niRenderChips(niRegionEl, NI_REGIONS, niState.niRegion, 'niRegion');
        niRenderChips(niGenderEl, NI_GENDERS, niState.niGender, 'niGender');
        niLoad();
      });
    });
  }

  /* ---------- 粉丝数格式化：26083000 -> 2608.3万 ---------- */
  function niFormatFans(niN) {
    if (!niN) return '未知';
    return niN >= 10000 ? (niN / 10000).toFixed(1).replace(/\.0$/, '') + '万' : String(niN);
  }

  /* ---------- 加载列表（统一接口，一次拉全量按首字母排序） ---------- */
  function niLoad() {
    niListEl.innerHTML = '<div class="ni-empty">加载中…</div>';
    niApiFn('list', 'singers', {
      page: 1, page_size: 50,
      ni_region: niState.niRegion === '全部' ? '' : niState.niRegion,
      ni_gender: niState.niGender === '全部' ? '' : niState.niGender,
      kw: niState.niKw
    }).then(function (niRes) {
      if (niRes.code !== 0) {
        niListEl.innerHTML = '<div class="ni-empty">加载失败：' + niEscapeHtml(niRes.message || '未知错误') + '</div>';
        niRenderAlpha();
        return;
      }
      var niArr = niRes.data.list || [];
      if (niState.niMine) niArr = niArr.filter(function (niS) { return niState.niFollowSet[niS.ni_id]; });
      niState.niList = niArr;
      niRenderList(niArr);
      niRenderAlpha();
    });
  }

  /* ---------- 单列行式列表 ---------- */
  function niRenderList(niSingers) {
    if (!niSingers.length) {
      niListEl.innerHTML = '<div class="ni-empty">' + (niState.niMine ? '还没有关注的歌手' : '没有找到相关歌手') + '</div>';
      return;
    }
    niListEl.innerHTML = '';
    niSingers.forEach(function (niS) {
      var niRow = document.createElement('div');
      niRow.className = 'ni-singer-row ni-anim-fade';
      niRow.setAttribute('data-initial', niS.ni_initial || '#');
      niRow.innerHTML =
        '<img class="ni-singer-row__avatar" src="' + niS.ni_avatar + '" alt="' + niEscapeHtml(niS.ni_name) + '">' +
        '<div class="ni-singer-row__info">' +
          '<p class="ni-singer-row__name">' + niEscapeHtml(niS.ni_name) +
            (niS.ni_verified ? ' <span class="ni-singer-row__badge">已入驻</span>' : '') + '</p>' +
          '<p class="ni-singer-row__fans">粉丝数:' + niFormatFans(niS.ni_fans) + '</p>' +
        '</div>' +
        '<button class="ni-follow-btn' + (niState.niFollowSet[niS.ni_id] ? ' ni-follow-btn--on' : '') + '" data-ni-id="' + niS.ni_id + '">' +
          (niState.niFollowSet[niS.ni_id] ? '已关注' : '关注') + '</button>';
      niRow.addEventListener('click', function () {
        location.href = 'singer-detail.html?id=' + niS.ni_id;
      });
      niRow.querySelector('.ni-follow-btn').addEventListener('click', function (niE) {
        niE.stopPropagation();
        niToggleFollow(niS.ni_id, this);
      });
      niListEl.appendChild(niRow);
    });
  }

  /* ---------- 关注 / 取关（RLS 仅本人；未登录引导登录） ---------- */
  function niToggleFollow(niId, niBtn) {
    if (!window.NI_SB || !window.NI_SB.auth) { niToast('登录态加载中，请稍候'); return; }
    niRestoreAuth().then(function (niSession) {
      if (!niSession || !niSession.access_token) {
        niToast('请先登录后再关注歌手');
        setTimeout(function () { location.href = 'login.html?ni_redirect=singer-list.html'; }, 600);
        return;
      }
      if (niState.niFollowSet[niId]) {
        window.NI_SB.from('ni_follows').delete().eq('ni_singer_id', niId)
          .then(function (niR) {
            if (niR.error) { niToast('取消失败：' + niR.error.message); return; }
            delete niState.niFollowSet[niId];
            niSetBtn(niBtn, false);
            if (niState.niMine) niLoad();
          });
      } else {
        window.NI_SB.from('ni_follows').insert({ ni_singer_id: niId })
          .then(function (niR) {
            if (niR.error && niR.error.code !== '23505') { niToast('关注失败：' + niR.error.message); return; }
            niState.niFollowSet[niId] = true;
            niSetBtn(niBtn, true);
            niToast('已关注');
          });
      }
    });
  }

  function niSetBtn(niBtn, niOn) {
    niBtn.classList.toggle('ni-follow-btn--on', niOn);
    niBtn.textContent = niOn ? '已关注' : '关注';
  }

  /* ---------- 右侧字母索引（点击定位到该首字母的歌手行） ---------- */
  function niRenderAlpha() {
    var niHave = {};
    niState.niList.forEach(function (niS) { niHave[niS.ni_initial || '#'] = true; });
    niAlphaEl.innerHTML = NI_ALPHABET.map(function (niL) {
      return '<button data-ni-l="' + niL + '" class="' + (niHave[niL] ? 'ni-alpha-bar--has' : '') + '">' + niL + '</button>';
    }).join('');
    niAlphaEl.querySelectorAll('button').forEach(function (niBtn) {
      niBtn.addEventListener('click', function () {
        var niL = this.getAttribute('data-ni-l');
        var niTarget = niListEl.querySelector('.ni-singer-row[data-initial="' + niL + '"]');
        if (!niTarget) { niToast('当前列表没有 ' + niL + ' 开头的歌手'); return; }
        niTarget.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  /* ---------- 防抖搜索（JS效果③） ---------- */
  niSearchEl.addEventListener('input', niDebounce(function () {
    niState.niKw = this.value.trim();
    niLoad();
  }, 300));

  /* ---------- 初始化：拉关注集合 -> 渲染筛选与列表 ---------- */
  niRestoreAuth().then(function (niSession) {
    var niHasToken = !!(niSession && niSession.access_token);
    if (niState.niMine && !niHasToken) {
      niToast('请先登录后再查看我的关注');
      setTimeout(function () { location.href = 'login.html?ni_redirect=' + encodeURIComponent('singer-list.html?mine=1'); }, 600);
      return;
    }
    if (niHasToken) {
      window.NI_SB.from('ni_follows').select('ni_singer_id').then(function (niR) {
        (niR.data || []).forEach(function (niF) { niState.niFollowSet[niF.ni_singer_id] = true; });
        niRenderChips(niRegionEl, NI_REGIONS, niState.niRegion, 'niRegion');
        niRenderChips(niGenderEl, NI_GENDERS, niState.niGender, 'niGender');
        niLoad();
      });
    } else {
      niRenderChips(niRegionEl, NI_REGIONS, niState.niRegion, 'niRegion');
      niRenderChips(niGenderEl, NI_GENDERS, niState.niGender, 'niGender');
      niLoad();
    }
  });
})();
