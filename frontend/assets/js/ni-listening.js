/**
 * 文件名: assets/js/ni-listening.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-11
 * 说明: 听书页逻辑（T16；050 素材统一版）。听书条目为演示数组，
 *       封面直取真实专辑图 assets/images/covers/ni-cover-N.webp（100–115 段），
 *       试听音频复用原版 30 秒试听 assets/audio/ni-audio-N.m4a（%81）；
 *       点击卡片写入全局播放条并提示试听；男频/女频与分类 tab 切换过滤；
 *       会员倒计时每秒跳动（基于次日零点倒推）。
 */
(function () {
  'use strict';

  /* ---------- 演示听书数据（ni_type: 男频/女频） ---------- */
  var NI_BOOKS = [
    { niTitle: '人性觉醒', niTag: '完结', niHot: '1157.0万', niCat: '小说', niType: '男频', niCover: 100 },
    { niTitle: '剑来（精品三播）', niTag: '精品', niHot: '2.8亿', niCat: '小说', niType: '男频', niCover: 101 },
    { niTitle: '神医俏佳人', niTag: '', niHot: '2621万', niCat: '小说', niType: '女频', niCover: 102 },
    { niTitle: '民间诡闻|民间鬼故事', niTag: '完结', niHot: '521万', niCat: '解压', niType: '男频', niCover: 103 },
    { niTitle: '上门龙婿（进击的叶辰）', niTag: '精品', niHot: '815万', niCat: '都市', niType: '男频', niCover: 104 },
    { niTitle: '中国皇帝秘史|老梁说历史', niTag: '完结', niHot: '752.6万', niCat: '人文', niType: '男频', niCover: 105 },
    { niTitle: '留守女人', niTag: '完结', niHot: '819万', niCat: '小说', niType: '女频', niCover: 106 },
    { niTitle: '仕途红颜|权谋逆袭', niTag: '', niHot: '966.2万', niCat: '小说', niType: '男频', niCover: 107 },
    { niTitle: '凡人修仙传', niTag: '精品', niHot: '1.2亿', niCat: '小说', niType: '男频', niCover: 108 },
    { niTitle: '斗破苍穹', niTag: '完结', niHot: '9800万', niCat: '小说', niType: '男频', niCover: 109 },
    { niTitle: '微微一笑很倾城', niTag: '', niHot: '456万', niCat: '小说', niType: '女频', niCover: 110 },
    { niTitle: '郭德纲相声精选', niTag: '完结', niHot: '2300万', niCat: '相声', niType: '男频', niCover: 111 },
    { niTitle: '白夜追凶|悬疑推理', niTag: '精品', niHot: '678万', niCat: '解压', niType: '男频', niCover: 112 },
    { niTitle: '三体广播剧', niTag: '精品', niHot: '3456万', niCat: '人文', niType: '男频', niCover: 113 },
    { niTitle: '暗恋·橘生淮南', niTag: '', niHot: '389万', niCat: '小说', niType: '女频', niCover: 114 },
    { niTitle: '盗墓笔记', niTag: '完结', niHot: '1.5亿', niCat: '小说', niType: '男频', niCover: 115 }
  ];

  /* ---------- 封面/音频池（封面直取真实专辑图编号，音频复用 30 秒原版试听 %81 轮换） ---------- */
  function niCover(niIdx) { return 'assets/images/covers/ni-cover-' + niIdx + '.webp'; }
  function niAudio(niIdx) { return 'assets/audio/ni-audio-' + ((niIdx - 1) % 81 + 1) + '.m4a'; }

  function niShuffle(niArr) {
    var niA = niArr.slice();
    for (var niI = niA.length - 1; niI > 0; niI--) {
      var niJ = Math.floor(Math.random() * (niI + 1));
      var niT = niA[niI]; niA[niI] = niA[niJ]; niA[niJ] = niT;
    }
    return niA;
  }

  /* ---------- 静态图标 ---------- */
  function niFillIcons() {
    var niIcons = {
      niTopMenu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
      niSearchIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
      niScanIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M20 17v2a1 1 0 0 1-1 1h-2M7 20H5a1 1 0 0 1-1-1v-2M7 12h10"/></svg>',
      niCateIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg>',
      niBkRank: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 15.4l-4.8 2.5.9-5.4L4.2 8.7l5.4-.8z"/></svg>',
      niBkFree: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/></svg>',
      niBkDone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/></svg>',
      niBkJianlai: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 20l6-14 3 6 3-2 4 10z"/></svg>',
      niBkDrama: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9.5l5 3-5 3z" fill="#ffffff"/></svg>'
    };
    Object.keys(niIcons).forEach(function (niId) {
      var niEl = document.getElementById(niId);
      if (niEl) niEl.innerHTML = niIcons[niId];
    });
  }

  /* ---------- 渲染听书卡片（4 列网格） ---------- */
  function niRenderBooks(niBox, niBooks) {
    niBox.innerHTML = '';
    if (!niBooks.length) {
      niBox.innerHTML = '<div class="ni-empty">该分类暂无内容</div>';
      return;
    }
    niBooks.forEach(function (niBook, niIdx) {
      var niCard = document.createElement('div');
      niCard.className = 'ni-bookcard ni-anim-fade';
      niCard.innerHTML =
        '<div class="ni-bookcard__coverbox">' +
          '<img class="ni-bookcard__cover" src="' + niCover(niBook.niCover) + '" alt="封面">' +
          (niBook.niTag ? '<span class="ni-bookcard__tag ni-bookcard__tag--' + (niBook.niTag === '精品' ? 'fine' : 'done') + '">' + niBook.niTag + '</span>' : '') +
          '<span class="ni-bookcard__hot">' + niBook.niHot + '</span>' +
          '<span class="ni-bookcard__play"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5l11 6.5-11 6.5z"/></svg></span>' +
        '</div>' +
        '<p class="ni-bookcard__title">' + niEscapeHtml(niBook.niTitle) + '</p>';
      niCard.addEventListener('click', function () {
        niSetNow({
          ni_id: 'book-' + niBook.niTitle,
          ni_title: niBook.niTitle + '（试听）',
          ni_singer: '听书 · ' + niBook.niCat,
          ni_cover: niCover(niBook.niCover),
          ni_audio: niAudio(niBook.niCover + niIdx)
        });
        niToast('开始试听：「' + niBook.niTitle + '」');
      });
      niBox.appendChild(niCard);
    });
  }

  /* ---------- 分类 tab 切换 ---------- */
  function niBindTabs() {
    var niTabs = document.getElementById('niBookTabs');
    var niGrid = document.getElementById('niBookGrid');
    function niApply(niCat) {
      niTabs.querySelectorAll('.ni-subtabs__item').forEach(function (niT) {
        niT.classList.toggle('ni-subtabs__item--on', niT.getAttribute('data-ni-cat') === niCat);
      });
      var niList = niCat === '精选' || niCat === '小说'
        ? NI_BOOKS.filter(function (b) { return b.niCat === '小说'; })
        : NI_BOOKS.filter(function (b) { return b.niCat === niCat; });
      niRenderBooks(niGrid, niList);
    }
    niTabs.addEventListener('click', function (niEv) {
      var niT = niEv.target.closest('.ni-subtabs__item');
      if (niT) niApply(niT.getAttribute('data-ni-cat'));
    });
    niApply('小说');

    // 精选子标签（纯样式切换 + 随机换一批）
    var niFineTabs = document.getElementById('niFineTabs');
    var niFineGrid = document.getElementById('niFineGrid');
    niFineTabs.addEventListener('click', function (niEv) {
      var niT = niEv.target.closest('.ni-subtabs__item');
      if (!niT) return;
      niFineTabs.querySelectorAll('.ni-subtabs__item').forEach(function (niX) {
        niX.classList.remove('ni-subtabs__item--on');
      });
      niT.classList.add('ni-subtabs__item--on');
      niRenderBooks(niFineGrid, niShuffle(NI_BOOKS).slice(0, 8));
    });
    niRenderBooks(niFineGrid, niShuffle(NI_BOOKS).slice(0, 8));
  }

  /* ---------- 男频/女频切换 ---------- */
  function niBindFreq() {
    var niMale = document.getElementById('niFreqMale');
    var niFemale = document.getElementById('niFreqFemale');
    function niPick(niType) {
      niMale.classList.toggle('ni-freqbtn--on', niType === '男频');
      niFemale.classList.toggle('ni-freqbtn--on', niType === '女频');
      niRenderBooks(document.getElementById('niBookGrid'),
        NI_BOOKS.filter(function (b) { return b.niType === niType; }));
      niToast('已切换到' + niType);
    }
    niMale.addEventListener('click', function () { niPick('男频'); });
    niFemale.addEventListener('click', function () { niPick('女频'); });
  }

  /* ---------- 图标入口过滤 ---------- */
  function niBindQuick() {
    var niMap = {
      hot: function (b) { return b.niCat === '小说'; },
      free: function (b) { return b.niTag !== '精品'; },
      done: function (b) { return b.niTag === '完结'; },
      jianlai: function (b) { return b.niTitle.indexOf('剑来') > -1 || b.niCat === '小说'; },
      drama: function (b) { return b.niHot.indexOf('亿') > -1; }
    };
    document.querySelectorAll('#niBookQuick .ni-quickrow__item').forEach(function (niItem) {
      niItem.addEventListener('click', function () {
        var niKey = niItem.getAttribute('data-ni-filter');
        document.getElementById('niBookTabs').querySelectorAll('.ni-subtabs__item')
          .forEach(function (t) { t.classList.remove('ni-subtabs__item--on'); });
        niRenderBooks(document.getElementById('niBookGrid'), NI_BOOKS.filter(niMap[niKey]));
      });
    });
    document.getElementById('niCateBtn').addEventListener('click', function () {
      niToast('分类：小说/看书/相声/解压/评书/人文');
    });
  }

  /* ---------- 会员倒计时（距后天零点） ---------- */
  function niStartCountdown() {
    var niClock = document.getElementById('niVipClock');
    var niDays = document.getElementById('niVipDays');
    function niTick() {
      var niNow = new Date();
      var niEnd = new Date(niNow.getFullYear(), niNow.getMonth(), niNow.getDate() + 2, 0, 0, 0);
      var niDiff = Math.max(0, Math.floor((niEnd - niNow) / 1000));
      var niH = Math.floor(niDiff / 3600);
      var niM = Math.floor((niDiff % 3600) / 60);
      var niS = niDiff % 60;
      function niPad(n) { return n < 10 ? '0' + n : '' + n; }
      if (niClock) niClock.textContent = niPad(niH) + ' : ' + niPad(niM) + ' : ' + niPad(niS);
      var niDay = Math.floor(niDiff / 86400);
      if (niDays) niDays.textContent = niDay + '天';
    }
    niTick();
    setInterval(niTick, 1000);
  }

  document.addEventListener('DOMContentLoaded', function () {
    niFillIcons();
    niBindTabs();
    niBindFreq();
    niBindQuick();
    niStartCountdown();
  });
})();
