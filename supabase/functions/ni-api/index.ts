// supabase/functions/ni-api/index.ts
// 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-10
// 说明: 公开数据统一接口 Edge Function（P1#5 方案A）。前台所有公开读取统一走本函数，
//       响应格式与 ni-admin 一致：{code, message, data}（铁律9/10）。
//       POST { ni_action, ni_entity, ni_params }
//         - ni_action: list | detail | search
//         - ni_entity: songs | singers | playlists
//         - ni_params:
//             list   → { page, page_size, kw, ni_category, ni_region }
//             detail → { ni_id }（songs 附 ni_lyric；singers/playlists 附 songs 列表）
//             search → { kw, limit }
//       list/search 统一返回 data:{list,total,page,page_size}；detail 返回 data:{item,songs?}。
//       公开只读：匿名客户端 + RLS 公共读策略，不要求登录。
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

/** kw 清理：避免 ilike/or 语法字符注入 */
function niSafeKw(niKw: unknown): string {
  return typeof niKw === 'string' ? niKw.trim().replace(/[,()*]/g, '') : '';
}

Deno.serve(async (niReq: Request) => {
  if (niReq.method === 'OPTIONS') return new Response('ok', { headers: niCors });
  if (niReq.method !== 'POST') return niJson({ code: 405, message: '仅支持 POST', data: null }, 405);

  const niSupabaseUrl = Deno.env.get('SUPABASE_URL')!;
  const niClient = createClient(niSupabaseUrl, Deno.env.get('SUPABASE_ANON_KEY') || '');

  let niBody: { ni_action?: string; ni_entity?: string; ni_params?: any } = {};
  try { niBody = await niReq.json(); } catch { /* 空体 */ }
  const niAction = niBody.ni_action || '';
  const niEntity = niBody.ni_entity || '';
  const niP = niBody.ni_params || {};

  try {
    if (niAction === 'list') return niJson(await niHandleList(niClient, niEntity, niP));
    if (niAction === 'detail') return niJson(await niHandleDetail(niClient, niEntity, niP));
    if (niAction === 'search') return niJson(await niHandleSearch(niClient, niEntity, niP));
    return niJson({ code: 400, message: '无效操作：' + niAction, data: null }, 400);
  } catch (niErr) {
    return niJson({ code: 500, message: '服务异常：' + String(niErr?.message || niErr), data: null }, 500);
  }
});

/* ---------- list：分页 + 分类/地区过滤 + 关键词 ---------- */
async function niHandleList(niClient: any, niEntity: string, niP: any) {
  const niPage = Math.max(1, Number(niP.page) || 1);
  const niSize = Math.min(100, Math.max(1, Number(niP.page_size) || 20));
  const niKw = niSafeKw(niP.kw);
  const niFrom = (niPage - 1) * niSize;

  if (niEntity === 'songs') {
    let niQ = niClient
      .from('ni_songs')
      .select('ni_id,ni_title,ni_cover,ni_audio,ni_category,ni_duration,ni_play_count,ni_singers(ni_name)', { count: 'exact' });
    if (typeof niP.ni_category === 'string' && niP.ni_category) niQ = niQ.eq('ni_category', niP.ni_category);
    if (niP.ni_singer_id) niQ = niQ.eq('ni_singer_id', Number(niP.ni_singer_id));
    if (niKw) niQ = niQ.ilike('ni_title', '*' + niKw + '*');
    const niRes = await niQ
      .order('ni_play_count', { ascending: false })
      .range(niFrom, niFrom + niSize - 1);
    if (niRes.error) throw niRes.error;
    return { code: 0, message: 'ok', data: { list: niRes.data || [], total: niRes.count || 0, page: niPage, page_size: niSize } };
  }

  if (niEntity === 'singers') {
    let niQ = niClient
      .from('ni_singers')
      .select('ni_id,ni_name,ni_avatar,ni_region,ni_intro,ni_gender,ni_fans,ni_verified,ni_initial', { count: 'exact' });
    if (typeof niP.ni_region === 'string' && niP.ni_region) niQ = niQ.eq('ni_region', niP.ni_region);
    if (typeof niP.ni_gender === 'string' && niP.ni_gender) niQ = niQ.eq('ni_gender', niP.ni_gender);
    if (niKw) niQ = niQ.ilike('ni_name', '*' + niKw + '*');
    const niRes = await niQ
      .order('ni_initial', { ascending: true })
      .order('ni_id', { ascending: true })
      .range(niFrom, niFrom + niSize - 1);
    if (niRes.error) throw niRes.error;
    return { code: 0, message: 'ok', data: { list: niRes.data || [], total: niRes.count || 0, page: niPage, page_size: niSize } };
  }

  if (niEntity === 'playlists') {
    let niQ = niClient
      .from('ni_playlists')
      .select('ni_id,ni_title,ni_cover,ni_description,ni_category', { count: 'exact' });
    if (typeof niP.ni_category === 'string' && niP.ni_category) niQ = niQ.eq('ni_category', niP.ni_category);
    if (niKw) niQ = niQ.ilike('ni_title', '*' + niKw + '*');
    const niRes = await niQ
      .order('ni_id', { ascending: true })
      .range(niFrom, niFrom + niSize - 1);
    if (niRes.error) throw niRes.error;
    return { code: 0, message: 'ok', data: { list: niRes.data || [], total: niRes.count || 0, page: niPage, page_size: niSize } };
  }

  return { code: 400, message: '无效实体：' + niEntity, data: null };
}

