// Kurs metinleri: derslerin etrafındaki çerçeve, genel bakış ve tıkladığında sayfanın söyledikleri.
// Derslerin kendileri ../lessons/tr/ klasöründe, her biri ayrı bir dosyadadır.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Rattle Öğren',
  description:
    'Sözlerin kanıtlanana kadar derlenmeyen programlama dili Rattle için ücretsiz bir kurs. Yeni başlayanlar için, alıştırmalar ve testlerle.',
  // Sayfayı dinleyenler için tüm diller menüsünün adı
  language: 'Dil',

  // Üst çubuk. Telefonda yer dar olduğundan bunları kısa tut.
  bar: {
    skip: 'Derse atla',
    menu: 'Dersler', // en fazla 10 harf
    brand: 'Rattle Öğren',
    brandSpoken: 'Rattle Öğren: Genel bakış',
    // Sade tasarımda telefonda "Rattle Öğren" yerine geçer: en fazla 10 harf
    overview: 'Özet',
    // Betik başlayana kadar gösterilir
    lessons: (n) => plural('tr', n, { one: '1 ders', other: `${n} ders` }),
  },

  // Kursun ilk sayfası
  home: {
    compiler: {
      title: 'Kodu nasıl denetledik',
      scope:
        'Kursun kendi örneklerini Rattle derleyicisi, Rust derleyicisi veya AnTT ile denetledik. Bazılarının kasıtlı olarak başarısız olması gerekir. Belge alıntılarını ise yalnızca metin olarak karşılaştırdık.',
      report: 'Raporu oku',
      download: 'Derleyiciyi indir',
      source: 'Rattlify onu Anthropic’in değiştirilmemiş kaynağından derledi.',
    },
    title: 'Bir test tek bir girdiyi dener. Bir kanıt hepsini kapsar.',
    // Başlığın altındaki iki paragraf
    rattle:
      'Rattle, Anthropic’in yeni bir programlama dilidir. Kodunun ne söz verdiğini yazarsın ve program ancak bu sözler kanıtlandıktan sonra derlenir.',
    course: (lessons, exercises) =>
      `Bu ücretsiz kurs sıfırdan başlar ve sana ait doğrulanmış bir programla biter. ${lessons} kısa ders, ${exercises} alıştırma ve sıfır video. Okuması yaklaşık 3 saat sürer.`,
    bridge: (lessons) =>
      `Köprüde her ders için bir tane olmak üzere ${lessons} kalas var. Kapattığın her hedef bir sonraki kalası döşer.`,

    // Küçük bir fonksiyonu test ederek veya kanıtlayarak doldurduğun 256’ya 256 noktalık kare
    square: {
      label: 'Kendin dene: testler kanıta karşı',
      ask: 'Bu <code>max</code> doğru mu? Karedeki her nokta, 0 ile 255 arasındaki 65.536 sayı çiftinden bir girdiyi temsil eder.',
      pick: 'Denetlenecek kodu seç',
      runSome: '50 rastgele test çalıştır',
      runAll: 'Her girdiyi denetle',
      start: 'Rastgele testlerle başla. Hatayı bulabiliyorlar mı?',
      x: '0 ile 255 arası x',
      y: '0 ile 255 arası y',
      why: 'Tarayıcın tüm çiftleri deneyebilir, çünkü iki küçük sayının yalnızca 65.536 çifti vardır. İki 64 bitlik sayının ise hiçbir bilgisayarın deneyemeyeceği kadar çok çifti vardır. Rattle bu yüzden test yerine kanıt kullanır.',
    },

    learn: {
      title: 'Neler öğreneceksin',
      points: [
        'Bir sözleşmeyi sesli okuyup neyi söz vermeyi unuttuğunu fark etmeyi',
        'Rattle’ın Rust kipinde hiç kanıt yazmadan güvenli kod yazmayı',
        'AnTT içinde kısa tanımlarla kodun ne yapması gerektiğini anlatmayı',
        'Bunu kanıtlamayı ve sıkıcı kısmı bilgisayara bırakmayı',
        'Bir döngüyü kanıtlanabilir kılan o tek gerçeği bulmayı',
        '“Doğrulanmış” bir programın hâlâ neye söz veremediğini değerlendirmeyi',
      ],
    },
    need: {
      title: 'Nelere ihtiyacın var',
      paragraphs: [
        'Daha önce herhangi bir dilde biraz kod yazmış olmalısın. Rust ya da ileri matematik bilmen gerekmez. Buradaki her şeyi okuyarak öğrenebilirsin. Rattle’ın kendisini çalıştırmak için bir Linux bilgisayara ve biraz sabra ihtiyacın var; ayrıntılar <a href="#what-you-need">2. bölümde</a>.',
        'Rattle bir araştırma önizlemesidir. Yapımcıları bakımının yapılmadığını ve henüz gerçek ürünler için kullanılmaması gerektiğini söylüyor. Fikirler ise ondan daha uzun ömürlü olacak.',
      ],
    },

    content: {
      title: 'Kurs içeriği',
      allClosed: 'Tüm hedefleri kapattın. Burada kanıtlanacak başka bir şey kalmadı.',
      size: (lessons, minutes) =>
        `${plural('tr', lessons, { one: '1 ders', other: `${lessons} ders` })}, ${minutes} dk`,
      minutes: (n) => `${n} dk`,
      again: 'Baştan başla ve tüm hedefleri yeniden aç',
    },

    about: {
      title: 'Bu kurs hakkında',
      text: 'Bu kurs, <a href="repo:">Anthropic’in herkese açık deposunun</a> 17 Aralık 2026 tarihindeki hâline dayanan gayriresmî bir kurstur. Alıntıları özgün dosyalarla karşılaştırdık. Üç nokta atladığımız satırları gösterir. Kendi örneklerimiz için bu kaynaktan derlenen Rattle derleyicisini, Rust derleyicisini veya AnTT’yi kullandık. Her etiket ne olduğunu açıkça söyler. <a href="#how-to-use">Ayrıntılar</a>',
      startPage: 'Başlangıç sayfasına git',
    },
  },

  // Bölümler ve dersler. Başlıklar yan listede, dersin üstünde ve dersler arası bağlantılarda görünür;
  // en fazla yaklaşık 45 karakter iyi görünür.
  sections: {
    start: {
      title: 'Buradan başla',
      about: 'Rattle nedir, bugün okuyabileceğin bir sözleşme ve “doğrulanmış” sözcüğü gerçekte neyi kapsar.',
      lessons: {
        'what-is-rattle': 'Rattle nedir',
        'first-contract': 'İlk sözleşmeni oku',
        'honest-limits': '“Doğrulanmış” ne anlama gelmez',
        'how-to-use': 'Bu kursu nasıl takip etmeli',
      },
    },
    setup: {
      title: 'Bilgisayarını hazırla',
      about:
        'Nelere ihtiyacın var, derleyici nasıl derlenir ve her gün kullanacağın komutlar. Yalnızca okumak istiyorsan bu bölümü atla.',
      lessons: {
        'what-you-need': 'Nelere ihtiyacın var',
        'build-compiler': 'Derleyiciyi derle',
        'first-run': 'İlk doğrulanmış programını çalıştır',
        'new-project': 'Kendi projeni oluştur',
        'daily-commands': 'Her gün kullanacağın komutlar',
      },
    },
    rust: {
      title: 'Sıradan Rust ile başla',
      about: 'Gerekli Rust bilgileri, yalın bir dille sahiplik ve kanıt gerektirmeden bellek güvenliği sağlayan lehçe.',
      lessons: {
        'rust-basics': 'Gerekli Rust bilgileri',
        ownership: 'Sahiplik ve ödünç alma',
        'rust-dialect': 'Kanıtsız bellek güvenliği',
        'bank-program': 'Bütün bir programı oku',
        'rust-practice': 'Alıştırma: panikleme',
      },
    },
    contracts: {
      title: 'Sözleşmeler',
      about: 'Bir fonksiyonun neye ihtiyaç duyduğunu, ne döndürdüğünü ve çöküp çökemeyeceğini nasıl söylersin.',
      lessons: {
        // ensures, requires, now, old ve new Rattle dilinin sözcükleridir
        ensures: 'Fonksiyonun verdiği söz: ensures',
        requires: 'Fonksiyonun istediği şart: requires',
        'old-new-now': 'Öncesi ve sonrası: now, old ve new',
        marks: 'Panikler ve sonsuz döngüler',
        'more-clauses': 'Diğer madde türleri',
        'weak-contracts': 'Zayıf sözleşmeler',
      },
    },
    specs: {
      title: 'AnTT ile belirtim yazma',
      about: 'Sözleşmelerin ihtiyaç duyduğu küçük AnTT kısmı: fonksiyonlar, listeler, özyineleme ve mantık ifadeleri.',
      lessons: {
        'antt-basics': 'Sıfırdan AnTT',
        'values-in-clauses': 'Rattle değerleri sözleşmede nasıl görünür',
        'first-spec': 'İlk belirtim dosyanı yaz',
        'lists-recursion': 'Listeler hakkında belirtimler',
        propositions: 'Doğru önermeler kurmak',
      },
    },
    proofs: {
      title: 'İlk kanıtların',
      about: 'Hedefler, olgular ve cevaplar nasıl çalışır, sıkıcı kısmı bir taktiğe nasıl bırakırsın.',
      lessons: {
        'goals-and-answers': 'Hedefler, olgular ve cevaplar',
        'default-tactic': 'İşi bilgisayara bırak',
        'which-tactic': 'Hangi taktik ne zaman',
        holes: 'Derleyiciyle çalış: boşluklar',
        'prove-macro': 'Bir gerçeği bir kez söyle: prove!', // prove! koddur
        'prove-min': 'Alıştırma: min fonksiyonunu doğrula', // min bir fonksiyondur
      },
    },
    arithmetic: {
      title: 'Sürprizsiz aritmetik',
      about: 'Her artı işaretinin sana neden bir soru sorduğu ve cevaplamanın üç iyi yolu.',
      lessons: {
        'every-plus': 'Her artı işareti bir sorudur',
        'three-answers': 'Cevaplamanın üç yolu',
        'average-practice': 'Alıştırma: doğru bir ortalama',
      },
    },
    loops: {
      title: 'Döngüler',
      about: 'Rattle’ın senden fikir istediği tek yer: döngü çalışırken neyin doğru kaldığı ve döngünün neden bittiği.',
      lessons: {
        'why-invariants': 'Döngüler neden yardımına ihtiyaç duyar',
        'count-loop': 'Adım adım bir for döngüsü', // for koddur
        'while-measure': 'while döngüleri ve ölçütler', // while da koddur
        induction: 'Tümevarımla yardımcı teoremler',
        'loop-practice': 'Alıştırma: değişmezi bul',
      },
    },
    ownership: {
      title: 'Derinlemesine sahiplik',
      about:
        'Rattle, kapsam dışına çıkan değerler konusunda Rust’tan daha katıdır. Nedenleri ve bununla çalışma yolları.',
      lessons: {
        'linear-types': 'Doğrusal türler, Drop ve Copy', // Drop ve Copy Rust adlarıdır
        consuming: 'Bir değeri tüketmek',
        'mut-contracts': 'Değişen şeyler için sözleşmeler',
      },
    },
    types: {
      title: 'Sözünü tutan türler',
      about: 'Bir türe kuralı bir kez koy, her metot buna güvenebilsin.',
      lessons: {
        'invariants-models': 'Değişmezler ve modeller',
        'ghost-traits': 'Belirtimli trait’ler',
        'generics-closures': 'Genel türler ve kapanışlar',
      },
    },
    advanced: {
      title: 'İleri konulara kısa bir tur',
      about: 'Dosyalar, iş parçacıkları, async, ondalık sayılar ve ham işaretçiler. Şimdilik bunları tanıman yeter.',
      lessons: {
        'io-contracts': 'Girdi ve çıktı hakkında sözler',
        'threads-locks': 'İş parçacıkları ve kilitler',
        'async-cancel': 'Async ve iptal etme',
        'floats-simd': 'Ondalık sayılar ve hızlı vektörler',
        'unsafe-code': 'Ham işaretçiler ve elle kanıtlar',
      },
    },
    trouble: {
      title: 'Çalışmadığında',
      about: 'Hatalar nasıl okunur ve kapanmayan hedefler için sakin bir yöntem.',
      lessons: {
        'read-errors': 'Bir hata iletisini oku',
        'open-goals': 'Açık hedefler için bir yöntem',
        'error-table': 'Sık karşılaşılan sorunlar ve çözümleri',
      },
    },
    trust: {
      title: '“Doğrulanmış” gerçekte ne demek',
      about: 'Hâlâ nelere güvenmek zorundasın ve doğru bir kanıt seni nasıl kandırabilir.',
      lessons: {
        'trusted-base': 'Hâlâ nelere güvenmek zorundasın',
        misleading: 'Yanıltıcı sözleşmeler',
        'axioms-and-ffi': 'Aksiyomlar ve yabancı kod',
      },
    },
    project: {
      title: 'Bitirme projesi: sift', // sift projenin adıdır
      about: 'Bir fikirden son kanıtına kadar eksiksiz doğrulanmış bir sandık kur, sonra iki büyük gerçek örneğe bak.',
      lessons: {
        'capstone-brief': 'Görev tanımı ve plan',
        'capstone-code': 'Sözleşmeler, belirtim ve kod',
        'capstone-invariants': 'Değişmezler',
        'capstone-proof': 'Kanıtlar ve onları bozmak',
        'case-studies': 'İki gerçek program',
      },
    },
    finish: {
      title: 'Bitiş',
      about: 'Kendini sına, özet kartı ile sözlüğü elinin altında tut.',
      lessons: {
        'final-quiz': 'Bitirme testi',
        'cheat-sheet': 'Özet kartı',
        glossary: 'Sözlük',
        'next-steps': 'Buradan nereye',
      },
    },
  },

  // Her dersin kendi metninin etrafında bulunan öğeler
  lesson: {
    section: (n, title) => `Bölüm ${n}: ${title}`,
    // Hedef dersten gelir: "Hedef: Rattle'ın sıradan bir dilden nasıl ayrıldığını bir arkadaşına anlat."
    goal: (goal) => `<b>Hedef:</b> ${goal}`,
    // Yalnızca çevrilmiş kurslar için: henüz çevrilmemiş bir dersin üstünde görünür
    notTranslated: 'Bu dersi henüz kimse çevirmedi, bu yüzden burada İngilizce görünüyor.',
    table: 'Tablo', // sayfayı dinleyenler için her tablonun adı
    hint: 'İpucu göster',
    solution: 'Çözümü göster',
    quiz: 'Kendini sına',
    finalQuiz: 'Sorular',
    check: 'Cevabı denetle',
    answer: 'Cevap',
    done: 'Bu hedefi kapalı olarak işaretle',
    // Bir dersin sonundaki iki bağlantı.
    cite: 'Alıntıyı kopyala',
    credit: 'Uzun bölümler kopyalarken kaynak göster',
    links: 'Önceki ve sonraki ders',
    previous: 'Önceki',
    next: 'Sonraki',
    backTo: 'Geri dön',
    overview: 'Kurs özeti',
  },

  // Bir kod parçasının üstündeki satır: ne olduğu ve nereden geldiği. Yanında "Kopyala" düğmesi olduğu için kısa tut.
  code: {
    terminal: 'Uçbirim',
    output: 'Çıktı',
    error: 'Hata iletisi',
    goal: 'Açık bir hedef',
    signs: 'İşaretler',
    fromRepository: 'Depodan',
    // Fare satırın üstünde durduğunda açılan metin: more
    notCompiled: { line: 'Kurs örneği, derlenmedi', more: 'Bu kurs için yazıldı. Derlenmedi.' },
    runsAsRust: {
      line: 'Bu kurs için Rust olarak çalıştırıldı',
      more: 'Rattle derleyicisiyle değil, sıradan Rust olarak derlenip çalıştırıldı.',
    },
    rustRefuses: { line: 'Rust bunu reddeder' },
    // Aşağıdaki altısı gerçek araçlarla denetlenmiş kodun üstünde yer alır. Her denetim verification/REPORT.md içindedir.
    checkedByRattle: {
      line: 'Rattle derleyicisiyle denetlendi',
      more: 'Bu kurs için yazıldı. Rattle derleyicisi onu kanıtlarıyla birlikte derledi.',
    },
    checkedByRattleInContext: {
      line: 'Rattle derleyicisiyle bağlam içinde denetlendi',
      more: 'Bu kurs için yazıldı. Rattle derleyicisi onu kanıtlarıyla birlikte, bu parçanın dışarıda bıraktığı kısımları ekleyen küçük bir sandık içinde derledi.',
    },
    rattleRefuses: {
      line: 'Rattle bunu reddeder',
      more: 'Bu kurs için yazıldı. Rattle derleyicisi onu dersin anlattığı nedenle reddeder.',
    },
    checkedByAntt: { line: 'AnTT ile denetlendi', more: 'Bu kurs için yazıldı. AnTT bunu kabul eder.' },
    checkedByAnttInContext: {
      line: 'AnTT ile bağlam içinde denetlendi',
      more: 'Bu kurs için yazıldı. AnTT bunu ihtiyaç duyduğu içe aktarmalarla kabul eder.',
    },
    builtByBazel: {
      line: 'Bazel ve Rattle derleyicisiyle derlendi',
      more: 'Bu kurs için yazıldı. Bazel, bu dosyanın parçası olduğu projeyi Rattle derleyicisiyle derledi.',
    },
  },

  // Sayfayı kullanırken çıkan metinler
  script: {
    pageTitle: (lesson) => `${lesson} | Rattle Öğren`,

    // Çubuktaki iki anahtar. Her biri neye geçeceğini söyler.
    dark: 'Koyu kip',
    light: 'Açık kip',
    plain: 'Sade tasarım',
    canyon: 'Kanyon tasarımı',

    // Telefon yalnızca <span> öncesini gösterir, bu yüzden iki sayı da orada olmalıdır
    progress: (closed, all) => `${closed}/${all}<span> hedef kapatıldı</span>`,
    goalClosed: 'Hedef kapatıldı:', // sayfayı dinleyenler için ders başlığından önce okunur
    closeGoal: 'Bu hedefi kapat ve devam et',
    closeLastGoal: 'Bu hedefi kapat',
    reopenGoal: 'Bu hedefi yeniden aç',
    reopenAll: 'Tüm hedefler yeniden açılsın mı? Bu kurstaki ilerlemen silinecek.',

    // Genel bakıştaki büyük düğme
    start: 'İlk derse başla',
    goOn: (lesson) => `Devam et: ${lesson}`,
    openCheatSheet: 'Özet kartını aç',

    copy: 'Kopyala',
    copied: 'Kopyalandı',
    copyYourself: 'Kopyalamak için metni seç', // tarayıcı sayfanın kopyalamasına izin vermezse

    quiz: {
      choose: 'Önce bir cevap seç.',
      right: 'Doğru.',
      wrong: 'Tam değil. Başka bir tane dene.',
      // Bitirme testinin altı
      soFar: (right, left) => `İlk denemede ${right} doğru. Kalan soru: ${left}.`,
      good: (right, all) => `İlk denemede ${all} sorudan ${right} doğru. Konuyu iyi biliyorsun.`,
      again: (right, all) =>
        `İlk denemede ${all} sorudan ${right} doğru. Kaçırdığın soruların arkasındaki derslere dön, sonra tekrar dene.`,
    },
    // Testin yanında Rattle’ın kaldırdığı küçük tabela: en fazla 5 harf
    sign: { ask: '?', yes: 'Evet', no: 'Hayır' },

    // Genel bakıştaki tüm girdiler karesinin altı. max(201, 77) koddur.
    square: {
      // Görseli göremeyenler için anlatır. status aşağıdaki cümlelerden biridir.
      picture: (status) => `max fonksiyonunun tüm girdilerinin haritası. ${status}`,
      untried: 'Henüz hiçbir girdi denenmedi.',
      newCode: 'Yeni kod. Henüz hiçbir şey denenmedi.',
      checking: 'Denetleniyor…',
      // percent zaten yazılmış gelir, örneğin 0.08
      somePassed: (tried, percent) =>
        `${tried.toLocaleString('tr')} girdi denendi ve hepsi geçti. Bu, karenin %${percent} kadarı. Kod doğru mu?`,
      someFailed: (wrong, tried, x, y, result) =>
        `Denenen ${tried.toLocaleString('tr')} girdiden ${wrong.toLocaleString('tr')} tanesi yanlış sonuç verdi. Örneğin, max(${x}, ${y}) sonucu ${result} oldu.`,
      allPassed: 'Söz, 65.536 girdinin tümü için geçerli.',
      oneFailed: (x, y, result) => `65.536 girdiden 1 tanesinde söz bozuldu: max(${x}, ${y}) sonucu ${result} oldu.`,
      manyFailed: (wrong, x, y, result) =>
        `${wrong.toLocaleString('tr')} girdide söz bozuldu. Örneğin, max(${x}, ${y}) sonucu ${result} oldu.`,
    },
  },
};
