# 文件名: tools/ni-exec-avatars-playlists.ps1
# 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-11
# 说明: 素材统一入库（用户要求 050）：
#       1) 歌手头像 ni_singers.ni_avatar = 该歌手播放量最高歌曲的 ni_cover（真专辑图做头像）
#       2) 歌单封面 ni_playlists.ni_cover = assets/images/covers/ni-playlist-N.jpg（前 4 首封面 2x2 拼图，本地合成）
$ErrorActionPreference = 'Stop'
$niRoot = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$niEnv = Get-Content (Join-Path $niRoot '.env') -Encoding UTF8
$niToken = ($niEnv | Where-Object { $_ -like 'NI_SUPABASE_ACCESS_TOKEN=*' }) -replace '^NI_SUPABASE_ACCESS_TOKEN=', ''
if (-not $niToken) { Write-Error '.env 缺少 NI_SUPABASE_ACCESS_TOKEN'; exit 1 }
$niRef = 'kcrtuxumkuvyygxsochv'

$niSql1 = @'
-- 歌手头像：该歌手播放量最高歌曲的封面
update ni_singers s
set ni_avatar = (
  select so.ni_cover from ni_songs so
  where so.ni_singer_id = s.ni_id
  order by so.ni_play_count desc
  limit 1
)
'@

# 歌单拼图封面路径（本地合成文件，tools/ni-composite-playlists.js 生成）
$niSqlParts = @()
$niPlaylistIds = @(Get-ChildItem (Join-Path $niRoot 'frontend\assets\images\covers') -Filter 'ni-playlist-*.jpg' | ForEach-Object {
  if ($_.Name -match 'ni-playlist-(\d+)\.jpg') { [int]$Matches[1] }
})
foreach ($niPid in $niPlaylistIds) {
  $niSqlParts += "update ni_playlists set ni_cover = 'assets/images/covers/ni-playlist-$niPid.jpg' where ni_id = $niPid;"
}
$niSql2 = $niSqlParts -join "`n`n"
if (-not $niSql2) { $niSql2 = 'select 1' }

$niBody = [System.Text.Encoding]::UTF8.GetBytes((@{ query = $niSql1 } | ConvertTo-Json -Depth 5))
try {
  $niRes = Invoke-RestMethod `
    -Uri "https://api.supabase.com/v1/projects/$niRef/database/query" `
    -Method Post `
    -Headers @{ Authorization = "Bearer $niToken"; 'Content-Type' = 'application/json' } `
    -Body $niBody
  Write-Output 'singer avatars OK'
} catch {
  Write-Output ('AVATAR FAILED: ' + $_.Exception.Message)
  if ($_.ErrorDetails) { Write-Output $_.ErrorDetails.Message }
}

$niBody2 = [System.Text.Encoding]::UTF8.GetBytes((@{ query = $niSql2 } | ConvertTo-Json -Depth 5))
try {
  $niRes2 = Invoke-RestMethod `
    -Uri "https://api.supabase.com/v1/projects/$niRef/database/query" `
    -Method Post `
    -Headers @{ Authorization = "Bearer $niToken"; 'Content-Type' = 'application/json' } `
    -Body $niBody2
  Write-Output ('playlist covers OK: ' + $niPlaylistIds.Count + ' rows')
} catch {
  Write-Output ('PLAYLIST FAILED: ' + $_.Exception.Message)
  if ($_.ErrorDetails) { Write-Output $_.ErrorDetails.Message }
}
