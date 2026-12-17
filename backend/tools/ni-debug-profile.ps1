# 文件名: tools/ni-debug-profile.ps1
# 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-08
# 说明: 排查管理员 ni_profiles 行（token 只在脚本内，不回显）。
$ErrorActionPreference = 'Continue'
$niRoot = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
$niMap = @{}
$niEnvLines = @(Get-Content (Join-Path $niRoot '.env') -Encoding UTF8)
foreach ($niLine in $niEnvLines) {
  if ($niLine -match '^([A-Z_]+)=(.*)$') { $niMap[$Matches[1]] = $Matches[2] }
}
$niBase = $niMap['NI_SUPABASE_URL']
$niAnon = $niMap['NI_SUPABASE_ANON_KEY']
$niSvc = $niMap['NI_SUPABASE_SERVICE_ROLE_KEY']
$niHdr = @{ apikey = $niAnon; 'Content-Type' = 'application/json' }
$niUa = 'niminghao-cli/1.0'

# admin 登录
$niR = Invoke-WebRequest -Uri "$niBase/auth/v1/token?grant_type=password" -Method Post -Headers $niHdr -Body '{"email":"ni-admin@example.com","password":"ni_admin123"}' -UserAgent $niUa -UseBasicParsing -TimeoutSec 60
$niJ = $niR.Content | ConvertFrom-Json
$niUserId = $niJ.user.id
Write-Host ("admin user id = " + $niUserId)

# 用 service key 查 profiles（绕过 RLS）
$niSvcHdr = @{ apikey = $niSvc; Authorization = "Bearer $niSvc" }
$niP = Invoke-WebRequest -Uri "$niBase/rest/v1/ni_profiles?select=*" -Headers $niSvcHdr -UserAgent $niUa -UseBasicParsing -TimeoutSec 60
$niP.content | Out-File "$env:TEMP\ni-profiles.json" -Encoding utf8
$niRows = (Get-Content "$env:TEMP\ni-profiles.json" -Encoding UTF8 | ConvertFrom-Json)
$niRows | ForEach-Object {
  Write-Host ("profile: role=" + $_.ni_role + "  user_id=" + $_.ni_user_id + "  match=" + ($_.ni_user_id -eq $niUserId))
}
