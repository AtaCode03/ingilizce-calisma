"""Yerel geliştirme sunucusu (Python stdlib, sıfır harici bağımlılık).
Cloudflare Pages Functions (functions/) ve D1 şeması (migrations/0001_auth.sql) ile
birebir aynı /api/auth/* uçlarını, /data/*.js 401 korumasını ve ücretsiz Google Apps Script
Gmail webhook gönderimini yerelde çalıştırır.

Kullanım:
    python scripts/dev_server.py
"""

from __future__ import annotations

import hashlib
import html
import http.cookies
import http.server
import json
import mimetypes
import os
import pathlib
import re
import secrets
import sqlite3
import threading
import time
import urllib.error
import urllib.parse
import urllib.request

PROJECT_ROOT = pathlib.Path(r"C:\Users\ataka\Desktop\İngilizce")
PUBLIC_DIR = PROJECT_ROOT / "public"
SCHEMA_PATH = PROJECT_ROOT / "migrations" / "0001_auth.sql"
DEV_VARS_PATH = PROJECT_ROOT / ".dev.vars"
DB_PATH = PROJECT_ROOT / ".wrangler" / "local_auth.sqlite"
OUTBOX_PATH = pathlib.Path(
    r"C:\Users\ataka\.gemini\antigravity\brain\e20b851e-2c6b-4967-8730-8dbecf11dd16\scratch\dev_mail_outbox.jsonl"
)

HOST = "127.0.0.1"
PORT = 4174

SESSION_COOKIE = "raw_session"
SESSION_TTL_SEC = 60 * 60 * 24 * 30
OTP_TTL_SEC = 60 * 10
DECIDE_TTL_SEC = 60 * 60 * 72
EMAIL_RE = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]{2,}$")

DB_LOCK = threading.Lock()


def load_env() -> dict[str, str]:
    env = {
        "ADMIN_EMAIL": "arstkan@gmail.com",
        "MAIL_SENDER_NAME": "İngilizce Çalışma",
        "MAIL_WEBHOOK_URL": "",
        "MAIL_WEBHOOK_SECRET": "",
        "SESSION_SECRET": "",
    }
    if DEV_VARS_PATH.exists():
        for line in DEV_VARS_PATH.read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            k = k.strip()
            v = v.strip().strip('"').strip("'")
            env[k] = v
    if not env["SESSION_SECRET"]:
        env["SESSION_SECRET"] = secrets.token_hex(32)
    return env


ENV = load_env()


def get_db() -> sqlite3.Connection:
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(DB_PATH, timeout=15)
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    schema = SCHEMA_PATH.read_text(encoding="utf-8")
    with DB_LOCK:
        conn = get_db()
        try:
            conn.executescript(schema)
            adm = ENV["ADMIN_EMAIL"].strip().lower()
            ts = int(time.time())
            conn.execute(
                """INSERT INTO users (email, name, status, role, created_at, approved_at)
                   VALUES (?, 'Yönetici', 'approved', 'admin', ?, ?)
                   ON CONFLICT(email) DO UPDATE SET status='approved', role='admin'""",
                (adm, ts, ts),
            )
            conn.commit()
        finally:
            conn.close()


def sha256_hex(s: str) -> str:
    return hashlib.sha256(s.encode("utf-8")).hexdigest()


def normalize_email(raw: object) -> str | None:
    e = str(raw or "").strip().lower()
    if not e or len(e) > 160 or not EMAIL_RE.match(e):
        return None
    return e


def clean_name(raw: object) -> str:
    return re.sub(r"[\r\n\t]+", " ", str(raw or "")).strip()[:80]


def mail_shell(title: str, body_html: str) -> str:
    return (
        '<!doctype html><html lang="tr"><body style="margin:0;padding:24px;background:#f9f9fa;'
        'font-family:Arial,sans-serif;color:#1a1c1d;">'
        '<div style="max-width:520px;margin:0 auto;background:#ffffff;border:1px solid #c0c8cb;'
        'border-radius:12px;padding:28px;">'
        '<p style="margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:0.06em;'
        'color:#516168;text-transform:uppercase;">İngilizce Çalışma</p>'
        f'<h1 style="margin:0 0 14px;font-size:22px;color:#003644;">{html.escape(title)}</h1>'
        f"{body_html}</div></body></html>"
    )


