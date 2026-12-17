-- 文件名: supabase/ni-real-assets.sql
-- 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-10
-- 说明: 专辑原版封面（本地 assets/images/covers/）与原版歌词（lrclib 抓取）写入 ni_songs。
--       执行方式: powershell -ExecutionPolicy Bypass -File tools\ni-exec-real-assets.ps1

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-35.jpg', ni_lyric = '[00:10.93]You were the shadow to my light, did you feel us?
[00:17.79]Another star, you fade away
[00:21.88]Afraid our aim is out of sight, wanna see us
[00:28.57]Alight
[00:31.05]Where are you now?
[00:36.20]Where are you now?
[00:41.83]Where are you now?
[00:44.54]Was it all in my fantasy?
[00:47.16]Where are you now?
[00:49.69]Were you only imaginary?
[00:53.78]Where are you now?
[00:57.00]Atlantis
[00:59.49]Under the sea, under the sea
[01:04.26]Where are you now?
[01:07.14]Another dream
[01:10.39]The monster''s running wild inside of me
[01:14.49]I''m faded
[01:19.63]I''m faded
[01:23.50]So lost, I''m faded
[01:30.16]I''m faded
[01:34.19]So lost, I''m faded
[01:37.77]These shallow waters never met what I needed
[01:44.09]I''m letting go, a deeper dive
[01:48.44]Eternal silence of the sea, I''m breathing
[01:55.00]Alive
[01:57.61]Where are you now?
[02:03.09]Where are you now?
[02:08.21]Under the bright but faded lights
[02:10.92]You set my heart on fire
[02:13.61]Where are you now?
[02:16.43]Where are you now?
[02:30.65]Where are you now?
[02:34.40]Atlantis
[02:36.33]Under the sea, under the sea
[02:41.52]Where are you now?
[02:44.45]Another dream
[02:47.62]The monster''s running wild inside of me
[02:51.66]I''m faded
[02:57.00]I''m faded
[03:00.89]So lost, I''m faded
[03:07.65]I''m faded
[03:11.58]So lost, I''m faded' where ni_id = 35;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-20.jpg', ni_lyric = '[00:09.69] The club isn''t the best place to find a lover
[00:12.18] So the bar is where I go (mm-mm)
[00:14.83] Me and my friends at the table doing shots
[00:17.06] Drinking fast, and then we talk slow (mm-mm)
[00:19.70] You come over and start up a conversation with just me
[00:22.27] And trust me, I''ll give it a chance now (mm-mm)
[00:24.48] Take my hand, stop, put "Van the Man" on the jukebox
[00:27.21] And then we start to dance
[00:28.97] And now I''m singing like
[00:29.80] Girl, you know I want your love
[00:32.25] Your love was handmade for somebody like me
[00:35.24] Come on now, follow my lead
[00:37.35] I may be crazy, don''t mind me
[00:39.67] Say, "Boy, let''s not talk too much
[00:42.27] Grab on my waist and put that body on me"
[00:45.34] Come on now, follow my lead
[00:47.27] Come, come on now, follow my lead
[00:49.17] (Mm-mm)
[00:50.78] I''m in love with the shape of you
[00:53.13] We push and pull like a magnet do
[00:55.63] Although my heart is falling too
[00:58.18] I''m in love with your body
[01:00.66] Last night you were in my room
[01:03.12] And now my bed sheets smell like you
[01:05.37] Every day discovering something brand new
[01:08.02] Oh, I''m in love with your body
[01:10.06] Oh I, oh I, oh I, oh I
[01:13.10] Oh, I''m in love with your body
[01:14.88] Oh I, oh I, oh I, oh I
[01:18.03] Oh, I''m in love with your body
[01:19.96] Oh I, oh I, oh I, oh I
[01:23.06] Oh, I''m in love with your body
[01:25.01] Every day discovering something brand new
[01:28.39] I''m in love with the shape of you
[01:29.83] One week in we let the story begin
[01:31.92] We''re going out on our first date (mm-mm)
[01:34.37] But you and me are thrifty, so go all-you-can-eat
[01:36.92] Fill up your bag, and I fill up a plate (mm-mm)
[01:39.53] We talk for hours and hours about the sweet and the sour
[01:41.94] And how your family is doing okay (mm-mm)
[01:44.53] And leave and get in a taxi, then kiss in the back seat
[01:47.19] Tell the driver make the radio play
[01:48.79] And I''m singing like
[01:50.19] Girl, you know I want your love
[01:52.26] Your love was handmade for somebody like me
[01:55.36] Come on now, follow my lead
[01:57.23] I may be crazy, don''t mind me
[01:59.54] Say, "Boy, let''s not talk too much
[02:02.24] Grab on my waist and put that body on me"
[02:05.32] Come on now, follow my lead
[02:07.17] Come, come on now, follow my lead
[02:09.18] (Mm-mm)
[02:10.50] I''m in love with the shape of you
[02:13.04] We push and pull like a magnet do
[02:15.60] Although my heart is falling too
[02:18.17] I''m in love with your body
[02:20.56] Last night you were in my room
[02:23.18] And now my bed sheets smell like you
[02:25.27] Every day discovering something brand new
[02:28.13] Oh, I''m in love with your body
[02:30.00] Oh I, oh I, oh I, oh I
[02:33.03] Oh, I''m in love with your body
[02:34.90] Oh I, oh I, oh I, oh I
[02:38.02] Oh, I''m in love with your body
[02:40.03] Oh I, oh I, oh I, oh I
[02:43.04] Oh, I''m in love with your body
[02:45.04] Every day discovering something brand new
[02:48.21] I''m in love with the shape of you
[02:50.16] Come on, be my baby, come on
[02:52.68] Come on, be my baby, come on
[02:55.06] Come on, be my baby, come on
[02:57.69] Come on, be my baby, come on
[03:00.07] Come on, be my baby, come on
[03:02.45] Come on, be my baby, come on
[03:05.08] Come on, be my baby, come on
[03:07.54] Come on, be my baby, come on
[03:10.52] I''m in love with the shape of you
[03:13.12] We push and pull like a magnet do
[03:15.68] Although my heart is falling too
[03:18.17] I''m in love with your body
[03:20.54] Last night you were in my room
[03:23.16] And now my bed sheets smell like you
[03:25.35] Every day discovering something brand new
[03:28.14] Oh, I''m in love with your body
[03:30.20] Come on, be my baby, come on
[03:32.66] Come on, be my baby, come on (I''m in love with your body)
[03:35.21] Come on, be my baby, come on
[03:37.57] Come on, be my baby, come on (oh, I''m in love with your body)
[03:40.23] Come on, be my baby, come on
[03:42.68] Come on, be my baby, come on (I''m in love with your body)
[03:45.11] Every day discovering something brand new
[03:48.14] I''m in love with the shape of you
[03:50.19]' where ni_id = 20;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-1.jpg', ni_lyric = '[00:28.90] 故事的小黃花
[00:32.73] 從出生那年就飄著
[00:36.24] 童年的盪鞦韆
[00:39.26] 隨記憶一直晃到現在
[00:42.89] Re So So Si Do Si La
[00:45.18] So La Si Si Si Si La Si La So
[00:49.80] 吹著前奏望著天空
[00:53.29] 我想起花瓣試著掉落
[00:56.66] 為妳翹課的那一天 花落的那一天
[01:00.54] 教室的那一間 我怎麼看不見
[01:04.19] 消失的下雨天 我好想再淋一遍
[01:10.00] 沒想到失去的勇氣我還留著
[01:16.03] 好想再問一遍 妳會等待還是離開
[01:24.80] 颳風這天 我試過握著妳手
[01:30.36] 但偏偏 雨漸漸 大到我看妳不見
[01:38.89] 還要多久 我才能在妳身邊
[01:45.37] 等到放晴的那天 也許我會比較好一點
[01:52.89] 從前從前 有個人愛妳很久
[01:58.44] 但偏偏 風漸漸 把距離吹得好遠
[02:06.80] 好不容易 又能再多愛一天
[02:13.12] 但故事的最後妳好像還是說了拜拜
[02:22.62] 
[02:33.89] 為妳翹課的那一天 花落的那一天
[02:38.61] 教室的那一間 我怎麼看不見
[02:41.93] 消失的下雨天 我好想再淋一遍
[02:47.80] 沒想到失去的勇氣我還留著
[02:54.23] 好想再問一遍 妳會等待還是離開
[03:02.85] 颳風這天 我試過握著妳手
[03:08.50] 但偏偏 雨漸漸 大到我看妳不見
[03:16.82] 還要多久 我才能在妳身邊
[03:23.22] 等到放晴的那天 也許我會比較好一點
[03:30.95] 從前從前 有個人愛妳很久
[03:36.52] 但偏偏 風漸漸 把距離吹得好遠
[03:44.56] 好不容易 又能再多愛一天
[03:51.20] 但故事的最後妳好像還是說了拜拜
[03:58.49] 颳風這天 我試過握著妳手
[04:01.75] 但偏偏 雨漸漸 大到我看妳不見
[04:05.28] 還要多久 我才能在妳身邊
[04:08.89] 等到放晴的那天 也許我會比較好一點
[04:12.55] 從前從前 有個人愛妳很久
[04:15.64] 但偏偏 雨漸漸 把距離吹得好遠
[04:19.24] 好不容易 又能再多愛一天
[04:22.65] 但故事的最後妳好像還是說了拜
[04:25.67]' where ni_id = 1;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-25.jpg', ni_lyric = '[00:19.41] 今天我寒夜里看雪飘过
[00:25.96] 怀着冷却了的心窝飘远方
[00:32.04] 风雨里追赶 雾里分不清影踪
[00:38.78] 天空海阔你与我 可会变 （谁没在变？）
[00:45.25] 多少次迎着冷眼与嘲笑
[00:51.60] 从没有放弃过心中的理想
[00:57.43] 一刹那恍惚 若有所失的感觉
[01:03.69] 不知不觉已变淡 心里爱 （谁明白我？）
[01:10.34] 原谅我这一生不羁放纵爱自由
[01:17.38] 也会怕有一天会跌倒
[01:23.55] 背弃了理想谁人都可以
[01:29.73] 哪会怕有一天只你共我
[01:35.87] 
[01:44.37] 今天我寒夜里看雪飘过
[01:50.98] 怀着冷却了的心窝飘远方
[01:56.86] 风雨里追赶 雾里分不清影踪
[02:02.97] 天空海阔你与我 可会变 （谁没在变？）
[02:09.37] 原谅我这一生不羁放纵爱自由
[02:16.55] 也会怕有一天会跌倒
[02:22.87] 背弃了理想谁人都可以
[02:29.23] 哪会怕有一天只你共我
[02:34.83] 
[03:10.20] 仍然自由自我 永远高唱我歌
[03:16.83] 走遍千里
[03:21.75] 原谅我这一生不羁放纵爱自由
[03:28.64] 也会怕有一天会跌倒
[03:34.98] 背弃了理想谁人都可以
[03:41.13] 哪会怕有一天只你共我
[03:47.42] 背弃了理想谁人都可以
[03:53.54] 哪会怕有一天只你共我
[03:59.30] 原谅我这一生不羁放纵爱自由
[04:05.98] 也会怕有一天会跌倒
[04:12.27] 背弃了理想谁人都可以
[04:18.43] 哪会怕有一天只你共我
[04:26.53]' where ni_id = 25;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-12.jpg', ni_lyric = '[00:22.15] 都是勇敢的
[00:28.58] 你額頭的傷口 你的不同 你犯的錯
[00:36.63] 都不必隱藏
[00:43.19] 你破舊的玩偶 你的面具 你的自我
[00:51.75] 他們說 要帶著光 馴服每一頭怪獸
[00:58.66] 他們說 要縫好你的傷 沒有人愛小丑
[01:05.81] 為何孤獨不可光榮?
[01:09.08] 人只有不完美 值得歌頌
[01:13.38] 誰說污泥滿身的不算英雄?
[01:20.69] 愛你孤身走暗巷 愛你不跪的模樣
[01:24.61] 愛你對峙過絕望 不肯哭一場
[01:28.10] 愛你破爛的衣裳 卻敢堵命運的槍
[01:31.92] 愛你和我那麼像 缺口都一樣
[01:35.69] 去嗎? 配嗎? 這襤褸的披風
[01:39.46] 戰嗎? 戰啊! 以最卑微的夢
[01:42.92] 致那黑夜中的嗚咽與怒吼
[01:50.23] 誰說站在光裡的才算英雄?
[01:54.95] 
[02:08.75] 他們說 要戒了你的狂 就像擦掉了污垢
[02:16.10] 他們說 要順台階而上 而代價是低頭
[02:23.31] 那就讓我不可乘風
[02:26.64] 你一樣驕傲著 那種孤勇
[02:30.71] 誰說對弈平凡的不算英雄?
[02:38.45] 愛你孤身走暗巷 愛你不跪的模樣
[02:41.93] 愛你對峙過絕望 不肯哭一場
[02:45.77] 愛你破爛的衣裳 卻敢堵命運的槍
[02:49.51] 愛你和我那麼像 缺口都一樣
[02:53.03] 去嗎? 配嗎? 這襤褸的披風
[02:56.82] 戰嗎? 戰啊! 以最卑微的夢
[03:00.43] 致那黑夜中的嗚咽與怒吼
[03:07.71] 誰說站在光裡的才算英雄?
[03:12.44] 你的斑駁與眾不同
[03:19.78] 你的沉默震耳欲聾 (you are the hero)
[03:26.30] 愛你孤身走暗巷 愛你不跪的模樣
[03:30.08] 愛你對峙過絕望 不肯哭一場 (you are the hero)
[03:33.88] 愛你來自於蠻荒 一生不借誰的光
[03:37.45] 你將造你的城邦 在廢墟之上
[03:41.04] 去嗎? 去啊! 以最卑微的夢
[03:44.79] 戰嗎? 戰啊! 以最孤高的夢
[03:48.64] 致那黑夜中的嗚咽與怒吼
[03:55.61] 誰說站在光裡的才算英雄?
[04:00.69]' where ni_id = 12;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-113.jpg', ni_lyric = ni_lyric where ni_id = 113;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-38.jpg', ni_lyric = ni_lyric where ni_id = 38;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-8.jpg', ni_lyric = '[00:12.49] 感受停在我髮端的指尖
[00:16.67] 如何瞬間 凍結時間
[00:23.39] 記住望著我堅定的雙眼
[00:27.44] 也許已經 沒有明天
[00:33.70] 面對浩瀚的星海
[00:36.51] 我們微小得像塵埃
[00:39.19] 漂浮在 一片無奈
[00:44.91] 緣份讓我們相遇亂世以外
[00:50.32] 命運卻要我們危難中相愛
[00:55.80] 也許未來遙遠在光年之外
[01:01.23] 我願守候未知裡為你等待
[01:05.35] 我沒想到 為了你 我能瘋狂到
[01:10.70] 山崩海嘯 沒有你 根本不想逃
[01:16.12] 我的大腦 為了你 已經瘋狂到
[01:21.73] 脈搏心跳 沒有你 根本不重要
[01:28.95] 一雙圍在我胸口的臂彎
[01:32.92] 足夠抵擋 天旋地轉
[01:39.66] 一種執迷不放手的倔強
[01:43.80] 足以點燃 所有希望
[01:50.49] 宇宙磅礡而冷漠
[01:53.25] 我們的愛微小卻閃爍
[01:55.78] 顛簸 卻如此忘我
[02:01.39] 緣份讓我們相遇亂世以外
[02:06.75] 命運卻要我們危難中相愛
[02:12.14] 也許未來遙遠在光年之外
[02:17.44] 我願守候未知裡為你等待
[02:21.65] 我沒想到 為了你 我能瘋狂到
[02:27.04] 山崩海嘯 沒有你 根本不想逃
[02:32.58] 我的大腦 為了你 已經瘋狂到
[02:37.84] 脈搏心跳 沒有你 根本不重要
[02:44.01] 也許航道以外 是醒不來的夢
[02:51.65] 
[02:56.47] 亂世以外 是純粹的相擁
[03:05.42] 我沒想到 為了你 我能瘋狂到
[03:10.92] 山崩海嘯 沒有你 根本不想逃
[03:16.44] 我的大腦 為了你 已經瘋狂到
[03:21.96] 脈搏心跳 沒有你 根本不重要
[03:28.27] 相遇亂世以外 危難中相愛
[03:38.89] 相遇亂世以外 危難中相愛
[03:49.48] 我沒想到
[03:50.94]' where ni_id = 8;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-103.jpg', ni_lyric = '[00:26.99] 說不上為什麼 我變得很主動
[00:31.79] 若愛上一個人 什麼都會值得去做
[00:36.64] 我想大聲宣佈 對妳依依不捨
[00:41.70] 連隔壁鄰居都猜到 我現在的感受
[00:46.26] 河邊的風 在吹著頭髮飄動
[00:51.49] 牽著妳的手 一陣莫名感動
[00:56.37] 我想帶妳 回我的外婆家一起
[01:01.09] 看著日落 一直到我們都睡著
[01:05.94] 我想就這樣 牽著妳的手不放開
[01:10.80] 愛能不能夠 永遠單純沒有悲哀
[01:15.72] 我 想帶妳騎單車
[01:18.49] 我 想和妳看棒球
[01:21.32] 想這樣沒擔憂 唱著歌 一直走
[01:25.92] 我想就這樣 牽著妳的手不放開
[01:30.80] 愛可不可以 簡簡單單沒有傷害
[01:35.63] 妳 靠著我的肩膀
[01:38.25] 妳 在我胸口睡著
[01:40.90] 像這樣的生活 我愛妳 妳愛我
[01:45.52] 想 簡！簡！單！單！ 愛...
[01:55.42] 想 簡！簡！單！單！ 愛...
[02:05.15] 我想大聲宣佈 對妳依依不捨
[02:10.33] 連隔壁鄰居都猜到 我現在的感受
[02:15.36] 河邊的風 在吹著頭髮飄動
[02:19.91] 牽著妳的手 一陣莫名感動
[02:25.19] 我想帶妳 回我的外婆家一起
[02:29.96] 看著日落 一直到我們都睡著
[02:35.08] 我想就這樣 牽著妳的手不放開
[02:40.09] 愛能不能夠 永遠單純沒有悲哀
[02:44.85] 我 想帶妳騎單車
[02:47.54] 我 想和妳看棒球
[02:50.34] 想這樣沒擔憂 唱著歌 一直走
[02:55.04] 我想就這樣 牽著妳的手不放開
[02:59.84] 愛可不可以 簡簡單單沒有傷害
[03:04.58] 妳 靠著我的肩膀
[03:07.14] 妳 在我胸口睡著
[03:10.01] 像這樣的生活 我愛妳 妳愛我
[03:14.97] 想 簡！簡！單！單！ 愛...
[03:23.92] 想 簡！簡！單！單！ 愛...
[03:34.72] 我想就這樣 牽著妳的手不放開
[03:39.84] 愛能不能夠 永遠單純沒有悲哀
[03:44.26] 我 想帶妳騎單車
[03:46.87] 我 想和妳看棒球
[03:49.39] 想這樣沒擔憂 唱著歌 一直走
[03:54.38] 我想就這樣 牽著妳的手不放開
[03:59.12] 愛可不可以 簡簡單單沒有傷害
[04:04.12] 妳 靠著我的肩膀
[04:06.68] 妳 在我胸口睡著
[04:09.58] 像這樣的生活 我愛妳 妳愛我
[04:13.60]' where ni_id = 103;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-2.jpg', ni_lyric = '[00:27.67] 窗外的麻雀 在電線桿上多嘴
[00:34.54] 你說這一句 很有夏天的感覺
[00:41.10] 手中的鉛筆 在紙上來來回回
[00:47.37] 我用幾行字形容你是我的誰
[00:54.25] 秋刀魚的滋味 貓跟你都想瞭解
[01:01.32] 初戀的香味就這樣被我們尋回
[01:07.60] 那溫暖 (的陽光) 像剛摘的 (鮮豔草莓)
[01:14.06] 你說你捨不得吃掉這一種感覺
[01:20.91] 雨下整夜 我的愛溢出就像雨水
[01:27.67] 院子落葉 跟我的思念厚厚一疊
[01:34.31] 幾句是非 也無法將我的熱情冷卻
[01:41.96] 你出現在我詩的每一頁
[01:47.88] 雨下整夜 我的愛溢出就像雨水
[01:54.59] 窗台蝴蝶 像詩裡紛飛的美麗章節
[02:01.37] 我接著寫 把永遠愛你寫進詩的結尾
[02:08.90] 你是我唯一想要的瞭解
[02:15.95] 
[02:42.03] 雨下整夜 我的愛溢出就像雨水
[02:48.61] 院子落葉 跟我的思念厚厚一疊
[02:55.21] 幾句是非 也無法將我的熱情冷卻
[03:03.08] 你出現在我詩的每一頁
[03:09.30] 那飽滿的稻穗 幸福了這個季節
[03:16.55] 而你的臉頰像田裡熟透的番茄
[03:22.75] 你突然 (對我說) 七里香的 (名字很美)
[03:29.05] 我此刻卻只想親吻你倔強的嘴
[03:35.85] 雨下整夜 我的愛溢出就像雨水
[03:42.68] 院子落葉 跟我的思念厚厚一疊
[03:49.32] 幾句是非 也無法將我的熱情冷卻
[03:57.02] 你出現在我詩的每一頁
[04:03.33] 整夜 我的愛溢出就像雨水
[04:09.58] 窗台蝴蝶 像詩裡紛飛的美麗章節
[04:16.33] (我接著寫) 哦写 把永遠愛你寫進詩的結尾
[04:23.80] 你是我唯一想要的瞭解
[04:27.53]' where ni_id = 2;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-39.jpg', ni_lyric = '[00:01.65] ''Cause I, I, I''m in the stars tonight
[00:05.04] So watch me bring the fire and set the night alight
[00:09.60] Your shoes on, get up in the morn''
[00:12.06] Cup of milk, let''s rock ''n'' roll
[00:14.07] King Kong, kick the drum
[00:16.01] Rolling on like a Rolling Stone
[00:18.38] Sing-song when I''m walking home
[00:20.25] Jump up to the top, LeBron
[00:22.21] Ding-dong, call me on my phone
[00:24.43] Ice tea and a game of ping pong
[00:26.61] This is getting heavy, can you hear the bass boom? I''m ready (whoo-hoo)
[00:30.77] Life is sweet as honey, yeah, this beat cha-ching like money, huh
[00:35.30] Disco overload, I''m into that, I''m good to go
[00:38.79] I''m diamond, you know I glow up
[00:41.99] Hey, so let''s go
[00:43.02] ''Cause I, I, I''m in the stars tonight
[00:46.83] So watch me bring the fire, and set the night alight (hey)
[00:51.88] Shining through the city with a little funk and soul
[00:55.95] So, I''ma light it up like dynamite, whoa-oh-oh
[01:00.24] Bring a friend, join the crowd, whoever wanna come along
[01:04.60] Word up, talk the talk, just move like we off the wall
[01:09.19] Day or night, the sky''s alight, so we dance to the break of dawn (hey)
[01:13.12] Ladies and gentlemen, I got the medicine
[01:15.08] So you should keep ya eyes on the ball, huh
[01:17.26] This is getting heavy, can you hear the bass boom? I''m ready (woo-hoo)
[01:21.32] Life is sweet as honey, yeah, this beat cha-ching like money, huh
[01:25.71] Disco overload, I''m into that, I''m good to go
[01:29.62] I''m diamond, you know I glow up
[01:32.49] Let''s go
[01:33.77] ''Cause I, I, I''m in the stars tonight
[01:37.35] So watch me bring the fire, and set the night alight (hey)
[01:42.24] Shining through the city with a little funk and soul
[01:46.21] So I''ma light it up like dynamite, whoa-oh-oh
[01:50.75] Dyn-na-na-na, na-na-na-na-na, na-na-na, life is dynamite
[01:55.10] Dyn-na-na-na, na-na-na-na-na, na-na-na, life is dynamite
[01:59.38] Shining through the city with a little funk and soul
[02:03.46] So I''ma light it up like dynamite, whoa-oh-oh
[02:07.58] Dyn-na-na-na, na-na, na-na, ayy
[02:09.84] Dyn-na-na-na, na-na, na-na, ayy
[02:11.88] Dyn-na-na-na, na-na, na-na, ayy
[02:13.92] Light it up like dynamite
[02:16.05] Dyn-na-na-na, na-na, na-na, ayy
[02:18.06] Dyn-na-na-na, na-na, na-na, ayy
[02:20.21] Dyn-na-na-na, na-na, na-na, ayy
[02:22.36] Light it up like dynamite
[02:24.25] ''Cause I, I, I''m in the stars tonight
[02:27.93] So watch me bring the fire, and set the night alight
[02:32.28] Shining through the city with a little funk and soul
[02:36.84] So I''ma light it up like dynamite
[02:40.19] (This is, ah!) ''Cause I, I, I''m in the stars tonight
[02:44.72] So watch me bring the fire, and set the night alight (alight, oh)
[02:49.34] Shining through the city with a little funk and soul
[02:53.98] So I''ma light it up like dynamite, whoa-oh-oh (light it up like dynamite)
[02:57.85] Dyn-na-na-na, na-na-na-na-na, na-na-na, life is dynamite (life is dynamite)
[03:02.43] Dyn-na-na-na, na-na-na-na-na, na-na-na, life is dynamite (oh)
[03:06.63] Shining through the city with a little funk and soul
[03:11.28] So I''ma light it up like dynamite, whoa-oh-oh
[03:12.95]' where ni_id = 39;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-23.jpg', ni_lyric = '[00:00.28] White shirt now red, my bloody nose
[00:00.29] Sleepin'', you''re on your tippy toes
[00:00.80] Creepin'' around like no one knows
[00:01.10] Think you''re so criminal
[00:04.90] 
[00:28.36] Bruises on both my knees for you
[00:31.93] Don''t say thank you or please
[00:34.96] I do what I want when I''m wanting to
[00:39.02] My soul, so cynical
[00:41.95] So you''re a tough guy
[00:43.55] Like it really rough guy
[00:44.98] Just can''t get enough guy
[00:46.87] Chest always so puffed guy
[00:49.56] I''m that bad type
[00:50.67] Make your mama sad type
[00:52.26] Make your girlfriend mad tight
[00:54.32] Might seduce your dad type
[00:56.21] I''m the bad guy
[00:59.55] Duh
[01:02.02] 
[01:06.95] I''m the bad guy
[01:11.41] 
[01:14.79] I like it when you take control
[01:18.15] Even if you know that you don''t
[01:21.49] Own me, I''ll let you play the role
[01:25.12] I''ll be your animal
[01:28.98] My mommy likes to sing along with me
[01:33.43] But she won''t sing this song
[01:35.88] If she reads all the lyrics
[01:38.95] She''ll pity the men I know
[01:41.93] So you''re a tough guy
[01:43.77] Like it really rough guy
[01:45.57] Just can''t get enough guy
[01:47.55] Chest always so puffed guy
[01:49.46] I''m that bad type
[01:51.16] Make your mama sad type
[01:52.75] Make your girlfriend mad tight
[01:54.26] Might seduce your dad type
[01:56.72] I''m the bad guy
[02:00.09] Duh
[02:02.61] 
[02:07.43] I''m the bad guy
[02:12.16] 
[02:14.65] Duh
[02:17.08] 
[02:20.84] I''m only good at bein'' bad, bad
[02:28.36] 
[02:39.48] I like when you get mad
[02:43.03] I guess I''m pretty glad that you''re alone
[02:47.02] You said she''s scared of me?
[02:49.44] I mean, I don''t see what she sees
[02:51.50] But maybe it''s ''cause I''m wearing your cologne
[02:55.63] 
[02:57.88] I''m a bad guy
[03:01.73] 
[03:05.67] I''m-I''m a bad guy
[03:06.62] Bad guy, bad guy
[03:10.23] I''m a bad-
[03:10.62]' where ni_id = 23;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-14.jpg', ni_lyric = '[00:21.48] 簡單點 說話的方式簡單點
[00:25.35] 
[00:30.07] 遞進的情緒請省略
[00:33.65] 你又不是個演員
[00:36.40] 別設計那些情節
[00:38.74] 
[00:42.13] 沒意見 我只想看看你怎麼圓
[00:51.77] 你難過的太表面 像沒天賦的演員
[00:57.26] 觀眾一眼能看見
[01:02.55] 該配合你演出的我 演視而不見
[01:07.63] 在逼一個最愛你的人 即興表演
[01:12.95] 什麼時候我們開始 收起了底線
[01:18.14] 順應時代的改變 看那些拙劣的表演
[01:23.40] 可你曾經那麼愛我 幹嘛演出細節
[01:28.66] 我該變成什麼樣子 才能延緩厭倦
[01:33.87] 原來當愛放下防備後的這些那些
[01:39.31] 才是考驗
[01:45.18] 沒意見 你想怎樣我都隨便
[01:54.95] 你演技也有限 又不用說感言
[02:00.11] 分開就平淡些
[02:05.43] 該配合你演出的我 演視而不見
[02:10.51] 別逼一個最愛你的人 即興表演
[02:15.68] 什麼時候我們開始 沒有了底線
[02:20.69] 順著別人的謊言 被動就不顯得可憐
[02:26.39] 可你曾經那麼愛我 幹嘛演出細節
[02:31.59] 我該變成什麼樣子 才能配合出演
[02:36.82] 原來當愛放下防備後的這些那些
[02:42.03] 都有個期限
[02:47.98] 其實台下的觀眾就我一個
[02:53.15] 其實我也看出你有點不捨
[02:58.34] 場景也習慣我們來回拉扯
[03:02.90] 還計較著什麼
[03:08.89] 其實說分不開的也不見得
[03:14.02] 其實感情最怕的就是拖著
[03:19.38] 越演到重場戲越哭不出了
[03:24.25] 是否還值得
[03:29.22] 該配合你演出的我 盡力在表演
[03:34.41] 像情感節目里的嘉賓 任人挑選
[03:39.72] 如果還能看出我有愛你的那面
[03:44.99] 請剪掉那些情節 讓我看上去體面
[03:50.17] 可你曾經那麼愛我 幹嘛演出細節
[03:55.35] 不在意的樣子是我最後的表演
[04:01.34] 是因為愛你我才選擇表演 這種成全
[04:07.51]' where ni_id = 14;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-117.jpg', ni_lyric = '[00:00.00]丑八怪 - 薛之谦
[00:03.93]词：甘世佳
[00:07.87]曲：李荣浩
[00:11.80]编曲：李荣浩
[00:15.74]制作人：李荣浩
[00:19.67]如果世界漆黑 其实我很美
[00:23.64]在爱情里面进退 最多被消费
[00:27.47]无关痛痒的是非
[00:29.24]又怎么不对 无所谓
[00:35.18]如果像你一样 总有人赞美
[00:38.95]围绕着我的卑微 也许能消退
[00:42.91]其实我并不在意 有很多机会
[00:46.34]像巨人一样的无畏
[00:49.15]放纵我 心里的鬼
[00:50.97]可是我不配
[00:54.02]丑八怪 能否别把灯打开
[01:01.65]我要的爱 出没在
[01:06.29]漆黑一片的舞台
[01:09.24]丑八怪 在这暧昧的时代
[01:17.22]我的存在 像意外
[01:37.26]有人用一滴泪 会红颜祸水
[01:41.08]有人丢掉称谓 什么也不会
[01:44.75]只要你足够虚伪 就不怕魔鬼
[01:48.52]对不对
[01:52.75]如果剧本写好 谁比谁高贵
[01:56.32]我只能沉默以对 美丽本无罪
[02:00.10]当欲望开始贪杯 有更多机会
[02:03.82]像尘埃一样的无畏 化成灰
[02:07.22]谁认得谁
[02:08.37]管他配不配
[02:11.44]丑八怪 能否别把灯打开
[02:19.28]我要的爱 出没在
[02:23.68]漆黑一片的舞台
[02:26.62]丑八怪 在这暧昧的时代
[02:34.64]我的存在 不意外
[03:01.41]丑八怪 其实见多就不怪
[03:09.53]放肆去high 用力踩
[03:13.83]那不堪一击的洁白
[03:17.03]丑八怪 这是我们的时代
[03:24.93]我不存在 才意外
[03:24.93]' where ni_id = 117;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-107.jpg', ni_lyric = ni_lyric where ni_id = 107;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-26.jpg', ni_lyric = '[00:04.92] 鐘聲響起歸家的訊號
[00:09.81] 
[00:32.37] 在他生命裡
[00:34.21] 彷彿帶點唏噓
[00:40.75] 黑色肌膚給他的意義
[00:45.48] 是一生奉獻 膚色鬥爭中
[00:50.83] 年月把擁有變做失去
[00:59.29] 疲倦的雙眼帶著期望
[01:06.75] 今天只有殘留的軀殼
[01:10.77] 迎接光輝歲月
[01:14.01] 風雨中抱緊自由
[01:19.38] 一生經過彷徨的掙扎
[01:23.77] 自信可改變未來
[01:27.19] 問誰又能做到
[01:30.92] 
[01:34.61] 可否不分膚色的界限
[01:39.96] 
[01:45.70] 願這土地裡
[01:49.52] 不分你我高低
[01:55.29] 繽紛色彩閃出的美麗
[02:00.26] 是因它沒有
[02:03.62] 分開每種色彩
[02:08.73] 年月把擁有變做失去
[02:13.95] 疲倦的雙眼帶著期望
[02:19.90] 今天只有殘留的軀殼
[02:25.31] 迎接光輝歲月
[02:28.74] 風雨中抱緊自由
[02:34.50] 一生經過彷徨的掙扎
[02:41.04] 自信可改變未來
[02:42.52] 問誰又能做到
[02:47.17] 
[02:59.67] 今天只有殘留的軀殼
[03:04.97] 
[03:26.31] 迎接光輝歲月
[03:29.73] 風雨中抱緊自由
[03:35.82] 一生經過彷徨的掙扎
[03:39.83] 自信可改變未來
[03:43.21] 問誰又能做到
[03:48.44] Woo～Ah～
[03:52.16] 
[03:58.88] 今天只有殘留的軀殼
[04:02.20] 迎接光輝歲月
[04:05.78] 風雨中抱緊自由
[04:11.78] 一生經過彷徨的掙扎
[04:15.65] 自信可改變未來
[04:18.74] 問誰又能做到
[04:23.99] Woo～Ah～
[04:26.67]' where ni_id = 26;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-138.jpg', ni_lyric = ni_lyric where ni_id = 138;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-114.jpg', ni_lyric = '[00:28.42] 有人問我 我就會講 但是無人來
[00:35.14] 我期待到無奈 有話要講 得不到裝載
[00:42.33] 我的心情猶像樽蓋 等被揭開 咀巴卻在養青苔
[00:49.28] 人潮內愈文靜 愈變得 不受理睬 自己要搞出意外
[00:56.15] 像突然地高歌 任何地方也像開四面台
[01:03.59] 著最閃的衫 扮十分感慨 有人來拍照要記住插袋
[01:11.35] 你當我是浮誇吧 誇張只因我很怕
[01:18.59] 似木頭似石頭 的話 得到注意嗎
[01:24.57] 其實怕被忘記 至放大來演吧
[01:29.48] 很不安 怎去優雅
[01:32.98] 世上還讚頌沉默嗎 不夠爆炸
[01:39.30] 怎麼有話題 讓我誇做大娛樂家
[01:50.83] 那年十八 母校舞會 站著如嘍羅
[01:57.87] 那時候 我含淚發誓各位 必須看到我
[02:04.56] 在世間平凡又普通的路太多 屋村你住哪一座
[02:11.37] 情愛中工作中 受過的忽視太多 自尊已飽經跌墮
[02:18.41] 重視能治肚餓 末曾獲得過便知我為何
[02:25.74] 大動作很多 犯下這些錯
[02:29.42] 搏人們看看我 算病態麼
[02:33.87] 你當我是浮誇吧 誇張只因我很怕
[02:41.12] 似木頭似石頭 的話 得到注意嗎
[02:46.85] 其實怕被忘記 至放大來演吧
[02:52.48] 很不安 怎去優雅
[02:55.43] 世上還讚頌沉默嗎 不夠爆炸
[03:02.09] 怎麼有話題 讓我誇做大娛樂家
[03:19.55] 幸運兒並不多 若然未當過就知我為何
[03:26.66] 用十倍苦心做突出一個 正常人夠我富議論性麼
[03:34.61] 你叫我做浮誇吧 加幾聲噓聲也不怕
[03:41.78] 我在場有悶場的話 表演你看嗎
[03:47.87] 夠歇斯底里 嗎 以眼淚淋花吧
[03:52.89] 一心只想你驚訝 我舊時似未存在嗎
[03:59.91] 加重註碼 青筋也現形 話我知 現在存在嗎
[04:09.80] 凝視我 別再只看天花
[04:18.22] 我非你杯茶 也可盡情地喝吧
[04:24.30] 別遺忘有人在 為你 聲沙
[04:44.06]' where ni_id = 114;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-112.jpg', ni_lyric = '[00:14.49] 我來到 你的城市 走過你來時的路
[00:28.53] 想像著 沒我的日子 你是怎樣的孤獨
[00:41.32] 拿著你 給的照片 熟悉的那一條街
[00:54.37] 只是沒了你的畫面 我們回不到那天
[01:07.79] 你會不會忽然的出現 在街角的咖啡店
[01:20.31] 我會帶著笑臉 揮手寒暄 和你 坐著聊聊天
[01:33.81] 我多麼想和你見一面 看看你最近改變
[01:47.02] 不再去說從前 只是寒喧 對你說一句
[01:56.42] 只是說一句 好久不見
[02:06.60] 
[02:19.80] 拿著你 給的照片 熟悉的那一條街
[02:33.99] 只是沒了你的畫面 我們回不到那天
[02:46.16] 你會不會忽然的出現 在街角的咖啡店
[02:58.26] 我會帶著笑臉 揮手寒暄 和你 坐著聊聊天
[03:11.04] 我多麼想和你見一面 看看你最近改變
[03:24.51] 不再去說從前 只是寒喧 對你說一句
[03:34.17] 只是說一句 好久不見
[03:44.81]' where ni_id = 112;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-37.jpg', ni_lyric = ni_lyric where ni_id = 37;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-11.jpg', ni_lyric = '[00:15.13] 如果那兩個字沒有顫抖 我不會發現我難受
[00:22.43] 怎麽說出口 也不過是分手
[00:30.66] 如果對於明天沒有要求 牽牽手就像旅遊
[00:37.60] 成千上萬個門口 總有一個人要先走
[00:47.51] 懷抱既然不能逗留 何不在離開的時候
[00:53.84] 一邊享受 一邊淚流？
[01:00.90] 十年之前 我不認識你
[01:04.74] 你不屬於我 我們還是一樣
[01:09.32] 陪在一個陌生人左右
[01:12.88] 走過漸漸熟悉的街頭
[01:16.42] 十年之後 我們是朋友
[01:20.53] 還可以問候 只是那種溫柔
[01:24.62] 再也找不到擁抱的理由
[01:28.43] 情人最後難免淪為朋友
[01:35.68] 
[01:57.12] 懷抱既然不能逗留 何不在離開的時候
[02:03.35] 一邊享受 一邊淚流？
[02:10.79] 十年之前 我不認識你
[02:14.41] 你不屬於我 我們還是一樣
[02:18.88] 陪在一個陌生人左右
[02:22.69] 走過漸漸熟悉的街頭
[02:26.16] 十年之後 我們是朋友
[02:30.15] 還可以問候 只是那種溫柔
[02:34.39] 再也找不到擁抱的理由
[02:38.15] 情人最後難免淪為朋友
[02:48.22] 直到和你做了多年朋友 才明白我的眼淚
[02:55.09] 不是為你而流 也為別人而流
[03:03.35]' where ni_id = 11;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-140.jpg', ni_lyric = '[00:00.77] It''s the thought of being young
[00:02.57] When your heart''s just like a drum
[00:04.48] Beating louder with no way to guard it
[00:08.34] When it all seems like it''s wrong
[00:10.23] Just sing along to Elton John
[00:12.08] And to that feeling, we''re just getting started
[00:16.06] When the nights get colder
[00:18.82] And the rhythms got you falling behind
[00:23.67] Just dream about that moment
[00:26.42] When you look yourself right in the eye, eye, eye
[00:30.26] Then you say
[00:31.20] I wanna dance, the music''s got me going
[00:34.38] Ain''t nothing that can stop how we move, yeah
[00:38.83] Let''s break our plans and live just like we''re golden
[00:41.76] And roll in like we''re dancing fools
[00:47.06] We don''t need to worry
[00:49.61] ''Cause when we fall, we know how to land
[00:53.39] Don''t need to talk the talk
[00:55.73] Just walk the walk tonight
[00:59.12] ''Cause we don''t need permission to dance
[01:02.07] There''s always something that''s standing in the way
[01:04.82] But if you don''t let it faze ya
[01:07.03] You''ll know just how to break
[01:08.55] Just keep the right vibe, yeah
[01:10.73] ''Cause there''s no looking back
[01:12.59] There ain''t no one to prove
[01:14.69] We don''t got this on lock, yeah
[01:17.79] The wait is over
[01:20.36] The time is now so let''s do it right
[01:25.56] Yeah, we''ll keep going
[01:27.63] And stay up until we see the sunrise-ise-ise
[01:31.74] And we''ll say
[01:32.54] I wanna dance, the music''s got me going
[01:35.62] Ain''t nothing that can stop how we move, yeah
[01:40.37] Let''s break our plans and live just like we''re golden
[01:43.48] And roll in like we''re dancing fools
[01:48.60] We don''t need to worry
[01:51.04] ''Cause when we fall, we know how to land
[01:54.70] Don''t need to talk the talk
[01:57.07] Just walk the walk tonight
[02:00.76] ''Cause we don''t need permission to dance
[02:03.57] Da-na-na-na-na-na-na
[02:05.37] Da-na-na-na-na-na-na
[02:07.43] Da-na-na-na-na-na-na
[02:08.30] No, we don''t need permission to dance
[02:11.33] Da-na-na-na-na-na-na
[02:13.20] Da-na-na-na-na-na-na
[02:15.02] Da-na-na-na-na-na-na
[02:19.23] Well, let me show ya
[02:22.14] That we can keep the fire alive
[02:27.04] ''Cause it''s not over
[02:29.31] ''Til it''s over, say it one more time
[02:33.26] Say
[02:34.08] I wanna dance, the music''s got me going
[02:37.26] Ain''t nothing that can stop how we move, yeah
[02:41.69] Let''s break our plans and live just like we''re golden
[02:44.77] And roll in like we''re dancing fools (like we''re dancing fools)
[02:49.95] We don''t need to worry
[02:52.68] ''Cause when we fall, we know how to land (we know how to land)
[02:56.24] Don''t need to talk the talk
[02:58.52] Just walk the walk tonight
[03:02.22] ''Cause we don''t need permission to dance
[03:04.75]' where ni_id = 140;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-3.jpg', ni_lyric = ni_lyric where ni_id = 3;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-32.jpg', ni_lyric = ni_lyric where ni_id = 32;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-28.jpg', ni_lyric = '[00:36.36] 前塵往事成雲煙消散在彼此眼前
[00:44.06] 就連說過了再見也看不見你有些哀怨
[00:52.36] 給我的一切你不過是在敷衍
[01:00.32] 你笑的越無邪我就會愛你愛得更狂野
[01:06.45] 總在剎那間有一些瞭解
[01:10.44] 說過的話不可能會實現
[01:14.43] 就在一轉眼發現你的臉
[01:18.24] 已經陌生不會再像從前
[01:22.20] 我的世界開始下雪
[01:27.00] 冷得讓我無法多愛一天
[01:30.71] 冷得連隱藏的遺憾都那麼地明顯
[01:37.93] 我和你吻別在無人的街
[01:42.74] 讓風癡笑我不能拒絕
[01:45.99] 我和你吻別在狂亂的夜
[01:50.79] 我的心等著迎接傷悲
[02:34.17] 想要給你的思念就像風箏斷了線
[02:42.16] 飛不進你的世界也溫暖不了你的視線
[02:50.30] 我已經看見一齣悲劇正上演
[02:58.64] 劇終沒有喜悅我仍然躲在你的夢裡面
[03:04.44] 總在剎那間有一些瞭解
[03:08.47] 說過的話不可能會實現
[03:12.49] 就在一轉眼發現你的臉
[03:16.18] 已經陌生不會再像從前
[03:20.30] 我的世界開始下雪
[03:24.39] 冷得讓我無法多愛一天
[03:28.17] 冷得連隱藏的遺憾都那麼地明顯
[03:35.95] 我和你吻別在無人的街
[03:40.69] 讓風癡笑我不能拒絕
[03:43.90] 我和你吻別在狂亂的夜
[03:48.63] 我的心等著迎接傷悲
[03:55.50] 我和你吻別在無人的街
[04:00.37] 讓風癡笑我不能拒絕
[04:03.39] 我和你吻別在狂亂的夜
[04:08.17] 我的心等著迎接傷悲
[05:05.40]' where ni_id = 28;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-21.jpg', ni_lyric = '[00:20.52] I found a love, for me
[00:27.75] Darling, just dive right in and follow my lead
[00:35.43] Well, I found a girl, beautiful and sweet
[00:42.72] Oh, I never knew you were the someone waiting for me
[00:49.54] ''Cause we were just kids when we fell in love
[00:54.40] Not knowing what it was
[00:58.20] I will not give you up this time
[01:05.51] But darling, just kiss me slow
[01:09.43] Your heart is all I own
[01:13.33] And in your eyes, you''re holding mine
[01:19.99] Baby, I''m dancing in the dark
[01:27.18] With you between my arms
[01:31.07] Barefoot on the grass
[01:34.85] Listening to our favourite song
[01:38.60] When you said you looked a mess
[01:41.93] I whispered underneath my breath
[01:45.54] But you heard it
[01:48.26] Darling, you look perfect tonight
[01:53.54] 
[01:58.49] Well, I found a woman, stronger than anyone I know
[02:06.18] She shares my dreams, I hope that someday I''ll share her home
[02:13.81] I found a lover, to carry more than just my secrets
[02:21.99] To carry love, to carry children of our own
[02:28.16] We are still kids, but we''re so in love
[02:32.84] Fighting against all odds
[02:36.69] I know we''ll be alright this time
[02:44.19] Darling, just hold my hand
[02:48.13] Be my girl, I''ll be your man
[02:51.70] I see my future in your eyes
[02:58.46] Baby, I''m dancing in the dark
[03:05.79] With you between my arms
[03:09.67] Barefoot on the grass
[03:13.59] Listening to our favorite song
[03:16.94] When I saw you in that dress, looking so beautiful
[03:23.10] I don''t deserve this
[03:26.51] Darling, you look perfect tonight
[03:31.82] 
[03:36.89] (No, no, no)
[03:40.67] 
[03:43.91] Baby, I''m dancing in the dark
[03:51.12] With you between my arms
[03:55.00] Barefoot on the grass
[03:58.93] Listening to our favorite song
[04:02.45] I have faith in what I see
[04:05.60] Now I know I have met an angel in person
[04:12.02] And she looks perfect
[04:16.42] I don''t deserve this
[04:19.95] You look perfect tonight
[04:23.58]' where ni_id = 21;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-111.jpg', ni_lyric = '[00:12.11] 還沒到的櫻花季
[00:15.16] 還沒用的照相機
[00:18.06] 還沒光臨的餐廳
[00:20.65] 還在期待有著你的旅行
[00:23.81] 等待日落的巴黎
[00:26.87] 鐵塔之下牽著你
[00:29.82] 等待說著我願意
[00:32.29] 等待未來每天身邊有你
[00:35.23] 一點一滴 每一天珍惜
[00:39.32] 怕突然來不及好好的愛你
[00:45.17] 時針一直倒數著我們剩下的快樂
[00:50.99] 此刻相擁的狂熱 卻永遠都深刻
[00:56.70] 心跳一直倒數著生命剩下的溫熱
[01:02.61] 至少用力地愛著 還烏黑的頭髮
[01:08.52] 有你就不怕白了
[01:10.62] 漆黑過後是旭日
[01:13.60] 淚流以後是堅持
[01:16.69] 真的愛是日復日
[01:19.16] 從不放棄 重複說你願意
[01:22.46] 還沒退化的眼睛
[01:25.34] 抓緊時間看看你
[01:28.21] 愛是從來不止息
[01:30.87] 一個風景 每天新的生命
[01:33.81] 一點一滴 每一天珍惜
[01:37.72] 用盡每一口氣好好的愛你
[01:43.64] 時針一直倒數著我們剩下的快樂
[01:49.44] 此刻相擁的狂熱 卻永遠都深刻
[01:55.31] 心跳一直倒數著生命剩下的溫熱
[02:01.25] 至少用力地愛著 還烏黑的頭髮
[02:07.08] 有你就不怕白了
[02:09.83] 咖啡再不喝就酸了
[02:12.76] 晚餐再不吃就冷了
[02:15.65] 愛著為什麼不說呢?
[02:17.70] 難道錯過了才來後悔著?
[02:21.52] 誰夢未實現就醒了?
[02:24.46] 誰心沒開過就灰了?
[02:27.37] 追逐愛的旅途曲折
[02:29.45] 就算再曲折 為你都值得
[02:32.36] 一點一滴 每一天珍惜
[02:36.20] 用盡每一口氣好好的愛你
[02:42.27] 時針一直倒數著我們剩下的快樂
[02:48.13] 此刻相擁的狂熱 卻永遠都深刻
[02:53.90] 心跳一直倒數著生命剩下的溫熱
[02:59.77] 至少痛並快樂著 愛過才算活著
[03:05.55] 有你別無所求了 有你別無所求了
[03:17.12] 有你別無所求了 有你別無所求了
[03:28.90] 有你別無所求了
[03:34.85] 有你別無所求了
[03:36.89]' where ni_id = 111;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-116.jpg', ni_lyric = '[00:25.88] 你停在了這條我們熟悉的街
[00:30.83] 
[00:35.93] 把你準備好的台詞全念一遍
[00:43.78] 我還在逞強 說著謊
[00:48.55] 也沒能力遮擋 你去的方向
[00:54.43] 至少分開的時候我落落大方
[01:05.77] 我後來都會選擇繞過那條街
[01:10.98] 
[01:16.07] 又多希望在另一條街能遇見
[01:23.75] 思念在逞強 不肯忘
[01:28.16] 怪我沒能力跟隨 你去的方向
[01:34.36] 若越愛越被動 越要落落大方
[01:43.55] 你還要我怎樣 要怎樣
[01:48.46] 你突然來的短信就夠我悲傷
[01:53.52] 我沒能力遺忘 你不用提醒我
[01:58.79] 哪怕結局就這樣
[02:03.73] 我還能怎樣 能怎樣
[02:08.46] 最後還不是落得情人的立場
[02:13.54] 你從來不會想 我何必這樣
[02:22.42] 
[02:35.14] 
[02:45.98] 我慢慢的回到自己的生活圈
[02:55.93] 也開始可以接觸新的人選
[03:03.72] 愛你到最後 不痛不癢
[03:08.74] 留言在計較 誰愛過一場
[03:14.80] 我剩下一張 沒後悔的模樣
[03:23.58] 你還要我怎樣 要怎樣
[03:28.47] 你千萬不要在我婚禮的現場
[03:33.42] 我聽完你愛的歌 就上了車
[03:39.03] 愛過你很值得
[03:43.42] 我不要你怎樣 沒怎樣
[03:48.41] 我陪你走的路你不能忘
[03:53.89] 因為那是我 最快樂的時光
[04:05.61] 後來我的生活還算理想
[04:15.83] 沒為你落到孤單的下場
[04:23.87] 有一天晚上 夢一場
[04:28.65] 你白髮蒼蒼 說帶我流浪
[04:34.72] 我還是沒猶豫 就隨你去天堂
[04:44.63] 不管能怎樣 我會陪你到天亮
[04:56.36]' where ni_id = 116;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-134.jpg', ni_lyric = '[00:05.37] 陪你熬夜 聊天到爆肝也沒關係
[00:10.13] 陪你逛街 逛成扁平足也沒關係
[00:15.10] 超感謝你 讓我重生 整個orz
[00:19.83] 讓我重新認識l. o. v. e (l. o. v. e., l.o.v.e)
[00:26.90] 戀愛ing happy ing
[00:32.13] 心情就像是 坐上 一台噴射機
[00:36.73] 戀愛ing 改變ing
[00:41.75] 改變了黃昏 黎明 有你 都心跳到不行
[00:51.84] 你是空氣 但是好聞勝過了空氣
[00:56.51] 你是陽光 但是也能照進半夜裡
[01:01.36] 水能載舟 也能煮粥 餵飽了生命
[01:06.38] 你就是維他命l. o. v. e (l. o. v. e., l.o.v.e)
[01:13.16] 戀愛ing happy ing
[01:18.40] 心情就像是 坐上一台噴射機
[01:23.07] 戀愛ing 改變ing
[01:28.05] 改變了黃昏 黎明 有你 都心跳到不行
[01:38.34] 
[01:57.78] 未來某年某月某日某時某分某秒某人某地某種永遠的心情
[02:02.34] 不會忘記此刻l. o. v. e
[02:05.52] (L. o. v. e., l.o.v.e., l. o. v. e., l.o.v.e, l. o. v. e., l.o.v.e, l.o.v.e)
[02:20.23] L(L), O(O), V(V), E(E) l. o. v. e., l.o.v.e, l. o. v. e., l.o.v.e
[02:52.88] 戀愛ing happy ing
[02:57.58] 心情就像是 坐上一台噴射機
[03:02.34] 戀愛ing 改變ing
[03:07.66] 改變了黃昏 黎明 有你 都心跳到不行
[03:15.55] 黃昏 黎明 有你 整個都戀愛ing
[03:25.54]' where ni_id = 134;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-108.jpg', ni_lyric = '[00:00.00]<00:00.000>曹<00:00.383>操<00:00.766> <00:01.149>-<00:01.532> <00:01.915>林<00:02.298>俊<00:02.681>杰<00:03.064> <00:03.447>(<00:03.830>JJ<00:04.213> <00:04.596>Lin<00:04.979>)<00:05.362>
[00:05.37]<00:05.370>词<00:06.444>：<00:07.518>林<00:08.592>秋<00:09.666>离<00:10.740>
[00:10.74]<00:10.740>曲<00:11.816>：<00:12.892>林<00:13.968>俊<00:15.044>杰<00:16.120>
[00:16.12]<00:16.120>编<00:17.015>曲<00:17.910>：<00:18.805>Kenn<00:19.700> <00:20.595>C<00:21.490>
[00:21.49]<00:21.490>制<00:22.258>作<00:23.026>人<00:23.794>：<00:24.562>吴<00:25.330>剑<00:26.098>泓<00:26.866>
[00:26.87]<00:26.872>不<00:28.070>是<00:28.326>英<00:28.743>雄<00:30.238>不<00:31.486>读<00:31.706>三<00:32.118>国<00:32.928>
[00:33.58]<00:33.582>若<00:34.764>是<00:34.991>英<00:35.390>雄<00:35.806>
[00:36.06]<00:36.055>怎<00:36.430>么<00:36.607>能<00:37.296>不<00:37.487>懂<00:38.041>寂<00:38.273>寞<00:39.151>
[00:39.79]<00:39.786>独<00:39.969>自<00:40.207>走<00:40.390>下<00:40.576>长<00:40.750>坂<00:40.989>坡<00:41.405>
[00:41.65]<00:41.653>月<00:42.061>光<00:42.244>太<00:42.420>温<00:42.660>柔<00:43.054>
[00:43.37]<00:43.373>曹<00:43.733>操<00:43.925>不<00:44.101>啰<00:44.341>唆<00:44.656>
[00:45.02]<00:45.016>一<00:45.352>心<00:45.544>要<00:45.720>拿<00:45.978>荆<00:46.368>州<00:46.576>
[00:46.83]<00:46.832>用<00:47.233>阴<00:47.440>谋<00:47.850>阳<00:48.008>谋<00:48.232>
[00:48.48]<00:48.480>明<00:48.664>说<00:49.081>暗<00:49.266>夺<00:49.642>的<00:50.058>摸<00:51.755>
[00:53.58]<00:53.581>东<00:53.938>汉<00:54.120>末<00:54.504>年<00:55.169>分<00:55.560>三<00:55.761>国<00:56.369>
[00:56.66]<00:56.664>烽<00:56.857>火<00:57.240>连<00:57.440>天<00:57.888>不<00:58.497>休<00:59.752>
[01:00.13]<01:00.132>儿<01:00.576>女<01:00.761>情<01:01.115>长<01:01.864>被<01:02.225>乱<01:02.408>世<01:02.800>左<01:03.403>右<01:04.768>
[01:05.15]<01:05.152>谁<01:05.520>来<01:05.738>煮<01:06.128>酒<01:06.577>
[01:06.90]<01:06.900>尔<01:07.248>虞<01:07.459>我<01:07.801>诈<01:08.510>是<01:08.897>三<01:09.121>国<01:09.723>
[01:09.99]<01:09.992>说<01:10.200>不<01:10.603>清<01:10.816>对<01:11.152>与<01:11.792>错<01:13.176>
[01:13.50]<01:13.504>纷<01:13.944>纷<01:14.145>扰<01:14.498>扰<01:15.212>千<01:15.572>百<01:15.778>年<01:16.201>以<01:16.636>后<01:18.169>
[01:18.51]<01:18.512>一<01:18.872>切<01:19.090>又<01:19.441>从<01:20.128>头<01:23.077>
[01:33.58]<01:33.584>不<01:34.702>是<01:34.926>英<01:35.294>雄<01:36.837>不<01:38.134>读<01:38.334>三<01:38.753>国<01:39.689>
[01:40.21]<01:40.206>若<01:41.433>是<01:41.654>英<01:42.046>雄<01:42.461>
[01:42.79]<01:42.785>怎<01:43.161>么<01:43.342>能<01:44.037>不<01:44.213>懂<01:44.758>寂<01:44.960>寞<01:45.966>
[01:46.51]<01:46.510>独<01:46.694>自<01:46.910>走<01:47.113>下<01:47.318>长<01:47.494>坂<01:47.725>坡<01:48.118>
[01:48.37]<01:48.374>月<01:48.767>光<01:48.952>太<01:49.141>温<01:49.374>柔<01:49.774>
[01:50.03]<01:50.030>曹<01:50.400>操<01:50.590>不<01:50.776>啰<01:51.008>唆<01:51.387>
[01:51.69]<01:51.691>一<01:52.059>心<01:52.253>要<01:52.428>拿<01:52.667>荆<01:53.051>州<01:53.286>
[01:53.52]<01:53.518>用<01:53.870>阴<01:54.076>谋<01:54.507>阳<01:54.687>谋<01:54.907>
[01:55.18]<01:55.179>明<01:55.365>说<01:55.732>暗<01:55.931>夺<01:56.315>的<01:56.755>摸<01:58.731>
[02:00.25]<02:00.251>东<02:00.637>汉<02:00.811>末<02:01.187>年<02:01.827>分<02:02.243>三<02:02.427>国<02:03.027>
[02:03.31]<02:03.307>烽<02:03.518>火<02:03.925>连<02:04.145>天<02:04.505>不<02:05.147>休<02:06.420>
[02:06.85]<02:06.847>儿<02:07.275>女<02:07.462>情<02:07.803>长<02:08.532>被<02:08.907>乱<02:09.106>世<02:09.499>左<02:10.083>右<02:11.435>
[02:11.82]<02:11.819>谁<02:12.223>来<02:12.435>煮<02:12.822>酒<02:13.252>
[02:13.59]<02:13.589>尔<02:13.908>虞<02:14.123>我<02:14.443>诈<02:15.147>是<02:15.556>三<02:15.755>国<02:16.293>
[02:16.60]<02:16.603>说<02:16.819>不<02:17.235>清<02:17.435>对<02:17.811>与<02:18.427>错<02:19.819>
[02:20.15]<02:20.148>纷<02:20.555>纷<02:20.755>扰<02:21.107>扰<02:21.854>千<02:22.243>百<02:22.443>年<02:22.820>以<02:23.267>后<02:24.803>
[02:25.19]<02:25.192>一<02:25.579>切<02:25.814>又<02:26.179>从<02:26.819>头<02:31.161>
[02:39.81]<02:39.805>独<02:39.989>自<02:40.229>走<02:40.413>下<02:40.597>长<02:40.799>坂<02:41.005>坡<02:41.457>
[02:41.71]<02:41.705>月<02:42.065>光<02:42.241>太<02:42.425>温<02:42.642>柔<02:43.065>
[02:43.37]<02:43.369>曹<02:43.680>操<02:43.873>不<02:44.057>啰<02:44.284>唆<02:44.674>
[02:45.01]<02:45.010>一<02:45.369>心<02:45.547>要<02:45.737>拿<02:45.969>荆<02:46.353>州<02:46.602>
[02:46.83]<02:46.830>用<02:47.227>阴<02:47.409>谋<02:47.849>阳<02:48.017>谋<02:48.273>
[02:48.53]<02:48.534>明<02:48.721>说<02:49.074>暗<02:49.259>夺<02:49.658>的<02:50.050>摸<02:52.545>
[02:53.45]<02:53.449>东<02:53.889>汉<02:54.091>末<02:54.480>年<02:55.145>分<02:55.545>三<02:55.744>国<02:56.385>
[02:56.71]<02:56.707>烽<02:56.889>火<02:57.236>连<02:57.460>天<02:57.817>不<02:58.441>休<02:59.738>
[03:00.11]<03:00.111>儿<03:00.561>女<03:00.763>情<03:01.090>长<03:01.833>被<03:02.193>乱<03:02.409>世<03:02.811>左<03:03.344>右<03:04.776>
[03:05.16]<03:05.164>谁<03:05.545>来<03:05.738>煮<03:06.121>酒<03:06.609>
[03:06.90]<03:06.898>尔<03:07.240>虞<03:07.433>我<03:07.777>诈<03:08.408>是<03:08.849>三<03:09.025>国<03:09.716>
[03:09.99]<03:09.986>说<03:10.193>不<03:10.537>清<03:10.753>对<03:11.097>与<03:11.728>错<03:13.177>
[03:13.51]<03:13.508>纷<03:13.873>纷<03:14.097>扰<03:14.418>扰<03:15.120>千<03:15.550>百<03:15.737>年<03:16.115>以<03:16.545>后<03:18.128>
[03:18.52]<03:18.520>一<03:18.880>切<03:19.099>又<03:19.480>从<03:20.131>头<03:23.369>' where ni_id = 108;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-127.jpg', ni_lyric = '[00:34.64] 盼望你沒有為我又再度暗中淌淚
[00:41.69] 我不想留低 你的心空虛
[00:47.92] 盼望你別再讓我像背負太深的罪
[00:54.84] 我的心如水 你不必癡醉
[01:01.48] 你可知 誰甘心歸去
[01:08.15] 你與我之間 有誰
[01:14.63] 是緣是情是童真 還是意外
[01:21.33] 有淚有罪有付出 還有忍耐
[01:28.18] 是人是牆是寒冬 藏在眼內
[01:34.85] 有日有夜有幻想 無法等待
[01:40.47] 
[01:42.10] 
[01:54.55] 盼望我別去後會共你在遠方相聚
[02:01.37] 每一天望海 每一天相對
[02:07.92] 盼望你現已沒有讓我別去的恐懼
[02:14.71] 我即使離開 你的天空裡
[02:21.31] 你可知 誰甘心歸去
[02:28.04] 你與我之間 有誰
[02:34.66] 是緣是情是童真 還是意外
[02:41.42] 有淚有罪有付出 還有忍耐
[02:48.12] 是人是牆是寒冬 藏在眼內
[02:54.73] 有日有夜有幻想 無法等待
[03:02.77] 
[03:28.31] 多少春秋風雨改 多少崎嶇不變愛
[03:35.27] 多少唏噓的你在人海
[03:44.62] 是緣是情是童真 還是意外
[03:51.33] 有淚有罪有付出 還有忍耐
[03:57.93] 是人是牆是寒冬 藏在眼內
[04:04.68] 有日有夜有幻想 無法等待
[04:10.47]' where ni_id = 127;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-40.jpg', ni_lyric = ni_lyric where ni_id = 40;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-33.jpg', ni_lyric = '[00:13.46] 最怕空氣 突然安靜
[00:20.04] 最怕朋友 突然的 關心
[00:26.26] 最怕回憶 突然翻滾絞痛著 不平息
[00:33.21] 最怕突然 聽到你的 消息
[00:40.77] 想念 如果會有聲音
[00:47.58] 不願 那是悲傷的 哭泣
[00:53.56] 事到如今 終於讓自己屬於 我自己
[01:00.65] 只剩眼淚 還騙不過自己
[01:07.73] 突然 好想你 你會 在哪裡
[01:14.64] 過得 快樂 或委屈
[01:21.40] 突然 好想你 突然鋒利的 回憶
[01:28.48] 突然模糊的 眼睛
[01:35.74] 我們 像一首最美麗的 歌曲
[01:42.59] 變成兩部悲傷的 電影
[01:48.53] 為什麼你 帶我走過最難忘的 旅行
[01:55.38] 然後留下 最痛的 紀念品
[02:04.51] 
[02:29.31] 我們 那麼甜 那麼美 那麼相信
[02:34.67] 那麼瘋 那麼熱烈 的曾經
[02:38.96] 為何我們 還是要奔向
[02:42.16] 各自的幸福 和遺憾中 老去
[02:47.22] 突然 好想你 你會 在哪裡
[02:54.05] 過得快樂 或委屈
[03:00.93] 突然 好想你 突然 鋒利的 回憶
[03:07.82] 突然 模糊的 眼睛
[03:15.24] 最怕空氣 突然安靜
[03:21.90] 最怕朋友 突然的 關心
[03:27.90] 最怕回憶 突然翻滾絞痛著 不平息
[03:34.81] 最怕突然 聽到你的 消息
[03:41.72] 最怕此生 已經決心自己過 沒有你
[03:48.73] 卻又突然 聽到你的 消息
[03:57.75]' where ni_id = 33;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-105.jpg', ni_lyric = '[00:16.16] 心 跳亂了節奏 夢也不自由
[00:24.12] 愛 是個絕對承諾 不說
[00:29.99] 撐到一千年以後
[00:31.93] 放任無奈 淹沒塵埃
[00:35.95] 我在廢墟之中守著你走來 喔
[00:39.94] 我的淚光 承載不了 喔
[00:45.18] 所有一切你要的愛
[00:50.03] 因為在 一千年以後
[00:54.92] 世界早已沒有我
[00:58.94] 無法深情挽著你的手
[01:03.00] 淺吻著你額頭
[01:06.08] 別等到 一千年以後
[01:10.97] 所有人都遺忘了我
[01:14.92] 那時紅色黃昏的沙漠
[01:18.04] 能有誰 解開纏繞千年的寂寞
[01:42.92] 放任無奈 淹沒塵埃
[01:46.91] 我在廢墟之中守著你走來 喔
[01:50.99] 我的淚光 承載不了 喔
[01:55.91] 所有一切你需要的愛
[02:00.93] 因為在 一千年以後
[02:05.97] 世界早已沒有我
[02:09.95] 無法深情挽著你的手
[02:13.92] 淺吻著你額頭
[02:16.92] 別等到 一千年以後
[02:21.88] 所有人都遺忘了我
[02:25.09] 那時紅色黃昏的沙漠
[02:29.00] 能有誰 解開纏繞千年的寂寞
[02:48.93] 無法深情挽著你的手
[02:53.16] 淺吻著你額頭
[02:56.16] 別等到 一千年以後
[03:00.99] 所有人都遺忘了我
[03:04.92] 那時紅色黃昏的沙漠
[03:08.98] 能有誰 解開纏繞千年的寂寞
[03:19.18] 纏繞千年的寂寞
[03:47.56]' where ni_id = 105;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-27.jpg', ni_lyric = '[00:25.18] 無法可修飾的一對手
[00:28.76] 帶出溫暖永遠在背後
[00:32.03] 縱使囉嗦始終關注
[00:34.23] 不懂珍惜太內疚
[00:37.34] 沉醉於音階她不讚賞
[00:41.17] 母親的愛卻永未退讓
[00:44.45] 決心衝開心中掙扎
[00:46.99] 親恩終可報答
[00:50.38] 春風化雨暖透我的心
[00:53.73] 一生眷顧無言地送贈
[00:58.36] 是妳多麼溫馨的目光
[01:01.70] 教我堅毅望著前路
[01:04.87] 叮囑我跌倒不應放棄
[01:10.68] 沒法解釋怎可報盡親恩
[01:14.01] 愛意寬大是無限
[01:17.47] 請準我說聲真的愛妳
[01:23.82] 
[01:35.30] 無法可修飾的一對手
[01:39.15] 帶出溫暖永遠在背後
[01:42.24] 縱使囉嗦始終關注
[01:44.25] 不懂珍惜太內疚
[01:47.87] 仍記起溫馨的一對手
[01:51.27] 始終給我照顧未變樣
[01:54.54] 理想今天終於等到
[01:56.77] 分享光輝盼做到
[02:00.77] 春風化雨暖透我的心
[02:03.58] 一生眷顧無言地送贈
[02:08.53] 是妳多麼溫馨的目光
[02:11.64] 教我堅毅望著前路
[02:14.88] 叮囑我跌倒不應放棄
[02:21.06] 沒法解釋怎可報盡親恩
[02:24.12] 愛意寬大是無限
[02:27.78] 請準我說聲真的愛妳
[02:35.51] 
[02:58.82] 春風化雨暖透我的心
[03:01.56] 一生眷顧無言地送贈
[03:05.90] 是妳多麼溫馨的目光
[03:09.47] 教我堅毅望著前路
[03:12.83] 叮囑我跌倒不應放棄
[03:18.26] 沒法解釋怎可報盡親恩
[03:22.06] 愛意寬大是無限
[03:25.11] 請準我說聲真的愛妳
[03:31.49] 是妳多麼溫馨的目光
[03:34.33] 教我堅毅望著前路
[03:38.02] 叮囑我跌倒不應放棄
[03:43.77] 沒法解釋怎可報盡親恩
[03:46.92] 愛意寬大是無限
[03:50.73] 請準我說聲真的愛妳
[03:55.30]' where ni_id = 27;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-139.jpg', ni_lyric = '[00:16.74] 気になるのさ how''s your day?
[00:20.48] Oh tell me
[00:21.95] (Oh yeah, oh yeah, oh yeah, oh yeah)
[00:23.43] 何が君の幸せ？
[00:28.33] Oh text me
[00:29.88] (Oh yeah, oh yeah, oh yeah, oh yeah)
[00:31.85] Your every picture
[00:35.85] 近くに置きたくて oh bae
[00:41.27] Come, be my teacher
[00:44.72] 教えて 君のこと
[00:46.61] Your one, your two
[00:48.61] Listen, my, my baby 僕は
[00:50.54] 羽ばたくあの大空を
[00:52.46] （君がくれたこの翼で）
[00:54.22] ここは遠すぎて
[00:56.72] 君と目を合わせたくて
[01:02.53] Yeah, you makin'' me a boy with luv
[01:04.91] Oh my, my, my, oh my, my, my
[01:08.17] You got me high so fast
[01:10.02] 共にしたい全てを
[01:11.63] Oh my, my, my, oh my, my, my
[01:14.53] You got me fly so fast
[01:18.08] 今なら そう わかるんだ
[01:20.85] (Oh-woah, oh-woah, oh-woah, oh-woah, oh)
[01:23.49] Love is nothing stronger
[01:25.04] (Oh-woah, oh-woah, oh-woah, oh-woah, oh)
[01:26.49] Than a boy with luv
[01:28.47] (Oh-woah, oh-woah, oh-woah, oh-woah, oh)
[01:30.68] Love is nothing stronger
[01:32.28] (Oh-woah, oh-woah, oh-woah, oh-woah, oh)
[01:34.40] Than a boy with luv
[01:36.73] 君と知り合って ya (oh)
[01:38.27] 変わった人生が ya (ya)
[01:40.26] 些細な事すら些細でなくさせてくれた ya
[01:43.26] 何から何まで
[01:46.51] 特別なmy babe
[01:48.54] 君のすがた 君のしぐさ
[01:49.42] 君の些細なところまで
[01:50.37] みんなは言う
[01:51.21] あの少年が英雄になったと (oh nah)
[01:53.05] 僕らは言う
[01:55.28] 端から運命じゃなかったと (oh nah)
[02:01.43] 世界の平和 (no way)
[02:03.49] 世の秩序 (no way)
[02:05.75] ただ君を守るよ
[02:06.76] (Boy with luv)
[02:08.62] Listen, my, my baby 僕は
[02:10.58] 羽ばたくあの大空を
[02:12.57] （君がくれたこの翼で）
[02:14.19] ここは遠すぎて
[02:16.41] 君と目を合わせたくて
[02:25.00] Yeah, you makin'' me a boy with luv
[02:26.52] Oh my, my, my, oh my, my, my
[02:28.29] You got me high so fast
[02:29.96] 共にしたい全てを
[02:32.33] Oh my, my, my, oh my, my, my
[02:36.23] You got me fly so fast
[02:38.46] 今なら そう わかるんだ
[02:41.00] (Oh-woah, oh-woah, oh-woah, oh-woah, oh)
[02:43.51] Love is nothing stronger
[02:44.94] (Oh-woah, oh-woah, oh-woah, oh-woah, oh)
[02:46.90] Than a boy with luv
[02:48.94] (Oh-woah, oh-woah, oh-woah, oh-woah, oh)
[02:51.12] Love is nothing stronger
[02:52.57] (Oh-woah, oh-woah, oh-woah, oh-woah, oh)
[02:54.81] Than a boy with luv
[02:57.53] 正直言うと
[02:58.62] いつの間にか力み過ぎていた
[03:00.63] 高まったsky 広がったhall
[03:03.01] 時に逃がして欲しいと祈っていた
[03:05.14] But your 傷は僕の傷
[03:07.28] 気付いたんだ 誓うこの想い
[03:08.90] 君のイカルスの翼で
[03:10.58] 太陽じゃなく君へ
[03:12.78] Let me fly
[03:13.75] Oh my, my, my, oh my, my, my
[03:16.14] You got me high so fast
[03:18.29] 共にしたい全てを
[03:20.54] Oh my, my, my, oh my, my, my
[03:24.11] You got me fly so fast
[03:26.49] 今なら そうわかるんだ
[03:29.05] (Oh-woah, oh-woah, oh-woah, oh-woah, oh)
[03:31.02] Love is nothing stronger
[03:32.72] (Oh-woah, oh-woah, oh-woah, oh-woah, oh)
[03:34.74] Than a boy with luv
[03:36.98] (Oh-woah, oh-woah, oh-woah, oh-woah, oh)
[03:38.74] Love is nothing stronger
[03:40.48] (Oh-woah, oh-woah, oh-woah, oh-woah, oh)
[03:42.44] Than a boy with luv
[03:44.04]' where ni_id = 139;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-123.jpg', ni_lyric = '[00:20.88] Thought I found a way
[00:24.87] Thought I found a way out (found)
[00:28.45] But you never go away (never go away)
[00:32.70] So I guess I gotta stay now
[00:35.83] Oh, I hope some day I''ll make it out of here
[00:44.14] Even if it takes all night or a hundred years
[00:52.56] Need a place to hide, but I can''t find one near
[01:00.79] Wanna feel alive, outside I can''t fight my fear
[01:10.88] Isn''t it lovely? All alone
[01:14.90] Heart made of glass, my mind of stone
[01:19.29] Tear me to pieces, skin to bone
[01:23.96] Hello, welcome home
[01:29.41] 
[01:31.74] Walking out of town
[01:35.99] Looking for a better place (looking for a better place)
[01:40.19] Something''s on my mind
[01:44.33] Always in my head space
[01:46.70] But I know someday I''ll make it out of here
[01:55.16] Even if it takes all night or a hundred years
[02:03.49] Need a place to hide, but I can''t find one near
[02:12.07] Wanna feel alive, outside I can''t fight my fear
[02:21.50] Isn''t it lovely? All alone
[02:25.94] Heart made of glass, my mind of stone
[02:30.00] Tear me to pieces, skin to bone
[02:34.82] Hello, welcome home
[02:40.69] Woah, yeah
[02:46.81] Yeah, ah
[02:53.12] Woah, woah
[02:57.42] 
[03:08.10] Hello, welcome home
[03:13.24]' where ni_id = 123;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-133.jpg', ni_lyric = '[00:27.01] 怎麼去擁有 一道彩虹
[00:33.26] 怎麼去擁抱 一夏天的風
[00:39.68] 天上的星星 笑地上的人
[00:45.96] 總是不能懂 不能覺得足夠
[00:55.45] 如果我愛上 你的笑容
[01:01.83] 要怎麼收藏 要怎麼擁有
[01:08.14] 如果你快樂 不是為我
[01:14.30] 會不會放手 其實才是擁有
[01:19.78] 當一陣風吹來 風箏飛上天空
[01:26.34] 為了你而祈禱 而祝福 而感動
[01:32.29] 終於你身影 消失在 人海盡頭
[01:39.33] 才發現 笑著哭 最痛
[01:49.18] 那天你和我 那個山丘
[01:55.41] 那樣的唱著 那一年的歌
[02:01.76] 那樣的回憶 那麼足夠
[02:08.15] 足夠我天天 都品嚐著寂寞
[02:17.42] 
[02:38.66] 當一陣風吹來 風箏飛上天空
[02:45.22] 為了你而祈禱 而祝福 而感動
[02:51.25] 終於你身影 消失在 人海盡頭
[02:58.23] 才發現 笑著哭 最痛
[03:03.82] 當一陣風吹來 風箏飛上天空
[03:10.54] 為了你而祈禱 而祝福 而感動
[03:16.40] 終於你身影 消失在 人海盡頭
[03:23.60] 才發現 笑著哭 最痛
[03:33.71] 如果我愛上 你的笑容
[03:40.52] 要怎麼收藏 要怎麼擁有
[03:46.43] 如果你快樂 再不是為我
[03:52.69] 會不會放手 其實才是擁有
[03:59.08] 知足的快樂 叫我忍受心痛
[04:05.47] 知足的快樂 叫我忍受心痛
[04:16.35]' where ni_id = 133;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-102.jpg', ni_lyric = '[00:27.50] 愛像一陣風 吹完它就走 這樣的節奏 誰都無可奈何
[00:40.91] 沒有妳以後 我靈魂失控 黑雲在降落 我被它拖著走
[00:53.82] 靜靜悄悄默默離開 陷入了危險邊緣 Baby 我的世界已狂風暴雨
[01:07.52] 愛情來的太快 就像龍捲風 離不開暴風圈 來不及逃
[01:13.70] 我不能再想 我不能再想 我不 我不 我不能
[01:20.69] 愛情走的太快 就像龍捲風 不能承受 我已無處可躲
[01:27.26] 我不要再想 我不要再想 我不 我不 我不要再想你
[01:34.66] 不知不覺 你已經離開我 不知不覺 我跟了這節奏
[01:40.74] 後知後覺 又過了一個秋 後知後覺 我該好好生活
[01:47.21] 靜靜悄悄默默離開 陷入了危險邊緣 Baby 我的世界已狂風暴雨
[02:00.57] 愛情來的太快 就像龍捲風 離不開暴風圈 來不及逃
[02:07.21] 我不能再想 我不能再想 我不 我不 我不能
[02:13.93] 愛情走的太快 就像龍捲風 不能承受 我已無處可躲
[02:20.54] 我不要再想 我不要再想 我不 我不 我不要再想你
[02:29.14] 
[02:54.64] 愛情來的太快 就像龍捲風 離不開暴風圈 來不及逃
[03:00.41] 我不能再想 我不能再想 我不 我不 我不能
[03:07.15] 愛情走的太快 就像龍捲風 不能承受 我已無處可躲
[03:13.78] 我不要再想 我不要再想 我不 我不 我不要再想你
[03:21.53] 不知不覺 你已經離開我 不知不覺 我跟了這節奏
[03:27.26] 後知後覺 又過了一個秋 後知後覺 我該好好生活
[03:34.05] 不知不覺 你已經離開我 不知不覺 我跟了這節奏
[03:40.89] 後知後覺 又過了一個秋 後知後覺 我該好好生活
[03:47.62] 不知不覺 你已經離開我 不知不覺 我跟了這節奏
[03:54.26] 後知後覺 後知後覺
[03:57.18]' where ni_id = 102;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-17.jpg', ni_lyric = '[00:16.57] We were both young when I first saw you
[00:20.07] I close my eyes and the flashback starts
[00:24.30] I''m standing there
[00:26.43] On a balcony, in summer air
[00:31.98] See the lights, see the party, the ball gowns
[00:36.49] See you make your way through the crowd
[00:39.86] And say, "Hello"
[00:43.33] Little did I know
[00:48.03] That you were Romeo, you were throwing pebbles
[00:51.95] And my daddy said, "Stay away from Juliet"
[00:55.97] And I was crying on the staircase
[00:58.16] Begging you, "Please don''t go"
[01:03.40] And I said
[01:04.59] "Romeo take me somewhere we can be alone
[01:08.14] I''ll be waiting, all there''s left to do is run
[01:12.77] You''ll be the prince, and I''ll be the princess
[01:16.50] It''s a love story, baby, just say yes"
[01:21.30] 
[01:24.87] So I sneak out to the garden to see you
[01:28.68] We keep quiet ''cause we''re dead if they knew
[01:32.51] So close your eyes
[01:35.47] Escape this town for a little while, oh, oh
[01:40.41] ''Cause you were Romeo, I was a scarlet letter
[01:44.25] And my daddy said, "Stay away from Juliet"
[01:47.74] But you were everything to me
[01:50.65] I was begging you, "Please don''t go"
[01:55.08] And I said
[01:56.58] "Romeo, take me somewhere we can be alone
[02:00.35] I''ll be waiting, all there''s left to do is run
[02:04.87] You''ll be the prince, and I''ll be the princess
[02:09.08] It''s a love story, baby, just say yes"
[02:12.98] Romeo, save me, they''re trying to tell me how to feel
[02:17.74] This love is difficult, but it''s real
[02:21.33] Don''t be afraid, we''ll make it out of this mess
[02:25.39] It''s a love story, baby, just say yes
[02:29.66] 
[02:33.37] Oh, oh-oh
[02:37.50] 
[02:44.73] I got tired of waiting
[02:48.87] Wondering if you were ever coming around
[02:52.22] My faith in you was fading
[02:57.27] When I met you on the outskirts of town
[03:00.20] And I said
[03:01.47] "Romeo, save me, I''ve been feeling so alone
[03:05.73] I keep waiting for you, but you never come
[03:09.87] Is this in my head? I don''t know what to think"
[03:13.97] He knelt to the ground and pulled out a ring
[03:17.42] And said
[03:18.09] "Marry me, Juliet, you''ll never have to be alone
[03:22.04] I love you, and that''s all I really know
[03:25.82] I talked to your dad, go pick out a white dress
[03:30.08] It''s a love story, baby, just say yes"
[03:34.68] 
[03:37.63] Oh, oh-oh
[03:41.44] Oh, oh-oh, oh
[03:46.15] ''Cause we were both young when I first saw you
[03:48.65]' where ni_id = 17;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-36.jpg', ni_lyric = '[00:02.73] Lost in your mind, I wanna know
[00:11.85] Am I losin'' my mind?
[00:19.10] Never let me go
[00:21.12] If this night is not forever, at least we are together
[00:27.02] I know I''m not alone
[00:29.45] I know I''m not alone
[00:32.32] Anywhere, whenever
[00:34.47] Apart but still together
[00:36.91] I know I''m not alone
[00:39.39] I know I''m not alone
[00:44.62] 
[00:49.25] I know I''m not alone
[00:54.48] 
[00:59.08] I know I''m not alone
[01:04.49] Unconscious mind, l''m wide awake
[01:13.65] Wanna feel one last time
[01:20.64] Take my pain away
[01:23.51] 
[01:32.94] If this night is not forever, at least we are together
[01:38.94] I know I''m not alone
[01:41.24] I know I''m not alone
[01:44.18] Anywhere, whenever
[01:46.24] Apart but still together
[01:48.71] I know I''m not alone
[01:51.27] I know I''m not alone
[01:55.72] 
[02:01.12] I know I''m not alone
[02:06.27] 
[02:10.92] I know I''m not alone
[02:15.45] I''m not alone
[02:17.86] I''m not alone
[02:20.27] I''m not alone (I know I''m not alone)
[02:25.20] I''m not alone
[02:27.68] I''m not alone
[02:30.02] I''m not alone (I know I''m not alone)
[02:33.71]' where ni_id = 36;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-30.jpg', ni_lyric = '[ti:紅豆]
[ar:王菲]
[al:唱遊]
[by:]
[offset:0]

