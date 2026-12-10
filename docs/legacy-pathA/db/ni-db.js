/**
 * 文件名: server/db/ni-db.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-05
 * 说明: SQLite 数据库连接与建表初始化。表名/字段名统一 ni 前缀。
 *       使用 Node.js 内置 node:sqlite 模块（无需原生编译，兼容 Node 22+）。
 */
const path = require('path');
const fs = require('fs');
const { DatabaseSync } = require('node:sqlite');

// 数据目录：server/data/
const NI_DATA_DIR = path.join(__dirname, '..', 'data');
if (!fs.existsSync(NI_DATA_DIR)) {
  fs.mkdirSync(NI_DATA_DIR, { recursive: true });
}

const niDb = new DatabaseSync(path.join(NI_DATA_DIR, 'ni_music.db'));
niDb.exec('PRAGMA journal_mode = WAL;');
niDb.exec('PRAGMA foreign_keys = ON;');

// 建表（全部 ni 前缀）
niDb.exec(`
CREATE TABLE IF NOT EXISTS ni_users (
  ni_id INTEGER PRIMARY KEY AUTOINCREMENT,
  ni_username TEXT NOT NULL UNIQUE,
  ni_password_hash TEXT NOT NULL,
  ni_nickname TEXT NOT NULL DEFAULT '',
  ni_avatar TEXT NOT NULL DEFAULT '',
  ni_created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
);

CREATE TABLE IF NOT EXISTS ni_admins (
  ni_id INTEGER PRIMARY KEY AUTOINCREMENT,
  ni_username TEXT NOT NULL UNIQUE,
  ni_password_hash TEXT NOT NULL,
  ni_created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
);

CREATE TABLE IF NOT EXISTS ni_singers (
  ni_id INTEGER PRIMARY KEY AUTOINCREMENT,
  ni_name TEXT NOT NULL,
  ni_avatar TEXT NOT NULL DEFAULT '',
  ni_intro TEXT NOT NULL DEFAULT '',
  ni_region TEXT NOT NULL DEFAULT '华语'
);

CREATE TABLE IF NOT EXISTS ni_songs (
  ni_id INTEGER PRIMARY KEY AUTOINCREMENT,
  ni_title TEXT NOT NULL,
  ni_singer_id INTEGER NOT NULL REFERENCES ni_singers(ni_id),
  ni_album TEXT NOT NULL DEFAULT '',
  ni_duration INTEGER NOT NULL DEFAULT 0,        -- 秒
  ni_cover TEXT NOT NULL DEFAULT '',             -- 本地封面路径
  ni_audio TEXT NOT NULL DEFAULT '',             -- 本地音频路径
  ni_category TEXT NOT NULL DEFAULT '华语流行',
  ni_play_count INTEGER NOT NULL DEFAULT 0,
  ni_created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
);

CREATE TABLE IF NOT EXISTS ni_playlists (
  ni_id INTEGER PRIMARY KEY AUTOINCREMENT,
  ni_title TEXT NOT NULL,
  ni_cover TEXT NOT NULL DEFAULT '',
  ni_description TEXT NOT NULL DEFAULT '',
  ni_category TEXT NOT NULL DEFAULT '推荐',
  ni_created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
);

CREATE TABLE IF NOT EXISTS ni_playlist_songs (
  ni_id INTEGER PRIMARY KEY AUTOINCREMENT,
  ni_playlist_id INTEGER NOT NULL REFERENCES ni_playlists(ni_id) ON DELETE CASCADE,
  ni_song_id INTEGER NOT NULL REFERENCES ni_songs(ni_id),
  ni_sort INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS ni_favorites (
  ni_id INTEGER PRIMARY KEY AUTOINCREMENT,
  ni_user_id INTEGER NOT NULL REFERENCES ni_users(ni_id) ON DELETE CASCADE,
  ni_song_id INTEGER NOT NULL REFERENCES ni_songs(ni_id),
  ni_created_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
);

CREATE TABLE IF NOT EXISTS ni_play_logs (
  ni_id INTEGER PRIMARY KEY AUTOINCREMENT,
  ni_user_id INTEGER REFERENCES ni_users(ni_id),
  ni_song_id INTEGER NOT NULL REFERENCES ni_songs(ni_id),
  ni_played_at TEXT NOT NULL DEFAULT (datetime('now','localtime'))
);

CREATE INDEX IF NOT EXISTS ni_idx_songs_singer ON ni_songs(ni_singer_id);
CREATE INDEX IF NOT EXISTS ni_idx_songs_category ON ni_songs(ni_category);
CREATE INDEX IF NOT EXISTS ni_idx_logs_time ON ni_play_logs(ni_played_at);
CREATE INDEX IF NOT EXISTS ni_idx_logs_user ON ni_play_logs(ni_user_id);
CREATE INDEX IF NOT EXISTS ni_idx_fav_user ON ni_favorites(ni_user_id);
`);

module.exports = niDb;
