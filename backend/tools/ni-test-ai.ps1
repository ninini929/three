# 文件名: tools/ni-test-ai.ps1
# 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-08
# 说明: T9R Edge Function 真实调用测试。登录拿 demo token（不回显），
#       1) 无 Authorization 期望 401
#       2) chat 期望 200 + reply + 真实歌名 songs
#       3) report 期望 200 + stats
$ErrorActionPreference = 'Continue'
$niBase = 'https://kcrtuxumkuvyygxsochv.supabase.co'
$niFn = "$niBase/functions/v1/ni-ai"
$niAnon = (Get-Content (Join-Path (Split-Path -Parent $PSScriptRoot) '.env') |
  Where-Object { $_ -like 'NI_SUPABASE_ANON_KEY=*' }) -replace 'NI_SUPABASE_ANON_KEY=', ''
$niUa = 'niminghao-cli/1.0'
$niHdr = @{ apikey = $niAnon; 'Content-Type' = 'application/json' }

function niPost($niUrl, $niHeaders, $niJson) {
  try {
    $niR = Invoke-WebRequest -Uri $niUrl -Method Post -Headers $niHeaders -Body $niJson -UserAgent $niUa -UseBasicParsing -TimeoutSec 90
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

# 1) 无 Authorization
$niR1 = niPost $niFn $niHdr '{"ni_action":"chat","ni_prompt":"来点轻音乐"}'
Write-Host ("[1] no-auth  -> " + $niR1.code + "  " + ($niR1.body | Select-Object -First 1).ToString().Substring(0, [Math]::Min(120, $niR1.body.Length)))

# 登录拿 token
$niLogin = niPost "$niBase/auth/v1/token?grant_type=password" ($niHdr.Clone()) '{"email":"ni-demo@example.com","password":"ni_demo123"}'
$niToken = ($niLogin.body | ConvertFrom-Json).access_token
if (-not $niToken) { throw '登录失败: ' + $niLogin.body }
Write-Host "[+] demo token ok (not echoed)"

$niHdr2 = @{ apikey = $niAnon; 'Content-Type' = 'application/json'; Authorization = "Bearer $niToken" }

# 2) chat
$niR2 = niPost $niFn $niHdr2 '{"ni_action":"chat","ni_prompt":"学习的时候来点专注的音乐"}'
$niJ2 = $niR2.body | ConvertFrom-Json
$niSongNames = ($niJ2.data.songs | ForEach-Object { $_.ni_title }) -join '/'
Write-Host ("[2] chat     -> " + $niR2.code + "  code=" + $niJ2.code + "  source=" + $niJ2.data.source + "  kimi_error=" + $niJ2.data.kimi_error)
Write-Host ("    reply: " + $niJ2.data.reply)
Write-Host ("    songs: " + $niSongNames)

# 3) report
$niR3 = niPost $niFn $niHdr2 '{"ni_action":"report"}'
$niJ3 = $niR3.body | ConvertFrom-Json
Write-Host ("[3] report   -> " + $niR3.code + "  code=" + $niJ3.code)
Write-Host ("    stats : plays=" + $niJ3.data.stats.ni_play_count + " hours=" + $niJ3.data.stats.ni_total_hours + " top_singer=" + $niJ3.data.stats.ni_top_singer)
Write-Host ("    reply : " + $niJ3.data.reply)
