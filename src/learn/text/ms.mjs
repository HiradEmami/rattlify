// Teks kursus Rattle dalam bahasa Melayu: kerangka pelajaran, ringkasan dan interaksi halaman.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Belajar Rattle',
  description:
    'Kursus percuma bahasa pengaturcaraan Rattle, yang binaan programnya gagal sehingga janji anda dibuktikan. Untuk pemula, lengkap dengan latihan dan kuiz.',
  language: 'Bahasa',

  bar: {
    skip: 'Langkau ke pelajaran',
    menu: 'Pelajaran',
    brand: 'Belajar Rattle',
    brandSpoken: 'Belajar Rattle: Ringkasan',
    overview: 'Ringkasan',
    lessons: (n) => plural('ms', n, { other: `${n} pelajaran` }),
  },

  home: {
    compiler: {
      title: 'Cara kami menyemak kod',
      scope:
        'Kami menyemak contoh kursus ini sendiri dengan pengkompil Rattle, pengkompil Rust atau AnTT. Sebahagiannya memang dimaksudkan untuk gagal. Petikan dokumentasi hanya dibandingkan sebagai teks.',
      report: 'Baca laporan',
      download: 'Muat turun pengkompil',
      source: 'Rattlify membinanya daripada sumber Anthropic tanpa perubahan.',
    },
    title: 'Ujian menyemak satu input. Bukti merangkumi semuanya.',
    rattle:
      'Rattle ialah bahasa pengaturcaraan baharu daripada Anthropic. Anda menulis apa yang dijanjikan oleh kod anda, dan program hanya dibina setelah janji itu dibuktikan.',
    course: (lessons, exercises) =>
      `Kursus percuma ini bermula dari sifar dan berakhir dengan program anda sendiri yang disahkan. ${lessons} pelajaran ringkas, ${exercises} latihan, tanpa video. Ia mengambil masa kira-kira 3 jam untuk dibaca.`,
    bridge: (lessons) =>
      `Jambatan ini mempunyai ${lessons} papan, satu bagi setiap pelajaran. Setiap matlamat yang anda tutup memasang papan seterusnya.`,

    square: {
      label: 'Cubalah: ujian lawan bukti',
      ask: 'Adakah <code>max</code> ini betul? Setiap titik dalam segi empat ini ialah satu input, bagi semua 65,536 pasangan nombor dari 0 hingga 255.',
      pick: 'Pilih kod untuk disemak',
      runSome: 'Jalankan 50 ujian rawak',
      runAll: 'Semak setiap input',
      start: 'Mulakan dengan ujian rawak. Adakah ia menemui pepijat itu?',
      x: 'x dari 0 hingga 255',
      y: 'y dari 0 hingga 255',
      why: 'Pelayar anda boleh mencuba semua pasangan kerana dua nombor kecil hanya mempunyai 65,536 pasangan. Dua nombor 64-bit mempunyai lebih banyak pasangan daripada yang mampu dicuba oleh mana-mana komputer. Sebab itulah Rattle menggunakan bukti.',
    },

    learn: {
      title: 'Apa yang akan anda pelajari',
      points: [
        'Membaca kontrak dengan lantang dan mengesan apa yang ia lupa janjikan',
        'Menulis kod selamat dalam mod Rust milik Rattle, tanpa sebarang bukti',
        'Menerangkan apa yang patut kod lakukan dengan takrif ringkas dalam AnTT',
        'Membuktikannya, dan biarkan komputer melakukan bahagian yang membosankan',
        'Mencari satu fakta yang menjadikan gelung boleh dibuktikan',
        'Menilai apa yang masih tidak dapat dijanjikan oleh program yang “disahkan”',
      ],
    },
    need: {
      title: 'Apa yang anda perlukan',
      paragraphs: [
        'Anda patut pernah menulis sedikit kod sebelum ini, dalam apa-apa bahasa. Anda tidak perlu tahu Rust atau matematik lanjutan. Anda boleh mempelajari segala-galanya di sini dengan membaca. Untuk menjalankan Rattle sendiri, anda perlukan komputer Linux dan sedikit kesabaran; <a href="#what-you-need">bahagian 2</a> ada butirannya.',
        'Rattle ialah pratonton penyelidikan. Penciptanya menyatakan ia tidak diselenggara dan belum patut digunakan untuk produk sebenar. Namun ideanya akan kekal lebih lama.',
      ],
    },

    content: {
      title: 'Kandungan kursus',
      allClosed: 'Anda telah menutup semua matlamat. Tiada lagi yang perlu dibuktikan di sini.',
      size: (lessons, minutes) => `${plural('ms', lessons, { other: `${lessons} pelajaran` })}, ${minutes} min`,
      minutes: (n) => `${n} min`,
      again: 'Mula semula dan buka kembali semua matlamat',
    },

    about: {
      title: 'Tentang kursus ini',
      text: 'Ini ialah kursus tidak rasmi berdasarkan <a href="repo:">repositori awam Anthropic</a> setakat 17 Disember 2026. Kami membandingkan petikan dengan fail asal. Tanda elipsis menandakan baris yang ditinggalkan. Bagi contoh kami sendiri, kami menggunakan pengkompil Rattle yang dibina daripada sumber tersebut, pengkompil Rust atau AnTT. Setiap label memberitahu apa yang berlaku. <a href="#how-to-use">Lanjut tentang itu</a>',
      startPage: 'Pergi ke halaman mula',
    },
  },

  sections: {
    start: {
      title: 'Mula di sini',
      about:
        'Apa itu Rattle, satu kontrak yang boleh anda baca hari ini, dan apa yang sebenarnya diliputi oleh perkataan “disahkan”.',
      lessons: {
        'what-is-rattle': 'Apa itu Rattle',
        'first-contract': 'Baca kontrak pertama anda',
        'honest-limits': 'Apa yang tidak dimaksudkan “disahkan”',
        'how-to-use': 'Cara mengikuti kursus ini',
      },
    },
    setup: {
      title: 'Sediakan komputer anda',
      about:
        'Apa yang anda perlukan, cara membina pengkompil, dan perintah yang akan anda guna setiap hari. Langkau jika anda hanya mahu membaca.',
      lessons: {
        'what-you-need': 'Apa yang anda perlukan',
        'build-compiler': 'Bina pengkompil',
        'first-run': 'Jalankan program disahkan pertama anda',
        'new-project': 'Buat projek anda sendiri',
        'daily-commands': 'Perintah yang anda guna setiap hari',
      },
    },
    rust: {
      title: 'Mulakan dengan Rust biasa',
      about:
        'Rust yang anda perlukan, pemilikan dalam bahasa mudah, dan dialek yang memberi keselamatan memori tanpa bukti.',
      lessons: {
        'rust-basics': 'Rust yang anda perlukan',
        ownership: 'Pemilikan dan peminjaman',
        'rust-dialect': 'Keselamatan memori tanpa bukti',
        'bank-program': 'Baca satu program penuh',
        'rust-practice': 'Latihan: jangan panik',
      },
    },
    contracts: {
      title: 'Kontrak',
      about:
        'Cara menyatakan apa yang fungsi perlukan, apa yang ia pulangkan, dan sama ada ia boleh ranap atau tergantung.',
      lessons: {
        ensures: 'Apa yang fungsi janjikan: ensures',
        requires: 'Apa yang fungsi perlukan: requires',
        'old-new-now': 'Sebelum dan selepas: now, old dan new',
        marks: 'Panik dan gelung tanpa henti',
        'more-clauses': 'Lebih banyak jenis klausa',
        'weak-contracts': 'Kontrak lemah',
      },
    },
    specs: {
      title: 'Menulis spesifikasi dalam AnTT',
      about: 'Bahagian kecil AnTT yang diperlukan kontrak: fungsi, senarai, rekursi dan pernyataan logik.',
      lessons: {
        'antt-basics': 'AnTT dari sifar',
        'values-in-clauses': 'Rupa nilai Rattle dalam kontrak',
        'first-spec': 'Tulis fail spesifikasi pertama anda',
        'lists-recursion': 'Spesifikasi tentang senarai',
        propositions: 'Menyatakan perkara yang benar',
      },
    },
    proofs: {
      title: 'Bukti pertama anda',
      about:
        'Cara matlamat, fakta dan jawapan berfungsi, serta cara membiarkan taktik melakukan bahagian yang membosankan.',
      lessons: {
        'goals-and-answers': 'Matlamat, fakta dan jawapan',
        'default-tactic': 'Biarkan komputer melakukannya',
        'which-tactic': 'Taktik mana pada bila-bila masa',
        holes: 'Bekerjasama dengan pengkompil: lubang',
        'prove-macro': 'Nyatakan fakta sekali: prove!',
        'prove-min': 'Latihan: sahkan min',
      },
    },
    arithmetic: {
      title: 'Aritmetik tanpa kejutan',
      about: 'Mengapa setiap tanda tambah menanya soalan kepada anda, dan tiga cara baik untuk menjawabnya.',
      lessons: {
        'every-plus': 'Setiap tambah ialah satu soalan',
        'three-answers': 'Tiga cara untuk menjawab',
        'average-practice': 'Latihan: purata yang betul',
      },
    },
    loops: {
      title: 'Gelung',
      about:
        'Satu-satunya tempat Rattle memerlukan idea daripada anda: apa yang kekal benar semasa gelung berjalan, dan mengapa ia tamat.',
      lessons: {
        'why-invariants': 'Mengapa gelung perlukan bantuan anda',
        'count-loop': 'Gelung for, langkah demi langkah',
        'while-measure': 'Gelung while dan ukuran',
        induction: 'Lema melalui aruhan',
        'loop-practice': 'Latihan: cari invarian',
      },
    },
    ownership: {
      title: 'Pemilikan secara mendalam',
      about:
        'Rattle lebih ketat daripada Rust tentang nilai yang keluar dari skop. Ini sebabnya, dan cara mengendalikannya.',
      lessons: {
        'linear-types': 'Linear, Drop dan Copy',
        consuming: 'Habiskan penggunaan nilai',
        'mut-contracts': 'Kontrak untuk perkara yang berubah',
      },
    },
    types: {
      title: 'Jenis yang menepati janji',
      about: 'Letakkan peraturan pada sesuatu jenis sekali sahaja, dan biarkan setiap kaedah bergantung padanya.',
      lessons: {
        'invariants-models': 'Invarian dan model',
        'ghost-traits': 'Trait dengan spesifikasi',
        'generics-closures': 'Generik dan closure',
      },
    },
    advanced: {
      title: 'Tinjauan bahagian lanjutan',
      about: 'Fail, bebenang, async, perpuluhan dan penunjuk mentah. Buat masa ini anda hanya perlu mengenalinya.',
      lessons: {
        'io-contracts': 'Janji tentang input dan output',
        'threads-locks': 'Bebenang dan kunci',
        'async-cancel': 'Async dan pembatalan',
        'floats-simd': 'Perpuluhan dan vektor pantas',
        'unsafe-code': 'Penunjuk mentah dan bukti manual',
      },
    },
    trouble: {
      title: 'Apabila ia tidak menjadi',
      about: 'Cara membaca ralat, dan rutin tenang untuk matlamat yang enggan ditutup.',
      lessons: {
        'read-errors': 'Baca mesej ralat',
        'open-goals': 'Rutin untuk matlamat terbuka',
        'error-table': 'Masalah lazim dan penyelesaiannya',
      },
    },
    trust: {
      title: 'Maksud sebenar “disahkan”',
      about: 'Apa yang masih perlu anda percayai, dan bagaimana bukti yang benar boleh memperdayakan anda.',
      lessons: {
        'trusted-base': 'Apa yang masih perlu anda percayai',
        misleading: 'Kontrak yang mengelirukan',
        'axioms-and-ffi': 'Aksiom dan kod asing',
      },
    },
    project: {
      title: 'Projek akhir: sift',
      about:
        'Bina satu crate lengkap yang disahkan daripada idea hingga bukti terakhirnya, kemudian lihat dua program sebenar yang besar.',
      lessons: {
        'capstone-brief': 'Ringkasan dan rancangan',
        'capstone-code': 'Kontrak, spesifikasi dan kod',
        'capstone-invariants': 'Invarian',
        'capstone-proof': 'Bukti, dan cara merosakkannya',
        'case-studies': 'Dua program sebenar',
      },
    },
    finish: {
      title: 'Tamat',
      about: 'Uji diri anda, dan simpan nota ringkas serta glosari untuk kemudian.',
      lessons: {
        'final-quiz': 'Kuiz akhir',
        'cheat-sheet': 'Nota ringkas',
        glossary: 'Glosari',
        'next-steps': 'Ke mana selepas ini',
      },
    },
  },

  lesson: {
    section: (n, title) => `Bahagian ${n}: ${title}`,
    goal: (goal) => `<b>Matlamat:</b> ${goal}`,
    notTranslated: 'Belum ada sesiapa menterjemah pelajaran ini, jadi ia dipaparkan dalam bahasa Inggeris.',
    table: 'Jadual',
    hint: 'Tunjuk petunjuk',
    solution: 'Tunjuk penyelesaian',
    quiz: 'Semak diri anda',
    finalQuiz: 'Soalan-soalan',
    check: 'Semak jawapan',
    answer: 'Jawapan',
    done: 'Tandakan matlamat ini sebagai ditutup',
    cite: 'Salin petikan',
    credit: 'Sertakan kredit apabila menyalin petikan panjang',
    links: 'Pelajaran sebelumnya dan seterusnya',
    previous: 'Sebelumnya',
    next: 'Seterusnya',
    backTo: 'Kembali ke',
    overview: 'Ringkasan kursus',
  },

  code: {
    terminal: 'Terminal',
    output: 'Output',
    error: 'Mesej ralat',
    goal: 'Matlamat terbuka',
    signs: 'Tanda',
    fromRepository: 'Daripada repositori',
    notCompiled: { line: 'Contoh kursus, tidak dikompil', more: 'Ditulis untuk kursus ini. Ia tidak dikompil.' },
    runsAsRust: {
      line: 'Dijalankan sebagai Rust untuk kursus ini',
      more: 'Dikompil dan dijalankan sebagai Rust biasa, bukan dengan pengkompil Rattle.',
    },
    rustRefuses: { line: 'Rust menolak kod ini' },
    checkedByRattle: {
      line: 'Disemak dengan pengkompil Rattle',
      more: 'Ditulis untuk kursus ini. Pengkompil Rattle membinanya bersama bukti-buktinya.',
    },
    checkedByRattleInContext: {
      line: 'Disemak dengan pengkompil Rattle, dalam konteks',
      more: 'Ditulis untuk kursus ini. Pengkompil Rattle membinanya bersama bukti-buktinya, di dalam sebuah crate kecil yang melengkapkan bahagian yang ditinggalkan.',
    },
    rattleRefuses: {
      line: 'Rattle menolak kod ini',
      more: 'Ditulis untuk kursus ini. Pengkompil Rattle menolaknya atas sebab yang dinyatakan dalam pelajaran.',
    },
    checkedByAntt: { line: 'Disemak dengan AnTT', more: 'Ditulis untuk kursus ini. AnTT menerimanya.' },
    checkedByAnttInContext: {
      line: 'Disemak dengan AnTT, dalam konteks',
      more: 'Ditulis untuk kursus ini. AnTT menerimanya dengan import yang diperlukan.',
    },
    builtByBazel: {
      line: 'Dibina dengan Bazel dan pengkompil Rattle',
      more: 'Ditulis untuk kursus ini. Bazel membina projek yang mengandungi fail ini dengan pengkompil Rattle.',
    },
  },

  script: {
    pageTitle: (lesson) => `${lesson} | Belajar Rattle`,

    dark: 'Mod gelap',
    light: 'Mod cerah',
    plain: 'Reka bentuk ringkas',
    canyon: 'Reka bentuk ngarai',

    progress: (closed, all) => `${closed} daripada ${all}<span> matlamat ditutup</span>`,
    goalClosed: 'Matlamat ditutup:',
    closeGoal: 'Tutup matlamat ini dan teruskan',
    closeLastGoal: 'Tutup matlamat ini',
    reopenGoal: 'Buka semula matlamat ini',
    reopenAll: 'Buka semula semua matlamat? Kemajuan anda dalam kursus ini akan dipadamkan.',

    start: 'Mulakan pelajaran pertama',
    goOn: (lesson) => `Teruskan: ${lesson}`,
    openCheatSheet: 'Buka nota ringkas',

    copy: 'Salin',
    copied: 'Disalin',
    copyYourself: 'Pilih teks untuk menyalinnya',

    quiz: {
      choose: 'Pilih satu jawapan dahulu.',
      right: 'Betul.',
      wrong: 'Belum tepat. Cuba yang lain.',
      soFar: (right, left) => `${right} betul pada cubaan pertama. Baki soalan: ${left}.`,
      good: (right, all) => `${right} daripada ${all} betul pada cubaan pertama. Anda menguasainya dengan baik.`,
      again: (right, all) =>
        `${right} daripada ${all} betul pada cubaan pertama. Kembali ke pelajaran bagi soalan yang terlepas, kemudian cuba lagi.`,
    },
    sign: { ask: '?', yes: 'Ya', no: 'Tidak' },

    square: {
      picture: (status) => `Peta semua input bagi max. ${status}`,
      untried: 'Belum ada input dicuba.',
      newCode: 'Kod baharu. Belum ada yang dicuba.',
      checking: 'Menyemak…',
      somePassed: (tried, percent) =>
        `${tried.toLocaleString('ms')} input dicuba, dan semuanya lulus. Itu ${percent}% daripada segi empat ini. Adakah kod ini betul?`,
      someFailed: (wrong, tried, x, y, result) =>
        `${wrong.toLocaleString('ms')} daripada ${tried.toLocaleString('ms')} input memberi jawapan salah. Contohnya, max(${x}, ${y}) memberi ${result}.`,
      allPassed: 'Janji ditepati bagi semua 65,536 input.',
      oneFailed: (x, y, result) => `Janji gagal bagi 1 daripada 65,536 input: max(${x}, ${y}) memberi ${result}.`,
      manyFailed: (wrong, x, y, result) =>
        `Janji gagal bagi ${wrong.toLocaleString('ms')} input. Contohnya, max(${x}, ${y}) memberi ${result}.`,
    },
  },
};
