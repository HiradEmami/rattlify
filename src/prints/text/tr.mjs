// Posterler, masa altlıkları, fare altlıkları ve tek sayfalık çıktılar sayfasının ve baskıların metinleri.
// Baskılardaki tablolar özet kartından gelir: src/cheatsheet/text/tr.mjs.
// 42 × 59,4 cm gibi boyutlar tek satırda kalır ve × işaretinin iki yanında boşluk bulunur.
export default {
  title: 'Duvarın ve masan için Rattle', // sayfanın üstünde ve tarayıcı sekmesinde
  // arama motorları için: bir veya iki cümle, en fazla yaklaşık 155 karakter
  description:
    'Rattle özet kartı; poster, masa altlığı, fare altlığı ve tek sayfalık çıktı olarak. Bir stil seç, indir ve yazdır.',
  language: 'Dil', // diller listesinden önce sesli okunur

  top: {
    home: 'Başlangıç sayfası', // ev simgeli yuvarlak düğme, sesli okunur
    intro:
      'Özet kartını ekranından çıkar. Yazıcı veya fotokopi dükkânı için PDF’i, çevrimiçi baskı sitesi için PNG görselini indir.',
    how: 'Nasıl yazdırılır', // aşağıdaki "how" bölümüne bağlantı
    prints: 'Baskılar', // ipte asılı dört küçük baskıdan önce sesli okunur
    // Altlarındaki etiketler. Telefonda yer çok dardır: her sözcük en fazla yaklaşık 9 harf.
    labels: { poster: 'Poster', 'desk-mat': 'Masa altlığı', 'mouse-pad': 'Fare altlığı', sheet: 'Tek\u00a0sayfa' },
  },

  // Her stilin düğmelerinin üstündeki adı
  styles: { bright: 'Aydınlık', dark: 'Koyu', plain: 'Sade' },

  // Düğme için sesli okunur: "PDF, aydınlık poster, 0,4 MB". format başta kalmalıdır.
  button: (format, print, size) => `${format}, ${print}, ${size}`,

  // title: bölüm üstü. names: düğmeler için sesli okunur. pictures: göremeyenler için görsel betimlemesi.
  poster: {
    title: 'Poster',
    about:
      'On beş tablodan her gün gerek duyacağın on tanesi. Ekranının yanına as. Boyutu A2, yani 42 × 59,4 cm (16,5 × 23,4 inç). Daha büyük, A1 olarak da bastırabilirsin; yine net kalır. A3’te harfler küçülür. Sade olan çok daha az mürekkep harcar.',
    names: { bright: 'aydınlık poster', dark: 'koyu poster', plain: 'sade poster' },
    pictures: {
      bright: 'Altın rengi gökyüzü ve altında kahverengi kaya katmanları içinde tabloların bulunduğu poster.',
      dark: 'Ay ve yıldızlarla gece temalı poster.',
      plain: 'Beyaz üzerine siyah poster. Yalnızca figür ve kod renklidir.',
    },
  },
  'desk-mat': {
    title: 'Masa altlığı',
    about:
      'Tüm özet kartı klavyenin altında, 90 × 40 cm (35,4 × 15,7 inç). Metinler üst kısımdadır. Klavyeni ön kenara koyduğunda neredeyse hepsini okuyabilirsin.',
    names: { bright: 'aydınlık masa altlığı', dark: 'koyu masa altlığı' },
    pictures: {
      bright: 'Alt yarısında klavye ve fare bulunan aydınlık masa altlığı.',
      dark: 'Alt yarısında klavye ve fare bulunan koyu masa altlığı.',
    },
  },
  'mouse-pad': {
    title: 'Fare altlığı',
    about: 'Sözler, işaretler, adlar ve mantık; 23,5 × 19,7 cm (9,25 × 7,75 inç).',
    names: { bright: 'aydınlık fare altlığı', dark: 'koyu fare altlığı' },
    pictures: {
      bright: 'Aydınlık fare altlığı: dört tablo ve altlarında kanyon.',
      dark: 'Koyu fare altlığı: dört tablo ve altlarında kanyon.',
    },
  },
  sheet: {
    title: 'Tek sayfa',
    about: 'Tüm özet kartı tek bir A4 yaprağının iki yüzünde. Koyu olan kâğıttan çok ekranda güzel durur.',
    names: { bright: 'aydınlık sayfa', dark: 'koyu sayfa', plain: 'sade sayfa' },
    pictures: {
      bright: 'Aydınlık sayfa, birinci yüz.',
      dark: 'Koyu sayfa, birinci yüz.',
      plain: 'Sade sayfa, birinci yüz.',
    },
    secondPage: 'İkinci yüz.', // aynı yaprağın ikinci yüzü, birinci yüzden hemen sonra sesli okunur
  },

  how: {
    title: 'Nasıl yazdırılır',
    home: {
      title: 'Evde',
      // bağlantı yukarıdaki "sheet" bölümüne gider, bu yüzden aynı adı taşır
      text: '<a href="#sheet">Tek sayfa</a> bölümünden bir PDF indir ve iki yüzüne yazdır. Kâğıdın A4 değilse “sayfaya sığdır” seçeneğini seç. Poster ve masa altlığı bunun için fazla büyüktür: harfleri çok küçülür.',
    },
    copyShop: {
      title: 'Fotokopi merkezinde',
      text: 'Posterin PDF dosyasını götür ve A2 ya da A1 iste. ABD’de 18 × 24 inç iste. Beyaz bir kenar boşluğu kalırsa onu ve görselin kenarından 5&nbsp;mm’ye (0,2&nbsp;inç) kadar kesebilirler. Hiçbir yazı kaybolmaz.',
    },
    online: {
      title: 'Çevrimiçi',
      text: 'Masa ve fare altlığı basan siteler genellikle görsel ister, bu yüzden PNG dosyasını yükle. Bizimkine yakın bir boyut seç ve ödeme yapmadan önce önizlemeye bak: tüm yazılar görünmelidir.',
    },
    colours:
      'Renkler kâğıt ve kumaş üzerinde ekrandakinden biraz daha az parlak görünür. Bir baskıcı PDF kullanamazsa ona PNG dosyasını ver.',
  },

  end: {
    unofficial:
      'Bu site gayriresmîdir. Anthropic tarafından yapılmadı veya denetlenmedi. Rattle çok yenidir ve sözleşme sözdizimi hâlâ değişmektedir; bu yüzden baskındaki tarihe dikkat et.',
    // repository ve license adreslerdir. "Copyright 2026 Anthropic PBC" ve lisans adı İngilizce kalır.
    code: (repository, license) =>
      `Daha uzun kod parçaları <a href="${repository}">resmî depodan</a> alınmıştır. Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    cheatSheet: 'Özet kartına git',
    start: 'Başlangıç sayfasına git',
  },

  // Tabloların yanında, doğrudan baskıların üzerinde yer alan metinler.
  // "Copyright 2026 Anthropic PBC, Apache License 2.0." İngilizce kalır.
  onThePrints: {
    poster: {
      title: 'Rattle posteri',
      // Adın altındaki büyük harfler. İki satır, her biri en fazla yaklaşık 40 karakter
      promise: 'Kodunun ne söz verdiğini söyle.<br>Sonra bunu kanıtla.',
      finePrint:
        'Gayriresmî: Anthropic bu posteri yapmadı veya denetlemedi. Daha uzun kod github.com/anthropics/rattle deposundandır. Copyright 2026 Anthropic PBC, Apache License 2.0. Aralık 2026. Rattle çok yenidir ve sözleşme sözdizimi hâlâ değişmektedir.',
    },
    'mouse-pad': {
      title: 'Rattle fare altlığı',
      finePrint: 'Gayriresmî: Anthropic bu fare altlığını yapmadı veya denetlemedi. Aralık 2026.',
    },
    'desk-mat': {
      title: 'Rattle masa altlığı',
      finePrint:
        'Gayriresmî: Anthropic bu altlığı yapmadı veya denetlemedi. Daha uzun kod github.com/anthropics/rattle deposundandır. Copyright 2026 Anthropic PBC, Apache License 2.0. Aralık 2026. Rattle çok yenidir ve sözleşme sözdizimi hâlâ değişmektedir.',
    },
  },
};
