// The history is sourced in model.js. Keep the examples distinct from the original incidents.
export default {
  title: 'Museum Bug Perangkat Lunak',
  description: 'Pelajari empat kegagalan nyata. Ubah masukan, langgar janji, dan coba perbaiki.',
  intro: 'Empat kegagalan nyata. Bisakah kamu menemukannya dengan kontrak?',
  open: 'Kunjungi museum',
  home: 'Kembali ke Rattlify',
  language: 'Bahasa',
  theme: 'Ganti mode terang dan gelap',
  share: 'Bagikan',
  close: 'Tutup',
  gallery: 'Pilih koleksi',
  exhibit: (n) => `Koleksi ${n}`,
  run: 'Coba sendiri',
  fail: 'Janji dilanggar',
  pass: 'Janji ditepati',
  skip: 'Pemanggilan dikecualikan',
  fix: 'Coba perbaikan',
  undo: 'Batalkan perbaikan',
  reset: 'Atur ulang contoh',
  playground: 'Buka di ruang coba',
  draft: 'Contoh museum',
  next: 'Koleksi berikutnya',
  first: 'Koleksi pertama',
  decrease: 'Kurangi masukan',
  increase: 'Tambah masukan',
  tiny: 'Contoh sederhana ini berjalan di simulator Rattlify. Sistem aslinya memakai perangkat lunak lain.',
  noScript: 'Aktifkan JavaScript untuk mencoba kontrak.',
  badLink: 'Tautan koleksi tidak valid. Tur dimulai di sini.',
  shareTitle: 'Bagikan koleksi ini',
  shareNote: 'Tautan membuka koleksi ini dengan masukan dan kode yang sama. Stempelmu tetap di peramban ini.',
  copy: 'Salin tautan',
  copied: 'Disalin',
  fallback: 'Pilih tautan dan salin secara manual.',
  ticket: 'Tiket museum',
  stamps: (n, total) => `${n} dari ${total} stempel`,
  earned: 'Stempel diperoleh',
  unearned: 'Belum diperoleh',
  hint: 'Langgar janji lalu perbaiki dengan masukan yang sama untuk mendapat stempel.',
  complete: 'Tur selesai!',
  finale: 'Kamu menemukan keempat bug. Tiap stempel menandai satu kasus yang kamu uji dan perbaiki.',
  print: 'Cetak tiket',
  revisit: 'Kembali ke koleksi',
  cases: {
    ariane: {
      name: 'Ariane 5',
      topic: 'Luapan bilangan bulat',
      title: 'Satu angka terlalu besar',
      history:
        'Pada penerbangan pertama Ariane 5, sebuah nilai melampaui rentang bilangan bulat bertanda 16 bit. Kesalahan konversi yang sama mematikan kedua sistem acuan inersial.',
      source: 'Penyelidikan penerbangan 501 (PDF)',
      label: 'Nilai tambahan di atas 32.700',
      fail: (n, result) =>
        `32.700 + ${n} = ${Number(result).toLocaleString('id')}. Bilangan bulat bertanda 16 bit terbesar adalah 32.767. Coba 67.`,
      skip: (n) =>
        `Prasyarat baru menolak ${(32700 + n).toLocaleString('id')} sebelum konversi. Pemanggil masih memerlukan cara cadangan atau tipe yang lebih lebar.`,
      pass: (n, result) =>
        `Hasilnya ${Number(result).toLocaleString('id')}. Nilai ini muat. Gunakan nilai di atas 67 untuk melewati batas.`,
      note: 'Kami menghitung nilai dengan u64 dan hanya memodelkan batas atas konversi.',
    },
    mars: {
      name: 'Wahana Mars Climate Orbiter',
      topic: 'Satuan tidak cocok',
      title: 'Konversi yang terlewat',
      history:
        'Perangkat lunak di darat mengirim impuls pendorong dalam pon-gaya detik. Sistem navigasi mengharapkan newton detik sehingga memperkirakan efek sekitar 4,45 kali lebih kecil. NASA kehilangan wahana pengorbit.',
      source: 'Laporan kecelakaan NASA (PDF)',
      label: 'Impuls dalam lbf·s',
      fail: (n, result, want) =>
        `Membaca ${n} lbf·s sebagai ${result} N·s membuat impuls terlalu kecil. Model mengharapkan ${want} N·s.`,
      pass: (n, want) =>
        n === 0
          ? 'Nol terlihat sama dalam kedua satuan. Coba impuls positif untuk melihat perbedaannya.'
          : `Fungsi kini mengubah ${n} lbf·s menjadi sekitar ${want} N·s. Satuannya cocok.`,
      note: 'Kami mendekati faktor dengan 445 / 100 dan memakai kelipatan 20 agar model tidak perlu membulatkan hasil.',
    },
    azure: {
      name: 'Windows Azure',
      topic: 'Hari kabisat',
      title: 'Tanggal yang tidak pernah ada',
      history:
        'Pada 29 Februari 2012, Azure menambahkan satu tahun untuk menetapkan tanggal kedaluwarsa sertifikat. Tanggal 29 Februari 2013 tidak ada. Kesalahan ini mengganggu layanan.',
      source: 'Laporan insiden Microsoft',
      label: 'Tanggal di bulan Februari 2012',
      fail: () =>
        `Menyalin tanggal 29 ke tahun 2013 menghasilkan tanggal tidak valid. Februari tahun itu hanya punya 28 hari.`,
      pass: (n, result) =>
        n === 29
          ? 'Model memakai 28 Februari 2013, hari terakhir yang valid pada bulan itu.'
          : `Tanggal ${result} Februari ada pada kedua tahun. Coba tanggal 29.`,
      note: 'Kami memilih hari terakhir yang valid. Kebijakan kedaluwarsa lain mungkin memilih 1 Maret.',
    },
    s3: {
      name: 'Amazon S3',
      topic: 'Batas kapasitas',
      title: 'Terlalu sedikit server aktif',
      history:
        'Saat pemeliharaan di Virginia Utara, masukan yang salah menonaktifkan lebih banyak server dari rencana. Dua subsistem S3 harus dimulai ulang sehingga layanan terputus.',
      source: 'Laporan insiden AWS',
      label: 'Server yang akan dinonaktifkan',
      fail: (n, result) =>
        `Menonaktifkan ${n} dari 12 server menyisakan ${result}. Contoh ini butuh setidaknya 4 server aktif.`,
      pass: (n, result) =>
        `Kelompok server mempertahankan ${result} dari 12 server tetap aktif. Coba nonaktifkan lebih dari 8.`,
      skip: (n) =>
        `Prasyarat memblokir permintaan menonaktifkan ${n} server. Pemanggil harus menyisakan setidaknya 4 dari 12 server tetap aktif.`,
      note: 'Jumlah server hanya untuk ilustrasi. AWS menambahkan pemeriksaan kapasitas minimum setelah insiden itu.',
    },
  },
};
