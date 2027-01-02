/* POST /api/auth/verify — 6 haneli OTP kodunu doğrular ve 30 günlük HttpOnly oturum çerezi verir */

import {
  createSession,
  ensureAdminSeeded,
  isHttpsRequest,
  jsonRes,
  normalizeEmail,
  nowSec,
  sessionCookieHeader,
  sessionSecret,
  sha256Hex,
} from "../../_lib/crypto.js";

export async function onRequestPost({ request, env }) {
  try {
    await ensureAdminSeeded(env);
    const body = await request.json().catch(() => ({}));
    const email = normalizeEmail(body.email);
    const code = String(body.code ?? "").replace(/\D/g, "");
    if (!email || code.length !== 6) {
      return jsonRes({ error: "Geçerli e-posta ve 6 haneli doğrulama kodu girin." }, 400);
    }

    const user = await env.DB.prepare(
      "SELECT email, name, status, role FROM users WHERE email = ?"
    ).bind(email).first();
    if (!user || user.status !== "approved") {
      return jsonRes({ error: "Bu e-posta adresinin onaylı erişimi yok." }, 403);
    }

    const ts = nowSec();
    const token = await env.DB.prepare(
      `SELECT token_hash, attempts, expires_at
       FROM auth_tokens
       WHERE email = ? AND kind = 'otp' AND used_at IS NULL
       ORDER BY created_at DESC LIMIT 1`
    ).bind(email).first();

    if (!token || token.expires_at <= ts) {
      return jsonRes({ error: "Kodun süresi dolmuş. Lütfen yeni kod isteyin." }, 401);
    }
    if (token.attempts >= 5) {
      await env.DB.prepare("UPDATE auth_tokens SET used_at = ? WHERE token_hash = ?")
        .bind(ts, token.token_hash).run();
      return jsonRes({ error: "Çok fazla hatalı deneme yapıldı. Yeni kod isteyin." }, 429);
    }

    const expectedHash = await sha256Hex(`otp:${email}:${code}:${sessionSecret(env)}`);
    if (expectedHash !== token.token_hash) {
      await env.DB.prepare("UPDATE auth_tokens SET attempts = attempts + 1 WHERE token_hash = ?")
        .bind(token.token_hash).run();
      return jsonRes({ error: "Doğrulama kodu hatalı." }, 401);
    }

    await env.DB.prepare("UPDATE auth_tokens SET used_at = ? WHERE token_hash = ?")
      .bind(ts, token.token_hash).run();
    await env.DB.prepare("UPDATE users SET last_login_at = ? WHERE email = ?")
      .bind(ts, email).run();

    const rawSession = await createSession(env, email);
    const cookie = sessionCookieHeader(rawSession, isHttpsRequest(request));
    return jsonRes(
      { ok: true, user: { email: user.email, name: user.name, role: user.role } },
      200,
      { "Set-Cookie": cookie }
    );
  } catch (err) {
    return jsonRes({ error: String(err?.message || "Sunucu hatası") }, 500);
  }
}
