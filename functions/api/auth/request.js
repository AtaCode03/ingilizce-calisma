/* POST /api/auth/request — Yeni erişim isteği (arstkan@gmail.com'a mail) veya onaylı kullanıcıya 6 haneli OTP */

import {
  DECIDE_TTL_SEC,
  OTP_TTL_SEC,
  cleanName,
  ensureAdminSeeded,
  jsonRes,
  normalizeEmail,
  nowSec,
  randomHex,
  randomOtp6,
  sessionSecret,
  sha256Hex,
} from "../../_lib/crypto.js";
import { sendAccessRequestMail, sendOtpMail } from "../../_lib/email.js";

export async function onRequestPost({ request, env }) {
  try {
    await ensureAdminSeeded(env);
    const body = await request.json().catch(() => ({}));
    const email = normalizeEmail(body.email);
    const name = cleanName(body.name);
    if (!email) {
      return jsonRes({ error: "Lütfen geçerli bir e-posta adresi girin." }, 400);
    }

    const origin = new URL(request.url).origin;
    const ts = nowSec();
    const secret = sessionSecret(env);

    const existing = await env.DB.prepare(
      "SELECT email, name, status, role FROM users WHERE email = ?"
    ).bind(email).first();

    // 1. Hiç kayıtlı değil -> pending oluştur, yöneticiye onay maili gönder
    if (!existing) {
      await env.DB.prepare(
        "INSERT INTO users (email, name, status, role, created_at) VALUES (?, ?, 'pending', 'user', ?)"
      ).bind(email, name, ts).run();

      const decideToken = randomHex(24);
      const tokenHash = await sha256Hex(`decide:${decideToken}:${secret}`);
      await env.DB.prepare(
        "INSERT INTO auth_tokens (token_hash, email, kind, attempts, created_at, expires_at) VALUES (?, ?, 'decide', 0, ?, ?)"
      ).bind(tokenHash, email, ts, ts + DECIDE_TTL_SEC).run();

      const mailRes = await sendAccessRequestMail(env, request, {
        origin,
        requesterEmail: email,
        requesterName: name,
        decideToken,
      });
      return jsonRes({ status: "pending", created: true, devMode: !!mailRes.devMode }, 200);
    }

    // 2. Zaten onay bekliyor -> 10 dakikalık tekrar gönderim sınırı
    if (existing.status === "pending") {
      if (name && !existing.name) {
        await env.DB.prepare("UPDATE users SET name = ? WHERE email = ?").bind(name, email).run();
      }
      const recent = await env.DB.prepare(
        "SELECT created_at FROM auth_tokens WHERE email = ? AND kind = 'decide' AND used_at IS NULL ORDER BY created_at DESC LIMIT 1"
      ).bind(email).first();
      if (!recent || ts - recent.created_at >= 600) {
        const decideToken = randomHex(24);
        const tokenHash = await sha256Hex(`decide:${decideToken}:${secret}`);
        await env.DB.prepare(
          "INSERT INTO auth_tokens (token_hash, email, kind, attempts, created_at, expires_at) VALUES (?, ?, 'decide', 0, ?, ?)"
        ).bind(tokenHash, email, ts, ts + DECIDE_TTL_SEC).run();
        await sendAccessRequestMail(env, request, {
          origin,
          requesterEmail: email,
          requesterName: name || existing.name,
          decideToken,
        });
      }
      return jsonRes({ status: "pending", created: false }, 200);
    }

    // 3. Reddedilmiş / yetkisi iptal edilmiş
    if (existing.status === "revoked") {
      return jsonRes({ status: "revoked", error: "Bu e-posta adresinin erişimi reddedildi veya iptal edildi." }, 403);
    }

    // 4. Onaylı kullanıcı -> 45 saniyelik OTP soğuma süresi, 6 haneli tek kullanımlık kod
    const recentOtp = await env.DB.prepare(
      "SELECT created_at FROM auth_tokens WHERE email = ? AND kind = 'otp' ORDER BY created_at DESC LIMIT 1"
    ).bind(email).first();
    if (recentOtp && ts - recentOtp.created_at < 45) {
      return jsonRes({ error: "Lütfen yeni kod istemeden önce birkaç saniye bekleyin." }, 429);
    }

    await env.DB.prepare(
      "UPDATE auth_tokens SET used_at = ? WHERE email = ? AND kind = 'otp' AND used_at IS NULL"
    ).bind(ts, email).run();

    const code = randomOtp6();
    const otpHash = await sha256Hex(`otp:${email}:${code}:${secret}`);
    await env.DB.prepare(
      "INSERT INTO auth_tokens (token_hash, email, kind, attempts, created_at, expires_at) VALUES (?, ?, 'otp', 0, ?, ?)"
    ).bind(otpHash, email, ts, ts + OTP_TTL_SEC).run();

    const mailRes = await sendOtpMail(env, request, { userEmail: email, code });
    return jsonRes({ status: "otp_sent", devMode: !!mailRes.devMode }, 200);
  } catch (err) {
    return jsonRes({ error: String(err?.message || "Sunucu hatası") }, 500);
  }
}
