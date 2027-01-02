---
trigger: glob
globs: public/**/*
description: Arayüz kuralları. Görünüm ve anlaşılırlık DESIGN.md'de, teknik kurallar burada.
---

# Önyüz Kuralları (`public/**/*`)

Önce kökteki `DESIGN.md` dosyasını oku. Renk, yazı, hareket ve anlaşılırlık kuralları oradadır ve bağlayıcıdır.

## Ekranlar

Adresler `#sayfa/parametre` biçimindedir; her ekran `App.pages` içinde bir kayıttır: `{ nav, needs, focus, fixed, render }`.

- `needs`: açılmadan önce yüklenecek veri dosyaları. `focus`: menüyü gizler. `fixed`: ekran boyuna sabitlenir, yalnız `.stage` kayar.
- `bugun`, `ders`, `yds` (`/harita`, `/ara`), `temel` (`/ara`), `unite/<kitap>/<no>`, `phrasal` (`/liste`, `/edatlar`, `/sorular`), `konular`, `konu/<no>`, `okuma`, `metin/<no>`, `denemeler`, `deneme/<no>`, `liste`, `kart`, `tumu`.
- Çalışma ekranları `App.screen()` ve `App.dock()` ile kurulur: üstte ilerleme, görev cümlesi, sahne, altta düğme. Yeni ekran bu düzenin dışına çıkmaz.
- Ekran değişimi yalnız `App.go()` ya da `App.refresh()` ile yapılır. Gözlemci, zamanlayıcı gibi şeyler `App.onLeave()` ile temizlenir.

## Ders

- Adımlar: `intro` (kart), `link` (ağ), `pick` (anlamını seç), `gap` (cümlede boşluk) ya da `find` (İngilizcesini seç), `write` (harflerle yaz). Örnek cümlesi, yakını ya da uygun yazımı olmayan kelimede ilgili adım atlanır.
- Tekrar aralıkları 1, 3, 7, 16, 35 gün. Yanlış bilinen kelime başa döner. Kullanıcıya kutu ya da aralık terimi gösterilmez.

## Tuzaklar

- Metne giren her veri `esc()` ya da `words()` içinden geçer.
- Tarayıcı `alert`/`confirm` kullanılmaz; `App.notice()` ve `App.ask()` vardır.
- Kelime ve seçili metin çevirisi uygulama içi balonda açılır (`translate.googleapis.com`, yedek `api.mymemory.translated.net`).
- Cevap anahtarları (`metin/bölüm/soru`, `g/<konu>/<soru>`, `pv/<soru>`) değiştirilmez; eski cevaplar bunlarla bulunur.
- Değişiklikten sonra 1440, 820, 390 ve 360 px genişlikte, iki temada, `http://127.0.0.1:4174/` üzerinde 0 konsol hatasıyla doğrula.
