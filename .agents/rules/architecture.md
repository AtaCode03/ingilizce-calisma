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
├── .github/workflows/
│   └── pages.yml               # GitHub Pages statik dağıtım iş akışı (`path: public`)
├── public/                     # Derleme gerektirmeyen statik web uygulaması
│   ├── .nojekyll               # GitHub Pages Jekyll devre dışı bırakma dosyası
│   ├── index.html              # Ana kabuk ve ?v=N önbellek sürümlemeli script/css yükleyici
│   ├── style.css               # Google Stitch Alaska Reader token + Anti-Card editoryal tuval
│   ├── app.js                  # 6 modlu uygulama mantığı (Genel Bakış / Okuma / Konu Anlatımı / Phrasal Verbs / Kelimeler / YDS Denemeleri)
│   ├── data/
│   │   ├── book.js             # window.BOOK — Reader at Work okuma parçaları ve soruları
│   │   ├── grammar.js          # window.GRAMMAR — 102 sıralı konu anlatımı (408 soru)
│   │   ├── phrasal_verbs.js    # window.PHRASAL_VERBS — ayrı üst başlık (224 fiil, 12 soru)
│   │   ├── vocab.js            # window.VOCAB — 100 ünite × 15 kelime = 1.500 kelime
│   │   └── yds.js              # window.YDS — 8 gerçek ÖSYM sınavı (8×80 = 640 soru, 56 parça)
│   └── font/                   # Yerel inter / lora .woff2 yedek yazı tipleri
├── scripts/
│   ├── parse_book.py           # PyMuPDF (fitz) tabanlı OCR Reader at Work PDF ayrıştırıcısı
│   ├── parse_vocab.py          # PyMuPDF (fitz) tabanlı 1.500 kelime PDF ayrıştırıcısı
│   ├── parse_yds_pdfs.py       # ÖSYM YDS PDF ayrıştırıcısı (metin katmanlı PDF'ler + yds_extracted JSON birleştirme)
│   └── yds_extracted/          # Görsel (taranmış) 2022–2023 YDS PDF'lerinin doğrulanmış JSON aktarımı (cevaplar PDF metninden)
├── .gitignore                  # *.pdf, .dev.vars, .wrangler/
└── README.md
```

## 3. Temel Mimari İlkeler

- **Sıfır derleme (no-build) ve CORS güvenli veri:** Harici bundler, paket yöneticisi veya framework ekleme. GitHub Pages ve yerel sunucuda sorun çıkmaması için tüm veriler `<script>` ile yüklenen `window.*` nesnelerinde tutulur.
- **Kalıcı kayıt (`localStorage`):** Kullanıcı ilerlemesi, cevaplar, kenar notları, yer imleri ve kelimeler `raw-book-v2` anahtarında saklanır; geriye dönük taşıma uyumluluğu korunur.
- **Önbellek sürümleme:** `public/style.css`, `public/app.js` veya `public/data/*.js` değiştirildiğinde `public/index.html` içindeki ilgili `?v=N` parametresi artırılır.
- **Yerel önizleme:** Uygulama düz statik sunucuyla `http://127.0.0.1:4174/` adresinde sunulur (`python -m http.server 4174 --bind 127.0.0.1 --directory public`).
- **Yayınlama (GitHub Pages):** Giriş/mail sistemi ve Cloudflare bağımlılığı kaldırılmıştır. Yayın `.github/workflows/pages.yml` ile `public/` klasöründen doğrudan GitHub Pages'e yapılır.
- **GitHub sınırı:** Kullanıcı açıkça istemedikçe `AtaCode03/ingilizce-calisma` deposuna push yapılmaz veya görünürlüğü (`private`/`public`) değiştirilmez.
