/**
 * 文件名: assets/js/ni-welfare.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-08
 * 说明: 福利页逻辑（T16）。填充图标 + 渲染每日任务列表（演示数据，
 *       点「去完成」给轻提示反馈；听歌赚金币卡跳 index）。
 */
(function () {
  'use strict';

  function niFillIcons() {
    var niIcons = {
      niTopMenu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
      niWlCoin: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="9"/><path d="M9 13.5h6M9 15.5h6M8.5 7.5L12 12.5M15.5 7.5L12 12.5M12 12.5V17" stroke="#ffffff" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>',
      niWlCrown: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 8l4 3 5-6 5 6 4-3v9H3z"/></svg>',
      niWlNote: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>'
    };
    Object.keys(niIcons).forEach(function (niId) {
      var niEl = document.getElementById(niId);
      if (niEl) niEl.innerHTML = niIcons[niId];
    });
  }

  /* ---------- 每日任务列表 ---------- */
  var NI_TASKS = [
    { niTitle: '浏览福利推荐官 15 秒', niReward: '+100金币', niDone: false },
    { niTitle: '分享一首歌给好友', niReward: '+200金币', niDone: false },
    { niTitle: '收听一本听书章节', niReward: '+150金币', niDone: false },
    { niTitle: '开通/续费会员', niReward: '+3000金币', niDone: false }
  ];

  function niRenderTasks() {
    var niBox = document.getElementById('niTaskList');
    niBox.innerHTML = '';
    NI_TASKS.forEach(function (niTask, niIdx) {
      var niRow = document.createElement('div');
      niRow.className = 'ni-taskrow';
      niRow.innerHTML =
        '<div class="ni-taskrow__gift">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="4" y="9" width="16" height="12" rx="2"/><path d="M4 9h16M12 9v12M8 9V6a2 2 0 0 1 4 0M16 9V6a2 2 0 0 0-4 0"/></svg>' +
        '</div>' +
        '<div class="ni-taskrow__text">' +
          '<p class="ni-taskrow__title">' + niEscapeHtml(niTask.niTitle) + '</p>' +
          '<p class="ni-taskrow__reward">' + niEscapeHtml(niTask.niReward) + '</p>' +
        '</div>' +
        '<button class="ni-taskrow__btn">' + (niTask.niDone ? '已完成' : '去完成') + '</button>';
      niRow.querySelector('.ni-taskrow__btn').addEventListener('click', function () {
        if (NI_TASKS[niIdx].niDone) { niToast('明天再来吧'); return; }
        NI_TASKS[niIdx].niDone = true;
        this.textContent = '已完成';
        this.classList.add('ni-taskrow__btn--done');
        niToast('任务完成 ' + niTask.niReward);
      });
      niBox.appendChild(niRow);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    niFillIcons();
    niRenderTasks();
    document.getElementById('niWlEarn').addEventListener('click', function () {
      location.href = 'shuage.html';
    });
  });
})();
