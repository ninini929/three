/**
 * 文件名: assets/js/ni-config.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-07
 * 说明: Supabase 前端公开配置。NI_SUPABASE_URL 与 anon publishable key 是设计上
 *       公开的客户端凭据（ anon key 不构成机密）；service_role key、access token、
 *       Kimi Key 一律不进本文件，仅存 .env / supabase secrets。
 *       依赖: 需在 assets/lib/supabase.js 之后加载，初始化全局客户端 window.NI_SB。
 */
(function () {
  'use strict';
  window.NI_SUPABASE_URL = 'https://kcrtuxumkuvyygxsochv.supabase.co';
  window.NI_SUPABASE_ANON_KEY = 'sb_publishable_DJbZ8ZDTGYvCDEuvLdE5hA_Rzv9lpi2';

  // 全局唯一 Supabase 客户端（Auth 会话自动持久化到 localStorage）
  if (window.supabase && typeof window.supabase.createClient === 'function') {
    window.NI_SB = window.supabase.createClient(window.NI_SUPABASE_URL, window.NI_SUPABASE_ANON_KEY);
  } else {
    console.error('[ni-config] 未找到本地 supabase.js，请检查加载顺序');
  }
})();
