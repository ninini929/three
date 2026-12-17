/**
 * 文件名: assets/js/ni-vip.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-08
 * 说明: 会员页逻辑（T16）。读取登录昵称填充会员卡；权益 tab 切换换促销卡组；
 *       促销卡为 CSS 渐变自绘（豪华VIP/周年庆/买1得10/新游联动）。
 */
(function () {
  'use strict';

  function niFillIcons() {
    var niCrown = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 8l4 3 5-6 5 6 4-3v9H3z"/></svg>';
    var niEl = document.getElementById('niVipCrown');
    if (niEl) niEl.innerHTML = niCrown;
    var niEl2 = document.getElementById('niVipCrown2');
    if (niEl2) niEl2.innerHTML = niCrown;
  }

  /* ---------- 促销卡数据（CSS 渐变自绘） ---------- */
  var NI_PROMOS = [
    { niTitle: '豪华VIP惊喜价', niBig: '低至1折起', niSkin: 'gold', niSub: '酷狗音乐VIP' },
    { niTitle: '会员11周年', niBig: '送500元券包', niSkin: 'orange', niSub: '每天2毛钱，外卖打车奶茶全包!' },
    { niTitle: '开会员 买1得10', niBig: '送无门槛外卖红包', niSkin: 'yellow', niSub: '打车券·奶茶券·外卖券' },
    { niTitle: '金铲铲之战', niBig: '新契合现已上线', niSkin: 'purple', niSub: '12月3日起，赛季更新区已开服' }
  ];
  var NI_PROMOS2 = [
    { niTitle: '听书会员惊喜特惠', niBig: '限时 5 折', niSkin: 'blue', niSub: '海量小说/相声免费畅听' },
    { niTitle: '学生认证', niBig: '半价开会员', niSkin: 'green', niSub: '在校学生专享优惠' },
    { niTitle: '连续包月', niBig: '首月 6 元', niSkin: 'gold', niSub: '自动续费可随时取消' },
    { niTitle: '赠送好友会员', niBig: 'TA 也能享全曲', niSkin: 'orange', niSub: '传递好音乐' }
  ];

  function niRenderPromos(niList) {
    var niBox = document.getElementById('niVipGrid');
    niBox.innerHTML = '';
    niList.forEach(function (niP) {
      var niCard = document.createElement('div');
      niCard.className = 'ni-vipromo ni-vipromo--' + niP.niSkin + ' ni-anim-fade';
      niCard.innerHTML =
        '<p class="ni-vipromo__brand">' + niEscapeHtml(niP.niSub) + '</p>' +
        '<p class="ni-vipromo__title">' + niEscapeHtml(niP.niTitle) + '</p>' +
        '<p class="ni-vipromo__big">' + niEscapeHtml(niP.niBig) + '</p>' +
        '<span class="ni-vipromo__pill">立即查看 ›</span>';
      niCard.addEventListener('click', function () {
        niToast('「' + niP.niTitle + '」为演示活动');
      });
      niBox.appendChild(niCard);
    });
  }

  function niBind() {
    // 权益 tab 切换
    var niTabs = document.getElementById('niVipTabs');
    niTabs.addEventListener('click', function (niEv) {
      var niT = niEv.target.closest('.ni-viptabs__item');
      if (!niT) return;
      niTabs.querySelectorAll('.ni-viptabs__item').forEach(function (x) { x.classList.remove('ni-viptabs__item--on'); });
      niT.classList.add('ni-viptabs__item--on');
      var niIdx = Array.prototype.indexOf.call(niT.parentNode.children, niT);
      niRenderPromos(niIdx % 2 === 0 ? NI_PROMOS2 : NI_PROMOS);
    });
    // 开通按钮
    document.getElementById('niVipBuy').addEventListener('click', function () {
      niToast('演示环境：暂不支持真实支付');
    });
    // 昵称
    var niUser = niGetUser();
    if (niUser && niUser.nickname) document.getElementById('niVipName').textContent = niUser.nickname;
  }

  document.addEventListener('DOMContentLoaded', function () {
    niFillIcons();
    niRenderPromos(NI_PROMOS);
    niBind();
  });
})();
