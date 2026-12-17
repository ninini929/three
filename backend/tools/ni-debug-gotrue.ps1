# 文件名: tools/ni-debug-gotrue.ps1
# 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-07
# 说明: 诊断 GoTrue 登录 500。自定义 UA 避免机密密钥的浏览器拦截。
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

$EnvFile = Join-Path (Split-Path -Parent $PSScriptRoot) '.env'
$Map = @{}
Get-Content $EnvFile -Encoding UTF8 | ForEach-Object {
    $Line = $_.Trim()
    if ($Line -and -not $Line.StartsWith('#') -and $Line.Contains('=')) {
        $Idx = $Line.IndexOf('=')
        $Map[$Line.Substring(0, $Idx)] = $Line.Substring($Idx + 1)
    }
}
$Url = $Map['NI_SUPABASE_URL']
$Anon = $Map['NI_SUPABASE_ANON_KEY']
$Srv = $Map['NI_SUPABASE_SERVICE_ROLE_KEY']
$UA = 'niminghao-cli/1.0'

Write-Host '--- 1 admin 列出用户 ---'
try {
    $R = Invoke-WebRequest -UseBasicParsing -Uri "$Url/auth/v1/admin/users?per_page=10" `
         -Headers @{ apikey = $Srv; Authorization = "Bearer $Srv" } -UserAgent $UA
    $J = $R.Content | ConvertFrom-Json
    Write-Host "status=$($R.StatusCode) count=$($J.users.Count) emails=$(($J.users | ForEach-Object { $_.email }) -join ', ')"
} catch {
    Write-Host "ERR $($_.Exception.Message)"
    if ($_.ErrorDetails.Message) { Write-Host "body: $($_.ErrorDetails.Message)" }
}

Write-Host '--- 2 admin 创建探针用户 ---'
try {
    $Body = '{"email":"ni-probe@example.com","password":"ni_probe123","email_confirm":true}'
    $R = Invoke-WebRequest -UseBasicParsing -Uri "$Url/auth/v1/admin/users" -Method Post `
         -Headers @{ apikey = $Srv; Authorization = "Bearer $Srv"; 'Content-Type' = 'application/json' } `
         -UserAgent $UA -Body $Body
    Write-Host "status=$($R.StatusCode)"
} catch {
    Write-Host "ERR $($_.Exception.Message)"
    if ($_.ErrorDetails.Message) { Write-Host "body: $($_.ErrorDetails.Message)" }
}

Write-Host '--- 3 探针用户密码登录 ---'
try {
    $Body = '{"email":"ni-probe@example.com","password":"ni_probe123"}'
    $R = Invoke-WebRequest -UseBasicParsing -Uri "$Url/auth/v1/token?grant_type=password" -Method Post `
         -Headers @{ apikey = $Anon; 'Content-Type' = 'application/json' } -UserAgent $UA -Body $Body
    Write-Host "status=$($R.StatusCode) 有access_token=$($R.Content -match 'access_token')"
} catch {
    Write-Host "ERR $($_.Exception.Message)"
    if ($_.ErrorDetails.Message) { Write-Host "body: $($_.ErrorDetails.Message)" }
}

Write-Host '--- 4 SQL直插的演示用户登录 ---'
try {
    $Body = '{"email":"ni-demo@example.com","password":"ni_demo123"}'
    $R = Invoke-WebRequest -UseBasicParsing -Uri "$Url/auth/v1/token?grant_type=password" -Method Post `
         -Headers @{ apikey = $Anon; 'Content-Type' = 'application/json' } -UserAgent $UA -Body $Body
    Write-Host "status=$($R.StatusCode) 有access_token=$($R.Content -match 'access_token')"
} catch {
    Write-Host "ERR $($_.Exception.Message)"
    if ($_.ErrorDetails.Message) { Write-Host "body: $($_.ErrorDetails.Message)" }
}
