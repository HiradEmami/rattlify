// Teks nota ringkas Rattle dalam bahasa Melayu.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Nota ringkas Rattle',
  description:
    'Bahasa Rattle di satu tempat: janji, tanda, logik, taktik, gelung, perintah, ralat lazim dan tanda untuk disalin. Direka untuk dicetak.',
  languages: 'Bahasa',

  top: {
    heading: 'Nota ringkas Rattle',
    intro: 'Apa yang anda rujuk berulang kali, semuanya di satu tempat. Buka semasa bekerja, atau bawa bersama anda.',
    startPage: 'Halaman mula',
    download: 'Simpan PDF',
    posters: 'Poster & alas tetikus',
  },

  bar: {
    find: 'Cari',
    parts: 'Bahagian',
    example: 'contohnya: gelung',
    showEverything: 'Tunjuk semua',
    closest: 'Tiada yang mengandungi semua perkataan ini. Ini paling hampir:',
  },

  groups: { 'write-it': 'Tulis', 'say-it': 'Nyatakan', 'prove-it': 'Buktikan', 'build-it': 'Bina' },

  lesson: 'Pelajaran',
  lessonAbout: (part) => `Pelajaran: ${part}`,
  copy: 'Salin',

  parts: {
    'one-function-three-files': {
      title: 'Satu fungsi, tiga fail',
      search:
        'contoh contoh-contoh hello world pertama ringkas pemula asas mula bersama spesifikasi spek bukti max maksimum example proof spec',
      notes: {
        threeFiles:
          'Kod, apa yang anda janjikan, dan bukti. Satu baris ini membiarkan taktik mencuba setiap matlamat. Jika ada yang kekal terbuka, anda buktikannya secara manual. Contoh rasmi melakukannya untuk `max`, tanpa baris ini.',
      },
    },

    promises: {
      title: 'Janji',
      search:
        'kontrak janji klausa spesifikasi spek jaminan prasyarat pascasyarat syarat semakan contract promise clause spec',
      rows: {
        requires: {
          says: 'Sesiapa yang memanggil fungsi membuktikan P.',
          search: 'prasyarat sebelum input hujah syarat precondition',
        },
        ensures: {
          says: 'Q benar apabila fungsi memulangkan hasil.',
          search: 'pascasyarat selepas output pulangan hasil postcondition return',
        },
        ensuresWithName: { says: 'Sama seperti di atas, dengan nama sendiri.' },
        panicsOnlyIf: { says: 'Ia hanya boleh panik jika P benar.', search: 'panik ranap panic crash' },
        totalIf: { says: 'Ia pasti tamat jika P benar.', search: 'tamat berhenti henti selesai terminate halt' },
        ghost: {
          says: 'Nilai yang hanya dilihat oleh kontrak. Pemanggil memilihnya.',
          search: 'pemboleh ubah parameter hantu ghost variable',
        },
        prove: {
          says: 'Di dalam badan fungsi: buktikan P di sini, dan gunakannya di bawah.',
          search: 'tegas penegasan fakta langkah assert fact',
        },
      },
      notes: {
        order:
          'Semuanya kecuali `prove!` diletakkan antara tandatangan dan badan, dalam sebarang susunan. Anda boleh ada beberapa `requires` dan `ensures`. Jika klausa melebihi satu baris, ia bermula di bawah `{`.',
      },
    },

    'marks-above-a-function': {
      title: 'Tanda di atas fungsi',
      search: 'tanda atribut anotasi label mark attribute annotation',
      rows: {
        noMark: {
          code: '// tiada tanda',
          says: 'Boleh panik atau berjalan selamanya, tetapi memori selamat. Tidak boleh mencetak, melainkan crate mempunyai `#![dialect(Rust)]`.',
        },
        neverPanics: { says: 'Tidak panik.', search: 'panik ranap selamat panic crash safe' },
        total: { says: 'Tidak panik, dan pasti tamat.', search: 'tamat berhenti tak terhingga selamanya terminate' },
        unconfined: {
          says: 'Boleh mencetak dengan `println!`, membaca fail dan keluar.',
          search: 'cetak output input io hello fail',
        },
        totalFile: { says: 'Di bahagian atas fail utama: semua fungsi adalah total.' },
        partial: { says: 'Fungsi ini tidak wajib total, walaupun di bawah `#![total]`.' },
        deriveDrop: {
          says: 'Pada sesuatu jenis: anda boleh membuang nilainya. Tanpanya, setiap nilai mesti habis digunakan.',
          search: 'musnah bebas memori padam tidak guna destroy free drop',
        },
      },
    },

    'names-in-a-contract': {
      title: 'Nama dalam kontrak',
      search: 'nama pemboleh ubah nilai name variable value',
      rows: {
        result: {
          says: 'Apa yang fungsi pulangkan. Bahagian pasangan ialah `result.0` dan `result.1`.',
          search: 'pulang pulangan hasil output return',
        },
        value: { says: 'Nilai itu sendiri, jika bukan `&`.' },
        now: { says: 'Apa yang ditunjuk oleh `&`.', search: 'rujukan penunjuk pinjam pinjaman reference borrow' },
        old: {
          says: 'Apa yang ditunjuk oleh `&mut` ketika panggilan dibuat.',
          search: 'lama sebelum terdahulu boleh ubah rujukan pinjaman old mutable borrow',
        },
        new: {
          says: 'Apa yang ada di situ apabila pinjaman tamat.',
          search: 'baharu selepas berubah boleh ubah rujukan pinjaman new mutable borrow',
        },
        length: {
          says: 'Panjang senarai, dan jangan guna `xs.len()`. Untuk `&`, tulis `length xs.now`.',
          search: 'panjang saiz bilangan item elemen vec vektor tatasusunan hirisan len size array slice',
        },
        specs: { says: '`f` anda sendiri daripada `specs/Lib.antt`.' },
        types: { says: 'Pemalar `LIMIT` dalam kod anda.', search: 'pemalar const' },
        quoted: {
          says: 'Parameter yang namanya sama dengan perkataan AnTT, seperti data, open atau record.',
          search: 'kata kunci terpelihara petikan reserved keyword quotes',
        },
      },
    },

    'what-a-contract-sees': {
      title: 'Apa yang kontrak lihat',
      search: 'jenis nombor integer tukar penukaran type number integer convert',
      rows: {
        unsigned: {
          says: 'ℕ, nombor dari 0 ke atas. Awas: `3 - 5` ialah 0.',
          search: 'integer tanpa tanda asli tolak negatif unsigned natural',
        },
        signed: {
          says: 'ℤ, dengan tandanya sendiri: `x <ℤ pos 100`, `x +ℤ pos 1`.',
          search: 'integer bertanda int negatif tolak signed',
        },
        bool: { says: 'Bool, iaitu satu nilai. Tulis `result ≡ true`.', search: 'boolean benar palsu true false' },
        list: {
          says: 'Satu senarai. Untuk `&`, tambah `.now`.',
          search: 'tatasusunan vektor hirisan senarai elemen array vec slice list',
        },
        string: { says: 'Senarai baitnya. Untuk `&`, tambah `.now`.', search: 'rentetan teks aksara string text' },
        pair: { says: 'Satu pasangan, dengan `.0` dan `.1`.', search: 'pasangan tupel tuple pair' },
        box: { says: 'Hanya T itu sahaja.', search: 'penunjuk timbunan pointer heap box' },
      },
    },

    'saying-it-in-logic': {
      title: 'Menyatakannya dalam logik',
      search: 'logik rumus formula proposisi matematik logic math',
      rows: {
        equal: { says: 'Kedua-duanya sama.', search: 'sama kesamaan equal' },
        notEqual: { says: 'Kedua-duanya tidak sama.', search: 'berbeza tidak sama unequal' },
        less: {
          says: 'Lebih kecil. Paling banyak. Untuk “sekurang-kurangnya”, terbalikkan: `b ≤ a`.',
          search: 'lebih kecil lebih besar kurang paling banyak sekurang-kurangnya banding perbandingan nombor compare',
        },
        and: { says: 'A dan B.', search: 'dan kedua-dua konjungsi and' },
        or: { says: 'A atau B.', search: 'atau salah satu disjungsi or' },
        implies: { says: 'Jika A, maka B.', search: 'jika maka implikasi apabila if implies' },
        not: { says: 'A adalah palsu.', search: 'bukan tidak penafian not negation' },
        forAll: {
          says: 'P benar bagi setiap nombor i.',
          search: 'semua setiap mana-mana pengkuantiti forall every quantifier',
        },
        exists: {
          says: 'Wujud nombor i yang menjadikan P benar.',
          search: 'wujud ada sesetengah pengkuantiti exists some quantifier',
        },
        trueAndFalse: { says: 'Sentiasa benar. Tidak pernah benar.' },
      },
    },

    'antt-the-language-of-specs': {
      title: 'AnTT, bahasa spesifikasi',
      search: 'spesifikasi spek sintaks bahasa spec syntax',
      rows: {
        call: { says: 'Memanggil f dengan x dan y, tanpa koma.', search: 'panggil guna hujah fungsi call apply' },
        brackets: { says: 'Input yang lebih panjang dimasukkan dalam kurungan.' },
        spaces: { says: 'Ruang kosong penting. `a+b` ialah satu nama.' },
        lambda: { says: 'Fungsi kecil tanpa nama.', search: 'lambda tanpa nama closure' },
        cond: { says: 'a jika ujian benar, dan b jika tidak.', search: 'jika kalau jika tidak syarat if else' },
        compare: {
          says: 'Lebih kecil, paling banyak dan sama, sebagai Bool.',
          search: 'banding perbandingan lebih kecil nombor compare',
        },
        cons: { says: 'Senarai yang bermula dengan x.', search: 'cons kepala pertama ekor head tail' },
        append: {
          says: 'Mencantum dua senarai. Perhatikan ruang dalam `[ x ]`.',
          search: 'cantum sambung tambah tolak hujung append concat push',
        },
        elim: { says: 'Memeriksa setiap kes, seperti `match`.', search: 'kes corak jika cases pattern match' },
        abbrev: {
          says: 'Memulakan takrif yang boleh digunakan kontrak dan dilihat bukti.',
          search: 'takrif definisi fungsi define',
        },
        importInSpecs: { says: 'Import. Dalam fail `.antt`, ℕ pun memerlukannya.', search: 'import' },
        importInCode: { says: 'Import dalam fail `.rt`.', search: 'import' },
        importNumbers: { says: 'Nombor dan tandanya. `◌` menandakan tempat input.', search: 'import tambah plus' },
        importLength: {
          says: 'Bukan daripada `std.List`, kerana itu tidak sesuai dalam kontrak.',
          search: 'import panjang saiz len size',
        },
      },
    },

    'rattle-asks-for-a-proof-here': {
      title: 'Rattle minta bukti di sini',
      searchFirst: 'bukti buktikan membuktikan pembuktian prove proof',
      search: 'limpahan panik ranap integer nombor automatik kewajipan matlamat overflow panic goal',
      rows: {
        arithmetic: {
          says: 'Hasil muat dalam jenisnya, jadi tiada limpahan. Sama juga bagi `-a`.',
          search: 'limpahan terlalu besar tambah tolak darab aritmetik hasil tambah overflow underflow add multiply',
        },
        division: {
          says: 'b bukan sifar, dan hasil `a / b` muat.',
          search: 'bahagi pembahagian pembahagi baki modulo sifar divide zero',
        },
        shift: { says: 'n sekurang-kurangnya 0, dan kurang daripada bilangan bit dalam a.', search: 'anjak shift' },
        index: {
          says: 'i berada di dalam senarai.',
          search: 'indeks luar julat tatasusunan hirisan vec elemen akses index bounds',
        },
        range: {
          says: 'Seluruh julat berada di dalam. Dalam teks, ia tidak membelah aksara.',
          search: 'hirisan subrentetan luar julat bahagian slice substring range',
        },
        cast: { says: 'n muat dalam jenis baharu.', search: 'tukar penukaran jenis cast convert' },
        floats: {
          says: 'Jika ia `f64` atau `f32`: hasilnya bukan NaN, iaitu “bukan nombor”.',
          search: 'apung perpuluhan titik apung float decimal',
        },
      },
      notes: {
        mayNotFit:
          'Mungkin tidak muat? Minta pemanggil dengan `requires`, uji dengan `a.checked_add(b)`, mula semula pada 0 dengan `a.wrapping_add(b)`, atau guna jenis lebih besar. Dengan `#![dialect(Rust)]`, tiada bukti di sini: hasil tambah terlalu besar atau indeks salah menghentikan program.',
      },
    },

    tactics: {
      title: 'Taktik',
      searchFirst: 'bukti buktikan membuktikan pembuktian prove proof',
      search: 'taktik selesai penyelesai automatik auto matlamat lema tactic solver goal lemma',
      rows: {
        refl: { says: 'Kedua-dua belah sama setelah dinilaikan.', search: 'refleksif reflexivity' },
        omega: {
          says: 'Tambah, tolak dan perbandingan. Cuba ini dahulu.',
          search: 'bukti aritmetik linear nombor ketaksamaan arithmetic inequality',
        },
        grind: { says: 'Aritmetik bercampur persamaan dan kes. Cuba ini seterusnya.' },
        grindQf: {
          says: 'Kod bercabang. Lebih pantas daripada `grind`, tetapi beri input kepada lema: `grind_qf (lemma x)`.',
        },
        rewrite: {
          says: 'Menggantikan satu belah persamaan dengan belah satu lagi.',
          search: 'tulis semula ganti rewrite',
        },
        simp: {
          says: 'Menggantikan dengan a dan b berulang kali sehingga tiada lagi yang berubah.',
          search: 'ringkas permudah tulis semula simplify rewrite',
        },
        omegaWithFacts: { says: '`omega` yang sama, dengan a dan b sebagai fakta tambahan.' },
        hole: {
          says: 'Satu lubang. Binaan akan mencetak apa yang kurang di situ.',
          search: 'lubang kurang tersangkut hole stuck',
        },
      },
    },

    'a-loop-and-its-invariant': {
      title: 'Gelung dan invariannya',
      search:
        'gelung invarian for while ulang lelar lelaran bukti buktikan ukuran tamat berakhir pembilang mengira loop invariant measure terminate',
      captions: { specs: 'specs/Lib.antt, selepas importnya', measure: 'Gelung while yang mesti tamat' },
      notes: {
        inWords:
          'Dalam perkataan: kiraan setakat ini, ditambah kiraan dalam baki senarai, ialah jumlah penuh, dan `count` tidak pernah melebihi panjang senarai.',
        names:
          'Letakkan nama crate anda di tempat `spikes`. Gelung `for` dinamakan sempena pemboleh ubahnya, jadi `x` memberi `loop-x`, dan `x-iterator` ialah baki senarai.',
        measure:
          'Ini masuk ke dalam `record { … }` yang sama, selepas invarian gelung. Ia nombor yang mengecil. Gelung dinamakan sempena pemboleh ubah pertama dalam syaratnya. Dalam baris ini, `&` hanyalah `now.items`, bukan `now.items.now`.',
      },
    },

    'a-type-with-a-rule': {
      title: 'Jenis dengan peraturan',
      search: 'struct struktur kelas objek enum data medan invarian model jenis sendiri type field invariant',
      notes: {
        rule: 'Sesiapa yang mencipta atau mengubah `Even` membuktikan peraturannya. Semua yang lain boleh menggunakannya. Model menyatakan kontrak hanya melihat satu nombor.',
      },
    },

    'files-of-a-project': {
      title: 'Fail sesebuah projek',
      searchFirst: 'mana letak where put',
      search:
        'fail folder projek pasang pemasangan persediaan mula cipta baharu konfigurasi muat turun versi kebergantungan pustaka crate bazel struktur file project setup',
      rows: {
        main: { says: 'Program, bersama kontraknya. Pustaka menggunakan `src/lib.rt`.' },
        specs: { says: 'Takrif yang digunakan oleh kontrak.' },
        proofs: { says: 'Bukti-bukti.' },
        invariants: { says: 'Apa yang benar dalam setiap gelung.' },
        build: { says: 'Nama crate dan keperluannya. Pustaka menggunakan `rattle_library`.' },
        module: { says: 'Tempat mencari Rattle. Satu untuk seluruh projek, di folder teratas.' },
        bazelVersion: { says: 'Versi Bazel yang tepat. Salin daripada folder Rattle.' },
      },
    },

    commands: {
      title: 'Perintah',
      search:
        'perintah jalan jalankan bina kompil pengkompil ujian uji semak semakan terminal shell cargo sahkan bazel command run build test verify',
      rows: {
        dev: { says: 'Semasa anda bekerja. Ia menunjukkan matlamat yang masih terbuka.' },
        devOnly: { says: 'Hanya fungsi yang namanya bermula dengan PREFIX.' },
        devTests: { says: 'Semakan pantas pada fungsi `#[test]` anda. Ini bukan semakan sebenar.' },
        build: { says: 'Semakan sebenar. Perintah `.dev` tidak dikira.' },
        run: { says: 'Semakan sebenar, kemudian menjalankan program.' },
        test: { says: 'Menjalankan fungsi `#[test]` anda. TEST ialah nama peraturan `rattle_test` dalam BUILD.bazel.' },
        unproved: {
          says: 'Melangkau semua bukti, jadi tiada sebarang jaminan. Ia perlukan pilihan tambahan yang ada dalam README Rattle.',
        },
      },
    },

    'when-it-doesnt-work': {
      title: 'Apabila ia tidak menjadi',
      search:
        'ralat mesej gagal baiki masalah rosak salah bantuan tersangkut nyahpepijat pepijat amaran bina error fail fix bug',
      rows: {
        staysOpen: {
          says: 'Matlamat nampak mudah tetapi kekal terbuka: tulis `abbrev pub f`, supaya bukti boleh melihat ke dalamnya.',
        },
        notAField: { says: 'Gelung mempunyai nama lain. Matlamat yang dicetak menunjukkannya.' },
        mixedNumbers: { says: 'Nombor bertanda dan tanpa tanda bercampur. Guna `<ℤ`, `+ℤ` dan `pos 5`.' },
        boolAsType: { says: 'Tulis `b ≡ true`, bukan sekadar `b`.' },
        lost: { says: 'Tambah `#[derive(Drop)]` pada jenis itu, atau `T: Drop`.' },
        unconfined: { says: 'Anda mencetak sesuatu. Tambah tanda itu, dan simpan janji dalam fungsi lain.' },
        omegaFails: {
          says: 'Satu fakta tertinggal, atau ini lebih daripada aritmetik. Baca nilai yang dicetak, atau cuba `grind`.',
        },
      },
      notes: {
        nameNotFound:
          'Nama tidak ditemui? Paling kerap importnya tertinggal. Matlamat tentang senarai kekal terbuka selepas push? Tulis baris ini menggantikan baris dengan `default_tactic`:',
      },
    },

    'before-you-call-it-done': {
      title: 'Sebelum anda anggap selesai',
      search: 'senarai semak selesai siap semakan lemah baik kualiti lengkap checklist review done',
      checklist: [
        'Setiap jenis hasil mempunyai janji.',
        'Semua yang berubah diterangkan, begitu juga apa yang kekal sama.',
        'Tiada `requires` yang mustahil.',
        'Ada `#[total]`, jika ia mesti tamat.',
        'Jika anda sengaja merosakkan kod, binaan gagal.',
        '`bazel build` tamat dengan status keluar 0.',
      ],
    },

    'signs-to-copy': {
      title: 'Tanda untuk disalin',
      search: 'tanda simbol aksara unicode taip papan kekunci khas salin tampal anak panah greek sign symbol',
      signs: {
        equals: 'sama',
        notEqual: 'tidak sama',
        atMost: 'sehingga',
        arrow: 'jika, ke',
        and: 'dan',
        or: 'atau',
        not: 'bukan',
        lambda: 'lambda',
        cons: 'di depan',
        mapsTo: 'memberi',
        always: 'sentiasa',
        never: 'tak pernah',
        nat: 'nat',
        int: 'int',
        input: 'input',
        instance: 'instans',
        name: 'nama',
        level: 'aras',
        chain: 'rantai',
      },
    },
  },

  end: {
    unofficial:
      'Laman ini tidak rasmi. Anthropic tidak membuatnya atau menyemaknya. Rattle masih sangat baharu dan sintaks kontraknya masih berubah.',
    license: (repository, license) =>
      `Keratan kod yang lebih panjang diambil daripada <a href="${repository}">repositori rasmi</a>. Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    startPage: 'Pergi ke halaman mula',
  },

  paper: {
    intro: 'Apa yang anda rujuk berulang kali, semuanya di satu tempat.',
    moreFiles: 'Lagi fail sesebuah projek',
    howToCopy: 'Untuk menyalin kod, guna butang Salin di halaman web.',
    unofficial: 'Tidak rasmi: Anthropic tidak membuat atau menyemak helaian ini.',
    madeOn: (date) => `Dibuat pada ${date}. Rattle masih sangat baharu dan sintaks kontraknya masih berubah.`,
  },

  script: {
    found: (n) => plural('ms', n, { other: `${n} bahagian, terbaik dahulu` }),
    foundAloud: (n) => plural('ms', n, { other: `Ditemui dalam ${n} bahagian.` }),
    closestAloud: (n) =>
      plural('ms', n, { other: `Tiada yang mengandungi semua perkataan ini. Ini paling hampir: ${n} bahagian.` }),
    nothing: (asked) =>
      `Tiada apa di sini tentang “${asked}”. Cuba satu perkataan seperti gelung, atau pilih bahagian daripada senarai.`,
    copied: 'Disalin',
    selectIt: 'Pilih untuk menyalin',
    copiedSign: (sign) => `${sign} disalin`,
    cannotCopy: 'Pelayar ini tidak membenarkan halaman menyalin. Pilih teksnya secara manual.',
  },

  search: {
    small:
      'ini itu ialah adalah yang di ke dari daripada pada untuk dengan dan atau saya aku kita kami anda kamu awak dia mereka bagaimana macam mana apa siapa bila mengapa kenapa boleh patut mesti akan sudah telah sedang pernah tolong sila',
    soft: '? jika kalau mana kemudian perlu mahu nak dapat buat tulis cipta kata sebut tunjuk ada letak banyak sikit benda perkara sesuatu tahu faham belajar maksud guna pakai fungsi jalan berfungsi tentang contoh rattle cara',
    optional: 'tidak tak bukan',
    failing: {
      lists: [
        [
          'tidak',
          'tak',
          'tidak dapat',
          'tak dapat',
          'tidak boleh',
          'tak boleh',
          'tidak mahu',
          'tak mahu',
          'tidak akan',
          'tak akan',
          'belum',
          'gagal',
          'enggan',
          'bukan',
        ],
        [
          'berfungsi',
          'jalan',
          'berjalan',
          'kompil',
          'dikompil',
          'bina',
          'dibina',
          'lulus',
          'menjadi',
          'jadi',
          'berjaya',
          'selesai',
          'siap',
          'sah',
        ],
      ],
      means: 'gagal',
    },
    endings: 'nya kan i an lah kah pun',
    stem: 4,
  },
};
