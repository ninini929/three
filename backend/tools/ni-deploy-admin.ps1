# 文件名: tools/ni-deploy-admin.ps1
# 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-08
# 说明: T10R 部署 ni-admin Edge Function（密钥只从 .env 脚本内读取）。
$ErrorActionPreference = 'Continue'
$niRoot = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
$niMap = @{}
Get-Content (Join-Path $niRoot '.env') | ForEach-Object {
  if ($_ -match '^([A-Z_]+)=(.*)$') { $niMap[$Matches[1]] = $Matches[2] }
}
$env:SUPABASE_ACCESS_TOKEN = $niMap['NI_SUPABASE_ACCESS_TOKEN']

Write-Host 'deploy ni-admin ...'
Push-Location (Join-Path $niRoot 'backend'); supabase functions deploy ni-admin --no-verify-jwt --remote=kcrtuxumkuvyygxsochv --yes *> $env:TEMP\ni-deploy-admin.log; Pop-Location
Write-Host "exit=$LASTEXITCODE"
if ($LASTEXITCODE -ne 0) { Get-Content "$env:TEMP\ni-deploy-admin.log" | Select-Object -Last 20; throw 'deploy 失败' }
Get-Content "$env:TEMP\ni-deploy-admin.log" | Select-Object -Last 4
