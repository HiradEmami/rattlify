// Halaman poster, alas meja, alas tetikus dan helaian kertas dalam bahasa Melayu.
export default {
  title: 'Rattle untuk dinding dan meja anda',
  description:
    'Nota ringkas Rattle sebagai poster, alas meja, alas tetikus dan helaian kertas. Pilih gaya, muat turun dan cetak.',
  language: 'Bahasa',

  top: {
    home: 'Halaman mula',
    intro:
      'Bawa nota ringkas keluar dari skrin anda. Muat turun PDF untuk pencetak atau kedai salinan, atau gambar PNG untuk kedai dalam talian.',
    how: 'Cara mencetaknya',
    prints: 'Cetakan',
    labels: { poster: 'Poster', 'desk-mat': 'Alas meja', 'mouse-pad': 'Alas tetikus', sheet: 'Helaian kertas' },
  },

  styles: { bright: 'Cerah', dark: 'Gelap', plain: 'Ringkas' },

  button: (format, print, size) => `${format}, ${print}, ${size}`,

  poster: {
    title: 'Poster',
    about:
      'Sepuluh daripada lima belas jadual, yang anda perlukan setiap hari. Gantung di sebelah skrin anda. Saiznya A2, iaitu 42 × 59.4 cm (16.5 × 23.4 inci). Anda juga boleh mencetaknya lebih besar sebagai A1, dan ia kekal tajam. Pada A3 hurufnya menjadi kecil. Versi ringkas menggunakan jauh lebih sedikit dakwat.',
    names: { bright: 'poster cerah', dark: 'poster gelap', plain: 'poster ringkas' },
    pictures: {
      bright: 'Poster dengan langit keemasan, dan jadual-jadual pada lapisan batu perang di bawahnya.',
      dark: 'Poster pada waktu malam, dengan bulan dan bintang.',
      plain: 'Poster hitam di atas putih. Hanya watak dan kod yang berwarna.',
    },
  },
  'desk-mat': {
    title: 'Alas meja',
    about:
      'Keseluruhan nota ringkas di bawah papan kekunci anda, 90 × 40 cm (35.4 × 15.7 inci). Teks berada di bahagian atas. Letakkan papan kekunci di tepi hadapan, dan anda boleh membaca hampir semuanya.',
    names: { bright: 'alas meja cerah', dark: 'alas meja gelap' },
    pictures: {
      bright: 'Alas meja cerah, dengan papan kekunci dan tetikus di bahagian bawahnya.',
      dark: 'Alas meja gelap, dengan papan kekunci dan tetikus di bahagian bawahnya.',
    },
  },
  'mouse-pad': {
    title: 'Alas tetikus',
    about: 'Janji, tanda, nama dan logik, pada saiz 23.5 × 19.7 cm (9.25 × 7.75 inci).',
    names: { bright: 'alas tetikus cerah', dark: 'alas tetikus gelap' },
    pictures: {
      bright: 'Alas tetikus cerah: empat jadual, dan ngarai di bawahnya.',
      dark: 'Alas tetikus gelap: empat jadual, dan ngarai di bawahnya.',
    },
  },
  sheet: {
    title: 'Helaian kertas',
    about:
      'Keseluruhan nota ringkas pada kedua-dua muka satu helaian A4. Versi gelap lebih elok pada skrin berbanding di atas kertas.',
    names: { bright: 'helaian cerah', dark: 'helaian gelap', plain: 'helaian ringkas' },
    pictures: {
      bright: 'Helaian cerah, halaman satu.',
      dark: 'Helaian gelap, halaman satu.',
      plain: 'Helaian ringkas, halaman satu.',
    },
    secondPage: 'Halaman dua.',
  },

  how: {
    title: 'Cara mencetaknya',
    home: {
      title: 'Di rumah',
      text: 'Muat turun PDF daripada <a href="#sheet">Helaian kertas</a> dan cetak pada kedua-dua muka. Jika kertas anda bukan A4, pilih “muat ke halaman”. Poster dan alas meja terlalu besar untuk ini: hurufnya akan menjadi terlalu kecil.',
    },
    copyShop: {
      title: 'Di kedai salinan',
      text: 'Bawa PDF poster dan minta saiz A2 atau A1. Di AS, minta 18 × 24 inci. Jika ada jidar putih, mereka boleh memotongnya bersama sehingga 5&nbsp;mm (0.2&nbsp;inci) bahagian gambar. Tiada teks yang akan hilang.',
    },
    online: {
      title: 'Dalam talian',
      text: 'Laman web yang mencetak alas meja dan alas tetikus biasanya memerlukan gambar, jadi muat naik PNG. Pilih saiz yang hampir dengan saiz kami, dan semak pratonton sebelum membayar: semua teks mestilah kelihatan.',
    },
    colours:
      'Warna sedikit kurang terang pada kertas dan kain berbanding pada skrin. Jika kedai tidak dapat menggunakan PDF, berikan PNG kepada mereka.',
  },

  end: {
    unofficial:
      'Laman ini tidak rasmi. Anthropic tidak membuatnya atau menyemaknya. Rattle masih sangat baharu dan sintaks kontraknya masih berubah, jadi perhatikan tarikh pada cetakan anda.',
    code: (repository, license) =>
      `Keratan kod yang lebih panjang diambil daripada <a href="${repository}">repositori rasmi</a>. Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    cheatSheet: 'Pergi ke nota ringkas',
    start: 'Pergi ke halaman mula',
  },

  onThePrints: {
    poster: {
      title: 'Poster Rattle',
      promise: 'Nyatakan janji kod anda.<br>Kemudian buktikannya.',
      finePrint:
        'Tidak rasmi: Anthropic tidak membuat atau menyemak poster ini. Kod lebih panjang daripada github.com/anthropics/rattle. Copyright 2026 Anthropic PBC, Apache License 2.0. Disember 2026. Rattle masih baharu dan sintaks kontraknya masih berubah.',
    },
    'mouse-pad': {
      title: 'Alas tetikus Rattle',
      finePrint: 'Tidak rasmi: Anthropic tidak membuat atau menyemak alas tetikus ini. Disember 2026.',
    },
    'desk-mat': {
      title: 'Alas meja Rattle',
      finePrint:
        'Tidak rasmi: Anthropic tidak membuat atau menyemak alas meja ini. Kod lebih panjang daripada github.com/anthropics/rattle. Copyright 2026 Anthropic PBC, Apache License 2.0. Disember 2026. Rattle masih baharu dan sintaks kontraknya masih berubah.',
    },
  },
};
