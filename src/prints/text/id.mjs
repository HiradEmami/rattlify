// Halaman poster, alas meja, alas mouse, dan lembar kertas, beserta teks singkat pada cetakannya.
// Tabel pada cetakan berasal dari lembar ringkasan di src/cheatsheet/text/.
export default {
  title: 'Rattle untuk dinding dan mejamu',
  description:
    'Lembar ringkasan Rattle sebagai poster, alas meja, alas mouse, dan lembar kertas. Pilih gaya, unduh, lalu cetak.',
  language: 'Bahasa',

  top: {
    home: 'Halaman awal',
    intro:
      'Bawa lembar ringkasan keluar dari layarmu. Unduh PDF untuk printer atau tempat fotokopi, atau gambar PNG untuk toko cetak daring.',
    how: 'Cara mencetaknya',
    prints: 'Cetakan',
    labels: { poster: 'Poster', 'desk-mat': 'Alas meja', 'mouse-pad': 'Alas mouse', sheet: 'Lembar kertas' },
  },

  styles: { bright: 'Cerah', dark: 'Gelap', plain: 'Polos' },

  button: (format, print, size) => `${format}, ${print}, ${size}`,

  poster: {
    title: 'Poster',
    about:
      'Sepuluh dari lima belas tabel, yang kamu butuhkan setiap hari. Tempel di samping layarmu. Ukurannya A2, yaitu 42 × 59,4 cm (16,5 × 23,4 inci). Kamu juga bisa mencetaknya lebih besar, ukuran A1, dan tetap tajam. Di A3 hurufnya menjadi kecil. Versi polos hemat banyak tinta.',
    names: { bright: 'poster cerah', dark: 'poster gelap', plain: 'poster polos' },
    pictures: {
      bright: 'Poster dengan langit keemasan, dan tabel di atas lapisan batu cokelat di bawahnya.',
      dark: 'Poster di malam hari, dengan bulan dan bintang.',
      plain: 'Poster hitam di atas putih. Hanya gambar tokoh dan kode yang berwarna.',
    },
  },
  'desk-mat': {
    title: 'Alas meja',
    about:
      'Seluruh lembar ringkasan di bawah papan ketikmu, 90 × 40 cm (35,4 × 15,7 inci). Tulisannya ada di bagian atas. Letakkan papan ketik di tepi depan, dan kamu bisa membaca hampir semuanya.',
    names: { bright: 'alas meja cerah', dark: 'alas meja gelap' },
    pictures: {
      bright: 'Alas meja cerah, dengan papan ketik dan mouse di separuh bawahnya.',
      dark: 'Alas meja gelap, dengan papan ketik dan mouse di separuh bawahnya.',
    },
  },
  'mouse-pad': {
    title: 'Alas mouse',
    about: 'Janji, tanda, nama, dan logika, dalam ukuran 23,5 × 19,7 cm (9,25 × 7,75 inci).',
    names: { bright: 'alas mouse cerah', dark: 'alas mouse gelap' },
    pictures: {
      bright: 'Alas mouse cerah: empat tabel, dan ngarai di bawahnya.',
      dark: 'Alas mouse gelap: empat tabel, dan ngarai di bawahnya.',
    },
  },
  sheet: {
    title: 'Lembar kertas',
    about:
      'Seluruh lembar ringkasan di kedua sisi satu lembar A4. Versi gelap lebih enak dilihat di layar daripada di kertas.',
    names: { bright: 'lembar cerah', dark: 'lembar gelap', plain: 'lembar polos' },
    pictures: {
      bright: 'Lembar cerah, halaman satu.',
      dark: 'Lembar gelap, halaman satu.',
      plain: 'Lembar polos, halaman satu.',
    },
    secondPage: 'Halaman dua.',
  },

  how: {
    title: 'Cara mencetaknya',
    home: {
      title: 'Di rumah',
      text: 'Unduh PDF dari <a href="#sheet">Lembar kertas</a> lalu cetak bolak-balik. Jika kertasmu bukan A4, pilih “sesuaikan ke halaman”. Poster dan alas meja terlalu besar untuk ini: hurufnya akan menjadi terlalu kecil.',
    },
    copyShop: {
      title: 'Di tempat cetak',
      text: 'Bawa PDF poster dan minta ukuran A2 atau A1. Di AS, minta 18 × 24 inci. Jika ada tepi putih, mereka boleh memotongnya, beserta hingga 5&nbsp;mm (0,2&nbsp;inci) bagian gambar. Tidak ada kata yang terpotong.',
    },
    online: {
      title: 'Daring',
      text: 'Situs yang mencetak alas meja dan alas mouse biasanya meminta gambar, jadi unggah PNG. Pilih ukuran yang dekat dengan ukuran kami, lalu cek pratinjau sebelum membayar: semua tulisan harus terlihat utuh.',
    },
    colours:
      'Warna sedikit kurang cerah di kertas dan kain dibandingkan di layar. Jika tempat cetak tidak bisa memakai PDF, berikan PNG.',
  },

  end: {
    unofficial:
      'Situs ini tidak resmi. Anthropic tidak membuat atau memeriksanya. Rattle masih sangat baru dan sintaksis kontraknya terus berubah, jadi perhatikan tanggal pada cetakanmu.',
    code: (repository, license) =>
      `Potongan kode yang lebih panjang berasal dari <a href="${repository}">repositori resmi</a>. Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    cheatSheet: 'Buka lembar ringkasan',
    start: 'Ke halaman awal',
  },

  onThePrints: {
    poster: {
      title: 'Poster Rattle',
      promise: 'Tulis apa yang dijanjikan kodemu.<br>Lalu buktikan.',
      finePrint:
        'Tidak resmi: Anthropic tidak membuat atau memeriksa poster ini. Kode yang lebih panjang berasal dari github.com/anthropics/rattle. Copyright 2026 Anthropic PBC, Apache License 2.0. Desember 2026. Rattle masih sangat baru, dan sintaksis kontraknya terus berubah.',
    },
    'mouse-pad': {
      title: 'Alas mouse Rattle',
      finePrint: 'Tidak resmi: Anthropic tidak membuat atau memeriksa alas mouse ini. Desember 2026.',
    },
    'desk-mat': {
      title: 'Alas meja Rattle',
      finePrint:
        'Tidak resmi: Anthropic tidak membuat atau memeriksa alas meja ini. Kode yang lebih panjang berasal dari github.com/anthropics/rattle. Copyright 2026 Anthropic PBC, Apache License 2.0. Desember 2026. Rattle masih sangat baru, dan sintaksis kontraknya terus berubah.',
    },
  },
};
