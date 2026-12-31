/* Tek kullanıcılı giriş kapısı.
   Cloudflare'de iki "Secret" tanımlanmalı: KULLANICI ve SIFRE (depoya YAZMA).
   Tanımlı değillerse site hiç açılmaz.
   Kitap (book.js) depoda değil, KITAP adlı KV deposundadır; /yukle sayfasından yüklenir. */
const COOKIE = "oturum";
const DAYS = 30;
const enc = new TextEncoder();

async function sign(secret, text) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = await crypto.subtle.sign("HMAC", key, enc.encode(text));
  return [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/* Süre sızdırmayan karşılaştırma */
function same(a, b) {
  let diff = a.length ^ b.length;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i % b.length || 0);
  return diff === 0;
}

const secretOf = (env) => JSON.stringify([env.KULLANICI, env.SIFRE]);

async function loggedIn(request, env) {
  const value = (request.headers.get("Cookie") || "").match(/(?:^|;\s*)oturum=([^;]+)/)?.[1] || "";
  const [until, mac] = value.split(".");
  if (!mac || !(Number(until) > Date.now())) return false;
  return same(mac, await sign(secretOf(env), until));
}

const redirect = (to, cookie) =>
  new Response(null, { status: 303, headers: { Location: to, "Cache-Control": "no-store", ...(cookie && { "Set-Cookie": cookie }) } });

const cookie = (value, maxAge) => `${COOKIE}=${value}; Path=/; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Lax`;

function loginPage(error, status = 200) {
  const html = `<!doctype html>
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>Giriş — Reader at Work</title>
<style>
:root{--bg:#f9f9fa;--card:#fff;--ink:#1a1c1d;--muted:#41484b;--line:#c0c8cb;--accent:#003644;--btn:#fff;color-scheme:light dark}
@media(prefers-color-scheme:dark){:root{--bg:#111415;--card:#1a1c1d;--ink:#e2e2e3;--muted:#c0c8cb;--line:#41484b;--accent:#a0cddf;--btn:#003644}}
*{box-sizing:border-box}
body{margin:0;min-height:100dvh;display:grid;place-items:center;padding:20px;background:var(--bg);color:var(--ink);font:16px/1.5 Lato,system-ui,sans-serif}
form{width:min(340px,100%);padding:32px 28px;background:var(--card);border:1px solid var(--line);border-radius:8px}
h1{margin:0;font:600 30px/1.2 "EB Garamond",Georgia,serif}
p{margin:4px 0 24px;color:var(--muted);font-size:14px}
label{display:block;margin-bottom:16px;font-size:13px;font-weight:700}
input{display:block;width:100%;margin-top:4px;padding:10px 12px;font:inherit;color:inherit;background:transparent;border:1px solid var(--line);border-radius:6px}
button{width:100%;padding:11px;font:700 15px Lato,system-ui,sans-serif;color:var(--btn);background:var(--accent);border:0;border-radius:6px;cursor:pointer}
:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.error{margin:0 0 16px;color:#ba1a1a}
</style></head><body>
<form method="post" action="/giris">
<h1>Reader at Work</h1><p>Devam etmek için giriş yap.</p>
${error ? `<p class="error" role="alert">${error}</p>` : ""}
<label>Kullanıcı adı<input name="kullanici" autocomplete="username" required autofocus></label>
<label>Şifre<input name="sifre" type="password" autocomplete="current-password" required></label>
<button type="submit">Giriş yap</button>
</form></body></html>`;
  return new Response(html, { status, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
}

function uploadPage(message, status = 200) {
  const html = `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>Kitabı yükle</title>
<style>:root{color-scheme:light dark}body{font:16px/1.6 system-ui,sans-serif;max-width:420px;margin:15vh auto;padding:0 20px}button{font:inherit;padding:8px 16px;margin-top:12px}</style></head><body>
<h1>Kitabı yükle</h1><p>Bilgisayarındaki <b>book.js</b> dosyasını seç. Yalnızca senin girişinle açılır.</p>
${message ? `<p role="alert"><b>${message}</b></p>` : ""}
<form method="post" action="/yukle" enctype="multipart/form-data"><input type="file" name="kitap" accept=".js" required><br><button>Yükle</button></form></body></html>`;
  return new Response(html, { status, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
}

async function upload(request, env) {
  // Başka bir siteden gönderilen formu reddet
  if (request.headers.get("Origin") !== new URL(request.url).origin) return uploadPage("İstek reddedildi.", 403);
  const file = (await request.formData().catch(() => null))?.get("kitap");
  if (!file?.text || file.size > 5e6) return uploadPage("Dosya seçilmedi ya da 5 MB'tan büyük.", 400);
  const text = await file.text();
  if (!text.includes("window.BOOK")) return uploadPage("Bu dosya book.js değil.", 400);
  await env.KITAP.put("book.js", text);
  return redirect("/");
}

export default {
  async fetch(request, env) {
    if (!env.KULLANICI || !env.SIFRE) return new Response("Giriş ayarlanmamış: KULLANICI ve SIFRE secret'larını ekle.", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
    const { pathname } = new URL(request.url);

    if (pathname === "/giris") {
      if (request.method !== "POST") return loginPage("");
      const form = await request.formData().catch(() => null);
      const given = JSON.stringify([form?.get("kullanici"), form?.get("sifre")]);
      // İki tarafın da özetini karşılaştır (uzunluk sızmaz)
      if (!same(await sign("giris", given), await sign("giris", secretOf(env)))) {
        await new Promise((r) => setTimeout(r, 1500)); // deneme yanılmayı yavaşlat
        return loginPage("Kullanıcı adı ya da şifre yanlış.", 401);
      }
      const until = String(Date.now() + DAYS * 864e5);
      return redirect("/", cookie(`${until}.${await sign(secretOf(env), until)}`, DAYS * 86400));
    }
    if (pathname === "/cikis") return redirect("/giris", cookie("", 0));
    if (!(await loggedIn(request, env))) return redirect("/giris");

    if (pathname === "/yukle") return request.method === "POST" ? upload(request, env) : uploadPage("");
    if (pathname === "/data/book.js") {
      const book = await env.KITAP.get("book.js");
      // Kitap henüz yüklenmediyse yükleme sayfasına gönder
      return new Response(book ?? 'location.replace("/yukle");', { headers: { "Content-Type": "text/javascript; charset=utf-8", "Cache-Control": "private, no-cache" } });
    }

    const response = await env.ASSETS.fetch(request);
    const copy = new Response(response.body, response);
    copy.headers.set("Cache-Control", "private, no-cache");
    return copy;
  },
};
