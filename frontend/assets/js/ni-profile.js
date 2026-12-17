/**
 * 文件名: assets/js/ni-profile.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-10
 * 说明: 个人中心页逻辑（T8）。恢复登录态（未登录跳登录）；
 *       真实聚合：累计听歌时长(ni_play_logs join ni_songs)、我喜欢数(ni_favorites count)、
 *       全部歌曲数(ni_songs count)、最近播放(日志倒序去重)、我的收藏(可取消红心)；
 *       听歌报告入口(T9)；退出登录(signOut + 清登录态)；
 *       后台管理入口（P0#3）：仅 ni_profiles.ni_role='admin' 时显示，进 admin.html。
 *       依赖: supabase.js / ni-config.js / ni-common.js
 */
(function () {
  'use strict';

  var niBodyEl = document.getElementById('niMyBody');

  /* ---------- 顶栏图标 ---------- */
  document.getElementById('niMyIcons').innerHTML =
    '<span id="niMySearch"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg></span>' +
    '<span id="niMyCrown"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 8l4 3 5-6 5 6 4-3v9H3z"/></svg></span>' +
    '<span id="niMyGift"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="4" y="9" width="16" height="12" rx="2"/><path d="M4 9h16M12 9v12M8 9V6a2 2 0 0 1 4 0M16 9V6a2 2 0 0 0-4 0"/></svg></span>';

  ['niMySearch'].forEach(function (niId) {
    var niEl = document.getElementById(niId);
    if (niEl) niEl.style.cursor = 'pointer';
  });
  document.getElementById('niMySearch').addEventListener('click', function () {
    location.href = 'search.html';
  });
  ['niMyCrown', 'niMyGift'].forEach(function (niId) {
    var niEl = document.getElementById(niId);
    niEl.style.cursor = 'pointer';
    niEl.addEventListener('click', function () { niToast('功能开发中'); });
  });

  /* ---------- 初始化：恢复登录态 ---------- */
  niRestoreAuth().then(function (niSession) {
    if (!niSession) { niRequireLogin(); return; }
    niRenderSkeleton();
    niLoadUserData();
  });

  function niRenderSkeleton() {
    niBodyEl.innerHTML =
      '<div class="ni-mybanner">冲榜必得随身耳机 · 邀请好友用酷狗 <span class="ni-mybanner__btn">得畅听卡</span></div>' +
      '<div class="ni-usercard" id="niUserCard"></div>' +
      '<div class="ni-iconrow" id="niIconRow"></div>' +
      '<div class="ni-recents" id="niRecents"></div>' +
      '<div id="niPlSec"></div>' +
      '<div id="niFavSec"></div>' +
      '<button class="ni-logout" id="niLogoutBtn">退出登录</button>';
    document.getElementById('niLogoutBtn').addEventListener('click', niLogout);
  }

  /* ---------- 用户资料卡 ---------- */
  function niLoadUserData() {
    var niUser = niGetUser();
    var niCard = document.getElementById('niUserCard');
    niCard.innerHTML =
      '<div class="ni-usercard__row">' +
        '<img class="ni-usercard__avatar" src="assets/images/ni-avatar-demo.svg" alt="头像">' +
        '<div>' +
          '<p class="ni-usercard__name">' + niEscapeHtml(niUser.nickname || '酷狗用户') + '</p>' +
          '<p class="ni-usercard__meta">乐龄 1 年 · ' + niEscapeHtml(niUser.email || '') + '</p>' +
        '</div>' +
        '<div class="ni-usercard__coins">金币中心 ›<br>开宝箱领金币</div>' +
      '</div>' +
      '<div class="ni-usercard__stat">' +
        '<strong id="niListenHours">…</strong><span>小时 · 累计听歌</span>' +
        '<a class="ni-btn ni-btn--ghost" href="javascript:void(0)" id="niReportBtn">听歌报告</a>' +
      '</div>' +
      '<div class="ni-usercard__entry"><span>🎵 会员中心 · 1折起开通豪华VIP</span><a href="vip.html">立即查看 ›</a></div>';

    document.getElementById('niReportBtn').addEventListener('click', function () {
      niToast('听歌报告开发中（T9 AI 助手）');
    });

    // 真实聚合：累计听歌时长 = 本人日志关联歌曲时长求和
    window.NI_SB.from('ni_play_logs')
      .select('ni_songs(ni_duration)')
      .eq('ni_user_id', niUser.id)
      .then(function (niRes) {
        var niSec = 0;
        (niRes.data || []).forEach(function (niR) {
          if (niR.ni_songs && niR.ni_songs.ni_duration) niSec += niR.ni_songs.ni_duration;
        });
        document.getElementById('niListenHours').textContent = Math.floor(niSec / 3600);
      });

    niLoadIconRow(niUser);
    niLoadRecents(niUser);
    niLoadPlaylists(niUser);
    niLoadFavorites(niUser);
    niLoadAdminEntry(niUser);
  }

  /* ---------- 后台管理入口（P0#3）：仅管理员可见 ---------- */
  function niLoadAdminEntry(niUser) {
    window.NI_SB.from('ni_profiles')
      .select('ni_role')
      .eq('ni_id', niUser.id)
      .maybeSingle()
      .then(function (niRes) {
        if (!niRes.data || niRes.data.ni_role !== 'admin') return;
        var niCard = document.getElementById('niUserCard');
        if (!niCard) return;
        var niEntry = document.createElement('div');
        niEntry.className = 'ni-usercard__entry';
        niEntry.style.cursor = 'pointer';
        niEntry.innerHTML =
          '<span>🛠 后台管理 · 内容管理与数据统计</span><a>进入 ›</a>';
        niEntry.addEventListener('click', function () {
          location.href = 'admin.html';
        });
        niCard.appendChild(niEntry);
      });
  }

  /* ---------- 5 图标格（我喜欢/全部为真实计数） ---------- */
  function niLoadIconRow(niUser) {
    var niRow = document.getElementById('niIconRow');
    var niItems = [
      { niKey: 'fav', niLabel: '我喜欢', niColor: 'var(--ni-danger)', niCount: '…', niSvg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20s-7.5-4.6-9.3-9.3C1.5 7.4 3.7 4.5 6.9 4.5c2 0 3.6 1.1 4.6 2.7a5.5 5.5 0 0 1 4.6-2.7c3.2 0 5.4 2.9 4.2 6.2C19.5 15.4 12 20 12 20z"/></svg>' },
      { niKey: 'local', niLabel: '本地/云盘', niColor: '#4a90d9', niCount: '0', niSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 4v10M8 11l4 4 4-4M4 19h16"/></svg>' },
      { niKey: 'book', niLabel: '听书', niColor: '#f0a030', niCount: '0', niSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 5h7a3 3 0 0 1 3 3v11a2 2 0 0 0-2-2H4zM20 5h-4v12h4z"/></svg>' },
      { niKey: 'bought', niLabel: '已购', niColor: '#8b6ff0', niCount: '0', niSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="4" y="7" width="16" height="13" rx="2"/><path d="M8 7V5a4 4 0 0 1 8 0v2"/></svg>' },
      { niKey: 'all', niLabel: '全部', niColor: '#3b8fe3', niCount: '…', niSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>' }
    ];
    niRow.innerHTML = niItems.map(function (niIt) {
      return '<div class="ni-iconrow__item" data-ni-key="' + niIt.niKey + '">' +
        '<div class="ni-iconrow__icon" style="color:' + niIt.niColor + '">' + niIt.niSvg + '</div>' +
        '<p class="ni-iconrow__label">' + niIt.niLabel + '</p>' +
        '<p class="ni-iconrow__count" data-ni-count="' + niIt.niKey + '">' + niIt.niCount + '</p></div>';
    }).join('');

    // 我喜欢：真实收藏数
    window.NI_SB.from('ni_favorites')
      .select('ni_id', { count: 'exact', head: true })
      .eq('ni_user_id', niUser.id)
      .then(function (niRes) {
        niRow.querySelector('[data-ni-count="fav"]').textContent = niRes.count || 0;
      });
    // 全部：真实歌曲总数
    window.NI_SB.from('ni_songs')
      .select('ni_id', { count: 'exact', head: true })
      .then(function (niRes) {
        niRow.querySelector('[data-ni-count="all"]').textContent = niRes.count || 0;
      });
    // 我喜欢格 → 我喜欢页；其余格 → 对应真实页面
    var niNavMap = {
      fav: 'fav.html',
      local: 'local.html',
      book: 'listening.html',
      bought: 'purchased.html',
      all: 'song-list.html'
    };
    Object.keys(niNavMap).forEach(function (niKey) {
      niRow.querySelector('[data-ni-key="' + niKey + '"]').addEventListener('click', function () {
        location.href = niNavMap[niKey];
      });
    });
  }

  /* ---------- 自建歌单（真实 ni_playlists，还原 ref-11 自建歌单区） ---------- */
  function niLoadPlaylists(niUser) {
    var niSec = document.getElementById('niPlSec');
    window.NI_SB.from('ni_playlists')
      .select('ni_id,ni_title,ni_cover,ni_category')
      .order('ni_id', { ascending: true })
      .limit(4)
      .then(function (niRes) {
        if (niRes.error) return;
        var niPls = niRes.data || [];
        var niHtml =
          '<div class="ni-sechead ni-sechead--pltabs">' +
            '<span class="ni-pltabs"><span class="ni-pltabs__item ni-pltabs__item--on">创建 2</span><span class="ni-pltabs__item">收藏 ' + Math.max(0, niPls.length - 2) + '</span></span>' +
            '<span class="ni-sechead__more">「 + 」</span>' +
          '</div>';
        niPls.forEach(function (niPl) {
          niHtml +=
            '<a class="ni-plrow" href="playlist-detail.html?id=' + niPl.ni_id + '">' +
              '<img class="ni-plrow__cover" src="' + niPl.ni_cover + '" alt="封面">' +
              '<div class="ni-plrow__info">' +
                '<p class="ni-plrow__title">' + niEscapeHtml(niPl.ni_title) + '</p>' +
                '<p class="ni-plrow__sub">' + niEscapeHtml(niPl.ni_category || '歌单') + '</p>' +
              '</div>' +
            '</a>';
        });
        niHtml +=
          '<div class="ni-plrow ni-plrow--action" id="niPlNew">' +
            '<span class="ni-plrow__plus">＋</span>' +
            '<div class="ni-plrow__info"><p class="ni-plrow__title">新建歌单</p></div>' +
          '</div>' +
          '<div class="ni-plrow ni-plrow--action" id="niPlImport">' +
            '<span class="ni-plrow__plus ni-plrow__plus--box">▤</span>' +
            '<div class="ni-plrow__info"><p class="ni-plrow__title">一键导入外部歌单</p></div>' +
          '</div>';
        niSec.innerHTML = niHtml;
        document.getElementById('niPlNew').addEventListener('click', function () {
          niToast('新建歌单（演示）');
        });
        document.getElementById('niPlImport').addEventListener('click', function () {
          niToast('一键导入外部歌单（演示）');
        });
        niSec.querySelector('.ni-pltabs').addEventListener('click', function (niEv) {
          var niT = niEv.target.closest('.ni-pltabs__item');
          if (!niT) return;
          niSec.querySelectorAll('.ni-pltabs__item').forEach(function (x) { x.classList.remove('ni-pltabs__item--on'); });
          niT.classList.add('ni-pltabs__item--on');
        });
      });
  }

  /* ---------- 最近播放（真实日志，按歌曲去重取前 6） ---------- */
  function niLoadRecents(niUser) {
    var niBox = document.getElementById('niRecents');
    window.NI_SB.from('ni_play_logs')
      .select('ni_played_at,ni_songs(ni_id,ni_title,ni_cover)')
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
        if (!niSongs.length) { niBox.innerHTML = ''; return; }
        niBox.innerHTML =
          '<div class="ni-sechead"><span class="ni-sechead__title">最近播放</span><span class="ni-sechead__more">›</span></div>' +
          '<div class="ni-recents__scroll" id="niRecentScroll"></div>';
        var niScroll = document.getElementById('niRecentScroll');
        niSongs.slice(0, 6).forEach(function (niS) {
          var niItem = document.createElement('a');
          niItem.className = 'ni-recents__item';
          niItem.href = 'song-detail.html?id=' + niS.ni_id;
          niItem.innerHTML =
            '<img class="ni-recents__cover" src="' + niS.ni_cover + '" alt="封面">' +
            '<p class="ni-recents__name">' + niEscapeHtml(niS.ni_title) + '</p>';
          niScroll.appendChild(niItem);
        });
      });
  }

  /* ---------- 我的收藏（真实列表，红心可取消） ---------- */
  function niLoadFavorites(niUser) {
    var niSec = document.getElementById('niFavSec');
    window.NI_SB.from('ni_favorites')
      .select('ni_song_id,ni_songs(ni_id,ni_title,ni_cover,ni_audio,ni_category,ni_singers(ni_name))')
      .eq('ni_user_id', niUser.id)
      .order('ni_created_at', { ascending: false })
      .then(function (niRes) {
        var niFavs = (niRes.data || []).map(function (niR) { return niR.ni_songs; }).filter(Boolean);
        var niCount = niFavs.length;
        if (!niFavs.length) {
          niSec.innerHTML = '<div class="ni-sechead"><span class="ni-sechead__title">我的收藏</span></div><div class="ni-empty">还没有收藏歌曲，去<a href="song-list.html" style="color:var(--ni-primary)">乐库</a>看看</div>';
          return;
        }
        var niTitleEl = document.createElement('div');
        niTitleEl.className = 'ni-sechead';
        niTitleEl.innerHTML = '<span class="ni-sechead__title">我的收藏 · ' + niCount + ' 首</span>';
        niSec.appendChild(niTitleEl);
        niFavs.forEach(function (niSong) {
          var niSinger = (niSong.ni_singers && niSong.ni_singers.ni_name) || '未知歌手';
          var niRow = document.createElement('div');
          niRow.className = 'ni-songrow';
          niRow.innerHTML =
            '<img class="ni-songrow__cover" src="' + niSong.ni_cover + '" alt="封面">' +
            '<div class="ni-songrow__info">' +
              '<p class="ni-songrow__title">' + niEscapeHtml(niSong.ni_title) + '</p>' +
              '<p class="ni-songrow__singer">' + niEscapeHtml(niSinger) + ' · ' + niEscapeHtml(niSong.ni_category) + '</p>' +
            '</div>' +
            '<button class="ni-songrow__fav ni-songrow__fav--active" aria-label="取消收藏">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20s-7.5-4.6-9.3-9.3C1.5 7.4 3.7 4.5 6.9 4.5c2 0 3.6 1.1 4.6 2.7a5.5 5.5 0 0 1 4.6-2.7c3.2 0 5.4 2.9 4.2 6.2C19.5 15.4 12 20 12 20z"/></svg>' +
            '</button>';
          niRow.querySelector('.ni-songrow__info').addEventListener('click', function () {
            location.href = 'song-detail.html?id=' + niSong.ni_id;
          });
          // 点红心取消收藏：移除行并同步「我喜欢」计数与标题（状态切换）
          niRow.querySelector('.ni-songrow__fav').addEventListener('click', function () {
            niToggleFavSong(this, niSong.ni_id);
            var niRowEl = this.parentNode;
            setTimeout(function () {
              niRowEl.remove();
              niCount--;
              niTitleEl.querySelector('.ni-sechead__title').textContent = '我的收藏 · ' + Math.max(0, niCount) + ' 首';
              var niFavCountEl = document.querySelector('[data-ni-count="fav"]');
              if (niFavCountEl) niFavCountEl.textContent = Math.max(0, niCount);
            }, 600);
          });
          niSec.appendChild(niRow);
        });
      });
  }

  /* ---------- 退出登录 ---------- */
  function niLogout() {
    window.NI_SB.auth.signOut().then(function () {
      niClearAuth();
      niToast('已退出登录');
      setTimeout(function () { location.href = 'login.html'; }, 500);
    });
  }
})();
