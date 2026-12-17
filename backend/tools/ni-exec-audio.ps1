# 文件名: tools/ni-exec-audio.ps1
# 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-10
# 说明: 执行 supabase/ni-audio-preview.sql（原版 30 秒试听入库，用户要求 046）。
$ErrorActionPreference = 'Stop'
$niRoot = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$niEnv = Get-Content (Join-Path $niRoot '.env') -Encoding UTF8
$niToken = ($niEnv | Where-Object { $_ -like 'NI_SUPABASE_ACCESS_TOKEN=*' }) -replace '^NI_SUPABASE_ACCESS_TOKEN=', ''
if (-not $niToken) { Write-Error '.env 缺少 NI_SUPABASE_ACCESS_TOKEN'; exit 1 }
$niRef = 'kcrtuxumkuvyygxsochv'
$niSql = [System.IO.File]::ReadAllText((Join-Path $niRoot 'backend\supabase\ni-audio-preview.sql'), [System.Text.Encoding]::UTF8)
$niBody = [System.Text.Encoding]::UTF8.GetBytes((@{ query = $niSql } | ConvertTo-Json -Depth 5))
try {
  $niRes = Invoke-RestMethod `
    -Uri "https://api.supabase.com/v1/projects/$niRef/database/query" `
    -Method Post `
    -Headers @{ Authorization = "Bearer $niToken"; 'Content-Type' = 'application/json' } `
    -Body $niBody
  Write-Output 'SQL executed OK'
} catch {
  Write-Output ('FAILED: ' + $_.Exception.Message)
  if ($_.ErrorDetails) { Write-Output $_.ErrorDetails.Message }
  exit 1
}
