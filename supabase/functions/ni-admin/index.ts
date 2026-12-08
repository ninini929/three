// supabase/functions/ni-admin/index.ts
// 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-08
// 说明: 后台管理 Edge Function（T10R）。管理员鉴权（ni_profiles.ni_role='admin'）：
//       未登录/无效 401，非管理员 403（铁律9：管理接口未登录 401）。
//       POST { ni_action, ni_entity, ni_params }
//         - ni_action: list | create | update | delete | stats
//         - ni_entity: songs | singers | playlists（stats 可省略）
//         - ni_params: { page, page_size, kw, ni_id, ni_data }
//       统一响应 {code, message, data:{list,total,page,page_size}} / stats 结构。
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const niCors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

function niJson(niBody: unknown, niStatus = 200) {
  return new Response(JSON.stringify(niBody), {
    status: niStatus,
    headers: { ...niCors, 'Content-Type': 'application/json' },
  });
}

Deno.serve(async (niReq: Request) => {
  if (niReq.method === 'OPTIONS') return new Response('ok', { headers: niCors });
  if (niReq.method !== 'POST') return niJson({ code: 405, message: '仅支持 POST', data: null }, 405);

  const niSupabaseUrl = Deno.env.get('SUPABASE_URL')!;
  const niAdmin = createClient(niSupabaseUrl, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);

  // 1. 鉴权
  const niAuth = niReq.headers.get('Authorization') || '';
  const niToken = niAuth.replace(/^Bearer\s+/i, '');
  if (!niToken) return niJson({ code: 401, message: '未登录', data: null }, 401);
  const niAnon = createClient(niSupabaseUrl, Deno.env.get('SUPABASE_ANON_KEY') || '');
  const niUserRes = await niAnon.auth.getUser(niToken);
  if (niUserRes.error || !niUserRes.data.user) {
    return niJson({ code: 401, message: '登录态无效，请重新登录', data: null }, 401);
  }
  const niUserId = niUserRes.data.user.id;

  // 2. 管理员判定（ni_profiles.ni_role = 'admin'）
  const niProfileRes = await niAdmin
    .from('ni_profiles')
    .select('ni_role')
    .eq('ni_id', niUserId)   // 注意：ni_profiles 主键是 ni_id（uuid → auth.users(id)）
    .maybeSingle();
  if (niProfileRes.error || !niProfileRes.data || niProfileRes.data.ni_role !== 'admin') {
    return niJson({ code: 403, message: '无管理员权限', data: null }, 403);
  }

  let niBody: { ni_action?: string; ni_entity?: string; ni_params?: any } = {};
  try { niBody = await niReq.json(); } catch { /* 空体 */ }
  const niAction = niBody.ni_action || '';
  const niEntity = niBody.ni_entity || '';
  const niP = niBody.ni_params || {};

  const NI_TABLES: Record<string, string> = { songs: 'ni_songs', singers: 'ni_singers', playlists: 'ni_playlists' };

  try {
    if (niAction === 'stats') return niJson(await niHandleStats(niAdmin));

    const niTable = NI_TABLES[niEntity];
    if (!niTable) return niJson({ code: 400, message: '无效实体：' + niEntity, data: null }, 400);

    if (niAction === 'list') return niJson(await niHandleList(niAdmin, niTable, niP));
    if (niAction === 'create') return niJson(await niHandleCreate(niAdmin, niTable, niP));
    if (niAction === 'update') return niJson(await niHandleUpdate(niAdmin, niTable, niP));
    if (niAction === 'delete') return niJson(await niHandleDelete(niAdmin, niTable, niP));
    return niJson({ code: 400, message: '无效操作：' + niAction, data: null }, 400);
  } catch (niErr) {
    return niJson({ code: 500, message: '服务异常：' + String(niErr?.message || niErr), data: null }, 500);
  }
});

/* ---------- list：分页 + 搜索 ---------- */
const NI_SEARCH_FIELDS: Record<string, string> = {
  ni_songs: 'ni_title',
  ni_singers: 'ni_name',
  ni_playlists: 'ni_title',
};

async function niHandleList(niAdmin: any, niTable: string, niP: any) {
  const niPage = Math.max(1, Number(niP.page) || 1);
  const niSize = Math.min(50, Math.max(1, Number(niP.page_size) || 10));
  const niKw = typeof niP.kw === 'string' ? niP.kw.trim().replace(/[,()]/g, '') : '';

  let niQ = niAdmin.from(niTable).select('*', { count: 'exact' });
  if (niKw) niQ = niQ.ilike(NI_SEARCH_FIELDS[niTable], '*' + niKw + '*');

  // 排序：歌曲按播放量，其余按 id
  if (niTable === 'ni_songs') niQ = niQ.order('ni_play_count', { ascending: false });
  else niQ = niQ.order('ni_id', { ascending: true });

  const niRes = await niQ.range((niPage - 1) * niSize, niPage * niSize - 1);
  if (niRes.error) throw niRes.error;
  return {
    code: 0,
    message: 'ok',
    data: { list: niRes.data || [], total: niRes.count || 0, page: niPage, page_size: niSize },
  };
}

