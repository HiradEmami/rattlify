// Maneno yote ya rejea fupi.
// `msimbo` ndani ya alama hizi za backtick ni msimbo: uache kama ulivyo. Vivyo hivyo kwa majina ya faili, Rattle, AnTT na ishara kama ≡.
import { plural } from '../../shared/plural.mjs';

export default {
  // Kichwa cha ukurasa na cha PDF
  title: 'Rejea fupi ya Rattle',
  // Kwa injini za utafutaji, herufi zisizozidi takriban 160
  description:
    'Lugha ya Rattle mahali pamoja: ahadi, alama, mantiki, mbinu, vitanzi, amri, makosa ya kawaida na ishara za kunakili. Imetengenezwa kwa kuchapisha.',
  // Husomwa kwa sauti kwa orodha ya lugha
  languages: 'Lugha',

  top: {
    heading: 'Rejea fupi ya Rattle',
    intro: 'Unachotafuta mara kwa mara, vyote mahali pamoja. Iache wazi unapofanya kazi, au ibebe pamoja nawe.',
    startPage: 'Ukurasa wa mwanzo',
    // Lebo mbili kwenye karatasi ndogo zinazoning'inia kwenye mstari: takriban herufi 12 na 22
    download: 'Pakua PDF',
    posters: 'Bango au pedi',
  },

  // Upau wenye sehemu ya utafutaji na orodha ya sehemu
  bar: {
    // Hukaa mbele ya kisanduku na kwenye kitufe karibu nacho: neno moja fupi kila moja
    find: 'Tafuta',
    parts: 'Sehemu',
    // Kijivu kwenye kisanduku tupu, herufi zisizozidi takriban 18
    example: 'mfano: kitanzi',
    showEverything: 'Onyesha yote',
    closest: 'Hakuna kitu hapa chenye maneno haya yote. Haya ndiyo yanayokaribia zaidi:',
  },

  // Makundi manne ya sehemu. Yapo pia kwenye orodha ya kushoto: herufi zisizozidi takriban 20
  groups: { 'write-it': 'Iandike', 'say-it': 'Iseme', 'prove-it': 'Ithibitishe', 'build-it': 'Ijenge' },

  // Kiungo karibu na kila kichwa, na kinachosomwa kwa sauti
  lesson: 'Somo',
  lessonAbout: (part) => `Somo: ${part}`,
  // Kitufe juu ya kipande cha msimbo
  copy: 'Nakili',

  // Sehemu kumi na sita, kwa mpangilio zinavyokaa kwenye karatasi.
  parts: {
    'one-function-three-files': {
      title: 'Kitendakazi kimoja, faili tatu',
      search: 'mfano mifano hello world kwanza rahisi msingi anza pamoja ubainishaji spec uthibitisho proof max kubwa',
      notes: {
        threeFiles:
          'Msimbo, unachoahidi, na uthibitisho. Mstari huu mmoja huruhusu mbinu kujaribu kila lengo. Lengo likibaki wazi, unalithibitisha kwa mkono. Mfano rasmi hufanya hivyo kwa `max`, bila mstari huu.',
      },
    },

    promises: {
      title: 'Ahadi',
      search:
        'mkataba mikataba ahadi kifungu vifungu ubainishaji spec sharti masharti dhamana kabla baada ukaguzi contract promise',
      rows: {
        requires: {
          says: 'Yeyote anayeita kitendakazi anathibitisha P.',
          search: 'sharti kabla ingizo hoja precondition',
        },
        ensures: {
          says: 'Q ni kweli kitendakazi kinaporudi.',
          search: 'sharti baada matokeo rudi jibu postcondition return',
        },
        ensuresWithName: { says: 'Vilevile, kikiwa na jina lake chenyewe.' },
        panicsOnlyIf: {
          says: 'Kinaweza kusimama kwa mshtuko (panic) tu ikiwa P ni kweli.',
          search: 'mshtuko panic kuanguka crash',
        },
        totalIf: {
          says: 'Kinaisha kwa hakika ikiwa P ni kweli.',
          search: 'kuisha mwisho kukoma terminate termination',
        },
        ghost: {
          says: 'Thamani ambayo mikataba pekee huiona. Mwitaji huichagua.',
          search: 'kigeu parameta variable parameter',
        },
        prove: {
          says: 'Ndani ya mwili: thibitisha P hapa, na uitumie chini zaidi.',
          search: 'hakikisha ukweli hatua assert fact',
        },
      },
      notes: {
        order:
          'Zote isipokuwa `prove!` hukaa kati ya saini na mwili, kwa mpangilio wowote. Unaweza kuwa na `requires` na `ensures` kadhaa. Ikiwa kifungu kina zaidi ya mstari mmoja, huanza chini ya `{` yake.',
      },
    },

    'marks-above-a-function': {
      title: 'Alama juu ya kitendakazi',
      search: 'alama sifa lebo mark attribute annotation tag',
      rows: {
        noMark: {
          // Maoni katika msimbo: maneno baada ya // yanatafsiriwa
          code: '// bila alama',
          says: 'Kinaweza kupata mshtuko au kuendelea milele, lakini kumbukumbu ni salama. Hakiwezi kuchapisha, isipokuwa kreti liwe na `#![dialect(Rust)]`.',
        },
        neverPanics: { says: 'Hakipati mshtuko (panic).', search: 'mshtuko panic kuanguka salama crash safe' },
        total: {
          says: 'Hakipati mshtuko, na kinaisha.',
          search: 'mwisho kuisha milele terminate termination infinite',
        },
        unconfined: {
          says: 'Kinaweza kuchapisha kwa `println!`, kusoma faili na kutoka.',
          search: 'chapisha matokeo ingizo io faili print',
        },
        totalFile: { says: 'Juu ya faili kuu: vitendakazi vyote ni kamili (total).' },
        partial: { says: 'Kitendakazi hiki si lazima kiwe kamili (total), hata chini ya `#![total]`.' },
        deriveDrop: {
          says: 'Kwenye aina: unaweza kutupa thamani zake. Bila hii, kila moja lazima itumike yote.',
          search: 'haribu achilia kumbukumbu futa drop destroy free',
        },
      },
    },

    'names-in-a-contract': {
      title: 'Majina katika mkataba',
      search: 'jina majina kigeu vigeu thamani name variable value',
      rows: {
        result: {
          says: 'Kile kitendakazi kinarudisha. Sehemu za jozi ni `result.0` na `result.1`.',
          search: 'matokeo rudi jibu return output',
        },
        value: { says: 'Thamani yenyewe, ikiwa si `&`.' },
        now: { says: 'Kile `&` inachoelekeza.', search: 'rejeleo kiashiria ukopaji mkopo reference pointer borrow' },
        old: {
          says: 'Kile `&mut` ilichoelekeza wakati wa wito.',
          search: 'zamani kabla awali badilika mkopo reference borrow mutable',
        },
        new: { says: 'Kilichopo hapo mkopo unapoisha.', search: 'baada kipya badilika mkopo reference borrow' },
        length: {
          says: 'Urefu wa orodha, na kamwe si `xs.len()`. Kwa `&`, andika `length xs.now`.',
          search: 'urefu ukubwa idadi vipengele orodha len size vec array slice',
        },
        specs: { says: '`f` yako mwenyewe kutoka `specs/Lib.antt`.' },
        types: { says: 'Kibaki `LIMIT` katika msimbo wako.', search: 'const thabiti kibaki' },
        quoted: {
          // data, open na record ni maneno ya lugha ya AnTT: yaache
          says: 'Parameta yenye jina kama neno la AnTT, kama data, open au record.',
          search: 'neno maalum alama za nukuu keyword reserved',
        },
      },
    },

    'what-a-contract-sees': {
      title: 'Kile mkataba unachoona',
      search: 'aina nambari tarakimu kamili badilisha type types number integer',
      rows: {
        unsigned: {
          says: 'ℕ, nambari kuanzia 0 kwenda juu. Kuwa makini: `3 - 5` ni 0.',
          search: 'kamili asili hasi kutoa unsigned natural minus negative',
        },
        signed: {
          says: 'ℤ, yenye ishara zake: `x <ℤ pos 100`, `x +ℤ pos 1`.',
          search: 'kamili alama hasi kutoa signed int negative minus',
        },
        bool: { says: 'Bool, ambayo ni thamani. Andika `result ≡ true`.', search: 'boolean kweli uongo true false' },
        list: {
          says: 'Orodha. Kwa `&`, ongeza `.now`.',
          search: 'orodha safu vekta vipengele array vector slice list',
        },
        string: { says: 'Orodha ya baiti zake. Kwa `&`, ongeza `.now`.', search: 'maandishi herufi tungo string text' },
        pair: { says: 'Jozi, yenye `.0` na `.1`.', search: 'jozi tuple' },
        box: { says: 'T pekee.', search: 'kiashiria heap pointer' },
      },
    },

    'saying-it-in-logic': {
      title: 'Kusema kwa mantiki',
      search: 'mantiki kanuni kauli hisabati logic formula proposition math',
      rows: {
        equal: { says: 'Zinalingana.', search: 'sawa lingana equal equality' },
        notEqual: { says: 'Hazilingani.', search: 'tofauti si sawa unequal different' },
        less: {
          says: 'Ndogo kuliko. Isizidi. Kwa “angalau”, igeuze: `b ≤ a`.',
          search: 'ndogo kubwa zaidi pungufu angalau linganisha kati nambari compare less greater',
        },
        and: { says: 'A na B.', search: 'na zote mbili and conjunction' },
        or: { says: 'A au B.', search: 'au mojawapo or disjunction' },
        implies: { says: 'Ikiwa A, basi B.', search: 'ikiwa basi kama implies implication' },
        not: { says: 'A ni uongo.', search: 'si hapana kukanusha not negation' },
        forAll: { says: 'P ni kweli kwa kila nambari i.', search: 'kwa kila yote yoyote kipengele forall quantifier' },
        exists: { says: 'Kuna nambari i ambayo P ni kweli.', search: 'kuna ipo baadhi kipengele exists quantifier' },
        trueAndFalse: { says: 'Kweli daima. Kamwe si kweli.' },
      },
    },

    'antt-the-language-of-specs': {
      title: 'AnTT, lugha ya ubainishaji',
      search: 'ubainishaji spec specs sintaksia lugha syntax',
      rows: {
        call: { says: 'Huita f na x na y, bila koma.', search: 'wito hoja kitendakazi apply argument function' },
        brackets: { says: 'Maingizo marefu huwekwa kwenye mabano.' },
        spaces: { says: 'Nafasi zina maana. `a+b` ni jina moja.' },
        lambda: { says: 'Kitendakazi kidogo kisicho na jina.', search: 'lambda closure kisicho na jina' },
        cond: { says: 'a ikiwa jaribio ni kweli, na b ikiwa sivyo.', search: 'ikiwa la sivyo sharti if else' },
        compare: { says: 'Ndogo kuliko, isizidi na sawa, kama Bool.', search: 'linganisha ndogo nambari compare' },
        cons: { says: 'Orodha inayoanza na x.', search: 'cons kichwa mwanzo mkia head tail' },
        append: {
          says: 'Huunganisha orodha mbili. Zingatia nafasi katika `[ x ]`.',
          search: 'unganisha ongeza mwisho append concat push join',
        },
        elim: { says: 'Huangalia kila hali, kama `match`.', search: 'hali ruwaza cases pattern match' },
        abbrev: {
          says: 'Huanza ufafanuzi ambao mikataba inaweza kutumia na uthibitisho unaweza kuuchunguza.',
          search: 'fafanua ufafanuzi kitendakazi define definition',
        },
        importInSpecs: { says: 'Uingizaji. Katika faili `.antt`, hata ℕ huhitaji mmoja.', search: 'ingiza import' },
        importInCode: { says: 'Uingizaji katika faili `.rt`.', search: 'ingiza import' },
        importNumbers: {
          says: 'Nambari na ishara zake. `◌` huonyesha mahali ingizo linapokaa.',
          search: 'ingiza jumlisha import plus',
        },
        importLength: {
          says: 'Si kutoka `std.List`, kwa sababu hiyo haifai ndani ya mkataba.',
          search: 'ingiza urefu ukubwa import len size',
        },
      },
    },

    'rattle-asks-for-a-proof-here': {
      title: 'Rattle huomba uthibitisho hapa',
      searchFirst: 'thibitisha uthibitisho prove proof',
      search: 'kufurika mshtuko panic kuanguka nambari lengo malengo overflow crash integer obligation goal',
      rows: {
        arithmetic: {
          says: 'Matokeo yanatoshea katika aina, kwa hivyo hakuna kufurika. Vivyo hivyo kwa `-a`.',
          search: 'kufurika kubwa mno jumlisha toa zidisha hisabati overflow underflow add subtract multiply',
        },
        division: {
          says: 'b si sifuri, na matokeo ya `a / b` yanatoshea.',
          search: 'gawanya mgawanyo baki sifuri divide division modulo zero',
        },
        shift: { says: 'n ni angalau 0, na ndogo kuliko idadi ya biti katika a.', search: 'sogeza biti shift' },
        index: {
          says: 'i imo ndani ya orodha.',
          search: 'faharasa nje ya mipaka safu orodha kipengele index bounds array vec',
        },
        range: {
          says: 'Kipindi chote kimo ndani. Kwenye maandishi, hakikati herufi katikati.',
          search: 'kipande sehemu nje ya mipaka slice range substring',
        },
        cast: { says: 'n inatoshea katika aina mpya.', search: 'badilisha aina cast convert' },
        floats: {
          says: 'Ikiwa ni `f64` au `f32`: matokeo si NaN, yaani “si nambari”.',
          search: 'desimali float decimal',
        },
      },
      notes: {
        mayNotFit:
          'Huenda isitoshee? Mwombe mwitaji kwa `requires`, jaribu kwa `a.checked_add(b)`, anza tena kwa 0 kwa `a.wrapping_add(b)`, au chagua aina kubwa zaidi. Kwa `#![dialect(Rust)]` hakuna uthibitisho hapa: jumla kubwa mno au faharasa mbaya husimamisha programu.',
      },
    },

    tactics: {
      title: 'Mbinu',
      searchFirst: 'thibitisha uthibitisho prove proof',
      search: 'mbinu tatua otomatiki lengo malengo lema tactic tactics solver auto goal lemma',
      rows: {
        refl: { says: 'Pande zote mbili ni sawa zinapokokotolewa.', search: 'usawa reflexivity' },
        omega: {
          says: 'Kujumlisha, kutoa na ulinganisho. Ijaribu kwanza.',
          search: 'hisabati nambari usawa arithmetic linear inequality',
        },
        grind: { says: 'Hisabati ikichanganywa na milinganyo na hali. Ijaribu ifuatayo.' },
        grindQf: {
          says: 'Msimbo wenye matawi. Ni haraka kuliko `grind`, lakini ipe lema maingizo yake: `grind_qf (lemma x)`.',
        },
        rewrite: {
          says: 'Hubadilisha upande mmoja wa mlinganyo kwa mwingine.',
          search: 'andika upya badilisha rewrite replace',
        },
        simp: {
          says: 'Hubadilisha kwa a na b, tena na tena, hadi hakuna kinachobadilika.',
          search: 'rahisisha simplify rewrite',
        },
        omegaWithFacts: { says: '`omega` ile ile, pamoja na a na b kama ukweli wa ziada.' },
        hole: {
          says: 'Pengo. Ujenzi huchapisha kinachokosekana hapo.',
          search: 'pengo mapengo kukosekana kwama hole holes stuck',
        },
      },
    },

    'a-loop-and-its-invariant': {
      title: 'Kitanzi na kisichobadilika',
      search:
        'kitanzi vitanzi mzunguko mizunguko kisichobadilika visivyobadilika for while kurudia kipimo mwisho kuhesabu loop loops invariant measure terminate',
      captions: { specs: 'specs/Lib.antt, baada ya uingizaji wake', measure: 'Kitanzi cha while kinachopaswa kuisha' },
      notes: {
        // Hukaa mbele ya inayofuata kwenye skrini, lakini si kwenye karatasi.
        inWords:
          'Kwa maneno: hesabu hadi sasa, jumlisha hesabu katika sehemu iliyobaki ya orodha, ni hesabu kamili, na `count` kamwe haiwi kubwa kuliko urefu wa orodha.',
        names:
          'Weka jina la kreti lako mahali `spikes` ipo. Kitanzi cha `for` hupata jina la kigeu chake, kwa hivyo `x` hutoa `loop-x`, na `x-iterator` ni kilichobaki cha orodha.',
        measure:
          'Hii huingia kwenye `record { … }` ile ile, baada ya kisichobadilika cha kitanzi. Ni nambari inayopungua. Kitanzi hupata jina la kigeu cha kwanza katika sharti lake. Katika mstari huu, `&` ni `now.items` tu, si `now.items.now`.',
      },
    },

    'a-type-with-a-rule': {
      title: 'Aina yenye kanuni',
      search: 'struct muundo darasa enum data uga kisichobadilika kielelezo aina type invariant model',
      notes: {
        rule: 'Yeyote anayetengeneza au kubadilisha `Even` huthibitisha kanuni hiyo. Kila mmoja mwingine anaweza kuitumia. Kielelezo kinasema mikataba huona nambari tu.',
      },
    },

    'files-of-a-project': {
      title: 'Faili za mradi',
      searchFirst: 'wapi weka',
      search:
        'faili folda mradi miradi sakinisha maandalizi anza tengeneza mpya pakua toleo vitegemezi maktaba kreti crate bazel muundo file folder project setup install',
      rows: {
        main: { says: 'Programu, pamoja na mikataba yake. Maktaba ina `src/lib.rt`.' },
        specs: { says: 'Ufafanuzi ambao mikataba hutumia.' },
        proofs: { says: 'Uthibitisho.' },
        invariants: { says: 'Kinachobaki kuwa kweli katika kila kitanzi.' },
        build: { says: 'Jina la kreti, na linachohitaji. Maktaba hutumia `rattle_library`.' },
        module: { says: 'Mahali pa kuipata Rattle. Moja kwa mradi mzima, katika folda yake ya juu.' },
        bazelVersion: { says: 'Toleo sahihi la Bazel. Linakili kutoka folda ya Rattle.' },
      },
    },

    commands: {
      title: 'Amri',
      search:
        'amri endesha jenga kusanya kikusanyaji jaribio majaribio kagua kituo thibitisha bazel cargo command run build compile test verify',
      // PREFIX na TEST ziko ndani ya amri: ziache
      rows: {
        dev: { says: 'Unapofanya kazi. Huonyesha malengo ambayo bado yako wazi.' },
        devOnly: { says: 'Vitendakazi pekee ambavyo majina yake yanaanza na PREFIX.' },
        devTests: { says: 'Mtazamo wa haraka wa vitendakazi vyako vya `#[test]`. Si ukaguzi halisi.' },
        build: { says: 'Ukaguzi halisi. Amri za `.dev` hazihesabiwi.' },
        run: { says: 'Ukaguzi halisi, kisha huendesha programu.' },
        test: {
          says: 'Huendesha vitendakazi vyako vya `#[test]`. TEST ni jina la kanuni ya `rattle_test` katika BUILD.bazel.',
        },
        unproved: {
          says: 'Huruka uthibitisho wote, kwa hivyo hakuna dhamana yoyote. Inahitaji chaguo zaidi, zilizoko kwenye README ya Rattle.',
        },
      },
    },

    'when-it-doesnt-work': {
      title: 'Inaposhindikana',
      search:
        'kosa makosa ujumbe shindwa haifanyi haijengi haijengwi haikusanyi haipiti haiendeshi haifungiki inashindwa imeshindwa rekebisha tatizo matatizo imevunjika msaada kwama hitilafu onyo ujenzi error fail fix problem stuck debug bug',
      rows: {
        staysOpen: {
          says: 'Lengo linaonekana rahisi lakini linabaki wazi: andika `abbrev pub f`, ili uthibitisho uweze kuona ndani.',
        },
        notAField: { says: 'Kitanzi kina jina lingine. Malengo yaliyochapishwa hulifichua.' },
        mixedNumbers: { says: 'Nambari zenye alama na zisizo na alama zimechanganywa. Tumia `<ℤ`, `+ℤ` na `pos 5`.' },
        boolAsType: { says: 'Andika `b ≡ true` na si `b` pekee.' },
        lost: { says: 'Ongeza `#[derive(Drop)]` kwenye aina, au `T: Drop`.' },
        unconfined: { says: 'Unachapisha kitu. Ongeza alama hiyo, na weka ahadi kwenye kitendakazi kingine.' },
        omegaFails: {
          says: 'Ukweli unakosekana, au ni zaidi ya hisabati. Soma thamani inazochapisha, au jaribu `grind`.',
        },
      },
      notes: {
        nameNotFound:
          'Jina halipatikani? Mara nyingi uingizaji (import) unakosekana. Lengo kuhusu orodha linabaki wazi baada ya push? Andika mistari hii badala ya ule wenye `default_tactic`:',
      },
    },

    'before-you-call-it-done': {
      title: 'Kabla hujasema imekamilika',
      search: 'orodha kagua maliza tayari pitia kamilika dhaifu ubora checklist check finish ready review',
      checklist: [
        'Kila aina ya matokeo ina ahadi.',
        'Kila kinachobadilika kimeelezwa, na pia kinachobaki vilevile.',
        'Hakuna `requires` isiyowezekana.',
        'Ina `#[total]`, ikiwa lazima iishe.',
        'Ukivunja msimbo makusudi, ujenzi hushindwa.',
        '`bazel build` huisha na hali ya kutoka 0.',
      ],
    },

    'signs-to-copy': {
      title: 'Ishara za kunakili',
      search:
        'ishara alama herufi unicode chapa kibodi maalum nakili bandika mshale kigiriki sign symbol character copy',
      // Majina madogo chini ya ishara: neno moja au mawili mafupi, herufi zisizozidi takriban 10
      signs: {
        equals: 'sawa',
        notEqual: 'si sawa',
        atMost: 'isizidi',
        arrow: 'ikiwa, kwa',
        and: 'na',
        or: 'au',
        not: 'si',
        lambda: 'lambda',
        cons: 'mbele',
        mapsTo: 'hutoa',
        always: 'daima',
        never: 'kamwe',
        nat: 'asili',
        int: 'kamili',
        input: 'ingizo',
        instance: 'mfano',
        name: 'jina',
        level: 'ngazi',
        chain: 'mnyororo',
      },
    },
  },

  // Chini ya ukurasa. Viungo huwekwa kutoka nje: acha <a href="${…}"> na </a> kuzunguka maneno yale yale
  end: {
    unofficial:
      'Tovuti hii si rasmi. Anthropic haikuitengeneza wala kuikagua. Rattle ni mpya kabisa, na sintaksia yake ya mikataba bado inabadilika.',
    license: (repository, license) =>
      `Vipande virefu vya msimbo vinatoka kwenye <a href="${repository}">hazina rasmi</a>. Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    startPage: 'Nenda kwenye ukurasa wa mwanzo',
  },

  // Kwenye karatasi na PDF pekee
  paper: {
    intro: 'Unachotafuta mara kwa mara, vyote mahali pamoja.',
    // Jedwali refu linaendelea katika safuwima inayofuata, chini ya kichwa hiki
    moreFiles: 'Faili zaidi za mradi',
    howToCopy: 'Kunakili msimbo, tumia vitufe vya Nakili kwenye ukurasa wa wavuti.',
    unofficial: 'Si rasmi: Anthropic haikutengeneza wala kukagua karatasi hii.',
    // date: kama 19 Desemba 2026
    madeOn: (date) =>
      `Imetengenezwa tarehe ${date}. Rattle ni mpya kabisa, na sintaksia yake ya mikataba bado inabadilika.`,
  },

  // Kile ukurasa husema unapoutumia. n ni idadi ya sehemu
  script: {
    found: (n) => plural('sw', n, { one: 'Sehemu 1', other: `Sehemu ${n}, bora zaidi kwanza` }),
    // Husomwa kwa sauti
    foundAloud: (n) =>
      plural('sw', n, { one: 'Imepatikana katika sehemu 1.', other: `Imepatikana katika sehemu ${n}.` }),
    closestAloud: (n) =>
      plural('sw', n, {
        one: 'Hakuna kitu hapa chenye maneno haya yote. Inayokaribia zaidi: sehemu 1.',
        other: `Hakuna kitu hapa chenye maneno haya yote. Zinazokaribia zaidi: sehemu ${n}.`,
      }),
    nothing: (asked) =>
      `Hakuna kitu hapa kuhusu “${asked}”. Jaribu neno moja, kama kitanzi, au chagua sehemu kutoka kwenye orodha.`,
    // Kwenye kitufe juu ya kipande cha msimbo, kwa muda mfupi
    copied: 'Imenakiliwa',
    selectIt: 'Ichague ili kuinakili',
    // Husomwa kwa sauti
    copiedSign: (sign) => `Imenakiliwa ${sign}`,
    cannotCopy: 'Kivinjari hiki hakiruhusu ukurasa kunakili. Chagua maandishi badala yake.',
  },

  // Jinsi utafutaji unavyoelewa swali kama "ninaandikaje uthibitisho wa kitanzi". Hakuna anayeona maneno haya.
  search: {
    // Hayatafutwi kamwe, kwa sababu yapo katika kila swali
    small:
      'na ya wa za la cha vya pa kwa ni je nini vipi wapi lini nani gani hii huyu hili hiki hivi hizo hilo huo ile yule vile mimi wewe yeye sisi nyinyi wao yangu yako yake yetu yenu yao katika kwenye juu chini kuhusu tafadhali',
    // Hutafutwa tu ikiwa swali halina neno lingine
    soft: '? kama ikiwa au lakini pamoja kutoka hadi tena sasa kisha lazima hitaji taka pata fanya andika tengeneza sema onyesha weka tumia kitu vitu mambo jua jifunza maana kazi mfano rattle njia',
    // Huachwa ikiwa hakuna kitu chenye neno hilo pamoja na maneno mengine
    optional: 'si hapana bila',
    // Maswali kuhusu kosa au kushindwa huunganishwa na neno `shindwa` lililopo kwenye when-it-doesnt-work
    failing: {
      lists: [
        [
          'haifanyi',
          'haufanyi',
          'hazifanyi',
          'haifanyi tena',
          'haiwezi',
          'hauwezi',
          'haziwezi',
          'hawezi',
          'si',
          'msimbo',
          'programu',
          'ujenzi',
          'uthibitisho',
          'lengo',
        ],
        [
          'kazi',
          'kujenga',
          'kujengwa',
          'kukusanya',
          'kukusanywa',
          'kuendesha',
          'kuendeshwa',
          'kupita',
          'kufungika',
          'sahihi',
          'inashindwa',
          'imeshindwa',
          'unashindwa',
          'umeshindwa',
        ],
      ],
      means: 'shindwa',
    },
    // Neno ambalo halipo kwenye ukurasa hujaribiwa tena bila kiambishi chake cha mwisho. Angalau herufi `stem` hubaki
    endings: 'ni sha zwa wa je na',
    stem: 4,
  },
};
