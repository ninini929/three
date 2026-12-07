/**
 * 文件名: server/routes/ni-auth.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-07
 * 说明: 认证路由 —— 注册 / 登录。密码 bcrypt 哈希存储；登录签发 JWT（登录态保持 7 天）。
 */
'use strict';

const express = require('express');
const bcrypt = require('bcryptjs');
const niDb = require('../db/ni-db');
const { niOk, niFail } = require('../utils/ni-res');
const { niSign } = require('../middleware/ni-auth');

const niRouter = express.Router();

// 校验规则
const NI_USERNAME_RE = /^[a-zA-Z0-9_]{3,20}$/;

/** POST /api/auth/register 注册 */
niRouter.post('/register', function (niReq, niRes) {
  const niBody = niReq.body || {};
  const niUsername = String(niBody.username || '').trim();
  const niPassword = String(niBody.password || '');
  let niNickname = String(niBody.nickname || '').trim();

  // 服务端校验
  if (!NI_USERNAME_RE.test(niUsername)) {
    return niFail(niRes, 400, '用户名需为3-20位字母、数字或下划线');
  }
  if (niPassword.length < 6 || niPassword.length > 32) {
    return niFail(niRes, 400, '密码长度需为6-32位');
  }
  if (niNickname.length > 20) {
    return niFail(niRes, 400, '昵称不能超过20个字符');
  }
  if (!niNickname) niNickname = niUsername;

  // 重复用户名检查
  const niExists = niDb.prepare('SELECT ni_id FROM ni_users WHERE ni_username = ?').get(niUsername);
  if (niExists) {
    return niFail(niRes, 400, '用户名已存在');
  }

  // bcrypt 哈希后入库
  const niHash = bcrypt.hashSync(niPassword, 10);
  const niInfo = niDb.prepare(
    'INSERT INTO ni_users (ni_username, ni_password_hash, ni_nickname, ni_avatar) VALUES (?,?,?,?)'
  ).run(niUsername, niHash, niNickname, 'assets/images/ni-avatar-demo.svg');

  niOk(niRes, { id: Number(niInfo.lastInsertRowid), username: niUsername, nickname: niNickname }, '注册成功');
});

/** POST /api/auth/login 登录（前台用户） */
niRouter.post('/login', function (niReq, niRes) {
  const niBody = niReq.body || {};
  const niUsername = String(niBody.username || '').trim();
  const niPassword = String(niBody.password || '');

  if (!niUsername || !niPassword) {
    return niFail(niRes, 400, '请输入用户名和密码');
  }

  const niUser = niDb.prepare('SELECT * FROM ni_users WHERE ni_username = ?').get(niUsername);
  if (!niUser || !bcrypt.compareSync(niPassword, niUser.ni_password_hash)) {
    return niFail(niRes, 400, '用户名或密码错误');
  }

  // 签发 JWT，前端存 localStorage 实现登录态保持
  const niToken = niSign({ uid: niUser.ni_id, username: niUser.ni_username });
  niOk(niRes, {
    token: niToken,
    user: { id: niUser.ni_id, username: niUser.ni_username, nickname: niUser.ni_nickname, avatar: niUser.ni_avatar }
  }, '登录成功');
});

module.exports = niRouter;
