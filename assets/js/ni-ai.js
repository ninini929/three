/**
 * 文件名: assets/js/ni-ai.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-08
 * 说明: AI 助手页逻辑（T9R）。登录守卫；调用 ni-ai Edge Function（统一响应
 *       {code,message,data}）：ni_action=chat 聊天/搜歌（推荐歌卡跳详情），
 *       ni_action=report 听歌报告（真实统计）。加载态 typing 动画。
 *       依赖: supabase.js / ni-config.js / ni-common.js
 */
(function () {
  'use strict';

  var NI_FN_URL = window.NI_SUPABASE_URL + '/functions/v1/ni-ai';
  var niChatEl = document.getElementById('niChat');
  var niInputEl = document.getElementById('niInput');
  var niSendBtn = document.getElementById('niSendBtn');
  var niQuickEl = document.getElementById('niQuick');
  var niToken = null;
  var niBusy = false;

  var NI_QUICK_WORDS = ['来点轻音乐', '学习专注', '运动健身', '晚安哄睡', '听歌报告'];

  /* ---------- 初始化：登录守卫 ---------- */
  niRestoreAuth().then(function (niSession) {
    if (!niSession || !niSession.access_token) { niRequireLogin(); return; }
    niToken = niSession.access_token;
    niWelcome();
  });

  /* ---------- 欢迎语 + 快捷词 ---------- */
  function niWelcome() {
    niAddBubble('ai', '你好，我是酷狗AI助手「小酷」🎵 可以让我推荐音乐，或点「听歌报告」看看你的听歌故事～', null);
    niQuickEl.innerHTML = NI_QUICK_WORDS.map(function (niW) {
      return '<button class="ni-hots__chip" data-ni-w="' + niW + '">' + niW + '</button>';
    }).join('');
    niQuickEl.querySelectorAll('.ni-hots__chip').forEach(function (niChip) {
      niChip.addEventListener('click', function () {
        var niW = this.getAttribute('data-ni-w');
        if (niW === '听歌报告') { niCall('report', ''); return; }
        niInputEl.value = niW;
        niCall('chat', niW);
      });
    });
  }

  /* ---------- 气泡渲染 ---------- */
  function niAddBubble(niRole, niText, niSongs) {
    var niWrap = document.createElement('div');
    niWrap.className = 'ni-ai-row ni-ai-row--' + niRole;
    var niBubble = document.createElement('div');
    niBubble.className = 'ni-ai-bubble' + (niRole === 'user' ? ' ni-ai-bubble--user' : '');
    niBubble.textContent = niText;
    niWrap.appendChild(niBubble);
    if (niSongs && niSongs.length) {
      var niSongsEl = document.createElement('div');
      niSongsEl.className = 'ni-ai-songs';
      niSongs.forEach(function (niS) {
        var niCard = document.createElement('a');
        niCard.className = 'ni-ai-song';
        niCard.href = 'song-detail.html?id=' + niS.ni_id;
        niCard.innerHTML =
          '<span class="ni-ai-song__play"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5l11 6.5-11 6.5z"/></svg></span>' +
          '<span class="ni-ai-song__name">' + niEscapeHtml(niS.ni_title) + '</span>' +
          '<span class="ni-ai-song__singer">' + niEscapeHtml(niS.ni_singer) + '</span>';
        niSongsEl.appendChild(niCard);
      });
      niWrap.appendChild(niSongsEl);
    }
    niChatEl.appendChild(niWrap);
    niScrollBottom();
    return niWrap;
  }

  /** 打字中占位 */
  function niAddTyping() {
    var niWrap = document.createElement('div');
    niWrap.className = 'ni-ai-row ni-ai-row--ai';
    niWrap.innerHTML = '<div class="ni-ai-bubble ni-ai-typing"><span></span><span></span><span></span></div>';
    niChatEl.appendChild(niWrap);
    niScrollBottom();
    return niWrap;
  }

  function niScrollBottom() {
    niChatEl.scrollTop = niChatEl.scrollHeight;
  }

  /* ---------- 调用 Edge Function ---------- */
  function niCall(niAction, niPrompt) {
    if (niBusy) return;
    if (niAction === 'chat' && !niPrompt.trim()) { niToast('先说点什么吧'); return; }
    niBusy = true;
    niSendBtn.disabled = true;
    if (niAction === 'chat') niAddBubble('user', niPrompt, null);
    var niTyping = niAddTyping();

    fetch(NI_FN_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + niToken,
        'apikey': window.NI_SUPABASE_ANON_KEY
      },
      body: JSON.stringify({ ni_action: niAction, ni_prompt: niPrompt })
    }).then(function (niRes) {
      return niRes.json().then(function (niJ) { return { niStatus: niRes.status, niJ: niJ }; });
    }).then(function (niR) {
      niTyping.remove();
      if (niR.niStatus === 401 || niR.niJ.code === 401) {
        niToast('登录已过期，请重新登录', 'error');
        niClearAuth();
        setTimeout(function () { location.href = 'login.html'; }, 600);
        return;
      }
      if (niR.niJ.code !== 0 || !niR.niJ.data) {
        niAddBubble('ai', 'AI 服务开小差了：' + (niR.niJ.message || '未知错误'), null);
        return;
      }
      if (niAction === 'report') {
        var niStats = niR.niJ.data.stats || {};
        // 评审修复#4：截断时提示统计基于最近500条日志（评审问题#4）
        var niTrunc = niR.niJ.data.ni_truncated ? '\n（日志较多，统计基于最近 500 条）' : '';
        niAddBubble('ai', '📊 你的听歌报告\n播放 ' + niStats.ni_play_count + ' 次 · 累计 ' +
          niStats.ni_total_hours + ' 小时 ' + niStats.ni_total_minutes % 60 + ' 分钟\n最爱歌手：' +
          niStats.ni_top_singer + niTrunc, null);
        niAddBubble('ai', niR.niJ.data.reply, null);
      } else {
        niAddBubble('ai', niR.niJ.data.reply, niR.niJ.data.songs);
      }
    }).catch(function (niErr) {
      niTyping.remove();
      niAddBubble('ai', '网络异常：' + niErr.message, null);
    }).then(function () {
      niBusy = false;
      niSendBtn.disabled = false;
    });
  }

  /* ---------- 事件 ---------- */
  niSendBtn.addEventListener('click', function () {
    var niPrompt = niInputEl.value.trim();
    niInputEl.value = '';
    niCall('chat', niPrompt);
  });
  niInputEl.addEventListener('keydown', function (niEvt) {
    if (niEvt.key === 'Enter') {
      niEvt.preventDefault();
      niSendBtn.click();
    }
  });
})();
