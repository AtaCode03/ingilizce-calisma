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
├── DESIGN.md                   # Tasarım ve anlaşılırlık kuralları
├── public/                     # Derleme gerektirmeyen statik web uygulaması
│   ├── .nojekyll               # GitHub Pages Jekyll devre dışı bırakma dosyası
│   ├── index.html              # Boş kabuk ve ?v=N sürümlü css/js
│   ├── style.css               # Renk değişkenleri ve bütün bileşenler
│   ├── core.js                 # Veri yükleme, kayıt, ekran geçişi, kart, boşluk, çeviri balonu (window.App)
│   ├── lesson.js               # Kelime kitapları, ders adımları, aralıklı tekrar
│   ├── map.js                  # Kelime ağı, ana ekran yolu, ünite hattı
│   ├── app.js                  # Ekranlar: Bugün, kelimeler, phrasal, konu, okuma, deneme, liste, ayarlar
│   ├── data/                   # Yalnız ilgili ekran açılınca yüklenir (core.js içindeki DATA, ?v=N orada)
│   │   ├── book.js             # window.BOOK: okuma parçaları ve soruları
│   │   ├── grammar.js          # window.GRAMMAR: 102 konu (408 soru)
│   │   ├── phrasal_verbs.js    # window.PHRASAL_VERBS: 224 fiil, 12 soru
│   │   ├── vocab.js            # window.VOCAB: 100 ünite, 1.500 kelime
│   │   ├── yds.js              # window.YDS: 8 gerçek sınav, 640 soru
│   │   └── yds_vocab.js        # window.YDS_VOCAB: 233 ünite, 3.488 kelime (üretilir, elle düzenlenmez)
│   ├── fonts/                  # Geologica woff2 ve lisansı
│   └── font/                   # Eski inter / lora dosyaları, artık kullanılmıyor
├── scripts/
│   ├── parse_book.py           # PyMuPDF (fitz) tabanlı OCR Reader at Work PDF ayrıştırıcısı
│   ├── parse_vocab.py          # PyMuPDF (fitz) tabanlı 1.500 kelime PDF ayrıştırıcısı
│   ├── parse_yds_vocab.py      # sozluk.pdf -> yds_vocab.js (Poppler pdftohtml, yalnız standart kütüphane)
│   ├── validate_yds_vocab.py   # Kart içeriğinin denetimi
│   ├── yds_vocab_ids.json      # Kalıcı kelime kimlikleri; silinirse kullanıcıların ilerlemesi kayar
│   ├── yds_vocab_content/      # Elle yazılmış kart içeriği (kimliğe göre)
│   ├── parse_yds_pdfs.py       # ÖSYM YDS PDF ayrıştırıcısı (metin katmanlı PDF'ler + yds_extracted JSON birleştirme)
│   └── yds_extracted/          # Görsel (taranmış) 2022–2023 YDS PDF'lerinin doğrulanmış JSON aktarımı (cevaplar PDF metninden)
├── .gitignore                  # *.pdf, .dev.vars, .wrangler/
└── README.md
```

## 3. Temel Mimari İlkeler

- **Sıfır derleme (no-build) ve CORS güvenli veri:** Harici bundler, paket yöneticisi veya framework ekleme. GitHub Pages ve yerel sunucuda sorun çıkmaması için tüm veriler `<script>` ile yüklenen `window.*` nesnelerinde tutulur.
- **Kalıcı kayıt (`localStorage`):** Her şey `raw-book-v2` anahtarında durur; eski alanların anlamı değişmez. `v: 3` ile eklenenler: `vocabSrs` (`{kimlik: [kutu 1-5, günü]}`), `lesson` (yarım ders), `doneDay`, `steps` (konu ve metinde kalınan adım), `seen`, `mapWord`. Dışarıdan gelen kayıt her zaman `cleanState` içinden geçer.
- **Önbellek sürümleme:** css/js değişince `index.html` içindeki, veri dosyası değişince `core.js` içindeki `DATA` satırındaki `?v=N` artırılır.
- **Yerel önizleme:** Uygulama düz statik sunucuyla `http://127.0.0.1:4174/` adresinde sunulur (`python -m http.server 4174 --bind 127.0.0.1 --directory public`).
- **Yayınlama (GitHub Pages):** Giriş/mail sistemi ve Cloudflare bağımlılığı kaldırılmıştır. Yayın `.github/workflows/pages.yml` ile `public/` klasöründen doğrudan GitHub Pages'e yapılır.
- **GitHub sınırı:** Kullanıcı açıkça istemedikçe `AtaCode03/ingilizce-calisma` deposuna push yapılmaz veya görünürlüğü (`private`/`public`) değiştirilmez.
