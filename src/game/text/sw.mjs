// Maneno yote ya mchezo Stampede!
// Hayatafsiriwi: majina Stampede!, Ra na Rattle, na kila kilicho msimbo: x, a + b, if, u8, %, ≤, ≢, ≡, ×, cross, stampede.
import { plural } from '../../shared/plural.mjs';

export default {
  // Kwa visoma-skrini: jina la orodha ya lugha
  language: 'Lugha',

  // Kwenye kichupo cha kivinjari na matokeo ya utafutaji
  title: 'Stampede! Mchezo kuhusu uthibitisho',
  description:
    'Nambari zinakimbia chini ya barabara. Gusa zile zinazovunja kanuni kabla hazijafika darajani. Hadi 256 zinapokuja kwa pamoja, na uthibitisho pekee ndio unaoweza kusaidia.',

  // Skrini ya kwanza. Maneno ndani ya <span> hukaa pamoja kwenye mstari mmoja, ikiwa kuna nafasi.
  intro: 'Gusa nambari zinazovunja kanuni, <span>kabla hazijafika darajani.</span>',
  play: 'Cheza',
  endlessRounds: 'Raundi zisizoisha',
  puzzles: 'Mafumbo ya utulivu badala yake',
  startPage: 'Ukurasa wa mwanzo',

  // Badala ya mchezo, ikiwa JavaScript imezimwa
  noScript: {
    why: 'Mchezo huu unahitaji JavaScript, nayo imezimwa kwenye kivinjari chako.',
    link: 'Nenda kwenye ukurasa wa mwanzo',
  },

  // Kwa visoma-skrini pekee
  labels: {
    canvas: 'Barabara ya kuelekea darajani, yenye wakimbiaji wenye nambari',
    otherPages: 'Kurasa nyingine',
    pause: 'Sitisha',
  },

  // Kila kitu mchezo unachosema ukiendelea
  script: {
    // Swichi mbili. Zipo pia kwenye skrini ya kwanza.
    sound: 'Sauti',
    slower: 'Wakimbiaji wa polepole',
    // Kwenye skrini ya kwanza. score: nambari kama 1,250
    best: (score) => `Alama zako bora zaidi ni ${score}.`,

    // Kitufe kikubwa chini ya Ra. Herufi zisizozidi takriban 12. Sentensi kadhaa chini zinasema “Thibitisha!”: tumia maneno yale yale.
    prove: {
      button: 'Thibitisha!',
      done: 'Thabiti',
      // Kwa visoma-skrini: kitufe kinapoweza kubonyezwa, na kabla ya hapo
      ready: 'Thibitisha',
      notReady: (written, all) => `Thibitisha. Sehemu ${written} kati ya ${all} za uthibitisho zimeandikwa`,
    },

    // Kwa visoma-skrini: safu ya mbao juu
    planks: (left, all) => `Mbao ${left} kati ya ${all} zimebaki`,
    // Kwenye lebo ndogo chini ya daraja, katika mkanyagano mkubwa. n: wangapi wamevuka
    across: (n) => `${n} wamevuka`,

    // Kanuni kwenye mabango.
    // title: kwenye kibao, kanuni kwa maneno.
    // road: imechorwa barabarani kwa herufi kubwa, fupi iwezekanavyo, takriban herufi 10.
    // no: kwa nini nambari haipaswi kuvuka. yes: kwa nini inaweza.
    // explain: kwenye kadi inayoeleza kanuni, fupi (< 180 herufi, bora <= 140).
    rules: {
      small: {
        title: (n) => `Ndogo kuliko ${n}`,
        road: (n) => `chini ya ${n}`,
        no: (x, n) => `${x} si ndogo kuliko ${n}.`,
        yes: (x, n) => `${x} ni ndogo kuliko ${n}.`,
        explain: (n) => `x ni nambari kwenye mkimbiaji. Daraja linahitaji x iwe ndogo kuliko ${n}.`,
      },
      upto: {
        title: (n) => `${n} au ndogo zaidi`,
        road: (n) => `hadi ${n}`,
        no: (x, n) => `${x} ni kubwa kuliko ${n}.`,
        yes: (x, n) => `${x} ni ndogo kuliko ${n}.`,
        // Kikomo chenyewe: katika wimbi la pili, mara tu baada ya “ndogo kuliko 10”, na mengine yote
        allowedNow: (n) => `${n} inaruhusiwa sasa.`,
        equal: (n) => `${n} si kubwa kuliko ${n}.`,
        explain: (n) => `≤ ina maana “ndogo au sawa”, kwa hivyo ${n} pia inaweza kuvuka.`,
      },
      not: {
        title: (n) => `Nambari yoyote isipokuwa ${n}`,
        road: (n) => `si ${n}`,
        no: (n) => `${n} ndiyo nambari pekee isiyoruhusiwa kuvuka.`,
        yes: (x, n) => `${x} si ${n}.`,
        explain: (n) => `≢ ina maana “si sawa na”. Ni ${n} pekee lazima ibaki nje.`,
      },
      even: {
        title: 'Nambari shufwa pekee',
        road: 'shufwa',
        no: (x) => `${x} ni witiri.`,
        yes: (x) => `${x} ni shufwa.`,
        explain:
          'Shufwa huishia na 0, 2, 4, 6 au 8. % ni baki baada ya kugawanya: 7 % 2 ni 1, na 8 % 2 ni 0. ≡ ni “sawa na”.',
      },
      tens: {
        title: '0, 10, 20 … pekee',
        road: '0, 10, 20…',
        // digit: tarakimu ya mwisho ya x
        no: (x, digit) => `${x} inaishia na ${digit}, si na 0.`,
        yes: (x) => `${x} inaishia na 0.`,
        zero: '0 % 10 ni 0.',
        explain:
          'Nambari hizi huishia na 0. % ni baki baada ya kugawanya: 25 % 10 ni 5, na 30 % 10 ni 0. ≡ ni “sawa na”.',
      },
      between: {
        title: (a, b) => `Kutoka ${a} hadi ${b}`,
        road: (a, b) => `${a} hadi ${b}`,
        tooSmall: (x, a) => `${x} ni ndogo kuliko ${a}.`,
        tooBig: (x, b) => `${x} ni kubwa kuliko ${b}.`,
        yes: (x, a, b) => `${x} iko kati ya ${a} na ${b}.`,
        explain: '× kati ya kanuni mbili ina maana “na”. Zote mbili lazima ziwe kweli.',
      },
      // Orodha ya masanduku. Nafasi zake huhesabiwa kuanzia 0.
      place: {
        title: (last) => `Nafasi 0 hadi ${last}`,
        road: (last) => `0 hadi ${last}`,
        no: (i, last) => `Hakuna nafasi ${i}, ya mwisho ni ${last}.`,
        yes: (i) => `Nafasi ${i} imo kwenye orodha.`,
        // count: idadi ya nafasi, kutoka 3 hadi 7
        explain: (count, last) => {
          const inWords = { 3: 'tatu', 4: 'nne', 5: 'tano', 6: 'sita', 7: 'saba' }[count];
          return `Mkimbiaji ana nambari ya nafasi, ile nzito chini ya sanduku. Tunahesabu kuanzia 0, kwa hivyo ya mwisho kati ya ${inWords} ni ${last}.`;
        },
      },
      // Nambari mbili kwenye kila mkimbiaji, na jumla yake
      sum: {
        title: 'Pamoja, 255 au chini',
        road: 'hadi 255',
        no: (a, b, sum) => `${a} + ${b} ni ${sum}, zaidi ya 255.`,
        yes: (a, b, sum) => `${a} + ${b} ni ${sum} tu.`,
        explain: 'Kila mkimbiaji ana nambari mbili. u8 huishia 255, kwa hivyo a + b ikizidi, haitoshei.',
      },
      // Nambari mbili kwenye kila mkimbiaji. Katika msimbo zinaitwa low na high.
      order: {
        title: 'Ya kwanza si kubwa zaidi',
        road: 'low, high',
        no: (a, b) => `${a} ni kubwa kuliko ${b}.`,
        yes: (a, b) => `${a} ni ndogo kuliko ${b}.`,
        equal: (a) => `${a} na ${a} zinalingana, na hiyo ni sawa.`,
        explain: 'Kila mkimbiaji ana nambari mbili, low na high. ≤ huruhusu zinazolingana zipite.',
      },
      // Mizaha miwili: kanuni isiyowezekana, na kanuni inayoruhusu kila mtu.
      nobody: {
        title: 'Ndogo kuliko 0',
        road: 'chini ya 0',
        no: (x) => `${x} si ndogo kuliko 0. Hakuna iliyo hivyo.`,
        explain: 'Fikiria kabla hujagusa. Nani anaweza kuvuka hapa?',
        after:
          'Hakuna aliyeweza kuvuka. Kanuni ambayo hakuna anayeweza kuitimiza haina faida, hata kwa uthibitisho kamili.',
      },
      everybody: {
        title: '255 au ndogo zaidi',
        road: 'hadi 255',
        yes: (x) => `${x} ni sawa. u8 kamwe si kubwa kuliko 255.`,
        explain: 'Fikiria kabla hujagusa. x ni u8, kwa hivyo iko kutoka 0 hadi 255.',
        after: 'Kila mtu anaweza kuvuka: u8 kamwe si kubwa kuliko 255. Kanuni hiyo haikuomba chochote.',
      },
    },

    // Maneno makubwa yanayoruka kutoka kwa mkimbiaji. Neno moja au mawili mafupi.
    pops: {
      close: (points) => `Karibu! +${points}`,
      saved: (points) => `Afadhali! +${points}`,
      // Pigo moja limewaangusha wakimbiaji wawili, au zaidi
      double: (points) => `Maradufu! +${points}`,
      strike: (points) => `Pigo safi! +${points}`,
      // Mzuri aliguswa
      oops: 'Lo!',
      // Msaidizi mvivu amevuka
      lazy: (points) => `Inatosha! +${points}`,
      // Uthibitisho unawarudisha nyumbani wabaya n
      turnBack: (n, points) =>
        plural('sw', n, { one: `${n} arudi nyuma! +${points}`, other: `${n} warudi nyuma! +${points}` }),
    },

    // Kile Ra anasema katika kiputo chake. Herufi zisizozidi takriban 80.
    say: {
      // Wakimbiaji wawili wa kwanza wa mchezo wa kwanza daima ni 42 na 3, na kanuni ni “ndogo kuliko 10”.
      stop42: { tap: 'Simamisha 42! Iguse.', keys: 'Simamisha 42! Bonyeza ↓.' },
      let3Cross: 'Ndiyo! Sasa 3. Ni ndogo kuliko 10, kwa hivyo iache ivuke.',
      keep3: 'Hapana, iache 3 ivuke! Ni ndogo kuliko 10.',
      lessonDone: 'Vizuri! Kila pigo hunipa muda wa kuandika uthibitisho. Simamisha wabaya!',

      // Mwanzoni mwa kila moja ya mawimbi matano
      waves: [
        'Gusa kila mmoja anayevunja kanuni!',
        'Wapige kwenye mstari wa njano kwa pointi zaidi!',
        'Unayempiga huwaangusha wabaya walio nyuma yake.',
        'Tazama tarakimu ya mwisho.',
        'Kuwa makini, baadhi yao hubadilisha njia.',
      ],

      // Uthibitisho
      proofAsGift: 'Uthibitisho wangu uko tayari! Na hao wanakuja …',
      tooMany: { tap: 'Wengi mno! Bonyeza “Thibitisha!”.', keys: 'Wengi mno! Bonyeza kitufe cha nafasi.' },
      proofReady: {
        tap: 'Uthibitisho wangu uko tayari. Bonyeza “Thibitisha!”!',
        keys: 'Uthibitisho wangu uko tayari. Bonyeza kitufe cha nafasi!',
      },
      proofStillReady: {
        tap: 'Uthibitisho wangu bado uko tayari. Bonyeza “Thibitisha!”!',
        keys: 'Uthibitisho wangu bado uko tayari. Bonyeza kitufe cha nafasi!',
      },
      proved: 'Imethibitishwa! Nambari nzuri pekee hupita “if” mpya. Ziguse kwa pointi za ziada!',

      // Makosa. number: kilicho kwenye mkimbiaji. why: sentensi kamili kutoka kanuni za juu.
      sorry: (number, why) => `Samahani, ${number}! ${why}`,
      unchecked: (why) => `Daraja halikagui. ${why}`,
      // Mtu anashikilia mwavuli juu ya nambari
      hidden: 'Subiri! Siwezi kuona nambari bado.',

      // Msaidizi mvivu amevuka.
      lazy: (points) => `Yule wa polepole aliruhusiwa. Pointi ${points} kwa kusubiri!`,
      // Orodha kwenye kibao inakuwa fupi zaidi. last: nafasi yake ya mwisho sasa
      boxesFell: (last) => `Masanduku yameanguka! Sasa nafasi ya mwisho ni ${last}.`,

      // Mwishoni mwa wimbi
      wellDone: ['Hongera!', 'Kazi nzuri!', 'Daraja bado lipo!'],
      didNotLook: 'Umeona? Sikumtazama hata mmoja wao.',
      mendedPlank: 'Nimekurekebishia ubao mmoja.',
      mendedCracks: 'Nimeziba nyufa.',
      // Baada ya raundi isiyoisha bila kosa
      mendedRound: 'Hakuna makosa! Kwa hivyo nimerekebisha kitu.',

      // Mkanyagano mkubwa: wakimbiaji 256, na 56 kati yao hawaruhusiwi kuvuka
      allAtOnce: 'Wote 256 kwa pamoja! Haraka, gusa!',
      smallerThan200: (x) => `${x} ni ndogo kuliko 200!`,
      stop: (caught) => `Simama! Umewakamata ${caught} kati ya 56. Hakuna anayeweza hili kwa mkono. Thibitisha!`,
      openRoad: 'Imethibitishwa! “if” inawarudisha wabaya nyumbani. Hakuna anayehitaji kulinda.',
    },

    // Kadi kati ya mawimbi. Maneno ndani ya <code> ni msimbo na hubaki kama yalivyo.
    cards: {
      // Kabla ya wimbi.
      sign: {
        over: 'Daraja linahitaji',
        mayCross: 'Anaweza kuvuka',
        tapIt: 'Mguse!',
        keys: 'Funguo: ← ↓ → humpiga mkimbiaji wa kwanza katika njia. Nafasi ni “Thibitisha!”.',
        go: 'Anza!',
      },
      pause: {
        title: 'Imesitishwa',
        rules:
          'Gusa wakimbiaji wanaovunja kanuni. Unapata pointi nyingi zaidi kwenye mstari wa njano. Mguso mbaya hupasua ubao.',
        proof: 'Kila pigo humpa Ra muda wa kuandika uthibitisho. Ukiwa tayari, bonyeza “Thibitisha!”.',
        keys: 'Funguo: ← ↓ → humpiga mkimbiaji wa kwanza katika njia. Nafasi ni “Thibitisha!”, P ni sitisha.',
        goOn: 'Endelea',
        stop: 'Acha mchezo huu',
      },
      // Ubao wa mwisho umeondoka
      lost: {
        title: 'Daraja limevunjika',
        tappedGoodOne: (why) => `Umemgusa mzuri. ${why}`,
        again: (wave) => `Jaribu wimbi la ${wave} tena`,
        back: 'Rudi mwanzoni',
        // Katika raundi zisizoisha
        newBest: (round) => `Alama mpya bora zaidi! Umefikia raundi ya ${round}.`,
        notBest: (round, missing, points) =>
          plural('sw', missing, {
            one: `Umefikia raundi ya ${round}. Pointi ${points} tu zaidi, na ni rekodi mpya!`,
            other: `Umefikia raundi ya ${round}. Pointi ${points} tu zaidi, na ni rekodi mpya!`,
          }),
        playAgain: 'Cheza tena',
      },

      // Mkanyagano mkubwa
      big: {
        ready:
          'Wewe ni hodari sana! Lakini u8 inaweza kuwa nambari yoyote kutoka 0 hadi 255, na sasa wote 256 wanakuja <strong>kwa pamoja</strong>.',
        start: 'Walete wote!',
      },
      fail: {
        stamp: 'Hii haijengwi',
        why: '<code>cross</code> inahitaji <code>x &lt; 200</code>, na yeyote anayeiita lazima ahakikishe hilo. <code>stampede</code> haifanyi hivyo: inapokea x yoyote. Kwa hivyo ujenzi unasimama, na programu kama hii haianzi kamwe.',
        check: 'Kagua kwanza kwa “if”',
      },
      builds: {
        stamp: 'Hii inajengwa',
        why: 'Ndani ya <code>if</code>, x daima ni ndogo kuliko 200. Hiyo ndiyo sababu, na uthibitisho unaihitaji mara moja tu kwa nambari zote 256, kabla yeyote hajakimbia.',
        open: 'Fungua barabara!',
      },
      end: {
        title: 'Wote 200 wamevuka!',
        missed: (watched, missed) => {
          const runners = plural('sw', watched, {
            one: `Ulimchunga mkimbiaji ${watched}`,
            other: `Uliwachunga wakimbiaji ${watched}`,
          });
          const badOnes = plural('sw', missed, { one: `mbaya ${missed}`, other: `wabaya ${missed}` });
          return `${runners} kwa mkono na ukaruhusu ${badOnes} kupita.`;
        },
        stopped: (watched, stopped) => {
          const runners = plural('sw', watched, {
            one: `Ulimchunga mkimbiaji ${watched}`,
            other: `Uliwachunga wakimbiaji ${watched}`,
          });
          const goodOnes = plural('sw', stopped, {
            one: `ulimsimamisha mzuri ${stopped}`,
            other: `uliwasimamisha wazuri ${stopped}`,
          });
          return `${runners} kwa mkono na hukukosa hata mmoja mbaya, lakini ${goodOnes}.`;
        },
        perfect: (watched) => {
          const runners = plural('sw', watched, {
            one: `Ulimchunga mkimbiaji ${watched}`,
            other: `Uliwachunga wakimbiaji ${watched}`,
          });
          return `${runners} kwa mkono na hukukosa hata mmoja. Macho makali!`;
        },
        caughtAll: 'Uliwakamata hata wabaya wote 56 katika raundi ya mwisho. Ajabu! Kwa “if” hakuna anayelazimika.',
        caughtSome: (caught, rest) =>
          `Katika raundi ya mwisho uliwakamata ${caught} kati ya wabaya 56. “if” iliwarudisha ${rest} wengine nyumbani, na hakuna aliyelazimika kulinda.`,
        caughtNone:
          'Katika raundi ya mwisho “if” iliwarudisha wabaya wote 56 nyumbani, na hakuna aliyelazimika kulinda.',
        proof: (lastRound) =>
          `${lastRound} Ra alithibitisha kabla yeyote hajakimbia. Uthibitisho huo huo ungefanya kazi kwa mabilioni ya wakimbiaji.`,
        inARow: 'Wengi mfululizo',
        keepGoing: 'Endelea',
        learn: 'Jifunze Rattle',
      },

      // Raundi zisizoisha: mabango mawili ya kuchagua
      pick: {
        over: (round) => `Raundi ya ${round}`,
        title: 'Unataka kibao kipi?',
        faster: 'Inazidi kuwa kasi kila raundi. Baada ya raundi bila kosa, narekebisha ubao mmoja.',
        normal: 'Pointi za kawaida',
        double: 'Pointi maradufu',
        stop: 'Simama hapa',
      },

      // Majina ya nambari kwenye kadi za mwisho
      score: 'Alama',
      bestScore: 'Alama zako bora zaidi',
    },

    // Kitufe kinachonakili maandishi mafupi kwa marafiki
    copy: {
      button: 'Nakili matokeo yangu',
      done: 'Imenakiliwa',
      failed: 'Kunakili kumeshindikana',
      lost: (score, round, number) =>
        `Nilipata pointi ${score} na kufikia raundi ya ${round} katika Stampede! Kisha ${number} ikanishinda. Unaweza kunishinda?`,
      won: (watched, missed) =>
        `Niliwachunga wakimbiaji ${watched} katika Stampede! na nikakosa ${missed}. Uthibitisho haukumchunga hata mmoja na haukukosa hata mmoja.`,
    },
  },
};
