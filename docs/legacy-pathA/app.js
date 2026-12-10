/**
 * 文件名: server/app.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-07
 * 说明: Express 应用入口。提供静态页面与 /api 接口，统一响应 {code,message,data}。
 *       运行: npm start   （端口读取 server/.env 的 NI_PORT，默认 3000）
 *       安全: /server /tools /node_modules 目录禁止 HTTP 访问（.env 等敏感文件不外泄）。
 */
'use strict';

const path = require('path');
const express = require('express');

// 加载环境变量（server/.env，不入 Git；Kimi Key 等只存在于该文件）
require('dotenv').config({ path: path.join(__dirname, '.env') });

const niApp = express();
const NI_ROOT = path.join(__dirname, '..');

niApp.use(express.json());

// 敏感目录拦截（置于静态资源之前）
niApp.use(function (niReq, niRes, niNext) {
  const niBlocked = ['/server', '/tools', '/node_modules', '/.git'];
  if (niBlocked.some(function (niP) { return niReq.path === niP || niReq.path.startsWith(niP + '/'); })) {
    return niRes.status(404).json({ code: 404, message: 'Not Found', data: null });
  }
  niNext();
});

// 静态资源（前台页面 + admin 页面 + assets）
niApp.use(express.static(NI_ROOT, { index: 'index.html' }));

// API 路由
niApp.use('/api/auth', require('./routes/ni-auth'));
niApp.use('/api/user', require('./routes/ni-user'));

// API 404 兜底（统一响应格式）
niApp.use('/api', function (niReq, niRes) {
  niRes.status(404).json({ code: 404, message: '接口不存在', data: null });
});

// 全局错误兜底
niApp.use(function (niErr, niReq, niRes, niNext) { // eslint-disable-line no-unused-vars
  console.error('[ni-server] error:', niErr.message);
  niRes.status(500).json({ code: 500, message: '服务器内部错误', data: null });
});

const NI_PORT = process.env.NI_PORT || 3000;
niApp.listen(NI_PORT, function () {
  console.log('[ni-server] listening on http://localhost:' + NI_PORT);
});
