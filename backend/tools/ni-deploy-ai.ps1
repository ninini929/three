# 文件名: tools/ni-deploy-ai.ps1
# 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-08
# 说明: T9R 部署脚本。从本地 .env 读取机密并注入（密钥不出现在命令行参数），
#       1) supabase secrets set --env-file（Kimi 相关）
#       2) supabase functions deploy ni-ai --no-verify-jwt
#       脚本内不含任何明文 Key；输出已脱敏。
$ErrorActionPreference = 'Continue'   # CLI 进度写 stderr，不能用 Stop
$niRoot = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
$niEnvPath = Join-Path $niRoot '.env'

# 读取 .env，生成 secrets 临时文件（仅含 KIMI_ 两项，改名去 NI_ 前缀）
$niMap = @{}
Get-Content $niEnvPath | ForEach-Object {
  if ($_ -match '^([A-Z_]+)=(.*)$') { $niMap[$Matches[1]] = $Matches[2] }
}
if (-not $niMap['NI_KIMI_API_KEY']) { throw '.env 缺少 NI_KIMI_API_KEY' }

$niSecretsFile = Join-Path $env:TEMP 'ni-secrets-ai.env'
@"
KIMI_API_KEY=$($niMap['NI_KIMI_API_KEY'])
KIMI_BASE_URL=$($niMap['NI_KIMI_BASE_URL'])
"@ | Out-File $niSecretsFile -Encoding ascii

# CLI 鉴权（access token 只进脚本内环境变量，不进命令行）
$env:SUPABASE_ACCESS_TOKEN = $niMap['NI_SUPABASE_ACCESS_TOKEN']

Write-Host '[1/2] supabase secrets set (from file)...'
supabase secrets set --env-file $niSecretsFile --remote=kcrtuxumkuvyygxsochv --yes *> $env:TEMP\ni-deploy-step1.log
Write-Host "  step1 exit=$LASTEXITCODE"
if ($LASTEXITCODE -ne 0) { Get-Content "$env:TEMP\ni-deploy-step1.log" | Select-Object -Last 15; Remove-Item $niSecretsFile -Force; throw 'secrets set 失败' }

Write-Host '[2/2] supabase functions deploy ni-ai ...'
Push-Location (Join-Path $niRoot 'backend'); supabase functions deploy ni-ai --no-verify-jwt --remote=kcrtuxumkuvyygxsochv --yes *> $env:TEMP\ni-deploy-step2.log; Pop-Location
Write-Host "  step2 exit=$LASTEXITCODE"
if ($LASTEXITCODE -ne 0) { Get-Content "$env:TEMP\ni-deploy-step2.log" | Select-Object -Last 20; Remove-Item $niSecretsFile -Force; throw 'functions deploy 失败' }
Get-Content "$env:TEMP\ni-deploy-step2.log" | Select-Object -Last 8

Remove-Item $niSecretsFile -Force
Write-Host 'DONE'
