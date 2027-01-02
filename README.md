# İngilizce Çalışma

YDS'ye hazırlananlar için adım adım İngilizce çalışma uygulaması. Kurulum ve üyelik istemez, tarayıcıda çalışır.

Bölümler: günlük kelime dersi, YDS Kelimeleri (3.488 kelime), 1.500 temel kelime, phrasal verbs, 102 konu anlatımı, 186 okuma metni ve 8 gerçek YDS sınavı.

İlerleme yalnız kullanılan tarayıcıda saklanır. Ayarlar sayfasından yedek indirip başka cihaza yükleyebilirsiniz. Kelime çevirisi için internet gerekir.

## Çalıştırma

```
python -m http.server 4174 --bind 127.0.0.1 --directory public
```

Sonra http://127.0.0.1:4174 adresini açın. Derleme adımı ve bağımlılık yoktur.

## Yayın

`main` dalına giden her değişiklik GitHub Pages'e yayımlanır. Bunun için depoda Settings > Pages > Source: GitHub Actions seçili olmalıdır.

## Geliştirme

Tasarım kuralları `DESIGN.md`, teknik kurallar `.agents/rules/` içindedir. Veri dosyaları `scripts/` altındaki ayrıştırıcılarla üretilir; kaynak PDF'ler depoda yoktur. Kelime kartlarının elle yazılan bölümü `scripts/yds_vocab_content/` klasöründedir ve `python scripts/validate_yds_vocab.py` ile denetlenir.

Okuma metinlerinin bazı sorularında cevap anahtarı yoktur; bunları kullanıcı kendisi değerlendirir.
