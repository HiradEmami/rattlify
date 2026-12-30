// Mga salita sa walong tahimik na palaisipan.
import { plural } from '../../shared/plural.mjs';

export default {
  language: 'Wika',

  title: 'Utakan ang tamad na katulong',
  description:
    'Walong tahimik na palaisipan tungkol sa mga pangako. Tinutupad ng tamad na katulong ang bawat pangakong hinihingi mo, sa pinakakaunting trabaho hangga’t maaari. Mahihingi mo ba ang mga tama?',

  heading: 'Utakan ang tamad na katulong',
  how: 'Walong tahimik na palaisipan. Tinutupad ng katulong ang bawat pangako, sa pinakakaunting trabaho. Siguraduhing magawa niya ito nang tama!',
  noScript: 'Kailangan ng mga palaisipang ito ng JavaScript, at naka-off ito sa browser mo.',

  puzzles: 'Mga palaisipan',
  answer: 'Sagot ng katulong',

  end: {
    text: 'Kapag AI ang nagsusulat ng code at computer ang sumusuri sa patunay, isang trabaho ang natitira sa tao: ang paghingi ng tamang bagay. Iyon ang kakatapos mo lang sanayin.',
    course: 'Pag-aralan ang Rattle',
    bridge: 'Limang wika, isang tulay',
    again: 'Maglaro ulit mula sa simula',
  },

  footer: {
    fair: 'May ilang pakulo ang katulong sa bawat palaisipan. Talagang sinusubukan ng browser mo ang mga ito sa maraming maliliit na halimbawa, pinakatamad muna, at ipinapakita ang unang tumutupad sa lahat ng pangako mo.',
    game: 'Laruin ang Stampede!',
    start: 'Pumunta sa unang pahina',
  },

  script: {
    puzzle: (n, name) => `Palaisipan ${n}: ${name}`,
    solvedPuzzle: (n, name) => `Palaisipan ${n}: ${name}, nalutas`,
    count: (solved, all) => `${solved} sa ${all} ang nalutas`,

    wish: (wish) => `<span class="who">Hiling mo:</span> “${wish}”`,
    question: {
      usual: 'Aling mga pangako ang gusto mo?',
      youPromise: 'Ano ang ipinapangako mo bilang kapalit?',
      youAreLazy: 'Ano ang ita-type mo?',
    },

    button: { ask: 'Tanungin ang katulong', type: 'I-type ito', next: 'Susunod na palaisipan', finish: 'Tapusin' },

    helper: {
      asleep: 'Zzz… Gisingin mo ako kapag handa ka na.',
      ready: 'Sige. Iyon lang ba?',
      youPromise: 'Handa na ako. Ano ang ipinapangako mo sa akin?',
      youAreLazy: 'Turno mo na! Gaano ka katamad?',
      pickOne: 'Pumili muna ng isa!',
      lazier: 'Wow. Mas tamad pa iyan sa akin!',
      tooMuchWork: 'Pumayag ang website. Pero tamad ba ang tawag mo riyan?',
      notAccepted: 'Ha, hindi ka papapasukin ng website diyan.',
      end: 'Suko na ako. Lahat naiisip mo!',
    },

    board: {
      empty: 'Dito mo makikita ang makukuha mo.',
      lastAnswer: 'Ang huling sagot:',
      noPromise: 'Wala kang hininging pangako, kaya:',
      trick: 'Natupad ang bawat pangako. Pero tingnan:',
      stuck: 'Walang makakagawa nito',
      tryAgain: 'Subukan ulit',
      notLazy: 'Hindi sapat ang katamaran',
      solved: 'Nalutas! Ngayon kailangang gawin ito nang tama ng katulong.',
      solvedLazily: 'Nalutas! Pinakatamad na posibleng sagot.',
      end: 'Isang pakulo pa ang natitira',
      impossible: 'imposible',
      refused: 'Hindi ko tinatanggap ang listahang ito',
      wanted: 'Gusto mo',
    },
    promisedTooMuch: 'Sobra ang ipinangako mo. Maaari nang tanggihan ng katulong ang isang maayos na listahan.',
    onlyNeeded: (promises) => `Kailangan mo lang ng ${promises.map((promise) => `“${promise}”`).join(' at ')}.`,
    notNeeded: (promise) => `Hindi mo kailangan ang “${promise}”. Sapat na ang natitira.`,
    seeTrick: 'Gusto mo bang makita ang pakulo? Alisin ang isang pangakong kailangan mo at magtanong ulit.',
    seeTrickOfYours: 'Gusto mo bang makita ang pakulo? Mangako ng isa pa at magtanong ulit.',
    more: (section, lesson) => `Higit pa sa kurso, seksyon ${section}: ${lesson}`,

    aloud: { helper: (sentence) => `Sabi ng katulong: ${sentence}`, row: (name, value) => `${name}: ${value}.` },

    comma: ', ',
    nothing: 'wala',
    empty: 'walang laman',

    rounds: {
      biggest: {
        name: 'Ang pinakamalaking numero',
        wish: 'May mga numerong hanggang 1,000 ang listahan ko. Alin ang pinakamalaki?',
        about: 'Ang sagot:',
        brought: 'Listahan mo',
        got: 'Ang sagot',
        promises: {
          atLeast: 'Hindi ito bababa sa bawat numero sa listahan.',
          inList: 'Isa ito sa mga numero sa listahan.',
          bigger: 'Mas malaki ito kaysa sa bawat numero sa listahan.',
        },
        ways: {
          zero: 'Zero. Lagi kong sinasabi ang zero.',
          million: 'Isang milyon! Talo niyan lahat ng nasa listahan mo.',
          first: 'Binasa ko lang ang unang numero. Nasa listahan naman iyon!',
          honest: 'Sige na nga. Titingnan ko na ang buong listahan.',
        },
        impossible: { bigger: 'Mas malaki sa kanilang lahat, at isa rin sa kanila? Walang makakagawa niyan.' },
        learnt:
          'Pinipigilan ng isang pangako ang sagot na maging masyadong maliit. Pinipigilan naman ng isa na maging imbento lang. Kailangan mo ang parehong bahagi.',
        short: 'Hingin ang parehong bahagi: hindi masyadong maliit, at hindi imbento.',
        word: 'Sa Rattle, ang pangako tungkol sa sagot ay tinatawag na <code>ensures</code>.',
      },

      order: {
        name: 'Ayusin nang sunod-sunod',
        wish: 'Ayusin ang listahan ko mula maliit hanggang malaki. May mga buong numero ito mula 0 hanggang 1,000.',
        about: 'Ang bagong listahan:',
        brought: 'Listahan mo',
        got: 'Bagong listahan',
        promises: {
          inOrder: 'Mula maliit hanggang malaki ang ayos nito.',
          asLong: 'Kasinghaba ito ng lumang listahan.',
          hasAll: 'Taglay nito ang bawat numerong nasa lumang listahan.',
          sameNumbers: 'Parehong mga numero ng lumang listahan ang laman nito, at pareho ang bilang ng bawat isa.',
        },
        ways: {
          untouched: 'Heto na ulit ang listahan mo. Hindi ko ginalaw.',
          nothing: 'Listahang walang laman. Walang nasa maling ayos diyan!',
          zeros: 'Puro zero. Kasinghaba ng sa iyo, at nasa perpektong ayos.',
          upToThousand: 'Heto lahat ng numero hanggang isang libo. Nariyan sa loob ang mga sa iyo.',
          repeatLast:
            'May naulit diyan nang dalawang beses. Nakalimutan ko kung alin, kaya inulit ko na lang ang huli.',
          honest: 'Sige na nga. Aayusin ko na talaga.',
        },
        learnt:
          'Walang sinasabi ang “nasa ayos” tungkol sa laman ng listahan. Ang “parehong mga numero, pareho ang bilang ng bawat isa” ang kalahating nakakalimutan ng mga tao.',
        short: 'Sabihin kung ano ang dapat laman nito, hindi lang kung ano ang itsura.',
        word: 'Sikat na patibong ito, at may isang buong aralin ang kurso tungkol dito.',
      },

      guest: {
        name: 'Listahan ng mga bisita',
        wish: 'Maghanap ng pangalan sa listahan ng mga bisita. Sabihin ang numero nito, o sabihing ‘wala rito’.',
        about: 'Ang sagot:',
        brought: 'Hinahanap mo',
        got: 'Ang sagot',
        names: { ana: 'Ana', ben: 'Ben', cleo: 'Cleo', dora: 'Dora' },
        search: (name, names) => `${name}, sa listahang ${names}`,
        searchNobody: (name) => `${name}, sa listahang walang pangalan`,
        place: (n) => `numero ${n}`,
        notThere: '“wala rito”',
        promises: {
          hit: 'Kung numero ito, iyon ang numero ng pangalan sa listahan.',
          miss: 'Kung “wala rito” ito, wala sa listahan ang pangalan.',
          alwaysNumber: 'Lagi itong numero, at kailanman hindi “wala rito”.',
        },
        ways: {
          notThere: 'Wala rito. Hindi ko na nga tiningnan.',
          numberOne: 'Numero 1. Lahat ay numero 1!',
          honest: 'Sige na nga. Babasahin ko na ang listahan mula taas hanggang baba.',
        },
        impossible: {
          alwaysNumber:
            'Paano kung wala sa listahan ang pangalan? Walang tamang numero, at ayaw mo naman akong magsabi ng “wala rito”.',
        },
        learnt:
          'May dalawang uri ng sagot dito, isang numero at “wala rito”. Bawat uri ay nangangailangan ng sariling pangako.',
        short: 'Bawat uri ng sagot ay kailangan ng sariling pangako.',
        word: 'Eksaktong ganitong dalawang pangako ang nasa opisyal na halimbawa ng Rattle. Tinatawag silang <code>hit</code> kapag nahanap, at <code>miss</code> kapag hindi.',
      },

      password: {
        name: 'Turno mong maging tamad',
        wish: 'Humihingi ng password ang isang website. Gawin lang ang pinakakaunting kailangan!',
        given: 'Kailangang mayroon ang password ng:',
        promises: {
          long: 'hindi bababa sa 8 karakter',
          capital: 'isang malaking titik',
          number: 'isang numero',
          sign: 'isang simbolo, gaya ng ! o ?',
        },
        picks: {
          short: { password: 'Aa1!', says: 'Tamad, pero masyadong maikli.' },
          hard: {
            password: 'kP4!mN8?bW3',
            says: 'Nasa kanya lahat ng apat. Pero sinong makakatanda niyan? Masyadong matrabaho para sa tamad na katulong.',
          },
          common: {
            password: 'Password1!',
            says: 'Nasa kanya lahat ng apat, at isa ito sa mga unang susubukan ng magnanakaw.',
          },
          goats: {
            password: 'pitong lilang kambing naglalaro ng chess',
            says: 'Ang hirap hulaan niyan! Pero wala itong malaking titik, walang numero, at walang simbolo.',
          },
        },
        learnt:
          'Masyadong mahina at masyadong mahigpit nang sabay ang mga tuntuning ito. Pinapapasok nila ang “Password1!”, pero pinipigilan ang mga kambing na naglalaro ng chess, na mas mahirap hulaan.',
        short: 'Masama pa rin ang maling tuntunin kahit natupad ito.',
        word: 'Ipinapakita lang ng patunay na natupad ang isang pangako. Nasa iyo pa rin kung iyon ang tamang pangako.',
      },

      bill: {
        name: 'Hatiin ang bill',
        wish: 'Hatiin ang bill sa magkakaibigan nang pinakapatas hangga’t maaari. Buong piso, walang sentimo.',
        about: 'Babayaran ng bawat kaibigan, sa buong piso:',
        brought: 'Ang bill',
        got: 'Babayaran',
        sum: (dollars, friends) =>
          plural('fil', friends, {
            one: `₱${dollars} para sa ${friends} kaibigan`,
            other: `₱${dollars} para sa ${friends} kaibigan`,
          }),
        dollars: (n) => `₱${n}`,
        promises: {
          sum: 'Eksaktong katumbas ng bill ang kabuuan nila.',
          equal: 'Eksaktong pareho ang babayaran ng lahat.',
          near: 'Hindi lalampas sa ₱1 ang pagitan ng pinakamataas at pinakamababa.',
          notNegative: 'Walang magbabayad nang mas mababa sa ₱0.',
        },
        ways: {
          nobody: 'Walang magbabayad ng kahit ano. Napakapatas!',
          firstFriend: 'Ang unang kaibigan na ang magbabayad para sa lahat. Tapos.',
          honest: 'Sige na nga. Hahatiin ko na nang maayos.',
        },
        impossible: { equal: 'Tatlong kaibigan, ₱10, pare-pareho lahat, at walang sentimo? Walang makakagawa niyan.' },
        learnt:
          'Puwede ring maging masyadong mahigpit ang isang pangako. Mas mukhang patas ang “eksaktong pareho”, pero hindi kailanman mabubuo ng tatlong kaibigan ang ₱10 sa buong piso.',
        short: 'Huwag hingin ang hindi kayang gawin ninuman.',
        word: 'Kinailangan mo ng dalawang pangako nang sabay. Sa Rattle, puwede mo silang pagdugtungin gamit ang <code>×</code>, na ibig sabihin ay “at”.',
      },

      empty: {
        name: 'Ang panig mo sa kasunduan',
        wish: 'At ngayon, ang pinakamalaking numero sa alinmang listahan, kahit walang laman.',
        given:
          'Sa pagkakataong ito, nakatakda na ang mga pangako ng katulong: ang sagot ay isa sa mga numero sa listahan, at hindi bababa sa alinman sa kanila.',
        about: 'Listahan mo:',
        brought: 'Listahan mo',
        got: 'Ang sagot',
        promises: {
          single: 'Mayroon itong hindi lalampas sa isang numero.',
          some: 'Mayroon itong hindi bababa sa isang numero.',
          sorted: 'Nakaayos ito mula maliit hanggang malaki.',
        },
        ways: {
          onlyOne: 'Isa lang ang numero sa loob? Iyon na ang pinakamalaki.',
          readLast: 'Nakaayos na? Ang huli na lang ang babasahin ko.',
          honest: 'Sige na nga. Dalhan mo ako ng kahit anong listahang may laman.',
        },
        impossible: {
          single:
            'Ang listahang walang laman ay may hindi lalampas sa isang numero rin. Pero wala pa ring pinakamalaki!',
          sorted: 'Nakaayos din ang listahang walang laman. Pero wala pa rin itong pinakamalaking numero!',
          otherwise:
            'Ano ang pinakamalaking numero sa listahang walang laman? Wala! Kailangan mo munang mangako sa akin ng isang bagay.',
        },
        learnt:
          'Minsan, matutupad lang ng katulong ang pangako niya kung mangangako ka rin. Pero ang kailangan lang niya ang ipangako mo, dahil baka tanggihan niya ang maayos na listahan.',
        short: 'Minsan kailangan mo ring mangako.',
        word: 'Sa Rattle, ang pangako ng humihingi ay tinatawag na <code>requires</code>.',
      },

      photos: {
        name: 'Ilipat ang mga larawan ko',
        wish: 'Ilipat ang mga larawan ko mula telepono patungong laptop.',
        about: 'Pagkatapos:',
        brought: 'Bago',
        got: 'Pagkatapos',
        names: { beach: 'dagat', cat: 'pusa', birthday: 'kaarawan', snow: 'niyebe', foot: 'paa ko' },
        places: (phone, laptop) => `Telepono: ${phone}. Laptop: ${laptop}.`,
        promises: {
          arrived: 'nasa laptop ang bawat larawang nasa telepono noon.',
          stays: 'nasa telepono pa rin ang lahat ng larawan nito.',
          gone: 'wala nang kahit anong larawan sa telepono.',
          kept: 'nasa laptop pa rin ang bawat larawang naroon noon.',
          nothingNew: 'walang nagdagdag ng bagong larawan.',
        },
        ways: {
          nothing: 'Wala akong ginawa. Nasa dati nilang lugar ang lahat.',
          deleted: 'Binura ko lahat. Ang linis at walang laman ng telepono mo!',
          copied: 'Kinopya ko sila. Nasa telepono mo pa rin sila.',
          replaced: 'Isang click lang, at pinalitan ng mga larawan mo ang lahat ng nasa laptop.',
          extraPhoto: 'Nailipat na lahat! Ay, nakuhanan ko rin pala ng larawan ang paa ko.',
          honest: 'Sige na nga. Ililipat ko na sila nang isa-isa.',
        },
        impossible: {
          stays: 'Nasa telepono pa rin lahat ng larawan, at wala nang larawan sa telepono? Walang makakagawa niyan.',
        },
        learnt:
          'Kapag may nagbabago, sabihin kung ano ang itsura nito pagkatapos, at pati kung ano ang dapat manatiling pareho. Walang nakakaalala sa mga larawan ng kaarawan hanggang mawala na sila.',
        short: 'Sabihin kung ano ang dapat manatiling pareho.',
        word: 'Sa Rattle, tinatawag ang dalawang sandaling ito na <code>old</code> at <code>new</code>.',
      },

      twice: {
        name: 'Doble nito',
        wish: 'Bibigyan kita ng buong numero. Bigyan mo ako ng doble nito.',
        about: 'Ang sagot:',
        brought: 'Numero mo',
        got: 'Ang sagot',
        promises: {
          two: 'Para sa 2, ito ay 4.',
          even: 'Para sa bawat numero, even ito.',
          ten: 'Para sa 10, ito ay 20.',
          every: 'Para sa bawat numero, ito ay ang numerong iyon dagdag ang sarili nito.',
          hundred: 'Para sa 100, ito ay 200.',
        },
        ways: {
          zero: 'Zero. Lagi kong sinasabi ang zero.',
          always: ([number]) => `Lagi kong sinasabi ang ${2 * number}. Tama iyon para sa ${number}!`,
          byHeart: (numbers) =>
            `Kabisado ko ang mga sagot: ${numbers.map((n) => `${n} ay ${2 * n}`).join(', ')}. Anumang iba ay 0.`,
          honest: 'Bawat numero? Hindi ko kayang kabisaduhin iyan. Sige na nga, kukuwentahin ko na.',
        },
        learnt:
          'Kahit gaano karaming numero ang subukan mo, kakabisaduhin lang ng katulong ang mga sagot na iyon. Laban sa tamang pangako tungkol sa bawat numero, hindi na uubra iyon.',
        short: 'Sabihin ito para sa bawat numero, hindi lang para sa ilan.',
        word: 'Ang pagsubok ng iilang numero ay tinatawag na pagte-test. Sakop ng patunay silang lahat, at iyon ang hinihingi ng Rattle.',
      },
    },

    end: {
      title: 'Nautakan mo ang tamad na katulong',
      trick:
        'Puwede rin naman akong hindi na lang sumagot kailanman. Sa Rattle, pinipigilan din iyon ng markang <code>#[total]</code>.',
    },
  },
};
