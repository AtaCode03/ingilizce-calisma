# Reader at Work — Çalışma Uygulaması

Derleme ve sunucu gerektirmeyen İngilizce okuma ve soru-cevap uygulaması.

## Kullanım

`public/index.html` dosyasını tarayıcıda açın. Kitap verisi `public/data/book.js` içinden otomatik yüklenir.

Cevap anahtarı bulunan sorular, **Cevabı Göster** düğmesiyle otomatik değerlendirilir. Doğru cevaplar yeşil, yanlış cevaplar kırmızı gösterilir. İlerleme ve doğru sayacı güncellenir. Anahtarı bulunmayan sorular elle değerlendirilebilir.

Cevaplar, notlar, kelimeler ve yer imleri tarayıcıda yerel olarak saklanır.

## Kitap verisi

PDF ayrıştırmasından 189 metin ve 1662 soru elde edildi. 1101 soruya cevap anahtarı eşleştirildi. Bazı metinler ve cevap anahtarları eksik olabilir. Kaynak PDF depoya eklenmedi.

`scripts/parse_book.py` PyMuPDF ile PDF ayrıştırmak için kullanılabilir.