# 提示词记录 (niminghao_prompt.md)

> 规则：所有用户提示词在执行前以追加方式写入本文件，禁止覆盖既有内容。
> 安全提示：提示词原文中的任何 API Key（如 Kimi Key）一律以 `[REDACTED]` 脱敏记录，禁止将真实 Key 写入任何仓库文件。

---

## 001 | 2026-12-05 | 模型: GLM-5.3-Flash

**提示词原文（Key 已脱敏）**：

> 现在设定以下规则项目为倪铭浩（学号24001010611，姓名全拼niminghao，命名前缀统一用ni，GitHub仓库`https://github.com/ninini929/three`）的酷狗音乐移动端网站，移动端375px基准不做响应式、viewport正确；前台不少于8页且必含首页、列表页、详情页、登录页、注册页、个人中心，每页页头/主体/页脚完整，详情页必须URL传参按id加载；后端走路径A或B（路径A使用 Node.js（Express、KOA）等 + MySQL / SQLite；路径B默认Supabase，需Auth、Postgres、RLS、Edge Functions），后台管理至少歌曲、歌手、歌单3个实体，每个实体具备增删改查、搜索、分页并做登录鉴权，未登录返回401；接口不少于5个且含列表/详情/搜索，统一响应{code,message,data}；仪表盘ECharts图表必须由真实统计接口驱动，不得写死；登录注册要有校验和登录态保持，密码哈希或图形验证码至少实现1项；Kimi AI助手用于听歌报告、推荐音乐、自然语言搜歌，必须通过BaaS云函数服务端代理，Kimi Key只放环境变量且已泄露的Key必须立即轮换，前端不得出现Key（key原文略），LLM失败要有降级提示；JavaScript效果不少于6个、动画不少于3处且覆盖要求类型；全部图片/图标/字体/音频本地化，禁止CDN、Vue/React/jQuery/Bootstrap/UI框架和带文字截图；文件英文命名、首页index.html、CSS统一为niminghao.css，类名/变量/函数/表名以ni开头，文件头注释含姓名/学号/时间，根目录提供agents.md、README.md、prompts.md（提示词≥10条）、api.md、database.md；Git提交不少于3次且规范commit，禁止一次性push，不得提交node_modules、.env或任何Key；交付源码、报告、1–3分钟MP4演示视频和开发过程记录；Agent每轮先列假设与待确认项，再给变更文件清单、完整代码/文档、测试截图点、自检清单和建议commit，不得编造运行结果或截图，第一轮只输出阶段1规划文档和待确认项，不要直接写全部页面。

## 002 | 2026-12-05 | 模型: GLM-5.3-Flash

**提示词原文**：

> 路径A，继续使用key，换成niminghao_prompt

## 003 | 2026-12-05 | 模型: GLM-5.3-Flash

**提示词原文**：

> 确认任务清单，进入阶段 3 从 T0 开始编码

## 004 | 2026-12-05 | 模型: GLM-5.3-Flash

**提示词原文**：

> 好的，执行 T2

## 005 | 2026-12-07 | 模型: GLM-5.3-Flash

**提示词原文**：

> 继续执行 T3

## 006 | 2026-12-07 | 模型: GLM-5.3-Flash

**提示词原文**：

> 后端服务需要发布到supbase上

## 007 | 2026-12-07 | 模型: GLM-5.3-Flash

**提示词原文（机密凭据已脱敏）**：

> anon public key是sb_publishable_[REDACTED_PUBLIC_KEY] service_role secret key是sb_secret_[REDACTED_SECRET]；access token是sbp_[REDACTED_TOKEN]
>
> 注：本条提示词包含 service_role secret 与 CLI access token 两个机密凭据，按规则脱敏记录。
> 机密只写入本地 .env（不入 Git），并已建议用户尽快轮换。

## 008 | 2026-12-07 | 模型: GLM-5.3-Flash

**提示词原文**：

