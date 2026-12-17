# 文件名: tools/ni-verify-supabase.ps1
# 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-07
# 说明: T1R 远程验收脚本 —— 核验 Supabase 种子数据、RLS 策略、演示账号登录。
#       机密从本地 .env 读取，不打印任何 Key。运行: powershell -File tools\ni-verify-supabase.ps1
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

$EnvFile = Join-Path (Split-Path -Parent $PSScriptRoot) '.env'
Write-Host "env exists: $(Test-Path $EnvFile)"

$Map = @{}
Get-Content $EnvFile -Encoding UTF8 | ForEach-Object {
    $Line = $_.Trim()
    if ($Line -and -not $Line.StartsWith('#') -and $Line.Contains('=')) {
        $I = $Line.IndexOf('=')
        $Map[$Line.Substring(0, $I)] = $Line.Substring($I + 1)
    }
}
$Url = $Map['NI_SUPABASE_URL']
Write-Host "parsed keys: $($Map.Keys -join ',')"
$Anon = $Map['NI_SUPABASE_ANON_KEY']
$Srv = $Map['NI_SUPABASE_SERVICE_ROLE_KEY']

Write-Host '== T1R Supabase 远程验收 ==' -ForegroundColor Cyan
Write-Host "url length: $($Url.Length)"

# ---- 1. 各表行数（service_role） ----
$Tables = @('ni_singers', 'ni_songs', 'ni_playlists', 'ni_playlist_songs', 'ni_profiles', 'ni_favorites', 'ni_play_logs')
foreach ($T in $Tables) {
    try {
        $R = Invoke-WebRequest -UseBasicParsing -Uri "$Url/rest/v1/$T`?select=ni_id" -UserAgent 'niminghao-cli/1.0' `
             -Headers @{ apikey = $Srv; Authorization = "Bearer $Srv" }
        $N = ([array]($R.Content | ConvertFrom-Json)).Count
        Write-Host "1 $T = $N"
    } catch {
        Write-Host "1 $T 读取失败: $($_.Exception.Message)" -ForegroundColor Red
    }
}

# ---- 2. 匿名公开读 ni_songs（RLS 公共读策略） ----
try {
    $R2 = Invoke-WebRequest -UseBasicParsing -Uri "$Url/rest/v1/ni_songs?select=ni_title&ni_id=eq.1" `
          -Headers @{ apikey = $Anon; Authorization = "Bearer $Anon" }
    Write-Host "2 匿名读 ni_songs id=1 -> $($R2.StatusCode) $($R2.Content)"
} catch {
    Write-Host "2 匿名读失败: $($_.Exception.Message)" -ForegroundColor Red
}

# ---- 3. 匿名插入 ni_songs（期望被 RLS 拒绝，4xx） ----
try {
    $R3 = Invoke-WebRequest -UseBasicParsing -Uri "$Url/rest/v1/ni_songs" -Method Post `
          -Headers @{ apikey = $Anon; Authorization = "Bearer $Anon"; 'Content-Type' = 'application/json' } `
          -Body '{"ni_title":"ni_rls_test"}'
    Write-Host "3 匿名插入意外成功 -> $($R3.StatusCode)（RLS 未生效，需检查！）" -ForegroundColor Red
} catch {
    $S3 = if ($_.Exception.Response) { [int]$_.Exception.Response.StatusCode } else { -1 }
    Write-Host "3 匿名插入被拒绝 -> $S3（期望 4xx，RLS 生效）"
}

# ---- 4. 演示账号登录（Supabase Auth） ----
try {
    $B4 = @{ email = 'ni-demo@example.com'; password = 'ni_demo123' } | ConvertTo-Json
    $R4 = Invoke-WebRequest -UseBasicParsing -Uri "$Url/auth/v1/token?grant_type=password" -Method Post `
          -Headers @{ apikey = $Anon; 'Content-Type' = 'application/json' } -Body $B4
    $J4 = $R4.Content | ConvertFrom-Json
    $Tok = $J4.access_token
    Write-Host "4 演示账号登录 -> $($R4.StatusCode)，access_token 前12位: $($Tok.Substring(0,12))..."
} catch {
    Write-Host "4 演示账号登录失败: $($_.Exception.Message) $($_.ErrorDetails.Message)" -ForegroundColor Red
    $Tok = ''
}

# ---- 5. 登录后读自己的收藏（RLS 属主策略，期望 5 条） ----
if ($Tok) {
    try {
        $R5 = Invoke-WebRequest -UseBasicParsing -Uri "$Url/rest/v1/ni_favorites?select=ni_id,ni_song_id" `
              -Headers @{ apikey = $Anon; Authorization = "Bearer $Tok" }
        $J5 = $R5.Content | ConvertFrom-Json
        Write-Host "5 登录用户读 ni_favorites -> $($R5.StatusCode)，共 $([array]$J5.Count) 条（期望 5）"
    } catch {
        Write-Host "5 读收藏失败: $($_.Exception.Message)" -ForegroundColor Red
    }
}

# ---- 6. 未登录读他人数据兜底：匿名读 ni_favorites（期望空数组，RLS 拦截） ----
try {
    $R6 = Invoke-WebRequest -UseBasicParsing -Uri "$Url/rest/v1/ni_favorites?select=ni_id" `
          -Headers @{ apikey = $Anon; Authorization = "Bearer $Anon" }
    $J6 = $R6.Content | ConvertFrom-Json
    Write-Host "6 匿名读 ni_favorites -> $($R6.StatusCode)，共 $([array]($J6 | Measure-Object).Count) 条（期望 0，RLS 拦截）"
} catch {
    Write-Host "6 匿名读收藏失败: $($_.Exception.Message)" -ForegroundColor Red
}
