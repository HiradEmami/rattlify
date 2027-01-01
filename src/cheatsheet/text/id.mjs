// Semua teks lembar ringkasan Rattle.
// `code` dalam backtick adalah kode: biarkan seperti aslinya. Begitu pula nama berkas, Rattle, AnTT, dan simbol seperti ≡.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Ringkasan Rattle',
  description:
    'Bahasa Rattle di satu tempat: janji, tanda, logika, taktik, perulangan, perintah, galat umum, dan simbol untuk disalin. Siap cetak.',
  languages: 'Bahasa',

  top: {
    heading: 'Ringkasan Rattle',
    intro:
      'Hal yang sering kamu cari berulang kali, semua di satu tempat. Biarkan terbuka saat bekerja, atau bawa cetak.',
    startPage: 'Halaman awal',
    download: 'Unduh PDF',
    posters: 'Poster atau alas mouse',
  },

  bar: {
    find: 'Cari',
    parts: 'Bagian',
    example: 'misal: perulangan',
    showEverything: 'Tampilkan semua',
    closest: 'Tidak ada yang memuat semua kata itu. Ini yang paling mendekati:',
  },

  groups: { 'write-it': 'Tulis', 'say-it': 'Nyatakan', 'prove-it': 'Buktikan', 'build-it': 'Bangun' },

  lesson: 'Pelajaran',
  lessonAbout: (part) => `Pelajaran: ${part}`,
  copy: 'Salin',

  parts: {
    'one-function-three-files': {
      title: 'Satu fungsi, tiga berkas',
      search:
        'contoh halo dunia pertama sederhana pemula dasar mulai bersama spesifikasi spek bukti max maksimum example hello world first simple beginner basic spec proof',
      notes: {
        threeFiles:
          'Kodenya, janjimu, dan buktinya. Satu baris ini membiarkan taktik mencoba tiap target. Jika ada yang tetap terbuka, buktikan secara manual. Contoh resmi melakukannya untuk `max` tanpa baris ini.',
      },
    },

    promises: {
      title: 'Janji',
      search:
        'kontrak janji klausa spesifikasi spek jaminan prasyarat pascasyarat syarat kondisi periksa contract promise clause spec precondition postcondition guarantee',
      rows: {
        requires: {
          says: 'Pemanggil fungsi harus membuktikan P.',
          search: 'prasyarat sebelum masukan argumen syarat precondition input argument',
        },
        ensures: {
          says: 'Q benar saat fungsi kembali.',
          search: 'pascasyarat sesudah keluaran kembalian hasil postcondition output return result',
        },
        ensuresWithName: { says: 'Sama, dengan nama sendiri.' },
        panicsOnlyIf: { says: 'Hanya bisa panic jika P benar.', search: 'panic macet crash' },
        totalIf: {
          says: 'Pasti berakhir jika P benar.',
          search: 'berhenti berakhir selesai terminate termination halt',
        },
        ghost: {
          says: 'Nilai yang hanya dilihat kontrak. Pemanggil memilihnya.',
          search: 'variabel parameter hantu variable',
        },
        prove: {
          says: 'Di dalam badan fungsi: buktikan P di sini, lalu pakai di bawahnya.',
          search: 'asersi fakta langkah assert assertion fact step',
        },
      },
      notes: {
        order:
          'Semua selain `prove!` berdiri antara tanda tangan fungsi dan badannya, dalam urutan bebas. Kamu bisa punya beberapa `requires` dan `ensures`. Jika klausa lebih dari satu baris, mulai di bawah `{`.',
      },
    },

    'marks-above-a-function': {
      title: 'Tanda di atas fungsi',
      search: 'tanda atribut anotasi label mark attribute annotation tag',
      rows: {
        noMark: {
          code: '// tanpa tanda',
          says: 'Boleh panic atau berjalan selamanya, tetapi memori aman. Tidak bisa mencetak, kecuali crate memakai `#![dialect(Rust)]`.',
        },
        neverPanics: { says: 'Tidak pernah panic.', search: 'panic macet aman crash safe' },
        total: {
          says: 'Tidak panic, dan pasti berakhir.',
          search: 'berhenti selesai tak terbatas terminate infinite forever',
        },
        unconfined: {
          says: 'Boleh mencetak dengan `println!`, membaca berkas, dan keluar.',
          search: 'cetak cetak layar keluaran masukan berkas io print output input hello',
        },
        totalFile: { says: 'Di bagian atas berkas utama: semua fungsi bersifat total.' },
        partial: { says: 'Fungsi ini tidak harus total, meski di bawah `#![total]`.' },
        deriveDrop: {
          says: 'Pada tipe: nilainya boleh dibuang. Tanpa ini, tiap nilai harus dihabiskan.',
          search: 'buang hapus bebas memori tak terpakai destroy free memory delete unused',
        },
      },
    },

    'names-in-a-contract': {
      title: 'Nama dalam kontrak',
      search: 'nama variabel nilai name variable value',
      rows: {
        result: {
          says: 'Nilai kembalian fungsi. Bagian pasangan adalah `result.0` dan `result.1`.',
          search: 'kembalian hasil keluaran return output',
        },
        value: { says: 'Nilainya sendiri, jika bukan `&`.' },
        now: { says: 'Apa yang ditunjuk `&`.', search: 'referensi pointer pinjam dereferensi reference borrow' },
        old: {
          says: 'Nilai yang ditunjuk `&mut` saat panggilan.',
          search: 'lama sebelum awal referensi ubah mutable reference borrow',
        },
        new: {
          says: 'Nilai di sana saat peminjaman berakhir.',
          search: 'baru sesudah berubah mutable reference borrow',
        },
        length: {
          says: 'Panjang daftar, dan jangan `xs.len()`. Untuk `&`, tulis `length xs.now`.',
          search: 'panjang ukuran jumlah elemen daftar array slice vec len size count',
        },
        specs: { says: 'Fungsi `f` buatanmu dari `specs/Lib.antt`.' },
        types: { says: 'Konstanta `LIMIT` dalam kodemu.', search: 'konstanta const' },
        quoted: {
          says: 'Parameter yang bernama sama dengan kata AnTT, seperti data, open, atau record.',
          search: 'kata kunci tanda kutip reserved keyword quotes',
        },
      },
    },

    'what-a-contract-sees': {
      title: 'Yang dilihat kontrak',
      search: 'tipe jenis angka bilangan bulat konversi type number integer convert',
      rows: {
        unsigned: {
          says: 'ℕ, bilangan dari 0 ke atas. Hati-hati: `3 - 5` hasilnya 0.',
          search: 'bilangan bulat cacah alami tanpa tanda negatif kurang unsigned natural minus',
        },
        signed: {
          says: 'ℤ, dengan tandanya sendiri: `x <ℤ pos 100`, `x +ℤ pos 1`.',
          search: 'bilangan bulat bertanda negatif kurang int signed negative minus',
        },
        bool: { says: 'Bool, berupa nilai. Tulis `result ≡ true`.', search: 'boolean benar salah true false' },
        list: {
          says: 'Daftar. Untuk `&`, tambahkan `.now`.',
          search: 'daftar larik vektor irisan elemen array vector slice list element',
        },
        string: { says: 'Daftar byte-nya. Untuk `&`, tambahkan `.now`.', search: 'teks karakter string text' },
        pair: { says: 'Pasangan, dengan `.0` dan `.1`.', search: 'pasangan tupel tuple' },
        box: { says: 'Langsung tipe T-nya.', search: 'pointer heap kotak' },
      },
    },

    'saying-it-in-logic': {
      title: 'Menyatakan dalam logika',
      search: 'logika rumus proposisi matematika logic formula proposition math',
      rows: {
        equal: { says: 'Keduanya sama.', search: 'sama kesamaan equal equality' },
        notEqual: { says: 'Keduanya tidak sama.', search: 'berbeda tak sama ketidaksamaan different unequal' },
        less: {
          says: 'Kurang dari. Maksimal. Untuk “minimal”, balik arahnya: `b ≤ a`.',
          search: 'lebih kecil lebih besar kurang banding perbandingan antara angka bilangan smaller greater compare',
        },
        and: { says: 'A dan B.', search: 'dan keduanya konjungsi and both' },
        or: { says: 'A atau B.', search: 'atau salah satu disjungsi or either' },
        implies: { says: 'Jika A, maka B.', search: 'jika maka implikasi bila if implies when' },
        not: { says: 'A salah.', search: 'bukan tidak negasi not negation' },
        forAll: {
          says: 'P benar untuk setiap bilangan i.',
          search: 'untuk semua setiap seluruh kuantor forall every each element',
        },
        exists: {
          says: 'Ada bilangan i yang membuat P benar.',
          search: 'ada terdapat beberapa kuantor exists some element',
        },
        trueAndFalse: { says: 'Selalu benar. Tidak pernah benar.' },
      },
    },

    'antt-the-language-of-specs': {
      title: 'AnTT, bahasa spesifikasi',
      search: 'spesifikasi spek sintaksis bahasa spec syntax language',
      rows: {
        call: {
          says: 'Memanggil f dengan x dan y, tanpa koma.',
          search: 'panggil argumen fungsi apply argument function',
        },
        brackets: { says: 'Masukan panjang diletakkan dalam kurung.' },
        spaces: { says: 'Spasi berpengaruh. `a+b` adalah satu nama.' },
        lambda: { says: 'Fungsi kecil tanpa nama.', search: 'lambda anonim closure' },
        cond: { says: 'a jika uji benar, dan b jika tidak.', search: 'jika kalau kondisi if else condition' },
        compare: {
          says: 'Kurang dari, maksimal, dan sama dengan, sebagai Bool.',
          search: 'banding perbandingan lebih kecil angka compare smaller',
        },
        cons: { says: 'Daftar yang diawali dengan x.', search: 'cons kepala depan ekor head tail' },
        append: {
          says: 'Menggabung dua daftar. Perhatikan spasi di `[ x ]`.',
          search: 'gabung tambah sambung akhir append concat push join',
        },
        elim: { says: 'Memeriksa tiap kasus, seperti `match`.', search: 'kasus pola cabang cases pattern if' },
        abbrev: {
          says: 'Memulai definisi yang bisa dipakai kontrak dan dilihat bukti.',
          search: 'definisi fungsi define definition function',
        },
        importInSpecs: { says: 'Impor. Di berkas `.antt`, bahkan ℕ butuh impor.', search: 'impor import' },
        importInCode: { says: 'Impor di berkas `.rt`.', search: 'impor import' },
        importNumbers: { says: 'Angka dan tandanya. `◌` menandai posisi masukan.', search: 'impor tambah import plus' },
        importLength: {
          says: 'Bukan dari `std.List`, karena yang itu tidak cocok untuk kontrak.',
          search: 'impor panjang ukuran import len size',
        },
      },
    },

    'rattle-asks-for-a-proof-here': {
      title: 'Rattle meminta bukti di sini',
      searchFirst: 'bukti buktikan membuktikan prove proof',
      search: 'luapan overflow panic macet crash bilangan bulat angka otomatis kewajiban target goal obligation',
      rows: {
        arithmetic: {
          says: 'Hasilnya muat dalam tipe, jadi tidak ada luapan. Sama juga untuk `-a`.',
          search: 'luapan terlalu besar tambah kurang kali aritmetika jumlah overflow underflow add subtract multiply',
        },
        division: {
          says: 'b bukan nol, dan hasil `a / b` muat.',
          search: 'bagi pembagian sisa modulo nol divide division remainder zero',
        },
        shift: { says: 'n minimal 0, dan kurang dari jumlah bit pada a.', search: 'geser bit shift' },
        index: {
          says: 'i ada di dalam daftar.',
          search: 'indeks di luar batas larik irisan elemen akses index out of bounds array slice vec',
        },
        range: {
          says: 'Seluruh rentang ada di dalam. Pada teks, tidak memotong karakter di tengah.',
          search: 'irisan rentang subteks di luar batas slice substring range',
        },
        cast: { says: 'n muat di tipe baru.', search: 'konversi ubah tipe cast convert' },
        floats: {
          says: 'Untuk `f64` atau `f32`: hasilnya bukan NaN (“bukan angka”).',
          search: 'desimal pecahan koma float floating decimal',
        },
      },
      notes: {
        mayNotFit:
          'Mungkin tidak muat? Minta pemanggil dengan `requires`, uji dengan `a.checked_add(b)`, ulang dari 0 dengan `a.wrapping_add(b)`, atau pakai tipe lebih besar. Dengan `#![dialect(Rust)]` tidak ada bukti di sini: jumlah terlalu besar atau indeks salah menghentikan program.',
      },
    },

    tactics: {
      title: 'Taktik',
      searchFirst: 'bukti buktikan membuktikan prove proof',
      search: 'taktik selesai otomatis target lema tactic solve solver auto goal lemma',
      rows: {
        refl: { says: 'Kedua sisi sama setelah dihitung.', search: 'refleksivitas reflexivity' },
        omega: {
          says: 'Tambah, kurang, dan perbandingan. Coba ini dulu.',
          search: 'bukti aritmetika linear angka ketidaksamaan arithmetic inequality',
        },
        grind: { says: 'Aritmetika bercampur persamaan dan kasus. Coba ini berikutnya.' },
        grindQf: {
          says: 'Kode bercabang. Lebih cepat dari `grind`, tetapi beri masukan ke lema: `grind_qf (lemma x)`.',
        },
        rewrite: {
          says: 'Mengganti satu sisi persamaan dengan sisi lainnya.',
          search: 'tulis ulang ganti substitusi rewrite replace',
        },
        simp: {
          says: 'Mengganti dengan a dan b berulang kali sampai tak berubah.',
          search: 'sederhanakan simplify rewrite',
        },
        omegaWithFacts: { says: '`omega` yang sama, dengan a dan b sebagai fakta tambahan.' },
        hole: {
          says: 'Sebuah lubang. Proses build mencetak apa yang kurang di sana.',
          search: 'lubang kurang buntu hole missing stuck',
        },
      },
    },

    'a-loop-and-its-invariant': {
      title: 'Perulangan dan invariannya',
      search:
        'perulangan loop invarian invariant for while ulang iterasi iterator bukti buktikan ukuran measure berhenti berakhir penghitung hitung terminate counter',
      captions: { specs: 'specs/Lib.antt, setelah impor', measure: 'Perulangan while yang harus berakhir' },
      notes: {
        inWords:
          'Dengan kata-kata: hitungan sejauh ini ditambah hitungan di sisa daftar sama dengan total hitungan, dan `count` tidak pernah melebihi panjang daftar.',
        names:
          'Ganti `spikes` dengan nama crate-mu. Perulangan `for` dinamai dari variabelnya, jadi `x` menjadi `loop-x`, dan `x-iterator` adalah sisa daftar.',
        measure:
          'Ini masuk ke `record { … }` yang sama, setelah invarian perulangan. Nilainya angka yang terus mengecil. Perulangan dinamai dari variabel pertama di kondisinya. Di baris ini, `&` cukup `now.items`, bukan `now.items.now`.',
      },
    },

    'a-type-with-a-rule': {
      title: 'Tipe dengan aturan',
      search: 'struct struktur kelas objek enum data bidang field invarian invariant model tipe sendiri type',
      notes: {
        rule: 'Siapa pun yang membuat atau mengubah `Even` membuktikan aturannya. Semua pihak lain boleh mengandalkannya. Model menyatakan bahwa kontrak hanya melihat sebuah angka.',
      },
    },

    'files-of-a-project': {
      title: 'Berkas dalam proyek',
      searchFirst: 'di mana taruh letak where put',
      search:
        'berkas file folder proyek project pasang instalasi persiapan mulai buat baru konfigurasi unduh versi dependensi pustaka crate bazel struktur install setup create',
      rows: {
        main: { says: 'Programnya beserta kontraknya. Pustaka memakai `src/lib.rt`.' },
        specs: { says: 'Definisi yang dipakai kontrak.' },
        proofs: { says: 'Bukti-buktinya.' },
        invariants: { says: 'Apa yang benar di setiap perulangan.' },
        build: { says: 'Nama crate dan kebutuhannya. Pustaka memakai `rattle_library`.' },
        module: { says: 'Lokasi Rattle. Satu untuk seluruh proyek, di folder teratas.' },
        bazelVersion: { says: 'Versi Bazel yang tepat. Salin dari folder Rattle.' },
      },
    },

    commands: {
      title: 'Perintah',
      search:
        'perintah jalankan bangun kompilasi kompiler uji coba periksa terminal shell cargo verifikasi bazel command run build compile test check verify',
      rows: {
        dev: { says: 'Saat kamu bekerja. Menampilkan target yang masih terbuka.' },
        devOnly: { says: 'Hanya fungsi yang namanya diawali PREFIX.' },
        devTests: { says: 'Sekilas memeriksa fungsi `#[test]`. Ini bukan pemeriksaan sesungguhnya.' },
        build: { says: 'Pemeriksaan sesungguhnya. Perintah `.dev` tidak dihitung.' },
        run: { says: 'Pemeriksaan sesungguhnya, lalu menjalankan programnya.' },
        test: { says: 'Menjalankan fungsi `#[test]`. TEST adalah nama aturan `rattle_test` di BUILD.bazel.' },
        unproved: {
          says: 'Melewati semua bukti, jadi tidak ada jaminan sama sekali. Butuh opsi tambahan yang ada di README Rattle.',
        },
      },
    },

    'when-it-doesnt-work': {
      title: 'Saat tidak berhasil',
      search:
        'galat error pesan gagal perbaiki masalah rusak salah bantuan buntu debug bug peringatan bangun fail fix problem broken wrong help stuck build',
      rows: {
        staysOpen: {
          says: 'Target tampak mudah tapi tetap terbuka: tulis `abbrev pub f` agar bukti bisa melihat isinya.',
        },
        notAField: { says: 'Perulangan punya nama lain. Target yang tercetak menunjukkannya.' },
        mixedNumbers: { says: 'Angka bertanda dan tanpa tanda tercampur. Pakai `<ℤ`, `+ℤ`, dan `pos 5`.' },
        boolAsType: { says: 'Tulis `b ≡ true`, bukan hanya `b`.' },
        lost: { says: 'Tambahkan `#[derive(Drop)]` ke tipenya, atau `T: Drop`.' },
        unconfined: { says: 'Kamu mencetak sesuatu. Tambahkan tanda ini, dan simpan janji di fungsi lain.' },
        omegaFails: {
          says: 'Ada fakta yang kurang, atau ini lebih dari aritmetika. Baca nilai yang dicetak, atau coba `grind`.',
        },
      },
      notes: {
        nameNotFound:
          'Nama tidak ditemukan? Paling sering impornya lupa. Target tentang daftar tetap terbuka setelah push? Tulis baris ini alih-alih baris dengan `default_tactic`:',
      },
    },

    'before-you-call-it-done': {
      title: 'Sebelum menyatakan selesai',
      search:
        'daftar periksa cek selesai siap tinjau lemah bagus kualitas lengkap checklist check finish ready review done weak quality',
      checklist: [
        'Setiap jenis hasil memiliki janji.',
        'Semua yang berubah dijelaskan, begitu juga yang tetap sama.',
        'Tidak ada `requires` yang mustahil.',
        'Memiliki `#[total]` jika harus berakhir.',
        'Jika kamu sengaja merusak kode, build gagal.',
        '`bazel build` berakhir dengan status keluar 0.',
      ],
    },

    'signs-to-copy': {
      title: 'Simbol untuk disalin',
      search:
        'simbol tanda karakter unicode ketik papan ketik khusus salin tempel panah yunani sign symbol character keyboard copy paste arrow',
      signs: {
        equals: 'sama',
        notEqual: 'tak sama',
        atMost: 'maksimal',
        arrow: 'jika, ke',
        and: 'dan',
        or: 'atau',
        not: 'bukan',
        lambda: 'lambda',
        cons: 'di depan',
        mapsTo: 'memberi',
        always: 'selalu',
        never: 'tak pernah',
        nat: 'nat',
        int: 'int',
        input: 'masukan',
        instance: 'instans',
        name: 'nama',
        level: 'level',
        chain: 'rantai',
      },
    },
  },

  end: {
    unofficial:
      'Situs ini tidak resmi. Anthropic tidak membuat atau memeriksanya. Rattle masih sangat baru, dan sintaksis kontraknya terus berubah.',
    license: (repository, license) =>
      `Potongan kode yang lebih panjang berasal dari <a href="${repository}">repositori resmi</a>. Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    startPage: 'Ke halaman awal',
  },

  paper: {
    intro: 'Hal yang sering kamu cari berulang kali, semua di satu tempat.',
    moreFiles: 'Berkas proyek lainnya',
    howToCopy: 'Untuk menyalin kode, pakai tombol Salin di halaman web.',
    unofficial: 'Tidak resmi: Anthropic tidak membuat atau memeriksa lembar ini.',
    madeOn: (date) => `Dibuat pada ${date}. Rattle masih sangat baru, dan sintaksis kontraknya terus berubah.`,
  },

  script: {
    found: (n) => plural('id', n, { other: n === 1 ? '1 bagian' : `${n} bagian, paling relevan dulu` }),
    foundAloud: (n) => plural('id', n, { other: `Ditemukan di ${n} bagian.` }),
    closestAloud: (n) =>
      plural('id', n, { other: `Tidak ada yang memuat semua kata itu. Ini yang paling mendekati: ${n} bagian.` }),
    nothing: (asked) =>
      `Tidak ada tentang “${asked}”. Coba satu kata, misalnya perulangan, atau pilih bagian dari daftar.`,
    copied: 'Disalin',
    selectIt: 'Pilih untuk menyalin',
    copiedSign: (sign) => `Menyalin ${sign}`,
    cannotCopy: 'Peramban ini tidak mengizinkan halaman menyalin. Pilih teksnya secara manual.',
  },

  search: {
    small:
      'yang di ke dari pada ini itu saya aku kamu anda kita kami dia mereka bagaimana apa siapa kapan mengapa kenapa mana bisa dapat boleh harus akan sudah telah belum ada adalah ialah yaitu yakni dengan untuk oleh kepada tentang terhadap secara dalam atas bawah',
    soft: '? jika kalau atau dan tapi tetapi namun lalu kemudian saat ketika butuh perlu ingin mau buat bikin tulis cetak bilang katakan tunjukkan punya pakai guna gunakan cara kerja jalan contoh rattle hal sesuatu tahu pelajari arti maksud',
    optional: 'tidak bukan tak',
    failing: {
      lists: [
        [
          'tidak',
          'tak',
          'gak',
          'nggak',
          'gagal',
          'belum',
          'tidak bisa',
          'tak bisa',
          'tidak mau',
          'bukan',
          'enggak',
          'tidak dapat',
          'tak dapat',
          'tidak pernah',
        ],
        [
          'jalan',
          'berjalan',
          'bekerja',
          'berhasil',
          'kompilasi',
          'dikompilasi',
          'build',
          'dibangun',
          'lolos',
          'terbukti',
          'compile',
          'work',
          'pass',
          'run',
        ],
      ],
      means: 'gagal',
    },
    endings: 'nya kan an i lah kah pun',
    stem: 4,
  },
};
