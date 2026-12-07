/**
 * 文件名: assets/js/ni-song-detail.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-07
 * 说明: 歌曲详情/播放页逻辑（T7）。URL ?id=N 加载 ni_songs join ni_singers；
 *       播放器 JS效果④：播放/暂停 + 封面旋转 + 进度条（timeupdate 推进/点击跳转）+
 *       时长显示（niFormatTime）+ ended 复位；登录态播放写 ni_play_logs；红心收藏。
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

  /* ---------- 渲染页面 ---------- */
  function niRenderPage() {
    document.title = niSong.ni_title + ' - 酷狗音乐';
    niBodyEl.innerHTML =
      '<div class="ni-playpage ni-anim-fade">' +
        '<div class="ni-playpage__cover-wrap">' +
          '<img class="ni-playpage__cover" id="niCover" src="' + niSong.ni_cover + '" alt="封面">' +
          '<span class="ni-playpage__disc-hole"></span>' +
        '</div>' +
        '<p class="ni-playpage__title">' + niEscapeHtml(niSong.ni_title) + '</p>' +
        '<a class="ni-playpage__singer" href="singer-detail.html?id=' + niSong.ni_singers.ni_id + '">' +
          niEscapeHtml(niSong.ni_singers.ni_name) + ' ›</a>' +
        '<div class="ni-playpage__progress">' +
          '<span class="ni-playpage__time" id="niTimeCur">0:00</span>' +
          '<div class="ni-playpage__bar" id="niBar"><div class="ni-playpage__bar-inner" id="niBarInner"></div></div>' +
          '<span class="ni-playpage__time" id="niTimeTotal">' + niFormatTime(niSong.ni_duration) + '</span>' +
        '</div>' +
        '<div class="ni-playpage__ctrls">' +
          '<button class="ni-playpage__ctrl" id="niFavBtn" aria-label="收藏">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20s-7.5-4.6-9.3-9.3C1.5 7.4 3.7 4.5 6.9 4.5c2 0 3.6 1.1 4.6 2.7a5.5 5.5 0 0 1 4.6-2.7c3.2 0 5.4 2.9 4.2 6.2C19.5 15.4 12 20 12 20z"/></svg>' +
          '</button>' +
          '<button class="ni-playpage__ctrl ni-playpage__ctrl--main" id="niPlayBtn" aria-label="播放/暂停">' +
            '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5l11 6.5-11 6.5z"/></svg>' +
          '</button>' +
          '<button class="ni-playpage__ctrl" id="niListBtn" aria-label="播放列表">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>' +
          '</button>' +
        '</div>' +
        '<div class="ni-playpage__meta">' +
          '<span>专辑：' + niEscapeHtml(niSong.ni_album || '暂无') + '</span>' +
          '<span>' + niEscapeHtml(niSong.ni_category) + '</span>' +
          '<span>' + niSong.ni_play_count + ' 次播放</span>' +
        '</div>' +
      '</div>';

    niEls = {
      cover: document.getElementById('niCover'),
      play: document.getElementById('niPlayBtn'),
      bar: document.getElementById('niBar'),
      barInner: document.getElementById('niBarInner'),
      timeCur: document.getElementById('niTimeCur'),
      timeTotal: document.getElementById('niTimeTotal'),
      fav: document.getElementById('niFavBtn')
    };

    // 收藏按钮与全站红心样式统一（复用切换逻辑）
    niEls.fav.classList.add('ni-playpage__fav-btn');
    var niFavWrap = document.createElement('div');
    niFavWrap.className = 'ni-playpage__fav';
    niEls.fav.parentNode.insertBefore(niFavWrap, niEls.fav);
    niFavWrap.appendChild(niEls.fav);
    niEls.fav.addEventListener('click', function () {
      niToggleFavSong(this, niSong.ni_id);
    });
    if (niIsLogin()) niMarkSingleFav();

    // 同步全局播放条（点本页播放时全局条也更新）
    niSetNow({
      ni_id: niSong.ni_id,
      ni_title: niSong.ni_title,
      ni_singer: niSong.ni_singers.ni_name,
      ni_cover: niSong.ni_cover,
      ni_audio: niSong.ni_audio
    });

    document.getElementById('niListBtn').addEventListener('click', function () {
      niToast('播放列表开发中');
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
      niEls.play.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="7" y="5" width="3.4" height="14" rx="1"/><rect x="13.6" y="5" width="3.4" height="14" rx="1"/></svg>';
    });
    niAudio.addEventListener('pause', function () {
      niEls.cover.classList.remove('ni-playpage__cover--playing');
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