/* ---------- create ---------- */
async function niHandleCreate(niAdmin: any, niTable: string, niP: any) {
  const niData = niP.ni_data;
  if (!niData || typeof niData !== 'object') {
    return { code: 400, message: '缺少 ni_data', data: null };
  }
  const niRes = await niAdmin.from(niTable).insert(niData).select().single();
  if (niRes.error) return { code: 400, message: '创建失败：' + niRes.error.message, data: null };
  return { code: 0, message: '创建成功', data: { row: niRes.data } };
}

/* ---------- update ---------- */
async function niHandleUpdate(niAdmin: any, niTable: string, niP: any) {
  const niId = Number(niP.ni_id);
  const niData = niP.ni_data;
  if (!niId || !niData || typeof niData !== 'object') {
    return { code: 400, message: '缺少 ni_id 或 ni_data', data: null };
  }
  const niRes = await niAdmin.from(niTable).update(niData).eq('ni_id', niId).select().single();
  if (niRes.error) return { code: 400, message: '更新失败：' + niRes.error.message, data: null };
  return { code: 0, message: '更新成功', data: { row: niRes.data } };
}

/* ---------- delete ---------- */
async function niHandleDelete(niAdmin: any, niTable: string, niP: any) {
  const niId = Number(niP.ni_id);
  if (!niId) return { code: 400, message: '缺少 ni_id', data: null };
  const niRes = await niAdmin.from(niTable).delete().eq('ni_id', niId).select().single();
  if (niRes.error) {
    // 评审修复#3：外键引用冲突（23503）给出明确中文提示（评审问题#3）
    if (niRes.error.code === '23503') {
      return { code: 400, message: '删除失败：该记录仍被歌曲/歌单/收藏等其他数据引用，请先解除关联后再删除', data: null };
    }
    return { code: 400, message: '删除失败：' + niRes.error.message, data: null };
  }
  return { code: 0, message: '删除成功', data: { row: niRes.data } };
}

/* ---------- stats：真实统计（供 T11 ECharts） ---------- */
async function niHandleStats(niAdmin: any) {
  const niCount = async (niTable: string, niWhere?: any) => {
    let niQ = niAdmin.from(niTable).select('ni_id', { count: 'exact', head: true });
    if (niWhere) niQ = niQ.eq(niWhere[0], niWhere[1]);
    const niRes = await niQ;
    if (niRes.error) throw niRes.error;
    return niRes.count || 0;
  };

  const niTotals = {
    ni_songs: await niCount('ni_songs'),
    ni_singers: await niCount('ni_singers'),
    ni_playlists: await niCount('ni_playlists'),
    ni_users: await niCount('ni_profiles'),
    ni_favorites: await niCount('ni_favorites'),
    ni_play_logs: await niCount('ni_play_logs'),
  };

  // 歌曲分类分布
  const niCatRes = await niAdmin.from('ni_songs').select('ni_category,ni_id');
  const niCatMap: Record<string, number> = {};
  (niCatRes.data || []).forEach((niR: any) => {
    niCatMap[niR.ni_category] = (niCatMap[niR.ni_category] || 0) + 1;
  });

  // 近 7 日播放趋势（JS 聚合日志日期）
  const niLogRes = await niAdmin
    .from('ni_play_logs')
    .select('ni_played_at')
    .order('ni_played_at', { ascending: false })
    .limit(2000);
  const niDayMap: Record<string, number> = {};
  // 评审修复#1：timestamptz 序列化为 UTC，需 +8h 换算为北京时间分桶（评审问题#1）
  const NI_TZ_OFFSET = 8 * 3600000;
  const niLocalDay = (niTs: string) => {
    if (!niTs) return '';
    return new Date(new Date(niTs).getTime() + NI_TZ_OFFSET).toISOString().slice(0, 10);
  };
  for (let niI = 6; niI >= 0; niI--) {
    const niD = new Date(Date.now() - niI * 86400000 + NI_TZ_OFFSET).toISOString().slice(0, 10);
    niDayMap[niD] = 0;
  }
  (niLogRes.data || []).forEach((niR: any) => {
    const niD = niLocalDay(niR.ni_played_at || '');
    if (niD in niDayMap) niDayMap[niD]++;
  });

  return {
    code: 0,
    message: 'ok',
    data: {
      ni_totals: niTotals,
      ni_category_dist: Object.entries(niCatMap).map(([niK, niV]) => ({ ni_category: niK, ni_count: niV })),
      ni_daily_plays: Object.entries(niDayMap).map(([niK, niV]) => ({ ni_date: niK, ni_count: niV })),
      // 评审修复#4：趋势基于最近2000条日志聚合，超量时前端提示截断（评审问题#4）
      ni_trend_truncated: (niLogRes.data || []).length >= 2000,
    },
  };
}
