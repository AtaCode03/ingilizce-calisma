# Reader at Work — Çalışma Uygulaması

Derleme gerektirmeyen, tek sütunlu editoryal okuma ve soru-cevap çalışma uygulaması (HTML / CSS / JS).
Tasarım: Google Stitch **Modern Soru-Cevap Arayüzü** (`Alaska Reader` / *One Woman's Race Across Alaska* ekranı) baz alınarak uyarlanmıştır.

## Dosya Yapısı

- `public/`: site (`index.html`, `style.css`, `app.js`, `font/`). `data/book.js` depoda **yoktur**.
- `src/worker.js`, `wrangler.jsonc`: tek kullanıcılı giriş (Cloudflare Worker)
- `scripts/parse_book.py`: PDF'ten `public/data/book.js` üretir

## Yayın (Cloudflare)

Kitap depoya eklenmez; girişten sonra `/yukle` sayfasından yüklenir. GitHub Pages kapalı kalmalı. Worker ayarlarında `KULLANICI` ve `SIFRE`
adlı iki Secret tanımlanır. Çıkış için site adresinin sonuna `/cikis` yazılır.
Bilgisayarda hostingsiz kullanım: `book.js` dosyasını `public/data/` içine koyup `public/index.html` dosyasına çift tıkla.
