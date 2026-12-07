/**
 * 文件名: assets/js/ni-singer-detail.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-07
 * 说明: 歌手详情页逻辑（T7）。URL ?id=N 加载 ni_singers 资料与 ni_songs 歌曲列表，
 *       歌曲行点击跳 song-detail.html?id=N（URL 传参铁律8）。
 *       依赖: supabase.js / ni-config.js / ni-common.js
 */
(function () {
  'use strict';

  var NI_TAG_POOL = ['这音色纯粹天真', '中慢速的节奏', '副歌一开口就沦陷', '前奏一响就回忆', '单曲循环中', '治愈系推荐'];
  var niHeadEl = document.getElementById('niDetailBody');
  var niListEl = document.getElementById('niSongList');

  /* ---------- 加载歌手 ---------- */
  function niLoadSinger() {
    var niId = niQuery('id');
    if (!niId) { niShowError('缺少歌手 id 参数，请从歌手列表进入'); return; }
    window.NI_SB.from('ni_singers')
      .select('*')
      .eq('ni_id', niId)
      .maybeSingle()
      .then(function (niRes) {
        if (niRes.error || !niRes.data) {
          niShowError('歌手不存在（id=' + niEscapeHtml(niId) + '）');
          return;
        }
        niRenderHead(niRes.data);
        niLoadSongs(niRes.data.ni_id);
      });
  }

  function niShowError(niMsg) {
    niHeadEl.innerHTML =
      '<div class="ni-empty" style="padding-top:80px">' + niMsg +
      '<div style="margin-top:14px"><a class="ni-btn ni-btn--ghost" href="singer-list.html">去歌手列表</a></div></div>';
  }

  function niRenderHead(niSinger) {
    document.title = niSinger.ni_name + ' - 酷狗音乐';
    niHeadEl.innerHTML =
      '<div class="ni-detail-head ni-anim-fade">' +
        '<img class="ni-detail-head__cover" style="border-radius:50%" src="' + niSinger.ni_avatar + '" alt="' + niEscapeHtml(niSinger.ni_name) + '">' +
        '<div class="ni-detail-head__info">' +
          '<p class="ni-detail-head__title">' + niEscapeHtml(niSinger.ni_name) + '</p>' +
          '<p class="ni-detail-head__sub">' + niEscapeHtml(niSinger.ni_region) + '</p>' +
        '</div>' +
      '</div>' +
      (niSinger.ni_intro ? '<div class="ni-promo"><div class="ni-promo__head"><span>歌手简介</span></div><p class="ni-card__sub" style="line-height:1.8">' + niEscapeHtml(niSinger.ni_intro) + '</p></div>' : '') +
      '<div class="ni-sechead">' +
        '<span class="ni-sechead__title">热门歌曲</span>' +
      '</div>';
  }

  /* ---------- 加载歌手歌曲 ---------- */
  function niLoadSongs(niSingerId) {
    window.NI_SB.from('ni_songs')
      .select('ni_id,ni_title,ni_cover,ni_audio,ni_category,ni_singers(ni_name)')
      .eq('ni_singer_id', niSingerId)
      .order('ni_play_count', { ascending: false })
      .then(function (niRes) {
        if (niRes.error || !niRes.data || !niRes.data.length) {
          niListEl.innerHTML = '<div class="ni-empty">该歌手暂无歌曲</div>';
          return;
        }
        niListEl.innerHTML = '';
        niRes.data.forEach(function (niSong, niIdx) {
          var niRow = document.createElement('a');
          niRow.className = 'ni-songrow ni-anim-fade';
          niRow.href = 'song-detail.html?id=' + niSong.ni_id;
          niRow.innerHTML =
            '<img class="ni-songrow__cover" src="' + niSong.ni_cover + '" alt="封面">' +
            '<div class="ni-songrow__info">' +
              '<p class="ni-songrow__title">' + niEscapeHtml(niSong.ni_title) +
                '<span class="ni-songrow__tag">"' + NI_TAG_POOL[niIdx % NI_TAG_POOL.length] + '"</span></p>' +
              '<p class="ni-songrow__singer">' + niEscapeHtml(niSong.ni_category) + '</p>' +
            '</div>';
          niListEl.appendChild(niRow);
        });
        // 补收藏红心按钮（跳转页为主入口，这里只展示收藏状态）
        niListEl.querySelectorAll('.ni-songrow').forEach(function (niRow) {
          var niBtn = document.createElement('span');
          niBtn.className = 'ni-songrow__fav';
          niBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20s-7.5-4.6-9.3-9.3C1.5 7.4 3.7 4.5 6.9 4.5c2 0 3.6 1.1 4.6 2.7a5.5 5.5 0 0 1 4.6-2.7c3.2 0 5.4 2.9 4.2 6.2C19.5 15.4 12 20 12 20z"/></svg>';
          niRow.appendChild(niBtn);
        });
        niMarkSongFavs(niListEl, niRes.data);
      });
  }

  niLoadSinger();
})();
