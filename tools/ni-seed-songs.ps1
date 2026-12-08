# 文件名: tools/ni-seed-songs.ps1
# 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-08
# 说明: 扩充歌曲库（T16）。读取 .env 的 service_role key，经 Supabase REST
#       向 ni_songs 插入 41 首新歌（按标题查重幂等）。
#       用法: powershell -ExecutionPolicy Bypass -File tools\ni-seed-songs.ps1
$ErrorActionPreference = 'Stop'
$niRoot = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$niEnv = Get-Content (Join-Path $niRoot '.env') -Encoding UTF8
$niUrl  = ($niEnv | Where-Object { $_ -like 'NI_SUPABASE_URL=*' }) -replace '^NI_SUPABASE_URL=', ''
$niKey  = ($niEnv | Where-Object { $_ -like 'NI_SUPABASE_SERVICE_ROLE_KEY=*' }) -replace '^NI_SUPABASE_SERVICE_ROLE_KEY=', ''
$niHdr = @{ apikey = $niKey; Authorization = "Bearer $niKey"; 'Content-Type' = 'application/json' }

# 1. 歌手 id 映射
$niSingers = Invoke-RestMethod -Uri "$niUrl/rest/v1/ni_singers?select=ni_id,ni_name" -Headers $niHdr
$niMap = @{}
foreach ($niS in $niSingers) { $niMap[$niS.ni_name] = $niS.ni_id }

# 2. 已有歌名集合
$niExisting = Invoke-RestMethod -Uri "$niUrl/rest/v1/ni_songs?select=ni_title&limit=1000" -Headers $niHdr
$niHave = @{}
foreach ($niS in $niExisting) { $niHave[$niS.ni_title] = $true }

