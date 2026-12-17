// supabase/functions/ni-ai/index.ts
// 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-08
// 说明: AI 助手 Edge Function（T9R）。Kimi API 代理 + 规则引擎降级。
//       接口统一响应 {code, message, data}；未登录 401（铁律9）。
//       POST { ni_action: "chat" | "report", ni_prompt?: string }
//         - chat:   AI 搜歌/推荐 → { reply, songs: [{ni_id,ni_title,ni_singer}] }
//         - report: 听歌报告     → { reply, stats: {...} }
//       环境变量: KIMI_API_KEY / KIMI_BASE_URL / SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY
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
  // 1. 鉴权：Bearer token 校验（RLS 场景之外仍强制登录）
  const niAuth = niReq.headers.get('Authorization') || '';
  const niToken = niAuth.replace(/^Bearer\s+/i, '');
  if (!niToken) return niJson({ code: 401, message: '未登录', data: null }, 401);

  const niAnon = createClient(niSupabaseUrl, Deno.env.get('SUPABASE_ANON_KEY') || '');
  const niUserRes = await niAnon.auth.getUser(niToken);
  if (niUserRes.error || !niUserRes.data.user) {
    return niJson({ code: 401, message: '登录态无效，请重新登录', data: null }, 401);
  }
  const niUserId = niUserRes.data.user.id;

  // service client：读曲库与本人统计（统计 SQL 已按 user_id 过滤）
  const niAdmin = createClient(niSupabaseUrl, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);

  let niBody: { ni_action?: string; ni_prompt?: string } = {};
  try { niBody = await niReq.json(); } catch { /* 空体按 chat 处理 */ }
  const niAction = niBody.ni_action === 'report' ? 'report' : 'chat';

  try {
    if (niAction === 'report') return niJson(await niHandleReport(niAdmin, niUserId));
    return niJson(await niHandleChat(niAdmin, niBody.ni_prompt || ''));
  } catch (niErr) {
    return niJson({ code: 500, message: 'AI 服务异常：' + String(niErr?.message || niErr), data: null }, 500);
  }
});

/* ---------- 曲库数据 ---------- */
interface NiSong { ni_id: number; ni_title: string; ni_category: string; ni_singers: { ni_name: string } | null; }

async function niFetchSongs(niAdmin: any): Promise<NiSong[]> {
  const niRes = await niAdmin
    .from('ni_songs')
    .select('ni_id,ni_title,ni_category,ni_singers(ni_name)')
    .order('ni_play_count', { ascending: false })
    .limit(30);
  if (niRes.error) throw niRes.error;
  return niRes.data || [];
}

/* ---------- chat：AI 搜歌/推荐 ---------- */
async function niHandleChat(niAdmin: any, niPrompt: string) {
  const niSongs = await niFetchSongs(niAdmin);
  const niSongList = niSongs.map((niS) =>
    `#${niS.ni_id} ${niS.ni_title} - ${niS.ni_singers?.ni_name || '未知歌手'} [${niS.ni_category}]`
  ).join('\n');

  const niSys =
    '你是酷狗音乐AI助手「小酷」，只做音乐推荐与音乐话题闲聊。' +
    '候选曲库（id 歌名 - 歌手 [分类]）：\n' + niSongList +
    '\n必须从上述曲库中选歌。请用 JSON 回复：{"reply":"<一句话温暖推荐语，20-60字>",' +
    '"song_ids":[<推荐3-5首的id>]}，只输出 JSON。';
  const niAiRes = await niCallKimi(niSys, niPrompt);
  if (niAiRes.text) {
    const niParsed = niParseAi(niAiRes.text);
    if (niParsed) {
      const niSongsMap: Record<number, NiSong> = {};
      niSongs.forEach((niS) => { niSongsMap[niS.ni_id] = niS; });
      const niPicked = (niParsed.song_ids || [])
        .map((niId: number) => niSongsMap[niId]).filter(Boolean)
        .map(niToSong);
      if (niPicked.length) {
        return { code: 0, message: 'ok', data: { reply: niParsed.reply, songs: niPicked, source: 'kimi' } };
      }
    }
  }
  // 降级：规则引擎（按关键词分类匹配，兜底取播放量前5）
  const niRule = niRuleChat(niPrompt, niSongs);
  return { code: 0, message: 'ok', data: { ...niRule, source: 'fallback', kimi_error: niAiRes.error || null } };
}

function niParseAi(niText: string): { reply: string; song_ids: number[] } | null {
  const niMatch = niText.match(/\{[\s\S]*\}/);
  if (!niMatch) return null;
  try {
    const niObj = JSON.parse(niMatch[0]);
    if (typeof niObj.reply === 'string' && Array.isArray(niObj.song_ids)) return niObj;
  } catch { /* 忽略解析失败 */ }
  return null;
}

function niToSong(niS: NiSong) {
  return { ni_id: niS.ni_id, ni_title: niS.ni_title, ni_singer: niS.ni_singers?.ni_name || '未知歌手', ni_category: niS.ni_category };
}

