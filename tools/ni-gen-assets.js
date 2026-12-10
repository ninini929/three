/**
 * 文件名: tools/ni-gen-assets.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-10
 * 说明: 本地占位资源生成脚本（纯 Node 无第三方依赖）。
 *       生成文字内容为零的 SVG 图片（歌手 15 / 歌曲 40 / 歌单 8 / 头像 1）
 *       与 PCM 正弦波 WAV 音频 40 段（4 秒，8kHz 单声道）。
 *       P1#9 升级：歌曲封面按 8 种抽象几何构图生成（黑胶/月环/山峦/斜纹/
 *       音柱/包豪斯/三角/方环），歌手用暖色系、歌单用冷色系做分类区分；
 *       全部由序号确定性生成（同一资源永远同一封面，不随机）。
 *       运行: node tools/ni-gen-assets.js
 *       注意: 生成的是文字截图的替代占位图形，不含任何文字。
 */
const fs = require('fs');
const path = require('path');

const NI_IMG_DIR = path.join(__dirname, '..', 'assets', 'images');
const NI_AUDIO_DIR = path.join(__dirname, '..', 'assets', 'audio');
fs.mkdirSync(NI_IMG_DIR, { recursive: true });
fs.mkdirSync(NI_AUDIO_DIR, { recursive: true });

// 渐变色板（文字无关，纯图形占位）
const NI_PALETTE = [
  ['#3b8fe3', '#7cc3f5'], ['#5b6ff0', '#9aa9ff'], ['#e05a6d', '#ff9aa8'],
  ['#2fae7d', '#8fe0b8'], ['#e0a03b', '#ffd28f'], ['#8a5be0', '#c2a6ff'],
  ['#38b6c9', '#9be3ef'], ['#d96f3b', '#ffbc8f'], ['#4f7be0', '#9db9ff'],
  ['#c95be0', '#e9a6ff'], ['#3bb0a0', '#a0e6dc'], ['#e04f8a', '#ff9ecb'],
  ['#6b8f3b', '#b8d98f'], ['#3b5be0', '#8fa6ff'], ['#c9a23b', '#f0d18f']
];
// 歌手专属暖色系（与歌曲/歌单区分分类色调）
const NI_SINGER_PALETTE = [
  ['#e05a4f', '#ffb49a'], ['#e08a3b', '#ffd9a0'], ['#d94f7e', '#ffaac8'],
  ['#c95b2f', '#ffbf8f'], ['#e0b53b', '#ffe9a8'], ['#a05be0', '#d0aaff'],
  ['#e05a8a', '#ff9ec2'], ['#d97a3b', '#ffc9a0'], ['#b85b2f', '#f0a88f'],
  ['#e04f5f', '#ff9eab'], ['#c98a3b', '#f2cf9a'], ['#8a5be0', '#c2a6ff'],
  ['#e0693b', '#ffb48f'], ['#d95b9a', '#f0b3d9'], ['#e0a05b', '#ffe0b0']
];
// 歌单专属冷色系
const NI_PLAYLIST_PALETTE = [
  ['#2f7fd9', '#8fc7f5'], ['#2fae9d', '#9ae6dc'], ['#4f6be0', '#a5b4ff'],
  ['#2f9fd9', '#93d6f2'], ['#3b8f6b', '#a0dcc2'], ['#5b5be0', '#aaaaff'],
  ['#2f8fc9', '#9ac9ec'], ['#3b7bb8', '#9dbdea']
];

function niSvg(niInner, niC1, niC2) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="${niC1}"/><stop offset="1" stop-color="${niC2}"/>
</linearGradient></defs>
<rect width="400" height="400" fill="url(#g)"/>${niInner}</svg>`;
}

/* ================= 歌曲封面：8 种抽象几何构图（按序号轮换，确定性） ================= */

// 样式1：黑胶唱片（弧形高光版）
function niStyleVinyl(p) {
  const [c1] = p;
  return `<circle cx="200" cy="200" r="152" fill="rgba(20,30,40,.55)"/>
