/* Ücretsiz E-posta Gönderici — Google Apps Script Gmail Webhook (MailApp.sendEmail)
   Kredi kartı / özel domain gerekmez; arstkan@gmail.com üzerinden günlük ~100 ücretsiz e-posta. */

import { adminEmail, escHtml, isLocalRequest } from "./crypto.js";

function mailShell(title, bodyHtml) {
  return `<!doctype html><html lang="tr"><body style="margin:0;padding:24px;background:#f9f9fa;font-family:Arial,sans-serif;color:#1a1c1d;">
  <div style="max-width:520px;margin:0 auto;background:#ffffff;border:1px solid #c0c8cb;border-radius:12px;padding:28px;">
    <p style="margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:0.06em;color:#516168;text-transform:uppercase;">İngilizce Çalışma</p>
    <h1 style="margin:0 0 14px;font-size:22px;color:#003644;">${escHtml(title)}</h1>
    ${bodyHtml}
  </div></body></html>`;
}

export async function sendMail(env, request, { to, subject, htmlContent, textContent }) {
  const url = String(env?.MAIL_WEBHOOK_URL || "").trim();
  const secret = String(env?.MAIL_WEBHOOK_SECRET || "").trim();
  const senderName = String(env?.MAIL_SENDER_NAME || "İngilizce Çalışma").trim();

  if (!url) {
    if (isLocalRequest(request)) {
      console.log("[DEV MAIL]", JSON.stringify({ to, subject, textContent }));
      return { ok: true, devMode: true };
    }
    throw new Error("MAIL_WEBHOOK_URL tanımlı değil.");
  }

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    redirect: "follow",
    body: JSON.stringify({
      secret,
      senderName,
      to,
      subject,
      htmlBody: htmlContent,
      textBody: textContent,
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Gmail webhook hatası (${res.status}): ${errText.slice(0, 240)}`);
  }

  const data = await res.json().catch(() => null);
  if (!data || data.ok !== true) {
    throw new Error(`Gmail webhook başarısız: ${data?.error || "geçersiz yanıt"}`);
  }
  return { ok: true, devMode: false };
}

export async function sendAccessRequestMail(env, request, { origin, requesterEmail, requesterName, decideToken }) {
  const to = adminEmail(env);
  const link = `${origin}/api/auth/decide?token=${encodeURIComponent(decideToken)}`;
  const who = requesterName ? `${requesterName} (${requesterEmail})` : requesterEmail;
  const subject = `Erişim İsteği: ${requesterEmail}`;
  const htmlContent = mailShell(
    "Yeni Erişim İsteği",
    `<p style="margin:0 0 16px;font-size:15px;line-height:1.55;"><strong>${escHtml(who)}</strong> İngilizce Çalışma sitesine erişim izni istiyor.</p>
     <p style="margin:0 0 20px;"><a href="${escHtml(link)}" style="display:inline-block;padding:12px 20px;border-radius:8px;background:#003644;color:#ffffff;text-decoration:none;font-weight:700;font-size:14px;">Onayla veya Reddet</a></p>
     <p style="margin:0;font-size:12px;color:#516168;">Bağlantı 72 saat geçerlidir ve tek kullanımlıktır. Güvenlik nedeniyle tıklayınca onay sayfası açılır.</p>`
  );
  const textContent = `${who} İngilizce Çalışma sitesine erişim istiyor.\n\nOnayla / Reddet (72 saat geçerli):\n${link}`;
  return sendMail(env, request, { to, subject, htmlContent, textContent });
}

export async function sendApprovedNoticeMail(env, request, { origin, userEmail }) {
  const link = `${origin}/login.html`;
  const subject = "Erişiminiz Onaylandı — İngilizce Çalışma";
  const htmlContent = mailShell(
    "Erişiminiz Onaylandı",
    `<p style="margin:0 0 16px;font-size:15px;line-height:1.55;"><strong>${escHtml(userEmail)}</strong> adresiniz için erişim izni verildi. Artık giriş ekranından 6 haneli tek kullanımlık kod alarak giriş yapabilirsiniz.</p>
     <p style="margin:0;"><a href="${escHtml(link)}" style="display:inline-block;padding:12px 20px;border-radius:8px;background:#003644;color:#ffffff;text-decoration:none;font-weight:700;font-size:14px;">Giriş Sayfasına Git</a></p>`
  );
  const textContent = `Erişiminiz onaylandı! Giriş sayfası: ${link}`;
  return sendMail(env, request, { to: userEmail, subject, htmlContent, textContent });
}

export async function sendOtpMail(env, request, { userEmail, code }) {
  const subject = `${code} — İngilizce Çalışma Giriş Kodunuz`;
  const htmlContent = mailShell(
    "Giriş Doğrulama Kodu",
    `<p style="margin:0 0 12px;font-size:15px;line-height:1.55;">Giriş yapmak için aşağıdaki 6 haneli kodu kullanın:</p>
     <p style="margin:0 0 18px;font-family:monospace;font-size:28px;font-weight:700;letter-spacing:0.22em;color:#003644;background:#f3f3f5;border:1px solid #c0c8cb;border-radius:8px;padding:14px 18px;text-align:center;">${escHtml(code)}</p>
     <p style="margin:0;font-size:12px;color:#516168;">Kod 10 dakika geçerlidir ve tek kullanımlıktır. Bu isteği siz yapmadıysanız bu e-postayı yok sayabilirsiniz.</p>`
  );
  const textContent = `Giriş kodunuz: ${code}\nBu kod 10 dakika geçerlidir ve tek kullanımlıktır.`;
  return sendMail(env, request, { to: userEmail, subject, htmlContent, textContent });
}
