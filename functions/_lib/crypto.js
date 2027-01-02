/* Cloudflare Pages Functions — Kripto, çerez ve oturum yardımcıları (Web Crypto, sıfır bağımlılık) */

export const SESSION_COOKIE = "raw_session";
export const SESSION_TTL_SEC = 60 * 60 * 24 * 30; // 30 gün
export const OTP_TTL_SEC = 60 * 10;               // 10 dk
export const DECIDE_TTL_SEC = 60 * 60 * 72;       // 72 saat
export const ADMIN_FALLBACK = "arstkan@gmail.com";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function nowSec() {
  return Math.floor(Date.now() / 1000);
}

export function adminEmail(env) {
  return String(env?.ADMIN_EMAIL || ADMIN_FALLBACK).trim().toLowerCase();
}

export function sessionSecret(env) {
  const s = String(env?.SESSION_SECRET || "").trim();
  if (!s) throw new Error("SESSION_SECRET tanımlı değil.");
  return s;
}

export function normalizeEmail(raw) {
  const e = String(raw ?? "").trim().toLowerCase();
  if (!e || e.length > 160 || !EMAIL_RE.test(e)) return null;
  return e;
}

export function cleanName(raw) {
  return String(raw ?? "").replace(/[\r\n\t]+/g, " ").trim().slice(0, 80);
}

export function escHtml(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[c]);
}

export function isHttpsRequest(request) {
  try {
    return new URL(request.url).protocol === "https:";
  } catch {
    return false;
  }
}

export function isLocalRequest(request) {
  try {
    const h = new URL(request.url).hostname;
    return h === "127.0.0.1" || h === "localhost";
  } catch {
    return false;
  }
}

export async function sha256Hex(input) {
  const data = new TextEncoder().encode(String(input));
  const buf = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function randomHex(bytes = 32) {
  const arr = new Uint8Array(bytes);
  crypto.getRandomValues(arr);
  return [...arr].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function randomOtp6() {
  const max = 4294000000; // 1_000_000 * 4294 — modulo yanlılığını önler
  const buf = new Uint32Array(1);
  let val;
  do {
    crypto.getRandomValues(buf);
    val = buf[0];
  } while (val >= max);
  return String(val % 1000000).padStart(6, "0");
}

export function parseCookies(request) {
  const out = {};
  const raw = request.headers.get("Cookie") || "";
  for (const part of raw.split(";")) {
    const idx = part.indexOf("=");
    if (idx < 0) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    if (k) out[k] = decodeURIComponent(v);
  }
  return out;
}

export function sessionCookieHeader(rawToken, isHttps, maxAge = SESSION_TTL_SEC) {
  const parts = [
    `${SESSION_COOKIE}=${encodeURIComponent(rawToken)}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${maxAge}`,
  ];
  if (isHttps) parts.push("Secure");
  return parts.join("; ");
}

export function clearSessionCookieHeader(isHttps) {
  return sessionCookieHeader("", isHttps, 0);
}

export function jsonRes(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

export function htmlRes(html, status = 200, extraHeaders = {}) {
  return new Response(html, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Frame-Options": "DENY",
      ...extraHeaders,
    },
  });
}

export async function ensureAdminSeeded(env) {
  const adm = adminEmail(env);
  const ts = nowSec();
  await env.DB.prepare(
    `INSERT INTO users (email, name, status, role, created_at, approved_at)
     VALUES (?, 'Yönetici', 'approved', 'admin', ?, ?)
     ON CONFLICT(email) DO UPDATE SET status='approved', role='admin'`
  ).bind(adm, ts, ts).run();
}

export async function getSessionUser(request, env) {
  const rawToken = parseCookies(request)[SESSION_COOKIE];
  if (!rawToken || !env?.DB) return null;
  let secret;
  try {
    secret = sessionSecret(env);
  } catch {
    return null;
  }
  const hash = await sha256Hex(`sess:${rawToken}:${secret}`);
  const row = await env.DB.prepare(
    `SELECT u.email, u.name, u.role, u.status
     FROM sessions s
     JOIN users u ON u.email = s.email
     WHERE s.session_hash = ? AND s.expires_at > ?`
  ).bind(hash, nowSec()).first();
  if (!row || row.status !== "approved") return null;
  return { email: row.email, name: row.name, role: row.role };
}

export async function deleteSessionByCookie(request, env) {
  const rawToken = parseCookies(request)[SESSION_COOKIE];
  if (!rawToken || !env?.DB) return;
  const hash = await sha256Hex(`sess:${rawToken}:${sessionSecret(env)}`);
  await env.DB.prepare("DELETE FROM sessions WHERE session_hash = ?").bind(hash).run();
}

export async function createSession(env, email) {
  const rawToken = randomHex(32);
  const hash = await sha256Hex(`sess:${rawToken}:${sessionSecret(env)}`);
  const ts = nowSec();
  await env.DB.prepare(
    "INSERT INTO sessions (session_hash, email, created_at, expires_at) VALUES (?, ?, ?, ?)"
  ).bind(hash, email, ts, ts + SESSION_TTL_SEC).run();
  return rawToken;
}

export function standalonePageHtml({ title, heading, bodyHtml }) {
  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escHtml(title)} — İngilizce Çalışma</title>
<meta name="robots" content="noindex">
<link rel="stylesheet" href="/style.css">
</head>
<body>
  <main class="login-shell">
    <section class="login-card">
      <div class="login-head">
        <span class="rail-brand">İngilizce <em>Çalışma</em></span>
        <h1 class="login-title">${escHtml(heading)}</h1>
      </div>
      ${bodyHtml}
    </section>
  </main>
</body>
</html>`;
}
