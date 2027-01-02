/* =====================================================================
   Konu Anlatımı — 1–102 sıralı müfredat (seviye etiketi olmadan).
   Tüm 102 konu (#1–#102) mantık odaklı tam anlatım ve pekiştirme soruları
   ile hazırdır (toplam 408 etkileşimli soru).
   ===================================================================== */
window.GRAMMAR = [
  {
    id: 1,
    title: "Kişi Zamirleri ve \"To Be\" Mantığı (I, You, He, She, It, We, They)",
    videoTitle: "He, She, It, I, You, We, They Konu Anlatımı #1",
    videoId: "056tP8bGMtg",
    ready: true,
    logic: [
      "Türkçede fiilin sonundaki ek ('öğrenci-yim', 'geldi-n') zaten işi kimin yaptığını söylediği için özneyi söylemesek de cümle eksiksizdir. İngilizcede fiiller kişi eki taşımaz; bu yüzden eylemin veya durumun kime ait olduğunu gösterecek özneyi (I, you, he, she, it, we, they) her cümlede açıkça yazmak zorunludur.",
      "Bir diğer kritik fark şudur: Türkçede 'O doktor.' dediğimizde arada hiçbir fiil yoktur. İngilizcede ise fiilsiz cümle kurulamaz. Eylem olmayan durum cümlelerinde (kimlik, meslek, duygu, konum, yaş) özneyle bilgi arasında köprü kuran 'to be' (am / is / are) fiili zorunlu olarak yer alır."
    ],
    table: {
      headers: ["Zamir", "To Be", "Kısa Hâli", "Ne İçin Kullanılır?"],
      rows: [
        ["I", "am", "I'm", "Konuşan kişinin kendisi (ben)"],
        ["You", "are", "You're", "Karşımızdaki tek kişi veya grup (sen / siz)"],
        ["He", "is", "He's", "Erkek (tekil)"],
        ["She", "is", "She's", "Kadın (tekil)"],
        ["It", "is", "It's", "Cansız varlık, soyut kavram, tekil hayvan / hava / zaman"],
        ["We", "are", "We're", "Konuşan kişinin dahil olduğu grup (biz)"],
        ["They", "are", "They're", "Birden fazla kişi, nesne veya hayvan (onlar)"]
      ]
    },
    examples: [
      { en: "She is tired today.", tr: "O bugün yorgun.", why: "Yorgunluk bir eylem değil durumdur; İngilizcede 'is' köprüsü olmadan cümle kurulamaz." },
      { en: "It is raining outside.", tr: "Dışarıda yağmur yağıyor.", why: "Türkçede öznesiz gibi düşündüğümüz hava durumu cümlesinde İngilizce boş özne olarak 'it' kullanır." },
      { en: "They are my classmates.", tr: "Onlar benim sınıf arkadaşlarım.", why: "Çoğul kişi veya nesne için cinsiyet ayrımı yapmadan her zaman 'they + are' gelir." },
      { en: "Are you ready?", tr: "Hazır mısın / Hazır mısınız?", why: "Durum cümlesinde soru yapmak için ek getirilmez; 'am / is / are' öznenin önüne alınır." }
    ],
    mistakes: [
      { wrong: "She tired today.", right: "She is tired today.", why: "Eylem olmayan cümlede 'is' düşürülemez; İngilizce fiilsiz cümle kabul etmez." },
      { wrong: "Is raining.", right: "It is raining.", why: "İngilizcede özne boş bırakılamaz; hava/zaman cümlelerinde 'it' zorunludur." },
      { wrong: "He are a teacher.", right: "He is a teacher.", why: "Tekil üçüncü şahıs (he/she/it) her zaman 'is' alır, 'are' çoğul ve 'you' içindir." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "Hangi cümle İngilizce mantığına göre doğrudur?",
        options: ["a) My brother a student.", "b) My brother is a student.", "c) My brother are a student.", "d) Is a student my brother."],
        answer: 1,
        explanation: "Durum/kimlik cümlesinde tekil özne (he) ile 'is' köprü fiili zorunludur."
      },
      {
        id: "2",
        type: "mcq",
        q: "Dışarıdaki iki kitaptan bahsederken hangi özne kullanılır?",
        options: ["a) It", "b) He", "c) They", "d) We"],
        answer: 2,
        explanation: "'It' yalnızca tekil cansızlar içindir; çoğul olduğunda insan veya nesne fark etmeksizin 'they' kullanılır."
      },
      {
        id: "3",
        type: "mcq",
        q: "Boşluğa hangisi gelmelidir: \"____ your parents at home?\"",
        options: ["a) Is", "b) Am", "c) Are", "d) Be"],
        answer: 2,
        explanation: "'Your parents' çoğuldur (they), soru kurarken 'are' öznenin önüne geçer."
      },
      {
        id: "4",
        type: "open",
        q: "\"O benim arkadaşım\" (erkek) cümlesinin İngilizcesini yaz.",
        answer: "He is my friend. / He's my friend.",
        explanation: "Erkek tekil özne 'he' + durum köprüsü 'is' + 'my friend'."
      }
    ]
  },
  {
    id: 2,
    title: "İyelik Sıfatları (My, Your, His, Her, Its, Our, Their)",
    videoTitle: "My, Your, His, Her, Its, Our, Their Konu Anlatımı #2",
    videoId: "hJftEYqBfk0",
    ready: true,
    logic: [
      "Türkçede sahiplik hem 'benim' kelimesiyle hem de isim sonundaki '-im' ekiyle kurulur ('ev-im'). İngilizcede ismin sonuna sahiplik eki gelmez; bunun yerine ismin hemen önüne bir iyelik sıfatı (my, your, his, her, its, our, their) koyarız ve bu sıfat tek başına değil, mutlaka bir isimle birlikte kullanılır.",
      "En kritik kural: İngilizcede 'his' veya 'her' seçimi sahip olunan nesneye göre değil, SAHİBİN cinsiyetine göre yapılır. Bir erkekten bahsederken arabası da olsa çantası da olsa 'his' denir."
    ],
    table: {
      headers: ["Kişi Zamiri", "İyelik Sıfatı", "Örnek", "Dikkat"],
      rows: [
        ["I", "my", "my phone", "İsim mutlaka ardından gelir"],
        ["you", "your", "your keys", "'you're' (= you are) ile karıştırma"],
        ["he", "his", "his sister", "Sahibi erkek"],
        ["she", "her", "her brother", "Sahibi kadın"],
        ["it", "its", "its color", "'it's' (= it is) ile kesme işareti yoktur!"],
        ["we", "our", "our class", ""],
        ["they", "their", "their house", "'there' ve 'they're' ile karıştırma"]
      ]
    },
    examples: [
      { en: "Ali loves his sister.", tr: "Ali kız kardeşini sever.", why: "Kız kardeş kadın olsa da sahibi Ali (erkek) olduğu için 'his' kullanılır." },
      { en: "The cat is licking its paw.", tr: "Kedi patisini yalıyor.", why: "Kesme işaretli 'it's' = 'it is' demektir; iyelik anlamında 'its' bitişik ve kesmesiz yazılır." },
      { en: "We forgot our tickets at home.", tr: "Biletlerimizi evde unuttuk.", why: "'Tickets' çoğul olsa bile 'our' değişmez; iyelik sıfatları çoğul eki almaz." },
      { en: "Is this your bag?", tr: "Bu senin çantan mı?", why: "'Your' doğrudan 'bag' ismini niteleyerek sahiplik sorar." }
    ],
    mistakes: [
      { wrong: "The dog wagged it's tail.", right: "The dog wagged its tail.", why: "'It's' yalnızca 'it is / it has' kısaltmasıdır; sahiplik bildiren sıfat 'its' olur." },
      { wrong: "My sister sold his car.", right: "My sister sold her car.", why: "Sahibi 'my sister' (kadın) olduğu için 'her' gerekir." },
      { wrong: "This is my.", right: "This is my book. / This is mine.", why: "İyelik sıfatı ('my') arkasında isim olmadan tek başına duramaz." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "Boşluğa hangisi gelmelidir: \"Ayşe dropped ____ keys.\"",
        options: ["a) his", "b) her", "c) its", "d) she"],
        answer: 1,
        explanation: "Sahip Ayşe (kadın) olduğu için iyelik sıfatı 'her' kullanılır."
      },
      {
        id: "2",
        type: "mcq",
        q: "Hangi cümle doğrudur?",
        options: ["a) Look at it's color.", "b) Look at its color.", "c) Look at him color.", "d) Look at their's color."],
        answer: 1,
        explanation: "İyelik sıfatı olan 'its' kesme işareti almaz."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"They are painting ____ house.\" cümlesinde doğru seçim hangisidir?",
        options: ["a) there", "b) they're", "c) their", "d) them"],
        answer: 2,
        explanation: "Sahiplik sıfatı olarak 'their' kullanılır; 'there' yer, 'they're' = 'they are' demektir."
      },
      {
        id: "4",
        type: "open",
        q: "\"Bu bizim evimiz.\" cümlesini İngilizce yaz.",
        answer: "This is our house.",
        explanation: "'Our' iyelik sıfatı doğrudan 'house' isminin önüne gelir."
      }
    ]
  },
  {
    id: 3,
    title: "İsim Sorma ve Tanışma Yapısı",
    videoTitle: "İngilizce İsim Nasıl Sorulur? #3",
    videoId: "9ngJZwpfejw",
    ready: true,
    logic: [
      "Türkçede 'Adın ne?' sorusunda isim ve soru kelimesi yan yanadır. İngilizcede ise soru kelimesi ('What') en başa gelir, hemen ardından 'is' köprüsü ve iyelik sıfatı + isim ('your name') dizilir. Mantık her zaman aynı şablondadır: Soru kelimesi + be + özne.",
      "Bu kalıbı ezberlemek yerine bir şablon gibi görün: 'your name' yerine 'his name', 'her name', 'their names' ya da 'your email address' koyduğunuzda tek kalıpla yüzlerce soru kurabilirsiniz."
    ],
    table: {
      headers: ["Soru", "Kısa Cevap", "Tam Cevap"],
      rows: [
        ["What is your name?", "Deniz.", "My name is Deniz. / I'm Deniz."],
        ["What is his name?", "Mert.", "His name is Mert."],
        ["What is her surname?", "Kaya.", "Her surname is Kaya."],
        ["What are their names?", "Ali and Ece.", "Their names are Ali and Ece."]
      ]
    },
    examples: [
      { en: "What's your first name?", tr: "Adın ne? (İlk ismin)", why: "Resmi formlarda ad (first name) ve soyad (last name / surname) ayrı sorulur." },
      { en: "What is her name?", tr: "Onun adı ne? (kadın)", why: "Soru şablonu değişmez; yalnızca iyelik sıfatı değişir." },
      { en: "How do you spell your name?", tr: "Adını nasıl kodlarsın / hecelersin?", why: "Yabancı isimleri doğru yazmak için tanışmada 'What is your name?' sorusunun doğal devamıdır." },
      { en: "Nice to meet you!", tr: "Tanıştığımıza memnun oldum!", why: "İngilizcede tanışma sonrası kalıp yanıt olarak 'Nice to meet you, too.' denir." }
    ],
    mistakes: [
      { wrong: "What your name?", right: "What is your name? / What's your name?", why: "Soru cümlesinde 'is' köprüsü atlanamaz." },
      { wrong: "My name Deniz.", right: "My name is Deniz.", why: "İngilizce durum cümlesinde 'is' her zaman gereklidir." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "Bir kadının adını sorarken hangisi doğrudur?",
        options: ["a) What is she name?", "b) What is her name?", "c) What her name is?", "d) What is his name?"],
        answer: 1,
        explanation: "Soru kelimesi + 'is' + iyelik sıfatı ('her') + 'name'."
      },
      {
        id: "2",
        type: "mcq",
        q: "Birden fazla kişinin adını sorarken hangi yardımcı fiil kullanılır?",
        options: ["a) is", "b) am", "c) are", "d) do"],
        answer: 2,
        explanation: "'Their names' çoğul olduğu için 'are' kullanılır: What are their names?"
      },
      {
        id: "3",
        type: "mcq",
        q: "\"Nice to meet you!\" diyen birine en doğal yanıt hangisidir?",
        options: ["a) My name is OK.", "b) Nice to meet you, too.", "c) I am fine.", "d) How do you spell it?"],
        answer: 1,
        explanation: "'too' ekiyle karşılık vermek standart nezaket kalıbıdır."
      },
      {
        id: "4",
        type: "open",
        q: "\"Onun soyadı ne?\" (erkek) sorusunu İngilizce yaz.",
        answer: "What is his surname? / What is his last name? / What's his last name? / What's his surname?",
        explanation: "Erkek iyelik sıfatı 'his' + 'surname / last name'."
      }
    ]
  },
  {
    id: 4,
    title: "Temel Soru Kelimeleri (What, Where, When, Why, How, Who)",
    videoTitle: "What, Where, When, Why, How, Who, Kullanımı #4",
    videoId: "au1ZKvLOzr0",
    ready: true,
    logic: [
      "Türkçede soru kelimesi cümlenin normal ögesinin yerine oturur ('Yarın nereye gidiyorsun?'). İngilizce ise zihni önce sorunun türüne hazırlamak ister; bu yüzden Wh- soru kelimesi istisnasız cümlenin EN BAŞINA taşınır.",
      "Soru kelimesi tek başına yetmez: arkasından mutlaka yardımcı fiil (am/is/are, do/does, did, can...) ve sonra özne gelir. Bu düzen tüm zamanlarda aynıdır."
    ],
    table: {
      headers: ["Kelime", "Sorduğu Bilgi", "Örnek"],
      rows: [
        ["What", "Ne / hangi (nesne, bilgi)", "What is this?"],
        ["Where", "Nerede / nereye (yer)", "Where are you from?"],
        ["When", "Ne zaman (zaman)", "When is the exam?"],
        ["Why", "Neden (sebep — cevapta 'because')", "Why are you late?"],
        ["Who", "Kim (kişi)", "Who is that man?"],
        ["How", "Nasıl (durum, yöntem, sayı/yaş bileşikleri)", "How are you? / How old...?"]
      ]
    },
    examples: [
      { en: "Where is the station?", tr: "İstasyon nerede?", why: "Yer sorusu olduğu için 'Where' başa gelir ve ardından 'is' + özne dizilir." },
      { en: "Why is the door open?", tr: "Kapı neden açık?", why: "Sebep sorusudur; yanıt genellikle 'Because...' ile başlar." },
      { en: "When does the film start?", tr: "Film ne zaman başlıyor?", why: "Eylem fiili ('start') olduğu için 'is' değil, geniş zaman yardımcı fiili 'does' kullanılır." },
      { en: "Who called you yesterday?", tr: "Dün seni kim aradı?", why: "'Who' burada özneyi sorduğu için araya 'did' girmez; fiil doğrudan gelir." }
    ],
    mistakes: [
      { wrong: "Where you are going?", right: "Where are you going?", why: "Soru cümlesinde yardımcı fiil ('are') özneden önce gelmelidir." },
      { wrong: "What means this word?", right: "What does this word mean?", why: "Eylem fiiliyle kurulan sorularda 'do/does' yardımcı fiili gereklidir." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "Cevabı \"Because I missed the bus.\" olan soru hangisidir?",
        options: ["a) When are you late?", "b) Where are you late?", "c) Why are you late?", "d) Who is late?"],
        answer: 2,
        explanation: "'Because' sebep bildirir; sebep soran kelime 'Why'dır."
      },
      {
        id: "2",
        type: "mcq",
        q: "Doğru kelime sırası hangisidir?",
        options: ["a) When the class starts?", "b) When does the class start?", "c) When starts the class?", "d) Does when the class start?"],
        answer: 1,
        explanation: "Wh- kelimesi + yardımcı fiil ('does') + özne + yalın fiil ('start')."
      },
      {
        id: "3",
        type: "mcq",
        q: "Bir kişinin kimliğini öğrenmek için hangisi kullanılır?",
        options: ["a) What", "b) Who", "c) Where", "d) How"],
        answer: 1,
        explanation: "İnsan sorduğumuzda 'Who' kullanılır."
      },
      {
        id: "4",
        type: "open",
        q: "\"Anahtarlarım nerede?\" sorusunu İngilizce yaz.",
        answer: "Where are my keys?",
        explanation: "Yer sorusu 'Where' + çoğul isim ('keys') olduğu için 'are'."
      }
    ]
  },
  {
    id: 5,
    title: "A, An, The — Belirli ve Belirsiz Artikel Mantığı",
    videoTitle: "A, An, The Konu Anlatımı #5",
    videoId: "BGdMetl7Tqs",
    ready: true,
    logic: [
      "Türkçede 'Kitap aldım.' cümlesi artikelsizdir. İngilizcede ise tekil ve sayılabilen bir isim cümlede neredeyse hiçbir zaman çıplak durmaz; konuşmacının o nesneyi dinleyicinin de bilip bilmediğini işaretlemesi gerekir.",
      "'A / an' ilk kez bahsettiğimiz, herhangi bir tekil nesne içindir (seçim YAZILI HARFE değil OKUNUŞ SESİNE göre yapılır: 'an hour', 'a university'). 'The' ise konuşan ve dinleyenin ortak olarak hangi nesneden bahsettiğini bildiği durumlarda kullanılır (ikinci kez bahsetme, tek olan şeyler veya belirli bir yer)."
    ],
    table: {
      headers: ["Artikel", "Temel Mantık", "Örnekler", "Dikkat"],
      rows: [
        ["a", "Belirsiz + ünsüz SES", "a book, a university (/juː/), a European", "Yazılış değil ses!"],
        ["an", "Belirsiz + ünlü SES", "an apple, an hour (/aʊər/), an umbrella", "H okunmuyorsa 'an'"],
        ["the", "Belirli / bilinen / tek", "the sun, the door, the book I bought", "Çoğulda da kullanılabilir"],
        ["(boş)", "Genel çoğul & sayılamayan", "Dogs are loyal. / I like coffee.", "Genellemede 'the' yok"]
      ]
    },
    examples: [
      { en: "I saw a cat. The cat was black.", tr: "Bir kedi gördüm. Kedi siyahtı.", why: "İlk cümlede herhangi bir kedi ('a'); ikinci cümlede artık bilinen aynı kedi ('the')." },
      { en: "She waited for an hour.", tr: "Bir saat bekledi.", why: "'Hour' kelimesindeki 'h' okunmaz, kelime ünlü sesle başlar — bu yüzden 'an'." },
      { en: "He goes to a university in Ankara.", tr: "Ankara'da bir üniversiteye gidiyor.", why: "'University' yazılışta 'u' ile başlasa da 'y' (/juː/) sesiyle okunur — bu yüzden 'a'." },
      { en: "Close the window, please.", tr: "Pencereyi kapat lütfen.", why: "Odada bulunan, iki tarafın da gördüğü belirli pencereden bahsediliyor." }
    ],
    mistakes: [
      { wrong: "I am studying at an university.", right: "I am studying at a university.", why: "'University' ünlü harfle yazılsa da ünsüz 'y' sesiyle başlar." },
      { wrong: "I have brother.", right: "I have a brother.", why: "Tekil sayılabilen isim ('brother') artikelsiz bırakılamaz." },
      { wrong: "I love the music in general.", right: "I love music in general.", why: "Genel kavramlardan bahsederken 'the' konmaz." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "Hangi tamlama doğrudur?",
        options: ["a) a hour", "b) an hour", "c) a honest man", "d) an university"],
        answer: 1,
        explanation: "'Hour' kelimesinde 'h' okunmadığı için ünlü sesle başlar ve 'an hour' olur."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"I bought ____ umbrella yesterday. ____ umbrella is red.\" boşlukları hangisiyle dolar?",
        options: ["a) a / The", "b) an / The", "c) the / A", "d) an / A"],
        answer: 1,
        explanation: "İlk anış belirsiz + ünlü ses ('an'), ikinci anış artık bilinen nesne ('The')."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle genel bir yargı için doğrudur?",
        options: ["a) The books are useful.", "b) A books are useful.", "c) Books are useful.", "d) Book is useful."],
        answer: 2,
        explanation: "Genel çoğul ifadelerde artikel kullanılmaz: 'Books are useful.'"
      },
      {
        id: "4",
        type: "open",
        q: "\"Bana bir kalem ver.\" cümlesini İngilizce yaz.",
        answer: "Give me a pen.",
        explanation: "Herhangi bir tekil kalem istendiği için 'a pen' kullanılır."
      }
    ]
  },
  {
    id: 6,
    title: "Yaş Sorma ve Cevaplama Mantığı",
    videoTitle: "İngilizce Yaş Sorma ve Cevaplama #6",
    videoId: "3nQt3MbulnE",
    ready: true,
    logic: [
      "Fransızca veya İspanyolca gibi dillerde yaş 'sahip olmak' (have) ile ifade edilir; Türkçede de '20 yaşındayım' deriz. İngilizcede yaş bir sahiplik değil bir durumdur — bu nedenle 'have' değil mutlaka 'to be' (am / is / are) fiili kullanılır.",
      "Soru kalıbında 'How old' bir bütün olarak cümlenin başına gelir; ardından özneye göre 'am/is/are' yerleşir. Cevapta sayıyı tek başına söylemek de, sonuna 'years old' eklemek de doğrudur; ancak yalnızca 'years' demek yanlıştır."
    ],
    table: {
      headers: ["Yapı", "Örnek", "Not"],
      rows: [
        ["Soru", "How old are you? / How old is she?", "'How old' ayrılmaz"],
        ["Kısa cevap", "I'm 22. / She's 19.", "Günlük dilde en yaygın"],
        ["Tam cevap", "I am 22 years old.", "'years old' ikisi birlikte kullanılır"]
      ]
    },
    examples: [
      { en: "How old is your brother?", tr: "Erkek kardeşin kaç yaşında?", why: "'Your brother' tekil olduğu için 'is' kullanılır." },
      { en: "I am twenty years old.", tr: "Yirmi yaşındayım.", why: "Yaş bir durum olduğu için 'am' kullanılır; 'I have 20 years' denmez." },
      { en: "This house is 400 years old.", tr: "Bu ev 400 yaşında.", why: "Reader at Work (Longleat House) metnindeki gibi cansızların yaşı da 'is + sayı + years old' ile verilir." },
      { en: "They are both 18.", tr: "İkisi de 18 yaşında.", why: "Çoğul özne + 'are' + sayı." }
    ],
    mistakes: [
      { wrong: "I have 21 years old.", right: "I am 21 years old.", why: "İngilizcede yaş için 'have' değil 'am/is/are' kullanılır." },
      { wrong: "She is 15 years.", right: "She is 15. / She is 15 years old.", why: "'Years' kelimesi 'old' olmadan tek başına bırakılmaz." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "Hangi cümle doğrudur?",
        options: ["a) I have 20 years.", "b) I am 20 years.", "c) I am 20 years old.", "d) I old 20 years."],
        answer: 2,
        explanation: "Yaş 'am/is/are' ile ve gerekiyorsa 'years old' kalıbıyla ifade edilir."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"____ old is this building?\" boşluğuna hangisi gelir?",
        options: ["a) What", "b) How", "c) Who", "d) Which"],
        answer: 1,
        explanation: "Yaş sorma kalıbı her zaman 'How old' şeklindedir."
      },
      {
        id: "3",
        type: "mcq",
        q: "Bir kız çocuğun yaşını sorarken hangisi doğrudur?",
        options: ["a) How old are she?", "b) How old does she?", "c) How old is she?", "d) How she is old?"],
        answer: 2,
        explanation: "Tekil özne 'she' için 'is' kullanılır ve öznenin önüne geçer."
      },
      {
        id: "4",
        type: "open",
        q: "\"25 yaşındayım.\" cümlesini İngilizce yaz.",
        answer: "I am 25. / I'm 25. / I am 25 years old. / I'm 25 years old.",
        explanation: "'I am + sayı (+ years old)'."
      }
    ]
  },
  {
    id: 7,
    title: "Nereli Olduğunu Sorma ve Cevaplama (From & Milliyetler)",
    videoTitle: "İngilizce Nereli Olduğunu Sorma ve Cevaplama #7",
    videoId: "uouSt84NSJg",
    ready: true,
    logic: [
      "İngilizcede 'nereli' kavramı tek bir kelime değil, 'Where ... from?' kalıbıyla ('nereden') kurulur. Günlük İngilizcede 'from' edatı cümlenin en sonunda kalır: 'Where are you from?'.",
      "Cevap vermenin iki yolu vardır: 'from + ÜLKE/ŞEHİR' (I'm from Turkey / Konya) veya doğrudan 'MİLLİYET SIFATI' (I'm Turkish). İkisini karıştırmak ('I'm from Turkish') en yaygın hatadır."
    ],
    table: {
      headers: ["Yapı", "Örnek", "Kural"],
      rows: [
        ["from + ülke/şehir", "I'm from Japan. / He's from Izmir.", "Yer ismi gelir, artikel yok (istisna: the USA, the UK)"],
        ["milliyet sıfatı", "I'm Japanese. / She's Turkish.", "'from' KULLANILMAZ, ilk harf büyük yazılır"]
      ]
    },
    examples: [
      { en: "Where are you from?", tr: "Nerelisin?", why: "'from' cümlenin sonunda kalır; 'From where...' günlük konuşmada doğal değildir." },
      { en: "She is from the United States.", tr: "O Amerika Birleşik Devletleri'nden.", why: "İçinde 'States, Kingdom, Republic' gibi tür adı geçen ülkeler 'the' alır." },
      { en: "We are Turkish.", tr: "Biz Türküz.", why: "Milliyet sıfatı kullanıldığında 'from' konmaz ve büyük harfle başlar." },
      { en: "Are they from Germany?", tr: "Onlar Almanyalı mı?", why: "Evet/hayır sorusunda 'are' başa gelir, 'from' sonda kalır." }
    ],
    mistakes: [
      { wrong: "I am from Turkish.", right: "I am from Turkey. / I am Turkish.", why: "'from' ardından ülke/şehir adı gelir; milliyet sıfatıyla 'from' kullanılmaz." },
      { wrong: "He is from usa.", right: "He is from the USA.", why: "Birleşik devlet/krallık adları ('the USA', 'the UK') büyük harf ve 'the' ile yazılır." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "Hangi cümle doğrudur?",
        options: ["a) She is from Turkish.", "b) She is from Turkey.", "c) She from Turkey.", "d) She is Turkey."],
        answer: 1,
        explanation: "'from' edatından sonra ülke adı ('Turkey') gelmelidir."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"Where ____ he from?\" boşluğuna hangisi gelir?",
        options: ["a) are", "b) do", "c) is", "d) am"],
        answer: 2,
        explanation: "Tekil özne 'he' için 'is' kullanılır."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi ülke adının önünde 'the' kullanılır?",
        options: ["a) Turkey", "b) France", "c) Japan", "d) UK"],
        answer: 3,
        explanation: "İçinde Kingdom / States gibi ifade geçen ülkeler 'the UK', 'the USA' şeklinde söylenir."
      },
      {
        id: "4",
        type: "open",
        q: "\"Nerelisin?\" sorusunu İngilizce yaz.",
        answer: "Where are you from?",
        explanation: "'Where + are + you + from?'."
      }
    ]
  },
  {
    id: 8,
    title: "Renkleri Sorma ve Sıfat Dizilimi",
    videoTitle: "İngilizcede Renkler Nasıl Sorulur? #8",
    videoId: "4fxUhYOBu5k",
    ready: true,
    logic: [
      "Renkler İngilizcede birer sıfattır; Türkçedeki gibi isimden önce gelirler ('a red car' = 'kırmızı bir araba') ama asla çoğul eki almazlar ('red cars', 'reds cars' değil!).",
      "Bir şeyin rengini sormanın en doğal yolu 'What color is/are ...?' kalıbıdır. Bu yapıda da 'What color' bir bütün hâlinde başa gelir; ardından tekilse 'is', çoğulsa 'are' kullanılır."
    ],
    table: {
      headers: ["Durum", "Soru", "Cevap"],
      rows: [
        ["Tekil nesne", "What color is your car?", "It is blue. / It's a blue car."],
        ["Çoğul nesne", "What color are her eyes?", "They are green."],
        ["Favori renk", "What is your favorite color?", "My favorite color is dark blue."]
      ]
    },
    examples: [
      { en: "What color is the book?", tr: "Kitabın rengi ne?", why: "Tekil nesne için 'is' kullanılır." },
      { en: "They are wearing black shoes.", tr: "Siyah ayakkabılar giyiyorlar.", why: "İsim ('shoes') çoğul olsa bile sıfat ('black') çoğul eki almaz." },
      { en: "I have a light green jacket.", tr: "Açık yeşil bir ceketim var.", why: "Açık ton için 'light', koyu ton için 'dark' rengin önüne gelir." },
      { en: "What color are those chairs?", tr: "Şu sandalyelerin rengi ne?", why: "'Those chairs' çoğuldur; 'are' kullanılır." }
    ],
    mistakes: [
      { wrong: "I like blues cars.", right: "I like blue cars.", why: "İngilizcede sıfatlar (renkler dahil) çoğul eki almaz." },
      { wrong: "It is a car red.", right: "It is a red car.", why: "Sıfat daima nitelediği isimden önce gelir." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"What color ____ your shoes?\" boşluğuna hangisi gelir?",
        options: ["a) is", "b) are", "c) am", "d) do"],
        answer: 1,
        explanation: "'Shoes' çoğul olduğu için 'are' kullanılır."
      },
      {
        id: "2",
        type: "mcq",
        q: "Hangi tamlama doğrudur?",
        options: ["a) two reds apples", "b) two apples red", "c) two red apples", "d) red two apples"],
        answer: 2,
        explanation: "Sayı + sıfat (eksiz) + çoğul isim: 'two red apples'."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"Açık mavi\" nasıl söylenir?",
        options: ["a) open blue", "b) light blue", "c) blue light", "d) high blue"],
        answer: 1,
        explanation: "Türkçedeki 'açık' ton karşılığı İngilizcede 'open' değil 'light'tır (koyu = 'dark')."
      },
      {
        id: "4",
        type: "open",
        q: "\"Çantan ne renk?\" sorusunu İngilizce yaz.",
        answer: "What color is your bag? / What colour is your bag?",
        explanation: "'What color + is + your bag?' (Amerikan: color, İngiliz: colour)."
      }
    ]
  },
  {
    id: 9,
    title: "Meslekler ve Tekil İsimlerde Artikel Zorunluluğu",
    videoTitle: "İngilizce Meslekler Konu Anlatımı #9",
    videoId: "tW377G5O23s",
    ready: true,
    logic: [
      "Türkçede 'Ben öğretmenim.' derken 'bir' kelimesini kullanmayız. İngilizcede ise meslekler tekil ve sayılabilen isim oldukları için önlerinde MUTLAKA 'a' veya 'an' artikeli olmalıdır ('I am a teacher', 'She is an engineer').",
      "Çoğul olduğunda ise 'a/an' tamamen düşer ve mesleğe '-s' eklenir ('They are engineers'). Meslek sormanın en yaygın yolu 'What do you do?' ('Ne iş yaparsın?') kalıbıdır."
    ],
    table: {
      headers: ["Durum", "Örnek", "Kural"],
      rows: [
        ["Tekil (ünsüz ses)", "He is a doctor.", "'a' zorunlu"],
        ["Tekil (ünlü ses)", "She is an architect.", "'an' zorunlu"],
        ["Çoğul", "We are students.", "'a/an' yok, isim çoğul"],
        ["Meslek sorusu", "What do you do? / What does she do?", "Günlük en doğal kalıp"]
      ]
    },
    examples: [
      { en: "My father is an engineer.", tr: "Babam bir mühendis.", why: "'Engineer' ünlü sesle başlar; tekil meslekte 'an' zorunludur." },
      { en: "What does Mary do?", tr: "Mary ne iş yapar?", why: "Reader at Work (Jim) metnindeki soru: tekil üçüncü şahısta meslek sorusu 'What does ... do?' ile kurulur." },
      { en: "Both of my sisters are nurses.", tr: "İki kız kardeşim de hemşire.", why: "Çoğul meslekte 'a/an' düşer ve '-s' eki eklenir." },
      { en: "I want to be a dentist.", tr: "Diş hekimi olmak istiyorum.", why: "'Be' fiilinden sonra gelen tekil meslek de 'a' ister." }
    ],
    mistakes: [
      { wrong: "I am teacher.", right: "I am a teacher.", why: "İngilizcede tekil meslek adının önünde 'a / an' bırakılmak zorundadır." },
      { wrong: "They are a doctors.", right: "They are doctors.", why: "'a' yalnızca tekil içindir; çoğul meslekte artikel kullanılmaz." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "Hangi cümle doğrudur?",
        options: ["a) He is engineer.", "b) He is a engineer.", "c) He is an engineer.", "d) He are an engineer."],
        answer: 2,
        explanation: "Tekil meslek + ünlü ses ('engineer') olduğu için 'an engineer' doğrudur."
      },
      {
        id: "2",
        type: "mcq",
        q: "Birinin mesleğini sormanın en doğal yolu hangisidir?",
        options: ["a) What do you do?", "b) Where are you do?", "c) Who is your job?", "d) How do you work?"],
        answer: 0,
        explanation: "Günlük İngilizcede meslek sorusu 'What do you do?' kalıbıyla sorulur."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"My parents are ____.\" boşluğuna hangisi gelmelidir?",
        options: ["a) a teacher", "b) teacher", "c) teachers", "d) an teacher"],
        answer: 2,
        explanation: "'My parents' çoğul olduğu için artikelsiz çoğul isim ('teachers') gerekir."
      },
      {
        id: "4",
        type: "open",
        q: "\"Annem bir doktor.\" cümlesini İngilizce yaz.",
        answer: "My mother is a doctor. / My mom is a doctor.",
        explanation: "Tekil meslek 'doctor' önünde 'a' zorunludur."
      }
    ]
  },
  {
    id: 10,
    title: "İşaret Sıfatları ve Zamirleri (This, That, These, Those)",
    videoTitle: "This, That, These, Those Konu Anlatımı #10",
    videoId: "NYYMfTDZP4c",
    ready: true,
    logic: [
      "Türkçede yakın/orta/uzak için 'bu / şu / o' ayrımı yaparız; çoğul yapmak istediğimizde ayrı ek getiririz ('bu-nlar'). İngilizce tek bir 2×2 matris kullanır: yalnızca iki eksen sorar — (1) Yakın mı uzak mı? (2) Tekil mi çoğul mu?",
      "Bu 4 kelime hem ismin önünde (işaret sıfatı: 'this book') hem de tek başına (işaret zamiri: 'This is a book') kullanılabilir. Yakınlık yalnızca fiziksel mesafe değil, zamandaki yakınlık ('this morning' vs 'that day') da olabilir."
    ],
    table: {
      headers: ["", "Tekil (+ is)", "Çoğul (+ are)"],
      rows: [
        ["Yakın (elinin altında / şimdi)", "this (bu)", "these (bunlar)"],
        ["Uzak (ileride / geçmişte)", "that (şu / o)", "those (şunlar / onlar)"]
      ]
    },
    examples: [
      { en: "This is my desk.", tr: "Bu benim masam.", why: "Yakında ve tekil olduğu için 'this + is' seçilir." },
      { en: "Those mountains are very high.", tr: "Şu dağlar çok yüksek.", why: "Uzakta ve çoğul olduğu için 'those + are' kullanılır." },
      { en: "Are these your glasses?", tr: "Bunlar senin gözlüklerin mi?", why: "Gözlük İngilizcede çoğul kabul edilir ('glasses'); yakındaysa 'these + are'." },
      { en: "I remember that summer.", tr: "O yazı hatırlıyorum.", why: "Zamanda uzak (geçmiş) bir döneme işaret ederken de 'that' kullanılır." }
    ],
    mistakes: [
      { wrong: "This books are mine.", right: "These books are mine.", why: "'Books' çoğul olduğu için tekil 'this' değil çoğul 'these' gerekir." },
      { wrong: "Those is my friend.", right: "That is my friend.", why: "'My friend' tekildir; uzak tekil işareti 'that + is' olmalıdır." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "Uzakta duran birden fazla kuşu işaret ederken hangisi kullanılır?",
        options: ["a) This", "b) That", "c) These", "d) Those"],
        answer: 3,
        explanation: "Uzak + çoğul = 'those'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"____ are my keys right here.\" boşluğuna hangisi gelir?",
        options: ["a) This", "b) That", "c) These", "d) Those"],
        answer: 2,
        explanation: "'Right here' yakınlık, 'keys' ve 'are' çoğulluk bildirir → 'These'."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle doğrudur?",
        options: ["a) This shoes are new.", "b) These shoes are new.", "c) These shoe is new.", "d) That shoes are new."],
        answer: 1,
        explanation: "Çoğul 'shoes' ile çoğul işaret sıfatı 'These' ve 'are' uyumlu olmalıdır."
      },
      {
        id: "4",
        type: "open",
        q: "\"Şu ev çok büyük.\" cümlesini İngilizce yaz.",
        answer: "That house is very big.",
        explanation: "Uzak + tekil = 'that house' + 'is very big'."
      }
    ]
  },
  {
    id: 11,
    title: "Yer Edatları (In, On, At, Below, Under)",
    videoTitle: "İngilizce Yer Edatları Konusu (In, On, At…) #11",
    videoId: "dBYKwJRd5qk",
    ready: true,
    mergedTips: ["BELOW Nasıl Kullanılır? (60 sn)", "UNDER Nasıl Kullanılır? (60 sn)"],
    logic: [
      "Türkçede 'odada, masada, kapıda' derken üçüne de aynı '-de / -da' ekini takarız. İngilizce ise mekânı geometrik bir mercekle üç boyuta ayırır: 'in' üç boyutlu kapalı/sınırlı bir alanın içi (kutu, oda, şehir, ülke), 'on' iki boyutlu bir yüzey veya çizgi (masa, duvar, cadde, ekran), 'at' ise haritadaki tek bir nokta ya da işlevsel konumdur (kapı, durak, tam adres, okulda/işte bulunma).",
      "'Under' ile 'below' ikisi de 'altında' diye çevrilir ama zihinsel resimleri farklıdır. 'Under' tam dikey olarak bir şeyin altını ve çoğunlukla onunla örtülmeyi anlatır ('the cat is under the table', 'under the blanket'). 'Below' ise bir ölçekte, seviyede veya referans çizgisinin daha aşağısında olmayı anlatır; tam altında olması şart değildir ('below zero', 'the text below', 'below sea level')."
    ],
    table: {
      headers: ["Edat", "Zihinsel Resim", "Örnekler", "Dikkat"],
      rows: [
        ["in", "3B — kapalı alan / sınır içi", "in the box, in a room, in Ankara, in the car", "Araba ve takside eğilip içine girersin → 'in'"],
        ["on", "2B — yüzey / çizgi / platform", "on the table, on the wall, on the bus, on TV", "Yürünebilen toplu taşıma → 'on'"],
        ["at", "0B — nokta / buluşma / işlev", "at the door, at the bus stop, at 10 King St, at home", "Sadece 'binanın içi' vurgulanırsa 'in the school'"],
        ["under", "Tam altında / örtülü", "under the bed, under the bridge, under a tree", "Dikey hiza ve fiziksel örtme hissi"],
        ["below", "Daha düşük seviye / eşik altı", "below zero, below average, the photo below", "Sıcaklık, puan, sayfa konumu ve soyut ölçek"]
      ]
    },
    examples: [
      { en: "Your keys are on the kitchen table, not in the drawer.", tr: "Anahtarların çekmecenin içinde değil, mutfak masasının üstünde.", why: "Masa düz bir yüzeydir ('on'); çekmece ise etrafı çevrili 3B bir alandır ('in')." },
      { en: "I am waiting at the bus stop.", tr: "Otobüs durağında bekliyorum.", why: "Durak haritada işaretlenen belirli bir buluşma noktası olduğu için 'at' kullanılır." },
      { en: "The cat is sleeping under the sofa.", tr: "Kedi koltuğun altında uyuyor.", why: "Tam dikey olarak koltuğun altında ve örtülü durumda olduğu için 'under' uygundur." },
      { en: "Last night the temperature dropped below zero.", tr: "Dün gece sıcaklık sıfırın altına düştü.", why: "Fiziksel bir nesnenin altı değil, sayısal bir seviye/ölçek karşılaştırması olduğu için 'below' seçilir." }
    ],
    mistakes: [
      { wrong: "The picture is in the wall.", right: "The picture is on the wall.", why: "Duvar bir yüzeydir; tablo duvarın içine gömülü değil yüzeyine asılıdır → 'on'." },
      { wrong: "It is five degrees under zero.", right: "It is five degrees below zero.", why: "Sıcaklık, rakım ve skor gibi ölçeklerde 'under' değil 'below' kullanılır." },
      { wrong: "I am in the bus stop.", right: "I am at the bus stop.", why: "Otobüs durağı kapalı bir oda değil, konum noktasıdır → 'at'." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "Hangi cümle yer edatı mantığına göre doğrudur?",
        options: ["a) The clock is in the wall.", "b) The clock is on the wall.", "c) The clock is at the wall.", "d) The clock is under the wall."],
        answer: 1,
        explanation: "Duvar bir yüzey olduğu için üzerine asılan nesnelerle 'on' kullanılır."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"Please read the instructions ____ the page.\" boşluğuna hangisi en uygundur?",
        options: ["a) under", "b) on", "c) below", "d) at"],
        answer: 2,
        explanation: "Sayfada daha aşağıda yer alan metin/seviye için 'below' kullanılır ('at the bottom of' da mümkündür; verilenlerde 'below')."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"She is ____ the car, and he is ____ the train.\" boşlukları hangisiyle dolar?",
        options: ["a) on / in", "b) at / in", "c) in / on", "d) on / at"],
        answer: 2,
        explanation: "Özel araba içine eğilip oturulan dar hacimdir ('in'); tren içinde yürünebilen platformdur ('on')."
      },
      {
        id: "4",
        type: "open",
        q: "\"Köpek masanın altında.\" cümlesini İngilizce yaz.",
        answer: "The dog is under the table.",
        explanation: "Tam dikey olarak bir nesnenin altında olma durumu 'under' ile kurulur."
      }
    ]
  },
  {
    id: 12,
    title: "Aitlik: 's ve Of Arasındaki Fark",
    videoTitle: "İngilizce Aitlik of ve 's Arasındaki Fark #12",
    videoId: "NN6g5UJ1GuA",
    ready: true,
    mergedTips: ["Of Nasıl Kullanılır? (60 sn)"],
    logic: [
      "Türkçede 'Ali'nin arabası' ile 'odanın kapısı' aynı ek mantığıyla kurulur ve sahip her zaman önde durur. İngilizce ise canlı-cansız ayrımı yapar: insanlar, hayvanlar ve zaman ifadeleri ('yesterday's news') için Türkçedeki sıraya benzeyen 's yapısı kullanılır (Ali's car). Cansız nesneler, soyut kavramlar ve parça-bütün ilişkileri için ise 'of' kullanılır ve sıra TERSİNE döner: önce parça, sonra bütün ('the door of the room').",
      "'s kullanırken en önemli yazım kuralı kesme işaretinin yeridir. Tekil isimde 's (the student's book = bir öğrencinin kitabı), '-s' ile biten düzenli çoğul isimde ise sadece kesme işareti ' eklenir (the students' books = öğrencilerin kitapları). Düzensiz çoğullarda '-s' olmadığı için yeniden 's gelir (children's toys)."
    ],
    table: {
      headers: ["Durum", "Yapı", "Örnek", "Sıra"],
      rows: [
        ["Tekil canlı / özel isim", "isim + 's + sahip olunan", "Ayşe's bag, the cat's tail", "Sahip → Nesne (TR gibi)"],
        ["Düzenli çoğul canlı (-s)", "isim + ' + sahip olunan", "my parents' house, teachers' room", "İkinci 's' eklenmez"],
        ["Düzensiz çoğul canlı", "isim + 's + sahip olunan", "women's shoes, children's room", "Kelime 's' ile bitmediği için 's"],
        ["Zaman / kurum", "zaman + 's + isim", "today's lesson, yesterday's match", "İstisnai canlı benzeri kullanım"],
        ["Cansız / parça-bütün", "parça + of + bütün", "the roof of the house, the end of the film", "Nesne → Sahip (TR'nin tersi)"]
      ]
    },
    examples: [
      { en: "This is my brother's bicycle.", tr: "Bu erkek kardeşimin bisikleti.", why: "Sahip tekil bir insan olduğu için 's ile Türkçedeki sahip → nesne sırası korunur." },
      { en: "The legs of the chair are broken.", tr: "Sandalyenin bacakları kırık.", why: "Sandalye cansız bir nesne ve 'bacaklar' onun parçası olduğu için ters sırayla 'of' kullanılır." },
      { en: "The students' exam results are ready.", tr: "Öğrencilerin sınav sonuçları hazır.", why: "'Students' zaten çoğul '-s' eki aldığı için sadece kesme işareti konur." },
      { en: "Did you read today's newspaper?", tr: "Bugünün gazetesini okudun mu?", why: "Zaman ifadeleri (today, yesterday, tomorrow, next week) İngilizcede 's alabilir." }
    ],
    mistakes: [
      { wrong: "The room's door is open.", right: "The door of the room is open.", why: "Cansız parça-bütün ilişkilerinde 's yerine 'of' tercih edilir." },
      { wrong: "The car of Ali is red.", right: "Ali's car is red.", why: "İnsan ve özel isimlerle sahiplik 'of' değil 's ile kurulur." },
      { wrong: "My parent's house (iki ebeveyn için)", right: "My parents' house.", why: "Çoğul 'parents' kelimesinde kesme işareti 's' harfinden SONRA gelmelidir." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"Kitabın kapağı\" ifadesinin en doğal İngilizcesi hangisidir?",
        options: ["a) the book's cover", "b) the cover of the book", "c) cover the book of", "d) of the book cover"],
        answer: 1,
        explanation: "Cansız nesnelerde parça-bütün ilişkisi 'parça + of + bütün' şeklinde kurulur."
      },
      {
        id: "2",
        type: "mcq",
        q: "Birden fazla öğretmene ait odayı yazarken hangisi doğrudur?",
        options: ["a) the teacher's room", "b) the teachers room", "c) the teachers' room", "d) the room of teachers's"],
        answer: 2,
        explanation: "Düzenli çoğul 'teachers' sonuna yalnızca kesme işareti (') eklenir."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi ifade doğrudur?",
        options: ["a) childrens' books", "b) the books of child", "c) children's books", "d) the child books"],
        answer: 2,
        explanation: "'Children' düzensiz çoğuldur ve -s ile bitmez; bu nedenle 's eklenir."
      },
      {
        id: "4",
        type: "open",
        q: "\"Filmin sonu\" ifadesini İngilizce yaz.",
        answer: "the end of the film / the end of the movie",
        explanation: "Cansız/soyut bütünlükte 'parça + of + bütün' sırası uygulanır."
      }
    ]
  },
  {
    id: 13,
    title: "Sayılar",
    videoTitle: "İngilizce Sayılar Konu Anlatımı #13",
    videoId: "UwmBhNP8qFU",
    ready: true,
    logic: [
      "İngilizce sayılarda en sık karıştırılan nokta '-teen' (13–19) ile '-ty' (30–90) arasındaki vurgudur. '-teen' ekli sayılarda vurgu SON hecededir (thirTEEN), '-ty' ekli onluklarda ise vurgu İLK hecededir (THIRty). Yazılı iletişimde ve telefonda tek bir vurgu hatası 15 yerine 50 anlaşılmasına yol açar.",
      "Sayılar yalnızca 'kaç tane?' (cardinal: one, two, three) demek için kullanılmaz; tarihler ve katlarda sıra sayıları (ordinal: first, second, third, fourth), yılları ikişerli bölme (1995 → nineteen ninety-five), telefon numaralarını tek tek okuma ('0' → oh, tekrarlanan → double) ve ondalıklarda virgül değil NOKTA ('point') kullanma kuralları günlük İngilizcenin temelidir."
    ],
    table: {
      headers: ["Kullanım", "Kural", "Örnek"],
      rows: [
        ["-teen vs -ty", "Son hece (-TEEN) vs İlk hece (-TY)", "fifTEEN (15) / FIFty (50)"],
        ["Sıra sayıları", "1st, 2nd, 3rd özel; çoğu +th", "first, second, third, fifth, twelfth, twentieth"],
        ["Yıllar", "İki basamaklı iki gruba böl", "1995 → nineteen ninety-five · 2024 → twenty twenty-four"],
        ["Telefon / oda", "Tek tek oku; 0 = oh", "0532 441 → oh five three two double four one"],
        ["Ondalık sayılar", "Virgül değil 'point'; sonrası tek tek", "3.14 → three point one four (fourteen değil!)"],
        ["Büyük sayılar", "hundred/thousand/million tekil kalır", "two hundred (two hundreds DEĞİL!)"]
      ]
    },
    examples: [
      { en: "My office is on the third floor.", tr: "Ofisim üçüncü katta.", why: "Kat ve sıra belirtirken 'three' değil sıra sayısı 'third' ve önünde 'the' kullanılır." },
      { en: "He was born in nineteen eighty-seven.", tr: "1987 yılında doğdu.", why: "1900'lü yıllar '19 + 87' olarak iki parça halinde okunur." },
      { en: "The ticket costs fifteen dollars, not fifty.", tr: "Bilet elli değil on beş dolar.", why: "Vurgu farkı anlamı tamamen değiştirir: fifTEEN (15) vs FIFty (50)." },
      { en: "Water freezes at zero point zero degrees.", tr: "Su sıfır virgül sıfır derecede donar.", why: "İngilizcede ondalık ayracı noktadır ve 'point' olarak okunur." }
    ],
    mistakes: [
      { wrong: "There are two hundreds people here.", right: "There are two hundred people here.", why: "Önünde belirli bir sayı varsa hundred/thousand/million çoğul '-s' almaz (yalnızca belirsiz 'hundreds of people' derken alır)." },
      { wrong: "3.15 = three point fifteen", right: "three point one five", why: "Noktadan sonraki rakamlar bütün olarak değil tek tek okunur." },
      { wrong: "I live on the three floor.", right: "I live on the third floor.", why: "Kat numaraları sayma sayısıyla değil sıra sayısıyla ('third') söylenir." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "Hangi yazım/okunuş doğrudur?",
        options: ["a) five hundreds students", "b) five hundred students", "c) five hundred student", "d) fifth hundred students"],
        answer: 1,
        explanation: "Belirli bir sayıdan sonra 'hundred' tekil kalır, isim ('students') çoğul olur."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"1998\" yılı İngilizcede en doğal nasıl okunur?",
        options: ["a) one nine nine eight", "b) nineteen and ninety-eight", "c) nineteen ninety-eight", "d) nineteen eight nine"],
        answer: 2,
        explanation: "Dört haneli yıllar ikişerli gruplara bölünerek okunur: 19 (nineteen) + 98 (ninety-eight)."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi sıra sayısı (ordinal) DOĞRU yazılmıştır?",
        options: ["a) 2th (second)", "b) 3th (third)", "c) 1st (first)", "d) 5nd (fifth)"],
        answer: 2,
        explanation: "1 → 1st (first), 2 → 2nd (second), 3 → 3rd (third), 5 → 5th (fifth)."
      },
      {
        id: "4",
        type: "open",
        q: "\"2.45\" ondalık sayısının İngilizce okunuşunu yaz.",
        answer: "two point four five",
        explanation: "Ondalık ayracı 'point' olarak okunur ve noktadan sonraki rakamlar tek tek söylenir."
      }
    ]
  },
  {
    id: 14,
    title: "Saat Söyleme",
    videoTitle: "İngilizce Saat Söyleme #14",
    videoId: "8FMnLlxx5T4",
    ready: true,
    logic: [
      "İngilizcede saat söylemenin iki net sistemi vardır: (1) Dijital okuma (gördüğünü soldan sağa söyle: 10:20 → 'ten twenty'), (2) Analog okuma (önce dakika, sonra yön: 'past' veya 'to', sonra saat). Analog sistemde kadranı ortadan ikiye böleriz: 1–30. dakikalar içinde bulunulan saati 'geçmiştir' ('past'), 31–59. dakikalar ise BİR SONRAKİ saate 'vardır' ('to').",
      "En sık yapılan hata Türkçedeki 'buçuk' alışkanlığını 'to' ile karıştırmaktır: 07:30 İngilizcede 'half past seven' (yediyi yarım geçiyor) demektir — bir sonraki saate yarım var denmez! Ayrıca 'o'clock' yalnızca tam saatlerde (08:00) kullanılır ve bir eylemin saat kaçta olduğunu söylerken önüne 'at' edatı getirilir ('at 7:30')."
    ],
    table: {
      headers: ["Saat", "Analog Sistem", "Dijital Sistem", "Kural"],
      rows: [
        ["08:00", "eight o'clock", "eight (a.m.)", "'o'clock' sadece tam saatte"],
        ["08:15", "a quarter past eight", "eight fifteen", "15 dk = (a) quarter"],
        ["08:30", "half past eight", "eight thirty", "30 dk = half past + MEVCUT saat"],
        ["08:40", "twenty to nine", "eight forty", "60-40 = 20 dk var → BİR SONRAKİ saat"],
        ["08:45", "a quarter to nine", "eight forty-five", "15 dk var → nine"],
        ["08:05", "five past eight", "eight oh five", "Tek haneli dakika dijitalde 'oh' ile"]
      ]
    },
    examples: [
      { en: "What time is it? — It's half past nine.", tr: "Saat kaç? — Saat dokuz buçuk.", why: "Yarım saat daima mevcut saati 'past' ile geçer: 'half past nine'." },
      { en: "The train leaves at a quarter to seven.", tr: "Tren altıyı kırk beş geçe (yediye çeyrek kala) kalkıyor.", why: "45. dakika 7'ye 15 dakika kaldığını gösterir; saatlerin önünde 'at' edatı zorunludur." },
      { en: "Our meeting starts at ten oh five a.m.", tr: "Toplantımız sabah 10:05'te başlıyor.", why: "Dijital okumada '05' ifadesi 'oh five' şeklinde söylenir; 'a.m.' gece yarısı–öğlen arasıdır." },
      { en: "Do you have the time?", tr: "Saatiniz var mı? (Saat kaç?)", why: "Yabancı birine saati nazikçe sormanın günlük kalıbıdır." }
    ],
    mistakes: [
      { wrong: "It is eight thirty o'clock.", right: "It is eight thirty. / It is half past eight.", why: "'o'clock' yalnızca dakika 00 iken kullanılabilir." },
      { wrong: "It is ten to eight (08:50 için).", right: "It is ten to nine.", why: "'to' kullanırken şimdiki saat değil, YAKLAŞILAN bir sonraki saat yazılır." },
      { wrong: "I wake up in 7 o'clock.", right: "I wake up at 7 o'clock.", why: "Kesin saat noktalarında 'in' veya 'on' değil her zaman 'at' kullanılır." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"06:45\" analog sistemde nasıl söylenir?",
        options: ["a) a quarter past six", "b) a quarter to six", "c) a quarter to seven", "d) half to seven"],
        answer: 2,
        explanation: "45. dakika = 7'ye 15 dk (çeyrek) var → 'a quarter to seven'."
      },
      {
        id: "2",
        type: "mcq",
        q: "Hangi cümle doğrudur?",
        options: ["a) The film starts in 8:30 p.m.", "b) The film starts at eight thirty o'clock.", "c) The film starts at half past eight.", "d) The film starts on half past eight."],
        answer: 2,
        explanation: "Saatlerin önünde 'at' kullanılır ve 'half past eight' buçuklu saatlerin doğru biçimidir."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"14:15\" saati için hangisi doğrudur?",
        options: ["a) two fifteen a.m.", "b) two fifteen p.m.", "c) a quarter to two", "d) fourteen o'clock fifteen"],
        answer: 1,
        explanation: "Öğleden sonra 12:00–23:59 arası 'p.m.' ile ifade edilir."
      },
      {
        id: "4",
        type: "open",
        q: "\"Saat on buçuk.\" cümlesini İngilizce yaz (analog veya dijital).",
        answer: "It is half past ten. / It's half past ten. / It is ten thirty. / It's ten thirty.",
        explanation: "'half past ten' veya 'ten thirty' iki doğru karşılıktır."
      }
    ]
  },
  {
    id: 15,
    title: "Sıfatlar",
    videoTitle: "İngilizce Sıfatlar Konu Anlatımı #15",
    videoId: "uh_ZSEuClEk",
    ready: true,
    logic: [
      "İngilizce sıfatlar Türkçe gibi değişmez ve sade bir yapıya sahiptir: isim çoğul olsa bile sıfat ASLA çoğul eki ('-s') almaz ('tall buildings', 'talls buildings' değil). İsimden önce gelerek onu nitelerler ('a fast car') ya da 'to be, look, feel, seem, become, taste, sound' gibi bağ fiillerden (linking verbs) sonra gelerek öznenin durumunu tarif ederler ('The soup tastes good').",
      "Birden fazla sıfatı arka arkaya dizerken İngilizce zihni rastgele değil 'öznel → nesnel' bir sırayı sever: önce kişisel görüş (nice, ugly), sonra boyut (big, small), yaş (new, old), renk (black, blue) ve en son materyal (wooden, leather). Hepsini aynı anda nadiren kullanırız ama iki sıfat yan yana geldiğinde bu sıra cümleyi anında doğal kılar."
    ],
    table: {
      headers: ["Kural / Sıra", "Yapı", "Örnek"],
      rows: [
        ["İsimden önce", "a/an + sıfat + isim", "a quiet room, an expensive phone"],
        ["Bağ fiilden sonra", "özne + be/look/feel/seem + sıfat", "You look tired. / It feels cold."],
        ["Çoğulsuzluk", "sıfat değişmez + isim-s", "three black cats (blacks DEĞİL)"],
        ["Pekiştirme", "very / really / quite + sıfat", "It is really interesting."],
        ["Temel dizilim", "Görüş → Boyut → Yaş → Renk → Materyal", "a lovely small old wooden house"]
      ]
    },
    examples: [
      { en: "She bought a beautiful old leather bag.", tr: "Güzel, eski bir deri çanta aldı.", why: "Görüş (beautiful) → yaş (old) → materyal (leather) sırası doğal İngilizce dizilimidir." },
      { en: "Those exams are very difficult.", tr: "Şu sınavlar çok zor.", why: "'Exams' çoğul olsa da 'difficult' eki değişmez." },
      { en: "Your idea sounds great!", tr: "Fikrin harika geliyor (kulağa harika geliyor)!", why: "'Sound' bir bağ fiildir; ardından zarf değil sıfat ('great') gelir." },
      { en: "Is he quite happy with his new job?", tr: "Yeni işinden oldukça memnun mu?", why: "'Quite / very / really' sıfatın gücünü ayarlamak için hemen önüne konur." }
    ],
    mistakes: [
      { wrong: "We saw three bigs dogs.", right: "We saw three big dogs.", why: "İngilizcede sıfatlar hiçbir zaman çoğul eki almaz." },
      { wrong: "He has a car expensive.", right: "He has an expensive car.", why: "Sıfat daima nitelediği ismin ÖNÜNDE yer alır (ve ünlü ses nedeniyle 'an' alır)." },
      { wrong: "She looks happily today.", right: "She looks happy today.", why: "'Look' (gibi görünmek) bir durum/bağ fiilidir; zarf değil sıfat ister." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "Hangi tamlama doğal İngilizce sıfat dizilimine uygundur?",
        options: ["a) a wooden big table", "b) a big wooden table", "c) a table big wooden", "d) a bigs wooden table"],
        answer: 1,
        explanation: "Boyut ('big') materyalden ('wooden') önce gelir ve sıfat çoğul eki almaz."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"This coffee tastes ____.\" boşluğuna hangisi gelmelidir?",
        options: ["a) well", "b) nicely", "c) good", "d) goods"],
        answer: 2,
        explanation: "'Taste' bağ fiil olarak kullanıldığında durum bildiren sıfat ('good') ister."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle doğrudur?",
        options: ["a) They are goods friends.", "b) They are friends good.", "c) They are very good friends.", "d) They are very friends good."],
        answer: 2,
        explanation: "'Very' + sıfat ('good', eksiz) + çoğul isim ('friends')."
      },
      {
        id: "4",
        type: "open",
        q: "\"Küçük siyah bir kedi\" tamlamasını İngilizce yaz.",
        answer: "a small black cat / a little black cat",
        explanation: "Artikel + boyut ('small/little') + renk ('black') + isim ('cat')."
      }
    ]
  },
  {
    id: 16,
    title: "Have got / Has got",
    videoTitle: "Have got, Has got Konu Anlatımı Videosu #16",
    videoId: "0_RUWbeqUBM",
    ready: true,
    logic: [
      "'Have got / has got' sahiplik, aile/ilişki bağları, fiziksel özellikler ve hastalıklar ('I've got a headache') için kullanılan ve özellikle İngiliz İngilizcesinde yaygın bir kalıptır. Anlam olarak 'have / has' ile tamamen aynıdır; ancak dilbilgisi mekaniği farklıdır.",
      "'Have got' kalıbında 'have' yardımcı fiil gibi davranır: olumsuz ve soruyu kendi başına yapar ('I haven't got', 'Have you got?'). Amerikan İngilizcesinin tercih ettiği yalın 'have' kullanımında ise 'do / does' yardımcı fiili zorunludur ('I don't have', 'Do you have?'). Ayrıca 'have got' yalnızca şimdiki zaman durumları içindir; eylem anlamında ('have breakfast, have a shower') ve geçmiş zamanda ('had') KESİNLİKLE kullanılmaz."
    ],
    table: {
      headers: ["Özellik", "Have got / Has got (İngiliz)", "Have / Has (Amerikan / Genel)"],
      rows: [
        ["Olumlu (I/you/we/they)", "I have got (I've got) a bike.", "I have a bike."],
        ["Olumlu (he/she/it)", "She has got (She's got) blue eyes.", "She has blue eyes."],
        ["Olumsuz", "haven't got / hasn't got", "don't have / doesn't have"],
        ["Soru", "Have you got...? / Has he got...?", "Do you have...? / Does he have...?"],
        ["Eylem & Geçmiş zaman", "KULLANILMAZ!", "had a car / have lunch / had a shower"]
      ]
    },
    examples: [
      { en: "Have you got a minute? I need your help.", tr: "Bir dakikan var mı? Yardımına ihtiyacım var.", why: "'Have got' kalıbında 'do' kullanılmaz; doğrudan 'Have' öznenin önüne geçer." },
      { en: "My sister hasn't got a driving license yet.", tr: "Kız kardeşimin henüz ehliyeti yok.", why: "Üçüncü tekil şahısta olumsuz biçim 'hasn't got' olur ('doesn't have got' denmez!)." },
      { en: "I usually have breakfast at eight.", tr: "Genellikle saat sekizde kahvaltı yaparım.", why: "Kahvaltı yapmak bir eylemdir (sahiplik değil); burada 'have got' kullanılamaz." },
      { en: "When I was a child, I had a dog.", tr: "Çocukken bir köpeğim vardı.", why: "Geçmiş zamanda sahiplik her zaman 'had' ile kurulur; 'had got' günlük İngilizcede doğru değildir." }
    ],
    mistakes: [
      { wrong: "Do you have got a pen?", right: "Have you got a pen? / Do you have a pen?", why: "'do' ile 'got' aynı soruda birleşmez; iki sistemden yalnızca birini seç." },
      { wrong: "He hasn't a car. / He doesn't have got a car.", right: "He hasn't got a car. / He doesn't have a car.", why: "'have got' → 'hasn't got'; yalın 'have' → 'doesn't have'." },
      { wrong: "She is having got a shower.", right: "She is having a shower.", why: "Eylem bildiren 'have' yapılarında 'got' yer almaz." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "Hangi soru cümlesi dilbilgisi açısından doğrudur?",
        options: ["a) Do you have got any brothers?", "b) Have you got any brothers?", "c) Are you have got any brothers?", "d) Does he has got a sister?"],
        answer: 1,
        explanation: "'Have got' sorusunda yardımcı fiil 'do' kullanılmaz; 'Have' doğrudan başa gelir."
      },
      {
        id: "2",
        type: "mcq",
        q: "Hangi cümlede 'have got' KULLANILAMAZ?",
        options: ["a) I've got a cold.", "b) She has got long hair.", "c) We usually have got dinner at 7.", "d) They haven't got enough time."],
        answer: 2,
        explanation: "'Akşam yemeği yemek' bir eylemdir, sahiplik değil; doğru cümle 'We usually have dinner at 7.' olmalıdır."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"My uncle ____ a farm in the countryside.\" (Amerikan/yalın 'have' olumsuz değil olumlu, doğru uyum)",
        options: ["a) have got", "b) has", "c) don't have", "d) is got"],
        answer: 1,
        explanation: "Tekil özne 'my uncle' (he) için olumlu biçim 'has' (veya 'has got') olur."
      },
      {
        id: "4",
        type: "open",
        q: "\"Onun bir köpeği yok.\" (erkek) cümlesini 'hasn't got' veya 'doesn't have' ile yaz.",
        answer: "He hasn't got a dog. / He has not got a dog. / He doesn't have a dog. / He does not have a dog.",
        explanation: "'hasn't got' (İngiliz) veya 'doesn't have' (Amerikan/genel) ikisi de doğrudur."
      }
    ]
  },
  {
    id: 17,
    title: "There is / There are",
    videoTitle: "İngilizce There is, There are Konusu #17",
    videoId: "2wIDfIxUL88",
    ready: true,
    logic: [
      "Türkçede hem 'Arabam var' (sahiplik) hem de 'Masada kitap var' (bir yerde bulunma/varoluş) cümleleri aynı 'var' kelimesiyle biter. Bu yüzden Türk öğrenciler sık sık 'I have a park near my house' ya da 'My city has very crowded' gibi hatalar yapar. İngilizcede bu iki kavram KESKİN biçimde ayrılır: bir şeye SAHİP OLMAK için 'have / has', bir yerde bir şeyin BULUNDUĞUNU söylemek için ise 'There is / There are' kullanılır.",
      "'There is' mi 'There are' mı seçimi cümlenin başındaki 'there' kelimesine göre değil, ARKADAN gelen asıl isme göre yapılır: tekil veya sayılamayan isim varsa 'There is', çoğul isim varsa 'There are'. Buradaki 'there' 'orada' anlamına gelmez; sadece İngilizcenin öznesiz cümle kuramama kuralını dolduran bir başlangıç aracıdır."
    ],
    table: {
      headers: ["İsim Türü", "Olumlu", "Olumsuz", "Soru"],
      rows: [
        ["Tekil sayılabilen", "There is (There's) a cat.", "There isn't a cat.", "Is there a cat?"],
        ["Sayılamayan", "There is some milk.", "There isn't any milk.", "Is there any milk?"],
        ["Çoğul sayılabilen", "There are two chairs.", "There aren't any chairs.", "Are there any chairs?"]
      ]
    },
    examples: [
      { en: "There is a nice café across the street.", tr: "Caddenin karşısında güzel bir kafe var.", why: "Kafenin bir yerde bulunduğundan söz edildiği için 'have' değil 'There is + tekil isim' kullanılır." },
      { en: "There are many parks in this city.", tr: "Bu şehirde birçok park var.", why: "'Many parks' çoğul olduğu için 'There are' seçilir." },
      { en: "There isn't enough water in the bottle.", tr: "Şişede yeterli su yok.", why: "'Water' sayılamayan isimdir; tekil kabul edilir ve 'isn't' alır." },
      { en: "Is there a bank near here? — Yes, there is.", tr: "Buralarda bir banka var mı? — Evet, var.", why: "Soru 'Is there...?' ile kurulur ve kısa cevapta yine 'there is' kullanılır." }
    ],
    mistakes: [
      { wrong: "There is three books on the desk.", right: "There are three books on the desk.", why: "Arkadaki isim ('three books') çoğul olduğu için 'are' gerekir." },
      { wrong: "Have a supermarket next to my house.", right: "There is a supermarket next to my house.", why: "Cümle öznesiz ve 'have' ile kurulamaz; varoluş bildirirken 'There is' kullanılır." },
      { wrong: "There are some money on the table.", right: "There is some money on the table.", why: "'Money' İngilizcede sayılamayan isimdir; tekil fiil ('is') ister." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"____ any sugar in the kitchen?\" boşluğuna hangisi gelmelidir?",
        options: ["a) Are there", "b) Is there", "c) Have there", "d) Do there"],
        answer: 1,
        explanation: "'Sugar' sayılamayan isimdir; tekil olarak ele alınır ve soru 'Is there' ile kurulur."
      },
      {
        id: "2",
        type: "mcq",
        q: "Hangi cümle 'Bahçede iki ağaç var.' anlamına en doğru karşılık gelir?",
        options: ["a) There is two trees in the garden.", "b) Have two trees in the garden.", "c) There are two trees in the garden.", "d) In the garden has two trees."],
        answer: 2,
        explanation: "Bir yerde bulunma → 'There are' + çoğul isim ('two trees')."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle doğrudur?",
        options: ["a) There isn't any apples left.", "b) There aren't any apples left.", "c) There isn't apples left.", "d) Aren't there no apples left."],
        answer: 1,
        explanation: "'Apples' çoğul olduğu için olumsuzda 'There aren't any apples' kullanılır."
      },
      {
        id: "4",
        type: "open",
        q: "\"Odada bir masa var.\" cümlesini İngilizce yaz.",
        answer: "There is a table in the room. / There's a table in the room. / There is a desk in the room. / There's a desk in the room.",
        explanation: "Tekil nesne varoluşu: 'There is a table/desk in the room.'"
      }
    ]
  },
  {
    id: 18,
    title: "Sayılabilen ve Sayılamayan İsimler",
    videoTitle: "İngilizcede Sayılabilen ve Sayılamayan Kelimeler #18",
    videoId: "Fge3CA2zr_k",
    ready: true,
    logic: [
      "İngilizce isimleri sayılabilir (countable) ve sayılamaz (uncountable) olarak ayırırken mantık 'tane tane ayrılabiliyor mu, yoksa bütün bir madde / soyut kavram mı?' sorusudur. 'Apple, chair, idea' tek tek sayılabilir: önlerine 'a/an' ve sayı alabilirler, çoğul '-s' eklenir. 'Water, sugar, music' ise bütün bir kütledir: 'a/an' ALMAZ, '-s' ALMAZ ve daima TEKİL fiil ('is') alır.",
      "Türk öğrencileri en çok şaşırtan nokta, Türkçede sayabildiğimiz bazı kelimelerin İngilizcede KESİNLİKLE sayılamayan olmasıdır: 'information' (bilgi), 'advice' (tavsiye), 'furniture' (mobilya), 'news' (haber — sonundaki -s çoğul DEĞİLDİR!), 'luggage/baggage' (bagaj), 'homework' (ödev), 'bread' (ekmek), 'money' (para). Bunları ölçmek istediğimizde ölçü/kap kelimesi ekleriz: 'a piece of advice', 'a loaf of bread', 'two pieces of furniture'."
    ],
    table: {
      headers: ["Özellik", "Sayılabilen (Countable)", "Sayılamayan (Uncountable)"],
      rows: [
        ["a / an & sayılar", "a book, two books", "YASAK ('a water', 'two advices' denmez)"],
        ["Çoğul -s", "Var (apples, emails)", "YASAK (information, homework, furniture)"],
        ["Fiil uyumu", "Tekil → is / Çoğul → are", "HER ZAMAN tekil (is) — 'The news is good'"],
        ["Ölçme yöntemi", "Doğrudan sayı", "a cup of tea, a piece of advice, a slice of bread"],
        ["some / any", "Olumlu: some books / Soru-olumsuz: any books", "Olumlu: some water / Soru-olumsuz: any water"]
      ]
    },
    examples: [
      { en: "She gave me some very useful advice.", tr: "Bana çok faydalı tavsiyeler verdi.", why: "'Advice' sayılamayan bir kavramdır; 'an advice' veya 'advices' denmez, 'some advice' kullanılır." },
      { en: "The news is really surprising today.", tr: "Bugünkü haberler gerçekten şaşırtıcı.", why: "'News' kelimesi '-s' ile bitmesine rağmen sayılamayan tekil bir isimdir; fiil 'is' olur." },
      { en: "I bought two loaves of bread and a bottle of milk.", tr: "İki somun ekmek ve bir şişe süt aldım.", why: "'Bread' ve 'milk' tek başına sayılmaz; 'loaf' ve 'bottle' kap/birim kelimeleri sayılır." },
      { en: "Do you have any homework tonight?", tr: "Bu akşam hiç ödevin var mı?", why: "'Homework' İngilizcede sayılamaz; soruda 'any' kullanılır ('homeworks' denmez)." }
    ],
    mistakes: [
      { wrong: "I need an information about the exam.", right: "I need some information about the exam. / I need a piece of information.", why: "'Information' sayılamaz; 'an' ve '-s' almaz." },
      { wrong: "We bought three new furnitures.", right: "We bought three pieces of furniture.", why: "'Furniture' mobilyanın tamamını anlatan sayılamayan bir küme ismidir." },
      { wrong: "These news are bad.", right: "This news is bad.", why: "'News' tekildir; 'this' ve 'is' ile kullanılır." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "Hangi kelimelerin tamamı İngilizcede sayılamayan (uncountable) isimdir?",
        options: ["a) book, advice, chair", "b) information, luggage, furniture", "c) news, apple, money", "d) homework, student, bread"],
        answer: 1,
        explanation: "'Information', 'luggage' ve 'furniture' sayılamaz; 'a/an' veya çoğul '-s' almaz."
      },
      {
        id: "2",
        type: "mcq",
        q: "Hangi cümle doğrudur?",
        options: ["a) He gave me two good advices.", "b) He gave me a good advice.", "c) He gave me two pieces of good advice.", "d) He gave me many good advice."],
        answer: 2,
        explanation: "'Advice' sayılamadığı için tane olarak sayarken 'pieces of advice' kullanılır."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"The news ____ very good yesterday.\" boşluğuna hangisi gelmelidir?",
        options: ["a) were", "b) are", "c) was", "d) have"],
        answer: 2,
        explanation: "'News' tekil ve sayılamayandır; geçmiş zaman tekil fiil 'was' alır."
      },
      {
        id: "4",
        type: "open",
        q: "\"Mutfakta hiç kahve yok.\" cümlesini İngilizce yaz ('any' kullan).",
        answer: "There isn't any coffee in the kitchen. / There is not any coffee in the kitchen.",
        explanation: "'Coffee' sayılamaz olduğu için 'There isn't any coffee' kullanılır."
      }
    ]
  },
  {
    id: 19,
    title: "Can / Can't",
    videoTitle: "Can, Can't Konu Anlatımı Videosu #19",
    videoId: "sSAmVbaXGAE",
    ready: true,
    logic: [
      "'Can' İngilizcenin en pratik yardımcı fiillerinden (modal verbs) biridir. Tüm modallar gibi üç altın kurala uyar: (1) Hiçbir özneyle şekil değiştirmez ('he can', 'he cans' ASLA olmaz), (2) Arkasından gelen fiil daima çıplak/yalın hâlde ('V1') gelir ('to' ve '-ing' almaz), (3) Olumsuz ve soru için 'do/does' istemez; kendi başına can't ve 'Can you...?' yapar.",
      "Türkçede '-ebilmek' eki tek başına yetenek, ihtimal ve izin verir; 'can' de tam olarak bu üç işi görür: yetenek ('I can swim'), olasılık ('It can get cold here at night') ve samimi rica/izin ('Can I borrow your pen?')."
    ],
    table: {
      headers: ["Cümle Türü", "Şablon", "Örnek", "Dikkat"],
      rows: [
        ["Olumlu", "Özne + can + V1", "She can speak Spanish.", "He/she/it'te '-s' yok!"],
        ["Olumsuz", "Özne + can't (cannot) + V1", "We can't park here.", "'cannot' bitişik yazılır"],
        ["Soru", "Can + özne + V1?", "Can you swim?", "'Do you can' YASAK"],
        ["Kısa cevap", "Yes, I can. / No, I can't.", "Can he drive? — No, he can't.", "Soru neyle sorulduysa onunla cevapla"]
      ]
    },
    examples: [
      { en: "My little brother can ride a bike.", tr: "Küçük erkek kardeşim bisiklet sürebiliyor.", why: "Yetenek bildirir; özne 'he' olsa bile 'can' değişmez ve fiil 'ride' yalın kalır." },
      { en: "Can I open the window? It's hot in here.", tr: "Pencereyi açabilir miyim? İçerisi sıcak.", why: "Günlük konuşmada samimi izin isteme kalıbıdır." },
      { en: "You can't take photos inside the museum.", tr: "Müzenin içinde fotoğraf çekemezsiniz.", why: "Yasak ve izin yokluğu da 'can't' ile ifade edilir." },
      { en: "Winters in Erzurum can be very cold.", tr: "Erzurum'da kışlar çok soğuk olabilir.", why: "Genel bir ihtimal/durum belirtir; 'be' fiili yine yalın hâldedir." }
    ],
    mistakes: [
      { wrong: "She cans play the piano.", right: "She can play the piano.", why: "Modal fiiller ('can, must, should...') üçüncü tekil şahısta '-s' almaz." },
      { wrong: "I can to help you.", right: "I can help you.", why: "'Can' ardından gelen fiil 'to' almaz, yalın hâlde ('V1') kullanılır." },
      { wrong: "Do you can speak English?", right: "Can you speak English?", why: "'Can' kendi başına soru yapar; 'do/does' ile birleşmez." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "Hangi cümle dilbilgisi açısından doğrudur?",
        options: ["a) He can to drive a car.", "b) He cans drive a car.", "c) He can drive a car.", "d) He does can drive a car."],
        answer: 2,
        explanation: "'Can' -s almaz, 'do' istemez ve ardından yalın fiil ('drive') gelir."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"____ I borrow your charger for a minute?\" boşluğuna hangisi gelir?",
        options: ["a) Do", "b) Am", "c) Can", "d) Does"],
        answer: 2,
        explanation: "Samimi izin istemek için 'Can I + V1?' kalıbı kullanılır."
      },
      {
        id: "3",
        type: "mcq",
        q: "Aşağıdaki olumsuz biçimlerden hangisi DOĞRU yazılmıştır?",
        options: ["a) I don't can come.", "b) I can't to come.", "c) I cannot come.", "d) I no can come."],
        answer: 2,
        explanation: "Resmi tam olumsuz yazılış bitişik olarak 'cannot' (kısa hâli 'can't') şeklindedir."
      },
      {
        id: "4",
        type: "open",
        q: "\"İspanyolca konuşamıyorum.\" cümlesini İngilizce yaz.",
        answer: "I can't speak Spanish. / I cannot speak Spanish.",
        explanation: "'I + can't / cannot + speak + Spanish.'"
      }
    ]
  },
  {
    id: 20,
    title: "İyelik Zamirleri (Mine, Yours...)",
    videoTitle: "İngilizce İyelik Zamirleri Konu Anlatımı #20",
    videoId: "hCN8lMRuDMM",
    ready: true,
    logic: [
      "Konu #2'de öğrendiğimiz iyelik sıfatları ('my, your, his, her, its, our, their') tek başına yaşayamaz; arkasında mutlaka bir isim ister ('my book'). İyelik zamirleri ('mine, yours, his, hers, ours, theirs') ise aynı ismin tekrar etmesini önlemek için 'iyelik sıfatı + isim' ikilisinin TAMAMININ yerine geçer ('mine' = 'benimki' = 'my book').",
      "En temiz kontrol testi şudur: arkada isim VARSA iyelik sıfatı seç ('This is my bag'), arkada isim YOKSA iyelik zamiri seç ('This bag is mine'). Dikkat: 'his' iki grupta da aynıdır ('his phone' / It's his); 'its' ise neredeyse hiçbir zaman tek başına zamir olarak kullanılmaz. Ayrıca İngilizcede 'arkadaşlarımdan biri' derken 'a friend of me' değil 'a friend of mine' denir."
    ],
    table: {
      headers: ["Kişi", "İyelik Sıfatı (+ isim ZORUNLU)", "İyelik Zamiri (tek başına)", "Örnek"],
      rows: [
        ["I", "my", "mine", "That seat is mine."],
        ["you", "your", "yours", "Is this umbrella yours?"],
        ["he", "his", "his", "The blue jacket is his."],
        ["she", "her", "hers", "Her phone is new; hers is faster."],
        ["we", "our", "ours", "Their garden is bigger than ours."],
        ["they", "their", "theirs", "Those keys are theirs."]
      ]
    },
    examples: [
      { en: "My coffee is cold, but yours is still hot.", tr: "Benim kahvem soğuk ama seninki hâlâ sıcak.", why: "İlk kısımda isim ('coffee') var → 'my'; ikinci kısımda isim tekrar edilmiyor → 'yours'." },
      { en: "She is a close friend of mine.", tr: "O benim yakın bir arkadaşım.", why: "'of + iyelik zamiri' kalıbında 'me/my' değil 'mine' kullanılır ('a friend of mine')." },
      { en: "Whose phone is this? — It's hers.", tr: "Bu telefon kimin? — Onunki (kadın).", why: "'Whose' sorusuna isim tekrarlamadan kısa cevap verirken iyelik zamiri ('hers') seçilir." },
      { en: "Their house is near the park; ours is near the station.", tr: "Onların evi parkın yakınında; bizimki istasyonun yakınında.", why: "'Ours' = 'our house' demektir; sonuna tekrar 'house' yazılmaz." }
    ],
    mistakes: [
      { wrong: "This is mine laptop.", right: "This is my laptop. / This laptop is mine.", why: "'Mine' tek başına ismin yerini tutar; önüne isim gelirse 'my' gerekir." },
      { wrong: "That bag is her.", right: "That bag is hers.", why: "Arkasında isim olmadığı için iyelik sıfatı 'her' değil zamir 'hers' kullanılır." },
      { wrong: "Are these keys your's?", right: "Are these keys yours?", why: "İyelik zamirlerinin ('yours, hers, ours, theirs') hiçbirinde kesme işareti YOKTUR." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"I forgot my pen. Can I use ____?\" boşluğuna hangisi gelmelidir?",
        options: ["a) your", "b) yours", "c) your's", "d) you"],
        answer: 1,
        explanation: "Boşluktan sonra isim olmadığı için 'your pen' yerine 'yours' kullanılır (kesme işaretsiz)."
      },
      {
        id: "2",
        type: "mcq",
        q: "Hangi cümle 'Arkadaşlarımdan biri İzmir'de yaşıyor.' anlamına doğrudur?",
        options: ["a) A friend of me lives in İzmir.", "b) A friend of my lives in İzmir.", "c) A friend of mine lives in İzmir.", "d) A mine friend lives in İzmir."],
        answer: 2,
        explanation: "'of' edatından sonra iyelik zamiri gelir: 'a friend of mine'."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"Our dog is small, but ____ is huge.\" boşluğuna hangisi uygundur?",
        options: ["a) their", "b) there", "c) theirs", "d) they're"],
        answer: 2,
        explanation: "'Their dog' yerine tek başına kullanılan iyelik zamiri 'theirs'dir."
      },
      {
        id: "4",
        type: "open",
        q: "\"Bu çanta benimki.\" cümlesini İngilizce yaz.",
        answer: "This bag is mine. / This purse is mine.",
        explanation: "İsim ('bag') başta geçtiği için sonda tek başına 'mine' kullanılır."
      }
    ]
  },
  {
    id: 21,
    title: "Nesne Zamirleri (Object Pronouns)",
    videoTitle: "İngilizce Object Pronouns Konu Anlatımı #21",
    videoId: "su10jh6MJWY",
    ready: true,
    logic: [
      "İngilizce kişi zamirlerinin görevini bulundukları yer belirler. Eylemi YAPAN kişi (özne zamiri: 'I, you, he, she, it, we, they') fiilin ÖNÜNDE oturur. Eylemden ETKİLENEN kişi veya nesne (nesne zamiri: 'me, you, him, her, it, us, them') ise fiilin ARKASINDA oturur — ayrıca HER türlü edattan ('to, for, with, about, at, between, without') sonra mutlaka nesne zamiri gelmek zorundadır.",
      "Türkçede 'beni / bana / benimle' diye ek değiştiririz; İngilizce ise ek eklemek yerine tek bir nesne zamiri ('me') kullanır ve anlam farkını önündeki edatla verir: 'see me' (beni gör), 'give it to me' (bana ver), 'come with me' (benimle gel)."
    ],
    table: {
      headers: ["Özne (fiilden ÖNCE)", "Nesne (fiilden / edattan SONRA)", "Örnek"],
      rows: [
        ["I", "me", "She called me yesterday."],
        ["you", "you", "I can help you."],
        ["he", "him", "Do you know him?"],
        ["she", "her", "This gift is for her."],
        ["it", "it", "Don't break it."],
        ["we", "us", "Wait for us!"],
        ["they", "them", "Look at them."]
      ]
    },
    examples: [
      { en: "Please tell us the truth.", tr: "Lütfen bize gerçeği söyle.", why: "'Tell' fiilinin arkasındaki alıcı özne zamiri 'we' değil, nesne zamiri 'us' olmalıdır." },
      { en: "He is sitting between you and me.", tr: "O seninle benim aramda oturuyor.", why: "'Between' bir edattır; edatlardan sonra her zaman nesne zamiri ('me', 'I' değil!) gelir." },
      { en: "I bought these flowers for her.", tr: "Bu çiçekleri onun (kadın) için aldım.", why: "'For' edatından sonra nesne zamiri 'her' kullanılır." },
      { en: "They invited him, but he didn't go.", tr: "Onlar onu davet etti ama o gitmedi.", why: "İlk kısımda eylemi alan 'him' (nesne), ikinci kısımda eylemi yapan 'he' (özne)." }
    ],
    mistakes: [
      { wrong: "She likes I very much.", right: "She likes me very much.", why: "Fiilden sonra özne zamiri 'I' değil nesne zamiri 'me' gelir." },
      { wrong: "Come with we to the cinema.", right: "Come with us to the cinema.", why: "'With' edatından sonra 'we' değil 'us' kullanılır." },
      { wrong: "Between you and I, this is hard.", right: "Between you and me, this is hard.", why: "'Between' bir edat olduğu için doğru biçim 'you and me'dir." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"My parents are coming tonight. I will pick ____ up at the airport.\" boşluğuna hangisi gelir?",
        options: ["a) they", "b) their", "c) them", "d) theirs"],
        answer: 2,
        explanation: "'My parents' çoğuldur ve fiilin nesnesi konumunda olduğu için 'them' kullanılır."
      },
      {
        id: "2",
        type: "mcq",
        q: "Hangi cümle doğrudur?",
        options: ["a) Is this letter for he?", "b) Is this letter for him?", "c) Is this letter for his?", "d) Is this letter him?"],
        answer: 1,
        explanation: "'For' edatından sonra nesne zamiri 'him' gelmelidir."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"Please listen to ____!\" (bizi / bana) boşluğuna hangisi UYMAZ?",
        options: ["a) me", "b) us", "c) her", "d) she"],
        answer: 3,
        explanation: "'She' yalnızca özne zamiridir; 'to' edatından sonra kullanılamaz ('her' gerekir)."
      },
      {
        id: "4",
        type: "open",
        q: "\"O beni her gün arar.\" (kadın) cümlesini İngilizce yaz.",
        answer: "She calls me every day.",
        explanation: "Özne 'She' + fiil 'calls' + nesne zamiri 'me' + 'every day'."
      }
    ]
  },
  {
    id: 22,
    title: "Emir Cümleleri (Imperatives)",
    videoTitle: "İngilizce Emir Cümleleri Konu Anlatımı #22",
    videoId: "OHgp2xCCSI4",
    ready: true,
    logic: [
      "Emir, talimat, uyarı veya yol tarifi verirken konuştuğumuz kişi zaten karşımızdaki 'you'dur. İngilizce bu yüzden emir cümlelerinde özneyi gizler ve doğrudan fiilin EN YALIN ('V1') hâliyle cümleye başlar ('Open the door.', 'Turn left.'). Bu İngilizcede öznenin görünmediği nadir yapılardan biridir.",
      "Olumsuz emir yapmak için fiil durum da olsa ('be') eylem de olsa istisnasız başa Don't getirilir: Don't touch that!, Don't be late!. Ayrıca kendimizin de dahil olduğu öneriler ('Hadi ... yapalım') için Let's + V1 (olumsuzu Let's not + V1) kullanılır. Sesi yumuşatmak için cümlenin başına veya sonuna 'please' eklenir."
    ],
    table: {
      headers: ["İşlev", "Şablon", "Örnek", "Dikkat"],
      rows: [
        ["Olumlu emir / talimat", "V1 + ...", "Close the window, please.", "Özne ('you') yazılmaz"],
        ["Olumsuz emir / uyarı", "Don't + V1 + ...", "Don't forget your keys.", "Sıfatlarla mutlaka 'be': Don't be shy!"],
        ["Yumuşak davet / öneri", "Let's + V1", "Let's take a break.", "'Let's' = 'Let us'"],
        ["Olumsuz öneri", "Let's not + V1", "Let's not waste time.", "'Don't let's' yaygın değildir"]
      ]
    },
    examples: [
      { en: "Turn right at the traffic lights.", tr: "Trafik ışıklarında sağa dön.", why: "Yol tariflerinde özne atlanır ve doğrudan yalın fiil ('Turn') ile başlanır." },
      { en: "Don't be nervous before the interview.", tr: "Mülakattan önce gergin olma.", why: "'Nervous' bir sıfattır; İngilizcede fiilsiz cümle olamayacağı için 'Don't' sonrası 'be' zorunludur." },
      { en: "Please send me the file by Friday.", tr: "Lütfen dosyayı cumaya kadar bana gönder.", why: "'Please' emir cümlesini kibar bir ricaya dönüştürür." },
      { en: "Let's not argue about this anymore.", tr: "Artık bu konuda tartışmayalım.", why: "'Let's' ile kurulan önerinin olumsuzunda 'not' doğrudan 'Let's'ten sonra gelir." }
    ],
    mistakes: [
      { wrong: "Don't late for class.", right: "Don't be late for class.", why: "'Late' bir sıfattır; emir cümlesinde mutlaka 'be' köprü fiili gerekir." },
      { wrong: "Open you the door.", right: "Open the door.", why: "Standart emir cümlesinde 'you' öznesi fiilin arkasına eklenmez, tamamen gizlenir." },
      { wrong: "Let's don't go out tonight.", right: "Let's not go out tonight.", why: "'Let's' önerisinin olumsuz biçimi 'Let's not + V1' şeklindedir." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"Geç kalma!\" uyarısının doğru İngilizcesi hangisidir?",
        options: ["a) Don't late!", "b) Not be late!", "c) Don't be late!", "d) Be not late!"],
        answer: 2,
        explanation: "Olumsuz emir: 'Don't + V1'; sıfatla birlikte mutlaka 'be' gelir."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"Hadi bugün evde kalalım.\" önerisi nasıl kurulur?",
        options: ["a) Let's to stay home today.", "b) Let's staying home today.", "c) Let's stay home today.", "d) Don't stay home today."],
        answer: 2,
        explanation: "'Let's' ardından gelen fiil 'to' veya '-ing' almaz, yalın hâlde ('stay') gelir."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi emir cümlesi doğrudur?",
        options: ["a) To read the instructions carefully.", "b) Read the instructions carefully.", "c) Reads the instructions carefully.", "d) Reading the instructions carefully."],
        answer: 1,
        explanation: "Emir cümlesi yalın fiil ('Read') ile başlar."
      },
      {
        id: "4",
        type: "open",
        q: "\"Lütfen kapıyı kapat.\" cümlesini İngilizce yaz.",
        answer: "Please close the door. / Close the door, please. / Please shut the door. / Shut the door, please.",
        explanation: "'Please' + yalın fiil ('close/shut') + 'the door'."
      }
    ]
  },
  {
    id: 23,
    title: "Present Continuous Tense",
    videoTitle: "Present Continuous Tense Konu Anlatımı #23",
    videoId: "JcbnUPB6lg8",
    ready: true,
    mergedTips: ["İngilizce Zamanlar Konu Anlatımı (Genel Özet)"],
    logic: [
      "İngilizce zaman sistemi iki soruyu aynı anda yanıtlar: (1) NE ZAMAN? (Present / Past / Future), (2) NASIL GÖRÜNÜYOR? (Simple = genel/bitmiş, Continuous = süreç hâlinde/geçici, Perfect = bir ana kadar birikmiş). 'Present Continuous' ('am/is/are + V-ing') şimdiki zamanda BİR SÜREÇ İÇİNDE devam eden, yani fotoğrafı çekilmiş gibi gözümüzün önünde süren eylemleri anlatır.",
      "Üç temel kullanım alanı vardır: (1) Tam şu anda olan eylem ('I am reading now'), (2) Bu sıralarda geçici olarak devam eden durum ('She is living in Berlin this year'), (3) Kararlaştırılmış, randevusu/bileti alınmış yakın gelecek planı ('We are meeting at 7 tonight'). Dikkat: '-ing' yazımında sondaki tek 'e' düşer ('make → making'), tek ünlü + tek ünsüzle biten kısa fiillerde son harf çiftlenir ('sit → sitting', 'run → running'), '-ie' ise '-y'ye döner ('lie → lying')."
    ],
    table: {
      headers: ["Cümle / Kullanım", "Yapı", "Örnek", "Zaman İpucu"],
      rows: [
        ["Olumlu", "Özne + am/is/are + V-ing", "They are waiting outside.", "now, right now, at the moment"],
        ["Olumsuz", "Özne + am not / isn't / aren't + V-ing", "He isn't working today.", "Look!, Listen!"],
        ["Soru", "Am/Is/Are + özne + V-ing?", "Are you studying?", "these days, this week"],
        ["Yakın gelecek planı", "Özne + am/is/are + V-ing + zaman", "I'm flying to Rome tomorrow.", "tonight, tomorrow, next Friday"]
      ]
    },
    examples: [
      { en: "Listen! Someone is playing the violin.", tr: "Dinle! Biri keman çalıyor.", why: "'Listen!' eylemin tam konuşma anında sürdüğünü gösterir → 'is playing'." },
      { en: "I am staying with my cousin this week.", tr: "Bu hafta kuzenimde kalıyorum.", why: "Tam bu saniye evde olmasam da geçici bir dönem devam ettiği için Continuous kullanılır." },
      { en: "We are having dinner with Ali tonight.", tr: "Bu akşam Ali'yle akşam yemeği yiyoruz.", why: "Kesinleşmiş yakın gelecek düzenlemeleri 'am/is/are + V-ing' ile kurulur." },
      { en: "Why is he running so fast?", tr: "Neden bu kadar hızlı koşuyor?", why: "Tek heceli 'run' (ünsüz-ünlü-ünsüz) '-ing' alırken 'n' harfi çiftlenir: 'running'." }
    ],
    mistakes: [
      { wrong: "She working in her room.", right: "She is working in her room.", why: "'-ing' tek başına zaman kuramaz; 'am/is/are' yardımcı fiili zorunludur." },
      { wrong: "They are makeing a cake.", right: "They are making a cake.", why: "Sondaki sessiz 'e' harfi '-ing' eklenirken düşer: 'making'." },
      { wrong: "Are you comeing with us?", right: "Are you coming with us?", why: "'Come' → 'coming' ('e' düşer)." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"Look! The bus ____.\" boşluğuna hangisi gelmelidir?",
        options: ["a) comes", "b) is coming", "c) coming", "d) come"],
        answer: 1,
        explanation: "'Look!' eylemin şu anda gerçekleştiğini bildirir → 'is coming' ('e' düşer)."
      },
      {
        id: "2",
        type: "mcq",
        q: "Hangi '-ing' yazımı DOĞRUDUR?",
        options: ["a) stoping", "b) writeing", "c) sitting", "d) lieing"],
        answer: 2,
        explanation: "stopping (p çiftlenir), writing (e düşer), lying (ie→y), sitting (t çiftlenir)."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle kesinleşmiş bir yakın gelecek planını anlatır?",
        options: ["a) I am drinking water now.", "b) I am seeing the dentist at 3 p.m. tomorrow.", "c) It is raining outside.", "d) She is writing an email right now."],
        answer: 1,
        explanation: "Randevusu/saati belli yakın gelecek planlarında Present Continuous kullanılır."
      },
      {
        id: "4",
        type: "open",
        q: "\"Şu anda İngilizce çalışıyorum.\" cümlesini İngilizce yaz.",
        answer: "I am studying English now. / I'm studying English now. / I am studying English right now. / I'm studying English right now. / I am studying English at the moment. / I'm studying English at the moment.",
        explanation: "'I am / I'm + studying + English + now / right now / at the moment.'"
      }
    ]
  },
  {
    id: 24,
    title: "Zaman Edatları (In, On, At)",
    videoTitle: "In, On, At Kullanımı (Zaman Edatları) #24",
    videoId: "36qye2lFSYg",
    ready: true,
    logic: [
      "Zaman edatlarını ters bir huni (genişten dara) gibi düşünün: 'in' en geniş kapsayıcıdır (yüzyıllar, yıllar, mevsimler, aylar ve 'in the morning / afternoon / evening' gibi günün geniş dilimleri). 'on' bir kademe daralır ve tekil günlere ve tarihlere iner ('on Monday', 'on July 4th', 'on my birthday', 'on Monday morning'). 'at' ise huninin en sivri ucudur: kesin saatler ve sabit zaman noktaları ('at 8:00', 'at noon', 'at midnight', 'at night', 'at the weekend').",
      "En çok puan kaybettiren kural ise SIFIR edat kuralıdır: kelimenin önünde 'this, last, next, every, today, tomorrow, yesterday' varsa 'in / on / at' ASLA konmaz ('next Monday', 'on next Monday' DEĞİL; 'last year', 'in last year' DEĞİL)."
    ],
    table: {
      headers: ["Edat", "Zaman Ölçeği", "Örnekler", "Özel Not"],
      rows: [
        ["in", "Geniş dönemler (yıl, mevsim, ay, yüzyıl)", "in 2025, in summer, in March, in the morning", "'in the night' değil 'at night'!"],
        ["on", "Günler & kesin tarihler", "on Tuesday, on 12 May, on Friday evening", "Günün bölümü günle birleşirse → 'on'"],
        ["at", "Saatler & tam noktalar", "at 9:30, at noon, at midnight, at night, at the weekend", "Amerikan: 'on the weekend'"],
        ["(edat YOK)", "İşaret / sıklık kelimeleriyle", "this week, last night, next year, every day, tomorrow", "'in/on/at' getirilmez!"]
      ]
    },
    examples: [
      { en: "My birthday is in October, on the 14th.", tr: "Doğum günüm ekimde, 14'ünde.", why: "Ay tek başına geniş bir dönemdir ('in'); kesin tarih günü ise 'on' ister." },
      { en: "We usually have a meeting on Monday morning.", tr: "Genellikle pazartesi sabahı toplantımız olur.", why: "'In the morning' tek başına 'in' alır, ama önüne gün ('Monday') gelince belirleyici gün olur ve 'on' seçilir." },
      { en: "He often studies late at night.", tr: "O sık sık gece geç saatte ders çalışır.", why: "'Morning / afternoon / evening' → 'in', istisna olarak 'night / noon / midnight' → 'at'." },
      { en: "I am going to Antalya next summer.", tr: "Gelecek yaz Antalya'ya gidiyorum.", why: "'Next' kelimesi edatı yutar; 'in next summer' denmez." }
    ],
    mistakes: [
      { wrong: "I will see you in Monday.", right: "I will see you on Monday.", why: "Haftanın günleri daima 'on' ile kullanılır." },
      { wrong: "She arrived in night.", right: "She arrived at night.", why: "'Night' istisnai olarak 'at' alır." },
      { wrong: "We moved here on last year.", right: "We moved here last year.", why: "'Last, next, this, every' önüne zaman edatı konmaz." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"The exam is ____ Friday ____ 9:30 a.m.\" boşlukları hangisiyle dolar?",
        options: ["a) in / at", "b) on / at", "c) at / on", "d) on / in"],
        answer: 1,
        explanation: "Gün ('Friday') → 'on'; kesin saat ('9:30 a.m.') → 'at'."
      },
      {
        id: "2",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) Let's meet in next Tuesday.", "b) Let's meet on next Tuesday.", "c) Let's meet next Tuesday.", "d) Let's meet at next Tuesday."],
        answer: 2,
        explanation: "'Next' kelimesinin önünde zaman edatı kullanılmaz."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi ifade YANLIŞTIR?",
        options: ["a) in the morning", "b) in 1999", "c) in night", "d) in winter"],
        answer: 2,
        explanation: "'Night' ifadesi 'in' değil 'at night' şeklinde kullanılır."
      },
      {
        id: "4",
        type: "open",
        q: "\"Sabah yedide uyanırım.\" cümlesini İngilizce yaz ('in' ve 'at' kullan).",
        answer: "I wake up at 7 in the morning. / I wake up at seven in the morning. / I wake up at 7:00 in the morning. / I get up at 7 in the morning. / I get up at seven in the morning.",
        explanation: "Saat → 'at 7', günün bölümü → 'in the morning'."
      }
    ]
  },
  {
    id: 25,
    title: "Simple Present Tense",
    videoTitle: "Simple Present Tense Konu Anlatımı #25",
    videoId: "QUVscCzjlEg",
    ready: true,
    logic: [
      "'Simple Present Tense' (Geniş Zaman) Türkçedeki '-r / -ar / -er' gibi çalışır: tam şu saniye olan bir hareketi değil; alışkanlıkları, rutinleri, genel doğruları, bilimsel gerçekleri ve sabit tarifeleri (tren/uçak saatleri) anlatır. 'I drink coffee' = kahve içerim (genel huyum); 'I am drinking coffee' = şu an elimde fincan var.",
      "İngilizcedeki 'tek işaret kuralı' burada da işler: olumlu cümlede özne 'he / she / it' ise fiil '-s / -es / -ies' eki alır ('She works'). Ama soru veya olumsuz yaptığımız anda geniş zamanın işaretçisi does / doesn't olarak devreye girer ve yükü sırtlanır — bu yüzden ana fiildeki '-s' eki hemen DÜŞER ('Does she work?', She doesn't work.). Sıklık zarfları ('always, usually, often, sometimes, rarely, never') ana fiilden ÖNCE, 'to be' fiilinden SONRA yerleşir."
    ],
    table: {
      headers: ["Cümle Türü", "I / You / We / They", "He / She / It", "Dikkat"],
      rows: [
        ["Olumlu", "I work every day.", "She works every day.", "-s / -es / -ies sadece burada!"],
        ["Olumsuz", "They don't work.", "He doesn't work.", "Ana fiilden '-s' düşer"],
        ["Soru", "Do you work?", "Does he work?", "'does' varken fiil yalın (V1)"],
        ["Sıklık zarfı yeri", "I usually drink tea.", "He is always late.", "Ana fiilden ÖNCE, be'den SONRA"]
      ]
    },
    examples: [
      { en: "Water boils at 100 degrees Celsius.", tr: "Su 100 santigrat derecede kaynar.", why: "Her zaman geçerli bilimsel gerçekler Simple Present ile ifade edilir." },
      { en: "Does your brother live in Ankara?", tr: "Erkek kardeşin Ankara'da mı yaşıyor?", why: "'Does' geniş zamanı taşıdığı için ana fiil 'lives' değil yalın 'live' olur." },
      { en: "She never drinks milk in the morning.", tr: "Sabahları asla süt içmez.", why: "'Never' zaten olumsuz anlam taşır; fiil olumlu çekimlenir ('drinks')." },
      { en: "The train leaves at 6:15 tomorrow.", tr: "Tren yarın 06:15'te kalkıyor.", why: "Gelecek zaman kelimesi ('tomorrow') olsa da resmi tarife/saat çizelgelerinde Simple Present kullanılır." }
    ],
    mistakes: [
      { wrong: "He don't like tomatoes.", right: "He doesn't like tomatoes.", why: "'He/she/it' için olumsuz yardımcı fiil 'doesn't' olur." },
      { wrong: "Does she speaks French?", right: "Does she speak French?", why: "'Does' zaten '-s' işaretini taşır; ana fiile ikinci kez '-s' eklenmez." },
      { wrong: "I go always to the gym.", right: "I always go to the gym.", why: "Sıklık zarfları ana fiilden ('go') hemen önce gelir." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "Hangi cümle doğrudur?",
        options: ["a) She doesn't works on Sundays.", "b) She don't work on Sundays.", "c) She doesn't work on Sundays.", "d) She not works on Sundays."],
        answer: 2,
        explanation: "'She' ile 'doesn't' kullanılır ve ana fiil yalın hâle ('work') döner."
      },
      {
        id: "2",
        type: "mcq",
        q: "Sıklık zarfının yeri hangi cümlede DOĞRUDUR?",
        options: ["a) He always is tired.", "b) He is always tired.", "c) Always he is tired.", "d) He drives always carefully."],
        answer: 1,
        explanation: "Sıklık zarfları 'to be' (am/is/are) fiilinden SONRA, ana fiilden ÖNCE yer alır."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"Where ____ your sister ____?\" boşlukları hangisiyle dolar?",
        options: ["a) do / live", "b) does / lives", "c) does / live", "d) is / live"],
        answer: 2,
        explanation: "'Your sister' tekildir → 'does'; fiil yalın kalır → 'live'."
      },
      {
        id: "4",
        type: "open",
        q: "\"O her sabah kahve içer.\" (erkek) cümlesini İngilizce yaz.",
        answer: "He drinks coffee every morning.",
        explanation: "Olumlu geniş zaman + 'he' → fiil '-s' alır: 'drinks'."
      }
    ]
  },
  {
    id: 26,
    title: "Durum Fiilleri (Stative Verbs)",
    videoTitle: "İngilizce Durum Fiilleri Konu Anlatımı #26",
    videoId: "wJrcsZsKN70",
    ready: true,
    logic: [
      "Türkçede 'Biliyorum, istiyorum, seviyorum, anlıyorum' derken '-yor' eki kullanabiliriz. İngilizce ise fiilleri ikiye ayırır: gözle görülebilen başlangıcı/bitişi olan EYLEM fiilleri ('run, write, cook, talk') ve zihinde/duyguda/sahiplikte duran DURUM fiilleri (Stative Verbs: 'know, understand, believe, remember, love, hate, want, need, prefer, own, belong, seem, hear'). Durum fiilleri 'şu an yapıp iki dakika sonra bitirebileceğin' hareketler olmadığı için kural olarak '-ing' ALMAZLAR.",
      "Ancak bazı fiillerin İKİ anlamı vardır: durum bildiriyorsa '-ing' almaz, aktif bir EYLEM bildiriyorsa '-ing' alır. En kritik 4 çift şunlardır: 'have' ('have a car' = sahip olmak [durum] vs 'having lunch' = yemek yemek [eylem]), 'think' ('I think so' = fikir [durum] vs I'm thinking about it = kafa yormak [eylem]), 'see' ('I see you' = görmek/anlamak [durum] vs I'm seeing the doctor = görüşmek/randevu [eylem]), 'taste / look' ('The soup tastes great' = tadı güzel [durum] vs 'He is tasting the soup' = tadına bakıyor [eylem])."
    ],
    table: {
      headers: ["Fiil Grubu", "Örnek Fiiller", "Doğru", "Yanlış"],
      rows: [
        ["Zihin / algı", "know, believe, understand, remember, mean", "I understand now.", "I am understanding now."],
        ["Duygu / istek", "like, love, hate, want, need, prefer", "She wants coffee.", "She is wanting coffee."],
        ["Sahiplik / ilişki", "own, belong, contain, cost, weigh", "This bag belongs to me.", "This bag is belonging to me."],
        ["Çift anlamlı: have", "have a car (durum) / have dinner (eylem)", "I am having breakfast.", "I am having two brothers."],
        ["Çift anlamlı: think", "fikir (durum) / düşünmek (eylem)", "I think he's right.", "I am thinking he's right."]
      ]
    },
    examples: [
      { en: "I need your help right now.", tr: "Şu anda yardımına ihtiyacım var.", why: "'Right now' ifadesi olsa bile 'need' bir durum fiilidir; 'am needing' denmez." },
      { en: "She is thinking about changing her job.", tr: "İşini değiştirmeyi düşünüyor.", why: "Burada bir görüş değil aktif bir zihinsel değerlendirme süreci anlatıldığı için '-ing' mümkündür." },
      { en: "The chef is tasting the soup to check the salt.", tr: "Şef tuzu kontrol etmek için çorbanın tadına bakıyor.", why: "Şefin aktif tadım eylemi olduğu için 'is tasting' doğrudur; ama çorbanın tadı için 'The soup tastes salty' denir." },
      { en: "Do you know what this word means?", tr: "Bu kelimenin ne anlama geldiğini biliyor musun?", why: "Hem 'know' hem 'mean' durum fiilidir; geniş zaman yardımcı fiili 'do' ile kullanılır." }
    ],
    mistakes: [
      { wrong: "I am knowing the answer.", right: "I know the answer.", why: "'Know' zihinsel bir durumdur; '-ing' almaz." },
      { wrong: "He is owning two apartments.", right: "He owns two apartments.", why: "'Own' sahiplik bildiren durum fiilidir; Simple Present ile kullanılır." },
      { wrong: "I am thinking that film is boring.", right: "I think that film is boring.", why: "Bir fikir/kanaat ifade ederken 'think' durum fiilidir → 'I think'." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "Hangi cümle dilbilgisi açısından doğrudur?",
        options: ["a) I am understanding the rule now.", "b) She is wanting a glass of water.", "c) This phone belongs to my sister.", "d) They are believing his story."],
        answer: 2,
        explanation: "'Understand, want, believe' durum fiilleridir; '-ing' almazlar. 'Belongs to' doğru biçimdir."
      },
      {
        id: "2",
        type: "mcq",
        q: "Hangi cümlede '-ing' kullanımı ANLAMCA DOĞRUDUR?",
        options: ["a) I am having a big garden.", "b) She is having a shower right now.", "c) He is knowing my brother.", "d) The cake is tasting sweet."],
        answer: 1,
        explanation: "'Have a shower' (duş almak) bir eylemdir; bu yüzden 'is having' doğrudur."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"I ____ you are right about this.\" boşluğuna hangisi gelmelidir?",
        options: ["a) am thinking", "b) think", "c) thinking", "d) is thinking"],
        answer: 1,
        explanation: "Bir fikir/kanaat bildirirken 'think' durum fiili gibi davranır ve Simple Present alır."
      },
      {
        id: "4",
        type: "open",
        q: "\"Şu anda seni anlıyorum.\" cümlesini İngilizce yaz.",
        answer: "I understand you now. / I understand you right now.",
        explanation: "'Understand' durum fiilidir; '-ing' olmadan 'I understand' şeklinde kurulur."
      }
    ]
  },
  {
    id: 27,
    title: "Temel Edatlar (To, For, With, By, Of, About, Around)",
    videoTitle: "To, For, With, By, Of, About, Around Konu Anlatımı #27",
    videoId: "nQCs6gSDyPA",
    ready: true,
    mergedTips: ["About (60 sn)", "For (60 sn)", "Around (60 sn)", "Of (60 sn)"],
    logic: [
      "Edatları Türkçe karşılık listesi olarak ezberlemek yerine her birinin tek bir ÇEKİRDEK resmini yakalayın: 'to' yön/hedef/alıcı okudur ('go to school, give it to Ali'), 'for' amaç/fayda/süre gösterir ('buy a gift for you, for two hours'), 'with' birliktelik veya araçtır ('with my friend, cut with a knife'), 'by' ise işi yapan/ulaşım aracı/son teslim zamanıdır ('by train, by Friday, written by Orwell').",
      "60 saniyelik ipuçlarıyla birleşen üç kritik nüans: 'of' aitlikten ziyade bir bütünün parçasını ve içeriğini bağlar ('a cup of tea, the color of the sky'). 'about' bir şeyin konusu ('a book about history') ya da sayısal 'yaklaşık' ('about 20 minutes') anlamındadır. 'around' ise fiziksel 'etrafında / dolaşarak' ('walk around the park') veya günlük dilde saat/miktar için 'civarında' ('around 5 p.m.') anlamını verir."
    ],
    table: {
      headers: ["Edat", "Çekirdek Mantık", "Örnek", "60 sn İpucu / Ayrım"],
      rows: [
        ["to", "Yön / varış / alıcı", "talk to her, drive to Bursa", "Hareket ve yönelim oku"],
        ["for", "Amaç / fayda / süre", "study for the exam, for 3 days", "'to + V1' amaç fiili, 'for + isim/V-ing'"],
        ["with", "Birlikte / araç-gereç", "coffee with milk, open with a key", "Türkçedeki '-ile'"],
        ["by", "Araç / etken / son tarih / yanında", "by bus, by Monday, a song by Barış Manço", "Son tarih = 'en geç' ('until' değil)"],
        ["of", "Parça-bütün / içerik / madde", "a piece of cake, made of glass", "Cansız ilişki + ters sıra"],
        ["about", "Konu / yaklaşık", "think about you, about ten dollars", "Konuşma/düşünme konusu"],
        ["around", "Etrafında / civarında", "sit around the table, around 8 o'clock", "Sayı ve saatlerde esnek 'yaklaşık'"]
      ]
    },
    examples: [
      { en: "This book is about space, and it was written by a physicist.", tr: "Bu kitap uzay hakkında ve bir fizikçi tarafından yazıldı.", why: "Konu için 'about', işi yapan kişi/yazar için 'by' kullanılır." },
      { en: "Please finish this report by Friday.", tr: "Lütfen bu raporu cumaya kadar (en geç cuma) bitir.", why: "Son teslim noktası bildirirken 'by' kullanılır." },
      { en: "We waited for half an hour and walked around the lake.", tr: "Yarım saat bekledik ve gölün etrafında yürüdük.", why: "Süre için 'for', bir yerin çevresinde dolaşmak için 'around'." },
      { en: "She gave a cup of hot tea to her guest.", tr: "Misafirine bir fincan sıcak çay verdi.", why: "İçerik/ölçü için 'of', alıcı yönü için 'to' kullanılır." }
    ],
    mistakes: [
      { wrong: "I am going to home by bus.", right: "I am going home by bus.", why: "'Home' kelimesinden önce 'to' konmaz; ulaşım aracı 'by bus' doğrudur." },
      { wrong: "I bought this cake to you.", right: "I bought this cake for you.", why: "Birinin faydasına/adına yapılan işlerde 'to' değil 'for' kullanılır." },
      { wrong: "We talked for the exam for an hour.", right: "We talked about the exam for an hour.", why: "Konuşmanın konusu için 'about', süresi için 'for' gelir." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"I usually go to work ____ train, but today I'm walking ____ my friend.\" boşlukları hangisiyle dolar?",
        options: ["a) with / by", "b) by / with", "c) by / for", "d) in / with"],
        answer: 1,
        explanation: "Ulaşım aracı → 'by train'; birliktelik → 'with my friend'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"Can you send this email ____ me ____ Monday?\" (son teslim: en geç pazartesi) boşluğuna hangisi uygundur?",
        options: ["a) for / with", "b) to / by", "c) to / of", "d) with / about"],
        answer: 1,
        explanation: "Alıcı yönü → 'to me'; en geç bitiş/son tarih → 'by Monday'."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"There were ____ fifty people sitting ____ the fire.\" boşlukları hangisiyle dolar?",
        options: ["a) by / of", "b) about / around", "c) for / to", "d) with / about"],
        answer: 1,
        explanation: "Sayısal yaklaşık → 'about fifty'; fiziksel etrafında → 'around the fire'."
      },
      {
        id: "4",
        type: "open",
        q: "\"Bu çay senin için.\" cümlesini İngilizce yaz.",
        answer: "This tea is for you.",
        explanation: "Fayda/amaç bildiren edat 'for' + nesne zamiri 'you'."
      }
    ]
  },
  {
    id: 28,
    title: "Was / Were Kullanımı",
    videoTitle: "Was Were Kullanımı #28",
    videoId: "quIqNQmJS08",
    ready: true,
    logic: [
      "Konu #1'de gördüğümüz 'am / is / are' durum köprüsünün geçmiş zamandaki hâli 'was / were''dür. İçinde eylem (gitmek, yemek, konuşmak) OLMAYAN geçmiş cümlelerde — geçmişteki konum, yaş, meslek, duygu veya hava durumu — mutlaka 'was / were' kullanılır ('I was tired yesterday', 'They were in London in 2020').",
      "En kritik yasak şudur: 'was / were' ile 'did' ASLA aynı cümlede kullanılmaz! 'Was / were' kendi başına soru ve olumsuz yapar (wasn't, weren't, 'Were you...?'). Ayrıca 'There is / There are' yapısının geçmiş hâli de 'There was / There were' olur ('Dün burada bir kedi vardı')."
    ],
    table: {
      headers: ["Özne", "Olumlu", "Olumsuz", "Soru"],
      rows: [
        ["I / He / She / It", "was", "wasn't (was not)", "Was she at home?"],
        ["You / We / They", "were", "weren't (were not)", "Were they happy?"],
        ["Tekil / sayılamayan varoluş", "There was...", "There wasn't...", "Was there a problem?"],
        ["Çoğul varoluş", "There were...", "There weren't...", "Were there many people?"]
      ]
    },
    examples: [
      { en: "She was very nervous before the presentation.", tr: "Sunumdan önce çok gergindi.", why: "Geçmişteki bir duygu/durum olduğu için eylem fiili değil 'was' kullanılır." },
      { en: "Where were you last night?", tr: "Dün gece neredeydin?", why: "'You' öznesi tekil kişi olsa bile daima 'were' alır." },
      { en: "There weren't many cars on the road this morning.", tr: "Bu sabah yolda fazla araba yoktu.", why: "'Many cars' çoğul olduğu için geçmiş varoluş olumsuzu 'There weren't' olur." },
      { en: "It wasn't cold yesterday; it was sunny.", tr: "Dün soğuk değildi; güneşliydi.", why: "Hava durumu öznesiz kalamaz → 'It + was / wasn't'." }
    ],
    mistakes: [
      { wrong: "Did you were at school yesterday?", right: "Were you at school yesterday?", why: "'Did' ile 'was/were' asla yan yana gelmez; 'were' doğrudan başa geçer." },
      { wrong: "We was late for the bus.", right: "We were late for the bus.", why: "Çoğul özne 'we' her zaman 'were' alır." },
      { wrong: "Yesterday was very hot.", right: "Yesterday it was very hot. / It was very hot yesterday.", why: "İngilizcede 'yesterday' zaman zarfıdır, özne yerine geçmez; 'it' gerekir." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"Where ____ your parents in 2018?\" boşluğuna hangisi gelmelidir?",
        options: ["a) was", "b) were", "c) did", "d) are"],
        answer: 1,
        explanation: "'Your parents' çoğul ve geçmişte bir konum soruluyor → 'were'."
      },
      {
        id: "2",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) Did he was angry?", "b) Was he angry?", "c) He didn't was angry.", "d) He were angry."],
        answer: 1,
        explanation: "Durum cümlesinin geçmiş sorusunda 'did' kullanılmaz; 'Was' başa gelir."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"____ a big storm last night.\" boşluğuna hangisi uygundur?",
        options: ["a) There were", "b) There was", "c) It were", "d) Was there"],
        answer: 1,
        explanation: "'A big storm' tekil isimdir → 'There was'."
      },
      {
        id: "4",
        type: "open",
        q: "\"Dün evde değildim.\" cümlesini İngilizce yaz.",
        answer: "I wasn't at home yesterday. / I was not at home yesterday.",
        explanation: "'I + wasn't / was not + at home + yesterday.'"
      }
    ]
  },
  {
    id: 29,
    title: "Simple Past Tense",
    videoTitle: "Simple Past Tense Konu Anlatımı #29",
    videoId: "iej7kmyqMQM",
    ready: true,
    logic: [
      "'Simple Past Tense' (Di'li Geçmiş Zaman) geçmişte BELİRLİ bir zamanda başlayıp bitmiş eylemleri anlatır ('yesterday, two days ago, last week, in 2019'). Düzenli fiiller '-ed' eki alır ('worked, played, studied'); sık kullanılan düzensiz fiiller ise ikinci hâllerine ('V2') döner ('go → went, see → saw, buy → bought, eat → ate').",
      "Simple Present'teki 'tek işaret kuralı' burada daha da nettir: 'V2' / '-ed' şekli YALNIZCA olumlu cümlede görünür! Olumsuz ve soru kurduğumuz anda geçmiş zaman işaretini did / didn't sırtlanır; bu yüzden ana fiil hemen en yalın ('V1') hâline döner ('Did you go?', 'Did you went?' DEĞİL! — She didn't buy it., She didn't bought it. DEĞİL!). Bütün özneler ('I, you, he, she, it, we, they') için yapı birebir aynıdır."
    ],
    table: {
      headers: ["Cümle Türü", "Şablon", "Düzenli (work)", "Düzensiz (go)"],
      rows: [
        ["Olumlu", "Özne + V2 (-ed / düzensiz)", "I worked late.", "She went home."],
        ["Olumsuz", "Özne + didn't + V1", "I didn't work late.", "She didn't go home."],
        ["Soru", "Did + özne + V1?", "Did you work late?", "Did she go home?"],
        ["-ed yazımı", "y→ied / kısa fiil çift harf", "study → studied, stop → stopped", ""]
      ]
    },
    examples: [
      { en: "We visited Cappadocia three years ago.", tr: "Üç yıl önce Kapadokya'yı ziyaret ettik.", why: "'Three years ago' bitmiş bir geçmiş noktasıdır; düzenli fiil '-ed' alır." },
      { en: "Did you see my message last night?", tr: "Dün gece mesajımı gördün mü?", why: "'Did' geçmiş zamanı taşıdığı için ana fiil 'saw' değil yalın 'see' olur." },
      { en: "He didn't eat breakfast this morning.", tr: "Bu sabah kahvaltı yapmadı.", why: "'Didn't' varken düzensiz fiil ikinci hâlinde ('ate') kalamaz, yalın 'eat'e döner." },
      { en: "I bought this coat in Istanbul.", tr: "Bu kabanı İstanbul'dan aldım.", why: "Olumlu cümlede 'buy' düzensiz fiilinin V2 hâli ('bought') kullanılır." }
    ],
    mistakes: [
      { wrong: "Did you went to the cinema?", right: "Did you go to the cinema?", why: "'Did' zaten geçmiş zaman işaretidir; ana fiil yalın ('V1') olmalıdır." },
      { wrong: "She didn't watched the film.", right: "She didn't watch the film.", why: "'Didn't' varken '-ed' eki düşer." },
      { wrong: "I studyed all night.", right: "I studied all night.", why: "Ünsüz + 'y' ile biten fiillerde '-ed' gelirken 'y' harfi 'i'ye döner: 'studied'." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "Hangi soru cümlesi doğrudur?",
        options: ["a) Did she bought a ticket?", "b) Did she buy a ticket?", "c) Bought she a ticket?", "d) Does she bought a ticket?"],
        answer: 1,
        explanation: "'Did + özne + yalın fiil (V1)': 'Did she buy...?'"
      },
      {
        id: "2",
        type: "mcq",
        q: "\"They ____ to Izmir last summer.\" boşluğuna hangisi gelmelidir?",
        options: ["a) go", "b) goed", "c) went", "d) did go"],
        answer: 2,
        explanation: "'Go' düzensiz bir fiildir; olumlu geçmiş hâli 'went' olur."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"He ____ the door and left.\" boşluğuna doğru yazım hangisidir?",
        options: ["a) stoped", "b) closeed", "c) closed", "d) closes"],
        answer: 2,
        explanation: "'e' ile biten düzenli fiillere yalnızca '-d' eklenir: 'closed'."
      },
      {
        id: "4",
        type: "open",
        q: "\"Dün yeni bir kitap aldım.\" cümlesini İngilizce yaz.",
        answer: "I bought a new book yesterday.",
        explanation: "Olumlu geçmiş cümlede 'buy' → 'bought', zaman zarfı ('yesterday') sonda."
      }
    ]
  },
  {
    id: 30,
    title: "Cümle Kurma Teknikleri",
    videoTitle: "İngilizcede Cümle Kurma Teknikleri #30",
    videoId: "NH4IjbtBk_A",
    ready: true,
    logic: [
      "Türkçede kelime sırası esnektir; 'Dün parkta hızlıca koştum' da denir, 'Parkta dün koştum' da. Çünkü ekler her kelimenin görevini zaten söyler. İngilizcede ise ekler yoktur; bir kelimenin özne mi nesne mi olduğunu yalnızca OTURDUĞU SIRA belirler. Bu yüzden İngilizce katı bir şablonla kurulur: SVOMPT — 'Subject' (Özne) + 'Verb' (Fiil) + 'Object' (Nesne) + 'Manner' (Nasıl) + 'Place' (Nerede) + 'Time' (Ne zaman).",
      "İki altın teknik işinizi kolaylaştırır: (1) Fiil ile Nesne'yi ASLA ayırmayın! Türkçeden çevirip 'I like very much coffee' demek yerine araya giren zarfı sona atın: 'I like coffee very much'. (2) Uzun bir cümle kurarken önce çekirdeği ('S + V + O': 'I read a book') kurun, sonra sırayla nasıl/nerede/ne zaman parçalarını ekleyin ('...quietly in the library yesterday'). Sadece vurgu için 'Time' parçası cümlenin EN BAŞINA alınabilir ('Yesterday, I read a book in the library.')."
    ],
    table: {
      headers: ["Harf", "Anlamı", "Soru", "Örnek Parça"],
      rows: [
        ["S", "Subject (Özne)", "Kim / ne?", "She"],
        ["V", "Verb (Fiil)", "Ne yapıyor / hangi durum?", "wrote"],
        ["O", "Object (Nesne)", "Neyi / kimi?", "an email"],
        ["M", "Manner (Durum/Nasıl)", "Nasıl?", "quickly"],
        ["P", "Place (Yer)", "Nerede?", "at the office"],
        ["T", "Time (Zaman)", "Ne zaman?", "yesterday morning"]
      ]
    },
    examples: [
      { en: "She wrote an email quickly at the office yesterday morning.", tr: "Dün sabah ofiste hızlıca bir e-posta yazdı.", why: "S (She) + V (wrote) + O (an email) + M (quickly) + P (at the office) + T (yesterday morning)." },
      { en: "I like Turkish tea very much.", tr: "Türk çayını çok severim.", why: "Fiil ('like') ile nesne ('Turkish tea') ayrılmaz; 'very much' nesneden sonra gelir." },
      { en: "Last night, we watched a documentary at home.", tr: "Dün gece evde bir belgesel izledik.", why: "Zaman ifadesi ('Last night') vurgu için başa taşınabilir; kalan S+V+O+P sırası bozulmaz." },
      { en: "They go to the gym every Tuesday.", tr: "Her salı spor salonuna giderler.", why: "Yer ('to the gym') her zaman zamandan ('every Tuesday') önce gelir." }
    ],
    mistakes: [
      { wrong: "I drink every morning coffee.", right: "I drink coffee every morning.", why: "Fiil ile nesne arasına zaman zarfı girmez; zaman cümlenin sonunda durur." },
      { wrong: "She speaks very well English.", right: "She speaks English very well.", why: "Nesne ('English') fiile yapışık kalır; 'how' parçası ('very well') ondan sonra gelir." },
      { wrong: "We went yesterday to the cinema.", right: "We went to the cinema yesterday.", why: "SVOMPT kuralına göre Yer ('to the cinema') Zamandan ('yesterday') önce gelir." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "SVOMPT kuralına göre hangi cümle EN DOĞRU sıradadır?",
        options: ["a) I watched yesterday a movie at home.", "b) I watched a movie at home yesterday.", "c) I at home watched a movie yesterday.", "d) Yesterday watched I a movie at home."],
        answer: 1,
        explanation: "S (I) + V (watched) + O (a movie) + P (at home) + T (yesterday)."
      },
      {
        id: "2",
        type: "mcq",
        q: "Hangi cümlede fiil ve nesne DOĞRU şekilde yan yana tutulmuştur?",
        options: ["a) He loves very much jazz music.", "b) He very much loves jazz music.", "c) He loves jazz music very much.", "d) Jazz music loves he very much."],
        answer: 2,
        explanation: "'Verb + Object' ('loves jazz music') ayrılmaz; 'very much' sona gelir ('He very much loves...' yalnızca nadiren vurgu amaçlıdır, temel kural SVO + sonda zarftır)."
      },
      {
        id: "3",
        type: "mcq",
        q: "Cümle sonuna eklenirken Yer (P) ve Zaman (T) sıralaması nasıldır?",
        options: ["a) Önce Zaman, sonra Yer", "b) Önce Yer, sonra Zaman", "c) Fiilden önce Yer ve Zaman", "d) Nesne ile Fiil arasına Yer"],
        answer: 1,
        explanation: "Standart İngilizce sırası 'Place → Time' şeklindedir: 'in the park yesterday'."
      },
      {
        id: "4",
        type: "open",
        q: "Karışık kelimeleri doğru sırayla yaz: \"every Sunday / football / in the park / they / play\"",
        answer: "They play football in the park every Sunday. / Every Sunday, they play football in the park. / Every Sunday they play football in the park.",
        explanation: "S (They) + V (play) + O (football) + P (in the park) + T (every Sunday)."
      }
    ]
  },
  {
    id: 31,
    title: "Future Tense: Be Going To",
    videoTitle: "Future Tense Be Going To Konu Anlatımı #31",
    videoId: "fIvVSbc6u_o",
    ready: true,
    logic: [
      "Türkçede gelecek için tek bir '-ecek / -acak' eki kullanırız. İngilizce ise geleceği nasıl düşündüğümüze göre farklı yapılar seçer. 'Be going to' ('am/is/are + going to + V1') iki temel durumda devreye girer: (1) Konuşma anından ÖNCE verilmiş bir karar, niyet veya plan ('Bu yaz İspanya'ya gideceğim — zaten karar verdim'), (2) Şimdiki anda gözümüzün önünde duran SOMUT bir kanıta dayalı tahmin ('Kara bulutlara bak, yağmur yağacak!').",
      "Buradaki 'going' fiili 'gitmek' anlamına gelmez; sadece bir niyet/gelecek göstergesidir — bu yüzden 'I am going to go to Istanbul' gibi bir cümle tamamen doğrudur. En kritik kural 'am / is / are' köprüsünü asla düşürmemektir ('I going to study' yanlıştır). Günlük konuşmada 'going to' sıkça 'gonna' olarak telaffuz edilir ama resmi yazıda her zaman 'going to' yazılır."
    ],
    table: {
      headers: ["Cümle Türü", "Şablon", "Örnek", "Dikkat"],
      rows: [
        ["Olumlu", "Özne + am/is/are + going to + V1", "She is going to buy a car.", "'am/is/are' zorunlu!"],
        ["Olumsuz", "Özne + am not / isn't / aren't + going to + V1", "We aren't going to watch it.", "Fiil daima yalın (V1)"],
        ["Soru", "Am/Is/Are + özne + going to + V1?", "Are you going to call him?", "'Do you going to' YASAK"],
        ["Kanıtlı tahmin", "Görünen ipucu + be going to + V1", "Look at those clouds! It's going to rain.", "Tahmin havadan değil, gördüğünden"]
      ]
    },
    examples: [
      { en: "I am going to start a new course next Monday.", tr: "Gelecek pazartesi yeni bir kursa başlayacağım.", why: "Karar konuşma anından önce verildiği (plan/niyet) için 'be going to' kullanılır." },
      { en: "Watch out! That glass is going to fall!", tr: "Dikkat et! O bardak düşecek!", why: "Bardağın masanın kenarında sallanması gibi somut bir kanıt var → 'is going to fall'." },
      { en: "She isn't going to accept that offer.", tr: "O teklifi kabul etmeyecek.", why: "Önceden verilmiş olumsuz bir niyet: 'isn't going to + V1'." },
      { en: "Are they going to move to another city?", tr: "Başka bir şehre mi taşınacaklar?", why: "Plan sorusu: 'Are' öznenin önüne geçer, 'going to + V1' yerinde kalır." }
    ],
    mistakes: [
      { wrong: "I going to visit my uncle tomorrow.", right: "I am going to visit my uncle tomorrow.", why: "'am/is/are' yardımcı fiili asla atlanamaz." },
      { wrong: "She is going to buys a laptop.", right: "She is going to buy a laptop.", why: "'going to' arkasından gelen ana fiil daima yalın (V1) hâlde olmalıdır." },
      { wrong: "Are you gonna write it in an essay?", right: "Are you going to write it in an essay?", why: "'Gonna' yalnızca günlük konuşma telaffuzudur; yazılı metinde 'going to' kullanılır." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"Look at that black smoke! The building ____.\" boşluğuna hangisi en uygundur?",
        options: ["a) going to burn", "b) is going to burn", "c) burns", "d) are going to burn"],
        answer: 1,
        explanation: "Gözle görülen somut kanıt ('black smoke') + tekil özne → 'is going to burn'."
      },
      {
        id: "2",
        type: "mcq",
        q: "Hangi cümle dilbilgisi açısından doğrudur?",
        options: ["a) They going to travel to Japan.", "b) They are going to traveling to Japan.", "c) They are going to travel to Japan.", "d) They is going to travel to Japan."],
        answer: 2,
        explanation: "Çoğul 'they' + 'are' + 'going to' + yalın fiil ('travel')."
      },
      {
        id: "3",
        type: "mcq",
        q: "Aşağıdakilerden hangisi 'be going to' yapısının doğru olumsuz sorusudur?",
        options: ["a) Do you going to come?", "b) Are you going to come?", "c) Will you going to come?", "d) Going you to come?"],
        answer: 1,
        explanation: "Soru 'Am/Is/Are + özne + going to + V1?' sırasıyla kurulur."
      },
      {
        id: "4",
        type: "open",
        q: "\"Bu hafta sonu evimi temizleyeceğim.\" (plan) cümlesini 'going to' ile İngilizce yaz.",
        answer: "I am going to clean my house this weekend. / I'm going to clean my house this weekend. / I am going to clean my home this weekend. / I'm going to clean my home this weekend.",
        explanation: "Önceden yapılmış plan: 'I am / I'm going to clean my house this weekend.'"
      }
    ]
  },
  {
    id: 32,
    title: "Future Tense: Will",
    videoTitle: "Future Tense Will Konu Anlatımı #32",
    videoId: "S1V8wSSYasU",
    ready: true,
    logic: [
      "'Will' bir modal yardımcı fiildir; yani tüm öznelerle (I, you, he, she, it, we, they) hiç değişmeden aynı kalır ve arkasından daima yalın fiil (V1) ister. Olumsuz hâli 'won't' ('will not') şeklindedir ve soruda 'Will' öznenin önüne geçer.",
      "'Will' özellikle şu dört durumda kullanılır: (1) Tam konuşma anında verilen ANLIK kararlar ('Telefon çalıyor, ben bakarım!'), (2) Söz verme, gönüllü yardım ve teklifler ('Söz veriyorum geç kalmayacağım'), (3) Kişisel görüş, umut veya tahmine dayalı öngörüler ('Bence maçı kazanacaklar' — 'I think / hope / probably / I'm sure'), (4) Kibar istekler ('Will you help me?')."
    ],
    table: {
      headers: ["Kullanım", "Örnek", "Anahtar İpucu"],
      rows: [
        ["Anlık karar", "I'm thirsty. I'll get some water.", "Önceden plan YOK, o an çıktı"],
        ["Söz / teklif", "I'll carry your bag. / I won't tell anyone.", "Promise, offer, volunteer"],
        ["Görüş / tahmin", "I think it will snow tonight.", "I think, probably, hope, be sure"],
        ["Olumsuz (won't)", "He won't be at the office tomorrow.", "'willn't' YOK → 'won't'"],
        ["Soru", "Will you open the window?", "İstek veya gelecek sorusu"]
      ]
    },
    examples: [
      { en: "The doorbell is ringing. — I'll open it!", tr: "Kapı zili çalıyor. — Ben açarım!", why: "Karar konuşma anında spontane verildiği için 'will' ('I'll') kullanılır." },
      { en: "I promise I won't forget your birthday.", tr: "Söz veriyorum doğum gününü unutmayacağım.", why: "Söz verme ve taahhüt cümlelerinde 'will / won't' doğal tercihtir." },
      { en: "I think our team will win the match.", tr: "Bence takımımız maçı kazanacak.", why: "Somut bir kanıttan değil, kişisel fikirden ('I think') doğan tahmin → 'will'." },
      { en: "Will you send me the notes later?", tr: "Notları bana daha sonra gönderir misin?", why: "Kibar günlük isteklerde 'Will you + V1?' yaygın kullanılır." }
    ],
    mistakes: [
      { wrong: "He will goes to Ankara tomorrow.", right: "He will go to Ankara tomorrow.", why: "'Will' bir modal fiildir; arkasındaki fiil '-s' almaz, yalın (V1) kalır." },
      { wrong: "She willn't come to the party.", right: "She won't come to the party.", why: "'will + not' kısaltması 'willn't' değil 'won't' şeklindedir." },
      { wrong: "I am will call you tonight.", right: "I will call you tonight. / I'll call you tonight.", why: "'Will' yardımcı fiili 'am/is/are' ile birlikte kullanılmaz." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"Oh no, I forgot to buy bread! — Don't worry, I ____ some now.\" boşluğuna hangisi uygundur?",
        options: ["a) buy", "b) 'll buy", "c) 'm going to bought", "d) will buys"],
        answer: 1,
        explanation: "Konuşma anında verilen spontane karar/yardım teklifi → 'll buy."
      },
      {
        id: "2",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) She will to finish it soon.", "b) She won't finishes it soon.", "c) She won't finish it soon.", "d) She doesn't will finish it soon."],
        answer: 2,
        explanation: "Olumsuz 'won't' + yalın fiil ('finish')."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"I hope it ____ tomorrow.\" boşluğuna hangisi gelir?",
        options: ["a) won't rain", "b) willn't rain", "c) doesn't will rain", "d) won't rains"],
        answer: 0,
        explanation: "'hope' ile kişisel dilek/tahmin + doğru olumsuz kısaltma 'won't rain'."
      },
      {
        id: "4",
        type: "open",
        q: "\"Söz veriyorum yarın seni arayacağım.\" cümlesini 'will' ile İngilizce yaz.",
        answer: "I promise I will call you tomorrow. / I promise I'll call you tomorrow. / I promise, I will call you tomorrow. / I promise, I'll call you tomorrow.",
        explanation: "Söz verme kalıbı: 'I promise I will / I'll call you tomorrow.'"
      }
    ]
  },
  {
    id: 33,
    title: "Will ve Be Going To Farkı",
    videoTitle: "Will - Be going to Farkı #33",
    videoId: "_tgeqvunQOc",
    ready: true,
    logic: [
      "'Will' ve 'be going to' ikisi de Türkçeye '-ecek / -acak' diye çevrilir; aralarındaki asıl fark geleceğin ne kadar uzak olduğu DEĞİL, kararın NE ZAMAN verildiği ve tahminin NEYE dayandığıdır. Kendinize şu iki soruyu sorun: (1) Kararı ŞİMDİ mi verdim ('will'), yoksa DAHA ÖNCE mi planlamıştım ('be going to')? (2) Bu benim KİŞİSEL fikrim mi ('will'), yoksa GÖZÜMLE gördüğüm bir kanıt mı ('be going to')?",
      "Üçlü tabloyu tamamlamak için Konu #23'teki Present Continuous'u da hatırlayın: önceden niyet ettiğimiz plan 'I'm going to meet Ali', ama tarihi/saati/yeri kesinleşmiş randevu ise 'I'm meeting Ali at 7 tonight' olarak daha da somut söylenir. Zaman bağlaçlarından (when, before, after, as soon as, if) sonra ise gelecek anlamında 'will' gelmez, Simple Present kullanılır!"
    ],
    table: {
      headers: ["Durum", "Will", "Be Going To"],
      rows: [
        ["Karar anı", "Konuşurken (anlık): I'll grab a taxi.", "Önceden planlı: I'm going to fly on Monday."],
        ["Tahmin dayanağı", "Kişisel görüş / his: I think he'll pass.", "Görünen kanıt: He studied hard / Look at the sky!"],
        ["Söz & teklif", "I'll help you with that box.", "Niyet vurgusu (teklif değil)"],
        ["Tarihi kesin randevu", "—", "Present Continuous daha doğal: We're meeting at 8."]
      ]
    },
    examples: [
      { en: "It's cold in here. — I'll close the window.", tr: "Burası soğuk. — Pencereyi kapatırım.", why: "Karar 'Burası soğuk' cümlesini duyduğu AN verildiği için 'will' seçilir." },
      { en: "Why did you buy paint? — I'm going to paint my bedroom.", tr: "Neden boya aldın? — Yatak odamı boyayacağım.", why: "Boya zaten alındığına göre karar daha önceden verilmiştir → 'be going to'." },
      { en: "I think people will live longer in 2050.", tr: "Bence insanlar 2050'de daha uzun yaşayacak.", why: "Şu an kanıtlanamayan genel bir fikir/tahmin → 'will'." },
      { en: "Slow down! We're going to crash!", tr: "Yavaşla! Çarpacağız!", why: "Öndeki tehlikeli durum somut bir kanıttır → 'be going to'." }
    ],
    mistakes: [
      { wrong: "I bought tickets yesterday. I will go to Rome.", right: "I bought tickets yesterday. I'm going to go to Rome. / I'm going to Rome.", why: "Bilet alındığına göre karar önceden verilmiş bir plandır → 'be going to' veya Present Continuous." },
      { wrong: "Look at those dark clouds! It will rain.", right: "Look at those dark clouds! It's going to rain.", why: "Gökyüzündeki koyu bulutlar somut kanıt olduğu için 'be going to' çok daha doğaldır." },
      { wrong: "I will call you when I will arrive.", right: "I will call you when I arrive.", why: "'When' zaman bağlacının olduğu yan cümlede 'will' kullanılmaz, geniş zaman ('arrive') gelir." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"Why are you holding a towel? — I ____ a shower.\" boşluğuna hangisi en uygundur?",
        options: ["a) 'll take", "b) 'm going to take", "c) will takes", "d) take"],
        answer: 1,
        explanation: "Havlu elinde olduğuna göre karar önceden verilmiş → 'm going to take."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"My phone battery is dead! — No problem, I ____ you mine.\" boşluğuna hangisi uygundur?",
        options: ["a) 'm going to lend", "b) lend", "c) 'll lend", "d) going to lend"],
        answer: 2,
        explanation: "Anlık yardım teklifi → 'll lend."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) I'll text you when I will get home.", "b) I'll text you when I get home.", "c) I text you when I will get home.", "d) I'm going to text you when I'll get home."],
        answer: 1,
        explanation: "Zaman bağlacı ('when') sonrasında 'will' değil Simple Present ('get') gelir."
      },
      {
        id: "4",
        type: "open",
        q: "\"O çok yorgun görünüyor, uyuyacak.\" (kanıtlı tahmin) cümlesini İngilizce yaz.",
        answer: "She looks very tired, she is going to sleep. / She looks very tired, she's going to sleep. / He looks very tired, he is going to sleep. / He looks very tired, he's going to sleep.",
        explanation: "Görünür kanıt ('looks very tired') → 'is going to sleep'."
      }
    ]
  },
  {
    id: 34,
    title: "Much, Many, A few, A little",
    videoTitle: "Much, Many, A few, A little Konu Anlatımı #34",
    videoId: "xXMYMX5iyvk",
    ready: true,
    logic: [
      "Miktar kelimelerinde ilk soru her zaman Konu #18'deki ayrımdır: isim SAYILABİLİR çoğul mu ('books, friends, eggs'), yoksa SAYILAMAZ mı ('water, time, money, sugar')? Sayılabilir çoğul isimler 'many' ve 'a few / few' alır. Sayılamayan isimler 'much' ve 'a little / little' alır. 'A lot of / lots of' ise joker gibidir: olumlu cümlelerde ikisiyle de doğal olarak kullanılır (İngilizcede olumlu düz cümlede 'I have much money' yerine 'I have a lot of money' denir).",
      "En ince ve sınavlarda en çok sorulan fark 'a' artikelindedir! 'a few / a little' OLUMLU bir hava taşır ('biraz / birkaç tane var, idare eder'). Başındaki 'a' kalktığında 'few / little' OLUMSUZ bir hava taşır ('neredeyse hiç yok, yetersiz!'). Örneğin 'I have a few friends' = birkaç arkadaşım var (mutluyum); 'I have few friends' = çok az arkadaşım var (neredeyse yalnızım)."
    ],
    table: {
      headers: ["Miktar", "Sayılabilen Çoğul", "Sayılamayan", "Kullanım / Ton"],
      rows: [
        ["Çok", "many (soru & olumsuzda yaygın)", "much (soru & olumsuzda yaygın)", "Olumluda ikisinin yerine 'a lot of'"],
        ["Biraz / birkaç (olumlu)", "a few friends (yeterli)", "a little time (biraz var)", "Önünde 'a' = olumlu ton"],
        ["Çok az (olumsuz)", "few friends (neredeyse yok)", "little time (yetersiz)", "'a' yok = olumsuz/eksik ton"],
        ["Çok (joker)", "a lot of / lots of books", "a lot of / lots of water", "Her iki grupta da doğal"]
      ]
    },
    examples: [
      { en: "How much sugar do you take in your tea?", tr: "Çayına ne kadar şeker alırsın?", why: "'Sugar' sayılamayan isim olduğu için 'How many' değil 'How much' sorulur." },
      { en: "We have a little time left, so we can grab coffee.", tr: "Biraz vaktimiz kaldı, o yüzden kahve alabiliriz.", why: "'A little' sayılamayan 'time' ile 'biraz var, yeterli' anlamında olumlu ton verir." },
      { en: "Unfortunately, very few people came to the meeting.", tr: "Ne yazık ki toplantıya neredeyse hiç kimse (çok az kişi) gelmedi.", why: "'Unfortunately' olumsuz tondur ve 'people' sayılabilir çoğul → 'few'." },
      { en: "There aren't many good restaurants in this village.", tr: "Bu köyde fazla iyi restoran yok.", why: "Olumsuz cümle + çoğul sayılabilir isim → 'many'." }
    ],
    mistakes: [
      { wrong: "How many money do you have?", right: "How much money do you have?", why: "'Money' İngilizcede sayılamayan isimdir; 'How much' kullanılır." },
      { wrong: "I bought a few furniture.", right: "I bought a little / some furniture. / I bought a few pieces of furniture.", why: "'Furniture' sayılamaz; 'a few' yalnızca sayılabilir çoğul isimlerle kullanılır." },
      { wrong: "We have much time, don't worry.", right: "We have a lot of time, don't worry.", why: "Olumlu düz cümlede 'much' kulağa sert/doğal dışı gelir; 'a lot of' tercih edilir." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"We must hurry! We have ____ time before the train leaves.\" boşluğuna hangisi uygundur?",
        options: ["a) a few", "b) many", "c) little", "d) a little"],
        answer: 2,
        explanation: "'We must hurry' yetersizlik/olumsuz ton verir ve 'time' sayılamaz → 'little' (a'sız)."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"How ____ emails did you receive today?\" boşluğuna hangisi gelmelidir?",
        options: ["a) much", "b) many", "c) little", "d) a little"],
        answer: 1,
        explanation: "'Emails' sayılabilir çoğul isimdir → 'How many'."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle 'Birkaç iyi fikrim var.' (olumlu/yeterli ton) anlamına gelir?",
        options: ["a) I have few good ideas.", "b) I have little good ideas.", "c) I have a few good ideas.", "d) I have a little good ideas."],
        answer: 2,
        explanation: "Sayılabilir çoğul 'ideas' + olumlu ton → 'a few good ideas'."
      },
      {
        id: "4",
        type: "open",
        q: "\"Buzdolabında biraz süt var.\" cümlesini 'a little' ile İngilizce yaz.",
        answer: "There is a little milk in the fridge. / There's a little milk in the fridge. / There is a little milk in the refrigerator.",
        explanation: "Sayılamayan 'milk' + 'There is' + 'a little'."
      }
    ]
  },
  {
    id: 35,
    title: "Shall, Let's, Why don't, How about",
    videoTitle: "Shall, Let's, Why don't, How about Konu Anlatımı #35",
    videoId: "5BT8C4xzsL0",
    ready: true,
    logic: [
      "Öneri sunmanın İngilizcede dört klasik kalıbı vardır; anlamları çok yakındır ama hepsinin arkasındaki DİLBİLGİSİ şablonu farklıdır. En sık yapılan sınav ve konuşma hatası birinin sonuna diğerinin fiil biçimini takmaktır.",
      "Tek bakışta üçü yalın fiil (V1) alır: 'Let's + V1.', 'Shall I/we + V1?', 'Why don't we/you + V1?'. Yalnızca 'How about / What about' farklıdır — 'about' bir edat olduğu için arkasından isim veya fiil-ing (V-ing) gelmek ZORUNDADIR! Ayrıca 'Shall' günümüzde neredeyse yalnızca 'I' ve 'we' özneleriyle nazik teklif veya öneri sorusu kurmak için kullanılır."
    ],
    table: {
      headers: ["Kalıp", "Arkasından Ne Gelir?", "Cümle Tipi", "Örnek"],
      rows: [
        ["Let's", "V1 (yalın fiil)", "Olumlu/olumsuz öneri (nokta)", "Let's order pizza."],
        ["Shall we / I", "V1 (yalın fiil)", "Soru (sadece I / we!)", "Shall we start? / Shall I help you?"],
        ["Why don't we / you", "V1 (yalın fiil)", "Soru şeklinde öneri", "Why don't you rest a bit?"],
        ["How about / What about", "V-ing VEYA isim", "Soru (edat kuralı!)", "How about going for a walk? / What about tea?"]
      ]
    },
    examples: [
      { en: "Shall we take a short break?", tr: "Kısa bir mola verelim mi?", why: "'Shall' burada 'I/we' ile ortak bir öneri sorusu kurar; fiil yalın (V1) gelir." },
      { en: "How about watching a documentary tonight?", tr: "Bu akşam belgesel izlemeye ne dersin?", why: "'About' edatından sonra fiil mutlaka '-ing' eki alır ('watch' değil 'watching')." },
      { en: "Why don't you call him and ask?", tr: "Neden onu arayıp sormuyorsun? (Arayıp sorsana!)", why: "Eleştiri değil samimi öneri anlamı taşır; fiil yalın (V1) gelir." },
      { en: "Let's not drive; the traffic is terrible.", tr: "Araba sürmeyelim; trafik berbat.", why: "'Let's' soru değildir, nokta ile biter ve olumsuzu 'Let's not + V1' olur." }
    ],
    mistakes: [
      { wrong: "How about go to the cinema?", right: "How about going to the cinema?", why: "'About' bir edat olduğu için arkasından V1 değil V-ing gelir." },
      { wrong: "Shall you open the door?", right: "Will you / Could you open the door?", why: "'Shall' öneri/teklif sorusu olarak yalnızca 'I' ve 'we' ile kullanılır." },
      { wrong: "Let's to meet at five?", right: "Let's meet at five.", why: "'Let's' arkasından 'to' almaz ve soru işareti yerine nokta konur." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"What about ____ dinner together this Friday?\" boşluğuna hangisi gelmelidir?",
        options: ["a) have", "b) to have", "c) having", "d) had"],
        answer: 2,
        explanation: "'What about / How about' yapısından sonra fiil '-ing' alır → 'having'."
      },
      {
        id: "2",
        type: "mcq",
        q: "Hangi öneri cümlesi DOĞRUDUR?",
        options: ["a) Shall you help me with this bag?", "b) Shall I help you with this bag?", "c) Let's going home now.", "d) Why don't we to eat outside?"],
        answer: 1,
        explanation: "'Shall' teklif/öneri sorusunda yalnızca 'I' ve 'we' ile kullanılır + V1."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"____ go to the beach tomorrow.\" boşluğuna hangisi uyar?",
        options: ["a) How about", "b) Why don't", "c) Let's", "d) What about"],
        answer: 2,
        explanation: "Cümle sonunda soru işareti yok ve arkasından yalın fiil ('go') geliyor → 'Let's'."
      },
      {
        id: "4",
        type: "open",
        q: "\"Yürüyüşe çıkmaya ne dersin?\" cümlesini 'How about' ile İngilizce yaz.",
        answer: "How about going for a walk? / How about taking a walk? / How about a walk?",
        explanation: "'How about' + V-ing ('going for a walk') veya isim ('a walk')."
      }
    ]
  },
  {
    id: 36,
    title: "Must, Should, Have to",
    videoTitle: "Must, Should, Have to Kullanımı #36",
    videoId: "pGb-ujyyuQE",
    ready: true,
    logic: [
      "Tavsiye ve zorunluluk merdiveninde üç ana basamak vardır: 'should' hafif ve iyi niyetli TAVSİYEDİR ('-melisin', yapmazsan ayıp/tehlike olmaz), 'must' konuşanın içinden gelen güçlü zorunluluk veya yazılı/resmi kuraldır, 'have to / has to' ise senden bağımsız dış kural/şarttır ('patron/yasa/koşul gereği'). 'Must' geçmiş zamanda ve gelecekte çekimlenmez; onun yerine 'had to' (geçmiş) ve 'will have to' (gelecek) kullanılır.",
      "İngilizcedeki EN BÜYÜK anlam tuzaklarından biri olumsuz hâllerindedir: 'mustn't' ile 'don't have to' birbirinin zıddı gibidir! 'mustn't' = KESİN YASAK ('yapmamalısın, yasak!'), 'don't have to' = GEREK YOK ('yapmak zorunda değilsin, istersen yaparsın'). Örneğin 'You mustn't park here' = buraya park etmek yasaktır; 'You don't have to come early' = erken gelmek zorunda değilsin (ama istersen gelebilirsin)."
    ],
    table: {
      headers: ["Yapı", "Güç / Kaynak", "Olumsuz Anlamı", "Örnek"],
      rows: [
        ["should", "Tavsiye / doğru olan", "shouldn't (yapmaman iyi olur)", "You should sleep more."],
        ["must", "Güçlü zorunluluk (içsel / kural)", "mustn't = YASAK!", "You must wear a seatbelt."],
        ["have to / has to", "Dış zorunluluk (yasa / iş / şart)", "don't/doesn't have to = GEREK YOK", "I have to wake up at 6 for work."],
        ["Geçmiş / gelecek", "had to / will have to", "didn't have to / won't have to", "Yesterday I had to wait an hour."]
      ]
    },
    examples: [
      { en: "You mustn't smoke in the hospital.", tr: "Hastanede sigara içemezsin (yasaktır).", why: "Katı bir yasak söz konusu olduğu için 'don't have to' değil 'mustn't' kullanılır." },
      { en: "Tomorrow is Sunday, so I don't have to get up early.", tr: "Yarın pazar, bu yüzden erken kalkmak zorunda değilim.", why: "Yasak değil, zorunluluğun olmaması (isteğe bağlılık) → 'don't have to'." },
      { en: "You look tired; you should see a doctor.", tr: "Yorgun görünüyorsun; bir doktora görünmelisin.", why: "Zorlama değil iyi niyetli tavsiye → 'should'." },
      { en: "We had to cancel the picnic because of the storm.", tr: "Fırtına yüzünden pikniği iptal etmek zorunda kaldık.", why: "Geçmiş zamanda 'must' kullanılmaz; onun yerine 'had to' gelir." }
    ],
    mistakes: [
      { wrong: "Yesterday I must go to the dentist.", right: "Yesterday I had to go to the dentist.", why: "'Must' yalnızca şimdiki/gelecek zorunlulukta kullanılır; geçmişte 'had to' zorunludur." },
      { wrong: "You mustn't buy milk; we already have plenty.", right: "You don't have to buy milk; we already have plenty.", why: "Süt almak yasak değil, gereksizdir → 'don't have to'." },
      { wrong: "She have to finish the report today.", right: "She has to finish the report today.", why: "'He/she/it' ile 'have to' değil 'has to' (soruda/olumsuzda 'does/doesn't have to') gelir." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"Entrance is free. You ____ buy a ticket.\" boşluğuna hangisi gelmelidir?",
        options: ["a) mustn't", "b) don't have to", "c) shouldn't", "d) haven't to"],
        answer: 1,
        explanation: "Giriş ücretsiz olduğuna göre bilet almak yasak değil, gereksizdir → 'don't have to'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"Children ____ play with matches; it's dangerous.\" boşluğuna hangisi uygundur?",
        options: ["a) don't have to", "b) doesn't have to", "c) mustn't", "d) didn't have to"],
        answer: 2,
        explanation: "Tehlikeli olduğu için kesin yasak/uyarı → 'mustn't'."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"Last week we ____ work late every evening.\" boşluğuna hangisi gelir?",
        options: ["a) must", "b) should", "c) had to", "d) have to"],
        answer: 2,
        explanation: "'Last week' geçmiş zamandır; zorunluluk geçmişte 'had to' ile ifade edilir."
      },
      {
        id: "4",
        type: "open",
        q: "\"Daha fazla su içmelisin.\" (tavsiye) cümlesini İngilizce yaz.",
        answer: "You should drink more water.",
        explanation: "Tavsiye bildiren modal 'should' + yalın fiil ('drink')."
      }
    ]
  },
  {
    id: 37,
    title: "May, Might, Can, Could (Olasılık)",
    videoTitle: "May, Might, Can, Could (Olasılık) #37",
    videoId: "QCYWiRpMBz8",
    ready: true,
    logic: [
      "Emin olmadığımız bir durumu anlatırken İngilizce olasılık modallarını kullanır: 'may', 'might' ve 'could' (+ V1) şimdiki veya gelecekteki BELİRLİ bir durumun mümkün olduğunu (%30–50 ihtimal) söyler. 'Might' konuşma dilinde 'may'den bir tık daha zayıf/temkinli duyulur. Buradaki 'could' geçmiş zaman DEĞİLDİR — 'Olabilir' anlamına gelen bir şimdiki/gelecek olasılık modalıdır.",
      "Türkçede hem 'İstanbul sıcak olabilir' (genel) hem de 'Ali evde olabilir' (şu an) derken aynı '-ebilir' ekini kullanırız; İngilizce bunu ayırır! 'Can' yalnızca GENEL/TEORİK olasılıkta kullanılır ('Winters can be harsh here'). Şu anki belirsiz bir durum için 'He can be at home' DENMEZ — 'He may / might / could be at home' denir! Olumsuzlukta ise 'may not / might not' = 'olmayabilir', 'can't' = 'OLAMAZ!' (kesin imkânsızlık) demektir."
    ],
    table: {
      headers: ["Modal", "Olasılık Türü", "Örnek", "Dikkat"],
      rows: [
        ["may / might / could", "Belirli an / gelecek ihtimali (~%30–50)", "She may/might/could be late.", "'could' burada geçmiş DEĞİL"],
        ["can", "Genel / teorik ihtimal", "It can get very hot in Adana.", "Tekil an tahmini için kullanma!"],
        ["may not / might not", "Olumsuz ihtimal ('olmayabilir')", "He might not come tonight.", "'mightn't' nadir; ayrı yaz"],
        ["can't", "İmkânsızlık ('olamaz!')", "That can't be true! He's in London.", "Güçlü mantıksal ret"]
      ]
    },
    examples: [
      { en: "Take an umbrella; it might rain this afternoon.", tr: "Şemsiye al; bu öğleden sonra yağmur yağabilir.", why: "Belirli bir gelecek zaman ihtimali için 'might / may / could' uygundur." },
      { en: "She isn't answering her phone. She could be in a meeting.", tr: "Telefonunu açmıyor. Toplantıda olabilir.", why: "Şu anki belirsiz durum tahmini: 'can be' değil 'could / may / might be'." },
      { en: "That can't be Ali! Ali is in Germany this week.", tr: "O Ali olamaz! Ali bu hafta Almanya'da.", why: "Kesin mantıksal imkânsızlık ('olamaz') İngilizcede 'mustn't' değil 'can't' ile söylenir." },
      { en: "Driving on icy roads can be dangerous.", tr: "Buzlu yollarda araba sürmek tehlikeli olabilir.", why: "Her zaman geçerli genel/teorik olasılık → 'can'." }
    ],
    mistakes: [
      { wrong: "Where is Sarah? — She can be at the library.", right: "Where is Sarah? — She may/might/could be at the library.", why: "Belirli bir şimdiki tahmin için olumlu 'can' kullanılmaz." },
      { wrong: "He may not be right — He mustn't be right.", right: "He might not be right. / He can't be right.", why: "Olumsuz çıkarımda 'mustn't' (yasak) kullanılmaz; imkânsızlık için 'can't', düşük ihtimal için 'may not / might not' gerekir." },
      { wrong: "It may to snow tonight.", right: "It may snow tonight.", why: "Tüm modallar gibi 'may / might / could' arkasından yalın fiil (V1) alır." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"I don't know where my keys are. They ____ in the car.\" boşluğuna hangisi UYMAZ?",
        options: ["a) might be", "b) may be", "c) could be", "d) can be"],
        answer: 3,
        explanation: "Şu anki belirli bir durum tahmininde olumlu 'can' kullanılmaz; 'may/might/could' kullanılır."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"He just ate three pizzas. He ____ be hungry!\" boşluğuna hangisi en uygundur?",
        options: ["a) can't", "b) may", "c) might", "d) mustn't"],
        answer: 0,
        explanation: "Mantıksal imkânsızlık ('aç olamaz!') için 'can't' kullanılır."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle 'genel/teorik bir olasılığı' doğru anlatır?",
        options: ["a) Summers here can be very dry.", "b) He can be sleeping right now.", "c) It can rain at 5 p.m. today.", "d) That package can arrive tomorrow."],
        answer: 0,
        explanation: "Tekrarlanan genel gerçek/olasılık için 'can' doğal olarak kullanılır."
      },
      {
        id: "4",
        type: "open",
        q: "\"O bu akşam evde olmayabilir.\" (erkek) cümlesini 'might' ile İngilizce yaz.",
        answer: "He might not be at home tonight. / He might not be home tonight.",
        explanation: "Olumsuz ihtimal: 'He + might not + be + (at) home tonight.'"
      }
    ]
  },
  {
    id: 38,
    title: "May, Might, Can, Could (Rica)",
    videoTitle: "May, Might, Can, Could (Rica) #38",
    videoId: "rUBoVqMZdqQ",
    ready: true,
    logic: [
      "Aynı dört modal fiil soru hâlinde karşımızdakinden rica etmek veya izin istemek için kullanıldığında bir KİBARLIK merdiveni oluşturur. En samimi ve günlük basamak 'Can' (arkadaş, aile), bir üstteki kibar ve her ortamda güvenli basamak 'Could' (iş, mağaza, yabancı), en resmi izin basamağı ise 'May'dir ('Might I...?' ise çok resmi ve nadirdir).",
      "İki kritik kural vardır: (1) Buradaki 'Could you...?' ve 'Could I...?' geçmiş zaman DEĞİLDİR; 'can'in daha yumuşak ve nazik hâlidir. (2) 'May' ve 'Might' ile izin isterken yalnızca 'I' veya 'we' öznesi kullanılır ('May I sit here?') — karşı taraftan bir şey rica ederken 'May you help me?' DENMEZ! Cevap verirken ise tekrar şimdiki/resmi modala dönülür ('Yes, you can' / 'Yes, you may', ama 'Yes, you could' DENMEZ)."
    ],
    table: {
      headers: ["Kalıp", "Kibarlık Düzeyi", "Özne", "Örnek"],
      rows: [
        ["Can I / Can you...?", "Samimi / günlük", "I, we, you", "Can you pass the salt?"],
        ["Could I / Could you...?", "Kibar / güvenli (standart)", "I, we, you", "Could you repeat that, please?"],
        ["May I / May we...?", "Resmi izin isteme", "Sadece I / we!", "May I ask a question?"],
        ["Might I...?", "Çok resmi / edebi (nadir)", "Sadece I / we!", "Might I make a suggestion?"]
      ]
    },
    examples: [
      { en: "Could you speak a little more slowly, please?", tr: "Biraz daha yavaş konuşabilir misiniz lütfen?", why: "Yabancılarla veya resmi olmayan profesyonel ortamlarda en doğal kibar rica 'Could you...?'dur." },
      { en: "May I leave early today?", tr: "Bugün erken çıkabilir miyim?", why: "Öğretmen veya yöneticiden resmi izin isterken 'May I...?' tercih edilir." },
      { en: "Can I use your phone for a second?", tr: "Telefonunu bir saniye kullanabilir miyim?", why: "Arkadaş veya aile ortamında kısa ve samimi izin sorusu." },
      { en: "Could I borrow your pen? — Sure, of course you can!", tr: "Kalemini ödünç alabilir miyim? — Tabii, elbette alabilirsin!", why: "Soru 'Could I' ile sorulsa da izin cevabında 'can' kullanılır ('of course you could' denmez)." }
    ],
    mistakes: [
      { wrong: "May you open the window, please?", right: "Could you / Can you open the window, please?", why: "Rica etmek için 'May you...?' kullanılmaz; 'May' yalnızca izin isterken 'I/we' ile gelir." },
      { wrong: "Could I sit here? — Yes, you could.", right: "Could I sit here? — Yes, you can. / Yes, please.", why: "İzin verirken geçmiş/kibar 'could' değil 'can' veya 'may' kullanılır." },
      { wrong: "Can you to send me the address?", right: "Can you send me the address?", why: "Modallardan sonra 'to' kullanılmaz." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "Bir yabancıdan yolu tarif etmesini kibar bir şekilde isterken hangisi EN uygundur?",
        options: ["a) May you tell me the way?", "b) Could you tell me the way, please?", "c) Might you tell me the way?", "d) Do you could tell me the way?"],
        answer: 1,
        explanation: "'May/Might you' rica için kullanılmaz; 'Could you...?' en doğal kibar ricadır."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"Could I borrow your dictionary? — Yes, of course you ____.\" boşluğuna hangisi gelir?",
        options: ["a) could", "b) can", "c) would", "d) might"],
        answer: 1,
        explanation: "İzin cevabı 'could' ile değil 'can' (veya resmi ortamda 'may') ile verilir."
      },
      {
        id: "3",
        type: "mcq",
        q: "Bir sınıfa girerken öğretmenden resmi izin istemek için hangisi en doğrudur?",
        options: ["a) May I come in?", "b) May you come in?", "c) Can I to come in?", "d) Could I came in?"],
        answer: 0,
        explanation: "Resmi izin isteme kalıbı: 'May I + V1?'."
      },
      {
        id: "4",
        type: "open",
        q: "\"Bana biraz su getirebilir misiniz lütfen?\" kibar ricasını 'Could' ile İngilizce yaz.",
        answer: "Could you bring me some water, please? / Could you get me some water, please?",
        explanation: "'Could you + V1 + me some water, please?'"
      }
    ]
  },
  {
    id: 39,
    title: "Had better",
    videoTitle: "Had better Konu Anlatımı Videosu #39",
    videoId: "d5ZZPT9iBOo",
    ready: true,
    logic: [
      "'Had better' görünüşte 'had' kelimesi yüzünden geçmiş zaman sanılır; ama tamamen ŞİMDİKİ veya GELECEK zamanla ilgilidir! Anlamı 'should'dan çok daha acil ve ciddidir: 'Bunu yapsan iyi olur — YOKSA kötü bir sonuç çıkar!' Örneğin 'You should study' genel tavsiyedir; 'You'd better study' ise 'Çalışsan iyi olur, yoksa yarın sınavdan kalırsın!' uyarısıdır.",
      "Yapı tüm öznelerle aynıdır ve kısaca \"'d better\" şeklinde söylenir ('I'd better go'). Arkasından 'to' gelmez, doğrudan yalın fiil (V1) gelir. En çok karıştırılan yer olumsuz biçimidir: 'not' her zaman 'better' kelimesinden SONRA gelir — 'had better not + V1' ('hadn't better' veya 'had better don't' YANLIŞTIR)."
    ],
    table: {
      headers: ["Cümle Türü", "Şablon", "Örnek", "Dikkat"],
      rows: [
        ["Olumlu", "Özne + had better ('d better) + V1", "We'd better hurry.", "'d = 'had' ('would' değil!)"],
        ["Olumsuz", "Özne + had better not + V1", "You'd better not forget.", "'hadn't better' KULLANMA"],
        ["Anlam farkı", "should (genel) vs had better (sonuç/uyarı)", "You'd better take a coat (yoksa donarsın).", "Sadece belirli/acil durumlar"]
      ]
    },
    examples: [
      { en: "You'd better leave now, or you'll miss the last bus.", tr: "Şimdi çıksan iyi olur, yoksa son otobüsü kaçıracaksın.", why: "Yapılmazsa ortaya çıkacak somut bir olumsuz sonuç (otobüsü kaçırma) var." },
      { en: "He had better not be late for the interview.", tr: "Mülakata geç kalmasa iyi olur.", why: "Olumsuz biçim 'had better not + V1' ve sıfat öncesi 'be' zorunludur." },
      { en: "I'd better check the time before we start.", tr: "Başlamadan önce saate baksam iyi olur.", why: "Günlük konuşmada 'had better' neredeyse hep \"'d better\" olarak kısaltılır." },
      { en: "She had better see a doctor about that cough.", tr: "O öksürük için doktora görünse iyi olur.", why: "'He/she/it' öznesinde bile biçim değişmez ve 'to' gelmez." }
    ],
    mistakes: [
      { wrong: "You had better to leave early.", right: "You had better leave early.", why: "'Had better' bir modal gibi davranır; arkasından 'to' almaz." },
      { wrong: "We hadn't better tell him.", right: "We had better not tell him.", why: "'Not' kelimesi 'had'den değil 'better'dan hemen sonra gelir." },
      { wrong: "She had better studied yesterday.", right: "She should have studied yesterday.", why: "'Had better' geçmiş zaman için kullanılmaz; geçmiş pişmanlık 'should have + V3' ile kurulur." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"It's getting dark. We ____ go home now.\" boşluğuna hangisi doğrudur?",
        options: ["a) had better to", "b) had better", "c) better had", "d) would better"],
        answer: 1,
        explanation: "Doğru kalıp 'had better + V1'dir ('to' yoktur, 'would' değil 'had')."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"You ____ touch that wire; it's dangerous!\" cümlesinin doğru olumsuz hâli hangisidir?",
        options: ["a) hadn't better", "b) had better don't", "c) had better not", "d) didn't better"],
        answer: 2,
        explanation: "Olumsuz biçim her zaman 'had better not + V1' şeklindedir."
      },
      {
        id: "3",
        type: "mcq",
        q: "'I'd better call my mom.' cümlesi hangi zamana ve anlama aittir?",
        options: ["a) Geçmiş zaman / alışkanlık", "b) Şimdiki-gelecek / acil tavsiye-uyarı", "c) Geçmiş zaman / zorunluluk", "d) Uzak gelecek / kesin plan"],
        answer: 1,
        explanation: "'had better' içindeki 'had' geçmiş zaman bildirmez; şimdi/gelecek için güçlü uyarıdır."
      },
      {
        id: "4",
        type: "open",
        q: "\"Bunu unutmazsan iyi olur.\" cümlesini 'had better' ile İngilizce yaz.",
        answer: "You had better not forget this. / You'd better not forget this. / You had better not forget it. / You'd better not forget it.",
        explanation: "'You had / 'd better not + V1 (forget) + this/it.'"
      }
    ]
  },
  {
    id: 40,
    title: "Be supposed to",
    videoTitle: "Be supposed to Konu Anlatımı #40",
    videoId: "IrImRWDpfQY",
    ready: true,
    logic: [
      "'Be supposed to + V1' yapısı Türkçeye 'yapması gerekiyor / bekleniyor / ...-mesi lazım' diye çevrilir ve kişisel bir emirden ziyade bir kural, program, görev veya genel beklentiden söz eder ('The train is supposed to arrive at 8' = programda 8'de gelmesi bekleniyor). Ayrıca konuşma dilinde çoğu zaman 'ama gerçekte öyle olmadı!' iması taşır.",
      "Güçlü yanı tüm zamanlarda 'be' fiilinin kolayca çekimlenmesidir: şimdiki beklenti 'am/is/are supposed to', geçmişte yapılmamış/beklenen durum 'was/were supposed to' ('You were supposed to call me!' = beni araman gerekiyordu ama aramadın!). Olumsuz 'not supposed to' ise 'yapmaması gerekir / yasak / hoş karşılanmaz' anlamı verir."
    ],
    table: {
      headers: ["Zaman / Tür", "Şablon", "Örnek", "Taşıdığı İma"],
      rows: [
        ["Şimdiki beklenti", "am/is/are supposed to + V1", "I'm supposed to finish this by 5.", "Program / görev / kural"],
        ["Genel söylenti", "is/are supposed to be...", "That restaurant is supposed to be great.", "İnsanların söylediğine göre"],
        ["Geçmiş beklenti", "was/were supposed to + V1", "We were supposed to meet at 6.", "Genelde gerçekleşmedi!"],
        ["Olumsuz", "be not supposed to + V1", "You aren't supposed to park here.", "Kural gereği yasak / uygun değil"]
      ]
    },
    examples: [
      { en: "You were supposed to submit the homework yesterday!", tr: "Ödevi dün teslim etmen gerekiyordu!", why: "Geçmişteki karşılanmamış beklentiyi vurgulamak için 'were supposed to' mükemmeldir." },
      { en: "This book is supposed to be very inspiring.", tr: "Bu kitabın çok ilham verici olduğu söyleniyor.", why: "Kendi deneyimi değil, genel kanaat/söylenti bildirir." },
      { en: "We aren't supposed to use our phones during the exam.", tr: "Sınav sırasında telefonlarımızı kullanmamamız gerekiyor.", why: "Kural gereği yapılmaması gereken davranış → 'aren't supposed to'." },
      { en: "What time is the plane supposed to land?", tr: "Uçağın saat kaçta inmesi bekleniyor?", why: "Tarifeye/programa dayalı beklenti sorusu." }
    ],
    mistakes: [
      { wrong: "He supposed to come at noon.", right: "He is supposed to come at noon.", why: "'be' yardımcı fiili ('am/is/are/was/were') asla atlanamaz." },
      { wrong: "They are suppose to help us.", right: "They are supposed to help us.", why: "Daima '-ed' ekli sıfat biçimi 'supposed' kullanılır." },
      { wrong: "You aren't supposed to coming late.", right: "You aren't supposed to come late.", why: "'to' sonrasında fiil yalın (V1) hâlde olmalıdır." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"You ____ be in bed by ten! Why are you still awake?\" boşluğuna hangisi uygundur?",
        options: ["a) suppose to", "b) are supposed to", "c) supposed to", "d) are suppose to"],
        answer: 1,
        explanation: "Tam kalıp: 'be + supposed + to + V1' → 'are supposed to'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"He was supposed to call me last night.\" cümlesi hangi imayı taşır?",
        options: ["a) Kesinlikle aradı ve uzun konuştuk.", "b) Araması gerekiyordu (muhtemelen aramadı).", "c) Gelecek hafta arayacak.", "d) Aramaya izni yoktu."],
        answer: 1,
        explanation: "'was/were supposed to' geçmişte beklenen ama çoğu zaman gerçekleşmemiş görev/randevuları anlatır."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) Students are not supposed to eat in class.", "b) Students not supposed to eat in class.", "c) Students are supposed to not eating in class.", "d) Students are suppose not to eat in class."],
        answer: 0,
        explanation: "Olumsuz: 'be + not + supposed to + V1'."
      },
      {
        id: "4",
        type: "open",
        q: "\"Burada fotoğraf çekmemen gerekiyor.\" cümlesini 'supposed to' ile İngilizce yaz.",
        answer: "You aren't supposed to take photos here. / You are not supposed to take photos here. / You're not supposed to take photos here. / You aren't supposed to take pictures here. / You are not supposed to take pictures here.",
        explanation: "'You aren't supposed to + take photos/pictures here.'"
      }
    ]
  },
  {
    id: 41,
    title: "Would you mind & Do you mind",
    videoTitle: "Would you mind & Do you mind Konu Anlatımı #41",
    videoId: "XVV9ve3U8B8",
    ready: true,
    logic: [
      "Çok kibar rica veya izin istemenin İngilizcedeki klasik formülü 'Would you mind...?' / 'Do you mind...?' yapısıdır. Buradaki 'mind' fiili 'sakıncası olmak / rahatsız olmak' demektir; yani soru kelimesi kelimesine 'Bunu yapmamdan rahatsız olur musun?' anlamına gelir. İki farklı kullanımı vardır: (1) Karşımızdakinden bir şey yapmasını istemek → 'Would/Do you mind + V-ing?' ('Pencereyi kapatmanızın sakıncası var mı?'), (2) Kendi yapacağımız bir iş için izin istemek → 'Do you mind if I + V1?' veya daha kibar 'Would you mind if I + V2?' (buradaki V2 geçmiş zaman değil, nezaket yumuşatmasıdır!).",
      "En meşhur tuzak CEVAP vermektedir! Birisi 'Would you mind opening the door?' dediğinde, eğer KAPATMAYA/AÇMAYA HAZIRSANIZ Türkçedeki 'Evet, açarım' alışkanlığıyla 'Yes!' DENMEZ — çünkü 'Yes' = 'Evet, rahatsız olurum / açmam!' anlamına gelir! Kabul ediyorsanız mutlaka 'No, not at all.' / 'Of course not.' / 'No, go ahead.' ('Hayır, hiç sakıncası yok') denmelidir."
    ],
    table: {
      headers: ["Amaç", "Şablon", "Örnek", "Olumlu/Kabul Cevabı"],
      rows: [
        ["Karşıdakinden rica", "Would/Do you mind + V-ing?", "Would you mind waiting a minute?", "No, not at all. / Of course not."],
        ["İzin (günlük kibar)", "Do you mind if I + V1?", "Do you mind if I sit here?", "No, go ahead. / Not at all."],
        ["İzin (çok kibar)", "Would you mind if I + V2?", "Would you mind if I opened the window?", "No, please do!"],
        ["Olumsuz rica", "Would you mind not + V-ing?", "Would you mind not smoking here?", "Oh, sorry — I'll stop."]
      ]
    },
    examples: [
      { en: "Would you mind turning down the music?", tr: "Müziğin sesini kısmanızın bir sakıncası var mı?", why: "Karşıdaki kişiden rica edildiği için 'mind' fiilinden sonra V-ing ('turning down') gelir." },
      { en: "Do you mind if I borrow your chair? — Not at all, go ahead.", tr: "Sandalyeni ödünç almamın sakıncası var mı? — Hiç yok, buyur al.", why: "Soru 'rahatsız olur musun?' olduğu için izin vermek 'No / Not at all' ile söylenir." },
      { en: "Would you mind if I left five minutes early?", tr: "Beş dakika erken çıkmamın bir sakıncası olur muydu?", why: "'Would you mind if I + V2' kalıbında 'left' geçmiş zaman değil ekstra kibarlık sağlar." },
      { en: "Would you mind not talking during the movie?", tr: "Film sırasında konuşmamanızın bir sakıncası var mı?", why: "Olumsuz rica 'mind + not + V-ing' şeklinde kurulur." }
    ],
    mistakes: [
      { wrong: "Would you mind to close the door?", right: "Would you mind closing the door?", why: "'Mind' fiilinden sonra infinitive ('to close') değil gerund ('closing') gelir." },
      { wrong: "Would you mind if I open... (karışık kullanım) / Yes, sure!", right: "Would you mind if I opened...? — No, not at all!", why: "'Would' ile standart uyum V2'dir; kabul cevabında 'Yes' değil 'No, not at all' kullanılır." },
      { wrong: "Do you mind not to smoke here?", right: "Do you mind not smoking here?", why: "Olumsuz biçim 'not + V-ing' olur." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"Would you mind ____ the window? It's freezing.\" boşluğuna hangisi gelmelidir?",
        options: ["a) close", "b) to close", "c) closing", "d) closed"],
        answer: 2,
        explanation: "'Would you mind + V-ing' kuralına göre 'closing' kullanılır."
      },
      {
        id: "2",
        type: "mcq",
        q: "Bir arkadaşın 'Do you mind if I use your laptop?' diye sordu. Kullanmasına izin vermek için EN doğru cevap hangisidir?",
        options: ["a) Yes, please use it.", "b) No, not at all. Go ahead.", "c) Yes, I mind.", "d) Of course yes."],
        answer: 1,
        explanation: "'No, not at all' = 'Hayır, hiç sakıncası yok, buyur kullan.'"
      },
      {
        id: "3",
        type: "mcq",
        q: "\"Would you mind if I ____ your phone for a call?\" boşluğuna en standart uyum hangisidir?",
        options: ["a) use", "b) used", "c) using", "d) to use"],
        answer: 1,
        explanation: "'Would you mind if I + V2' kalıbında ekstra kibarlık için 'used' kullanılır."
      },
      {
        id: "4",
        type: "open",
        q: "\"Biraz daha yüksek sesle konuşmanızın sakıncası var mı?\" cümlesini 'Would you mind' ile yaz.",
        answer: "Would you mind speaking a little louder? / Would you mind speaking a bit louder? / Would you mind talking a little louder? / Would you mind speaking louder?",
        explanation: "'Would you mind + V-ing (speaking / talking) + louder?'"
      }
    ]
  },
  {
    id: 42,
    title: "Can, Could, Be able to",
    videoTitle: "Can, Could, Be able to Konu Anlatımı #42",
    videoId: "tbpGvEVBKD8",
    ready: true,
    logic: [
      "'Can' yalnızca şimdiki zamanda, 'could' ise genel geçmiş yetenekte çalışır ('When I was ten, I could swim fast'). Peki gelecek zamanda ('yapabileceğim'), Present Perfect'te ('yapabildim / yapabildik') ya da başka bir modalın arkasında ('might ...') yetenek söylemek istersek ne olur? İşte orada 'can'in çekimlenemeyen boşluğunu dolduran 'be able to + V1' devreye girer: 'I will be able to help you', 'She hasn't been able to sleep'.",
      "Sınavlarda EN çok yoklanan ayrım geçmişteki TEK BİR zor başarıdadır! Geçmişte genel bir yetenekten bahsederken 'could' doğrudur ('He could play chess as a child'). Ama geçmişte TEK BİR olayda, çaba harcayarak bir işi başardıysanız olumlu 'could' KULLANILMAZ — yerine 'was/were able to' veya 'managed to' getirilir ('The fire spread, but everyone was able to escape' — 'everyone could escape' YANLIŞTIR!). Olumsuz 'couldn't' ise her iki durumda da kullanılabilir."
    ],
    table: {
      headers: ["Zaman / Durum", "Doğru Yapı", "Örnek", "Dikkat"],
      rows: [
        ["Şimdi (yetenek)", "can / am-is-are able to", "She can drive.", "'can' daha günlük/doğal"],
        ["Geçmiş (genel yetenek)", "could", "I could run very fast at 15.", "Tekrarlanan/genel beceri"],
        ["Geçmiş (tek zor başarı)", "was/were able to / managed to", "We were able to catch the last train.", "Olumlu 'could' KULLANMA!"],
        ["Geçmiş (olumsuz)", "couldn't / wasn't able to", "I couldn't open the door.", "İkisi de her durumda doğru"],
        ["Gelecek / Perfect / Modal", "will be able to / have been able to", "Soon you'll be able to speak fluently.", "'will can' ASLA denmez!"]
      ]
    },
    examples: [
      { en: "Next month I will be able to buy a new laptop.", tr: "Gelecek ay yeni bir dizüstü bilgisayar alabileceğim.", why: "'will can' diye bir yapı İngilizcede yoktur; gelecekte yetenek 'will be able to' ile kurulur." },
      { en: "My grandfather could speak three languages.", tr: "Dedem üç dil konuşabiliyordu.", why: "Geçmişte sahip olunan genel ve sürekli yetenek → 'could'." },
      { en: "The exam was hard, but she was able to pass it.", tr: "Sınav zordu ama geçmeyi başardı.", why: "Geçmişte tek seferlik somut bir başarı olduğu için 'could pass' değil 'was able to pass' kullanılır." },
      { en: "I haven't been able to reach him all day.", tr: "Bütün gün ona ulaşamadım.", why: "Present Perfect zamanında 'can' çekimlenemediği için 'been able to' gerekir." }
    ],
    mistakes: [
      { wrong: "Tomorrow I will can help you.", right: "Tomorrow I will be able to help you.", why: "İki modal fiil ('will' ve 'can') yan yana gelemez; 'will be able to' kullanılır." },
      { wrong: "The car broke down, but we could fix it after two hours.", right: "The car broke down, but we were able to fix it after two hours.", why: "Geçmişte tek bir spesifik başarıda olumlu 'could' yerine 'was/were able to' kullanılır." },
      { wrong: "She might can come later.", right: "She might be able to come later.", why: "Modal ('might') arkasında 'can' değil 'be able to' kullanılır." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"After a lot of practice, I ____ pass the driving test yesterday.\" boşluğuna EN doğru seçim hangisidir?",
        options: ["a) could", "b) can", "c) was able to", "d) will be able to"],
        answer: 2,
        explanation: "Geçmişte tek seferlik ve çaba gerektiren bir başarı → 'was able to' (olumlu 'could' değil)."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"Don't worry, next year you ____ speak English much better.\" boşluğuna hangisi gelir?",
        options: ["a) will can", "b) will be able to", "c) can will", "d) are could"],
        answer: 1,
        explanation: "Gelecek zaman yeteneği: 'will be able to + V1'."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle 'genel geçmiş yeteneği' doğru ifade eder?",
        options: ["a) When I was young, I could climb any tree.", "b) Yesterday I could win the race easily.", "c) Next week I could visit you.", "d) She will can join us."],
        answer: 0,
        explanation: "Çocukluktaki genel/sürekli yetenek için 'could' en doğal yapıdır."
      },
      {
        id: "4",
        type: "open",
        q: "\"Yarın sana yardım edebileceğim.\" cümlesini İngilizce yaz ('be able to' kullan).",
        answer: "I will be able to help you tomorrow. / I'll be able to help you tomorrow.",
        explanation: "'I will / 'll be able to + help you tomorrow.'"
      }
    ]
  },
  {
    id: 43,
    title: "Past Continuous Tense",
    videoTitle: "Past Continuous Tense Konu Anlatımı #43",
    videoId: "PHP3N0jrV3Y",
    ready: true,
    logic: [
      "'Past Continuous Tense' ('was/were + V-ing') geçmişte belirli bir anda DEVAM ETMEKTE olan süreci gösterir; yani bir filmden donmuş bir kareye bakmak gibidir ('Dün akşam saat 8'de yemek pişiriyordum'). Simple Past 'yaptım ve bitti' (nokta) derken, Past Continuous 'yapıyordum, sürüyordu' (uzun çizgi) der.",
      "Üç temel kullanım alanı vardır: (1) Geçmişte belirli bir saatte devam eden eylem ('At 10 p.m. last night, I was reading'), (2) Hikâye anlatırken sahne/arka plan kurma ('The sun was shining and birds were singing'), (3) Daha uzun devam eden bir eylemin daha kısa bir Simple Past eylemi tarafından kesilmesi ('I was sleeping when the phone rang'). Konu #26'daki durum fiilleri ('know, want, understand, own') geçmişte de '-ing' ALMAZ!"
    ],
    table: {
      headers: ["Kullanım", "Şablon / Örnek", "Görsel Mantık"],
      rows: [
        ["Belirli geçmiş an", "At 9 p.m. yesterday, we were watching TV.", "O anın tam içindeydik"],
        ["Arka plan sahnesi", "It was raining heavily when we left.", "Atmosfer / dekor (uzun çizgi)"],
        ["Kesilen eylem", "I was cooking (uzun) when he arrived (kısa).", "Çizgiyi bölen nokta"],
        ["Paralel iki eylem", "While I was studying, she was painting.", "İki uzun çizgi aynı anda"],
        ["Olumsuz / Soru", "wasn't/weren't + V-ing · Were you sleeping?", "'did' KULLANILMAZ!"]
      ]
    },
    examples: [
      { en: "What were you doing at 7 o'clock last night?", tr: "Dün gece saat yedide ne yapıyordun?", why: "Geçmişteki net bir saatte sürmekte olan eylem soruluyor → 'were you doing'." },
      { en: "I was walking to work when I saw my old teacher.", tr: "İşe yürürken eski öğretmenimi gördüm.", why: "Uzun süren arka plan eylemi 'was walking'; onu bölen kısa an 'saw' (Simple Past)." },
      { en: "While the kids were playing, their parents were drinking tea.", tr: "Çocuklar oynarken anne babaları çay içiyordu.", why: "Aynı anda paralel ilerleyen iki uzun eylem de Past Continuous alır." },
      { en: "The wind was blowing and people were hurrying home.", tr: "Rüzgâr esiyordu ve insanlar aceleyle eve gidiyordu.", why: "Hikâye girişinde okuyucuyu sahnenin içine almak için kullanılır." }
    ],
    mistakes: [
      { wrong: "I was sleep when you called.", right: "I was sleeping when you called.", why: "'was/were' arkasından gelen devamlı eylem mutlaka '-ing' eki almalıdır." },
      { wrong: "They was waiting at the station.", right: "They were waiting at the station.", why: "Çoğul özne 'they' için 'was' değil 'were' kullanılır." },
      { wrong: "I was knowing him very well.", right: "I knew him very well.", why: "'Know' bir durum fiilidir; geçmişte de '-ing' almaz." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"I ____ a book when the lights went out.\" boşluğuna hangisi gelmelidir?",
        options: ["a) read", "b) was reading", "c) were reading", "d) reading"],
        answer: 1,
        explanation: "Elektriklerin kesilmesi kısa an; o sırada devam eden eylem 'was reading'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"What ____ at 11 p.m. yesterday?\" boşluğuna hangisi doğrudur?",
        options: ["a) did you doing", "b) was you doing", "c) were you doing", "d) you were doing"],
        answer: 2,
        explanation: "'You' öznesi ile 'were' kullanılır ve soru 'were + özne + V-ing?' sırasındadır."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) She was wanting to leave early.", "b) While we were eating, he was driving.", "c) Did they were sleeping?", "d) He wasn't listen to music."],
        answer: 1,
        explanation: "Aynı anda süren iki eylem: 'While + Past Continuous, Past Continuous'."
      },
      {
        id: "4",
        type: "open",
        q: "\"Telefon çaldığında duş alıyordum.\" cümlesini İngilizce yaz.",
        answer: "I was taking a shower when the phone rang. / I was having a shower when the phone rang. / When the phone rang, I was taking a shower. / When the phone rang, I was having a shower.",
        explanation: "Uzun eylem 'was taking/having a shower' + kısa bölen eylem 'when the phone rang'."
      }
    ]
  },
  {
    id: 44,
    title: "When, While, As, Just as, As soon as",
    videoTitle: "When, While, As, Just as #44",
    videoId: "Jkpsrhs41U8",
    ready: true,
    mergedTips: ["As soon as (60 sn)", "As (60 sn)"],
    logic: [
      "Geçmişte iki olayı tek bir cümlede bağlarken hangi bağlacın hangi zamanla dost olduğunu bilirseniz hata yapmanız imkânsızlaşır. 'While', 'as' ve 'just as' her zaman DEVAM EDEN uzun sürecin (Past Continuous) önüne oturur: 'While / As I was crossing the street, I dropped my phone'. 'Just as' ise 'tam o anda!' vurgusu katar ('Just as I was leaving, he arrived'). Not: 60 saniyelik 'As' ipucunda hatırlatıldığı gibi 'as' bağlacı bağlama göre 'iken' (zaman), 'çünkü' (sebep) ve 'olarak / gibi' anlamlarını da taşır.",
      "'When' esnektir ama en tipik görevi kısa/bölücü olayı (Simple Past) bağlamaktır ('I was cooking when he knocked') ya da art arda olan iki olayı sıralamaktır ('When I opened the window, a bird flew in'). 'As soon as' ise (60 sn ipucu) bekleme olmayan ANINDA sıralamayı anlatır: 'yapar yapmaz' ('As soon as I arrived, I texted her'). Dikkat: Tüm bu zaman bağlaçlarından sonra gelecek zaman anlamında 'will' kullanılmaz, geniş zaman kullanılır!"
    ],
    table: {
      headers: ["Bağlaç", "Anlamı", "Klasik Eşleşme", "Örnek"],
      rows: [
        ["while", "iken / sırasında", "while + Past Continuous", "While I was studying, it started to snow."],
        ["as", "iken (ve bazen: çünkü)", "as + Past Continuous", "As she was walking out, she smiled."],
        ["just as", "tam ... yaparken", "just as + Past Continuous", "Just as I was falling asleep, the alarm rang."],
        ["when", "dığında / olduğunda", "when + Simple Past (çoğunlukla)", "I was driving when the tire burst."],
        ["as soon as", "yapar yapmaz (hemen)", "iki taraf da Simple Past (veya gelecekte Present + will)", "As soon as he got home, he called us."]
      ]
    },
    examples: [
      { en: "Just as I was stepping onto the bus, I realized I forgot my wallet.", tr: "Tam otobüse binerken cüzdanımı unuttuğumu fark ettim.", why: "'Just as' tam o kritik kesişme anını vurgular ve uzun eylem ('was stepping') ile gelir." },
      { en: "As soon as I finish this task, I'll call you.", tr: "Bu işi bitirir bitirmez seni arayacağım.", why: "Gelecek anlamı olsa bile 'as soon as' yan cümlesinde 'will' değil geniş zaman ('finish') gelir." },
      { en: "We were having dinner when the doorbell rang.", tr: "Kapı zili çaldığında akşam yemeği yiyorduk.", why: "Kısa bölen olay ('rang') 'when' ile, devam eden süreç ('were having dinner') ana cümlede yer alır." },
      { en: "While Ali was checking the map, Ece bought the tickets.", tr: "Ali haritaya bakarken Ece biletleri aldı.", why: "Süren süreç 'while' cümlesinde (Past Continuous), kısa olay diğer tarafta (Simple Past)." }
    ],
    mistakes: [
      { wrong: "As soon as I will arrive, I will send a message.", right: "As soon as I arrive, I will send a message.", why: "Zaman bağlaçları ('when, as soon as, while') sonrasında 'will' kullanılmaz." },
      { wrong: "While the phone rang, I was cooking.", right: "When the phone rang, I was cooking. / While I was cooking, the phone rang.", why: "'While' uzun süren eylemin ('was cooking') önüne gelmelidir, kısa anın ('rang') değil." },
      { wrong: "Just as I left, the phone was ringing... (karışık bağlam)", right: "Just as I was leaving, the phone rang.", why: "'Just as' kesilen devamlı eylemle ('was leaving') en doğal eşleşir." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"____ I was jogging in the park, I found a lost dog.\" boşluğuna hangisi EN uygundur?",
        options: ["a) While", "b) As soon as", "c) Until", "d) Because"],
        answer: 0,
        explanation: "Devam eden Past Continuous sürecini ('was jogging') bağlayan yapı 'While'dır ('As / Just as' de olur)."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"____ I get home, I'll take a warm shower.\" (eve varır varmaz) boşluğuna hangisi uygundur?",
        options: ["a) While", "b) As soon as", "c) Just as", "d) During"],
        answer: 1,
        explanation: "Bekleme olmadan anında ardışıklık = 'As soon as' + Simple Present."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) As soon as she will see him, she'll tell him.", "b) Just as I was opening the door, my cat ran out.", "c) While the glass broke, I was drying it.", "d) When I was walk home, I met Ali."],
        answer: 1,
        explanation: "'Just as + Past Continuous, Simple Past' doğru kalıptır."
      },
      {
        id: "4",
        type: "open",
        q: "\"Eve gelir gelmez beni ara.\" cümlesini 'as soon as' ile İngilizce yaz.",
        answer: "Call me as soon as you get home. / Call me as soon as you arrive home. / As soon as you get home, call me.",
        explanation: "Emir cümlesi ('Call me') + 'as soon as you get home' ('will' yok)."
      }
    ]
  },
  {
    id: 45,
    title: "Özne ve Nesne Soruları",
    videoTitle: "İngilizcede Özne Nesne Soruları Konu Anlatımı #45",
    videoId: "qF1tb_huJBg",
    ready: true,
    logic: [
      "Neden bazı 'Who / What / Which' sorularında 'do / does / did' YOKKEN ('Who called Ali?'), diğerlerinde VAR ('Who did Ali call?')? Cevap tek bir soruyla çözülür: Soru kelimesi işi YAPAN kişiyi (özneyi) mi soruyor, yoksa işten ETKİLENEN kişiyi (nesneyi) mi?",
      "Türkçedeki fark her şeyi ele verir: 'Ali'yi kim aradı?' (işi yapanı bilmiyoruz → ÖZNE sorusu → yardımcı fiil YOK, olumlu cümle sırası korunur: 'Who called Ali?'). 'Ali kimi aradı?' (Ali zaten özne, etkileneni bilmiyoruz → NESNE sorusu → mutlaka 'do / does / did' gerekir: 'Who did Ali call?'). Bu ayrım hem okuma parçalarında hem sınavlarda sıkça karşılaşılan kritik bir mantıktır."
    ],
    table: {
      headers: ["Soru Türü", "Türkçe Mantık", "Yapı", "Örnek"],
      rows: [
        ["Özne sorusu", "Ali'yi KİM aradı? (işi yapan?)", "Who/What + fiil (do/does/did YOK!)", "Who called Ali? (genişte -s: Who knows?)"],
        ["Nesne sorusu", "Ali KİMİ aradı? (etkilenen?)", "Who/What + do/does/did + özne + V1?", "Who did Ali call?"],
        ["Özne (geniş)", "Kim çay seviyor?", "Who + V1-s?", "Who likes tea?"],
        ["Nesne (geniş)", "Ali ne seviyor?", "What + does + Ali + like?", "What does Ali like?"]
      ]
    },
    examples: [
      { en: "Who broke this vase?", tr: "Bu vazoyu kim kırdı?", why: "Vazoyu kıran özne bilinmiyor → 'did' kullanılmaz, doğrudan V2 ('broke') gelir." },
      { en: "Who did you invite to the party?", tr: "Partiye kimi davet ettin?", why: "Özne belli ('you'), etkilenen nesne soruluyor → 'did + you + invite' gerekir." },
      { en: "What happened last night?", tr: "Dün gece ne oldu?", why: "'What' burada olayın öznesidir; 'What did happen?' değil 'What happened?' denir." },
      { en: "Which team won the match?", tr: "Maçı hangi takım kazandı?", why: "İşi yapan özne ('hangi takım') sorulduğu için yardımcı fiil 'did' gelmez." }
    ],
    mistakes: [
      { wrong: "Who did break the window?", right: "Who broke the window?", why: "Özne sorusunda 'did' kullanılmaz; olumlu geçmiş zaman sırası korunur." },
      { wrong: "What does happen here?", right: "What happens here? / What is happening here?", why: "'What' özneyi sorduğu için 'does' eklenmez." },
      { wrong: "Who you saw yesterday?", right: "Who did you see yesterday?", why: "Özne ('you') belli olduğundan bu bir nesne sorusudur; 'did' zorunludur." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"____ wrote this book? — George Orwell wrote it.\" boşluğuna hangisi doğrudur?",
        options: ["a) Who did write", "b) Who wrote", "c) Who was write", "d) Who does write"],
        answer: 1,
        explanation: "Kitabı yazan özne sorulduğu için 'did' gelmez: 'Who wrote this book?'"
      },
      {
        id: "2",
        type: "mcq",
        q: "\"Selin kimi gördü?\" (nesne sorusu) cümlesinin doğru İngilizcesi hangisidir?",
        options: ["a) Who saw Selin?", "b) Who did Selin see?", "c) Who did Selin saw?", "d) Who Selin saw?"],
        answer: 1,
        explanation: "Özne 'Selin' biliniyor, nesne soruluyor → 'Who + did + Selin + see?'"
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle bir ÖZNE sorusudur?",
        options: ["a) What did you eat?", "b) Who does Ali know?", "c) Who teaches English here?", "d) Which car did she buy?"],
        answer: 2,
        explanation: "'Who teaches English here?' sorusunda 'do/does' yoktur; işi yapan kişi sorulur."
      },
      {
        id: "4",
        type: "open",
        q: "\"Bu mesajı kim gönderdi?\" sorusunu İngilizce yaz.",
        answer: "Who sent this message?",
        explanation: "Özne sorusu ('did' yok) + 'send' fiilinin V2 hâli ('sent')."
      }
    ]
  },
  {
    id: 46,
    title: "Bağlaçlar (Conjunctions)",
    videoTitle: "İngilizcede Bağlaçlar (Conjunctions) #46",
    videoId: "EknsXbJKUbc",
    ready: true,
    logic: [
      "Kısa ve kopuk cümleler yerine akıcı paragraflar kurmanın sırrı doğru bağlaç seçmektir. Her bağlaç iki fikir arasındaki mantık ilişkisini önceden haber verir: 'and' (ekleme), 'but' (beklenmeyen zıtlık), 'or' (seçenek), 'so' (sebep → SONUÇ), 'because' (sonuç ← SEBEP), 'although / though' ('...-mesine rağmen' zıtlığı). 'So' ile 'because' yön olarak birbirinin tam tersidir: 'It rained, so we stayed home' = 'We stayed home because it rained'.",
      "Türk öğrencilerin EN klasik hatası Türkçedeki 'yağmur yağmasına rağmen ama yine de çıktık' mantığıyla 'although' ile 'but' kelimesini aynı cümlede kullanmaktır! İngilizce tek bir zıtlık bağlacı kabul eder: 'Although it rained, we went out.' VEYA 'It rained, but we went out.' — ikisi ASLA yan yana gelmez!"
    ],
    table: {
      headers: ["Bağlaç", "Mantık İlişkisi", "Örnek", "Dikkat"],
      rows: [
        ["and", "Ekleme / paralellik", "I cooked dinner and washed the dishes.", "Aynı yöndeki fikirler"],
        ["but", "Zıtlık (ama / fakat)", "He is rich, but he isn't happy.", "Virgülle ayrılır"],
        ["or", "Seçenek (ya da / yoksa)", "Would you like tea or coffee?", "Olumsuz uyarıda 'yoksa'"],
        ["so", "Sonuç (bu yüzden)", "I was tired, so I went to bed early.", "SEBEP, so SONUÇ"],
        ["because", "Sebep (çünkü)", "I went to bed early because I was tired.", "SONUÇ because SEBEP"],
        ["although / though", "Rağmen (zıtlık)", "Although it was cold, we swam.", "'but' İLE BİRLİKTE KULLANILMAZ!"]
      ]
    },
    examples: [
      { en: "She studied hard, so she passed the exam easily.", tr: "Çok çalıştı, bu yüzden sınavı kolayca geçti.", why: "'So' cümlede sebebin ardından sonucu başlatır ('Sebep, so sonuç')." },
      { en: "We cancelled the flight because the fog was too thick.", tr: "Uçuşu iptal ettik çünkü sis çok yoğundu.", why: "'Because' sonucun ardından sebebi açıklar." },
      { en: "Although the car is old, it runs very smoothly.", tr: "Araba eski olmasına rağmen çok rahat çalışıyor.", why: "'Although' tek başına zıtlık kurar; ikinci yarıya 'but' konmaz." },
      { en: "Hurry up, or you will miss the train.", tr: "Acele et, yoksa treni kaçıracaksın.", why: "'Or' emir cümlesinden sonra 'aksi halde / yoksa' anlamı taşır." }
    ],
    mistakes: [
      { wrong: "Although he was tired, but he finished the report.", right: "Although he was tired, he finished the report. / He was tired, but he finished the report.", why: "'Although' ve 'but' aynı cümlede birlikte kullanılmaz; yalnızca birini seç." },
      { wrong: "I stayed home, so I was sick.", right: "I stayed home because I was sick. / I was sick, so I stayed home.", why: "'So' sonucu, 'because' sebebi tanıtır — yönleri karıştırma." },
      { wrong: "She likes neither coffee or tea.", right: "She doesn't like coffee or tea. / She likes neither coffee nor tea.", why: "'Neither' her zaman 'nor' ile eşleşir; 'or' düz olumsuzda kullanılır." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"It started to rain heavily, ____ we moved indoors.\" boşluğuna hangisi uygundur?",
        options: ["a) because", "b) although", "c) so", "d) or"],
        answer: 2,
        explanation: "Yağmurun yağması sebep, içeri geçmek sonuçtur → 'so' ('bu yüzden')."
      },
      {
        id: "2",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) Although it was expensive, but I bought it.", "b) Although it was expensive, I bought it.", "c) Because it was expensive, but I bought it.", "d) It was expensive, because I bought it."],
        answer: 1,
        explanation: "'Although' tek başına zıtlık bağlar; 'but' eklenmez."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"He missed the bus ____ he woke up late.\" boşluğuna hangisi gelmelidir?",
        options: ["a) so", "b) but", "c) because", "d) although"],
        answer: 2,
        explanation: "İkinci yarı ilk yarının sebebini açıklıyor → 'because'."
      },
      {
        id: "4",
        type: "open",
        q: "\"Yorgun olmama rağmen çalışmaya devam ettim.\" cümlesini 'Although' ile İngilizce yaz.",
        answer: "Although I was tired, I kept working. / Although I was tired, I continued working. / Although I was tired, I continued to work. / I kept working although I was tired.",
        explanation: "'Although I was tired, I kept / continued working.' ('but' ekleme!)"
      }
    ]
  },
  {
    id: 47,
    title: "Comparative Adjectives",
    videoTitle: "Comparative Adjectives Konu Anlatımı #47",
    videoId: "fcVk5ABmc1w",
    ready: true,
    logic: [
      "İki kişiyi, yeri veya nesneyi kıyaslarken Türkçede tek bir 'daha' kelimesi kullanırız ('daha uzun, daha pahalı'). İngilizce ise sıfatın UZUNLUĞUNA göre iki yol izler: kısa sıfatlar (1 heceliler ve '-y' ile biten 2 heceliler) sonuna '-er' alır ('taller, bigger, happier'); uzun sıfatlar (2+ heceli çoğu sıfat) önüne 'more' alır ('more expensive, more interesting'). Kıyaslanan ikinci öge her zaman 'than' ile bağlanır.",
      "İngilizcenin 'çift işaret yasağı' burada da geçerlidir: 'more' ile '-er' ASLA birlikte kullanılmaz ('more better', 'more faster' YANLIŞTIR!). Kısa bir liste düzensizdir ve mutlaka ezberlenmelidir: good → better, bad → worse, far → farther/further. Kıyas farkının büyüklüğünü vurgulamak için önüne 'much / a lot / far' (çok daha) veya 'a bit / slightly' (biraz daha) ekleyebilirsiniz."
    ],
    table: {
      headers: ["Sıfat Tipi", "Kural", "Örnek", "Karşılaştırma"],
      rows: [
        ["1 hece (kısa)", "+ -er", "tall → taller, fast → faster, big → bigger", "taller than"],
        ["2 hece (-y ile biten)", "-y → -ier", "happy → happier, easy → easier, busy → busier", "easier than"],
        ["Uzun (2+ hece)", "more + sıfat", "modern → more modern, useful → more useful", "more useful than"],
        ["Düzensiz", "Özel şekil", "good → better, bad → worse, far → farther/further", "better than"],
        ["Pekiştirme", "much / a bit + comp.", "much cheaper, a bit quieter", "'very cheaper' YASAK!"]
      ]
    },
    examples: [
      { en: "Istanbul is much bigger than Ankara.", tr: "İstanbul Ankara'dan çok daha büyüktür.", why: "'Big' tek hecelidir (ünsüz-ünlü-ünsüz) → 'g' çiftlenir ('bigger'); 'much' farkı vurgular." },
      { en: "This laptop is more expensive than my old one.", tr: "Bu dizüstü bilgisayar eskisinden daha pahalı.", why: "'Expensive' üç hecelidir → 'more expensive + than'." },
      { en: "My English is getting better every week.", tr: "İngilizcem her hafta daha iyiye gidiyor.", why: "'Good' düzensiz bir sıfattır; 'gooder' değil 'better' olur." },
      { en: "Learning by context is easier than memorizing lists.", tr: "Bağlamdan öğrenmek liste ezberlemekten daha kolaydır.", why: "'-y' ile biten 'easy' sıfatı '-ier' alır: 'easier'." }
    ],
    mistakes: [
      { wrong: "He is more taller than his brother.", right: "He is taller than his brother.", why: "'More' ile '-er' aynı sıfatta asla birleşmez." },
      { wrong: "This book is more good than that one.", right: "This book is better than that one.", why: "'Good' düzensizdir; karşılaştırma hâli 'better' olur." },
      { wrong: "My car is very faster than yours.", right: "My car is much faster than yours.", why: "Karşılaştırma sıfatlarını güçlendirmek için 'very' değil 'much / far / a lot' kullanılır." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"The weather today is ____ than yesterday.\" boşluğuna hangisi doğrudur?",
        options: ["a) more bad", "b) badder", "c) worse", "d) worst"],
        answer: 2,
        explanation: "'Bad' düzensizdir; iki şeyi kıyaslarken 'worse than' kullanılır."
      },
      {
        id: "2",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) Gold is more heavier than silver.", "b) Gold is heavier than silver.", "c) Gold is heavyer than silver.", "d) Gold is very heavier than silver."],
        answer: 1,
        explanation: "'-y' ile biten 'heavy' → 'heavier' ('more' ve 'very' eklenmez)."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"Train tickets are ____ than plane tickets.\" boşluğuna hangisi gelmelidir?",
        options: ["a) much cheaper", "b) very cheaper", "c) more cheaper", "d) cheapest"],
        answer: 0,
        explanation: "Kıyas derecesi 'much + comparative' ile vurgulanır → 'much cheaper'."
      },
      {
        id: "4",
        type: "open",
        q: "\"Bu telefon seninkinden daha pahalı.\" cümlesini İngilizce yaz.",
        answer: "This phone is more expensive than yours.",
        explanation: "'more expensive than' + iyelik zamiri 'yours'."
      }
    ]
  },
  {
    id: 48,
    title: "Superlative Adjectives",
    videoTitle: "Superlative Adjectives Konu Anlatımı #48",
    videoId: "HBFe_baZiGE",
    ready: true,
    logic: [
      "Üç veya daha fazla şey arasından EN üstünü veya EN uç noktayı seçerken Superlative (en üstünlük) yapısı kullanılır. Mantık Comparative ile birebir aynıdır ama iki fark vardır: (1) '-er / more' yerine '-est / most' gelir, (2) Grubun tek 'en'i belirli olduğu için önüne neredeyse HER ZAMAN 'the' artikeli konur ('the tallest', 'the most famous').",
      "En sık yapılan hata Türkçedeki 'dünyadaki / yılın en iyisi' ifadelerine 'than' veya 'from' takmaktır. Superlative arkasından kıyaslanan yer veya grup için 'in' kullanılır ('in the world', 'in my class', 'in Turkey'), zaman dilimi veya çoğul küme için ise 'of' kullanılır ('of the year', 'of the three sisters', 'of all')."
    ],
    table: {
      headers: ["Sıfat Tipi", "Kural", "Örnek", "Sonraki Edat"],
      rows: [
        ["1 hece (kısa)", "the + sıfat + -est", "the tallest, the biggest, the fastest", "Yer/grup → 'in' (in the city)"],
        ["2 hece (-y ile biten)", "the + -y → -iest", "the happiest, the easiest, the busiest", "Zaman/küme → 'of' (of the year)"],
        ["Uzun (2+ hece)", "the most + sıfat", "the most popular, the most dangerous", "Deneyim → 'ever' (I've ever seen)"],
        ["Düzensiz", "Özel şekil", "the best, the worst, the farthest/furthest", "'the' unutulmaz!"]
      ]
    },
    examples: [
      { en: "Mount Everest is the highest mountain in the world.", tr: "Everest Dağı dünyadaki en yüksek dağdır.", why: "Yer/alan belirten grup ('the world') 'of' değil 'in' edatıyla bağlanır." },
      { en: "This is the most interesting film of the year.", tr: "Bu yılın en ilginç filmi.", why: "Uzun sıfat → 'the most interesting'; zaman dilimi → 'of the year'." },
      { en: "Who is the best player in your team?", tr: "Takımınızdaki en iyi oyuncu kim?", why: "'Good' düzensizidir ('the best'); takım gibi yer/grup isimleriyle 'in' kullanılır." },
      { en: "It was the worst day of my life.", tr: "Hayatımın en kötü günüydü.", why: "'Bad' → 'the worst'; hayat boyu zaman dilimi → 'of my life'." }
    ],
    mistakes: [
      { wrong: "She is most hardworking student in the class.", right: "She is the most hardworking student in the class.", why: "Superlative önünde 'the' artikeli zorunludur." },
      { wrong: "Tokyo is the biggest city of the world.", right: "Tokyo is the biggest city in the world.", why: "Tekil yer/alan adlarıyla ('the world, the country, the office') 'of' değil 'in' kullanılır." },
      { wrong: "He is the most smartest kid here.", right: "He is the smartest kid here.", why: "'Most' ile '-est' birlikte kullanılmaz." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"What is ____ river in Turkey?\" boşluğuna hangisi gelmelidir?",
        options: ["a) longer", "b) the longer", "c) the longest", "d) most longest"],
        answer: 2,
        explanation: "Tüm Türkiye içindeki tek en uzun nehir → 'the longest'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"She is the best engineer ____ our company.\" boşluğuna hangisi uygundur?",
        options: ["a) of", "b) from", "c) than", "d) in"],
        answer: 3,
        explanation: "Tekil kurum/grup/yer isimlerinden önce 'in' kullanılır: 'in our company'."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) This is the most cheapest hotel here.", "b) This is the cheapest hotel here.", "c) This is cheapest hotel here.", "d) This is the more cheap hotel here."],
        answer: 1,
        explanation: "Kısa sıfat → 'the + cheapest' ('most' yok, 'the' zorunlu)."
      },
      {
        id: "4",
        type: "open",
        q: "\"Bu şimdiye kadar okuduğum en iyi kitap.\" cümlesini İngilizce yaz ('ever' kullan).",
        answer: "This is the best book I have ever read. / This is the best book I've ever read. / It is the best book I have ever read. / It's the best book I've ever read.",
        explanation: "'the best book' + 'I have / 've ever read'."
      }
    ]
  },
  {
    id: 49,
    title: "As ... as Yapısı",
    videoTitle: "As as Konu Anlatımı Videosu #49",
    videoId: "RvcY1t-mB2Q",
    ready: true,
    logic: [
      "İki şeyin aynı derecede olduğunu ('onun kadar uzun', 'senin kadar hızlı') söylemek için 'as + YALIN sıfat/zarf + as' kalıbı kullanılır. En kritik kural: iki 'as' arasına ASLA '-er', 'more', '-est' veya 'most' girmez! Sıfat ve zarf tamamen çıplak hâlde durur ('as tall as', 'as carefully as').",
      "Olumsuz hâli 'not as ... as' (veya 'not so ... as') ise 'onun kadar ... değil' anlamına gelerek pratik bir karşılaştırmaya dönüşür: 'Ankara is not as crowded as Istanbul' = Ankara İstanbul kadar kalabalık değil (daha az kalabalık). Başına 'just' (tam olarak), 'almost / nearly' (neredeyse), 'twice' (iki katı kadar) ekleyerek kıyaslamayı çok daha keskin yapabilirsiniz."
    ],
    table: {
      headers: ["Kalıp", "Anlamı", "Örnek", "Dikkat"],
      rows: [
        ["as + sıfat/zarf + as", "... kadar ... (eşitlik)", "He is as tall as his father.", "Ortadaki sıfat YALIN kalır"],
        ["not as / so ... as", "... kadar ... değil", "Tea isn't as strong as coffee.", "Olumluda 'so...as' kullanılmaz"],
        ["twice / three times as ... as", "iki / üç katı kadar", "This box is twice as heavy as that one.", "'twice heavier' yerine çok daha doğal"],
        ["just / almost as ... as", "tam / neredeyse ... kadar", "She runs almost as fast as me.", "Derece ayarı ekler"]
      ]
    },
    examples: [
      { en: "My new apartment is as big as my old one.", tr: "Yeni dairem eskisi kadar büyük.", why: "Eşitlik vurgusunda 'as + yalın sıfat (big) + as' kullanılır." },
      { en: "He doesn't drive as carefully as his sister.", tr: "Kız kardeşi kadar dikkatli araba kullanmıyor.", why: "Fiili nitelediği için araya yalın zarf ('carefully') gelir." },
      { en: "This phone is twice as expensive as yours.", tr: "Bu telefon seninkinin iki katı kadar pahalı.", why: "Kat ifadeleri ('twice, three times') 'as ... as' yapısından hemen önce oturur." },
      { en: "I'm not as tired today as I was yesterday.", tr: "Bugün dün olduğum kadar yorgun değilim.", why: "İkinci 'as' arkasından nesne zamiri ('me') veya tam yan cümle ('I was') gelebilir." }
    ],
    mistakes: [
      { wrong: "She is as taller as me.", right: "She is as tall as me. / She is as tall as I am.", why: "'as ... as' arasına comparative ('taller / more') konmaz; sıfat yalın olmalıdır." },
      { wrong: "He is so tall as his brother.", right: "He is as tall as his brother.", why: "Olumlu eşitlik cümlesinde 'so ... as' değil 'as ... as' kullanılır ('so' yalnızca olumsuzda)." },
      { wrong: "This test was not as hard than the last one.", right: "This test was not as hard as the last one.", why: "Yapı 'as ... than' değil 'as ... as' şeklinde kapanır." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"Your bag is ____ heavy as mine.\" boşluğuna hangisi doğrudur?",
        options: ["a) so", "b) as", "c) than", "d) more"],
        answer: 1,
        explanation: "Olumlu eşitlik kalıbı: 'as + yalın sıfat + as'."
      },
      {
        id: "2",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) This road isn't as wider as the highway.", "b) This road isn't as wide than the highway.", "c) This road isn't as wide as the highway.", "d) This road isn't more wide as the highway."],
        answer: 2,
        explanation: "İki 'as' arasında yalın sıfat ('wide') ve kapanışta 'as' gerekir."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"She works twice ____ her colleague.\" boşluğuna en doğal hangisi gelir?",
        options: ["a) harder as", "b) as hard as", "c) more hard than", "d) as harder as"],
        answer: 1,
        explanation: "Kat ifadeleriyle standart kalıp: 'twice + as + yalın sıfat/zarf + as'."
      },
      {
        id: "4",
        type: "open",
        q: "\"Bugün dün kadar soğuk değil.\" cümlesini 'as ... as' ile İngilizce yaz.",
        answer: "Today isn't as cold as yesterday. / It isn't as cold today as yesterday. / Today is not as cold as yesterday. / It is not as cold today as yesterday.",
        explanation: "'isn't / is not + as + cold + as + yesterday.'"
      }
    ]
  },
  {
    id: 50,
    title: "Like, Alike, The same as, Similar to, Different from",
    videoTitle: "Like, Alike, The same as, Similar to, Different from Konu Anlatımı #50",
    videoId: "tWhjBXyUcyM",
    ready: true,
    logic: [
      "Benzerlik ve farklılık ifade eden bu beş yapı neredeyse aynı şeyi konuşur ama her birinin CÜMLEDEKİ YERİ ve EDATI farklıdır. 'like' bir edattır ve hemen arkasından kıyaslanan isim/zamir gelir ('She sings like her mother'). 'alike' ise sadece fiilden SONRA kullanılan bir sıfattır — asla isimden önce veya 'like' yerine bir nesnenin önünde durmaz ('The two sisters look alike').",
      "Diğer üç yapıda ise EZBERLENECEK tek şey eşleşen edattır: 'the same ... as' (birebir aynı → 'as'), 'similar to' (benzer → 'to', ASLA 'with' değil!), 'different from' (farklı → standart/sınav İngilizcesinde 'from', 'of' değil!). Bu beş kalıbı tek bir karşılaştırma tablosunda gördüğünüzde artık edat karıştırmanız mümkün olmaz."
    ],
    table: {
      headers: ["Yapı", "Edat / Konum", "Örnek", "Sık Yapılan Hata"],
      rows: [
        ["like", "+ isim / zamir", "He looks like his dad.", "'alike' ile karıştırma"],
        ["alike", "Fiilden SONRA (isim yok)", "The twins are very alike.", "'alike sisters' YASAK"],
        ["the same (isim) as", "Mutlaka 'as'", "My shirt is the same color as yours.", "'the same with' YASAK"],
        ["similar to", "Mutlaka 'to'", "This phone is similar to mine.", "'similar with' YASAK"],
        ["different from", "Standart: 'from'", "Ankara is different from Istanbul.", "'different of' YASAK"]
      ]
    },
    examples: [
      { en: "Your accent is very similar to mine.", tr: "Aksanın benimkine çok benziyor.", why: "'Similar' her zaman 'to' edatıyla eşleşir ('with' kullanılmaz)." },
      { en: "Our jackets are the same color, but the sizes are different.", tr: "Ceketlerimiz aynı renk ama bedenleri farklı.", why: "'The same + isim' yapısından sonra kıyaslanan ikinci öge varsa 'as' gelir." },
      { en: "Those two brothers act and speak alike.", tr: "Şu iki kardeş birbirine benzer davranıyor ve konuşuyor.", why: "'Alike' iki öge cümlenin başında verildikten sonra sonda tek başına kullanılır." },
      { en: "My lifestyle is completely different from yours.", tr: "Yaşam tarzım seninkinden tamamen farklı.", why: "Standart ve sınav İngilizcesinde 'different from' güvenli doğru tercihtir." }
    ],
    mistakes: [
      { wrong: "His idea is similar with my idea.", right: "His idea is similar to my idea. / similar to mine.", why: "'Similar' edatı 'with' değil her zaman 'to'dur." },
      { wrong: "We have the same opinion with them.", right: "We have the same opinion as them.", why: "'The same' edatı 'with' değil 'as' olur." },
      { wrong: "She looks alike her aunt.", right: "She looks like her aunt. / She and her aunt look alike.", why: "Arkada isim ('her aunt') varsa 'like' kullanılır; 'alike' sonda tek başına kalır." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"This song sounds very similar ____ the one we heard yesterday.\" boşluğuna hangisi gelmelidir?",
        options: ["a) with", "b) as", "c) to", "d) from"],
        answer: 2,
        explanation: "'Similar' her zaman 'to' edatıyla kullanılır."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"My laptop is the same model ____ yours, but the color is different ____ it.\" boşlukları hangisiyle dolar?",
        options: ["a) with / of", "b) as / from", "c) to / than", "d) like / with"],
        answer: 1,
        explanation: "'the same ... as' ve 'different from' standart doğru eşleşmelerdir."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) He talks alike his father.", "b) The two houses look very alike.", "c) We bought the same car with you.", "d) That book is different of mine."],
        answer: 1,
        explanation: "Özneler birlikte verilip arkada isim gelmediğinde 'alike' doğru kullanılır."
      },
      {
        id: "4",
        type: "open",
        q: "\"Bu çanta benimkiyle aynı.\" cümlesini 'the same as' ile İngilizce yaz.",
        answer: "This bag is the same as mine. / This purse is the same as mine.",
        explanation: "'the same as' + iyelik zamiri 'mine'."
      }
    ]
  },
  {
    id: 51,
    title: "Present Perfect Tense (Yakın Geçmiş Zaman)",
    videoTitle: "Yakın Geçmiş Zaman Konu Anlatımı #51",
    videoId: "J_isGwapXf4",
    ready: true,
    mergedTips: ["Just (60 sn)", "How to Use BEEN (60 sn)"],
    logic: [
      "Türk öğrencilerin en çok zorlandığı zaman olan Present Perfect ('have/has + V3'), aslında geçmişi değil BUGÜNÜ konuşur! Simple Past ('I lost my keys yesterday') bitmiş ve geçmişte kapanmış bir hikâyedir. Present Perfect ('I have lost my keys') ise geçmişte olmuş ama etkisi, sonucu veya deneyimi ŞU AN geçerli olan bir köprüdür ('Anahtarlarımı kaybettim — şu an içeri giremiyorum!').",
      "Üç ana kullanımı vardır: (1) Yaşam deneyimi (ne zaman olduğu önemsiz: 'ever / never'), (2) Geçmişteki eylemin şimdiki sonucu ('I've broken my leg'), (3) Çok yakın zamanda tamamlanan eylem ('just' = az önce, 'already' = çoktan, 'yet' = henüz). En kritik yasak: 'yesterday, ago, last week, in 2018' gibi KESİN bitmiş geçmiş zaman kelimeleriyle ASLA Present Perfect kullanılmaz! Ayrıca 60 sn 'BEEN' ipucunu unutma: 'have been to' = gitti VE geri döndü; 'have gone to' = gitti, HÂLÂ orada."
    ],
    table: {
      headers: ["Kullanım / İpucu", "Yapı / Örnek", "Dikkat"],
      rows: [
        ["Deneyim (ever/never)", "Have you ever tried sushi?", "Zaman belirtme!"],
        ["Az önce (just)", "She has just arrived.", "have/has ile V3 ARASINA gelir"],
        ["Çoktan / henüz (already/yet)", "I've already eaten. / Have you finished yet?", "'yet' soru & olumsuzda sonda"],
        ["been to vs gone to", "He has been to Rome. / He has gone to Rome.", "been = döndü · gone = hâlâ orada"],
        ["Kesin geçmiş zaman YASAK", "I saw him yesterday. (I have seen... DEĞİL)", "yesterday, ago, last → Simple Past"]
      ]
    },
    examples: [
      { en: "I have just finished the report.", tr: "Raporu az önce bitirdim.", why: "'Just' eylemin çok yakın zamanda tamamlandığını gösterir ve 'have' ile 'V3' arasına oturur." },
      { en: "She has been to London three times.", tr: "O Londra'da üç kez bulundu (gitti ve döndü).", why: "Kişi şu an burada; deneyim olarak gittiğini söylemek için 'gone' değil 'been' kullanılır." },
      { en: "Have you bought the tickets yet?", tr: "Biletleri henüz aldın mı?", why: "'Yet' soru ve olumsuz cümlelerin sonunda kullanılır." },
      { en: "We have never seen snow in our hometown.", tr: "Memleketimizde hiç kar görmedik.", why: "'Never' zaten olumsuz anlam taşır; 'haven't never' denmez." }
    ],
    mistakes: [
      { wrong: "I have visited Paris last year.", right: "I visited Paris last year.", why: "'Last year' kesin bitmiş bir geçmiş zamanıdır; Simple Past gerekir." },
      { wrong: "He has gone to Berlin twice. (şimdi burada)", right: "He has been to Berlin twice.", why: "Gidip geri dönme deneyimi 'have been to' ile anlatılır." },
      { wrong: "Did you ever eat Turkish delight?", right: "Have you ever eaten Turkish delight?", why: "Tüm hayat boyunca zaman belirtmeden deneyim sorarken Present Perfect kullanılır." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"Ali isn't at home right now; he ____ to the market.\" boşluğuna hangisi uygundur?",
        options: ["a) has been", "b) has gone", "c) went just", "d) is gone just"],
        answer: 1,
        explanation: "Ali hâlâ evde olmadığına (geri dönmediğine) göre 'has gone to' kullanılır."
      },
      {
        id: "2",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) She has finished the project yesterday.", "b) She has just finished the project.", "c) She didn't finish the project yet.", "d) Did you ever been to Spain?"],
        answer: 1,
        explanation: "'just' + Present Perfect doğrudur; 'yesterday' ile Present Perfect kullanılmaz."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"Have you ever ____ a horse?\" boşluğuna hangisi gelmelidir?",
        options: ["a) ride", "b) rode", "c) ridden", "d) riding"],
        answer: 2,
        explanation: "'Have/has + V3' kuralına göre 'ride' fiilinin 3. hâli 'ridden' kullanılır."
      },
      {
        id: "4",
        type: "open",
        q: "\"Bu filmi zaten izledim.\" cümlesini 'already' ile İngilizce yaz.",
        answer: "I have already watched this film. / I've already watched this film. / I have already seen this movie. / I've already seen this movie. / I have already watched this movie. / I've already watched this movie. / I have already seen this film. / I've already seen this film.",
        explanation: "'I have / 've already + V3 (seen / watched) + this film/movie.'"
      }
    ]
  },
  {
    id: 52,
    title: "For ve Since",
    videoTitle: "For ve Since Konu Anlatımı Videosu #52",
    videoId: "JJYptFzyxRs",
    ready: true,
    mergedTips: ["For (60 sn)", "Since (60 sn)"],
    logic: [
      "Türkçede 'Üç yıldır Ankara'da yaşıyorum' veya '2019'dan beri buradayım' derken şimdiki zaman kullanırız. Bu yüzden Türk öğrenciler İngilizcede 'I live in Ankara for three years' veya 'I am here since Monday' gibi hatalar yapar! İngilizce ise geçmişte başlayıp BUGÜNE kadar süren bir durum için neredeyse her zaman Present Perfect ('have/has + V3' veya 'have/has been + V-ing') ister.",
      "'For' ve 'since' ayrımı tek bir matematik çizgisidir: 'for' = SÜRENİN UZUNLUĞU (kaç dakika, kaç gün, kaç yıl → 'for 2 hours, for 5 years, for a long time, for ages'), 'since' = BAŞLANGIÇ NOKTASI (hangi tarihten, hangi günden, hangi olaydan beri → 'since 2019, since Monday, since 8 o'clock, since I was a child'). 60 sn 'Since' ipucunu da hatırla: 'since' ayrıca bağlaç olarak 'çünkü' anlamında da kullanılır (Konu #94)!"
    ],
    table: {
      headers: ["Edat", "Sorusu", "Ne Gelir?", "Örnekler"],
      rows: [
        ["for", "Ne kadar süredir? (süre)", "Toplam miktar / uzunluk", "for 10 minutes, for 3 years, for a week, for ages"],
        ["since", "Ne zamandan beri? (başlangıç)", "Belirli nokta / geçmiş cümle", "since 2020, since yesterday, since 9 a.m., since I moved here"]
      ]
    },
    examples: [
      { en: "I have known Mehmet for eight years.", tr: "Mehmet'i sekiz yıldır tanıyorum.", why: "'Eight years' bir süre uzunluğudur ('for'); 'know' durum fiili olduğu için Present Perfect Simple." },
      { en: "She has worked at this hospital since 2018.", tr: "2018'den beri bu hastanede çalışıyor.", why: "'2018' bir başlangıç noktasıdır → 'since'." },
      { en: "We haven't met since we graduated from university.", tr: "Üniversiteden mezun olduğumuzdan beri görüşmedik.", why: "'Since' arkasından bir başlangıç cümlesi de gelebilir ve o yan cümle Simple Past ('graduated') olur." },
      { en: "He hasn't eaten anything for hours.", tr: "Saatlerdir hiçbir şey yemedi.", why: "Belirsiz ama süre bildiren 'hours / ages / a long time' ifadeleri 'for' alır." }
    ],
    mistakes: [
      { wrong: "I am in Istanbul since Tuesday.", right: "I have been in Istanbul since Tuesday.", why: "Geçmişten bugüne uzanan süreçte Simple Present yerine Present Perfect kullanılır." },
      { wrong: "They have lived here for 2015.", right: "They have lived here since 2015.", why: "'2015' bir süre değil başlangıç yılıdır → 'since'." },
      { wrong: "We have waited since two hours.", right: "We have waited for two hours. / We have been waiting for two hours.", why: "'Two hours' bir başlangıç noktası değil süredir → 'for'." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"She has studied English ____ five years, ____ she was twelve.\" boşlukları hangisiyle dolar?",
        options: ["a) since / for", "b) for / since", "c) for / for", "d) since / since"],
        answer: 1,
        explanation: "'five years' süre uzunluğu ('for'); 'she was twelve' başlangıç noktası ('since')."
      },
      {
        id: "2",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) I know him for ten years.", "b) I have known him for ten years.", "c) I have known him since ten years.", "d) I knew him since 2014."],
        answer: 1,
        explanation: "Geçmişten bugüne süren tanışıklık: Present Perfect + 'for + süre'."
      },
      {
        id: "3",
        type: "mcq",
        q: "Aşağıdakilerden hangisi 'since' ile kullanılır?",
        options: ["a) a long time", "b) three weeks", "c) last Friday", "d) two months"],
        answer: 2,
        explanation: "'Last Friday' bir başlangıç noktasıdır → 'since last Friday'."
      },
      {
        id: "4",
        type: "open",
        q: "\"2020'den beri bu şehirde yaşıyorum.\" cümlesini İngilizce yaz.",
        answer: "I have lived in this city since 2020. / I've lived in this city since 2020. / I have been living in this city since 2020. / I've been living in this city since 2020.",
        explanation: "Present Perfect (Simple veya Continuous) + 'since 2020'."
      }
    ]
  },
  {
    id: 53,
    title: "Present Perfect Continuous Tense",
    videoTitle: "Present Perfect Continuous Kullanımı #53",
    videoId: "RImaVsBiISg",
    ready: true,
    logic: [
      "'Present Perfect Continuous' ('have/has been + V-ing') geçmişte başlayıp şu ana kadar aralıksız süren veya AZ ÖNCE bitip şu an gözle görülür izini bırakan EYLEMİ anlatır ('You look sweaty — have you been running?').",
      "Simple ('have + V3') ile Continuous ('have been + V-ing') arasındaki fark odak noktasıdır: Simple SONUCA ve MİKTARA odaklanır ('I have read three chapters' = kaç bölüm bitti?), Continuous ise SÜRECE ve NE KADAR SÜREDİR yapıldığına odaklanır ('I have been reading for two hours' = ne zamandır sürüyor?). Ayrıca Konu #26'daki durum fiilleri ('know, own, believe, hate') 'for/since' ile bile '-ing' almaz: 'I've known her for years' doğrudur."
    ],
    table: {
      headers: ["Özellik", "Present Perfect Simple (have V3)", "Present Perfect Continuous (have been V-ing)"],
      rows: [
        ["Odak", "Sonuç / tamamlanan miktar", "Süreç / efor / süre uzunluğu"],
        ["Örnek soru", "How many emails have you sent?", "How long have you been writing emails?"],
        ["Görünür iz", "Someone has eaten the cake (bitti).", "It has been raining (yerler hâlâ ıslak)."],
        ["Durum fiilleri", "I've had this car since 2020.", "YASAK ('I've been having a car' denmez!)"]
      ]
    },
    examples: [
      { en: "I have been studying for three hours without a break.", tr: "Üç saattir ara vermeden ders çalışıyorum.", why: "Geçmişte başlayıp şu ana kadar kesintisiz süren eylem ve süre vurgusu." },
      { en: "Why are your hands dirty? — I've been fixing the bike.", tr: "Ellerin neden kirli? — Bisikleti tamir ediyordum.", why: "Eylem az önce durmuş olabilir ama sonucu (kirli eller) şu an görünüyor." },
      { en: "She has written five pages so far.", tr: "Şimdiye kadar beş sayfa yazdı.", why: "Tamamlanan somut miktar ('five pages') sorulduğu/verildiği için Simple tercih edilir." },
      { en: "How long have you been waiting for the bus?", tr: "Ne zamandır otobüsü bekliyorsun?", why: "'How long' ile aktif eylemin süresini sorarken Continuous çok doğaldır." }
    ],
    mistakes: [
      { wrong: "I have been knowing Ali since primary school.", right: "I have known Ali since primary school.", why: "'Know' durum fiilidir; '-ing' almadan Present Perfect Simple ile kullanılır." },
      { wrong: "She has been reading three books today.", right: "She has read three books today.", why: "Bitmiş sayı/miktar ('three books') bildirirken Continuous değil Simple gerekir." },
      { wrong: "He has working here for two years.", right: "He has been working here for two years.", why: "'been' yardımcı fiili asla atlanamaz: 'has + been + V-ing'." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"Your eyes are red. ____ you ____?\" boşluğuna en doğal hangisi gelir?",
        options: ["a) Have / cried", "b) Have / been crying", "c) Did / been crying", "d) Are / cried"],
        answer: 1,
        explanation: "Şu an gözle görülen fiziksel iz ('eyes are red') için Present Perfect Continuous ('Have you been crying?') kullanılır."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"She ____ four cups of coffee since morning.\" boşluğuna hangisi uygundur?",
        options: ["a) has been drinking", "b) has drunk", "c) is drinking", "d) drinks"],
        answer: 1,
        explanation: "Belirli tamamlanmış sayı ('four cups') vurgusu → Present Perfect Simple ('has drunk')."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) I've been owning this house for five years.", "b) I've been studying since 8 a.m.", "c) She has been live here since 2020.", "d) They have working all day."],
        answer: 1,
        explanation: "Aktif süreç + 'have/has been + V-ing' + 'since 8 a.m.' doğrudur."
      },
      {
        id: "4",
        type: "open",
        q: "\"İki saattir yağmur yağıyor.\" cümlesini Present Perfect Continuous ile yaz.",
        answer: "It has been raining for two hours. / It's been raining for two hours.",
        explanation: "'It has been raining' + 'for two hours'."
      }
    ]
  },
  {
    id: 54,
    title: "Past Perfect Tense",
    videoTitle: "Past Perfect Tense Konu Anlatımı #54",
    videoId: "VOKDenFCcVs",
    ready: true,
    logic: [
      "'Past Perfect Tense' ('had + V3') 'geçmişin geçmişi' demektir: geçmişte gerçekleşen İKİ olaydan HANGİSİNİN daha önce olduğunu kristal netliğinde göstermek için kullanılır. Örneğin: 'When I arrived at the station (2. olay — Simple Past), the train had already left (1. olay — Past Perfect).' Yani önce tren gitti, ben sonra vardım.",
      "Önemli kural: Tek başına tek bir geçmiş olay anlatırken ASLA Past Perfect kullanılmaz ('I had watched a movie yesterday' YANLIŞTIR → 'I watched...'). Mutlaka bir referans geçmiş olay/zaman ('when, before, after, by the time, until') olmalıdır. Zaman sırası 'after / before' ile zaten çok açıkken günlük dilde bazen iki taraf da Simple Past yapılabilir ama sınavlarda daha erken olan eylem için 'had + V3' standarttır."
    ],
    table: {
      headers: ["Bağlaç / Yapı", "Zaman Eşleşmesi", "Örnek"],
      rows: [
        ["by the time / before", "by the time + V2, had V3", "By the time we got there, the film had started."],
        ["after", "after + had V3, V2", "After she had finished dinner, she left."],
        ["when (sıra)", "when + V2, had already V3", "When I woke up, he had already gone."],
        ["because (geçmiş neden)", "V2 because had V3", "He failed because he hadn't studied."]
      ]
    },
    examples: [
      { en: "When I opened the fridge, someone had eaten the cake.", tr: "Buzdolabını açtığımda biri pastayı (daha önce) yemişti.", why: "Pastanın yenmesi buzdolabının açılmasından daha önce olduğu için 'had eaten'." },
      { en: "By the time the police arrived, the thief had escaped.", tr: "Polis vardığında hırsız çoktan kaçmıştı.", why: "'By the time + V2' yan cümlesi, ana cümlede daha önce biten 'had V3' ister." },
      { en: "She was nervous because she had never flown before.", tr: "Gergindi çünkü daha önce hiç uçmamıştı.", why: "Geçmişteki duygunun sebebi daha önceki deneyim yokluğudur → 'had never flown'." },
      { en: "Had you finished the homework before the teacher came?", tr: "Öğretmen gelmeden önce ödevi bitirmiş miydin?", why: "Tüm öznelerde tek yardımcı fiil 'had' başa alınarak soru kurulur." }
    ],
    mistakes: [
      { wrong: "Yesterday I had visited my grandmother.", right: "Yesterday I visited my grandmother.", why: "Tek bir geçmiş olay için ikinci referans olay olmadan Past Perfect kullanılmaz." },
      { wrong: "When I arrived, the bus already left... (sıra belirsiz)", right: "When I arrived, the bus had already left.", why: "Daha erken gerçekleşen eylemi vurgulamak için 'had already left' gerekir." },
      { wrong: "He had went home before I called.", right: "He had gone home before I called.", why: "'Had' arkasından V2 ('went') değil V3 ('gone') gelir." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"By the time we reached the airport, the plane ____.\" boşluğuna hangisi uygundur?",
        options: ["a) took off", "b) has taken off", "c) had already taken off", "d) was taking off"],
        answer: 2,
        explanation: "'By the time + V2' yapısı daha önce tamamlanmış olan 'had already taken off' ister."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"She felt sad because she ____ her wallet.\" boşluğuna hangisi gelmelidir?",
        options: ["a) has lost", "b) had lost", "c) loses", "d) was lose"],
        answer: 1,
        explanation: "Üzülmesinden DAHA ÖNCE gerçekleşen olay: 'had lost'."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) I had bought a shirt last Monday.", "b) After he had seen the news, he called me.", "c) She had wrote the letter before leaving.", "d) They had been already eat."],
        answer: 1,
        explanation: "Daha önce olan olay ('had seen') sonra olan olayla ('called') doğru bağlanmıştır."
      },
      {
        id: "4",
        type: "open",
        q: "\"Ben eve vardığımda o çoktan uyumuştu.\" (erkek) cümlesini İngilizce yaz.",
        answer: "When I got home, he had already fallen asleep. / When I arrived home, he had already slept. / When I got home, he had already slept. / When I arrived home, he had already fallen asleep. / He had already fallen asleep when I got home.",
        explanation: "2. olay Simple Past ('got/arrived home'), 1. olay Past Perfect ('had already fallen asleep / slept')."
      }
    ]
  },
  {
    id: 55,
    title: "Past Perfect Continuous Tense",
    videoTitle: "Past Perfect Continuous Tense Konu Anlatımı #55",
    videoId: "M7JijjnnupM",
    ready: true,
    logic: [
      "Past Perfect ('had V3') 'geçmişteki bir andan önce NE BİTMİŞTİ?' sorusuna yanıt verirken, 'Past Perfect Continuous' ('had been + V-ing') 'geçmişteki bir andan önce NE KADAR SÜREDİR devam ediyordu?' sorusuna yanıt verir! Örneğin: 'We had been waiting for 40 minutes when the bus finally arrived' (otobüs geldiğinde 40 dakikadır bekliyorduk).",
      "İkinci çok yaygın kullanımı ise geçmişteki görünür bir durumun SÜREÇ kaynaklı sebebini açıklamaktır: 'The streets were wet because it had been raining all night.' (Gece boyunca yağmur yağdığı için sabah sokaklar ıslaktı). Yine durum fiilleri ('know, own, love') bu zamanda da '-ing' almaz — 'had known' kullanılır."
    ],
    table: {
      headers: ["Özellik", "Past Perfect (had V3)", "Past Perfect Continuous (had been V-ing)"],
      rows: [
        ["Odak", "Tamamlanmış sonuç / sayı", "Süre uzunluğu / devam eden süreç"],
        ["Örnek", "She had written 3 emails before lunch.", "She had been writing emails for 2 hours."],
        ["Zaman ipucu", "already, just, before, by the time", "for + süre, since + nokta, all morning/night"]
      ]
    },
    examples: [
      { en: "He was exhausted because he had been driving for ten hours.", tr: "Bitkindi çünkü on saattir araba sürüyordu.", why: "Geçmişteki yorgunluğun sebebi, on saatlik kesintisiz süreçtir → 'had been driving'." },
      { en: "They had been living in Izmir for five years before they moved abroad.", tr: "Yurt dışına taşınmadan önce beş yıldır İzmir'de yaşıyorlardı.", why: "Geçmişteki taşınma olayına kadar süren yaşam süresi." },
      { en: "The kitchen smelled great because my mom had been baking cookies.", tr: "Mutfak harika kokuyordu çünkü annem kurabiye pişiriyordu.", why: "Geçmişte algılanan iz/kokunun arka plan süreci." },
      { en: "How long had you been studying before the exam started?", tr: "Sınav başlamadan önce ne kadar süredir çalışıyordun?", why: "'How long' + geçmiş referans noktası → 'had been + V-ing'." }
    ],
    mistakes: [
      { wrong: "I had been knowing him for ten years when he moved.", right: "I had known him for ten years when he moved.", why: "'Know' durum fiilidir; Past Perfect Continuous yerine Past Perfect Simple kullanılır." },
      { wrong: "She had waiting for an hour when I came.", right: "She had been waiting for an hour when I came.", why: "'been' yardımcı fiili olmadan yapı eksiktir." },
      { wrong: "By the time he stopped, he had been reading four chapters.", right: "By the time he stopped, he had read four chapters.", why: "Tamamlanmış miktar ('four chapters') → Past Perfect Simple." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"The ground was white because it ____ all night.\" boşluğuna EN uygun hangisidir?",
        options: ["a) has been snowing", "b) had been snowing", "c) snows", "d) is snowing"],
        answer: 1,
        explanation: "Geçmiş durumun ('was white') bütün gece süren sebebi → 'had been snowing'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"When the train finally arrived, we ____ for 50 minutes.\" boşluğuna hangisi gelir?",
        options: ["a) have been waiting", "b) had been waiting", "c) wait", "d) are waiting"],
        answer: 1,
        explanation: "Geçmiş bir ana ('arrived') kadar devam eden süre → 'had been waiting'."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) I had been believing him for years.", "b) She had been cooking since morning when we got home.", "c) They had cooking for two hours.", "d) He had been finished three books."],
        answer: 1,
        explanation: "Aktif eylem + 'had been cooking' + 'since morning' + geçmiş olay ('got home')."
      },
      {
        id: "4",
        type: "open",
        q: "\"Ali geldiğinde iki saattir çalışıyordum.\" cümlesini Past Perfect Continuous ile yaz.",
        answer: "When Ali arrived, I had been working for two hours. / I had been working for two hours when Ali arrived. / When Ali came, I had been working for two hours. / I had been working for two hours when Ali came. / When Ali arrived, I had been studying for two hours.",
        explanation: "'had been working/studying for two hours' + 'when Ali arrived/came'."
      }
    ]
  },
  {
    id: 56,
    title: "Future Continuous Tense",
    videoTitle: "Future Continuous Tense Konu Anlatımı #56",
    videoId: "XhtVc1Rqy2w",
    ready: true,
    logic: [
      "Present Continuous ('şimdi yapıyorum') ve Past Continuous ('dün o saatte yapıyordum') zamanlarının gelecekteki ikizi 'Future Continuous Tense'dir ('will be + V-ing'): gelecekteki belirli bir anda DEVAM EDİYOR olacak bir eylemi anlatır ('This time tomorrow, I will be flying to Rome' = Yarın bu saatte Roma'ya uçuyor olacağım).",
      "İkinci çok şık ve günlük kullanımı ise birinin planını KİBARCA, baskı kurmadan sormaktır: 'Will you use the car?' biraz doğrudan/talepkâr gelebilirken, 'Will you be using the car tonight?' ('Bu akşam arabayı kullanıyor olacak mısın?') çok daha yumuşak ve profesyonel duyulur."
    ],
    table: {
      headers: ["Cümle Türü", "Şablon", "Örnek", "Zaman İpucu"],
      rows: [
        ["Olumlu", "Özne + will be + V-ing", "At 8 p.m. tonight, I'll be studying.", "at 9 tomorrow, this time next week"],
        ["Olumsuz", "Özne + won't be + V-ing", "We won't be working on Sunday.", "belirli gelecek an"],
        ["Soru (kibar)", "Will + özne + be + V-ing?", "Will you be passing the post office?", "Nazik plan yoklama"]
      ]
    },
    examples: [
      { en: "This time next week, we will be swimming in the sea.", tr: "Gelecek hafta bu saatlerde denizde yüzüyor olacağız.", why: "Gelecekteki belirli bir anda ortasında bulunulacak süreç." },
      { en: "Don't call me between 2 and 4 p.m.; I'll be taking an exam.", tr: "Öğleden sonra 2 ile 4 arasında arama; sınavda olacağım.", why: "O zaman aralığında kesintisiz sürecek eylem." },
      { en: "Will you be using your printer later today?", tr: "Bugün ilerleyen saatlerde yazıcını kullanıyor olacak mısın?", why: "Kibar ve dolaylı istek zemini hazırlamak için kullanılır." },
      { en: "At midnight, most people will be sleeping.", tr: "Gece yarısı çoğu insan uyuyor olacak.", why: "Genel gelecek anı tahmini." }
    ],
    mistakes: [
      { wrong: "Tomorrow at 10 I will flying to Paris.", right: "Tomorrow at 10 I will be flying to Paris.", why: "'will' ile V-ing arasında 'be' yardımcı fiili zorunludur." },
      { wrong: "She will be knowing the answer tomorrow.", right: "She will know the answer tomorrow.", why: "Durum fiilleri ('know') gelecekte de '-ing' almaz." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"This time tomorrow, she ____ in Tokyo.\" boşluğuna hangisi uygundur?",
        options: ["a) will arriving", "b) will be arriving", "c) is arrive", "d) will arrived"],
        answer: 1,
        explanation: "'This time tomorrow' gelecekteki belirli an → 'will be + V-ing'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"Don't come at 9; we ____ dinner then.\" boşluğuna hangisi gelir?",
        options: ["a) will be having", "b) have been having", "c) will had", "d) were having"],
        answer: 0,
        explanation: "Gelecek saat 9'da devam edecek eylem → 'will be having'."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle bir arkadaşın planını en KİBAR şekilde sorar?",
        options: ["a) Do you drive home?", "b) Will you be driving home after class?", "c) Drive you home?", "d) Are you drive home?"],
        answer: 1,
        explanation: "'Will you be + V-ing?' baskı kurmayan nazik plan sorusudur."
      },
      {
        id: "4",
        type: "open",
        q: "\"Yarın bu saatte uyuyor olacağım.\" cümlesini İngilizce yaz.",
        answer: "This time tomorrow, I will be sleeping. / This time tomorrow, I'll be sleeping. / I will be sleeping this time tomorrow. / I'll be sleeping this time tomorrow.",
        explanation: "'will be sleeping' + 'this time tomorrow'."
      }
    ]
  },
  {
    id: 57,
    title: "Future Perfect Tense",
    videoTitle: "Future Perfect Tense Konu Anlatımı #57",
    videoId: "lchBuL926iU",
    ready: true,
    logic: [
      "'Future Perfect Tense' ('will have + V3') gelecekte bir noktaya kadar BAKIP geri dönerek konuşur: 'Gelecekteki şu tarihe/saate KADAR bu iş ÇOKTAN BİTMİŞ OLACAK!' Türkçedeki '-miş olacak' yapısının birebir karşılığıdır ('By Friday, I will have finished the book' = Cumaya kadar kitabı bitirmiş olacağım).",
      "En güçlü anahtar kelimesi 'by' (en geç ...-e kadar) ve 'by the time + Simple Present' kalıbıdır! Tıpkı 'when / as soon as' gibi 'by the time' yan cümlesinde de 'will' kullanılmaz, Simple Present kullanılır: 'By the time you arrive, we will have left.'"
    ],
    table: {
      headers: ["Cümle Türü", "Şablon", "Örnek", "Zaman İpucu"],
      rows: [
        ["Olumlu", "Özne + will have + V3", "By 2030, they will have built the bridge.", "by Friday, by noon, by 2030"],
        ["Olumsuz", "Özne + won't have + V3", "I won't have finished before 6 p.m.", "in two years' time"],
        ["Soru", "Will + özne + have + V3?", "Will you have graduated by June?", "by the time + V1"]
      ]
    },
    examples: [
      { en: "By next month, I will have saved enough money for a laptop.", tr: "Gelecek aya kadar bir dizüstü bilgisayar için yeterli parayı biriktirmiş olacağım.", why: "Gelecekteki bitiş noktası ('by next month') → 'will have + V3'." },
      { en: "By the time he gets home, dinner will have turned cold.", tr: "Eve vardığında akşam yemeği soğumuş olacak.", why: "'By the time' sonrası Simple Present ('gets'), ana cümle Future Perfect ('will have turned')." },
      { en: "She won't have read all those reports by Monday.", tr: "Pazartesiye kadar bütün o raporları okumuş olmayacak.", why: "Olumsuz: 'won't have + V3' ('read' burada V3 okunuşuyla /red/)." },
      { en: "Will they have repaired the road before winter?", tr: "Kıştan önce yolu tamir etmiş olacaklar mı?", why: "'before + gelecek dönem' de Future Perfect ile doğal eşleşir." }
    ],
    mistakes: [
      { wrong: "By 5 o'clock, I will finish the report. (vurgusuz)", right: "By 5 o'clock, I will have finished the report.", why: "'en geç 5'e kadar tamamlanmış olma' vurgusunu 'will have + V3' verir." },
      { wrong: "By the time you will arrive, I will have left.", right: "By the time you arrive, I will have left.", why: "'By the time' yan cümlesinde 'will' kullanılmaz." },
      { wrong: "She will has finished by noon.", right: "She will have finished by noon.", why: "'Will' modalından sonra 'has' değil her zaman yalın 'have' gelir." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"By next year, we ____ in this city for ten years (veya taşınmayı tamamlama: ____ our new house).\" — Doğru Future Perfect biçimi hangisidir?",
        options: ["a) will have bought", "b) will has bought", "c) will bought", "d) have will bought"],
        answer: 0,
        explanation: "'will' sonrası her zaman 'have + V3' gelir → 'will have bought'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"By the time the film ____, I will have eaten all the popcorn!\" boşluğuna hangisi gelir?",
        options: ["a) will start", "b) starts", "c) started", "d) will have started"],
        answer: 1,
        explanation: "'By the time' yan cümlesinde gelecek anlamı için Simple Present ('starts') kullanılır."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) He will has completed the course by July.", "b) He won't have completed the course by July.", "c) He will have complete the course by July.", "d) He will have completing by July."],
        answer: 1,
        explanation: "Olumsuz Future Perfect: 'won't have + V3'."
      },
      {
        id: "4",
        type: "open",
        q: "\"Saat sekize kadar yemeği pişirmiş olacağım.\" cümlesini İngilizce yaz.",
        answer: "By 8 o'clock, I will have cooked dinner. / I will have cooked dinner by 8 o'clock. / I'll have cooked dinner by 8 o'clock. / By 8, I will have cooked dinner. / By eight o'clock, I will have cooked dinner.",
        explanation: "'will / 'll have cooked dinner' + 'by 8 (o'clock)'."
      }
    ]
  },
  {
    id: 58,
    title: "Future Perfect Continuous Tense",
    videoTitle: "Future Perfect Continuous Tense Konu Anlatımı #58",
    videoId: "nliVyxXcXWk",
    ready: true,
    logic: [
      "Future Perfect ('will have V3') gelecekteki bir ana kadar NEYİN BİTMİŞ olacağına bakarken, 'Future Perfect Continuous' ('will have been + V-ing') gelecekteki bir ana kadar bir işin NE KADAR SÜREDİR yapılıyor olacağını ölçer! İki ipucu neredeyse hep bir aradadır: 'by + gelecek nokta' VE 'for + toplam süre'.",
      "Örnek: 'By June, I will have been studying English for two years.' (Hazirana gelindiğinde iki yıldır İngilizce çalışıyor olacağım). Durum fiilleri ('know, be, own') burada da '-ing' almaz — onların yerine Future Perfect Simple kullanılır ('By Friday, I will have known her for a year')."
    ],
    table: {
      headers: ["Özellik", "Future Perfect (will have V3)", "Future Perfect Continuous (will have been V-ing)"],
      rows: [
        ["Odak", "Tamamlanmış sonuç / bitiş", "Gelecek ana kadar toplam süreç/süre"],
        ["Örnek", "By 5 p.m., I'll have written 10 pages.", "By 5 p.m., I'll have been writing for 4 hours."],
        ["İpuçları", "by + zaman", "by + zaman + FOR + süre"]
      ]
    },
    examples: [
      { en: "By next December, she will have been working here for ten years.", tr: "Gelecek aralıkta on yıldır burada çalışıyor olacak.", why: "Gelecek nokta ('by next December') + toplam süre ('for ten years') → Continuous." },
      { en: "When the bus arrives, we will have been waiting for an hour.", tr: "Otobüs geldiğinde bir saattir bekliyor olacağız.", why: "'When + Simple Present' gelecek noktası + 'for an hour' süreç ölçüsü." },
      { en: "By midnight, he will have been driving for twelve hours straight.", tr: "Gece yarısına kadar aralıksız on iki saattir araba sürüyor olacak.", why: "Yorgunluk/efor vurgusu içeren toplam gelecek süre." },
      { en: "How long will you have been living abroad by 2028?", tr: "2028'e kadar ne kadar süredir yurt dışında yaşıyor olacaksın?", why: "'How long' + 'by + yıl' → 'will + özne + have been + V-ing?'." }
    ],
    mistakes: [
      { wrong: "By June, I will have been knowing him for five years.", right: "By June, I will have known him for five years.", why: "'Know' durum fiilidir; Continuous değil Future Perfect Simple alır." },
      { wrong: "She will have working here for two years.", right: "She will have been working here for two years.", why: "'been' yardımcı fiili atlanamaz: 'will have been + V-ing'." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"By 6 o'clock, I ____ for five hours without stopping.\" boşluğuna EN uygun hangisidir?",
        options: ["a) will have been studying", "b) will studied", "c) am studying", "d) have been studying"],
        answer: 0,
        explanation: "'By 6 o'clock' + 'for five hours' → 'will have been studying'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"Next month, they ____ in this town for twenty years.\" boşluğuna hangisi uygundur?",
        options: ["a) will has been living", "b) will have been living", "c) will living", "d) are been living"],
        answer: 1,
        explanation: "Gelecek toplam süre: 'will have been + V-ing' ('has' değil 'have')."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) By Friday, she will have been owning this shop for a year.", "b) By Friday, she will have owned this shop for a year.", "c) By Friday, she will been owning this shop.", "d) By Friday, she will has owned this shop."],
        answer: 1,
        explanation: "'Own' durum fiilidir → Future Perfect Simple ('will have owned')."
      },
      {
        id: "4",
        type: "open",
        q: "\"Yıl sonuna kadar beş yıldır bu şirkette çalışıyor olacağım.\" cümlesini İngilizce yaz.",
        answer: "By the end of the year, I will have been working at this company for five years. / By the end of the year, I will have been working for this company for five years. / I will have been working at this company for five years by the end of the year.",
        explanation: "'By the end of the year' + 'will have been working ... for five years'."
      }
    ]
  },
  {
    id: 59,
    title: "Future in the Past (Was/Were Going to)",
    videoTitle: "Future in the Past Konu Anlatımı (Was/Were Going to) #59",
    videoId: "RU5vOTjx3s8",
    ready: true,
    logic: [
      "Geçmişte bir noktaya dönüp O ANDAKİ gelecek planımızdan söz etmek istediğimizde ('Seni arayacaktım ama şarjım bitti!'), 'am/is/are going to' yapısının 'be' fiilini geçmişe çekeriz: 'was/were going to + V1'.",
      "Günlük konuşmada bu yapı neredeyse her zaman GERÇEKLEŞMEYEN, ertelenen veya son anda değişen bir niyet/plan bildirir — arkasına çoğunlukla bir 'but...' (ama...) gelir! Bazen de bir olayın gerçekleşmek üzere olduğunu anlatır ('The plane was going to land in ten minutes')."
    ],
    table: {
      headers: ["Şimdiden Gelecek", "Geçmişten Gelecek (Future in the Past)", "Tipik Anlam"],
      rows: [
        ["I am going to call you.", "I was going to call you, but I fell asleep.", "Arayacaktım ama... (iptal/değişti)"],
        ["We are going to leave early.", "We were going to leave early, but it snowed.", "Erken çıkacaktık ama..."],
        ["She isn't going to tell him.", "She wasn't going to tell him, then she changed her mind.", "Söylemeyecekti ama fikrini değiştirdi"]
      ]
    },
    examples: [
      { en: "I was going to buy that jacket, but it was too expensive.", tr: "O ceketi alacaktım ama çok pahalıydı.", why: "Geçmişte kurulmuş ama gerçekleşmemiş niyet → 'was going to + V1'." },
      { en: "They were going to visit us last Sunday, but their car broke down.", tr: "Geçen pazar bizi ziyaret edeceklerdi ama arabaları bozuldu.", why: "Çoğul özne → 'were going to visit'." },
      { en: "Sorry, I was going to text you, but I completely forgot!", tr: "Özür dilerim, sana mesaj atacaktım ama tamamen unuttum!", why: "Mazeret ve açıklama verirken İngilizcede en doğal kalıplardan biridir." },
      { en: "We thought the meeting was going to take only ten minutes.", tr: "Toplantının sadece on dakika süreceğini sanıyorduk.", why: "Geçmişteki bir beklenti/öngörü aktarılıyor." }
    ],
    mistakes: [
      { wrong: "I was going to called you yesterday.", right: "I was going to call you yesterday.", why: "'going to' arkasından geçmiş fiil (V2) değil her zaman yalın fiil (V1) gelir." },
      { wrong: "They was going to leave early.", right: "They were going to leave early.", why: "Çoğul özne 'they' için 'were' kullanılır." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"I ____ to the party, but I got sick.\" boşluğuna hangisi uygundur?",
        options: ["a) am going to go", "b) was going to go", "c) was going to went", "d) were going to go"],
        answer: 1,
        explanation: "Geçmişte iptal olan plan ('I got sick') → 'was going to + V1 (go)'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"We ____ dinner out, but it started pouring rain.\" boşluğuna hangisi gelir?",
        options: ["a) was going to have", "b) were going to had", "c) were going to have", "d) are going to have"],
        answer: 2,
        explanation: "Çoğul özne 'we' + 'were going to + V1 (have)'."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) She was going to told me the secret.", "b) She were going to tell me the secret.", "c) She was going to tell me the secret, but she didn't.", "d) She was going tell me the secret."],
        answer: 2,
        explanation: "'She + was going to + V1 (tell)' + 'but...'."
      },
      {
        id: "4",
        type: "open",
        q: "\"Seni arayacaktım ama unuttum.\" cümlesini 'was going to' ile İngilizce yaz.",
        answer: "I was going to call you, but I forgot. / I was going to call you but I forgot.",
        explanation: "'I was going to call you, but I forgot.'"
      }
    ]
  },
  {
    id: 60,
    title: "Future in the Past (Would)",
    videoTitle: "Future in the Past Konu Anlatımı (Would) #60",
    videoId: "mNKCMvvCWCg",
    ready: true,
    mergedTips: ["How to Use WOULD? (60 sn)"],
    logic: [
      "Tıpkı 'am/is/are going to' yapısının geçmişte 'was/were going to' olması gibi, 'will' fiilinin geçmiş zamandaki karşılığı da 'would'dur! Geçmişte yapılan bir sözü, tahmini veya beklentiyi aktarırken 'will' yerine 'would' kullanırız: 'He promised he would help me' (Bana yardım edeceğine söz verdi) — söz verildiği anda cümle 'I will help you' şeklindeydi.",
      "60 sn 'WOULD' ipucunu da zihninde birleştir: 'would' İngilizcede üç büyük işte çalışır — (1) 'will'in geçmişi (Future in the Past & Reported Speech), (2) hayali/koşullu durumlar ('I would travel if I were rich'), (3) kibar istek ve tercihler ('Would you like coffee?', 'I'd rather stay') ve geçmiş tekrarlayan eylemler (Konu #75). Tümünde tüm öznelerle aynıdır ve arkasından yalın fiil (V1) ister."
    ],
    table: {
      headers: ["Şimdiden Gelecek (will)", "Geçmişten Gelecek (would)", "Bağlam"],
      rows: [
        ["I know he will pass.", "I knew he would pass.", "Geçmişte bildiğim/sandığım tahmin"],
        ["She says she'll call me.", "She said she would call me.", "Geçmişte verilen söz / aktarım"],
        ["It won't take long.", "We thought it wouldn't take long.", "Olumsuz beklenti ('wouldn't')"]
      ]
    },
    examples: [
      { en: "She promised she would never tell anyone.", tr: "Kimseye asla söylemeyeceğine söz verdi.", why: "Geçmişteki 'promised' fiili nedeniyle aktarılan 'will not' → 'would never' olur." },
      { en: "I knew that you would love this book.", tr: "Bu kitaba bayılacağını biliyordum.", why: "Geçmişteki öngörü ('I knew') → 'would + V1'." },
      { en: "They told us the flight wouldn't be delayed.", tr: "Bize uçuşun gecikmeyeceğini söylediler.", why: "Olumsuz Future in the Past: 'wouldn't be'." },
      { en: "He didn't realize how hard the exam would be.", tr: "Sınavın ne kadar zor olacağını fark etmemişti.", why: "Ana fiil geçmiş ('didn't realize') olduğu için yan cümlede 'will' değil 'would' gelir." }
    ],
    mistakes: [
      { wrong: "He promised he will come early.", right: "He promised he would come early.", why: "Ana cümle geçmiş zaman ('promised') olduğunda 'will' yerini 'would'a bırakır." },
      { wrong: "I knew she would loves that song.", right: "I knew she would love that song.", why: "'Would' modaldır; arkasındaki fiil '-s' almaz, yalın (V1) kalır." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"She told me she ____ me as soon as she arrived.\" boşluğuna hangisi uygundur?",
        options: ["a) will call", "b) would call", "c) calls", "d) would called"],
        answer: 1,
        explanation: "Geçmiş aktarım ('told me') → 'will' yerine 'would + V1 (call)'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"We knew it ____ easy, so we prepared well.\" boşluğuna hangisi gelir?",
        options: ["a) won't be", "b) wouldn't be", "c) isn't", "d) wouldn't been"],
        answer: 1,
        explanation: "Ana fiil geçmiş ('knew') → olumsuz beklenti 'wouldn't be'."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) I thought he would to help us.", "b) I thought he would helps us.", "c) I thought he would help us.", "d) I thought he will help us."],
        answer: 2,
        explanation: "Geçmiş düşünce ('thought') + 'would' + yalın fiil ('help')."
      },
      {
        id: "4",
        type: "open",
        q: "\"Yağmur yağacağını biliyordum.\" cümlesini 'would' ile İngilizce yaz.",
        answer: "I knew it would rain. / I knew that it would rain.",
        explanation: "'I knew (that) it would rain.'"
      }
    ]
  },
  {
    id: 61,
    title: "Zarflar (Adverbs)",
    videoTitle: "Adverbs Konu Anlatımı (Zarflar) #61",
    videoId: "GygQ5YqGzZU",
    ready: true,
    mergedTips: ["Just (60 sn)", "WELL (60 sn)"],
    logic: [
      "Türkçede 'Güzel kız' (sıfat) ve 'Güzel konuştu' (zarf) derken aynı 'güzel' kelimesini kullanırız. İngilizce ise görevleri net biçimde ayırır: sıfatlar İSMİ niteler ('a careful driver'), zarflar ise FİİLİ, sıfatı veya başka bir zarfı niteler ('drives carefully', 'extremely cold'). Zarfların çoğu sıfata '-ly' eklenerek yapılır ('quick → quickly, easy → easily').",
      "Üç dev tuzak vardır: (1) 'good' bir sıfattır; zarf hâli 'goodly' değil 'well' olur (60 sn 'WELL' ipucu: 'She speaks English well' = iyi konuşuyor; sağlık anlamında da 'I feel well' = sağlıklıyım/iyiyim!). (2) 'fast, hard, late, early' kelimelerinin zarf hâli de AYNI kalır — 'hardly' = 'çok çalışarak' değil 'NEREDEYSE HİÇ' demektir! ('He works hard' vs 'He hardly works'). (3) 60 sn 'Just' ipucu: 'just' bağlama göre 'sadece' ('just a minute'), 'az önce' ('I just arrived') ve 'tam' ('just right') anlamlarını taşır."
    ],
    table: {
      headers: ["Grup", "Sıfat → Zarf", "Örnek", "Dikkat"],
      rows: [
        ["Düzenli (-ly)", "slow → slowly, happy → happily", "He answered quickly.", "-y → -ily"],
        ["Düzensiz (good)", "good → well", "She plays the piano well.", "'speaks good' YANLIŞ"],
        ["Aynı kalanlar", "fast → fast, hard → hard, late → late", "He works very hard.", "'hardly' = neredeyse hiç!"],
        ["Bağ fiillerle", "be, look, feel, seem + SIFAT", "The cake smells delicious.", "Zarf ('deliciously') gelmez!"]
      ]
    },
    examples: [
      { en: "She speaks French very well.", tr: "Fransızcayı çok iyi konuşuyor.", why: "'Speaks' bir eylem fiilidir; onu niteleyen zarf 'good' değil 'well' olmalıdır." },
      { en: "He worked hard all week to pass the exam.", tr: "Sınavı geçmek için bütün hafta çok çalıştı.", why: "'Çok/sıkı çalışmak' anlamında zarf 'hard'dır; 'hardly' tam tersi 'neredeyse hiç' demektir." },
      { en: "I hardly know him; we only met once.", tr: "Onu neredeyse hiç tanımıyorum; yalnızca bir kez karşılaştık.", why: "'Hardly' olumsuz bir zarftır ('neredeyse hiç')." },
      { en: "Wait just a second; I'm almost ready.", tr: "Sadece bir saniye bekle; neredeyse hazırım.", why: "'Just' burada 'sadece / yalnızca' anlamı katar." }
    ],
    mistakes: [
      { wrong: "He drives very fastly.", right: "He drives very fast.", why: "'Fastly' diye bir kelime İngilizcede yoktur; hem sıfat hem zarf 'fast'tır." },
      { wrong: "She did her job very good.", right: "She did her job very well.", why: "Fiili ('did') nitelemek için sıfat 'good' değil zarf 'well' kullanılır." },
      { wrong: "She studied hardly for the test.", right: "She studied hard for the test.", why: "'Studied hardly' = 'neredeyse hiç çalışmadı' anlamına gelir!" }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"My brother speaks German ____.\" boşluğuna hangisi uygundur?",
        options: ["a) good", "b) well", "c) goodly", "d) fluent"],
        answer: 1,
        explanation: "Fiili ('speaks') niteleyen zarf 'well' olmalıdır."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"He was so tired that he could ____ keep his eyes open.\" boşluğuna hangisi gelir?",
        options: ["a) hard", "b) hardly", "c) fastly", "d) good"],
        answer: 1,
        explanation: "Gözlerini 'neredeyse hiç' açık tutamıyordu → 'hardly'."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) She runs fastly every morning.", "b) She runs fast every morning.", "c) She looks happily today.", "d) He works hardly to earn money."],
        answer: 1,
        explanation: "'Fast' kelimesinin zarf hâli değişmez: 'runs fast'."
      },
      {
        id: "4",
        type: "open",
        q: "\"Kapıyı sessizce kapattı.\" (erkek) cümlesini İngilizce yaz ('quietly' kullan).",
        answer: "He closed the door quietly. / He shut the door quietly. / He quietly closed the door.",
        explanation: "Zarf 'quietly' fiil + nesne sonrasında yer alır."
      }
    ]
  },
  {
    id: 62,
    title: "Belgisiz Zamirler (Indefinite Pronouns)",
    videoTitle: "Indefinite Pronouns Konu Anlatımı #62",
    videoId: "UE-q5TJMlX8",
    ready: true,
    logic: [
      "Belgisiz zamirler ('someone, anything, nowhere, everybody') kimliği belli olmayan kişi, nesne veya yerlerden söz etmek için tek bir 4×3 matris oluşturur: ön ekler 'some-' (olumlu & nazik teklif), 'any-' (olumsuz & soru / 'herhangi bir'), 'no-' (kendi başına olumsuz), 'every-' (tümü) — son ekler '-body/-one' (kişi), '-thing' (nesne), '-where' (yer).",
      "Üç altın kural tüm hataları bitirir: (1) HEPSİ ('everyone, everybody, nobody, everything' dahil!) dilbilgisi bakımından TEKİL fiil alır ('Everyone IS ready', 'Nobody KNOWS'). (2) İngilizcede çift olumsuzluk yasaktır: 'I didn't see nothing' YANLIŞTIR → 'I didn't see anything' VEYA 'I saw nothing' doğrudur. (3) Bir sıfat eklendiğinde bu zamirlerden SONRA gelir: 'something new', 'somewhere quiet' ('new something' değil!)."
    ],
    table: {
      headers: ["Kök", "Kişi (-one / -body)", "Nesne (-thing)", "Yer (-where)"],
      rows: [
        ["some- (olumlu / teklif)", "someone / somebody", "something", "somewhere"],
        ["any- (soru / olumsuz / herhangi)", "anyone / anybody", "anything", "anywhere"],
        ["no- (tek başına olumsuz)", "no one / nobody", "nothing", "nowhere"],
        ["every- (hepsi — TEKİL fiil!)", "everyone / everybody", "everything", "everywhere"]
      ]
    },
    examples: [
      { en: "Everyone in the room is listening carefully.", tr: "Odadaki herkes dikkatle dinliyor.", why: "'Everyone' anlam olarak çoğul gibi görünse de her zaman tekil fiil ('is') alır." },
      { en: "I didn't tell anyone about our plan.", tr: "Planımız hakkında kimseye bir şey söylemedim.", why: "Cümlede zaten 'didn't' olumsuzluğu olduğu için 'no one' değil 'anyone' kullanılır." },
      { en: "Let's go somewhere quiet to talk.", tr: "Konuşmak için sessiz bir yere gidelim.", why: "Sıfat ('quiet') belgisiz zamirden ('somewhere') sonra gelir." },
      { en: "Would you like something to drink?", tr: "İçecek bir şey ister misin?", why: "Soru cümlesi olsa bile kibar teklif ve ikramlarda 'anything' yerine 'something' kullanılır." }
    ],
    mistakes: [
      { wrong: "Everybody are happy today.", right: "Everybody is happy today.", why: "'Everybody / everyone / everything' daima tekil fiil alır." },
      { wrong: "I don't know nothing about it.", right: "I don't know anything about it. / I know nothing about it.", why: "İngilizcede çift olumsuzluk yasaktır." },
      { wrong: "I want to buy new something.", right: "I want to buy something new.", why: "Sıfatlar belgisiz zamirlerin arkasından gelir." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"Nobody ____ the answer to that riddle.\" boşluğuna hangisi uygundur?",
        options: ["a) know", "b) knows", "c) don't know", "d) aren't knowing"],
        answer: 1,
        explanation: "'Nobody' tekil fiil alır ve kendi başına olumsuzdur → 'knows'."
      },
      {
        id: "2",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) I didn't see nobody outside.", "b) Did you find interesting anything?", "c) We looked everywhere, but we found nothing.", "d) Everyone have a ticket."],
        answer: 2,
        explanation: "Olumlu fiil ('found') + 'nothing' doğrudur; diğerlerinde çift olumsuz, yanlış sıfat sırası ve çoğul fiil hatası var."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"Would you like ____ sweet after dinner?\" (ikram/teklif) boşluğuna en doğal hangisi gelir?",
        options: ["a) something", "b) nothing", "c) anywhere", "d) no one"],
        answer: 0,
        explanation: "Kibar teklif sorularında 'something' kullanılır."
      },
      {
        id: "4",
        type: "open",
        q: "\"Ona yeni bir şey söyledim.\" (erkek) cümlesini İngilizce yaz ('something').",
        answer: "I told him something new.",
        explanation: "'tell + him + something + new' (sıfat zamirden sonra)."
      }
    ]
  },
  {
    id: 63,
    title: "One, Ones",
    videoTitle: "One, Ones Konu Anlatımı #63",
    videoId: "NmT9jDJWm5A",
    ready: true,
    logic: [
      "Aynı ismi arka arkaya iki kez söylemek İngilizcede kulağa hantal gelir ('This blue shirt is nice, but I prefer the red shirt'). Bunun yerine tekil sayılabilir ismi 'one', çoğul sayılabilir ismi 'ones' kelimesiyle değiştiririz: 'I prefer the red one.'",
      "En kritik sınır şudur: 'one / ones' YALNIZCA sayılabilir isimlerin yerine geçer! Sayılamayan isimler ('water, coffee, milk, bread, advice') için ASLA 'one' denmez — sıfat tek başına bırakılır veya isim tekrarlanır ('I don't like hot coffee; I prefer iced coffee', 'iced one' YANLIŞ!)."
    ],
    table: {
      headers: ["Durum", "Örnek", "Kural"],
      rows: [
        ["Tekil sayılabilir", "My phone is old. I need a new one.", "'a + sıfat + one'"],
        ["Çoğul sayılabilir", "These shoes are tight. Try the bigger ones.", "'the + sıfat + ones'"],
        ["Sayılamayan (YASAK)", "I want cold water, not warm water.", "'warm one' DENMEZ!"]
      ]
    },
    examples: [
      { en: "Which dress do you like? — The black one.", tr: "Hangi elbiseyi beğendin? — Siyah olanı.", why: "'Dress' tekil sayılabilir → 'the black one'." },
      { en: "I like sweet apples, not sour ones.", tr: "Tatlı elmaları severim, ekşi olanları değil.", why: "'Apples' çoğul sayılabilir → 'ones'." },
      { en: "Don't buy that cheap umbrella; get a stronger one.", tr: "O ucuz şemsiyeyi alma; daha sağlam bir tane al.", why: "Sıfat tek başına kalamaz; tekil sayılabilir 'umbrella' yerine 'one' konur." },
      { en: "Do you prefer fresh milk or powdered milk?", tr: "Taze süt mü yoksa süt tozu mu tercih edersin?", why: "'Milk' sayılamaz olduğu için 'powdered one' kullanılmaz." }
    ],
    mistakes: [
      { wrong: "I like those green shoes, not the reds ones.", right: "I like those green shoes, not the red ones.", why: "Sıfat ('red') çoğul eki almaz; çoğulluğu 'ones' taşır." },
      { wrong: "Do you want hot tea or cold one?", right: "Do you want hot tea or cold tea? / hot or cold?", why: "'Tea' sayılamayan bir isimdir; yerine 'one' kullanılamaz." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"These cups are dirty. Could you bring me clean ____?\" boşluğuna hangisi gelmelidir?",
        options: ["a) one", "b) ones", "c) a one", "d) it"],
        answer: 1,
        explanation: "'Cups' çoğul sayılabilir isimdir → 'ones'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"I lost my pen, so I bought a new ____.\" boşluğuna hangisi uygundur?",
        options: ["a) one", "b) ones", "c) some", "d) this"],
        answer: 0,
        explanation: "'Pen' tekil sayılabilir isimdir → 'a new one'."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümlede 'one' kullanımı YANLIŞTIR?",
        options: ["a) I prefer the smaller one.", "b) This car is faster than the old one.", "c) I like cold bread, not warm one.", "d) Which bag is yours? The blue one."],
        answer: 2,
        explanation: "'Bread' sayılamayan isim olduğu için yerine 'one' getirilemez."
      },
      {
        id: "4",
        type: "open",
        q: "\"Kırmızı olanı istiyorum.\" (tekil nesne) cümlesini İngilizce yaz.",
        answer: "I want the red one.",
        explanation: "'the + sıfat (red) + one'."
      }
    ]
  },
  {
    id: 64,
    title: "Dönüşlü Zamirler (Reflexive Pronouns)",
    videoTitle: "Reflexive Pronouns Konu Anlatımı #64",
    videoId: "s1y-_O5xonI",
    ready: true,
    logic: [
      "Bir cümlede eylemi YAPAN kişi (özne) ile eylemden ETKİLENEN kişi (nesne) AYNI kişi olduğunda nesne zamiri ('him') yerine dönüşlü zamir ('himself') kullanılır! 'He cut him' = başka bir adamı kesti; 'He cut himself' = kendini kesti.",
      "İki yaygın ek kullanımı vardır: (1) Vurgu ('I fixed it myself' = kendim tamir ettim, başkası değil), (2) 'by + dönüşlü zamir' = tek başına / yardım almadan ('She lives by herself' = yalnız yaşıyor). Karıştırma: İki kişi birbirine aynı işi yapıyorsa dönüşlü zamir değil 'each other' kullanılır ('They looked at themselves' = aynada kendilerine baktılar vs 'They looked at each other' = birbirlerine baktılar)."
    ],
    table: {
      headers: ["Özne", "Dönüşlü Zamir", "Örnek"],
      rows: [
        ["I / you (tekil)", "myself / yourself", "Be careful, don't hurt yourself."],
        ["he / she / it", "himself / herself / itself", "The cat cleaned itself."],
        ["we / you (çoğul) / they", "ourselves / yourselves / themselves", "Help yourselves! / They blamed themselves."],
        ["by + reflexive", "tek başına / yardımsız", "I traveled by myself."]
      ]
    },
    examples: [
      { en: "She taught herself how to play the guitar.", tr: "Gitar çalmayı kendi kendine öğrendi.", why: "Özne ve nesne aynı kişi olduğu için 'herself' kullanılır." },
      { en: "Did you paint the entire room by yourself?", tr: "Bütün odayı tek başına mı boyadın?", why: "'By yourself' = yardım almadan / yalnız." },
      { en: "They enjoyed themselves at the festival.", tr: "Festivalde çok eğlendiler.", why: "'Enjoy oneself' İngilizcede yaygın bir dönüşlü kalıptır." },
      { en: "Ali and Ece texted each other all day.", tr: "Ali ve Ece bütün gün birbirlerine mesaj attılar.", why: "Karşılıklı eylemde 'themselves' değil 'each other' kullanılır." }
    ],
    mistakes: [
      { wrong: "He looked at hisself in the mirror.", right: "He looked at himself in the mirror.", why: "'Hisself' ve 'theirselves' diye kelimeler yoktur; doğrusu 'himself / themselves'." },
      { wrong: "They love themselves. (birbirlerini demek için)", right: "They love each other.", why: "Karşılıklı sevgi 'each other' ile ifade edilir." },
      { wrong: "I feel myself tired today.", right: "I feel tired today.", why: "'Feel' (hissetmek) fiili dönüşlü zamir almaz." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"The children made this cake all by ____.\" boşluğuna hangisi uygundur?",
        options: ["a) theirselves", "b) themselves", "c) himself", "d) myself"],
        answer: 1,
        explanation: "'They' için doğru dönüşlü zamir 'themselves'dir ('theirselves' yoktur)."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"We looked at ____ and smiled.\" (birbirimize) boşluğuna hangisi gelir?",
        options: ["a) ourselves", "b) each other", "c) myself", "d) themselves"],
        answer: 1,
        explanation: "Karşılıklı eylem → 'each other'."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) He cut hisself while chopping onions.", "b) Did you enjoy yourself at the concert?", "c) I feel myself happy today.", "d) She lives by her."],
        answer: 1,
        explanation: "'Enjoy yourself' doğru ve doğal dönüşlü kalıptır."
      },
      {
        id: "4",
        type: "open",
        q: "\"Bunu kendim yaptım.\" cümlesini 'myself' ile İngilizce yaz.",
        answer: "I made this myself. / I did this myself. / I made it myself. / I did it myself.",
        explanation: "Vurgu için sonda 'myself' kullanılır."
      }
    ]
  },
  {
    id: 65,
    title: "\"THE\" Kullanımı",
    videoTitle: "\"THE\" Kullanımı Konu Anlatımı #65",
    videoId: "sGuKH1QlFqc",
    ready: true,
    logic: [
      "Konu #5'te 'the' artikelinin temel mantığını ('konuşan ve dinleyenin ortak bildiği şey') görmüştük. Daha ileri metinlerde 'the' kullanımını ezberlemek yerine üç net kategoriye ayırın: (1) Coğrafyada akarsu, deniz, okyanus, dağ SIRADAĞLARI, çöl ve çoğul/cumhuriyet/birleşik ülkeler 'the' alır ('the Nile, the Black Sea, the Alps, the USA, the Netherlands'). (2) Müzik aletleri ('play the piano'), eşsiz şeyler ('the moon, the internet'), superlative ve tüm bir sınıfı anlatan 'the + sıfat' ('the rich, the elderly') 'the' ister.",
      "Sıfır artikel (NO 'the') alanlar ise en çok hata yapılan yerlerdir: genel çoğul/sayılamayan isimler, sporlar ('play football'), öğünler ('have breakfast'), diller ('speak Turkish'), tekil dağ/göl/şehir/çoğu ülke ('Mount Everest, Lake Van, Turkey'). En şık ayrım kurumlardadır: 'go to school / hospital / bed / prison' = asli AMACI için gitmek (okumaya, tedaviye, uyumaya), 'go to THE school / hospital' = sadece ziyaretçi olarak o binaya gitmek!"
    ],
    table: {
      headers: ["THE Kullanılır", "THE Kullanılmaz (Sıfır Artikel)"],
      rows: [
        ["Okyanus, deniz, nehir, sıradağ: the Pacific, the Alps", "Tekil dağ, göl, ada: Mount Fuji, Lake Van"],
        ["Çoğul / birleşik ülke: the UK, the USA, the Philippines", "Tekil ülke & şehir: Turkey, Japan, Paris"],
        ["Müzik aleti: play the guitar / the violin", "Spor & oyun: play tennis / chess"],
        ["Tüm grup: the rich, the young, the blind", "Genel kavram, dil, öğün: life, English, lunch"]
      ]
    },
    examples: [
      { en: "She plays the violin beautifully, and he plays football.", tr: "O harika keman çalar ve erkek arkadaşı futbol oynar.", why: "Müzik aleti 'the' alır ('the violin'); spor 'the' almaz ('football')." },
      { en: "We sailed across the Mediterranean Sea to the Netherlands.", tr: "Akdeniz'i geçip Hollanda'ya gittik.", why: "Denizler ve çoğul/özel yapılı ülkeler 'the' alır." },
      { en: "After the accident, Tom went to hospital; his friends went to the hospital to visit him.", tr: "Kazadan sonra Tom hastaneye (tedaviye) gitti; arkadaşları onu ziyaret etmek için hastaneye gitti.", why: "Asli amaç ('to hospital') artikelsiz, ziyaret/bina vurgusu ('to the hospital') 'the' ile kurulur." },
      { en: "The rich should help the poor.", tr: "Zenginler fakirlere yardım etmeli.", why: "'the + sıfat' o özelliğe sahip insanların tamamını (çoğul!) ifade eder." }
    ],
    mistakes: [
      { wrong: "I usually have the breakfast at 8.", right: "I usually have breakfast at 8.", why: "Genel öğün adlarının önünde 'the' kullanılmaz." },
      { wrong: "He likes playing the basketball.", right: "He likes playing basketball.", why: "Spor dalları artikelsiz kullanılır." },
      { wrong: "They climbed the Mount Everest.", right: "They climbed Mount Everest.", why: "Sıradağlar ('the Alps') 'the' alır ama tekil dağlar ('Mount Everest') almaz." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"My sister plays ____ piano, and I play ____ tennis.\" boşlukları hangisiyle dolar?",
        options: ["a) — / the", "b) the / —", "c) the / the", "d) — / —"],
        answer: 1,
        explanation: "Müzik aletleri 'the' alır, spor dalları almaz."
      },
      {
        id: "2",
        type: "mcq",
        q: "Hangi coğrafi ismin önünde 'the' KULLANILIR?",
        options: ["a) Mount Ağrı", "b) France", "c) Atlantic Ocean", "d) London"],
        answer: 2,
        explanation: "Okyanus, deniz ve nehir adları daima 'the' alır: 'the Atlantic Ocean'."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) We speak the Turkish at home.", "b) The young need good education.", "c) I love the lunch at school.", "d) They visited the Japan last year."],
        answer: 1,
        explanation: "'the + sıfat' ('the young') tüm grubu (gençleri) ifade eder; diller, genel öğünler ve çoğu ülke artikelsizdir."
      },
      {
        id: "4",
        type: "open",
        q: "\"Kahvaltıdan sonra işe giderim.\" cümlesini İngilizce yaz ('the' kullanma).",
        answer: "I go to work after breakfast. / After breakfast, I go to work.",
        explanation: "Hem 'work' (amaç/rutin) hem de 'breakfast' (öğün) artikelsizdir."
      }
    ]
  },
  {
    id: 66,
    title: "-ed ve -ing Sıfatları",
    videoTitle: "-ed & -ing Sıfatları #66",
    videoId: "ml6Q3KVxGnk",
    ready: true,
    logic: [
      "Aynı fiilden türeyen iki sıfatın ('bored / boring', 'tired / tiring', 'interested / interesting') mantığı son derece basittir: '-ing' eki duygunun KAYNAĞINI / SEBEBİNİ tarif eder ('Film sıkıcıdır' → 'The movie is boring'). '-ed' eki ise o duyguyu İÇERDE HİSSEDEN kişiyi tarif eder ('Ben sıkıldım' → 'I am bored').",
      "En komik ve yaygın İngilizce hata bu ikisini karıştırmaktır: 'I am boring' derseniz 'Sıkıldım' değil 'Ben sıkıcı bir insanım (insanları sıkıyorum)!' demiş olursunuz! Kısayol testi: Duyguyu veren/yayan şey mi ('-ing'), yoksa duyguyu yaşayan canlı mı ('-ed')? Bir insan da başka insanlara o duyguyu yaşatıyorsa '-ing' alabilir ('He is an interesting speaker' = ilginç bir konuşmacı)."
    ],
    table: {
      headers: ["-ing (Sebep / Kaynak)", "-ed (Hisseden Kişi)", "Örnek Çift"],
      rows: [
        ["boring (sıkıcı)", "bored (sıkılmış)", "The lesson is boring, so I am bored."],
        ["interesting (ilginç)", "interested (ilgili)", "I am interested in this interesting book."],
        ["tiring (yorucu)", "tired (yorgun)", "It was a tiring trip; we are tired."],
        ["exciting (heyecan verici)", "excited (heyecanlı)", "They are excited about the exciting news."],
        ["confusing (kafa karıştırıcı)", "confused (kafası karışmış)", "The map is confusing; I am confused."]
      ]
    },
    examples: [
      { en: "I am really tired after such a tiring day.", tr: "Bu kadar yorucu bir günden sonra gerçekten yorgunum.", why: "Gün yorgunluğun kaynağı ('tiring'); ben onu hisseden kişiyim ('tired')." },
      { en: "She was surprised by the surprising exam result.", tr: "Şaşırtıcı sınav sonucuna şaşırdı.", why: "Sonuç şaşkınlık yayar ('surprising'), kişi şaşırır ('surprised')." },
      { en: "Are you interested in modern architecture?", tr: "Modern mimariyle ilgili misin?", why: "'interested in' + isim/V-ing duyguyu hisseden kişiyi gösterir." },
      { en: "That teacher is so amusing; everyone loves his classes.", tr: "O öğretmen çok eğlenceli; herkes derslerini seviyor.", why: "İnsanlar da duygu kaynağı olduğunda '-ing' sıfatı alır." }
    ],
    mistakes: [
      { wrong: "I am very boring in this meeting.", right: "I am very bored in this meeting.", why: "Toplantıdan sıkıldıysan '-ed' ('bored') kullan; 'boring' sıkıcı insan demektir." },
      { wrong: "The instructions were really confused.", right: "The instructions were really confusing.", why: "Talimatlar duygu hissedemez; kafa karıştırıcı oldukları için '-ing' gerekir." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"The lecture was so ____ that half the class felt ____.\" boşlukları hangisiyle dolar?",
        options: ["a) bored / boring", "b) boring / bored", "c) boring / boring", "d) bored / bored"],
        answer: 1,
        explanation: "Ders kaynak ('boring'), sınıf hisseden ('bored')."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"He is really ____ in learning Japanese.\" boşluğuna hangisi uygundur?",
        options: ["a) interesting", "b) interested", "c) interest", "d) interests"],
        answer: 1,
        explanation: "İlgi duyan kişi olduğu için '-ed' sıfatı: 'interested in'."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) This roller coaster is terrified!", "b) I was terrifying during the storm.", "c) The horror movie was frightening.", "d) Climbing stairs is very tired."],
        answer: 2,
        explanation: "Film korku kaynağıdır → 'frightening'."
      },
      {
        id: "4",
        type: "open",
        q: "\"Bu kitap çok ilginç ama ben bugün yorgunum.\" cümlesini İngilizce yaz.",
        answer: "This book is very interesting, but I am tired today. / This book is very interesting, but I'm tired today.",
        explanation: "Kaynak ('interesting') vs hisseden kişi ('tired')."
      }
    ]
  },
  {
    id: 67,
    title: "As ve Like Farkı",
    videoTitle: "As & Like Farkı #67",
    videoId: "j6HYNY0HN9A",
    ready: true,
    mergedTips: ["As (60 sn)"],
    logic: [
      "Hem 'as' hem de 'like' Türkçeye 'gibi' diye çevrildiği için çok sık karıştırılır. Aralarındaki mantık tek cümlede çözülür: 'as' GERÇEK bir rolü, mesleği veya işlevi bildirir ('He works as a doctor' = kendisi gerçekten doktor). 'like' ise yalnızca BENZETME / kıyaslama yapar ('He talks like a doctor' = doktor değil ama doktor gibi konuşuyor).",
      "Dilbilgisi kuralı da aynı derecede nettir: 'like' bir edattır, arkasından İSİM/ZAMİR gelir ('like a child', 'like me'). 'as' ise bağlaçtır, arkasından ÖZNE + FİİL (tam cümle) gelir ('Do as I say', 'as you know'). Ayrıca 60 sn 'As' ipucunu hatırla: 'as' cümlede rol ('olarak'), zaman ('iken'), sebep ('çünkü') ve eşitlik ('as ... as') olmak üzere dört farklı şapka takar!"
    ],
    table: {
      headers: ["Kelime", "Anlamı / Rolü", "Arkasından Ne Gelir?", "Örnek"],
      rows: [
        ["as (rol)", "Gerçekten ... olarak", "a/an + meslek/işlev", "She works as a translator."],
        ["like (benzerlik)", "... gibi (ama o değil!)", "isim / zamir", "He swims like a fish."],
        ["as (bağlaç)", "gibi / olduğu gibi / iken / çünkü", "Özne + Fiil", "Do as I told you. / As you know..."],
        ["such as", "örneğin / ... gibi", "örnek listesi", "Fruits such as apples and pears."]
      ]
    },
    examples: [
      { en: "He worked as a waiter for two summers.", tr: "İki yaz garson olarak çalıştı.", why: "Gerçekten garsonluk görevini yaptığı için 'like' değil 'as' kullanılır." },
      { en: "Stop acting like a child!", tr: "Çocuk gibi davranmayı bırak!", why: "Kişi çocuk değil, sadece çocuk gibi benzetiliyor → 'like'." },
      { en: "Please use this box as a table for now.", tr: "Şimdilik bu kutuyu masa olarak kullan.", why: "Kutunun gerçek kullanım işlevi masa olduğu için 'as'." },
      { en: "As you know, the meeting starts at nine.", tr: "Bildiğiniz gibi toplantı dokuzda başlıyor.", why: "Arkasında özne + fiil ('you know') olduğu için 'like' değil 'as' gelir." }
    ],
    mistakes: [
      { wrong: "My brother works like a pilot.", right: "My brother works as a pilot.", why: "Meslek gerçekten icra ediliyorsa 'as' kullanılır ('like a pilot' = pilot gibi davranarak çalışıyor demek olur!)." },
      { wrong: "Like I said yesterday, we need more time.", right: "As I said yesterday, we need more time.", why: "Resmi ve standart İngilizcede cümle (özne + fiil) önünde 'as' kullanılır." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"She works ____ a nurse at the city hospital.\" boşluğuna hangisi gelmelidir?",
        options: ["a) like", "b) as", "c) same", "d) alike"],
        answer: 1,
        explanation: "Gerçek meslek/rol bildirirken 'as' kullanılır."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"It feels ____ summer today!\" boşluğuna hangisi uygundur?",
        options: ["a) as", "b) like", "c) alike", "d) such as"],
        answer: 1,
        explanation: "Kış/bahar ama yaz gibi hissettiriyor (benzetme + isim) → 'like'."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"____ I expected, the exam was quite challenging.\" boşluğuna en standart hangisi gelir?",
        options: ["a) Like", "b) As", "c) Alike", "d) For"],
        answer: 1,
        explanation: "Arkasında tam cümle ('I expected') var → 'As'."
      },
      {
        id: "4",
        type: "open",
        q: "\"O mühendis olarak çalışıyor.\" (kadın) cümlesini İngilizce yaz.",
        answer: "She works as an engineer.",
        explanation: "Gerçek meslek 'as' + tekil ünlü meslek 'an engineer'."
      }
    ]
  },
  {
    id: 68,
    title: "Make ve Do Farkı",
    videoTitle: "Make & Do Farkı Konu Anlatımı #68",
    videoId: "JRXN-LSyVxs",
    ready: true,
    logic: [
      "Türkçede hem 'kahve yapmak', hem 'hata yapmak', hem 'ödev yapmak', hem 'spor yapmak' için tek bir 'yapmak' fiilini kullanırız. İngilizce ise bu eylemleri iki mantıksal kutuya ayırır: 'make' YENİ BİR ŞEY ÜRETME, YARATMA, ORTAYA ÇIKARMA fikridir (fiziksel bir yemek/kahve, bir ses, bir karar, bir hata, bir plan, bir arkadaşlık). 'do' ise var olan bir GÖREVİ, İŞİ, SORUMLULUĞU veya GENEL AKTİVİTEYİ yerine getirmektir (ödev, bulaşık, alışveriş, iş, spor, iyilik).",
      "Kısa test: İşin sonunda masada veya hayatta daha önce olmayan SOMUT bir ürün/sonuç çıkıyorsa büyük ihtimalle 'make'tir ('make breakfast, make money, make a mistake, make a decision, make a noise'). Çıkmıyor, sadece bir görev tamamlanıyorsa 'do'dur ('do homework, do the dishes, do laundry, do exercise, do business, do your best, do a favor')."
    ],
    table: {
      headers: ["MAKE (Üret / Oluştur / Karar)", "DO (Görev / İş / Genel Aktivite)"],
      rows: [
        ["Yiyecek-içecek: make coffee / dinner / a cake", "Ev işi: do the dishes / the laundry / the ironing"],
        ["Karar & plan: make a decision / a plan / an excuse", "Okul & iş: do homework / a job / business / research"],
        ["İletişim & ses: make a phone call / a noise / a speech", "Genel eylem: do nothing / something / your best"],
        ["Sonuç: make a mistake / money / friends / progress", "Beden & iyilik: do exercise / yoga / someone a favor"]
      ]
    },
    examples: [
      { en: "Don't worry; everyone makes mistakes when learning.", tr: "Endişelenme; öğrenirken herkes hata yapar.", why: "Hata ortaya çıkarılan bir sonuçtur → 'make a mistake' ('do a mistake' denmez!)." },
      { en: "I have to do my homework before I watch TV.", tr: "TV izlemeden önce ödevimi yapmak zorundayım.", why: "Ödev tamamlanan bir görevdir → 'do homework'." },
      { en: "She made a difficult decision to move abroad.", tr: "Yurt dışına taşınmak gibi zor bir karar verdi.", why: "Karar üretmek/oluşturmak → 'make a decision'." },
      { en: "Could you do me a favor and lock the door?", tr: "Bana bir iyilik yapıp kapıyı kilitler misin?", why: "'İyilik yapmak' İngilizcede her zaman 'do someone a favor' kalıbıdır." }
    ],
    mistakes: [
      { wrong: "I did a big mistake on the exam.", right: "I made a big mistake on the exam.", why: "'Hata yapmak' her zaman 'make a mistake' olur." },
      { wrong: "He is making his homework right now.", right: "He is doing his homework right now.", why: "'Ödev yapmak' bir görevdir → 'do homework'." },
      { wrong: "We need to do a plan for the trip.", right: "We need to make a plan for the trip.", why: "Plan yeni oluşturulduğu için 'make a plan' kullanılır." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"You should ____ your best and stop worrying about ____ mistakes.\" boşlukları hangisiyle dolar?",
        options: ["a) make / doing", "b) do / making", "c) do / doing", "d) make / making"],
        answer: 1,
        explanation: "'do your best' (elinden geleni yapmak) ve 'make mistakes' (hata yapmak)."
      },
      {
        id: "2",
        type: "mcq",
        q: "Hangi eşleşme YANLIŞTIR?",
        options: ["a) make a phone call", "b) do the dishes", "c) make homework", "d) make friends"],
        answer: 2,
        explanation: "Doğrusu 'do homework'tür."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"Can you ____ me a favor?\" boşluğuna hangisi gelmelidir?",
        options: ["a) make", "b) do", "c) create", "d) build"],
        answer: 1,
        explanation: "Kalıp ifade: 'do someone a favor'."
      },
      {
        id: "4",
        type: "open",
        q: "\"Annem mutfakta kahve yapıyor.\" cümlesini İngilizce yaz ('make' kullan).",
        answer: "My mother is making coffee in the kitchen. / My mom is making coffee in the kitchen.",
        explanation: "Yiyecek/içecek hazırlama: 'is making coffee'."
      }
    ]
  },
  {
    id: 69,
    title: "Say, Tell, Speak, Talk Farkı",
    videoTitle: "Say, Tell, Speak, Talk Farkı #69",
    videoId: "zBOEJEEygo0",
    ready: true,
    logic: [
      "Dört konuşma fiilinin ayrımı kelimelerin 'söylenişine' değil, hemen arkasında KİŞİ OLUP OLMADIĞINA ve iletişim yönüne dayanır! 'say' SÖYLENEN SÖZLERE odaklanır: arkada kişi yoksa 'say something' ('He said hello'); kişi eklemek isterseniz mutlaka 'to' gerekir ('He said to me'). 'tell' ise DİNLEYEN KİŞİYİ zorunlu kılar: 'tell someone something' ('He told me the truth' — 'He told to me' YANLIŞ!).",
      "'speak' ve 'talk' sohbet/iletişim fiilleridir. 'speak' dillerde ('speak English'), resmi/tek yönlü ortamlarda ('speak to the manager') ve telefonda kullanılır. 'talk' ise daha günlük ve karşılıklı sohbeti anlatır ('talk to / with friends about the movie')."
    ],
    table: {
      headers: ["Fiil", "Dilbilgisi Kalıbı", "Örnek", "Klasik Tuzak"],
      rows: [
        ["say", "say + söz / say TO + kişi", "She said that she was tired.", "'say me' ASLA denmez!"],
        ["tell", "tell + kişi + söz (to YOK)", "She told me a funny story.", "'tell to me' ASLA denmez!"],
        ["speak", "dil / resmi konuşma", "Do you speak Spanish?", "'talk English' doğal değil"],
        ["talk", "karşılıklı günlük sohbet (to/with/about)", "We talked about music for hours.", ""]
      ]
    },
    examples: [
      { en: "He told me that the flight was delayed.", tr: "Bana uçuşun geciktiğini söyledi.", why: "Dinleyen kişi ('me') araya geldiği için 'said' değil 'told' kullanılır ('to' yoktur)." },
      { en: "What did she say to you?", tr: "Sana ne dedi?", why: "'Say' ile kişi belirtildiğinde araya 'to' girmek zorundadır." },
      { en: "Can I speak to the manager, please?", tr: "Müdürle görüşebilir miyim lütfen?", why: "Resmi/iş ortamında veya telefonda 'speak to' en doğal kalıptır." },
      { en: "Stop talking about work and enjoy dinner!", tr: "İş hakkında konuşmayı bırak ve yemeğin tadını çıkar!", why: "Günlük sohbet konusu için 'talk about' kullanılır." }
    ],
    mistakes: [
      { wrong: "She said me the answer.", right: "She told me the answer. / She said the answer to me.", why: "'Say' doğrudan kişi nesnesi alamaz; 'tell me' veya 'say to me'." },
      { wrong: "He told to us a secret.", right: "He told us a secret.", why: "'Tell' arkasından 'to' almaz." },
      { wrong: "Do you talk German?", right: "Do you speak German?", why: "Yabancı dil bilme/konuşma için daima 'speak' kullanılır." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"Ali ____ me a joke, and everyone laughed.\" boşluğuna hangisi gelmelidir?",
        options: ["a) said", "b) told", "c) spoke", "d) talked"],
        answer: 1,
        explanation: "'tell someone a joke / a story / the truth / a lie' kalıbı + arada 'to' yok."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"What did the teacher ____?\" boşluğuna hangisi uygundur?",
        options: ["a) tell", "b) say", "c) speak to", "d) tell to"],
        answer: 1,
        explanation: "Dinleyen kişi nesnesi olmadığı için 'say' kullanılır."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) She said me goodbye.", "b) He told to me the news.", "c) Can you speak Italian?", "d) They talked English quickly."],
        answer: 2,
        explanation: "Yabancı dil için 'speak Italian' doğrudur."
      },
      {
        id: "4",
        type: "open",
        q: "\"Bana gerçeği söyle.\" cümlesini İngilizce yaz.",
        answer: "Tell me the truth.",
        explanation: "'Tell + kişi (me) + the truth' ('to' yok)."
      }
    ]
  },
  {
    id: 70,
    title: "Too ve Enough",
    videoTitle: "Too & Enough Konu Anlatımı #70",
    videoId: "On9sN1MZeFg",
    ready: true,
    mergedTips: ["How to Use TOO (60 sn)"],
    logic: [
      "Türk öğrenciler 'çok' anlamında 'too' kelimesini 'very' ile aynı sanır. Oysa 'very' nötrdür ('This coffee is very hot' = çok sıcak, belki hoşuma gider), 'too' ise İSTENENDEN FAZLA / SORUN OLUŞTURAN aşırılık bildirir ('This coffee is too hot to drink' = içilemeyecek kadar aşırı sıcak!). 60 sn 'TOO' ipucunu da ekle: 'too' cümle sonunda gelirse 'de / da' anlamı katar ('I like tea too' / 'Me too!').",
      "Kelime sırası sınavların en klasik tuzağıdır: 'too' sıfat/zarftan ÖNCE gelir ('too expensive'), sayılabilir/sayılamayan isimlerden önce 'too many / too much' olur ('too many cars, too much sugar'). 'enough' (yeterli) ise TERS davranır: sıfat/zarftan SONRA gelir ('warm enough, fast enough'), İSİMDEN ÖNCE gelir ('enough money, enough chairs')."
    ],
    table: {
      headers: ["Kelime", "Konum", "Örnek", "Anlam"],
      rows: [
        ["too + sıfat/zarf", "Sıfat/zarftan ÖNCE", "It's too cold to swim.", "Aşırı (problem/olumsuz!)"],
        ["too many / too much", "İsimden ÖNCE", "too many people / too much noise", "Gereğinden fazla miktar"],
        ["sıfat/zarf + enough", "Sıfat/zarftan SONRA", "He isn't old enough to drive.", "Yeterli derece"],
        ["enough + isim", "İsimden ÖNCE", "We have enough time.", "Yeterli miktar"]
      ]
    },
    examples: [
      { en: "This suitcase is too heavy for me to lift.", tr: "Bu bavul kaldırmam için aşırı ağır.", why: "'too + sıfat + (for + kişi) + to V1' olumsuz sonuç taşır (kaldıramıyorum)." },
      { en: "Is the water warm enough for a swim?", tr: "Su yüzmek için yeterince ılık mı?", why: "'Enough' sıfattan ('warm') SONRA gelir." },
      { en: "We don't have enough chairs for all the guests.", tr: "Tüm misafirler için yeterli sandalyemiz yok.", why: "'Enough' isimden ('chairs') ÖNCE gelir." },
      { en: "There is too much traffic in the morning.", tr: "Sabahları gereğinden fazla trafik var.", why: "'Traffic' sayılamayan isimdir → 'too much traffic'." }
    ],
    mistakes: [
      { wrong: "You are too beautiful! (iltifat için)", right: "You are very / so beautiful!", why: "'Too' genellikle 'gereğinden fazla, sorun' anlamı taşır; iltifatta 'very / so' kullanılır." },
      { wrong: "He is enough tall to play basketball.", right: "He is tall enough to play basketball.", why: "'Enough' sıfattan önce değil SONRA gelir." },
      { wrong: "I don't have money enough.", right: "I don't have enough money.", why: "'Enough' isimden önce gelir." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"The room isn't ____ to study properly.\" boşluğuna hangisi doğrudur?",
        options: ["a) enough quiet", "b) quiet enough", "c) too quiet enough", "d) very enough quiet"],
        answer: 1,
        explanation: "'Enough' sıfattan ('quiet') SONRA gelir → 'quiet enough'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"We didn't have ____ to catch the train.\" boşluğuna hangisi uygundur?",
        options: ["a) time enough", "b) enough time", "c) too time", "d) many time"],
        answer: 1,
        explanation: "'Enough' isimden ('time') ÖNCE gelir → 'enough time'."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"She eats ____ sugar every day.\" boşluğuna hangisi gelmelidir?",
        options: ["a) too many", "b) too much", "c) enough too", "d) too"],
        answer: 1,
        explanation: "'Sugar' sayılamaz olduğu için 'too much' kullanılır."
      },
      {
        id: "4",
        type: "open",
        q: "\"Bu çay içmek için aşırı sıcak.\" cümlesini 'too ... to' ile İngilizce yaz.",
        answer: "This tea is too hot to drink.",
        explanation: "'too + sıfat (hot) + to + V1 (drink)'."
      }
    ]
  },
  {
    id: 71,
    title: "Question Tags",
    videoTitle: "Question Tags Konu Anlatımı #71",
    videoId: "jCpG2F81rSM",
    ready: true,
    logic: [
      "Türkçede onay almak için her cümlenin sonuna tek bir 'değil mi?' takarız. İngilizce ise cümle sonundaki bu kuyruğu (Question Tag) iki kurala göre kurar: (1) Ters kutup kuralı — ana cümle OLUMLUYSA kuyruk OLUMSUZ, ana cümle OLUMSUZSA kuyruk OLUMLU olur ('You are tired, aren't you?' / 'She didn't call, did she?'). (2) Aynı yardımcı fiili tekrar et — cümlede yardımcı fiil yoksa geniş/geçmiş zamana göre 'do / does / did' çağrılır ('He lives here, doesn't he?').",
      "Sınavların sevdiği 4 istisna: 'I am ...' → 'aren't I?' (amn't I diye bir şey yoktur!), 'Let's ...' → 'shall we?', Emir cümleleri → 'will you?', ve içinde 'never, rarely, seldom, hardly, nobody, nothing' gibi gizli olumsuz kelimeler geçen cümleler OLUMSUZ sayılır; bu yüzden kuyruk OLUMLU olur ('He never lies, does he?')."
    ],
    table: {
      headers: ["Ana Cümle", "Question Tag", "Kural"],
      rows: [
        ["You like coffee,", "don't you?", "Olumlu geniş → olumsuz do/does"],
        ["She isn't ready,", "is she?", "Olumsuz → olumlu"],
        ["I am right,", "aren't I?", "Özel istisna"],
        ["Let's go out,", "shall we?", "Öneri kuyruğu"],
        ["He never forgets,", "does he?", "never/rarely/hardly = olumsuz → olumlu tag"]
      ]
    },
    examples: [
      { en: "You've met my brother before, haven't you?", tr: "Erkek kardeşimle daha önce tanışmıştın, değil mi?", why: "Yardımcı fiil 'have' tekrar edilir ve olumlu → olumsuz ('haven't you?') yapılır." },
      { en: "She hardly ever watches TV, does she?", tr: "Neredeyse hiç TV izlemez, değil mi?", why: "'Hardly ever' cümleyi olumsuz yaptığı için kuyruk olumlu ('does she?') olur." },
      { en: "I'm late again, aren't I?", tr: "Yine geç kaldım, değil mi?", why: "'I am' olumlu cümlesinin tag biçimi 'aren't I?'dır." },
      { en: "Close the window, will you?", tr: "Pencereyi kapatır mısın, olur mu?", why: "Emir cümlesini yumuşatmak için 'will you?' eklenir." }
    ],
    mistakes: [
      { wrong: "He works in Ankara, isn't he?", right: "He works in Ankara, doesn't he?", why: "Ana cümlede 'is' değil eylem fiili ('works') var → 'doesn't he?'." },
      { wrong: "She never calls you, doesn't she?", right: "She never calls you, does she?", why: "'Never' zaten olumsuz anlam taşır; kuyruk olumlu olmalıdır." },
      { wrong: "I am your friend, amn't I?", right: "I am your friend, aren't I?", why: "İngilizcede 'amn't I' kullanılmaz; 'aren't I?' doğrudur." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"They haven't left yet, ____?\" boşluğuna hangisi gelmelidir?",
        options: ["a) haven't they", "b) have they", "c) did they", "d) do they"],
        answer: 1,
        explanation: "Olumsuz 'haven't' → olumlu kuyruk 'have they?'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"Let's have a coffee break, ____?\" boşluğuna hangisi doğrudur?",
        options: ["a) will we", "b) don't we", "c) shall we", "d) aren't we"],
        answer: 2,
        explanation: "'Let's' öneri cümlesinin özel tag biçimi 'shall we?'dir."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"He rarely eats fast food, ____?\" boşluğuna hangisi uygundur?",
        options: ["a) doesn't he", "b) does he", "c) isn't he", "d) is he"],
        answer: 1,
        explanation: "'Rarely' olumsuz zarftır → olumlu kuyruk 'does he?'."
      },
      {
        id: "4",
        type: "open",
        q: "\"Sen İstanbul'da yaşıyorsun, değil mi?\" cümlesini question tag ile İngilizce yaz.",
        answer: "You live in Istanbul, don't you? / You live in İstanbul, don't you?",
        explanation: "Olumlu geniş 'live' → 'don't you?'."
      }
    ]
  },
  {
    id: 72,
    title: "Gerunds & Infinitives",
    videoTitle: "Gerunds & Infinitives Konu Anlatımı #72",
    videoId: "fY9zGe94hK4",
    ready: true,
    logic: [
      "İngilizcede iki fiil art arda geldiğinde ikinci fiil çıplak kalamaz; ya isimleşmiş Gerund ('V-ing') ya da Infinitive ('to + V1') şeklini alır. Ezber yükünü azaltan büyük mantık şudur: 'V-ing' genelde deneyim, süreç, alışkanlık ve EDAT sonrası gelir ('enjoy, finish, avoid, mind, suggest, keep, give up' — ayrıca TÜM edatlardan sonra: 'good AT drawing, interested IN learning, BEFORE leaving'). 'to + V1' ise genelde gelecek, niyet, plan ve AMAÇ bildirir ('want, decide, hope, plan, promise, refuse, agree' — ayrıca sıfatlardan sonra: 'easy TO learn').",
      "Bazı fiiller ikisini de alır ama ANLAM DEĞİŞİR! En kritik iki çift: 'stop smoking' (sigarayı bırakmak — yapılan eylemi durdurmak) vs 'stop to smoke' (sigara içmek için durmak — amaç); 'remember locking the door' (kilitlediğini hatırlamak — geçmiş anı) vs 'remember to lock the door' (kilitlemeyi unutma/hatırla — gelecek görev)."
    ],
    table: {
      headers: ["Biçim", "Tipik Yer / Fiiller", "Örnek"],
      rows: [
        ["Gerund (V-ing)", "Özne konumunda; TÜM edatlardan sonra; enjoy, finish, avoid, mind, suggest, keep", "Swimming is fun. / Thank you for coming."],
        ["Infinitive (to + V1)", "Amaç ('-mek için'); sıfat sonrası; want, decide, hope, plan, promise, refuse", "I went out to buy bread. / She decided to stay."],
        ["stop V-ing vs stop to V1", "Bırakmak vs ...mek için durmak", "He stopped smoking. / He stopped to smoke."],
        ["remember V-ing vs to V1", "Geçmişi hatırlamak vs görevi unutmamak", "I remember meeting him. / Remember to call me!"]
      ]
    },
    examples: [
      { en: "She is really good at solving difficult puzzles.", tr: "Zor bulmacaları çözmekte gerçekten iyidir.", why: "'At' bir edattır; edatlardan sonra fiil mutlaka '-ing' ('solving') alır." },
      { en: "We decided to postpone the trip until May.", tr: "Geziyi mayısa kadar ertelemeye karar verdik.", why: "'Decide' geleceğe dönük bir karar fiilidir → 'to + V1'." },
      { en: "He avoided answering my question directly.", tr: "Soruma doğrudan cevap vermekten kaçındı.", why: "'Avoid' her zaman gerund ('V-ing') ister." },
      { en: "Please remember to lock the door when you leave.", tr: "Çıkarken lütfen kapıyı kilitlemeyi hatırla (unutma).", why: "Henüz yapılmamış gelecekteki bir görev → 'remember + to V1'." }
    ],
    mistakes: [
      { wrong: "I look forward to hear from you.", right: "I look forward to hearing from you.", why: "Buradaki 'to' bir edattır ('look forward to'); arkasından 'V-ing' gelir!" },
      { wrong: "She enjoys to listen to music.", right: "She enjoys listening to music.", why: "'Enjoy' fiili her zaman gerund ('listening') ister." },
      { wrong: "He wants going home early.", right: "He wants to go home early.", why: "'Want' fiili infinitive ('to go') ister." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"Thank you for ____ me with the project.\" boşluğuna hangisi gelmelidir?",
        options: ["a) help", "b) to help", "c) helping", "d) helped"],
        answer: 2,
        explanation: "'For' bir edattır; tüm edatlardan sonra V-ing ('helping') gelir."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"On the way home, he stopped ____ a bottle of water.\" (su almak için durdu) boşluğuna hangisi uygundur?",
        options: ["a) buying", "b) to buy", "c) buy", "d) bought"],
        answer: 1,
        explanation: "Bir amaç için durmak → 'stop + to V1 (to buy)'."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) I look forward to see you.", "b) She suggested going by train.", "c) He avoided to look at me.", "d) They finished to paint the wall."],
        answer: 1,
        explanation: "'Suggest, avoid, finish, look forward to' hepsi V-ing ister."
      },
      {
        id: "4",
        type: "open",
        q: "\"İngilizce öğrenmek kolay değil.\" cümlesini gerund özneyle ('Learning...') yaz.",
        answer: "Learning English is not easy. / Learning English isn't easy.",
        explanation: "Gerund özne ('Learning English') daima tekil fiil ('is/isn't') alır."
      }
    ]
  },
  {
    id: 73,
    title: "Would Rather & Prefer",
    videoTitle: "Would Rather & Prefer Konu Anlatımı #73",
    videoId: "8U7-V34odZc",
    ready: true,
    logic: [
      "Tercih belirtmenin üç temel kalıbı vardır; en çok puan kaybettiren nokta bağlaç ('to' mu 'than' mi?) ve fiil şeklidir! Genel tercihlerde 'prefer' kullanılır: 'prefer + isim/V-ing + TO + isim/V-ing' ('I prefer tea TO coffee', 'I prefer walking TO driving' — 'than' kullanılmaz!).",
      "Anlık/belirli bir tercihte ise 'would prefer' ve 'would rather' yarışır: 'would prefer + to V1 (+ rather than V1)', 'would rather + YALIN V1 + THAN + YALIN V1' ('I'd rather stay home than go out'). Bonus ileri yapı: Başka birinin bir şey yapmasını tercih ederken 'would rather + kişi + V2' kullanılır ('I'd rather you stayed home tonight' — burada V2 geçmiş değil kibar/varsayımsal tercihtir!)."
    ],
    table: {
      headers: ["Kalıp", "Bağlaç", "Örnek"],
      rows: [
        ["prefer + isim/V-ing", "TO", "I prefer reading to watching TV."],
        ["would prefer + to V1", "rather than (V1)", "I'd prefer to walk rather than take a taxi."],
        ["would rather + V1", "THAN (+ V1)", "She'd rather drink tea than coffee."],
        ["would rather + özne + V2", "—", "I'd rather you didn't tell anyone."]
      ]
    },
    examples: [
      { en: "Most people prefer working from home to commuting.", tr: "Çoğu insan işe gidip gelmektense evden çalışmayı tercih eder.", why: "'prefer + V-ing + to + V-ing' genel tercih şablonudur." },
      { en: "I'd rather stay in tonight than go to the concert.", tr: "Bu akşam konsere gitmektense evde kalmayı tercih ederim.", why: "'Would rather' arkasından 'to'suz yalın fiil ('stay') ve bağlaç olarak 'than' gelir." },
      { en: "He'd rather not talk about it right now.", tr: "Şu an bu konuda konuşmamayı tercih ediyor.", why: "Olumsuz 'would rather not + V1' şeklindedir." },
      { en: "I'd rather you came a little earlier tomorrow.", tr: "Yarın biraz daha erken gelmeni tercih ederim.", why: "İkinci özne ('you') devreye girdiğinde geçmiş hâl ('came') kullanılır (anlamı şimdiki/gelecektir)." }
    ],
    mistakes: [
      { wrong: "I prefer coffee than tea.", right: "I prefer coffee to tea.", why: "'Prefer' fiili 'than' ile değil 'to' ile eşleşir." },
      { wrong: "I'd rather to leave early.", right: "I'd rather leave early.", why: "'Would rather' arkasından 'to' gelmez, yalın fiil (V1) gelir." },
      { wrong: "I'd rather stay to go out.", right: "I'd rather stay than go out.", why: "'Would rather' kıyaslama bağlacı 'to' değil 'than'dir." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"I prefer cycling ____ driving in heavy traffic.\" boşluğuna hangisi gelmelidir?",
        options: ["a) than", "b) to", "c) from", "d) over than"],
        answer: 1,
        explanation: "'prefer + V-ing + to + V-ing'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"I'd rather ____ home than ____ out in the rain.\" boşlukları hangisiyle dolar?",
        options: ["a) to stay / to go", "b) stay / go", "c) staying / going", "d) stayed / went"],
        answer: 1,
        explanation: "'would rather + V1 + than + V1'."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"I'd rather you ____ smoke inside the house.\" boşluğuna hangisi en uygundur?",
        options: ["a) don't", "b) didn't", "c) not to", "d) won't"],
        answer: 1,
        explanation: "'would rather + başka özne + V2 / didn't V1' kalıbı."
      },
      {
        id: "4",
        type: "open",
        q: "\"Çayı kahveye tercih ederim.\" cümlesini 'prefer' ile İngilizce yaz.",
        answer: "I prefer tea to coffee.",
        explanation: "'prefer + tea + to + coffee' ('than' değil!)."
      }
    ]
  },
  {
    id: 74,
    title: "So, Too, Either, Neither, Also",
    videoTitle: "So, Too, Either, Neither Konu Anlatımı #74",
    videoId: "1EfzYG3j3v8",
    ready: true,
    mergedTips: ["Also (60 sn)", "How to Use TOO (60 sn)"],
    logic: [
      "Türkçede hem olumlu ('Ben de!') hem olumsuz ('Ben de değil!') katılmayı 'ben de' diyerek geçeriz. İngilizce ise OLUMLU ve OLUMSUZ cümleye katılmayı kesin olarak ayırır. Olumlu bir söze katılırken: 'too' (cümlenin SONUNDA: 'I like it too'), 'also' (60 sn ipucu: ana fiilden ÖNCE veya 'be'den SONRA: 'I also like it' / 'I am also tired') veya devrik kısa kalıp 'So + yardımcı fiil + özne' ('I love jazz. — So do I.').",
      "Olumsuz bir söze katılırken 'too' veya 'so' KULLANILMAZ! Yerine 'either' (olumsuz cümlenin SONUNDA: 'I don't like it either') veya devrik 'Neither + yardımcı fiil + özne' ('I can't swim. — Neither can I.') gelir. En klasik hata 'neither' ile olumsuz yardımcı fiili birleştirmektir ('Neither don't I' YANLIŞ — 'neither' zaten olumsuzdur!)."
    ],
    table: {
      headers: ["Cümle Tipi", "Cümle Sonu", "Devrik Kısa Cevap", "Örnek"],
      rows: [
        ["Olumlu (I love pizza.)", "I love it too. / Me too.", "So do I.", "Yardımcı fiil olumlu & aynı zaman!"],
        ["Olumlu (She is tired.)", "I am tired too. (I am also tired.)", "So am I.", "'also' fiilden önce / be'den sonra"],
        ["Olumsuz (I don't smoke.)", "I don't smoke either. / Me neither.", "Neither do I.", "'Neither' + OLUMLU yardımcı fiil"],
        ["Olumsuz (He can't drive.)", "I can't drive either.", "Neither can I.", "'Neither can't I' YASAK!"]
      ]
    },
    examples: [
      { en: "I went to Izmir last summer. — So did I!", tr: "Geçen yaz İzmir'e gittim. — Ben de!", why: "Olumlu geçmiş zaman ('went') → aynı yardımcı fiil ('did') ile 'So did I!'." },
      { en: "She hasn't seen that movie yet. — Neither have I.", tr: "O filmi henüz izlemedi. — Ben de izlemedim.", why: "Olumsuz Present Perfect → 'Neither + olumlu have + I'." },
      { en: "I don't drink coffee either.", tr: "Ben de kahve içmiyorum.", why: "Olumsuz cümlenin sonunda 'too' yerine 'either' kullanılır." },
      { en: "She speaks Spanish, and she also understands Italian.", tr: "İspanyolca konuşuyor ve İtalyanca da anlıyor.", why: "'Also' ana fiilden ('understands') hemen önce yerleşir." }
    ],
    mistakes: [
      { wrong: "I don't like tea. — Me too. / So do I.", right: "I don't like tea. — Me neither. / Neither do I. / I don't either.", why: "Olumsuz cümleye katılırken 'too / so' kullanılmaz." },
      { wrong: "He can't swim. — Neither can't I.", right: "He can't swim. — Neither can I.", why: "'Neither' zaten olumsuzdur; ardından olumlu yardımcı fiil ('can') gelir." },
      { wrong: "I also don't like it. / I don't like it too.", right: "I don't like it either.", why: "Olumsuz cümle sonunda 'too' yerine 'either' gerekir." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"I didn't sleep well last night. — ____.\" boşluğuna hangisi uygundur?",
        options: ["a) So did I", "b) Neither didn't I", "c) Neither did I", "d) I didn't too"],
        answer: 2,
        explanation: "Olumsuz geçmiş ('didn't') → 'Neither + olumlu did + I'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"She is very excited about the trip. — ____.\" boşluğuna hangisi gelir?",
        options: ["a) So am I", "b) Neither am I", "c) So do I", "d) I am either"],
        answer: 0,
        explanation: "Olumlu 'is' (be) cümlesine devrik katılma: 'So am I'."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) I can't play chess too.", "b) He doesn't eat meat either.", "c) Neither don't we know him.", "d) So have I finished yet."],
        answer: 1,
        explanation: "Olumsuz cümlenin sonunda 'either' doğru kullanımdır."
      },
      {
        id: "4",
        type: "open",
        q: "\"Ben de İngilizce çalışıyorum.\" cümlesini 'So ... I' veya 'too' ile yaz.",
        answer: "So am I. / I am studying English too. / I'm studying English too.",
        explanation: "'So am I.' (kısa devrik katılma) veya 'I am studying English too.'"
      }
    ]
  },
  {
    id: 75,
    title: "Would, Used to, Get used to, Be used to",
    videoTitle: "Would, Used to, Get used to, Be used to Konu Anlatımı #75",
    videoId: "jb6SnHgivRU",
    ready: true,
    mergedTips: ["How to Use WOULD? (60 sn)"],
    logic: [
      "Görünüşte kardeş gibi duran bu dört yapı aslında tamamen farklı anlamlar ve farklı fiil şekilleri ister! İlk ikisi GEÇMİŞTEKİ bitmiş alışkanlıkları anlatır: (1) 'used to + V1' = eskiden öyleydi ama artık DEĞİL (hem eylem hem DURUM fiilleriyle çalışır: 'I used to live in Bursa', olumsuz 'didn't use to'). (2) 'would + V1' (60 sn 'WOULD' ipucu) = yalnızca geçmişte TEKRARLANAN EYLEMLERİ nostaljik olarak anlatır; DURUM fiilleriyle ASLA kullanılmaz ('When I was a kid, we would play outside' DOĞRU; 'I would live in Bursa' YANLIŞ!).",
      "Son ikisinin ise geçmiş alışkanlıkla hiç ilgisi yoktur; ALIŞMA kavramıdır ve buradaki 'to' bir EDAT olduğu için arkasından İSİM veya V-ing gelir! (3) 'be used to + isim/V-ing' = şu an ALIŞIK olmak ('I am used to waking up early'). (4) 'get used to + isim/V-ing' = zamanla ALIŞMA sürecinde olmak ('I am getting used to the cold weather')."
    ],
    table: {
      headers: ["Yapı", "Anlamı", "Arkasından Ne Gelir?", "Örnek"],
      rows: [
        ["used to", "Eskiden yapardı/öyleydi (artık yok)", "V1 (durum & eylem)", "I used to have long hair."],
        ["would", "Geçmişte tekrarlayan nostaljik eylem", "V1 (SADECE eylem!)", "Every summer we would swim."],
        ["be used to", "...-e alışık olmak (durum)", "isim / V-ing!", "She is used to driving in snow."],
        ["get used to", "...-e alışmak (süreç)", "isim / V-ing!", "You will get used to living here."]
      ]
    },
    examples: [
      { en: "I used to live in Ankara, but now I live in Izmir.", tr: "Eskiden Ankara'da yaşardım ama şimdi İzmir'de yaşıyorum.", why: "Geçmişteki durum ('live') artık geçerli değil → 'used to + V1' ('would live' denmez)." },
      { en: "When we visited Grandma, she would bake fresh bread every morning.", tr: "Büyükannemi ziyaret ettiğimizde her sabah taze ekmek pişirirdi.", why: "Geçmişte tekrarlanan somut bir eylem → 'would + V1' çok doğal." },
      { en: "It's hard at first, but you'll soon get used to waking up at 6 a.m.", tr: "İlk başta zor ama yakında saat 6'da uyanmaya alışacaksın.", why: "'Get used to' içindeki 'to' edattır → 'waking up' (V-ing!)." },
      { en: "He is a chef, so he is used to working late hours.", tr: "O bir şef, bu yüzden geç saatlere kadar çalışmaya alışık.", why: "Mevcut alışkanlık hâli: 'be used to + V-ing'." }
    ],
    mistakes: [
      { wrong: "I am used to wake up early.", right: "I am used to waking up early.", why: "'be used to / get used to' yapısında 'to' bir edattır; arkasından V-ing gelir." },
      { wrong: "I would be very shy as a child.", right: "I used to be very shy as a child.", why: "'Be' bir durum fiilidir; geçmiş alışkanlıkta 'would' kullanılamaz, 'used to' gerekir." },
      { wrong: "He didn't used to like broccoli.", right: "He didn't use to like broccoli.", why: "'Didn't' varken '-d' eki düşer: 'didn't use to'." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"I'm not used to ____ on the left side of the road yet.\" boşluğuna hangisi gelmelidir?",
        options: ["a) drive", "b) to drive", "c) driving", "d) drove"],
        answer: 2,
        explanation: "'be used to + V-ing' kuralına göre 'driving' kullanılır."
      },
      {
        id: "2",
        type: "mcq",
        q: "Hangi cümlede 'would' KULLANILAMAZ?",
        options: ["a) We would play football after school every day.", "b) My dad would read us a story before bed.", "c) I would have a small red bike when I was seven.", "d) On Sundays we would visit our cousins."],
        answer: 2,
        explanation: "'have' (sahiplik) bir durum fiilidir; 'used to have' denmeli, 'would have' değil."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"Did you ____ play the piano when you were younger?\" boşluğuna hangisi uygundur?",
        options: ["a) used to", "b) use to", "c) using to", "d) would"],
        answer: 1,
        explanation: "'Did' yardımcı fiili varken '-d' düşer: 'Did you use to...?'."
      },
      {
        id: "4",
        type: "open",
        q: "\"Soğuk havaya alışıyorum.\" cümlesini 'get used to' ile İngilizce yaz.",
        answer: "I am getting used to the cold weather. / I'm getting used to the cold weather. / I am getting used to cold weather. / I'm getting used to cold weather.",
        explanation: "Alışma süreci: 'I am getting used to (the) cold weather.'"
      }
    ]
  },
  {
    id: 76,
    title: "If Clause Type 1",
    videoTitle: "If Clause Type 1 Konu Anlatımı #76",
    videoId: "m1gcaMUrSFg",
    ready: true,
    logic: [
      "'If Clause Type 1' gelecekte GERÇEKLEŞME İHTİMALİ olan gerçek koşulları anlatır ('Yağmur yağarsa evde kalacağız'). İngilizcenin en sabit zaman kuralı burada da geçerlidir: koşul cümlesi ('if' tarafı) gelecek zamanı anlatsa bile ASLA 'will' almaz — daima Simple Present kullanılır! Sonuç cümlesinde ise 'will' (veya 'can, may, might, should, emir cümlesi') yer alır.",
      "İki kullanışlı kuzenini de bil: (1) Type 0 — her zaman geçerli bilimsel doğrular/kurallar için iki taraf da geniş zaman olur ('If you heat ice, it melts'). (2) 'unless' = 'if ... not' ('-mezse / -madıkça'): 'Unless you hurry, we'll miss the bus' (= 'If you don't hurry...'). 'Unless' zaten olumsuz olduğu için arkasındaki fiil olumlu kalır!"
    ],
    table: {
      headers: ["Tür", "If Yan Cümlesi", "Ana (Sonuç) Cümlesi", "Örnek"],
      rows: [
        ["Type 0 (genel gerçek)", "If + Simple Present", "Simple Present", "If it rains, the grass gets wet."],
        ["Type 1 (gerçek olasılık)", "If + Simple Present", "will / can / may / emir + V1", "If she studies, she will pass."],
        ["unless (= if not)", "Unless + olumlu Present", "will / won't / can + V1", "You'll fail unless you study."]
      ]
    },
    examples: [
      { en: "If you leave now, you will catch the 6 o'clock train.", tr: "Şimdi çıkarsan saat 6 trenine yetişeceksin.", why: "Koşul ('if') cümlesi Simple Present ('leave'), sonuç 'will catch'." },
      { en: "Call me if you need any help.", tr: "Yardıma ihtiyacın olursa beni ara.", why: "Sonuç tarafında 'will' yerine emir cümlesi ('Call me') de kullanılabilir." },
      { en: "Unless it stops raining, we can't play football.", tr: "Yağmur durmadıkça futbol oynayamayız.", why: "'Unless' = 'if it doesn't stop'; olumlu fiille ('stops') kurulur." },
      { en: "If you mix red and blue, you get purple.", tr: "Kırmızı ve maviyi karıştırırsan mor elde edersin.", why: "Her zaman doğru doğa kuralı → Type 0 (iki taraf da geniş zaman)." }
    ],
    mistakes: [
      { wrong: "If it will rain tomorrow, we will stay home.", right: "If it rains tomorrow, we will stay home.", why: "'If' yan cümlesinde gelecek anlamında 'will' kullanılmaz." },
      { wrong: "Unless you don't work hard, you won't succeed.", right: "Unless you work hard, you won't succeed.", why: "'Unless' zaten olumsuzdur; arkasına ikinci bir 'don't' gelmez." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"If he ____ early, we ____ dinner together.\" boşlukları hangisiyle dolar?",
        options: ["a) will arrive / will have", "b) arrives / will have", "c) arrives / have will", "d) arrived / will have"],
        answer: 1,
        explanation: "'If' tarafı Simple Present ('arrives'), sonuç tarafı 'will have'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"____ you hurry, you will miss the flight.\" boşluğuna hangisi uygundur?",
        options: ["a) If", "b) Unless", "c) When", "d) Because"],
        answer: 1,
        explanation: "'Acele etmezsen' = 'Unless you hurry' ('If you don't hurry')."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) If I will see Ali, I'll tell him.", "b) Unless she doesn't call, I'll leave.", "c) If you press this button, the screen turns on.", "d) If they invites us, we will go."],
        answer: 2,
        explanation: "Genel/teknik gerçek → Type 0 (iki taraf da Simple Present)."
      },
      {
        id: "4",
        type: "open",
        q: "\"Yağmur yağarsa evde kalacağız.\" cümlesini İngilizce yaz.",
        answer: "If it rains, we will stay home. / If it rains, we'll stay home. / If it rains, we will stay at home. / We will stay home if it rains. / We'll stay home if it rains.",
        explanation: "'If it rains' (Simple Present) + 'we will / 'll stay (at) home'."
      }
    ]
  },
  {
    id: 77,
    title: "If Clause Type 2",
    videoTitle: "If Clause Type 2 Konu Anlatımı #77",
    videoId: "KM7y9u9tFE8",
    ready: true,
    logic: [
      "İngilizce hayal dünyasına girdiğinde zamanı BİR ADIM GERİYE çeker! 'If Clause Type 2' geçmiş zamanla HİÇ ilgili değildir; ŞU ANKI gerçeğin tersi olan hayali bir durumu veya uzak/düşük bir ihtimali anlatır ('Zengin olsaydım dünya turuna çıkardım' = şu an zengin değilim). Formül: 'If + Simple Past (V2), would / could / might + V1'.",
      "Buradaki 'V2' geçmişi değil, 'gerçeklikten uzaklığı' işaretler. Klasik tavsiye kalıbında ('Yerinde olsaydım...') bütün öznelerde 'was' yerine 'were' tercih edilir: 'If I were you, I would accept that job.' ('If I was you' günlük konuşmada duyulsa da resmi/sınav İngilizcesinde 'were' standarttır)."
    ],
    table: {
      headers: ["Parça", "Yapı", "Örnek", "Not"],
      rows: [
        ["If yan cümlesi", "If + V2 (be → were)", "If I had more free time,", "Şimdiye ait hayal (geçmiş DEĞİL)"],
        ["Ana cümle", "would / could / might + V1", "I would learn to play the cello.", "'If' tarafına 'would' koyma!"],
        ["Tavsiye kalıbı", "If I were you, I'd + V1", "If I were you, I'd apologize.", "Tüm öznelerde 'were' standart"]
      ]
    },
    examples: [
      { en: "If I spoke Spanish, I would apply for that job.", tr: "İspanyolca konuşuyor olsaydım o işe başvururdum.", why: "Gerçekte şu an İspanyolca bilmiyorum → 'If + V2 (spoke), would + V1 (apply)'." },
      { en: "If I were you, I wouldn't buy that old car.", tr: "Yerinde olsaydım o eski arabayı almazdım.", why: "Tavsiye kalıbında 'were' kullanılır; olumsuz sonuç 'wouldn't + V1'." },
      { en: "If we lived closer to the beach, we could swim every day.", tr: "Plaja daha yakın yaşasaydık her gün yüzebilirdik.", why: "Hayali yetenek/olasılık için sonuçta 'would' yerine 'could' da kullanılabilir." },
      { en: "What would you do if you found a wallet on the street?", tr: "Sokakta bir cüzdan bulsan ne yapardın?", why: "Varsayımsal soru: 'would + özne + V1' + 'if + V2'." }
    ],
    mistakes: [
      { wrong: "If I would have money, I would buy a house.", right: "If I had money, I would buy a house.", why: "'If' yan cümlesinde 'would' kullanılmaz; 'V2' ('had') gelir." },
      { wrong: "If she knew the answer, she will tell us.", right: "If she knew the answer, she would tell us.", why: "Type 2 uyumunda 'V2' ile 'will' değil 'would' eşleşir." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"If I ____ you, I ____ more carefully.\" boşlukları hangisiyle dolar?",
        options: ["a) am / would drive", "b) were / would drive", "c) would be / drove", "d) were / will drive"],
        answer: 1,
        explanation: "Type 2 standart tavsiye kalıbı: 'If I were you, I would + V1'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"If he ____ taller, he could reach the top shelf.\" boşluğuna hangisi uygundur?",
        options: ["a) is", "b) were", "c) will be", "d) would be"],
        answer: 1,
        explanation: "Şu anki gerçeğin tersi (Type 2) → 'were' ('was' değil, standart biçim)."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) If I would know his number, I would call him.", "b) If I knew his number, I would call him.", "c) If I knew his number, I will call him.", "d) If I know his number, I would call him."],
        answer: 1,
        explanation: "Type 2: 'If + V2 (knew), would + V1 (call)'."
      },
      {
        id: "4",
        type: "open",
        q: "\"Yerinde olsaydım erken uyurdum.\" cümlesini İngilizce yaz.",
        answer: "If I were you, I would sleep early. / If I were you, I'd sleep early. / If I were you, I would go to bed early. / If I were you, I'd go to bed early.",
        explanation: "'If I were you, I would / 'd go to bed / sleep early.'"
      }
    ]
  },
  {
    id: 78,
    title: "If Clause Type 3 & Mixed Conditional",
    videoTitle: "If Clause Type 3 & Mixed Conditional Konu Anlatımı #78",
    videoId: "wI9YF9Wslo8",
    ready: true,
    logic: [
      "Type 2 şimdiki zamanın hayali iken, 'If Clause Type 3' ARTIK DEĞİŞTİRİLEMEYEN geçmişteki pişmanlıkları ve keşke'leri anlatır ('Daha çok çalışsaydım sınavı geçerdim' — ama geçmişte çalışmadım ve kaldım). 'Bir adım geri' kuralı burada geçmişi bir daha geri çeker: Past Perfect ('had + V3') + 'would / could / might have + V3'.",
      "'Mixed Conditional' ise en gerçekçi günlük konuşma karışımıdır: sebep GEÇMİŞTE olmuştur ('if + had V3'), ama sonucu BUGÜN hâlâ devam ediyordur ('would + V1 + now/today')! Örnek: 'If I had taken that job last year (geçmiş karar), I would be living in London now (şimdiki sonuç).' İki zamanı birbirinden ayırmak için 'yesterday' ile 'now/today' ipuçlarına dikkat et."
    ],
    table: {
      headers: ["Tür", "If Yan Cümlesi", "Ana Cümle", "Zaman Yönü"],
      rows: [
        ["Type 3", "If + had + V3", "would/could/might + have + V3", "Geçmiş neden → Geçmiş sonuç"],
        ["Mixed Conditional", "If + had + V3", "would/could/might + V1 (be V-ing)", "Geçmiş neden → ŞİMDİKİ sonuç (now/today)"]
      ]
    },
    examples: [
      { en: "If we had left ten minutes earlier, we wouldn't have missed the bus.", tr: "On dakika erken çıksaydık otobüsü kaçırmazdık.", why: "Geçmişteki bitmiş pişmanlık: 'If + had left, wouldn't have missed'." },
      { en: "If she hadn't studied medicine, she wouldn't be a doctor today.", tr: "Tıp okumasaydı bugün doktor olmazdı.", why: "Geçmiş sebep ('hadn't studied') + şimdiki sonuç ('wouldn't be ... today') = Mixed!" },
      { en: "I could have helped you if you had told me about the problem.", tr: "Sorunu bana söyleseydin sana yardım edebilirdim.", why: "Kaçmış geçmiş fırsat/imkân → 'could have + V3'." },
      { en: "If I had slept better last night, I wouldn't feel so tired now.", tr: "Dün gece daha iyi uyusaydım şu an bu kadar yorgun hissetmezdim.", why: "'Last night' (geçmiş) + 'now' (şimdi) → Mixed Conditional." }
    ],
    mistakes: [
      { wrong: "If I would have known, I would have come.", right: "If I had known, I would have come.", why: "'If' yan cümlesinde 'would have' asla kullanılmaz; 'had + V3' gelir." },
      { wrong: "If she had taken the map, we wouldn't lost now.", right: "If she had taken the map, we wouldn't be lost now.", why: "'Now' şimdiki sonucu işaret ettiği için ana cümle 'wouldn't be' (Mixed) olmalıdır." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"If they ____ harder, they ____ the match yesterday.\" boşlukları hangisiyle dolar?",
        options: ["a) had trained / would have won", "b) trained / would have won", "c) would have trained / won", "d) had trained / will win"],
        answer: 0,
        explanation: "Type 3 (geçmiş pişmanlık): 'If + had V3, would have + V3'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"If I had accepted that offer in 2022, I ____ in Paris now.\" boşluğuna hangisi uygundur?",
        options: ["a) would have lived", "b) would live", "c) will live", "d) lived"],
        answer: 1,
        explanation: "'now' şimdiki sonucu gösterdiği için Mixed Conditional: 'would live' (veya 'would be living')."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) If I would have seen him, I'd have waved.", "b) If she hadn't called me, I would have forgotten.", "c) If we had left earlier, we would catch it yesterday.", "d) If he had known, he will tell us."],
        answer: 1,
        explanation: "'If + hadn't called (had V3), would have forgotten (would have V3)'."
      },
      {
        id: "4",
        type: "open",
        q: "\"Daha dikkatli olsaydın bardağı kırmazdın.\" cümlesini Type 3 ile İngilizce yaz.",
        answer: "If you had been more careful, you wouldn't have broken the glass. / If you had been more careful, you would not have broken the glass. / You wouldn't have broken the glass if you had been more careful.",
        explanation: "'If you had been more careful, you wouldn't have broken the glass.'"
      }
    ]
  },
  {
    id: 79,
    title: "Wish Clause",
    videoTitle: "Wish Clause Konu Anlatımı #79",
    videoId: "p41Ns9MbsVs",
    ready: true,
    logic: [
      "'I wish ...' ('Keşke ...') ve daha duygusal eş anlamlısı 'If only ...' tam olarak If Clause'daki 'bir adım geri' zaman mantığını izler! (1) ŞİMDİKİ zamana dair gerçek olmayan dilek → Simple Past ('V2 / were'): 'I wish I spoke French' (Keşke şu an Fransızca bilseydim!). (2) GEÇMİŞE dair pişmanlık → Past Perfect ('had V3'): 'I wish I hadn't said that' (Keşke onu söylemeseydim!).",
      "Üçüncü kullanım ise ŞİKÂYET veya DEĞİŞİM İSTEĞİDİR: 'wish + would + V1' ('I wish it would stop raining!' = Keşke yağmur artık dursa!). Kritik yasak: kendiniz için 'I wish I would...' DENMEZ (çünkü insan kendi davranışını değiştirebilir); bu yapı sadece başkaları, hava veya durumlar için kullanılır!"
    ],
    table: {
      headers: ["Dilek Türü", "Kalıp", "Örnek"],
      rows: [
        ["Şimdi (gerçeğin tersi)", "wish + özne + V2 / were", "I wish I had more time. / I wish I were taller."],
        ["Geçmiş (pişmanlık)", "wish + özne + had + V3", "She wishes she had studied medicine."],
        ["Şikâyet / değişim isteği", "wish + (başka özne) + would + V1", "I wish he would stop interrupting me!"]
      ]
    },
    examples: [
      { en: "I wish I lived closer to the sea.", tr: "Keşke denize daha yakın yaşasaydım.", why: "Şu anki gerçeğin tersini dilerken 'wish + V2 (lived)' kullanılır." },
      { en: "I wish I hadn't eaten so much cake last night.", tr: "Keşke dün gece bu kadar çok pasta yemeseydim.", why: "Geçmişteki pişmanlık → 'wish + had + V3 (hadn't eaten)'." },
      { en: "I wish the neighbors would turn down their music.", tr: "Keşke komşular müziklerinin sesini kıssa.", why: "Başkasının rahatsız edici davranışının değişmesi isteği → 'wish + would'." },
      { en: "If only I knew the answer!", tr: "Ah keşke cevabı bilseydim!", why: "'If only' yapı olarak 'I wish' ile birebir aynıdır ama duygu yoğunluğu daha yüksektir." }
    ],
    mistakes: [
      { wrong: "I wish I know his phone number.", right: "I wish I knew his phone number.", why: "Şimdiki dileklerde geniş zaman ('know') değil 'V2' ('knew') kullanılır." },
      { wrong: "I wish I didn't miss the train yesterday.", right: "I wish I hadn't missed the train yesterday.", why: "Geçmiş pişmanlıkta Simple Past değil Past Perfect ('hadn't missed') gerekir." },
      { wrong: "I wish I would be richer.", right: "I wish I were richer.", why: "Kendimizle ilgili şimdiki durum dileğinde 'would' değil 'V2 / were' kullanılır." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"I wish I ____ how to play the violin right now.\" boşluğuna hangisi gelmelidir?",
        options: ["a) know", "b) knew", "c) had known", "d) will know"],
        answer: 1,
        explanation: "'right now' (şimdiki dilek) → 'wish + V2 (knew)'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"She wishes she ____ that job offer last year.\" boşluğuna hangisi uygundur?",
        options: ["a) accepted", "b) accepts", "c) had accepted", "d) would accept"],
        answer: 2,
        explanation: "'last year' (geçmiş pişmanlık) → 'had accepted'."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) I wish it stops raining soon.", "b) I wish it would stop raining soon.", "c) I wish I would have a car.", "d) He wishes he goes home yesterday."],
        answer: 1,
        explanation: "Hava/başka bir şeyin değişmesi dileği → 'wish + would + V1'."
      },
      {
        id: "4",
        type: "open",
        q: "\"Keşke daha fazla vaktim olsaydı.\" (şimdi) cümlesini 'I wish' ile İngilizce yaz.",
        answer: "I wish I had more time.",
        explanation: "Şimdiki dilek: 'I wish + I + had (V2) + more time.'"
      }
    ]
  },
  {
    id: 80,
    title: "Past Modals (Geçmiş Zamanda Modallar)",
    videoTitle: "Past Modals Konu Anlatımı (Geçmiş Zamanda Modallar) #80",
    videoId: "ZdIyBlyicQI",
    ready: true,
    logic: [
      "Geçmişte yaşanmış bir olay hakkında BUGÜNDEN çıkarım, tahmin, eleştiri veya pişmanlık yapmak için 'modal + have + V3' kalıbı kullanılır! Tüm öznelerle 'have' değişmez ('must has' ASLA denmez) ve ana fiil daima 3. hâldedir ('V3').",
      "En sık kullanılan 5 anlam: (1) 'must have V3' = güçlü çıkarım ('kesin ...-miştir' — 'The ground is wet; it must have rained'), (2) 'can't / couldn't have V3' = imkânsızlık ('...-miş olamaz!'), (3) 'may / might / could have V3' = belirsiz geçmiş olasılık ('...-miş olabilir'), (4) 'should have V3' = geçmiş pişmanlık/eleştiri ('yapmalıydın ama yapmadın!'), (5) 'needn't have V3' = 'yapmana gerek yoktu ama yaptın'."
    ],
    table: {
      headers: ["Kalıp", "Türkçe Anlamı", "Örnek"],
      rows: [
        ["must have + V3", "Kesin ...-miştir (güçlü çıkarım)", "You must have worked hard to get 100!"],
        ["can't / couldn't have + V3", "...-miş olamaz! (ret)", "He can't have stolen it; he was with me."],
        ["may / might / could have + V3", "...-miş olabilir (olasılık)", "She might have missed the bus."],
        ["should have + V3", "Yapmalıydın (ama yapmadın)", "I should have brought a jacket!"],
        ["needn't have + V3", "Gerek yoktu (ama yine de yaptı)", "You needn't have bought bread; we have some."]
      ]
    },
    examples: [
      { en: "You should have told me about the exam earlier!", tr: "Sınavı bana daha erken söylemeliydin!", why: "Geçmişte yapılmayan doğru davranış için eleştiri/pişmanlık → 'should have + V3'." },
      { en: "Her car isn't here; she must have left for work already.", tr: "Arabası burada değil; kesin çoktan işe gitmiştir.", why: "Görünen kanıta dayalı güçlü geçmiş çıkarım → 'must have + V3'." },
      { en: "Ali can't have broken the window — he wasn't even home.", tr: "Camı Ali kırmış olamaz — evde bile değildi.", why: "Geçmiş mantıksal imkânsızlık → 'can't have + V3' ('mustn't have' denmez!)." },
      { en: "I don't know where my keys are. I might have left them at the café.", tr: "Anahtarlarım nerede bilmiyorum. Kafede bırakmış olabilirim.", why: "Kesin olmayan geçmiş ihtimal → 'might / may / could have + V3'." }
    ],
    mistakes: [
      { wrong: "He must has forgotten our meeting.", right: "He must have forgotten our meeting.", why: "Tüm modallardan sonra 'has' değil her zaman yalın 'have' gelir." },
      { wrong: "She mustn't have seen us.", right: "She can't have seen us. / She couldn't have seen us.", why: "Geçmiş olumsuz çıkarım ('görmüş olamaz') 'mustn't have' değil 'can't have' ile yapılır." },
      { wrong: "You should have call me.", right: "You should have called me.", why: "'have' arkasından yalın V1 değil V3 ('called') gelmelidir." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"I failed the test. I ____ studied more.\" boşluğuna hangisi uygundur?",
        options: ["a) must have", "b) should have", "c) can't have", "d) might have"],
        answer: 1,
        explanation: "Geçmiş pişmanlık ('daha çok çalışmalıydım ama çalışmadım') → 'should have studied'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"Nobody answered the door. They ____ gone out.\" (güçlü çıkarım) boşluğuna hangisi gelir?",
        options: ["a) must have", "b) must has", "c) should have", "d) can't have"],
        answer: 0,
        explanation: "Güçlü geçmiş çıkarım: 'must have + V3'."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"He ____ driven to work; his car is in the garage!\" boşluğuna hangisi doğrudur?",
        options: ["a) must have", "b) can't have", "c) should have", "d) mustn't have"],
        answer: 1,
        explanation: "Kanıtlı geçmiş imkânsızlık ('arabası garajda!') → 'can't have driven'."
      },
      {
        id: "4",
        type: "open",
        q: "\"Beni aramalıydın.\" cümlesini 'should have' ile İngilizce yaz.",
        answer: "You should have called me.",
        explanation: "'You + should have + V3 (called) + me.'"
      }
    ]
  },
  {
    id: 81,
    title: "Passive Voice",
    videoTitle: "Passive Voice Konu Anlatımı #81",
    videoId: "U415FsKeE2g",
    ready: true,
    mergedTips: ["How to Use BEEN (60 sn)"],
    logic: [
      "Etken (Active) cümle işi KİMİN yaptığına odaklanır ('Ali broke the window'). Edilgen (Passive) cümle ise eylemi yapan bilinmediğinde, önemsiz olduğunda veya herkes tarafından zaten bilindiğinde EYLEMDEN ETKİLENEN nesneyi başa alır ('The window was broken'). Bilimsel metinler, haberler ve Reader at Work parçaları edilgen yapılarla doludur.",
      "12 farklı edilgen kalıp ezberlemeye gerek yoktur; tek bir evrensel formül hepsini üretir: 'be (cümlenin zamanına göre çekimlenmiş hâli) + V3'! Örneğin: Geniş ('is made'), Geçmiş ('was built'), Şimdiki Continuous ('is being repaired'), Present Perfect ('has been sent' — 60 sn 'BEEN' ipucu: perfect passive içinde mutlaka 'been' bulunur!), Gelecek ('will be announced'), Modal ('must be finished'). İşi yapan kişi önemliyse sona 'by + yapan' eklenir."
    ],
    table: {
      headers: ["Zaman / Modal", "Passive Formül", "Örnek"],
      rows: [
        ["Simple Present", "am/is/are + V3", "English is spoken worldwide."],
        ["Simple Past", "was/were + V3", "This bridge was built in 1973."],
        ["Present Continuous", "am/is/are being + V3", "My car is being repaired now."],
        ["Present Perfect", "have/has been + V3", "The email has been sent."],
        ["Future / Modals", "will/must/can + be + V3", "The results will be shared tomorrow."]
      ]
    },
    examples: [
      { en: "These shoes are made in Turkey.", tr: "Bu ayakkabılar Türkiye'de üretiliyor (yapılıyor).", why: "Genel üretim gerçeği + işi yapan fabrika önemsiz → 'are made'." },
      { en: "Our office is being painted this week.", tr: "Ofisimiz bu hafta boyanıyor.", why: "Devam eden edilgen süreç → 'is being + V3 (painted)'." },
      { en: "All the tickets have been sold out.", tr: "Tüm biletler satıldı (tükendi).", why: "Present Perfect Passive içinde 60 sn ipucundaki 'been' yer alır → 'have been + V3'." },
      { en: "The novel was written by a young author.", tr: "Roman genç bir yazar tarafından yazıldı.", why: "İşi yapan yazar vurgulanmak istendiğinde 'by' ile sona eklenir." }
    ],
    mistakes: [
      { wrong: "The window broke by the wind.", right: "The window was broken by the wind.", why: "'by' varken cümle edilgendir: 'be + V3' ('was broken') gerekir." },
      { wrong: "The letter has sent yesterday. / has sent.", right: "The letter was sent yesterday. / The letter has been sent.", why: "Mektup kendi kendini gönderemez; Passive ('was sent' veya 'has been sent') olmalıdır." },
      { wrong: "The project must finished today.", right: "The project must be finished today.", why: "Modal + Passive arasında 'be' asla unutulmaz: 'must be + V3'." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"The Mona Lisa ____ by Leonardo da Vinci.\" boşluğuna hangisi gelmelidir?",
        options: ["a) painted", "b) was painted", "c) has paint", "d) is painting"],
        answer: 1,
        explanation: "Geçmişte yapılmış ve yapanı 'by' ile verilmiş edilgen cümle → 'was painted'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"The room ____ right now, so we can't enter.\" boşluğuna hangisi uygundur?",
        options: ["a) is cleaning", "b) is being cleaned", "c) has been cleaned", "d) was cleaned"],
        answer: 1,
        explanation: "'right now' devam eden edilgen süreç → 'is being cleaned'."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) This task should be finish soon.", "b) All applications have been reviewed.", "c) The phone was stole on the bus.", "d) Coffee is grow in Brazil."],
        answer: 1,
        explanation: "Present Perfect Passive: 'have been + V3 (reviewed)'."
      },
      {
        id: "4",
        type: "open",
        q: "\"Bu ev 1990'da inşa edildi.\" cümlesini Passive Voice ile İngilizce yaz.",
        answer: "This house was built in 1990.",
        explanation: "'This house + was + V3 (built) + in 1990.'"
      }
    ]
  },
  {
    id: 82,
    title: "İleri Edilgen Yapılar",
    videoTitle: "İngilizcede Edilgenlik Konu Anlatımı #82",
    videoId: "lK3CgfdyZh8",
    ready: true,
    logic: [
      "Temel edilgen yapının ötesinde özellikle haberlerde, akademik metinlerde ve Reader at Work düzeyindeki okumalarda dört özel edilgen yapı sıkça karşınıza çıkar: (1) Çift nesneli fiiller ('give, send, tell, offer, show') edilgen yapılırken İNSAN özneyi başa almak çok daha doğaldır ('I was given a gift' > 'A gift was given to me'). (2) Aktarma/söylenti edilgeni: 'It is said / believed / known that ...' ↔ 'He is said to be / to have been ...' ('Onun çok zeki olduğu söyleniyor').",
      "(3) Günlük dilde ani veya beklenmedik olayları anlatan 'get + V3' edilgeni ('got fired' = kovuldu, 'got stolen' = çalındı, 'got injured' = yaralandı). (4) Gerund ve Infinitive edilgenleri: 'being + V3' ('I hate being interrupted' = sözümün kesilmesinden nefret ederim) ve 'to be + V3' ('Everyone wants to be respected' = herkes saygı görmek ister)."
    ],
    table: {
      headers: ["İleri Yapı", "Şablon", "Örnek"],
      rows: [
        ["Çift nesneli edilgen", "Kişi + be + V3 + nesne", "She was offered a great job."],
        ["Söylenti / rapor edilgeni", "It is said that... / He is said to V1 (to have V3)", "He is believed to live in Rome."],
        ["get + V3 (günlük)", "get/got + V3", "My bike got stolen yesterday."],
        ["Edilgen Gerund / Infinitive", "being + V3 / to be + V3", "He hates being lied to. / She wants to be invited."]
      ]
    },
    examples: [
      { en: "I wasn't told about the schedule change.", tr: "Program değişikliği hakkında bana bilgi verilmedi.", why: "İnsan nesne ('I') edilgen özne yapıldığında çok daha doğal İngilizce çıkar." },
      { en: "It is believed that this castle is over 800 years old.", tr: "Bu kalenin 800 yıldan eski olduğuna inanılıyor.", why: "Haber ve okuma metinlerinin klasik tarafsız raporlama kalıbıdır." },
      { en: "She is said to have left the country last month.", tr: "Geçen ay ülkeyi terk ettiği söyleniyor.", why: "Söylenti şimdi ('is said'), ama eylem geçmişte ('last month') olduğu için 'to have + V3' kullanılır." },
      { en: "Children don't like being ignored.", tr: "Çocuklar görmezden gelinmekten hoşlanmaz.", why: "'Like' arkasından gelen edilgen gerund: 'being + V3'." }
    ],
    mistakes: [
      { wrong: "Everyone wants to respect. (saygı görmek anlamında)", right: "Everyone wants to be respected.", why: "'Saygı duymak' = 'to respect'; 'saygı görmek (edilgen)' = 'to be respected'." },
      { wrong: "He is said that he is rich.", right: "It is said that he is rich. / He is said to be rich.", why: "'He is said' arkasından 'that' cümlesi değil 'to + V1' gelir." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"Nobody enjoys ____ in front of other people.\" (eleştirilmek) boşluğuna hangisi uygundur?",
        options: ["a) criticizing", "b) being criticized", "c) to criticize", "d) criticized"],
        answer: 1,
        explanation: "'Enjoy' gerund ister; edilgen olduğu için 'being + V3 (being criticized)'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"He is known ____ a brilliant scientist.\" boşluğuna hangisi gelmelidir?",
        options: ["a) that he is", "b) to be", "c) being", "d) is"],
        answer: 1,
        explanation: "Kişisel raporlama edilgeni: 'özne + is known/said/believed + to V1'."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) We were gave extra time.", "b) We were given extra time.", "c) It is believed to be that it is true.", "d) She wants to invite to the wedding (davet edilmek)."],
        answer: 1,
        explanation: "Çift nesneli edilgen: 'We were given (V3) extra time'."
      },
      {
        id: "4",
        type: "open",
        q: "\"Bana yeni bir görev verildi.\" cümlesini 'I was...' ile İngilizce yaz.",
        answer: "I was given a new task. / I was given a new job.",
        explanation: "Çift nesneli edilgen: 'I was given a new task/job.'"
      }
    ]
  },
  {
    id: 83,
    title: "Relative Pronouns",
    videoTitle: "Relative Pronouns Konu Anlatımı #83",
    videoId: "RP-g0OoowcU",
    ready: true,
    logic: [
      "İki kısa cümleyi ('I met a woman.' + 'She speaks five languages.') tek bir akıcı cümlede birleştiren köprülere Relative Pronouns denir: 'I met a woman WHO speaks five languages.' Seçim tamamen köprünün hemen ÖNÜNDEKİ isme göre yapılır: insanlar için 'who / that', cansız ve hayvanlar için 'which / that', sahiplik ('ki onun') için 'whose + İSİM', yer ('ki orada') için 'where', zaman ('ki o zaman') için 'when'.",
      "En kritik sınav tuzağı 'where' ile 'which' ayrımıdır! 'The city' kelimesini gördüğünüzde otomatik olarak 'where' seçmeyin; arkasındaki cümleye bakın: 'The city WHERE I live' (içinde yaşıyorum — tam cümle var, yer edatı eksik), ama 'The city WHICH I visited' (ziyaret ettim — 'visited' doğrudan nesne alır, 'city' nesnedir!)."
    ],
    table: {
      headers: ["Relative Pronoun", "Neyi Niteler?", "Örnek"],
      rows: [
        ["who / that", "İnsan", "The teacher who helped me is very kind."],
        ["which / that", "Nesne / hayvan", "The book which I bought is amazing."],
        ["whose", "Sahiplik (+ İSİM zorunlu)", "The man whose car was stolen called the police."],
        ["where", "Yer (içinde / orada anlamı)", "This is the café where we first met."],
        ["when", "Zaman", "I remember the day when we graduated."]
      ]
    },
    examples: [
      { en: "That's the student whose essay won the prize.", tr: "Bu, makalesi ödül kazanan öğrenci.", why: "'whose' ardından her zaman sahip olunan isim ('essay') gelir." },
      { en: "The hotel where we stayed was very quiet.", tr: "Kaldığımız otel çok sessizdi.", why: "'We stayed AT the hotel' → edat+yer olduğu için 'where' kullanılır." },
      { en: "The hotel which we booked had a great view.", tr: "Rezerve ettiğimiz otelin harika bir manzarası vardı.", why: "'We booked the hotel' (nesne, edat yok!) → 'which / that'." },
      { en: "I'll never forget the summer when I learned to surf.", tr: "Sörf yapmayı öğrendiğim yazı asla unutmayacağım.", why: "Önündeki isim zaman ('the summer') olduğu için 'when' seçilir." }
    ],
    mistakes: [
      { wrong: "The woman which called me was my aunt.", right: "The woman who/that called me was my aunt.", why: "İnsanlar için 'which' kullanılmaz; 'who' veya 'that' gelir." },
      { wrong: "The house where I bought is near the park.", right: "The house which/that I bought is near the park.", why: "'Buy' doğrudan nesne alır ('I bought the house'); yer edatı olmadığı için 'where' değil 'which/that'." },
      { wrong: "The girl who's bike is red lives here.", right: "The girl whose bike is red lives here.", why: "'who's' = 'who is / who has'; sahiplik köprüsü 'whose'dur." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"Do you know the man ____ dog bit my neighbor?\" boşluğuna hangisi gelmelidir?",
        options: ["a) who", "b) which", "c) whose", "d) who's"],
        answer: 2,
        explanation: "Sahiplik ('adamın köpeği') → 'whose + isim (dog)'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"That is the restaurant ____ we ate last Friday.\" boşluğuna hangisi uygundur?",
        options: ["a) which", "b) where", "c) whose", "d) who"],
        answer: 1,
        explanation: "'We ate AT the restaurant' (yer vurgusu) → 'where'."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"The movie ____ we watched last night was boring.\" boşluğuna hangisi UYMAZ?",
        options: ["a) which", "b) that", "c) (boş bırakmak)", "d) who"],
        answer: 3,
        explanation: "'Movie' nesne olduğu için 'who' kullanılamaz."
      },
      {
        id: "4",
        type: "open",
        q: "\"Beni arayan kadın benim doktorum.\" cümlesini 'who' ile İngilizce yaz.",
        answer: "The woman who called me is my doctor. / The lady who called me is my doctor.",
        explanation: "'The woman who called me' + 'is my doctor'."
      }
    ]
  },
  {
    id: 84,
    title: "Adjective Clauses",
    videoTitle: "Adjective Clauses Konu Anlatımı #84",
    videoId: "mB5rRZFC6-Y",
    ready: true,
    logic: [
      "Adjective (Relative) Clauses ikiye ayrılır ve bu ayrım VİRGÜL ile 'that' yasağını belirler! (1) Defining (Tanımlayıcı): Hangi kişi/nesneden bahsedildiğini anlamak için ŞARTTIR; virgül YOKTUR, 'that' kullanılabilir ve nesne konumundaki zamir düşürülebilir ('The book [which/that] I read yesterday was great'). (2) Non-Defining (Ek Bilgi Veren): Kişi veya nesne zaten bellidir (özel isim, 'my mother', 'Istanbul'); ek bilgi iki VİRGÜL arasına konur, 'that' KESİNLİKLE YASAKTIR ve zamir düşürülemez ('My mother, who lives in Izmir, is a teacher').",
      "Okuma parçalarında (Reader at Work gibi) karşınıza sık çıkan kısa hâli de bil: 'Reduction' (Kısaltma). Etken cümlede zamir + be/çekim atılıp 'V-ing' bırakılır ('The man standing at the door' = who is standing). Edilgen cümlede ise zamir + be atılıp 'V3' bırakılır ('The letter written in 1920' = which was written)."
    ],
    table: {
      headers: ["Özellik", "Defining (Tanımlayıcı)", "Non-Defining (Ek Bilgi)"],
      rows: [
        ["Bilgi türü", "Zorunlu (kaldırırsan anlam bozulur)", "Ekstra (kaldırırsan cümle yine net)"],
        ["Virgül", "YOK", "VAR (iki virgül arası)"],
        ["'that' kullanımı", "Serbest", "KESİNLİKLE YASAK!"],
        ["Nesne zamiri düşürme", "Evet (The movie I saw...)", "Hayır"]
      ]
    },
    examples: [
      { en: "Ankara, which is the capital of Turkey, is in Central Anatolia.", tr: "Türkiye'nin başkenti olan Ankara, İç Anadolu'dadır.", why: "'Ankara' zaten bilindiği için bilgi ekstra (Non-Defining): iki virgül ve 'which' ('that' yasak!)." },
      { en: "The laptop I bought last week is super fast.", tr: "Geçen hafta aldığım dizüstü bilgisayar süper hızlı.", why: "Defining cümlede nesne zamiri ('which/that') düşürülebilir." },
      { en: "The people waiting outside look impatient.", tr: "Dışarıda bekleyen insanlar sabırsız görünüyor.", why: "Etken kısaltma: 'who are waiting' → 'waiting'." },
      { en: "The books written by Orwell are still popular.", tr: "Orwell tarafından yazılan kitaplar hâlâ popüler.", why: "Edilgen kısaltma: 'which were written' → 'written'." }
    ],
    mistakes: [
      { wrong: "My brother, that lives in Germany, visited us.", right: "My brother, who lives in Germany, visited us.", why: "Virgüllü Non-Defining Adjective Clause içinde 'that' ASLA kullanılmaz." },
      { wrong: "The man is standing there is my uncle.", right: "The man standing there is my uncle. / The man who is standing there is my uncle.", why: "Kısaltmada 'who' ile birlikte 'is' de düşürülmelidir." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"Istanbul, ____ lies on two continents, attracts millions of tourists.\" boşluğuna hangisi doğrudur?",
        options: ["a) that", "b) which", "c) who", "d) where"],
        answer: 1,
        explanation: "Virgüllü Non-Defining cümlede 'that' yasaktır → 'which'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"The emails ____ yesterday haven't been answered yet.\" (edilgen kısaltma) boşluğuna hangisi uygundur?",
        options: ["a) sending", "b) sent", "c) were sent", "d) that sending"],
        answer: 1,
        explanation: "'which were sent' edilgen kısaltması → 'sent'."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümlede virgüllü ek bilgi (Non-Defining) kuralı DOĞRU uygulanmıştır?",
        options: ["a) My father, that is a pilot, loves flying.", "b) My father, who is a pilot, loves flying.", "c) My father who is a pilot loves flying, very much.", "d) My father, is a pilot, loves flying."],
        answer: 1,
        explanation: "İki virgül arasında insan için 'who' kullanımı doğrudur."
      },
      {
        id: "4",
        type: "open",
        q: "'The girl who is sitting near the window' ifadesini kısaltarak yaz.",
        answer: "The girl sitting near the window / the girl sitting near the window",
        explanation: "Etken kısaltma: 'who is' düşer, 'sitting' kalır."
      }
    ]
  },
  {
    id: 85,
    title: "Causative Verbs (Make, Have, Get, Let)",
    videoTitle: "Causative Verbs Konu Anlatımı (Make, Have, Get, Let) #85",
    videoId: "GM9RT0RncgQ",
    ready: true,
    logic: [
      "Ettirgen yapılar (Causative Verbs) bir işi kendi elimizle yapmak yerine başkasına YAPTIRMA, ZORLAMA, İKNA ETME veya İZİN VERME anlamı verir. Etken kullanımda (araya KİŞİ girdiğinde) en büyük fark 'to' kelimesindedir: 'have / make / let + kişi + YALIN V1', ama 'get + kişi + TO V1'! ('have' = görevlendir/ücretiyle yaptır, 'get' = ikna et, 'make' = zorla/sebep ol, 'let' = izin ver).",
      "Türkçedeki 'Saçımı kestirdim, arabamı tamir ettirdim' kalıbı ise EDİLGEN ettirgendir ve işi kimin yaptığı önemli değildir: 'have / get + NESNE + V3'! 'I had my hair cut' (ben kesmedim, berbere kestirdim!) — 'I cut my hair' derseniz kendiniz kestiniz anlamına gelir!"
    ],
    table: {
      headers: ["Yapı", "Anlamı", "Formül", "Örnek"],
      rows: [
        ["have (etken)", "Görevlendir / yaptır", "have + kişi + V1", "I had the mechanic check the brakes."],
        ["get (etken)", "İkna et / sağla", "get + kişi + TO V1!", "She got her brother to help her."],
        ["make", "Zorla / neden ol", "make + kişi + V1", "He made us wait an hour."],
        ["let", "İzin ver", "let + kişi + V1", "My parents let me stay up late."],
        ["have / get (edilgen)", "Bir şeyi yaptırmak", "have/get + nesne + V3", "I'm going to get my car washed."]
      ]
    },
    examples: [
      { en: "I had my laptop repaired yesterday.", tr: "Dün dizüstü bilgisayarımı tamir ettirdim.", why: "Bilgisayarı kendim değil tamirciye yaptırdım → 'had + nesne + V3'." },
      { en: "She finally got her son to clean his room.", tr: "Sonunda oğlunu odasını temizlemeye ikna etti.", why: "'Get + kişi' yapısında diğerlerinden farklı olarak 'TO + V1' zorunludur!" },
      { en: "That sad movie made everyone cry.", tr: "O hüzünlü film herkesi ağlattı.", why: "'Make + kişi + yalın V1' ('made everyone to cry' denmez)." },
      { en: "Will you let me borrow your notes?", tr: "Notlarını ödünç almama izin verir misin?", why: "'Let + kişi + yalın V1'." }
    ],
    mistakes: [
      { wrong: "The teacher made us to rewrite the essay.", right: "The teacher made us rewrite the essay.", why: "'Make + kişi' arkasından 'to' almaz (yalnızca edilgen 'We were made TO rewrite' alabilir)." },
      { wrong: "I got the plumber fix the sink.", right: "I got the plumber to fix the sink.", why: "Etken 'get + kişi' yapısında 'to' zorunludur." },
      { wrong: "I had my hair cutting.", right: "I had my hair cut.", why: "Edilgen ettirgende fiil V-ing değil V3 ('cut') olur." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"I'm going to ____ my eyes ____ tomorrow.\" (gözlerimi muayene ettireceğim) boşlukları hangisiyle dolar?",
        options: ["a) have / test", "b) have / tested", "c) make / testing", "d) let / tested"],
        answer: 1,
        explanation: "Edilgen ettirgen: 'have + nesne (my eyes) + V3 (tested)'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"She got her friend ____ her move the sofa.\" boşluğuna hangisi gelmelidir?",
        options: ["a) help", "b) to help", "c) helping", "d) helped"],
        answer: 1,
        explanation: "Etken 'get + kişi' her zaman 'to V1' ('to help') ister."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) He made me to apologize.", "b) My boss let me leave early.", "c) I had the barber to cut my hair.", "d) We got our house paint last summer."],
        answer: 1,
        explanation: "'let + kişi + V1 (leave)' doğrudur."
      },
      {
        id: "4",
        type: "open",
        q: "\"Arabamı yıkattım.\" cümlesini 'have' veya 'get' ile İngilizce yaz.",
        answer: "I had my car washed. / I got my car washed.",
        explanation: "Edilgen ettirgen: 'I had / got + my car + washed (V3).'"
      }
    ]
  },
  {
    id: 86,
    title: "So ... that & Such ... that",
    videoTitle: "So that & Such That Konu Anlatımı #86",
    videoId: "ZgHJ6CHJj8k",
    ready: true,
    mergedTips: ["How to Use SO (60 sn)", "How to Use SUCH (60 sn)"],
    logic: [
      "Türkçede 'O kadar yorgundum ki uyuyakaldım' derken tek bir 'o kadar ... ki' kalıbı kullanırız. İngilizce ise ortadaki kelime grubuna göre İKİ ayrı yapı seçer (60 sn 'SO' ve 'SUCH' ipuçlarının özeti!): (1) Ortada YALNIZCA sıfat veya zarf varsa (isim YOKSA) → 'so + sıfat/zarf + that' ('I was SO tired THAT I fell asleep'). (2) Ortada sıfatla birlikte bir İSİM varsa → 'such + (a/an) + sıfat + isim + that' ('It was SUCH A good film THAT we watched it twice').",
      "Tek istisna sayı/miktar kelimeleridir! Ortada 'many, much, few, little' varsa isim olsa bile 'such' değil 'so' kullanılır: 'so many people that...', 'so much noise that...'! Unutma: tekil sayılabilen isimde 'such' arkasından 'a / an' gelir ('such a big house'), çoğul veya sayılamayanda 'a / an' yoktur ('such nice weather', 'such friendly people')."
    ],
    table: {
      headers: ["Yapı", "Ortada Ne Var?", "Örnek", "Dikkat"],
      rows: [
        ["so + sıfat/zarf + that", "Sadece sıfat veya zarf", "He spoke so fast that I missed it.", "İsim YOK!"],
        ["so + many/much/few/little + isim + that", "Miktar kelimesi + isim", "There was so much rain that streets flooded.", "İstisnai 'so' kullanımı"],
        ["such a/an + sıfat + tekil isim + that", "Tekil sayılabilen isim", "It's such a difficult exam that few pass.", "'a/an' unutma!"],
        ["such + sıfat + çoğul/sayılamayan + that", "Çoğul / sayılamayan isim", "They had such bad weather that they stayed in.", "'a/an' YOK!"]
      ]
    },
    examples: [
      { en: "The coffee was so hot that I burned my tongue.", tr: "Kahve o kadar sıcaktı ki dilimi yaktım.", why: "Sadece sıfat ('hot') var → 'so hot that'." },
      { en: "She gave such an inspiring speech that everyone applauded.", tr: "O kadar ilham verici bir konuşma yaptı ki herkes alkışladı.", why: "Tekil sayılabilen isim ('speech') → 'such an inspiring speech that'." },
      { en: "There were so many people that we couldn't find a seat.", tr: "O kadar çok insan vardı ki oturacak yer bulamadık.", why: "'many' miktar kelimesi olduğu için 'such' değil 'so many' kullanılır." },
      { en: "We had such great fun at the camp!", tr: "Kampta o kadar harika eğlendik ki!", why: "'Fun' sayılamayan isimdir → 'such great fun' ('a' yok!)." }
    ],
    mistakes: [
      { wrong: "It was so good book that I finished it in a day.", right: "It was such a good book that I finished it in a day.", why: "Arkada tekil sayılabilen isim ('book') olduğu için 'such a good book' gerekir." },
      { wrong: "She was such tired that she fell asleep.", right: "She was so tired that she fell asleep.", why: "İsim yok, yalnızca sıfat ('tired') var → 'so tired'." },
      { wrong: "There were such many cars on the road.", right: "There were so many cars on the road.", why: "'many / much / few / little' daima 'so' ile kullanılır." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"It was ____ boring movie that we walked out halfway.\" boşluğuna hangisi uygundur?",
        options: ["a) so", "b) so a", "c) such a", "d) such"],
        answer: 2,
        explanation: "Tekil sayılabilen isim ('movie') + sıfat → 'such a boring movie'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"He has ____ much homework that he can't come tonight.\" boşluğuna hangisi gelmelidir?",
        options: ["a) such", "b) such a", "c) so", "d) too a"],
        answer: 2,
        explanation: "'much' miktar kelimesiyle her zaman 'so much' kullanılır."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) They are so kind people that everyone loves them.", "b) They are such kind people that everyone loves them.", "c) It was such a bad weather that we stayed home.", "d) She runs such fast that nobody can catch her."],
        answer: 1,
        explanation: "Çoğul isim ('kind people') → 'such kind people' ('a' yok)."
      },
      {
        id: "4",
        type: "open",
        q: "\"O kadar yorgundum ki hemen uyudum.\" cümlesini 'so ... that' ile İngilizce yaz.",
        answer: "I was so tired that I fell asleep immediately. / I was so tired that I slept immediately. / I was so tired that I fell asleep right away. / I was so tired that I slept right away.",
        explanation: "'I was so tired that I fell asleep / slept immediately / right away.'"
      }
    ]
  },
  {
    id: 87,
    title: "All, Some, Any, Most, None + of",
    videoTitle: "All, Some, Any, Most, None + of #87",
    videoId: "fhs4r5iFsDo",
    ready: true,
    logic: [
      "Ne zaman 'Most students' denir, ne zaman 'Most OF THE students'? Kural tek bir mantığa dayanır: GENELden konuşuyorsanız (dünyadaki tüm öğrenciler, genel insanlar) 'of' ve 'the' YOKTUR ('Most people like music', 'Some books are expensive'). BELİRLİ bir grubu işaret ediyorsanız ('the, my, your, these, those, us, them') araya mutlaka 'of' girer ('Most OF THE students in my class', 'Some OF MY books', 'None OF THEM').",
      "İki pratik detay: (1) 'All' kelimesinden sonra 'the / my / these' varsa 'of' isteğe bağlıdır ('All the students' = 'All of the students'); ancak arkasında zamir varsa 'of' ZORUNLUDUR ('All of us', 'All of them' — 'All us' YANLIŞ!). (2) 'None' (= sıfır, hiçbiri) çoğul/sayılamayan bir grubun önünde 'none of' şeklinde kullanılır ve resmi dilde tekil, günlük dilde tekil veya çoğul fiille görülebilir ('None of the answers is/are correct')."
    ],
    table: {
      headers: ["Kapsam", "Şablon", "Örnek", "Dikkat"],
      rows: [
        ["Genel (tüm dünya)", "miktar + isim (of YOK, the YOK)", "Most birds can fly.", "'Most of birds' YANLIŞ!"],
        ["Belirli grup", "miktar + OF + the/my/these + isim", "Most of the students passed.", "Belirleyici şart"],
        ["Zamirle", "miktar + OF + us/you/them", "None of them knew the answer.", "'of' ZORUNLU!"],
        ["'all' istisnası", "all (of) + the/my + isim", "All (of) my friends came.", "'of' isteğe bağlı (zamirde şart)"]
      ]
    },
    examples: [
      { en: "Most people prefer warm weather.", tr: "Çoğu insan ılık havayı tercih eder.", why: "Genel insanlardan bahsedildiği için 'of the' eklenmez." },
      { en: "Most of the people at the party were my colleagues.", tr: "Partideki insanların çoğu iş arkadaşımdı.", why: "Belirli bir grup ('at the party') olduğu için 'most of the people'." },
      { en: "None of these keys opens the back door.", tr: "Bu anahtarların hiçbiri arka kapıyı açmıyor.", why: "'These keys' belirli bir kümedir → 'none of these keys' (+ tekil veya çoğul fiil)." },
      { en: "We invited ten guests, and all of them arrived on time.", tr: "On misafir davet ettik ve hepsi zamanında geldi.", why: "Nesne zamiri ('them') öncesinde 'of' zorunludur." }
    ],
    mistakes: [
      { wrong: "Most of teenagers use social media.", right: "Most teenagers use social media.", why: "Genelleme yaparken 'of' kullanılmaz ('most of the teenagers in my school' dersek olur)." },
      { wrong: "All us agreed with the plan.", right: "All of us agreed with the plan.", why: "Zamirlerden ('us, them, you') önce 'of' atlanamaz." },
      { wrong: "Some the books are missing.", right: "Some of the books are missing. / Some books are missing.", why: "'the' varsa 'some' ile 'the' arasına 'of' girmelidir." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"____ students in this classroom speak English well.\" (belirli sınıf) boşluğuna hangisi uygundur?",
        options: ["a) Most", "b) Most of the", "c) Most of", "d) The most of"],
        answer: 1,
        explanation: "Belirli bir gruptan ('in this classroom') söz ederken 'Most of the + isim' gerekir."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"____ dogs are loyal animals.\" (genel) boşluğuna hangisi gelmelidir?",
        options: ["a) Most of", "b) Most", "c) None of", "d) All of"],
        answer: 1,
        explanation: "Genellemede 'of' kullanılmaz: 'Most dogs'."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) None us saw the sign.", "b) All of them are ready.", "c) Some the chairs are broken.", "d) Most of people love chocolate."],
        answer: 1,
        explanation: "'All of + zamir (them)' doğrudur."
      },
      {
        id: "4",
        type: "open",
        q: "\"Onların hiçbiri cevabı bilmiyor.\" cümlesini 'None of' ile İngilizce yaz.",
        answer: "None of them knows the answer. / None of them know the answer.",
        explanation: "'None of them' + 'knows' (resmi/tekil) veya 'know' (günlük/çoğul)."
      }
    ]
  },
  {
    id: 88,
    title: "Reported Speech",
    videoTitle: "Reported Speech Konu Anlatımı #88",
    videoId: "noQ9BnEU6pQ",
    ready: true,
    logic: [
      "Birinin söylediği sözü tırnak içinde aynen değil, kendi cümlemizin içinde aktarırken ('She said that she was tired') Reported Speech (Dolaylı Anlatım) kullanırız. Aktarma fiili GEÇMİŞ zamandaysa ('said / told'), İngilizce zamanı BİR ADIM GERİYE çeker (Backshift): Present → Past ('am → was', 'work → worked'), Past & Present Perfect → Past Perfect ('worked / have worked → had worked'), 'will → would', 'can → could', 'may → might'.",
      "Aynı mantıkla bakış açısını gösteren zamir ve zaman/yer kelimeleri de güncellenir: 'today → that day', 'tomorrow → the next day', 'yesterday → the day before', 'now → then', 'here → there'. Unutma: 'say (that)' tek başına kullanılır, 'tell + KİŞİ (that)' mutlaka dinleyen kişiyi ister! Aktarılan bilgi hâlâ evrensel bir gerçekse ('The earth orbits the sun') zaman kaydırmak zorunlu değildir."
    ],
    table: {
      headers: ["Doğrudan Söz (Direct)", "Dolaylı Söz (Reported — said/told)", "Zaman Kelimesi"],
      rows: [
        ["\"I am busy today.\"", "He said he was busy that day.", "today → that day"],
        ["\"I live in Izmir.\"", "She told me she lived in Izmir.", "now → then"],
        ["\"I have finished it.\"", "He said he had finished it.", "yesterday → the day before"],
        ["\"I will call you tomorrow.\"", "She said she would call me the next day.", "tomorrow → the next day"],
        ["\"I can swim.\"", "He told us he could swim.", "here → there"]
      ]
    },
    examples: [
      { en: "She said (that) she was learning Italian.", tr: "İtalyanca öğrendiğini söyledi.", why: "Aktarım fiili geçmiş ('said') olduğu için 'am learning' → 'was learning' oldu." },
      { en: "Ali told me he had bought a new bike the day before.", tr: "Ali bana bir gün önce yeni bir bisiklet aldığını söyledi.", why: "'bought' → 'had bought' ve 'yesterday' → 'the day before'." },
      { en: "They said they would arrive the next morning.", tr: "Ertesi sabah varacaklarını söylediler.", why: "'will arrive' → 'would arrive'; 'tomorrow morning' → 'the next morning'." },
      { en: "The teacher told us that water boils at 100°C.", tr: "Öğretmen bize suyun 100°C'de kaynadığını söyledi.", why: "Hâlâ geçerli bilimsel doğrularda zaman kaydırma (backshift) zorunlu değildir." }
    ],
    mistakes: [
      { wrong: "She said me that she was tired.", right: "She told me that she was tired. / She said that she was tired.", why: "'say' kişi nesnesi almaz; dinleyen kişi varsa 'told me' kullanılır." },
      { wrong: "He said he will help me yesterday.", right: "He said he would help me.", why: "Geçmiş aktarım fiilinden ('said') sonra 'will' değil 'would' kullanılır." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"I'm flying to Rome tomorrow.\" → He said he ____ to Rome ____.",
        options: ["a) is flying / tomorrow", "b) was flying / the next day", "c) flew / yesterday", "d) was flying / today"],
        answer: 1,
        explanation: "'am flying' → 'was flying', 'tomorrow' → 'the next day'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"She ____ me that she couldn't come.\" boşluğuna hangisi doğrudur?",
        options: ["a) said", "b) told", "c) spoke", "d) told to"],
        answer: 1,
        explanation: "Dinleyen kişi ('me') olduğu için 'told' kullanılır ('to' yoktur)."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"I have lost my keys.\" → She said she ____ her keys.",
        options: ["a) has lost", "b) had lost", "c) loses", "d) will lose"],
        answer: 1,
        explanation: "Present Perfect ('have lost') → Past Perfect ('had lost')."
      },
      {
        id: "4",
        type: "open",
        q: "\"I can help you.\" sözünü 'He said...' ile dolaylı olarak İngilizce yaz.",
        answer: "He said he could help me. / He said that he could help me.",
        explanation: "'can' → 'could', zamirler bakış açısına göre güncellenir ('I→he, you→me')."
      }
    ]
  },
  {
    id: 89,
    title: "Indirect Speech",
    videoTitle: "Indirect Speech Konu Anlatımı #89",
    videoId: "WbWc6oT7Ptc",
    ready: true,
    logic: [
      "Aktardığımız veya kibarlaştırdığımız cümle bir SORU, EMİR ya da RİCA olduğunda İngilizcenin en net kuralı devreye girer: dolaylı soru ARTIK BİR SORU DEĞİLDİR! Bu yüzden soru devrikliği ve 'do / does / did' tamamen SİLİNİR ve düz 'Özne + Fiil' sırasına dönülür! ('Where do you live?' → 'He asked where I lived.' / 'Could you tell me where the station IS?').",
      "Üç tip: (1) Wh- soruları: soru kelimesi kalır + düz sıra ('She asked what time it was'). (2) Evet/Hayır soruları: araya 'if' veya 'whether' girer + düz sıra ('He asked if I was ready'). (3) Emir/rica cümleleri: 'told / asked + KİŞİ + (not) to + V1' ('The doctor told me to rest', 'She asked me not to be late')."
    ],
    table: {
      headers: ["Doğrudan Tür", "Dolaylı (Indirect) Yapı", "Örnek"],
      rows: [
        ["Wh- sorusu", "asked + Wh- + özne + fiil", "He asked where I worked."],
        ["Evet/Hayır sorusu", "asked + if/whether + özne + fiil", "She asked if I liked tea."],
        ["Kibar gömülü soru", "Could you tell me + Wh-/if + özne + fiil?", "Do you know where she is?"],
        ["Emir / rica", "told / asked + kişi + (not) to + V1", "He told us not to touch it."]
      ]
    },
    examples: [
      { en: "He asked me where I had bought my coat.", tr: "Bana kabanımı nereden aldığımı sordu.", why: "'where did you buy' → 'did' kalkar, düz sıra + backshift: 'where I had bought'." },
      { en: "Could you tell me what time the museum closes?", tr: "Müzenin saat kaçta kapandığını söyleyebilir misiniz?", why: "Kibar gömülü soruda 'does the museum close' değil düz 'the museum closes' kullanılır." },
      { en: "She asked whether we were ready to leave.", tr: "Çıkmaya hazır olup olmadığımızı sordu.", why: "Evet/Hayır sorusu dolaylı aktarılırken 'if / whether' ile bağlanır." },
      { en: "My mom told me not to stay out too late.", tr: "Annem bana dışarıda çok geçe kalmamamı söyledi.", why: "Olumsuz emir aktarımı: 'told + kişi + not to + V1'." }
    ],
    mistakes: [
      { wrong: "He asked where did I live.", right: "He asked where I lived.", why: "Dolaylı soruda 'did' ve soru devrikliği kullanılmaz; düz 'özne + fiil' sırası gerekir." },
      { wrong: "Do you know where is the bank?", right: "Do you know where the bank is?", why: "Gömülü soruda fiil ('is') öznenin ('the bank') ARKASINA gider." },
      { wrong: "He told me to don't be late.", right: "He told me not to be late.", why: "Olumsuz emir aktarımında 'to don't' değil 'not to' kullanılır." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"Could you tell me where ____?\" boşluğuna hangisi doğrudur?",
        options: ["a) is the station", "b) the station is", "c) does the station", "d) was is the station"],
        answer: 1,
        explanation: "Gömülü/dolaylı soruda düz 'özne + fiil' sırası gerekir: 'where the station is'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"Do you like coffee?\" → She asked ____ coffee.",
        options: ["a) did I like", "b) if I liked", "c) do I like", "d) if did I like"],
        answer: 1,
        explanation: "Evet/Hayır sorusu: 'if / whether' + düz sıra + backshift ('liked')."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"Don't open the window!\" → He told me ____ the window.",
        options: ["a) to not open", "b) not to open", "c) don't open", "d) didn't open"],
        answer: 1,
        explanation: "Olumsuz emir aktarımı: 'told + kişi + not to + V1'."
      },
      {
        id: "4",
        type: "open",
        q: "\"Bankanın nerede olduğunu biliyor musun?\" sorusunu İngilizce yaz.",
        answer: "Do you know where the bank is?",
        explanation: "Gömülü soruda 'where the bank is' (sona 'is')."
      }
    ]
  },
  {
    id: 90,
    title: "Other, Another, The other",
    videoTitle: "Other Konu Anlatımı #90",
    videoId: "RrUqnrajLGk",
    ready: true,
    logic: [
      "Bu kelimeleri ezberlemek yerine 2×2 bir kutu gibi düşünün: (1) BELİRSİZ mi (herhangi bir başka) yoksa BELİRLİ mi (elimizde kalan son parça/grup)? (2) TEKİL mi ÇOĞUL mu? 'another' aslında 'an + other' kelimelerinin birleşimidir — bu yüzden DAİMA TEKİL sayılabilir isimle veya tek başına tekil olarak kullanılır ('another cup of tea' = bir fincan daha / başka bir tane).",
      "'other' ise belirsiz çoğul veya sayılamayan isimlerin önüne gelir ('other people, other information'). 'the other' = geriye kalan BELİRLİ tek parça ('I have two brothers; one is in Ankara, the other is in Izmir'). 'the others' = kalan belirli çoğul grup (tek başına!). 'others' = genel 'diğer insanlar/şeyler' (isim almaz, tek başına!)."
    ],
    table: {
      headers: ["Kelime", "Anlamı / Kullanım", "Örnek", "Dikkat"],
      rows: [
        ["another", "an + other → bir tane daha / başka bir (tekil)", "Can I have another glass?", "Çoğulla KULLANILMAZ ('another books' YASAK)"],
        ["other + isim", "diğer (belirsiz çoğul / sayılamayan)", "Do you have other questions?", "İsim önde olmadan tek başına durmaz"],
        ["others", "diğerleri (belirsiz çoğul zamir)", "Some like tea; others prefer coffee.", "Arkasına isim gelmez!"],
        ["the other", "kalan belirli tekil (2'den 1'i)", "One hand was empty; the other held a key.", "Belirli kalan"],
        ["the others", "kalan belirli çoğul grup", "Three arrived; where are the others?", "Arkasına isim gelmez!"]
      ]
    },
    examples: [
      { en: "This coffee is delicious; could I have another cup?", tr: "Bu kahve nefis; bir fincan daha alabilir miyim?", why: "Tekil sayılabilir 'bir tane daha' → 'another cup'." },
      { en: "I have two bags: one is black and the other is brown.", tr: "İki çantam var: biri siyah, diğeri kahverengi.", why: "İki taneden geriye kalan belirli tek çanta → 'the other'." },
      { en: "Some students finished early, while others needed more time.", tr: "Bazı öğrenciler erken bitirdi, diğerleri daha fazla zamana ihtiyaç duydu.", why: "Genel 'diğer öğrenciler' anlamında isim olmadan 'others' kullanılır." },
      { en: "We should respect other people's opinions.", tr: "Diğer insanların fikirlerine saygı duymalıyız.", why: "Çoğul isim ('people') önünde sıfat olarak 'other' gelir ('others people' denmez!)." }
    ],
    mistakes: [
      { wrong: "Do you have another questions?", right: "Do you have any other questions? / Do you have another question?", why: "'Another' tekildir; çoğul 'questions' ile kullanılamaz." },
      { wrong: "I like others cities too.", right: "I like other cities too.", why: "Arkada isim ('cities') varken çoğul '-s' eki eklenmez → 'other cities'." },
      { wrong: "Two of my friends came, and other stayed home.", right: "Two of my friends came, and the others stayed home.", why: "Gruptan geriye kalan belirli çoğul kişiler → 'the others'." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"I don't like this shirt. Can I try ____ one?\" boşluğuna hangisi uygundur?",
        options: ["a) other", "b) others", "c) another", "d) the others"],
        answer: 2,
        explanation: "Tekil sayılabilir 'başka bir tane' → 'another one'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"She has two cats. One is white, and ____ is black.\" boşluğuna hangisi gelmelidir?",
        options: ["a) another", "b) other", "c) the other", "d) others"],
        answer: 2,
        explanation: "İki kediden geriye kalan belirli tek kedi → 'the other'."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) Some people like winter, others hate it.", "b) Do you have others plans tonight?", "c) He bought another shoes.", "d) Let's talk about it in other day."],
        answer: 0,
        explanation: "İsim almayan belirsiz çoğul zamir olarak 'others' doğrudur."
      },
      {
        id: "4",
        type: "open",
        q: "\"Bir fincan çay daha alabilir miyim?\" cümlesini 'another' ile İngilizce yaz.",
        answer: "Can I have another cup of tea? / Could I have another cup of tea? / May I have another cup of tea?",
        explanation: "'Can/Could/May I have another cup of tea?'"
      }
    ]
  },
  {
    id: 91,
    title: "Although, Despite, In spite of, Nevertheless, However",
    videoTitle: "Although, Despite, In spite of, Nevertheless, However #91",
    videoId: "gIsliufMNhY",
    ready: true,
    mergedTips: ["However (60 sn)"],
    logic: [
      "Beş zıtlık kelimesinin hepsi aynı anlamı ('rağmen / buna karşın / ancak') taşır; sınavlarda ve akademik yazıda ayrım ANLAMDA değil, ARKASINDAN GELEN DİLBİLGİSİ KUTUSUNDADIR! Üç net kutu vardır: (1) '+ Özne + Fiil' (tam cümle): 'although, though, even though'. (2) '+ İsim / V-ing / the fact that': 'despite' ('of' YOK!) ve 'in spite of'. (3) Yeni cümle başlatan geçiş zarfları (nokta veya noktalı virgülden sonra + virgül): 'however, nevertheless, nonetheless' (60 sn 'However' ipucu!).",
      "İki en büyük hata: 'despite of' yazmak (YANLIŞ — 'of' yalnızca 'in spite OF'ta vardır!) ve 'although' ile 'however/but' kelimelerini aynı cümlede kullanmak! Birini seçmeniz yeterlidir."
    ],
    table: {
      headers: ["Kutu", "Yapılar", "Arkasından Ne Gelir?", "Örnek"],
      rows: [
        ["Bağlaç (+ cümle)", "although, though, even though", "Özne + Fiil", "Although it rained, we walked."],
        ["Edat (+ isim)", "despite (of YOK!), in spite of", "İsim / V-ing / the fact that", "Despite the rain, we walked."],
        ["Geçiş zarfı", "however, nevertheless", "Nokta/noktalı virgül sonrası + virgül", "It rained. However, we walked."]
      ]
    },
    examples: [
      { en: "Despite feeling exhausted, she finished the presentation.", tr: "Bitkin hissetmesine rağmen sunumu bitirdi.", why: "'Despite' edatından sonra 'feeling' (V-ing) gelir ve 'of' konmaz." },
      { en: "Even though the test was tough, he scored 92.", tr: "Sınav zor olmasına rağmen 92 aldı.", why: "Arkasında tam cümle ('the test was tough') olduğu için 'even though / although' gerekir." },
      { en: "The hotel was expensive; however, the service was disappointing.", tr: "Otel pahalıydı; ancak hizmet hayal kırıklığıydı.", why: "İki bağımsız cümle arasında noktalı virgül + 'however' + virgül." },
      { en: "In spite of the fact that he apologized, she remained angry.", tr: "Özür dilemesine rağmen öfkeli kaldı.", why: "'the fact that' köprüsü 'in spite of / despite' arkasından tam cümle bağlamayı sağlar." }
    ],
    mistakes: [
      { wrong: "Despite of the traffic, we arrived on time.", right: "Despite the traffic, we arrived on time. / In spite of the traffic...", why: "'Despite' tek başınadır; 'of' almaz." },
      { wrong: "Despite it was raining, we went out.", right: "Although it was raining, we went out. / Despite the rain, we went out.", why: "Arkasında özne + fiil varsa 'despite' değil 'although' kullanılır." },
      { wrong: "It was cold, however we swam.", right: "It was cold; however, we swam. / It was cold. However, we swam.", why: "'However' iki cümleyi tek virgülle bağlayamaz; nokta veya noktalı virgül gerekir." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"____ the heavy snow, all flights took off on schedule.\" boşluğuna hangisi uygundur?",
        options: ["a) Although", "b) Despite", "c) Even though", "d) However"],
        answer: 1,
        explanation: "Arkasında sadece isim tamlaması ('the heavy snow') var → 'Despite' (veya 'In spite of')."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"____ he studied all night, he couldn't remember the formula.\" boşluğuna hangisi gelmelidir?",
        options: ["a) Despite", "b) In spite of", "c) Although", "d) Nevertheless"],
        answer: 2,
        explanation: "Arkasında tam cümle ('he studied all night') → 'Although'."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) Despite of his age, he runs marathons.", "b) In spite of being tired, she kept smiling.", "c) Although the rain, we played outside.", "d) It was late, however I answered the call."],
        answer: 1,
        explanation: "'In spite of + V-ing (being tired)' doğru kullanımdır."
      },
      {
        id: "4",
        type: "open",
        q: "\"Yağmura rağmen dışarı çıktık.\" cümlesini 'Despite' ile İngilizce yaz.",
        answer: "Despite the rain, we went out. / We went out despite the rain. / Despite the rain, we went outside.",
        explanation: "'Despite + the rain' ('of' yok!)."
      }
    ]
  },
  {
    id: 92,
    title: "While, Whereas, On the other hand, Otherwise, Or else",
    videoTitle: "While, Whereas, On the other hand, Otherwise, Or else Kullanımı #92",
    videoId: "BLQ5zoEGZ8Y",
    ready: true,
    logic: [
      "Bu beş bağlaç iki farklı fikri doğrudan karşılaştırma veya uyarı kurma işini yapar: 'while' ve 'whereas' ('... iken / oysa') iki zıt gerçeği yan yana koyar ('Ali loves summer, whereas Ece prefers winter'). Buradaki 'while' zaman ('yaparken') değil, doğrudan KARŞILAŞTIRMA bildirir!",
      "'on the other hand' ('öte yandan') yeni bir cümle başında bir konunun diğer yüzünü açar. 'otherwise' ve 'or else' ('aksi halde / yoksa') ise bir şart yerine getirilmezse ne olacağını uyarır: 'Start studying now; otherwise, you'll regret it later.'"
    ],
    table: {
      headers: ["Bağlaç", "Anlamı / Kullanım", "Örnek"],
      rows: [
        ["while / whereas", "... iken / oysa (doğrudan kıyas)", "My phone is cheap, whereas yours is expensive."],
        ["on the other hand", "öte yandan (cümle geçişi)", "Living downtown is noisy. On the other hand, it's convenient."],
        ["otherwise / or else", "aksi halde / yoksa (sonuç uyarısı)", "Take a map; otherwise, you'll get lost."]
      ]
    },
    examples: [
      { en: "Some people enjoy loud cities, whereas others seek quiet villages.", tr: "Bazı insanlar gürültülü şehirlerden hoşlanır, oysa diğerleri sakin köyler arar.", why: "İki paralel zıt gerçeği kıyaslamak için 'whereas / while' en temiz bağlaçtır." },
      { en: "Hurry up; otherwise, we'll miss the opening.", tr: "Acele et; yoksa açılışı kaçıracağız.", why: "'Aksi takdirde' uyarısını noktalı virgül + 'otherwise,' ile kurar." },
      { en: "Online classes save time. On the other hand, they can feel lonely.", tr: "Çevrimiçi dersler zaman kazandırır. Öte yandan yalnız hissettirebilir.", why: "Bir fikrin avantajından dezavantajına geçerken kullanılır." },
      { en: "Put on a coat, or else you'll catch a cold.", tr: "Kabanını giy, yoksa üşüteceksin.", why: "'Or else' günlük konuşmada 'otherwise' ile aynı uyarıyı daha samimi/sert verir." }
    ],
    mistakes: [
      { wrong: "He works slowly, otherwise his sister works fast.", right: "He works slowly, whereas/while his sister works fast.", why: "'Otherwise' kıyas değil 'yoksa/aksi halde' uyarısıdır; kıyas için 'whereas/while'." },
      { wrong: "She arrived early, on the other hand, I was late.", right: "She arrived early. On the other hand, I was late. / ...; on the other hand, ...", why: "'On the other hand' nokta veya noktalı virgülden sonra gelir." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"You need to save money now; ____, you won't afford the trip.\" boşluğuna hangisi uygundur?",
        options: ["a) whereas", "b) otherwise", "c) while", "d) although"],
        answer: 1,
        explanation: "'aksi halde / yoksa' anlamında 'otherwise' kullanılır."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"Turkey is warm in the south, ____ the east has harsh winters.\" boşluğuna hangisi gelmelidir?",
        options: ["a) otherwise", "b) or else", "c) whereas", "d) therefore"],
        answer: 2,
        explanation: "İki bölgeyi doğrudan karşılaştırırken 'whereas' (veya 'while') kullanılır."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) Leave now, or else you'll be late.", "b) Leave now, whereas you'll be late.", "c) While I like tea, or else he likes coffee.", "d) On the other hand is expensive, it's fast."],
        answer: 0,
        explanation: "Olumsuz uyarı ('yoksa geç kalacaksın') → 'or else'."
      },
      {
        id: "4",
        type: "open",
        q: "\"Ben çayı severim, oysa kardeşim kahveyi sever.\" cümlesini 'whereas' ile İngilizce yaz.",
        answer: "I like tea, whereas my brother likes coffee. / I like tea, whereas my sister likes coffee.",
        explanation: "'I like tea, whereas my brother/sister likes coffee.'"
      }
    ]
  },
  {
    id: 93,
    title: "Both ... and, Either ... or, Not only ... but also, Neither ... nor",
    videoTitle: "Both and, Either or, Not only but also, Neither nor Konu Anlatımı #93",
    videoId: "O_iG1BiaUyE",
    ready: true,
    logic: [
      "Çiftli (Correlative) bağlaçlarda bilmeniz gereken İKİ demir kural vardır: (1) PARALELLİK: Her iki yarımın arkasına aynı dilbilgisi türü gelmelidir (isim + isim, sıfat + sıfat, fiil + fiil — 'He likes both swimming and to run' YANLIŞ → 'both swimming and running'!). (2) FİİL UYUMU: 'Both A and B' HER ZAMAN ÇOĞULDUR ('Both Ali and Ece ARE here'). Diğer üçünde ('Either A or B', 'Neither A nor B', 'Not only A but also B') fiil KENDİNE EN YAKIN olan özneye (B'ye) uyum sağlar!",
      "Unutma: 'Neither ... nor' zaten olumsuz anlam taşır ('ne ... ne de ...'); bu yüzden fiil olumlu çekimlenir ('Neither Ali nor his friends ARE coming' — 'aren't coming' YANLIŞ!)."
    ],
    table: {
      headers: ["Çiftli Bağlaç", "Anlamı", "Fiil Uyumu", "Örnek"],
      rows: [
        ["both A and B", "hem A hem B", "HER ZAMAN ÇOĞUL", "Both tea and coffee are ready."],
        ["either A or B", "ya A ya B", "Yakın özneye (B) göre", "Either the teacher or the students are wrong."],
        ["neither A nor B", "ne A ne B (olumlu fiil!)", "Yakın özneye (B) göre", "Neither Ali nor his sister is here."],
        ["not only A but also B", "sadece A değil B de", "Yakın özneye (B) göre", "She is not only smart but also kind."]
      ]
    },
    examples: [
      { en: "Both my parents and my brother are coming tonight.", tr: "Bu akşam hem anne babam hem erkek kardeşim geliyor.", why: "'Both A and B' öznesi her zaman çoğul fiil ('are') alır." },
      { en: "Neither the manager nor the employees were informed.", tr: "Ne müdür ne de çalışanlar bilgilendirildi.", why: "Fiile en yakın özne 'the employees' (çoğul) olduğu için 'were' seçilir; 'neither' olduğu için fiil olumludur." },
      { en: "You can either call me or send an email.", tr: "Beni ya arayabilir ya da e-posta gönderebilirsin.", why: "Paralellik: 'either + V1 (call)' ... 'or + V1 (send)'." },
      { en: "He is not only a great doctor but also a talented writer.", tr: "O sadece harika bir doktor değil, aynı zamanda yetenekli bir yazar.", why: "Paralellik: isim tamlaması + isim tamlaması." }
    ],
    mistakes: [
      { wrong: "Neither Ali nor Ece didn't come.", right: "Neither Ali nor Ece came.", why: "'Neither ... nor' zaten olumsuzdur; fiil olumlu ('came') olmalıdır." },
      { wrong: "Both the cat and the dog is sleeping.", right: "Both the cat and the dog are sleeping.", why: "'Both A and B' daima çoğul fiil ('are') alır." },
      { wrong: "She likes both to dance and singing.", right: "She likes both dancing and singing.", why: "Paralellik kuralı: iki tarafta da aynı biçim (V-ing + V-ing) olmalıdır." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"Neither my friends nor my brother ____ ready yet.\" boşluğuna hangisi uygundur?",
        options: ["a) are", "b) is", "c) isn't", "d) aren't"],
        answer: 1,
        explanation: "Fiile en yakın özne 'my brother' (tekil) + 'neither' olumsuz olduğu için olumlu 'is'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"Both Sarah and her sister ____ German fluently.\" boşluğuna hangisi gelmelidir?",
        options: ["a) speaks", "b) speak", "c) is speaking", "d) has spoken"],
        answer: 1,
        explanation: "'Both A and B' her zaman çoğul fiil ('speak') alır."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümlede PARALELLİK ve eşleşme DOĞRUDUR?",
        options: ["a) He wants either coffee nor tea.", "b) She is not only creative but also reliable.", "c) Neither you or I knew it.", "d) Both skiing and to swim are fun."],
        answer: 1,
        explanation: "'not only + sıfat + but also + sıfat' ve doğru eşleşme."
      },
      {
        id: "4",
        type: "open",
        q: "\"Ne Ali ne de ben cevabı biliyorum.\" cümlesini 'Neither ... nor' ile İngilizce yaz.",
        answer: "Neither Ali nor I know the answer.",
        explanation: "Fiile en yakın özne 'I' → 'know' (olumlu fiil!)."
      }
    ]
  },
  {
    id: 94,
    title: "As, Since, Because, Now that & Due to, Owing to, Because of",
    videoTitle: "As, Since, Because, Now that & Due to, Owing to, Because of Kullanımı #94",
    videoId: "m7PBx7lZtZ0",
    ready: true,
    mergedTips: ["Because (60 sn)", "Since (60 sn)"],
    logic: [
      "Tıpkı zıtlık bağlaçlarında (Konu #91) olduğu gibi sebep bildiren ifadeler de İKİ net kutuya ayrılır: (1) '+ Özne + Fiil' (tam cümle): 'because' (en net sebep — 60 sn ipucu!), 'since' ve 'as' (dinleyenin zaten bildiği/verili sebep — 60 sn 'Since' ipucu: hem '...-den beri' hem 'çünkü' anlamı!), 'now that' ('artık ... olduğuna göre'). (2) '+ İsim / V-ing / the fact that': 'because of', 'due to', 'owing to' ('-den dolayı / yüzünden').",
      "Örnek fark: 'We stayed home BECAUSE it was raining' (tam cümle!) = 'We stayed home BECAUSE OF / DUE TO the rain' (isim!). İkinci grubun arkasına 'of'suz tam cümle getiremezsiniz ('Due to it rained' YANLIŞ!)."
    ],
    table: {
      headers: ["Kutu", "Yapılar", "Arkasından Ne Gelir?", "Örnek"],
      rows: [
        ["Bağlaç (+ cümle)", "because, since, as, now that", "Özne + Fiil", "Now that you're here, let's begin."],
        ["Edat (+ isim)", "because of, due to, owing to", "İsim / V-ing / the fact that", "The flight was delayed due to fog."]
      ]
    },
    examples: [
      { en: "Now that you have a car, commuting is much easier.", tr: "Artık bir araban olduğuna göre işe gidip gelmek çok daha kolay.", why: "'Now that' yeni ortaya çıkan mevcut bir gerçeği sebep olarak sunar." },
      { en: "The match was cancelled due to the heavy storm.", tr: "Maç şiddetli fırtına yüzünden iptal edildi.", why: "Arkasında isim tamlaması ('the heavy storm') olduğu için 'due to / because of'." },
      { en: "Since everyone is ready, let's start the meeting.", tr: "Madem herkes hazır, toplantıya başlayalım.", why: "'Since' herkesin bildiği/gördüğü bariz sebebi cümle başında sunar." },
      { en: "He missed the deadline because of his illness.", tr: "Hastalığı yüzünden son teslim tarihini kaçırdı.", why: "'his illness' bir isimdir → 'because of' ('because' değil!)." }
    ],
    mistakes: [
      { wrong: "We stayed inside because the rain.", right: "We stayed inside because of the rain. / because it rained.", why: "İsim ('the rain') önünde 'because' değil 'because of / due to' gerekir." },
      { wrong: "Due to it was late, we took a taxi.", right: "Since/Because it was late, we took a taxi. / Due to the fact that it was late...", why: "'Due to' arkasından doğrudan özne + fiil gelemez." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"The road was closed ____ an accident.\" boşluğuna hangisi uygundur?",
        options: ["a) because", "b) because of", "c) since", "d) now that"],
        answer: 1,
        explanation: "Arkasında isim ('an accident') var → 'because of' (veya 'due to / owing to')."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"____ the exam is over, we can finally relax!\" (artık bittiğine göre) boşluğuna en doğal hangisi gelir?",
        options: ["a) Due to", "b) Because of", "c) Now that", "d) Owing to"],
        answer: 2,
        explanation: "Yeni gerçekleşen sebep ('artık ... olduğuna göre') → 'Now that'."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) Owing to she was sick, she stayed home.", "b) Due to heavy traffic, I arrived late.", "c) Because the cold weather, we wore coats.", "d) Now that of your help, we finished."],
        answer: 1,
        explanation: "'Due to + isim tamlaması (heavy traffic)' doğru kullanımdır."
      },
      {
        id: "4",
        type: "open",
        q: "\"Trafik yüzünden geç kaldım.\" cümlesini 'because of' veya 'due to' ile İngilizce yaz.",
        answer: "I was late because of the traffic. / I was late due to the traffic. / I arrived late because of the traffic. / I arrived late due to the traffic. / I was late because of traffic. / I was late due to traffic.",
        explanation: "'because of / due to (the) traffic'."
      }
    ]
  },
  {
    id: 95,
    title: "Therefore, Consequently, As a result, So, Thus",
    videoTitle: "Therefore, Consequently, As a result, So, Thus Kullanımı #95",
    videoId: "UohWGL7_zXo",
    ready: true,
    mergedTips: ["Therefore (60 sn)", "How to Use SO (60 sn)"],
    logic: [
      "Hepsi Türkçede 'bu yüzden / sonuç olarak' demektir; fark yine DİLBİLGİSİ ve NOKTALAMA işaretindedir! 'so' (60 sn ipucu) en samimi ve günlük bağlaçtır: iki cümleyi tek bir cümlede virgülle bağlar ('It was raining, so we took a taxi').",
      "'therefore', 'consequently', 'as a result' ve 'thus' (60 sn 'Therefore' ipucu!) ise daha resmi GEÇİŞ zarflarıdır. İki cümleyi sadece virgülle birleştiremezler! Nokta veya noktalı virgülden sonra gelir ve hemen arkalarından virgül konur: 'It was raining; therefore, we took a taxi.' VEYA 'It was raining. As a result, we took a taxi.'"
    ],
    table: {
      headers: ["İfade", "Düzey / Ton", "Noktalama", "Örnek"],
      rows: [
        ["so", "Günlük / doğal", "virgül + so", "He was hungry, so he ordered food."],
        ["therefore", "Resmi / akademik", ". Therefore, ... / ; therefore, ...", "He failed; therefore, he retook it."],
        ["as a result", "Açık / yaygın yazılı", ". As a result, ...", "Costs rose. As a result, prices went up."],
        ["consequently / thus", "Çok resmi / rapor", ". Consequently, ... / ; thus, ...", "It didn't rain; consequently, the crops dried."]
      ]
    },
    examples: [
      { en: "She practiced every day; therefore, her speaking improved rapidly.", tr: "Her gün pratik yaptı; bu yüzden konuşması hızla gelişti.", why: "Noktalı virgül + 'therefore' + virgül resmi doğru noktalamadır." },
      { en: "I forgot my charger, so my phone died.", tr: "Şarj aletimi unuttum, bu yüzden telefonum kapandı.", why: "Günlük tek cümle bağlantısı → ', so'." },
      { en: "The factory closed. As a result, many people lost their jobs.", tr: "Fabrika kapandı. Sonuç olarak birçok kişi işini kaybetti.", why: "Yeni cümle başında sonuç aktarımı." },
      { en: "The road was icy; thus, drivers had to slow down.", tr: "Yol buzlanmıştı; dolayısıyla sürücüler yavaşlamak zorunda kaldı.", why: "'Thus' kısa ve resmi 'dolayısıyla / bu şekilde' geçişidir." }
    ],
    mistakes: [
      { wrong: "It was cold, therefore we wore coats.", right: "It was cold; therefore, we wore coats. / It was cold, so we wore coats.", why: "'Therefore' iki bağımsız cümleyi tek virgülle bağlayamaz." },
      { wrong: "So, she worked hard, she passed.", right: "She worked hard, so she passed.", why: "'So' sebep ile sonuç arasında durur ('sonuç bağlacı')." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "Hangi cümlede noktalama ve bağlaç DOĞRU kullanılmıştır?",
        options: ["a) He didn't study, therefore he failed.", "b) He didn't study; therefore, he failed.", "c) He didn't study; so, he failed.", "d) Because he didn't study, therefore he failed."],
        answer: 1,
        explanation: "'; therefore,' resmi geçiş noktalama kuralına tam uygundur."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"The bus broke down, ____ we walked home.\" (tek virgüllü günlük cümle) boşluğuna hangisi uygundur?",
        options: ["a) therefore", "b) consequently", "c) so", "d) as a result"],
        answer: 2,
        explanation: "Tek virgülle iki cümleyi bağlayan sonuç bağlacı 'so'dur."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"Demand increased sharply. ____, prices rose.\" boşluğuna hangisi en uygun geçiş olur?",
        options: ["a) As a result", "b) Because", "c) Although", "d) Despite"],
        answer: 0,
        explanation: "Yeni cümlede sonuç bildiren geçiş: 'As a result,'."
      },
      {
        id: "4",
        type: "open",
        q: "\"Yağmur yağdı, bu yüzden taksiye bindik.\" cümlesini 'so' ile İngilizce yaz.",
        answer: "It rained, so we took a taxi. / It rained, so we got a taxi.",
        explanation: "Sebep + ', so' + sonuç."
      }
    ]
  },
  {
    id: 96,
    title: "\"GET\" Kullanımı",
    videoTitle: "\"GET\" Kullanımı Konu Anlatımı",
    videoId: "ozQcYJBXUhM",
    ready: true,
    mergedTips: ["Get (60 sn)"],
    logic: [
      "İngilizcede 'get' kelimesini tek bir Türkçe karşılıkla ararsanız kaybolursunuz — çünkü günlük konuşmanın İsviçre çakısıdır! 60 sn 'Get' ipucuyla birlikte tüm kullanımları 5 net çekirdek anlamda toplanır: (1) Almak / elde etmek / satın almak ('get a letter, get a job, get milk'), (2) BİR HÂLE DÖNÜŞMEK / 'become' ('get + sıfat': 'get tired, get dark, get angry, get married, get better'), (3) Ulaşmak / varmak ('get home, get to work'), (4) Anlamak ('I get it!' = Anladım!), (5) Edilgen / ettirgen ('get injured, get my hair cut').",
      "En hızlı sırrı şudur: 'get' kelimesinden sonra İSİM varsa büyük ihtimalle 'elde etmek / almak', SIFAT varsa 'hâline gelmek / olmak', YER varsa 'varmak / ulaşmak' anlamındadır!"
    ],
    table: {
      headers: ["Arkasındaki Yapı", "Anlamı", "Örnekler"],
      rows: [
        ["get + isim", "Almak / edinmek / satın almak", "get an email, get a ticket, get a good grade"],
        ["get + sıfat", "Dönüşmek / ... olmak (become)", "get tired, get cold, get dark, get ready"],
        ["get + to + yer", "Varmak / ulaşmak (home → 'to' yok!)", "get to the airport, get home"],
        ["get it / the joke", "Anlamak (günlük)", "Oh, now I get it!"],
        ["get + V3 / nesne + V3", "Edilgen veya ettirgen", "get stuck, get married, get my phone fixed"]
      ]
    },
    examples: [
      { en: "It's getting dark; we should head back.", tr: "Hava kararıyor; geri dönmeliyiz.", why: "'get + sıfat (dark)' = giderek o duruma dönüşmek." },
      { en: "What time did you get home last night?", tr: "Dün gece eve saat kaçta vardın?", why: "'Varmak' anlamında 'get home' ('to' kullanılmaz; diğer yerlerde 'get to the station')." },
      { en: "Oh, I finally get what you mean!", tr: "Ah, ne demek istediğini sonunda anladım!", why: "Günlük İngilizcede 'understand' yerine çok doğal 'get' kullanılır." },
      { en: "She got an invitation from a famous university.", tr: "Ünlü bir üniversiteden davetiye aldı.", why: "'get + isim' = almak / elde etmek." }
    ],
    mistakes: [
      { wrong: "I got to home at 8 p.m.", right: "I got home at 8 p.m.", why: "'Home' öncesinde 'to' edatı kullanılmaz ('get home')." },
      { wrong: "He is getting to angry.", right: "He is getting angry.", why: "'get + sıfat' arasında 'to' olmaz." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"Could you explain that again? I didn't ____ it.\" boşluğundaki 'get' ne anlama gelir?",
        options: ["a) satın almak", "b) anlamak", "c) varmak", "d) evlenmek"],
        answer: 1,
        explanation: "'didn't get it' = anlamadım."
      },
      {
        id: "2",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) We got to home very late.", "b) We got home very late.", "c) We got the station very late.", "d) She is getting to tired."],
        answer: 1,
        explanation: "'get home' ('to' yok), 'get TO the station' ('to' var), 'getting tired' ('to' yok)."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"My soup is ____ cold.\" boşluğunda 'soğuyor' anlamı hangisiyle verilir?",
        options: ["a) getting", "b) arriving", "c) taking", "d) buying"],
        answer: 0,
        explanation: "'get + sıfat (cold)' = soğumaya başlamak / soğumak."
      },
      {
        id: "4",
        type: "open",
        q: "\"Hazırlan! Geç kalıyoruz.\" cümlesini 'get ready' ile İngilizce yaz.",
        answer: "Get ready! We are running late. / Get ready! We're late. / Get ready! We are late. / Get ready! We're running late.",
        explanation: "'Get ready!' ('get + sıfat')."
      }
    ]
  },
  {
    id: 97,
    title: "In case (of) & In the event that",
    videoTitle: "In case (of) & In the event that Kullanımı #96",
    videoId: "pjESYX9aG1Y",
    ready: true,
    logic: [
      "Türkçede hem 'Yağmur yağarsa şemsiye alacağım' hem 'Olur da yağmur yağar diye şemsiye alacağım' çok yakındır ama İngilizcede 'if' ile 'in case' FARKLI eylem zamanını gösterir! 'If' = KOŞUL (önce yağmur yağar, SONRA eylemi yaparsın: 'I will buy an umbrella IF it rains'). 'In case' = TEDBİR ('olur da ... diye' — yağmur yağmadan ÖNCE tedbirini alırsın: 'I'll take an umbrella IN CASE it rains').",
      "Dilbilgisi kuralı: 'in case' arkasından tam cümle ('özne + fiil') gelir ve gelecek anlamı olsa bile 'will' gelmez (Simple Present veya geçmiş hikâyede Simple Past). Arkasından yalnızca İSİM geliyorsa 'of' eklenir: 'in case OF fire / emergency'. 'In the event that + özne + fiil' ise resmi metinlerde ve kurallarda 'if / in case' yerine kullanılan üst düzey kalıptır."
    ],
    table: {
      headers: ["Yapı", "Arkasından Ne Gelir?", "Örnek", "Anlam"],
      rows: [
        ["in case", "Özne + Fiil ('will' YOK!)", "Take a jacket in case it gets cold.", "Olur da soğur diye (tedbir)"],
        ["in case of", "İsim", "In case of fire, use the stairs.", "Yangın hâlinde (resmi tabela)"],
        ["in the event that", "Özne + Fiil (resmi)", "In the event that the flight is delayed...", "Olması durumunda"]
      ]
    },
    examples: [
      { en: "I wrote down his address in case I forgot it.", tr: "Unuturum diye adresini bir kenara yazdım.", why: "Geçmişte alınan tedbir: 'in case' + Simple Past ('forgot')." },
      { en: "Let's buy extra water in case guests arrive early.", tr: "Olur da misafirler erken gelir diye fazladan su alalım.", why: "Geleceğe dair tedbir; 'in case' sonrasında 'will' kullanılmaz ('arrive')." },
      { en: "In case of an emergency, press the red button.", tr: "Acil bir durumda kırmızı düğmeye basın.", why: "Arkasında isim ('an emergency') olduğu için 'in case OF'." },
      { en: "In the event that you lose your passport, contact the embassy.", tr: "Pasaportunuzu kaybetmeniz durumunda elçilikle iletişime geçin.", why: "Resmi kurallarda kullanılan 'in the event that' kalıbı." }
    ],
    mistakes: [
      { wrong: "Take an umbrella in case it will rain.", right: "Take an umbrella in case it rains.", why: "'in case' yan cümlesinde gelecek anlamında 'will' kullanılmaz." },
      { wrong: "In case fire, break the glass.", right: "In case of fire, break the glass.", why: "Doğrudan isim ('fire') geliyorsa 'of' zorunludur." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"I'll bring some extra cash ____ the shop doesn't take cards.\" boşluğuna hangisi EN uygundur?",
        options: ["a) in case", "b) in case of", "c) despite", "d) therefore"],
        answer: 0,
        explanation: "Önceden tedbir + tam cümle → 'in case'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"____ bad weather, the concert will move indoors.\" boşluğuna hangisi gelmelidir?",
        options: ["a) In case", "b) In case of", "c) In the event that", "d) So that"],
        answer: 1,
        explanation: "Arkasında sadece isim tamlaması ('bad weather') var → 'In case of'."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) Call me in case you will need help.", "b) Save the file in case the computer crashes.", "c) In case of it rains, take a taxi.", "d) In case of emergency, calling 112."],
        answer: 1,
        explanation: "'in case + Simple Present (crashes)' doğru tedbir cümlesidir."
      },
      {
        id: "4",
        type: "open",
        q: "\"Acıkırım diye bir sandviç aldım.\" cümlesini 'in case' ile İngilizce yaz.",
        answer: "I bought a sandwich in case I got hungry. / I took a sandwich in case I got hungry. / I brought a sandwich in case I got hungry.",
        explanation: "Geçmiş tedbir: 'in case I got hungry' (Simple Past)."
      }
    ]
  },
  {
    id: 98,
    title: "So that & In order that",
    videoTitle: "So that, In order that Konu Anlatımı #97",
    videoId: "58D1fdO1CV8",
    ready: true,
    logic: [
      "Amaç ('... olsun diye / ... yapabilsin diye') bildirirken iki temel yol vardır: (1) İki yarıda ÖZNE AYNIYSA kısa yol kullanılır: 'to / in order to / so as to + V1' ('I woke up early to catch the bus'). (2) İki yarıda ÖZNE FARKLIYSA veya modal ('can / could / will / would') vurgulamak istiyorsanız tam amaç cümlesi kullanılır: 'so that / in order that + Özne + modal + V1' ('I spoke slowly SO THAT everyone COULD understand').",
      "Sakın Konu #86'daki 'so ... that' (sonuç: 'o kadar ... ki') ile karıştırma! 'so ... that' arasına sıfat/zarf girer; 'so that' ise bitişik durur ve AMAÇ bildirir. Zaman uyumu: ana cümle şimdiki/gelecekse 'can / will', geçmişse 'could / would' seçilir."
    ],
    table: {
      headers: ["Kalıp", "Arkasından Ne Gelir?", "Örnek"],
      rows: [
        ["to / in order to / so as to", "V1 (aynı özne, kısa)", "She studies hard in order to pass."],
        ["so that / in order that (şimdi/gelecek)", "Özne + can / will / may + V1", "Write it down so that you won't forget."],
        ["so that / in order that (geçmiş)", "Özne + could / would + V1", "I left early so that I could catch it."]
      ]
    },
    examples: [
      { en: "I left the door unlocked so that my sister could get in.", tr: "Kız kardeşim içeri girebilsin diye kapıyı kilitlemeden bıraktım.", why: "Özneler farklı ('I' vs 'my sister') ve ana fiil geçmiş ('left') → 'so that ... could get in'." },
      { en: "We should book early in order that we can get good seats.", tr: "İyi koltuklar alabilelim diye erken rezervasyon yapmalıyız.", why: "'In order that' = 'so that'in daha resmi karşılığıdır; şimdiki/gelecek → 'can'." },
      { en: "Turn down the TV so that the baby won't wake up.", tr: "Bebek uyanmasın diye televizyonun sesini kıs.", why: "Olumsuz amaçta 'won't / can't / wouldn't' kullanılır." },
      { en: "He saved money for a year to buy a laptop.", tr: "Dizüstü bilgisayar almak için bir yıl para biriktirdi.", why: "İki eylemin öznesi aynı ('He') → kısa 'to + V1' çok daha doğaldır." }
    ],
    mistakes: [
      { wrong: "I spoke clearly so that everyone can understand. (geçmiş 'spoke'!)", right: "I spoke clearly so that everyone could understand.", why: "Ana fiil geçmiş ('spoke') olduğunda amaç cümlesinde 'can' yerine 'could' gelir." },
      { wrong: "She went out so that buy milk.", right: "She went out to buy milk. / so that she could buy milk.", why: "'So that' arkasından yalın fiil değil tam cümle (özne + modal + V1) ister." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"He turned off his phone ____ nobody would disturb him.\" boşluğuna hangisi uygundur?",
        options: ["a) in order to", "b) so that", "c) because of", "d) despite"],
        answer: 1,
        explanation: "Arkasında özne + modal ('nobody would disturb') var → 'so that'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"She walked quietly so that she ____ wake the children.\" boşluğuna hangisi gelmelidir?",
        options: ["a) won't", "b) wouldn't", "c) can't", "d) doesn't"],
        answer: 1,
        explanation: "Ana cümle geçmiş ('walked') → geçmiş uyumlu olumsuz modal 'wouldn't'."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) I studied hard so that pass the test.", "b) I studied hard in order to pass the test.", "c) I study hard in order that to pass.", "d) She spoke loud so that hear her."],
        answer: 1,
        explanation: "Aynı özne + kısa amaç: 'in order to + V1'."
      },
      {
        id: "4",
        type: "open",
        q: "\"Herkes anlayabilsin diye yavaş konuştum.\" cümlesini 'so that' ile İngilizce yaz.",
        answer: "I spoke slowly so that everyone could understand. / I spoke slowly so that everybody could understand.",
        explanation: "'I spoke slowly' (geçmiş) + 'so that everyone/everybody could understand.'"
      }
    ]
  },
  {
    id: 99,
    title: "If, Even if, Whether",
    videoTitle: "If, Even if, Whether Konu Anlatımı #98",
    videoId: "kp90EkPePn4",
    ready: true,
    logic: [
      "Hepsi Türkçede 'eğer / -se / -ip -mediği' gibi yakın çevrilebilir ama üçünün mantığı birbirinden keskindir: 'if' normal koşulu bildirir ('Yağmur yağarsa maçı iptal ederiz' — yağmur sonucu DEĞİŞTİRİR). 'even if' ('... olsa BİLE') ise sonucun DEĞİŞMEYECEĞİNİ vurgular ('Yağmur yağsa BİLE oynayacağız').",
      "'whether' ise bir koşul değil, İKİ SEÇENEK / BELİRSİZLİK ('-ip -mediği / ya da') bildirir ('Whether he comes or not doesn't matter'). Ayrıca üç yerde 'if' yasaktır ve 'whether' ZORUNLUDUR: (1) Edatlardan sonra ('It depends on whether we finish'), (2) 'to V1' öncesinde ('I can't decide whether to stay or leave'), (3) Cümlenin öznesi konumunda en başta ('Whether it's true isn't clear')."
    ],
    table: {
      headers: ["Kelime", "Mantık / Anlam", "Örnek", "Zorunlu Olduğu Yer"],
      rows: [
        ["if", "Normal koşul (sonucu etkiler)", "If it rains, we'll stay inside.", "Standart şart cümleleri"],
        ["even if", "Zıt koşul ('... olsa BİLE')", "Even if it rains, we'll play.", "Sonuç her türlü aynı!"],
        ["whether", "Belirsizlik ('-ip -mediği / or not')", "I don't know whether to go.", "Edat sonrası, 'to V1' önü, özne başı"]
      ]
    },
    examples: [
      { en: "Even if you offer me double the salary, I won't take that job.", tr: "Bana iki kat maaş teklif etsen bile o işi kabul etmeyeceğim.", why: "Sonuç ('won't take') her koşulda değişmeyecektir → 'even if'." },
      { en: "It depends on whether we can find cheap tickets.", tr: "Ucuz bilet bulup bulamayacağımıza bağlı.", why: "'On' edatından sonra 'if' kullanılamaz; 'whether' zorunludur." },
      { en: "She couldn't decide whether to accept the offer or wait.", tr: "Teklifi kabul edip etmemeye karar veremedi.", why: "'to + V1' ('to accept') öncesinde 'if' değil 'whether' gelir." },
      { en: "If you heat water to 100°C, it boils.", tr: "Suyu 100°C'ye ısıtırsan kaynar.", why: "Koşul doğrudan sonucu belirler → 'if'." }
    ],
    mistakes: [
      { wrong: "I haven't decided if to buy it or not.", right: "I haven't decided whether to buy it or not.", why: "'to + V1' öncesinde her zaman 'whether' kullanılır." },
      { wrong: "Success depends on if you work hard.", right: "Success depends on whether you work hard.", why: "Edat ('on') arkasından 'if' değil 'whether' gelir." },
      { wrong: "If he apologized, I still wouldn't forgive him. (vurgu eksik)", right: "Even if he apologized, I still wouldn't forgive him.", why: "'... olsa BİLE' vurgusunu 'even if' verir." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"I don't know ____ to take the bus or walk.\" boşluğuna hangisi zorunludur?",
        options: ["a) if", "b) even if", "c) whether", "d) unless"],
        answer: 2,
        explanation: "'to + V1' öncesinde yalnızca 'whether' kullanılır."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"Our plan depends on ____ the weather improves.\" boşluğuna hangisi uygundur?",
        options: ["a) if", "b) whether", "c) even if", "d) because"],
        answer: 1,
        explanation: "'On' edatından sonra 'if' yasaktır → 'whether'."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"____ it's freezing outside, he still swims in the sea every morning!\" boşluğuna en doğal hangisi gelir?",
        options: ["a) Whether", "b) Even if", "c) Unless", "d) Because"],
        answer: 1,
        explanation: "Hava dondurucu olsa BİLE sonuç değişmiyor → 'Even if'."
      },
      {
        id: "4",
        type: "open",
        q: "\"Geç kalsak bile gitmek zorundayız.\" cümlesini 'even if' ile İngilizce yaz.",
        answer: "Even if we are late, we have to go. / Even if we're late, we have to go. / We have to go even if we are late. / Even if we are late, we must go.",
        explanation: "'Even if we are late, we have to / must go.'"
      }
    ]
  },
  {
    id: 100,
    title: "Noun Clause",
    videoTitle: "Noun Clause Konu Anlatımı #99",
    videoId: "JPn19ZDOgRw",
    ready: true,
    logic: [
      "Noun Clause (İsim Cümleciği), koca bir cümleyi tek bir İSİM gibi kullanma sanatıdır! Tıpkı 'I know the truth' derken 'the truth' bir isim/nesneyse, 'I know THAT SHE IS HONEST' cümlesinde altını çizdiğimiz yan cümlenin TAMAMI 'know' fiilinin nesnesidir. Aynı şekilde cümlenin öznesi de olabilir: 'What you said surprised everyone.'",
      "Üç bağlayıcı ailesi vardır: (1) 'that' (bildirme: '...-dığını / ...-mesi', nesne konumunda çoğu zaman düşebilir), (2) 'if / whether' ('-ip -mediğini'), (3) Wh- kelimeleri ('what, where, when, why, who, how'). Demir kural: Noun Clause içinde ASLA soru devrikliği ve 'do / does / did' kullanılmaz — sıra daima 'Özne + Fiil'dir ('I don't know what time it is', 'what time is it' YANLIŞ!)."
    ],
    table: {
      headers: ["Bağlayıcı", "Görevi", "Örnek"],
      rows: [
        ["that", "Bildirme cümlesini isimleştirir", "I believe (that) he will succeed."],
        ["if / whether", "Evet/Hayır belirsizliği", "I wonder whether she'll come."],
        ["Wh- kelimesi", "Bilgi boşluğu (düz sıra!)", "What she told me made me happy."],
        ["Özne konumunda", "Başta yer alır + TEKİL fiil", "That he lied is obvious. / Where he lives is unknown."]
      ]
    },
    examples: [
      { en: "What you need right now is a good rest.", tr: "Şu an ihtiyacın olan şey iyi bir dinlenme.", why: "'What you need right now' cümlenin öznesi olan bir Noun Clause'dur (tekil fiil 'is')." },
      { en: "Nobody knows why the meeting was canceled.", tr: "Kimse toplantının neden iptal edildiğini bilmiyor.", why: "Wh- sonrası soru devrikliği yok: 'why the meeting was canceled'." },
      { en: "That she passed without studying surprised us all.", tr: "Çalışmadan geçmesi hepimizi şaşırttı.", why: "Cümlenin öznesi olan 'that' başta yer aldığında ASLA düşürülemez." },
      { en: "Can you remember where you parked the car?", tr: "Arabayı nereye park ettiğini hatırlayabiliyor musun?", why: "'where did you park' değil düz 'where you parked'." }
    ],
    mistakes: [
      { wrong: "I don't know where does he live.", right: "I don't know where he lives.", why: "Noun Clause içinde 'do/does/did' ve soru devrikliği kullanılmaz." },
      { wrong: "He lied surprised everyone.", right: "That he lied surprised everyone.", why: "Özne konumundaki bildirme cümleciğinin başındaki 'that' düşürülemez." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"Nobody knows when ____.\" boşluğuna hangisi doğrudur?",
        options: ["a) will the train arrive", "b) the train will arrive", "c) does the train arrive", "d) arrives the train"],
        answer: 1,
        explanation: "Noun Clause düz 'özne + fiil' sırasını ister → 'the train will arrive'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"____ he said yesterday hurt my feelings.\" boşluğuna hangisi uygundur?",
        options: ["a) What", "b) Which", "c) Where", "d) Why did"],
        answer: 0,
        explanation: "'söylediği şey' = 'What he said'."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) Tell me what time is it.", "b) I don't know whether she likes jazz.", "c) She forgot where did she put it.", "d) Did he passed is unclear."],
        answer: 1,
        explanation: "'whether + özne + fiil' doğru Noun Clause sırasıdır."
      },
      {
        id: "4",
        type: "open",
        q: "\"Onun nerede yaşadığını bilmiyorum.\" (erkek) cümlesini İngilizce yaz.",
        answer: "I don't know where he lives. / I do not know where he lives.",
        explanation: "'I don't know + where he lives' (düz sıra, 'does' yok)."
      }
    ]
  },
  {
    id: 101,
    title: "İngilizcede Edat Alan Fiiller",
    videoTitle: "İngilizcede Edat Alan Fiiller",
    videoId: "BTsKkiQXyrk",
    ready: true,
    logic: [
      "Türkçede 'müzik dinlemek' (edatsız) deriz ama İngilizcede 'listen TO music' demek zorundayız. Tersine Türkçede 'biriyle evlenmek', 'bir konu hakkında tartışmak' deriz ama İngilizcede 'marry someone' ve 'discuss a topic' EDATSIZDIR! Bu yüzden edatları Türkçeden çevirmek en sık yapılan hatadır.",
      "Pratik yöntem: fiili tek başına değil 'küçük paket' olarak öğrenin ('wait FOR', 'depend ON', 'listen TO', 'consist OF', 'apologize TO someone FOR something', 'succeed IN', 'belong TO', 'agree WITH someone / ON a topic', 'insist ON'). Aynı derecede önemli ikinci liste ise HİÇ EDAT ALMAYAN fiillerdir: 'discuss, enter, marry, visit, answer, reach'."
    ],
    table: {
      headers: ["Edat Alan Fiiller (Paket)", "Örnek", "Edat ALMAYAN Fiiller (Tuzak!)"],
      rows: [
        ["listen TO / belong TO", "Listen to me. / It belongs to Ali.", "discuss ('discuss about' YASAK!)"],
        ["wait FOR / apologize FOR", "Wait for the bus. / Apologize for being late.", "marry ('marry with' YASAK!)"],
        ["depend ON / insist ON", "It depends on the weather.", "enter ('enter into a room' YASAK!)"],
        ["consist OF / succeed IN", "It consists of 3 parts. / She succeeded in passing.", "reach / answer / visit (direkt nesne!)"],
        ["agree WITH (kişi) / ON (konu)", "I agree with you on this point.", ""]
      ]
    },
    examples: [
      { en: "Everything depends on your effort.", tr: "Her şey senin çabana bağlı.", why: "'Depend' fiili her zaman 'on' edatıyla eşleşir ('depends to/from' denmez!)." },
      { en: "We discussed the budget for an hour.", tr: "Bir saat boyunca bütçeyi tartıştık.", why: "'Discuss' doğrudan nesne alır; 'about' eklenmez." },
      { en: "She apologized to the teacher for arriving late.", tr: "Geç geldiği için öğretmenden özür diledi.", why: "'apologize TO someone FOR something' iki edatlı klasik pakettir." },
      { en: "He succeeded in solving the problem on his first try.", tr: "İlk denemesinde problemi çözmeyi başardı.", why: "'Succeed in' + V-ing ('solving')." }
    ],
    mistakes: [
      { wrong: "Let's discuss about the plan.", right: "Let's discuss the plan.", why: "'Discuss' = 'talk about'; kendi başına 'about' almaz." },
      { wrong: "She married with a doctor.", right: "She married a doctor. / She is married to a doctor.", why: "Aktif fiil 'marry' edatsızdır ('with' yok)." },
      { wrong: "I am listening music.", right: "I am listening to music.", why: "'Listen' arkasında nesne varsa mutlaka 'to' ister." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"The test consists ____ fifty multiple-choice questions.\" boşluğuna hangisi uygundur?",
        options: ["a) from", "b) of", "c) with", "d) in"],
        answer: 1,
        explanation: "'consist of' = ...-den oluşmak."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"I agree ____ you, and I hope you succeed ____ your new job.\" boşlukları hangisiyle dolar?",
        options: ["a) to / on", "b) with / in", "c) on / at", "d) with / for"],
        answer: 1,
        explanation: "Kişiyle aynı fikirde olmak: 'agree with'; başarmak: 'succeed in'."
      },
      {
        id: "3",
        type: "mcq",
        q: "Hangi cümle DOĞRUDUR?",
        options: ["a) We discussed about the movie.", "b) She entered the room quietly.", "c) He is waiting the bus.", "d) It depends from you."],
        answer: 1,
        explanation: "'Enter' (bir yere girmek) edat almaz; diğerlerinde about/for/on hatalıdır."
      },
      {
        id: "4",
        type: "open",
        q: "\"Müzik dinlemeyi seviyorum.\" cümlesini 'listen to' ile İngilizce yaz.",
        answer: "I like listening to music. / I love listening to music.",
        explanation: "'listen TO music' ('to' unutulmaz!)."
      }
    ]
  },
  {
    id: 102,
    title: "What to, Where to & Wherever, Whenever",
    videoTitle: "What to, Where to... & Wherever, Whenever... Konu Anlatımı #100",
    videoId: "eQccBqtagic",
    ready: true,
    logic: [
      "Son konumuz İngilizceye akıcılık ve doğal ritim katan iki kompakt yapıdır! (1) 'Wh- kelimesi + to V1': Noun Clause içinde özne aynıysa koca bir yan cümle kurmak yerine 'what to do, where to go, how to fix it, when to leave, which one to buy' gibi jilet gibi kısa bir kalıp kullanılır! ('I don't know what I should do' = 'I don't know WHAT TO DO'). Küçük istisna: 'why to V1' kullanılmaz!",
      "(2) '-ever' ailesi ('whatever, whoever, wherever, whenever, however'): Türkçedeki 'her ne / her kim / her nerede / her ne zaman / her ne kadar' anlamlarını verir — yani 'fark etmez, hangisi/neresi/ne zaman olursa olsun' vurgusu taşır ('Call me whenever you need help' = ne zaman yardıma ihtiyacın olursa ara; 'Wherever you go, stay safe' = nereye gidersen git)."
    ],
    table: {
      headers: ["Yapı", "Anlamı", "Örnek"],
      rows: [
        ["what / where / how / when + to V1", "ne yapacağını / nereye gideceğini / nasıl...", "Can you show me how to use this app?"],
        ["whatever", "her ne (olursa olsun)", "Order whatever you like."],
        ["whoever", "her kim (olursa olsun)", "Whoever finishes first wins a prize."],
        ["wherever / whenever", "her nerede / her ne zaman", "Sit wherever you want. / Come whenever you're free."],
        ["however + sıfat/zarf", "her ne kadar ... olursa olsun", "However hard I tried, it wouldn't open."]
      ]
    },
    examples: [
      { en: "I really don't know what to wear to the wedding.", tr: "Düğünde ne giyeceğimi gerçekten bilmiyorum.", why: "'what I should wear' yerine kısa ve doğal 'what to wear' kullanılır." },
      { en: "Please tell me where to sign.", tr: "Lütfen nereyi imzalayacağımı söyle.", why: "'Wh- word + to V1' talimat ve günlük konuşmada çok yaygındır." },
      { en: "You can visit us whenever you are in town.", tr: "Şehre ne zaman gelirsen bizi ziyaret edebilirsin.", why: "'Her ne zaman' (zaman fark etmeksizin) = 'whenever'." },
      { en: "However expensive it is, they always buy the latest model.", tr: "Her ne kadar pahalı olursa olsun hep en son modeli alıyorlar.", why: "'however + sıfat' = 'ne kadar ... olursa olsun'." }
    ],
    mistakes: [
      { wrong: "I don't know how fix this printer.", right: "I don't know how to fix this printer.", why: "Wh- kelimesiyle fiil arasında 'to' zorunludur: 'how to fix'." },
      { wrong: "I didn't understand why to go there.", right: "I didn't understand why I should go there.", why: "'why' kelimesiyle 'to + V1' kalıbı kullanılmaz; tam cümle gerekir." }
    ],
    questions: [
      {
        id: "1",
        type: "mcq",
        q: "\"Could you show me ____ to turn on this machine?\" boşluğuna hangisi uygundur?",
        options: ["a) what", "b) how", "c) why", "d) whoever"],
        answer: 1,
        explanation: "Yöntem/nasıl yapılacağı → 'how to turn on'."
      },
      {
        id: "2",
        type: "mcq",
        q: "\"You can call me ____ you need advice.\" (ne zaman istersen) boşluğuna hangisi gelmelidir?",
        options: ["a) wherever", "b) whoever", "c) whenever", "d) whatever"],
        answer: 2,
        explanation: "'her ne zaman' = 'whenever'."
      },
      {
        id: "3",
        type: "mcq",
        q: "\"____ broke the vase must pay for it.\" (her kim kırdıysa) boşluğuna hangisi doğrudur?",
        options: ["a) Whatever", "b) Whoever", "c) Wherever", "d) Whenever"],
        answer: 1,
        explanation: "'her kim' = 'Whoever'."
      },
      {
        id: "4",
        type: "open",
        q: "\"Ne yapacağımı bilmiyorum.\" cümlesini 'what to' ile İngilizce yaz.",
        answer: "I don't know what to do. / I do not know what to do.",
        explanation: "'I don't know + what to do.'"
      }
    ]
  }
];
