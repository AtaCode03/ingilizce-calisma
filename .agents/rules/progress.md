---
trigger: always_on
description: Kısa durum/ilerleme günlüğü. Kullanıcı "devam et" dediğinde önce SADECE bu dosyayı oku; uzun sohbeti veya tüm kodu yeniden tarama. Her iş adımı bitince "Şu an" ve "Yapılacaklar" bölümlerini güncelle.
---

# İlerleme Günlüğü (devam etmek için buradan başla)

## Nasıl devam edilir
1. Bu dosyayı oku → `## Şu an` bölümündeki ilk işaretlenmemiş adımdan devam et.
2. Yerel sunucu kapalıysa: `C:\Users\ataka\AppData\Local\Python\pythoncore-3.12-64\python.exe -m http.server 4174 --bind 127.0.0.1 --directory "C:\Users\ataka\Desktop\İngilizce\public"` (arka planda, daemon).
3. Ekran görüntüsü: `python <brain>\scratch\shot.py <etiket>` (Edge headless; çıktı `<brain>\scratch\<etiket>_*.png`). Betik dosyaları PowerShell'de engelli, Python kullan. Mobil için pencere min. 500px; dar görünümü iframe genişliğiyle test et.
4. Bitirince: `.agents/rules/architecture.md` + bu dosyayı güncelle, `?v=N` sürümlerini artır (`index.html`).

## Tamamlananlar (özet)
- Okuma (186 parça), Konu Anlatımı (102 konu), Phrasal Verbs, Kelimeler (100 ünite / 1.500 kelime — yalnızca Zafer Hoca PDF'i), YDS Denemeleri (8 sınav / 640 soru).
- Veri üreticileri: `scripts/parse_*.py`. GitHub'a push YOK (kullanıcı istemedikçe).

## Şu an: E-posta onaylı giriş sistemi (Ücretsiz Gmail Apps Script + Cloudflare Pages/D1) tamamlandı
- [x] `migrations/0001_auth.sql`, `wrangler.toml`, `.dev.vars.example`, yerel `.dev.vars` (gitignore).
- [x] Brevo kaldırıldı; ücretsiz Google Apps Script Gmail webhook (`scripts/google_apps_script_mailer.gs`, ~100 mail/gün ücretsiz, kart/domain yok).
- [x] Cloudflare Pages Functions (`functions/_middleware.js`, `functions/_lib/crypto.js`, `functions/_lib/email.js`, `functions/api/auth/{me,request,verify,decide,logout,admin}.js`).
- [x] Yerel test sunucusu `scripts/dev_server.py` (port `4174`, birebir SQLite şeması, Gmail webhook veya `MAIL_WEBHOOK_URL` boşsa `scratch/dev_mail_outbox.jsonl`).
- [x] `public/login.html`, sol ray hesap/çıkış alanı ve yalnızca yönetici (`arstkan@gmail.com`) için `Erişim Yönetimi` çekmecesi (`style.css?v=29`, `app.js?v=27`).
- [x] Canlı Gmail Apps Script webhook bağlandı ve doğrulandı (`GMAIL WEBHOOK CANLI`, `arstkan@gmail.com` adresine gerçek OTP gitti: `200 {"status":"otp_sent","devMode":false}`).
- [x] **Anti-Card Editoryal Tuval (`style.css?v=30`):** Tüm modlarda gereksiz kutu/kart kenarlıkları ve arka planları kaldırıldı; `--canvas` ve `--hairline` (`1px`) ayırıcılarla düz Stripe/Linear/Notion doküman akışına geçildi. `index.html` ve `login.html` `?v=30` olarak güncellendi.
- [ ] Sıradaki iş: kullanıcının Cloudflare Pages + D1 yayınına geçmek isterse bildirmesi (aynı `MAIL_WEBHOOK_URL` ve `MAIL_WEBHOOK_SECRET` değerleri Pages ortam değişkenlerine eklenecek).

### Bilinenler
- Figma dashboard referansı kullanıcı ekran görüntüsünden (`FastLearning`) uyarlandı; Alaska Reader renk ve tipografi sistemi korundu.
- Tarayıcı ajanı kota sınırında olabilir; doğrulama için Edge headless + `shot.py` kullan.
