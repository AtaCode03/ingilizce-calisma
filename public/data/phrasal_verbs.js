/* =====================================================================
   Phrasal Verbs — Konu Anlatımı'ndan ayrı tek üst başlık.
   10 temel parçacık mantığı + 37 özgün oynatma listesi grubu + 12 soru.
   ===================================================================== */
window.PHRASAL_VERBS = {
  particles: [
    { particle: "up", coreIdea: "Yukarı / Tamamlama / Artış", metaphor: "Bir işi sonuna kadar bitirmek, seviyeyi artırmak veya ortaya çıkarmak.", examples: ["clean up (iyice temizle)", "drink up (sonuna kadar iç)", "turn up (sesi aç / çıkagel)"] },
    { particle: "down", coreIdea: "Aşağı / Azalma / Durdurma", metaphor: "Sayıyı, sesi, enerjiyi indirmek ya da bir şeyi kapatıp yazıya geçirmek.", examples: ["cut down (azaltmak)", "calm down / shut down (durdur)", "take down (not almak)"] },
    { particle: "out", coreIdea: "Dışarı / Ortaya Çıkarma / Tükenme", metaphor: "İçeriden dışarı çıkarmak, sırrı çözmek ya da mevcut kaynağı bitirmek.", examples: ["find out (öğrenmek)", "figure out (çözmek)", "run out of (tüketmek)"] },
    { particle: "off", coreIdea: "Ayrılma / İptal / Kapatma", metaphor: "Teması kesmek, bir planı bozmak ya da yerinden kalkıp ayrılmak.", examples: ["call off (iptal etmek)", "take off (havalanmak / çıkarmak)", "turn off (kapatmak)"] },
    { particle: "on", coreIdea: "Üzerinde / Devam / Açma", metaphor: "Temas kurmak, elektrik/etkileşim başlatmak veya eylemi sürdürmek.", examples: ["carry on (devam etmek)", "go on (sürdürmek)", "turn on (açmak)"] },
    { particle: "in / into", coreIdea: "İçeri / Dönüşüm / Katılım", metaphor: "Bir ortama girmek, başka bir hâle dönüşmek ya da bilgi/form doldurmak.", examples: ["fill in (doldurmak)", "break into (zorla girmek)", "turn into (dönüşmek)"] },
    { particle: "away", coreIdea: "Uzağa / Kaybolma / Uzaklaşma", metaphor: "Gözden veya elden uzaklaştırmak, kurtulmak.", examples: ["throw away (çöpe atmak)", "run away (kaçmak)", "give away (bağışlamak / sırrı ele vermek)"] },
    { particle: "back", coreIdea: "Geri / Karşılık Verme", metaphor: "Eski konuma dönmek veya gelen eyleme tepki göstermek.", examples: ["call back (geri aramak)", "fight back (karşı koymak)", "get back (geri dönmek)"] },
    { particle: "over", coreIdea: "Üzerinden / Devralma / Gözden Geçirme", metaphor: "Bir engeli aşmak, kontrolü başkasına geçirmek veya baştan sona bakmak.", examples: ["get over (atlatmak)", "take over (devralmak)", "think over (etraflıca düşünmek)"] },
    { particle: "through", coreIdea: "İçinden Geçme / Bitirme", metaphor: "Zor bir sürecin başından sonuna kadar yürüyüp çıkmak.", examples: ["get through (ulaşmak / atlatmak)", "break through (aşmak)", "follow through (sonunu getirmek)"] }
  ],
  groups: [
    {
      groupId: 1, label: "1/38 · Account / Add / Ask", videoId: "IGez3DcVTnM",
      items: [
        { pv: "account for", particle: "for", tr: "açıklamak, oluşturmak", logic: "Bir oranın veya olayın hesabını/sebebini vermek", ex: "How do you account for this mistake?", exTr: "Bu hatayı nasıl açıklıyorsun?" },
        { pv: "add up", particle: "up", tr: "mantıklı gelmek, toplanmak", logic: "Parçalar bir araya gelip bütün oluşturur", ex: "His story doesn't add up.", exTr: "Hikayesi mantıklı gelmiyor." },
        { pv: "ask around", particle: "around", tr: "etraftan sorup soruşturmak", logic: "Çevredeki insanlara tek tek sormak", ex: "I'll ask around for a good mechanic.", exTr: "İyi bir tamirci için etrafa soracağım." },
        { pv: "ask for", particle: "for", tr: "istemek, talep etmek", logic: "Bir şeyin amacı için istemek", ex: "She asked for help.", exTr: "Yardım istedi." },
        { pv: "ask in", particle: "in", tr: "içeri davet etmek", logic: "Dışarıdakini içeri çağırmak", ex: "He didn't even ask us in.", exTr: "Bizi içeri bile davet etmedi." },
        { pv: "ask out", particle: "out", tr: "çıkma teklif etmek, dışarı davet etmek", logic: "Biriyle dışarıya çıkmayı istemek", ex: "Tom asked her out to dinner.", exTr: "Tom onu akşam yemeğine davet etti." }
      ]
    },
    {
      groupId: 2, label: "2/38 · Back / Bail / Black / Blow", videoId: "U1c3rb2xIm8",
      items: [
        { pv: "back away", particle: "away", tr: "geri çekilmek", logic: "Tehlikeden uzağa doğru geri adım atmak", ex: "The crowd backed away from the fire.", exTr: "Kalabalık ateşten geri çekildi." },
        { pv: "back off", particle: "off", tr: "geri durmak, vazgeçmek", logic: "Baskıdan veya tartışmadan çekilmek", ex: "Tell him to back off.", exTr: "Ona geri durmasını söyle." },
        { pv: "back up", particle: "up", tr: "desteklemek, yedeklemek", logic: "Arkadan destek verip sağlamlaştırmak", ex: "Back up your files regularly.", exTr: "Dosyalarını düzenli yedekle." },
        { pv: "bail out", particle: "out", tr: "zor durumdan kurtarmak", logic: "Suyun/sorunun içinden dışarı çekip çıkarmak", ex: "The bank was bailed out.", exTr: "Banka kurtarıldı." },
        { pv: "black out", particle: "out", tr: "bayılmak, elektrikler kesilmek", logic: "Işığın veya bilincin tamamen dışarı çıkması", ex: "The whole city blacked out.", exTr: "Tüm şehirde elektrikler kesildi." },
        { pv: "blow away", particle: "away", tr: "çok etkilemek, uçurmak", logic: "Aklı başından alıp uzağa savurmak", ex: "That movie blew me away.", exTr: "O film beni çok etkiledi." },
        { pv: "blow up", particle: "up", tr: "patlamak, öfkeden köpürmek", logic: "Basıncın yukarı doğru fırlaması", ex: "My dad blew up when he saw the bill.", exTr: "Babam faturayı görünce öfkelendi." }
      ]
    },
    {
      groupId: 3, label: "3/38 · Break", videoId: "ECkNYs-qK2M",
      items: [
        { pv: "break away", particle: "away", tr: "kopup ayrılmak", logic: "Bağlı olduğu gruptan uzağa kaçmak", ex: "A few runners broke away from the pack.", exTr: "Birkaç koşucu gruptan koptu." },
        { pv: "break down", particle: "down", tr: "bozulmak, yıkılıp ağlamak", logic: "Sistemin aşağı çökmesi", ex: "Our car broke down on the highway.", exTr: "Arabamız otoyolda bozuldu." },
        { pv: "break into", particle: "into", tr: "zorla içeri girmek", logic: "Engeli kırıp içeri dalmak", ex: "Someone broke into the office.", exTr: "Biri ofise zorla girdi." },
        { pv: "break out", particle: "out", tr: "patlak vermek, firar etmek", logic: "Savaştan/hapisten dışarı taşmak", ex: "A fire broke out at night.", exTr: "Gece yangın çıktı." },
        { pv: "break through", particle: "through", tr: "engeli aşmak", logic: "Engelin içinden geçip çıkmak", ex: "Scientists broke through with a new cure.", exTr: "Bilim insanları yeni bir tedaviyle çığır açtı." },
        { pv: "break up", particle: "up", tr: "ayrılmak, dağılmak", logic: "Bir ilişki veya grubun parçalara ayrılması", ex: "They broke up last month.", exTr: "Geçen ay ayrıldılar." }
      ]
    },
    {
      groupId: 4, label: "4/38 · Bring", videoId: "M1FjAyLNXMw",
      items: [
        { pv: "bring about", particle: "about", tr: "sebep olmak, yol açmak", logic: "Bir değişimi meydana getirmek", ex: "New laws brought about big changes.", exTr: "Yeni yasalar büyük değişikliklere yol açtı." },
        { pv: "bring along", particle: "along", tr: "yanında getirmek", logic: "Yol boyunca beraberinde taşımak", ex: "Bring your friend along.", exTr: "Arkadaşını da yanında getir." },
        { pv: "bring around", particle: "around", tr: "ikna etmek, ayıltmak", logic: "Kişiyi etrafından dolaştırıp senin fikrine getirmek", ex: "We finally brought him around.", exTr: "Sonunda onu ikna ettik." },
        { pv: "bring forward", particle: "forward", tr: "öne almak (tarih/fikir)", logic: "Zamanı veya konuyu ileri çekmek", ex: "They brought the meeting forward.", exTr: "Toplantıyı öne aldılar." },
        { pv: "bring out", particle: "out", tr: "ortaya çıkarmak, piyasaya sürmek", logic: "İçerideki özelliği dışarı göstermek", ex: "She brings out the best in me.", exTr: "Bendeki en iyiyi ortaya çıkarıyor." },
        { pv: "bring up", particle: "up", tr: "yetiştirmek, gündeme getirmek", logic: "Çocuğu büyütmek veya konuyu yukarı taşımak", ex: "Don't bring up politics.", exTr: "Siyaset konusunu açma." }
      ]
    },
    {
      groupId: 5, label: "5/38 · Buckle / Bump / Burn / Burst / Call", videoId: "2ySAfSfT_HY",
      items: [
        { pv: "buckle up", particle: "up", tr: "kemeri bağlamak", logic: "Kemeri tamamen sabitlemek", ex: "Please buckle up.", exTr: "Lütfen kemerinizi bağlayın." },
        { pv: "bump into", particle: "into", tr: "tesadüfen karşılaşmak", logic: "Birine aniden çarpıvermek", ex: "I bumped into Ali downtown.", exTr: "Şehir merkezinde Ali'ye rastladım." },
        { pv: "burn down", particle: "down", tr: "yanıp kül olmak", logic: "Yapının yanarak aşağı çökmesi", ex: "The old barn burned down.", exTr: "Eski ahır yanıp kül oldu." },
        { pv: "burst into", particle: "into", tr: "aniden başlamak (gülme/ağlama)", logic: "Bir duygunun içine patlayarak girmek", ex: "She burst into tears.", exTr: "Birden ağlamaya başladı." },
        { pv: "call back", particle: "back", tr: "geri aramak", logic: "Gelen aramaya geri dönüş yapmak", ex: "I'll call you back in ten minutes.", exTr: "On dakika sonra seni geri arayacağım." },
        { pv: "call for", particle: "for", tr: "gerektirmek, çağrı yapmak", logic: "Bir durumun çözüm talep etmesi", ex: "This situation calls for patience.", exTr: "Bu durum sabır gerektiriyor." }
      ]
    },
    {
      groupId: 6, label: "6/38 · Call off / Carry / Catch / Check", videoId: "wLpEbV3rTZc",
      items: [
        { pv: "call off", particle: "off", tr: "iptal etmek", logic: "Planı görevden kesip ayırmak", ex: "They called off the match due to rain.", exTr: "Yağmur nedeniyle maçı iptal ettiler." },
        { pv: "carry on", particle: "on", tr: "devam etmek", logic: "Aynı çizgide ileri taşımak", ex: "Carry on with your work.", exTr: "İşine devam et." },
        { pv: "carry out", particle: "out", tr: "yürütmek, gerçekleştirmek", logic: "Planı dış dünyada uygulamak", ex: "They carried out an experiment.", exTr: "Bir deney gerçekleştirdiler." },
        { pv: "catch up", particle: "up", tr: "yetişmek, arayı kapatmak", logic: "Geriden gelip seviyeyi yukarı çekmek", ex: "I need to catch up on my reading.", exTr: "Okumalarımda arayı kapatmalıyım." },
        { pv: "check in", particle: "in", tr: "giriş yapmak (otel/uçuş)", logic: "Kayıt olup içeri girmek", ex: "We checked in at 3 p.m.", exTr: "Saat 15.00'te otele giriş yaptık." },
        { pv: "check out", particle: "out", tr: "çıkış yapmak, göz atmak", logic: "Ayrılmak veya inceleyip dışarı bakmak", ex: "Check out this website.", exTr: "Şu web sitesine bir göz at." }
      ]
    },
    {
      groupId: 7, label: "7/38 · Cheer / Chicken / Chill / Chop / Clean", videoId: "8SW6qwei21s",
      items: [
        { pv: "cheer up", particle: "up", tr: "neşelenmek, moral vermek", logic: "Ruh hâlini yukarı kaldırmak", ex: "Cheer up! Everything will be fine.", exTr: "Neşelen! Her şey düzelecek." },
        { pv: "chicken out", particle: "out", tr: "korkup vazgeçmek", logic: "Korkudan işin dışına kaçmak", ex: "He chickened out at the last minute.", exTr: "Son dakikada korkup vazgeçti." },
        { pv: "chill out", particle: "out", tr: "rahatlamak, sakinleşmek", logic: "Gerginliği dışarı atıp soğumak", ex: "Just chill out for a while.", exTr: "Biraz rahatla." },
        { pv: "chop down", particle: "down", tr: "kesip devirmek (ağaç)", logic: "Ağacı aşağı doğru devirmek", ex: "They chopped down the old tree.", exTr: "Eski ağacı kestiler." },
        { pv: "clean out", particle: "out", tr: "içini boşaltıp temizlemek", logic: "Dolap/oda içindekileri dışarı çıkarmak", ex: "I cleaned out my closet.", exTr: "Dolabımı tamamen temizledim." },
        { pv: "clean up", particle: "up", tr: "iyice temizlemek, toplamak", logic: "Temizliği tamamen bitirmek", ex: "Clean up your room.", exTr: "Odanı iyice topla." }
      ]
    },
    {
      groupId: 8, label: "8/38 · Cling / Close / Come", videoId: "yrxcujtzFX0",
      items: [
        { pv: "cling on", particle: "on", tr: "sıkıca tutunmak", logic: "Üzerine yapışıp bırakmamak", ex: "She clung on to hope.", exTr: "Umuduna sıkıca tutundu." },
        { pv: "close in", particle: "in", tr: "yaklaşmak, kuşatmak", logic: "Çemberi içeri doğru daraltmak", ex: "Dark clouds are closing in.", exTr: "Kara bulutlar yaklaşıyor." },
        { pv: "close up", particle: "up", tr: "tamamen kapatmak", logic: "Açıklığı tamamen kapatmak", ex: "The shop closes up at nine.", exTr: "Dükkân dokuzda kapanır." },
        { pv: "come across", particle: "across", tr: "tesadüfen rastlamak", logic: "Yolunun karşısına çıkması", ex: "I came across an old photo.", exTr: "Eski bir fotoğrafa rastladım." },
        { pv: "come along", particle: "along", tr: "ilerlemek, eşlik etmek", logic: "Birlikte yol almak", ex: "Your English is coming along well.", exTr: "İngilizcen iyi ilerliyor." },
        { pv: "come apart", particle: "apart", tr: "parçalanmak, dağılmak", logic: "Parçaların birbirinden ayrılması", ex: "The book came apart.", exTr: "Kitap dağıldı." }
      ]
    },
    {
      groupId: 9, label: "9/38 · Come (devam)", videoId: "MIegQyU0aww",
      items: [
        { pv: "come around", particle: "around", tr: "fikrini değiştirmek, ziyarete gelmek", logic: "Dolaşıp bulunduğun noktaya gelmek", ex: "Come around tonight!", exTr: "Bu akşam uğra!" },
        { pv: "come by", particle: "by", tr: "elde etmek, uğramak", logic: "Yanından geçerken bulmak/almak", ex: "Good jobs are hard to come by.", exTr: "İyi iş bulmak zor." },
        { pv: "come up", particle: "up", tr: "ortaya çıkmak, gündeme gelmek", logic: "Konunun yukarı çıkıp görünmesi", ex: "Something urgent came up.", exTr: "Acil bir durum çıktı." },
        { pv: "come out", particle: "out", tr: "çıkmak, yayımlanmak", logic: "Ürünün veya sırrın dışarı çıkması", ex: "The new album comes out Friday.", exTr: "Yeni albüm cuma çıkıyor." },
        { pv: "come up with", particle: "up", tr: "bulmak, üretmek (fikir/çözüm)", logic: "Zihinden bir fikri yukarı çıkarmak", ex: "She came up with a great idea.", exTr: "Harika bir fikir buldu." },
        { pv: "come upon", particle: "on", tr: "rastlamak, bulmak", logic: "Bir şeyin üzerine denk gelmek", ex: "They came upon a hidden lake.", exTr: "Gizli bir göle rastladılar." }
      ]
    },
    {
      groupId: 10, label: "10/38 · Count / Cover / Creep / Cross / Cry / Cut", videoId: "4QTYNXhV6tA",
      items: [
        { pv: "count in", particle: "in", tr: "dahil etmek", logic: "İçeriye/listeye saymak", ex: "Count me in for the trip!", exTr: "Geziye beni de yaz!" },
        { pv: "cover up", particle: "up", tr: "üstü kapatmak, gizlemek", logic: "Gerçeği tamamen örtmek", ex: "They tried to cover up the truth.", exTr: "Gerçeği örtbas etmeye çalıştılar." },
        { pv: "creep out", particle: "out", tr: "ürpertmek, korkutmak", logic: "İçinde rahatsız edici his uyandırmak", ex: "That empty house creeps me out.", exTr: "O boş ev beni ürpertiyor." },
        { pv: "cross out", particle: "out", tr: "üstünü çizmek", logic: "Listeden dışarı çıkarmak", ex: "Cross out the wrong option.", exTr: "Yanlış şıkkın üstünü çiz." },
        { pv: "cry out", particle: "out", tr: "haykırmak, bağırmak", logic: "Sesi yüksekçe dışarı vermek", ex: "He cried out for help.", exTr: "Yardım için haykırdı." },
        { pv: "cut down", particle: "down", tr: "azaltmak, kısmak", logic: "Tüketimi aşağı çekmek", ex: "Try to cut down on sugar.", exTr: "Şekeri azaltmaya çalış." }
      ]
    },
    {
      groupId: 11, label: "11/38 · Cut off / Deal / Die / Divide / Do / Dress", videoId: "SJMWKY7k99o",
      items: [
        { pv: "cut off", particle: "off", tr: "kesmek, bağlantıyı koparmak", logic: "İletişimi/kaynağı kesip ayırmak", ex: "The storm cut off electricity.", exTr: "Fırtına elektriği kesti." },
        { pv: "deal with", particle: "with", tr: "ilgilenmek, başa çıkmak", logic: "Bir konuyla doğrudan meşgul olmak", ex: "We must deal with this problem.", exTr: "Bu sorunla ilgilenmeliyiz." },
        { pv: "die out", particle: "out", tr: "nesli tükenmek, yok olmak", logic: "Zamanla tamamen sönüp gitmek", ex: "Many species are dying out.", exTr: "Birçok türün nesli tükeniyor." },
        { pv: "divide up", particle: "up", tr: "paylaştırmak, bölmek", logic: "Bütünü parçalara ayırıp bitirmek", ex: "We divided up the tasks.", exTr: "Görevleri paylaştık." },
        { pv: "do over", particle: "over", tr: "baştan yapmak", logic: "Aynı işi tekrar üzerinden geçmek", ex: "I have to do this report over.", exTr: "Bu raporu baştan yapmalıyım." },
        { pv: "dress up", particle: "up", tr: "şık giyinmek", logic: "Görünümü bir üst seviyeye çıkarmak", ex: "Do we need to dress up?", exTr: "Şık giyinmemiz gerekiyor mu?" }
      ]
    },
    {
      groupId: 12, label: "12/38 · Drink / Drop / Dry / Dwell", videoId: "giusqWVMm7U",
      items: [
        { pv: "drink up", particle: "up", tr: "sonuna kadar içmek", logic: "Bardağı tamamen bitirmek", ex: "Drink up before it gets cold.", exTr: "Soğumadan iç." },
        { pv: "drop by / drop in", particle: "in", tr: "kısa uğramak", logic: "Plansızca içeri düşmek/uğramak", ex: "Drop by anytime.", exTr: "İstediğin zaman uğra." },
        { pv: "drop off", particle: "off", tr: "bırakmak (araçla), uyuyakalmak", logic: "Yoldan birini indirip ayrılmak", ex: "Can you drop me off at the station?", exTr: "Beni istasyonda bırakabilir misin?" },
        { pv: "dry out", particle: "out", tr: "iyice kurumak", logic: "Nemi tamamen dışarı atmak", ex: "Let the paint dry out.", exTr: "Boya iyice kurusun." },
        { pv: "dry up", particle: "up", tr: "kuruyup tükenmek", logic: "Suyun veya kaynağın tamamen bitmesi", ex: "The river dried up in summer.", exTr: "Nehir yazın kurudu." },
        { pv: "dwell on", particle: "on", tr: "üzerinde fazla durmak", logic: "Bir düşüncenin üstünde kalmak", ex: "Don't dwell on past mistakes.", exTr: "Geçmiş hatalara takılıp kalma." }
      ]
    },
    {
      groupId: 13, label: "13/38 · Embark / End / Face / Fall", videoId: "X5nU6cHvsT0",
      items: [
        { pv: "embark on", particle: "on", tr: "başlamak (büyük proje/yolculuk)", logic: "Bir gemiye/projeye adım atmak", ex: "She embarked on a new career.", exTr: "Yeni bir kariyere başladı." },
        { pv: "end up", particle: "up", tr: "sonunda kendini ... bulmak", logic: "Sürecin sonunda bir yerde durmak", ex: "We ended up staying home.", exTr: "Sonunda evde kaldık." },
        { pv: "face off", particle: "off", tr: "karşı karşıya gelmek", logic: "Yüz yüze mücadele etmek", ex: "The two teams faced off in the final.", exTr: "İki takım finalde karşılaştı." },
        { pv: "fall apart", particle: "apart", tr: "parçalanmak, çökmek", logic: "Parçaların birbirinden ayrılıp düşmesi", ex: "The old chair fell apart.", exTr: "Eski sandalye dağıldı." },
        { pv: "fall back", particle: "back", tr: "geri çekilmek, geride kalmak", logic: "Geriye doğru düşmek", ex: "Our team fell back in the second half.", exTr: "Takımımız ikinci yarıda geriye düştü." },
        { pv: "fall down", particle: "down", tr: "yere düşmek, yıkılmak", logic: "Yukarıdan aşağı düşmek", ex: "He slipped and fell down.", exTr: "Kayıp yere düştü." }
      ]
    },
    {
      groupId: 14, label: "14/38 · Fall / Fight / Figure", videoId: "zaNAsfGHrIk",
      items: [
        { pv: "fall for", particle: "for", tr: "kanmak, âşık olmak", logic: "Birine/bir tuzağa kapılıp düşmek", ex: "Don't fall for that trick.", exTr: "O numaraya kanma." },
        { pv: "fall off", particle: "off", tr: "düşmek, azalmak", logic: "Üzerinden ayrılıp düşmek", ex: "Sales fell off in January.", exTr: "Ocakta satışlar düştü." },
        { pv: "fall out", particle: "out", tr: "küsmek, dökülmek", logic: "Uyumdan dışarı düşmek", ex: "They fell out over money.", exTr: "Para yüzünden küstüler." },
        { pv: "fight it out", particle: "out", tr: "sonuna kadar mücadele etmek", logic: "Sonuç çıkana dek savaşmak", ex: "Let them fight it out.", exTr: "Bırakın aralarında çözsünler." },
        { pv: "fight back", particle: "back", tr: "karşı koymak", logic: "Saldırıya geri tepki vermek", ex: "She fought back her tears.", exTr: "Gözyaşlarını bastırdı." },
        { pv: "figure out", particle: "out", tr: "çözmek, anlamak", logic: "Karmaşadan cevabı dışarı çıkarmak", ex: "I can't figure out this puzzle.", exTr: "Bu bulmacayı çözemiyorum." }
      ]
    },
    {
      groupId: 15, label: "15/38 · Fill / Find / Finish / Fire / Follow", videoId: "h1x11VZJmT4",
      items: [
        { pv: "fill in", particle: "in", tr: "doldurmak (form/boşluk)", logic: "Boşluğun içine bilgi yazmak", ex: "Fill in the blanks.", exTr: "Boşlukları doldurun." },
        { pv: "fill out", particle: "out", tr: "formu eksiksiz doldurmak", logic: "Formu baştan sona tamamlamak", ex: "Fill out this application.", exTr: "Bu başvuruyu doldur." },
        { pv: "fill up", particle: "up", tr: "ağzına kadar doldurmak", logic: "Seviyeyi tamamen yukarı çıkarmak", ex: "Fill up the tank, please.", exTr: "Depoyu doldurun lütfen." },
        { pv: "find out", particle: "out", tr: "öğrenmek, keşfetmek", logic: "Gizli bilgiyi dışarı çıkarmak", ex: "I found out the truth.", exTr: "Gerçeği öğrendim." },
        { pv: "finish off", particle: "off", tr: "bitirmek, sonunu getirmek", logic: "Kalan işi tamamlayıp kapatmak", ex: "Let's finish off the project.", exTr: "Projeyi bitirelim." },
        { pv: "fire away", particle: "away", tr: "sorabilirsin, başla", logic: "Soruları art arda göndermek", ex: "Got questions? Fire away!", exTr: "Sorun varsa sor!" },
        { pv: "follow through", particle: "through", tr: "sonuna kadar götürmek", logic: "Başlanan işin içinden sonuna geçmek", ex: "Always follow through on promises.", exTr: "Sözlerini her zaman yerine getir." }
      ]
    },
    {
      groupId: 16, label: "16/38 · Fool / Freak / Get", videoId: "xIJcxMMg-Ec",
      items: [
        { pv: "fool around", particle: "around", tr: "vakit öldürmek, şakalaşmak", logic: "Amaçsızca etrafta dolanmak", ex: "Stop fooling around and study.", exTr: "Oyalanmayı bırak ve çalış." },
        { pv: "freak out", particle: "out", tr: "çok paniklemek", logic: "Kontrolden dışarı çıkmak", ex: "Don't freak out!", exTr: "Panikleme!" },
        { pv: "get along", particle: "along", tr: "iyi geçinmek", logic: "Biriyle aynı çizgide yürümek", ex: "We get along really well.", exTr: "Çok iyi geçiniyoruz." },
        { pv: "get around", particle: "around", tr: "dolaşmak, yayılmak", logic: "Etrafta hareket edebilmek", ex: "It's easy to get around by metro.", exTr: "Metroyla dolaşmak kolay." },
        { pv: "get at", particle: "at", tr: "ima etmek, ulaşmak", logic: "Bir noktayı hedef almak", ex: "What are you getting at?", exTr: "Neyi ima ediyorsun?" },
        { pv: "get away", particle: "away", tr: "kaçmak, tatile gitmek", logic: "Bulunduğun yerden uzaklaşmak", ex: "We want to get away this weekend.", exTr: "Bu hafta sonu uzaklaşmak istiyoruz." }
      ]
    },
    {
      groupId: 17, label: "17/38 · Get (devam)", videoId: "SEYuHQqzu40",
      items: [
        { pv: "get away with", particle: "away", tr: "yanına kâr kalmak", logic: "Suç/hata ile cezasız uzaklaşmak", ex: "He got away with cheating.", exTr: "Kopya çekmek yanına kâr kaldı." },
        { pv: "get back", particle: "back", tr: "geri dönmek, geri almak", logic: "Eski yerine/eline dönmek", ex: "When did you get back?", exTr: "Ne zaman geri döndün?" },
        { pv: "get by", particle: "by", tr: "idare etmek, geçinmek", logic: "Zor da olsa yanından sıyrılıp geçmek", ex: "We can get by on this budget.", exTr: "Bu bütçeyle idare edebiliriz." },
        { pv: "get in", particle: "in", tr: "içeri girmek, araca binmek", logic: "Kapalı alana/arabaya girmek", ex: "Get in the car!", exTr: "Arabaya bin!" },
        { pv: "get on", particle: "on", tr: "binmek (otobüs/tren), anlaşmak", logic: "Üzerinde yürünür araca binmek", ex: "Get on the bus at Stop 4.", exTr: "4. durakta otobüse bin." },
        { pv: "get out", particle: "out", tr: "dışarı çıkmak, inmek", logic: "Kapalı alandan dışarı çıkmak", ex: "Let's get out of here.", exTr: "Buradan çıkalım." }
      ]
    },
    {
      groupId: 18, label: "18/38 · Get (atlatma / kurtulma)", videoId: "ZCcvSYijyHE",
      items: [
        { pv: "get over", particle: "over", tr: "atlatmak (hastalık/üzüntü)", logic: "Engelin üstünden geçip kurtulmak", ex: "She got over the flu quickly.", exTr: "Gribi çabuk atlattı." },
        { pv: "get rid of", particle: "of", tr: "kurtulmak, elden çıkarmak", logic: "İstenmeyeni tamamen uzaklaştırmak", ex: "I want to get rid of old clothes.", exTr: "Eski kıyafetlerden kurtulmak istiyorum." },
        { pv: "get round", particle: "round", tr: "etrafından dolaşıp çözmek", logic: "Kuralı/engeli dolanarak aşmak", ex: "They got round the rule.", exTr: "Kuralın etrafından dolaştılar." },
        { pv: "get through", particle: "through", tr: "ulaşmak (telefon), bitirmek", logic: "Zorluğun/hattın içinden geçmek", ex: "I couldn't get through to her.", exTr: "Ona telefonda ulaşamadım." },
        { pv: "get to", particle: "to", tr: "varmak, şans bulmak", logic: "Bir noktaya erişmek", ex: "We got to Ankara at noon.", exTr: "Öğlen Ankara'ya vardık." },
        { pv: "get together", particle: "together", tr: "bir araya gelmek", logic: "Ayrı kişilerin toplanması", ex: "Let's get together soon.", exTr: "Yakında buluşalım." }
      ]
    },
    {
      groupId: 19, label: "19/38 · Give", videoId: "hQWqSWj6r7k",
      items: [
        { pv: "give away", particle: "away", tr: "bağışlamak, sırrı açık etmek", logic: "Karşılıksız uzağa vermek", ex: "Don't give away the ending!", exTr: "Sonunu ele verme!" },
        { pv: "give in", particle: "in", tr: "teslim olmak, boyun eğmek", logic: "Baskının içine girip direnci bırakmak", ex: "He finally gave in to their demands.", exTr: "Sonunda taleplerine boyun eğdi." },
        { pv: "give off", particle: "off", tr: "yaymak (koku, ısı, ışık)", logic: "Kaynaktan dışarı salmak", ex: "The flowers give off a sweet smell.", exTr: "Çiçekler tatlı bir koku yayıyor." },
        { pv: "give out", particle: "out", tr: "dağıtmak, tükenmek", logic: "Elden dışarı dağıtmak / gücün bitmesi", ex: "They gave out free samples.", exTr: "Ücretsiz örnekler dağıttılar." },
        { pv: "give up", particle: "up", tr: "pes etmek, bırakmak", logic: "İşi tamamen yukarı koyup vazgeçmek", ex: "Never give up!", exTr: "Asla pes etme!" },
        { pv: "give up on", particle: "up", tr: "birinden umudu kesmek", logic: "Biri için çabalamayı bırakmak", ex: "Don't give up on yourself.", exTr: "Kendinden umudu kesme." }
      ]
    },
    {
      groupId: 20, label: "20/38 · Go", videoId: "xaZ2ek4oCGs",
      items: [
        { pv: "go after", particle: "after", tr: "peşinden gitmek, kovalamak", logic: "Bir hedefin arkasından yürümek", ex: "Go after your dreams.", exTr: "Hayallerinin peşinden git." },
        { pv: "go ahead", particle: "ahead", tr: "buyur, devam et", logic: "Önündeki yoldan ilerlemek", ex: "Go ahead, ask your question.", exTr: "Buyur, sorunu sor." },
        { pv: "go down", particle: "down", tr: "düşmek, azalmak", logic: "Seviyenin aşağı inmesi", ex: "Prices went down last week.", exTr: "Geçen hafta fiyatlar düştü." },
        { pv: "go for", particle: "for", tr: "tercih etmek, seçmek", logic: "Bir seçeneğe yönelmek", ex: "I'll go for the soup.", exTr: "Çorbayı tercih edeceğim." },
        { pv: "go off", particle: "off", tr: "çalmak (alarm), bozulmak (yemek)", logic: "Ani tetiklenmeyle devreye girmek", ex: "My alarm went off at 6 a.m.", exTr: "Alarmım sabah 6'da çaldı." },
        { pv: "go on", particle: "on", tr: "devam etmek, olup bitmek", logic: "Aynı hareketi sürdürmek", ex: "What is going on here?", exTr: "Burada neler oluyor?" }
      ]
    },
    {
      groupId: 21, label: "21/38 · Grow / Hand / Hang", videoId: "WfnYIAvqd4o",
      items: [
        { pv: "grow up", particle: "up", tr: "büyümek, olgunlaşmak", logic: "Boyca/yaşça yukarı çıkmak", ex: "I grew up in Konya.", exTr: "Konya'da büyüdüm." },
        { pv: "hand in", particle: "in", tr: "teslim etmek (ödev/rapor)", logic: "Elden içeri/yetkiliye vermek", ex: "Hand in your essay tomorrow.", exTr: "Yazını yarın teslim et." },
        { pv: "hand out", particle: "out", tr: "dağıtmak", logic: "Elden herkese dışarı vermek", ex: "The teacher handed out the tests.", exTr: "Öğretmen testleri dağıttı." },
        { pv: "hand over", particle: "over", tr: "devretmek, teslim etmek", logic: "Üzerinden karşı tarafa geçirmek", ex: "He handed over the keys.", exTr: "Anahtarları teslim etti." },
        { pv: "hang out", particle: "out", tr: "takılmak, vakit geçirmek", logic: "Dışarıda rahatça zaman geçirmek", ex: "We hang out at the cafe.", exTr: "Kafede takılırız." },
        { pv: "hang in there", particle: "in", tr: "dayan, pes etme", logic: "Zorluk içinde tutunmaya devam et", ex: "Hang in there, exams end soon!", exTr: "Dayan, sınavlar yakında bitiyor!" }
      ]
    },
    {
      groupId: 22, label: "22/38 · Hang / Hold / Hunt / Keep", videoId: "Ikyo7OpszOI",
      items: [
        { pv: "hang on", particle: "on", tr: "bekle, sıkı tutun", logic: "Hatta veya üzerinde kal", ex: "Hang on a second.", exTr: "Bir saniye bekle." },
        { pv: "hang up", particle: "up", tr: "telefonu kapatmak", logic: "Eski ahizeyi yukarı asmaktan gelir", ex: "Don't hang up on me!", exTr: "Telefonu yüzüme kapatma!" },
        { pv: "hold out", particle: "out", tr: "dayanmak, uzatmak", logic: "Zorlukta direncini dışarı doğru korumak", ex: "Hold out your hand.", exTr: "Elini uzat." },
        { pv: "hold up", particle: "up", tr: "geciktirmek, soymak", logic: "Akışı havada tutarak durdurmak", ex: "Traffic held us up.", exTr: "Trafik bizi geciktirdi." },
        { pv: "hunt down", particle: "down", tr: "izini sürüp yakalamak", logic: "Sonuna kadar takip edip indirmek", ex: "They hunted down the bug.", exTr: "Hatanın izini sürüp buldular." },
        { pv: "keep off", particle: "off", tr: "uzak durmak, basmamak", logic: "Bir yüzeyden ayrı kalmak", ex: "Keep off the grass.", exTr: "Çimlere basmayınız." }
      ]
    },
    {
      groupId: 23, label: "23/38 · Keep / Knock / Let / Line / Lock / Look", videoId: "iSJ__fuT1p8",
      items: [
        { pv: "keep up with", particle: "up", tr: "ayak uydurmak", logic: "Hızlı gidenle aynı seviyede kalmak", ex: "It's hard to keep up with the news.", exTr: "Haberlere yetişmek zor." },
        { pv: "knock down", particle: "down", tr: "yere sermek, yıkmak", logic: "Vurarak aşağı indirmek", ex: "They knocked down the old wall.", exTr: "Eski duvarı yıktılar." },
        { pv: "let down", particle: "down", tr: "hayal kırıklığına uğratmak", logic: "Beklentiyi aşağı düşürmek", ex: "I won't let you down.", exTr: "Seni hayal kırıklığına uğratmayacağım." },
        { pv: "line up", particle: "up", tr: "sıraya girmek", logic: "Düz bir çizgide toplanmak", ex: "Students lined up outside.", exTr: "Öğrenciler dışarıda sıraya girdi." },
        { pv: "lock down", particle: "down", tr: "kilitlemek, sokağa çıkma yasağı", logic: "Hareketi tamamen aşağı sabitlemek", ex: "They locked down the system.", exTr: "Sistemi kilitlediler." },
        { pv: "look after", particle: "after", tr: "bakmak, ilgilenmek", logic: "Birinin ardından göz kulak olmak", ex: "She looks after her little brother.", exTr: "Küçük kardeşine bakıyor." }
      ]
    },
    {
      groupId: 24, label: "24/38 · Look", videoId: "w5jZf2VbW3c",
      items: [
        { pv: "look down on", particle: "down", tr: "küçümsemek", logic: "Yukarıdan aşağı bakmak", ex: "Don't look down on beginners.", exTr: "Yeni başlayanları küçümseme." },
        { pv: "look forward to", particle: "to", tr: "dört gözle beklemek", logic: "İleriye heyecanla bakmak (+ V-ing)", ex: "I look forward to seeing you.", exTr: "Seni görmeyi dört gözle bekliyorum." },
        { pv: "look into", particle: "into", tr: "araştırmak, incelemek", logic: "Sorunun içine bakmak", ex: "We will look into the issue.", exTr: "Sorunu araştıracağız." },
        { pv: "look out for", particle: "out", tr: "dikkat etmek, kollamak", logic: "Tehlikeye karşı dışarıyı gözetlemek", ex: "Look out for cars.", exTr: "Arabalara dikkat et." },
        { pv: "look up", particle: "up", tr: "sözlükte/internette aramak", logic: "Sayfada yukarı doğru bilgi aramak", ex: "Look up the word in a dictionary.", exTr: "Kelimeye sözlükte bak." },
        { pv: "look up to", particle: "up", tr: "hayranlık duymak, örnek almak", logic: "Birine saygıyla yukarı bakmak", ex: "He looks up to his teacher.", exTr: "Öğretmenine hayranlık duyar." }
      ]
    },
    {
      groupId: 25, label: "25/38 · Make / Name / Pass", videoId: "BlUy3qJoSe8",
      items: [
        { pv: "make up for", particle: "up", tr: "telafi etmek", logic: "Eksikliği yukarı tamamlayıp kapatmak", ex: "How can I make up for being late?", exTr: "Geç kalmamı nasıl telafi edebilirim?" },
        { pv: "make out", particle: "out", tr: "güçlükle seçmek/anlamak", logic: "Bulanıklıktan anlamı dışarı çıkarmak", ex: "I can't make out his handwriting.", exTr: "El yazısını okuyamıyorum." },
        { pv: "make sense", particle: "—", tr: "mantıklı gelmek", logic: "Anlam oluşturmak (sabit kalıp)", ex: "That explanation makes sense.", exTr: "O açıklama mantıklı geliyor." },
        { pv: "make up", particle: "up", tr: "uydurmak, barışmak", logic: "Yoktan bir hikâye/barış oluşturmak", ex: "She made up an excuse.", exTr: "Bir bahane uydurdu." },
        { pv: "name after", particle: "after", tr: "adını birinden almak", logic: "Kendinden sonra birinin adını taşımak", ex: "He was named after his grandfather.", exTr: "Dedesinin adını aldı." },
        { pv: "pass around", particle: "around", tr: "elden ele dolaştırmak", logic: "Gruptaki herkesin etrafında döndürmek", ex: "Pass the list around.", exTr: "Listeyi elden ele dolaştırın." }
      ]
    },
    {
      groupId: 26, label: "26/38 · Pass / Pick / Pile / Plug / Point / Pull", videoId: "kznjBFLybKg",
      items: [
        { pv: "pass away", particle: "away", tr: "vefat etmek", logic: "Hayattan uzaklaşmak (nazik ifade)", ex: "His uncle passed away last year.", exTr: "Amcası geçen yıl vefat etti." },
        { pv: "pick up", particle: "up", tr: "almak, kapmak, öğrenmek", logic: "Yerden veya ortamdan yukarı almak", ex: "I picked up some Spanish on holiday.", exTr: "Tatilde biraz İspanyolca kaptım." },
        { pv: "pile up", particle: "up", tr: "yığılmak, birikmek", logic: "Üst üste yükselmek", ex: "Work is piling up.", exTr: "İşler yığılıyor." },
        { pv: "plug in", particle: "in", tr: "fişe takmak", logic: "Prizin içine sokmak", ex: "Plug in the charger.", exTr: "Şarj cihazını fişe tak." },
        { pv: "point out", particle: "out", tr: "işaret etmek, dikkat çekmek", logic: "Bir detayı dışarı çıkarıp göstermek", ex: "She pointed out a key error.", exTr: "Önemli bir hataya dikkat çekti." },
        { pv: "pull over", particle: "over", tr: "kenara çekmek (araç)", logic: "Aracı şeridin yanına almak", ex: "The driver pulled over.", exTr: "Sürücü kenara çekti." }
      ]
    },
    {
      groupId: 28, label: "28/38 · Put / Reach / Roll / Rule", videoId: "8ZOTJnBVkEo",
      items: [
        { pv: "put on", particle: "on", tr: "giymek, kilo almak", logic: "Kıyafeti vücudun üzerine koymak", ex: "Put on your coat.", exTr: "Montunu giy." },
        { pv: "put out", particle: "out", tr: "söndürmek (ateş)", logic: "Ateşi dışarı/yok etmeye itmek", ex: "Firefighters put out the fire.", exTr: "İtfaiyeciler yangını söndürdü." },
        { pv: "put up with", particle: "up", tr: "katlanmak, tahammül etmek", logic: "Sıkıntıyı üstlenip taşımak", ex: "I can't put up with this noise.", exTr: "Bu gürültüye katlanamıyorum." },
        { pv: "reach out", particle: "out", tr: "iletişime geçmek, el uzatmak", logic: "Birine doğru dışarı uzanmak", ex: "Feel free to reach out.", exTr: "İstediğin zaman ulaşabilirsin." },
        { pv: "roll back", particle: "back", tr: "geri almak (karar/fiyat)", logic: "Değişikliği geriye yuvarlamak", ex: "They rolled back the update.", exTr: "Güncellemeyi geri aldılar." },
        { pv: "rule out", particle: "out", tr: "olasılık dışı bırakmak", logic: "Seçeneği çemberin dışına atmak", ex: "We can't rule out rain.", exTr: "Yağmur ihtimalini eleyemeyiz." }
      ]
    },
    {
      groupId: 29, label: "29/38 · Run / Scare", videoId: "GKfKnSiicMw",
      items: [
        { pv: "run after", particle: "after", tr: "peşinden koşmak", logic: "Birisinin arkasından hızla gitmek", ex: "The dog ran after the ball.", exTr: "Köpek topun peşinden koştu." },
        { pv: "run away", particle: "away", tr: "kaçmak", logic: "Koşarak uzaklaşmak", ex: "He ran away from danger.", exTr: "Tehlikeden kaçtı." },
        { pv: "run into", particle: "into", tr: "tesadüfen karşılaşmak, çarpmak", logic: "Birine/bir soruna doğrudan girmek", ex: "We ran into our teacher.", exTr: "Öğretmenimize rastladık." },
        { pv: "run out of", particle: "out", tr: "tüketmek, bitmek", logic: "Bir şeyin dışına düşecek kadar bitmesi", ex: "We ran out of coffee.", exTr: "Kahvemiz bitti." },
        { pv: "run over", particle: "over", tr: "ezmek (araç), üzerinden geçmek", logic: "Bir şeyin üstünden geçmek", ex: "Drive carefully or you'll run over something.", exTr: "Dikkatli sür yoksa bir şeyi ezersin." },
        { pv: "scare away", particle: "away", tr: "korkutup kaçırmak", logic: "Korku verip uzağa göndermek", ex: "The loud noise scared the birds away.", exTr: "Yüksek ses kuşları kaçırdı." }
      ]
    },
    {
      groupId: 30, label: "30/38 · See / Sell / Set / Settle / Show", videoId: "3YRtKLbBJRs",
      items: [
        { pv: "see about", particle: "about", tr: "ilgilenmek, çaresine bakmak", logic: "Bir konu etrafında bakıp ayarlamak", ex: "I'll see about getting tickets.", exTr: "Bilet bulmaya bakacağım." },
        { pv: "see off", particle: "off", tr: "uğurlamak", logic: "Yola çıkan kişiye eşlik edip ayrılmak", ex: "We saw her off at the airport.", exTr: "Onu havaalanında uğurladık." },
        { pv: "sell out", particle: "out", tr: "tamamen satılıp bitmek", logic: "Stoğun dışarı tamamen boşalması", ex: "The concert tickets sold out.", exTr: "Konser biletleri tükendi." },
        { pv: "set off", particle: "off", tr: "yola çıkmak, tetiklemek", logic: "Hareketi başlatıp ayrılmak", ex: "We set off early in the morning.", exTr: "Sabah erken yola çıktık." },
        { pv: "settle down", particle: "down", tr: "yerleşmek, sakinleşmek", logic: "Sabit bir yere aşağı inip durulmak", ex: "They settled down in Izmir.", exTr: "İzmir'e yerleştiler." },
        { pv: "show off", particle: "off", tr: "gösteriş yapmak", logic: "Kendini öne çıkarıp sergilemek", ex: "He loves to show off his car.", exTr: "Arabasıyla hava atmayı sever." }
      ]
    },
    {
      groupId: 31, label: "31/38 · Shut / Sign / Sleep / Sneak", videoId: "jW1hbjac9lQ",
      items: [
        { pv: "shut down", particle: "down", tr: "kapatmak (sistem/işyeri)", logic: "Çalışan düzeni tamamen indirmek", ex: "Shut down the computer before leaving.", exTr: "Çıkmadan önce bilgisayarı kapat." },
        { pv: "sign in / log in", particle: "in", tr: "oturum açmak", logic: "Sistemin içine giriş yapmak", ex: "Sign in with your account.", exTr: "Hesabınla oturum aç." },
        { pv: "sign off / log off", particle: "off", tr: "oturumu kapatmak", logic: "Sistemden çıkıp bağlantıyı kesmek", ex: "Remember to log off.", exTr: "Çıkış yapmayı unutma." },
        { pv: "sign up", particle: "up", tr: "kaydolmak", logic: "Adını listeye yukarı eklemek", ex: "I signed up for the course.", exTr: "Kursa kaydoldum." },
        { pv: "sleep over", particle: "over", tr: "yatıya kalmak", logic: "Gece boyunca birinin evinde kalmak", ex: "Can my cousin sleep over?", exTr: "Kuzenim yatıya kalabilir mi?" },
        { pv: "sneak out", particle: "out", tr: "gizlice dışarı çıkmak", logic: "Sessizce dışarı süzülmek", ex: "He snuck out of the room.", exTr: "Odadan gizlice çıktı." }
      ]
    },
    {
      groupId: 32, label: "32/38 · Speak / Stand / Stay / Step / Stick", videoId: "VvAXThluoK8",
      items: [
        { pv: "speak up", particle: "up", tr: "daha yüksek sesle konuşmak", logic: "Ses seviyesini yukarı çıkarmak", ex: "Please speak up, I can't hear you.", exTr: "Lütfen yüksek sesle konuş, duyamıyorum." },
        { pv: "stand by", particle: "by", tr: "destek olmak, hazır beklemek", logic: "Birinin hemen yanında durmak", ex: "I'll always stand by you.", exTr: "Her zaman yanında duracağım." },
        { pv: "stay over", particle: "over", tr: "geceyi bir yerde geçirmek", logic: "Gece boyunca kalmak", ex: "We stayed over at my aunt's.", exTr: "Gece teyzemde kaldık." },
        { pv: "stay up", particle: "up", tr: "geç saatlere kadar uyanık kalmak", logic: "Yatmayıp ayakta kalmak", ex: "I stayed up studying.", exTr: "Çalışmak için geç yattım." },
        { pv: "step aside", particle: "aside", tr: "kenara çekilmek", logic: "Başkasına yer açmak için yana geçmek", ex: "He stepped aside for the younger team.", exTr: "Genç ekip için kenara çekildi." },
        { pv: "stick around", particle: "around", tr: "oralarda kalmak, ayrılmamak", logic: "Yakın çevrede beklemek", ex: "Stick around for a few minutes.", exTr: "Birkaç dakika daha buralarda kal." }
      ]
    },
    {
      groupId: 33, label: "33/38 · Stop / Suck / Take", videoId: "QR71pZaquaI",
      items: [
        { pv: "stop by", particle: "by", tr: "kısa uğramak", logic: "Yolunun yanından geçerken durmak", ex: "Stop by my office later.", exTr: "Sonra ofisime uğra." },
        { pv: "suck up", particle: "up", tr: "yaltaklanmak, emmek", logic: "Aşırı övgüyle üsttekine yanaşmak", ex: "He's always sucking up to the boss.", exTr: "Hep patrona yaltaklanıyor." },
        { pv: "take advantage of", particle: "of", tr: "faydalanmak / suiistimal etmek", logic: "Bir fırsatı veya kişiyi kullanmak", ex: "Take advantage of the free course.", exTr: "Ücretsiz kurstan faydalan." },
        { pv: "take after", particle: "after", tr: "benzemek (aile büyüğüne)", logic: "Bir büyüğünün ardından onun gibi olmak", ex: "She takes after her mother.", exTr: "Annesine benziyor." },
        { pv: "take apart", particle: "apart", tr: "parçalarına ayırmak", logic: "Bütünü söküp parçalara bölmek", ex: "He took the clock apart.", exTr: "Saati parçalarına ayırdı." },
        { pv: "take away", particle: "away", tr: "alıp götürmek, paket yaptırmak", logic: "Bulunduğu yerden uzağa almak", ex: "Two coffees to take away.", exTr: "İki paket kahve." }
      ]
    },
    {
      groupId: 34, label: "34/38 · Take (devam)", videoId: "fIDg84nRplg",
      items: [
        { pv: "take care of", particle: "of", tr: "ilgilenmek, bakmak", logic: "Birinin/işin sorumluluğunu almak", ex: "I'll take care of dinner.", exTr: "Akşam yemeğini ben hallederim." },
        { pv: "take down", particle: "down", tr: "not almak, indirmek", logic: "Sözü kâğıda aşağı geçirmek", ex: "Take down this address.", exTr: "Bu adresi not al." },
        { pv: "take in", particle: "in", tr: "kavramak, içine almak", logic: "Bilgiyi zihne içeri almak", ex: "It was a lot to take in.", exTr: "Hepsini kavramak zordu." },
        { pv: "take it out on", particle: "out", tr: "hırsını başkasından çıkarmak", logic: "İçindeki öfkeyi başkasına dökmek", ex: "Don't take it out on me.", exTr: "Hırsını benden çıkarma." },
        { pv: "take off", particle: "off", tr: "havalanmak, çıkarmak (kıyafet)", logic: "Zeminden veya vücuttan ayrılmak", ex: "The plane took off on time.", exTr: "Uçak zamanında kalktı." },
        { pv: "take on", particle: "on", tr: "üstlenmek (sorumluluk/işe almak)", logic: "Yükü kendi üstüne almak", ex: "Don't take on too much work.", exTr: "Çok fazla iş üstlenme." }
      ]
    },
    {
      groupId: 35, label: "35/38 · Take / Talk", videoId: "l4MSLLu4OWA",
      items: [
        { pv: "take out", particle: "out", tr: "dışarı çıkarmak, çekmek", logic: "İçeridekini dışarı almak", ex: "Take out the trash.", exTr: "Çöpü çıkar." },
        { pv: "take over", particle: "over", tr: "devralmak", logic: "Kontrolü bir başkasından üstlenmek", ex: "She took over the family business.", exTr: "Aile işini devraldı." },
        { pv: "take place", particle: "—", tr: "gerçekleşmek, vuku bulmak", logic: "Bir olayın yerini alması", ex: "The festival takes place in May.", exTr: "Festival mayısta gerçekleşir." },
        { pv: "take to", particle: "to", tr: "ısınmak, sevmek", logic: "Bir şeye veya kişiye hızlıca yönelmek", ex: "He took to painting immediately.", exTr: "Resme hemen ısındı." },
        { pv: "take up", particle: "up", tr: "başlamak (hobi), yer/zaman kaplamak", logic: "Yeni bir uğraşı hayatına almak", ex: "She took up tennis.", exTr: "Tenise başladı." },
        { pv: "talk into", particle: "into", tr: "ikna etmek", logic: "Konuşarak birini bir işin içine sokmak", ex: "They talked me into joining.", exTr: "Beni katılmaya ikna ettiler." }
      ]
    },
    {
      groupId: 36, label: "36/38 · Tear / Think / Throw / Tip / Try", videoId: "fqTRm55FT_s",
      items: [
        { pv: "tear apart", particle: "apart", tr: "parçalamak", logic: "Yırtıp parçalara ayırmak", ex: "The dog tore the pillow apart.", exTr: "Köpek yastığı parçaladı." },
        { pv: "think over", particle: "over", tr: "iyice düşünmek", logic: "Konunun baştan sona üzerinden geçmek", ex: "Let me think it over.", exTr: "Bırak biraz düşüneyim." },
        { pv: "throw away", particle: "away", tr: "çöpe atmak", logic: "İstenmeyeni uzağa fırlatmak", ex: "Don't throw away those notes.", exTr: "O notları çöpe atma." },
        { pv: "throw up", particle: "up", tr: "kusmak", logic: "İçeridekini yukarı çıkarmak", ex: "He felt dizzy and threw up.", exTr: "Başı döndü ve kustu." },
        { pv: "tip over", particle: "over", tr: "devirmek, devrilmek", logic: "Dengeden çıkıp yana yatmak", ex: "The wind tipped over the chair.", exTr: "Rüzgâr sandalyeyi devirdi." },
        { pv: "try on", particle: "on", tr: "denemek (kıyafet)", logic: "Kıyafeti üzerine koyup bakmak", ex: "Can I try this jacket on?", exTr: "Bu ceketi deneyebilir miyim?" }
      ]
    },
    {
      groupId: 37, label: "37/38 · Try out / Turn", videoId: "8l3FiYJcz8k",
      items: [
        { pv: "try out", particle: "out", tr: "test etmek, denemek", logic: "Bir şeyi dışarı çıkarıp performansını görmek", ex: "Let's try out the new app.", exTr: "Yeni uygulamayı deneyelim." },
        { pv: "turn around", particle: "around", tr: "arkasını dönmek, tersine çevirmek", logic: "Yönü 180° döndürmek", ex: "Turn around and look!", exTr: "Arkanı dön ve bak!" },
        { pv: "turn down", particle: "down", tr: "reddetmek, sesi kısmak", logic: "Teklifi veya sesi aşağı indirmek", ex: "She turned down the job offer.", exTr: "İş teklifini reddetti." },
        { pv: "turn in", particle: "in", tr: "teslim etmek, yatmak", logic: "Görevi içeri vermek / uykuya dönmek", ex: "Turn in your paper by Friday.", exTr: "Ödevini cumaya kadar teslim et." },
        { pv: "turn into", particle: "into", tr: "dönüşmek", logic: "Başka bir hâlin içine geçmek", ex: "Caterpillars turn into butterflies.", exTr: "Tırtıllar kelebeğe dönüşür." },
        { pv: "turn out", particle: "out", tr: "... olduğu ortaya çıkmak", logic: "Sonucun dışarı çıkıp görünmesi", ex: "It turned out to be easy.", exTr: "Kolay olduğu ortaya çıktı." }
      ]
    },
    {
      groupId: 38, label: "38/38 · Turn / Wear / Work", videoId: "vm7xLRwSYYw",
      items: [
        { pv: "turn on", particle: "on", tr: "açmak (cihaz/ışık)", logic: "Elektrik akımını devreye sokmak", ex: "Turn on the light.", exTr: "Işığı aç." },
        { pv: "turn off", particle: "off", tr: "kapatmak (cihaz/ışık)", logic: "Akımı kesip ayırmak", ex: "Turn off the TV.", exTr: "Televizyonu kapat." },
        { pv: "turn over", particle: "over", tr: "çevirmek (sayfa), devretmek", logic: "Altını üstüne döndürmek", ex: "Turn over the page.", exTr: "Sayfayı çevir." },
        { pv: "turn up", particle: "up", tr: "sesi açmak, çıkagelmek", logic: "Seviyeyi artırmak veya ortaya çıkmak", ex: "He finally turned up at nine.", exTr: "Sonunda dokuzda çıkageldi." },
        { pv: "wear off", particle: "off", tr: "etkisi geçmek", logic: "Zamanla aşınıp kaybolmak", ex: "The painkiller wore off.", exTr: "Ağrı kesicinin etkisi geçti." },
        { pv: "work out", particle: "out", tr: "egzersiz yapmak, yoluna girmek, çözmek", logic: "Çalışıp sonucu dışarı çıkarmak", ex: "Everything will work out.", exTr: "Her şey yoluna girecek." }
      ]
    }
  ],
  questions: [
    {
      id: "1", type: "mcq",
      q: "The match was ____ because of the heavy storm.",
      options: ["a) called off", "b) turned on", "c) looked up", "d) grown up"],
      answer: 0,
      explanation: "'call off' bir plan veya etkinliği iptal etmek demektir ('off' = ayrılma/iptal)."
    },
    {
      id: "2", type: "mcq",
      q: "We have ____ milk. Can you buy some?",
      options: ["a) put on", "b) run out of", "c) looked after", "d) turned up"],
      answer: 1,
      explanation: "'run out of' bir kaynağın tamamen tükenmesi/bitmesi anlamındadır ('out' = tükenme)."
    },
    {
      id: "3", type: "mcq",
      q: "Never ____! Keep practicing every day.",
      options: ["a) give up", "b) fill in", "c) pick up", "d) drop off"],
      answer: 0,
      explanation: "'give up' pes etmek, bırakmak demektir."
    },
    {
      id: "4", type: "mcq",
      q: "I can't ____ how this machine works.",
      options: ["a) break down", "b) figure out", "c) hang up", "d) wear off"],
      answer: 1,
      explanation: "'figure out' karmaşık bir şeyi çözmek/anlamak demektir."
    },
    {
      id: "5", type: "mcq",
      q: "She ____ the job offer because the salary was too low.",
      options: ["a) turned down", "b) carried out", "c) came across", "d) signed up"],
      answer: 0,
      explanation: "'turn down' hem sesi kısmak hem de bir teklifi reddetmek anlamındadır."
    },
    {
      id: "6", type: "mcq",
      q: "I really ____ seeing you next week.",
      options: ["a) look down on", "b) look forward to", "c) get rid of", "d) put up with"],
      answer: 1,
      explanation: "'look forward to' dört gözle beklemek anlamında kullanılır ve ardından V-ing alır."
    },
    {
      id: "7", type: "mcq",
      q: "Our bus ____ on the way to the airport.",
      options: ["a) broke down", "b) broke into", "c) cheered up", "d) passed away"],
      answer: 0,
      explanation: "'break down' araç veya sistemin arızalanıp durmasıdır ('down' = aşağı çökme)."
    },
    {
      id: "8", type: "mcq",
      q: "While cleaning the room, I ____ an old diary.",
      options: ["a) put out", "b) called back", "c) came across", "d) took off"],
      answer: 2,
      explanation: "'come across' bir şeye tesadüfen rastlamak demektir."
    },
    {
      id: "9", type: "mcq",
      q: "I don't know how you ____ that loud music every night.",
      options: ["a) put up with", "b) cut down", "c) turn into", "d) rule out"],
      answer: 0,
      explanation: "'put up with' rahatsız edici bir şeye katlanmak/tahammül etmek anlamındadır."
    },
    {
      id: "10", type: "mcq",
      q: "Scientists ____ a long experiment last year.",
      options: ["a) gave away", "b) carried out", "c) ran away", "d) threw away"],
      answer: 1,
      explanation: "'carry out' bir deneyi/planı uygulayıp gerçekleştirmek demektir."
    },
    {
      id: "11", type: "open",
      q: "\"Grip hastalığını çabuk atlattı.\" cümlesindeki 'atlatmak' phrasal verb'ünü yaz.",
      answer: "get over / got over",
      explanation: "'get over' (geçmiş zamanda 'got over') bir hastalık veya üzüntüyü aşmak demektir ('over' = üzerinden geçmek)."
    },
    {
      id: "12", type: "open",
      q: "\"Her şey yoluna girecek / çözülecek.\" anlamındaki phrasal verb'ü yaz.",
      answer: "work out",
      explanation: "'work out' hem egzersiz yapmak hem de bir durumun olumlu sonuçlanması anlamında kullanılır."
    }
  ]
};
