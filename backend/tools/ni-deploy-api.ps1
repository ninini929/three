# 文件名: tools/ni-deploy-api.ps1
# 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-10
# 说明: P1#5 部署 ni-api 公开数据统一接口 Edge Function（密钥只从 .env 脚本内读取）。
$ErrorActionPreference = 'Continue'
$niRoot = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
$niMap = @{}
Get-Content (Join-Path $niRoot '.env') | ForEach-Object {
  if ($_ -match '^([A-Z_]+)=(.*)$') { $niMap[$Matches[1]] = $Matches[2] }
}
$env:SUPABASE_ACCESS_TOKEN = $niMap['NI_SUPABASE_ACCESS_TOKEN']

Write-Host 'deploy ni-api ...'
Push-Location (Join-Path $niRoot 'backend'); supabase functions deploy ni-api --no-verify-jwt --remote=kcrtuxumkuvyygxsochv --yes *> $env:TEMP\ni-deploy-api.log; Pop-Location
Write-Host "exit=$LASTEXITCODE"
if ($LASTEXITCODE -ne 0) { Get-Content "$env:TEMP\ni-deploy-api.log" | Select-Object -Last 20; throw 'deploy 失败' }
Get-Content "$env:TEMP\ni-deploy-api.log" | Select-Object -Last 4
