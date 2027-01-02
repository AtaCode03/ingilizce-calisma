/* GET/POST /api/auth/admin — Yalnızca admin (arstkan@gmail.com) için kullanıcı erişim yönetimi */

import {
  adminEmail,
  cleanName,
  ensureAdminSeeded,
  getSessionUser,
  jsonRes,
  normalizeEmail,
  nowSec,
} from "../../_lib/crypto.js";
import { sendApprovedNoticeMail } from "../../_lib/email.js";

async function requireAdmin(request, env) {
  await ensureAdminSeeded(env);
  const user = await getSessionUser(request, env);
  if (!user) return { error: jsonRes({ error: "Oturum gerekli." }, 401) };
  if (user.role !== "admin") return { error: jsonRes({ error: "Yönetici yetkisi gerekli." }, 403) };
  return { user };
}

export async function onRequestGet({ request, env }) {
  try {
    const auth = await requireAdmin(request, env);
    if (auth.error) return auth.error;
    const res = await env.DB.prepare(
      `SELECT email, name, status, role, created_at, approved_at, last_login_at
       FROM users
       ORDER BY CASE status WHEN 'pending' THEN 0 WHEN 'approved' THEN 1 ELSE 2 END, created_at DESC`
    ).all();
    return jsonRes({ users: res.results || [] }, 200);
  } catch (err) {
    return jsonRes({ error: String(err?.message || "Sunucu hatası") }, 500);
  }
}

export async function onRequestPost({ request, env }) {
  try {
    const auth = await requireAdmin(request, env);
    if (auth.error) return auth.error;

    const body = await request.json().catch(() => ({}));
    const action = String(body.action || "");
    const email = normalizeEmail(body.email);
    const name = cleanName(body.name);
    if (!email || !["approve", "revoke", "add"].includes(action)) {
      return jsonRes({ error: "Geçersiz işlem veya e-posta." }, 400);
    }

    const adm = adminEmail(env);
    if (action === "revoke" && email === adm) {
      return jsonRes({ error: "Yönetici hesabı iptal edilemez." }, 400);
    }

    const ts = nowSec();
    const origin = new URL(request.url).origin;

    if (action === "approve") {
      await env.DB.prepare(
        "UPDATE users SET status = 'approved', approved_at = ? WHERE email = ?"
      ).bind(ts, email).run();
      await sendApprovedNoticeMail(env, request, { origin, userEmail: email }).catch(() => {});
    } else if (action === "add") {
      await env.DB.prepare(
        `INSERT INTO users (email, name, status, role, created_at, approved_at)
         VALUES (?, ?, 'approved', 'user', ?, ?)
         ON CONFLICT(email) DO UPDATE SET status='approved', approved_at=excluded.approved_at`
      ).bind(email, name, ts, ts).run();
      await sendApprovedNoticeMail(env, request, { origin, userEmail: email }).catch(() => {});
    } else {
      await env.DB.prepare("UPDATE users SET status = 'revoked' WHERE email = ?")
        .bind(email).run();
      await env.DB.prepare("DELETE FROM sessions WHERE email = ?")
        .bind(email).run();
    }

    const res = await env.DB.prepare(
      `SELECT email, name, status, role, created_at, approved_at, last_login_at
       FROM users
       ORDER BY CASE status WHEN 'pending' THEN 0 WHEN 'approved' THEN 1 ELSE 2 END, created_at DESC`
    ).all();
    return jsonRes({ ok: true, users: res.results || [] }, 200);
  } catch (err) {
    return jsonRes({ error: String(err?.message || "Sunucu hatası") }, 500);
  }
}
