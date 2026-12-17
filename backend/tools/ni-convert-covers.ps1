# 文件名: tools/ni-convert-covers.ps1
# 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-11
# 说明: 封面体积优化（用户要求 050）：assets/images/covers/ 下 81 张专辑 jpg + 8 张歌单拼图 jpg
#       转为 webp（约 -60%），转换后删除 jpg 原件；DB 路径更新由
#       supabase/ni-cover-webp.sql（tools/ni-exec-cover-webp.ps1 执行）完成。
$niTemp = $env:TEMP
if (-not $niTemp) { $niTemp = 'C:\Users\nimin\AppData\Local\Temp' }
$niFf = Join-Path $niTemp 'ni-tools\node_modules\ffmpeg-static\ffmpeg.exe'
if (-not (Test-Path $niFf)) { Write-Error 'ffmpeg.exe missing'; exit 1 }
$niDir = 'frontend\assets\images\covers'
$niJpgs = Get-ChildItem $niDir -Filter '*.jpg'
Write-Output ("jpg files: " + $niJpgs.Count)
$niFail = 0
foreach ($niF in $niJpgs) {
  $niWebp = Join-Path $niDir ($niF.BaseName + '.webp')
  & $niFf -y -loglevel error -i $niF.FullName -c:v libwebp -q:v 72 $niWebp
  if ((Test-Path $niWebp) -and ((Get-Item $niWebp).Length -gt 1024)) {
    Remove-Item $niF.FullName -Force
  } else {
    $niFail++
    Write-Output ($niF.Name + ' FAILED (保留 jpg)')
  }
}
Write-Output ('---- failed: ' + $niFail)
$niW = (Get-ChildItem $niDir -Filter '*.webp' | Measure-Object Length -Sum).Sum
$niJ = (Get-ChildItem $niDir -Filter '*.jpg' | Measure-Object Length -Sum).Sum
Write-Output ('webp total: ' + [math]::Round($niW / 1MB, 2) + 'MB, jpg left: ' + [math]::Round($niJ / 1MB, 2) + 'MB')
