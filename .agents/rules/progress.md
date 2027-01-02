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
- Anti-Card Editoryal Tuval (`style.css?v=31`, `app.js?v=28`), gölge/degrade yok.
- Veri üreticileri: `scripts/parse_*.py`.

## Şu an: Giriş sistemi kaldırıldı, GitHub Pages statik yayınına geçiliyor
- [x] `functions/`, `migrations/`, `public/login.html`, `scripts/dev_server.py`, `scripts/google_apps_script_mailer.gs`, `wrangler.toml`, `.dev.vars.example` kaldırıldı.
- [x] `public/index.html`, `public/app.js`, `public/style.css` içinden tüm auth/login/admin kodları temizlendi (`style.css?v=31`, `app.js?v=28`).
- [x] `public/.nojekyll` ve `.github/workflows/pages.yml` (`path: public`) eklendi.
- [ ] `AtaCode03/ingilizce-calisma` (`main`) dalına temiz push + GitHub Pages etkinleştirme ve canlı kontrol.

### Bilinenler
- GitHub Free planında private depoda GitHub Pages kısıtlı olabilir; kullanıcı onayı olmadan depo `public` yapılmaz.
- Tarayıcı ajanı kota sınırında olabilir; doğrulama için Edge headless kullan.
