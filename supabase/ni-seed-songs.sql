-- 文件名: supabase/ni-seed-songs.sql
-- 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-08
-- 说明: 扩充歌曲库（T16）。在 ni-seed.sql 基础上新增 41 首歌（总数 81），
--       音频复用 assets/audio/ni-song-1~40.wav，封面复用 ni-song-1~64.svg。
--       幂等：按 ni_title 查重，已存在的歌不重复插入；不清空任何表。
--       执行方式: Supabase Dashboard → SQL Editor → 粘贴本文件全部内容 → Run。

insert into public.ni_songs (ni_title, ni_singer_id, ni_album, ni_duration, ni_cover, ni_audio, ni_category, ni_play_count)
select v.ni_title, s.ni_id, v.ni_album, v.ni_duration, v.ni_cover, v.ni_audio, v.ni_category, v.ni_play_count
from (values
  ('搁浅','周杰伦','七里香',245,'assets/images/ni-song-1.svg','assets/audio/ni-song-1.wav','华语流行',521300),
  ('简单爱','周杰伦','范特西',268,'assets/images/ni-song-2.svg','assets/audio/ni-song-2.wav','华语流行',883600),
  ('龙卷风','周杰伦','Jay',241,'assets/images/ni-song-3.svg','assets/audio/ni-song-3.wav','华语流行',662400),
  ('安静','周杰伦','八度空间',259,'assets/images/ni-song-4.svg','assets/audio/ni-song-4.wav','华语流行',597800),
  ('蒲公英的约定','周杰伦','我很忙',284,'assets/images/ni-song-5.svg','assets/audio/ni-song-5.wav','华语流行',543900),
  ('曹操','林俊杰','曹操',246,'assets/images/ni-song-6.svg','assets/audio/ni-song-6.wav','华语流行',712300),
  ('小酒窝','林俊杰','JJ陆',215,'assets/images/ni-song-7.svg','assets/audio/ni-song-7.wav','华语流行',826500),
  ('背对背拥抱','林俊杰','100天',232,'assets/images/ni-song-8.svg','assets/audio/ni-song-8.wav','华语流行',458700),
  ('一千年以后','林俊杰','编号89757',278,'assets/images/ni-song-9.svg','assets/audio/ni-song-9.wav','华语流行',695400),
  ('倒数','邓紫棋','摩天动物园',222,'assets/images/ni-song-10.svg','assets/audio/ni-song-10.wav','华语流行',733600),
  ('我的秘密','邓紫棋','Xposed',237,'assets/images/ni-song-11.svg','assets/audio/ni-song-11.wav','华语流行',516200),
  ('来自天堂的魔鬼','邓紫棋','新的心跳',251,'assets/images/ni-song-12.svg','assets/audio/ni-song-12.wav','华语流行',628400),
  ('浮夸','陈奕迅','U87',275,'assets/images/ni-song-13.svg','assets/audio/ni-song-13.wav','粤语经典',811500),
  ('红玫瑰','陈奕迅','认了吧',259,'assets/images/ni-song-14.svg','assets/audio/ni-song-14.wav','粤语经典',902300),
  ('好久不见','陈奕迅','认了吧',243,'assets/images/ni-song-15.svg','assets/audio/ni-song-15.wav','粤语经典',788900),
  ('丑八怪','薛之谦','意外',255,'assets/images/ni-song-16.svg','assets/audio/ni-song-16.wav','华语流行',856700),
  ('你还要我怎样','薛之谦','意外',249,'assets/images/ni-song-17.svg','assets/audio/ni-song-17.wav','华语流行',731200),
  ('动物世界','薛之谦','渡',267,'assets/images/ni-song-18.svg','assets/audio/ni-song-18.wav','华语流行',588600),
  ('Willow','Taylor Swift','Evermore',231,'assets/images/ni-song-19.svg','assets/audio/ni-song-19.wav','欧美',412300),
  ('Cardigan','Taylor Swift','Folklore',259,'assets/images/ni-song-20.svg','assets/audio/ni-song-20.wav','欧美',498600),
  ('Style','Taylor Swift','1989',231,'assets/images/ni-song-21.svg','assets/audio/ni-song-21.wav','欧美',523100),
  ('Photograph','Ed Sheeran','x (Multiply)',258,'assets/images/ni-song-22.svg','assets/audio/ni-song-22.wav','欧美',611400),
  ('Castle on the Hill','Ed Sheeran','÷ (Divide)',261,'assets/images/ni-song-23.svg','assets/audio/ni-song-23.wav','欧美',389200),
  ('Everything I Wanted','Billie Eilish','Everything I Wanted',245,'assets/images/ni-song-24.svg','assets/audio/ni-song-24.wav','欧美',456800),
  ('Lovely','Billie Eilish','Lovely',200,'assets/images/ni-song-1.svg','assets/audio/ni-song-25.wav','欧美',671300),
  ('情人','Beyond','乐与怒',294,'assets/images/ni-song-2.svg','assets/audio/ni-song-26.wav','粤语经典',702500),
  ('谁伴我闯荡','Beyond','命运派对',288,'assets/images/ni-song-3.svg','assets/audio/ni-song-27.wav','粤语经典',497300),
  ('岁月无声','Beyond','继续革命',306,'assets/images/ni-song-4.svg','assets/audio/ni-song-28.wav','粤语经典',356800),
  ('每天爱你多一些','张学友','情不禁',272,'assets/images/ni-song-5.svg','assets/audio/ni-song-29.wav','粤语经典',641700),
  ('遥远的她','张学友','遥远的她',281,'assets/images/ni-song-6.svg','assets/audio/ni-song-30.wav','粤语经典',518400),
  ('人间','王菲','王菲',248,'assets/images/ni-song-7.svg','assets/audio/ni-song-31.wav','华语流行',423600),
  ('容易受伤的女人','王菲','Coming Home',263,'assets/images/ni-song-8.svg','assets/audio/ni-song-32.wav','粤语经典',607300),
  ('恋爱ing','五月天','为爱而生',233,'assets/images/ni-song-9.svg','assets/audio/ni-song-33.wav','摇滚',726500),
  ('知足','五月天','知足 Just My Pride',279,'assets/images/ni-song-10.svg','assets/audio/ni-song-34.wav','摇滚',663200),
  ('拥抱','五月天','第一张创作专辑',296,'assets/images/ni-song-11.svg','assets/audio/ni-song-35.wav','摇滚',438700),
  ('Sing Me To Sleep','Alan Walker','Different World',193,'assets/images/ni-song-12.svg','assets/audio/ni-song-36.wav','电子音乐',589400),
  ('The Spectre','Alan Walker','Different World',232,'assets/images/ni-song-13.svg','assets/audio/ni-song-37.wav','电子音乐',492600),
  ('千与千寻','久石让','千与千寻原声带',257,'assets/images/ni-song-14.svg','assets/audio/ni-song-38.wav','轻音乐',811900),
  ('龙猫','久石让','龙猫原声带',236,'assets/images/ni-song-15.svg','assets/audio/ni-song-39.wav','轻音乐',536400),
  ('Permission to Dance','BTS 防弹少年团','Butter',191,'assets/images/ni-song-16.svg','assets/audio/ni-song-40.wav','日韩',775800),
  ('Boy With Luv','BTS 防弹少年团','Map of the Soul: Persona',229,'assets/images/ni-song-17.svg','assets/audio/ni-song-1.wav','日韩',683200)
) as v(ni_title,ni_singer,ni_album,ni_duration,ni_cover,ni_audio,ni_category,ni_play_count)
join public.ni_singers s on s.ni_name = v.ni_singer
where not exists (
  select 1 from public.ni_songs t where t.ni_title = v.ni_title
);
