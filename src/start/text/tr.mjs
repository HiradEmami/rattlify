// Başlangıç sayfasının metinleri. Rattle, Stampede! ve Anthropic adları her dilde aynı kalır.
import { plural } from '../../shared/plural.mjs';

export default {
  // Ekran okuyucuların diğer diller menüsü için okuduğu ad
  language: 'Dil',
  // 1 Aralık ile 6 Ocak arasında görünen küçük ağaç düğmesi. Yalnızca ekran okuyucu okur.
  christmas: 'Yılbaşı süslemeleri',
  projects: {
    mac: 'Rattle ile Mac’e özgü uygulamalar geliştirin (beta).',
    heading: 'Açık kaynaklı Rattle projeleri',
    compiler: 'Topluluk derleyicisini incele ve hazır derlenmiş sürümleri bul.',
    packages: 'Projen için paketler bul ve bağımlılıkları yönet.',
    editor: 'Düzenleyicinden ayrılmadan hangi kanıtların hâlâ iş beklediğini gör.',
    exercises: 'Küçük programları onar ve verdikleri sözü tuttuklarını kanıtla.',
    more: '<bdi>Awesome Rattle</bdi> üzerinde daha fazlası',
  },
  community: {
    invite: 'Rattlify hoşuna gitti mi? Bir yıldız, başka öğrenenlerin de onu bulmasına yardımcı olur.',
    star: 'GitHub’da yıldızla',
    follow: 'HiradEmami’yi takip et',
  },

  // Tarayıcı sekmesi ve arama motorları için
  title: 'Rattle’ı Tanı',
  description:
    'Rattle, programını ancak verdiği sözler kanıtlandıktan sonra derleyen bir programlama dilidir. Dört başka dille bir köprüden geçişini izle, bir sayı izdihamını durdur veya ücretsiz kursta öğren.',

  // İlk ekran. Kaydırmadan sığması gerektiğinden İngilizce metin kadar kısa tutulur.
  first: {
    // Çok büyük harfler, en fazla 15 karakter olması idealdir. Telefonda iki satıra bölünür.
    heading: 'Rattle’ı tanı',
    about: 'Anthropic’in, kodun verdiği sözleri tuttuğunu kanıtlamaya yönelik dili Rattle için gayriresmî bir rehber.',
    compiler: 'Derleyici kontrolleri ve indirme',
    bridge: 'Köprüyle başla',
    how: 'Nasıl çalışır?',
  },

  // Sayfalara yönlendiren dört kart.
  // title: bir veya iki kısa sözcük, en fazla 12 harf.
  // about: bir veya iki kısa cümle, görselde üç satır.
  // short: iki veya üç sözcük, tek satır. Küçük ekranda "about" yerine gösterilir.
  // go: düğme, tek sözcük. Ekran okuyucu başlıkla birlikte okur.
  tiles: {
    bridge: {
      title: 'Köprü',
      about: 'Beş dil eksik kalasta. Her biri ne yapar, gör.',
      short: 'Eksik bir kalas',
      go: 'İzle',
    },
    game: { title: 'Oyun', about: 'Stampede! Kuralı bozan sayıları durdur.', short: 'Stampede!', go: 'Oyna' },
    // Düğmesi aşağıdaki "script" bölümündedir. n: kurstaki ders sayısı
    course: {
      title: 'Kurs',
      about: (n) =>
        plural('tr', n, {
          one: `Azıcık kod yazmış herkes için ${n} kısa ders.`,
          other: `Azıcık kod yazmış herkes için ${n} kısa ders.`,
        }),
      short: (n) => plural('tr', n, { one: `${n} kısa ders`, other: `${n} kısa ders` }),
    },
    cheatsheet: {
      title: 'Özet kartı',
      about: 'Hızlıca bak, ya da poster olarak bastır.',
      short: 'Hızlıca bak',
      go: 'Aç',
    },
  },

  // İlk ekranın altı
  introduction: {
    heading: 'Nasıl çalışır?',
    // <span class="nb">…</span> içindeki bölüm yer varsa birlikte alt satıra geçer
    steps: [
      {
        title: 'Biri bir söz yazar',
        text: '“İki sayıdan büyük olanı alırsın.” Kısa olduğu için bir insan doğru şeyi isteyip istemediğini kolayca kontrol edebilir.',
      },
      {
        title: 'Biri kodu ve kanıtı yazar',
        text: 'Bunu sen de yazabilirsin, bir yapay zekâ da. İkisi de uzayabilir ama kimsenin her satırı tek tek okuması gerekmez.',
      },
      {
        title: 'Bilgisayar kanıtı denetler',
        text: 'Kanıt, kodun her sayı için sözünü tuttuğunu gösterir. <span class="nb">Bir test ise yalnızca birkaçını dener.</span>',
      },
    ],
    // src/lib.rt dosya adının yanında görünür
    example: 'Yalnızca bir demo. Kanıt başka bir dosyada.',
    // Üç adres derleme sırasında doldurulur
    where: ({ bridge = '', game = '', puzzles = '' }) =>
      `Rattle bir deneydir, bu yüzden onunla henüz gerçek ürünler geliştirme. <strong>Burada yeni misin?</strong> Önce <a href="${bridge}">köprüyü</a> izle, ardından <a href="${game}">oyunu</a> oyna ya da <a href="${puzzles}">sekiz sakin bulmacayı</a> çöz. Kurs ve özet kartı, kendin Rattle yazmaya başlamak içindir.`,
  },

  footer: 'Bu site gayriresmîdir. Anthropic tarafından yapılmadı veya denetlenmedi.',

  // Sayfayı kullanırken değişen metinler
  script: {
    // Kurs düğmesi: ilk dersten önce ve bazı dersleri bitirmiş biri için
    learn: 'Öğren',
    goOn: 'Devam et',
    // Girişteki kodun altı. Düğme kodu bozar ve yeniden onarır.
    proved: '✓ Kanıtlandı. Programın hazır.',
    broken: '✗ Söz bozuldu. Program yok.',
    breakIt: 'Kodu boz',
    repairIt: 'Kodu onar',
  },
};
