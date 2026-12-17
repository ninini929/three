/**
 * 文件名: assets/js/ni-local.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-08
 * 说明: 本地/云盘页逻辑（T16）。空状态 + 扫描/上传按钮演示反馈 + tab 切换。
 */
(function () {
  'use strict';

  document.getElementById('niCloudIcon').innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 18a5 5 0 0 1-.6-9.97A6.5 6.5 0 0 1 19.4 9.6 4.5 4.5 0 0 1 18 18z"/><path d="M12 11v6M9.5 14L12 11.5 14.5 14"/></svg>';

  document.querySelector('.ni-cloudtabs').addEventListener('click', function (niEv) {
    var niT = niEv.target.closest('.ni-cloudtabs__item');
    if (!niT) return;
    this.querySelectorAll('.ni-cloudtabs__item').forEach(function (x) { x.classList.remove('ni-cloudtabs__item--on'); });
    niT.classList.add('ni-cloudtabs__item--on');
  });
  document.getElementById('niCloudScan').addEventListener('click', function () {
    niToast('演示环境：无本地文件可扫描');
  });
  document.getElementById('niCloudUpload').addEventListener('click', function () {
    niToast('演示环境：云盘上传未开放');
  });
})();
