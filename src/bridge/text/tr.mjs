// "Beş dil, bir köprü" sayfasının tüm metinleri, Türkçe.
// Dil adları, kod ve program çıktıları (undefined, IndexError, panicked, 1234) olduğu gibi kalır.
import { plural } from '../../shared/plural.mjs';

export default {
  // tarayıcı sekmesinde ve arama sonuçlarında
  title: 'Beş dil, bir köprü',
  description: 'Beş programlama dilini bir kalası eksik bir köprüden geçir ve her birinin ne yaptığını izle.',
  // sesli okunur: sitenin diğer dilleri menüsünün adı
  language: 'Dil',
  // sesli okunur: her programlama dili için beş düğme
  chooseLanguage: 'Bir dil seç',

  // Sayfanın üstündeki eksik kalaslı köprü
  bridge: {
    title: 'Beş programlama dili bir köprüye çıkar',
    intro:
      'Köprü, her kalasında bir tane olmak üzere beş öğelik bir listedir. Bir kalas seç ya da üzerlerinde kaydır ve izle. 6. kalas yok.',
    // telefonda başlığın altında yukarıdaki metnin yerine geçer. En fazla 70 karakter
    shortIntro: 'Köprü beş öğelik bir listedir. 6. kalas yok.',
    rattle:
      'Yeni olanı Rattle. Orada kodun verdiği sözü tuttuğunu kanıtlamak zorundasın, yoksa asla bir programa dönüşmez.',
    // 1’den 6’ya kadar numaralı düğmeler olan altı kalasın önünde durur
    sendEveryone: 'Herkesi şu kalasa gönder',
    hint: 'Kalaslar boyunca kaydır ya da görseli sürükle.',
    realLife:
      'Bu gerçek hayatta da olur. 2014’te <a href="heartbleed">Heartbleed</a> adlı bir hata, C’nin burada yaptığını yaptı: verisinin sonundan ötesini okudu. Saldırganların web sunucularından iz bırakmadan parolalar ve gizli anahtarlar çekmesine yol açtı.',

    // 1’den 5’e kadar kalaslar ve altıncı için sesli okunur
    plank: (n) => `${n}. kalas`,
    missingPlank: '6. kalas, eksik',

    // Yürüyenler var olan bir kalasa (1–5) gider. Rattle önce bunu kanıtlamak zorundadır
    found: (n) => `${n}. kalas yerinde. Hiç sorun yok.`,
    foundWithProof: (n) => `${n}. kalasın var olduğu kanıtlandı, sonra geçildi. Aynı sonuç, daha geç başlangıç.`,

    // Yürüyenler 6. kalasa gider. Her metin yaklaşık 130 karakter alana sahiptir
    missing: {
      ts: 'Boşluğun üstünde yürüyüp gider. Hata yok. Yalnızca “burada bir şey yok” der, sonrası sessizce bozulur.',
      py: 'Düşer ve bir ağ onu yakalar. Bunu program çalışırken öğrenirsin.',
      rs: 'Frene asılır ve durur. Bunu program çalışırken öğrenirsin.',
      c: 'Uyurgezer gibi yan eve girer ve bulduğunu alır. Hata yok.',
      ra: 'Kapı “6. kalas var mı? Kanıtla” der. Kimse kanıtlayamaz, bu yüzden program hiç üretilmez.',
    },
    // diğerlerinin undefined, IndexError, panicked ve 1234 gösterdiği yerde Rattle’ın büyük harfli cevabı
    wontBuild: 'Derlenmez',

    // Rattle’ın kapısının üstündeki küçük ahşap tabela, kapalı ve açık. En fazla 9 harf tam boyutta sığar
    prove: 'Kanıtla',
    proved: 'Kanıtlı',

    // sesli okunur: tek yürüyen, sonucu (30 veya IndexError gibi) ve yukarıdaki cümlesi
    spoken: (name, result, sentence) => `${name}: ${result}. ${sentence}`,
    // sesli okunur: beşi birden. value n. kalastaki değerdir
    allFound: (n, value) => `${n}. kalas: beşi de ${value} değeriyle dönüyor.`,
    allMissing: '6. kalas: TypeScript, undefined; Python, IndexError; Rust, panicked; C, 1234; Rattle, Derlenmez.',

    soundOn: 'Sesi aç',
    soundOff: 'Sesi kapat',
  },

  // Küçük sayı çarklı beş sayaç. Doludurlar ve bir yürüyen daha gelir
  counter: {
    title: 'Geçiş sayacında sayı kalmadı',
    small:
      'Küçük bir sayaç 255’te durur. C, Rust ve Rattle burada böyle bir sayaç kullanır ve sayaç doludur. Python ve TypeScript varsayılan olarak çok daha yükseğe sayar. Şimdi bir yürüyen daha geliyor.',
    big: 'Şimdi herkese 9.007.199.254.740.992 değerine ayarlı büyük bir sayaç veriliyor. Bu sayıdan itibaren TypeScript’in sıradan sayıları artık birer birer artamaz.',

    // düğmeler, dar telefonda da yan yana ikisi: en fazla 20 harf
    add: 'Bir kişi daha al',
    again: 'Bunu tekrar göster',
    tryBig: 'Dev bir sayı dene',
    trySmall: '255’e geri dön',

    waiting: 'Kapıda bekliyor.',
    // Rattle’ın sayacındaki etiket, en fazla 12 harf
    prove: 'Kanıtla',
    // Rust’ın iki sayacının önünde: test sürümü ve son sürümü. En fazla 9 harf
    testVersion: 'Test',
    finishedVersion: 'Son sürüm',

    // Her dilin yaptığı. Sonuç adının arkasında durur: "Python: saymaya devam eder"
    withSmall: {
      ts: { result: 'saymaya devam eder', why: 'Sıradan sayıları 255’in çok ötesine geçer.' },
      py: { result: 'saymaya devam eder', why: 'Tam sayılarında yer asla bitmez.' },
      rs: { result: 'sürüme bağlı', why: 'Test sürümü hatayla durur. Son sürümü ise sıfıra döner.' },
      c: { result: 'sıfıra döner', why: 'Sayaç başa sarar ve kimseye haber verilmez.' },
      ra: { result: 'derlenmez', why: 'Bir kişi daha için yer yoktur, bu yüzden program hiç üretilmez.' },
    },
    withBig: {
      ts: { result: 'kıpırdamadı', why: 'Bu sayı ile bir sonraki ona aynı görünür. Hata yok.' },
      py: { result: 'doğru', why: 'Sayıları gerektiği kadar büyür.' },
      rs: { result: 'doğru', why: 'Daha büyük bir sayaçla.' },
      c: { result: 'doğru', why: 'Daha büyük bir sayaçla.' },
      ra: { result: 'doğru', why: 'Daha büyük bir sayaçla, toplamın sığdığı kanıtlandıktan sonra.' },
    },
    named: (name, result) => `${name}: ${result}`,
    // sesli okunur, bunlardan beşi arka arkaya
    spoken: (name, result) => `${name}: ${result}.`,
  },

  // 3 ve 7 sayılı iki kaktüs. Taç büyük olana aittir ama kodda hata vardır
  judge: {
    title: 'Hiçbir şey çökmüyor, ama cevap yanlış',
    wrong:
      'Görev, büyük sayıya taç giydirmek. Burada x = 3 ve y = 7 ama kod şöyle diyor: x, y’den küçükse x cevabını ver. Eyvah. Biri iki cevabı karıştırmış. Onarmak için tacı diğer kaktüse sürükle.',
    right:
      'Görev, büyük sayıya taç giydirmek. Burada x = 3 ve y = 7 ve artık kod şöyle diyor: x, y’den küçükse y cevabını ver. Taç 7’nin üstünde. Hatayı tekrar görmek için geri sürükle.',
    // iki düğme
    withMistake: 'Hatalı hâliyle',
    corrected: 'Düzeltilmiş',
    // sesli okunur: çizimin ne gösterdiği
    drawing: 'Üstünde 3 yazan küçük bir kaktüs, üstünde 7 yazan uzun bir kaktüs ve altın bir taç.',

    // Beş dil yargıçtır. Her biri 3 veya 7 yazılı tabela kaldırır, Rattle ise Ret. Çok kısa: 2 veya 3 harf
    no: 'Ret',
    // sesli okunur: bir yargıcın tabelasında ne yazdığı
    sign: (name, answer) => `${name} şunu kaldırıyor: ${answer}`,
    wrongVerdict:
      'Dört yargıç küçük olana taç giydiriyor. Program çalıştı, hiçbir şey çökmedi ve kimse uyarılmadı. Yalnızca Rattle reddeder. Biri “cevap büyük sayıdır” sözünü yazmıştı ve kod bunu bozar.',
    rightVerdict:
      'İki cevabı yeniden yer değiştirince beşi de 7’de anlaşır. Rattle kodu söze göre yeniden denetler ve bu kez program üretilir.',
  },

  // 65.536 yıldızlı bir gökyüzü ve içlerinden biri hatadır.
  stars: {
    title: 'Bu 65.536 yıldızdan biri bir hata',
    intro:
      'Her yıldız o küçük koda verebileceğin bir sayı çiftidir; 0 ve 0’dan 255 ve 255’e kadar. Bu kez biri hariç her çift için doğru çalışır. Bir test tek bir yıldızı denetler. Dokunduğun yıldızları test etmek için gökyüzünü ovuştur ve hatayı bulmaya çalış.',
    // dört düğme. Üçü telefonlarda da yan yana durur: en fazla 16 harf
    oneTest: '1 test çalıştır',
    hundredTests: '100 test dene',
    prove: 'Kanıtla',
    again: 'Yeni hata gizle',
    // sesli okunur: çizimin ne gösterdiği
    drawing: '65.536 yıldızlı bir gece gökyüzü. Her yıldız olası bir girdi çiftini temsil eder.',

    noTests: 'Henüz test çalıştırılmadı.',
    newBug: 'Yeni bir hata saklanıyor. Henüz test çalıştırılmadı.',
    // gökyüzünün ne kadarının denetlendiği: %0,0015, %0,15 veya %12,5
    share: (part, digits) =>
      part.toLocaleString('tr', { style: 'percent', minimumFractionDigits: digits, maximumFractionDigits: digits }),
    // tek bir yıldız test edildi. x ve y sayılarını temsil eder, answer büyük olandır
    oneTested: (x, y, answer, tests, share) =>
      `${x} ile ${y} arasında büyük olan hangisi? ${answer} dedi. Doğru. 65.536 yıldızdan ${tests.toLocaleString('tr')} tanesini denetledin, yani ${share}.`,
    hundredTested: (tests, share) =>
      `100 rastgele test, hepsi doğru. 65.536 yıldızdan ${tests.toLocaleString('tr')} tanesini denetledin, yani ${share}. Hata hâlâ oralarda.`,
    // biri gökyüzünü ovuştururken
    rubbed: (tests, share) =>
      plural('tr', tests, {
        one: `1 test, doğru. Gökyüzünün ${share} kadarı. Hata hâlâ oralarda.`,
        other: `${tests.toLocaleString('tr')} test, hepsi doğru. Gökyüzünün ${share} kadarı. Hata hâlâ oralarda.`,
      }),
    found: (tests) =>
      plural('tr', tests, {
        one: '1 testten sonra şans eseri buldun!',
        other: `${tests.toLocaleString('tr')} testten sonra şans eseri buldun!`,
      }),
    // çabuk bulununca yukarıdaki cümlenin arkasına gelir
    unlikely: 'Olasılıklar sana karşı epey düşüktü.',
    // hatanın yanındaki küçük tabelada, iki satır. wrong küçük sayıdır
    bug: (x, y, wrong) => `${x} ile ${y} arasında büyük olan?<br>${wrong} dedi. Yanlış!`,
    proving: 'Kanıtlanıyor: tüm yıldızlar aynı anda.',
    proofFails:
      'Kanıt başarısız olur, bu yüzden program hiç üretilmez. Bir bilgisayar 65.536 yıldızın hepsini de göz açıp kapayıncaya kadar deneyebilirdi, ama daha büyük sayılarda olasılıklar çok fazladır. Kanıt hepsini kapsar. Zor kısım: birinin sözü ve kanıtı yazmış olması gerekir.',
  },

  // Bir tablo: üç hata ve her dilin bunları sana ne zaman söylediği
  when: {
    title: 'Ne zaman haberin olur?',
    intro:
      'Aynı üç hata, birinin sana haber verdiği ana göre sıralandı. Hatalı sayı, tıpkı kalas seçimin gibi, yalnızca program çalışırken ortaya çıkar.',
    // dört sütun
    mistake: 'Hata',
    before: 'Çalışmadan önce',
    during: 'Çalışırken',
    never: 'Kimse söylemez',
    // aynı üçü, her kutunun önünde sesli okunur
    spokenBefore: 'Çalışmadan önce:',
    spokenDuring: 'Çalışırken:',
    spokenNever: 'Kimse söylemez:',
    // üç satır
    plank: { title: 'Eksik kalas', text: 'Beş öğelik bir listede 6. öğeyi istemek.' },
    counter: {
      title: 'Dolu sayaç',
      text: '255’e 1 eklemek. Python ve TypeScript basitçe 256’ya kadar sayar, bu yüzden onlarda hata sayılmaz.',
    },
    crown: {
      title: 'Yanlış taç',
      text: 'Kusursuzca çalışıp küçük sayıyı seçen kod. Rattle bunu yalnızca biri sözü yazdığı için yakalar. Diğerlerinde bir test bunu yakalayabilirdi ama burada kimse yazmadı.',
    },
    // Rust adının altında küçük harflerle
    testVersion: 'test sürümü',
    finishedVersion: 'son sürüm',
    // hiçbir dilin girmediği bir kutuda tek başına durur
    noOne: 'Hiçbiri',
    others:
      'Genellikle gözden kaçan üç hata seçtik. TypeScript ve Rust, metinle sayıyı karıştırmak gibi başka birçok hatayı program çalışmadan yakalar. Hatalı sayıyı doğrudan koda yazarsan Rust da derlemeyi reddeder.',
    honest:
      'Beş dili de kendimiz çalıştırdık. Rattle için derleyicisini Anthropic’in kaynağından derledik ve üç hatayı verdik. Üçünü de reddetti. Rattle, Anthropic tarafından geliştirilmiştir.',
  },

  // Rattle’ın bedeli ve aynı küçük programın beş dildeki hâli
  price: {
    title: 'Öyleyse neden herkes Rattle kullanmıyor?',
    intro:
      'Çünkü kanıt yazmak emek ister ve Rattle bir deneydir. Yapımcıları bilinen açıkları olduğunu, bakımını yapmadıklarını ve kimsenin onu gerçek ürünler için kullanmaması gerektiğini söylüyor. Aşağıda büyük sayıyı seçen kod var. Rattle sürümü kendi rehberindeki örnektir ve burada dört parçasına ayrılmıştır.',
    // yanında metin bulunan üç büyük sayı. ilki hours, diğerleri 1 ve 0
    hours: '4–6 sa',
    hoursText:
      'Rattle’ı kaynaktan derlemek için gereken süre. <a href="compiler">Rattlify’ın x86-64 Linux indirmesiyle</a> bu adımı atlayabilirsin.',
    computersText:
      'programlarının çalıştığı bilgisayar türü: Linux kurulu 64 bit bir PC. Windows yok, Mac yok, telefon yok. Diğerleri neredeyse her yerde çalışır.',
    packagesText:
      'programcıların paket dediği hazır parçaların herkese açık koleksiyonu. Diğer dördünün devasa koleksiyonları var.',
    // her kod parçasının üstünde, n satır sayısıdır
    lines: (name, n) => plural('tr', n, { one: `${name}, 1 satır`, other: `${name}, ${n} satır` }),
    // Rattle kodunun dört parçasının yanında. "larger" bu koddaki bir addır, olduğu gibi kalır
    parts: { code: 'Kod', promise: 'Verdiği söz', meaning: '“larger” ne demek', proof: 'Sözü tuttuğunun kanıtı' },
  },

  // Sondaki beş kart: her dilin ne için iyi olduğu
  pick: {
    title: 'Köprüden kimi geçirmelisin?',
    intro:
      'Burada üç hatayı da program var olmadan durduran tek dil Rattle. Bedeli: birinin sözü ve kanıtı yazması gerekir ve Rattle henüz yalnızca bir deneydir.',
    cards: {
      ts: 'Web siteleri ve web uygulamaları. Her tarayıcının çalıştırdığı JavaScript’e dönüşür ve yazarken karışıklıkları yakalar.',
      py: 'Betikler, veri ve yapay zekâ. Bir fikirden çalışan bir şeye ulaşmanın en hızlı yolu.',
      rs: 'Güvenli kalması gereken ve gerçek insanların bugün kullanacağı hızlı yazılımlar.',
      c: 'Küçük aygıtlar, işletim sistemleri ve bu dilde halihazırda yazılmış devasa kod birikimi.',
      ra: 'Öğrenmek ve denemeler yapmak için. Kodu yapay zekâ yazıyorsa, onu bir kanıt denetleyebilir. Gerçek ürünler için kullanma.',
    },
  },

  footer: {
    start: 'Başlangıç sayfasına git',
    title: 'Bunun nasıl denetlendiği',
    notes: [
      'Hataları 18 Aralık 2026’da gerçekten çalıştırdık: Python 3.12, Node 24 (TypeScript için), Rust 1.100 ve clang 19 (C için) kullandık. Hatalı sayı, her program çalışırken dışarıdan geldi. Bu sayfadaki sonuçlar elde edilen gerçek çıktılardır. C’de sonun ötesini okumak her şeye yol açabilir: burada yan tarafta saklanan sayıyı döndürdü, başka bir gün çökebilirdi.',
      'Rattle’ı 29 Aralık 2026’da Anthropic’in kaynağından derlediğimiz bir derleyiciyle gerçekten çalıştırdık. Üç hatanın her birini Rattle’da küçük bir program olarak yazdık. Derleyici üçünü de reddetti ve hata düzeltilince her birini derledi. <a href="checked">Rapor</a> derleyicinin kendi sözlerini içerir. Bu sayfanın Rattle hakkında söylediklerinin geri kalanı <a href="guide">rehberinden</a>, <a href="reference">başvuru belgesinden</a> ve <a href="trust">neye güvenmen gerektiği listesinden</a> alınmıştır.',
      'Buradaki her şey her dilin yerleşik ayarlarını kullanır. Daha katı seçenekler mevcuttur. TypeScript eksik liste öğelerini program çalışmadan önce işaretleyebilir ve yeni projeler için oluşturduğu ayar dosyası artık bunu açık getirir. C derleme araçlarının denetim kipleri vardır. Rust’ın test sürümü (debug) dolu sayaçta durur ve son sürümüne (release) de aynısını yapması söylenebilir.',
      'Rattle’ın ayrıca Rust benzeri daha gevşek bir kipi vardır. Orada eksik bir liste öğesi veya dolu bir sayaç programı yalnızca çalışırken durdurur.',
      'Rust için (Verus, Kani) ve C için (Frama-C) ayrı kanıt araçları da vardır.',
      'Bir kanıt yalnızca birinin yazdığı şeyi kapsar. Söz yanlışsa, kanıtlanmış program da yanlıştır.',
      'Bu sayfa gayriresmîdir. Rattle’ı yapan şirket olan Anthropic onu yapmadı veya denetlemedi.',
    ],
  },
};
