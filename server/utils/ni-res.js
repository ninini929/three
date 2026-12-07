/**
 * 文件名: server/utils/ni-res.js
 * 作者: 倪铭浩 (niminghao)  学号: 24001010611  时间: 2026-12-07
 * 说明: 统一响应格式封装 {code, message, data}
 */
'use strict';

/** 成功响应（HTTP 200, code 200） */
function niOk(niRes, niData, niMsg) {
  niRes.status(200).json({ code: 200, message: niMsg || 'success', data: niData === undefined ? null : niData });
}

/** 失败响应（HTTP 状态与业务 code 一致） */
function niFail(niRes, niCode, niMsg, niData) {
  niRes.status(niCode).json({ code: niCode, message: niMsg, data: niData === undefined ? null : niData });
}

module.exports = { niOk, niFail };