def send_mail(to: str, subject: str, html_content: str, text_content: str) -> dict[str, object]:
    url = ENV.get("MAIL_WEBHOOK_URL", "").strip()
    secret = ENV.get("MAIL_WEBHOOK_SECRET", "").strip()
    sender_name = ENV.get("MAIL_SENDER_NAME", "İngilizce Çalışma").strip()

    if not url:
        OUTBOX_PATH.parent.mkdir(parents=True, exist_ok=True)
        record = {
            "ts": int(time.time()),
            "to": to,
            "subject": subject,
            "text": text_content,
        }
        with OUTBOX_PATH.open("a", encoding="utf-8") as fh:
            fh.write(json.dumps(record, ensure_ascii=False) + "\n")
        print(f"[DEV MAIL] to={to} | subject={subject}\n{text_content}\n---", flush=True)
        return {"ok": True, "devMode": True}

    payload = json.dumps(
        {
            "secret": secret,
            "senderName": sender_name,
            "to": to,
            "subject": subject,
            "htmlBody": html_content,
            "textBody": text_content,
        }
    ).encode("utf-8")
    req = urllib.request.Request(
        url,
        data=payload,
        method="POST",
        headers={"Content-Type": "application/json"},
    )
    try:
        # Google Apps Script doPost ilk POST'ta çalışıp 302 -> GET JSON yanıtına yönlendirir
        with urllib.request.urlopen(req, timeout=25) as resp:
            raw = resp.read().decode("utf-8", errors="replace")
        data = json.loads(raw)
        if not isinstance(data, dict) or data.get("ok") is not True:
            raise RuntimeError(f"Gmail webhook başarısız: {(data or {}).get('error', 'geçersiz yanıt')}")
        return {"ok": True, "devMode": False}
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", errors="replace")[:240]
        raise RuntimeError(f"Gmail webhook hatası ({e.code}): {body}") from e


def send_access_request_mail(origin: str, req_email: str, req_name: str, decide_token: str) -> dict[str, object]:
    to = ENV["ADMIN_EMAIL"].strip().lower()
    link = f"{origin}/api/auth/decide?token={urllib.parse.quote(decide_token)}"
    who = f"{req_name} ({req_email})" if req_name else req_email
    subject = f"Erişim İsteği: {req_email}"
    html_content = mail_shell(
        "Yeni Erişim İsteği",
        f'<p style="margin:0 0 16px;font-size:15px;line-height:1.55;"><strong>{html.escape(who)}</strong> İngilizce Çalışma sitesine erişim izni istiyor.</p>'
        f'<p style="margin:0 0 20px;"><a href="{html.escape(link)}" style="display:inline-block;padding:12px 20px;border-radius:8px;background:#003644;color:#ffffff;text-decoration:none;font-weight:700;font-size:14px;">Onayla veya Reddet</a></p>'
        '<p style="margin:0;font-size:12px;color:#516168;">Bağlantı 72 saat geçerlidir ve tek kullanımlıktır.</p>',
    )
    text_content = f"{who} İngilizce Çalışma sitesine erişim istiyor.\n\nOnayla / Reddet (72 saat geçerli):\n{link}"
    return send_mail(to, subject, html_content, text_content)


def send_approved_notice_mail(origin: str, user_email: str) -> dict[str, object]:
    link = f"{origin}/login.html"
    subject = "Erişiminiz Onaylandı — İngilizce Çalışma"
    html_content = mail_shell(
        "Erişiminiz Onaylandı",
        f'<p style="margin:0 0 16px;font-size:15px;line-height:1.55;"><strong>{html.escape(user_email)}</strong> adresiniz için erişim izni verildi. Artık 6 haneli doğrulama kodu alarak giriş yapabilirsiniz.</p>'
        f'<p style="margin:0;"><a href="{html.escape(link)}" style="display:inline-block;padding:12px 20px;border-radius:8px;background:#003644;color:#ffffff;text-decoration:none;font-weight:700;font-size:14px;">Giriş Sayfasına Git</a></p>',
    )
    text_content = f"Erişiminiz onaylandı! Giriş sayfası: {link}"
    return send_mail(user_email, subject, html_content, text_content)


