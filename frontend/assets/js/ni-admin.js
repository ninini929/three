/**
 * 文件名: assets/js/ni-admin.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-10
 * 说明: 管理后台页逻辑（T11）。登录守卫（未登录跳 login.html?ni_redirect=admin.html，
 *       登录成功后回跳后台；401 踢登录）+ 管理员判定（403 显示友好提示与返回按钮）；
 *       stats 卡片与本地 ECharts（分类饼图/近7日折线）；三实体（歌曲/歌手/歌单）
 *       分页列表 + 防抖搜索 + 弹窗表单新增/编辑 + 删除确认；全部走 ni-admin
 *       Edge Function（统一响应 {code,message,data}）。
 *       依赖: supabase.js / echarts.min.js / ni-config.js / ni-common.js
 */
(function () {
  'use strict';

  var NI_FN_URL = window.NI_SUPABASE_URL + '/functions/v1/ni-admin';
  var niToken = null;
  var niEntity = 'songs';
  var niPage = 1;
  var niKw = '';
  var niTotal = 0;
  var NI_PAGE_SIZE = 10;

  var niGuardEl = document.getElementById('niGuard');
  var niBodyEl = document.getElementById('niAdminBody');
  var niListEl = document.getElementById('niList');
  var niPagerEl = document.getElementById('niPager');
  var niKwEl = document.getElementById('niKwInput');
  var niModalEl = document.getElementById('niModalMask');
  var niFormTitleEl = document.getElementById('niFormTitle');
  var niFormBodyEl = document.getElementById('niFormBody');
  var niEditingRow = null; // null=新增，否则为编辑目标行

  /* ---------- Edge Function 调用 ---------- */
  function niCallAdmin(niAction, niEntityArg, niParams) {
    return fetch(NI_FN_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + niToken,
        'apikey': window.NI_SUPABASE_ANON_KEY
      },
      body: JSON.stringify({ ni_action: niAction, ni_entity: niEntityArg, ni_params: niParams || {} })
    }).then(function (niRes) {
      return niRes.json().then(function (niJ) { return { niStatus: niRes.status, niJ: niJ }; });
    });
  }

  /* ---------- 初始化：登录守卫（P0#3：未登录带回跳参数去登录页） ---------- */
  niRestoreAuth().then(function (niSession) {
    if (!niSession || !niSession.access_token) {
      niToast('请先登录管理员账号', 'error');
      setTimeout(function () { location.href = 'login.html?ni_redirect=admin.html'; }, 600);
      return;
    }
    niToken = niSession.access_token;
    niCallAdmin('stats').then(function (niR) {
      if (niR.niStatus === 401 || niR.niJ.code === 401) {
        niClearAuth();
        niToast('登录已过期，请重新登录', 'error');
        setTimeout(function () { location.href = 'login.html'; }, 600);
        return;
      }
      if (niR.niJ.code === 403) {
        // P0#3：普通账号进入后台的友好提示（不白屏），提供返回按钮
        niGuardEl.innerHTML =
          '<p style="font-size:15px;font-weight:700;margin-top:6px;">当前账号不是管理员</p>' +
          '<p style="margin-top:8px;">请使用管理员账号登录后再访问后台管理</p>' +
          '<div style="margin-top:16px;">' +
            '<a class="ni-btn ni-btn--ghost" style="display:inline-block;padding:9px 22px;" href="login.html?ni_redirect=admin.html">返回登录</a>' +
            '<a class="ni-btn ni-btn--ghost" style="display:inline-block;padding:9px 22px;margin-left:10px;" href="index.html">回首页</a>' +
          '</div>';
        niGuardEl.classList.remove('ni-hidden');
        return;
      }
      niGuardEl.classList.add('ni-hidden');
      niBodyEl.classList.remove('ni-hidden');
      niRenderStats(niR.niJ.data);
      niRenderCharts(niR.niJ.data);
      niLoadList();
    }).catch(function (niErr) {
      niGuardEl.textContent = '网络异常：' + niErr.message;
      niGuardEl.classList.remove('ni-hidden');
    });
  });

  /* ---------- 退出登录 ---------- */
  document.getElementById('niLogoutBtn').addEventListener('click', function () {
    window.NI_SB.auth.signOut().then(function () {
      niClearAuth();
      niToast('已退出登录');
      setTimeout(function () { location.href = 'login.html'; }, 500);
    });
  });

  /* ---------- stats 卡片 ---------- */
  function niRenderStats(niStats) {
    var niT = niStats.ni_totals;
    var niCards = [
      ['歌曲', niT.ni_songs], ['歌手', niT.ni_singers], ['歌单', niT.ni_playlists],
      ['用户', niT.ni_users], ['收藏', niT.ni_favorites], ['播放', niT.ni_play_logs]
    ];
    document.getElementById('niStats').innerHTML = niCards.map(function (niC) {
      return '<div class="ni-admstat"><strong>' + niC[1] + '</strong><span>' + niC[0] + '</span></div>';
    }).join('');
  }

  /* ---------- ECharts（本地库） ---------- */
  function niRenderCharts(niStats) {
    var niCatChart = echarts.init(document.getElementById('niChartCat'));
    niCatChart.setOption({
      title: { text: '歌曲分类分布', left: 'center', textStyle: { fontSize: 13, color: '#2b3445' } },
      tooltip: { trigger: 'item' },
      series: [{
        type: 'pie', radius: ['26%', '48%'], center: ['50%', '56%'],
        avoidLabelOverlap: true,
        label: { fontSize: 11, color: '#2b3445' },
        labelLine: { length: 12, length2: 8 },
        data: niStats.ni_category_dist.map(function (niC) {
          return { name: niC.ni_category, value: niC.ni_count };
        })
      }]
    });

    var niDailyChart = echarts.init(document.getElementById('niChartDaily'));
    niDailyChart.setOption({
      title: { text: '近 7 日播放趋势', left: 'center', textStyle: { fontSize: 13, color: '#2b3445' } },
      tooltip: { trigger: 'axis' },
      grid: { left: 36, right: 16, top: 42, bottom: 24 },
      xAxis: { type: 'category', data: niStats.ni_daily_plays.map(function (niD) { return niD.ni_date.slice(5); }) },
      yAxis: { type: 'value', minInterval: 1 },
      series: [{
        type: 'line', smooth: true, data: niStats.ni_daily_plays.map(function (niD) { return niD.ni_count; }),
        itemStyle: { color: '#3b8fe3' }, areaStyle: { opacity: 0.12 }
      }]
    });

    // 评审修复#4：趋势基于最近2000条日志，超量时在图表下提示（评审问题#4）
    if (niStats.ni_trend_truncated) {
      var niNote = document.createElement('p');
      niNote.className = 'ni-admnote';
      niNote.textContent = '※ 日志较多，趋势统计基于最近 2000 条日志';
      document.getElementById('niChartDaily').parentNode.insertBefore(niNote, document.getElementById('niChartDaily').nextSibling);
    }
  }

  /* ---------- tabs 切换 ---------- */
  document.getElementById('niTabs').addEventListener('click', function (niEvt) {
    var niBtn = niEvt.target.closest('button');
    if (!niBtn || niBtn.classList.contains('ni-admtabs__on')) return;
    this.querySelectorAll('button').forEach(function (niB) { niB.classList.remove('ni-admtabs__on'); });
    niBtn.classList.add('ni-admtabs__on');
    niEntity = niBtn.getAttribute('data-ni-entity');
    niPage = 1;
    niKwEl.value = '';
    niKw = '';
    niLoadList();
  });

  /* ---------- 防抖搜索 ---------- */
  niKwEl.addEventListener('input', niDebounce(function () {
    niKw = this.value.trim();
    niPage = 1;
    niLoadList();
  }, 300));

  /* ---------- 列表 ---------- */
  function niRowTitle(niRow) {
    if (niEntity === 'songs') return niRow.ni_title;
    if (niEntity === 'singers') return niRow.ni_name;
    return niRow.ni_title;
  }
  function niRowSub(niRow) {
    if (niEntity === 'songs') return niRow.ni_album + ' · ' + niRow.ni_category + ' · ' + niRow.ni_duration + 's · 播放' + niRow.ni_play_count;
    if (niEntity === 'singers') return niRow.ni_region + ' · ' + (niRow.ni_intro || '');
    return niRow.ni_category + ' · ' + (niRow.ni_description || '');
  }
  function niRowImg(niRow) {
    return niRow.ni_cover || niRow.ni_avatar || '';
  }

  function niLoadList() {
    niListEl.innerHTML = '<div class="ni-empty">加载中…</div>';
    niCallAdmin('list', niEntity, { page: niPage, page_size: NI_PAGE_SIZE, kw: niKw })
      .then(function (niR) {
        if (niR.niJ.code !== 0) {
          niListEl.innerHTML = '<div class="ni-empty">加载失败：' + niEscapeHtml(niR.niJ.message || '') + '</div>';
          return;
        }
        niTotal = niR.niJ.data.total;
        var niRows = niR.niJ.data.list;
        if (!niRows.length) {
          niListEl.innerHTML = '<div class="ni-empty">没有匹配的数据</div>';
        } else {
          niListEl.innerHTML = '';
          niRows.forEach(function (niRow) {
            var niDiv = document.createElement('div');
            niDiv.className = 'ni-admrow';
            niDiv.innerHTML =
              '<img class="ni-admrow__img" src="' + niRowImg(niRow) + '" alt="">' +
              '<div class="ni-admrow__main">' +
                '<p class="ni-admrow__name">' + niEscapeHtml(String(niRowTitle(niRow))) + '</p>' +
                '<p class="ni-admrow__sub">' + niEscapeHtml(String(niRowSub(niRow))) + '</p>' +
              '</div>' +
              '<span class="ni-admrow__id">#' + niRow.ni_id + '</span>' +
              '<div class="ni-admrow__act">' +
                '<button class="ni-admrow__btn" data-ni-edit="' + niRow.ni_id + '" aria-label="编辑">' +
                  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20h4L19.5 8.5a2.1 2.1 0 0 0-3-3L5 17v3z"/></svg>' +
                '</button>' +
                '<button class="ni-admrow__btn ni-admrow__btn--del" data-ni-del="' + niRow.ni_id + '" aria-label="删除">' +
                  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13"/></svg>' +
                '</button>' +
              '</div>';
            niDiv.querySelector('[data-ni-edit]').addEventListener('click', function () { niOpenForm(niRow); });
            niDiv.querySelector('[data-ni-del]').addEventListener('click', function () { niDeleteRow(niRow); });
            niListEl.appendChild(niDiv);
          });
        }
        niRenderPager();
      });
  }

  function niRenderPager() {
    var niPages = Math.max(1, Math.ceil(niTotal / NI_PAGE_SIZE));
    var niHtml =
      '<button class="ni-pagination__btn" id="niPrevBtn"' + (niPage <= 1 ? ' disabled' : '') + '>上一页</button>' +
      '<span class="ni-pagination__info">第 ' + niPage + ' / ' + niPages + ' 页 · 共 ' + niTotal + ' 条</span>' +
      '<button class="ni-pagination__btn" id="niNextBtn"' + (niPage >= niPages ? ' disabled' : '') + '>下一页</button>';
    niPagerEl.innerHTML = niHtml;
    document.getElementById('niPrevBtn').addEventListener('click', function () {
      if (niPage > 1) { niPage--; niLoadList(); }
    });
    document.getElementById('niNextBtn').addEventListener('click', function () {
      if (niPage < niPages) { niPage++; niLoadList(); }
    });
  }

  /* ---------- 表单（新增/编辑） ---------- */
  var NI_FORM_FIELDS = {
    songs: [
      { niKey: 'ni_title', niLabel: '歌曲名', niType: 'text', niRequired: true },
      { niKey: 'ni_singer_id', niLabel: '歌手ID(数字)', niType: 'number' },
      { niKey: 'ni_category', niLabel: '分类', niType: 'text' },
      { niKey: 'ni_album', niLabel: '专辑', niType: 'text' },
      { niKey: 'ni_duration', niLabel: '时长(秒)', niType: 'number' },
      { niKey: 'ni_play_count', niLabel: '播放量', niType: 'number' }
    ],
    singers: [
      { niKey: 'ni_name', niLabel: '歌手名', niType: 'text', niRequired: true },
      { niKey: 'ni_region', niLabel: '地区', niType: 'text' },
      { niKey: 'ni_intro', niLabel: '简介', niType: 'textarea' }
    ],
    playlists: [
      { niKey: 'ni_title', niLabel: '歌单名', niType: 'text', niRequired: true },
      { niKey: 'ni_category', niLabel: '分类', niType: 'text' },
      { niKey: 'ni_description', niLabel: '描述', niType: 'textarea' }
    ]
  };

  document.getElementById('niAddBtn').addEventListener('click', function () { niOpenForm(null); });

  function niOpenForm(niRow) {
    niEditingRow = niRow;
    niFormTitleEl.textContent = niRow ? '编辑 #' + niRow.ni_id : '新增' + ({ songs: '歌曲', singers: '歌手', playlists: '歌单' })[niEntity];
    niFormBodyEl.innerHTML = NI_FORM_FIELDS[niEntity].map(function (niF) {
      var niVal = niRow ? (niRow[niF.niKey] == null ? '' : niRow[niF.niKey]) : '';
      if (niF.niType === 'textarea') {
        return '<label>' + niF.niLabel + '</label><textarea data-ni-key="' + niF.niKey + '">' + niEscapeHtml(String(niVal)) + '</textarea>';
      }
      return '<label>' + niF.niLabel + '</label><input type="' + niF.niType + '" data-ni-key="' + niF.niKey + '" value="' + niEscapeHtml(String(niVal)) + '">';
    }).join('');
    niModalEl.classList.remove('ni-hidden');
  }

  document.getElementById('niFormCancel').addEventListener('click', function () {
    niModalEl.classList.add('ni-hidden');
  });

  document.getElementById('niFormSave').addEventListener('click', function () {
    var niData = {};
    var niMissing = false;
    niFormBodyEl.querySelectorAll('[data-ni-key]').forEach(function (niEl) {
      var niKey = niEl.getAttribute('data-ni-key');
      var niVal = niEl.value.trim();
      if (niEl.tagName === 'INPUT' && niEl.type === 'number') {
        niData[niKey] = Number(niVal) || 0;
      } else {
        niData[niKey] = niVal;
      }
      if (!niVal && NI_FORM_FIELDS[niEntity].some(function (niF) { return niF.niKey === niKey && niF.niRequired; })) {
        niMissing = true;
        niEl.style.borderColor = 'var(--ni-danger)';
      }
    });
    if (niMissing) { niToast('请填写必填项', 'error'); return; }

    var niAction = niEditingRow ? 'update' : 'create';
    var niParams = niEditingRow
      ? { ni_id: niEditingRow.ni_id, ni_data: niData }
      : { ni_data: niData };
    niCallAdmin(niAction, niEntity, niParams).then(function (niR) {
      if (niR.niJ.code !== 0) {
        niToast(niR.niJ.message || '保存失败', 'error');
        return;
      }
      niToast(niR.niJ.message || '保存成功');
      niModalEl.classList.add('ni-hidden');
      niLoadList();
    });
  });

  /* ---------- 删除（确认） ---------- */
  function niDeleteRow(niRow) {
    if (!window.confirm('确认删除「' + niRowTitle(niRow) + '」(#' + niRow.ni_id + ')？')) return;
    niCallAdmin('delete', niEntity, { ni_id: niRow.ni_id }).then(function (niR) {
      if (niR.niJ.code !== 0) {
        niToast(niR.niJ.message || '删除失败', 'error');
        return;
      }
      niToast('删除成功');
      niLoadList();
    });
  }
})();
