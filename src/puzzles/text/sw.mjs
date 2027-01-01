// Maneno ya mafumbo. Majina Rattle na Stampede! na msimbo ndani ya <code>…</code> hubaki kama yalivyo.
import { plural } from '../../shared/plural.mjs';

export default {
  // Kile kisoma-skrini kinaita menyu yenye lugha nyingine
  language: 'Lugha',

  // Kwa kichupo cha kivinjari na injini za utafutaji
  title: 'Mshinde msaidizi mvivu kwa akili',
  description:
    'Mafumbo manane ya utulivu kuhusu ahadi. Msaidizi mvivu hutimiza kila ahadi unayoomba, kwa kazi ndogo iwezekanavyo. Je, unaweza kuomba ahadi sahihi?',

  heading: 'Mshinde msaidizi mvivu kwa akili',
  how: 'Mafumbo manane ya utulivu. Msaidizi hutimiza kila ahadi, kwa kazi ndogo awezavyo. Mfanye afanye kazi ipasavyo!',
  noScript: 'Mafumbo haya yanahitaji JavaScript, nayo imezimwa kwenye kivinjari chako.',

  // Kwa visoma-skrini pekee
  puzzles: 'Mafumbo',
  answer: 'Jibu la msaidizi',

  // Baada ya fumbo la mwisho. Kichwa kiko kwenye "script", hapa chini.
  end: {
    text: 'Wakati AI inaandika msimbo na kompyuta inakagua uthibitisho, kazi moja inabaki kwa watu: kuomba kitu sahihi. Hicho ndicho ulichokifanyia mazoezi sasa hivi.',
    course: 'Jifunze Rattle',
    bridge: 'Lugha tano, daraja moja',
    again: 'Cheza tena tangu mwanzo',
  },

  footer: {
    fair: 'Msaidizi anajua hila chache katika kila fumbo. Kivinjari chako huzijaribu kweli kwenye mifano mingi midogo, ya uvivu zaidi kwanza, na huonyesha ya kwanza inayotimiza ahadi zako zote.',
    game: 'Cheza Stampede!',
    start: 'Nenda kwenye ukurasa wa mwanzo',
  },

  // Kinachoonekana unapocheza
  script: {
    // Fumbo kwa nambari na jina lake
    puzzle: (n, name) => `Fumbo la ${n}: ${name}`,
    solvedPuzzle: (n, name) => `Fumbo la ${n}: ${name}, limetatuliwa`,
    count: (solved, all) => `${solved} kati ya ${all} yametatuliwa`,

    // Juu ya fumbo. wish ni unachoomba kutoka kwa msaidizi.
    wish: (wish) => `<span class="who">Unaomba:</span> “${wish}”`,
    question: {
      usual: 'Unataka ahadi zipi?',
      youPromise: 'Unaahidi nini kwa upande wako?',
      youAreLazy: 'Unachapa nini?',
    },

    // Kitufe kikubwa
    button: { ask: 'Mwombe msaidizi', type: 'Chapa ndani', next: 'Fumbo linalofuata', finish: 'Maliza' },

    // Kile msaidizi husema kabla hajajibu.
    helper: {
      asleep: 'Zzz… Niamshe ukiwa tayari.',
      ready: 'Sawa. Ni hayo tu?',
      youPromise: 'Niko tayari. Unaniahidi nini?',
      youAreLazy: 'Zamu yako! Unaweza kuwa mvivu kiasi gani?',
      // katika fumbo la manenosiri
      pickOne: 'Chagua moja kwanza!',
      lazier: 'Lo. Hilo ni la uvivu zaidi kunishinda!',
      tooMuchWork: 'Tovuti inasema ndiyo. Lakini hilo unaliita uvivu?',
      notAccepted: 'Ha, tovuti haitakuruhusu kuingia kwa hilo.',
      end: 'Nasalimu amri. Unafikiria kila kitu!',
    },

    // Ubao chini ya picha
    board: {
      empty: 'Hapa utaona unachopata.',
      lastAnswer: 'Jibu la mwisho:',
      noPromise: 'Hukuomba ahadi yoyote, kwa hivyo:',
      trick: 'Kila ahadi imetimizwa. Lakini tazama:',
      stuck: 'Hakuna anayeweza kufanya hili',
      tryAgain: 'Jaribu tena',
      notLazy: 'Si mvivu vya kutosha',
      solved: 'Limetatuliwa! Sasa msaidizi lazima afanye sawasawa.',
      solvedLazily: 'Limetatuliwa! Uvivu wa kiwango cha juu kabisa.',
      end: 'Hila moja imebaki',
      // safu, baada ya "Jibu"
      impossible: 'haiwezekani',
      refused: 'Siipokei orodha hii',
      // jina la safu
      wanted: 'Ulitaka',
    },
    promisedTooMuch: 'Uliahidi mengi mno. Sasa msaidizi anaweza kukataa orodha nzuri kabisa.',
    // promises: moja au mbili kati ya ahadi za chini, bila nukta
    onlyNeeded: (promises) => `Ulihitaji tu ${promises.map((promise) => `“${promise}”`).join(' na ')}.`,
    notNeeded: (promise) => `Hukuhitaji “${promise}”. Zingine zinatosha.`,
    seeTrick: 'Unataka kuona hila? Ondoa ahadi uliyohitaji na uombe tena.',
    seeTrickOfYours: 'Unataka kuona hila? Ahidi kitu kimoja zaidi na uombe tena.',
    // lesson: kichwa cha somo, kama kiungo
    more: (section, lesson) => `Zaidi kwenye kozi, sehemu ya ${section}: ${lesson}`,

    // Kwa visoma-skrini pekee
    aloud: { helper: (sentence) => `Msaidizi anasema: ${sentence}`, row: (name, value) => `${name}: ${value}.` },

    // Kati ya vitu katika orodha: 3, 9, 4
    comma: ', ',
    // Orodha isiyo na kitu ndani yake
    nothing: 'hakuna',
    empty: 'tupu',

    // Mafumbo manane.
    rounds: {
      biggest: {
        name: 'Nambari kubwa zaidi',
        wish: 'Orodha yangu ina nambari hadi 1,000. Ipi ni kubwa zaidi?',
        about: 'Jibu:',
        brought: 'Orodha yako',
        got: 'Jibu',
        promises: {
          atLeast: 'Ni angalau kubwa sawa na kila nambari katika orodha.',
          inList: 'Ni mojawapo ya nambari katika orodha.',
          bigger: 'Ni kubwa kuliko kila nambari katika orodha.',
        },
        ways: {
          zero: 'Sifuri. Mimi husema sifuri daima.',
          million: 'Milioni moja! Hiyo inashinda kila kitu kwenye orodha yako.',
          first: 'Ninasoma tu nambari ya kwanza. Imo kwenye orodha!',
          honest: 'Sawa. Nitapitia orodha yote.',
        },
        impossible: { bigger: 'Kubwa kuliko zote, na pia mojawapo ya hizo? Hakuna anayeweza kufanya hivyo.' },
        learnt: 'Ahadi moja huzuia jibu lisiwe dogo mno. Nyingine hulizuia lisibuniwe tu. Unahitaji nusu zote mbili.',
        short: 'Omba nusu zote mbili: si ndogo mno, na si ya kubuniwa.',
        word: 'Katika Rattle, ahadi kuhusu jibu huitwa <code>ensures</code>.',
      },

      order: {
        name: 'Ipange kwa mpangilio',
        wish: 'Panga orodha yangu kwa mpangilio, kutoka ndogo hadi kubwa. Ina nambari kamili kutoka 0 hadi 1,000.',
        about: 'Orodha mpya:',
        brought: 'Orodha yako',
        got: 'Orodha mpya',
        promises: {
          inOrder: 'Inaenda kutoka ndogo hadi kubwa.',
          asLong: 'Ni ndefu sawa na orodha ya zamani.',
          hasAll: 'Ina kila nambari iliyokuwa katika orodha ya zamani.',
          sameNumbers: 'Ina nambari zilezile za orodha ya zamani, na kila moja mara zilezile.',
        },
        ways: {
          untouched: 'Hii hapa orodha yako tena. Sikuigusa.',
          nothing: 'Orodha tupu. Hakuna kitu ndani yake kilicho katika mpangilio mbaya!',
          zeros: 'Sifuri pekee. Ndefu sawa na yako, na katika mpangilio kamili.',
          upToThousand: 'Hizi hapa nambari zote hadi elfu moja. Zako zimo humo mahali fulani.',
          repeatLast: 'Kuna kitu kilikuwemo mara mbili. Nimesahau ni kipi, kwa hivyo nimerudia cha mwisho.',
          honest: 'Sawa. Nitaipanga kweli.',
        },
        learnt:
          '“Kwa mpangilio” haisemi chochote kuhusu kilichomo kwenye orodha. “Nambari zilezile, kila moja mara zilezile” ndiyo nusu ambayo watu husahau.',
        short: 'Sema kinachopaswa kuwemo ndani yake, na si tu jinsi kinavyoonekana.',
        word: 'Huu ni mtego maarufu, na kozi ina somo zima kuuhusu.',
      },

      guest: {
        name: 'Orodha ya wageni',
        wish: 'Tafuta jina kwenye orodha ya wageni. Niambie nambari yake, au sema ‘hayupo’.',
        about: 'Jibu:',
        brought: 'Unatafuta',
        got: 'Jibu',
        // Majina manne mafupi, kwa mpangilio wa alfabeti
        names: { ana: 'Ana', ben: 'Ben', cleo: 'Cleo', dora: 'Dora' },
        // Baada ya "Unatafuta". names: kama "Ana, Ben, Cleo"
        search: (name, names) => `${name}, katika orodha ${names}`,
        searchNobody: (name) => `${name}, katika orodha isiyo na mtu`,
        // Baada ya "Jibu"
        place: (n) => `nambari ${n}`,
        notThere: '“hayupo”',
        promises: {
          hit: 'Ikiwa ni nambari, jina lina nambari hiyo kwenye orodha.',
          miss: 'Ikiwa ni “hayupo”, jina halipo kwenye orodha.',
          alwaysNumber: 'Daima ni nambari, na kamwe si “hayupo”.',
        },
        ways: {
          notThere: 'Hayupo. Sikuhangaika hata kutazama.',
          numberOne: 'Nambari 1. Kila mtu ni nambari 1!',
          honest: 'Sawa. Nitasoma orodha kuanzia juu hadi chini.',
        },
        impossible: {
          alwaysNumber:
            'Na ikiwa jina halipo kwenye orodha? Basi hakuna nambari iliyo sahihi, na huniruhusu kusema “hayupo”.',
        },
        learnt: 'Kuna aina mbili za majibu hapa, nambari na “hayupo”. Kila aina inahitaji ahadi yake yenyewe.',
        short: 'Kila aina ya jibu inahitaji ahadi yake yenyewe.',
        word: 'Mfano rasmi wa Rattle una ahadi hizi mbili hasa. Zinaitwa <code>hit</code>, kwa kupatikana, na <code>miss</code>, kwa kutopatikana.',
      },

      password: {
        name: 'Zamu yako kuwa mvivu',
        wish: 'Tovuti inataka nenosiri kutoka kwako. Fanya kiasi tu unacholazimika!',
        given: 'Nenosiri lazima liwe na:',
        // Kanuni za tovuti. Nenosiri lenye zote nne hufungua mlango.
        promises: { long: 'angalau herufi 8', capital: 'herufi kubwa', number: 'nambari', sign: 'ishara, kama ! au ?' },
        // Manenosiri ya kuchagua. "short" huvunja long pekee; "hard" na "common" zinatimiza zote nne;
        // "goats" huvunja capital, number, sign na kupita long.
        picks: {
          short: { password: 'Aa1!', says: 'La uvivu, lakini fupi mno.' },
          hard: {
            password: 'kP8!mW4?zB6',
            says: 'Lina vitu vyote vinne. Lakini nani anaweza kukumbuka hilo? Kazi kubwa mno kwa msaidizi mvivu.',
          },
          common: {
            password: 'Nenosiri1!',
            says: 'Lina vitu vyote vinne, na ni mojawapo ya ya kwanza ambayo mwizi angejaribu.',
          },
          goats: {
            password: 'mbuzi saba wa zambarau wanacheza sataranji',
            says: 'Hilo ni gumu sana kubashiri! Lakini halina herufi kubwa, halina nambari na halina ishara.',
          },
        },
        learnt:
          'Kanuni hizi ni dhaifu mno na kali mno kwa wakati mmoja. Zinaruhusu “Nenosiri1!” kuingia, na zinazuia mbuzi wanaocheza sataranji, ambalo ni gumu zaidi kubashiri.',
        short: 'Kanuni mbaya bado ni mbaya hata ikitimizwa.',
        word: 'Uthibitisho huonyesha tu kuwa ahadi imetimizwa. Kama ilikuwa ahadi sahihi ni juu yako.',
      },

      bill: {
        name: 'Gawanya bili',
        wish: 'Gawanya bili kati ya marafiki kwa haki iwezekanavyo. Dola kamili, bila senti.',
        about: 'Kile kila rafiki analipa, kwa dola kamili:',
        brought: 'Bili',
        got: 'Wanalipa',
        // Baada ya "Bili", friends: 1 hadi 5. Na baada ya "Wanalipa": $4, $3, $3
        sum: (dollars, friends) =>
          plural('sw', friends, {
            one: `$${dollars} kwa rafiki ${friends}`,
            other: `$${dollars} kwa marafiki ${friends}`,
          }),
        dollars: (n) => `$${n}`,
        promises: {
          sum: 'Zote kwa pamoja ni sawa kabisa na bili.',
          equal: 'Kila mtu analipa kiasi sawa kabisa.',
          near: 'Anayelipa zaidi na anayelipa kidogo wanatofautiana kwa dola 1 pekee au chini.',
          notNegative: 'Hakuna anayelipa chini ya $0.',
        },
        ways: {
          nobody: 'Hakuna anayelipa chochote. Haki kabisa!',
          firstFriend: 'Rafiki wa kwanza analipia kila mtu. Imekwisha.',
          honest: 'Sawa. Nitaigawanya vizuri.',
        },
        impossible: { equal: 'Marafiki watatu, $10, wote sawa, na bila senti? Hakuna anayeweza kufanya hivyo.' },
        learnt:
          'Ahadi pia inaweza kuwa kali mno. “Kiasi sawa kabisa” inasikika kwa haki zaidi, lakini marafiki watatu hawawezi kamwe kutimiza $10 kwa dola kamili.',
        short: 'Usiombe kitu ambacho hakuna anayeweza kukifanya.',
        word: 'Ulihitaji ahadi mbili kwa wakati mmoja. Katika Rattle unaweza kuziunganisha kwa <code>×</code>, inayomaanisha “na”.',
      },

      empty: {
        name: 'Upande wako wa makubaliano',
        wish: 'Na sasa nambari kubwa zaidi ya orodha yoyote, hata iliyo tupu.',
        given:
          'Wakati huu ahadi za msaidizi hazibadiliki: jibu ni mojawapo ya nambari katika orodha, na angalau kubwa sawa na zote.',
        about: 'Orodha yako:',
        brought: 'Orodha yako',
        got: 'Jibu',
        // Hapa unamwahidi kitu msaidizi
        promises: {
          single: 'Haina zaidi ya nambari moja.',
          some: 'Ina angalau nambari moja.',
          sorted: 'Imepangwa kwa mpangilio, kutoka ndogo hadi kubwa.',
        },
        ways: {
          onlyOne: 'Nambari moja tu ndani yake? Basi hiyo ndiyo kubwa zaidi.',
          readLast: 'Tayari imepangwa? Basi nasoma ya mwisho pekee.',
          honest: 'Sawa. Niletee orodha yoyote yenye kitu ndani yake.',
        },
        impossible: {
          single: 'Orodha tupu nayo haizidi nambari moja. Na bado haina nambari kubwa zaidi!',
          sorted: 'Orodha tupu nayo imo kwenye mpangilio. Na bado haina nambari kubwa zaidi!',
          otherwise: 'Nambari kubwa zaidi katika orodha tupu ni ipi? Hakuna! Lazima uniahidi kitu kwanza.',
        },
        learnt:
          'Wakati mwingine msaidizi anaweza kutimiza ahadi yake tu ikiwa nawe unaahidi kitu. Lakini ahidi kile tu anachohitaji, la sivyo anaweza kukataa orodha nzuri kabisa.',
        short: 'Wakati mwingine nawe lazima uahidi kitu.',
        word: 'Katika Rattle, ahadi ya yule anayeomba huitwa <code>requires</code>.',
      },

      photos: {
        name: 'Hamisha picha zangu',
        wish: 'Hamisha picha zangu kutoka kwenye simu yangu kwenda kwenye kompyuta mpakato yangu.',
        // Ahadi zinaendelea baada ya hili
        about: 'Baadaye:',
        brought: 'Kabla',
        got: 'Baadaye',
        // Kilichomo kwenye picha. "foot" ni picha ya msaidizi mwenyewe.
        names: { beach: 'ufukwe', cat: 'paka', birthday: 'siku ya kuzaliwa', snow: 'theluji', foot: 'mguu wangu' },
        // phone na laptop: kama "ufukwe, paka", au "hakuna"
        places: (phone, laptop) => `Simu: ${phone}. Kompyuta mpakato: ${laptop}.`,
        promises: {
          arrived: 'kompyuta mpakato ina kila picha iliyokuwa kwenye simu.',
          stays: 'simu bado ina picha zake zote.',
          gone: 'hakuna picha tena kwenye simu.',
          kept: 'kompyuta mpakato bado ina kila picha iliyokuwa nayo awali.',
          nothingNew: 'hakuna aliyeongeza picha mpya.',
        },
        ways: {
          nothing: 'Sikufanya chochote. Kila kitu kipo kilipokuwa.',
          deleted: 'Nimezifuta zote. Simu yako iko tupu kabisa!',
          copied: 'Nimezinakili. Bado zipo kwenye simu yako pia.',
          replaced: 'Bofya moja tu, na picha zako zimechukua nafasi ya kila kitu kwenye kompyuta mpakato.',
          extraPhoto: 'Zote zimehamishwa! Lo, nilipiga pia picha ya mguu wangu.',
          honest: 'Sawa. Nitazihamisha moja baada ya nyingine.',
        },
        impossible: {
          stays: 'Picha zote bado ziko kwenye simu, na hakuna picha kwenye simu? Hakuna anayeweza kufanya hivyo.',
        },
        learnt:
          'Kitu kinapobadilika, sema jinsi kinavyoonekana baadaye, na pia kile kinachopaswa kubaki kama kilivyokuwa. Hakuna anayekumbuka picha za siku ya kuzaliwa hadi zinapopotea.',
        short: 'Sema kinachopaswa kubaki kama kilivyokuwa.',
        word: 'Katika Rattle, nyakati hizi mbili huitwa <code>old</code> na <code>new</code>.',
      },

      twice: {
        name: 'Mara mbili yake',
        wish: 'Nitakupa nambari kamili. Nipe mara mbili yake.',
        about: 'Jibu:',
        brought: 'Nambari yako',
        got: 'Jibu',
        promises: {
          two: 'Kwa 2, ni 4.',
          even: 'Kwa kila nambari, ni shufwa.',
          ten: 'Kwa 10, ni 20.',
          every: 'Kwa kila nambari, ni nambari hiyo jumlisha yenyewe.',
          hundred: 'Kwa 100, ni 200.',
        },
        ways: {
          zero: 'Sifuri. Mimi husema sifuri daima.',
          always: ([number]) => `Mimi husema ${2 * number} daima. Hiyo ni sahihi kwa ${number}!`,
          byHeart: (numbers) =>
            `Nimekariri majibu: ${numbers.map((n) => `${n} ni ${2 * n}`).join(', ')}. Kingine chochote ni 0.`,
          honest: 'Kila nambari? Siwezi kukariri hilo. Sawa, nitafanya hesabu.',
        },
        learnt:
          'Hata ujaribu nambari ngapi, msaidizi hukariri majibu hayo. Dhidi ya ahadi sahihi kuhusu kila nambari, hilo halisaidii tena.',
        short: 'Sema kwa kila nambari, na si kwa chache tu.',
        word: 'Kujaribu nambari chache huitwa majaribio. Uthibitisho huzifunika zote, na ndicho Rattle inachoomba.',
      },
    },

    end: {
      title: 'Umemshinda msaidizi mvivu kwa akili',
      // Msaidizi anazungumza
      trick: 'Ningeweza tu kutojibu kamwe. Katika Rattle, alama <code>#[total]</code> huzuia hilo pia.',
    },
  },
};
