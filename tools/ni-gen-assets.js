/**
 * 文件名: tools/ni-gen-assets.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-05
 * 说明: 本地占位资源生成脚本（纯 Node 无第三方依赖）。
 *       生成文字内容为零的 SVG 图片（歌手 15 / 歌曲 40 / 歌单 8 / 头像 1）
 *       与 PCM 正弦波 WAV 音频 40 段（4 秒，8kHz 单声道）。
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

function niSvg(niInner, niC1, niC2) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="${niC1}"/><stop offset="1" stop-color="${niC2}"/>
</linearGradient></defs>
<rect width="400" height="400" fill="url(#g)"/>${niInner}</svg>`;
}

// 歌手：人形剪影
function niSingerSvg(i) {
  const [c1, c2] = NI_PALETTE[i % NI_PALETTE.length];
  return niSvg(`<circle cx="200" cy="150" r="68" fill="rgba(255,255,255,.85)"/>
<path d="M78 368 Q78 252 200 252 Q322 252 322 368 Z" fill="rgba(255,255,255,.85)"/>`, c1, c2);
}

// 歌曲封面：黑胶唱片
function niSongSvg(i) {
  const [c1, c2] = NI_PALETTE[i % NI_PALETTE.length];
  return niSvg(`<circle cx="200" cy="200" r="150" fill="rgba(20,30,40,.55)"/>
<circle cx="200" cy="200" r="112" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2"/>
<circle cx="200" cy="200" r="80" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2"/>
<circle cx="200" cy="200" r="46" fill="url(#g)"/>
<circle cx="200" cy="200" r="10" fill="rgba(20,30,40,.8)"/>`, c1, c2);
}

// 歌单封面：堆叠矩形（列表意象）
function niPlaylistSvg(i) {
  const [c1, c2] = NI_PALETTE[i % NI_PALETTE.length];
  return niSvg(`<rect x="92" y="112" width="216" height="40" rx="12" fill="rgba(255,255,255,.9)"/>
<rect x="92" y="182" width="216" height="40" rx="12" fill="rgba(255,255,255,.65)"/>
<rect x="92" y="252" width="216" height="40" rx="12" fill="rgba(255,255,255,.4)"/>
<circle cx="200" cy="322" r="26" fill="rgba(255,255,255,.85)"/>
<path d="M192 310l24 12-24 12z" fill="${c1}"/>`, c1, c2);
}

// 头像：圆形人像
function niAvatarSvg() {
  return niSvg(`<circle cx="200" cy="150" r="62" fill="rgba(255,255,255,.9)"/>
<path d="M92 352 Q92 248 200 248 Q308 248 308 352 Z" fill="rgba(255,255,255,.9)"/>`,
    NI_PALETTE[0][0], NI_PALETTE[0][1]);
}

// ---- 生成图片 ----
for (let i = 1; i <= 15; i++) {
  fs.writeFileSync(path.join(NI_IMG_DIR, `ni-singer-${i}.svg`), niSingerSvg(i - 1));
}
for (let i = 1; i <= 40; i++) {
  fs.writeFileSync(path.join(NI_IMG_DIR, `ni-song-${i}.svg`), niSongSvg(i - 1));
}
for (let i = 1; i <= 8; i++) {
  fs.writeFileSync(path.join(NI_IMG_DIR, `ni-playlist-${i}.svg`), niPlaylistSvg(i - 1));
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
