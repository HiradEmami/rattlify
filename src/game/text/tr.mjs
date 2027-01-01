// Stampede! oyununun tüm metinleri.
// Stampede!, Ra ve Rattle adları ile x, a + b, if, u8, %, ≤, ≢, ≡, ×, cross, stampede kodları olduğu gibi kalır.
import { plural } from '../../shared/plural.mjs';

export default {
  // Ekran okuyucular için diller listesinin adı
  language: 'Dil',

  // Tarayıcı sekmesi ve arama sonuçları için
  title: 'Stampede! Kanıtlar hakkında bir oyun',
  description:
    'Sayılar yoldan akın akın geliyor. Köprüye ulaşmadan kuralı bozanlara dokun. Ta ki 256’sı birden gelip yalnızca bir kanıt yardım edene dek.',

  // İlk ekran. <span> içindeki sözcükler yer varsa aynı satırda kalır.
  intro: 'Kuralı bozan sayılara dokun, <span>köprüye ulaşmadan önce.</span>',
  play: 'Oyna',
  endlessRounds: 'Sonsuz turlar',
  puzzles: 'Bunun yerine sakin bulmacalar',
  startPage: 'Başlangıç sayfası',

  // JavaScript kapalıysa oyun yerine gösterilir
  noScript: { why: 'Bu oyun için JavaScript gerekir, ancak tarayıcında kapalı.', link: 'Başlangıç sayfasına git' },

  // Yalnızca ekran okuyucular için
  labels: { canvas: 'Numaralı koşucularla köprüye giden yol', otherPages: 'Diğer sayfalar', pause: 'Duraklat' },

  // Oyun çalışırken söyledikleri
  script: {
    // İki anahtar. İlk ekranda da bulunur.
    sound: 'Ses',
    slower: 'Daha yavaş koşucular',
    // İlk ekranda. score: 1.250 gibi bir sayı
    best: (score) => `En yüksek skorun ${score}.`,

    // Ra’nın altındaki büyük düğme. En fazla yaklaşık 12 harf. Aşağıdaki cümlelerde de aynı ifade kullanılır.
    prove: {
      button: 'Kanıtla!',
      done: 'Kanıtlandı',
      // Ekran okuyucular için: düğme basılabilirken ve ondan önce
      ready: 'Kanıtla',
      notReady: (written, all) => `Kanıtla. Kanıtın ${all} parçasından ${written} tanesi yazıldı`,
    },

    // Ekran okuyucular için: üstteki kalas sırası
    planks: (left, all) => `${all} kalastan ${left} tanesi kaldı`,
    // Büyük izdihamda köprünün altındaki küçük etiket. n: kaç tanesinin geçtiği
    across: (n) => `${n} geçti`,

    // Tabelalardaki kurallar.
    // title: tabelada sözlerle kural.
    // road: yola büyük harflerle boyanır, olabildiğince kısa, en fazla yaklaşık 10 harf.
    // no: bir sayının neden geçemeyeceği. yes: neden geçebileceği. Ra bunları tam cümle olarak söyler.
    // explain: kuralı açıklayan kartta, en fazla yaklaşık 130 harf.
    rules: {
      small: {
        title: (n) => `${n} sayısından küçük`,
        road: (n) => `${n} altı`,
        no: (x, n) => `${x} sayısı ${n} sayısından küçük değil.`,
        yes: (x, n) => `${x} sayısı ${n} sayısından küçük.`,
        explain: (n) => `x koşucunun üstündeki sayıdır. Köprü, x değerinin ${n} sayısından küçük olmasını ister.`,
      },
      upto: {
        title: (n) => `En fazla ${n}`,
        road: (n) => `en çok ${n}`,
        no: (x, n) => `${x} sayısı ${n} sayısından büyük.`,
        yes: (x, n) => `${x} sayısı ${n} sayısından küçük.`,
        // Sınırın kendisi: “10 sayısından küçük” kuralının hemen ardından gelen ikinci dalgada ve sonrakilerde
        allowedNow: (n) => `Artık ${n} geçebilir.`,
        equal: (n) => `${n} sayısı ${n} sayısından büyük değil.`,
        explain: (n) => `≤ “küçük veya eşit” demektir; yani ${n} sayısı da geçebilir.`,
      },
      not: {
        title: (n) => `${n} hariç tüm sayılar`,
        road: (n) => `${n} hariç`,
        no: (n) => `Geçemeyen tek sayı ${n}.`,
        yes: (x, n) => `${x}, ${n} değil.`,
        explain: (n) => `≢ “eşit değil” demektir. Yalnızca ${n} dışarıda kalmalı.`,
      },
      even: {
        title: 'Yalnızca çift sayılar',
        road: 'çift',
        no: (x) => `${x} tek sayı.`,
        yes: (x) => `${x} çift sayı.`,
        explain:
          'Çift sayılar 0, 2, 4, 6 veya 8 ile biter. % bölmeden kalandır: 7 % 2 sonucu 1, 8 % 2 sonucu 0 olur. ≡ “eşittir” demektir.',
      },
      tens: {
        title: 'Yalnızca 0, 10, 20 …',
        road: '0, 10, 20 …',
        // digit: x sayısının son rakamı
        no: (x, digit) => `${x} sayısının son rakamı 0 değil, ${digit}.`,
        yes: (x) => `${x} sayısının son rakamı 0.`,
        zero: '0 % 10 sonucu 0.',
        explain:
          'Bu sayıların son rakamı 0 olur. % bölmeden kalandır: 25 % 10 sonucu 5, 30 % 10 sonucu 0 olur. ≡ “eşittir” demektir.',
      },
      between: {
        title: (a, b) => `${a} ile ${b} arası`,
        road: (a, b) => `${a}–${b}`,
        tooSmall: (x, a) => `${x} sayısı ${a} sayısından küçük.`,
        tooBig: (x, b) => `${x} sayısı ${b} sayısından büyük.`,
        yes: (x, a, b) => `${x}, ${a} ile ${b} arasında.`,
        explain: 'İki kural arasındaki × “ve” demektir. İkisi birden doğru olmalıdır.',
      },
      // Kutulardan oluşan bir liste. Yerler 0’dan başlar.
      place: {
        title: (last) => `0 ile ${last} arası yerler`,
        road: (last) => `0–${last}`,
        no: (i, last) => `${i} numaralı yer yok, son yer ${last}.`,
        yes: (i) => `${i} numaralı yer listede var.`,
        // count: kaç yer olduğu, 3 ile 7 arasında
        explain: (count, last) => {
          const inWords = { 3: 'üç', 4: 'dört', 5: 'beş', 6: 'altı', 7: 'yedi' }[count];
          return `Koşucunun yer numarası kutunun altındaki kalın sayıdır. 0’dan saydığımız için ${inWords} yerin sonuncusu ${last}.`;
        },
      },
      // Her koşucuda iki sayı ve toplamları
      sum: {
        title: 'Toplamları en fazla 255',
        road: 'en çok 255',
        no: (a, b, sum) => `${a} + ${b} = ${sum}, 255’ten büyük.`,
        yes: (a, b, sum) => `${a} + ${b} yalnızca ${sum}.`,
        explain: 'Her koşucuda iki sayı var. Bir u8 en çok 255 olur; a + b bunu aşarsa sığmaz.',
      },
      // Her koşucuda iki sayı. Kodda adları low ve high.
      order: {
        title: 'İlki daha büyük değil',
        road: 'low, high',
        no: (a, b) => `${a} sayısı ${b} sayısından büyük.`,
        yes: (a, b) => `${a} sayısı ${b} sayısından küçük.`,
        equal: (a) => `${a} ve ${a} eşit, bu da geçerli.`,
        explain: 'Her koşucuda iki sayı var: low ve high. ≤ eşit olanları da geçirir.',
      },
      // İki şaka: kimsenin uyamadığı kural ve herkesin uyduğu kural. Ra “after” cümlesini dalga bitince söyler.
      nobody: {
        title: '0’dan küçük',
        road: '0 altı',
        no: (x) => `${x} sayısı 0’dan küçük değil. Hiçbiri değil.`,
        explain: 'Dokunmadan önce düşün. Burada kim geçebilir?',
        after: 'Kimse geçemedi. Kimsenin uyamadığı bir kural, kusursuz bir kanıtla bile işe yaramaz.',
      },
      everybody: {
        title: 'En fazla 255',
        road: 'en çok 255',
        yes: (x) => `${x} sorunsuz. Bir u8 asla 255’ten büyük olmaz.`,
        explain: 'Dokunmadan önce düşün. x bir u8, yani 0 ile 255 arasında.',
        after: 'Herkes geçebilir: bir u8 asla 255’ten büyük olmaz. Bu kural hiçbir şey istememiş.',
      },
    },

    // Koşucudan yukarı fırlayan büyük sözler. Bir veya iki kısa sözcük. points: 60 gibi bir sayı
    pops: {
      close: (points) => `Kıl payı! +${points}`,
      saved: (points) => `Oh be! +${points}`,
      // Tek vuruş iki veya daha fazla koşucuyu devirdi
      double: (points) => `İkili! +${points}`,
      strike: (points) => `Harika! +${points}`,
      // Doğru bir koşucuya dokunuldu
      oops: 'Eyvah!',
      // Her zaman ancak yetecek kadarını yapan tembel yardımcı geçti
      lazy: (points) => `Yeterli! +${points}`,
      // Kanıt n hatalıyı eve gönderir
      turnBack: (n, points) =>
        plural('tr', n, { one: `${n} geri döndü! +${points}`, other: `${n} geri döndü! +${points}` }),
    },

    // Ra’nın konuşma balonunda söyledikleri. En fazla yaklaşık 80 harf.
    // Aynı şey için iki biçim varsa tap parmak/fare, keys klavye içindir.
    say: {
      // İlk oyunun ilk iki koşucusu her zaman 42 ve 3, kural ise “10 sayısından küçük” olur.
      stop42: { tap: '42’yi durdur! Ona dokun.', keys: '42’yi durdur! ↓ tuşuna bas.' },
      let3Cross: 'Evet! Şimdi 3 geliyor. 10’dan küçük, bırak geçsin.',
      keep3: 'Hayır, bırak 3 geçsin! 10’dan küçük.',
      lessonDone: 'Güzel! Her vuruş bana kanıt yazacak zaman verir. Hatalıları durdur!',

      // Beş dalganın her birinin başında
      waves: [
        'Kuralı bozan herkese dokun!',
        'Daha çok puan için onlara sarı şeritte dokun!',
        'Vurduğun koşucu, arkasındaki hatalıları da devirir.',
        'Son rakama bak.',
        'Dikkat, bazıları şerit değiştiriyor.',
      ],

      // Kanıt
      proofAsGift: 'Kanıtım hazır! İşte geliyorlar…',
      tooMany: { tap: 'Çok fazlalar! “Kanıtla”ya bas.', keys: 'Çok fazlalar! Boşluk tuşuna bas.' },
      proofReady: { tap: 'Kanıtım hazır. “Kanıtla”ya bas!', keys: 'Kanıtım hazır. Boşluk tuşuna bas!' },
      proofStillReady: { tap: 'Kanıtım hâlâ hazır. “Kanıtla”ya bas!', keys: 'Kanıtım hâlâ hazır. Boşluk tuşuna bas!' },
      proved: 'Kanıtlandı! Yeni “if”ten yalnız doğrular geçer. Ek puan için dokun!',

      // Hatalar. number: koşucunun üstündeki sayı (ör. 9).
      // why: yukarıdaki kurallardan tam bir cümle.
      sorry: (number, why) => `Üzgünüm, ${number}! ${why}`,
      unchecked: (why) => `Köprü kontrol etmiyor. ${why}`,
      // Biri sayının üstünde şemsiye tutuyor
      hidden: 'Bekle! Sayıyı henüz göremiyorum.',

      // Tembel yardımcı geçti. Yavaştır ve sayısı izin verilen son sayıdır.
      lazy: (points) => `O yavaş olan geçebilirdi. Beklediğin için ${points} puan!`,
      // Tabeladaki liste kısaldı. last: yeni son yer
      boxesFell: (last) => `Kutular düştü! Artık son yer ${last}.`,

      // Dalga sonunda: bu üçünden biri ya da kanıt varsa didNotLook
      wellDone: ['Aferin!', 'İyi iş!', 'Köprü hâlâ ayakta!'],
      didNotLook: 'Gördün mü? Tek birine bile bakmadım.',
      mendedPlank: 'Senin için bir kalas onardım.',
      mendedCracks: 'Çatlakları onardım.',
      // Hatasız bir sonsuz turdan sonra
      mendedRound: 'Sıfır hata! Bu yüzden bir yeri onardım.',

      // Büyük izdiham: 256 koşucu, 56’sı geçemez
      allAtOnce: '256’sı birden geliyor! Çabuk, dokun!',
      smallerThan200: (x) => `${x} sayısı 200’den küçük!`,
      stop: (caught) => `Dur! 56 hatalıdan ${caught} tanesini yakaladın. Elle olmaz. Kanıtla!`,
      openRoad: 'Kanıtlandı! “if” hatalıları eve gönderir. Nöbet tutmaya gerek yok.',
    },

    // Dalgalar arasındaki kartlar. <code> içindeki sözcükler koddur ve olduğu gibi kalır.
    cards: {
      // Bir dalgadan önce. Bu kartın başlığı kuraldır ve üstünde “over” görünür.
      sign: {
        over: 'Köprü şunu ister',
        // İki koşucunun yanında: geçebilen ve dokunulması gereken
        mayCross: 'Geçebilir',
        tapIt: 'Dokun!',
        keys: 'Tuşlar: ← ↓ → bir şeritteki ilk koşucuya vurur. Boşluk “Kanıtla”dır.',
        go: 'Başla!',
      },
      pause: {
        title: 'Duraklatıldı',
        rules: 'Kuralı bozan koşuculara dokun. En çok puanı sarı şeritte alırsın. Yanlış dokunuş bir kalası çatlatır.',
        proof: 'Her vuruş Ra’ya kanıt yazmak için zaman kazandırır. Hazır olduğunda “Kanıtla”ya bas.',
        keys: 'Tuşlar: ← ↓ → bir şeritteki ilk koşucuya vurur. Boşluk “Kanıtla”, P duraklatır.',
        goOn: 'Devam et',
        stop: 'Oyunu bitir',
      },
      // Son kalas da gitti
      lost: {
        title: 'Köprü yıkıldı',
        // why: yukarıdaki kurallardan tam bir cümle
        tappedGoodOne: (why) => `Doğru bir koşucuya dokundun. ${why}`,
        again: (wave) => `${wave}. dalgayı tekrar dene`,
        back: 'Başa dön',
        // Sonsuz turlarda
        newBest: (round) => `Yeni en yüksek skor! ${round}. tura ulaştın.`,
        // missing: kaç puan eksik kaldı. points: aynı sayının biçimlenmiş hâli (ör. 1.250)
        notBest: (round, missing, points) =>
          plural('tr', missing, {
            one: `${round}. tura ulaştın. Yalnızca ${points} puan daha, yeni rekor gelir!`,
            other: `${round}. tura ulaştın. Yalnızca ${points} puan daha, yeni rekor gelir!`,
          }),
        playAgain: 'Tekrar oyna',
      },

      // Büyük izdiham: öncesi, program derlenmediğinde, derlendiğinde ve sonrası
      big: {
        ready:
          'Bunda iyisin! Ama bir u8, 0 ile 255 arasındaki herhangi bir sayı olabilir ve şimdi 256’sı <strong>birden</strong> geliyor.',
        start: 'Gelsinler!',
      },
      fail: {
        stamp: 'Bu derlenmez',
        why: '<code>cross</code> için <code>x &lt; 200</code> gerekir ve onu çağıran bunu güvenceye almalıdır. <code>stampede</code> bunu yapmaz: herhangi bir x alır. Bu yüzden derleme durur ve böyle bir program hiç başlamaz.',
        check: 'Önce “if” ile denetle',
      },
      builds: {
        stamp: 'Bu derlenir',
        why: '<code>if</code> bloğunun içinde x her zaman 200’den küçüktür. Neden budur ve kanıtın bunu 256 sayının tümü için, henüz kimse koşmadan önce yalnızca bir kez görmesi yeter.',
        open: 'Yolu aç!',
      },
      end: {
        title: '200’ü de geçti!',
        // Beş dalganın özeti. watched: gelen koşucu. missed: kaçırılan hatalı. stopped: dokunulan doğru
        missed: (watched, missed) => {
          const runners = plural('tr', watched, { one: `${watched} koşucuyu`, other: `${watched} koşucuyu` });
          const badOnes = plural('tr', missed, { one: `${missed} hatalının`, other: `${missed} hatalının` });
          return `${runners} elle izledin ve ${badOnes} geçmesine izin verdin.`;
        },
        stopped: (watched, stopped) => {
          const runners = plural('tr', watched, { one: `${watched} koşucuyu`, other: `${watched} koşucuyu` });
          const goodOnes = plural('tr', stopped, { one: `${stopped} doğruyu`, other: `${stopped} doğruyu` });
          return `${runners} elle izledin ve hiç hatalı kaçırmadın, ancak ${goodOnes} durdurdun.`;
        },
        perfect: (watched) => {
          const runners = plural('tr', watched, { one: `${watched} koşucuyu`, other: `${watched} koşucuyu` });
          return `${runners} elle izledin ve hiçbirini kaçırmadın. Harika gözler!`;
        },
        // Büyük izdihamın özeti. caught: 56 hatalıdan yakalanan. rest: “if” tarafından geri gönderilen
        caughtAll:
          'Son turda 56 hatalının hepsini bile yakaladın. Vay canına! “if” ile kimsenin buna uğraşması gerekmez.',
        caughtSome: (caught, rest) =>
          `Son turda 56 hatalıdan ${caught} tanesini yakaladın. “if” kalan ${rest} tanesini eve gönderdi; kimsenin nöbet tutması gerekmedi.`,
        caughtNone: 'Son turda “if” 56 hatalının hepsini eve gönderdi; kimsenin nöbet tutması gerekmedi.',
        // lastRound: yukarıdaki üç metinden biri
        proof: (lastRound) =>
          `${lastRound} Ra bunu kimse koşmadan kanıtladı. Aynı kanıt milyarlarca koşucu için de geçerli olurdu.`,
        inARow: 'Üst üste en çok',
        keepGoing: 'Devam et',
        learn: 'Rattle Öğren',
      },

      // Sonsuz turlar: seçilecek iki tabela
      pick: {
        over: (round) => `Tur ${round}`,
        title: 'Hangi tabelayı istersin?',
        // Yalnızca ilk turda
        faster: 'Her tur daha da hızlanır. Hatasız bir turdan sonra bir kalas onarırım.',
        normal: 'Normal puan',
        double: 'İki kat puan',
        stop: 'Burada dur',
      },

      // Son kartlardaki sayı adları
      score: 'Skor',
      bestScore: 'En yüksek skorun',
    },

    // Arkadaşlar için kısa bir metin kopyalayan düğme
    copy: {
      button: 'Sonucumu kopyala',
      done: 'Kopyalandı',
      failed: 'Kopyalama başarısız oldu',
      // number: son kalası kıran koşucunun üstündeki sayı
      lost: (score, round, number) =>
        `Stampede! oyununda ${score} puan alıp ${round}. tura ulaştım! Sonra ${number} beni yakaladı. Beni geçebilir misin?`,
      won: (watched, missed) =>
        `Stampede! oyununda ${watched} koşucuyu izledim ve ${missed} tanesini kaçırdım. Kanıt ise hiçbirine bakmadı ve hiç kaçırmadı.`,
    },
  },
};