[00:00.00]紅豆 - 王菲 (Faye Wong)
[00:04.12]詞：林夕
[00:08.25]曲：柳重言
[00:12.38]編曲：辛偉力
[00:16.51]還沒好好的感受
[00:20.53]雪花綻放的氣候
[00:24.95]我們一起顫抖 會更明白
[00:30.34]什麽是溫柔
[00:33.51]還沒跟你牽著手
[00:37.80]走過荒蕪的沙丘
[00:42.05]可能從此以後
[00:45.30]學會珍惜天長和地久
[00:50.76]有時候 有時候
[00:55.01]我會相信一切有盡頭
[00:59.25]相聚離開 都有時候
[01:03.55]沒有什麽會永垂不朽
[01:07.81]可是我 有時候
[01:12.10]寧願選擇留戀不放手
[01:16.35]等到風景都看透
[01:20.72]也許你會陪我 看細水長流
[01:42.20]還沒為你把紅豆
[01:46.36]熬成纏綿的傷口
[01:50.64]然後一起分享 會更明白
[01:56.03]相思的哀愁
[01:59.20]還沒好好的感受
[02:03.50]醒著親吻的溫柔
[02:07.79]可能在我左右 你才追求
[02:13.16]孤獨的自由
[02:18.47]有時候 有時候
[02:22.84]我會相信一切有盡頭
[02:27.08]相聚離開 都有時候
[02:31.37]沒有什麽會永垂不朽
[02:35.71]可是我 有時候
[02:39.93]寧願選擇留戀不放手
[02:44.27]等到風景都看透
[02:48.54]也許你會陪我 看細水長流
[03:07.88]有時候 有時候
[03:12.13]我會相信一切有盡頭
[03:16.37]相聚離開 都有時候
[03:20.69]沒有什麽會永垂不朽
[03:24.97]可是我 有時候
[03:29.25]寧願選擇留戀不放手
[03:33.55]等到風景都看透
[03:37.84]也許你會陪我看細水長流' where ni_id = 30;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-4.jpg', ni_lyric = '[00:03.26]告白氣球
[00:23.75]塞納河畔 左岸的咖啡
[00:26.64]我手一杯 品嚐你的美
[00:29.70]留下唇印的嘴 whoa
[00:34.76]花店玫瑰 名字寫錯誰?
[00:37.22]告白氣球 風吹到對街
[00:40.47]微笑在天上飛 (該你們)
[00:44.44]你說你有點難追 想讓我知難而退
[00:49.89]禮物不需挑最貴 只要香榭的落葉
[00:54.92]營造浪漫的約會 不害怕搞砸一切
[01:00.45]擁有你就擁有 全世界
[01:05.43]親愛的 愛上你 從那天起
[01:11.71]甜蜜的很輕易 whoa
[01:16.36]親愛的 別任性 你的眼睛
[01:22.46]在說我願意
[01:28.55]下面的朋友準備好了嗎?
[01:49.21]塞納河畔 左岸的咖啡
[01:52.27]我手一杯 品嚐你的美
[01:55.22]留下唇印的嘴 whoo
[01:59.99]花店玫瑰 名字寫錯誰?
[02:02.63]告白氣球 風吹到對街
[02:05.82]微笑在天上飛 whoa
[02:09.77]你說你有點難追 想讓我知難而退
[02:14.99]禮物不需挑最貴 只要香榭的落葉
[02:20.30]營造浪漫的約會 不害怕搞砸一切
[02:25.81]擁有你就擁有 全世界
[02:30.82]親愛的 愛上你 從那天起
[02:37.12]甜蜜的很輕易
[02:41.71]親愛的 別任性 你的眼睛
[02:47.69]在說我願意
[02:52.26]親愛的 愛上你 戀愛日記
[02:58.46]飄香水的回憶 whoa
[03:03.05]一整瓶 的夢境 全都有你
[03:09.12]攪拌在一起
[03:13.78]親愛的別任性 你的眼睛
[03:22.11]在說我願意
[03:28.12]謝謝
[03:29.65](親愛的 愛上你 從那天起)
[03:29.94](甜蜜的很輕易)
[03:30.51](親愛的 別任性 你的眼睛)
[03:31.16](在說我願意)
[03:33.88]' where ni_id = 4;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-129.jpg', ni_lyric = '[00:17.74] 無求甚麼 無尋甚麼
[00:22.52] 突破天地 但求夜深
[00:26.82] 奔波以後 能望見你
[00:33.08] 你可否知道麼
[00:36.57] 平凡亦可 平淡亦可
[00:41.24] 自有天地 但求日出
[00:46.66] 清早到後 能望見你
[00:51.85] 那已經很好過
[00:58.14] 當身邊的一切如風 是你讓我找到根蒂
[01:07.80] 不願離開 只願留低 情是永不枯萎
[01:17.06] 而每過一天 每一天 這醉者
[01:21.41] 便愛你多些 再多些 至滿瀉
[01:26.57] 我發覺我最愛與你編寫
[01:30.83] 哦噢 以後明天的深夜
[01:35.68] 而每過一天 每一天 這醉者
[01:40.51] 便愛你多些 再多些 至滿瀉
[01:45.54] 我最愛你與我這生一起
[01:49.92] 哦噢 哪懼明天風高路斜
[01:56.05] 
[02:12.41] 名是甚麼 財是甚麼
[02:17.36] 是好滋味 但如在生
[02:22.26] 朝朝每夜 能望見你
[02:28.25] 那更加的好過
[02:34.51] 當身邊的一切如風 是你讓我找到根蒂
[02:43.87] 不願離開 只願留低 情是永不枯萎
[02:53.02] 而每過一天 每一天 這醉者
[02:57.99] 便愛你多些 再多些 至滿瀉
[03:02.53] 我發覺我最愛與你編寫
[03:06.72] 哦噢 以後明天的深夜
[03:12.17] 而每過一天 每一天 這醉者
[03:17.09] 便愛你多些 再多些 至滿瀉
[03:21.80] 我最愛你與我這生一起
[03:26.01] 哦噢 哪懼明天風高路斜
[03:36.42] 而每過一天 每一天 這醉者
[03:40.82] 便愛你多些 再多些 至滿瀉
[03:45.90] 我發覺我最愛與你編寫
[03:50.19] 哦噢 以後明天的深夜
[03:55.36] 而每過一天 每一天 這情深者
[04:00.26] 便愛你多些 然後再多一些
[04:04.84] 我最愛你與我這生一起
[04:09.21] 哦噢 哪懼明天風高路斜
[04:19.67] 嗚 嗚
[04:39.31]' where ni_id = 129;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-109.jpg', ni_lyric = '[00:07.49] 我見過天使
[00:09.26] 遇過魔鬼
[00:10.90] 親愛的 你到底
[00:12.73] 你到底是誰
[00:14.28] 夜裡做了美麗的惡夢
[00:17.44] 想清醒 我卻抵不過心動
[00:20.89] 哦 夢裡你是無底的黑洞
[00:24.56] 我無力抗拒失重
[00:27.44] 我的意識自控 脈搏流動
[00:31.78] 全被你神秘引力操控
[00:34.97] 親愛的 你是危險的迷宮
[00:38.66] 我找不到出口
[00:43.17] You took my heart away, away, away, away
[00:50.26] My head is blown away, away, away, away
[00:57.16] 你就是傳說來自天堂的魔鬼
[01:04.07] ''Cause you took my heart away, away, away, away, away, away, away
[01:11.42] Oh-oh-oh-oh-oh, oh-oh
[01:14.90] Oh-oh-oh-oh-oh, oh-oh-oh
[01:18.54] Oh-oh-oh-oh-oh, oh-oh
[01:21.95] Oh-oh-oh-oh-oh, oh-oh-oh
[01:26.45] 拜託 別對我細心問候
[01:29.89] 這是你也不察覺的陰謀
[01:33.33] 哦 我討厭你無心的微笑
[01:37.02] 我快無可救藥
[01:39.95] 你像一個漩渦 慢慢讓我
[01:44.40] 無法抽離一直地墜落
[01:47.39] 親愛的 你是優雅的惡魔
[01:50.77] 一點一點把我吞沒
[01:53.63] You took my heart away, away, away, away
[02:00.84] My head is blown away, away, away, away
[02:07.72] 你就是傳說來自天堂的魔鬼
[02:14.61] ''Cause you took my heart away, away, away, away, away, away, away
[02:22.09] Oh-oh-oh-oh-oh, oh-oh
[02:25.41] Oh-oh-oh-oh-oh, oh-oh-oh
[02:28.94] Oh-oh-oh-oh-oh, oh-oh
[02:32.48] Oh-oh-oh-oh-oh, oh-oh-oh
[02:37.75] 如果你是蛇的誘惑
[02:40.32] 你存心迷惑 我才能軟弱
[02:44.52] 但你是牛頓頭上那顆
[02:47.28] 若無其事的蘋果
[02:51.99] You took my heart away, away, away, away
[02:58.81] You took my heart away, away, away, away
[03:06.03] (You took my heart away, away, away, away)
[03:13.16] (My head is blown away, away, away, away)
[03:20.26] 你就是傳說來自天堂的魔鬼
[03:27.19] ''Cause you took my heart away, away, away, away, away, away, away
[03:34.22] Oh-oh-oh-oh-oh, oh-oh
[03:37.78] Oh-oh-oh-oh-oh, oh-oh-oh
[03:41.48] Oh-oh-oh-oh-oh, oh-oh
[03:44.87] Oh-oh-oh-oh-oh, oh-oh-oh
[03:48.34] Oh-oh-oh-oh-oh, oh-oh
[03:52.03] Oh-oh-oh-oh-oh, oh-oh-oh
[03:55.45] Oh-oh-oh-oh-oh, oh-oh (你到底是誰 你是誰)
[03:58.97] Oh-oh-oh-oh-oh, oh-oh (你到底是誰)
[04:01.01]' where ni_id = 109;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-122.jpg', ni_lyric = '[00:16.83] Loving can hurt
[00:21.20] Loving can hurt sometimes
[00:25.66] But it''s the only thing
[00:28.59] That I know
[00:31.64] 
[00:34.47] And when it gets hard
[00:38.49] You know it can get hard sometimes
[00:43.44] It is the only thing that makes us feel alive
[00:50.51] 
[00:53.60] We keep this love in a photograph
[00:58.01] We make these memories for ourselves
[01:01.69] Where our eyes are never closing
[01:04.22] Hearts are never broken
[01:06.52] And time''s forever frozen still
[01:10.10] So you can keep me
[01:13.44] Inside the pocket of your ripped jeans
[01:17.85] Holdin'' me closer ''til our eyes meet
[01:22.20] You won''t ever be alone
[01:26.82] Wait for me to come home
[01:30.11] 
[01:32.32] Loving can heal
[01:36.75] Loving can mend your soul
[01:41.22] And is the only thing
[01:44.07] That I know, know
[01:49.50] I swear it will get easier
[01:53.29] Remember that with every piece of ya, mmm
[01:59.15] And it''s the only thing we take with us when we die, mmm
[02:06.52] 
[02:09.28] We keep this love in a photograph
[02:13.89] We make these memories for ourselves
[02:17.26] Where our eyes are never closing
[02:19.84] Hearts were never broken
[02:21.95] And time''s forever frozen still
[02:25.84] So you can keep me
[02:29.04] Inside the pocket of your ripped jeans
[02:33.48] Holdin'' me closer ''til our eyes meet
[02:37.84] You won''t ever be alone
[02:43.61] And if you hurt me
[02:46.77] Well, that''s okay, baby, only words bleed
[02:51.12] Inside these pages you just hold me
[02:55.52] And I won''t ever let you go
[03:00.14] Wait for me to come home
[03:04.66] Wait for me to come home
[03:08.97] Wait for me to come home
[03:13.49] Wait for me to come home
[03:19.28] Oh, you can fit me
[03:21.52] Inside the necklace you got when you were 16
[03:26.62] Next to your heartbeat where I should be
[03:31.18] Keep it deep within your soul
[03:37.08] And if you hurt me
[03:39.90] Well, that''s okay, baby, only words bleed
[03:44.50] Inside these pages you just hold me
[03:48.96] And I won''t ever let you go
[03:54.53] When I''m away
[03:57.86] I will remember how you kissed me
[04:02.32] Under the lamppost back on 6th street
[04:06.75] Hearing you whisper through the phone
[04:11.15] Wait for me to come home
[04:13.64]' where ni_id = 122;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-130.jpg', ni_lyric = '[00:17.82]人漸醉了夜更深 在這一刻多麼接近
[00:25.59]思想彷似在搖撼 矛盾也更深
[00:32.73]曾被破碎過的心 讓你今天輕輕貼近
[00:40.03]多少安慰及疑問偷偷的再生?
[00:46.87]情難自禁 我卻其實屬於極度容易受傷的女人
[00:54.19]不要 不要 不要驟來驟去 請珍惜我的心
[01:01.40]如明白我 繼續情願熱戀這個容易受傷的女人
[01:08.61]不要等 這一刻請熱吻
[01:16.43]長夜有你醉也真 讓我終於找到信任
[01:23.62]不管一切是疑問 快樂是情人
[01:59.40]曾害怕了這一生 是你始終甘心靠近
[02:07.29]我方知擁有著緣份 重建我信心
[02:14.37]曾被破碎過的心 讓你今天輕輕貼近
[02:21.76]多少安慰及疑問偷偷的再生?
[02:28.64]情難自禁 我卻其實屬於極度容易受傷的女人
[02:35.91]不要 不要 不要驟來驟去 請珍惜我的心
[02:43.27]如明白我 繼續情願熱戀這個容易受傷的女人
[02:50.31]終此一生 也火般的熱吻
[02:58.12]長夜有你醉也真 讓我終於找到信任
[03:05.34]不管一切是疑問 快樂是情人
[03:12.14]情難自禁 我卻其實屬於極度容易受傷的女人
[03:19.41]不要 不要 不要驟來驟去 請珍惜我的心
[03:26.75]如明白我 繼續情願熱戀這個容易受傷的女人
[03:33.98]不要等 這一刻請熱吻
[03:41.73]長夜有你醉也真 讓我終於找到信任
[03:48.96]不管一切是疑問 快樂是情人' where ni_id = 130;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-101.jpg', ni_lyric = '[00:00.23] 只剩下鋼琴陪我彈了一天
[00:33.28] 睡著的大提琴 安靜的舊舊的
[00:41.25] 我想你已表現的非常明白
[00:46.14] 我懂我也知道 你沒有捨不得
[00:54.40] 你說你也會難過 我不相信
[01:00.29] 牽著你陪著我 也只是曾經
[01:06.52] 希望他是真的比我還要愛你
[01:13.18] 我才會逼自己離開
[01:19.08] 
[01:21.35] 你要我說多難堪 我根本不想分開
[01:28.12] 為什麼還要我用微笑來帶過
[01:34.01] 我沒有這種天份 包容你也接受他
[01:41.12] 不用擔心的太多 我會一直好好過
[01:48.09] 你已經遠遠離開 我也會慢慢走開
[01:54.47] 為什麼我連分開都遷就著你
[02:01.15] 我真的沒有天份 安靜的沒這麼快
[02:07.84] 我會學著放棄你 是因為我太愛你
[02:16.01] 
[02:28.21] 只剩下鋼琴陪我彈了一天
[02:33.35] 睡著的大提琴 安靜的舊舊的
[02:40.70] 我想你已表現的非常明白
[02:46.38] 我懂我也知道 你沒有捨不得
[02:54.16] 你說你也會難過我不相信
[03:00.48] 牽著你陪著我 也只是曾經
[03:07.24] 希望他是真的比我還要愛你
[03:13.78] 我才會逼自己離開
[03:19.37] 
[03:21.42] 你要我說多難堪 我根本不想分開
[03:28.55] 為什麼還要我用微笑來帶過
[03:34.96] 我真的沒有天份 包容你也接受他
[03:41.31] 不用擔心的太多 我會一直好好過
[03:48.15] 你已經遠遠離開 我也會慢慢走開
[03:55.05] 為什麼我連分開都遷就著你
[04:01.03] 我真的沒有天份 安靜的沒這麼快
[04:08.58] 我會學著放棄你 是因為我太愛你
[04:16.75] 是因為我太愛你
[04:20.21]' where ni_id = 101;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-136.jpg', ni_lyric = '[00:04.36] Wait a second, let me catch my breath
[00:09.33] Remind me how it feels to hear your voice
[00:14.84] Your lips are movin'', I can''t hear a thing
[00:20.54] Livin'' life as if we had a choice
[00:26.02] Anywhere, anytime
[00:28.77] I would do anything for you
[00:34.18] Anything for ya
[00:36.80] Yesterday got away
[00:39.64] Melodies stuck inside your head
[00:44.70] A song in every breath
[00:47.77] Sing me to sleep now
[00:52.96] Sing me to sleep
[00:57.97] Oh, won''t you sing me to sleep now?
[01:03.77] Sing me to sleep
[01:08.78] 
[01:31.43] Remember me now, time cannot erase
[01:37.00] I can hear your whispers in my mind
[01:42.33] I''ve become what you cannot embrace
[01:47.50] Our memory will be my lullaby
[01:53.22] Sing me to sleep now
[01:58.33] Sing me to sleep
[02:03.44] Oh, won''t you sing me to sleep now?
[02:09.24] Sing me to sleep
[02:14.41] 
[02:37.01] Any-anytime
[02:39.66] I would do-do-do-do-do
[02:42.89] Time away
[02:45.06] Yesterday-day-day-day
[02:48.09] Any-anytime
[02:50.67] I would do-do-do-do-do
[02:53.85] Time away
[02:56.08] Yesterday-day-day-day
[02:58.47]' where ni_id = 136;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-115.jpg', ni_lyric = ni_lyric where ni_id = 115;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-31.jpg', ni_lyric = '[00:00.00]传奇 - 王菲 (Faye Wong)
[00:12.17]词：刘兵
[00:24.35]曲：李健
[00:36.52]只是因为在人群中
[00:39.39]多看了你一眼
[00:41.57]
[00:43.86]再也没能忘掉你容颜
[00:47.35]
[00:51.59]梦想着偶然能有一天再相见
[00:56.94]
[00:58.82]从此我开始孤单思念
[01:02.51]
[01:05.80]想你时 你在天边
[01:10.23]
[01:13.32]想你时 你在眼前
[01:17.77]
[01:21.00]想你时 你在脑海
[01:25.51]
[01:28.50]想你时 你在心田
[01:33.54]
[01:36.24]宁愿相信我们前世有约
[01:40.71]
[01:42.44]今生的爱情故事 不会再改变
[01:47.48]
[01:51.10]宁愿用这一生等你发现
[01:55.66]
[01:57.50]我一直在你身旁 从未走远
[02:02.91]
[02:39.95]只是因为在人群中
[02:43.01]多看了你一眼
[02:45.22]
[02:47.42]再也没能忘掉你容颜
[02:51.08]
[02:54.86]梦想着偶然能有一天再相见
[03:00.30]
[03:02.35]从此我开始孤单思念
[03:05.99]
[03:09.38]想你时 你在天边
[03:13.99]
[03:16.87]想你时 你在眼前
[03:21.27]
[03:24.35]想你时 你在脑海
[03:28.89]
[03:31.85]想你时 你在心田
[03:36.05]
[03:39.83]宁愿相信我们前世有约
[03:44.52]
[03:46.23]今生的爱情故事 不会再改变
[03:51.70]
[03:54.80]宁愿用这一生等你发现
[03:59.41]
[04:01.26]我一直在你身旁 从未走远
[04:06.50]
[04:09.87]宁愿相信我们前世有约
[04:14.45]
[04:16.22]今生的爱情故事 不会再改变
[04:21.17]
[04:24.93]宁愿用这一生等你发现
[04:30.10]
[04:31.31]我一直在你身旁 从未走远
[04:36.66]
[04:40.99]只是因为在人群中
[04:44.10]多看了你一眼
[04:44.10]' where ni_id = 31;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-18.jpg', ni_lyric = '[00:05.67] I have this thing where I get older, but just never wiser
[00:10.30] Midnights become my afternoons
[00:15.13] When my depression works the graveyard shift
[00:18.31] All of the people I''ve ghosted stand there in the room
[00:24.61] I should not be left to my own devices
[00:28.08] They come with prices and vices
[00:30.60] I end up in crises
[00:32.45] Tale as old as time
[00:35.05] I wake up screaming from dreaming
[00:37.66] One day I''ll watch as you''re leaving
[00:40.05] ''Cause you got tired of my scheming
[00:42.48] For the last time
[00:44.32] It''s me
[00:45.82] Hi!
[00:47.13] I''m the problem, it''s me
[00:49.38] At teatime
[00:51.93] Everybody agrees
[00:54.90] I''ll stare directly at the sun, but never in the mirror
[00:59.42] It must be exhausting always rooting for the anti-hero
[01:05.20] 
[01:09.73] Sometimes I feel like everybody is a sexy baby
[01:14.78] And I''m a monster on the hill
[01:19.67] Too big to hang out
[01:21.06] Slowly lurching toward your favorite city
[01:24.69] Pierced through the heart but never killed
[01:29.43] Did you hear my covert narcissism
[01:32.27] I disguise as altruism?
[01:35.16] Like some kind of congressman
[01:36.75] Tale as old as time
[01:39.43] I wake up screaming from dreaming
[01:41.85] One day, I''ll watch as you''re leaving
[01:44.54] And life will lose all its meaning
[01:46.90] For the last time
[01:48.86] It''s me
[01:50.37] Hi!
[01:51.51] I''m the problem, it''s me (I''m the problem, it''s me)
[01:53.68] At teatime
[01:56.55] Everybody agrees
[01:59.21] I''ll stare directly at the sun, but never in the mirror
[02:03.63] It must be exhausting always rooting for the anti-hero
[02:09.82] 
[02:13.91] I have this dream my daughter-in-law kills me for the money
[02:18.97] She thinks I left them in the will
[02:24.09] The family gathers ''round and reads it
[02:26.79] And then someone screams out
[02:29.09] "She''s laughing up at us from hell!"
[02:33.42] It''s me
[02:34.83] Hi!
[02:35.89] I''m the problem, it''s me
[02:38.25] It''s me
[02:39.74] Hi!
[02:41.81] I''m the problem, it''s me
[02:43.59] It''s me
[02:44.72] Hi!
[02:46.88] Everybody agrees
[02:48.25] Everybody agrees
[02:51.04] 
[02:53.12] It''s me
[02:54.61] Hi! (Hi!)
[02:55.92] I''m the problem, it''s me (I''m the problem, it''s me)
[02:58.09] At teatime
[03:00.67] Everybody agrees (everybody agrees)
[03:03.55] I''ll stare directly at the sun, but never in the mirror
[03:08.04] It must be exhausting always rooting for the anti-hero
[03:12.21]' where ni_id = 18;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-9.jpg', ni_lyric = '[00:00.96] 陽光下的泡沫 是彩色的
[00:07.85] 就像被騙的我 是幸福的
[00:14.91] 追究什麼對錯 你的謊言
[00:22.27] 基於你還愛我
[00:28.22] 美麗的泡沫 雖然一剎花火
[00:35.40] 你所有承諾 雖然都太脆弱
[00:42.23] 但愛像泡沫 如果能夠看破
[00:49.52] 有什麼難過
[00:57.37] 早該知道泡沫 一觸就破
[01:04.69] 就像已傷的心 不勝折磨
[01:11.41] 也不是誰的錯 謊言再多
[01:18.52] 基於你還愛我
[01:25.02] 美麗的泡沫 雖然一剎花火
[01:31.32] 你所有承諾 雖然都太脆弱
[01:38.80] 愛本是泡沫 如果能夠看破
[01:46.09] 有什麼難過
[01:53.16] 再美的花朵 盛開過就凋落
[02:00.36] 再亮眼的星 一閃過就墜落
[02:07.24] 愛本是泡沫 如果能夠看破
[02:14.22] 有什麼難過
[02:21.27] 為什麼難過 有什麼難過
[02:35.31] 為什麼難過
[02:45.92] 全都是泡沫 只一剎的花火
[02:52.94] 你所有承諾 全部都太脆弱
[03:00.14] 而你的輪廓 怪我沒有看破
[03:07.11] 才如此難過
[03:13.95] 相愛的把握 要如何再搜索
[03:21.28] 相擁著寂寞 難道就不寂寞
[03:28.23] 愛本是泡沫 怪我沒有看破
[03:35.47] 才如此難過
[03:43.65] 在雨下的泡沫 一觸就破
[03:50.39] 當初熾熱的心 早已沉沒
[03:57.32] 說什麼你愛我 如果騙我
[04:04.47] 我寧願你沉默
[04:09.67]' where ni_id = 9;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-100.jpg', ni_lyric = '[00:29.21] 小學籬芭旁的蒲公英
[00:35.36] 是記憶裡有味道的風景
[00:42.18] 午睡操場傳來蟬的聲音
[00:49.86] 多少年後也還是很好聽
[00:57.39] 將願望折紙飛機寄成信
[01:04.07] 因為我們等不到那流星
[01:10.96] 認真投決定命運的硬幣
[01:17.98] 卻不知道到底能去哪裡
[01:25.34] 一起長大的約定 那樣清晰
[01:33.82] 打過勾的我相信
[01:39.42] 說好要一起旅行 是妳如今
[01:47.98] 唯一堅持的任性
[01:56.20] 
[02:22.07] 在走廊上罰站打手心
[02:28.95] 我們卻注意窗邊的蜻蜓
[02:36.06] 我去到哪裡妳都跟很緊
[02:42.65] 很多的夢在等待著進行
[02:49.84] 一起長大的約定 那樣清晰
[02:58.60] 打過勾的我相信
[03:03.96] 說好要一起旅行 是妳如今
[03:12.71] 唯一堅持的任性
[03:18.07] 一起長大的約定 那樣真心
[03:26.63] 與妳聊不完的曾經
[03:32.18] 而我已經分不清 妳是友情
[03:41.01] 還是錯過的愛情
[03:47.07]' where ni_id = 100;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-5.jpg', ni_lyric = '[00:37.16] 風到這裡就是黏 黏住過客的思念
[00:44.58] 雨到了這裡纏成線 纏著我們流連人世間
[00:52.86] 你在身邊就是緣 緣份寫在三生石上面
[01:00.79] 愛有萬分之一甜 寧願我就葬在這一點
[01:08.88] 圈圈圓圓圈圈 天天年年天天
[01:13.05] 的我 深深看你的臉
[01:16.28] 生氣的溫柔 埋怨的溫柔 的臉
[01:23.44] 不懂愛恨情愁煎熬的我們
[01:27.92] 都以為相愛就像風雲的善變
[01:31.82] 相信愛一天 抵過永遠
[01:36.38] 在這一剎那凍結了時間
[01:39.97] 不懂怎麼表現溫柔的我們
[01:43.74] 還以為殉情只是古老的傳言
[01:47.96] 離愁能有多痛 痛有多濃
[01:52.25] 當夢被埋在江南煙雨中 心碎了才懂
[02:00.02] 
[02:20.74] 圈圈圓圓圈圈 天天年年天天
[02:24.70] 的我 深深看你的臉
[02:28.16] 生氣的溫柔 埋怨的溫柔 的臉
[02:35.61] 不懂愛恨情愁煎熬的我們
[02:40.17] 都以為相愛就像風雲的善變
[02:44.13] 相信愛一天 抵過永遠
[02:48.48] 在這一剎那凍結了時間
[02:52.31] 不懂怎麼表現溫柔的我們
[02:56.34] 還以為殉情只是古老的傳言
[03:00.02] 離愁能有多痛 痛有多濃
[03:04.31] 當夢被埋在江南煙雨中 心碎了才懂
[03:11.93] 
[03:19.26] 相信愛一天 抵過永遠
[03:24.66] 在這一剎那凍結了時間
[03:28.15] 不懂怎麼表現溫柔的我們
[03:31.81] 還以為殉情只是古老的傳言
[03:35.87] 離愁能有多痛 痛有多濃
[03:40.32] 當夢被埋在江南煙雨中 心碎了才懂
[03:48.02]' where ni_id = 5;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-34.jpg', ni_lyric = '[00:13.17] 走在風中 今天陽光 突然好溫柔
[00:19.65] 天的溫柔 地的溫柔 像你抱著我
[00:26.09] 然後發現 你的改變 孤單的今後
[00:31.68] 如果冷 該怎麼渡過
[00:42.23] 天邊風光 身邊的我 都不在你眼中
[00:48.76] 你的眼中 藏著什麼 我從來都不懂
[00:55.20] 沒有關係 你的世界 就讓你擁有
[01:00.77] 不打擾 是我的溫柔
[01:11.08] 不知道 不明瞭 不想要 為什麼 我的心
[01:17.51] 明明是想靠近 卻孤單的黎明
[01:23.97] 不知道 不明瞭 不想要 為什麼 我的心
[01:30.50] 那愛情的綺麗 總是在孤單裡
[01:36.95] 再把我的最好的愛給你
[01:44.14] 不知不覺 不情不願 又到巷子口
[01:50.35] 我沒有哭 也沒有笑 因為這是夢
[01:56.77] 沒有預兆 沒有理由 你真的有說過
[02:02.37] 如果有 就讓你自由
[02:10.71] 
[02:32.24] 不知道 不明瞭 不想要 為什麼 我的心
[02:38.67] 明明是想靠近 卻孤單的黎明
[02:45.17] 不知道 不明瞭 不想要 為什麼 我的心
[02:51.78] 那愛情的綺麗 總是在孤單裡
[02:58.13] 再把我的最好的愛給你
[03:04.93] 不知不覺 不情不願 又到巷子口
[03:11.28] 我沒有哭 也沒有笑 因為這是夢
[03:17.96] 沒有預兆 沒有理由 你真的有說過
[03:23.62] 如果有 就讓你自由
[03:32.97] 自由
[03:38.62] 這是我的溫柔
[03:41.66] 這是我的溫柔
[03:45.00] 這是我的溫柔
[03:48.27] 這是我的
[03:52.23] 溫柔
[04:03.26] 就讓你自由
[04:15.16]' where ni_id = 34;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-29.jpg', ni_lyric = '[00:07.75] ※※ 前奏 ※※
[00:09.54] € € €
[00:10.70] € €
[00:11.76] €
[00:29.71] 愛過的人 我已不再擁有
[00:36.07] 許多故事 有傷心的理由
[00:42.73] 這一次 我的愛情 等不到天長地久
[00:49.78] 錯過的人 是否可以回首
[00:57.01] 愛過的心 沒有任何請求
[01:04.44] 許多故事 有傷心的理由
[01:11.33] 這一次 我的愛情 等不到天長地久
[01:18.32] 走過的路 再也不能停留
[01:24.76] 一千個傷心的理由
[01:29.36] 傷心的理由
[01:32.05] 一千個傷心的理由
[01:32.81] 傷心的理由
[01:33.67] 最後我的愛情在故事裡慢慢陳舊
[01:40.52] 一千個傷心的理由
[01:43.19] 傷心的理由
[01:43.63] 一千個傷心的理由
[01:46.32] 傷心的理由
[01:47.47] 最後在別人的故事裡我被遺忘
[01:58.99] ※※ 間奏 ※※
[02:08.70] 愛過的心 沒有任何請求
[02:18.51] 許多故事 有傷心的理由
[02:24.92] 這一次 我的愛情 等不到天長地久
[02:32.02] 走過的路 再也不能停留
[02:39.30] 一千個傷心的理由
[02:41.89] 傷心的理由
[02:42.86] 一千個傷心的理由
[02:45.56] 傷心的理由
[02:46.74] 最後我的愛情在故事裡慢慢陳舊
[02:53.51] 一千個傷心的理由
[02:55.97] 傷心的理由
[02:57.31] 一千個傷心的理由
[02:59.72] 傷心的理由
[03:01.04] 最後在別人的故事裡我被遺忘
[03:09.74] ※※ 間奏 ※※
[03:33.01] 一千個傷心的理由
[03:35.35] 傷心的理由
[03:36.48] 一千個傷心的理由
[03:39.03] 傷心的理由
[03:40.26] 最後我的愛情在故事裡慢慢陳舊
[03:46.95] 一千個傷心的理由
[03:49.79] 傷心的理由
[03:51.02] 一千個傷心的理由
[03:53.36] 傷心的理由
[03:54.57] 最後在別人的故事裡我被遺忘
[04:08.75] ※※ END ※※
[04:13.36]' where ni_id = 29;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-19.jpg', ni_lyric = '[00:03.68] Nice to meet you, where you been?
[00:07.36] I could show you incredible things
[00:10.00] Magic, madness, heaven, sin
[00:12.27] Saw you there and I thought
[00:14.85] Oh my God, look at that face
[00:17.39] You look like my next mistake
[00:19.85] Love''s a game, wanna play?
[00:24.62] New money, suit and tie
[00:27.92] I can read you like a magazine
[00:30.48] Ain''t it funny, rumors fly
[00:32.97] And I know you heard about me
[00:35.45] So hey, let''s be friends
[00:37.56] I''m dying to see how this one ends
[00:39.85] Grab your passport and my hand
[00:42.14] I can make the bad guys good for a weekend
[00:44.80] So it''s gonna be forever
[00:47.26] Or it''s gonna go down in flames
[00:49.91] You can tell me when it''s over
[00:52.27] If the high was worth the pain
[00:55.13] Got a long list of ex-lovers
[00:57.58] They''ll tell you I''m insane
[01:00.01] ''Cause you know I love the players
[01:02.54] And you love the game
[01:05.22] ''Cause we''re young and we''re reckless
[01:07.31] We''ll take this way too far
[01:09.76] It''ll leave you breathless
[01:12.36] Or with a nasty scar
[01:14.75] Got a long list of ex-lovers
[01:17.51] They''ll tell you I''m insane
[01:20.17] But I''ve got a blank space, baby
[01:23.62] And I''ll write your name
[01:25.49] Cherry lips, crystal skies
[01:32.73] I could show you incredible things
[01:35.42] Stolen kisses, pretty lies
[01:37.87] You''re the King, baby, I''m your Queen
[01:40.29] Find out what you want
[01:42.20] Be that girl for a month
[01:44.61] Wait, the worst is yet to come, oh no
[01:50.12] Screaming, crying, perfect storms
[01:53.02] I can make all the tables turn
[01:55.30] Rose garden filled with thorns
[01:57.89] Keep you second guessing like
[02:00.06] "Oh my God, who is she?"
[02:02.26] I get drunk on jealousy
[02:04.74] But you''ll come back each time you leave
[02:07.21] ''Cause, darling, I''m a nightmare dressed like a daydream
[02:10.17] So it''s gonna be forever
[02:12.72] Or it''s gonna go down in flames
[02:15.22] You can tell me when it''s over
[02:17.54] If the high was worth the pain
[02:20.04] Got a long list of ex-lovers
[02:22.51] They''ll tell you I''m insane
[02:25.25] ''Cause you know I love the players
[02:27.58] And you love the game
[02:30.13] ''Cause we''re young and we''re reckless
[02:32.56] We''ll take this way too far
[02:35.26] It''ll leave you breathless
[02:37.40] Or with a nasty scar
[02:40.12] Got a long list of ex-lovers
[02:42.56] They''ll tell you I''m insane
[02:45.27] But I''ve got a blank space, baby
[02:48.55] And I''ll write your name
[02:51.06] Boys only want love if it''s torture
[02:54.90] Don''t say I didn''t say, I didn''t warn ya
[02:59.47] Boys only want love if it''s torture
[03:04.73] Don''t say I didn''t say, I didn''t warn ya
[03:09.70] So it''s gonna be forever
[03:12.57] Or it''s gonna go down in flames
[03:15.15] You can tell me when it''s over
[03:17.02] If the high was worth the pain
[03:19.90] Got a long list of ex-lovers
[03:22.25] They''ll tell you I''m insane
[03:24.51] ''Cause you know I love the players
[03:27.27] And you love the game
[03:30.11] ''Cause we''re young and we''re reckless
[03:32.26] We''ll take this way too far
[03:34.98] It''ll leave you breathless
[03:37.49] Or with a nasty scar
[03:39.87] Got a long list of ex-lovers
[03:42.40] They''ll tell you I''m insane
[03:44.83] But I''ve got a blank space, baby
[03:48.41] And I''ll write your name
[03:50.51]' where ni_id = 19;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-137.jpg', ni_lyric = ni_lyric where ni_id = 137;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-118.jpg', ni_lyric = '[00:30.11] Midnight
[00:33.20] You come and pick me up, no headlights
[00:40.15] Long drive
[00:41.63] Could end in burning flames or paradise
[00:50.32] Fade into view, oh
[00:52.74] It''s been a while since I have even heard from you
[00:57.38] (Heard from you)
[01:01.54] I should just tell you to leave ''cause I
[01:03.88] Know exactly where it leads, but I
[01:06.54] Watch us go ''round and ''round each time
[01:09.34] You got that James Dean daydream look in your eye
[01:14.49] And I got that red lip classic thing that you like
[01:19.79] And when we go crashing down, we come back every time
[01:24.96] ''Cause we never go out of style
[01:31.44] We never go out of style
[01:34.22] You got that long hair, slicked back, white t-shirt
[01:39.13] And I got that good girl faith and a tight little skirt
[01:44.47] And when we go crashing down, we come back every time
[01:49.65] ''Cause we never go out of style
[01:51.96] We never go out of style
[01:55.60] So it goes
[01:58.36] He can''t keep his wild eyes on the road, mm, mm
[02:05.50] Takes me home
[02:08.60] Lights are off, he''s taking off his coat, mm yeah
[02:15.36] I say, "I heard, oh
[02:17.78] That you''ve been out and about with some other girl
[02:23.27] Some other girl"
[02:26.62] He says, "What you''ve heard is true, but I
[02:29.32] Can''t stop thinking about you and I
[02:31.47] I said, "I''ve been there too a few times"
[02:35.16] ''Cause you got that James Dean daydream look in your eye
[02:40.15] And I got that red lip classic thing that you like
[02:44.86] And when we go crashing down, we come back every time
[02:49.71] ''Cause we never go out of style
[02:52.77] We never go out of style
[02:55.09] You got that long hair, slicked back, white t-shirt
[03:00.16] And I got that good girl faith and a tight little skirt
[03:05.25] And when we go crashing down, we come back every time
[03:10.14] ''Cause we never go out of style (we never go, we never go)
[03:12.74] We never go out of style
[03:15.41] Take me home
[03:16.78] Just take me home
[03:20.74] Yeah, just take me home
[03:29.69] (Out of style)
[03:30.03] Oh, you got that James Dean daydream look in your eye
[03:35.68] And I got that red lip classic thing that you like
[03:40.72] And when we go crashing down, we come back every time
[03:47.76] ''Cause we never go out of style
[03:50.36] We never go out of style
[03:53.17]' where ni_id = 118;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-104.jpg', ni_lyric = '[00:16.13] 久未放晴的天空
[00:20.14] 依舊留著妳的笑容
[00:24.60] 哭過 卻無法掩埋歉疚
[00:31.68] 風箏在陰天擱淺
[00:35.64] 想念還在等待救援
[00:40.29] 我拉著線 複習妳給的溫柔
[00:46.63] 曝曬在一旁的寂寞
[00:50.78] 笑我給不起承諾
[00:53.91] 怎麼會怎麼會 妳竟原諒了我
[01:01.26] 我只能永遠讀著對白
[01:05.65] 讀著我給妳的傷害
[01:09.57] 我原諒不了我
[01:12.32] 就請妳當作我已不在
[01:16.85] 我睜開雙眼 看著空白
[01:21.33] 忘記妳對我的期待
[01:25.22] 讀完了依賴 我很快就離開
[01:33.29] 
[01:53.84] 久未放晴的天空
[01:57.80] 依舊留著妳的笑容
[02:02.40] 哭過 卻無法掩埋歉疚
[02:09.61] 風箏在陰天擱淺
[02:13.42] 想念還在等待救援
[02:18.03] 我拉著線 複習妳給的溫柔
[02:24.39] 曝曬在一旁的寂寞
[02:28.48] 笑我給不起承諾
[02:31.77] 怎麼會怎麼會 妳竟原諒了我
[02:38.95] 我只能永遠讀著對白
[02:43.40] 讀著我給妳的傷害
[02:47.43] 我原諒不了我
[02:50.24] 就請妳當作我已不在
[02:54.66] 我睜開雙眼 看著空白
[02:59.19] 忘記妳對我的期待
[03:02.98] 讀完了依賴 我很快就
[03:09.00] 我只能永遠讀著對白
[03:14.79] 讀著我給妳的傷害
[03:18.66] 我原諒不了我
[03:21.44] 就請妳當作我已不在
[03:26.09] 我睜開雙眼 看著空白
[03:30.39] 忘記妳對我的期待
[03:34.33] 讀完了依賴 我很快就離開
[03:41.82]' where ni_id = 104;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-128.jpg', ni_lyric = '[00:24.60] 隨微風輕輕吹送着落霞
[00:30.92] 我已習慣在每晚傍晚想她
[00:36.89] 讓晚歸的心悄悄去看她
[00:43.26] 帶給她我心中無數牽挂
[00:49.42] 就在雨夜分手相對默默地沒留下一句話
[00:55.83] 望着她孤獨地走進茫茫夜色
[00:58.95] 只有寂寞的雨不停的下
[01:01.90] 遙遠的她從此相隔天涯
[01:08.41] 如何告訴她我夢裡只有她
[01:14.64] 遙遠的她是容易燃燒的火花
[01:20.90] 是我記憶中一個回不去的家
[01:31.79] 
[01:40.64] 隨朝露慢慢在日出蒸發
[01:46.32] 我已習慣在每晚清晨想她
[01:52.47] 讓早起的雨偷偷去看她
[01:58.81] 把那相思塗成天邊的花
[02:05.03] 想起雨夜分手相對默默地沒留下一句話
[02:11.12] 望着她孤獨地走進茫茫夜色
[02:14.33] 只有寂寞的雨不停的下
[02:17.41] 遙遠的她從此相隔天涯
[02:23.94] 如何告訴她我夢裡只有她
[02:29.88] 遙遠的她是容易燃燒的火花
[02:36.50] 是我記憶中一個回不去的家
[02:47.14] 
[03:07.58] 遙遠的她從此相隔天涯
[03:14.38] 如何告訴她我夢裡只有她
[03:19.95] 遙遠的她是容易燃燒的火花
[03:26.84] 是我記憶中一個回不去的家
[03:32.49] 遙遠的她從此相隔天涯
[03:39.24] 如何告訴她我夢裡只有她
[03:45.31] 遙遠的她是容易燃燒的火花
[03:52.09] 是我記憶中一個回不去的家 啊哈啊
[04:05.65]' where ni_id = 128;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-110.jpg', ni_lyric = '[00:09.05] 最近一直很好心情 不知道什麼原因
[00:18.02] 我現在這一種心情 我想要唱給你聽
[00:28.02] 
[00:37.00] 看著窗外的小星星 心裡想著我的秘密
[00:46.05] 算不算愛我不太確定 我只知道我在想你
[00:55.05] 
[01:04.01] 我們之間的距離好像忽遠又忽近
[01:09.07] 你明明不在我身邊我卻覺得很親
[01:13.01] Ha 有一種感覺我想說明
[01:18.06] 我心裡的祕密 是你給的甜蜜
[01:23.08] 我們之間的距離好像一點點靠近
[01:27.09] 是不是你對我也有一種特殊感情
[01:32.07] Ha 我猶豫要不要告訴你
[01:37.00] 我心裡的秘密 是我好像喜歡了你
[01:43.10] 
[01:51.03] 夜裡陪著我的聲音 就算沙了也動聽
[02:00.01] 這一種累了的聲音 是最溫柔的証明
[02:10.01] 
[02:15.01] (你是我 你是我的秘密)
[02:17.08] (我一直偷偷想著你)
[02:18.00] (你是我心裡的秘密)
[02:20.05] 我們之間的距離好像忽遠又忽近
[02:23.05] 你明明不在我身邊我卻覺得很親
[02:27.05] Ha 有一種感覺我想說明
[02:32.05] 我心裡的祕密 是你給的甜蜜
[02:37.08] 我們之間的距離好像一點點靠近
[02:41.02] 是不是你對我也有一種特殊感情
[02:46.02] Ha 我猶豫要不要告訴你
[02:50.03] 我心裡的秘密 是我好像喜歡了你
[02:58.03] 
[03:04.08] 這模糊的關係 是莫明的美麗
[03:13.03] 我們之間的距離好像忽遠又忽近
[03:18.00] 你明明不在我身邊我卻覺得很親
[03:23.02] Ha 這一刻我真的想說明
[03:27.03] 我心裡的祕密 是你給的甜蜜
[03:32.08] 我們之間的距離每天一點點靠近
[03:37.07] 這是種別人無法理解的特殊感情
[03:41.05] Ha 我要讓全世界都清晰
[03:46.09] 我心裡的秘密 是我會一直深愛著你 深愛著你
[03:57.03]' where ni_id = 110;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-22.jpg', ni_lyric = '[00:01.10] When your legs don''t work like they used to before
[00:07.10] And I can''t sweep you off of your feet
[00:13.27] Will your mouth still remember the taste of my love?
[00:19.37] Will your eyes still smile from your cheeks?
[00:23.44] And, darling, I will
[00:26.45] Be loving you ''til we''re 70
[00:32.14] 
[00:35.45] And, baby, my heart
[00:38.42] Could still fall as hard at 23
[00:46.07] And I''m thinking ''bout how
[00:48.58] People fall in love in mysterious ways
[00:54.60] Maybe just the touch of a hand
[01:00.54] Well, me, I fall in love with you every single day
[01:06.70] And I just wanna tell you I am
[01:11.67] So, honey, now
[01:15.05] 
[01:17.07] Take me into your loving arms
[01:23.18] Kiss me under the light of a thousand stars
[01:28.78] Place your head on my beating heart
[01:33.64] I''m thinking out loud
[01:36.61] Maybe we found love right where we are
[01:44.44] When my hair''s all but gone and my memory fades
[01:50.41] And the crowds don''t remember my name
[01:54.45] 
[01:56.53] When my hands don''t play the strings the same way, mhm
[02:02.64] I know you will still love me the same
[02:06.65] ''Cause, honey, your soul
[02:09.75] Could never grow old, it''s evergreen
[02:15.21] 
[02:18.91] And, baby, your smile''s
[02:21.86] Forever in my mind and memory
[02:29.29] I''m thinking ''bout how
[02:31.96] People fall in love in mysterious ways
[02:37.99] And maybe it''s all part of a plan
[02:44.37] Well, I''ll just keep on making the same mistakes
[02:50.15] Hoping that you''ll understand
[02:55.18] That, baby, now
[03:00.24] Take me into your loving arms
[03:06.72] Kiss me under the light of a thousand stars
[03:12.72] Place your head on my beating heart
[03:16.98] I''m thinking out loud
[03:19.77] And maybe we found love right where we are, oh, oh
[03:30.04] 
[03:35.65] La-la-la, la-la-la, la-la-la, love
[03:44.46] 
[03:50.17] So, baby, now
[03:55.05] Take me into your loving arms
[04:01.14] Kiss me under the light of a thousand stars
[04:05.70] Oh, darling, place your head on my beating heart
[04:11.76] I''m thinking out loud
[04:14.21] That maybe we found love right where we are
[04:20.67] Oh, baby, we found love right where we are
[04:27.23] And we found love right where we are
[04:31.88]' where ni_id = 22;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-6.jpg', ni_lyric = '[00:00.00]修炼爱情 - 林俊杰 (JJ Lin)
[00:03.46]词：易家扬
[00:06.92]曲：林俊杰
[00:10.38]编曲：吴庆隆
[00:13.84]制作人：林俊杰
[00:17.31]凭什么要失望
[00:19.85]
[00:24.26]藏眼泪到心脏
[00:27.24]
[00:29.14]往事不会说谎别跟它为难
[00:34.43]
[00:36.20]我们两人之间不需要这样
[00:41.29]
[00:43.53]我想
[00:44.96]
[00:46.41]修炼爱情的心酸
[00:49.01]
[00:50.00]学会放好以前的渴望
[00:53.46]
[00:54.07]我们那些信仰
[00:56.07]要忘记多难
[00:59.34]
[01:00.60]远距离的欣赏
[01:02.53]近距离的迷惘
[01:04.19]谁说太阳会找到月亮
[01:07.52]
[01:08.25]别人有的爱
[01:09.96]我们不可能模仿
[01:13.26]
[01:14.85]修炼爱情的悲欢
[01:17.51]
[01:18.44]我们这些努力不简单
[01:21.62]
[01:22.46]快乐炼成泪水
[01:24.62]是一种勇敢
[01:27.97]
[01:29.01]几年前的幻想
[01:30.80]几年后的原谅
[01:32.57]为一张脸去养一身伤
[01:36.03]
[01:36.68]别讲想念我
[01:38.43]我会受不了这样
[01:42.03]
[01:46.05]记忆它真嚣张
[01:48.83]
[01:53.23]路灯把痛点亮
[01:56.07]
[01:58.05]情人一起看过多少次月亮
[02:03.07]
[02:05.08]它在天空看过多少次遗忘
[02:10.50]
[02:11.77]多少心慌
[02:13.97]
[02:15.31]修炼爱情的心酸
[02:18.16]
[02:18.89]学会放好以前的渴望
[02:22.17]
[02:22.82]我们那些信仰
[02:24.99]要忘记多难
[02:28.30]
[02:29.44]远距离的欣赏
[02:31.24]近距离的迷惘
[02:33.01]谁说太阳会找到月亮
[02:36.65]
[02:37.28]别人有的爱
[02:38.89]我们不可能模仿
[02:42.86]
[02:43.80]修炼爱情的悲欢
[02:46.36]
[02:47.28]我们这些努力不简单
[02:50.65]
[02:51.34]快乐炼成泪水
[02:53.50]是一种勇敢
[02:56.73]
[02:57.98]几年前的幻想
[02:59.69]几年后的原谅
[03:01.38]为一张脸去养一身伤
[03:04.98]
[03:05.61]别讲想念我
[03:07.33]我会受不了这样
[03:11.39]
[03:23.79]笑着说爱让人疯狂
[03:26.84]
[03:27.35]哭着说爱让人紧张
[03:30.76]忘不了那个人就投降
[03:35.90]
[03:38.83]修炼爱情的悲欢
[03:41.62]
[03:42.37]我们这些努力不简单
[03:45.81]
[03:46.35]快乐炼成泪水
[03:48.57]是一种勇敢
[03:51.53]
[03:53.06]几年前的幻想
[03:54.76]几年后的原谅
[03:56.55]为一张脸去养一身伤
[03:59.98]
[04:00.65]别讲想念我
[04:02.42]我会受不了这样
[04:05.96]
[04:07.18]几年前的幻想
[04:09.00]几年后的原谅
[04:10.79]为一张脸去养一身伤
[04:14.32]
[04:14.95]别讲想念我
[04:16.92]我会受不了这样
[04:16.92]' where ni_id = 6;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-119.jpg', ni_lyric = '[00:06.79] Vintage tee, brand new phone
[00:10.35] High heels on cobblestones
[00:14.06] When you are young, they assume you know nothing
[00:21.31] Sequin smile, black lipstick
[00:25.18] Sensual politics
[00:28.87] When you are young, they assume you know nothing
[00:35.99] But I knew you
[00:38.11] Dancin'' in your Levi''s
[00:39.90] Drunk under a streetlight, I
[00:43.72] I knew you
[00:45.59] Hand under my sweatshirt
[00:47.56] Baby, kiss it better, I
[00:51.02] And when I felt like I was an old cardigan
[00:55.33] Under someone''s bed
[00:58.45] You put me on and said I was your favorite
[01:05.71] A friend to all is a friend to none
[01:09.41] Chase two girls, lose the one
[01:13.25] When you are young, they assume you know nothin''
[01:20.30] But I knew you
[01:22.54] Playing hide-and-seek and
[01:24.42] Giving me your weekends, I
[01:28.07] I knew you
[01:29.71] Your heartbeat on the High Line
[01:31.73] Once in 20 lifetimes, I
[01:35.42] And when I felt like I was an old cardigan
[01:39.63] Under someone''s bed
[01:42.81] You put me on and said I was your favorite
[01:48.48] 
[02:02.94] To kiss in cars and downtown bars
[02:06.68] Was all we needed
[02:10.20] You drew stars around my scars
[02:13.99] But now I''m bleedin''
[02:19.68] ''Cause I knew you
[02:21.55] Steppin'' on the last train
[02:23.45] Marked me like a bloodstain, I
[02:27.19] I knew you
[02:28.94] Tried to change the ending
[02:30.71] Peter losing Wendy, I
[02:34.49] I knew you
[02:36.35] Leavin'' like a father
[02:38.22] Running like water, I
[02:41.72] And when you are young, they assume you know nothing
[02:47.14] But I knew you''d linger like a tattoo kiss
[02:50.88] I knew you''d haunt all of my what-ifs
[02:54.64] The smell of smoke would hang around this long
[02:58.38] ''Cause I knew everything when I was young
[03:02.04] I knew I''d curse you for the longest time
[03:05.74] Chasin'' shadows in the grocery line
[03:09.39] I knew you''d miss me once the thrill expired
[03:13.09] And you''d be standin'' in my front porch light
[03:16.65] And I knew you''d come back to me
[03:20.54] You''d come back to me
[03:24.11] And you''d come back to me
[03:27.83] And you''d come back
[03:33.56] And when I felt like I was an old cardigan
[03:37.85] Under someone''s bed
[03:41.05] You put me on and said I was your favorite
[03:44.50]' where ni_id = 119;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-13.jpg', ni_lyric = '[00:21.60] 攔路雨偏似雪花 飲泣的你凍嗎?
[00:26.68] 這風褸我給你磨到有襟花
[00:31.06] 連調了職也不怕 怎麼始終牽掛?
[00:35.79] 苦心選中今天想車你回家
[00:40.24] 原諒我不再送花 傷口應要結疤
[00:44.88] 花瓣鋪滿心裡墳場才害怕
[00:49.42] 如若你非我不嫁 彼此終必火化
[00:54.05] 一生一世等一天需要代價
[00:58.56] 誰都只得那雙手 靠擁抱亦難任你擁有
[01:03.71] 要擁有必先懂失去怎接受
[01:08.26] 曾沿著雪路浪遊 為何為好事淚流?
[01:13.06] 誰能憑愛意要富士山私有?
[01:17.53] 何不把悲哀感覺 假設是來自你虛構?
[01:22.08] 試管裡找不到它染污眼眸
[01:26.54] 前塵硬化像石頭 隨緣地拋下便逃走
[01:33.99] 我絕不罕有 往街裡繞過一周 我便化烏有
[01:42.82] 情人節不要說穿 只敢撫你髮端
[01:47.44] 這種姿態可會令你更心酸
[01:51.98] 留在汽車裡取暖 應該怎麼規勸?
[01:56.55] 怎麼可以將手腕忍痛劃損?
[02:01.03] 人活到幾歲算短? 失戀只有更短
[02:05.83] 歸家需要幾里路 誰能預算?
[02:10.38] 忘掉我跟你恩怨 櫻花開了幾轉
[02:14.75] 東京之旅一早比一世遙遠
[02:19.35] 誰都只得那雙手 靠擁抱亦難任你擁有
[02:24.47] 要擁有必先懂失去怎接受
[02:29.12] 曾沿著雪路浪遊 為何為好事淚流?
[02:33.51] 誰能憑愛意要富士山私有?
[02:38.41] 何不把悲哀感覺 假設是來自你虛構?
[02:42.84] 試管裡找不到它染污眼眸
[02:47.36] 前塵硬化像石頭 隨緣地拋下便逃走
[02:54.32] 我絕不罕有 往街裡繞過一周 我便化烏有
[03:03.22] 誰都只得那雙手 靠擁抱亦難任你擁有
[03:08.83] 要擁有必先懂失去怎接受
[03:13.41] 曾沿著雪路浪遊 為何為好事淚流?
[03:18.17] 誰能憑愛意要富士山私有?
[03:23.02] 何不把悲哀感覺 假設是來自你虛構?
[03:27.73] 試管裡找不到它染污眼眸
[03:32.33] 前塵硬化像石頭 隨緣地拋下便逃走
[03:40.28] 我絕不罕有 往街裡繞過一周 我便化烏有
[03:51.45] 你還嫌不夠 我把這陳年風褸 送贈你解咒
[04:01.89]' where ni_id = 13;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-126.jpg', ni_lyric = '[00:21.87]前面是哪方 谁伴我闯荡
[00:28.35]沿路没有指引 若我走上又是窄巷
[00:35.66]寻梦像扑火 谁共我疯狂
[00:42.70]长夜渐觉冰冻 但我只有尽量去躲
[00:49.70]几多天真的理想 几多找到是颓丧
[00:55.31]沉默去迎失望 几多心中创伤
[01:02.51]只有淡忘 从前话说要如何
[01:08.95]其实你与昨日的我
[01:12.28]活到今天变化甚多
[01:15.00]只有顽强 明日路纵会更彷徨
[01:22.31]疲倦惯了再没感觉
[01:25.55]别再可惜计较什么woo
[01:35.28]
[01:56.56]谁愿夜探访 留在我身旁
[02:03.05]陪伴渡过黑暗 为我驱散寂寞痛楚
[02:09.80]寻觅没结果 谁伴我闯荡
[02:16.49]期望暴雨飘去
[02:19.37]便会冲破命运困锁
[02:22.88]几多天真的理想 几多找到是颓丧
[02:29.65]沉默去迎失望 几多心中创伤
[02:36.61]只有淡忘 从前话说要如何
[02:43.01]其实你与昨日的我
[02:46.44]活到今天变化甚多
[02:50.09]只有顽强 明日路纵会更彷徨
[02:56.45]疲倦惯了再没感觉
[02:59.85]别再可惜计较什么
[03:03.52]只有淡忘 从前话说要如何
[03:09.80]其实你与昨日的我
[03:13.21]活到今天变化甚多
[03:16.00]只有顽强 明日路纵会更彷徨
[03:23.32]疲倦惯了再没感觉
[03:26.69]别再可惜计较什么
[03:29.64]始终上路过
[03:34.37]' where ni_id = 126;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-135.jpg', ni_lyric = '[00:10.00] Hello, hello
[00:11.94] Can you hear me
[00:15.02] As I scream your name?
[00:17.57] Hello, hello
[00:19.41] Do you need me
[00:22.23] Before I fade away?
[00:25.12] Is this a place that I call home?
[00:29.73] To find what I''ve become
[00:32.71] Walk along the path unknown
[00:37.04] We live, we love, we lie
[00:40.38] Deep in the dark, I don''t need the light
[00:44.30] There''s a ghost inside me
[00:47.88] It all belongs to the other side
[00:52.08] We live, we love, we lie
[00:56.29] 
[01:04.46] 
[01:21.95] (We live, we love, we lie)
[01:25.04] Hello, hello
[01:26.99] Nice to meet you
[01:30.04] Voice inside my head
[01:32.51] Hello, hello
[01:34.59] I believe you
[01:37.55] How can I forget?
[01:40.12] Is this a place that I call home?
[01:44.72] To find what I''ve become
[01:47.84] Walk along the path unknown
[01:52.08] We live, we love, we lie
[01:55.34] Deep in the dark, I don''t need the light
[01:59.38] There''s a ghost inside me
[02:02.84] It all belongs to the other side
[02:07.04] We live, we love, we lie
[02:09.39] (We live, we love, we lie)
[02:13.72] 
[02:22.09] We live, we love, we lie
[02:24.22]' where ni_id = 135;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-16.jpg', ni_lyric = ni_lyric where ni_id = 16;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-106.jpg', ni_lyric = '[00:15.25]话总说不清楚 该怎么明了
[00:21.20]一字一句像圈套
[00:28.47]旧帐总翻不完 谁无理取闹
[00:35.71]你的双手甩开刚好的微妙
[00:40.67]然后战火再燃烧
[00:45.13]我们背对背拥抱
[00:49.83]
[00:51.88]滥用沉默在咆哮
[00:54.61]爱情来不及变老
[00:58.05]葬送在烽火的玩笑
[01:02.13]我们背对背拥抱
[01:05.92]真话兜着圈子乱乱绕
[01:10.27]只是想让我知道
[01:14.17]只是想让你知道 爱的警告
[01:23.95]话总说不清楚 该怎么明了
[01:29.81]一字一句像圈套
[01:37.87]旧帐总翻不完 谁无理取闹
[01:44.23]你的双手甩开刚好的微妙
[01:49.69]然后战火再燃烧
[01:54.94]我们背对背拥抱
[01:57.52]滥用沉默在咆哮
[02:01.87]爱情来不及变老
[02:05.29]葬送在烽火的玩笑
[02:08.31]我们背对背拥抱
[02:12.02]真话兜着圈子乱乱绕
[02:17.13]只是想让我知道
[02:19.93]只是想让你知道 爱的警告
[02:26.70]我不要一直到
[02:32.09]形同陌路变成自找
[02:35.26]既然可以拥抱
[02:37.86]就不要轻易放掉
[02:42.35]我们背对背拥抱
[02:48.21]滥用沉默在咆哮
[02:51.47]爱情来不及变老
[02:54.51]葬送在烽火的玩笑
[02:58.22]我们背对背拥抱
[03:02.34]真话兜着圈子乱乱绕
[03:07.14]只是想让我知道
[03:11.21]只是想让你知道 这警告
[03:18.45]只是想让我知道
[03:21.09]只是想让你知道 爱的警告
[03:32.74]' where ni_id = 106;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-124.jpg', ni_lyric = '[00:17.33] I had a dream
[00:20.42] I got everything I wanted
[00:25.17] Not what you''d think
[00:28.89] And if I''m being honest
[00:30.80] It might''ve been a nightmare
[00:34.81] To anyone who might care
[00:38.94] 
[00:41.22] Thought I could fly (fly)
[00:44.72] So I stepped off the Golden, mm
[00:49.20] Nobody cried (cried, cried, cried, cried)
[00:52.89] Nobody even noticed
[00:54.86] I saw them standing right there
[00:59.06] Kinda thought they might care (might care, might care)
[01:05.25] I had a dream
[01:08.51] I got everything I wanted
[01:11.87] But when I wake up, I see
[01:16.01] You with me
[01:19.22] And you say
[01:20.74] "As long as I''m here, no one can hurt you
[01:28.54] Don''t wanna lie here, but you can learn to
[01:36.61] If I could change the way that you see yourself
[01:44.25] You wouldn''t wonder why you hear
[01:48.58] ''They don''t deserve you''"
[01:53.23] I tried to scream
[01:56.66] But my head was underwater
[02:01.25] They called me weak
[02:04.39] Like I''m not just somebody''s daughter
[02:06.72] It could''ve been a nightmare
[02:10.66] But it felt like they were right there
[02:15.57] And it feels like yesterday was a year ago
[02:19.75] But I don''t wanna let anybody know
[02:23.66] ''Cause everybody wants something from me now
[02:27.70] And I don''t wanna let ''em down
[02:33.47] I had a dream
[02:36.43] I got everything I wanted
[02:39.60] But when I wake up, I see
[02:43.97] You with me
[02:47.25] And you say
[02:48.82] "As long as I''m here, no one can hurt you
[02:56.40] Don''t wanna lie here, but you can learn to
[03:04.65] If I could change the way that you see yourself
[03:12.11] You wouldn''t wonder why you hear
[03:16.57] ''They don''t deserve you''"
[03:19.91] If I knew it all then, would I do it again?
[03:24.26] Would I do it again?
[03:28.18] If they knew what they said would go straight to my head
[03:32.49] What would they say instead?
[03:36.17] If I knew it all then, would I do it again?
[03:40.30] Would I do it again?
[03:44.03] If they knew what they said would go straight to my head
[03:48.31] What would they say instead?
[03:50.24]' where ni_id = 124;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-24.jpg', ni_lyric = '[00:13.28] I''ve been watching you for some time
[00:17.57] 
[00:19.76] Can''t stop staring at those ocean eyes
[00:26.42] Burning cities and napalm skies
[00:33.07] 15 flares inside those ocean eyes
[00:39.22] Your ocean eyes
[00:42.26] No fair
[00:45.59] 
[00:49.10] You really know how to make me cry
[00:51.77] When you give me those ocean eyes
[00:55.23] I''m scared
[00:58.30] 
[01:02.36] I''ve never fallen from quite this high
[01:04.97] Falling into your ocean eyes
[01:09.02] Those ocean eyes
[01:12.79] I''ve been walking through a world gone blind
[01:19.44] Can''t stop thinking of your diamond mind
[01:26.12] Careful creature made friends with time
[01:32.57] He left her lonely with a diamond mind
[01:38.72] And those ocean eyes
[01:41.73] No fair (no fair)
[01:45.16] 
[01:48.64] You really know how to make me cry
[01:51.33] When you give me those ocean eyes (those ocean eyes)
[01:55.09] I''m scared (I''m scared)
[01:59.23] 
[02:01.99] I''ve never fallen from quite this high
[02:04.59] Falling into your ocean eyes
[02:08.67] Those ocean eyes
[02:12.26] seye naeco esohT
[02:15.73] seye naeco ruoy otni ''nillaF
[02:18.94] (Da, da, da, da, da, da, da, da, da) hgih siht etiuq morf nellaf reven ev''I
[02:22.64] deracs m''I
[02:25.72] (Da, da, da, da, da, da, da, da, da)
[02:28.17] seye naeco esoht em evig uoy nehW
[02:30.88] yrc em ekam ot woh wonk yllaer uoy (mM)
[02:35.41] riaf on (mM)
[02:39.24] 
[02:41.34] No fair
[02:44.85] 
[02:48.10] You really know how to make me cry
[02:50.97] When you give me those ocean eyes
[02:54.56] I''m scared
[02:58.14] 
[03:01.67] I''ve never fallen from quite this high
[03:04.07] Falling into your ocean eyes
[03:07.93] Those ocean eyes
[03:09.46]' where ni_id = 24;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-7.jpg', ni_lyric = '[00:13.66] 當兩顆心開始震動
[00:21.73] 當你瞳孔學會閃躲
[00:27.33] 當愛慢慢被遮住只剩下黑
[00:35.64] 距離像影子被拉拖
[00:42.07] 當愛的故事剩聽說
[00:49.35] 我找不到你單純的面孔
[00:56.19] 當生命每分每秒都為你轉動
[01:03.78] 心多執著就加倍心痛
[01:09.63] 那些你很冒險的夢 我陪你去瘋
[01:17.66] 摺紙飛機 碰到雨天 終究會墜落
[01:23.80] 太殘忍的話我直說 因為愛很重
[01:31.47] 你卻不想懂 只往反方向走
[01:38.12] 
[01:49.68] 當愛的故事剩聽說
[01:56.51] 我找不到你單純的面孔
[02:03.57] 當生命每分每秒都為你轉動
[02:10.71] 心有多執著就加倍心痛
[02:16.96] 那些你很冒險的夢 我陪你去瘋
[02:25.34] 摺紙飛機 碰到雨天 終究會墜落
[02:31.05] 太殘忍的話我直說 因為愛很重
[02:38.77] 你卻不想懂 只往反方向走
[02:46.47] 我不想放手 你鬆開的左手
[02:49.94] 你愛的放縱 我白不回天空
[02:53.97] 我輸了累了 當你再也不回頭
[03:02.67] 那些你很冒險的夢 我陪你去瘋
[03:10.88] 摺紙飛機 碰到雨天 終究會墜落
[03:17.03] 太殘忍的話我直說 因為愛很重
[03:24.83] 你卻不想懂 只往反方向走
[03:32.38] 你真的不懂 我的愛已降落
[03:39.99]' where ni_id = 7;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-132.jpg', ni_lyric = '[00:16.41] 脫下長日的假面 奔向夢幻的疆界
[00:24.42] 南瓜馬車的午夜 換上童話的玻璃鞋
[00:32.43] 讓我享受這感覺 我是孤傲的薔薇
[00:40.59] 讓我品嚐這滋味 紛亂世界的不了解
[00:48.88] 昨天太近 明天太遠
[00:52.67] 默默聆聽那黑夜
[00:56.65] 晚風吻盡 荷花葉
[01:00.40] 任我醉倒在池邊
[01:04.74] 等你清楚看見我的美
[01:08.64] 月光曬乾眼淚
[01:12.76] 那一個人 愛我
[01:20.79] 將我的手 緊握
[01:28.78] 抱緊我 吻我 喔 愛 別走
[01:56.40] 隱藏自己的疲倦 表達自己的狼狽
[02:04.89] 放縱自己的狂野 找出自己的明天 oh
[02:12.97] 向你要求的誓言 就算是你的謊言
[02:20.84] 我需要愛的慰藉 就算那愛已如潮水
[02:28.99] 昨天太近 明天太遠
[02:32.89] 默默聆聽那黑夜
[02:36.93] 晚風吻盡 荷花葉
[02:40.50] 任我醉倒在池邊
[02:44.86] 等你清楚看見我的美
[02:48.69] 月光曬乾眼淚
[02:52.77] 那一個人 愛我
[03:00.89] 將我的手 緊握
[03:08.74] 抱緊我 吻我 喔 愛 別走
[03:16.90] 那一個人 愛我
[03:24.81] 將我的手 緊握
[03:32.69] 抱緊我 吻我 喔 愛 別走
[04:13.11] 抱緊我 吻我 喔 愛 別走
[04:21.02] 抱緊我 吻我 喔 愛
[04:29.10]' where ni_id = 132;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-10.jpg', ni_lyric = ni_lyric where ni_id = 10;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-131.jpg', ni_lyric = ni_lyric where ni_id = 131;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-120.jpg', ni_lyric = '[00:11.88] I''m like the water when your ship rolled in that night
[00:17.51] Rough on the surface, but you cut through like a knife
[00:22.87] And if it was an open-shut case
[00:26.40] I never would''ve known from that look on your face
[00:29.25] Lost in your current like a priceless wine
[00:34.84] The more that you say, the less I know
[00:38.15] Wherever you stray, I follow
[00:41.07] I''m begging for you to take my hand
[00:43.97] Wreck my plans, that''s my man
[00:47.24] Life was a willow, and it bent right to your wind
[00:53.07] Head on the pillow, I can feel you sneaking in
[00:59.27] As if you were a mythical thing
[01:02.28] Like you were a trophy or a champion ring
[01:05.33] But there was one prize I''d cheat to win
[01:10.43] The more that you say, the less I know
[01:13.78] Wherever you stray, I follow
[01:16.66] I''m begging for you to take my hand
[01:19.32] Wreck my plans, that''s my man
[01:22.27] You know that my train can take you home
[01:25.12] Anywhere else is hollow
[01:27.96] I''m begging for you to take my hand
[01:30.80] Wreck my plans, that''s my man
[01:34.81] 
[01:37.37] Life was a willow, and it bent right to your wind
[01:43.23] They count me out time and time again
[01:48.56] Life was a willow, and it bent right to your wind
[01:54.46] But I come back stronger than a ''90''s trend
[01:58.91] Wait for the signal, and I''ll meet you after dark
[02:04.29] Show me the places where the others gave you scars
[02:11.13] Now this is an open-shut case
[02:14.02] I guess I should''ve known from the look on your face
[02:17.17] Every bait-and-switch was a work of art
[02:22.22] The more that you say, the less I know
[02:25.43] Wherever you stray, I follow
[02:28.34] I''m begging for you to take my hand
[02:31.23] Wreck my plans, that''s my man
[02:34.29] You know that my train can take you home
[02:36.99] Anywhere else is hollow
[02:39.69] I''m begging for you to take my hand
[02:42.76] Wreck my plans, that''s my man
[02:45.86] The more that you say, the less I know
[02:48.33] Wherever you stray, I follow
[02:51.04] Begging for you to take my hand
[02:54.04] Wreck my plans, that''s my man
[02:56.92] You know that my train can take you home
[02:59.87] Anywhere else is hollow
[03:02.68] Begging for you to take my hand
[03:05.40] Wreck my plans, that''s my man
[03:09.54] Hey, that''s my man
[03:12.40] Yeah, that''s my man
[03:15.37] Yeah, that''s my man
[03:17.06] Every bait-and-switch was a work of art
[03:20.07] That''s my man
[03:22.37] Hey, that''s my man
[03:25.13] I''m begging for you to take my hand
[03:28.30] Wreck my plans, that''s my man
[03:30.50]' where ni_id = 120;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-15.jpg', ni_lyric = '[00:01.08] (雪下得那么深 下得那么认真)
[00:06.62] 倒映出我躺在雪中的伤痕)
[00:24.08] 夜深人静 那是爱情
[00:33.43] 偷偷的控制著我的心
[00:36.36] 提醒我爱你要随时待命
[00:42.59] 音乐安静 还是爱情啊
[00:51.21] 一步一步吞噬著我的心
[00:54.81] 爱上你我失去了我自己
[01:00.74] 爱得那么认真 爱得那么认真
[01:05.96] 可还是听见了你说不可能
[01:10.17] 已经十几年 没下雪的上海
[01:13.41] 突然飘雪 就在你说了分手的瞬间
[01:19.16] 雪下得那么深 下得那么认真
[01:24.29] 倒映出我躺在雪中的伤痕
[01:28.77] 我并不在乎自己究竟多伤痕累累
[01:33.50] 可我在乎今后你让谁陪
[01:40.60] 
[02:04.63] 音乐安静 还是爱情啊
[02:13.79] 一步一步吞噬著我的心
[02:17.11] 爱上你我失去了我自己
[02:22.76] 爱得那么认真 爱得那么认真
[02:28.38] 可还是听见了你说不可能
[02:32.39] 已经十几年 没下雪的上海
[02:35.75] 突然飘雪 就在你说了分手的瞬间
[02:41.31] 雪下得那么深 下得那么认真
[02:46.47] 倒映出我躺在雪中的伤痕
[02:50.97] 我并不在乎自己究竟多伤痕累累
[02:55.94] 可我在乎今后你让谁陪
[03:02.02] 爱得那么深 爱得那么认真
[03:07.12] 可还是听见了你说不可能
[03:11.42] 已经十几年 没下雪的上海
[03:14.52] 突然飘雪 就在你说了分手的瞬间
[03:20.06] 雪下得那么深 下得那么认真
[03:25.71] 倒映出我躺在雪中的伤痕
[03:30.11] 我并不在乎自己究竟多伤痕累累
[03:34.56] 可我在乎今后你让谁陪
[03:41.14] 爱得那么深 比谁都认真
[03:45.91] 可最后还是只剩我一个人
[03:50.46] 漫天风雪请别再把我的眼泪擦去
[03:55.45] 毕竟那是我最爱的女人
[04:00.58] 毕竟我曾是她深爱的人
[04:12.12]' where ni_id = 15;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-121.jpg', ni_lyric = '[00:24.94] When I was six years old, I broke my leg
[00:31.93] When I was running from my brother and his friends
[00:39.08] And tasted the sweet perfume of the mountain grass I rolled down
[00:46.48] Well, I was younger then, take me back to when
[00:51.51] I found my heart and broke it here
[00:56.34] Made friends and lost them through the years
[01:00.70] And I''ve not seen the roaring fields in so long, I know I''ve grown
[01:07.87] But I can''t wait to go home
[01:10.46] I''m on my way
[01:13.88] Driving at 90 down those country lanes
[01:21.38] Singing to "Tiny Dancer"
[01:24.64] And I miss the way you make me feel, and it''s real
[01:31.71] And we watched the sunset over the castle on the hill
[01:43.13] 15 years old and smoking hand-rolled cigarettes
[01:50.31] Running from the law through the backfields
[01:52.83] And getting drunk with my friends
[01:57.33] Had my first kiss on a Friday night
[02:00.65] I don''t reckon that I did it right
[02:04.64] But I was younger then, take me back to when
[02:10.11] We found weekend jobs, when we got paid
[02:15.27] We''d buy cheap spirits and drink them straight
[02:18.98] Me and my friends have not thrown up in so long, oh, how we''ve grown
[02:26.27] But I can''t wait to go home
[02:29.39] I''m on my way (hoo-hoo)
[02:32.77] Driving at 90 down those country lanes (hoo-hoo)
[02:39.55] Singing to "Tiny Dancer"
[02:42.98] And I miss the way you make me feel, and it''s real
[02:50.15] And we watched the sunset (hoo-hoo), over the castle on the hill
[02:58.02] Hoo-hoo, over the castle on the hill
[03:05.22] Hoo-hoo, over the castle on the hill
[03:19.59] One friend left to sell clothes, one works down by the coast
[03:26.38] One had two kids but lives alone, one''s brother overdosed
[03:33.75] One''s already on his second wife, one''s just barely getting by
[03:40.06] But these people raised me and I can''t wait to go home
[03:46.95] And I''m on my way
[03:50.35] I still remember these old country lanes
[03:57.41] When we did not know the answers
[04:01.16] And I miss the way (hoo-hoo) you make me feel, it''s real
[04:07.91] When we watched the sunset (hoo-hoo) over the castle on the hill
[04:15.68] Hoo-hoo, over the castle on the hill
[04:23.24] Hoo-hoo, over the castle on the hill
[04:29.98]' where ni_id = 121;

