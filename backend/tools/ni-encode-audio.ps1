# 文件名: tools/ni-encode-audio.ps1
# 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-11
# 说明: 音频体积优化（用户要求 050）：81 段 30 秒试听由 256kbps 立体声重编码为
#       64kbps 单声道 AAC（约 79MB -> 19MB），原地替换（文件名不变，DB 无需更新）。
#       ffmpeg 使用 %TEMP%/ni-tools/node_modules/ffmpeg-static（npm --no-save，不进仓库）。
$niRoot = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
if (-not $niRoot -or -not (Test-Path (Join-Path $niRoot 'assets'))) { $niRoot = (Get-Location).Path }
# 兜底：中文路径经 ANSI 误读时退回当前目录（从项目根执行）
if (-not (Test-Path (Join-Path $niRoot 'frontend\assets\audio'))) { $niRoot = (Get-Location).Path }
$niFf = Join-Path $env:TEMP 'ni-tools\node_modules\ffmpeg-static\ffmpeg.exe'
if (-not (Test-Path $niFf)) { Write-Error 'ffmpeg.exe missing'; exit 1 }
$niDir = Join-Path $niRoot 'frontend\assets\audio'
$niFiles = Get-ChildItem $niDir -Filter 'ni-audio-*.m4a'
Write-Output ("total files: " + $niFiles.Count)
$niFail = 0
foreach ($niF in $niFiles) {
  $niTmp = Join-Path $niDir ($niF.Name + '.tmp.m4a')
  & $niFf -y -loglevel error -i $niF.FullName -ac 1 -c:a aac -b:a 64k $niTmp
  if (Test-Path $niTmp) {
    $niOld = [math]::Round($niF.Length / 1KB)
    Move-Item -Force $niTmp $niF.FullName
    $niNew = [math]::Round((Get-Item $niF.FullName).Length / 1KB)
    Write-Output ($niF.Name + ' ' + $niOld + 'KB -> ' + $niNew + 'KB')
  } else { $niFail++; Write-Output ($niF.Name + ' FAILED') }
}
Write-Output ('---- failed: ' + $niFail)
# 旧 4 秒 wav 仅听书页曾使用（现已换 m4a），删除（050）
$niWavs = Get-ChildItem $niDir -Filter 'ni-song-*.wav'
Write-Output ("wav files: " + $niWavs.Count)
$niWavs | ForEach-Object { Remove-Item $_.FullName -Force }
Write-Output 'wavs removed'
# 汇总
$niTotal = (Get-ChildItem $niDir -Filter 'ni-audio-*.m4a' | Measure-Object Length -Sum).Sum
Write-Output ('audio total now: ' + [math]::Round($niTotal / 1MB, 2) + 'MB')
