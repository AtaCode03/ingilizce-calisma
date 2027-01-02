/**
 * İngilizce Çalışma — Ücretsiz Gmail Gönderici (Google Apps Script Web App)
 *
 * Kurulum (1 dakika, kredi kartı / özel domain gerekmez):
 * 1) https://script.google.com adresinde arstkan@gmail.com hesabıyla "Yeni proje" aç.
 * 2) Bu dosyadaki tüm kodu yapıştır.
 * 3) Sol menü: Proje Ayarları → Komut Dosyası Özellikleri → Özellik ekle:
 *      Ad:    MAIL_WEBHOOK_SECRET
 *      Değer: .dev.vars dosyasındaki MAIL_WEBHOOK_SECRET değeri
 *    (veya aşağıdaki FALLBACK_SECRET sabitine doğrudan yapıştırabilirsin)
 * 4) Sağ üst: Dağıt → Yeni dağıtım → Tür: "Web uygulaması"
 *      Şu olarak çalıştır: Ben (arstkan@gmail.com)
 *      Erişimi olan:      Herkes
 *    İlk izin onayını ver ve çıkan /exec URL'sini .dev.vars içindeki MAIL_WEBHOOK_URL'e yaz.
 */

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const props = PropertiesService.getScriptProperties();
    const expected = (props.getProperty("MAIL_WEBHOOK_SECRET") || "").trim();
    const data = JSON.parse((e && e.postData && e.postData.contents) || "{}");

    if (!expected || !data.secret || String(data.secret) !== expected) {
      return jsonOut({ ok: false, error: "unauthorized" });
    }

    const to = String(data.to || "").trim();
    const subject = String(data.subject || "").trim();
    if (!to || !subject) {
      return jsonOut({ ok: false, error: "missing_fields" });
    }

    MailApp.sendEmail({
      to: to,
      subject: subject,
      body: String(data.textBody || ""),
      htmlBody: String(data.htmlBody || ""),
      name: String(data.senderName || "İngilizce Çalışma"),
    });

    return jsonOut({ ok: true });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}
