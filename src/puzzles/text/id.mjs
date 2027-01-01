// Teks untuk delapan teka-teki santai. Nama Rattle, Stampede!, dan kode di dalam <code>…</code> tetap seperti aslinya.
import { plural } from '../../shared/plural.mjs';

export default {
  language: 'Bahasa',

  title: 'Akali asisten pemalas',
  description:
    'Delapan teka-teki santai tentang janji. Asisten pemalas menepati semua janji yang kamu minta dengan usaha seminimal mungkin. Bisakah kamu meminta janji yang tepat?',

  heading: 'Akali asisten pemalas',
  how: 'Delapan teka-teki santai. Asisten ini menepati setiap janji dengan kerja sesedikit mungkin. Buat dia mengerjakan tugasnya dengan benar!',
  noScript: 'Teka-teki ini butuh JavaScript, dan saat ini nonaktif di perambanmu.',

  puzzles: 'Teka-teki',
  answer: 'Jawaban asisten',

  end: {
    text: 'Saat AI menulis kode dan komputer memeriksa bukti, tinggal satu tugas untuk manusia: meminta hal yang tepat. Itulah yang baru saja kamu latih.',
    course: 'Belajar Rattle',
    bridge: 'Lima bahasa, satu jembatan',
    again: 'Main lagi dari awal',
  },

  footer: {
    fair: 'Asisten tahu beberapa trik di setiap teka-teki. Perambanmu benar-benar mencobanya pada banyak contoh kecil, mulai dari yang paling malas, lalu menampilkan trik pertama yang menepati semua janjimu.',
    game: 'Main Stampede!',
    start: 'Ke halaman awal',
  },

  script: {
    puzzle: (n, name) => `Teka-teki ${n}: ${name}`,
    solvedPuzzle: (n, name) => `Teka-teki ${n}: ${name}, selesai`,
    count: (solved, all) => `${solved} dari ${all} selesai`,

    wish: (wish) => `<span class="who">Kamu meminta:</span> “${wish}”`,
    question: {
      usual: 'Janji mana yang kamu inginkan?',
      youPromise: 'Apa yang kamu janjikan sebagai gantinya?',
      youAreLazy: 'Apa yang kamu ketikkan?',
    },

    button: { ask: 'Tanya asisten', type: 'Ketikkan', next: 'Teka-teki berikut', finish: 'Selesai' },

    helper: {
      asleep: 'Zzz… Bangunkan aku kalau sudah siap.',
      ready: 'Baiklah. Itu saja?',
      youPromise: 'Aku siap. Apa janjimu padaku?',
      youAreLazy: 'Giliranmu! Semalas apa kamu bisa?',
      pickOne: 'Pilih satu dulu!',
      lazier: 'Wah. Itu lebih malas dariku!',
      tooMuchWork: 'Situsnya bilang oke. Tapi itu kamu sebut malas?',
      notAccepted: 'Ha, situsnya tidak akan mengizinkanmu masuk dengan itu.',
      end: 'Aku menyerah. Kamu memikirkan semuanya!',
    },

    board: {
      empty: 'Di sini kamu akan melihat hasilnya.',
      lastAnswer: 'Jawaban terakhir:',
      noPromise: 'Kamu tidak meminta janji apa pun, jadi:',
      trick: 'Semua janji ditepati. Tapi lihat:',
      stuck: 'Tidak ada yang bisa melakukan ini',
      tryAgain: 'Coba lagi',
      notLazy: 'Kurang malas',
      solved: 'Terpecahkan! Sekarang asisten harus mengerjakannya dengan benar.',
      solvedLazily: 'Terpecahkan! Semalas-malasnya.',
      end: 'Tersisa satu trik',
      impossible: 'mustahil',
      refused: 'Aku menolak daftar ini',
      wanted: 'Yang kamu mau',
    },
    promisedTooMuch:
      'Kamu berjanji terlalu banyak. Sekarang asisten boleh menolak daftar yang sebenarnya baik-baik saja.',
    onlyNeeded: (promises) => `Kamu hanya perlu ${promises.map((promise) => `“${promise}”`).join(' dan ')}.`,
    notNeeded: (promise) => `Kamu tidak perlu “${promise}”. Sisanya sudah cukup.`,
    seeTrick: 'Mau lihat trik? Lepaskan satu janji yang kamu perlukan lalu tanya lagi.',
    seeTrickOfYours: 'Mau lihat trik? Janjikan satu hal lagi lalu tanya lagi.',
    more: (section, lesson) => `Selengkapnya di kursus, bagian ${section}: ${lesson}`,

    aloud: { helper: (sentence) => `Asisten berkata: ${sentence}`, row: (name, value) => `${name}: ${value}.` },

    comma: ', ',
    nothing: 'tidak ada',
    empty: 'kosong',

    rounds: {
      biggest: {
        name: 'Angka terbesar',
        wish: 'Daftarku berisi angka sampai 1.000. Mana yang terbesar?',
        about: 'Jawabannya:',
        brought: 'Daftarmu',
        got: 'Jawabannya',
        promises: {
          atLeast: 'Minimal sebesar setiap angka di dalam daftar.',
          inList: 'Merupakan salah satu angka di dalam daftar.',
          bigger: 'Lebih besar daripada setiap angka di dalam daftar.',
        },
        ways: {
          zero: 'Nol. Aku selalu jawab nol.',
          million: 'Satu juta! Itu mengalahkan semua angka di daftarmu.',
          first: 'Aku cuma bacakan angka pertama. Ada di dalam daftar, kan!',
          honest: 'Baiklah. Aku akan memeriksa seluruh daftarnya.',
        },
        impossible: { bigger: 'Lebih besar dari semuanya, sekaligus salah satu darinya? Tidak ada yang bisa.' },
        learnt:
          'Satu janji mencegah jawaban terlalu kecil. Satunya mencegah jawaban dikarang-karang. Kamu butuh kedua belah pihak.',
        short: 'Minta kedua sisinya: tidak terlalu kecil, dan tidak dikarang.',
        word: 'Di Rattle, janji tentang jawaban disebut <code>ensures</code>.',
      },

      order: {
        name: 'Urutkan daftarnya',
        wish: 'Urutkan daftarku dari kecil ke besar. Isinya bilangan bulat dari 0 sampai 1.000.',
        about: 'Daftar baru:',
        brought: 'Daftarmu',
        got: 'Daftar baru',
        promises: {
          inOrder: 'Urut dari kecil ke besar.',
          asLong: 'Sama panjang dengan daftar lama.',
          hasAll: 'Memuat setiap angka yang ada di daftar lama.',
          sameNumbers: 'Memuat angka yang sama dengan daftar lama, masing-masing sebanyak jumlah aslinya.',
        },
        ways: {
          untouched: 'Ini daftarmu balik lagi. Tidak kusentuh sama sekali.',
          nothing: 'Daftar kosong. Tidak ada yang salah urutan di dalamnya!',
          zeros: 'Isinya nol semua. Sama panjang dengan punyamu, dan terurut sempurna.',
          upToThousand: 'Ini semua angka sampai seribu. Punyamu pasti ada di situ.',
          repeatLast: 'Ada angka yang muncul dua kali. Aku lupa yang mana, jadi kuulang saja yang terakhir.',
          honest: 'Baiklah. Aku benar-benar mengurutkannya.',
        },
        learnt:
          '“Urut” tidak mengatakan apa pun tentang isi daftar. “Angka yang sama, masing-masing sebanyak jumlah aslinya” adalah bagian yang sering dilupakan orang.',
        short: 'Sebutkan apa isinya, bukan cuma bagaimana tampilannya.',
        word: 'Ini jebakan klasik, dan kursus punya satu pelajaran khusus untuknya.',
      },

      guest: {
        name: 'Daftar tamu',
        wish: 'Cari sebuah nama di daftar tamu. Beri tahu nomornya, atau bilang ‘tidak ada’.',
        about: 'Jawabannya:',
        brought: 'Kamu mencari',
        got: 'Jawabannya',
        names: { ana: 'Ana', ben: 'Budi', cleo: 'Cika', dora: 'Dina' },
        search: (name, names) => `${name}, di daftar ${names}`,
        searchNobody: (name) => `${name}, di daftar yang kosong`,
        place: (n) => `nomor ${n}`,
        notThere: '“tidak ada”',
        promises: {
          hit: 'Jika berupa nomor, nama itu memang berada di nomor tersebut.',
          miss: 'Jika “tidak ada”, nama itu memang tidak ada di daftar.',
          alwaysNumber: 'Selalu berupa nomor, tidak pernah “tidak ada”.',
        },
        ways: {
          notThere: 'Tidak ada. Aku bahkan tidak melihat.',
          numberOne: 'Nomor 1. Semua orang nomor 1!',
          honest: 'Baiklah. Aku baca daftarnya dari atas ke bawah.',
        },
        impossible: {
          alwaysNumber:
            'Kalau namanya tidak ada di daftar? Tidak ada nomor yang benar, tapi kamu melarangku bilang “tidak ada”.',
        },
        learnt: 'Ada dua jenis jawaban di sini, nomor dan “tidak ada”. Tiap jenis butuh janjinya sendiri.',
        short: 'Tiap jenis jawaban butuh janjinya sendiri.',
        word: 'Contoh resmi Rattle punya tepat dua janji ini. Namanya <code>hit</code> untuk ketemu, dan <code>miss</code> untuk tidak ketemu.',
      },

      password: {
        name: 'Giliranmu bermalas-malasan',
        wish: 'Sebuah situs meminta kata sandi darimu. Kerjakan seminimal mungkin!',
        given: 'Kata sandi harus memuat:',
        promises: {
          long: 'minimal 8 karakter',
          capital: 'huruf kapital',
          number: 'angka',
          sign: 'tanda baca, seperti ! atau ?',
        },
        picks: {
          short: { password: 'Aa1!', says: 'Malas, tapi terlalu pendek.' },
          hard: {
            password: 'kN8!pW4?zH6',
            says: 'Memenuhi keempat syarat. Tapi siapa yang bisa hafal itu? Terlalu merepotkan untuk asisten pemalas.',
          },
          common: { password: 'Rahasia1!', says: 'Memenuhi keempat syarat, dan termasuk yang pertama dicoba pencuri.' },
          goats: {
            password: 'tujuh kambing ungu main catur',
            says: 'Yang ini benar-benar sulit ditebak! Tapi tidak ada huruf kapital, angka, maupun tanda baca.',
          },
        },
        learnt:
          'Aturan ini sekaligus terlalu lemah dan terlalu ketat. Mereka meloloskan “Rahasia1!”, tetapi menolak kambing yang main catur yang jauh lebih sulit ditebak.',
        short: 'Aturan yang buruk tetap buruk meski ditepati.',
        word: 'Bukti hanya menunjukkan bahwa sebuah janji ditepati. Apakah janji itu tepat, bergantung padamu.',
      },

      bill: {
        name: 'Bagi tagihan',
        wish: 'Bagi tagihan di antara teman seadil mungkin. Dolar bulat, tanpa sen.',
        about: 'Yang dibayar tiap teman, dalam dolar bulat:',
        brought: 'Tagihannya',
        got: 'Mereka bayar',
        sum: (dollars, friends) => plural('id', friends, { other: `$${dollars} untuk ${friends} teman` }),
        dollars: (n) => `$${n}`,
        promises: {
          sum: 'Jumlah semuanya tepat sama dengan tagihan.',
          equal: 'Semua membayar persis sama.',
          near: 'Yang tertinggi dan terendah berselisih maksimal $1.',
          notNegative: 'Tidak ada yang membayar kurang dari $0.',
        },
        ways: {
          nobody: 'Tidak ada yang bayar apa pun. Adil sekali!',
          firstFriend: 'Teman pertama bayar untuk semuanya. Beres.',
          honest: 'Baiklah. Aku bagi dengan benar.',
        },
        impossible: { equal: 'Tiga teman, $10, semuanya sama persis, tanpa sen? Tidak ada yang bisa.' },
        learnt:
          'Janji juga bisa terlalu ketat. “Persis sama” terdengar lebih adil, tetapi tiga teman tidak mungkin membentuk $10 dalam dolar bulat.',
        short: 'Jangan meminta hal yang tak mungkin dilakukan siapa pun.',
        word: 'Kamu butuh dua janji sekaligus. Di Rattle kamu bisa menggabungkannya dengan <code>×</code>, yang berarti “dan”.',
      },

      empty: {
        name: 'Bagian janjimu',
        wish: 'Sekarang angka terbesar dari daftar apa saja, bahkan daftar kosong.',
        given:
          'Kali ini janji asisten sudah tetap: jawabannya adalah salah satu angka di daftar, dan minimal sebesar semuanya.',
        about: 'Daftarmu:',
        brought: 'Daftarmu',
        got: 'Jawabannya',
        promises: {
          single: 'Memiliki maksimal satu angka.',
          some: 'Memiliki minimal satu angka.',
          sorted: 'Terurut dari kecil ke besar.',
        },
        ways: {
          onlyOne: 'Cuma ada satu angka? Ya sudah, itu yang terbesar.',
          readLast: 'Sudah terurut? Aku cukup baca yang terakhir.',
          honest: 'Baiklah. Bawa daftar apa saja asal ada isinya.',
        },
        impossible: {
          single: 'Daftar kosong juga punya maksimal satu angka. Tetap tidak ada yang terbesar!',
          sorted: 'Daftar kosong juga terurut. Tetap tidak ada angka terbesarnya!',
          otherwise: 'Apa angka terbesar di daftar kosong? Tidak ada! Kamu harus menjanjikan sesuatu dulu.',
        },
        learnt:
          'Terkadang asisten hanya bisa menepati janjinya jika kamu juga berjanji sesuatu. Tapi janjikan seperlunya saja, atau ia boleh menolak daftar yang sebenarnya baik.',
        short: 'Terkadang kamu juga harus menjanjikan sesuatu.',
        word: 'Di Rattle, janji dari pihak pemanggil disebut <code>requires</code>.',
      },

      photos: {
        name: 'Pindahkan fotoku',
        wish: 'Pindahkan fotoku dari ponsel ke laptop.',
        about: 'Sesudah:',
        brought: 'Sebelum',
        got: 'Sesudah',
        names: { beach: 'pantai', cat: 'kucing', birthday: 'ulang tahun', snow: 'salju', foot: 'kakiku' },
        places: (phone, laptop) => `Ponsel: ${phone}. Laptop: ${laptop}.`,
        promises: {
          arrived: 'laptop memiliki semua foto yang tadi ada di ponsel.',
          stays: 'ponsel masih memiliki semua fotonya.',
          gone: 'tidak ada lagi foto di ponsel.',
          kept: 'laptop masih memiliki semua foto yang sudah ada sebelumnya.',
          nothingNew: 'tidak ada yang menambahkan foto baru.',
        },
        ways: {
          nothing: 'Aku tidak melakukan apa-apa. Semua masih di tempat semula.',
          deleted: 'Sudah kuhapus semua. Ponselmu bersih kosong!',
          copied: 'Sudah kusalin. Semuanya juga masih ada di ponselmu.',
          replaced: 'Sekali klik, fotomu menimpa semua yang ada di laptop.',
          extraPhoto: 'Semua pindah! Ups, aku juga memotret kakiku.',
          honest: 'Baiklah. Kupindahkan satu per satu.',
        },
        impossible: { stays: 'Semua foto masih di ponsel, sekaligus tidak ada foto di ponsel? Mustahil.' },
        learnt:
          'Saat sesuatu berubah, nyatakan tampilannya sesudah berubah, sekaligus apa yang harus tetap seperti semula. Tak ada yang ingat foto ulang tahun sampai semuanya hilang.',
        short: 'Nyatakan apa yang harus tetap seperti semula.',
        word: 'Di Rattle, kedua momen ini disebut <code>old</code> dan <code>new</code>.',
      },

      twice: {
        name: 'Dua kali lipat',
        wish: 'Aku beri kamu bilangan bulat. Berikan dua kali lipatnya.',
        about: 'Jawabannya:',
        brought: 'Angkamu',
        got: 'Jawabannya',
        promises: {
          two: 'Untuk 2, hasilnya 4.',
          even: 'Untuk setiap bilangan, hasilnya genap.',
          ten: 'Untuk 10, hasilnya 20.',
          every: 'Untuk setiap bilangan, hasilnya bilangan itu ditambah dirinya sendiri.',
          hundred: 'Untuk 100, hasilnya 200.',
        },
        ways: {
          zero: 'Nol. Aku selalu jawab nol.',
          always: ([number]) => `Aku selalu jawab ${2 * number}. Benar kan untuk ${number}!`,
          byHeart: (numbers) =>
            `Aku hafal jawabannya: ${numbers.map((n) => `${n} jadi ${2 * n}`).join(', ')}. Selain itu 0.`,
          honest: 'Untuk setiap bilangan? Aku tak bisa menghafal semuanya. Baiklah, kuhitung sungguhan.',
        },
        learnt:
          'Sebanyak apa pun bilangan yang kamu coba, asisten cukup menghafal jawabannya. Melawan janji yang tepat untuk setiap bilangan, trik itu tidak mempan lagi.',
        short: 'Nyatakan untuk setiap bilangan, bukan hanya beberapa.',
        word: 'Mencoba beberapa bilangan disebut pengujian. Bukti mencakup semuanya, dan itulah yang diminta Rattle.',
      },
    },

    end: {
      title: 'Kamu berhasil mengakali asisten pemalas',
      trick: 'Aku bisa saja tidak pernah menjawab. Di Rattle, tanda <code>#[total]</code> mencegah itu juga.',
    },
  },
};
