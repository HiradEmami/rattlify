// Teks halaman "Lima bahasa, satu jambatan" dalam bahasa Melayu.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Lima bahasa, satu jambatan',
  description:
    'Hantar lima bahasa pengaturcaraan menyeberangi jambatan dengan papan yang hilang dan lihat tindakan setiap satunya.',
  language: 'Bahasa',
  chooseLanguage: 'Pilih bahasa',

  bridge: {
    title: 'Lima bahasa pengaturcaraan melangkah ke jambatan',
    intro:
      'Jambatan ini ialah senarai lima perkara, satu pada setiap papan. Pilih satu papan, atau luncur sepanjangnya, dan perhatikan. Tiada papan 6.',
    shortIntro: 'Jambatan ialah senarai lima perkara. Tiada papan 6.',
    rattle:
      'Yang baharu ialah Rattle. Di sana, anda mesti membuktikan kod menepati janjinya, atau ia tidak akan menjadi program.',
    sendEveryone: 'Hantar semua ke papan',
    hint: 'Luncur sepanjang papan, atau leret gambar.',
    realLife:
      'Ini berlaku dalam dunia sebenar. Pada tahun 2014, satu pepijat bernama <a href="heartbleed">Heartbleed</a> melakukan perkara yang sama seperti C di sini: ia membaca melampaui hujung datanya. Ia membolehkan penyerang menarik kata laluan dan kunci rahsia daripada pelayan web tanpa meninggalkan kesan.',

    plank: (n) => `Papan ${n}`,
    missingPlank: 'Papan 6, hilang',

    found: (n) => `Papan ${n} ada di situ. Tiada masalah langsung.`,
    foundWithProof: (n) => `Terbukti papan ${n} wujud, kemudian melintas. Jawapan sama, mula sedikit lewat.`,

    missing: {
      ts: 'Melenggang di atas udara kosong. Tiada ralat. Ia cuma kata “tiada apa di sini”, dan apa sahaja selepasnya silap secara senyap.',
      py: 'Terjatuh, dan jaring menangkapnya. Anda hanya tahu semasa program sedang berjalan.',
      rs: 'Menekan brek mengejut lalu berhenti. Anda hanya tahu semasa program sedang berjalan.',
      c: 'Berjalan sambil tidur ke rumah sebelah dan mengambil apa yang ditemui. Tiada ralat.',
      ra: '“Ada papan 6? Buktikan,” kata pintu gerbang. Tiada siapa mampu, maka program tidak dibina.',
    },
    wontBuild: 'Tak dibina',

    prove: 'Buktikan',
    proved: 'Terbukti',

    spoken: (name, result, sentence) => `${name}: ${result}. ${sentence}`,
    allFound: (n, value) => `Papan ${n}: kelima-limanya kembali dengan ${value}.`,
    allMissing: 'Papan 6: TypeScript, undefined; Python, IndexError; Rust, panicked; C, 1234; Rattle, Tak dibina.',

    soundOn: 'Hidupkan bunyi',
    soundOff: 'Matikan bunyi',
  },

  counter: {
    title: 'Pembilang tol kehabisan nombor',
    small:
      'Pembilang kecil berhenti pada 255. C, Rust dan Rattle menggunakannya di sini, dan ia sudah penuh. Python dan TypeScript mengira jauh lebih tinggi secara lalai. Kini seorang lagi pejalan tiba.',
    big: 'Kini semua mendapat pembilang besar, ditetapkan pada 9,007,199,254,740,992. Dari nombor ini dan seterusnya, nombor biasa TypeScript tidak lagi dapat bertambah satu.',

    add: 'Masuk seorang lagi',
    again: 'Tunjuk sekali lagi',
    tryBig: 'Cuba nombor besar',
    trySmall: 'Kembali ke 255',

    waiting: 'Menunggu di pintu gerbang.',
    prove: 'Buktikan',
    testVersion: 'Ujian',
    finishedVersion: 'Siap',

    withSmall: {
      ts: { result: 'terus mengira', why: 'Nombor biasanya melangkaui 255 dengan jauh.' },
      py: { result: 'terus mengira', why: 'Nombor bulatnya tidak pernah kehabisan ruang.' },
      rs: { result: 'bergantung', why: 'Versi ujiannya berhenti dengan ralat. Versi siapnya kembali ke sifar.' },
      c: { result: 'kembali ke sifar', why: 'Pembilang berpusing semula dan tiada siapa diberitahu.' },
      ra: { result: 'tak dibina', why: 'Tiada ruang untuk seorang lagi, maka program tidak pernah dibina.' },
    },
    withBig: {
      ts: { result: 'tidak bergerak', why: 'Nombor ini dan nombor seterusnya kelihatan sama baginya. Tiada ralat.' },
      py: { result: 'betul', why: 'Nombornya membesar sebanyak mana yang perlu.' },
      rs: { result: 'betul', why: 'Dengan pembilang lebih besar.' },
      c: { result: 'betul', why: 'Dengan pembilang lebih besar.' },
      ra: { result: 'betul', why: 'Dengan pembilang lebih besar, selepas membuktikan hasilnya muat.' },
    },
    named: (name, result) => `${name}: ${result}`,
    spoken: (name, result) => `${name}: ${result}.`,
  },

  judge: {
    title: 'Tiada yang ranap, tetapi jawapannya salah',
    wrong:
      'Tugasannya ialah memahkotakan nombor yang lebih besar. Di sini x ialah 3 dan y ialah 7, tetapi kod berkata: jika x lebih kecil daripada y, jawab x. Alamak. Seseorang tertukar kedua-dua jawapan. Seret mahkota ke kaktus sebelah untuk membaikinya.',
    right:
      'Tugasannya ialah memahkotakan nombor yang lebih besar. Di sini x ialah 3 dan y ialah 7, dan kini kod berkata: jika x lebih kecil daripada y, jawab y. Mahkota terletak pada 7. Seret kembali untuk melihat kesilapan itu semula.',
    withMistake: 'Dengan kesilapan',
    corrected: 'Dibetulkan',
    drawing: 'Dua kaktus, satu kecil berlabel 3 dan satu tinggi berlabel 7, serta mahkota emas.',

    no: 'Tak',
    sign: (name, answer) => `${name} mengangkat: ${answer}`,
    wrongVerdict:
      'Empat pengadil memahkotakan yang kecil. Program berjalan, tiada yang ranap dan tiada siapa diberi amaran. Hanya Rattle menolak. Seseorang telah menulis janji, “jawapannya ialah nombor lebih besar”, dan kod ini melanggarnya.',
    rightVerdict:
      'Tukar semula kedua-dua jawapan dan kelima-limanya bersetuju pada 7. Rattle menyemak semula kod terhadap janji itu, dan kali ini program dibina.',
  },

  stars: {
    title: 'Satu daripada 65,536 bintang ini ialah pepijat',
    intro:
      'Setiap bintang ialah satu pasangan nombor yang boleh anda beri kepada kod kecil itu, dari 0 dan 0 hingga 255 dan 255. Kali ini ia betul bagi setiap pasangan kecuali satu. Satu ujian menyemak satu bintang. Gosok langit untuk menguji bintang yang anda sentuh, dan cuba menemuinya.',
    oneTest: 'Jalan 1 ujian',
    hundredTests: 'Jalan 100 ujian',
    prove: 'Buktikan',
    again: 'Sorok pepijat',
    drawing: 'Langit malam dengan 65,536 bintang. Setiap bintang mewakili satu pasangan input yang mungkin.',

    noTests: 'Belum ada ujian dijalankan.',
    newBug: 'Pepijat baharu sedang bersembunyi. Belum ada ujian dijalankan.',
    share: (part, digits) =>
      part.toLocaleString('ms', { style: 'percent', minimumFractionDigits: digits, maximumFractionDigits: digits }),
    oneTested: (x, y, answer, tests, share) =>
      `Yang lebih besar antara ${x} dan ${y}? Ia jawab ${answer}. Betul. Anda telah menyemak ${tests.toLocaleString('ms')} daripada 65,536, atau ${share}.`,
    hundredTested: (tests, share) =>
      `100 ujian rawak, semuanya betul. Anda telah menyemak ${tests.toLocaleString('ms')} daripada 65,536, atau ${share}. Pepijat itu masih bersembunyi.`,
    rubbed: (tests, share) =>
      plural('ms', tests, {
        other: `${tests.toLocaleString('ms')} ujian, semuanya betul. Itu ${share} daripada langit. Pepijat itu masih bersembunyi.`,
      }),
    found: (tests) =>
      plural('ms', tests, { other: `Ditemui secara bertuah selepas ${tests.toLocaleString('ms')} ujian!` }),
    unlikely: 'Peluang anda sebenarnya amat tipis.',
    bug: (x, y, wrong) => `Yang lebih besar antara ${x} dan ${y}?<br>Ia jawab ${wrong}. Salah!`,
    proving: 'Membuktikan: semua bintang serentak.',
    proofFails:
      'Bukti gagal, jadi program tidak pernah dibina. Komputer boleh juga mencuba semua 65,536 bintang sekelip mata, tetapi nombor lebih besar menghasilkan terlalu banyak pasangan. Bukti merangkumi semuanya. Bahagian sukarnya: seseorang perlu menulis janji dan buktinya.',
  },

  when: {
    title: 'Bila anda mengetahuinya?',
    intro:
      'Tiga kesilapan yang sama, disusun mengikut saat seseorang memberitahu anda tentangnya. Nombor yang salah hanya muncul semasa program berjalan, seperti pilihan papan anda.',
    mistake: 'Kesilapan',
    before: 'Sebelum ia berjalan',
    during: 'Semasa ia berjalan',
    never: 'Tiada siapa beritahu',
    spokenBefore: 'Sebelum ia berjalan:',
    spokenDuring: 'Semasa ia berjalan:',
    spokenNever: 'Tiada siapa beritahu:',
    plank: { title: 'Papan yang hilang', text: 'Meminta item ke-6 dalam senarai lima item.' },
    counter: {
      title: 'Pembilang penuh',
      text: 'Menambah 1 kepada 255. Python dan TypeScript terus mengira ke 256, jadi itu bukan kesilapan di sana.',
    },
    crown: {
      title: 'Mahkota yang salah',
      text: 'Kod yang berjalan lancar tetapi memilih nombor lebih kecil. Rattle mengesannya hanya kerana seseorang menulis janjinya. Ujian boleh mengesannya dalam bahasa lain, tetapi di sini tiada siapa menulisnya.',
    },
    testVersion: 'versi ujian',
    finishedVersion: 'versi siap',
    noOne: 'Tiada satu pun',
    others:
      'Kami memilih tiga kesilapan yang biasanya terlepas. TypeScript dan Rust memang mengesan banyak kesilapan lain sebelum program berjalan, seperti mencampurkan teks dan nombor. Dan jika anda menaip nombor salah terus dalam kod, Rust juga enggan membinanya.',
    honest:
      'Kami menjalankan kelima-lima bahasa sendiri. Bagi Rattle, kami membina pengkompilnya daripada sumber Anthropic dan memberinya ketiga-tiga kesilapan itu. Ia menolak setiap satunya. Rattle dibangunkan oleh Anthropic.',
  },

  price: {
    title: 'Jadi mengapa tidak semua orang menggunakan Rattle?',
    intro:
      'Kerana pembuktian memerlukan usaha, dan kerana Rattle ialah satu eksperimen. Penciptanya menyatakan ia ada kelemahan diketahui, tidak diselenggara, dan tidak patut digunakan untuk produk sebenar. Di bawah ialah kod yang memilih nombor lebih besar. Versi Rattle ialah contoh daripada panduannya sendiri, disusun di sini kepada empat bahagian.',
    hours: '4–6 j',
    hoursText:
      'untuk membina Rattle daripada sumber. Anda boleh melangkau langkah ini dengan <a href="compiler">muat turun Rattlify untuk x86-64 Linux</a>.',
    computersText:
      'jenis komputer yang boleh menjalankan programnya: PC 64-bit dengan Linux. Tiada Windows, tiada Mac, tiada telefon. Bahasa lain berjalan hampir di mana-mana.',
    packagesText:
      'koleksi awam komponen siap guna yang dipanggil pakej oleh pengaturcara. Empat bahasa lain mempunyai koleksi yang sangat besar.',
    lines: (name, n) => plural('ms', n, { other: `${name}, ${n} baris` }),
    parts: { code: 'Kod', promise: 'Janji yang dibuat', meaning: 'Maksud “larger”', proof: 'Bukti ia menepatinya' },
  },

  pick: {
    title: 'Siapa yang patut anda hantar melintas?',
    intro:
      'Rattle ialah satu-satunya di sini yang menghentikan ketiga-tiga kesilapan sebelum program wujud. Harganya: seseorang perlu menulis janji dan buktinya, dan Rattle masih sekadar eksperimen.',
    cards: {
      ts: 'Laman web dan aplikasi web. Ia menjadi JavaScript yang dijalankan setiap pelayar, dan mengesan kesilapan jenis semasa anda menaip.',
      py: 'Skrip, data dan AI. Cara terpantas daripada idea kepada sesuatu yang berfungsi.',
      rs: 'Perisian pantas yang mesti kekal selamat dan digunakan orang ramai hari ini.',
      c: 'Peranti kecil, sistem pengendalian dan sejumlah besar kod yang sedia ditulis dalamnya.',
      ra: 'Belajar dan mencuba. Jika AI menulis kod, bukti boleh menyemaknya. Jangan gunakannya untuk produk sebenar.',
    },
  },

  footer: {
    start: 'Pergi ke halaman mula',
    title: 'Cara ini disemak',
    notes: [
      'Kami menjalankan kesilapan ini secara sebenar pada 18 Disember 2026 dengan Python 3.12, Node 24 (untuk TypeScript), Rust 1.100 dan clang 19 (untuk C). Nombor salah masuk dari luar semasa setiap program berjalan. Hasil di halaman ini ialah output sebenar. Dalam C, membaca melampaui hujung boleh melakukan apa sahaja: di sini ia memulangkan nombor yang tersimpan di sebelah, dan pada hari lain ia mungkin ranap.',
      'Kami menjalankan Rattle secara sebenar pada 29 Disember 2026 dengan pengkompil yang kami bina daripada sumber Anthropic. Kami menulis setiap daripada tiga kesilapan itu sebagai program kecil dalam Rattle. Pengkompil menolak ketiga-tiganya, dan membina setiap satu setelah kesilapan dibetulkan. <a href="checked">Laporan ini</a> memuatkan kata-kata pengkompil sendiri. Selebihnya tentang Rattle di halaman ini datang daripada <a href="guide">panduannya</a>, <a href="reference">rujukannya</a> dan <a href="trust">senarai perkara yang masih perlu dipercayai</a>.',
      'Segala-galanya di sini menggunakan tetapan terbina dalam setiap bahasa. Pilihan lebih ketat memang wujud. TypeScript boleh menandai item senarai yang mungkin hilang sebelum program berjalan, dan fail tetapan yang dijana untuk projek baharu kini mengaktifkannya. Alat binaan C mempunyai mod semakan. Versi ujian Rust (debug) berhenti pada pembilang penuh, dan versi siapnya (release) boleh diarahkan berbuat demikian juga.',
      'Rattle juga mempunyai mod lebih longgar yang menyerupai Rust. Di sana, item senarai yang hilang atau pembilang penuh hanya menghentikan program semasa ia berjalan.',
      'Alat pembuktian berasingan wujud untuk Rust (Verus, Kani) dan untuk C (Frama-C).',
      'Bukti hanya merangkumi apa yang ditulis seseorang. Jika janjinya salah, program yang dibuktikan itu juga salah.',
      'Halaman ini tidak rasmi. Anthropic, syarikat yang mencipta Rattle, tidak membuatnya atau menyemaknya.',
    ],
  },
};