def send_otp_mail(user_email: str, code: str) -> dict[str, object]:
    subject = f"{code} — İngilizce Çalışma Giriş Kodunuz"
    html_content = mail_shell(
        "Giriş Doğrulama Kodu",
        '<p style="margin:0 0 12px;font-size:15px;line-height:1.55;">Giriş yapmak için aşağıdaki 6 haneli kodu kullanın:</p>'
        f'<p style="margin:0 0 18px;font-family:monospace;font-size:28px;font-weight:700;letter-spacing:0.22em;color:#003644;background:#f3f3f5;border:1px solid #c0c8cb;border-radius:8px;padding:14px 18px;text-align:center;">{html.escape(code)}</p>'
        '<p style="margin:0;font-size:12px;color:#516168;">Kod 10 dakika geçerlidir ve tek kullanımlıktır.</p>',
    )
    text_content = f"Giriş kodunuz: {code}\nBu kod 10 dakika geçerlidir ve tek kullanımlıktır."
    return send_mail(user_email, subject, html_content, text_content)


def standalone_page(title: str, heading: str, body_html: str) -> str:
    return (
        '<!doctype html><html lang="tr"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width, initial-scale=1">'
        f"<title>{html.escape(title)} — İngilizce Çalışma</title>"
        '<meta name="robots" content="noindex"><link rel="stylesheet" href="/style.css">'
        '</head><body><main class="login-shell"><section class="login-card">'
        '<div class="login-head"><span class="rail-brand">İngilizce <em>Çalışma</em></span>'
        f'<h1 class="login-title">{html.escape(heading)}</h1></div>'
        f"{body_html}</section></main></body></html>"
    )


