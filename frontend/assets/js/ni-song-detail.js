/**
 * 文件名: assets/js/ni-song-detail.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-10
 * 说明: 播放器/歌词页逻辑（还原酷狗播放页参考图，046 深色融入版）。URL ?id=N 加载；
 *       模糊专辑封面背景（融入式深色氛围）+ 两页结构：
 *       页1 = 专辑封面卡 + 右侧旋转唱片（JS效果④）+ 只显示「当前句/下一句」的歌词条；
 *       页2 = 全屏歌词页（隐去封面，全部歌词逐行高亮居中滚动，JS效果⑤），
 *       点击封面页歌词条/页点 → 进入歌词页；点击歌词页 ↓ 按钮/页点 → 返回封面页。
 *       播放器：播放/暂停 + 进度条（timeupdate 推进/点击跳转）+ 时长显示 + ended 复位；
 *       上一曲/下一曲走播放队列（niSkipSong）；
 *       样音/试听片段时长小于歌词时间轴时按播放进度等比例映射（进度与歌词滚动对齐）；
 *       操作行红心/评论角标由 ni_play_count 派生；登录态播放写 ni_play_logs；红心收藏。
 *       依赖: supabase.js / ni-config.js / ni-common.js
 */
(function () {
  'use strict';

  var niBodyEl = document.getElementById('niDetailBody');
  var niSong = null;          // 当前歌曲数据
  var niAudio = null;         // 页面 Audio 对象
  var niEls = {};             // 播放器 DOM 引用
  var niLyricLines = [];      // 解析后的歌词行 [{t, text}]
  var niLyricCur = -1;        // 当前高亮歌词行下标

  /** 解析 LRC 文本为 [{t:秒, text:行}]（兼容一行多个时间标签） */
  function niParseLrc(niText) {
    if (!niText) return [];
    var niOut = [];
    niText.split('\n').forEach(function (niRaw) {
      var niLine = niRaw.trim();
      if (!niLine) return;
      var niTimes = niLine.match(/\[\d{1,2}:\d{1,2}(?:\.\d{1,3})?\]/g);
      if (!niTimes) return;
      var niWords = niLine.replace(/\[\d{1,2}:\d{1,2}(?:\.\d{1,3})?\]/g, '').trim();
      if (!niWords) return;
      niTimes.forEach(function (niTs) {
        var niM = niTs.match(/\[(\d{1,2}):(\d{1,2})(?:\.(\d{1,3}))?\]/);
        var niSec = parseInt(niM[1], 10) * 60 + parseInt(niM[2], 10) +
          (niM[3] ? parseInt(niM[3], 10) / Math.pow(10, niM[3].length) : 0);
        niOut.push({ t: niSec, text: niWords });
      });
    });
    niOut.sort(function (niA, niB) { return niA.t - niB.t; });
    return niOut;
  }

  /** 播放量派生数字格式化（角标用）：≥1万 显示 x.x万 */
  function niFmtCount(niNum) {
    if (niNum >= 10000) return (Math.round(niNum / 1000) / 10) + '万';
    return String(niNum);
  }

  /* ---------- 加载歌曲（统一接口，P1#5 方案A） ---------- */
  function niLoadSong() {
    var niId = niQuery('id');
    if (!niId) {
      niShowError('缺少歌曲 id 参数，请从列表页进入');
      return;
    }
    niApiFn('detail', 'songs', { ni_id: niId }).then(function (niRes) {
      if (niRes.code !== 0 || !niRes.data || !niRes.data.item) {
        niShowError(niRes.message || ('歌曲不存在或已下架（id=' + niEscapeHtml(niId) + '）'));
        return;
      }
      niSong = niRes.data.item;
      niRenderPage();
    });
  }

  function niShowError(niMsg) {
    niBodyEl.innerHTML =
      '<div class="ni-empty" style="padding-top:80px">' + niMsg +
      '<div style="margin-top:14px"><a class="ni-btn ni-btn--ghost" href="song-list.html">去乐库看看</a></div></div>';
  }

  /* ---------- 渲染页面（还原酷狗播放页参考图：两页结构 + 深色融入） ---------- */
  function niRenderPage() {
    document.title = niSong.ni_title + ' - 酷狗音乐';
    // 歌词渲染：LRC 逐行；无歌词时显示占位提示
    niLyricLines = niParseLrc(niSong.ni_lyric || '');
    niLyricCur = -1;
    var niLyricHtml = niLyricLines.length
      ? niLyricLines.map(function (niL) {
          return '<p class="ni-lyric__line">' + niEscapeHtml(niL.text) + '</p>';
        }).join('')
      : '<p class="ni-lyric__line">暂无歌词，请欣赏旋律</p>';
    var niTagsHtml =
      '<span>' + niEscapeHtml(niSong.ni_singers.ni_name) + '</span>' +
      '<span class="ni-playpage__tag">原唱</span>' +
      '<span class="ni-playpage__tag">VIP</span>' +
      '<span class="ni-playpage__tag">标准</span>' +
      '<span class="ni-playpage__tag">耳机音效</span>' +
      '<span class="ni-playpage__tag">伴唱</span>';
    // 操作行角标：收藏数/评论数由播放量派生（演示口径）
    var niFavCount = niFmtCount(Math.round((niSong.ni_play_count || 0) / 50));
    var niCmtCount = niFmtCount(Math.round((niSong.ni_play_count || 0) / 20));
    niBodyEl.innerHTML =
      '<div class="ni-playpage ni-anim-fade" id="niPlayPage">' +
        '<img class="ni-playpage__bg" src="' + niSong.ni_cover + '" alt="">' +
        '<div class="ni-playpage__bgmask"></div>' +
        '<div class="ni-playpage__topbar">' +
          '<a class="ni-playpage__topbtn" href="javascript:history.back()" aria-label="收起">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg></a>' +
          '<span class="ni-playpage__dots" id="niDots"><i class="ni-on"></i><i></i></span>' +
          '<div class="ni-playpage__topicons">' +
            '<span>免</span>' +
            '<span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="4" y="7" width="10" height="10" rx="2"/><path d="M14 10l6-3v10l-6-3"/></svg></span>' +
            '<span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v7h7"/><path d="M4 19L20 4"/><path d="M14 4h6v6"/></svg></span>' +
          '</div>' +
        '</div>' +
        /* 页1：封面 + 唱片 + 单句歌词 + 标题标签操作行 */
        '<div class="ni-playpage__stage">' +
          '<img class="ni-playpage__cover" id="niCover" src="' + niSong.ni_cover + '" alt="封面">' +
          '<div class="ni-playpage__vinyl"><img src="' + niSong.ni_cover + '" alt=""></div>' +
        '</div>' +
        '<div class="ni-playpage__linebar" id="niLineBar" aria-label="点击查看全部歌词">' +
          '<p class="ni-playpage__lcur" id="niLCur"></p>' +
          '<p class="ni-playpage__lnext" id="niLNext"></p>' +
        '</div>' +
        '<div class="ni-playpage__card">' +
          '<p class="ni-playpage__title">' + niEscapeHtml(niSong.ni_title) + '</p>' +
          '<div class="ni-playpage__tags">' + niTagsHtml + '</div>' +
          '<div class="ni-playpage__ops">' +
            '<button data-ni-op="search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg></button>' +
            '<button data-ni-op="down"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 4v10M8 11l4 4 4-4M5 19h14"/></svg></button>' +
            '<button data-ni-op="bell"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 8a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7"/><path d="M10 20a2 2 0 0 0 4 0"/></svg></button>' +
            '<button class="ni-playpage__fav-btn" id="niFavBtn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20s-7.5-4.6-9.3-9.3C1.5 7.4 3.7 4.5 6.9 4.5c2 0 3.6 1.1 4.6 2.7a5.5 5.5 0 0 1 4.6-2.7c3.2 0 5.4 2.9 4.2 6.2C19.5 15.4 12 20 12 20z"/></svg><i>' + niFavCount + '</i></button>' +
            '<button data-ni-op="comment"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg><b class="ni-opbadge">' + niCmtCount + '</b></button>' +
            '<button data-ni-op="more"><svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg></button>' +
          '</div>' +
        '</div>' +
        /* 页2：全屏歌词页（隐去封面，全部歌词滚动，↓ 返回封面页） */
        '<div class="ni-playpage__full">' +
          '<p class="ni-playpage__fulltitle">' + niEscapeHtml(niSong.ni_title) + '</p>' +
          '<div class="ni-playpage__fulltags">' + niTagsHtml + '</div>' +
          '<div class="ni-lyric ni-lyric--full" id="niLyricBox">' + niLyricHtml + '</div>' +
          '<button class="ni-playpage__downbtn" id="niDownBtn" aria-label="返回封面页">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg>' +
          '</button>' +
        '</div>' +
        /* 底部组：空间够时贴底，不够时随页面滚动（极矮视口可滚动到底部操作区） */
        '<div class="ni-playpage__bottom">' +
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
        '</div>' +
      '</div>';

    niEls = {
      page: document.getElementById('niPlayPage'),
      cover: document.getElementById('niCover'),
      vinyl: document.querySelector('.ni-playpage__vinyl'),
      play: document.getElementById('niPlayBtn'),
      bar: document.getElementById('niBar'),
      barInner: document.getElementById('niBarInner'),
      timeCur: document.getElementById('niTimeCur'),
      timeTotal: document.getElementById('niTimeTotal'),
      fav: document.getElementById('niFavBtn'),
      lyricBox: document.getElementById('niLyricBox'),
      lineBar: document.getElementById('niLineBar'),
      lCur: document.getElementById('niLCur'),
      lNext: document.getElementById('niLNext'),
      dots: document.getElementById('niDots')
    };

    /* 两页切换（参考图交互）：封面页歌词条 / 页点 / 歌词页↓ 均可切换 */
    function niTogglePage(niToLyric) {
      var niIsLyric = niEls.page.classList.contains('ni-playpage--lyric');
      var niNext = typeof niToLyric === 'boolean' ? niToLyric : !niIsLyric;
      if (niNext === niIsLyric) return;
      niEls.page.classList.toggle('ni-playpage--lyric', niNext);
      niEls.dots.querySelectorAll('i').forEach(function (niD, niI) {
        niD.classList.toggle('ni-on', (niI === 1) === niNext);
      });
      if (niNext) niScrollLyricTo(niLyricCur);           // 进入歌词页立即定位当前行
    }
    niEls.lineBar.addEventListener('click', function () { niTogglePage(true); });
    niEls.dots.addEventListener('click', function () { niTogglePage(); });
    document.getElementById('niDownBtn').addEventListener('click', function () { niTogglePage(false); });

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

    // 换页续播：离开上一页时音频在播 → 直接切到本页歌曲并继续播放（点击其他歌曲即时切换）
    var niSt = window.niGetPlayState && window.niGetPlayState();
    var niGA = window.niGetAudio && window.niGetAudio();
    var niSamePlaying = niGA && !niGA.paused && niGA.dataset.niSrc === niSong.ni_audio;
    if (niSt && niSt.ni_playing && !niSamePlaying) {
      niPlaySong({
        ni_id: niSong.ni_id,
        ni_title: niSong.ni_title,
        ni_singer: niSong.ni_singers.ni_name,
        ni_cover: niSong.ni_cover,
        ni_audio: niSong.ni_audio
      });
    }

    // 队列保障：队列中没有这首歌时，用全曲库生成队列（统一接口取全量，供播放列表页/上下一曲）
    var niHasSong = niGetQueue().some(function (s) { return s.ni_id === niSong.ni_id; });
    if (!niHasSong) {
      niApiFn('list', 'songs', { page: 1, page_size: 100 }).then(function (niQRes) {
        var niQueue = ((niQRes.code === 0 && niQRes.data.list) || []).map(function (s) {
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
    // 初始回显：未播放时歌词条显示第一句（进入页面即可见，不用等 timeupdate）
    niSyncLyric(0, niSong.ni_duration || 1);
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

  /**
   * 歌词滚动同步（JS效果⑤）：进度与歌词滚动保持一致。
   * 原版试听为 30 秒片段、歌词时间轴覆盖整首（3-5 分钟）：当歌词时间轴超出音频
   * 时长时，按播放进度等比例映射到歌词时间轴——进度条走到 p%，歌词同步滚到整首
   * 的 p% 处，两者始终对齐（完整原曲按真实时间轴同步，不受影响）。
   * 页1（封面页歌词条）：更新「当前句 + 下一句」两行文本；
   * 页2（全歌词页）：逐行高亮并居中滚动（仅歌词页可见时计算滚动位置）。
   */
  function niSyncLyric(niCur, niDur) {
    if (!niEls.lineBar) return;
    if (!niLyricLines.length) {
      niEls.lCur.textContent = '暂无歌词，请欣赏旋律';
      niEls.lNext.textContent = '';
      return;
    }
    // 试听片段起点按每首配置（ni_preview_offset，iTunes 规范默认 45 秒，厂商自定义的歌曲按 DB 值）：
    // 播放到 t 秒即原曲 offset+t 秒，直读 LRC 时间戳——唱到哪句，歌词就高亮哪句
    var niPreviewOffset = (typeof niSong.ni_preview_offset === 'number' && niSong.ni_preview_offset >= 0) ? niSong.ni_preview_offset : 45;
    var niT = niCur + niPreviewOffset;
    // 试听窗口内尚未唱到任何一句（前奏/间奏中）：显示前奏提示 + 即将唱到的句子
    if (niT < niLyricLines[0].t) {
      if (niLyricCur !== -2) {
        niLyricCur = -2;
        niEls.lCur.textContent = '（前奏 · 即将开始）';
        niEls.lNext.textContent = niLyricLines[0].text;
        var niAllEls0 = niEls.lyricBox.querySelectorAll('.ni-lyric__line');
        for (var niK = 0; niK < niAllEls0.length; niK++) niAllEls0[niK].classList.remove('ni-lyric__line--on');
      }
      return;
    }
    var niIdx = 0;
    for (var niI = 0; niI < niLyricLines.length; niI++) {
      if (niLyricLines[niI].t <= niT) niIdx = niI; else break;
    }
    if (niIdx === niLyricCur) return;
    niLyricCur = niIdx;
    // 页1：当前句 + 下一句
    niEls.lCur.textContent = niLyricLines[niIdx].text;
    niEls.lNext.textContent = niIdx + 1 < niLyricLines.length ? niLyricLines[niIdx + 1].text : '';
    // 页2：逐行高亮 + 居中滚动
    var niLineEls = niEls.lyricBox.querySelectorAll('.ni-lyric__line');
    if (niLineEls.length && niIdx < niLineEls.length) {
      for (var niJ = 0; niJ < niLineEls.length; niJ++) {
        niLineEls[niJ].classList.toggle('ni-lyric__line--on', niJ === niIdx);
      }
      if (niEls.page.classList.contains('ni-playpage--lyric')) niScrollLyricTo(niIdx);
    }
  }

  /** 歌词页定位当前行（容器内居中） */
  function niScrollLyricTo(niIdx) {
    var niLineEls = niEls.lyricBox.querySelectorAll('.ni-lyric__line');
    if (!niLineEls.length || niIdx < 0 || niIdx >= niLineEls.length) return;
    var niTarget = niLineEls[Math.max(niIdx, 0)];
    niEls.lyricBox.scrollTop = niTarget.offsetTop - niEls.lyricBox.clientHeight / 2 + niTarget.clientHeight / 2;
  }

  /* ---------- 播放器（JS效果④） ---------- */
  function niBindPlayer() {
    /* 复用全局唯一 Audio（与迷你播放条/其他页面同一实例，换页不断音、状态互通） */
    niAudio = window.niGetAudio();
    if (niAudio.dataset.niSrc !== niSong.ni_audio && !niAudio.dataset.niSrc) {
      niAudio.src = niSong.ni_audio;
      niAudio.dataset.niSrc = niSong.ni_audio;
    }

    niEls.play.addEventListener('click', function () {
      // 点播放键：音频源不是本页歌曲时先切换（播放其他歌时打开本页 → 直接切到本页）
      if (niAudio.dataset.niSrc !== niSong.ni_audio) {
        niAudio.src = niSong.ni_audio;
        niAudio.dataset.niSrc = niSong.ni_audio;
        niAudio.currentTime = 0;
      }
      if (niAudio.paused) {
        niAudio.play().catch(function (niErr) {
          niToast('播放失败：' + (niErr && niErr.message ? niErr.message : '音频无法播放'), 'error');
        });
        niLogPlay();                       // 登录态写听歌日志
      } else {
        niAudio.pause();
      }
    });
    function niSyncPlayUI(niPlaying) {
      niEls.cover.classList.toggle('ni-playpage__cover--playing', niPlaying);
      niEls.vinyl.classList.toggle('ni-playpage__vinyl--playing', niPlaying);
      niEls.play.innerHTML = niPlaying
        ? '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="7" y="5" width="3.4" height="14" rx="1"/><rect x="13.6" y="5" width="3.4" height="14" rx="1"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5l11 6.5-11 6.5z"/></svg>';
    }
    niAudio.addEventListener('play', function () { niSyncPlayUI(true); });
    niAudio.addEventListener('pause', function () { niSyncPlayUI(false); });
    // 进度推进 + 歌词同步（JS效果⑤）：音频源与本页歌曲不一致时不驱动本页 UI
    niAudio.addEventListener('timeupdate', function () {
      if (niAudio.dataset.niSrc !== niSong.ni_audio) return;
      var niDur = niAudio.duration || niSong.ni_duration || 1;
      var niPct = (niAudio.currentTime / niDur) * 100;
      niEls.barInner.style.width = niPct + '%';
      niEls.timeCur.textContent = niFormatTime(niAudio.currentTime);
      niSyncLyric(niAudio.currentTime, niDur);
    });
    niAudio.addEventListener('loadedmetadata', function () {
      if (niAudio.duration && isFinite(niAudio.duration)) {
        niEls.timeTotal.textContent = niFormatTime(niAudio.duration);
      }
    });
    // 初始回显：进页时该歌已在播（换页续播/自动切歌）则直接呈现播放态
    if (!niAudio.paused && niAudio.dataset.niSrc === niSong.ni_audio) {
      niSyncPlayUI(true);
      var niDur0 = niAudio.duration || niSong.ni_duration || 1;
      niEls.barInner.style.width = (niAudio.currentTime / niDur0 * 100) + '%';
      niEls.timeCur.textContent = niFormatTime(niAudio.currentTime);
    }
    // 播放结束：进度复位 + 歌词回顶部
    niAudio.addEventListener('ended', function () {
      if (niAudio.dataset.niSrc !== niSong.ni_audio) return;
      niEls.barInner.style.width = '0%';
      niEls.timeCur.textContent = '0:00';
      niLyricCur = -1;
      if (niEls.lyricBox) niEls.lyricBox.scrollTop = 0;
      niSyncLyric(0, niAudio.duration || 1);
    });
    // 点击进度条跳转（音频源不是本页歌曲时先切换）
    niEls.bar.addEventListener('click', function (niEvt) {
      if (niAudio.dataset.niSrc !== niSong.ni_audio) {
        niAudio.src = niSong.ni_audio;
        niAudio.dataset.niSrc = niSong.ni_audio;
        niLogPlay();
      }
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
