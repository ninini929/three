# 文件名: tools/ni-test-admin.ps1
# 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-08
# 说明: T10R ni-admin 真实调用测试。token 只在脚本内读取不回显。
#       1) 无 token -> 401   2) demo -> 403   3) admin list 分页+搜索
#       4) admin create/update/delete 真实写库（测试数据用完即删）
#       5) stats 真实统计
$ErrorActionPreference = 'Continue'
$niRoot = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
$niMap = @{}
# 显式 UTF8：PS5 子进程默认 GBK，UTF-8 中文尾字节可能吞掉换行导致行合并（T10R 实测坑）
$niEnvLines = @(Get-Content (Join-Path $niRoot '.env') -Encoding UTF8)
foreach ($niLine in $niEnvLines) {
  if ($niLine -match '^([A-Z_]+)=(.*)$') { $niMap[$Matches[1]] = $Matches[2] }
}
$niBase = $niMap['NI_SUPABASE_URL']
$niFn = "$niBase/functions/v1/ni-admin"
Write-Host ("[debug] env keys=" + ($niMap.Keys -join ',') + "  url-len=" + $niBase.Length)
$niAnon = $niMap['NI_SUPABASE_ANON_KEY']
$niHdr = @{ apikey = $niAnon; 'Content-Type' = 'application/json' }

function niPost($niUrl, $niHeaders, $niJson) {
  try {
    $niR = Invoke-WebRequest -Uri $niUrl -Method Post -Headers $niHeaders -Body ([Text.Encoding]::UTF8.GetBytes($niJson)) -UserAgent 'niminghao-cli/1.0' -UseBasicParsing -TimeoutSec 90
    return @{ code = $niR.StatusCode; body = $niR.Content }
  } catch {
    $niResp = $_.Exception.Response
    if ($niResp) {
      $niSr = New-Object IO.StreamReader($niResp.GetResponseStream())
      return @{ code = [int]$niResp.StatusCode; body = $niSr.ReadToEnd() }
    }
    return @{ code = 0; body = $_.Exception.Message }
  }
}

function niLogin($niEmail, $niPwd) {
  $niR = niPost "$niBase/auth/v1/token?grant_type=password" $niHdr ('{"email":"' + $niEmail + '","password":"' + $niPwd + '"}')
  return (($niR.body | ConvertFrom-Json).access_token)
}

# 1) 无 token
$niR1 = niPost $niFn $niHdr '{"ni_action":"list","ni_entity":"songs","ni_params":{"page":1,"page_size":10}}'
Write-Host ("[1] no-auth -> " + $niR1.code + "  " + $niR1.body)

# 2) demo（非管理员）
$niDemoToken = niLogin 'ni-demo@example.com' 'ni_demo123'
$niHdr2 = @{ apikey = $niAnon; 'Content-Type' = 'application/json'; Authorization = "Bearer $niDemoToken" }
$niR2 = niPost $niFn $niHdr2 '{"ni_action":"list","ni_entity":"songs","ni_params":{"page":1}}'
Write-Host ("[2] demo    -> " + $niR2.code + "  " + $niR2.body)

# 3) admin list 分页 + 搜索
$niAdminToken = niLogin 'ni-admin@example.com' 'ni_admin123'
if (-not $niAdminToken) { throw 'admin 登录失败' }
$niHdr3 = @{ apikey = $niAnon; 'Content-Type' = 'application/json'; Authorization = "Bearer $niAdminToken" }
$niR3 = niPost $niFn $niHdr3 '{"ni_action":"list","ni_entity":"songs","ni_params":{"page":1,"page_size":10}}'
$niJ3 = $niR3.body | ConvertFrom-Json
Write-Host ("[3] list    -> " + $niR3.code + "  total=" + $niJ3.data.total + "  rows=" + $niJ3.data.list.Count + "  first=" + $niJ3.data.list[0].ni_title)
$niR3b = niPost $niFn $niHdr3 '{"ni_action":"list","ni_entity":"singers","ni_params":{"page":1,"page_size":5,"kw":"周"}}'
$niJ3b = $niR3b.body | ConvertFrom-Json
Write-Host ("[3b] search -> " + $niR3b.code + "  total=" + $niJ3b.data.total + "  names=" + (($niJ3b.data.list | ForEach-Object { $_.ni_name }) -join '/'))

# 4) create / update / delete（测试数据用完即删）
$niCreate = niPost $niFn $niHdr3 ('{"ni_action":"create","ni_entity":"songs","ni_params":{"ni_data":{"ni_title":"ni-测试歌曲-X","ni_singer_id":13,"ni_cover":"assets/images/ni-cover-13.svg","ni_audio":"assets/audio/ni-song-13.wav","ni_album":"ni-测试专辑","ni_category":"电子音乐","ni_duration":4,"ni_play_count":1}}}')
$niJ4 = $niCreate.body | ConvertFrom-Json
$niNewId = $niJ4.data.row.ni_id
Write-Host ("[4a] create -> " + $niCreate.code + "  id=" + $niNewId + "  title=" + $niJ4.data.row.ni_title)

$niUpdate = niPost $niFn $niHdr3 ('{"ni_action":"update","ni_entity":"songs","ni_params":{"ni_id":' + $niNewId + ',"ni_data":{"ni_title":"ni-测试歌曲-X改","ni_play_count":99}}}')
$niJ4b = $niUpdate.body | ConvertFrom-Json
Write-Host ("[4b] update -> " + $niUpdate.code + "  title=" + $niJ4b.data.row.ni_title + "  play=" + $niJ4b.data.row.ni_play_count)

$niDelete = niPost $niFn $niHdr3 ('{"ni_action":"delete","ni_entity":"songs","ni_params":{"ni_id":' + $niNewId + '}}')
$niJ4c = $niDelete.body | ConvertFrom-Json
Write-Host ("[4c] delete -> " + $niDelete.code + "  removed=" + $niJ4c.data.row.ni_title)

# 复核：list 中应已消失
$niVerify = niPost $niFn $niHdr3 '{"ni_action":"list","ni_entity":"songs","ni_params":{"page":1,"page_size":50,"kw":"ni-测试"}}'
$niJ4d = $niVerify.body | ConvertFrom-Json
Write-Host ("[4d] verify -> total=" + $niJ4d.data.total + "（应为0）")

# 5) stats
$niR5 = niPost $niFn $niHdr3 '{"ni_action":"stats"}'
$niJ5 = $niR5.body | ConvertFrom-Json
$niT = $niJ5.data.ni_totals
Write-Host ("[5] stats   -> " + $niR5.code + "  songs=" + $niT.ni_songs + " singers=" + $niT.ni_singers + " playlists=" + $niT.ni_playlists + " users=" + $niT.ni_users + " favs=" + $niT.ni_favorites + " logs=" + $niT.ni_play_logs)
Write-Host ("    cats   = " + (($niJ5.data.ni_category_dist | ForEach-Object { $_.ni_category + ':' + $_.ni_count }) -join ' '))
Write-Host ("    days   = " + (($niJ5.data.ni_daily_plays | ForEach-Object { $_.ni_date.Substring(5) + ':' + $_.ni_count }) -join ' '))
