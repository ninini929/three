/**
 * 文件名: assets/js/ni-song-detail.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-08
 * 说明: 播放器/歌词页逻辑（T16，还原 ref-12；T7 升级版）。URL ?id=N 加载；
 *       模糊封面背景 + 大专辑封面与右侧旋转唱片；歌名/歌手/标签/操作行；
 *       播放器 JS效果④：播放/暂停 + 封面旋转 + 进度条（timeupdate 推进/点击跳转）+
 *       时长显示 + ended 复位；上一曲/下一曲走播放队列（niSkipSong）；
 *       播放列表按钮跳 playlist.html；登录态播放写 ni_play_logs；红心收藏。
 *       依赖: supabase.js / ni-config.js / ni-common.js
 */
(function () {
  'use strict';

  var niBodyEl = document.getElementById('niDetailBody');
  var niSong = null;          // 当前歌曲数据
  var niAudio = null;         // 页面 Audio 对象
  var niEls = {};             // 播放器 DOM 引用

  /* ---------- 加载歌曲 ---------- */
  function niLoadSong() {
    var niId = niQuery('id');
    if (!niId) {
      niShowError('缺少歌曲 id 参数，请从列表页进入');
      return;
    }
    window.NI_SB.from('ni_songs')
      .select('ni_id,ni_title,ni_cover,ni_audio,ni_album,ni_category,ni_duration,ni_play_count,ni_singers(ni_id,ni_name)')
      .eq('ni_id', niId)
      .maybeSingle()
      .then(function (niRes) {
        if (niRes.error || !niRes.data) {
          niShowError('歌曲不存在或已下架（id=' + niEscapeHtml(niId) + '）');
          return;
        }
        niSong = niRes.data;
        niRenderPage();
      });
  }

  function niShowError(niMsg) {
    niBodyEl.innerHTML =
      '<div class="ni-empty" style="padding-top:80px">' + niMsg +
      '<div style="margin-top:14px"><a class="ni-btn ni-btn--ghost" href="song-list.html">去乐库看看</a></div></div>';
  }

  /* ---------- 渲染页面（还原 ref-12 播放器布局） ---------- */
  function niRenderPage() {
    document.title = niSong.ni_title + ' - 酷狗音乐';
    niBodyEl.innerHTML =
      '<div class="ni-playpage ni-anim-fade">' +
        '<img class="ni-playpage__bg" src="' + niSong.ni_cover + '" alt="">' +
        '<div class="ni-playpage__topbar">' +
          '<a class="ni-playpage__topbtn" href="javascript:history.back()" aria-label="收起">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg></a>' +
          '<span class="ni-playpage__dots"><i></i><i class="on"></i><i></i></span>' +
          '<div class="ni-playpage__topicons">' +
            '<span>免</span>' +
            '<span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="4" y="7" width="10" height="10" rx="2"/><path d="M14 10l6-3v10l-6-3"/></svg></span>' +
            '<span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v7h7"/><path d="M4 19L20 4"/><path d="M14 4h6v6"/></svg></span>' +
          '</div>' +
        '</div>' +
        '<div class="ni-playpage__stage">' +
          '<img class="ni-playpage__cover" id="niCover" src="' + niSong.ni_cover + '" alt="封面">' +
          '<div class="ni-playpage__vinyl"><img src="' + niSong.ni_cover + '" alt=""></div>' +
        '</div>' +
        '<p class="ni-playpage__line1">' + niEscapeHtml(niSong.ni_singers.ni_name) + ' - ' + niEscapeHtml(niSong.ni_title) + '</p>' +
        '<p class="ni-playpage__line2">词：' + niEscapeHtml(niSong.ni_singers.ni_name) + '</p>' +
        '<div class="ni-playpage__card">' +
          '<p class="ni-playpage__title">' + niEscapeHtml(niSong.ni_title) + '</p>' +
          '<div class="ni-playpage__tags">' +
            '<span>' + niEscapeHtml(niSong.ni_singers.ni_name) + '</span>' +
            '<span class="ni-playpage__tag">原唱</span>' +
            '<span class="ni-playpage__tag">VIP</span>' +
            '<span class="ni-playpage__tag">标准</span>' +
            '<span class="ni-playpage__tag">耳机音效</span>' +
            '<span class="ni-playpage__tag">伴唱</span>' +
          '</div>' +
          '<div class="ni-playpage__ops">' +
            '<button data-ni-op="search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg></button>' +
            '<button data-ni-op="down"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 4v10M8 11l4 4 4-4M5 19h14"/></svg></button>' +
            '<button data-ni-op="bell"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 8a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7"/><path d="M10 20a2 2 0 0 0 4 0"/></svg></button>' +
            '<button class="ni-playpage__fav-btn" id="niFavBtn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20s-7.5-4.6-9.3-9.3C1.5 7.4 3.7 4.5 6.9 4.5c2 0 3.6 1.1 4.6 2.7a5.5 5.5 0 0 1 4.6-2.7c3.2 0 5.4 2.9 4.2 6.2C19.5 15.4 12 20 12 20z"/></svg><i>红心</i></button>' +
            '<button data-ni-op="comment"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg></button>' +
            '<button data-ni-op="more"><svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg></button>' +
          '</div>' +
        '</div>' +
        '<div class="ni-playpage__progress">' +
          '<span class="ni-playpage__time" id="niTimeCur">0:00</span>' +
          '<div class="ni-playpage__bar" id="niBar"><div class="ni-playpage__bar-inner" id="niBarInner"></div></div>' +
          '<span class="ni-playpage__time" id="niTimeTotal">' + niFormatTime(niSong.ni_duration) + '</span>' +
        '</div>' +
        '<div class="ni-playpage__ctrls">' +
          '<button class="ni-playpage__ctrl" id="niModeBtn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/><circle cx="18" cy="18" r="2.4"/></svg></button>' +
          '<button class="ni-playpage__ctrl" id="niPrevBtn" aria-label="上一曲"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h2.6v14H6zM19 5.5v13L9.5 12z"/></svg></button>' +
          '<button class="ni-playpage__ctrl ni-playpage__ctrl--main" id="niPlayBtn" aria-label="播放/暂停">' +
            '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5l11 6.5-11 6.5z"/></svg></button>' +
          '<button class="ni-playpage__ctrl" id="niNextBtn" aria-label="下一曲"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M15.4 5H18v14h-2.6zM5 5.5v13L14.5 12z"/></svg></button>' +
          '<a class="ni-playpage__ctrl" href="playlist.html" aria-label="播放列表"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg></a>' +
        '</div>' +
        '<a class="ni-playpage__vipbar" href="vip.html">' +
          '<i>▲</i><span>会员歌曲限时免费试听</span><b>¥1.88开通 ›</b>' +
        '</a>' +
      '</div>';

    niEls = {
      cover: document.getElementById('niCover'),
      vinyl: document.querySelector('.ni-playpage__vinyl'),
      play: document.getElementById('niPlayBtn'),
      bar: document.getElementById('niBar'),
      barInner: document.getElementById('niBarInner'),
      timeCur: document.getElementById('niTimeCur'),
      timeTotal: document.getElementById('niTimeTotal'),
      fav: document.getElementById('niFavBtn')
    };

    // 收藏切换（复用共享逻辑；未登录跳登录）
    niEls.fav.addEventListener('click', function () {
      niToggleFavSong(this, niSong.ni_id);
    });
    if (niIsLogin()) niMarkSingleFav();

    // 同步全局播放条
    niSetNow({
      ni_id: niSong.ni_id,
      ni_title: niSong.ni_title,
      ni_singer: niSong.ni_singers.ni_name,
      ni_cover: niSong.ni_cover,
      ni_audio: niSong.ni_audio
    });

    // 队列保障：队列中没有这首歌时，用全曲库生成队列（供播放列表页/上下一曲）
    var niHasSong = niGetQueue().some(function (s) { return s.ni_id === niSong.ni_id; });
    if (!niHasSong) {
      window.NI_SB.from('ni_songs')
        .select('ni_id,ni_title,ni_cover,ni_audio,ni_singers(ni_name)')
        .order('ni_id')
        .limit(200)
        .then(function (niQRes) {
          var niQueue = (niQRes.data || []).map(function (s) {
            return {
              ni_id: s.ni_id,
              ni_title: s.ni_title,
              ni_singer: (s.ni_singers && s.ni_singers.ni_name) || '未知歌手',
              ni_cover: s.ni_cover,
              ni_audio: s.ni_audio
            };
          });
          if (niQueue.length) niSetQueue(niQueue, '乐库');
        });
    }

    // 操作行反馈
    niBodyEl.querySelectorAll('[data-ni-op]').forEach(function (niBtn) {
      niBtn.addEventListener('click', function () {
        var niMap = { search: '搜索相似歌曲', down: '下载（VIP）', bell: '设为铃声', comment: '评论 4w+，抢前排', more: '更多操作' };
        niToast(niMap[niBtn.getAttribute('data-ni-op')] || '演示功能');
      });
    });
    // 顺序模式
    document.getElementById('niModeBtn').addEventListener('click', function () {
      niToast('顺序播放');
    });
    // 上一曲/下一曲（播放队列）：切歌后跳转到对应歌曲的播放器页
    document.getElementById('niPrevBtn').addEventListener('click', function () {
      niSkipSong(-1);
      var niS = niGetNow();
      if (niS) location.replace('song-detail.html?id=' + niS.ni_id);
    });
    document.getElementById('niNextBtn').addEventListener('click', function () {
      niSkipSong(1);
      var niS = niGetNow();
      if (niS) location.replace('song-detail.html?id=' + niS.ni_id);
    });

    niBindPlayer();
  }

  /** 单曲收藏状态回显 */
  function niMarkSingleFav() {
    var niUser = niGetUser();
    window.NI_SB.from('ni_favorites')
      .select('ni_id')
      .eq('ni_user_id', niUser.id)
      .eq('ni_song_id', niSong.ni_id)
      .maybeSingle()
      .then(function (niRes) {
        if (niRes.data) niEls.fav.classList.add('ni-playpage__fav--active');
      });
  }

  /* ---------- 播放器（JS效果④） ---------- */
  function niBindPlayer() {
    niAudio = new Audio();
    niAudio.src = niSong.ni_audio;

    niEls.play.addEventListener('click', function () {
      if (niAudio.paused) {
        niAudio.play().catch(function (niErr) {
          niToast('播放失败：' + (niErr && niErr.message ? niErr.message : '音频无法播放'), 'error');
        });
        niLogPlay();                       // 登录态写听歌日志
      } else {
        niAudio.pause();
      }
    });
    niAudio.addEventListener('play', function () {
      niEls.cover.classList.add('ni-playpage__cover--playing');
      niEls.vinyl.classList.add('ni-playpage__vinyl--playing');
      niEls.play.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="7" y="5" width="3.4" height="14" rx="1"/><rect x="13.6" y="5" width="3.4" height="14" rx="1"/></svg>';
    });
    niAudio.addEventListener('pause', function () {
      niEls.cover.classList.remove('ni-playpage__cover--playing');
      niEls.vinyl.classList.remove('ni-playpage__vinyl--playing');
      niEls.play.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5l11 6.5-11 6.5z"/></svg>';
    });
    // 进度推进
    niAudio.addEventListener('timeupdate', function () {
      var niPct = (niAudio.currentTime / (niAudio.duration || niSong.ni_duration || 1)) * 100;
      niEls.barInner.style.width = niPct + '%';
      niEls.timeCur.textContent = niFormatTime(niAudio.currentTime);
    });
    niAudio.addEventListener('loadedmetadata', function () {
      if (niAudio.duration && isFinite(niAudio.duration)) {
        niEls.timeTotal.textContent = niFormatTime(niAudio.duration);
      }
    });
    // 播放结束：进度复位
    niAudio.addEventListener('ended', function () {
      niEls.barInner.style.width = '0%';
      niEls.timeCur.textContent = '0:00';
    });
    // 点击进度条跳转
    niEls.bar.addEventListener('click', function (niEvt) {
      var niRect = niEls.bar.getBoundingClientRect();
      var niRatio = (niEvt.clientX - niRect.left) / niRect.width;
      var niTarget = niRatio * (niAudio.duration || niSong.ni_duration || 0);
      if (isFinite(niTarget)) niAudio.currentTime = niTarget;
    });
  }

  /** 登录态播放写听歌日志（RLS 仅本人；未登录静默跳过） */
  function niLogPlay() {
    var niUser = niGetUser();
    if (!niUser || !niUser.id) return;
    window.NI_SB.from('ni_play_logs')
      .insert({ ni_user_id: niUser.id, ni_song_id: niSong.ni_id })
      .then(function (niRes) {
        if (niRes.error) console.warn('[ni-song-detail] 听歌日志写入失败:', niRes.error.message);
      });
  }

  /* ---------- 初始化 ---------- */
  niLoadSong();
})();
