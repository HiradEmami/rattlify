// Semua teks halaman "Lima bahasa, satu jembatan", dalam bahasa Indonesia.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Lima bahasa, satu jembatan',
  description:
    'Kirim lima bahasa pemrograman menyeberangi jembatan dengan satu papan hilang dan lihat aksi masing-masing.',
  language: 'Bahasa',
  chooseLanguage: 'Pilih bahasa',

  bridge: {
    title: 'Lima bahasa pemrograman melangkah ke jembatan',
    intro:
      'Jembatan ini adalah daftar lima hal, satu di tiap papan. Pilih satu papan, atau geser sepanjang papan, lalu lihat. Tidak ada papan 6.',
    shortIntro: 'Jembatan ini adalah daftar lima hal. Tidak ada papan 6.',
    rattle:
      'Yang baru adalah Rattle. Di sini, kamu harus membuktikan bahwa kode melakukan apa yang dijanjikannya, atau ia tak pernah menjadi program.',
    sendEveryone: 'Kirim semua ke papan',
    hint: 'Geser sepanjang papan, atau usap gambarnya.',
    realLife:
      'Ini terjadi di dunia nyata. Pada 2014, sebuah bug bernama <a href="heartbleed">Heartbleed</a> melakukan hal yang sama seperti C di sini: membaca melewati akhir datanya. Penyerang pun bisa menarik kata sandi dan kunci rahasia dari server web tanpa meninggalkan jejak.',

    plank: (n) => `Papan ${n}`,
    missingPlank: 'Papan 6, hilang',

    found: (n) => `Papan ${n} ada. Tidak ada masalah sama sekali.`,
    foundWithProof: (n) => `Membuktikan papan ${n} ada, lalu menyeberang. Jawaban sama, mulai sedikit lebih lambat.`,

    missing: {
      ts: 'Melenggang di udara kosong. Tanpa galat. Cuma bilang “tidak ada”, lalu bagian berikutnya diam-diam keliru.',
      py: 'Jatuh, lalu tertangkap jaring. Kamu baru tahu saat program berjalan.',
      rs: 'Menginjak rem mendadak dan berhenti. Kamu baru tahu saat program berjalan.',
      c: 'Melantur masuk ke rumah sebelah dan mengambil apa yang ada. Tanpa galat.',
      ra: '“Ada papan 6? Buktikan,” kata gerbang. Tak ada yang bisa, jadi program tak pernah dibuat.',
    },
    wontBuild: 'Gagal dibangun',

    prove: 'Buktikan',
    proved: 'Terbukti',

    spoken: (name, result, sentence) => `${name}: ${result}. ${sentence}`,
    allFound: (n, value) => `Papan ${n}: kelimanya kembali dengan ${value}.`,
    allMissing: 'Papan 6: TypeScript, undefined; Python, IndexError; Rust, panicked; C, 1234; Rattle, Gagal dibangun.',

    soundOn: 'Nyalakan suara',
    soundOff: 'Matikan suara',
  },

  counter: {
    title: 'Penghitung tol kehabisan angka',
    small:
      'Penghitung kecil berhenti di 255. C, Rust, dan Rattle memakainya di sini, dan sudah penuh. Python dan TypeScript menghitung jauh lebih tinggi secara bawaan. Kini datang satu pelintas lagi.',
    big: 'Kini semua mendapat penghitung besar, disetel ke 9.007.199.254.740.992. Mulai angka ini, angka normal TypeScript tidak lagi bisa naik satu per satu.',

    add: 'Tambah satu lagi',
    again: 'Tampilkan lagi',
    tryBig: 'Coba angka besar',
    trySmall: 'Kembali ke 255',

    waiting: 'Menunggu di gerbang.',
    prove: 'Buktikan',
    testVersion: 'Uji',
    finishedVersion: 'Final',

    withSmall: {
      ts: { result: 'terus menghitung', why: 'Angka biasanya melampaui 255 jauh sekali.' },
      py: { result: 'terus menghitung', why: 'Bilangan bulatnya tidak pernah kehabisan ruang.' },
      rs: { result: 'tergantung versi', why: 'Versi ujinya berhenti dengan galat. Versi finalnya kembali ke nol.' },
      c: { result: 'kembali ke nol', why: 'Penghitung berputar balik dan tidak ada yang diberi tahu.' },
      ra: { result: 'gagal dibangun', why: 'Tidak ada ruang untuk satu lagi, jadi program tak pernah dibuat.' },
    },
    withBig: {
      ts: { result: 'tidak bergerak', why: 'Angka ini dan angka berikutnya terlihat sama baginya. Tanpa galat.' },
      py: { result: 'benar', why: 'Angkanya tumbuh sebesar yang dibutuhkan.' },
      rs: { result: 'benar', why: 'Dengan penghitung yang lebih besar.' },
      c: { result: 'benar', why: 'Dengan penghitung yang lebih besar.' },
      ra: { result: 'benar', why: 'Dengan penghitung lebih besar, setelah membuktikan jumlahnya muat.' },
    },
    named: (name, result) => `${name}: ${result}`,
    spoken: (name, result) => `${name}: ${result}.`,
  },

  judge: {
    title: 'Tidak ada yang macet, tapi jawabannya salah',
    wrong:
      'Tugasnya adalah memahkotai angka yang lebih besar. Di sini x adalah 3 dan y adalah 7, tetapi kodenya berkata: jika x lebih kecil dari y, jawab x. Ups. Ada yang menukar kedua jawabannya. Seret mahkota ke kaktus lain untuk memperbaikinya.',
    right:
      'Tugasnya adalah memahkotai angka yang lebih besar. Di sini x adalah 3 dan y adalah 7, dan sekarang kodenya berkata: jika x lebih kecil dari y, jawab y. Mahkota berada di angka 7. Seret kembali untuk melihat kesalahannya lagi.',
    withMistake: 'Dengan kesalahan',
    corrected: 'Sudah diperbaiki',
    drawing: 'Dua kaktus, satu kecil berlabel 3 dan satu tinggi berlabel 7, serta sebuah mahkota emas.',

    no: 'Tak',
    sign: (name, answer) => `${name} mengangkat papan: ${answer}`,
    wrongVerdict:
      'Empat juri memahkotai yang kecil. Program berjalan, tidak ada yang macet, dan tak ada peringatan. Hanya Rattle yang menolak. Seseorang telah menulis janji, “jawabannya adalah angka yang lebih besar”, dan kode melanggarnya.',
    rightVerdict:
      'Tukar kembali kedua jawabannya dan kelimanya sepakat pada 7. Rattle memeriksa kode terhadap janjinya lagi, dan kali ini program berhasil dibuat.',
  },

  stars: {
    title: 'Satu dari 65.536 bintang ini adalah bug',
    intro:
      'Setiap bintang adalah satu pasangan angka yang bisa kamu berikan ke potongan kode kecil tadi, dari 0 dan 0 hingga 255 dan 255. Kali ini kodenya benar untuk semua pasangan kecuali satu. Satu uji memeriksa satu bintang. Usap langitnya untuk menguji bintang yang kamu sentuh, dan coba temukan bug-nya.',
    oneTest: 'Uji 1 kali',
    hundredTests: 'Uji 100 kali',
    prove: 'Buktikan',
    again: 'Sembunyikan bug',
    drawing: 'Langit malam dengan 65.536 bintang. Setiap bintang mewakili satu pasangan masukan yang mungkin.',

    noTests: 'Belum ada uji yang dijalankan.',
    newBug: 'Bug baru sedang bersembunyi. Belum ada uji yang dijalankan.',
    share: (part, digits) =>
      part.toLocaleString('id', { style: 'percent', minimumFractionDigits: digits, maximumFractionDigits: digits }),
    oneTested: (x, y, answer, tests, share) =>
      `Mana lebih besar antara ${x} dan ${y}? Ia menjawab ${answer}. Benar. Kamu sudah memeriksa ${tests.toLocaleString('id')} dari 65.536, atau ${share}.`,
    hundredTested: (tests, share) =>
      `100 uji acak, semuanya benar. Kamu sudah memeriksa ${tests.toLocaleString('id')} dari 65.536, atau ${share}. Bug-nya masih di luar sana.`,
    rubbed: (tests, share) =>
      plural('id', tests, {
        other:
          tests === 1
            ? `1 uji, benar. Itu ${share} dari langit. Bug-nya masih di luar sana.`
            : `${tests.toLocaleString('id')} uji, semuanya benar. Itu ${share} dari langit. Bug-nya masih di luar sana.`,
      }),
    found: (tests) =>
      plural('id', tests, { other: `Ketemu karena beruntung setelah ${tests.toLocaleString('id')} uji!` }),
    unlikely: 'Peluangmu sebenarnya sangat tipis.',
    bug: (x, y, wrong) => `Lebih besar ${x} atau ${y}?<br>Ia menjawab ${wrong}. Salah!`,
    proving: 'Membuktikan: semua bintang sekaligus.',
    proofFails:
      'Buktinya gagal, jadi program tak pernah dibuat. Komputer memang bisa mencoba semua 65.536 bintang dalam sekejap, tetapi angka yang lebih besar menghasilkan terlalu banyak pasangan. Bukti mencakup semuanya. Bagian sulitnya: seseorang harus menulis janji dan buktinya.',
  },

  when: {
    title: 'Kapan kamu mengetahuinya?',
    intro:
      'Tiga kesalahan yang sama, diurutkan menurut saat seseorang memberi tahumu. Angka bermasalah baru muncul saat program berjalan, seperti papan yang kamu pilih.',
    mistake: 'Kesalahan',
    before: 'Sebelum berjalan',
    during: 'Saat berjalan',
    never: 'Tak ada yang memberi tahu',
    spokenBefore: 'Sebelum berjalan:',
    spokenDuring: 'Saat berjalan:',
    spokenNever: 'Tak ada yang memberi tahu:',
    plank: { title: 'Papan yang hilang', text: 'Meminta item ke-6 dari daftar berisi lima.' },
    counter: {
      title: 'Penghitung penuh',
      text: 'Menambahkan 1 ke 255. Python dan TypeScript cukup menghitung lanjut ke 256, jadi bukan kesalahan di sana.',
    },
    crown: {
      title: 'Mahkota yang salah',
      text: 'Kode yang berjalan mulus dan memilih angka yang lebih kecil. Rattle menangkapnya hanya karena seseorang menuliskan janjinya. Uji coba bisa menangkapnya di bahasa lain, tetapi di sini tidak ada yang menulisnya.',
    },
    testVersion: 'versi uji',
    finishedVersion: 'versi final',
    noOne: 'Tidak ada',
    others:
      'Kami memilih tiga kesalahan yang biasanya lolos. TypeScript dan Rust memang menangkap banyak kesalahan lain sebelum program berjalan, seperti mencampur teks dan angka. Dan jika kamu mengetik angka yang salah langsung ke dalam kode, Rust juga menolak membangunnya.',
    honest:
      'Kami menjalankan kelima bahasa itu sendiri. Untuk Rattle, kami membangun kompilernya dari kode sumber Anthropic lalu memberinya ketiga kesalahan itu. Ia menolak ketiganya. Rattle dibuat oleh Anthropic.',
  },

  price: {
    title: 'Jadi kenapa belum semua orang memakai Rattle?',
    intro:
      'Karena bukti butuh kerja, dan karena Rattle adalah eksperimen. Pembuatnya menyatakan masih ada celah yang diketahui, tidak dipelihara secara aktif, dan tidak boleh dipakai untuk produk nyata. Di bawah ini adalah kode yang memilih angka lebih besar. Versi Rattle adalah contoh dari panduannya sendiri, yang kami pisahkan menjadi empat bagian.',
    hours: '4–6 jam',
    hoursText:
      'untuk membangun Rattle dari kode sumber. Kamu bisa melewati langkah itu dengan <a href="compiler">unduhan Rattlify untuk x86-64 Linux</a>.',
    computersText:
      'jenis komputer tempat programnya berjalan: PC 64-bit dengan Linux. Bukan Windows, bukan Mac, bukan ponsel. Empat bahasa lainnya berjalan hampir di mana saja.',
    packagesText:
      'kumpulan publik bagian siap pakai, yang oleh programmer disebut paket. Empat bahasa lainnya punya koleksi yang sangat besar.',
    lines: (name, n) => plural('id', n, { other: `${name}, ${n} baris` }),
    parts: {
      code: 'Kodenya',
      promise: 'Janji yang dibuatnya',
      meaning: 'Arti “larger”',
      proof: 'Bukti bahwa janji ditepati',
    },
  },

  pick: {
    title: 'Siapa yang sebaiknya kamu kirim menyeberang?',
    intro:
      'Rattle adalah satu-satunya di sini yang menghentikan ketiga kesalahan sebelum programnya ada. Biayanya: seseorang harus menulis janji dan bukti, dan Rattle masih sebatas eksperimen.',
    cards: {
      ts: 'Situs dan aplikasi web. Berubah menjadi JavaScript yang dijalankan semua peramban, dan menangkap kekeliruan saat kamu mengetik.',
      py: 'Skrip, data, dan AI. Cara tercepat dari ide menjadi sesuatu yang berjalan.',
      rs: 'Perangkat lunak cepat yang harus tetap aman, dan langsung dipakai orang nyata hari ini.',
      c: 'Perangkat mungil, sistem operasi, dan segunung kode yang sudah ditulis dengannya.',
      ra: 'Belajar dan bereksperimen. Jika AI menulis kode, bukti bisa memeriksanya. Jangan pakai untuk produk nyata.',
    },
  },

  footer: {
    start: 'Ke halaman awal',
    title: 'Cara ini diperiksa',
    notes: [
      'Kami menjalankan kesalahan-kesalahan ini secara nyata pada 18 Desember 2026, dengan Python 3.12, Node 24 (untuk TypeScript), Rust 1.100, dan clang 19 (untuk C). Angka bermasalah masuk dari luar saat tiap program berjalan. Hasil di halaman ini adalah yang benar-benar keluar. Di C, membaca melewati akhir bisa menghasilkan apa saja: di sini ia mengembalikan angka yang tersimpan di sebelah, dan di hari lain bisa saja macet.',
      'Kami menjalankan Rattle secara nyata pada 29 Desember 2026, dengan kompiler yang kami bangun dari kode sumber Anthropic. Kami menulis masing-masing dari ketiga kesalahan sebagai program kecil di Rattle. Kompiler menolak ketiganya, lalu membangun masing-masing begitu kesalahannya diperbaiki. <a href="checked">Laporan</a> memuat pesan asli dari kompiler. Selebihnya tentang Rattle di halaman ini berasal dari <a href="guide">panduannya</a>, <a href="reference">referensinya</a>, dan <a href="trust">daftar hal yang tetap harus kamu percaya</a>.',
      'Semua di sini memakai setelan bawaan tiap bahasa. Opsi yang lebih ketat memang ada. TypeScript bisa menandai item daftar yang hilang sebelum program berjalan, dan berkas setelan yang dibuatnya untuk proyek baru kini menyalakannya. Alat yang membangun C punya mode pemeriksaan. Versi uji Rust (debug) berhenti saat penghitung penuh, dan versi finalnya (release) bisa diatur melakukan hal yang sama.',
      'Rattle juga punya mode yang lebih longgar mirip Rust. Di sana, item daftar yang hilang atau penghitung penuh hanya menghentikan program saat berjalan.',
      'Alat pembuktian terpisah tersedia untuk Rust (Verus, Kani) dan untuk C (Frama-C).',
      'Sebuah bukti hanya mencakup apa yang dituliskan seseorang. Jika janjinya salah, program yang terbukti pun ikut salah.',
      'Halaman ini tidak resmi. Anthropic, perusahaan pembuat Rattle, tidak membuat atau memeriksanya.',
    ],
  },
};
