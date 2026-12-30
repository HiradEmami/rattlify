// Teks kursus: bingkai pelajaran, ikhtisar, dan pesan saat kamu mengeklik.
// Pelajarannya sendiri ada di ../lessons/id/, satu berkas untuk masing-masing.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Belajar Rattle',
  description:
    'Kursus gratis Rattle, bahasa pemrograman yang gagal dibangun sebelum semua janjimu terbukti. Untuk pemula, lengkap dengan latihan dan kuis.',
  language: 'Bahasa',

  bar: {
    skip: 'Lompat ke pelajaran',
    menu: 'Pelajaran',
    brand: 'Belajar Rattle',
    brandSpoken: 'Belajar Rattle: Ikhtisar',
    overview: 'Ikhtisar',
    lessons: (n) => plural('id', n, { other: `${n} pelajaran` }),
  },

  home: {
    compiler: {
      title: 'Cara kami memeriksa kodenya',
      scope:
        'Kami memeriksa contoh buatan kursus ini dengan kompiler Rattle, kompiler Rust, atau AnTT. Sebagian memang sengaja dibuat gagal. Kami membandingkan kutipan dokumentasi sebagai teks saja.',
      report: 'Baca laporannya',
      download: 'Unduh kompilernya',
      source: 'Rattlify membangunnya dari kode sumber Anthropic tanpa diubah.',
    },
    title: 'Uji coba memeriksa satu masukan. Bukti mencakup semuanya.',
    rattle:
      'Rattle adalah bahasa pemrograman baru dari Anthropic. Kamu menuliskan apa yang dijanjikan kodemu, dan program hanya dibangun setelah semua janji itu terbukti.',
    course: (lessons, exercises) =>
      `Kursus gratis ini dimulai dari nol dan berakhir dengan program terverifikasi buatanmu sendiri. ${lessons} pelajaran singkat, ${exercises} latihan, dan tanpa video. Butuh sekitar 3 jam untuk membacanya.`,
    bridge: (lessons) =>
      `Jembatan ini punya ${lessons} papan, satu untuk tiap pelajaran. Setiap target yang kamu tutup memasang papan berikutnya.`,

    square: {
      label: 'Coba sendiri: uji coba melawan bukti',
      ask: 'Apakah <code>max</code> ini benar? Setiap titik dalam kotak adalah satu masukan, untuk semua 65.536 pasangan angka dari 0 sampai 255.',
      pick: 'Pilih kode yang mau diperiksa',
      runSome: 'Jalankan 50 uji acak',
      runAll: 'Periksa semua masukan',
      start: 'Mulai dengan uji acak. Apakah bug-nya ketemu?',
      x: 'x dari 0 sampai 255',
      y: 'y dari 0 sampai 255',
      why: 'Perambanmu bisa mencoba semua pasangan karena dua angka kecil hanya punya 65.536 pasangan. Dua angka 64-bit punya lebih banyak pasangan daripada yang bisa dicoba komputer mana pun. Itulah mengapa Rattle memakai bukti.',
    },

    learn: {
      title: 'Yang akan kamu pelajari',
      points: [
        'Membaca kontrak dengan lantang dan menemukan hal yang lupa dijanjikan',
        'Menulis kode aman dalam mode Rust milik Rattle, tanpa bukti sama sekali',
        'Menjelaskan apa yang harus dilakukan kode dengan definisi singkat di AnTT',
        'Membuktikannya, lalu biarkan komputer mengerjakan bagian yang membosankan',
        'Menemukan satu fakta yang membuat perulangan bisa dibuktikan',
        'Menilai apa yang tetap tidak bisa dijanjikan oleh program “terverifikasi”',
      ],
    },
    need: {
      title: 'Yang kamu butuhkan',
      paragraphs: [
        'Kamu sebaiknya pernah menulis sedikit kode sebelumnya, dalam bahasa apa pun. Kamu tidak perlu tahu Rust atau matematika tingkat lanjut. Kamu bisa mempelajari semuanya di sini hanya dengan membaca. Untuk menjalankan Rattle sendiri, kamu butuh komputer Linux dan sedikit kesabaran; <a href="#what-you-need">bagian 2</a> memuat detailnya.',
        'Rattle adalah pratinjau riset. Pembuatnya menyatakan bahwa bahasa ini tidak dipelihara dan belum boleh dipakai untuk produk nyata. Namun, gagasan-gagasannya akan bertahan jauh lebih lama.',
      ],
    },

    content: {
      title: 'Isi kursus',
      allClosed: 'Kamu sudah menutup semua target. Tidak ada lagi yang tersisa untuk dibuktikan di sini.',
      size: (lessons, minutes) => `${plural('id', lessons, { other: `${lessons} pelajaran` })}, ${minutes} mnt`,
      minutes: (n) => `${n} mnt`,
      again: 'Mulai ulang dan buka kembali semua target',
    },

    about: {
      title: 'Tentang kursus ini',
      text: 'Ini adalah kursus tidak resmi berdasarkan <a href="repo:">repositori publik Anthropic</a> per 17 Desember 2026. Kami membandingkan kutipan dengan berkas aslinya. Elipsis menandai baris yang kami hilangkan. Untuk contoh buatan kami sendiri, kami memakai kompiler Rattle yang dibangun dari sumber tersebut, kompiler Rust, atau AnTT. Setiap label memberi tahu apa yang terjadi. <a href="#how-to-use">Selengkapnya tentang itu</a>',
      startPage: 'Ke halaman awal',
    },
  },

  sections: {
    start: {
      title: 'Mulai di sini',
      about: 'Apa itu Rattle, satu kontrak yang bisa kamu baca hari ini, dan apa arti sebenarnya kata “terverifikasi”.',
      lessons: {
        'what-is-rattle': 'Apa itu Rattle',
        'first-contract': 'Baca kontrak pertamamu',
        'honest-limits': 'Yang bukan arti “terverifikasi”',
        'how-to-use': 'Cara mengikuti kursus ini',
      },
    },
    setup: {
      title: 'Siapkan komputermu',
      about:
        'Yang kamu butuhkan, cara membangun kompiler, dan perintah harian. Lewati bagian ini jika kamu hanya ingin membaca.',
      lessons: {
        'what-you-need': 'Yang kamu butuhkan',
        'build-compiler': 'Membangun kompiler',
        'first-run': 'Jalankan program terverifikasi pertamamu',
        'new-project': 'Buat proyekmu sendiri',
        'daily-commands': 'Perintah yang akan kamu pakai tiap hari',
      },
    },
    rust: {
      title: 'Mulai dengan Rust biasa',
      about:
        'Dasar Rust yang kamu perlukan, kepemilikan dengan bahasa sederhana, dan dialek yang memberi keamanan memori tanpa bukti.',
      lessons: {
        'rust-basics': 'Dasar Rust yang kamu perlukan',
        ownership: 'Kepemilikan dan peminjaman',
        'rust-dialect': 'Keamanan memori tanpa bukti',
        'bank-program': 'Baca satu program utuh',
        'rust-practice': 'Latihan: jangan sampai panic',
      },
    },
    contracts: {
      title: 'Kontrak',
      about:
        'Cara menyatakan apa yang dibutuhkan fungsi, apa yang dikembalikannya, dan apakah ia bisa macet atau macet selamanya.',
      lessons: {
        ensures: 'Yang dijanjikan fungsi: ensures',
        requires: 'Yang dibutuhkan fungsi: requires',
        'old-new-now': 'Sebelum dan sesudah: now, old, dan new',
        marks: 'Panic dan perulangan tanpa akhir',
        'more-clauses': 'Jenis klausa lainnya',
        'weak-contracts': 'Kontrak lemah',
      },
    },
    specs: {
      title: 'Menulis spesifikasi di AnTT',
      about: 'Bagian kecil AnTT yang dibutuhkan kontrak: fungsi, daftar, rekursi, dan pernyataan logika.',
      lessons: {
        'antt-basics': 'AnTT dari nol',
        'values-in-clauses': 'Tampilan nilai Rattle dalam kontrak',
        'first-spec': 'Tulis berkas spesifikasi pertamamu',
        'lists-recursion': 'Spesifikasi tentang daftar',
        propositions: 'Menyatakan hal yang benar',
      },
    },
    proofs: {
      title: 'Bukti pertamamu',
      about: 'Cara kerja target, fakta, dan jawaban, serta membiarkan taktik mengerjakan bagian yang membosankan.',
      lessons: {
        'goals-and-answers': 'Target, fakta, dan jawaban',
        'default-tactic': 'Biarkan komputer mengerjakannya',
        'which-tactic': 'Kapan memakai taktik mana',
        holes: 'Bekerja bersama kompiler: lubang',
        'prove-macro': 'Nyatakan fakta sekali: prove!',
        'prove-min': 'Latihan: verifikasi min',
      },
    },
    arithmetic: {
      title: 'Aritmetika tanpa kejutan',
      about: 'Mengapa setiap tanda tambah mengajukan pertanyaan, dan tiga cara baik untuk menjawabnya.',
      lessons: {
        'every-plus': 'Setiap tanda tambah adalah pertanyaan',
        'three-answers': 'Tiga cara menjawab',
        'average-practice': 'Latihan: rata-rata yang benar',
      },
    },
    loops: {
      title: 'Perulangan',
      about:
        'Satu-satunya tempat Rattle butuh ide darimu: apa yang tetap benar saat perulangan berjalan, dan mengapa ia berakhir.',
      lessons: {
        'why-invariants': 'Mengapa perulangan butuh bantuanmu',
        'count-loop': 'Perulangan for, langkah demi langkah',
        'while-measure': 'Perulangan while dan ukuran',
        induction: 'Lema dengan induksi',
        'loop-practice': 'Latihan: temukan invarian',
      },
    },
    ownership: {
      title: 'Kepemilikan lebih dalam',
      about:
        'Rattle lebih ketat daripada Rust untuk nilai yang keluar dari lingkup. Ini alasannya dan cara menanganinya.',
      lessons: {
        'linear-types': 'Linear, Drop, dan Copy',
        consuming: 'Habiskan sebuah nilai',
        'mut-contracts': 'Kontrak untuk hal yang berubah',
      },
    },
    types: {
      title: 'Tipe yang menepati janji',
      about: 'Pasang aturan pada sebuah tipe sekali saja, lalu biarkan setiap metode mengandalkannya.',
      lessons: {
        'invariants-models': 'Invarian dan model',
        'ghost-traits': 'Trait dengan spesifikasi',
        'generics-closures': 'Generik dan closure',
      },
    },
    advanced: {
      title: 'Tur bagian lanjutan',
      about: 'Berkas, thread, async, desimal, dan pointer mentah. Untuk sekarang, kamu cukup mengenalinya saja.',
      lessons: {
        'io-contracts': 'Janji tentang masukan dan keluaran',
        'threads-locks': 'Thread dan kunci',
        'async-cancel': 'Async dan pembatalan',
        'floats-simd': 'Desimal dan vektor cepat',
        'unsafe-code': 'Pointer mentah dan bukti manual',
      },
    },
    trouble: {
      title: 'Saat tidak berhasil',
      about: 'Cara membaca pesan galat, dan rutinitas tenang untuk target yang tak kunjung tertutup.',
      lessons: {
        'read-errors': 'Membaca pesan galat',
        'open-goals': 'Rutinitas untuk target terbuka',
        'error-table': 'Masalah umum dan solusinya',
      },
    },
    trust: {
      title: 'Arti sebenarnya “terverifikasi”',
      about: 'Hal yang tetap harus kamu percaya, dan bagaimana bukti yang benar bisa menipumu.',
      lessons: {
        'trusted-base': 'Hal yang tetap harus kamu percaya',
        misleading: 'Kontrak yang menyesatkan',
        'axioms-and-ffi': 'Aksioma dan kode asing',
      },
    },
    project: {
      title: 'Proyek akhir: sift',
      about: 'Bangun satu crate terverifikasi utuh dari ide hingga bukti terakhir, lalu lihat dua proyek besar nyata.',
      lessons: {
        'capstone-brief': 'Ringkasan tugas dan rencana',
        'capstone-code': 'Kontrak, spesifikasi, dan kode',
        'capstone-invariants': 'Invarian-invariannya',
        'capstone-proof': 'Bukti, dan cara merusaknya',
        'case-studies': 'Dua program nyata',
      },
    },
    finish: {
      title: 'Selesai',
      about: 'Uji dirimu sendiri, dan simpan ringkasan serta glosarium untuk nanti.',
      lessons: {
        'final-quiz': 'Kuis akhir',
        'cheat-sheet': 'Ringkasan',
        glossary: 'Glosarium',
        'next-steps': 'Ke mana selanjutnya',
      },
    },
  },

  lesson: {
    section: (n, title) => `Bagian ${n}: ${title}`,
    goal: (goal) => `<b>Target:</b> ${goal}`,
    notTranslated: 'Belum ada yang menerjemahkan pelajaran ini, jadi tampil dalam bahasa Inggris.',
    table: 'Tabel',
    hint: 'Tampilkan petunjuk',
    solution: 'Tampilkan solusi',
    quiz: 'Uji pemahamanmu',
    finalQuiz: 'Daftar pertanyaan',
    check: 'Cek jawaban',
    answer: 'Jawaban',
    done: 'Tandai target ini selesai',
    cite: 'Salin sitasi',
    credit: 'Sertakan kredit saat menyalin bagian yang panjang',
    links: 'Pelajaran sebelumnya dan berikutnya',
    previous: 'Sebelumnya',
    next: 'Berikutnya',
    backTo: 'Kembali ke',
    overview: 'Ikhtisar kursus',
  },

  code: {
    terminal: 'Terminal',
    output: 'Keluaran',
    error: 'Pesan galat',
    goal: 'Target terbuka',
    signs: 'Simbol',
    fromRepository: 'Dari repositori',
    notCompiled: { line: 'Contoh kursus, tidak dikompilasi', more: 'Ditulis untuk kursus ini. Belum dikompilasi.' },
    runsAsRust: {
      line: 'Dijalankan sebagai Rust untuk kursus ini',
      more: 'Dikompilasi dan dijalankan sebagai Rust biasa, bukan dengan kompiler Rattle.',
    },
    rustRefuses: { line: 'Rust menolak kode ini' },
    checkedByRattle: {
      line: 'Diperiksa dengan kompiler Rattle',
      more: 'Ditulis untuk kursus ini. Kompiler Rattle membangunnya beserta semua buktinya.',
    },
    checkedByRattleInContext: {
      line: 'Diperiksa dengan kompiler Rattle, dalam konteks',
      more: 'Ditulis untuk kursus ini. Kompiler Rattle membangunnya beserta buktinya di dalam crate kecil yang melengkapi bagian yang dipersingkat.',
    },
    rattleRefuses: {
      line: 'Rattle menolak kode ini',
      more: 'Ditulis untuk kursus ini. Kompiler Rattle menolaknya, tepat karena alasan yang dijelaskan di pelajaran.',
    },
    checkedByAntt: { line: 'Diperiksa dengan AnTT', more: 'Ditulis untuk kursus ini. AnTT menerimanya.' },
    checkedByAnttInContext: {
      line: 'Diperiksa dengan AnTT, dalam konteks',
      more: 'Ditulis untuk kursus ini. AnTT menerimanya, lengkap dengan impor yang dibutuhkan.',
    },
    builtByBazel: {
      line: 'Dibangun dengan Bazel dan kompiler Rattle',
      more: 'Ditulis untuk kursus ini. Bazel membangun proyek yang memuat berkas ini, menggunakan kompiler Rattle.',
    },
  },

  script: {
    pageTitle: (lesson) => `${lesson} | Belajar Rattle`,

    dark: 'Mode gelap',
    light: 'Mode terang',
    plain: 'Desain polos',
    canyon: 'Desain ngarai',

    progress: (closed, all) => `${closed} dari ${all}<span> target ditutup</span>`,
    goalClosed: 'Target ditutup:',
    closeGoal: 'Tutup target ini dan lanjut',
    closeLastGoal: 'Tutup target ini',
    reopenGoal: 'Buka ulang target ini',
    reopenAll: 'Buka ulang semua target? Progresmu di kursus ini akan dihapus.',

    start: 'Mulai pelajaran pertama',
    goOn: (lesson) => `Lanjut: ${lesson}`,
    openCheatSheet: 'Buka ringkasan',

    copy: 'Salin',
    copied: 'Disalin',
    copyYourself: 'Pilih teks untuk menyalinnya',

    quiz: {
      choose: 'Pilih jawaban dulu.',
      right: 'Benar.',
      wrong: 'Belum tepat. Coba yang lain.',
      soFar: (right, left) => `${right} benar pada percobaan pertama. Pertanyaan tersisa: ${left}.`,
      good: (right, all) => `${right} dari ${all} benar pada percobaan pertama. Kamu sudah menguasainya dengan baik.`,
      again: (right, all) =>
        `${right} dari ${all} benar pada percobaan pertama. Kembali ke pelajaran di balik soal yang terlewat, lalu coba lagi.`,
    },
    sign: { ask: '?', yes: 'Ya', no: 'Tidak' },

    square: {
      picture: (status) => `Peta semua masukan max. ${status}`,
      untried: 'Belum ada masukan yang dicoba.',
      newCode: 'Kode baru. Belum ada yang dicoba.',
      checking: 'Memeriksa…',
      somePassed: (tried, percent) =>
        `${tried.toLocaleString('id')} masukan dicoba, dan semuanya lolos. Itu ${percent}% dari kotak. Apakah kodenya benar?`,
      someFailed: (wrong, tried, x, y, result) =>
        `${wrong.toLocaleString('id')} dari ${tried.toLocaleString('id')} masukan memberi jawaban salah. Misalnya, max(${x}, ${y}) menghasilkan ${result}.`,
      allPassed: 'Janji berlaku untuk semua 65.536 masukan.',
      oneFailed: (x, y, result) => `Janji gagal untuk 1 dari 65.536 masukan: max(${x}, ${y}) menghasilkan ${result}.`,
      manyFailed: (wrong, x, y, result) =>
        `Janji gagal untuk ${wrong.toLocaleString('id')} masukan. Misalnya, max(${x}, ${y}) menghasilkan ${result}.`,
    },
  },
};