<circle cx="200" cy="200" r="118" fill="none" stroke="rgba(255,255,255,.30)" stroke-width="2"/>
<circle cx="200" cy="200" r="88" fill="none" stroke="rgba(255,255,255,.30)" stroke-width="2"/>
<circle cx="200" cy="200" r="54" fill="url(#g)"/>
<circle cx="200" cy="200" r="12" fill="rgba(20,30,40,.8)"/>
<path d="M96 150 A118 118 0 0 1 200 82" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="10" stroke-linecap="round"/>
<circle cx="286" cy="122" r="20" fill="${c1}" opacity=".85"/>`;
}

// 样式2：月相圆环
function niStyleMoon(p) {
  const [c1] = p;
  return `<circle cx="200" cy="200" r="118" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="14"/>
<circle cx="238" cy="164" r="74" fill="rgba(255,255,255,.88)"/>
<circle cx="214" cy="190" r="74" fill="${c1}" opacity=".5"/>
<circle cx="140" cy="268" r="18" fill="rgba(255,255,255,.75)"/>
<circle cx="118" cy="226" r="9" fill="rgba(255,255,255,.5)"/>`;
}

// 样式3：山峦剪影
function niStyleMountain(p) {
  const [c1] = p;
  return `<path d="M0 300 L110 170 L190 260 L280 140 L400 290 L400 400 L0 400 Z" fill="rgba(255,255,255,.85)"/>
<path d="M0 350 L90 260 L210 340 L320 240 L400 330 L400 400 L0 400 Z" fill="${c1}" opacity=".55"/>
<circle cx="300" cy="110" r="42" fill="rgba(255,255,255,.9)"/>`;
}

// 样式4：斜纹波浪
function niStyleStripe(p) {
  const [c1] = p;
  return `<g opacity=".9">
<path d="M-40 120 Q100 40 240 120 T460 120" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="26"/>
<path d="M-40 200 Q100 120 240 200 T460 200" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="26"/>
<path d="M-40 280 Q100 200 240 280 T460 280" fill="none" stroke="${c1}" stroke-width="26" opacity=".8"/>
<path d="M-40 360 Q100 280 240 360 T460 360" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="26"/>
</g>`;
}

// 样式5：均衡器音柱
function niStyleBars(p) {
  const [c1] = p;
  const niHt = [90, 150, 210, 130, 250, 170, 110, 190];
  return niHt.map((h, i) =>
    `<rect x="${58 + i * 36}" y="${300 - h}" width="22" height="${h}" rx="11"
     fill="rgba(255,255,255,${i % 2 ? 0.5 : 0.9})"/>`).join('') +
    `<circle cx="200" cy="96" r="26" fill="${c1}" opacity=".9"/>`;
}

// 样式6：包豪斯撞色圆
function niStyleBauhaus(p) {
  const [c1] = p;
  return `<circle cx="150" cy="150" r="110" fill="rgba(255,255,255,.9)"/>
<path d="M150 40 A110 110 0 0 1 150 260 Z" fill="${c1}" opacity=".7"/>
<circle cx="272" cy="252" r="72" fill="${c1}" opacity=".85"/>
<rect x="70" y="264" width="104" height="104" rx="18" fill="rgba(255,255,255,.6)"/>`;
}

// 样式7：三角拼贴
function niStyleTriangle(p) {
  const [c1] = p;
  return `<path d="M40 360 L200 80 L360 360 Z" fill="rgba(255,255,255,.85)"/>
<path d="M200 80 L280 220 L120 220 Z" fill="${c1}" opacity=".7"/>
<path d="M40 360 L120 220 L200 360 Z" fill="${c1}" opacity=".45"/>
<circle cx="308" cy="120" r="24" fill="rgba(255,255,255,.9)"/>`;
}

// 样式8：同心圆角方环
function niStyleSquares(p) {
  const [c1] = p;
  return `<rect x="88" y="88" width="224" height="224" rx="40" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="18"/>