# 3. 新歌清单（标题|歌手|专辑|时长|封面|音频|分类|播放量）
$niRows = @(
  @('搁浅','周杰伦','七里香',245,'assets/images/ni-song-41.svg','assets/audio/ni-song-1.wav','华语流行',521300),
  @('简单爱','周杰伦','范特西',268,'assets/images/ni-song-42.svg','assets/audio/ni-song-2.wav','华语流行',883600),
  @('龙卷风','周杰伦','Jay',241,'assets/images/ni-song-43.svg','assets/audio/ni-song-3.wav','华语流行',662400),
  @('安静','周杰伦','八度空间',259,'assets/images/ni-song-44.svg','assets/audio/ni-song-4.wav','华语流行',597800),
  @('蒲公英的约定','周杰伦','我很忙',284,'assets/images/ni-song-45.svg','assets/audio/ni-song-5.wav','华语流行',543900),
  @('曹操','林俊杰','曹操',246,'assets/images/ni-song-46.svg','assets/audio/ni-song-6.wav','华语流行',712300),
  @('小酒窝','林俊杰','JJ陆',215,'assets/images/ni-song-47.svg','assets/audio/ni-song-7.wav','华语流行',826500),
  @('背对背拥抱','林俊杰','100天',232,'assets/images/ni-song-48.svg','assets/audio/ni-song-8.wav','华语流行',458700),
  @('一千年以后','林俊杰','编号89757',278,'assets/images/ni-song-49.svg','assets/audio/ni-song-9.wav','华语流行',695400),
  @('倒数','邓紫棋','摩天动物园',222,'assets/images/ni-song-50.svg','assets/audio/ni-song-10.wav','华语流行',733600),
  @('我的秘密','邓紫棋','Xposed',237,'assets/images/ni-song-51.svg','assets/audio/ni-song-11.wav','华语流行',516200),
  @('来自天堂的魔鬼','邓紫棋','新的心跳',251,'assets/images/ni-song-52.svg','assets/audio/ni-song-12.wav','华语流行',628400),
  @('浮夸','陈奕迅','U87',275,'assets/images/ni-song-53.svg','assets/audio/ni-song-13.wav','粤语经典',811500),
  @('红玫瑰','陈奕迅','认了吧',259,'assets/images/ni-song-54.svg','assets/audio/ni-song-14.wav','粤语经典',902300),
  @('好久不见','陈奕迅','认了吧',243,'assets/images/ni-song-55.svg','assets/audio/ni-song-15.wav','粤语经典',788900),
  @('丑八怪','薛之谦','意外',255,'assets/images/ni-song-56.svg','assets/audio/ni-song-16.wav','华语流行',856700),
  @('你还要我怎样','薛之谦','意外',249,'assets/images/ni-song-57.svg','assets/audio/ni-song-17.wav','华语流行',731200),
  @('动物世界','薛之谦','渡',267,'assets/images/ni-song-58.svg','assets/audio/ni-song-18.wav','华语流行',588600),
  @('Willow','Taylor Swift','Evermore',231,'assets/images/ni-song-59.svg','assets/audio/ni-song-19.wav','欧美',412300),
  @('Cardigan','Taylor Swift','Folklore',259,'assets/images/ni-song-60.svg','assets/audio/ni-song-20.wav','欧美',498600),
  @('Style','Taylor Swift','1989',231,'assets/images/ni-song-61.svg','assets/audio/ni-song-21.wav','欧美',523100),
  @('Photograph','Ed Sheeran','x (Multiply)',258,'assets/images/ni-song-62.svg','assets/audio/ni-song-22.wav','欧美',611400),
  @('Castle on the Hill','Ed Sheeran','÷ (Divide)',261,'assets/images/ni-song-63.svg','assets/audio/ni-song-23.wav','欧美',389200),
  @('Everything I Wanted','Billie Eilish','Everything I Wanted',245,'assets/images/ni-song-64.svg','assets/audio/ni-song-24.wav','欧美',456800),
  @('Lovely','Billie Eilish','Lovely',200,'assets/images/ni-song-1.svg','assets/audio/ni-song-25.wav','欧美',671300),
  @('情人','Beyond','乐与怒',294,'assets/images/ni-song-2.svg','assets/audio/ni-song-26.wav','粤语经典',702500),
  @('谁伴我闯荡','Beyond','命运派对',288,'assets/images/ni-song-3.svg','assets/audio/ni-song-27.wav','粤语经典',497300),
  @('岁月无声','Beyond','继续革命',306,'assets/images/ni-song-4.svg','assets/audio/ni-song-28.wav','粤语经典',356800),
  @('每天爱你多一些','张学友','情不禁',272,'assets/images/ni-song-5.svg','assets/audio/ni-song-29.wav','粤语经典',641700),
  @('遥远的她','张学友','遥远的她',281,'assets/images/ni-song-6.svg','assets/audio/ni-song-30.wav','粤语经典',518400),
  @('人间','王菲','王菲',248,'assets/images/ni-song-7.svg','assets/audio/ni-song-31.wav','华语流行',423600),
  @('容易受伤的女人','王菲','Coming Home',263,'assets/images/ni-song-8.svg','assets/audio/ni-song-32.wav','粤语经典',607300),
  @('恋爱ing','五月天','为爱而生',233,'assets/images/ni-song-9.svg','assets/audio/ni-song-33.wav','摇滚',726500),
  @('知足','五月天','知足 Just My Pride',279,'assets/images/ni-song-10.svg','assets/audio/ni-song-34.wav','摇滚',663200),
  @('拥抱','五月天','第一张创作专辑',296,'assets/images/ni-song-11.svg','assets/audio/ni-song-35.wav','摇滚',438700),
  @('Sing Me To Sleep','Alan Walker','Different World',193,'assets/images/ni-song-12.svg','assets/audio/ni-song-36.wav','电子音乐',589400),
  @('The Spectre','Alan Walker','Different World',232,'assets/images/ni-song-13.svg','assets/audio/ni-song-37.wav','电子音乐',492600),
  @('千与千寻','久石让','千与千寻原声带',257,'assets/images/ni-song-14.svg','assets/audio/ni-song-38.wav','轻音乐',811900),
  @('龙猫','久石让','龙猫原声带',236,'assets/images/ni-song-15.svg','assets/audio/ni-song-39.wav','轻音乐',536400),
  @('Permission to Dance','BTS 防弹少年团','Butter',191,'assets/images/ni-song-16.svg','assets/audio/ni-song-40.wav','日韩',775800),
  @('Boy With Luv','BTS 防弹少年团','Map of the Soul: Persona',229,'assets/images/ni-song-17.svg','assets/audio/ni-song-1.wav','日韩',683200)
)

# 4. 过滤已存在的并分批 POST（每批 20）
$niNew = @()
foreach ($niR in $niRows) {
  if (-not $niHave.ContainsKey($niR[0])) {
    $niNew += , @{
      ni_title = $niR[0]; ni_singer_id = $niMap[$niR[1]]; ni_album = $niR[2]
      ni_duration = $niR[3]; ni_cover = $niR[4]; ni_audio = $niR[5]
      ni_category = $niR[6]; ni_play_count = $niR[7]
    }
  }
}
Write-Output ("total_existing={0} to_insert={1}" -f $niHave.Count, $niNew.Count)
if ($niNew.Count -eq 0) { Write-Output 'no new songs to insert'; exit 0 }

for ($niI = 0; $niI -lt $niNew.Count; $niI += 20) {
  $niBatch = $niNew[$niI..([Math]::Min($niI + 19, $niNew.Count - 1))]
  $niJson = ConvertTo-Json @($niBatch) -Depth 5
  Invoke-RestMethod -Uri "$niUrl/rest/v1/ni_songs" -Method Post -Headers $niHdr -Body $niJson | Out-Null
}
# 5. 校验
$niAfter = Invoke-RestMethod -Uri "$niUrl/rest/v1/ni_songs?select=ni_id&limit=1000" -Headers $niHdr
Write-Output ("done: ni_songs now {0} rows" -f $niAfter.Count)
