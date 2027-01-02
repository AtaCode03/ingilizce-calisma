/* GET /api/auth/me — Aktif oturum bilgisini döner */

import { ensureAdminSeeded, getSessionUser, jsonRes } from "../../_lib/crypto.js";

export async function onRequestGet({ request, env }) {
  try {
    await ensureAdminSeeded(env);
    const user = await getSessionUser(request, env);
    if (!user) return jsonRes({ authenticated: false }, 200);
    return jsonRes({ authenticated: true, user }, 200);
  } catch (err) {
    return jsonRes({ error: String(err?.message || "Sunucu hatası") }, 500);
  }
}
