# Reader at Work — Çalışma Uygulaması

Derleme gerektirmeyen, tek sütunlu editoryal okuma ve soru-cevap çalışma uygulaması (HTML / CSS / JS).
Tasarım: Google Stitch **Modern Soru-Cevap Arayüzü** (`Alaska Reader` / *One Woman's Race Across Alaska* ekranı) baz alınarak uyarlanmıştır.

## Dosya Yapısı

- `index.html`, `style.css`, `app.js`: Tek sütunlu okuma arayüzü, tıklanabilir kelimeler, kelime kartları, olay sıralaması / şıklı / T-F / açık uçlu sorular, kenar notları, eksik analizi ve JSON yedekleme.
- `data/book.js`: PyMuPDF (`fitz`) ile ayrıştırılmış metinler, paragraflar, sorular ve cevap anahtarı (`window.BOOK`).
- `scripts/parse_book.py`: OCR'lı Reader at Work I PDF dosyasını kapak/önsöz/içindekiler kısımlarını atlayarak paragraf paragraf `data/book.js` formatına dönüştüren Python betiği.
- `font/`: Çevrimdışı çalışma için yerel Inter ve Lora yazı tipleri (SIL OFL).
