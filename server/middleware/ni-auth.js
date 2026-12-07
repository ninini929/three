/**
 * 文件名: server/middleware/ni-auth.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-07
 * 说明: JWT 签发与鉴权中间件。未登录/过期返回 401；管理员校验 role=admin。
 *       NI_JWT_SECRET 只从环境变量读取（server/.env），代码中不出现任何真实密钥。
 */
'use strict';

const jwt = require('jsonwebtoken');
const { niFail } = require('../utils/ni-res');

/** 读密钥（延迟读取，确保 dotenv 已加载） */
function niSecret() {
  return process.env.NI_JWT_SECRET || 'ni_dev_secret_fallback'; // 本地开发兜底，生产请配置 .env
}

/** 签发 token */
function niSign(niPayload) {
  return jwt.sign(niPayload, niSecret(), { expiresIn: '7d' });
}

/** 校验 token，成功返回 payload，失败返回 null */
function niVerify(niToken) {
  try {
    return jwt.verify(niToken, niSecret());
  } catch (niErr) {
    return null;
  }
}

/** 从请求头解析 Bearer token */
function niGetBearerToken(niReq) {
  const niHeader = niReq.headers['authorization'] || '';
  return niHeader.startsWith('Bearer ') ? niHeader.slice(7) : '';
}

/** 用户鉴权：未登录返回 401 */
function niAuthRequired(niReq, niRes, niNext) {
  const niToken = niGetBearerToken(niReq);
  const niPayload = niToken ? niVerify(niToken) : null;
  if (!niPayload) {
    return niFail(niRes, 401, '未登录或登录已过期');
  }
  niReq.niUser = niPayload;
  niNext();
}

/** 管理员鉴权：未登录或非管理员返回 401 */
function niAuthAdmin(niReq, niRes, niNext) {
  const niToken = niGetBearerToken(niReq);
  const niPayload = niToken ? niVerify(niToken) : null;
  if (!niPayload) {
    return niFail(niRes, 401, '未登录或登录已过期');
  }
  if (niPayload.role !== 'admin') {
    return niFail(niRes, 401, '无管理员权限');
  }
  niReq.niAdmin = niPayload;
  niNext();
}

module.exports = { niSign, niVerify, niAuthRequired, niAuthAdmin };
