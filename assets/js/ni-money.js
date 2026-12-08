/**
 * 文件名: assets/js/ni-money.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-08
 * 说明: 赚钱页逻辑（T16）。7 天签到日历渲染 + 「立即签到」写 localStorage
 *       （key: ni_sign_state，记录 yyyy-mm-dd 列表与累计金币，跨天校验连续性）；
 *       金币数联动顶部显示；兑好礼 tab 渲染奖品卡。
 */
(function () {
  'use strict';

  var NI_SIGN_KEY = 'ni_sign_state';
  var NI_REWARDS = [
    { niDay: '今天', niCoins: '100金币', niBig: false },
    { niDay: '2天', niCoins: '120金币', niBig: false },
    { niDay: '3天', niCoins: '150金币', niBig: false },
    { niDay: '4天', niCoins: '200金币', niBig: false },
    { niDay: '5天', niCoins: '250金币', niBig: false },
    { niDay: '6天', niCoins: '300金币', niBig: false },
    { niDay: '7天', niCoins: '大额金币', niBig: true }
  ];
  var NI_GIFTS = [
    { niNum: '0.1元', niName: '0.1元红包', niSkin: 'red' },
    { niNum: '当天', niName: '豪V当天卡', niSkin: 'gold' },
    { niNum: '0.3元', niName: '0.3元提现券', niSkin: 'green' }
  ];

  function niFillIcons() {
    var niIcons = {
      niMoneyHelp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1.9-1.1 1.8M12 16.5v.3"/></svg>',
      niMoneyMenu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
      niCoinIcon: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="9"/><path d="M9 13.5h6M9 15.5h6M8.5 7.5L12 12.5M15.5 7.5L12 12.5M12 12.5V17" stroke="#ef7a1e" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>',
      niTaskGift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="4" y="9" width="16" height="12" rx="2"/><path d="M4 9h16M12 9v12M8 9V6a2 2 0 0 1 4 0M16 9V6a2 2 0 0 0-4 0"/></svg>'
    };
    Object.keys(niIcons).forEach(function (niId) {
      var niEl = document.getElementById(niId);
      if (niEl) niEl.innerHTML = niIcons[niId];
    });
  }

  /* ---------- 签到状态（本地持久化） ---------- */
  function niGetState() {
    try {
      return JSON.parse(localStorage.getItem(NI_SIGN_KEY)) || { niDates: [], niCoins: 0 };
    } catch (e) { return { niDates: [], niCoins: 0 }; }
  }
  function niSaveState(niState) {
    localStorage.setItem(NI_SIGN_KEY, JSON.stringify(niState));
  }
  function niTodayStr() {
    var niD = new Date();
    return niD.getFullYear() + '-' + (niD.getMonth() + 1) + '-' + niD.getDate();
  }

  /* ---------- 渲染签到日历 ---------- */
  function niRenderSign() {
    var niState = niGetState();
    var niRow = document.getElementById('niSignRow');
    niRow.innerHTML = '';
    NI_REWARDS.forEach(function (niR, niIdx) {
      var niDone = niIdx < niState.niDates.length;
      var niCell = document.createElement('div');
      niCell.className = 'ni-signcell' + (niDone ? ' ni-signcell--done' : '') + (niR.niBig ? ' ni-signcell--big' : '');
      niCell.innerHTML =
        '<span class="ni-signcell__coins">' + niR.niCoins + '</span>' +
        '<span class="ni-signcell__coin"><i></i></span>' +
        '<span class="ni-signcell__day">' + (niDone ? '已签' : niR.niDay) + '</span>';
      niRow.appendChild(niCell);
    });
    document.getElementById('niSignDays').textContent = niState.niDates.length;
    document.getElementById('niCoinNum').textContent = niState.niCoins;
    document.getElementById('niCashNum').textContent = (niState.niCoins / 10000).toFixed(2);

    // 按钮状态
    var niBtn = document.getElementById('niSignBtn');
    var niToday = niTodayStr();
    if (niState.niDates.indexOf(niToday) > -1) {
      niBtn.textContent = '今日已签到';
      niBtn.classList.add('ni-signbtn--done');
    } else {
      niBtn.textContent = '立即签到';
      niBtn.classList.remove('ni-signbtn--done');
    }
  }

  /* ---------- 签到 ---------- */
  function niDoSign() {
    var niState = niGetState();
    var niToday = niTodayStr();
    if (niState.niDates.indexOf(niToday) > -1) { niToast('今天已经签到过啦'); return; }
    // 连续性校验：若昨天没签，重新从第 1 天计
    var niYesterday = new Date();
    niYesterday.setDate(niYesterday.getDate() - 1);
    var niYStr = niYesterday.getFullYear() + '-' + (niYesterday.getMonth() + 1) + '-' + niYesterday.getDate();
    if (niState.niDates.length && niState.niDates[niState.niDates.length - 1] !== niYStr) {
      niState.niDates = [];
    }
    niState.niDates.push(niToday);
    var niGain = niState.niDates.length >= 7 ? 500 : 100 + niState.niDates.length * 20;
    niState.niCoins += niGain;
    niSaveState(niState);
    niRenderSign();
    niToast('签到成功 +' + niGain + '金币');
  }

  /* ---------- 奖品卡 + tab ---------- */
  function niRenderGifts() {
    var niRow = document.getElementById('niGiftRow');
    niRow.innerHTML = '';
    NI_GIFTS.forEach(function (niG) {
      var niCard = document.createElement('div');
      niCard.className = 'ni-giftcard ni-giftcard--' + niG.niSkin;
      niCard.innerHTML =
        '<span class="ni-giftcard__num">' + niG.niNum + '</span>' +
        '<p class="ni-giftcard__name">' + niG.niName + '</p>';
      niCard.addEventListener('click', function () {
        niToast('「' + niG.niName + '」为演示奖品');
      });
      niRow.appendChild(niCard);
    });
  }

  function niBind() {
    document.getElementById('niSignBtn').addEventListener('click', niDoSign);
    var niTabs = document.querySelector('.ni-moneytabs');
    niTabs.addEventListener('click', function (niEv) {
      var niT = niEv.target.closest('.ni-moneytabs__item');
      if (!niT) return;
      niTabs.querySelectorAll('.ni-moneytabs__item').forEach(function (x) { x.classList.remove('ni-moneytabs__item--on'); });
      niT.classList.add('ni-moneytabs__item--on');
      if (niT.getAttribute('data-ni-mtab') === 'gift') {
        niToast('兑好礼：红包/豪V/提现券（演示）');
      }
    });
    document.getElementById('niTaskBox').addEventListener('click', function () {
      niToast('浏览 15 秒后可开宝箱（演示）');
    });
    document.getElementById('niMoneyHelp').addEventListener('click', function () { niToast('金币说明：签到/任务赚金币，兑换好礼'); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    niFillIcons();
    niRenderSign();
    niRenderGifts();
    niBind();
  });
})();
