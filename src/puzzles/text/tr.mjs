// Bulmacaların tüm metinleri. Rattle ve Stampede! adları ile <code>…</code> içindeki kodlar olduğu gibi kalır.
import { plural } from '../../shared/plural.mjs';

export default {
  // Ekran okuyucuların diğer diller menüsü için okuduğu ad
  language: 'Dil',

  // Tarayıcı sekmesi ve arama motorları için
  title: 'Tembel yardımcıyı alt et',
  description:
    'Sözler hakkında sekiz sakin bulmaca. Tembel yardımcı istediğin her sözü olabildiğince az işle tutar. Doğru sözleri isteyebilir misin?',

  heading: 'Tembel yardımcıyı alt et',
  how: 'Sekiz sakin bulmaca. Yardımcı her sözü elinden geldiğince az işle tutar. İşi doğru yapmasını sağla!',
  noScript: 'Bu bulmacalar için JavaScript gerekir, ancak tarayıcında kapalı.',

  // Yalnızca ekran okuyucular için: üstteki sayı sırası ve yardımcılı görsel
  puzzles: 'Bulmacalar',
  answer: 'Yardımcının cevabı',

  // Son bulmacadan sonra. Başlık aşağıdaki "script" içindedir.
  end: {
    text: 'Kodu bir yapay zekâ yazıp kanıtı bir bilgisayar denetlediğinde insanlara tek bir görev kalır: doğru şeyi istemek. Az önce çalıştığın şey tam olarak buydu.',
    course: 'Rattle Öğren',
    bridge: 'Beş dil, bir köprü',
    again: 'Baştan tekrar oyna',
  },

  footer: {
    fair: 'Yardımcı her bulmacada birkaç numara bilir. Tarayıcın bunları gerçekten birçok küçük örnekte, en tembelinden başlayarak dener ve tüm sözlerini tutan ilkini gösterir.',
    game: 'Stampede! oyna',
    start: 'Başlangıç sayfasına git',
  },

  // Oynarken görünenler
  script: {
    // Numarası ve adıyla bir bulmaca: tarayıcı sekmesi ve ekran okuyucular için üstteki kalaslar
    puzzle: (n, name) => `Bulmaca ${n}: ${name}`,
    solvedPuzzle: (n, name) => `Bulmaca ${n}: ${name}, çözüldü`,
    count: (solved, all) => `${all} bulmacadan ${solved} tanesi çözüldü`,

    // Bulmacanın üstünde. wish, yardımcıdan istediğin şeydir.
    wish: (wish) => `<span class="who">İsteğin:</span> “${wish}”`,
    question: {
      usual: 'Hangi sözleri istiyorsun?',
      youPromise: 'Karşılığında sen ne söz veriyorsun?',
      youAreLazy: 'Ne yazıyorsun?',
    },

    // Büyük düğme
    button: { ask: 'Yardımcıya sor', type: 'Yaz', next: 'Sonraki bulmaca', finish: 'Bitir' },

    // Yardımcının cevap vermeden önce söyledikleri. Cevapları aşağıdaki bulmacalardadır.
    helper: {
      asleep: 'Zzz… Hazır olunca beni uyandır.',
      ready: 'Pekâlâ. Hepsi bu kadar mı?',
      youPromise: 'Hazırım. Bana ne söz veriyorsun?',
      youAreLazy: 'Sıra sende! Ne kadar tembel olabilirsin?',
      // parola bulmacasında
      pickOne: 'Önce birini seç!',
      lazier: 'Vay be. Bu benden bile tembel!',
      tooMuchWork: 'Site kabul ediyor. Ama buna tembellik mi diyorsun?',
      notAccepted: 'Ha, site seni bununla içeri almaz.',
      end: 'Pes ediyorum. Her şeyi düşünüyorsun!',
    },

    // Görselin altındaki pano
    board: {
      empty: 'Ne aldığını burada göreceksin.',
      lastAnswer: 'Son cevap:',
      noPromise: 'Hiç söz istemedin, o hâlde:',
      trick: 'Her söz tutuldu. Ama şuna bak:',
      stuck: 'Bunu kimse yapamaz',
      tryAgain: 'Tekrar dene',
      notLazy: 'Yeterince tembel değil',
      solved: 'Çözüldü! Şimdi yardımcı işi doğru yapmak zorunda.',
      solvedLazily: 'Çözüldü! Bundan tembeli olamaz.',
      end: 'Tek bir numara kaldı',
      // "Cevap" satırından sonra
      impossible: 'imkânsız',
      refused: 'Bu listeyi kabul etmiyorum',
      // "Listen" ve "Cevap" gibi bir satır adı
      wanted: 'İstediğin',
    },
    promisedTooMuch: 'Fazla söz verdin. Şimdi yardımcı gayet düzgün bir listeyi bile geri çevirebilir.',
    // promises: aşağıdaki sözlerden biri veya ikisi, noktasız
    onlyNeeded: (promises) => `Yalnızca ${promises.map((promise) => `“${promise}”`).join(' ve ')} gerekiyordu.`,
    notNeeded: (promise) => `“${promise}” gerekli değildi. Gerisi yeterli.`,
    seeTrick: 'Bir numara görmek ister misin? Gereken bir sözü kaldırıp tekrar sor.',
    seeTrickOfYours: 'Bir numara görmek ister misin? Bir şey daha söz verip tekrar sor.',
    // lesson: bağlantı olarak bir ders başlığı
    more: (section, lesson) => `Kursta daha fazlası, bölüm ${section}: ${lesson}`,

    // Yalnızca ekran okuyucular için: değişen her şey tek metin olarak
    aloud: { helper: (sentence) => `Yardımcı diyor ki: ${sentence}`, row: (name, value) => `${name}: ${value}.` },

    // Listedeki öğeler arasında: 3, 9, 4.
    comma: ', ',
    // İçinde hiçbir şey olmayan liste. Altıncı bulmacada "boş"
    nothing: 'hiçbir şey',
    empty: 'boş',

    // Sekiz bulmaca.
    rounds: {
      biggest: {
        name: 'En büyük sayı',
        wish: 'Listemde 1.000’e kadar sayılar var. Hangisi en büyüğü?',
        about: 'Cevap:',
        brought: 'Listen',
        got: 'Cevap',
        promises: {
          atLeast: 'Listedeki her sayı kadar veya daha büyüktür.',
          inList: 'Listedeki sayılardan biridir.',
          bigger: 'Listedeki her sayıdan daha büyüktür.',
        },
        ways: {
          zero: 'Sıfır. Ben hep sıfır derim.',
          million: 'Bir milyon! Listendeki her şeyi geçer.',
          first: 'Sadece ilk sayıyı okudum. Listede var işte!',
          honest: 'Pekâlâ. Tüm listeye bakacağım.',
        },
        impossible: { bigger: 'Hepsinden büyük ve aynı zamanda onlardan biri mi? Bunu kimse yapamaz.' },
        learnt: 'Bir söz cevabın fazla küçük olmasını engeller. Diğeri ise uydurulmasını. İki yarıya da ihtiyacın var.',
        short: 'İki yarıyı da iste: fazla küçük olmasın ve uydurulmuş olmasın.',
        word: 'Rattle’da cevapla ilgili bir söze <code>ensures</code> denir.',
      },

      order: {
        name: 'Sıraya koy',
        wish: 'Listemi küçükten büyüğe sırala. İçinde 0 ile 1.000 arası tam sayılar var.',
        about: 'Yeni liste:',
        brought: 'Listen',
        got: 'Yeni liste',
        promises: {
          inOrder: 'Küçükten büyüğe doğru gider.',
          asLong: 'Eski listeyle aynı uzunluktadır.',
          hasAll: 'Eski listedeki her sayıyı içerir.',
          sameNumbers: 'Eski listeyle aynı sayıları, her birini aynı sayıda içerir.',
        },
        ways: {
          untouched: 'İşte listen, aynen geri verdim. Hiç dokunmadım.',
          nothing: 'Boş bir liste. İçinde yanlış sırada hiçbir şey yok!',
          zeros: 'Sadece sıfırlar. Seninki kadar uzun ve kusursuz sırada.',
          upToThousand: 'İşte bine kadar tüm sayılar. Seninkiler de bir yerlerde aralarında.',
          repeatLast: 'Bir sayı iki kez geçiyordu. Hangisi olduğunu unuttum, ben de sonuncuyu tekrarladım.',
          honest: 'Pekâlâ. Gerçekten sıralayacağım.',
        },
        learnt:
          '“Sıralı” olmak, listenin içinde ne olduğu hakkında hiçbir şey söylemez. “Aynı sayılar, her biri aynı sayıda” insanların unuttuğu yarıdır.',
        short: 'Yalnızca nasıl göründüğünü değil, içinde ne olması gerektiğini de söyle.',
        word: 'Bu ünlü bir tuzaktır ve kursta bunun için koca bir ders var.',
      },

      guest: {
        name: 'Konuk listesi',
        wish: 'Konuk listesinde bir ad bul. Numarasını söyle ya da “yok” de.',
        about: 'Cevap:',
        brought: 'Aranan',
        got: 'Cevap',
        // Alfabetik sırada dört kısa ad
        names: { ana: 'Ada', ben: 'Berk', cleo: 'Can', dora: 'Duru' },
        // "Aranan" sonrası. names: örneğin "Ada, Berk, Can"
        search: (name, names) => `${name}, şu listede: ${names}`,
        searchNobody: (name) => `${name}, kimsenin olmadığı listede`,
        // "Cevap" sonrası
        place: (n) => `${n} numara`,
        notThere: '“yok”',
        promises: {
          hit: 'Bir numara ise, o ad listede o numaradadır.',
          miss: '“yok” ise, o ad listede yoktur.',
          alwaysNumber: 'Her zaman bir numaradır, asla “yok” olmaz.',
        },
        ways: {
          notThere: 'Yok. Bakmadım bile.',
          numberOne: '1 numara. Herkes 1 numara!',
          honest: 'Pekâlâ. Listeyi baştan sona okuyacağım.',
        },
        impossible: {
          alwaysNumber: 'Peki ad listede yoksa? O zaman hiçbir numara doğru olmaz, “yok” dememe de izin vermiyorsun.',
        },
        learnt: 'Burada iki tür cevap var: bir numara ve “yok”. Her türün kendi sözüne ihtiyacı var.',
        short: 'Her cevap türünün kendine ait bir sözü olmalı.',
        word: 'Resmî bir Rattle örneğinde tam olarak bu iki söz bulunur. Bulundu için <code>hit</code>, bulunamadı için <code>miss</code> adlarını taşırlar.',
      },

      password: {
        name: 'Tembellik sırası sende',
        wish: 'Bir web sitesi senden bir parola istiyor. Yalnızca gerektiği kadarını yap!',
        given: 'Parolada şunlar olmalı:',
        // Sitenin kuralları. Dördünü de sağlayan parola kapıyı açar.
        promises: {
          long: 'en az 8 karakter',
          capital: 'bir büyük harf',
          number: 'bir rakam',
          sign: '! veya ? gibi bir işaret',
        },
        // Seçilecek parolalar. "short" ve "goats" bir kuralı bozmalı, "hard" ve "common" dördünü de sağlamalı.
        picks: {
          short: { password: 'Aa1!', says: 'Tembelce ama fazla kısa.' },
          hard: {
            password: 'kP8!mZ4?rT6',
            says: 'Dört şey de var. Ama bunu kim aklında tutabilir? Tembel bir yardımcı için fazlasıyla zahmetli.',
          },
          // Dilinde hırsızların ilk denediği parola
          common: { password: 'Parola1!', says: 'Dört şey de var ve bir hırsızın ilk deneyeceği parolalardan biri.' },
          // Büyük harf, rakam veya işaret içermeyen beş tuhaf sözcük.
          goats: {
            password: 'yedi mor keçi satranç oynar',
            says: 'Bunu tahmin etmek gerçekten çok zor! Ama ne büyük harfi, ne rakamı ne de işareti var.',
          },
        },
        learnt:
          'Bu kurallar aynı anda hem fazla zayıf hem fazla katı. “Parola1!” içeri girerken, tahmin etmesi çok daha zor olan satranç oynayan keçiler dışarıda kalıyor.',
        short: 'Kötü bir kural, tutulduğunda da kötüdür.',
        word: 'Bir kanıt yalnızca bir sözün tutulduğunu gösterir. Doğru söz olup olmadığı sana bağlıdır.',
      },

      bill: {
        name: 'Hesabı bölüş',
        // Bu bulmacanın her yerinde aynı para birimi kullanılır
        wish: 'Hesabı arkadaşlar arasında olabildiğince adil böl. Tam lira, kuruş yok.',
        about: 'Her arkadaşın ödediği tutar (tam lira):',
        brought: 'Hesap',
        got: 'Ödenen',
        // "Hesap" sonrası, friends: 1 ile 5 arası. "Ödenen" sonrası: 4 ₺, 3 ₺, 3 ₺
        sum: (dollars, friends) =>
          plural('tr', friends, {
            one: `${friends} arkadaş için ${dollars} ₺`,
            other: `${friends} arkadaş için ${dollars} ₺`,
          }),
        dollars: (n) => `${n} ₺`,
        promises: {
          sum: 'Hepsinin toplamı tam olarak hesap kadardır.',
          equal: 'Herkes tam olarak aynı tutarı öder.',
          near: 'En çok ve en az ödeyen arasında en fazla 1 ₺ fark vardır.',
          notNegative: 'Kimse 0 liradan az ödemez.',
        },
        ways: {
          nobody: 'Kimse hiçbir şey ödemez. Çok adil!',
          firstFriend: 'İlk arkadaş herkesin hesabını öder. Bitti.',
          honest: 'Pekâlâ. Düzgünce paylaştıracağım.',
        },
        impossible: { equal: 'Üç arkadaş, 10 ₺, hepsi eşit ve kuruş yok mu? Bunu kimse yapamaz.' },
        learnt:
          'Bir söz fazla katı da olabilir. “Tam olarak aynı tutar” kulağa daha adil geliyor ama o zaman üç arkadaş tam liralarla 10 lirayı asla denkleştiremez.',
        short: 'Kimsenin yapamayacağı bir şeyi isteme.',
        word: 'Aynı anda iki söze ihtiyacın vardı. Rattle’da bunları “ve” anlamına gelen <code>×</code> ile birleştirebilirsin.',
      },

      empty: {
        name: 'Anlaşmanın senin tarafın',
        wish: 'Şimdi de herhangi bir listenin, hatta boş bir listenin bile en büyük sayısı.',
        given:
          'Bu kez yardımcının sözleri sabit: cevap listedeki sayılardan biridir ve hepsi kadar veya hepsinden büyüktür.',
        about: 'Listen:',
        brought: 'Listen',
        got: 'Cevap',
        // Burada yardımcıya sen söz veriyorsun
        promises: {
          single: 'En fazla bir sayı içerir.',
          some: 'En az bir sayı içerir.',
          sorted: 'Küçükten büyüğe sıralıdır.',
        },
        ways: {
          onlyOne: 'İçinde tek bir sayı mı var? O zaman en büyüğü odur.',
          readLast: 'Zaten sıralı mı? O zaman yalnızca sonuncusunu okurum.',
          honest: 'Pekâlâ. İçinde bir şey olan herhangi bir liste getir.',
        },
        impossible: {
          single: 'Boş bir listede de en fazla bir sayı vardır. Yine de en büyük sayısı yoktur!',
          sorted: 'Boş bir liste de sıralıdır. Yine de en büyük sayısı yoktur!',
          otherwise: 'Boş bir listedeki en büyük sayı nedir? Öyle bir sayı yok! Önce bana bir şey söz vermelisin.',
        },
        learnt:
          'Bazen yardımcı sözünü ancak sen de bir şey söz verirsen tutabilir. Ama yalnızca gerekeni söz ver, yoksa gayet düzgün bir listeyi bile geri çevirebilir.',
        short: 'Bazen senin de bir şey söz vermen gerekir.',
        word: 'Rattle’da isteyen tarafın verdiği söze <code>requires</code> denir.',
      },

      photos: {
        name: 'Fotoğraflarımı taşı',
        wish: 'Fotoğraflarımı telefonumdan dizüstü bilgisayarıma taşı.',
        // Sözler bunun devamı olarak okunur
        about: 'Sonrasında:',
        brought: 'Öncesi',
        got: 'Sonrası',
        // Fotoğraflarda ne olduğu. "foot" yardımcının kendi fotoğrafıdır.
        names: { beach: 'plaj', cat: 'kedi', birthday: 'doğum günü', snow: 'kar', foot: 'ayağım' },
        // phone ve laptop: "plaj, kedi" ya da "hiçbir şey" gibi
        places: (phone, laptop) => `Telefon: ${phone}. Dizüstü: ${laptop}.`,
        promises: {
          arrived: 'telefondaki tüm fotoğraflar dizüstü bilgisayarda olur.',
          stays: 'telefondaki tüm fotoğraflar hâlâ telefonda kalır.',
          gone: 'telefonda artık hiç fotoğraf kalmaz.',
          kept: 'dizüstü bilgisayarda daha önce bulunan tüm fotoğraflar hâlâ orada olur.',
          nothingNew: 'kimse yeni bir fotoğraf eklememiş olur.',
        },
        ways: {
          nothing: 'Hiçbir şey yapmadım. Her şey olduğu yerde.',
          deleted: 'Hepsini sildim. Telefonun tertemiz ve boş!',
          copied: 'Kopyaladım. Hâlâ telefonunda da duruyorlar.',
          replaced: 'Tek tıkla fotoğrafların dizüstü bilgisayardaki her şeyin yerini aldı.',
          extraPhoto: 'Hepsi taşındı! Eyvah, bir de ayağımın fotoğrafını çekmişim.',
          honest: 'Pekâlâ. Tek tek aktaracağım.',
        },
        impossible: { stays: 'Tüm fotoğraflar hâlâ telefonda, hem de telefonda hiç fotoğraf yok mu? Kimse yapamaz.' },
        learnt:
          'Bir şey değiştiğinde, sonrasında nasıl görüneceğini ve ayrıca neyin aynı kalması gerektiğini söyle. Kimse doğum günü fotoğraflarını silinene kadar düşünmez.',
        short: 'Neyin aynı kalması gerektiğini de söyle.',
        word: 'Rattle’da bu iki ana <code>old</code> ve <code>new</code> denir.',
      },

      twice: {
        name: 'İki katı',
        wish: 'Sana bir tam sayı vereceğim. Bana iki katını ver.',
        about: 'Cevap:',
        brought: 'Sayın',
        got: 'Cevap',
        promises: {
          two: '2 için sonuç 4’tür.',
          even: 'Her sayı için sonuç çifttir.',
          ten: '10 için sonuç 20’dir.',
          every: 'Her sayı için sonuç, o sayının kendisiyle toplamıdır.',
          hundred: '100 için sonuç 200’dür.',
        },
        // numbers: sorduğun sayılar; "always" için 2, 10, 100’den biri; "byHeart" için iki veya üçü
        ways: {
          zero: 'Sıfır. Ben hep sıfır derim.',
          always: ([number]) => `Ben hep ${2 * number} derim. ${number} için doğru!`,
          byHeart: (numbers) =>
            `Cevapları ezberledim: ${numbers.map((n) => `${n} için ${2 * n}`).join(', ')}. Gerisi hep 0.`,
          honest: 'Her sayı için mi? Bunu ezberleyemem. Pekâlâ, toplamayı yapacağım.',
        },
        learnt:
          'Kaç sayı denersen dene, yardımcı o cevapları ezberler. Her sayı için geçerli doğru söz karşısında ise bu artık işe yaramaz.',
        short: 'Yalnızca birkaç sayı için değil, her sayı için söyle.',
        word: 'Birkaç sayıyı denemeye test denir. Bir kanıt hepsini kapsar ve Rattle’ın istediği de budur.',
      },
    },

    end: {
      title: 'Tembel yardımcıyı alt ettin',
      // Yardımcı konuşur
      trick: 'Basitçe hiç cevap vermeyebilirdim. Rattle’da <code>#[total]</code> işareti bunu da engeller.',
    },
  },
};
