# Reader at Work — Çalışma Uygulaması

Derleme gerektirmeyen, tek sütunlu editoryal okuma ve soru-cevap çalışma uygulaması (HTML / CSS / JS).
Tasarım: Google Stitch **Modern Soru-Cevap Arayüzü** (`Alaska Reader` / *One Woman's Race Across Alaska* ekranı) baz alınarak uyarlanmıştır.

## Dosya Yapısı

- `public/`: site (`index.html`, `style.css`, `app.js`, `data/book.js`, `font/`)
- `src/worker.js`, `wrangler.jsonc`: tek kullanıcılı giriş (Cloudflare Worker)
- `scripts/parse_book.py`: PDF'ten `public/data/book.js` üretir

## Yayın (Cloudflare)

Depo **private** kalmalı, GitHub Pages kapalı olmalı. Worker ayarlarında `KULLANICI` ve `SIFRE`
adlı iki Secret tanımlanır. Çıkış için site adresinin sonuna `/cikis` yazılır.
Bilgisayarda hostingsiz kullanım: `public/index.html` dosyasına çift tıkla.
