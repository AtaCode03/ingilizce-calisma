---
trigger: glob
globs: public/**/*
description: Önyüz (HTML/CSS/JS), Google Stitch Alaska Reader tasarım sistemi, bölünmüş ekran, Konu Haritası ve karanlık/aydınlık tema kuralları.
---

# Önyüz ve Tasarım Kuralları (`public/**/*`)

## 1. Tasarım Sistemi ve Tema

- Google Stitch **Modern Soru-Cevap Arayüzü** (`Alaska Reader`, `Longleat House`, `CefrLevelsHub`, `IfClauseType3Mixed`, `VocabularyUnits`, `YdsPracticeExam`) tasarım diline sadık kal.
- Sabit renk kodu yazma; tüm stillerde `public/style.css` içindeki CSS değişkenlerini (`--surface`, `--surface-low`, `--surface-lowest`, `--primary`, `--on-primary`, `--secondary-container`, `--on-secondary-container`, `--on-surface`, `--on-surface-variant`, `--outline-variant`, `--error-bg`, `--error-fg`, `--good-bg`, `--good-fg`) kullan.
- Hem açık hem koyu temada (`[data-theme="dark"]`) okunabilir kontrastı koru.
- Eksik dış görsel dosyalarına (`<img>`) bağımlılık ekleme; kart başlık bantlarını CSS desenleriyle oluştur.

## 2. Sol Gezinme Rayı ve 6 Modlu Ekran Düzeni

Sol kalıcı gezinme rayı (`.nav-rail`, `#modeSwitch`) masaüstünde `228px` sabit, mobilde (`< 960px`) `#railToggleBtn` ile açılan çekmecedir. Rayda 6 mod bulunur: **`Genel Bakış` | `Okuma` | `Konu Anlatımı` | `Phrasal Verbs` | `Kelimeler` | `YDS Denemeleri`**. Üst çubuk (`58px`, `--surface-lowest`) yalnızca yardımcı kontrolleri (`Menü`, `İçindekiler`, sayfa rozeti, `Kelimelerim`, tema düğmesi) taşır.

- **Genel Bakış (`mode === "home"`):** `.reader-main.is-hub.is-home` sınıfıyla tam genişlikte dashboard görünümü: 4 KPI kartı (`Toplam Kelime`, `Öğrenilen`, `Çözülen Soru`, `YDS Başarı`), 2 sütunlu `Öğrenme İlerlemesi` (4 ilerleme çubuğu) ve `Son Kelimeler` kartları, altında 3 eşit düğmeli `Hızlı İşlemler` kartı (`Kelime Çalış`, `YDS Denemesi Çöz`, `Okumaya Devam Et`). `#questionsPane` ve `.pager` gizlenir; tüm rakamlar `state` ve veri dosyalarından canlı hesaplanır.

- **Masaüstü bölünmüş ekran (`>= 960px`):** `Okuma`, `Konu Anlatımı` ders görünümü ve `Phrasal Verbs` ekranlarında sol içerik (`#readingPane`) ve sağ sorular (`#questionsPane`) yan yana sabitlenir.
- **Konu Haritası (`grammarView === "hub"`):** `.reader-main.is-hub` sınıfıyla tam genişlikte 6 tematik grup kartı (`01`–`06`), grup filtresi (`Tümü`, `01`–`06`), odak kaybetmeyen arama (`#hubSearch`) ve önizleme kartı (`#hubPreviewCard`) gösterilir; `#questionsPane` ve `.pager` gizlenir.
- **Görsel Konu Anlatım Sayfası (`grammarView === "lesson"`):**
  - Sol panelde (`#readingPane`): `← Konu Haritası`, `Kaynak Video` şeridi, `İçerik Akışı` geçiş hapları, `01` Kavram Kartları + `Pratik İpucu`, `02` Tıkla & Çevir Bilişsel Kartlar, `03` Temel Mantık Tablosu, `04` Bağlamlı Örnekler (2 sütun), `05` Altın Kural + yan yana kırmızı/teal hata karşılaştırması ve varsa `06` İliştirilen Hızlı İpuçları yer alır.
  - Sağ panelde (`#questionsPane`): 4 etkileşimli `.q-card` sorusu, ilerleme çubuğu, `Kontrol Et`, `Cevabı Göster`, `Kenar notu` ve şık eleme özellikleri sabit kalır.