<rect x="132" y="132" width="136" height="136" rx="26" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="14"/>
<rect x="168" y="168" width="64" height="64" rx="16" fill="${c1}" opacity=".9"/>
<circle cx="322" cy="86" r="18" fill="rgba(255,255,255,.8)"/>`;
}

const NI_SONG_STYLES = [
  niStyleVinyl, niStyleMoon, niStyleMountain, niStyleStripe,
  niStyleBars, niStyleBauhaus, niStyleTriangle, niStyleSquares
];

function niSongSvg(i) {           // i: 1..40，样式与配色均由序号确定
  const niStyle = NI_SONG_STYLES[(i - 1) % NI_SONG_STYLES.length];
  const niPal = NI_PALETTE[(i - 1) % NI_PALETTE.length];
  return niSvg(niStyle(niPal), niPal[0], niPal[1]);
}

/* ================= 歌手封面：暖色系 + 人形剪影 + 序号装饰 ================= */
function niSingerSvg(i) {         // i: 1..15
  const niPal = NI_SINGER_PALETTE[(i - 1) % NI_SINGER_PALETTE.length];
  const niDeco = (i - 1) % 3 === 0
    ? `<circle cx="312" cy="96" r="34" fill="rgba(255,255,255,.5)"/>`
    : (i - 1) % 3 === 1
      ? `<rect x="56" y="64" width="72" height="72" rx="18" fill="rgba(255,255,255,.45)"/>`
      : `<path d="M288 60l30 52h-60z" fill="rgba(255,255,255,.5)"/>`;
  return niSvg(`<circle cx="200" cy="150" r="68" fill="rgba(255,255,255,.85)"/>
<path d="M78 368 Q78 252 200 252 Q322 252 322 368 Z" fill="rgba(255,255,255,.85)"/>${niDeco}`,
    niPal[0], niPal[1]);
}

/* ================= 歌单封面：冷色系 + 8 种列表意象布局 ================= */
function niPlaylistSvg(i) {       // i: 1..8
  const niPal = NI_PLAYLIST_PALETTE[(i - 1) % NI_PLAYLIST_PALETTE.length];
  const [c1] = niPal;
  const niLayouts = [
    // 1 横条列表
    `<rect x="92" y="112" width="216" height="40" rx="12" fill="rgba(255,255,255,.9)"/>
<rect x="92" y="182" width="216" height="40" rx="12" fill="rgba(255,255,255,.65)"/>
<rect x="92" y="252" width="216" height="40" rx="12" fill="rgba(255,255,255,.4)"/>
<circle cx="200" cy="330" r="26" fill="rgba(255,255,255,.85)"/><path d="M192 318l24 12-24 12z" fill="${c1}"/>`,
    // 2 双列封面格
    `<rect x="76" y="96" width="116" height="116" rx="18" fill="rgba(255,255,255,.9)"/>
<rect x="208" y="96" width="116" height="116" rx="18" fill="rgba(255,255,255,.55)"/>
<rect x="76" y="228" width="116" height="116" rx="18" fill="rgba(255,255,255,.55)"/>
<rect x="208" y="228" width="116" height="116" rx="18" fill="${c1}" opacity=".7"/>`,
    // 3 大圆+波纹
    `<circle cx="200" cy="176" r="92" fill="rgba(255,255,255,.9)"/><circle cx="200" cy="176" r="56" fill="${c1}" opacity=".65"/>
<path d="M60 320 Q130 280 200 320 T340 320" fill="none" stroke="rgba(255,255,255,.8)" stroke-width="18" stroke-linecap="round"/>`,
    // 4 斜向便签
    `<rect x="88" y="128" width="180" height="180" rx="20" fill="rgba(255,255,255,.9)" transform="rotate(-8 178 218)"/>
<rect x="150" y="110" width="160" height="160" rx="20" fill="${c1}" opacity=".7" transform="rotate(6 230 190)"/>`,
    // 5 上下半圆
    `<path d="M60 200 A140 140 0 0 1 340 200 Z" fill="rgba(255,255,255,.9)"/>
<path d="M60 200 A140 140 0 0 0 340 200 Z" fill="${c1}" opacity=".65"/>
<circle cx="200" cy="200" r="30" fill="rgba(255,255,255,.95)"/>`,
    // 6 菱形矩阵
    `<rect x="164" y="80" width="72" height="72" rx="14" fill="rgba(255,255,255,.9)" transform="rotate(45 200 116)"/>
<rect x="96" y="164" width="72" height="72" rx="14" fill="rgba(255,255,255,.6)" transform="rotate(45 132 200)"/>
<rect x="232" y="164" width="72" height="72" rx="14" fill="${c1}" opacity=".75" transform="rotate(45 268 200)"/>
<rect x="164" y="248" width="72" height="72" rx="14" fill="rgba(255,255,255,.8)" transform="rotate(45 200 284)"/>`,
    // 7 阶梯条
    `<rect x="80" y="250" width="60" height="60" rx="12" fill="rgba(255,255,255,.5)"/>