class AuthHandler(http.server.BaseHTTPRequestHandler):
    def log_message(self, fmt: str, *args: object) -> None:
        print(f"{self.address_string()} - {fmt % args}", flush=True)

    def _origin(self) -> str:
        return f"http://{self.headers.get('Host') or f'{HOST}:{PORT}'}"

    def _session_cookie_val(self) -> str | None:
        raw = self.headers.get("Cookie", "")
        if not raw:
            return None
        jar = http.cookies.SimpleCookie()
        try:
            jar.load(raw)
        except http.cookies.CookieError:
            return None
        morsel = jar.get(SESSION_COOKIE)
        return urllib.parse.unquote(morsel.value) if morsel else None

    def _get_session_user(self) -> dict[str, str] | None:
        raw_token = self._session_cookie_val()
        if not raw_token:
            return None
        h = sha256_hex(f"sess:{raw_token}:{ENV['SESSION_SECRET']}")
        ts = int(time.time())
        with DB_LOCK:
            conn = get_db()
            try:
                row = conn.execute(
                    """SELECT u.email, u.name, u.role, u.status
                       FROM sessions s JOIN users u ON u.email = s.email
                       WHERE s.session_hash = ? AND s.expires_at > ?""",
                    (h, ts),
                ).fetchone()
            finally:
                conn.close()
        if not row or row["status"] != "approved":
            return None
        return {"email": row["email"], "name": row["name"], "role": row["role"]}

    def _send_json(self, data: dict[str, object], status: int = 200, cookie: str | None = None) -> None:
        raw = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        if cookie is not None:
            self.send_header("Set-Cookie", cookie)
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def _send_html(self, body: str, status: int = 200) -> None:
        raw = body.encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Frame-Options", "DENY")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def _redirect(self, location: str) -> None:
        self.send_response(302)
        self.send_header("Location", location)
        self.send_header("Cache-Control", "no-store")
        self.end_headers()

    def _read_body(self) -> tuple[str, bytes]:
        length = int(self.headers.get("Content-Length") or "0")
        ct = self.headers.get("Content-Type") or ""
        return ct, (self.rfile.read(length) if length > 0 else b"")

    def _read_json(self) -> dict[str, object]:
        _, raw = self._read_body()
        if not raw:
            return {}
        try:
            obj = json.loads(raw.decode("utf-8"))
            return obj if isinstance(obj, dict) else {}
        except Exception:
            return {}

    def _serve_static(self, rel_path: str) -> None:
        clean = rel_path.lstrip("/") or "index.html"
        target = (PUBLIC_DIR / clean).resolve()
        if not str(target).startswith(str(PUBLIC_DIR.resolve())) or not target.is_file():
            self.send_response(404)
            self.end_headers()
            return
        ctype, _ = mimetypes.guess_type(str(target))
        if not ctype:
            ctype = "application/octet-stream"
        if target.suffix == ".js":
            ctype = "application/javascript; charset=utf-8"
        elif target.suffix == ".css":
            ctype = "text/css; charset=utf-8"
        elif target.suffix == ".html":
            ctype = "text/html; charset=utf-8"
        data = target.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", ctype)
        self.send_header("Cache-Control", "no-store" if target.suffix in (".html", ".js", ".css") else "public, max-age=3600")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def _list_users(self) -> list[dict[str, object]]:
        with DB_LOCK:
            conn = get_db()
            try:
                rows = conn.execute(
                    """SELECT email, name, status, role, created_at, approved_at, last_login_at
                       FROM users
                       ORDER BY CASE status WHEN 'pending' THEN 0 WHEN 'approved' THEN 1 ELSE 2 END, created_at DESC"""
                ).fetchall()
            finally:
                conn.close()
        return [dict(r) for r in rows]

    def do_GET(self) -> None:
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path

        if path == "/api/auth/me":
            user = self._get_session_user()
            if not user:
                self._send_json({"authenticated": False})
            else:
                self._send_json({"authenticated": True, "user": user})
            return

        if path == "/api/auth/decide":
            qs = urllib.parse.parse_qs(parsed.query)
            raw_token = (qs.get("token") or [""])[0]
            self._handle_decide_get(raw_token)
            return

        if path == "/api/auth/admin":
            user = self._get_session_user()
            if not user:
                self._send_json({"error": "Oturum gerekli."}, 401)
                return
            if user["role"] != "admin":
                self._send_json({"error": "Yönetici yetkisi gerekli."}, 403)
                return
            self._send_json({"users": self._list_users()})
            return

        if path == "/style.css" or path == "/favicon.ico" or path.startswith("/font/"):
            self._serve_static(path)
            return

        user = self._get_session_user()
        if path == "/login.html":
            if user:
                self._redirect("/")
                return
            self._serve_static(path)
            return

        if path.startswith("/data/") or path == "/app.js":
            if not user:
                self._send_json({"error": "Oturum gerekli."}, 401)
                return
            self._serve_static(path)
            return

        if path == "/" or path == "/index.html" or path.endswith(".html"):
            if not user:
                self._redirect("/login.html")
                return
            self._serve_static("index.html" if path == "/" else path)
            return

        self._serve_static(path)

    def do_POST(self) -> None:
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path

        if path == "/api/auth/request":
            self._handle_request_post()
            return
        if path == "/api/auth/verify":
            self._handle_verify_post()
            return
        if path == "/api/auth/decide":
            self._handle_decide_post()
            return
        if path == "/api/auth/logout":
            self._handle_logout_post()
            return
        if path == "/api/auth/admin":
            self._handle_admin_post()
            return

        self._send_json({"error": "Bulunamadı."}, 404)

    def _handle_request_post(self) -> None:
        try:
            body = self._read_json()
            email = normalize_email(body.get("email"))
            name = clean_name(body.get("name"))
            if not email:
                self._send_json({"error": "Lütfen geçerli bir e-posta adresi girin."}, 400)
                return

            ts = int(time.time())
            secret = ENV["SESSION_SECRET"]
            origin = self._origin()

            with DB_LOCK:
                conn = get_db()
                try:
                    existing = conn.execute(
                        "SELECT email, name, status, role FROM users WHERE email = ?", (email,)
                    ).fetchone()

                    if not existing:
                        conn.execute(
                            "INSERT INTO users (email, name, status, role, created_at) VALUES (?, ?, 'pending', 'user', ?)",
                            (email, name, ts),
                        )
                        decide_token = secrets.token_hex(24)
                        tok_hash = sha256_hex(f"decide:{decide_token}:{secret}")
                        conn.execute(
                            "INSERT INTO auth_tokens (token_hash, email, kind, attempts, created_at, expires_at) VALUES (?, ?, 'decide', 0, ?, ?)",
                            (tok_hash, email, ts, ts + DECIDE_TTL_SEC),
                        )
                        conn.commit()
                        mail_res = send_access_request_mail(origin, email, name, decide_token)
                        self._send_json({"status": "pending", "created": True, "devMode": bool(mail_res.get("devMode"))})
                        return

                    if existing["status"] == "pending":
                        if name and not existing["name"]:
                            conn.execute("UPDATE users SET name = ? WHERE email = ?", (name, email))
                        recent = conn.execute(
                            "SELECT created_at FROM auth_tokens WHERE email = ? AND kind = 'decide' AND used_at IS NULL ORDER BY created_at DESC LIMIT 1",
                            (email,),
                        ).fetchone()
                        if not recent or ts - recent["created_at"] >= 600:
                            decide_token = secrets.token_hex(24)
                            tok_hash = sha256_hex(f"decide:{decide_token}:{secret}")
                            conn.execute(
                                "INSERT INTO auth_tokens (token_hash, email, kind, attempts, created_at, expires_at) VALUES (?, ?, 'decide', 0, ?, ?)",
                                (tok_hash, email, ts, ts + DECIDE_TTL_SEC),
                            )
                            conn.commit()
                            send_access_request_mail(origin, email, name or existing["name"], decide_token)
                        else:
                            conn.commit()
                        self._send_json({"status": "pending", "created": False})
                        return

                    if existing["status"] == "revoked":
                        self._send_json(
                            {"status": "revoked", "error": "Bu e-posta adresinin erişimi reddedildi veya iptal edildi."},
                            403,
                        )
                        return

                    recent_otp = conn.execute(
                        "SELECT created_at FROM auth_tokens WHERE email = ? AND kind = 'otp' ORDER BY created_at DESC LIMIT 1",
                        (email,),
                    ).fetchone()
                    if recent_otp and ts - recent_otp["created_at"] < 45:
                        self._send_json({"error": "Lütfen yeni kod istemeden önce birkaç saniye bekleyin."}, 429)
                        return

                    conn.execute(
                        "UPDATE auth_tokens SET used_at = ? WHERE email = ? AND kind = 'otp' AND used_at IS NULL",
                        (ts, email),
                    )
                    code = f"{secrets.randbelow(1000000):06d}"
                    otp_hash = sha256_hex(f"otp:{email}:{code}:{secret}")
                    conn.execute(
                        "INSERT INTO auth_tokens (token_hash, email, kind, attempts, created_at, expires_at) VALUES (?, ?, 'otp', 0, ?, ?)",
                        (otp_hash, email, ts, ts + OTP_TTL_SEC),
                    )
                    conn.commit()
                finally:
                    conn.close()

            mail_res = send_otp_mail(email, code)
            self._send_json({"status": "otp_sent", "devMode": bool(mail_res.get("devMode"))})
        except Exception as e:
            self._send_json({"error": str(e)}, 500)

    def _handle_verify_post(self) -> None:
        try:
            body = self._read_json()
            email = normalize_email(body.get("email"))
            code = re.sub(r"\D", "", str(body.get("code") or ""))
            if not email or len(code) != 6:
                self._send_json({"error": "Geçerli e-posta ve 6 haneli doğrulama kodu girin."}, 400)
                return

            ts = int(time.time())
            secret = ENV["SESSION_SECRET"]

            with DB_LOCK:
                conn = get_db()
                try:
                    user = conn.execute(
                        "SELECT email, name, status, role FROM users WHERE email = ?", (email,)
                    ).fetchone()
                    if not user or user["status"] != "approved":
                        self._send_json({"error": "Bu e-posta adresinin onaylı erişimi yok."}, 403)
                        return

                    tok = conn.execute(
                        """SELECT token_hash, attempts, expires_at
                           FROM auth_tokens
                           WHERE email = ? AND kind = 'otp' AND used_at IS NULL
                           ORDER BY created_at DESC LIMIT 1""",
                        (email,),
                    ).fetchone()
                    if not tok or tok["expires_at"] <= ts:
                        self._send_json({"error": "Kodun süresi dolmuş. Lütfen yeni kod isteyin."}, 401)
                        return
                    if tok["attempts"] >= 5:
                        conn.execute("UPDATE auth_tokens SET used_at = ? WHERE token_hash = ?", (ts, tok["token_hash"]))
                        conn.commit()
                        self._send_json({"error": "Çok fazla hatalı deneme yapıldı. Yeni kod isteyin."}, 429)
                        return

                    expected = sha256_hex(f"otp:{email}:{code}:{secret}")
                    if expected != tok["token_hash"]:
                        conn.execute("UPDATE auth_tokens SET attempts = attempts + 1 WHERE token_hash = ?", (tok["token_hash"],))
                        conn.commit()
                        self._send_json({"error": "Doğrulama kodu hatalı."}, 401)
                        return

                    conn.execute("UPDATE auth_tokens SET used_at = ? WHERE token_hash = ?", (ts, tok["token_hash"]))
                    conn.execute("UPDATE users SET last_login_at = ? WHERE email = ?", (ts, email))
                    raw_sess = secrets.token_hex(32)
                    sess_hash = sha256_hex(f"sess:{raw_sess}:{secret}")
                    conn.execute(
                        "INSERT INTO sessions (session_hash, email, created_at, expires_at) VALUES (?, ?, ?, ?)",
                        (sess_hash, email, ts, ts + SESSION_TTL_SEC),
                    )
                    conn.commit()
                finally:
                    conn.close()

            cookie = f"{SESSION_COOKIE}={urllib.parse.quote(raw_sess)}; Path=/; HttpOnly; SameSite=Lax; Max-Age={SESSION_TTL_SEC}"
            self._send_json(
                {"ok": True, "user": {"email": user["email"], "name": user["name"], "role": user["role"]}},
                200,
                cookie=cookie,
            )
        except Exception as e:
            self._send_json({"error": str(e)}, 500)

    def _lookup_decide(self, raw_token: str) -> sqlite3.Row | None:
        if not raw_token or len(raw_token) < 16:
            return None
        h = sha256_hex(f"decide:{raw_token}:{ENV['SESSION_SECRET']}")
        with DB_LOCK:
            conn = get_db()
            try:
                return conn.execute(
                    """SELECT t.token_hash, t.email, t.expires_at, t.used_at, u.name, u.status
                       FROM auth_tokens t JOIN users u ON u.email = t.email
                       WHERE t.token_hash = ? AND t.kind = 'decide'""",
                    (h,),
                ).fetchone()
            finally:
                conn.close()

    def _handle_decide_get(self, raw_token: str) -> None:
        row = self._lookup_decide(raw_token)
        if not row or row["used_at"] or row["expires_at"] <= int(time.time()):
            self._send_html(
                standalone_page(
                    "Bağlantı Geçersiz",
                    "Bu bağlantı geçersiz veya süresi dolmuş",
                    '<p class="login-sub">İstek zaten sonuçlanmış olabilir. Güncel listeyi sitedeki <strong>Erişim Yönetimi</strong> bölümünden kontrol edebilirsin.</p>'
                    '<a class="home-action-btn is-primary" style="text-decoration:none" href="/">Siteye Dön</a>',
                ),
                400,
            )
            return
        who = f"{row['name']} ({row['email']})" if row["name"] else row["email"]
        self._send_html(
            standalone_page(
                "Erişim Onayı",
                "Erişim İsteğini Yanıtla",
                f'<p class="login-sub"><strong>{html.escape(who)}</strong> İngilizce Çalışma sitesine erişim istiyor.</p>'
                '<form method="post" action="/api/auth/decide" class="decide-actions">'
                f'<input type="hidden" name="token" value="{html.escape(raw_token)}">'
                '<button type="submit" name="action" value="approve" class="btn-primary">Erişimi Onayla</button>'
                '<button type="submit" name="action" value="revoke" class="btn-secondary">Reddet</button>'
                "</form>",
            )
        )

    def _handle_decide_post(self) -> None:
        try:
            ct, raw = self._read_body()
            if "application/json" in ct:
                obj = json.loads(raw.decode("utf-8") or "{}")
                raw_token = str(obj.get("token") or "")
                action = str(obj.get("action") or "")
            else:
                form = urllib.parse.parse_qs(raw.decode("utf-8"))
                raw_token = (form.get("token") or [""])[0]
                action = (form.get("action") or [""])[0]

            if action not in ("approve", "revoke"):
                self._send_html(
                    standalone_page("Geçersiz İşlem", "Geçersiz işlem", '<p class="login-sub">Onayla veya Reddet seçin.</p>'),
                    400,
                )
                return

            row = self._lookup_decide(raw_token)
            ts = int(time.time())
            if not row or row["used_at"] or row["expires_at"] <= ts:
                self._send_html(
                    standalone_page(
                        "Bağlantı Geçersiz",
                        "Bağlantı kullanılmış veya süresi dolmuş",
                        '<a class="home-action-btn is-primary" style="text-decoration:none" href="/">Siteye Dön</a>',
                    ),
                    400,
                )
                return

            next_status = "approved" if action == "approve" else "revoked"
            with DB_LOCK:
                conn = get_db()
                try:
                    conn.execute("UPDATE auth_tokens SET used_at = ? WHERE token_hash = ?", (ts, row["token_hash"]))
                    if next_status == "approved":
                        conn.execute("UPDATE users SET status = 'approved', approved_at = ? WHERE email = ?", (ts, row["email"]))
                    else:
                        conn.execute("UPDATE users SET status = 'revoked' WHERE email = ?", (row["email"],))
                        conn.execute("DELETE FROM sessions WHERE email = ?", (row["email"],))
                    conn.commit()
                finally:
                    conn.close()

            if next_status == "approved":
                send_approved_notice_mail(self._origin(), row["email"])
                label = "Onaylandı"
                desc = f"{row['email']} artık e-posta doğrulama koduyla giriş yapabilir. Bilgilendirme e-postası gönderildi."
            else:
                label = "Reddedildi"
                desc = f"{row['email']} adresinin erişim isteği reddedildi."

            self._send_html(
                standalone_page(
                    f"İstek {label}",
                    f"Erişim {label}",
                    f'<p class="login-sub">{html.escape(desc)}</p>'
                    '<a class="home-action-btn is-primary" style="text-decoration:none" href="/">Siteye Git</a>',
                )
            )
        except Exception as e:
            self._send_html(standalone_page("Hata", "Karar kaydedilemedi", f'<p class="login-sub">{html.escape(str(e))}</p>'), 500)

    def _handle_logout_post(self) -> None:
        raw_token = self._session_cookie_val()
        if raw_token:
            h = sha256_hex(f"sess:{raw_token}:{ENV['SESSION_SECRET']}")
            with DB_LOCK:
                conn = get_db()
                try:
                    conn.execute("DELETE FROM sessions WHERE session_hash = ?", (h,))
                    conn.commit()
                finally:
                    conn.close()
        cookie = f"{SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0"
        self._send_json({"ok": True}, 200, cookie=cookie)

    def _handle_admin_post(self) -> None:
        user = self._get_session_user()
        if not user:
            self._send_json({"error": "Oturum gerekli."}, 401)
            return
        if user["role"] != "admin":
            self._send_json({"error": "Yönetici yetkisi gerekli."}, 403)
            return

        body = self._read_json()
        action = str(body.get("action") or "")
        email = normalize_email(body.get("email"))
        name = clean_name(body.get("name"))
        if not email or action not in ("approve", "revoke", "add"):
            self._send_json({"error": "Geçersiz işlem veya e-posta."}, 400)
            return
        if action == "revoke" and email == ENV["ADMIN_EMAIL"].strip().lower():
            self._send_json({"error": "Yönetici hesabı iptal edilemez."}, 400)
            return

        ts = int(time.time())
        with DB_LOCK:
            conn = get_db()
            try:
                if action == "approve":
                    conn.execute("UPDATE users SET status = 'approved', approved_at = ? WHERE email = ?", (ts, email))
                elif action == "add":
                    conn.execute(
                        """INSERT INTO users (email, name, status, role, created_at, approved_at)
                           VALUES (?, ?, 'approved', 'user', ?, ?)
                           ON CONFLICT(email) DO UPDATE SET status='approved', approved_at=excluded.approved_at""",
                        (email, name, ts, ts),
                    )
                else:
                    conn.execute("UPDATE users SET status = 'revoked' WHERE email = ?", (email,))
                    conn.execute("DELETE FROM sessions WHERE email = ?", (email,))
                conn.commit()
            finally:
                conn.close()

        if action in ("approve", "add"):
            try:
                send_approved_notice_mail(self._origin(), email)
            except Exception:
                pass

        self._send_json({"ok": True, "users": self._list_users()})


def main() -> None:
    init_db()
    server = http.server.ThreadingHTTPServer((HOST, PORT), AuthHandler)
    mode = "GMAIL WEBHOOK CANLI" if ENV.get("MAIL_WEBHOOK_URL") else "DEV OUTBOX (MAIL_WEBHOOK_URL boş)"
    print(f"Serving {PUBLIC_DIR} on http://{HOST}:{PORT}/ | Admin: {ENV['ADMIN_EMAIL']} | Mail: {mode}", flush=True)
    server.serve_forever()


if __name__ == "__main__":
    main()