update ni_songs set ni_cover = 'assets/images/covers/ni-cover-125.jpg', ni_lyric = '[00:32.60] 千杯酒已喝下去都不醉 何況秋風秋雨
[00:41.95] 幾多不對說在你口裡 但也不感觸一句
[00:51.93] 淚眼已吹乾 無力再回望
[01:01.37] 山 不再崎嶇 但背影伴你疲累相對
[01:11.22] 沙 不怕風吹 在某天定會凝聚
[01:20.54] 若我可再留下來
[01:30.53] 逼不得已唱下去的歌裡 還有多少心碎
[01:41.43] 可否不要往後再倒退 讓我不唏噓一句
[01:51.21] 白髮已滄桑 無夢再期望
[02:00.25] 山 不再崎嶇 但背影伴你疲累相對
[02:09.29] 沙 不怕風吹 在某天定會凝聚
[02:19.50] 若我可再留下來
[02:44.78] 白髮已滄桑 無夢再期望
[02:54.09] 山 不再崎嶇 但背影伴你疲累相對
[03:04.06] 沙 不怕風吹 在某天定會凝聚
[03:13.45] 若我可再留下來
[03:18.89] 山 不再崎嶇 但背影伴你疲累相對
[03:27.85] 沙 不怕風吹 在某天定會凝聚
[03:37.51] 若我可再留下來
[03:48.89]' where ni_id = 125;