function niRuleChat(niPrompt: string, niSongs: NiSong[]) {
  const niMoodMap: Array<[RegExp, string]> = [
    [/学习|专注|工作/i, '轻音乐'],
    [/难过|伤心|失恋/i, '粤语经典'],
    [/运动|跑步|健身/i, '摇滚'],
    [/夜|失眠|睡前/i, '轻音乐'],
    [/英语|欧美/i, '欧美'],
  ];
  let niCat = '';
  let niReply = '';
  for (const [niRe, niC] of niMoodMap) {
    if (niRe.test(niPrompt)) { niCat = niC; break; }
  }
  let niPicked: NiSong[];
  if (niCat) {
    niPicked = niSongs.filter((niS) => niS.ni_category === niCat).slice(0, 5);
    niReply = `听「${niPrompt.slice(0, 12)}」的心情，为你挑了些${niCat}，戴上耳机慢慢听吧。`;
  } else {
    niPicked = niSongs.slice(0, 5);
    niReply = '为你送上此刻最热的歌单，总有旋律戳中你。想听特定风格，试试说「来点轻音乐」～';
  }
  return { reply: niReply, songs: niPicked.map(niToSong) };
}

/* ---------- report：听歌报告 ---------- */
async function niHandleReport(niAdmin: any, niUserId: string) {
  const niLogRes = await niAdmin
    .from('ni_play_logs')
    .select('ni_songs(ni_id,ni_title,ni_duration,ni_singers(ni_name))')
    .eq('ni_user_id', niUserId)
    .order('ni_played_at', { ascending: false })
    .limit(500);
  if (niLogRes.error) throw niLogRes.error;
  const niLogs = (niLogRes.data || []).map((niR: any) => niR.ni_songs).filter(Boolean);

  let niTotalSec = 0;
  const niSingerCount: Record<string, number> = {};
  const niSongCount: Record<string, { niId: number; niTitle: string; niCount: number }> = {};
  niLogs.forEach((niS: any) => {
    niTotalSec += niS.ni_duration || 0;
    const niSinger = niS.ni_singers?.ni_name || '未知歌手';
    niSingerCount[niSinger] = (niSingerCount[niSinger] || 0) + 1;
    if (!niSongCount[niS.ni_title]) niSongCount[niS.ni_title] = { niId: niS.ni_id, niTitle: niS.ni_title, niCount: 0 };
    niSongCount[niS.ni_title].niCount++;
  });
  const niStats = {
    ni_play_count: niLogs.length,
    ni_total_hours: Math.floor(niTotalSec / 3600),
    ni_total_minutes: Math.floor(niTotalSec / 60),
    ni_top_singer: Object.entries(niSingerCount).sort((a, b) => b[1] - a[1])[0]?.[0] || '暂无',
    ni_top_songs: Object.values(niSongCount).sort((a, b) => b.niCount - a.niCount).slice(0, 5),
  };

  const niSys =
    '你是酷狗音乐AI助手「小酷」，根据用户听歌统计写一份50-90字的温暖听歌报告。' +
    '统计：播放' + niStats.ni_play_count + '次，累计' + niStats.ni_total_hours + '小时' +
    niStats.ni_total_minutes % 60 + '分钟，最爱歌手：' + niStats.ni_top_singer +
    '，常听：' + niStats.ni_top_songs.map((niS: any) => niS.niTitle).join('、') +
    '。直接输出报告正文，不要 JSON。';
  const niAiRes = await niCallKimi(niSys, '请生成我的听歌报告');
  return {
    code: 0,
    message: 'ok',
    data: {
      reply: niAiRes.text || `本期你共播放 ${niStats.ni_play_count} 次、累计聆听 ${niStats.ni_total_hours} 小时 ${niStats.ni_total_minutes % 60} 分钟。最常陪伴你的歌手是 ${niStats.ni_top_singer}，愿你继续在音乐里被治愈。`,
      stats: niStats,
      // 评审修复#4：日志超过500条时统计基于最近500条，前端据此提示（评审问题#4）
      ni_truncated: niLogs.length >= 500,
      kimi_error: niAiRes.text ? null : (niAiRes.error || null),
    },
  };
}

/* ---------- Kimi 调用（失败返回 {text:null,error:原因} → 上层降级） ---------- */
async function niCallKimi(niSys: string, niUserMsg: string): Promise<{ text: string | null; error: string | null }> {
  const niKey = Deno.env.get('KIMI_API_KEY');
  if (!niKey) return { text: null, error: 'KIMI_API_KEY 未配置' };
  const niBase = Deno.env.get('KIMI_BASE_URL') || 'https://api.moonshot.cn/v1/chat/completions';
  try {
    const niRes = await fetch(niBase, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${niKey}` },
      body: JSON.stringify({
        model: 'kimi-k3',        // 该网关仅允许 temperature=1，故不传该参数
        messages: [
          { role: 'system', content: niSys },
          { role: 'user', content: niUserMsg || '随便推荐几首好听的歌' },
        ],
      }),
    });
    if (!niRes.ok) return { text: null, error: `HTTP ${niRes.status}: ${(await niRes.text()).slice(0, 200)}` };
    const niData = await niRes.json();
    const niText = niData?.choices?.[0]?.message?.content;
    return niText ? { text: niText, error: null } : { text: null, error: '响应无 content' };
  } catch (niErr) {
    return { text: null, error: 'fetch异常: ' + String(niErr?.message || niErr) };
  }
}
