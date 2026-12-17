# 文件名: tools/ni-exec-real-assets.ps1
# 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-10
# 说明: 通过 Supabase Management API（access token）执行 supabase/ni-real-assets.sql：
#       将专辑原版封面路径（本地 covers/）与原版歌词写入 ni_songs（用户要求 045）。
#       用法: powershell -ExecutionPolicy Bypass -File tools\ni-exec-real-assets.ps1
$ErrorActionPreference = 'Stop'
$niRoot = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$niEnv = Get-Content (Join-Path $niRoot '.env') -Encoding UTF8
$niToken = ($niEnv | Where-Object { $_ -like 'NI_SUPABASE_ACCESS_TOKEN=*' }) -replace '^NI_SUPABASE_ACCESS_TOKEN=', ''
if (-not $niToken) { Write-Error '.env 缺少 NI_SUPABASE_ACCESS_TOKEN'; exit 1 }
$niRef = 'kcrtuxumkuvyygxsochv'
$niSql = [System.IO.File]::ReadAllText((Join-Path $niRoot 'backend\supabase\ni-real-assets.sql'), [System.Text.Encoding]::UTF8)

# PS5 的 Invoke-RestMethod 对字符串 body 默认按 Latin-1 编码，中文会乱码，必须用 UTF-8 字节
$niBody = [System.Text.Encoding]::UTF8.GetBytes((@{ query = $niSql } | ConvertTo-Json -Depth 5))
try {
  $niRes = Invoke-RestMethod `
    -Uri "https://api.supabase.com/v1/projects/$niRef/database/query" `
    -Method Post `
    -Headers @{ Authorization = "Bearer $niToken"; 'Content-Type' = 'application/json' } `
    -Body $niBody
  Write-Output 'SQL executed OK'
  Write-Output ($niRes | ConvertTo-Json -Depth 5 -Compress)
} catch {
  Write-Output ('FAILED: ' + $_.Exception.Message)
  if ($_.ErrorDetails) { Write-Output $_.ErrorDetails.Message }
  exit 1
}