<rect x="140" y="190" width="60" height="120" rx="12" fill="rgba(255,255,255,.7)"/>
<rect x="200" y="130" width="60" height="180" rx="12" fill="rgba(255,255,255,.9)"/>
<rect x="260" y="90" width="60" height="220" rx="12" fill="${c1}" opacity=".8"/>`,
    // 8 唱片叠放
    `<circle cx="168" cy="168" r="88" fill="rgba(255,255,255,.85)"/>
<circle cx="168" cy="168" r="40" fill="${c1}" opacity=".7"/>
<circle cx="248" cy="248" r="88" fill="${c1}" opacity=".5"/>
<circle cx="248" cy="248" r="40" fill="rgba(255,255,255,.9)"/>`
  ];
  return niSvg(niLayouts[(i - 1) % niLayouts.length], niPal[0], niPal[1]);
}

// 头像：圆形人像
function niAvatarSvg() {
  return niSvg(`<circle cx="200" cy="150" r="62" fill="rgba(255,255,255,.9)"/>
<path d="M92 352 Q92 248 200 248 Q308 248 308 352 Z" fill="rgba(255,255,255,.9)"/>`,
    NI_PALETTE[0][0], NI_PALETTE[0][1]);
}

// ---- 生成图片 ----
for (let i = 1; i <= 15; i++) {
  fs.writeFileSync(path.join(NI_IMG_DIR, `ni-singer-${i}.svg`), niSingerSvg(i));
}
for (let i = 1; i <= 40; i++) {
  fs.writeFileSync(path.join(NI_IMG_DIR, `ni-song-${i}.svg`), niSongSvg(i));
}
for (let i = 1; i <= 8; i++) {
  fs.writeFileSync(path.join(NI_IMG_DIR, `ni-playlist-${i}.svg`), niPlaylistSvg(i));
}
fs.writeFileSync(path.join(NI_IMG_DIR, 'ni-avatar-demo.svg'), niAvatarSvg());

// ---- 生成 WAV 音频（正弦波+泛音，首尾淡入淡出，4 秒 8kHz 单声道 16bit） ----
function niMakeWav(niFreq, niSeconds) {
  const niRate = 8000;
  const niSamples = niRate * niSeconds;
  const niBuf = Buffer.alloc(44 + niSamples * 2);
  niBuf.write('RIFF', 0); niBuf.writeUInt32LE(36 + niSamples * 2, 4); niBuf.write('WAVE', 8);
  niBuf.write('fmt ', 12); niBuf.writeUInt32LE(16, 16); niBuf.writeUInt16LE(1, 20);
  niBuf.writeUInt16LE(1, 22); niBuf.writeUInt32LE(niRate, 24); niBuf.writeUInt32LE(niRate * 2, 28);
  niBuf.writeUInt16LE(2, 32); niBuf.writeUInt16LE(16, 34);
  niBuf.write('data', 36); niBuf.writeUInt32LE(niSamples * 2, 40);
  for (let i = 0; i < niSamples; i++) {
    const t = i / niRate;
    const niEnv = Math.min(1, t / 0.15, (niSeconds - t) / 0.4);
    const niVal = Math.round(11000 * niEnv *
      (Math.sin(2 * Math.PI * niFreq * t) + 0.3 * Math.sin(4 * Math.PI * niFreq * t)));
    niBuf.writeInt16LE(niVal, 44 + i * 2);
  }
  return niBuf;
}

const NI_NOTES = [220.0, 246.9, 261.6, 293.7, 329.6, 349.2, 392.0, 440.0];
for (let i = 1; i <= 40; i++) {
  const niFreq = NI_NOTES[i % NI_NOTES.length] * (i % 3 === 0 ? 2 : i % 3 === 1 ? 1 : 0.5);
  fs.writeFileSync(path.join(NI_AUDIO_DIR, `ni-song-${i}.wav`), niMakeWav(niFreq, 4));
}

console.log('占位资源生成完成：images=' + fs.readdirSync(NI_IMG_DIR).length +
  ' audio=' + fs.readdirSync(NI_AUDIO_DIR).length);
