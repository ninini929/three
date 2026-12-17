/**
 * 文件名: assets/js/ni-live.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-08
 * 说明: 直播页逻辑（T16）。演示主播数组渲染双列卡片（封面渐变复用 SVG）；
 *       顶栏/二级 tab 切换（重排演示数据）；卡片点击提示进入直播间（演示）。
 */
(function () {
  'use strict';

  var NI_STREAMERS = [
    { niName: 'Jz依依', niCity: '苏州', niCat: '颜值', niTag: '颜值›', niHot: '1.2万', niC: 1 },
    { niName: '悦涵团333', niCity: '哈尔滨', niCat: '舞蹈', niTag: '舞蹈›', niHot: '8956', niC: 2 },
    { niName: '沐冬4295', niCity: '西安', niCat: '唱歌', niTag: '唱歌›', niDay: '第7天开播', niHot: '6733', niC: 3 },
    { niName: 'LC温凉', niCity: '上海', niCat: '唱歌', niTag: '唱歌›', niDay: '第6天开播', niHot: '5821', niC: 4 },
    { niName: '桃桃乌龙', niCity: '成都', niCat: '聊天', niTag: '颜值›', niHot: '4510', niC: 5 },
    { niName: '阿澈不熬夜', niCity: '广州', niCat: '音乐', niTag: '唱见›', niHot: '3987', niC: 6 },
    { niName: '温酒', niCity: '杭州', niCat: '才艺', niTag: '才艺›', niHot: '3126', niC: 7 },
    { niName: '软软今天不困', niCity: '南京', niCat: '舞蹈', niTag: '舞蹈›', niHot: '2874', niC: 8 }
  ];

  function niFillIcons() {
    var niIcons = {
      niLvSearch: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
      niLvTrophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 5M17 6h3a3 3 0 0 1-3 5M12 14v4M8 20h8"/></svg>',
      niLvUser: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg>',
      niLvMenu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'
    };
    Object.keys(niIcons).forEach(function (niId) {
      var niEl = document.getElementById(niId);
      if (niEl) niEl.innerHTML = niIcons[niId];
    });
  }

  /* ---------- 渐变封面（按编号换色，复用 SVG 之外的纯 CSS 方案） ---------- */
  var NI_GRADS = [
    'linear-gradient(160deg, #7ea8d8 0%, #4a6a9a 100%)',
    'linear-gradient(160deg, #4a4a5a 0%, #23232f 100%)',
    'linear-gradient(160deg, #d8a878 0%, #a06838 100%)',
    'linear-gradient(160deg, #8a6a9a 0%, #5a3a6a 100%)',
    'linear-gradient(160deg, #d88a8a 0%, #9a4a5a 100%)',
    'linear-gradient(160deg, #6aa89a 0%, #3a7a6a 100%)',
    'linear-gradient(160deg, #a8a8d8 0%, #6a6a9a 100%)',
    'linear-gradient(160deg, #d8b86a 0%, #9a7a2a 100%)'
  ];

  function niRender(niList) {
    var niBox = document.getElementById('niLiveGrid');
    niBox.innerHTML = '';
    niList.forEach(function (niSt, niIdx) {
      var niCard = document.createElement('div');
      niCard.className = 'ni-livecard ni-anim-fade';
      niCard.innerHTML =
        '<div class="ni-livecard__cover" style="background:' + NI_GRADS[niSt.niC % NI_GRADS.length] + '">' +
          (niSt.niDay ? '<span class="ni-livecard__day">' + niSt.niDay + '</span>' : '') +
          '<span class="ni-livecard__city">' + niSt.niCity + '</span>' +
          '<span class="ni-livecard__cat">' + niSt.niTag + '</span>' +
          '<span class="ni-livecard__hot">' + niSt.niHot + '人</span>' +
          '<p class="ni-livecard__slog">' + niEscapeHtml(niSt.niCat === '颜值' ? '颜值爆表' : niSt.niCat === '唱歌' ? '在玩战国争霸' : '欢迎来到直播间') + '</p>' +
          '<p class="ni-livecard__name">' + niEscapeHtml(niSt.niName) + '</p>' +
        '</div>';
      niCard.addEventListener('click', function () {
        niToast('「' + niSt.niName + '」直播间为演示数据，暂不可进入');
      });
      niBox.appendChild(niCard);
    });
  }

  function niBindTabs() {
    // 顶栏 tab（推荐/视频/语音/歌）
    var niTop = document.querySelector('.ni-livetop');
    niTop.addEventListener('click', function (niEv) {
      var niT = niEv.target.closest('.ni-livetop__tab');
      if (!niT) return;
      niTop.querySelectorAll('.ni-livetop__tab').forEach(function (x) { x.classList.remove('ni-livetop__tab--on'); });
      niT.classList.add('ni-livetop__tab--on');
      niToast('「' + niT.getAttribute('data-ni-vtab') + '」频道（演示）');
    });
    // 二级 tab：切换时随机重排主播
    var niSub = document.getElementById('niLiveSub');
    niSub.addEventListener('click', function (niEv) {
      var niT = niEv.target.closest('.ni-livesubtabs__item');
      if (!niT) return;
      niSub.querySelectorAll('.ni-livesubtabs__item').forEach(function (x) { x.classList.remove('ni-livesubtabs__item--on'); });
      niT.classList.add('ni-livesubtabs__item--on');
      niRender(NI_STREAMERS.slice().sort(function () { return Math.random() - 0.5; }));
    });
    document.querySelector('.ni-livetoutiao').addEventListener('click', function () {
      niToast('才艺头条为演示入口');
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    niFillIcons();
    niRender(NI_STREAMERS);
    niBindTabs();
  });
})();
