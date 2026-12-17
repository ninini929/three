/**
 * 文件名: assets/js/ni-shuage.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-08
 * 说明: 刷歌页逻辑（T16）。从 Supabase 取歌曲池随机刷歌：卡带配色/歌名/歌手随
 *       当前歌更新；点击切歌（卡带/歌名/自动刷）直接复用全局 niPlaySong 出声，
 *       进度条与真实音频同步（暂停冻结、播完自动刷下一首）；
 *       换歌池红心复用 niToggleFavSong（未登录跳登录）。
 */
(function () {
  'use strict';

  var NI_LYRIC_POOL = [
    ['前奏一响就回到那年夏天', '单曲循环的人却不肯说再见'],
    ['副歌一开口就沦陷', '这段旋律替我说了想念'],
    ['耳机里循环的是你的歌', '音量刚好盖过心跳的节奏'],
    ['把心事调成了飞行模式', '只剩旋律在耳边降落'],
    ['有些人一开口就是整个青春', '有些歌一响起就是那年教室']
  ];
  var NI_CAS_COLORS = [
    { niBg: '#2fa9a5', niLabel: '#e8543f' },
    { niBg: '#5a6acf', niLabel: '#e8a23f' },
    { niBg: '#c05050', niLabel: '#3f8fe8' },
    { niBg: '#3f8f5a', niLabel: '#e8548f' },
    { niBg: '#8a5ac0', niLabel: '#3fb8c9' }
  ];

  var niSongs = [];          // 歌曲池
  var niCur = null;          // 当前歌
  var niFavId = null;        // 当前歌真实 ID（用于红心）
  var niTimer = null;        // 进度模拟定时器
  var niPos = 0;             // 进度秒
  var niDur = 0;             // 假时长

  function niFillIcons() {
    var niIcons = {
      niTopMenu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
      niModeIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg>',
      niSgIconList: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/><path d="M14 17l2 2 4-4"/></svg>',
      niSgIconLoop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3"/><path d="M18 3v4h-4M6 21v-4h4"/></svg>',
      niSgIconFav: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20s-7.5-4.6-9.3-9.3C1.5 7.4 3.7 4.5 6.9 4.5c2 0 3.6 1.1 4.6 2.7a5.5 5.5 0 0 1 4.6-2.7c3.2 0 5.4 2.9 4.2 6.2C19.5 15.4 12 20 12 20z"/></svg>',
      niSgIconComment: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg>',
      niSgIconMore: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>'
    };
    Object.keys(niIcons).forEach(function (niId) {
      var niEl = document.getElementById(niId);
      if (niEl) niEl.innerHTML = niIcons[niId];
    });
    var niPlay = document.getElementById('niSgPlay');
    if (niPlay) niPlay.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5l11 6.5-11 6.5z"/></svg>';
  }

  /* ---------- 加载歌曲池并随机刷一首 ---------- */
  function niLoadPool() {
    window.NI_SB.from('ni_songs')
      .select('ni_id,ni_title,ni_cover,ni_audio,ni_album,ni_duration,ni_singers(ni_name)')
      .limit(60)
      .then(function (niRes) {
        niSongs = (niRes.data || []);
        niNextSong(true);
      });
  }

  /* ---------- 换一首（随机） ---------- */
  function niNextSong(niFirst) {
    if (!niSongs.length) return;
    var niIdx = Math.floor(Math.random() * niSongs.length);
    var niSong = niSongs[niIdx];
    var niSinger = (niSong.ni_singers && niSong.ni_singers.ni_name) || '未知歌手';
    niCur = {
      ni_id: niSong.ni_id,
      ni_title: niSong.ni_title,
      ni_singer: niSinger,
      ni_cover: niSong.ni_cover,
      ni_audio: niSong.ni_audio
    };
    niFavId = niSong.ni_id;
    niDur = niSong.ni_duration || 240;
    niPos = 0;

    // 文案更新
    document.getElementById('niCasSong').textContent = niSong.ni_title;
    document.getElementById('niCasSinger').textContent = niSinger + ' · ' + (niSong.ni_album || '热门单曲');
    document.getElementById('niCasAlbum').textContent = 'Album · ' + niSinger + ' / ' + (niSong.ni_album || '酷狗音乐');
    document.getElementById('niSgTitle').textContent = niSong.ni_title;
    document.getElementById('niSgSinger').textContent = niSinger;
    var niLyric = NI_LYRIC_POOL[Math.floor(Math.random() * NI_LYRIC_POOL.length)];
    document.getElementById('niSgLyric').innerHTML = '<p>' + niEscapeHtml(niLyric[0]) + '</p><p>' + niEscapeHtml(niLyric[1]) + '</p>';

    // 卡带配色随歌切换
    var niColor = NI_CAS_COLORS[niIdx % NI_CAS_COLORS.length];
    var niCas = document.getElementById('niCassette');
    niCas.style.setProperty('--ni-cas-bg', niColor.niBg);
    niCas.style.setProperty('--ni-cas-label', niColor.niLabel);
    niCas.classList.remove('ni-cassette--swap');
    void niCas.offsetWidth;               // 重触发动画
    niCas.classList.add('ni-cassette--swap');

    // 写全局播放条：点击切歌（含卡带/歌名）直接出声自动播放；
    // 首次进页无用户手势（浏览器禁止自动出声）——除非换页续播中（已有手势）也直接切歌续播
    if (niFirst && !niIsPlaying()) {
      niSetNow(niCur);
    } else {
      niPlaySong(niCur);
    }
    document.getElementById('niSgTimeAll').textContent = niFormatTime(niDur);
    document.getElementById('niSgTimeNow').textContent = '0:00';
    document.getElementById('niSgBar').style.width = '0%';
    if (!niFirst) niToast('刷到：「' + niSong.ni_title + '」');
  }

  /* ---------- 进度推进（与真实音频同步：暂停冻结，播完自动刷下一首） ---------- */
  function niStartTicker() {
    if (niTimer) clearInterval(niTimer);
    niTimer = setInterval(function () {
      if (!niIsPlaying()) return;
      niPos = Math.min(niDur, Math.floor(niGetAudioTime()));
      document.getElementById('niSgTimeNow').textContent = niFormatTime(niPos);
      document.getElementById('niSgBar').style.width = (niPos / niDur * 100) + '%';
      if (niPos >= niDur) niNextSong(false);   // 播完自动刷下一首
    }, 500);
  }

  /* ---------- 绑定交互 ---------- */
  function niBind() {
    // 播放/暂停（全局音频真实发声）
    document.getElementById('niSgPlay').addEventListener('click', function () {
      if (!niCur) return;
      niTogglePlay();
      niStartTicker();
    });

    // 红心（真实收藏）
    document.getElementById('niSgFav').addEventListener('click', function () {
      if (!niFavId) return;
      var niBtn = this;
      niBtn.classList.toggle('ni-sgactions__item--on');
      niToggleFavSong(niBtn, niFavId);
    });

    // 循环模式
    document.getElementById('niSgLoop').addEventListener('click', function () {
      niToast('已切换：列表循环');
      this.classList.toggle('ni-sgactions__item--on');
    });
    // 评论/更多/模式
    document.getElementById('niSgComment').addEventListener('click', function () { niToast('评论 5000+，抢前排'); });
    document.getElementById('niSgMore').addEventListener('click', function () { niToast('音效/铃声/下载等更多操作'); });
    document.getElementById('niModeBtn').addEventListener('click', function () { niToast('模式：刷歌 / 听完整首'); });

    // 点击歌名/卡带换一首（刷歌核心体验）
    document.getElementById('niCassette').addEventListener('click', function () { niNextSong(false); });
    document.getElementById('niSgTitle').addEventListener('click', function () { niNextSong(false); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    niFillIcons();
    niBind();
    niStartTicker();   // 定时器全程运行：暂停时冻结，播放在推即与真实音频同步
    niLoadPool();
  });
})();