> （上传截图）Supabase SQL Editor 执行 ni-seed.sql 的结果：ni_singers=15 ni_songs=40
> ni_playlists=8 ni_playlist_songs=64 ni_profiles=2 ni_favorites=5 ni_play_logs=210，全部成功。

## 009 | 2026-12-07 | 模型: GLM-5.3-Flash

**提示词原文**：

> 已执行，请继续（指 ni-fix-auth-users.sql 已在 SQL Editor 执行完成）

## 010 | 2026-12-07 | 模型: GLM-5.3-Flash

**提示词原文**：

> 已执行，请继续（指 tools/ni-create-demo-users.ps1 修复演示账号已在本地执行完成，进入 T4 登录/注册页开发）

## 011 | 2026-12-07 | 模型: GLM-5.3-Flash

**提示词原文**：

> （上传 8 张酷狗 App 原图截图）固定使用端口8611，以上是原图，需要尽可能的还原
>
> 追问「本轮执行范围」时回复：先保存原图，按照计划执行，等做到对应步骤再实现
>
> 注：8 张原图已存 design-ref/（gitignore 不入库）：01首页/02直播/03会员/04赚钱/05我的/06-08登录三态

## 012 | 2026-12-07 | 模型: GLM-5.3-Flash

**提示词原文**：

> 先提交 commit

## 013 | 2026-12-07 | 模型: GLM-5.3-Flash

**提示词原文**：

> 推送到GitHub

## 014 | 2026-12-07 | 模型: GLM-5.3-Flash

**提示词原文**：

> 继续 T6 列表页三件套

## 015 | 2026-12-07 | 模型: GLM-5.3-Flash

**提示词原文**：

> 继续 T7 三个详情页

## 016 | 2026-12-07 | 模型: GLM-5.3-Flash

**提示词原文**：

> 好的，提交 commit

## 017 | 2026-12-07 | 模型: GLM-5.3-Flash

**提示词原文**：

> 好的，推送 GitHub

## 018 | 2026-12-07 | 模型: GLM-5.3-Flash

**提示词原文**：

> 继续 T8 搜索页 + 个人中心

## 019 | 2026-12-08 | 模型: GLM-5.3-Flash

**提示词原文**：

> 进入 T9R AI Edge Function

## 020 | 2026-12-08 | 模型: GLM-5.3-Flash

**提示词原文**：

> 好的，推送 GitHub

## 021 | 2026-12-08 | 模型: GLM-5.3-Flash

**提示词原文**：

> 继续 T10R ni-admin Edge Function

## 022 | 2026-12-08 | 模型: GLM-5.3-Flash

**提示词原文**：

> 继续 T11 管理后台页面

## 023 | 2026-12-08 | 模型: GLM-5.3-Flash

**提示词原文**：

> 提交到GitHub，后修复全部问题，再提交一次GitHub并标明commit

## 024 | 2026-12-08 | 模型: GLM-5.3-Flash

**提示词原文**：

> 有很多页面打不开，例如直播，会员，赚钱，首页的听书，福利；我的页的我喜欢，本地，听书等。其次，播放列表打不开，显示待开发，还有歌太少了，每次打开首页都是一样的，最后，各个页面都不还原，根据我传给你的这些图片来还原，这些图片依次是欢迎页，首页，我的页，播放器页（歌词页），播放列表页，首页的乐库页，首页的听书页，首页的刷歌页，直播页，会员页，赚钱页，我的页中的我喜欢页。（附12张截图，已存 design-ref/ref-09~ref-20）






## 045 | 2026-12-10 | 模型: GLM-5.3-Flash

**提示词原文**：

> 封面采用专辑原版封面，歌词也要和原版相同

**执行说明**：用户明确覆盖此前修改清单第 9 条"禁用真实专辑图/自写歌词"的约束。封面经 iTunes 公开曲库 API（artwork 600x600）下载后存入 assets/images/covers/（本地化，不引 CDN）；歌词经公开歌词库 lrclib.net 拉取原版 LRC/纯文本写入 ni_songs.ni_lyric；匹配失败的歌曲保留原占位封面与空歌词。
