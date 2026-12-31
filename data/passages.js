/*
  OKUMA PARÇALARI — yeni parça eklemek için aşağıdaki listeye bir nesne ekle.

  {
    id: "benzersiz-kimlik",       // sonradan DEĞİŞTİRME: cevap ve notlar buna bağlı
    title: "Başlık",
    level: "A2",                  // A1, A2, B1, B2...
    text: `İlk paragraf.

İkinci paragraf.`,                 // paragraflar boş satırla ayrılır
    vocabulary: [
      { word: "quiet", meaning: "sessiz", example: "Örnek cümle.",
        forms: ["quieter"] }      // forms isteğe bağlı: metindeki çekimli hâller
    ],
    questions: [
      // Çoktan seçmeli: answer, doğru şıkkın sırasıdır (ilk şık = 0)
      { id: "q1", q: "Soru?", options: ["A", "B", "C"], answer: 1,
        explanation: "Neden doğru?", skill: "detail" },
      // Açık uçlu: options yazma, answer örnek cevap metni olsun
      { id: "q2", q: "Why?", answer: "Because ...", explanation: "..." }
    ]
  }

  skill (isteğe bağlı): "main" (ana fikir), "detail" (detay), "vocab" (kelime),
  "reference" (gönderme), "inference" (çıkarım), "tf" (doğru/yanlış).

  DİKKAT: Depo herkese açık. Yalnızca kendi yazdığın ya da paylaşma izni olan metinleri ekle.
*/
window.PASSAGES = [
  {
    id: "night-market",
    title: "The Night Market",
    level: "A2",
    text: `Every Friday evening, the car park behind Elm Street changes completely. At six o'clock the last cars leave, and small stalls appear in their places. By seven, the air smells of fresh bread, grilled corn and strong coffee.

Deniz has sold soup at the market for three years. She cooks it at home in the afternoon and carries it to her stall in two large pots. Her soup is cheap, so students often queue for it. "They are my best customers," she says. "They always bring their own cups."

The market closes at midnight. The sellers clean the ground carefully, because the car park must be empty and tidy before morning. If they leave rubbish behind, the city may not allow them to return.`,
    vocabulary: [
      { word: "stalls", meaning: "tezgâhlar", example: "The market has more than thirty stalls.", forms: ["stall"] },
      { word: "appear", meaning: "ortaya çıkmak, belirmek", example: "Stars appear after sunset." },
      { word: "queue", meaning: "sıraya girmek", example: "People queue outside the bakery." },
      { word: "tidy", meaning: "düzenli, derli toplu", example: "Please keep your room tidy." },
      { word: "rubbish", meaning: "çöp", example: "Put the rubbish in the bin." }
    ],
    questions: [
      { id: "q1", skill: "main", q: "What is the passage mainly about?",
        options: ["How to cook soup", "A car park that becomes a market", "Student life in a city", "A new parking rule"],
        answer: 1, explanation: "Every paragraph is about the Friday market held in the car park." },
      { id: "q2", skill: "detail", q: "Where does Deniz cook her soup?",
        options: ["At her stall", "In the car park", "At home", "At a restaurant"],
        answer: 2, explanation: "The second paragraph says she cooks it at home in the afternoon." },
      { id: "q3", skill: "reference", q: "In “They are my best customers”, who are “they”?",
        options: ["The students", "The sellers", "The drivers", "The pots"],
        answer: 0, explanation: "The sentence just before is about students queuing for the soup." },
      { id: "q4", skill: "tf", q: "The market stays open until morning.",
        options: ["True", "False"], answer: 1, explanation: "It closes at midnight." },
      { id: "q5", q: "Why do the sellers clean the ground carefully?", skill: "inference",
        answer: "Because the car park must be clean before morning, or the city may not let them come back.",
        explanation: "The last two sentences give the reason." }
    ]
  },
  {
    id: "library-of-things",
    title: "A Library of Things",
    level: "B1",
    text: `Most people own tools that they hardly ever use. A drill, for example, may spend years in a cupboard and work for only a few minutes in its whole life. A group of neighbours in a small town decided that this was wasteful, and they opened what they call a "library of things".

The idea is simple. Members pay a small yearly fee and borrow what they need: ladders, tents, sewing machines or even a large cake tin. Each item must be returned within a week. Volunteers check it, repair it if necessary and put it back on the shelf.

The project has not been free of problems. In the first months, several items came back damaged, and some people forgot to return them at all. The volunteers responded by asking for a deposit on expensive equipment. Since then, losses have fallen sharply.

Members say that saving money is only part of the benefit. While they wait at the desk, they talk, share advice and offer to help each other. The library, in other words, lends more than objects.`,
    vocabulary: [
      { word: "wasteful", meaning: "savurgan, israflı", example: "Leaving the lights on is wasteful." },
      { word: "fee", meaning: "ücret, aidat", example: "The course fee includes books." },
      { word: "borrow", meaning: "ödünç almak", example: "Can I borrow your pen?" },
      { word: "damaged", meaning: "hasarlı", example: "The box arrived damaged." },
      { word: "deposit", meaning: "depozito", example: "We paid a deposit for the flat." },
      { word: "sharply", meaning: "keskin biçimde, hızla", example: "Prices rose sharply last year." }
    ],
    questions: [
      { id: "q1", skill: "main", q: "Which is the best title for the passage?",
        options: ["How to Repair a Drill", "Sharing Instead of Buying", "The Cost of Volunteering", "A Town Without Shops"],
        answer: 1, explanation: "The passage describes borrowing items rather than owning them." },
      { id: "q2", skill: "detail", q: "What did the volunteers do about damaged and missing items?",
        options: ["They closed the library", "They raised the yearly fee", "They asked for a deposit on costly items", "They stopped lending tools"],
        answer: 2, explanation: "See the third paragraph." },
      { id: "q3", skill: "vocab", q: "The word “sharply” is closest in meaning to:",
        options: ["slowly", "greatly and quickly", "secretly", "rarely"],
        answer: 1, explanation: "A sharp fall is a large, sudden one." },
      { id: "q4", skill: "inference", q: "What does the last sentence suggest?",
        options: ["The library also sells food", "The library builds relationships between people", "Objects are often lost", "Members must work at the desk"],
        answer: 1, explanation: "Talking, sharing advice and helping are what the library gives besides objects." }
    ]
  },
  {
    id: "sleep-and-memory",
    title: "Sleeping on It",
    level: "B2",
    text: `Students preparing for an examination often sacrifice sleep in order to gain a few extra hours of study. The trade appears reasonable: more time with the book should mean more material remembered. Research on memory suggests, however, that the calculation is misleading.

During the day, the brain records new information in a form that is easily disturbed. Sleep seems to play an active part in making these memories more stable, a process known as consolidation. A learner who stays awake all night may therefore arrive at the examination having read more but retained less.

This does not mean that sleep can replace study. Nothing can be strengthened if it was never learned in the first place. The more sensible conclusion is that study and rest are partners. Reviewing material over several days, with ordinary nights in between, gives the brain repeated opportunities to do its quiet work.`,
    vocabulary: [
      { word: "sacrifice", meaning: "feda etmek", example: "He sacrificed his weekend to finish the job." },
      { word: "misleading", meaning: "yanıltıcı", example: "The headline was misleading." },
      { word: "stable", meaning: "kararlı, sağlam", example: "The ladder is not stable." },
      { word: "consolidation", meaning: "pekiştirme, sağlamlaştırma", example: "Sleep supports memory consolidation." },
      { word: "retained", meaning: "aklında tutmuş", example: "She retained most of what she heard.", forms: ["retain"] }
    ],
    questions: [
      { id: "q1", skill: "main", q: "What is the writer’s main point?",
        options: ["Sleep is more important than study", "Study and sleep work together", "Examinations harm memory", "Night study is the most efficient"],
        answer: 1, explanation: "The third paragraph states that study and rest are partners." },
      { id: "q2", skill: "reference", q: "In the first paragraph, “The trade” refers to:",
        options: ["giving up sleep to study more", "selling study books", "changing subjects", "sharing notes"],
        answer: 0, explanation: "It points back to the previous sentence." },
      { id: "q3", skill: "inference", q: "Which study plan would the writer most likely recommend?",
        options: ["One long night before the exam", "Short reviews on several days with normal sleep", "No review in the final week", "Sleeping instead of reading"],
        answer: 1, explanation: "Spaced review with ordinary nights is what the last sentence describes." }
    ]
  }
];
