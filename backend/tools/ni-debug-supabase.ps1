# 文件名: tools/ni-debug-supabase.ps1
# 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-07
# 说明: 诊断 service_role 401 与登录 500。不打印任何 Key。
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

$EnvFile = Join-Path (Split-Path -Parent $PSScriptRoot) '.env'
$Map = @{}
Get-Content $EnvFile -Encoding UTF8 | ForEach-Object {
    $Line = $_.Trim()
    if ($Line -and -not $Line.StartsWith('#') -and $Line.Contains('=')) {
        $I = $Line.IndexOf('=')
        $Map[$Line.Substring(0, $I)] = $Line.Substring($I + 1)
    }
}
$Url = $Map['NI_SUPABASE_URL']
$Anon = $Map['NI_SUPABASE_ANON_KEY']
$Srv = $Map['NI_SUPABASE_SERVICE_ROLE_KEY']

Write-Host "srv key 前缀: $($Srv.Substring(0,[Math]::Min(12,$Srv.Length)))... 长度: $($Srv.Length)"

# A. sb_secret 仅作 apikey
try {
    $R = Invoke-WebRequest -UseBasicParsing -Uri "$Url/rest/v1/ni_singers?select=ni_id&limit=1" `
         -Headers @{ apikey = $Srv }
    Write-Host "A apikey-only -> $($R.StatusCode) $($R.Content)"
} catch { Write-Host "A apikey-only -> ERR $($_.Exception.Message)" }

# B. sb_secret 仅作 Bearer
try {
    $R = Invoke-WebRequest -UseBasicParsing -Uri "$Url/rest/v1/ni_singers?select=ni_id&limit=1" `
         -Headers @{ Authorization = "Bearer $Srv" }
    Write-Host "B bearer-only -> $($R.StatusCode) $($R.Content)"
} catch { Write-Host "B bearer-only -> ERR $($_.Exception.Message)" }

# C. 匿名 key 读（对照组，已知成功）
try {
    $R = Invoke-WebRequest -UseBasicParsing -Uri "$Url/rest/v1/ni_singers?select=ni_id&limit=1" `
         -Headers @{ apikey = $Anon; Authorization = "Bearer $Anon" }
    Write-Host "C anon 对照 -> $($R.StatusCode)"
} catch { Write-Host "C anon 对照 -> ERR $($_.Exception.Message)" }

# D. 登录接口错误详情
try {
    $Body = @{ email = 'ni-demo@example.com'; password = 'ni_demo123' } | ConvertTo-Json
    $R = Invoke-WebRequest -UseBasicParsing -Uri "$Url/auth/v1/token?grant_type=password" -Method Post `
         -Headers @{ apikey = $Anon; 'Content-Type' = 'application/json' } -Body $Body
    Write-Host "D login -> $($R.StatusCode)"
} catch {
    Write-Host "D login -> ERR $($_.Exception.Message)"
    if ($_.ErrorDetails.Message) { Write-Host "  body: $($_.ErrorDetails.Message)" }
}

# E. 管理接口查用户是否存在
try {
    $R = Invoke-WebRequest -UseBasicParsing -Uri "$Url/auth/v1/admin/users?page=1&per_page=10" `
         -Headers @{ apikey = $Srv; Authorization = "Bearer $Srv" }
    $J = $R.Content | ConvertFrom-Json
    $Emails = $J.users | ForEach-Object { $_.email }
    Write-Host "E admin users -> $($R.StatusCode), 用户列表: $($Emails -join ', ')"
} catch {
    Write-Host "E admin users -> ERR $($_.Exception.Message)"
    if ($_.ErrorDetails.Message) { Write-Host "  body: $($_.ErrorDetails.Message)" }
}
