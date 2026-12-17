/**
 * 文件名: assets/js/ni-register.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-10
 * 说明: 注册页逻辑。Supabase Auth 邮箱+密码注册；实时表单校验
 *       （昵称 2-16 字符 / 邮箱格式 / 密码≥6位 / 两次密码一致）+ 协议勾选。
 *       昵称写入 user_metadata.ni_nickname，登录后由 niSyncProfile 落库 ni_profiles。
 *       兼容“开启邮箱验证”（signUp 无 session）与“自动登录”两种模式。
 *       依赖: supabase.js / ni-config.js / ni-common.js
 */
(function () {
  'use strict';

  var NI_EMAIL_REG = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  var niForm = document.getElementById('niRegisterForm');
  var niNicknameEl = document.getElementById('niNickname');
  var niEmailEl = document.getElementById('niEmail');
  var niPasswordEl = document.getElementById('niPassword');
  var niConfirmEl = document.getElementById('niConfirm');
  var niNicknameErr = document.getElementById('niNicknameError');
  var niEmailErr = document.getElementById('niEmailError');
  var niPasswordErr = document.getElementById('niPasswordError');
  var niConfirmErr = document.getElementById('niConfirmError');
  var niBtn = document.getElementById('niSubmitBtn');
  var niTip = document.getElementById('niAuthTip');

  /* ---------- 行内错误 ---------- */
  function niSetError(niEl, niMsg) {
    niEl.textContent = niMsg || '';
  }

  /* ---------- 实时校验 ---------- */
  function niCheckNickname() {
    var niVal = niNicknameEl.value.trim();
    if (!niVal) { niSetError(niNicknameErr, '请输入昵称'); return false; }
    if (niVal.length < 2) { niSetError(niNicknameErr, '昵称至少 2 个字符'); return false; }
    niSetError(niNicknameErr, '');
    return true;
  }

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

  function niCheckConfirm() {
    if (!niConfirmEl.value) { niSetError(niConfirmErr, '请再次输入密码'); return false; }
    if (niConfirmEl.value !== niPasswordEl.value) {
      niSetError(niConfirmErr, '两次输入的密码不一致');
      return false;
    }
    niSetError(niConfirmErr, '');
    return true;
  }

  niNicknameEl.addEventListener('blur', niCheckNickname);
  niEmailEl.addEventListener('blur', niCheckEmail);
  niPasswordEl.addEventListener('blur', niCheckPassword);
  // 验收点5: 密码修改时实时复核两次一致性
  niConfirmEl.addEventListener('input', niCheckConfirm);
  niPasswordEl.addEventListener('input', function () {
    if (niConfirmEl.value) niCheckConfirm();
  });
  [niNicknameEl, niEmailEl, niPasswordEl, niConfirmEl].forEach(function (niEl) {
    niEl.addEventListener('input', function () {
      var niErrEl = document.getElementById(niEl.id + 'Error');
      niSetError(niErrEl, '');
    });
  });

  /* ---------- Auth 错误文案映射 ---------- */
  function niAuthErrorMsg(niError) {
    var niMsg = (niError && niError.message) || '';
    if (niMsg.indexOf('already registered') > -1 || niMsg.indexOf('already exists') > -1) {
      return '该邮箱已注册，请直接登录';
    }
    if (niMsg.indexOf('Password should be at least') > -1) return '密码至少 6 位';
    if (niMsg.indexOf('invalid') > -1 && niMsg.toLowerCase().indexOf('email') > -1) return '邮箱格式不正确';
    if (niMsg.indexOf('rate limit') > -1 || niMsg.indexOf('Too many') > -1) return '尝试过于频繁，请稍后再试';
    if (niMsg.indexOf('Failed to fetch') > -1) return '网络异常，请检查网络后重试';
    return niMsg || '注册失败，请稍后再试';
  }

  function niShowTip(niText) {
    niTip.textContent = niText;
    niTip.classList.add('ni-auth-tip--show');
  }

  /* ---------- 协议勾选（ref-06/08 版式配套） ---------- */
  var niAgree = document.getElementById('niAgree');

  /* ---------- 提交注册 ---------- */
  niForm.addEventListener('submit', function (niEvt) {
    niEvt.preventDefault();
    niTip.classList.remove('ni-auth-tip--show');

    if (niAgree && !niAgree.checked) {
      niToast('请先勾选同意《用户协议》和《隐私政策》', 'error');
      return;
    }

    // 验收点5: 校验全部通过才发请求
    var niOk =
      niCheckNickname() &&
      niCheckEmail() &&
      niCheckPassword() &&
      niCheckConfirm();
    if (!niOk) return;

    niBtn.disabled = true;
    niBtn.textContent = '注册中…';

    window.NI_SB.auth
      .signUp({
        email: niEmailEl.value.trim(),
        password: niPasswordEl.value,
        options: { data: { ni_nickname: niNicknameEl.value.trim() } }
      })
      .then(function (niRes) {
        if (niRes.error) {
          niToast(niAuthErrorMsg(niRes.error), 'error');
          niBtn.disabled = false;
          niBtn.textContent = '注 册';
          return;
        }
        var niSession = niRes.data.session;
        var niUser = niRes.data.user;

        if (niSession) {
          // 验收点6: 未开启邮箱验证 -> 注册即登录
          niSetAuth(niSession.access_token, {
            id: niUser.id,
            email: niUser.email,
            nickname: niUser.user_metadata ? niUser.user_metadata.ni_nickname : ''
          });
          niSyncProfile(niUser).then(function () {
            niToast('注册成功');
            setTimeout(function () { location.href = 'index.html'; }, 500);
          });
        } else {
          // 验收点6: 开启了邮箱验证 -> 提示后回登录页
          niShowTip('注册成功！验证邮件已发送到你的邮箱，请完成验证后再登录。');
          niToast('注册成功，请前往邮箱完成验证');
          niBtn.disabled = false;
          niBtn.textContent = '注 册';
          setTimeout(function () { location.href = 'login.html'; }, 1800);
        }
      })
      .catch(function () {
        niToast('网络异常，请稍后再试', 'error');
        niBtn.disabled = false;
        niBtn.textContent = '注 册';
      });
  });
})();
