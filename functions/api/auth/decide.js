/* GET/POST /api/auth/decide — arstkan@gmail.com onay bağlantısı.
   GET yalnızca onay/red ekranı gösterir (e-posta güvenlik tarayıcılarının otomatik onaylamasını önler).
   POST kararı veritabanına işler ve onaylandıysa kullanıcıya bilgilendirme maili gönderir. */

import {
  ensureAdminSeeded,
  escHtml,
  htmlRes,
  nowSec,
  sessionSecret,
  sha256Hex,
  standalonePageHtml,
} from "../../_lib/crypto.js";
import { sendApprovedNoticeMail } from "../../_lib/email.js";

async function lookupToken(env, rawToken) {
  if (!rawToken || rawToken.length < 16) return null;
  const hash = await sha256Hex(`decide:${rawToken}:${sessionSecret(env)}`);
  return env.DB.prepare(
    `SELECT t.token_hash, t.email, t.expires_at, t.used_at, u.name, u.status
     FROM auth_tokens t
     JOIN users u ON u.email = t.email
     WHERE t.token_hash = ? AND t.kind = 'decide'`
  ).bind(hash).first();
}

export async function onRequestGet({ request, env }) {
  try {
    await ensureAdminSeeded(env);
    const rawToken = new URL(request.url).searchParams.get("token") || "";
    const row = await lookupToken(env, rawToken);
    if (!row || row.used_at || row.expires_at <= nowSec()) {
      return htmlRes(
        standalonePageHtml({
          title: "Bağlantı Geçersiz",
          heading: "Bu bağlantı geçersiz veya süresi dolmuş",
          bodyHtml: `<p class="login-sub">İstek zaten sonuçlanmış olabilir. Güncel listeyi sitedeki <strong>Erişim Yönetimi</strong> bölümünden kontrol edebilirsin.</p>
            <a class="home-action-btn is-primary" style="text-decoration:none" href="/">Siteye Dön</a>`,
        }),
        400
      );
    }
    const who = row.name ? `${row.name} (${row.email})` : row.email;
    return htmlRes(
      standalonePageHtml({
        title: "Erişim Onayı",
        heading: "Erişim İsteğini Yanıtla",
        bodyHtml: `<p class="login-sub"><strong>${escHtml(who)}</strong> İngilizce Çalışma sitesine erişim istiyor.</p>
          <form method="post" action="/api/auth/decide" class="decide-actions">
            <input type="hidden" name="token" value="${escHtml(rawToken)}">
            <button type="submit" name="action" value="approve" class="btn-primary">Erişimi Onayla</button>
            <button type="submit" name="action" value="revoke" class="btn-secondary">Reddet</button>
          </form>`,
      })
    );
  } catch (err) {
    return htmlRes(
      standalonePageHtml({
        title: "Hata",
        heading: "İşlem başlatılamadı",
        bodyHtml: `<p class="login-sub">${escHtml(err?.message || "Sunucu hatası")}</p>`,
      }),
      500
    );
  }
}

export async function onRequestPost({ request, env }) {
  try {
    await ensureAdminSeeded(env);
    const ct = request.headers.get("Content-Type") || "";
    let rawToken = "";
    let action = "";
    if (ct.includes("application/json")) {
      const body = await request.json().catch(() => ({}));
      rawToken = String(body.token || "");
      action = String(body.action || "");
    } else {
      const form = await request.formData();
      rawToken = String(form.get("token") || "");
      action = String(form.get("action") || "");
    }

    if (!["approve", "revoke"].includes(action)) {
      return htmlRes(
        standalonePageHtml({
          title: "Geçersiz İşlem",
          heading: "Geçersiz işlem",
          bodyHtml: `<p class="login-sub">Onayla veya Reddet seçeneklerinden birini kullanın.</p>`,
        }),
        400
      );
    }

    const row = await lookupToken(env, rawToken);
    const ts = nowSec();
    if (!row || row.used_at || row.expires_at <= ts) {
      return htmlRes(
        standalonePageHtml({
          title: "Bağlantı Geçersiz",
          heading: "Bağlantı kullanılmış veya süresi dolmuş",
          bodyHtml: `<a class="home-action-btn is-primary" style="text-decoration:none" href="/">Siteye Dön</a>`,
        }),
        400
      );
    }

    const nextStatus = action === "approve" ? "approved" : "revoked";
    await env.DB.prepare("UPDATE auth_tokens SET used_at = ? WHERE token_hash = ?")
      .bind(ts, row.token_hash).run();
    if (nextStatus === "approved") {
      await env.DB.prepare("UPDATE users SET status = 'approved', approved_at = ? WHERE email = ?")
        .bind(ts, row.email).run();
      const origin = new URL(request.url).origin;
      await sendApprovedNoticeMail(env, request, { origin, userEmail: row.email });
    } else {
      await env.DB.prepare("UPDATE users SET status = 'revoked' WHERE email = ?")
        .bind(row.email).run();
      await env.DB.prepare("DELETE FROM sessions WHERE email = ?")
        .bind(row.email).run();
    }

    const label = nextStatus === "approved" ? "Onaylandı" : "Reddedildi";
    const desc =
      nextStatus === "approved"
        ? `${row.email} artık e-posta doğrulama koduyla giriş yapabilir. Bilgilendirme e-postası gönderildi.`
        : `${row.email} adresinin erişim isteği reddedildi.`;

    return htmlRes(
      standalonePageHtml({
        title: `İstek ${label}`,
        heading: `Erişim ${label}`,
        bodyHtml: `<p class="login-sub">${escHtml(desc)}</p>
          <a class="home-action-btn is-primary" style="text-decoration:none" href="/">Siteye Git</a>`,
      })
    );
  } catch (err) {
    return htmlRes(
      standalonePageHtml({
        title: "Hata",
        heading: "Karar kaydedilemedi",
        bodyHtml: `<p class="login-sub">${escHtml(err?.message || "Sunucu hatası")}</p>`,
      }),
      500
    );
  }
}
