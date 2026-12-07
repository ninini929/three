/**
 * 文件名: assets/js/ni-common.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-05
 * 说明: 全站公共 JS。统一 API 封装、登录态(token)、页头/页脚注入、返回顶部、
 *       防抖、轻提示、URL 传参解析等工具。所有函数/变量 ni 前缀。
 *       页面用法: <body data-ni-title="首页" data-ni-nav="index"> 并引入本文件。
 */
(function () {
  'use strict';

  /* ================= 内联 SVG 图标（本地，无外部图标库） ================= */
  var NI_ICONS = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M15 18l-6-6 6-6"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>',
    playlist: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h10"/><circle cx="18" cy="18" r="2.4"/></svg>',
    singer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 15l6-6 6 6"/></svg>'
  };

  /* ================= 页脚导航配置 ================= */
  var NI_NAV_ITEMS = [
    { niKey: 'index', niLabel: '首页', niHref: 'index.html', niIcon: 'home' },
    { niKey: 'playlist', niLabel: '歌单', niHref: 'playlist-list.html', niIcon: 'playlist' },
    { niKey: 'singer', niLabel: '歌手', niHref: 'singer-list.html', niIcon: 'singer' },
    { niKey: 'profile', niLabel: '我的', niHref: 'profile.html', niIcon: 'user' }
  ];

  /* ================= 登录态（token 存 localStorage，保持登录） ================= */
  var NI_TOKEN_KEY = 'ni_token';
  var NI_USER_KEY = 'ni_user';

  function niGetToken() { return localStorage.getItem(NI_TOKEN_KEY) || ''; }

  function niGetUser() {
    try { return JSON.parse(localStorage.getItem(NI_USER_KEY) || 'null'); }
    catch (e) { return null; }
  }

  function niSetAuth(niToken, niUserInfo) {
    localStorage.setItem(NI_TOKEN_KEY, niToken);
    localStorage.setItem(NI_USER_KEY, JSON.stringify(niUserInfo || {}));
  }

  function niClearAuth() {
    localStorage.removeItem(NI_TOKEN_KEY);
    localStorage.removeItem(NI_USER_KEY);
  }

  function niIsLogin() { return !!niGetToken(); }

  /** 需要登录的页面调用：未登录跳转登录页 */
  function niRequireLogin() {
    if (!niIsLogin()) {
      niToast('请先登录', 'error');
      setTimeout(function () { location.href = 'login.html'; }, 600);
      return false;
    }
    return true;
  }

  /**
   * 同步用户资料到 ni_profiles（RLS: 仅本人可读写）。
   * 登录/注册成功后调用：upsert 本人资料行，随后读回 nickname/role 更新 ni_user。
   * @param {object} niUser Supabase Auth 的 user 对象
   * @returns {Promise<object|null>} ni_profiles 行数据（失败返回 null，不阻断主流程）
   */
  function niSyncProfile(niUser) {
    if (!window.NI_SB || !niUser || !niUser.id) return Promise.resolve(null);
    var niMeta = (niUser.user_metadata || {});
    var niFallback = (niUser.email || '').split('@')[0];
    return window.NI_SB.from('ni_profiles')
      .upsert(
        {
          ni_id: niUser.id,
          ni_nickname: niMeta.ni_nickname || niFallback,
          ni_avatar: 'assets/images/ni-avatar-demo.svg'
        },
        { onConflict: 'ni_id' }
      )
      .select('ni_nickname, ni_avatar, ni_role')
      .single()
      .then(function (niRes) {
        if (niRes.error) {
          console.warn('[ni-common] 同步用户资料失败:', niRes.error.message);
          return null;
        }
        var niProfile = niRes.data;
        niSetAuth(niGetToken(), {
          id: niUser.id,
          email: niUser.email,
          nickname: niProfile.ni_nickname,
          role: niProfile.ni_role
        });
        return niProfile;
      });
  }

  /**
   * 从 Supabase 会话恢复登录态（各页面进入时调用）。
   * 有会话：续写 ni_token/ni_user（token 会轮换）并同步资料；无会话：清空登录态。
   * @returns {Promise<object|null>} 会话对象或 null
   */
  function niRestoreAuth() {
    if (!window.NI_SB) return Promise.resolve(null);
    return window.NI_SB.auth.getSession().then(function (niRes) {
      var niSession = niRes.data.session;
      if (!niSession) {
        niClearAuth();
        return null;
      }
      niSetAuth(niSession.access_token, {
        id: niSession.user.id,
        email: niSession.user.email,
        nickname: (niSession.user.email || '').split('@')[0]
      });
      // 读回资料补全 nickname/role（失败不阻断）
      return window.NI_SB.from('ni_profiles')
        .select('ni_nickname, ni_avatar, ni_role')
        .eq('ni_id', niSession.user.id)
        .single()
        .then(function (niPRes) {
          if (niPRes.data) {
            niSetAuth(niSession.access_token, {
              id: niSession.user.id,
              email: niSession.user.email,
              nickname: niPRes.data.ni_nickname,
              role: niPRes.data.ni_role
            });
          }
          return niSession;
        });
    });
  }

  /* ================= 统一 API 封装（统一响应 {code,message,data}） ================= */
  function niApi(niPath, niOpts) {
    niOpts = niOpts || {};
    var niHeaders = { 'Content-Type': 'application/json' };
    var niToken = niGetToken();
    if (niToken) niHeaders['Authorization'] = 'Bearer ' + niToken;
    return fetch(niPath, {
      method: niOpts.method || 'GET',
      headers: niHeaders,
      body: niOpts.body ? JSON.stringify(niOpts.body) : undefined
    })
      .then(function (niRes) {
        // 服务端异常时仍返回统一结构，避免前端报堆栈
        return niRes.json().catch(function () {
          return { code: 500, message: '服务繁忙，请稍后再试', data: null };
        });
      });
  }

  /* ================= 工具函数 ================= */

  /** URL 传参解析：niQuery('id') 取 ?id=xxx */
  function niQuery(niName) {
    return new URLSearchParams(location.search).get(niName);
  }

  /** 防抖 */
  function niDebounce(niFn, niDelay) {
    var niTimer = null;
    return function () {
      var niArgs = arguments, niCtx = this;
      clearTimeout(niTimer);
      niTimer = setTimeout(function () { niFn.apply(niCtx, niArgs); }, niDelay || 300);
    };
  }

  /** 秒 -> mm:ss */
  function niFormatTime(niSec) {
    niSec = Math.max(0, Math.floor(niSec || 0));
    var niM = Math.floor(niSec / 60), niS = niSec % 60;
    return niM + ':' + (niS < 10 ? '0' + niS : niS);
  }

  /** HTML 转义（防注入，渲染接口数据时使用） */
  function niEscapeHtml(niStr) {
    return String(niStr == null ? '' : niStr)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /* ================= 轻提示 ================= */
  function niToast(niMsg, niType) {
    var niOld = document.querySelector('.ni-toast');
    if (niOld) niOld.remove();
    var niEl = document.createElement('div');
    niEl.className = 'ni-toast' + (niType === 'error' ? ' ni-toast--error' : '');
    niEl.textContent = niMsg;
    document.body.appendChild(niEl);
    setTimeout(function () { niEl.remove(); }, 2000);
  }

  /* ================= 页头/页脚注入 ================= */
  function niRenderChrome() {
    var niBody = document.body;
    var niTitle = niBody.getAttribute('data-ni-title') || '酷狗音乐';
    var niShowBack = niBody.getAttribute('data-ni-back') === 'true';
    var niShowSearch = niBody.getAttribute('data-ni-search') !== 'false';
    var niNav = niBody.getAttribute('data-ni-nav') || '';

    // 页头
    var niHeader = document.createElement('header');
    niHeader.className = 'ni-header';
    niHeader.innerHTML =
      '<button class="ni-header__back" style="visibility:' + (niShowBack ? 'visible' : 'hidden') + '" aria-label="返回">' + NI_ICONS.back + '</button>' +
      '<div class="ni-header__title">' + niEscapeHtml(niTitle) + '</div>' +
      (niShowSearch ? '<a class="ni-header__search" href="search.html" aria-label="搜索">' + NI_ICONS.search + '</a>' : '<span style="width:32px"></span>');
    document.body.insertBefore(niHeader, document.body.firstChild);

    var niBackBtn = niHeader.querySelector('.ni-header__back');
    if (niBackBtn) {
      niBackBtn.addEventListener('click', function () {
        if (history.length > 1) history.back();
        else location.href = 'index.html';
      });
    }

    // 页脚（data-ni-footer="false" 时不渲染）
    if (niBody.getAttribute('data-ni-footer') !== 'false') {
      var niFooter = document.createElement('footer');
      niFooter.className = 'ni-footer';
      niFooter.innerHTML = NI_NAV_ITEMS.map(function (niItem) {
        return '<a class="ni-footer__item' + (niItem.niKey === niNav ? ' ni-footer__item--active' : '') +
          '" href="' + niItem.niHref + '">' + NI_ICONS[niItem.niIcon] + '<span>' + niItem.niLabel + '</span></a>';
      }).join('');
      document.body.appendChild(niFooter);
    }
  }

  /* ================= 返回顶部（JS 效果：滚动监听显隐） ================= */
  function niBackTop() {
    var niBtn = document.createElement('button');
    niBtn.className = 'ni-backtop';
    niBtn.setAttribute('aria-label', '返回顶部');
    niBtn.innerHTML = NI_ICONS.up;
    niBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    document.body.appendChild(niBtn);
    window.addEventListener('scroll', function () {
      niBtn.classList.toggle('ni-backtop--show', window.scrollY > 300);
    }, { passive: true });
  }

  /* ================= 页面初始化 ================= */
  document.addEventListener('DOMContentLoaded', function () {
    niRenderChrome();
    niBackTop();
  });

  // 挂到 window 供页面脚本使用
  window.niApi = niApi;
  window.niGetToken = niGetToken;
  window.niGetUser = niGetUser;
  window.niSetAuth = niSetAuth;
  window.niClearAuth = niClearAuth;
  window.niIsLogin = niIsLogin;
  window.niRequireLogin = niRequireLogin;
  window.niSyncProfile = niSyncProfile;
  window.niRestoreAuth = niRestoreAuth;
  window.niQuery = niQuery;
  window.niDebounce = niDebounce;
  window.niFormatTime = niFormatTime;
  window.niEscapeHtml = niEscapeHtml;
  window.niToast = niToast;
})();
