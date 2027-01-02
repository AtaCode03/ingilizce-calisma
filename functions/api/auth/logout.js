/* POST /api/auth/logout — Aktif oturumu siler ve çerezi temizler */

import { clearSessionCookieHeader, deleteSessionByCookie, isHttpsRequest, jsonRes } from "../../_lib/crypto.js";

export async function onRequestPost({ request, env }) {
  try {
    await deleteSessionByCookie(request, env);
    return jsonRes(
      { ok: true },
      200,
      { "Set-Cookie": clearSessionCookieHeader(isHttpsRequest(request)) }
    );
  } catch (err) {
    return jsonRes({ error: String(err?.message || "Sunucu hatası") }, 500);
  }
}
