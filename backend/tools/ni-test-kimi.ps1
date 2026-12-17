# 文件名: tools/ni-test-kimi.ps1
# 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-08
# 说明: 本地直测 Kimi API Key 有效性。Key 只在脚本内读取，绝不回显。
$ErrorActionPreference = 'Continue'
$niMap = @{}
Get-Content (Join-Path (Split-Path -Parent $PSScriptRoot) '.env') | ForEach-Object {
  if ($_ -match '^([A-Z_]+)=(.*)$') { $niMap[$Matches[1]] = $Matches[2] }
}
$niBody = '{"model":"kimi-k3","messages":[{"role":"user","content":"say hi"}]}'
try {
  # 先探 /v1/models（区分：401=鉴权失败，404=路径/网关错）
  $niModelsUrl = $niMap['NI_KIMI_BASE_URL'] -replace '/chat/completions$', '/models'
  try {
    $niM = Invoke-WebRequest -Uri $niModelsUrl -Method Get `
      -Headers @{ Authorization = "Bearer $($niMap['NI_KIMI_API_KEY'])" } `
      -UserAgent 'niminghao-cli/1.0' -UseBasicParsing -TimeoutSec 60
    Write-Host "GET /v1/models -> HTTP $($niM.StatusCode)"
    Write-Host (($niM.Content.Substring(0, [Math]::Min(200, $niM.Content.Length))))
  } catch {
    $niMr = $_.Exception.Response
    $niMsr = New-Object IO.StreamReader($niMr.GetResponseStream())
    $niMerr = $niMsr.ReadToEnd()
    Write-Host "GET /v1/models -> HTTP $([int]$niMr.StatusCode)  body: $($niMerr.Substring(0, [Math]::Min(200, $niMerr.Length)))"
  }
  # 列出全部模型 id（供选择）
  try {
    $niM2 = Invoke-WebRequest -Uri $niModelsUrl -Method Get `
      -Headers @{ Authorization = "Bearer $($niMap['NI_KIMI_API_KEY'])" } `
      -UserAgent 'niminghao-cli/1.0' -UseBasicParsing -TimeoutSec 60
    Write-Host ("models: " + ((($niM2.Content | ConvertFrom-Json).data | ForEach-Object { $_.id }) -join ', '))
  } catch { }

  $niR = Invoke-WebRequest -Uri $niMap['NI_KIMI_BASE_URL'] -Method Post `
    -Headers @{ Authorization = "Bearer $($niMap['NI_KIMI_API_KEY'])"; 'Content-Type' = 'application/json' } `
    -Body ([Text.Encoding]::UTF8.GetBytes($niBody)) -UserAgent 'niminghao-cli/1.0' -UseBasicParsing -TimeoutSec 60
  Write-Host "HTTP $($niR.StatusCode)  KEY-OK"
  $niC = ($niR.Content | ConvertFrom-Json).choices[0].message.content
  Write-Host ("reply: " + $niC)
} catch {
  $niResp = $_.Exception.Response
  if ($niResp) {
    $niSr = New-Object IO.StreamReader($niResp.GetResponseStream())
    $niErr = $niSr.ReadToEnd()
    Write-Host "HTTP $([int]$niResp.StatusCode)  KEY-FAIL"
    Write-Host ($niErr.Substring(0, [Math]::Min(300, $niErr.Length)))
  } else {
    Write-Host ("NET-FAIL: " + $_.Exception.Message)
  }
}
