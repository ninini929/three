/**
 * 文件名: assets/js/ni-common.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-10
 * 说明: 全站公共 JS。统一 API 封装（niApi + 公开数据统一入口 niApiFn→ni-api
 *       Edge Function）、登录态(token)、页头/页脚注入、返回顶部、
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
    user: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4.4"/><path d="M4 21c0-4.2 3.6-7 8-7s8 2.8 8 7z"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 15l6-6 6 6"/></svg>',
    klogo: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4h3.2v6.2l4.8-6.2h3.9l-5.4 6.9 5.6 9.1h-3.9l-4-6.6-4.2 5.4V4z"/></svg>',
    live: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/><path d="M10 8.2l6 3.8-6 3.8z" fill="#fff"/></svg>',
    vip: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 7l4-3h10l4 3-9 13z"/></svg>',
    money: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/><path d="M8.6 7.4L12 11.6l3.4-4.2" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M9.2 13.4h5.6M9.2 15.6h5.6M12 11.8V17" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20s-7.5-4.6-9.3-9.3C1.5 7.4 3.7 4.5 6.9 4.5c2 0 3.6 1.1 4.6 2.7a5.5 5.5 0 0 1 4.6-2.7c3.2 0 5.4 2.9 4.2 6.2C19.5 15.4 12 20 12 20z"/></svg>',
    heartSolid: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20s-7.5-4.6-9.3-9.3C1.5 7.4 3.7 4.5 6.9 4.5c2 0 3.6 1.1 4.6 2.7a5.5 5.5 0 0 1 4.6-2.7c3.2 0 5.4 2.9 4.2 6.2C19.5 15.4 12 20 12 20z"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5l11 6.5-11 6.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="7" y="5" width="3.4" height="14" rx="1"/><rect x="13.6" y="5" width="3.4" height="14" rx="1"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    note: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>'
  };

  /* ================= 页脚导航配置（5 项，还原酷狗底栏） ================= */
  var NI_NAV_ITEMS = [
    { niKey: 'index', niLabel: '首页', niHref: 'index.html', niIcon: 'klogo' },
    { niKey: 'live', niLabel: '直播', niHref: 'live.html', niIcon: 'live' },
    { niKey: 'vip', niLabel: '会员', niHref: 'vip.html', niIcon: 'vip' },
    { niKey: 'money', niLabel: '赚钱', niHref: 'money.html', niIcon: 'money', niBadge: '签到' },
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

  /**
   * 公开数据统一入口（P1#5 方案A）：全部公开读取走 ni-api Edge Function，
   * 统一响应 {code,message,data}。list/search → data:{list,total,page,page_size}；
   * detail → data:{item,songs?}。页面不再直接 .from() PostgREST。
   * 用法: niApiFn('list','songs',{page:1,page_size:10,ni_category:'华语流行',kw:'…'})
   *       niApiFn('detail','songs',{ni_id:1}) / niApiFn('search','singers',{kw:'…',limit:6})
   */
  function niApiFn(niAction, niEntity, niParams) {
    return niApi((window.NI_SUPABASE_URL || '') + '/functions/v1/ni-api', {
      method: 'POST',
      body: { ni_action: niAction, ni_entity: niEntity, ni_params: niParams || {} }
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
    var niHeaderRight = niBody.getAttribute('data-ni-header-right') || '';
    var niShowBack = niBody.getAttribute('data-ni-back') === 'true';
    var niShowSearch = niBody.getAttribute('data-ni-search') !== 'false';
    var niNav = niBody.getAttribute('data-ni-nav') || '';
    var niNoHeader = niBody.getAttribute('data-ni-chrome') === 'none'; // 页面自绘顶栏

    // 页头（data-ni-chrome="none" 时跳过，由页面自绘）
    if (!niNoHeader) {    var niHeader = document.createElement('header');
    niHeader.className = 'ni-header';
    niHeader.innerHTML =
      '<button class="ni-header__back" style="visibility:' + (niShowBack ? 'visible' : 'hidden') + '" aria-label="返回">' + NI_ICONS.back + '</button>' +
      '<div class="ni-header__title">' + niEscapeHtml(niTitle) + '</div>' +
      (niHeaderRight
        ? '<a class="ni-header__right" href="' + niEscapeHtml(niBody.getAttribute('data-ni-header-right-href') || 'javascript:;') + '">' + niEscapeHtml(niHeaderRight) + '</a>'
        : (niShowSearch ? '<a class="ni-header__search" href="search.html" aria-label="搜索">' + NI_ICONS.search + '</a>' : '<span style="width:32px"></span>'));
    document.body.insertBefore(niHeader, document.body.firstChild);

    var niBackBtn = niHeader.querySelector('.ni-header__back');
    if (niBackBtn) {
      niBackBtn.addEventListener('click', function () {
        if (history.length > 1) history.back();
        else location.href = 'index.html';
      });
    }
    }

    // 页脚（data-ni-footer="false" 时不渲染）
    if (niBody.getAttribute('data-ni-footer') !== 'false') {
      var niFooter = document.createElement('footer');
      niFooter.className = 'ni-footer';
      niFooter.innerHTML = NI_NAV_ITEMS.map(function (niItem) {
        return '<a class="ni-footer__item' + (niItem.niKey === niNav ? ' ni-footer__item--active' : '') +
          '" href="' + niItem.niHref + '">' + NI_ICONS[niItem.niIcon] +
          (niItem.niBadge ? '<i class="ni-footer__badge">' + niItem.niBadge + '</i>' : '') +
          '<span>' + niItem.niLabel + '</span></a>';
      }).join('');
      document.body.appendChild(niFooter);
    }
  }

  /* ================= 全局迷你播放条（还原酷狗底部播放条） ================= */
  var NI_NOW_KEY = 'ni_now_playing';
  var NI_QUEUE_KEY = 'ni_queue';   // 播放队列（播放列表页/上下曲共用）
  var NI_PLAY_KEY = 'ni_play_state'; // 播放进度/状态（跨页续播：{ni_src,ni_time,ni_playing}）
  var niAudio = null;          // 全局唯一 Audio 对象（真实播放 30 秒试听 m4a）
  var niBarEls = null;         // 播放条 DOM 引用

  /** 统一创建 Audio 并挂状态持久化监听（多页站点：进度存 localStorage，换页自动续播） */
  function niEnsureAudio() {
    if (niAudio) return niAudio;
    niAudio = new Audio();
    // 播放状态随进度实时落盘；切页时由新页面读取恢复
    niAudio.addEventListener('play', function () { niSavePlayState(true); });
    niAudio.addEventListener('pause', function () { niSavePlayState(false); });
    niAudio.addEventListener('timeupdate', function () {
      if (!niAudio.paused) niSavePlayState(true);
    });
    window.addEventListener('pagehide', function () {
      if (niAudio && niAudio.src) niSavePlayState(!niAudio.paused);
    });
    return niAudio;
  }

  /** 保存播放状态（节流由浏览器 timeupdate 频率自然控制，约 4 次/秒，localStorage 开销可接受） */
  function niSavePlayState(niPlaying) {
    if (!niAudio || !niAudio.dataset.niSrc) return;
    try {
      localStorage.setItem(NI_PLAY_KEY, JSON.stringify({
        ni_src: niAudio.dataset.niSrc,
        ni_time: niAudio.currentTime || 0,
        ni_playing: !!niPlaying
      }));
    } catch (e) {}
  }

  /** 读播放状态（跨页续播用）：{ni_src, ni_time, ni_playing} */
  function niGetPlayState() {
    try { return JSON.parse(localStorage.getItem(NI_PLAY_KEY) || 'null'); }
    catch (e) { return null; }
  }

  /** 当前音频是否在播（供刷歌页等自绘界面同步进度条） */
  function niIsPlaying() { return !!(niAudio && !niAudio.paused); }
  function niGetAudioTime() { return niAudio ? niAudio.currentTime : 0; }
  /** 取全局唯一 Audio（播放器页复用同一实例，避免双音频状态割裂） */
  function niGetAudio() { return niEnsureAudio(); }

  /** 新页面加载时恢复上次播放：跳到上次进度，若离开时在播则自动续播（浏览器策略拦截时静默降级为暂停态） */
  function niRestorePlay() {
    var niSong = niGetNow();
    if (!niSong || !niSong.ni_audio) return;
    var niSt = niGetPlayState();
    var niA = niEnsureAudio();
    if (niA.dataset.niSrc !== niSong.ni_audio) {
      niA.src = niSong.ni_audio;
      niA.dataset.niSrc = niSong.ni_audio;
    }
    if (niSt && niSt.ni_src === niSong.ni_audio && niSt.ni_time > 0 && niSt.ni_time < (niSong.ni_duration || 30)) {
      niA.currentTime = niSt.ni_time;
    }
    if (niSt && niSt.ni_playing) {
      niA.play().then(function () {
        if (niBarEls) {
          niBarEls.cover.classList.add('ni-playerbar__cover--playing');
          niBarEls.play.innerHTML = NI_ICONS.pause;
        }
      }).catch(function () { /* 自动播放被拦截：保持暂停态，用户点播放键从上次进度续播 */ });
    }
  }

  /** 读取当前播放歌曲 {ni_id,ni_title,ni_singer,ni_cover,ni_audio} */
  /** 读当前播放（带版本校验：封面源等数据变更时自动清掉旧缓存，如占位封面→专辑封面） */
  var NI_NOW_VER = '1213';
  function niGetNow() {
    try {
      if (localStorage.getItem('ni_now_ver') !== NI_NOW_VER) {
        localStorage.removeItem(NI_NOW_KEY);
        localStorage.setItem('ni_now_ver', NI_NOW_VER);
        return null;
      }
      return JSON.parse(localStorage.getItem(NI_NOW_KEY) || 'null');
    }
    catch (e) { return null; }
  }

  /** 设置当前播放歌曲并刷新播放条 UI */
  function niSetNow(niSong) {
    localStorage.setItem(NI_NOW_KEY, JSON.stringify(niSong || null));
    niRefreshPlayerBar();
  }

  /* ---------- 播放队列（播放列表页 / 播放器上下一曲共用） ---------- */
  /** 读队列：[{ni_id,ni_title,ni_singer,ni_cover,ni_audio}, ...] */
  function niGetQueue() {
    try {
      var niVal = JSON.parse(localStorage.getItem(NI_QUEUE_KEY)) || {};
      return niVal.ni_list || (Array.isArray(niVal) ? niVal : []);
    }
    catch (e) { return []; }
  }

  /** 写队列（上限 200 条，配合「来自：xxx」一起存来源标题） */
  function niSetQueue(niList, niSource) {
    localStorage.setItem(NI_QUEUE_KEY, JSON.stringify({
      ni_source: niSource || '',
      ni_list: (niList || []).slice(0, 200)
    }));
  }

  function niGetQueueSource() {
    try { return (JSON.parse(localStorage.getItem(NI_QUEUE_KEY)) || {}).ni_source || ''; }
    catch (e) { return ''; }
  }

  /** 立即播放某歌：写播放条 + 直接出声（供队列切歌/上一曲/下一曲/列表点歌直切） */
  function niPlaySong(niSong) {
    if (!niSong || !niSong.ni_audio) { niToast('请从歌曲列表选择播放', 'error'); return; }
    var niA = niEnsureAudio();
    if (niA.dataset.niSrc !== niSong.ni_audio) {
      niA.src = niSong.ni_audio;
      niA.dataset.niSrc = niSong.ni_audio;
    }
    niA.currentTime = 0;
    niA.play().catch(function () {});
    niSetNow(niSong);
    if (niBarEls) {
      niBarEls.cover.classList.add('ni-playerbar__cover--playing');
      niBarEls.play.innerHTML = NI_ICONS.pause;
    }
  }

  /** 队列内切歌：niDir=1 下一曲 / -1 上一曲（无队列时给提示） */
  function niSkipSong(niDir) {
    var niQueue = niGetQueue();
    if (!niQueue.length) { niToast('播放队列为空，先播放一首歌吧'); return; }
    var niCur = niGetNow();
    var niIdx = -1;
    for (var niI = 0; niI < niQueue.length; niI++) {
      if (niCur && niQueue[niI].ni_id === niCur.ni_id) { niIdx = niI; break; }
    }
    var niNext = niQueue[(niIdx + niDir + niQueue.length) % niQueue.length];
    niPlaySong(niNext);
  }

  function niRefreshPlayerBar() {
    if (!niBarEls) return;
    var niSong = niGetNow();
    niBarEls.cover.src = niSong ? niSong.ni_cover : 'assets/images/covers/ni-cover-1.webp';
    niBarEls.title.textContent = niSong ? niSong.ni_title : '暂无播放';
    niBarEls.singer.textContent = niSong ? niSong.ni_singer : '酷狗音乐';
  }

  function niTogglePlay() {
    var niSong = niGetNow();
    if (!niSong || !niSong.ni_audio) { niToast('请从歌曲列表选择播放', 'error'); return; }
    var niA = niEnsureAudio();
    if (niA.dataset.niSrc !== niSong.ni_audio) {
      niA.src = niSong.ni_audio;
      niA.dataset.niSrc = niSong.ni_audio;
    }
    if (niA.paused) {
      niA.play();
      niBarEls.cover.classList.add('ni-playerbar__cover--playing');
      niBarEls.play.innerHTML = NI_ICONS.pause;
    } else {
      niA.pause();
      niBarEls.cover.classList.remove('ni-playerbar__cover--playing');
      niBarEls.play.innerHTML = NI_ICONS.play;
    }
  }

  function niPlayerBar() {
    if (document.body.getAttribute('data-ni-footer') === 'false') return; // 登录/注册页无播放条
    if (document.body.getAttribute('data-ni-playerbar') === 'false') return; // 刷歌页等自绘播放界面的页面无迷你播放条
    var niBar = document.createElement('div');
    niBar.className = 'ni-playerbar';
    niBar.innerHTML =
      '<img class="ni-playerbar__cover" alt="封面">' +
      '<div class="ni-playerbar__info">' +
        '<p class="ni-playerbar__title"><i class="ni-playerbar__heart">' + NI_ICONS.heartSolid + '</i><span class="ni-playerbar__name"></span></p>' +
        '<p class="ni-playerbar__singer"></p>' +
      '</div>' +
      '<button class="ni-playerbar__btn" aria-label="播放/暂停">' + NI_ICONS.play + '</button>' +
      '<button class="ni-playerbar__btn ni-playerbar__btn--list" aria-label="播放列表">' + NI_ICONS.list + '</button>';
    document.body.appendChild(niBar);
    niBarEls = {
      cover: niBar.querySelector('.ni-playerbar__cover'),
      title: niBar.querySelector('.ni-playerbar__name'),
      singer: niBar.querySelector('.ni-playerbar__singer'),
      play: niBar.querySelector('.ni-playerbar__btn')
    };
    niRefreshPlayerBar();
    niBarEls.play.addEventListener('click', niTogglePlay);
    niBar.querySelector('.ni-playerbar__btn--list').addEventListener('click', function () {
      location.href = 'playlist.html';
    });
    niBar.querySelector('.ni-playerbar__info').addEventListener('click', function () {
      var niSong = niGetNow();
      if (niSong) location.href = 'song-detail.html?id=' + niSong.ni_id;
    });
    // 播放条占高度，抵消页脚与播放条重叠
    var niMain = document.querySelector('.ni-main');
    if (niMain) niMain.style.paddingBottom = '150px';
  }

  /* ================= 收藏工具（首页/乐库共用，RLS 仅本人） ================= */
  /** 批量查询当前用户对列表歌曲的收藏，回显红心 */
  function niMarkSongFavs(niBox, niSongs) {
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

  /** 收藏/取消收藏切换（红心按钮） */
  function niToggleFavSong(niBtn, niSongId) {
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
    niPlayerBar();
    niRestorePlay();   // 换页续播：恢复上次进度，离开时在播则自动继续
    niBackTop();
  });

  // 挂到 window 供页面脚本使用
  window.niApi = niApi;
  window.niApiFn = niApiFn;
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
  window.niGetNow = niGetNow;
  window.niSetNow = niSetNow;
  window.niGetQueue = niGetQueue;
  window.niSetQueue = niSetQueue;
  window.niGetQueueSource = niGetQueueSource;
  window.niPlaySong = niPlaySong;
  window.niSkipSong = niSkipSong;
  window.niGetPlayState = niGetPlayState;
  window.niIsPlaying = niIsPlaying;
  window.niGetAudioTime = niGetAudioTime;
  window.niGetAudio = niGetAudio;
  window.niRefreshPlayerBar = niRefreshPlayerBar;
  window.niTogglePlay = niTogglePlay;
  window.niMarkSongFavs = niMarkSongFavs;
  window.niToggleFavSong = niToggleFavSong;
})();
