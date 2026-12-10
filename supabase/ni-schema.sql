-- 文件名: supabase/ni-schema.sql
-- 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-07
-- 说明: Supabase Postgres 建表 + RLS 行级安全（T1R）。
--       执行方式: Supabase Dashboard → SQL Editor → 粘贴本文件全部内容 → Run。
--       规则: 表名/字段名 ni 前缀；公开表只读（anon/authenticated 仅 SELECT），
--       增删改只允许 service_role（Edge Function 后台管理）或数据属主（收藏/日志/资料）。

-- ============ 1. 建表 ============

create table if not exists public.ni_profiles (
  ni_id uuid primary key references auth.users(id) on delete cascade,
  ni_nickname text not null default '',
  ni_avatar text not null default 'assets/images/ni-avatar-demo.svg',
  ni_role text not null default 'user',            -- 'user' | 'admin'
  ni_created_at timestamptz not null default now()
);

create table if not exists public.ni_singers (
  ni_id bigint generated always as identity primary key,
  ni_name text not null,
  ni_avatar text not null default '',
  ni_intro text not null default '',
  ni_region text not null default '华语',
  ni_created_at timestamptz not null default now()
);

create table if not exists public.ni_songs (
  ni_id bigint generated always as identity primary key,
  ni_title text not null,
  ni_singer_id bigint not null references public.ni_singers(ni_id),
  ni_album text not null default '',
  ni_duration int not null default 0,              -- 秒
  ni_cover text not null default '',               -- 本地占位资源相对路径
  ni_audio text not null default '',
  ni_category text not null default '华语流行',
  ni_play_count bigint not null default 0,
  ni_lyric text not null default '',               -- LRC 歌词文本（[mm:ss.xx]行）
  ni_created_at timestamptz not null default now()
);

create table if not exists public.ni_playlists (
  ni_id bigint generated always as identity primary key,
  ni_title text not null,
  ni_cover text not null default '',
  ni_description text not null default '',
  ni_category text not null default '推荐',
  ni_created_at timestamptz not null default now()
);

create table if not exists public.ni_playlist_songs (
  ni_id bigint generated always as identity primary key,
  ni_playlist_id bigint not null references public.ni_playlists(ni_id) on delete cascade,
  ni_song_id bigint not null references public.ni_songs(ni_id),
  ni_sort int not null default 0
);

create table if not exists public.ni_favorites (
  ni_id bigint generated always as identity primary key,
  ni_user_id uuid not null references auth.users(id) on delete cascade,
  ni_song_id bigint not null references public.ni_songs(ni_id),
  ni_created_at timestamptz not null default now(),
  unique (ni_user_id, ni_song_id)
);

create table if not exists public.ni_play_logs (
  ni_id bigint generated always as identity primary key,
  ni_user_id uuid references auth.users(id) on delete cascade,  -- null=匿名播放(仅全站统计)
  ni_song_id bigint not null references public.ni_songs(ni_id),
  ni_played_at timestamptz not null default now()
);

-- ============ 2. 索引 ============

create index if not exists ni_idx_songs_singer on public.ni_songs(ni_singer_id);
create index if not exists ni_idx_songs_category on public.ni_songs(ni_category);
create index if not exists ni_idx_ps_playlist on public.ni_playlist_songs(ni_playlist_id);
create index if not exists ni_idx_fav_user on public.ni_favorites(ni_user_id);
create index if not exists ni_idx_logs_user on public.ni_play_logs(ni_user_id);
create index if not exists ni_idx_logs_time on public.ni_play_logs(ni_played_at);

-- ============ 3. RLS 行级安全 ============

alter table public.ni_profiles enable row level security;
alter table public.ni_singers enable row level security;
alter table public.ni_songs enable row level security;
alter table public.ni_playlists enable row level security;
alter table public.ni_playlist_songs enable row level security;
alter table public.ni_favorites enable row level security;
alter table public.ni_play_logs enable row level security;

-- 3.1 公开内容表：所有人可读；写仅经 service_role（Edge Function）
drop policy if exists ni_singers_public_read on public.ni_singers;
create policy ni_singers_public_read on public.ni_singers for select using (true);

drop policy if exists ni_songs_public_read on public.ni_songs;
create policy ni_songs_public_read on public.ni_songs for select using (true);

drop policy if exists ni_playlists_public_read on public.ni_playlists;
create policy ni_playlists_public_read on public.ni_playlists for select using (true);

drop policy if exists ni_playlist_songs_public_read on public.ni_playlist_songs;
create policy ni_playlist_songs_public_read on public.ni_playlist_songs for select using (true);

-- 3.2 用户资料：仅本人读写
drop policy if exists ni_profiles_self_select on public.ni_profiles;
create policy ni_profiles_self_select on public.ni_profiles for select using (ni_id = auth.uid());

drop policy if exists ni_profiles_self_insert on public.ni_profiles;
create policy ni_profiles_self_insert on public.ni_profiles for insert with check (ni_id = auth.uid());

drop policy if exists ni_profiles_self_update on public.ni_profiles;
create policy ni_profiles_self_update on public.ni_profiles for update using (ni_id = auth.uid());

-- 3.3 收藏：仅本人
drop policy if exists ni_favorites_own_select on public.ni_favorites;
create policy ni_favorites_own_select on public.ni_favorites for select using (ni_user_id = auth.uid());

drop policy if exists ni_favorites_own_insert on public.ni_favorites;
create policy ni_favorites_own_insert on public.ni_favorites for insert with check (ni_user_id = auth.uid());

drop policy if exists ni_favorites_own_delete on public.ni_favorites;
create policy ni_favorites_own_delete on public.ni_favorites for delete using (ni_user_id = auth.uid());

-- 3.4 播放日志：仅本人可读可写自己的记录（匿名记录只由全站统计读取，经 service_role）
drop policy if exists ni_play_logs_own_select on public.ni_play_logs;
create policy ni_play_logs_own_select on public.ni_play_logs for select using (ni_user_id = auth.uid());

drop policy if exists ni_play_logs_own_insert on public.ni_play_logs;
create policy ni_play_logs_own_insert on public.ni_play_logs for insert with check (ni_user_id = auth.uid());

drop policy if exists ni_play_logs_own_delete on public.ni_play_logs;
create policy ni_play_logs_own_delete on public.ni_play_logs for delete using (ni_user_id = auth.uid());
