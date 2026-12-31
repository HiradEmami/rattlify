// The history is sourced in model.js. Keep the examples distinct from the original incidents.
export default {
  title: 'Muzium Pepijat Perisian',
  description: 'Terokai empat kegagalan sebenar. Ubah input, mungkiri janji dan cuba pembaikan.',
  intro: 'Empat kegagalan sebenar. Bolehkah anda mengesannya dengan kontrak?',
  open: 'Lawati muzium',
  home: 'Kembali ke Rattlify',
  language: 'Bahasa',
  theme: 'Tukar mod cerah dan gelap',
  share: 'Kongsi',
  close: 'Tutup',
  gallery: 'Pilih bahan pameran',
  exhibit: (n) => `Pameran ${n}`,
  run: 'Cuba sendiri',
  fail: 'Janji dimungkiri',
  pass: 'Janji ditepati',
  skip: 'Panggilan dikecualikan',
  fix: 'Cuba pembaikan',
  undo: 'Buat asal pembaikan',
  reset: 'Tetapkan semula contoh',
  playground: 'Buka dalam ruang percubaan',
  draft: 'Contoh muzium',
  next: 'Pameran seterusnya',
  first: 'Pameran pertama',
  decrease: 'Kurangkan input',
  increase: 'Tambah input',
  tiny: 'Contoh ringkas ini berjalan dalam simulator Rattlify. Sistem asal menggunakan perisian lain.',
  noScript: 'Hidupkan JavaScript untuk mencuba kontrak.',
  badLink: 'Pautan pameran ini tidak sah. Lawatan bermula di sini.',
  shareTitle: 'Kongsi pameran ini',
  shareNote: 'Pautan membuka pameran dengan input dan kod yang sama. Cop anda kekal dalam pelayar ini.',
  copy: 'Salin pautan',
  copied: 'Disalin',
  fallback: 'Pilih pautan dan salin secara manual.',
  ticket: 'Tiket muzium',
  stamps: (n, total) => `${n} daripada ${total} cop`,
  earned: 'Cop dikumpulkan',
  unearned: 'Belum dikumpulkan',
  hint: 'Mungkiri janji, kemudian baiki dengan input yang sama untuk mendapat cop.',
  complete: 'Lawatan selesai!',
  finale: 'Anda menemui keempat-empat pepijat. Setiap cop menandakan kes yang anda uji dan baiki.',
  print: 'Cetak tiket',
  revisit: 'Kembali ke pameran',
  cases: {
    ariane: {
      name: 'Ariane 5',
      topic: 'Limpahan integer',
      title: 'Satu nombor terlalu besar',
      history:
        'Pada penerbangan pertama Ariane 5, satu nilai melebihi julat integer bertanda 16 bit. Ralat penukaran yang sama mematikan kedua-dua sistem rujukan inersia.',
      source: 'Siasatan penerbangan 501 (PDF)',
      label: 'Amaun melebihi 32,700',
      fail: (n, result) =>
        `32,700 + ${n} = ${Number(result).toLocaleString('ms')}. Integer bertanda 16 bit terbesar ialah 32,767. Cuba 67.`,
      skip: (n) =>
        `Prasyarat baharu mengecualikan ${(32700 + n).toLocaleString('ms')} sebelum penukaran. Pemanggil masih memerlukan pilihan sandaran atau jenis yang lebih luas.`,
      pass: (n, result) =>
        `Hasilnya ${Number(result).toLocaleString('ms')}. Nilai ini muat. Cuba lebih daripada 67 untuk melepasi had.`,
      note: 'Kami menggunakan u64 untuk mengira nilai dan hanya memodelkan had atas penukaran.',
    },
    mars: {
      name: 'Kuar Mars Climate Orbiter',
      topic: 'Unit tidak sepadan',
      title: 'Penukaran yang tertinggal',
      history:
        'Perisian di darat menghantar impuls pendorong dalam paun daya saat. Sistem navigasi menjangkakan newton saat lalu menganggarkan kesan kira-kira 4.45 kali lebih kecil. NASA kehilangan pengorbit.',
      source: 'Laporan kemalangan NASA (PDF)',
      label: 'Impuls dalam lbf·s',
      fail: (n, result, want) =>
        `Membaca ${n} lbf·s sebagai ${result} N·s menjadikan impuls terlalu kecil. Model menjangkakan ${want} N·s.`,
      pass: (n, want) =>
        n === 0
          ? 'Sifar sama dalam kedua-dua unit. Cuba impuls positif untuk melihat perbezaan.'
          : `Fungsi kini menukar ${n} lbf·s kepada kira-kira ${want} N·s. Unit sepadan.`,
      note: 'Kami menganggarkan faktor sebagai 445 / 100 dan menggunakan gandaan 20 supaya model tidak perlu membundarkan nilai.',
    },
    azure: {
      name: 'Windows Azure',
      topic: 'Hari lompat',
      title: 'Tarikh yang tidak pernah wujud',
      history:
        'Pada 29 Februari 2012, Azure menambah setahun untuk menentukan tarikh luput sijil. Tarikh 29 Februari 2013 tidak wujud. Ralat itu mengganggu perkhidmatan.',
      source: 'Laporan insiden Microsoft',
      label: 'Hari dalam Februari 2012',
      fail: () => `Menyalin hari 29 ke tahun 2013 menghasilkan tarikh tidak sah. Februari itu hanya ada 28 hari.`,
      pass: (n, result) =>
        n === 29
          ? 'Model menggunakan 28 Februari 2013, hari sah terakhir bulan itu.'
          : `Tarikh ${result} Februari wujud dalam kedua-dua tahun. Cuba hari 29.`,
      note: 'Kami memilih hari sah terakhir. Dasar luput lain mungkin memilih 1 Mac.',
    },
    s3: {
      name: 'Amazon S3',
      topic: 'Had kapasiti',
      title: 'Terlalu sedikit pelayan beroperasi',
      history:
        'Semasa penyelenggaraan di Virginia Utara, input yang salah menyebabkan lebih banyak pelayan diputuskan talian daripada rancangan asal. Dua subsistem S3 perlu dimulakan semula lalu perkhidmatan terhenti.',
      source: 'Laporan insiden AWS',
      label: 'Pelayan yang akan diputuskan talian',
      fail: (n, result) =>
        `Jika ${n} daripada 12 pelayan diputuskan talian, baki ialah ${result}. Contoh ini memerlukan sekurang-kurangnya 4 pelayan beroperasi.`,
      pass: (n, result) =>
        `Kumpulan ini mengekalkan ${result} daripada 12 pelayan beroperasi. Cuba putuskan talian lebih daripada 8 pelayan.`,
      skip: (n) =>
        `Prasyarat menyekat permintaan memutuskan talian ${n} pelayan. Pemanggil mesti mengekalkan sekurang-kurangnya 4 daripada 12 pelayan dalam talian.`,
      note: 'Bilangan pelayan hanya contoh. AWS menambah semakan kapasiti minimum selepas insiden itu.',
    },
  },
};
