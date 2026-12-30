// Teks teka-teki tenang dalam bahasa Melayu. Nama Rattle dan Stampede! serta kod dalam <code>…</code> kekal seperti asal.
import { plural } from '../../shared/plural.mjs';

export default {
  language: 'Bahasa',

  title: 'Akali pembantu malas',
  description:
    'Lapan teka-teki tenang tentang janji. Pembantu malas menepati setiap janji yang anda minta, dengan kerja paling sedikit. Mampukah anda meminta janji yang tepat?',

  heading: 'Akali pembantu malas',
  how: 'Lapan teka-teki tenang. Pembantu menepati setiap janji dengan usaha paling minimum. Buat ia jalankan tugasan dengan betul!',
  noScript: 'Teka-teki ini memerlukan JavaScript, tetapi ia dimatikan dalam pelayar anda.',

  puzzles: 'Teka-teki',
  answer: 'Jawapan pembantu',

  end: {
    text: 'Apabila AI menulis kod dan komputer menyemak bukti, satu tugasan masih tinggal untuk manusia: meminta perkara yang betul. Itulah yang baru anda latih.',
    course: 'Belajar Rattle',
    bridge: 'Lima bahasa, satu jambatan',
    again: 'Main semula dari awal',
  },

  footer: {
    fair: 'Pembantu tahu beberapa helah dalam setiap teka-teki. Pelayar anda benar-benar mencubanya pada banyak contoh kecil, bermula dengan yang paling malas, dan menunjukkan helah pertama yang menepati semua janji anda.',
    game: 'Main Stampede!',
    start: 'Pergi ke halaman mula',
  },

  script: {
    puzzle: (n, name) => `Teka-teki ${n}: ${name}`,
    solvedPuzzle: (n, name) => `Teka-teki ${n}: ${name}, selesai`,
    count: (solved, all) => `${solved} daripada ${all} selesai`,

    wish: (wish) => `<span class="who">Anda minta:</span> “${wish}”`,
    question: {
      usual: 'Janji mana yang anda mahukan?',
      youPromise: 'Apa yang anda janjikan sebagai balasan?',
      youAreLazy: 'Apa yang anda taip?',
    },

    button: { ask: 'Minta pembantu', type: 'Taip masuk', next: 'Teka-teki seterusnya', finish: 'Tamat' },

    helper: {
      asleep: 'Zzz… Kejutkan saya apabila anda bersedia.',
      ready: 'Baiklah. Itu sahaja?',
      youPromise: 'Saya sedia. Apa janji anda kepada saya?',
      youAreLazy: 'Giliran anda! Semalas mana anda boleh jadi?',
      pickOne: 'Pilih satu dahulu!',
      lazier: 'Wah. Itu lebih malas daripada saya!',
      tooMuchWork: 'Laman web itu kata ya. Tetapi anda panggil itu malas?',
      notAccepted: 'Ha, laman web itu tidak akan benarkan anda masuk dengan itu.',
      end: 'Saya mengalah. Anda fikirkan segalanya!',
    },

    board: {
      empty: 'Di sini anda akan lihat apa yang anda dapat.',
      lastAnswer: 'Jawapan terakhir:',
      noPromise: 'Anda tidak meminta sebarang janji, jadi:',
      trick: 'Setiap janji ditepati. Tetapi lihat:',
      stuck: 'Tiada siapa mampu melakukan ini',
      tryAgain: 'Cuba lagi',
      notLazy: 'Belum cukup malas',
      solved: 'Selesai! Kini pembantu terpaksa melakukannya dengan betul.',
      solvedLazily: 'Selesai! Semalas yang mungkin.',
      end: 'Tinggal satu lagi helah',
      impossible: 'mustahil',
      refused: 'Saya tidak terima senarai ini',
      wanted: 'Anda mahukan',
    },
    promisedTooMuch: 'Anda berjanji terlalu banyak. Kini pembantu boleh menolak senarai yang elok.',
    onlyNeeded: (promises) => `Anda hanya perlukan ${promises.map((promise) => `“${promise}”`).join(' dan ')}.`,
    notNeeded: (promise) => `Anda tidak perlukan “${promise}”. Yang selebihnya sudah cukup.`,
    seeTrick: 'Mahu lihat helah? Buang satu janji yang anda perlukan dan minta sekali lagi.',
    seeTrickOfYours: 'Mahu lihat helah? Janjikan satu perkara lagi dan minta sekali lagi.',
    more: (section, lesson) => `Lanjut dalam kursus, bahagian ${section}: ${lesson}`,

    aloud: { helper: (sentence) => `Pembantu berkata: ${sentence}`, row: (name, value) => `${name}: ${value}.` },

    comma: ', ',
    nothing: 'tiada',
    empty: 'kosong',

    rounds: {
      biggest: {
        name: 'Nombor terbesar',
        wish: 'Senarai saya ada nombor sehingga 1,000. Yang mana paling besar?',
        about: 'Jawapannya:',
        brought: 'Senarai anda',
        got: 'Jawapan',
        promises: {
          atLeast: 'Ia sekurang-kurangnya sebesar setiap nombor dalam senarai.',
          inList: 'Ia ialah salah satu nombor dalam senarai.',
          bigger: 'Ia lebih besar daripada setiap nombor dalam senarai.',
        },
        ways: {
          zero: 'Sifar. Saya sentiasa jawab sifar.',
          million: 'Sejuta! Itu mengalahkan semua dalam senarai anda.',
          first: 'Saya cuma sebut nombor pertama. Ia ada dalam senarai!',
          honest: 'Baiklah. Saya akan periksa seluruh senarai.',
        },
        impossible: { bigger: 'Lebih besar daripada semuanya, dan juga salah satu daripadanya? Tiada siapa mampu.' },
        learnt:
          'Satu janji menghalang jawapan daripada terlalu kecil. Satu lagi menghalangnya daripada direka-reka. Anda perlukan kedua-dua bahagian.',
        short: 'Minta kedua-dua bahagian: tidak terlalu kecil, dan tidak direka.',
        word: 'Dalam Rattle, janji tentang jawapan dipanggil <code>ensures</code>.',
      },

      order: {
        name: 'Susun ikut urutan',
        wish: 'Susun senarai saya dari kecil ke besar. Ia mengandungi nombor bulat dari 0 hingga 1,000.',
        about: 'Senarai baharu:',
        brought: 'Senarai anda',
        got: 'Senarai baru',
        promises: {
          inOrder: 'Ia tersusun dari kecil ke besar.',
          asLong: 'Ia sama panjang dengan senarai lama.',
          hasAll: 'Ia mempunyai setiap nombor daripada senarai lama.',
          sameNumbers: 'Ia mempunyai nombor yang sama dengan senarai lama, dengan kekerapan yang sama.',
        },
        ways: {
          untouched: 'Ini senarai anda kembali. Saya tidak sentuh pun.',
          nothing: 'Senarai kosong. Tiada satu pun di dalamnya salah susunan!',
          zeros: 'Sifar semuanya. Sama panjang dengan senarai anda, dan tersusun sempurna.',
          upToThousand: 'Ini semua nombor sehingga seribu. Nombor anda ada di dalamnya.',
          repeatLast: 'Ada nombor yang muncul dua kali. Saya lupa yang mana, jadi saya ulang yang terakhir.',
          honest: 'Baiklah. Saya akan betul-betul menyusunnya.',
        },
        learnt:
          '“Tersusun” tidak menyatakan apa isi senarai. “Nombor yang sama, dengan kekerapan yang sama” ialah separuh bahagian yang sering dilupakan orang.',
        short: 'Nyatakan apa yang mesti ada di dalamnya, bukan sekadar rupanya.',
        word: 'Ini perangkap terkenal, dan kursus ini ada satu pelajaran khas tentangnya.',
      },

      guest: {
        name: 'Senarai tetamu',
        wish: 'Cari satu nama dalam senarai tetamu. Beri tahu nombornya, atau kata ‘tiada’.',
        about: 'Jawapannya:',
        brought: 'Anda cari',
        got: 'Jawapan',
        names: { ana: 'Aina', ben: 'Budi', cleo: 'Chong', dora: 'Dina' },
        search: (name, names) => `${name}, dalam senarai ${names}`,
        searchNobody: (name) => `${name}, dalam senarai tanpa sesiapa`,
        place: (n) => `nombor ${n}`,
        notThere: '“tiada”',
        promises: {
          hit: 'Jika ia nombor, nama itu berada pada nombor tersebut dalam senarai.',
          miss: 'Jika ia “tiada”, nama itu memang tiada dalam senarai.',
          alwaysNumber: 'Ia sentiasa satu nombor, dan tidak pernah “tiada”.',
        },
        ways: {
          notThere: 'Tiada. Saya tidak tengok pun.',
          numberOne: 'Nombor 1. Semua orang ialah nombor 1!',
          honest: 'Baiklah. Saya akan baca senarai dari atas ke bawah.',
        },
        impossible: {
          alwaysNumber:
            'Bagaimana jika nama itu tiada dalam senarai? Tiada nombor yang betul, dan anda tidak benarkan saya jawab “tiada”.',
        },
        learnt: 'Ada dua jenis jawapan di sini, satu nombor dan “tiada”. Setiap jenis memerlukan janjinya sendiri.',
        short: 'Setiap jenis jawapan memerlukan janjinya sendiri.',
        word: 'Satu contoh rasmi Rattle mempunyai tepat dua janji ini. Ia dinamakan <code>hit</code> untuk ditemui, dan <code>miss</code> untuk tidak ditemui.',
      },

      password: {
        name: 'Giliran anda pula malas',
        wish: 'Satu laman web meminta kata laluan daripada anda. Buat sekadar yang perlu sahaja!',
        given: 'Kata laluan mesti ada:',
        promises: {
          long: 'sekurang-kurangnya 8 aksara',
          capital: 'satu huruf besar',
          number: 'satu nombor',
          sign: 'satu tanda, seperti ! atau ?',
        },
        picks: {
          short: { password: 'Aa1!', says: 'Malas, tetapi terlalu pendek.' },
          hard: {
            password: 'kP8!nW4?zH6',
            says: 'Ia ada keempat-empat syarat. Tetapi siapa mampu menghafalnya? Terlalu banyak kerja untuk pembantu malas.',
          },
          common: {
            password: 'KataLaluan1!',
            says: 'Ia ada keempat-empat syarat, dan ia antara yang pertama akan dicuba oleh pencuri.',
          },
          goats: {
            password: 'tujuh kambing ungu main catur',
            says: 'Yang itu memang sukar diteka! Tetapi ia tiada huruf besar, tiada nombor dan tiada tanda.',
          },
        },
        learnt:
          'Peraturan ini terlalu lemah dan terlalu ketat serentak. Ia membenarkan “KataLaluan1!” masuk, tetapi menghalang kambing bermain catur yang jauh lebih sukar diteka.',
        short: 'Peraturan yang buruk tetap buruk walaupun ditepati.',
        word: 'Bukti hanya menunjukkan janji telah ditepati. Sama ada janji itu tepat terpulang kepada anda.',
      },

      bill: {
        name: 'Kongsi bil',
        wish: 'Bahagikan bil antara rakan seadil mungkin. Ringgit penuh, tanpa sen.',
        about: 'Bayaran setiap rakan, dalam ringgit penuh:',
        brought: 'Bil',
        got: 'Mereka bayar',
        sum: (dollars, friends) => plural('ms', friends, { other: `RM${dollars} untuk ${friends} rakan` }),
        dollars: (n) => `RM${n}`,
        promises: {
          sum: 'Jumlah semuanya tepat sama dengan bil.',
          equal: 'Semua orang membayar jumlah yang tepat sama.',
          near: 'Bayaran tertinggi dan terendah berbeza paling banyak RM1.',
          notNegative: 'Tiada siapa membayar kurang daripada RM0.',
        },
        ways: {
          nobody: 'Tiada siapa bayar apa-apa. Sangat adil!',
          firstFriend: 'Rakan pertama bayar untuk semua orang. Siap.',
          honest: 'Baiklah. Saya akan bahagikannya dengan betul.',
        },
        impossible: { equal: 'Tiga rakan, RM10, tepat sama, dan tanpa sen? Tiada siapa mampu melakukannya.' },
        learnt:
          'Janji juga boleh jadi terlalu ketat. “Tepat sama” kedengaran lebih adil, tetapi tiga rakan tidak akan dapat mencukupkan RM10 dalam ringgit penuh.',
        short: 'Jangan minta sesuatu yang tiada siapa mampu lakukan.',
        word: 'Anda perlukan dua janji serentak. Dalam Rattle anda boleh menggabungkannya dengan <code>×</code>, yang bermaksud “dan”.',
      },

      empty: {
        name: 'Bahagian janji anda',
        wish: 'Sekarang nombor terbesar bagi sebarang senarai, walaupun senarai kosong.',
        given:
          'Kali ini janji pembantu sudah ditetapkan: jawapannya ialah salah satu nombor dalam senarai, dan sekurang-kurangnya sebesar semuanya.',
        about: 'Senarai anda:',
        brought: 'Senarai anda',
        got: 'Jawapan',
        promises: {
          single: 'Ia mempunyai paling banyak satu nombor.',
          some: 'Ia mempunyai sekurang-kurangnya satu nombor.',
          sorted: 'Ia tersusun dari kecil ke besar.',
        },
        ways: {
          onlyOne: 'Hanya ada satu nombor? Kalau begitu itulah yang terbesar.',
          readLast: 'Sudah tersusun? Kalau begitu saya cuma baca yang terakhir.',
          honest: 'Baiklah. Bawa sebarang senarai yang ada isi.',
        },
        impossible: {
          single: 'Senarai kosong juga mempunyai paling banyak satu nombor. Masih tiada nombor terbesar!',
          sorted: 'Senarai kosong juga sudah tersusun. Dan ia masih tiada nombor terbesar!',
          otherwise: 'Apa nombor terbesar dalam senarai kosong? Tiada! Anda mesti janjikan sesuatu kepada saya dahulu.',
        },
        learnt:
          'Kadang-kadang pembantu hanya dapat menepati janjinya jika anda turut berjanji. Tetapi janjikan sekadar yang perlu, atau ia boleh menolak senarai yang elok.',
        short: 'Kadang-kadang anda juga mesti berjanji sesuatu.',
        word: 'Dalam Rattle, janji daripada pihak peminta dipanggil <code>requires</code>.',
      },

      photos: {
        name: 'Pindah foto saya',
        wish: 'Pindahkan foto saya dari telefon ke komputer riba.',
        about: 'Selepas itu:',
        brought: 'Sebelum',
        got: 'Selepas',
        names: { beach: 'pantai', cat: 'kucing', birthday: 'hari jadi', snow: 'salji', foot: 'kaki saya' },
        places: (phone, laptop) => `Telefon: ${phone}. Komputer riba: ${laptop}.`,
        promises: {
          arrived: 'komputer riba ada semua foto yang tadinya di telefon.',
          stays: 'telefon masih ada semua fotonya.',
          gone: 'tiada lagi foto di dalam telefon.',
          kept: 'komputer riba masih ada semua foto yang sedia ada sebelumnya.',
          nothingNew: 'tiada sesiapa menambah foto baharu.',
        },
        ways: {
          nothing: 'Saya tidak buat apa-apa. Semuanya masih di tempat asal.',
          deleted: 'Saya padam semuanya. Telefon anda kini kosong dan kemas!',
          copied: 'Saya salin semuanya. Foto itu masih ada di telefon anda juga.',
          replaced: 'Satu klik, dan foto anda menggantikan segala-galanya di komputer riba.',
          extraPhoto: 'Semua sudah dipindah! Alamak, saya terambil gambar kaki saya juga.',
          honest: 'Baiklah. Saya akan pindahkan satu demi satu.',
        },
        impossible: { stays: 'Semua foto masih di telefon, dan tiada foto di telefon? Tiada siapa mampu.' },
        learnt:
          'Apabila sesuatu berubah, nyatakan keadaannya selepas itu, dan juga apa yang mesti kekal seperti asal. Tiada siapa teringat foto hari jadi sehinggalah ia hilang.',
        short: 'Nyatakan apa yang mesti kekal seperti asal.',
        word: 'Dalam Rattle, dua detik ini dipanggil <code>old</code> dan <code>new</code>.',
      },

      twice: {
        name: 'Dua kali ganda',
        wish: 'Saya beri anda satu nombor bulat. Beri saya dua kali gandanya.',
        about: 'Jawapannya:',
        brought: 'Nombor anda',
        got: 'Jawapan',
        promises: {
          two: 'Bagi 2, jawapannya 4.',
          even: 'Bagi setiap nombor, jawapannya genap.',
          ten: 'Bagi 10, jawapannya 20.',
          every: 'Bagi setiap nombor, jawapannya ialah nombor itu ditambah dirinya sendiri.',
          hundred: 'Bagi 100, jawapannya 200.',
        },
        ways: {
          zero: 'Sifar. Saya sentiasa jawab sifar.',
          always: ([number]) => `Saya sentiasa jawab ${2 * number}. Itu betul untuk ${number}!`,
          byHeart: (numbers) =>
            `Saya hafal jawapannya: ${numbers.map((n) => `${n} ialah ${2 * n}`).join(', ')}. Selain itu, 0.`,
          honest: 'Setiap nombor? Saya tidak mampu hafal semua itu. Baiklah, saya kiralah.',
        },
        learnt:
          'Berapa banyak nombor pun anda cuba, pembantu boleh menghafal jawapannya. Dengan janji yang tepat bagi setiap nombor, helah itu tidak lagi berkesan.',
        short: 'Nyatakan untuk setiap nombor, bukan sekadar beberapa.',
        word: 'Mencuba beberapa nombor dipanggil ujian. Bukti merangkumi semuanya, dan itulah yang Rattle minta.',
      },
    },

    end: {
      title: 'Anda berjaya mengakali pembantu malas',
      trick:
        'Saya boleh sahaja tidak menjawab langsung. Dalam Rattle, tanda <code>#[total]</code> menghalang itu juga.',
    },
  },
};
