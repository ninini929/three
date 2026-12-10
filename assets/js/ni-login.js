/**
 * 文件名: assets/js/ni-login.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-10
 * 说明: 登录页逻辑。Supabase Auth 邮箱+密码登录；实时表单校验；
 *       成功后 token 存 localStorage（ni_token/ni_user），同步 ni_profiles 后跳转：
 *       URL 带 ?ni_redirect=xxx.html 时回跳该页（后台守卫用，P0#3），否则跳首页。
 *       依赖: supabase.js / ni-config.js / ni-common.js
 */
(function () {
  'use strict';

  var NI_EMAIL_REG = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  var niForm = document.getElementById('niLoginForm');
  var niEmailEl = document.getElementById('niEmail');
  var niPasswordEl = document.getElementById('niPassword');
  var niEmailErr = document.getElementById('niEmailError');
  var niPasswordErr = document.getElementById('niPasswordError');
  var niBtn = document.getElementById('niSubmitBtn');
  var niTip = document.getElementById('niAuthTip');

  /* ---------- 行内错误 ---------- */
  function niSetError(niEl, niMsg) {
    niEl.textContent = niMsg || '';
  }

  /* ---------- 实时校验（blur 触发，input 时清错） ---------- */
  function niCheckEmail() {
    var niVal = niEmailEl.value.trim();
    if (!niVal) { niSetError(niEmailErr, '请输入邮箱'); return false; }
    if (!NI_EMAIL_REG.test(niVal)) { niSetError(niEmailErr, '邮箱格式不正确'); return false; }
    niSetError(niEmailErr, '');
    return true;
  }

  function niCheckPassword() {
    var niVal = niPasswordEl.value;
    if (!niVal) { niSetError(niPasswordErr, '请输入密码'); return false; }
    if (niVal.length < 6) { niSetError(niPasswordErr, '密码至少 6 位'); return false; }
    niSetError(niPasswordErr, '');
    return true;
  }

  niEmailEl.addEventListener('blur', niCheckEmail);
  niEmailEl.addEventListener('input', function () { niSetError(niEmailErr, ''); });
  niPasswordEl.addEventListener('blur', niCheckPassword);
  niPasswordEl.addEventListener('input', function () { niSetError(niPasswordErr, ''); });

  /* ---------- Auth 错误文案映射 ---------- */
  function niAuthErrorMsg(niError) {
    var niMsg = (niError && niError.message) || '';
    if (niMsg.indexOf('Invalid login credentials') > -1) return '邮箱或密码错误';
    if (niMsg.indexOf('Email not confirmed') > -1) return '该邮箱尚未完成验证，请先前往邮箱点击验证链接';
    if (niMsg.indexOf('Too many requests') > -1) return '尝试过于频繁，请稍后再试';
    if (niMsg.indexOf('Failed to fetch') > -1) return '网络异常，请检查网络后重试';
    return niMsg || '登录失败，请稍后再试';
  }

  /* ---------- 登录后跳转目标（P0#3）：仅允许站内 .html，防开放跳转 ---------- */
  var niRedirect = niQuery('ni_redirect') || '';
  function niGoAfterLogin() {
    location.href = /^[\w.-]+\.html$/.test(niRedirect) ? niRedirect : 'index.html';
  }

  /* ---------- 已登录用户：有回跳参数去目标页，否则回首页 ---------- */
  niRestoreAuth().then(function (niSession) {
    if (niSession) niGoAfterLogin();
  });

  /* ---------- 协议勾选 + 第三方登录演示（ref-06/08 版式配套） ---------- */
  var niAgree = document.getElementById('niAgree');
  var niWxBtn = document.getElementById('niWxBtn');
  var niQqBtn = document.getElementById('niQqBtn');
  if (niWxBtn) niWxBtn.addEventListener('click', function () { niToast('微信登录仅为演示，请使用邮箱登录'); });
  if (niQqBtn) niQqBtn.addEventListener('click', function () { niToast('QQ 登录仅为演示，请使用邮箱登录'); });

  /* ---------- 提交登录 ---------- */
  niForm.addEventListener('submit', function (niEvt) {
    niEvt.preventDefault();
    niTip.classList.remove('ni-auth-tip--show');

    if (niAgree && !niAgree.checked) {
      niToast('请先勾选同意《用户协议》和《隐私政策》', 'error');
      return;
    }

    var niOkEmail = niCheckEmail();
    var niOkPwd = niCheckPassword();
    if (!niOkEmail || !niOkPwd) return;   // 验收点1: 空提交不发请求

    niBtn.disabled = true;
    niBtn.textContent = '登录中…';

    window.NI_SB.auth
      .signInWithPassword({
        email: niEmailEl.value.trim(),
        password: niPasswordEl.value
      })
      .then(function (niRes) {
        if (niRes.error) {
          niToast(niAuthErrorMsg(niRes.error), 'error');
          niBtn.disabled = false;
          niBtn.textContent = '登 录';
          return;
        }
        var niSession = niRes.data.session;
        // 验收点3: token 持久化到 localStorage
        niSetAuth(niSession.access_token, {
          id: niSession.user.id,
          email: niSession.user.email,
          nickname: (niSession.user.email || '').split('@')[0]
        });
        // 同步 ni_profiles（失败不阻断登录）
        niSyncProfile(niSession.user).then(function () {
          niToast('登录成功');
          setTimeout(niGoAfterLogin, 500);
        });
      })
      .catch(function () {
        niToast('网络异常，请稍后再试', 'error');
        niBtn.disabled = false;
        niBtn.textContent = '登 录';
      });
  });
})();
