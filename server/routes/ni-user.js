/**
 * 文件名: server/routes/ni-user.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-07
 * 说明: 用户接口 —— 个人中心数据（需 JWT 鉴权，未登录 401）。
 */
'use strict';

const express = require('express');
const niDb = require('../db/ni-db');
const { niOk, niFail } = require('../utils/ni-res');
const { niAuthRequired } = require('../middleware/ni-auth');

const niRouter = express.Router();

/** GET /api/user/profile 个人资料与统计 */
niRouter.get('/profile', niAuthRequired, function (niReq, niRes) {
  const niUid = niReq.niUser.uid;
  const niUser = niDb.prepare(
    'SELECT ni_id, ni_username, ni_nickname, ni_avatar, ni_created_at FROM ni_users WHERE ni_id = ?'
  ).get(niUid);
  if (!niUser) {
    return niFail(niRes, 404, '用户不存在');
  }

  // 收藏数 / 播放次数 / 近7天播放次数（供听歌报告入口展示）
  const niFavCount = niDb.prepare('SELECT COUNT(*) AS c FROM ni_favorites WHERE ni_user_id = ?').get(niUid).c;
  const niPlayTotal = niDb.prepare('SELECT COUNT(*) AS c FROM ni_play_logs WHERE ni_user_id = ?').get(niUid).c;
  const niPlayWeek = niDb.prepare(
    "SELECT COUNT(*) AS c FROM ni_play_logs WHERE ni_user_id = ? AND ni_played_at >= datetime('now','localtime','-7 days')"
  ).get(niUid).c;

  niOk(niRes, {
    user: niUser,
    stats: { favoriteCount: niFavCount, playTotal: niPlayTotal, playWeek: niPlayWeek }
  }, 'success');
});

module.exports = niRouter;
