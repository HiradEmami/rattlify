// Vaka kimlikleri, komutlar, alıntılar ve aktarılan bulgular verification/ dizininden gelir ve değiştirilmeden kalır.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Kanıt Gezgini',
  description:
    'Rattlify’ın kayıtlı denetimlerinde arama yap; her vakanın arkasındaki kaynak kodu, derleyici iletilerini ve komutları incele.',
  open: 'Kanıtları keşfet',
  intro: (n) =>
    `${n} kayıtlı denetimin kodunu ve sonuçlarını incele. Bazı programların kasıtlı olarak başarısız olması gerekir.`,
  home: 'Rattlify’a dön',
  theme: 'Açık ve koyu kip arasında geçiş yap',
  language: 'Dil',
  share: 'Vakayı paylaş',
  shareNote: 'Bu bağlantı, araman veya filtrelerin olmadan seçili vakayı açar.',
  fallback: 'Aşağıdaki metni seç ve kopyala.',
  copy: 'Kopyala',
  copied: 'Kopyalandı',
  close: 'Kapat',
  noScript: 'Arama yapmak için JavaScript’i aç ya da doğrulama raporunu oku.',
  badLink: 'Bu vaka bağlantısı bilinmiyor. Başlangıç örneğini açtık.',
  search: 'Vakalarda, kodda ve iletilerde ara',
  placeholder: 'Vaka veya kod ara',
  tool: 'Araca göre filtrele',
  tools: { all: 'Tüm araçlar', rattle: 'Rattle', antt: 'AnTT', rust: 'Rust' },
  filter: 'Vaka türüne göre filtrele',
  kinds: {
    all: 'Tüm vakalar',
    proof: 'Kanıtlar',
    refusal: 'Retler',
    run: 'Program çalıştırmaları',
    check: 'AnTT denetimleri',
    upstream: 'Ana depo',
  },
  kind: {
    proof: 'Kanıt',
    refusal: 'Beklenen ret',
    run: 'Program çalıştırması',
    check: 'Denetim',
    upstream: 'Ana depo',
  },
  list: 'Bir vaka seç',
  browse: 'Göz at',
  count: (n) => plural('tr', n, { one: '1 vaka', other: `${n} vaka` }),
  reset: 'Sıfırla',
  none: 'Eşleşen vaka yok',
  tryAgain: 'Bir fonksiyon adı, bir ders kimliği veya bir derleyici iletisinden bir sözcük dene.',
  previous: 'Önceki vaka',
  next: 'Sonraki vaka',
  pass: 'Vaka geçti',
  fail: 'Vaka başarısız',
  unverified: 'Bu çalıştırma örneği doğrulamadı.',
  refused: 'Derleyici bu kodu beklenen tanı iletileriyle reddetti. Vakanın geçme nedeni budur.',
  refusedTest: 'Bu test geçti çünkü derleyici kaynak kodu reddetti ve testin beklediği hata metnini birebir üretti.',
  upstream: 'Rattle tüm projeyi denetledi. Kursta gösterilen alıntılar bunlardır.',
  source: 'Kaynak',
  chooseFile: 'Bir dosya veya alıntı seç',
  copyFile: 'Kaynağı kopyala',
  file: {
    sample: 'Kurs örneği',
    mixed: 'Bağlam içinde örnek',
    context: 'Bu vaka için yazıldı',
    copy: 'Rattle’dan kopyalandı',
    excerpt: 'Kurs alıntısı',
  },
  full: 'Tam dosya',
  copyNote:
    'Çalıştırıcı bu dosyayı Rattle’ın sabitlenmiş sürümünden kopyalar. İçeriğine kaynak bağlantısından ulaşılabilir.',
  pathNote: 'Çalıştırıcı süslü parantez içindeki yolu Rattle kopyandaki ilgili klasöre genişletir.',
  steps: 'Kayıtlı sonuçlar',
  checks: {
    AnTT: 'AnTT denetimi',
    compile: 'Derleme',
    proof: 'Kanıtlarla derleme',
    run: 'Programı çalıştır',
    refusal: 'Derleyici reddi',
    test: 'Ana depo testi',
  },
  expected: 'Beklenen',
  actual: 'Gerçekleşen',
  outcome: { pass: 'Geçti', fail: 'Başarısız' },
  diagnostics: 'Eşleşen tanı satırları',
  output: 'Tam çıktı eşleşti',
  expectedOutput: 'Beklenen çıktı',
  constraints: 'Tanı denetimleri',
  says: 'Gerekli kalıplar',
  never: 'Dışlanan kalıplar',
  repeat: 'Bu vakayı tekrarla',
  guide: 'Derleyici rehberi',
  prepare:
    'Temiz bir Rattlify kopyasında Node.js 22 veya daha yenisini kullan ve bir kez <code>npm ci</code> çalıştır.',
  setup:
    'x86-64 Linux üzerinde Rattle ve Bazel’ı kurmak için derleyici rehberini izle. Aşağıdaki yolu, kayıtlı sürümdeki temiz Rattle kopyanın kök diziniyle değiştir.',
  rustSetup: 'Rust derleyicisini kur. Bu vakalar Rattle’dan bağımsız olarak çalışır.',
  anttSetup:
    'x86-64 Linux üzerindeki Rattle derlemesinden çıkan AnTT yürütülebilir dosyasını kullan. Aşağıdaki yolu Rattle kopyanın kök diziniyle değiştir.',
  warning: 'Bu komut yerel doğrulama kayıtlarını günceller. Bu sayfa yalnızca kaydedilmiş sonuçları gösterir.',
  copyCommand: 'Komutu kopyala',
  provenance: 'Kaynaklar ve doğrulama ayrıntıları',
  notes: 'Vaka notları',
  definition: 'Vaka tanımı',
  revision: 'Rattle sürümü',
  samples: 'Kurs örnekleri',
  bridge: 'Köprüyü ziyaret et',
  noSample: 'Bu vaka metinde geçen bir iddiayı denetler. Bir dersten alınmış örneği yoktur.',
  upstreamSource: 'Rattle deposunda test edildi',
  report: 'Doğrulama raporu',
  record: 'Derleme kaydı',
  results: 'Sonuçlar dosyası',
  more: 'Doğrulama yönergeleri',
  provenanceFile: 'Alıntı kaynakları',
  replacement: (id, before, after) => `${id} içinde çalıştırıcı ${before} yerine ${after} koyar.`,
  names: {
    'accept-order': 'Tam sınırda',
    'accept-order-strict': 'Daha katı bir sipariş sınırı',
    'add-bonus-checked': 'Eklemeden önce denetle',
    'add-bonus-plain': 'İki u8 değerini toplama',
    'add-bonus-requires': 'Toplamı sınırlamasını çağırandan iste',
    'add-bonus-wider': 'Daha geniş bir türde topla',
    'add-bonus-wrapping': 'Toplamın başa sarmasına izin ver',
    'add-ten': 'On ekleme sözü ver',
    'answer-program': '42 yazdıran bir program',
    'antt-functions': 'AnTT içinde iki fonksiyon',
    'antt-sum': 'Toplamlarla ilgili bir yardımcı teorem kanıtla',
    average: 'Güvenli bir ortalama',
    'average-plain-body': 'Bölmeden önce topla',
    'bridge-big-counter': 'Daha büyük bir köprü sayacı',
    'bridge-full-counter': 'Dolu bir köprü sayacı',
    'bridge-max': 'Büyük sayıyı seç',
    'bridge-max-swapped': 'max içindeki cevapları yer değiştir',
    'bridge-missing-plank': 'Eksik bir kalas',
    'bridge-plank-in-range': 'Kalası aralık içinde tut',
    'clear-both-clauses': 'Listeyi say ve temizle',
    'clear-both-clauses-lazy': 'Listeyi dolu bırak',
    'clear-count-only': 'Yalnızca sayım için söz ver',
    digits: 'Sınırsız yarıya indirme',
    'digits-solved': 'Yarıya indirme döngüsünü sınırla',
    'find-lazy': 'Hiç bakmayan bir arama',
    'find-lazy-both-clauses': 'Eksik arama maddesini ekle',
    'hello-project': 'Bir hello projesi derle',
    'is-small': 'ltb ile karşılaştır',
    'is-sorted': 'Sıralama düzenini denetle',
    largest: 'En büyük öğeyi bul',
    'least-by-hand': 'min fonksiyonunu elle kanıtla',
    'least-default-tactic': 'min fonksiyonunu varsayılan taktikle kanıtla',
    'least-swapped': 'min içindeki cevapları yer değiştir',
    'pattern-any-some': 'Örüntüde bir ad',
    'pattern-equation': 'Bunun yerine bir eşitlik kullan',
    'pattern-equation-other': 'Farklı bir değer döndür',
    'rattle-bank': 'Banka programı',
    'rattle-cancel': 'İptal etme programı',
    'rattle-cards': 'Kart trait’leri',
    'rattle-cat': 'cat programı',
    'rattle-claims': 'Kanıt terimlerinde savlar',
    'rattle-clauses': 'Elle yazılmış maddeler',
    'rattle-counter': 'Sayaç programı',
    'rattle-counters': 'Kanıt terimlerinde sayaçlar',
    'rattle-elements': 'Kanıt terimlerinde öğeler',
    'rattle-errors-bodies': 'Fonksiyon gövdelerindeki hatalar',
    'rattle-errors-rs-contracts': 'Rust lehçesi sözleşmelerindeki hatalar',
    'rattle-hello': 'Rattle’ın hello programı',
    'rattle-invariants': 'Kanıt terimlerinde değişmezler',
    'rattle-linear': 'Doğrusal türler',
    'rattle-operations': 'İşlemler programı',
    'rattle-separate-a': 'Ayrı derleme',
    'rattle-slots': 'Elle yazılmış yuvalar',
    'rattle-stack': 'Yığın örneği',
    'rattle-word-frequency': 'Sözcük sıklığı',
    'rust-borrowing': 'Bir metni ödünç al',
    'rust-grade': 'Bir not yazdır',
    'rust-moved-value': 'Taşınmış bir değeri ödünç al',
    'rust-shapes': 'Şekiller ve Option değerleri',
    'rust-total': 'Üç tutarı topla',
    'rust-total-checked': 'Her toplamayı denetle',
    'share-two-goals': 'Açık kalan iki hedef',
    'share-with-nobody': 'Kimseyle paylaşma',
    sift: 'sift projesi',
    'sift-below-append': 'Tümevarım yardımcı teoremi ekle',
    'sift-count-small': 'Küçük öğeleri say',
    'sift-keeps-equal': 'Sınıra eşit öğeleri tut',
    'sift-one-goal-left': 'Bir hedefi açık bırak',
    'sift-skips-positions': 'Her iki konumdan birini atla',
    'sift-without-miss': 'miss maddesini kaldır',
    'take-first': 'Baştan al',
    'three-propositions': 'Üç önerme',
    'withdraw-below-zero': 'Bakiyeden fazlasını çek',
  },
  summaries: {
    'accept-order': '“Tam sınırda” alıştırmasının dersin gösterdiği hâliyle fonksiyonu.',
    'accept-order-strict':
      'Birisi <= işaretini < ile değiştirdikten sonra aynı fonksiyon. Ders bunun hâlâ geçtiğini söyler. Ders yalnızca ilk biçimi gösterdiği için dosya burada tam olarak yazılmıştır.',
    'add-bonus-checked': 'Aynı dersin “Sına” cevabı.',
    'add-bonus-plain':
      '“Cevaplamanın üç yolu” dersinin ilk fonksiyonu: iki u8 üzerinde, toplamın sığdığını söyleyen hiçbir şey olmadan düz bir + işlemi.',
    'add-bonus-requires': 'Aynı dersin “Çağıranı şart koş” cevabı.',
    'add-bonus-wider':
      '“Cevaplamanın üç yolu” dersinin sözcüklerle anlattığı dördüncü cevabı: iki u8 değerini u16 olarak toplamak. Ders bunun taşamayacağını söyler.',
    'add-bonus-wrapping':
      'Aynı dersin “Anlamı değiştir” cevabı. Ders kanıtlanacak bir şey olmadığını söyler, bu yüzden bu sandığın hiç kanıt dosyası yoktur.',
    'add-ten':
      '“Fonksiyonun verdiği söz: ensures” dersinin fonksiyonu; tek başına bir sandıkta, kanıt dosyası olarak varsayılan taktikle.',
    'answer-program':
      '“Panikler ve sonsuz döngüler” dersinin programı: sözleşmeli bir toplam fonksiyon ve onun cevabını yazdıran bir main fonksiyonu. Kanıtıyla birlikte derlenmeli ve 42 yazdırmalıdır.',
    'antt-functions':
      '“Sıfırdan AnTT” dersinin iki fonksiyonu; kullandıkları sayıları ve iki işleci içe aktaran bir satırın altında.',
    'antt-sum':
      '“Tümevarımla yardımcı teoremler” dersinin sonundaki notun yalnızca AnTT ile anlattığı şey: içe aktarma satırları, “Listeler hakkında belirtimler” dersindeki sum belirtimi ve AnTT’nin kendi rehberindeki yardımcı teorem. antt dosyayı --allow-holes olmadan denetler, bu yüzden bir boşluk denetimin başarısız olmasına yol açar.',
    average: '“Alıştırma: doğru bir ortalama” dersinin cevabı.',
    'average-plain-body':
      '“Alıştırma: doğru bir ortalama” dersinin doğal gövde hakkında söylediği şey: (a + b) / 2, a + b toplamının taşmadığı hedefini açık bırakır. Ders yalnızca çalışan gövdeyi gösterdiği için dosya burada tam olarak yazılmıştır.',
    'bridge-big-counter':
      '“Köprü” sayfası, Rattle’ın toplamın sığdığını kanıtladıktan sonra daha büyük bir sayaçla doğru saymaya devam ettiğini söyler. Burada sayaç bir u64’tür ve fonksiyon çağırandan bir fazlasının sığdığı olgusunu ister.',
    'bridge-full-counter':
      '“Köprü” sayfasının Rattle kodunu göstermediği ikinci hatası: bir u8 sayaç bir artırılır ve 255’in altında olduğunu söyleyen hiçbir şey yoktur. Sayfa Rattle’ın bunu reddettiğini söyler.',
    'bridge-max':
      '“Köprü” sayfasının Rattle programı: Rattle’ın rehberindeki örnek, sayfanın gösterdiği dört parça hâlinde (kod, verdiği söz, anlamı, kanıtı), rehberdeki gibi bir araya getirilmiştir. Sayfa, kod sözü tuttuğunda programın üretildiğini söyler.',
    'bridge-max-swapped':
      '“Köprü” sayfasının üçüncü hatası: max fonksiyonunun iki cevabı yer değiştirmiştir, bu yüzden kod küçük sayıyı seçer ve sözü bozar. Sayfa Rattle’ın bunu reddettiğini söyler. Derleyicinin açık kalan hedefin adını vermesi için kanıt burada varsayılan taktiğe bırakılmıştır.',
    'bridge-missing-plank':
      '“Köprü” sayfasının Rattle kodunu göstermediği ilk hatası: bir fonksiyon dışarıdan gelen bir sayıyla kalası okur ve köprüde o kadar kalas olduğunu söyleyen hiçbir şey yoktur. Sayfa Rattle’ın bunu derlemeyeceğini söyler. “Her artı işareti bir sorudur” dersi hedefin adını listeden aldığını söyler.',
    'bridge-plank-in-range':
      'Aynı fonksiyon, sayfanın istediği olguyla birlikte: sayı köprünün içindedir. Sayfa, bir yürüyen var olan bir kalasa gitmeden önce Rattle’ın bunu kanıtlamak zorunda olduğunu söyler. Madde, “Fonksiyonun istediği şart: requires” dersindeki maddedir.',
    'clear-both-clauses': 'Aynı alıştırma, ikinci maddeyle ve listeyi gerçekten boşaltan bir gövdeyle.',
    'clear-both-clauses-lazy':
      'Her iki maddeyi de içeren sözleşme ve listeyi dolu bırakan gövde. Şimdi derleme `emptied` maddesinde başarısız olmalıdır. Hiçbir ders bu fonksiyonu göstermediği için dosya burada tam olarak yazılmıştır.',
    'clear-count-only':
      '“Öncesi ve sonrası: now, old ve new” dersinin “Boşluğu bul” alıştırması: yalnızca sayan sözleşme, uzunluğu döndürüp listeyi dolu bırakan bir gövdeyle. Ders böyle bir fonksiyonun geçeceğini söyler.',
    digits:
      '“Yarıya indirme” alıştırmasının dersin gösterdiği hâliyle fonksiyonu: henüz sözleşme, ölçüt ve değişmez yok. Rattle bu hâliyle onu tek bir nedenle reddeder: count + 1 değerinin bir u32’ye sığdığını söyleyen hiçbir şey yoktur.',
    'digits-solved':
      '“Yarıya indirme” alıştırmasının tam bir cevabı: #[total] ile aynı fonksiyon, dersin verdiği ölçüt (n’nin kendisi) ve sayacın neden sığdığını söyleyen bir değişmez: count + n en fazla start kadardır. Ders ölçütü yalnızca sözcüklerle istediği için dosyalar burada tam olarak yazılmıştır.',
    'find-lazy':
      '“Zayıf sözleşmeler” dersinde find için sözleşmeye ilk deneme, dersin altına koyduğu tembel gövdeyle birlikte. Ders şöyle der: “Bu geçer.” Fonksiyonun üstündeki satır, Rattle’ın kendi örneğinde olduğu gibi item_at’e anlamını verir.',
    'find-lazy-both-clauses':
      'find fonksiyonunun her iki maddeyi de içeren gerçek sözleşmesi, “Zayıf sözleşmeler” dersinin tembel gövdesi üzerinde. Ders tembel gövdeyi durduran şeyin ikinci madde olduğunu söyler, bu yüzden derleme `miss` maddesinde başarısız olmalıdır. Dosya burada tam olarak yazılmıştır.',
    'hello-project':
      '“Kendi projeni oluştur” dersinin projesi, harfi harfine: /home/you/rattle/rattle yerine bu makinenin yolunu içeren iki satırlık MODULE.bazel, Rattle’ın .bazelversion dosyasının bir kopyası, hello/BUILD.bazel ve Rattle’ın kendi testlerindeki program. Dersin komutu bunu derleyip çalıştırmalı ve program hello yazdırmalıdır.',
    'is-small': 'Aynı dersin ltb ile karşılaştırma yapan fonksiyonu.',
    'is-sorted':
      '“Her artı işareti bir sorudur” dersinin Rattle deposundan gelen fonksiyonu. Ders içinde üç soru sayar ve üçünün de döngüden çıktığını söyler. Burada bir sandıkta tek başına, varsayılan taktikle ve değişmez olmadan yer alır.',
    largest: '“En büyük öğe” alıştırmasının dersin gösterdiği hâliyle fonksiyonu: henüz sözleşme ve değişmez yok.',
    'least-by-hand':
      'Aynı `least` sandığı, tüm kanıt dosyası olarak “Alıştırma: min fonksiyonunu doğrula” dersindeki elle kanıtla.',
    'least-default-tactic':
      '“İlk belirtim dosyanı yaz” ve “Alıştırma: min fonksiyonunu doğrula” derslerinin `least` sandığı: derslerin gösterdiği kod, belirtim ve Bazel dosyası ile tüm kanıt dosyası olarak varsayılan taktiği isteyen tek satır.',
    'least-swapped':
      '“Alıştırma: min fonksiyonunu doğrula” dersinin okura denemesini söylediği şey: min’in iki dalı yer değiştirilerek büyük sayıyı veren `least` sandığı. Derleme, `returns` hedefi açık kalarak başarısız olmalıdır. Gövde dersteki gövde olmadığı için dosyalar burada tam olarak yazılmıştır.',
    'pattern-any-some':
      '“Doğru önermeler kurmak” ve “Yanıltıcı sözleşmeler” derslerinin tuzağı: bir örüntüde düz bir ad. Her iki fonksiyon da Some(3) döndürür, LIMIT 10’dur ve dersler Rattle’ın bunu uyarı vermeden kabul ettiğini söyler.',
    'pattern-equation':
      '“Doğru önermeler kurmak” dersinin bunun yerine verdiği madde, sabiti gerçekten döndüren bir fonksiyon üzerinde.',
    'pattern-equation-other':
      'Aynı madde, Some(3) döndüren bir fonksiyon üzerinde. Derleme başarısız olmalıdır; eşitliği örüntüden ayıran da budur. Dosya burada tam olarak yazılmıştır.',
    'rattle-bank':
      'Rattle’ın kendi tests/first_programs/bank programı, Rattle deposundaki hâliyle. Kurs dosyalarından üç alıntı gösterir. İlk adım programı kanıtlarıyla birlikte derler. İkincisi Rattle’ın kendi testidir; programı çalıştırır, durumunu ve çıktısını deponun beklediğiyle karşılaştırır.',
    'rattle-cancel':
      'Rattle’ın kendi tests/programs/cancel programı, Rattle deposundaki hâliyle. Kurs dosyalarından bir alıntı gösterir. İlk adım programı kanıtlarıyla birlikte derler. İkincisi Rattle’ın kendi testidir; programı çalıştırır, durumunu ve çıktısını deponun beklediğiyle karşılaştırır.',
    'rattle-cards':
      'Rattle’ın kendi tests/programs/impl_trait/cards sandığı, Rattle deposundaki hâliyle. Kurs dosyalarından bir alıntı gösterir. Derleme sandığın sözleşmelerini, kanıtlarını ve tür denetimini doğrular.',
    'rattle-cat':
      'Rattle’ın kendi tests/programs/cat programı, Rattle deposundaki hâliyle. Kurs dosyalarından bir alıntı gösterir. İlk adım programı kanıtlarıyla birlikte derler. İkincisi Rattle’ın kendi testidir; programı çalıştırır, durumunu ve çıktısını deponun beklediğiyle karşılaştırır.',
    'rattle-claims':
      'Rattle’ın kendi compiler/proving/proof-terms/tests/examples/claims sandığı, Rattle deposundaki hâliyle. Kurs dosyalarından iki alıntı gösterir. Derleme sandığın sözleşmelerini, kanıtlarını ve tür denetimini doğrular.',
    'rattle-clauses':
      'Rattle’ın kendi tests/programs/by_hand/clauses sandığı, Rattle deposundaki hâliyle. Kurs dosyalarından dört alıntı gösterir. Derleme sandığın sözleşmelerini, kanıtlarını ve tür denetimini doğrular.',
    'rattle-counter':
      'Rattle’ın kendi tests/programs/counter programı, Rattle deposundaki hâliyle. Kurs dosyalarından iki alıntı gösterir. İlk adım programı kanıtlarıyla birlikte derler. İkincisi Rattle’ın kendi testidir; programı çalıştırır, durumunu ve çıktısını deponun beklediğiyle karşılaştırır.',
    'rattle-counters':
      'Rattle’ın kendi compiler/proving/proof-terms/tests/examples/scalars/counters sandığı, Rattle deposundaki hâliyle. Kurs dosyalarından bir alıntı gösterir. Derleme sandığın sözleşmelerini, kanıtlarını ve tür denetimini doğrular.',
    'rattle-elements':
      'Rattle’ın kendi compiler/proving/proof-terms/tests/examples/elements sandığı, Rattle deposundaki hâliyle. Kurs dosyalarından iki alıntı gösterir. Derleme sandığın sözleşmelerini, kanıtlarını ve tür denetimini doğrular.',
    'rattle-errors-bodies':
      'Rattle’ın tests/errors/bodies.rt dosyasındaki hatalar için kendi testi, Rattle deposundaki hâliyle. Test yalnızca derleyici bu dosyayı reddeder ve tests/errors/bodies.stderr metnini birebir yazdırırsa geçer. Kurs bu metinden üç alıntı gösterir.',
    'rattle-errors-rs-contracts':
      'Rattle’ın tests/errors/dialect/rs_contracts.rs dosyasındaki hatalar için kendi testi, Rattle deposundaki hâliyle. Test yalnızca derleyici bu dosyayı reddeder ve tests/errors/dialect/rs_contracts.stderr metnini birebir yazdırırsa geçer. Kurs bu metinden bir alıntı gösterir.',
    'rattle-hello':
      'Rattle’ın kendi tests/programs/hello programı, Rattle deposundaki hâliyle. Kurs dosyalarından bir alıntı gösterir. İlk adım programı kanıtlarıyla birlikte derler. İkincisi Rattle’ın kendi testidir; programı çalıştırır, durumunu ve çıktısını deponun beklediğiyle karşılaştırır.',
    'rattle-invariants':
      'Rattle’ın kendi compiler/proving/proof-terms/tests/examples/invariants sandığı, Rattle deposundaki hâliyle. Kurs dosyalarından bir alıntı gösterir. Derleme sandığın sözleşmelerini, kanıtlarını ve tür denetimini doğrular.',
    'rattle-linear':
      'Rattle’ın kendi tests/programs/linear programı, Rattle deposundaki hâliyle. Kurs dosyalarından üç alıntı gösterir. İlk adım programı kanıtlarıyla birlikte derler. İkincisi Rattle’ın kendi testidir; programı çalıştırır, durumunu ve çıktısını deponun beklediğiyle karşılaştırır.',
    'rattle-operations':
      'Rattle’ın kendi tests/programs/operations programı, Rattle deposundaki hâliyle. Kurs dosyalarından bir alıntı gösterir. İlk adım programı kanıtlarıyla birlikte derler. İkincisi Rattle’ın kendi testidir; programı çalıştırır, durumunu ve çıktısını deponun beklediğiyle karşılaştırır.',
    'rattle-separate-a':
      'Rattle’ın kendi tests/programs/separate/a sandığı, Rattle deposundaki hâliyle. Kurs dosyalarından dört alıntı gösterir. Derleme sandığın sözleşmelerini, kanıtlarını ve tür denetimini doğrular.',
    'rattle-slots':
      'Rattle’ın kendi tests/programs/by_hand/slots sandığı, Rattle deposundaki hâliyle. Kurs dosyalarından bir alıntı gösterir. Derleme sandığın sözleşmelerini, kanıtlarını ve tür denetimini doğrular.',
    'rattle-stack':
      'Rattle’ın kendi tests/runner/stack sandığı, Rattle deposundaki hâliyle. Kurs dosyalarından bir alıntı gösterir. Derleme sandığın sözleşmelerini, kanıtlarını ve tür denetimini doğrular.',
    'rattle-word-frequency':
      'Rattle’ın kendi tests/first_programs/word_frequency programı, Rattle deposundaki hâliyle. Kurs dosyalarından bir alıntı gösterir. İlk adım programı kanıtlarıyla birlikte derler. İkincisi Rattle’ın kendi testidir; programı çalıştırır, durumunu ve çıktısını deponun beklediğiyle karşılaştırır.',
    'rust-borrowing': 'Metni & ve &mut ile ödünç veren program. Çıktısı altındaki panelle aynı olmalıdır.',
    'rust-grade':
      'Rust dersinin rustc tarafından derlenen ilk programı. Çıktısı altındaki panelle harfi harfine aynı olmalıdır.',
    'rust-moved-value':
      'Bir metni elden çıkardıktan sonra kullanan program. rustc onu tam bu nedenle reddetmelidir: E0382 hatası, taşınmış `name` değerinin ödünç alınması.',
    'rust-shapes':
      'Rust dersinden bir struct, bir enum ve Option içeren program. Çıktısı altındaki panelle aynı olmalıdır.',
    'rust-total':
      'Alıştırmanın üç tutarı toplayan başlangıç programı. Ders bunun için bir çıktı göstermediğinden bu vaka yalnızca yazdırması gerekeni belirtir: 250 + 1.000 + 5.',
    'rust-total-checked':
      'Alıştırmanın checked_add kullanan ve alıştırmadan ayrı denetlenen çözümü. Çıktısı altındaki panelle aynı olmalıdır: sığan bir toplam ve sığmayan biri için None.',
    'share-two-goals':
      '“Hedefleri say” alıştırmasının fonksiyonu. Ders iki hedefin açık kaldığını söyler: bölme işlemi people değerinin 0’dan farklı olmasını gerektirir ve toplam bir u32’ye sığmalıdır.',
    'share-with-nobody':
      '“Sorunu bul” alıştırmasının sözleşmesi; paylaşacak kimse olmadığında 0 döndüren bir gövde üzerinde. Ders sözleşmenin tam olarak bunu istediğini söyler.',
    sift: 'Kursun bitirme projesinin üzerine kurulduğu, Rattle’ın skills/rattle/SKILL.md dosyasındaki bütün sandık. Kanıt dosyası dersin gösterdiği dosyadır; yorumun durduğu yere SKILL.md’nin yapıştırılmasını söylediği içe aktarma bloğu eklenmiştir.',
    'sift-below-append':
      'Aynı sandık, varsayılan taktiğin üstünde “Tümevarımla yardımcı teoremler” dersindeki yardımcı teorem ve onu kümeye ekleyen ders satırıyla birlikte.',
    'sift-count-small':
      'Aynı sandık, “Sandığı genişlet” alıştırmasının üçüncü fonksiyonu ve döngüsü için dersin anlattığı değişmezle birlikte: o ana kadarki sayım artı kalanlar için below uzunluğu son cevaptır ve sayım artı kalan öğe sayısı en fazla listenin uzunluğu kadardır.',
    'sift-keeps-equal':
      '“Kanıtlar ve onları bozmak” dersindeki “Şimdi onu boz” bölümünün ilk değişikliği: x < limit ifadesi x <= limit olur. Ders bu durumda small fonksiyonunun açık bir hedefi olduğunu söyler.',
    'sift-one-goal-left':
      'Bitirme projesinin `miss` maddesi için cevabı olmayan sandığı. “Kanıtlar ve onları bozmak” dersi, varsayılan taktiğin o tek hedef dışında her şeyi hallettiğini söyler.',
    'sift-skips-positions':
      '“Şimdi onu boz” bölümünün ikinci değişikliği: i += 1 ifadesi i += 2 olur. Ders bu durumda find fonksiyonunun değişmezle ilgili açık bir hedefi olduğunu söyler.',
    'sift-without-miss':
      '“Şimdi onu boz” bölümünün üçüncü değişikliği: find fonksiyonu `miss` maddesini kaybeder ve hemen None döndürür; kanıtlar da find hakkında söylediklerini kaybeder. Ders bunun geçtiğini söyler.',
    'take-first': '“Baştan al” alıştırmasının sözleşmesi; ilk öğeyi Vec::remove ile çıkaran bir gövde üzerinde.',
    'three-propositions':
      '“AnTT’ye çevir” alıştırmasının üç cevabı; her biri adlandırdığı şeye sahip bir fonksiyonun requires maddesi olarak. Rattle’ın her birini bir ifade olarak okuduğunu gösterir.',
    'withdraw-below-zero':
      '“Rattle değerleri sözleşmede nasıl görünür” dersinin çıkarma yapan sözleşmesi; tutar bakiyeden büyük olduğunda 0 döndüren bir gövdeyle. Ders sözleşmenin o durumda 0 sözü verdiğini söyler.',
  },
};
