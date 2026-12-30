// Özet kartının tüm metinleri.
// Ters tırnak içindeki `kod` olduğu gibi kalır; dosya adları, Rattle, AnTT ve ≡ gibi işaretler de değişmez.
// Kısa tut: basılı sayfa yalnızca iki yüzdür ve doludur.
import { plural } from '../../shared/plural.mjs';

export default {
  // Sayfanın ve PDF’in başlığı
  title: 'Rattle özet kartı',
  // Arama motorları için, en fazla yaklaşık 160 karakter
  description:
    'Rattle dili tek bir yerde: sözler, işaretler, mantık, taktikler, döngüler, komutlar, sık hatalar ve kopyalanacak işaretler. Yazdırılmak üzere hazırlandı.',
  // Diller listesi için sesli okunur
  languages: 'Diller',

  top: {
    heading: 'Rattle özet kartı',
    intro: 'Tekrar tekrar baktığın her şey tek bir yerde. Çalışırken açık tut ya da yanında taşı.',
    startPage: 'Başlangıç sayfası',
    // İpte asılı küçük kâğıtların etiketleri: en fazla yaklaşık 12 ve 22 harf
    download: 'PDF indir',
    posters: 'Poster ve fare altlığı',
  },

  // Arama alanı ve bölüm listesi çubuğu
  bar: {
    // Alanın önünde ve yanındaki düğmede: birer kısa sözcük
    find: 'Bul',
    parts: 'Bölümler',
    // Boş alandaki gri örnek, en fazla yaklaşık 18 harf
    example: 'örneğin: döngü',
    showEverything: 'Hepsini göster',
    closest: 'Burada bu sözcüklerin hepsini içeren bir yer yok. En yakını şunlar:',
  },

  // Dört bölüm grubu. Soldaki listede de görünür: en fazla yaklaşık 20 harf
  groups: { 'write-it': 'Yaz', 'say-it': 'Söyle', 'prove-it': 'Kanıtla', 'build-it': 'Derle' },

  // Her başlığın yanındaki bağlantı ve sesli okunan metni
  lesson: 'Ders',
  lessonAbout: (part) => `Ders: ${part}`,
  // Kod parçasının üstündeki düğme
  copy: 'Kopyala',

  // Kâğıttaki sırasıyla on altı bölüm.
  parts: {
    'one-function-three-files': {
      title: 'Bir fonksiyon, üç dosya',
      search: 'örnek örnekler merhaba dünya ilk basit başlangıç temel birlikte belirtim spec kanıt proof max en büyük',
      notes: {
        threeFiles:
          'Kod, verdiğin söz ve kanıt. Bu tek satır bir taktiğin her hedefi denemesini sağlar. Biri açık kalırsa elle kanıtlarsın. Resmî örnek bunu `max` için bu satır olmadan yapar.',
      },
    },

    promises: {
      title: 'Sözler',
      search:
        'sözleşme sözleşmeler söz sözler madde maddeler belirtim spec garanti önkoşul sonkoşul koşul şart denetim contract promise',
      rows: {
        requires: {
          says: 'Fonksiyonu çağıran kişi P’yi kanıtlar.',
          search: 'önkoşul önce girdi argüman şart koşul precondition',
        },
        ensures: { says: 'Fonksiyon döndüğünde Q doğrudur.', search: 'sonkoşul sonra çıktı dönüş sonuç postcondition' },
        ensuresWithName: { says: 'Aynısı, kendine ait bir adla.' },
        panicsOnlyIf: { says: 'Yalnızca P doğruysa panikleyebilir.', search: 'panik çökme crash' },
        totalIf: { says: 'P doğruysa kesinlikle biter.', search: 'sonlanma bitme durma terminate' },
        ghost: { says: 'Yalnızca sözleşmelerin gördüğü değer. Çağıran seçer.', search: 'değişken parametre hayalet' },
        prove: { says: 'Gövdenin içinde: P’yi burada kanıtla, aşağıda kullan.', search: 'sav iddia olgu adım assert' },
      },
      notes: {
        order:
          '`prove!` dışındakilerin hepsi imza ile gövde arasında, herhangi bir sırada yer alır. Birden çok `requires` ve `ensures` yazabilirsin. Bir madde birden çok satırsa `{` işaretinin altında başlar.',
      },
    },

    'marks-above-a-function': {
      title: 'Fonksiyon üstü işaretler',
      search: 'işaret öznitelik etiket attribute mark annotation',
      rows: {
        noMark: {
          // Koddaki yorum: // sonrasındaki sözcükler çevrilir
          code: '// işaret yok',
          says: 'Panikleyebilir veya sonsuza dek sürebilir ama bellek güvenlidir. Sandıkta `#![dialect(Rust)]` yoksa yazdıramaz.',
        },
        neverPanics: { says: 'Paniklemez.', search: 'panik çökme güvenli panic safe' },
        total: { says: 'Paniklemez ve biter.', search: 'sonlanma bitme sonsuz terminate' },
        unconfined: {
          says: '`println!` ile yazdırabilir, dosya okuyabilir ve çıkabilir.',
          search: 'yazdırma çıktı girdi io merhaba',
        },
        totalFile: { says: 'Ana dosyanın en üstünde: tüm fonksiyonlar sonlanır.' },
        partial: { says: '`#![total]` altında bile bu fonksiyonun sonlanması gerekmez.' },
        deriveDrop: {
          says: 'Bir türde: değerlerini atabilirsin. Yoksa her biri tüketilmelidir.',
          search: 'yok et bellek sil kullanılmayan free drop',
        },
      },
    },

    'names-in-a-contract': {
      title: 'Sözleşmedeki adlar',
      search: 'ad isim değişken değişkenler değer değerler name variable',
      rows: {
        result: {
          says: 'Fonksiyonun döndürdüğü değer. Çiftin parçaları `result.0` ve `result.1`.',
          search: 'dönüş sonuç çıktı return',
        },
        value: { says: '`&` değilse değerin kendisi.' },
        now: { says: '`&` başvurusunun gösterdiği değer.', search: 'başvuru işaretçi ödünç referans pointer borrow' },
        old: {
          says: '`&mut` başvurusunun çağrı anında gösterdiği değer.',
          search: 'eski önce önceki ilk değiştirilebilir başvuru mutable',
        },
        new: { says: 'Ödünç alma bittiğinde orada olan değer.', search: 'sonra değişen değiştirilebilir başvuru' },
        length: {
          says: 'Listenin uzunluğu; asla `xs.len()` değil. `&` için `length xs.now` yaz.',
          search: 'uzunluk boyut sayı eleman öğe dizi dilim vektör len size vec slice',
        },
        specs: { says: '`specs/Lib.antt` dosyasındaki kendi `f` tanımın.' },
        types: { says: 'Kodundaki `LIMIT` sabiti.', search: 'sabit const' },
        quoted: {
          // data, open ve record AnTT dilinin sözcükleridir: olduğu gibi bırak
          says: 'data, open veya record gibi bir AnTT sözcüğüyle aynı adlı parametre.',
          search: 'ayrılmış anahtar sözcük tırnak keyword',
        },
      },
    },

    'what-a-contract-sees': {
      title: 'Sözleşmenin gördükleri',
      search: 'tür türler tip sayı sayılar tam sayı dönüştür type number integer',
      rows: {
        unsigned: {
          says: 'ℕ, 0’dan başlayan sayılar. Dikkat: `3 - 5` sonucu 0’dır.',
          search: 'işaretsiz doğal sayı eksi negatif unsigned natural',
        },
        signed: {
          says: 'ℤ, kendi işaretleriyle: `x <ℤ pos 100`, `x +ℤ pos 1`.',
          search: 'işaretli tam sayı negatif eksi signed int',
        },
        bool: { says: 'Bool, bir değerdir. `result ≡ true` yaz.', search: 'mantıksal doğru yanlış boolean true false' },
        list: {
          says: 'Bir liste. `&` için `.now` ekle.',
          search: 'dizi diziler vektör dilim dilimler listeler eleman array slice',
        },
        string: { says: 'Baytlarının listesi. `&` için `.now` ekle.', search: 'metin dize karakterler string text' },
        pair: { says: '`.0` ve `.1` ile bir çift.', search: 'demet ikili tuple' },
        box: { says: 'Yalnızca T.', search: 'işaretçi yığın heap pointer' },
      },
    },

    'saying-it-in-logic': {
      title: 'Mantıkla ifade etmek',
      search: 'mantık formül önerme matematik logic math',
      rows: {
        equal: { says: 'Eşitler.', search: 'aynı eşit eşitlik equal' },
        notEqual: { says: 'Eşit değiller.', search: 'farklı eşit değil eşitsizlik unequal' },
        less: {
          says: 'Küçüktür. En fazla. “En az” için ters çevir: `b ≤ a`.',
          search: 'küçük büyük daha fazla en az karşılaştır karşılaştırma arasında sayı compare',
        },
        and: { says: 'A ve B.', search: 've ikisi birden tümel' },
        or: { says: 'A veya B.', search: 'veya ya da tikel' },
        implies: { says: 'A ise B.', search: 'ise gerektirir koşullu if implies' },
        not: { says: 'A yanlıştır.', search: 'değil olumsuzlama not' },
        forAll: { says: 'Her i sayısı için P doğrudur.', search: 'her biri tümü bütün eleman niceleyici forall' },
        exists: {
          says: 'P’nin doğru olduğu bir i sayısı vardır.',
          search: 'vardır bazı en az bir eleman niceleyici exists',
        },
        trueAndFalse: { says: 'Her zaman doğru. Asla doğru değil.' },
      },
    },

    'antt-the-language-of-specs': {
      title: 'AnTT: belirtim dili',
      search: 'belirtim spec sözdizimi dil syntax',
      rows: {
        call: { says: 'f’yi virgülsüz olarak x ve y ile çağırır.', search: 'uygula argüman fonksiyon call' },
        brackets: { says: 'Daha uzun girdiler parantez içine alınır.' },
        spaces: { says: 'Boşluklar önemlidir. `a+b` tek bir addır.' },
        lambda: { says: 'Adsız küçük bir fonksiyon.', search: 'lambda adsız kapanış closure' },
        cond: { says: 'Sınama doğruysa a, değilse b.', search: 'eğer yoksa koşul if else' },
        compare: { says: 'Bool olarak küçüktür, en fazla ve eşittir.', search: 'karşılaştır küçük sayı compare' },
        cons: { says: 'x ile başlayan bir liste.', search: 'cons baş ilk kuyruk head tail' },
        append: {
          says: 'İki listeyi birleştirir. `[ x ]` içindeki boşluklara dikkat.',
          search: 'birleştir ekle sonuna ekle append concat push',
        },
        elim: { says: '`match` gibi her duruma bakar.', search: 'durumlar kalıp eşleşme match cases' },
        abbrev: {
          says: 'Sözleşmelerin kullanıp kanıtların içine bakabildiği bir tanım başlatır.',
          search: 'tanımla tanım fonksiyon define',
        },
        importInSpecs: {
          says: 'İçe aktarmalar. Bir `.antt` dosyasında ℕ için bile gerekir.',
          search: 'içe aktar import',
        },
        importInCode: { says: 'Bir `.rt` dosyasındaki içe aktarmalar.', search: 'içe aktar import' },
        importNumbers: {
          says: 'Sayılar ve işaretleri. `◌` girdinin geldiği yeri gösterir.',
          search: 'içe aktar artı import',
        },
        importLength: {
          says: '`std.List` içinden değil, çünkü o sözleşmeye uymaz.',
          search: 'içe aktar uzunluk boyut len',
        },
      },
    },

    'rattle-asks-for-a-proof-here': {
      title: 'Rattle burada kanıt ister',
      searchFirst: 'kanıt kanıtla kanıtlar kanıtlama prove proof',
      search: 'taşma panik çökme tam sayı sayılar otomatik yükümlülük hedef hedefler overflow panic goal',
      rows: {
        arithmetic: {
          says: 'Sonuç türe sığar, taşma olmaz. Aynı şey `-a` için de geçerlidir.',
          search: 'taşma alttan taşma çok büyük topla artı eksi çıkar çarp aritmetik overflow add',
        },
        division: {
          says: 'b sıfır değildir ve `a / b` sonucu sığar.',
          search: 'böl bölme bölen kalan mod sıfır divide modulo',
        },
        shift: { says: 'n en az 0 ve a’daki bit sayısından küçüktür.', search: 'kaydırma bit shift' },
        index: {
          says: 'i listenin içindedir.',
          search: 'indis dizin sınır dışı dizi dilim eleman erişim index bounds',
        },
        range: {
          says: 'Tüm aralık içeridedir. Metinde bir karakteri ortadan bölmez.',
          search: 'dilim alt dize sınır dışı parça slice range',
        },
        cast: { says: 'n yeni türe sığar.', search: 'tür dönüştürme dönüşüm cast convert' },
        floats: {
          says: '`f64` veya `f32` ise: sonuç NaN (“sayı değil”) değildir.',
          search: 'ondalık kayan noktalı float decimal',
        },
      },
      notes: {
        mayNotFit:
          'Sığmayabilir mi? Çağıran kişiden `requires` ile iste, `a.checked_add(b)` ile sına, `a.wrapping_add(b)` ile 0’dan sar ya da daha büyük bir tür seç. `#![dialect(Rust)]` ile burada kanıt istenmez: çok büyük bir toplam ya da hatalı indis programı durdurur.',
      },
    },

    tactics: {
      title: 'Taktikler',
      searchFirst: 'kanıt kanıtla kanıtlar kanıtlama prove proof',
      search: 'taktik çöz çözücü otomatik hedef hedefler yardımcı teorem lemma solver auto',
      rows: {
        refl: { says: 'Hesaplandıktan sonra iki yan aynıdır.', search: 'yansıma reflexivity' },
        omega: {
          says: 'Toplama, çıkarma ve karşılaştırmalar. İlk bunu dene.',
          search: 'kanıt aritmetik doğrusal sayı eşitsizlik linear',
        },
        grind: { says: 'Denklemler ve durumlarla karışık aritmetik. Sonra bunu dene.' },
        grindQf: {
          says: 'Dallanan kodlar için. `grind` taktiğinden hızlıdır ama yardımcı teoreme girdilerini ver: `grind_qf (lemma x)`.',
        },
        rewrite: {
          says: 'Bir denklemin bir yanını ötekiyle değiştirir.',
          search: 'yeniden yaz değiştir yerine koy rewrite',
        },
        simp: {
          says: 'Hiçbir şey değişmeyene dek a ve b ile tekrar tekrar değiştirir.',
          search: 'sadeleştir basitleştir simplify',
        },
        omegaWithFacts: { says: 'Aynı `omega`, ek olgular olarak a ve b ile.' },
        hole: {
          says: 'Bir boşluk. Derleme orada neyin eksik olduğunu yazdırır.',
          search: 'boşluk eksik takıldım hole',
        },
      },
    },

    'a-loop-and-its-invariant': {
      title: 'Döngü ve değişmezi',
      search:
        'döngü döngüler değişmez değişmezler for while yinele yineleyici kanıt kanıtla ölçüt sonlanma bitme sayaç sayma loop invariant measure',
      captions: { specs: 'specs/Lib.antt, içe aktarmalardan sonra', measure: 'Bitmesi gereken bir while döngüsü' },
      notes: {
        // Ekranda sonrakinin önünde görünür, kâğıtta değil. Uzun kod satırının anlamını söyler
        inWords:
          'Sözlerle: şimdiye kadarki sayım artı listenin kalanındaki sayım tüm sayıma eşittir ve `count` asla listenin uzunluğunu geçmez.',
        names:
          '`spikes` yerine kendi sandığının adını yaz. Bir `for` döngüsü değişkeninden ad alır; `x` için `loop-x` olur, `x-iterator` ise listenin kalanıdır.',
        measure:
          'Bu satır döngünün değişmezinden sonra aynı `record { … }` içine girer. Küçülen bir sayıdır. Döngü adını koşulundaki ilk değişkenden alır. Bu satırda `&` yalnızca `now.items` olur, `now.items.now` değil.',
      },
    },

    'a-type-with-a-rule': {
      title: 'Kurallı bir tür',
      search: 'yapı struct sınıf nesne enum veri alan alanlar değişmez model özel türler',
      notes: {
        rule: 'Bir `Even` oluşturan veya değiştiren kişi kuralı kanıtlar. Herkes ona güvenebilir. Model, sözleşmelerin yalnızca bir sayı gördüğünü söyler.',
      },
    },

    'files-of-a-project': {
      title: 'Bir projenin dosyaları',
      searchFirst: 'nerede nereye koy',
      search:
        'dosya klasör klasörler proje projeler kurulum kur başlat yeni oluştur yapılandır indir sürüm bağımlılık kütüphane sandık bazel yapı file folder crate',
      rows: {
        main: { says: 'Sözleşmeleriyle birlikte program. Kütüphanede `src/lib.rt` olur.' },
        specs: { says: 'Sözleşmelerin kullandığı tanımlar.' },
        proofs: { says: 'Kanıtlar.' },
        invariants: { says: 'Her döngüde doğru kalanlar.' },
        build: { says: 'Sandığın adı ve ihtiyaç duydukları. Kütüphane `rattle_library` kullanır.' },
        module: { says: 'Rattle’ın nerede bulunacağı. Tüm proje için en üst klasörde bir tane.' },
        bazelVersion: { says: 'Doğru Bazel sürümü. Rattle’ın klasöründen kopyala.' },
      },
    },

    commands: {
      title: 'Komutlar',
      search:
        'komut çalıştır derle derleyici test testler denetle uçbirim terminal kabuk cargo doğrula bazel build run check',
      // Komutlardaki PREFIX ve TEST olduğu gibi kalır
      rows: {
        dev: { says: 'Çalışırken. Hâlâ açık olan hedefleri gösterir.' },
        devOnly: { says: 'Yalnızca adı PREFIX ile başlayan fonksiyonlar.' },
        devTests: { says: '`#[test]` fonksiyonlarına hızlı bir bakış. Gerçek denetim değildir.' },
        build: { says: 'Gerçek denetim. `.dev` komutları sayılmaz.' },
        run: { says: 'Gerçek denetim, ardından programı çalıştırır.' },
        test: {
          says: '`#[test]` fonksiyonlarını çalıştırır. TEST, BUILD.bazel’deki bir `rattle_test` kuralının adıdır.',
        },
        unproved: {
          says: 'Tüm kanıtları atlar, yani hiç garanti kalmaz. Rattle’ın README dosyasında bulunan ek seçenekler ister.',
        },
      },
    },

    'when-it-doesnt-work': {
      title: 'Çalışmadığında',
      search:
        'hata hatalar ileti mesaj başarısız fail onar düzelt sorun problemler bozuk yanlış yardım takıldım hata ayıkla uyarı derleme error fix bug',
      rows: {
        staysOpen: {
          says: 'Hedef kolay görünüyor ama açık kalıyor: kanıtların içine bakabilmesi için `abbrev pub f` yaz.',
        },
        notAField: { says: 'Döngünün adı farklı. Yazdırılan hedefler bunu gösterir.' },
        mixedNumbers: { says: 'İşaretli ve işaretsiz sayılar karışmış. `<ℤ`, `+ℤ` ve `pos 5` kullan.' },
        boolAsType: { says: 'Yalnızca `b` değil, `b ≡ true` yaz.' },
        lost: { says: 'Türe `#[derive(Drop)]` veya `T: Drop` ekle.' },
        unconfined: { says: 'Bir şey yazdırıyorsun. İşareti ekle ve sözleri başka bir fonksiyonda tut.' },
        omegaFails: {
          says: 'Bir olgu eksik ya da aritmetikten fazlası gerek. Yazdırdığı değerleri oku veya `grind` dene.',
        },
      },
      notes: {
        nameNotFound:
          'Bir ad bulunamıyor mu? Çoğunlukla içe aktarma eksiktir. Bir push sonrasında listeyle ilgili bir hedef açık mı kalıyor? `default_tactic` satırı yerine şu satırları yaz:',
      },
    },

    'before-you-call-it-done': {
      title: 'Bitti demeden önce',
      search: 'denetim listesi kontrol bitir hazır gözden geçir tamam zayıf iyi kalite checklist review',
      checklist: [
        'Her sonuç türünün bir sözü var.',
        'Değişen her şey ve aynı kalanlar da anlatılmış.',
        'Hiçbir `requires` imkânsız değil.',
        'Bitmesi gerekiyorsa `#[total]` işareti var.',
        'Kodu bilerek bozduğunda derleme başarısız oluyor.',
        '`bazel build` 0 çıkış koduyla bitiyor.',
      ],
    },

    'signs-to-copy': {
      title: 'Kopyalanacak işaretler',
      search: 'işaret sembol simge karakter unicode yazma klavye özel kopyala yapıştır ok yunan sign symbol',
      // İşaretlerin altındaki kısa adlar: bir veya iki kısa sözcük, en fazla yaklaşık 10 harf
      signs: {
        equals: 'eşittir',
        notEqual: 'eşit değil',
        atMost: 'en fazla',
        arrow: 'ise, yön',
        and: 've',
        or: 'veya',
        not: 'değil',
        lambda: 'lambda',
        cons: 'başa ekle',
        mapsTo: 'verir',
        always: 'her zaman',
        never: 'asla',
        nat: 'doğal',
        int: 'tam sayı',
        input: 'girdi',
        instance: 'örnek',
        name: 'ad',
        level: 'düzey',
        chain: 'zincir',
      },
    },
  },

  // Sayfa altı. Bağlantılar dışarıdan eklenir: <a href="${…}"> ve </a> aynı sözcükleri sarmalar
  end: {
    unofficial:
      'Bu site gayriresmîdir. Anthropic tarafından yapılmadı veya denetlenmedi. Rattle çok yenidir ve sözleşme sözdizimi hâlâ değişmektedir.',
    license: (repository, license) =>
      `Daha uzun kod parçaları <a href="${repository}">resmî depodan</a> alınmıştır. Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    startPage: 'Başlangıç sayfasına git',
  },

  // Yalnızca kâğıt ve PDF üzerinde
  paper: {
    intro: 'Tekrar tekrar baktığın her şey tek bir yerde.',
    // Uzun bir tablo sonraki sütunda bu başlıkla sürer
    moreFiles: 'Projenin diğer dosyaları',
    howToCopy: 'Kod kopyalamak için web sayfasındaki Kopyala düğmelerini kullan.',
    unofficial: 'Gayriresmî: Anthropic bu kartı yapmadı veya denetlemedi.',
    // date: örneğin 19 Aralık 2026
    madeOn: (date) => `Hazırlanma tarihi: ${date}. Rattle çok yenidir ve sözleşme sözdizimi hâlâ değişmektedir.`,
  },

  // Sayfayı kullanırken çıkan metinler. n bölüm sayısıdır
  script: {
    found: (n) => plural('tr', n, { one: '1 bölüm', other: `${n} bölüm, en iyisi önce` }),
    // Sesli okunur
    foundAloud: (n) => plural('tr', n, { one: '1 bölümde bulundu.', other: `${n} bölümde bulundu.` }),
    closestAloud: (n) =>
      plural('tr', n, {
        one: 'Burada bu sözcüklerin hepsini içeren bir yer yok. En yakını: 1 bölüm.',
        other: `Burada bu sözcüklerin hepsini içeren bir yer yok. En yakını: ${n} bölüm.`,
      }),
    nothing: (asked) =>
      `“${asked}” hakkında burada bir şey yok. Döngü gibi tek bir sözcük dene ya da listeden bir bölüm seç.`,
    // Kodun üstündeki düğmede kısa süreliğine görünür
    copied: 'Kopyalandı',
    selectIt: 'Kopyalamak için seç',
    // Sesli okunur
    copiedSign: (sign) => `${sign} kopyalandı`,
    cannotCopy: 'Bu tarayıcı sayfanın kopyalamasına izin vermiyor. Bunun yerine metni seç.',
  },

  // Aramanın "döngü kanıtı nasıl yazılır" gibi bir soruyu anlama biçimi. Kimse bu sözcükleri görmez.
  search: {
    // Her soruda geçtiği için asla aranmaz
    small:
      'bir bu şu o ve ile de da mi mı mu mü ne nasıl neden niçin kim hangi için gibi ama ya ben sen biz siz benim senin bizim sizin var yok lütfen',
    // Yalnızca soruda başka sözcük yoksa aranır
    soft: '? için hakkında yap yaz oluştur söyle göster gerek lazım kullan çalışma çalışmak örnek rattle yol şey şeyler öğren bil demek anlamı',
    // Diğer sözcüklerle birlikte bulunamazsa çıkarılır
    optional: 'değil',
    // Çalışmama/hata soruları when-it-doesnt-work içindeki `means` sözcüğüne eşlenir
    failing: {
      lists: [
        [
          'kod',
          'program',
          'kanıt',
          'hedef',
          'derleme',
          'test',
          'döngü',
          'sözleşme',
          'bu',
          'örnek',
          'hiç',
          'bir türlü',
          'hâlâ',
          'neden',
        ],
        [
          'çalışmıyor',
          'calismiyor',
          'derlenmiyor',
          'geçmiyor',
          'gecmiyor',
          'kapanmıyor',
          'kapanmiyor',
          'olmuyor',
          'bozuldu',
          'bozuk',
          'hata veriyor',
          'başarısız',
          'basarisiz',
          'takıldı',
        ],
      ],
      means: 'hata',
    },
    // Sayfada olmayan bir sözcük eki çıkarılarak yeniden denenir. En az `stem` harf kalır
    endings: 'lar ler ları leri ım im um üm ın in un ün dan den tan ten da de ta te ya ye ı i u ü',
    stem: 4,
  },
};
