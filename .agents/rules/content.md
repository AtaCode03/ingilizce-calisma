---
trigger: model_decision
description: Konu Anlatımı, Phrasal Verbs veya Reader at Work veri dosyalarını (public/data/*.js) ve PDF ayrıştırıcısını (scripts/parse_book.py) düzenlerken uyulacak pedagojik ve şema kuralları.
---

# İçerik, Pedagoji ve Veri Şeması Kuralları

## 1. Müfredat ve Etiket Sınırları

- **Seviye etiketi yasağı:** Konu Anlatımı başlıklarında, grup adlarında, `İçindekiler` listesinde veya veri dosyalarında CEFR seviye etiketleri kullanılmaz; konular doğrudan `1–102` sıralı ve `01–06` tematik gruplar altında sunulur.
- **Phrasal Verbs ayrımı:** Phrasal Verbs her zaman ayrı üst sekme ve ayrı veri dosyası (`public/data/phrasal_verbs.js`) olarak kalır; Konu Anlatımı dizisine karıştırılmaz.
- **Speaking ve tanıtım içerikleri hariç:** Konu Anlatımı müfredatına speaking, telaffuz, vlog, mülakat veya kitap/uygulama tanıtım videoları eklenmez.

## 2. Pedagoji ve Metin Biçimi

- **Mantık odaklı anlatım:** Düz ezber listeleri yerine yapının neden var olduğunu Türkçe ile karşılaştırarak ve zihinsel modellerle kavrat.
- **Ham Markdown yasağı:** `public/app.js` metinleri `esc()` ile kaçırdığı için `data/grammar.js` ve `data/phrasal_verbs.js` stringlerinde ham backtick (`` ` ``) veya çift yıldız (`**`) kullanma; İngilizce terimleri ve örnekleri tek tırnak (`'...'`) ile ayır.
- **Çift tırnak kaçışı:** Çift tırnaklı JS stringleri içinde geçen tırnakları `\"` ile kaçır (`"GET"`, `"THE"` gibi).

## 3. Veri Şeması (`window.GRAMMAR`)

Her konu nesnesi aşağıdaki alanları eksiksiz taşımalıdır:

- `id` (`1..102` sıralı tam sayı), `title`, `videoTitle`, `videoId`, `ready` (`true`)
- `mergedTips` (varsa korunur; 60 sn / özet video başlıkları dizisi)
- `logic`: En az `2` mantık odaklı Türkçe paragraf dizisi
- `table`: `{ headers: [...], rows: [[...], ...] }` (en az `2` sütun ve `2` satır)
- `examples`: `4` adet `{ en, tr, why }` nesnesi
- `mistakes`: En az `2` adet `{ wrong, right, why }` nesnesi
- `questions`: `4` adet soru (`3` `mcq` + `1` `open`); `mcq` için `0`-indeksli `answer`, `open` için `/` ile ayrılmış kabul edilebilir varyantlar ve her soruda boş olmayan `explanation`

## 4. PDF Ayrıştırıcıları (`scripts/parse_book.py` & `scripts/parse_vocab.py`)

- OCR'lı Reader at Work PDF'i PyMuPDF (`fitz`) ile paragraf bazlı ayrıştırılır.
- Soru sayfası bulunmayan (0 sorulu) parçalar çıktıya alınmaz.
- Sayfa kenarındaki satır numaraları temizlenir ve iki sütunlu sayfalar sütun sırasıyla okunur.
- `scripts/parse_vocab.py`, *En Çok Kullanılan 1500 Kelime Modülü* PDF'inden PyMuPDF `find_tables()` ile **100 ünite × 15 kelime = 1.500 tekil kelime** çıkarır (`public/data/vocab.js` → `window.VOCAB`).

## 5. Veri Şeması (`window.VOCAB`)

- Kök nesne: `{ source, totalWords: 1500, perUnit: 15, units: [...] }`
- Her ünite nesnesi: `{ id: 1..100, title, range, section, words: [...] }` (tam olarak `15` kelime)
- Her kelime nesnesi: `{ id: 1..1500, en, pron, tr }` (varsa isteğe bağlı `syn` alanı)
- `pron` alanı sınav kelimelerinde boş olabilir (`""`); arayüz boş olduğunda telaffuz satırını gizler. Ham Markdown (`` ` `` / `**`) ve `\ufffd` karakterleri çıktıya alınmaz.

## 6. Veri Şeması (`window.YDS`) ve `scripts/parse_yds_pdfs.py`

- Kök nesne: `{ exams: [...] }` (`2023-YDS/2`, `2023-YDS/1`, `2022-YDS/2`, `2022-YDS/1`, `2021-YDS/2`, `2021-YDS/1`, `2020-YDS/1`, `2018-YDS/3` — `8 × 80 = 640` soru, `56` ortak parça). 2022–2023 sınavları görsel PDF olduğundan `scripts/yds_extracted/*.json` dosyalarından okunur; resmi cevap anahtarı PDF metninden alınır
- Her bağımsız deneme nesnesi: `{ id, code, date, title, sections: [...], passages: { p17_21: "...", ... }, questions: [...] }`
- Her soru nesnesi: `{ num, topic, mechanism, stem, options: [5 şık], correct: 0..4, strategy, passageId? }`
- `mechanism` alanı üç çekirdek beceriden biri olmalıdır: `'Yapısal Çözümleme'`, `'Anlamsal Tahmin'` veya `'Mantıksal Denetim'`.
- `scripts/parse_yds_pdfs.py`, döndürülmüş çapraz ÖSYM filigran bloklarını ve `height > 18pt` gliflerini eleyerek temiz metin çıkarır. Yeni YDS PDF'leri `pdfs/yds/` klasörüne eklenip script yeniden çalıştırılabilir.
- `stem` içinde boşluklar `'----'` ile gösterilir; `strategy` metninde ham Markdown kullanılmaz, İngilizce ifadeler tek tırnak (`'...'`) içine alınır.

## 7. Veri Şeması (`window.YDS_VOCAB`) ve kart içeriği

- `python scripts/parse_yds_vocab.py sozluk.pdf` üretir (PDF depoda yoktur). Kelime: `{ id: 20001+, en, pos, tr, kisa, syn, ant, freq, ex, exTr, col[], tip, distractors[3], src }`; boş alan yazılmaz.
- Üniteler gerçek sınavlarda geçme sıklığına göre sıralanır. Aynı yazılan fiil ve isim en az 45 kelime arayla gelir.
- Elle yazılan içerik `scripts/yds_vocab_content/*.json` içindedir, `src: "ozgun"` olur. Kurallar: anlam sözlükten gelir, uydurulmaz; `kisa` tek ve kısa bir anlamdır; cümle doğal ve sadedir, kelime içinde bir kez çekimsiz geçer; çeldirici gerçek kelimedir, eş anlamlı olamaz ve cümleyi doğru yapamaz; ipucu tek cümledir.
- Değişiklikten sonra `python scripts/validate_yds_vocab.py` 0 hata vermelidir.
