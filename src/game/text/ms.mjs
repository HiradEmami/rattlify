// Teks permainan Stampede! dalam bahasa Melayu. Nama Stampede!, Ra dan Rattle serta kod kekal seperti asal.
import { plural } from '../../shared/plural.mjs';

export default {
  language: 'Bahasa',

  title: 'Stampede! Permainan tentang bukti',
  description:
    'Nombor merempuh turun di jalan. Ketik yang melanggar peraturan sebelum tiba di jambatan. Sehingga 256 datang serentak, dan hanya bukti dapat membantu.',

  intro: 'Ketik nombor yang melanggar peraturan, <span>sebelum ia tiba di jambatan.</span>',
  play: 'Main',
  endlessRounds: 'Pusingan tanpa henti',
  puzzles: 'Teka-teki tenang sahaja',
  startPage: 'Halaman mula',

  noScript: {
    why: 'Permainan ini memerlukan JavaScript, tetapi ia dimatikan dalam pelayar anda.',
    link: 'Pergi ke halaman mula',
  },

  labels: { canvas: 'Jalan ke jambatan, dengan pelari bernombor', otherPages: 'Halaman lain', pause: 'Jeda' },

  script: {
    sound: 'Bunyi',
    slower: 'Pelari lebih perlahan',
    best: (score) => `Skor terbaik anda ialah ${score}.`,

    prove: {
      button: 'Buktikan!',
      done: 'Terbukti',
      ready: 'Buktikan',
      notReady: (written, all) => `Buktikan. ${written} daripada ${all} bahagian bukti telah ditulis`,
    },

    planks: (left, all) => `${left} daripada ${all} papan tinggal`,
    across: (n) => `${n} melintas`,

    rules: {
      small: {
        title: (n) => `Lebih kecil daripada ${n}`,
        road: (n) => `bawah ${n}`,
        no: (x, n) => `${x} tidak lebih kecil daripada ${n}.`,
        yes: (x, n) => `${x} lebih kecil daripada ${n}.`,
        explain: (n) => `x ialah nombor pada pelari. Jambatan memerlukan x lebih kecil daripada ${n}.`,
      },
      upto: {
        title: (n) => `${n} atau lebih kecil`,
        road: (n) => `hingga ${n}`,
        no: (x, n) => `${x} lebih besar daripada ${n}.`,
        yes: (x, n) => `${x} lebih kecil daripada ${n}.`,
        allowedNow: (n) => `${n} kini dibenarkan.`,
        equal: (n) => `${n} tidak lebih besar daripada ${n}.`,
        explain: (n) => `≤ bermaksud “lebih kecil atau sama”, jadi ${n} juga boleh melintas.`,
      },
      not: {
        title: (n) => `Sebarang nombor kecuali ${n}`,
        road: (n) => `bukan ${n}`,
        no: (n) => `${n} ialah satu-satunya nombor yang tidak boleh melintas.`,
        yes: (x, n) => `${x} bukan ${n}.`,
        explain: (n) => `≢ bermaksud “bukan”. Hanya ${n} perlu dihalang.`,
      },
      even: {
        title: 'Nombor genap sahaja',
        road: 'genap',
        no: (x) => `${x} ialah nombor ganjil.`,
        yes: (x) => `${x} ialah nombor genap.`,
        explain:
          'Nombor genap berakhir dengan 0, 2, 4, 6 atau 8. % ialah baki bahagi: 7 % 2 ialah 1, 8 % 2 ialah 0. ≡ bermaksud “sama dengan”.',
      },
      tens: {
        title: 'Hanya 0, 10, 20 …',
        road: '0, 10, 20 …',
        no: (x, digit) => `${x} berakhir dengan ${digit}, bukan 0.`,
        yes: (x) => `${x} berakhir dengan 0.`,
        zero: '0 % 10 ialah 0.',
        explain:
          'Nombor ini berakhir dengan 0. % ialah baki bahagi: 25 % 10 ialah 5, 30 % 10 ialah 0. ≡ bermaksud “sama dengan”.',
      },
      between: {
        title: (a, b) => `Dari ${a} hingga ${b}`,
        road: (a, b) => `${a} ke ${b}`,
        tooSmall: (x, a) => `${x} lebih kecil daripada ${a}.`,
        tooBig: (x, b) => `${x} lebih besar daripada ${b}.`,
        yes: (x, a, b) => `${x} berada dari ${a} hingga ${b}.`,
        explain: '× di antara dua peraturan bermaksud “dan”. Kedua-duanya mesti benar.',
      },
      place: {
        title: (last) => `Tempat 0 hingga ${last}`,
        road: (last) => `0 ke ${last}`,
        no: (i, last) => `Tiada tempat ${i}, yang terakhir ialah ${last}.`,
        yes: (i) => `Tempat ${i} ada dalam senarai.`,
        explain: (count, last) => {
          const inWords = { 3: 'tiga', 4: 'empat', 5: 'lima', 6: 'enam', 7: 'tujuh' }[count];
          return `Pelari membawa nombor tempat, yang tebal di bawah kotak. Kita kira dari 0, jadi tempat terakhir bagi ${inWords} tempat ialah ${last}.`;
        },
      },
      sum: {
        title: 'Jumlahnya 255 atau kurang',
        road: 'hingga 255',
        no: (a, b, sum) => `${a} + ${b} ialah ${sum}, melebihi 255.`,
        yes: (a, b, sum) => `${a} + ${b} hanyalah ${sum}.`,
        explain: 'Setiap pelari ada dua nombor. u8 berakhir pada 255, jadi jika a + b lebih besar, ia tidak muat.',
      },
      order: {
        title: 'Yang pertama tidak lebih besar',
        road: 'low, high',
        no: (a, b) => `${a} lebih besar daripada ${b}.`,
        yes: (a, b) => `${a} lebih kecil daripada ${b}.`,
        equal: (a) => `${a} dan ${a} sama, dan itu dibenarkan.`,
        explain: 'Setiap pelari ada dua nombor, low dan high. ≤ membenarkan yang sama melintas.',
      },
      nobody: {
        title: 'Lebih kecil daripada 0',
        road: 'bawah 0',
        no: (x) => `${x} tidak lebih kecil daripada 0. Tiada satu pun.`,
        explain: 'Fikir sebelum mengetik. Siapa yang boleh melintas di sini?',
        after:
          'Tiada siapa dapat melintas. Peraturan yang mustahil dipatuhi tidak berguna, walaupun buktinya sempurna.',
      },
      everybody: {
        title: '255 atau lebih kecil',
        road: 'hingga 255',
        yes: (x) => `${x} dibenarkan. u8 tidak pernah melebihi 255.`,
        explain: 'Fikir sebelum mengetik. x ialah u8, jadi nilainya dari 0 hingga 255.',
        after: 'Semua boleh melintas: u8 tidak pernah melebihi 255. Peraturan itu tidak meminta apa-apa.',
      },
    },

    pops: {
      close: (points) => `Hampir! +${points}`,
      saved: (points) => `Fuh! +${points}`,
      double: (points) => `Berganda! +${points}`,
      strike: (points) => `Hebat! +${points}`,
      oops: 'Alamak!',
      lazy: (points) => `Cukup baik! +${points}`,
      turnBack: (n, points) => plural('ms', n, { other: `${n} patah balik! +${points}` }),
    },

    say: {
      stop42: { tap: 'Hentikan 42! Ketiknya.', keys: 'Hentikan 42! Tekan ↓.' },
      let3Cross: 'Ya! Sekarang 3. Ia lebih kecil daripada 10, biarkan ia lalu.',
      keep3: 'Jangan, biar 3 lalu! Ia lebih kecil daripada 10.',
      lessonDone: 'Bagus! Setiap ketikan beri saya masa menulis bukti. Hentikan yang salah!',

      waves: [
        'Ketik sesiapa yang melanggar peraturan!',
        'Ketik di jalur kuning untuk lebih banyak mata!',
        'Yang anda ketik akan menjatuhkan pelanggar di belakangnya.',
        'Lihat digit terakhir.',
        'Awas, sesetengahnya menukar lorong.',
      ],

      proofAsGift: 'Bukti saya sudah siap! Dan mereka datang …',
      tooMany: { tap: 'Terlalu ramai! Tekan “Buktikan”.', keys: 'Terlalu ramai! Tekan kekunci ruang.' },
      proofReady: { tap: 'Bukti saya siap. Tekan “Buktikan”!', keys: 'Bukti saya siap. Tekan kekunci ruang!' },
      proofStillReady: {
        tap: 'Bukti saya masih siap. Tekan “Buktikan”!',
        keys: 'Bukti saya masih siap. Tekan kekunci ruang!',
      },
      proved: 'Terbukti! Hanya nombor betul melepasi “if” baharu. Ketik untuk mata tambahan!',

      sorry: (number, why) => `Maaf, ${number}! ${why}`,
      unchecked: (why) => `Jambatan tidak menyemak. ${why}`,
      hidden: 'Tunggu! Saya belum nampak nombornya.',

      lazy: (points) => `Yang perlahan itu dibenarkan. ${points} mata kerana menunggu!`,
      boxesFell: (last) => `Kotak terjatuh! Kini tempat terakhir ialah ${last}.`,

      wellDone: ['Syabas!', 'Kerja bagus!', 'Jambatan masih utuh!'],
      didNotLook: 'Lihat? Saya tidak pandang satu pun daripada mereka.',
      mendedPlank: 'Saya baiki satu papan untuk anda.',
      mendedCracks: 'Saya baiki retakan itu.',
      mendedRound: 'Tiada kesilapan! Jadi saya baiki sesuatu.',

      allAtOnce: 'Semua 256 serentak! Cepat, ketik!',
      smallerThan200: (x) => `${x} lebih kecil daripada 200!`,
      stop: (caught) => `Berhenti! Anda tahan ${caught} daripada 56. Tiada siapa mampu. Buktikan!`,
      openRoad: 'Terbukti! “if” menghantar yang salah pulang. Tiada siapa perlu berkawal.',
    },

    cards: {
      sign: {
        over: 'Jambatan memerlukan',
        mayCross: 'Boleh melintas',
        tapIt: 'Ketik!',
        keys: 'Kekunci: ← ↓ → ketik pelari pertama dalam lorong. Ruang ialah “Buktikan”.',
        go: 'Mula!',
      },
      pause: {
        title: 'Dijeda',
        rules:
          'Ketik pelari yang melanggar peraturan. Anda dapat mata tertinggi di jalur kuning. Ketikan salah meretakkan papan.',
        proof: 'Setiap ketikan memberi Ra masa menulis bukti. Apabila siap, tekan “Buktikan”.',
        keys: 'Kekunci: ← ↓ → ketik pelari pertama dalam lorong. Ruang ialah “Buktikan”, P untuk jeda.',
        goOn: 'Teruskan',
        stop: 'Hentikan permainan ini',
      },
      lost: {
        title: 'Jambatan sudah musnah',
        tappedGoodOne: (why) => `Anda terketik yang betul. ${why}`,
        again: (wave) => `Cuba gelombang ${wave} semula`,
        back: 'Kembali ke permulaan',
        newBest: (round) => `Skor terbaik baharu! Anda sampai ke pusingan ${round}.`,
        notBest: (round, missing, points) =>
          plural('ms', missing, {
            other: `Anda sampai ke pusingan ${round}. Hanya ${points} mata lagi untuk skor terbaik baharu!`,
          }),
        playAgain: 'Main lagi',
      },

      big: {
        ready:
          'Anda memang cekap! Tetapi u8 boleh jadi sebarang nombor dari 0 hingga 255, dan kini semua 256 datang <strong>serentak</strong>.',
        start: 'Mari kita hadapi!',
      },
      fail: {
        stamp: 'Ini tidak dapat dibina',
        why: '<code>cross</code> memerlukan <code>x &lt; 200</code>, dan pemanggilnya mesti memastikannya. <code>stampede</code> tidak berbuat begitu: ia menerima sebarang x. Jadi binaan terhenti, dan program begini tidak pernah bermula.',
        check: 'Semak dahulu dengan “if”',
      },
      builds: {
        stamp: 'Ini dapat dibina',
        why: 'Di dalam <code>if</code>, x sentiasa lebih kecil daripada 200. Itulah sebabnya, dan bukti hanya memerlukannya sekali bagi kesemua 256 nombor, sebelum sesiapa berlari.',
        open: 'Buka jalan!',
      },
      end: {
        title: 'Kesemua 200 berjaya!',
        missed: (watched, missed) => {
          const runners = plural('ms', watched, { other: `${watched} pelari` });
          const badOnes = plural('ms', missed, { other: `${missed} pelanggar` });
          return `Anda mengawasi ${runners} secara manual dan membiarkan ${badOnes} terlepas.`;
        },
        stopped: (watched, stopped) => {
          const runners = plural('ms', watched, { other: `${watched} pelari` });
          const goodOnes = plural('ms', stopped, { other: `${stopped} pelari betul` });
          return `Anda mengawasi ${runners} secara manual tanpa melepaskan pelanggar, tetapi anda menghentikan ${goodOnes}.`;
        },
        perfect: (watched) => {
          const runners = plural('ms', watched, { other: `${watched} pelari` });
          return `Anda mengawasi ${runners} secara manual dan tidak terlepas satu pun. Tajam mata anda!`;
        },
        caughtAll:
          'Anda bahkan berjaya menahan kesemua 56 pelanggar pada pusingan terakhir. Hebat! Dengan “if”, tiada siapa perlu bersusah payah.',
        caughtSome: (caught, rest) =>
          `Pada pusingan terakhir, anda menahan ${caught} daripada 56 pelanggar. “if” menghantar baki ${rest} pulang, dan tiada siapa perlu berkawal.`,
        caughtNone:
          'Pada pusingan terakhir, “if” menghantar kesemua 56 pelanggar pulang, dan tiada siapa perlu berkawal.',
        proof: (lastRound) =>
          `${lastRound} Ra membuktikannya sebelum sesiapa berlari. Bukti yang sama berkesan untuk berbilion pelari.`,
        inARow: 'Terbanyak berturut-turut',
        keepGoing: 'Teruskan lagi',
        learn: 'Belajar Rattle',
      },

      pick: {
        over: (round) => `Pusingan ${round}`,
        title: 'Papan tanda mana anda mahu?',
        faster: 'Ia semakin laju setiap pusingan. Selepas satu pusingan tanpa silap, saya baiki satu papan.',
        normal: 'Mata biasa',
        double: 'Mata berganda',
        stop: 'Berhenti di sini',
      },

      score: 'Skor',
      bestScore: 'Skor terbaik anda',
    },

    copy: {
      button: 'Salin hasil saya',
      done: 'Disalin',
      failed: 'Salinan tidak berjaya',
      lost: (score, round, number) =>
        `Saya dapat ${score} mata dan sampai ke pusingan ${round} dalam Stampede! Kemudian ${number} menewaskan saya. Boleh kalahkan saya?`,
      won: (watched, missed) =>
        `Saya mengawasi ${watched} pelari dalam Stampede! dan terlepas ${missed}. Bukti tidak mengawasi satu pun dan tidak terlepas satu pun.`,
    },
  },
};
