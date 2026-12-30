// Mga salita sa larong Stampede!
import { plural } from '../../shared/plural.mjs';

export default {
  language: 'Wika',

  title: 'Stampede! Laro tungkol sa mga patunay',
  description:
    'Sumusugod ang mga numero sa kalsada. I-tap ang mga lumalabag sa tuntunin bago sila umabot sa tulay. Hanggang 256 ang dumating nang sabay, at patunay na lang ang makakatulong.',

  intro: 'I-tap ang mga numerong lumalabag sa tuntunin, <span>bago sila umabot sa tulay.</span>',
  play: 'Maglaro',
  endlessRounds: 'Walang katapusang round',
  puzzles: 'Mga tahimik na palaisipan muna',
  startPage: 'Unang pahina',

  noScript: {
    why: 'Kailangan ng larong ito ng JavaScript, at naka-off ito sa browser mo.',
    link: 'Pumunta sa unang pahina',
  },

  labels: {
    canvas: 'Ang kalsada patungo sa tulay, na may mga numeradong mananakbo',
    otherPages: 'Iba pang pahina',
    pause: 'I-pause',
  },

  script: {
    sound: 'Tunog',
    slower: 'Mas mabagal na takbo',
    best: (score) => `Ang pinakamataas mong iskor ay ${score}.`,

    prove: {
      button: 'Patunayan!',
      done: 'Napatunayan',
      ready: 'Patunayan',
      notReady: (written, all) => `Patunayan. ${written} sa ${all} bahagi ng patunay ang naisulat`,
    },

    planks: (left, all) => `${left} sa ${all} tabla ang natitira`,
    across: (n) => `${n} ang nakatawid`,

    rules: {
      small: {
        title: (n) => `Mas maliit sa ${n}`,
        road: (n) => `baba sa ${n}`,
        no: (x, n) => `Hindi mas maliit sa ${n} ang ${x}.`,
        yes: (x, n) => `Mas maliit sa ${n} ang ${x}.`,
        explain: (n) => `Ang x ay ang numero sa mananakbo. Kailangan ng tulay na mas maliit sa ${n} ang x.`,
      },
      upto: {
        title: (n) => `${n} o mas maliit`,
        road: (n) => `max ${n}`,
        no: (x, n) => `Mas malaki sa ${n} ang ${x}.`,
        yes: (x, n) => `Mas maliit sa ${n} ang ${x}.`,
        allowedNow: (n) => `Puwede na ang ${n} ngayon.`,
        equal: (n) => `Hindi mas malaki sa ${n} ang ${n}.`,
        explain: (n) => `Ang ≤ ay “mas maliit o katumbas”, kaya puwede ring tumawid ang ${n}.`,
      },
      not: {
        title: (n) => `Anumang numero maliban sa ${n}`,
        road: (n) => `hindi ${n}`,
        no: (n) => `${n} lang ang numerong bawal tumawid.`,
        yes: (x, n) => `Hindi ${n} ang ${x}.`,
        explain: (n) => `Ang ≢ ay “hindi katumbas”. Tanging ${n} lang ang bawal pumasok.`,
      },
      even: {
        title: 'Mga even na numero lang',
        road: 'even',
        no: (x) => `Odd ang ${x}.`,
        yes: (x) => `Even ang ${x}.`,
        explain:
          'Nagtatapos ang mga even sa 0, 2, 4, 6 o 8. Ang % ay ang tira sa paghahati: 7 % 2 ay 1, at 8 % 2 ay 0. Ang ≡ ay “katumbas ng”.',
      },
      tens: {
        title: '0, 10, 20 … lang',
        road: '0, 10, 20 …',
        no: (x, digit) => `Nagtatapos sa ${digit} ang ${x}, hindi sa 0.`,
        yes: (x) => `Nagtatapos sa 0 ang ${x}.`,
        zero: '0 % 10 ay 0.',
        explain:
          'Nagtatapos sa 0 ang mga numerong ito. Ang % ay tira sa paghahati: 25 % 10 ay 5, at 30 % 10 ay 0. Ang ≡ ay “katumbas ng”.',
      },
      between: {
        title: (a, b) => `Mula ${a} hanggang ${b}`,
        road: (a, b) => `${a}–${b}`,
        tooSmall: (x, a) => `Mas maliit sa ${a} ang ${x}.`,
        tooBig: (x, b) => `Mas malaki sa ${b} ang ${x}.`,
        yes: (x, a, b) => `Mula ${a} hanggang ${b} ang ${x}.`,
        explain: 'Ang × sa pagitan ng dalawang tuntunin ay “at”. Pareho dapat silang totoo.',
      },
      place: {
        title: (last) => `Puwesto 0 hanggang ${last}`,
        road: (last) => `0–${last}`,
        no: (i, last) => `Walang puwesto ${i}, hanggang ${last} lang.`,
        yes: (i) => `Nasa listahan ang puwesto ${i}.`,
        explain: (count, last) => {
          const inWords = { 3: 'tatlong', 4: 'apat na', 5: 'limang', 6: 'anim na', 7: 'pitong' }[count];
          return `May numero ng puwesto ang mananakbo, ang makapal sa ilalim ng kahon. Mula 0 ang bilang, kaya ${last} ang huli sa ${inWords} puwesto.`;
        },
      },
      sum: {
        title: 'Magkasama, 255 o mas maliit',
        road: 'max 255',
        no: (a, b, sum) => `${a} + ${b} ay ${sum}, lampas sa 255.`,
        yes: (a, b, sum) => `${a} + ${b} ay ${sum} lang.`,
        explain:
          'May dalawang numero ang bawat mananakbo. Hanggang 255 lang ang u8, kaya kung lampas ang a + b, hindi ito kasya.',
      },
      order: {
        title: 'Hindi mas malaki ang una',
        road: 'low, high',
        no: (a, b) => `Mas malaki ang ${a} kaysa ${b}.`,
        yes: (a, b) => `Mas maliit ang ${a} kaysa ${b}.`,
        equal: (a) => `Magkapareho ang ${a} at ${a}, at ayos iyon.`,
        explain: 'May dalawang numero ang bawat mananakbo, low at high. Pinapadaan ng ≤ ang magkapareho.',
      },
      nobody: {
        title: 'Mas maliit sa 0',
        road: 'baba sa 0',
        no: (x) => `Hindi mas maliit sa 0 ang ${x}. Walang ganoon.`,
        explain: 'Mag-isip bago mag-tap. Sino ang puwedeng tumawid dito?',
        after: 'Walang nakatawid. Walang silbi ang tuntuning walang nakakatupad, kahit perpekto ang patunay.',
      },
      everybody: {
        title: '255 o mas maliit',
        road: 'max 255',
        yes: (x) => `Ayos ang ${x}. Hindi kailanman lalampas sa 255 ang u8.`,
        explain: 'Mag-isip bago mag-tap. Isang u8 ang x, kaya mula 0 hanggang 255 ito.',
        after: 'Lahat puwedeng tumawid: hindi kailanman lalampas sa 255 ang u8. Walang hinihingi ang tuntuning iyon.',
      },
    },

    pops: {
      close: (points) => `Muntik! +${points}`,
      saved: (points) => `Hay! +${points}`,
      double: (points) => `Doble! +${points}`,
      strike: (points) => `Tumbok! +${points}`,
      oops: 'Naku!',
      lazy: (points) => `Sakto lang! +${points}`,
      turnBack: (n, points) =>
        plural('fil', n, { one: `${n} ang umatras! +${points}`, other: `${n} ang umatras! +${points}` }),
    },

    say: {
      stop42: { tap: 'Pigilan ang 42! I-tap ito.', keys: 'Pigilan ang 42! Pindutin ang ↓.' },
      let3Cross: 'Oo! Ngayon 3. Mas maliit ito sa 10, kaya padaanin.',
      keep3: 'Hindi, padaanin ang 3! Mas maliit ito sa 10.',
      lessonDone: 'Magaling! Bawat tama ay oras para magsulat ako ng patunay. Pigilan ang mali!',

      waves: [
        'I-tap lahat ng lumalabag sa tuntunin!',
        'Tamaan sila sa dilaw na guhit para sa mas mataas na puntos!',
        'Pinapabagsak ng tamaan mo ang mga mali sa likod nito.',
        'Tingnan ang huling digit.',
        'Mag-ingat, lumilipat ng linya ang ilan.',
      ],

      proofAsGift: 'Handa na ang patunay ko! At heto na sila …',
      tooMany: { tap: 'Sobrang dami! Pindutin ang “Patunayan”.', keys: 'Sobrang dami! Pindutin ang space bar.' },
      proofReady: {
        tap: 'Handa na ang patunay ko. Pindutin ang “Patunayan”!',
        keys: 'Handa na ang patunay ko. Pindutin ang space bar!',
      },
      proofStillReady: {
        tap: 'Handa pa rin ang patunay ko. Pindutin ang “Patunayan”!',
        keys: 'Handa pa rin ang patunay ko. Pindutin ang space bar!',
      },
      proved: 'Napatunayan! Tamang numero lang ang nakakalusot sa “if”. I-tap sila para sa dagdag puntos!',

      sorry: (number, why) => `Paumanhin, ${number}! ${why}`,
      unchecked: (why) => `Hindi sumusuri ang tulay. ${why}`,
      hidden: 'Sandali! Hindi ko pa makita ang numero.',

      lazy: (points) => `Puwede ang mabagal na iyon. ${points} puntos sa paghihintay!`,
      boxesFell: (last) => `May nahulog na kahon! ${last} na ang huling puwesto.`,

      wellDone: ['Magaling!', 'Galing!', 'Nakatayo pa rin ang tulay!'],
      didNotLook: 'Kita mo? Ni isa sa kanila, hindi ko tinignan.',
      mendedPlank: 'Inayos ko ang isang tabla para sa iyo.',
      mendedCracks: 'Inayos ko ang mga bitak.',
      mendedRound: 'Walang mali! Kaya may inayos ako.',

      allAtOnce: 'Lahat ng 256 nang sabay! Bilis, i-tap!',
      smallerThan200: (x) => `Mas maliit sa 200 ang ${x}!`,
      stop: (caught) => `Tigil! ${caught} sa 56 ang nahuli mo. Hindi ito kaya nang mano-mano. Patunayan!`,
      openRoad: 'Napatunayan! Pinauuwi ng “if” ang mga mali. Walang kailangang magbantay.',
    },

    cards: {
      sign: {
        over: 'Kailangan ng tulay',
        mayCross: 'Puwedeng tumawid',
        tapIt: 'I-tap ito!',
        keys: 'Mga key: ← ↓ → tamaan ang unang mananakbo sa linya. Space ang “Patunayan”.',
        go: 'Simulan!',
      },
      pause: {
        title: 'Naka-pause',
        rules:
          'I-tap ang mga mananakbong lumalabag sa tuntunin. Pinakamataas ang puntos sa dilaw na guhit. Ang maling tap ay nakakabitak ng tabla.',
        proof:
          'Bawat tama ay nagbibigay kay Ra ng oras para magsulat ng patunay. Kapag handa na, pindutin ang “Patunayan”.',
        keys: 'Mga key: ← ↓ → tamaan ang unang mananakbo sa linya. Space ang “Patunayan”, P ang pause.',
        goOn: 'Magpatuloy',
        stop: 'Itigil ang larong ito',
      },
      lost: {
        title: 'Wala na ang tulay',
        tappedGoodOne: (why) => `Na-tap mo ang tama. ${why}`,
        again: (wave) => `Subukan ulit ang wave ${wave}`,
        back: 'Bumalik sa simula',
        newBest: (round) => `Bagong pinakamataas na iskor! Umabot ka sa round ${round}.`,
        notBest: (round, missing, points) =>
          plural('fil', missing, {
            one: `Umabot ka sa round ${round}. ${points} puntos na lang, bagong record na!`,
            other: `Umabot ka sa round ${round}. ${points} puntos na lang, bagong record na!`,
          }),
        playAgain: 'Maglaro ulit',
      },

      big: {
        ready:
          'Ang galing mo rito! Pero ang u8 ay puwedeng anumang numero mula 0 hanggang 255, at ngayon darating lahat ng 256 <strong>nang sabay-sabay</strong>.',
        start: 'Sugod na sila!',
      },
      fail: {
        stamp: 'Hindi ito ma-build',
        why: 'Kailangan ng <code>cross</code> na <code>x &lt; 200</code>, at ang tumatawag ang dapat sumiguro niyon. Hindi iyon ginagawa ng <code>stampede</code>: tinatanggap nito ang kahit anong x. Kaya humihinto ang build, at hindi kailanman magsisimula ang ganitong program.',
        check: 'Suriin muna gamit ang “if”',
      },
      builds: {
        stamp: 'Ma-build ito',
        why: 'Sa loob ng <code>if</code>, laging mas maliit sa 200 ang x. Iyon ang dahilan, at isang beses lang ito kailangan ng patunay para sa lahat ng 256 numero, bago pa may tumakbo.',
        open: 'Buksan ang kalsada!',
      },
      end: {
        title: 'Nakatawid lahat ng 200!',
        missed: (watched, missed) => {
          const runners = plural('fil', watched, { one: `${watched} mananakbo`, other: `${watched} mananakbo` });
          const badOnes = plural('fil', missed, { one: `${missed} mali`, other: `${missed} mali` });
          return `Binantayan mo nang mano-mano ang ${runners} at nakalusot ang ${badOnes}.`;
        },
        stopped: (watched, stopped) => {
          const runners = plural('fil', watched, { one: `${watched} mananakbo`, other: `${watched} mananakbo` });
          const goodOnes = plural('fil', stopped, { one: `${stopped} tama`, other: `${stopped} tama` });
          return `Binantayan mo nang mano-mano ang ${runners} at walang nakalusot, pero pinigilan mo ang ${goodOnes}.`;
        },
        perfect: (watched) => {
          const runners = plural('fil', watched, { one: `${watched} mananakbo`, other: `${watched} mananakbo` });
          return `Binantayan mo nang mano-mano ang ${runners} at walang nakalusot. Ang linaw ng mata mo!`;
        },
        caughtAll:
          'Nahuli mo pa lahat ng 56 na mali sa huling round. Grabe! Gamit ang “if”, walang kailangang gumawa niyon.',
        caughtSome: (caught, rest) =>
          `Sa huling round, nahuli mo ang ${caught} sa 56 na mali. Pinauwi ng “if” ang natitirang ${rest}, at walang kinailangang magbantay.`,
        caughtNone: 'Sa huling round, pinauwi ng “if” lahat ng 56 na mali, at walang kinailangang magbantay.',
        proof: (lastRound) =>
          `${lastRound} Napatunayan na ito ni Ra bago pa may tumakbo. Gagawa rin ang parehong patunay kahit bilyon-bilyon ang mananakbo.`,
        inARow: 'Pinakamaraming sunod-sunod',
        keepGoing: 'Magpatuloy',
        learn: 'Pag-aralan ang Rattle',
      },

      pick: {
        over: (round) => `Round ${round}`,
        title: 'Aling karatula ang gusto mo?',
        faster: 'Bumibilis ito bawat round. Pagkatapos ng round na walang mali, aayusin ko ang isang tabla.',
        normal: 'Karaniwang puntos',
        double: 'Dobleng puntos',
        stop: 'Huminto rito',
      },

      score: 'Iskor',
      bestScore: 'Pinakamataas na iskor',
    },

    copy: {
      button: 'Kopyahin ang resulta ko',
      done: 'Nakopya',
      failed: 'Hindi gumana ang pagkopya',
      lost: (score, round, number) =>
        `Nakakuha ako ng ${score} puntos at umabot sa round ${round} sa Stampede! Tapos tinalo ako ng ${number}. Kaya mo bang talunin ako?`,
      won: (watched, missed) =>
        `Binantayan ko ang ${watched} mananakbo sa Stampede! at ${missed} ang nakalusot. Ni isa, hindi binantayan ng patunay at walang nakalusot.`,
    },
  },
};