- **Kelimeler (`mode === "vocab"`):** `.reader-main.is-hub.is-vocab` sınıfıyla tam genişlikte `VocabularyUnits` düzeni kullanılır: yapışkan üst şerit (`100 ÜNİTE · 1.500 KELİME`, `#vocabSearch`, **`Kelime Kartları` | `Karışık Quiz` | `Kelime Doldurma`** sekmeleri), solda 5 aralıklı (`1–20` .. `81–100`) 100 ünite kenar çubuğu (mobilde `<select>`), sağda tek kelimelik kaydırıcı kart sahnesi, 15 kelimelik hızlı atlama ızgarası, karışık quiz ve harf ipuçlu kelime doldurma alıştırması bulunur. `#questionsPane` ve `.pager` gizlenir; öğrenilen kelimeler `state.vocabLearned` içinde, kişisel seçimler `state.words` (`Kelimelerim`) çekmecesinde tutulur.
- **YDS Denemeleri (`mode === "yds"`):** `.reader-main.is-hub.is-yds` sınıfıyla tam genişlikte `YdsPracticeExam` düzeni kullanılır: yapışkan üst şerit (`YDS DENEME · TEKLİ SORU`, **`Çözüm Kartı: Açık / Kapalı`** anahtarı, `Denemeyi Sıfırla`), solda `Bağımsız Denemeler` listesi ve 5 sütunlu `Soru Paleti` (mobilde `<select>`), üst kartta 10 bölümlük hızlı geçiş çubuğu (`.yds-sec-bar`), sağda tek soruluk odak sahnesi (ortak Cloze/Okuma parçası kutusu `.yds-passage-box`, aktif boşluk vurgusu `.yds-blank-hit`, çok satırlı diyalog biçimi `.yds-stem.is-dialogue`, A–E şıkları, sağ tıkla şık eleme, anında geri bildirim, kapatılabilir `Nasıl Çözülür?` strateji kartı) bulunur. Cevaplar `state.ydsAnswers` içinde saklanır.

## 3. CSS ve DOM Tuzakları

- Kitap satır başı girintisi (`text-indent: 1.5rem`) yalnızca `Okuma` metin paragraflarında uygulanır; `.hub-wrap p`, `.vocab-wrap p`, `.yds-wrap p`, `.canvas-sec p`, `.concept-body`, `.callout-tip p`, `.callout-rule p` ve kart içi paragraflara sızmamalıdır.
- `#passageEyebrow` ders modunda `innerHTML` kullanır; `renderReadingMode()` ve `renderPhrasalMode()` içinde `textContent` ile sıfırlanır.
- Arama alanlarında (`#hubSearch`, `#pvSearch`) yazarken odak ve imleç kaybını önlemek için yalnızca liste/grid kabını (`renderHubGridOnly`, `renderPVListOnly`) yeniden çiz.
- **Satır içi çeviri balonu (`#popover`):** Dış sözlük (Tureng) bağlantısı kullanılmaz. Hem `.w` kelime tıklamaları hem de `#readerMain` içindeki `window.getSelection()` metin/cümle taramaları `openTranslatePopover()` ile uygulama içi çeviri API'sine (`translate.googleapis.com`, yedek `api.mymemory.translated.net`) bağlanır. `mouseup` → `click` kapanmasını önlemek için `justSelected` koruması korunur; `#readingPane` ve `#questionsPane` kaydırıldığında balon kapanır.
- DOM veya CSS değişikliğinden sonra `public/index.html` içindeki `?v=N` parametresini artır ve `http://127.0.0.1:4174/` üzerinde `0` konsol/sayfa hatası ile doğrula.


## Tasarım sistemi kilidi (DESIGN.md)

- Gölge yok (açılır yüzeyler 1px kenarlık), degrade yok, odak halkası `outline: 2px solid var(--primary)`.
- **Anti-Card Editoryal Tuval (`style.css?v=30`):** İçerikler kutu içine hapsedilmez; ana yüzey `--canvas` (`#ffffff` / `#111415`), bölüm ayırıcıları `--hairline` (`1px` ince çizgi) ve bol boşlukla ayrılır. Yalnızca gerçekten etkileşimli veya yüzen öğeler (butonlar, input/textarea, tıklanabilir şıklar, `.flip-card`, aktif nav hapı, `#popover`, `#drawer`) belirgin kenarlık veya opak yüzey taşır.
- Yarıçap: `--radius-sm 4`, `--radius 8`, `--radius-md 12`, `--radius-lg 16`, pill `9999px`. Yazı ölçeği: 12/13/14/15/16/18/22… (yarım piksel ve 12px altı yok).
- Geçiş: `150ms ease-out`; yüzey girişi yalnız opaklık `220ms cubic-bezier(0.2,0,0,1)`; `prefers-reduced-motion` saygı görür.
- Üst çubuk 58px sabit; masaüstü `calc(100dvh - 58px/115px)` ofsetleri buna bağlıdır.
- Sol ray `228px` olduğundan `960px–1379px` aralığında `.vocab-sidebar` / `.yds-sidebar` genişliği `244px` (`>= 1380px`'te `272px`) tutulur.
- Koyu temada `--primary` açık teal olduğundan `.home-action-btn.is-primary:hover` ve `:active` durumları açık ton üzerinde koyu `--on-primary` kontrastını korur.
- Giriş ekranı (`public/login.html`), onay sayfası (`/api/auth/decide`) ve sol raydaki `Erişim Yönetimi` çekmecesi aynı Alaska Reader token'larını kullanır; gölge ve degrade içermez.
