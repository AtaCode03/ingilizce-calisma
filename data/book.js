/* =====================================================================
   KİTABIN İÇERİĞİ — yeni sayfa eklemek için yalnızca bu dosyayı düzenle.

   Listedeki HER NESNE bir "açık kitap yaprağı"dır:
   sol sayfa = metin, sağ sayfa = o metnin soruları.

   Yeni sayfa eklemek:
     1) Aşağıdaki "ŞABLON"u kopyala, listenin SONUNA yapıştır (öncesine virgül).
     2) pageNumber: sol sayfanın numarası. 1, 3, 5, 7 ... diye ikişer artır
        (sağ sayfa otomatik olarak bir sonraki numarayı alır).
     3) Soru id'leri sayfa içinde benzersiz olsun ve SONRADAN DEĞİŞMESİN:
        cevaplar ve notlar "pageNumber + id" ile saklanır.

   ŞABLON:
   {
     pageNumber: 7,
     chapter: "Section II",
     title: "Text 4: ...",
     paragraphs: ["Paragraf 1...", "Paragraf 2..."],
     footnotes: [{ word: "metinde aynen geçen kelime", meaning: "anlamı" }],
     questions: [
       { id: "4a", type: "mcq", q: "...", options: ["A) ...", "B) ..."], answer: 0, note: "Açıklama", skill: "detail" },
       { id: "4b", type: "open", q: "...", answer: "Örnek cevap", note: "Açıklama" }
     ]
   }

   type  : "mcq" (answer = doğru şıkkın sırası, ilk şık 0) | "open" (answer = metin)
   skill : isteğe bağlı: main | detail | vocab | reference | inference | tf

   UZUN METİN: sayfa sabit boyuttadır, sığmayan kısım sayfanın İÇİNDE kayar.
   Hiç kaymasın istersen metni yaklaşık 160 kelimede tut ya da iki yaprağa böl.

   DİKKAT: Depo herkese açık. Yalnızca kendi yazdığın ya da paylaşma izni olan metinleri ekle.
   ===================================================================== */
window.BOOK = [
  {
    pageNumber: 1,
    chapter: "Section I",
    title: "Text 1: The Night Market",
    paragraphs: [
      "Every Friday evening, the car park behind Elm Street changes completely. At six o'clock the last cars leave, and small stalls appear in their places.",
      "Deniz has sold soup at the market for three years. She cooks it at home in the afternoon. Her soup is cheap, so students often queue for it. “They are my best customers,” she says.",
      "The market closes at midnight. The sellers clean the ground carefully, because the car park must be empty and tidy before morning."
    ],
    footnotes: [
      { word: "stalls", meaning: "tezgâhlar" },
      { word: "queue", meaning: "sıraya girmek" },
      { word: "tidy", meaning: "düzenli, temiz" }
    ],
    questions: [
      { id: "1a", type: "mcq", skill: "main", q: "What is the text mainly about?",
        options: ["A) How to cook soup", "B) A car park that becomes a market", "C) A new parking rule"],
        answer: 1, note: "Every paragraph is about the Friday market in the car park." },
      { id: "1b", type: "mcq", skill: "detail", q: "Where does Deniz cook her soup?",
        options: ["A) At her stall", "B) In a restaurant", "C) At home"],
        answer: 2, note: "See the second paragraph." },
      { id: "1c", type: "mcq", skill: "reference", q: "“They are my best customers.” Who are “they”?",
        options: ["A) The students", "B) The sellers", "C) The drivers"],
        answer: 0, note: "The sentence before is about students." },
      { id: "1d", type: "open", skill: "inference", q: "Why do the sellers clean the ground carefully?",
        answer: "Because the car park must be empty and tidy before morning.", note: "See the last sentence." }
    ]
  },
  {
    pageNumber: 3,
    chapter: "Section I",
    title: "Text 2: A Library of Things",
    paragraphs: [
      "Most people own tools that they hardly ever use. A group of neighbours decided that this was wasteful, and they opened a “library of things”.",
      "Members pay a small yearly fee and borrow what they need: ladders, tents or sewing machines. Each item must be returned within a week.",
      "At first, several items came back damaged. The volunteers responded by asking for a deposit on expensive equipment, and losses fell sharply.",
      "Members say that saving money is only part of the benefit. While they wait at the desk, they talk and offer to help each other."
    ],
    footnotes: [
      { word: "wasteful", meaning: "israflı" },
      { word: "fee", meaning: "ücret, aidat" },
      { word: "deposit", meaning: "depozito" },
      { word: "sharply", meaning: "hızla, keskin biçimde" }
    ],
    questions: [
      { id: "2a", type: "mcq", skill: "main", q: "Which is the best title for the text?",
        options: ["A) How to Repair a Ladder", "B) Sharing Instead of Buying", "C) A Town Without Shops"],
        answer: 1, note: "The text is about borrowing instead of owning." },
      { id: "2b", type: "mcq", skill: "detail", q: "What did the volunteers do about damaged items?",
        options: ["A) They closed the library", "B) They raised the fee", "C) They asked for a deposit"],
        answer: 2, note: "See the third paragraph." },
      { id: "2c", type: "mcq", skill: "vocab", q: "“Sharply” is closest in meaning to:",
        options: ["A) slowly", "B) greatly and quickly", "C) secretly"],
        answer: 1, note: "A sharp fall is a large, sudden one." },
      { id: "2d", type: "mcq", skill: "tf", q: "Items can be kept for a month.",
        options: ["A) True", "B) False"], answer: 1, note: "They must be returned within a week." }
    ]
  },
  {
    pageNumber: 5,
    chapter: "Section II",
    title: "Text 3: Sleeping on It",
    paragraphs: [
      "Students preparing for an examination often sacrifice sleep to gain a few extra hours of study. The trade appears reasonable, but research on memory suggests that the calculation is misleading.",
      "Sleep seems to play an active part in making new memories stable. A learner who stays awake all night may therefore have read more but retained less.",
      "This does not mean that sleep can replace study. The sensible conclusion is that study and rest are partners."
    ],
    footnotes: [
      { word: "sacrifice", meaning: "feda etmek" },
      { word: "misleading", meaning: "yanıltıcı" },
      { word: "stable", meaning: "kararlı, sağlam" },
      { word: "retained", meaning: "aklında tutmuş" }
    ],
    questions: [
      { id: "3a", type: "mcq", skill: "main", q: "What is the writer’s main point?",
        options: ["A) Sleep matters more than study", "B) Study and sleep work together", "C) Exams harm memory"],
        answer: 1, note: "See the last sentence." },
      { id: "3b", type: "mcq", skill: "reference", q: "“The trade” refers to:",
        options: ["A) giving up sleep to study more", "B) selling books", "C) changing subjects"],
        answer: 0, note: "It points back to the previous sentence." },
      { id: "3c", type: "open", skill: "inference", q: "What study plan would the writer probably recommend?",
        answer: "Studying over several days and sleeping normally in between.", note: "Study and rest are partners." }
    ]
  }
];
