---
trigger: always_on
description: Kısa durum/ilerleme günlüğü. Kullanıcı "devam et" dediğinde önce SADECE bu dosyayı oku; uzun sohbeti veya tüm kodu yeniden tarama. Her iş adımı bitince "Şu an" ve "Yapılacaklar" bölümlerini güncelle.
---

# İlerleme Günlüğü

## Nasıl devam edilir
1. `## Yapılacaklar` bölümündeki ilk işaretsiz adımdan başla.
2. Yerel sunucu: `python -m http.server 4174 --bind 127.0.0.1 --directory public`.
3. Bitirince ilgili kural dosyasını ve bu günlüğü güncelle, `?v=N` sürümlerini artır.

## Şu an
- Arayüz baştan yazıldı: adım adım dersler, kelime ağı, ünite hattı, tek görevli ekranlar. Kurallar `DESIGN.md` içinde.
- YDS Kelimeleri eklendi: 3.488 kelime, 233 ünite. Sınavlarda 3 ve daha çok geçen kelimelerin kartları elle yazıldı.
- Kayıt biçimi `v: 3`; eski ilerleme ve yedekler yüklenir.

## Yapılacaklar
- [ ] Depo sahibi Settings > Pages > Source: GitHub Actions ayarını açsın; sonra yayın iş akışı yeniden çalıştırılsın.
- [ ] Siteyi hiç görmemiş biriyle deneme: derse başla, bir kelimeyi bitir, yanlışını düzelt, yarıda bırakıp dön, bir deneme sorusu çöz.
- [ ] Geri kalan yaklaşık 2.300 kelimeye örnek cümle.