/* ---------- detail：单条详情（singer/playlist 附歌曲列表） ---------- */
async function niHandleDetail(niClient: any, niEntity: string, niP: any) {
  const niId = Number(niP.ni_id);
  if (!niId) return { code: 400, message: '缺少 ni_id', data: null };

  if (niEntity === 'songs') {
    const niRes = await niClient
      .from('ni_songs')
      .select('ni_id,ni_title,ni_cover,ni_audio,ni_album,ni_category,ni_duration,ni_play_count,ni_lyric,ni_preview_offset,ni_singers(ni_id,ni_name)')
      .eq('ni_id', niId)
      .maybeSingle();
    if (niRes.error) throw niRes.error;
    if (!niRes.data) return { code: 404, message: '歌曲不存在或已下架', data: null };
    return { code: 0, message: 'ok', data: { item: niRes.data } };
  }

  if (niEntity === 'singers') {
    const niRes = await niClient.from('ni_singers').select('*').eq('ni_id', niId).maybeSingle();
    if (niRes.error) throw niRes.error;
    if (!niRes.data) return { code: 404, message: '歌手不存在', data: null };
    const niSongsRes = await niClient
      .from('ni_songs')
      .select('ni_id,ni_title,ni_cover,ni_audio,ni_category,ni_play_count,ni_singers(ni_name)')
      .eq('ni_singer_id', niId)
      .order('ni_play_count', { ascending: false });
    if (niSongsRes.error) throw niSongsRes.error;
    return { code: 0, message: 'ok', data: { item: niRes.data, songs: niSongsRes.data || [] } };
  }

  if (niEntity === 'playlists') {
    const niRes = await niClient.from('ni_playlists').select('*').eq('ni_id', niId).maybeSingle();
    if (niRes.error) throw niRes.error;
    if (!niRes.data) return { code: 404, message: '歌单不存在', data: null };
    // 曲目：ni_playlist_songs join ni_songs，按 ni_sort 排序
    const niRowsRes = await niClient
      .from('ni_playlist_songs')
      .select('ni_sort,ni_songs(ni_id,ni_title,ni_cover,ni_audio,ni_category,ni_singers(ni_name))')
      .eq('ni_playlist_id', niId)
      .order('ni_sort', { ascending: true });
    if (niRowsRes.error) throw niRowsRes.error;
    const niSongs = (niRowsRes.data || []).map((niR: any) => niR.ni_songs).filter(Boolean);
    return { code: 0, message: 'ok', data: { item: niRes.data, songs: niSongs } };
  }

  return { code: 400, message: '无效实体：' + niEntity, data: null };
}

/* ---------- search：按实体关键词搜索 ---------- */
async function niHandleSearch(niClient: any, niEntity: string, niP: any) {
  const niKw = niSafeKw(niP.kw);
  const niLimit = Math.min(50, Math.max(1, Number(niP.limit) || 10));
  if (!niKw) return { code: 0, message: 'ok', data: { list: [], total: 0, page: 1, page_size: niLimit } };

  if (niEntity === 'songs') {
    // 歌曲：标题匹配 或 属于名字匹配到的歌手（与原前端口径一致）
    const niSingerRes = await niClient.from('ni_singers').select('ni_id').ilike('ni_name', '*' + niKw + '*').limit(20);
    if (niSingerRes.error) throw niSingerRes.error;
    const niIds = (niSingerRes.data || []).map((niS: any) => niS.ni_id);
    let niOr = ['ni_title.ilike.*' + niKw + '*'];
    if (niIds.length) niOr.push('ni_singer_id.in.(' + niIds.join(',') + ')');
    const niRes = await niClient
      .from('ni_songs')
      .select('ni_id,ni_title,ni_cover,ni_audio,ni_category,ni_play_count,ni_singers(ni_name)')
      .or(niOr.join(','))
      .order('ni_play_count', { ascending: false })
      .limit(niLimit);
    if (niRes.error) throw niRes.error;
    return { code: 0, message: 'ok', data: { list: niRes.data || [], total: (niRes.data || []).length, page: 1, page_size: niLimit } };
  }

  if (niEntity === 'singers') {
    const niRes = await niClient
      .from('ni_singers')
      .select('ni_id,ni_name,ni_avatar,ni_region')
      .ilike('ni_name', '*' + niKw + '*')
      .order('ni_id', { ascending: true })
      .limit(niLimit);
    if (niRes.error) throw niRes.error;
    return { code: 0, message: 'ok', data: { list: niRes.data || [], total: (niRes.data || []).length, page: 1, page_size: niLimit } };
  }

  if (niEntity === 'playlists') {
    const niRes = await niClient
      .from('ni_playlists')
      .select('ni_id,ni_title,ni_cover,ni_category')
      .ilike('ni_title', '*' + niKw + '*')
      .order('ni_id', { ascending: true })
      .limit(niLimit);
    if (niRes.error) throw niRes.error;
    return { code: 0, message: 'ok', data: { list: niRes.data || [], total: (niRes.data || []).length, page: 1, page_size: niLimit } };
  }

  return { code: 400, message: '无效实体：' + niEntity, data: null };
}
