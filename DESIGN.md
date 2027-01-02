# Tasarım

Hedef kullanıcı, İngilizceye yeni başlayan ve yönergeleri anlamakta zorlanan biri. Ekrana bakan herkes ne yapacağını beş saniyede anlamalı.

## Yapı

Dört fikir, dört soru:

- Yol (ana ekran, üniteler): Neredeyim, sırada ne var?
- Kart (yeni kelime): Bu kelime ne demek?
- Ağ (yakın ve ters anlam, phrasal verb): Bu kelime neye benziyor?
- Harf kutuları (yazma): Hatırlıyor muyum? Harfler doldukça kalınlaşır.

Bir kelimeyi taşıyan nesneler ekranlar arasında birbirine dönüşür (`view-transition-name: w<id>`). Kart ağın ortasındaki noktaya, nokta harf kutularına dönüşür.

## Anlaşılırlık kuralları

1. Bir ekranda tek görev ve tek sarı ana düğme. Düğme altta, hep aynı yerde durur ve sonra ne olacağını söyler.
2. Üstte görevi anlatan tek kısa cümle. Terim yok.
3. Hiçbir şey yalnız sürükleme, renk ya da simgeyle anlatılmaz. Her hareketin düğmesi, her rengin yazısı vardır.
4. Yeni hareket ilk kez çıkınca el işaretiyle bir kez gösterilir (`App.showHand`).
5. Yanlışta doğru cevap ve nedeni yazar, sonra "Tekrar dene" gelir.
6. Her an çıkılabilir, kalınan adımdan sürer, son adım geri alınabilir.
7. Önce tek kısa anlam. Gerisi "Daha fazla bilgi" altında.
8. En küçük yazı 16 px, dokunma alanı en az 48 px.

## Renk

Değerler `public/style.css` başındaki değişkenlerdedir; başka yerde sabit renk yazılmaz. Anlamları değişmez:

- `--tap` sarı: şimdi buna dokun.
- `--good` yeşil: doğru, öğrenildi.
- `--bad` mercan: yanlış ya da ters anlam.
- `--ground`, `--surface`, `--ink`, `--soft`, `--line`: zemin, yüzey, yazı, ikincil yazı, yol çizgisi.

Açık ve koyu temada metin kontrastı en az 4,5:1.

## Yazı, yüzey, hareket

- Tek yazı ailesi Geologica (`public/fonts/`, SIL OFL). Dışarıdan yazı tipi yüklenmez.
- Dokunulabilir yüzeyler 2,5 px kenarlıklı ve 16 px köşeli. Gölge ve renk geçişi yok. Küçük düğmeler hap biçiminde.
- Sürüklenen her şey yaylıdır ve parmağın hızını taşır (`App.spring`). Geçişler girişi bekletmez. `prefers-reduced-motion` açıkken hareket kapanır. Ses yalnız "Dinle"ye basınca çalar.
- 1060 px altında menü daralır, 960 px altında okuma tek sütuna iner, 700 px altında menü alta geçer.
