/**
 * 文件名: assets/js/ni-purchased.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-08
 * 说明: 已购页逻辑（T16）。空状态 + tab 切换演示反馈。
 */
(function () {
  'use strict';

  document.getElementById('niBoughtIcon').innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><rect x="4" y="7" width="16" height="13" rx="2"/><path d="M8 7V5a4 4 0 0 1 8 0v2"/><path d="M9 13l2 2 4-4"/></svg>';

  document.querySelector('.ni-cloudtabs').addEventListener('click', function (niEv) {
    var niT = niEv.target.closest('.ni-cloudtabs__item');
    if (!niT) return;
    this.querySelectorAll('.ni-cloudtabs__item').forEach(function (x) { x.classList.remove('ni-cloudtabs__item--on'); });
    niT.classList.add('ni-cloudtabs__item--on');
  });
})();
