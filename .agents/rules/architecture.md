---
trigger: always_on
description: Proje mimarisi, klasör yapısı, yerel geliştirme sınırları ve mimari değişikliklerde yanıt öncesi zorunlu kontrol kuralı.
---

# Proje Mimarisi ve Çalışma Kuralları

## 1. Mimari Değişikliklerde Zorunlu Kontrol (Yanıt Öncesi)

Projede yeni bir klasör veya modül oluşturduğunda, dosya yerleşimini değiştirdiğinde ya da mimari bir karar aldığında **yanıtını bitirmeden önce** aşağıdaki adımları uygula:

1. `.agents/rules/` altındaki ilgili kural dosyalarını (`architecture.md`, `frontend.md`, `content.md`) oku ve yapılan değişikliğin kurallarla çelişmediğini doğrula.
2. Çelişki varsa değişikliği düzelt ya da kullanıcıya gerekçesini açıkça belirt.
3. Proje ağacı, veri şeması, `localStorage` anahtarı veya yerel sunucu kuralları değiştiyse ilgili kural dosyasını aynı turda güncelle.

## 2. Güncel Klasör Yapısı

```text
İngilizce/
├── .agents/rules/              # Proje kural dosyaları
│   ├── architecture.md         # Mimari ve yanıt öncesi kontrol (always_on)
│   ├── frontend.md             # Arayüz, tema ve bölünmüş ekran (glob: public/**/*)
│   ├── content.md              # Müfredat, pedagoji ve veri şeması (model_decision)
│   └── progress.md             # Kısa durum/ilerleme günlüğü (always_on)
├── functions/                  # Cloudflare Pages Functions (Gmail webhook + D1 oturum API'si)
│   ├── _middleware.js          # /data/*.js ve /app.js için 401, / için /login.html yönlendirmesi
│   ├── _lib/                   # crypto.js (Web Crypto / D1), email.js (Google Apps Script Gmail webhook)
│   └── api/auth/               # me, request, verify, decide, logout, admin
├── migrations/
│   └── 0001_auth.sql           # D1 / SQLite şeması (users, auth_tokens, sessions)
├── public/                     # Derleme gerektirmeyen statik web uygulaması
│   ├── login.html              # E-posta isteği + 6 haneli OTP giriş ekranı
│   ├── index.html              # Ana kabuk ve ?v=N önbellek sürümlemeli script/css yükleyici
│   ├── style.css               # Google Stitch Alaska Reader token & düzen stilleri
│   ├── app.js                  # 6 modlu uygulama mantığı (Genel Bakış / Okuma / Konu Anlatımı / Phrasal Verbs / Kelimeler / YDS Denemeleri)
│   ├── data/
│   │   ├── book.js             # window.BOOK — Reader at Work okuma parçaları ve soruları
│   │   ├── grammar.js          # window.GRAMMAR — 102 sıralı konu anlatımı (408 soru)
│   │   ├── phrasal_verbs.js    # window.PHRASAL_VERBS — ayrı üst başlık (224 fiil, 12 soru)
│   │   ├── vocab.js            # window.VOCAB — 100 ünite × 15 kelime = 1.500 kelime
│   │   └── yds.js              # window.YDS — 8 gerçek ÖSYM sınavı (8×80 = 640 soru, 56 parça)
│   └── font/                   # Yerel inter / lora .woff2 yedek yazı tipleri
├── scripts/
│   ├── dev_server.py           # Yerel auth + statik sunucu (D1 şeması + Gmail webhook / dev outbox)
│   ├── google_apps_script_mailer.gs # Ücretsiz Gmail Web App gönderici (arstkan@gmail.com)
│   ├── parse_book.py           # PyMuPDF (fitz) tabanlı OCR Reader at Work PDF ayrıştırıcısı
│   ├── parse_vocab.py          # PyMuPDF (fitz) tabanlı 1.500 kelime PDF ayrıştırıcısı
│   ├── parse_yds_pdfs.py       # ÖSYM YDS PDF ayrıştırıcısı (metin katmanlı PDF'ler + yds_extracted JSON birleştirme)
│   └── yds_extracted/          # Görsel (taranmış) 2022–2023 YDS PDF'lerinin doğrulanmış JSON aktarımı (cevaplar PDF metninden)
├── .dev.vars.example           # Ortam değişkeni şablonu (gerçek .dev.vars gitignore'dadır)
├── wrangler.toml               # Cloudflare Pages + D1 yapılandırması
├── .gitignore                  # *.pdf, .dev.vars, .wrangler/
└── README.md
```

## 3. Temel Mimari İlkeler

- **Sıfır derleme (no-build) ve CORS güvenli veri:** Harici bundler, paket yöneticisi veya framework ekleme. GitHub Pages ve yerel sunucuda sorun çıkmaması için tüm veriler `<script>` ile yüklenen `window.*` nesnelerinde tutulur.
- **Kalıcı kayıt (`localStorage`):** Kullanıcı ilerlemesi, cevaplar, kenar notları, yer imleri ve kelimeler `raw-book-v2` anahtarında saklanır; geriye dönük taşıma uyumluluğu korunur.
- **Önbellek sürümleme:** `public/style.css`, `public/app.js` veya `public/data/*.js` değiştirildiğinde `public/index.html` içindeki ilgili `?v=N` parametresi artırılır.
- **Yerel önizleme:** Uygulama `scripts/dev_server.py` ile `http://127.0.0.1:4174/` adresinde sunulur (D1 şemalı yerel SQLite + `/api/auth/*` + Gmail webhook / dev outbox); eski `4173` portu kullanılmaz.
- **Kimlik doğrulama:** E-posta isteği → `arstkan@gmail.com` onay linki (`/api/auth/decide`, GET güvenli onay sayfası, POST karar) → 6 haneli tek kullanımlık OTP → 30 günlük `HttpOnly; SameSite=Lax` oturum çerezi. Ücretsiz e-posta gönderimi `scripts/google_apps_script_mailer.gs` (`MAIL_WEBHOOK_URL` + `MAIL_WEBHOOK_SECRET`) üzerinden yapılır; URL boşsa yerelde mailler `dev_mail_outbox.jsonl` dosyasına yazılır.
- **GitHub sınırı:** Kullanıcı açıkça istemedikçe `AtaCode03/ingilizce-calisma` deposuna push yapılmaz (özellikle `public/data/book.js` izinsiz yayımlanmaz).
