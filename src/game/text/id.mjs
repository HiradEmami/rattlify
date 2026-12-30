// Semua teks permainan Stampede!
// Tidak diterjemahkan: Stampede!, Ra, Rattle, serta kode: x, a + b, if, u8, %, ≤, ≢, ≡, ×, cross, stampede.
import { plural } from '../../shared/plural.mjs';

export default {
  language: 'Bahasa',

  title: 'Stampede! Permainan tentang bukti',
  description:
    'Angka-angka menyerbu di jalan. Ketuk yang melanggar aturan sebelum sampai ke jembatan. Hingga 256 datang sekaligus, dan hanya bukti yang bisa membantu.',

  intro: 'Ketuk angka yang melanggar aturan, <span>sebelum sampai ke jembatan.</span>',
  play: 'Main',
  endlessRounds: 'Ronde tanpa akhir',
  puzzles: 'Atau main teka-teki santai',
  startPage: 'Halaman awal',

  noScript: { why: 'Permainan ini butuh JavaScript, dan saat ini nonaktif di perambanmu.', link: 'Ke halaman awal' },

  labels: { canvas: 'Jalan menuju jembatan, dengan pelari bernomor', otherPages: 'Halaman lain', pause: 'Jeda' },

  script: {
    sound: 'Suara',
    slower: 'Pelari lebih lambat',
    best: (score) => `Skor terbaikmu ${score}.`,

    prove: {
      button: 'Buktikan!',
      done: 'Terbukti',
      ready: 'Buktikan',
      notReady: (written, all) => `Buktikan. ${written} dari ${all} bagian bukti sudah ditulis`,
    },

    planks: (left, all) => `${left} dari ${all} papan tersisa`,
    across: (n) => `${n} lewat`,

    rules: {
      small: {
        title: (n) => `Lebih kecil dari ${n}`,
        road: (n) => `di bawah ${n}`,
        no: (x, n) => `${x} tidak lebih kecil dari ${n}.`,
        yes: (x, n) => `${x} lebih kecil dari ${n}.`,
        explain: (n) => `x adalah angka pada pelari. Jembatan mensyaratkan x lebih kecil dari ${n}.`,
      },
      upto: {
        title: (n) => `${n} atau lebih kecil`,
        road: (n) => `maks ${n}`,
        no: (x, n) => `${x} lebih besar dari ${n}.`,
        yes: (x, n) => `${x} lebih kecil dari ${n}.`,
        allowedNow: (n) => `Sekarang ${n} boleh lewat.`,
        equal: (n) => `${n} tidak lebih besar dari ${n}.`,
        explain: (n) => `≤ berarti “lebih kecil atau sama dengan”, jadi ${n} juga boleh lewat.`,
      },
      not: {
        title: (n) => `Angka apa saja selain ${n}`,
        road: (n) => `bukan ${n}`,
        no: (n) => `${n} adalah satu-satunya angka yang tidak boleh lewat.`,
        yes: (x, n) => `${x} bukan ${n}.`,
        explain: (n) => `≢ berarti “bukan”. Hanya ${n} yang harus ditahan.`,
      },
      even: {
        title: 'Hanya bilangan genap',
        road: 'genap',
        no: (x) => `${x} adalah ganjil.`,
        yes: (x) => `${x} adalah genap.`,
        explain:
          'Bilangan genap berakhiran 0, 2, 4, 6, atau 8. % adalah sisa bagi: 7 % 2 adalah 1, dan 8 % 2 adalah 0. ≡ berarti “sama dengan”.',
      },
      tens: {
        title: 'Hanya 0, 10, 20 …',
        road: '0, 10, 20 …',
        no: (x, digit) => `${x} berakhiran ${digit}, bukan 0.`,
        yes: (x) => `${x} berakhiran 0.`,
        zero: '0 % 10 adalah 0.',
        explain:
          'Angka ini berakhiran 0. % adalah sisa bagi: 25 % 10 adalah 5, dan 30 % 10 adalah 0. ≡ berarti “sama dengan”.',
      },
      between: {
        title: (a, b) => `Dari ${a} sampai ${b}`,
        road: (a, b) => `${a}–${b}`,
        tooSmall: (x, a) => `${x} lebih kecil dari ${a}.`,
        tooBig: (x, b) => `${x} lebih besar dari ${b}.`,
        yes: (x, a, b) => `${x} ada di antara ${a} dan ${b}.`,
        explain: '× di antara dua aturan berarti “dan”. Keduanya harus benar.',
      },
      place: {
        title: (last) => `Posisi 0 sampai ${last}`,
        road: (last) => `0–${last}`,
        no: (i, last) => `Tidak ada posisi ${i}, yang terakhir adalah ${last}.`,
        yes: (i) => `Posisi ${i} ada di daftar.`,
        explain: (count, last) => {
          const inWords = { 3: 'tiga', 4: 'empat', 5: 'lima', 6: 'enam', 7: 'tujuh' }[count];
          return `Pelari punya nomor posisi, angka tebal di bawah kotak. Kita mulai dari 0, jadi terakhir dari ${inWords} posisi adalah ${last}.`;
        },
      },
      sum: {
        title: 'Jika dijumlah, maksimal 255',
        road: 'maks 255',
        no: (a, b, sum) => `${a} + ${b} adalah ${sum}, lebih dari 255.`,
        yes: (a, b, sum) => `${a} + ${b} cuma ${sum}.`,
        explain: 'Tiap pelari punya dua angka. u8 mentok di 255, jadi jika a + b lebih besar, tidak muat.',
      },
      order: {
        title: 'Yang pertama tidak lebih besar',
        road: 'low, high',
        no: (a, b) => `${a} lebih besar dari ${b}.`,
        yes: (a, b) => `${a} lebih kecil dari ${b}.`,
        equal: (a) => `${a} dan ${a} sama, itu tidak masalah.`,
        explain: 'Tiap pelari membawa dua angka, low dan high. ≤ membolehkan yang sama lewat.',
      },
      nobody: {
        title: 'Lebih kecil dari 0',
        road: 'di bawah 0',
        no: (x) => `${x} tidak lebih kecil dari 0. Tak ada yang bisa.`,
        explain: 'Pikir dulu sebelum mengetuk. Siapa yang boleh lewat?',
        after:
          'Tak ada yang bisa lewat. Aturan yang tak bisa ditepati siapa pun tidak berguna, meski buktinya sempurna.',
      },
      everybody: {
        title: '255 atau lebih kecil',
        road: 'maks 255',
        yes: (x) => `${x} boleh lewat. u8 tidak pernah lebih besar dari 255.`,
        explain: 'Pikir dulu sebelum mengetuk. x adalah u8, jadi nilainya 0 sampai 255.',
        after: 'Semua boleh lewat: u8 tak pernah melebihi 255. Aturan itu tidak meminta apa-apa.',
      },
    },

    pops: {
      close: (points) => `Nyaris! +${points}`,
      saved: (points) => `Hampir! +${points}`,
      double: (points) => `Ganda! +${points}`,
      strike: (points) => `Telak! +${points}`,
      oops: 'Ups!',
      lazy: (points) => `Cukup baik! +${points}`,
      turnBack: (n, points) => plural('id', n, { other: `${n} putar balik! +${points}` }),
    },

    say: {
      stop42: { tap: 'Hentikan 42! Ketuk dia.', keys: 'Hentikan 42! Tekan ↓.' },
      let3Cross: 'Ya! Sekarang 3. Lebih kecil dari 10, biarkan lewat.',
      keep3: 'Jangan, biarkan 3 lewat! Dia lebih kecil dari 10.',
      lessonDone: 'Bagus! Tiap ketukan memberiku waktu menulis bukti. Hentikan yang melanggar!',

      waves: [
        'Ketuk semua yang melanggar aturan!',
        'Kena di garis kuning untuk poin lebih tinggi!',
        'Yang kamu ketuk menjatuhkan pelanggar di belakangnya.',
        'Lihat angka terakhirnya.',
        'Hati-hati, sebagian pindah jalur.',
      ],

      proofAsGift: 'Buktiku siap! Dan itu mereka datang…',
      tooMany: { tap: 'Terlalu banyak! Tekan “Buktikan”.', keys: 'Terlalu banyak! Tekan spasi.' },
      proofReady: { tap: 'Buktiku siap. Tekan “Buktikan”!', keys: 'Buktiku siap. Tekan spasi!' },
      proofStillReady: { tap: 'Buktiku masih siap. Tekan “Buktikan”!', keys: 'Buktiku masih siap. Tekan spasi!' },
      proved: 'Terbukti! Cuma angka benar yang lolos “if” baru. Ketuk mereka untuk poin ekstra!',

      sorry: (number, why) => `Maaf, ${number}! ${why}`,
      unchecked: (why) => `Jembatan tidak memeriksa. ${why}`,
      hidden: 'Tunggu! Aku belum bisa melihat angkanya.',

      lazy: (points) => `Yang lambat tadi boleh lewat. ${points} poin karena menunggu!`,
      boxesFell: (last) => `Kotak jatuh! Sekarang posisi terakhir ${last}.`,

      wellDone: ['Kerja bagus!', 'Mantap!', 'Jembatannya masih utuh!'],
      didNotLook: 'Lihat? Aku bahkan tidak melihat satu pun dari mereka.',
      mendedPlank: 'Aku sudah memperbaiki satu papan untukmu.',
      mendedCracks: 'Aku sudah menambal retakannya.',
      mendedRound: 'Tanpa kesalahan! Jadi aku perbaiki sesuatu.',

      allAtOnce: 'Semua 256 sekaligus! Cepat, ketuk!',
      smallerThan200: (x) => `${x} lebih kecil dari 200!`,
      stop: (caught) => `Stop! Kamu menangkap ${caught} dari 56. Tak ada yang sanggup manual. Buktikan!`,
      openRoad: 'Terbukti! “if” menyuruh yang salah pulang. Tak ada yang perlu berjaga.',
    },

    cards: {
      sign: {
        over: 'Jembatan butuh',
        mayCross: 'Boleh lewat',
        tapIt: 'Ketuk!',
        keys: 'Tombol: ← ↓ → pukul pelari terdepan di jalur. Spasi untuk “Buktikan”.',
        go: 'Mulai!',
      },
      pause: {
        title: 'Dijeda',
        rules:
          'Ketuk pelari yang melanggar aturan. Poin terbanyak didapat di garis kuning. Salah ketuk membuat papan retak.',
        proof: 'Tiap ketukan memberi Ra waktu menulis bukti. Saat siap, tekan “Buktikan”.',
        keys: 'Tombol: ← ↓ → pukul pelari terdepan di jalur. Spasi untuk “Buktikan”, P untuk jeda.',
        goOn: 'Lanjutkan',
        stop: 'Akhiri permainan',
      },
      lost: {
        title: 'Jembatan runtuh',
        tappedGoodOne: (why) => `Kamu mengetuk angka yang benar. ${why}`,
        again: (wave) => `Coba gelombang ${wave} lagi`,
        back: 'Kembali ke awal',
        newBest: (round) => `Skor terbaik baru! Kamu mencapai ronde ${round}.`,
        notBest: (round, missing, points) =>
          plural('id', missing, {
            other: `Kamu mencapai ronde ${round}. Kurang ${points} poin lagi untuk rekor baru!`,
          }),
        playAgain: 'Main lagi',
      },

      big: {
        ready:
          'Kamu jago juga! Tapi u8 bisa berupa angka apa saja dari 0 sampai 255, dan kini semua 256 datang <strong>sekaligus</strong>.',
        start: 'Majulah!',
      },
      fail: {
        stamp: 'Tidak bisa dibangun',
        why: '<code>cross</code> butuh <code>x &lt; 200</code>, dan pemanggilnya harus memastikan itu. <code>stampede</code> tidak: ia menerima x apa saja. Jadi proses build berhenti, dan program seperti ini tak pernah berjalan.',
        check: 'Periksa dulu dengan “if”',
      },
      builds: {
        stamp: 'Bisa dibangun',
        why: 'Di dalam <code>if</code>, x selalu lebih kecil dari 200. Itulah alasannya, dan bukti hanya membutuhkannya sekali untuk semua 256 angka, sebelum siapa pun berlari.',
        open: 'Buka jalannya!',
      },
      end: {
        title: 'Semua 200 berhasil lewat!',
        missed: (watched, missed) => {
          const runners = plural('id', watched, { other: `${watched} pelari` });
          const badOnes = plural('id', missed, { other: `${missed} pelanggar` });
          return `Kamu mengawasi ${runners} secara manual dan meloloskan ${badOnes}.`;
        },
        stopped: (watched, stopped) => {
          const runners = plural('id', watched, { other: `${watched} pelari` });
          const goodOnes = plural('id', stopped, { other: `${stopped} pelari benar` });
          return `Kamu mengawasi ${runners} secara manual tanpa meloloskan pelanggar, tapi menghentikan ${goodOnes}.`;
        },
        perfect: (watched) => {
          const runners = plural('id', watched, { other: `${watched} pelari` });
          return `Kamu mengawasi ${runners} secara manual tanpa satu pun terlewat. Mata yang tajam!`;
        },
        caughtAll:
          'Kamu bahkan menangkap semua 56 pelanggar di ronde terakhir. Hebat! Dengan “if”, tak ada yang perlu melakukannya.',
        caughtSome: (caught, rest) =>
          `Di ronde terakhir kamu menangkap ${caught} dari 56 pelanggar. “if” menyuruh ${rest} sisanya pulang, tanpa perlu diawasi.`,
        caughtNone: 'Di ronde terakhir “if” menyuruh semua 56 pelanggar pulang, tanpa perlu diawasi.',
        proof: (lastRound) =>
          `${lastRound} Ra membuktikannya sebelum siapa pun berlari. Bukti yang sama berlaku untuk miliaran pelari.`,
        inARow: 'Beruntun terbanyak',
        keepGoing: 'Lanjut main',
        learn: 'Belajar Rattle',
      },

      pick: {
        over: (round) => `Ronde ${round}`,
        title: 'Pilih rambu yang mana?',
        faster: 'Setiap ronde makin cepat. Setelah satu ronde tanpa salah, aku perbaiki satu papan.',
        normal: 'Poin normal',
        double: 'Poin ganda',
        stop: 'Berhenti di sini',
      },

      score: 'Skor',
      bestScore: 'Skor terbaikmu',
    },

    copy: {
      button: 'Salin hasilku',
      done: 'Disalin',
      failed: 'Gagal menyalin',
      lost: (score, round, number) =>
        `Aku dapat ${score} poin dan sampai ronde ${round} di Stampede! Lalu ${number} mengalahkanku. Bisa kalahkan aku?`,
      won: (watched, missed) =>
        `Aku mengawasi ${watched} pelari di Stampede! dan meloloskan ${missed}. Bukti tidak mengawasi satu pun dan tidak meloloskan satu pun.`,
    },
  },
};
