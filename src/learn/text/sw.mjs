// Maneno ya kozi: fremu inayozunguka masomo, muhtasari, na kile ukurasa husema unapobofya.
// Masomo yenyewe yako katika ../lessons/sw/, faili moja kwa kila somo.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Jifunze Rattle',
  description:
    'Kozi ya bure ya Rattle, lugha ya programu ambayo ujenzi wake hushindwa hadi ahadi zako zithibitishwe. Kwa wanaoanza, pamoja na mazoezi na maswali ya kujipima.',
  // Jina la menyu yenye lugha zote, kwa wanaosikiliza ukurasa
  language: 'Lugha',

  // Upau wa juu. Una nafasi ndogo kwenye simu, kwa hivyo yawe mafupi.
  bar: {
    skip: 'Ruka hadi kwenye somo',
    menu: 'Masomo', // herufi zisizozidi 10
    brand: 'Jifunze Rattle',
    brandSpoken: 'Jifunze Rattle: Muhtasari',
    // Huchukua nafasi ya "Jifunze Rattle" kwenye simu, katika muundo sahili: herufi zisizozidi 10
    overview: 'Muhtasari',
    // Huonyeshwa hadi hati ianze
    lessons: (n) => plural('sw', n, { one: 'Somo 1', other: `Masomo ${n}` }),
  },

  // Ukurasa wa kwanza wa kozi
  home: {
    compiler: {
      title: 'Jinsi tulivyokagua msimbo',
      scope:
        'Tulikagua mifano ya kozi hii yenyewe kwa kikusanyaji cha Rattle, kikusanyaji cha Rust au AnTT. Baadhi imekusudiwa kushindwa. Tulilinganisha dondoo za nyaraka kama maandishi pekee.',
      report: 'Soma ripoti',
      download: 'Pakua kikusanyaji',
      source: 'Rattlify iliijenga kutoka msimbo chanzo wa Anthropic bila kuubadilisha.',
    },
    title: 'Jaribio hukagua ingizo moja. Uthibitisho huzifunika zote.',
    // Aya mbili chini ya kichwa
    rattle:
      'Rattle ni lugha mpya ya programu kutoka Anthropic. Unaandika kile ambacho msimbo wako unaahidi, na programu hujengwa tu baada ya ahadi hizo kuthibitishwa.',
    course: (lessons, exercises) =>
      `Kozi hii ya bure huanza kutoka sifuri na kuishia na programu yako mwenyewe iliyothibitishwa. Masomo ${lessons} mafupi, mazoezi ${exercises}, na hakuna video. Inachukua takriban saa 3 kusoma.`,
    bridge: (lessons) =>
      `Daraja lina mbao ${lessons}, ubao mmoja kwa kila somo. Kila lengo unalofunga huweka ubao unaofuata.`,

    // Mraba wa nukta 256 kwa 256, unaoujaza kwa kujaribu au kuthibitisha kitendakazi kidogo
    square: {
      label: 'Jaribu: majaribio dhidi ya uthibitisho',
      ask: 'Je, <code>max</code> hii ni sahihi? Kila nukta kwenye mraba ni ingizo moja, kwa jozi zote 65,536 za nambari kutoka 0 hadi 255.',
      pick: 'Chagua msimbo wa kukagua',
      runSome: 'Endesha majaribio 50 nasibu',
      runAll: 'Kagua kila ingizo',
      start: 'Anza na majaribio nasibu. Je, yanapata hitilafu?',
      x: 'x kutoka 0 hadi 255',
      y: 'y kutoka 0 hadi 255',
      why: 'Kivinjari chako kinaweza kujaribu jozi zote, kwa sababu nambari mbili ndogo zina jozi 65,536 pekee. Nambari mbili za biti 64 zina jozi nyingi kuliko kompyuta yoyote inayoweza kujaribu. Ndiyo maana Rattle hutumia uthibitisho badala yake.',
    },

    learn: {
      title: 'Utakachojifunza',
      points: [
        'Kusoma mkataba kwa sauti na kutambua kile kilichosahaulika kuahidiwa',
        'Kuandika msimbo salama katika hali ya Rust ya Rattle, bila uthibitisho wowote',
        'Kueleza kile msimbo unapaswa kufanya kwa ufafanuzi mfupi katika AnTT',
        'Kukithibitisha, na kuiacha kompyuta ifanye sehemu ya kuchosha',
        'Kutafuta ukweli mmoja unaofanya kitanzi kithibitishike',
        'Kutathmini kile ambacho programu "iliyothibitishwa" bado haiwezi kuahidi',
      ],
    },
    need: {
      title: 'Unachohitaji',
      paragraphs: [
        'Unapaswa kuwa umewahi kuandika msimbo kidogo, katika lugha yoyote. Huhitaji kujua Rust au hisabati ya juu. Unaweza kujifunza kila kitu hapa kwa kusoma. Ili kuendesha Rattle yenyewe, unahitaji kompyuta ya Linux na subira kidogo, na <a href="#what-you-need">sehemu ya 2</a> ina maelezo kamili.',
        'Rattle ni onyesho la utafiti. Watengenezaji wake wanasema kuwa haidumishwi na haipaswi kutumiwa kwa bidhaa halisi bado. Mawazo yake yatadumu zaidi yake.',
      ],
    },

    content: {
      title: 'Yaliyomo kwenye kozi',
      allClosed: 'Umefunga kila lengo. Hakuna kilichobaki cha kuthibitisha hapa.',
      size: (lessons, minutes) =>
        `${plural('sw', lessons, { one: 'Somo 1', other: `Masomo ${lessons}` })}, dak ${minutes}`,
      minutes: (n) => `dak ${n}`,
      again: 'Anza upya na ufungue tena malengo yote',
    },

    about: {
      title: 'Kuhusu kozi hii',
      text: 'Hii ni kozi isiyo rasmi inayotegemea <a href="repo:">hazina ya umma ya Anthropic</a> kama ilivyokuwa tarehe 17 Desemba 2026. Tulilinganisha dondoo na faili za awali. Nukta tatu zinaashiria mistari tuliyoacha. Kwa mifano yetu wenyewe tulitumia kikusanyaji cha Rattle kilichojengwa kutoka chanzo hicho, kikusanyaji cha Rust au AnTT. Kila lebo inakuambia kilichotokea. <a href="#how-to-use">Zaidi kuhusu hilo</a>',
      startPage: 'Nenda kwenye ukurasa wa mwanzo',
    },
  },

  // Sehemu na masomo. Kichwa hukaa kwenye orodha ya pembeni, juu ya somo lake na kwenye viungo vya somo moja
  // hadi jingine, kwa hivyo herufi karibu 45 ndizo zinazopendeza zaidi.
  sections: {
    start: {
      title: 'Anza hapa',
      about: 'Rattle ni nini, mkataba mmoja unaoweza kuusoma leo, na kile neno "iliyothibitishwa" linachofunika kweli.',
      lessons: {
        'what-is-rattle': 'Rattle ni nini',
        'first-contract': 'Soma mkataba wako wa kwanza',
        'honest-limits': 'Maana isiyo ya "iliyothibitishwa"',
        'how-to-use': 'Jinsi ya kuchukua kozi hii',
      },
    },
    setup: {
      title: 'Andaa kompyuta yako',
      about:
        'Unachohitaji, jinsi ya kujenga kikusanyaji, na amri utakazotumia kila siku. Iruke ikiwa unataka kusoma tu.',
      lessons: {
        'what-you-need': 'Unachohitaji',
        'build-compiler': 'Jenga kikusanyaji',
        'first-run': 'Endesha programu yako ya kwanza',
        'new-project': 'Tengeneza mradi wako mwenyewe',
        'daily-commands': 'Amri utakazotumia kila siku',
      },
    },
    rust: {
      title: 'Anza na Rust ya kawaida',
      about: 'Rust unayohitaji, umiliki kwa maneno rahisi, na lahaja inayokupa usalama wa kumbukumbu bila uthibitisho.',
      lessons: {
        'rust-basics': 'Rust unayohitaji',
        ownership: 'Umiliki na ukopaji',
        'rust-dialect': 'Usalama wa kumbukumbu bila uthibitisho',
        'bank-program': 'Soma programu nzima',
        'rust-practice': 'Mazoezi: epuka mshtuko (panic)',
      },
    },
    contracts: {
      title: 'Mikataba',
      about: 'Jinsi ya kusema kile kitendakazi kinahitaji, kinachorudisha, na kama kinaweza kuanguka au kukwama.',
      lessons: {
        // ensures, requires, now, old na new ni maneno ya lugha ya Rattle
        ensures: 'Kitendakazi kinachoahidi: ensures',
        requires: 'Kitendakazi kinachohitaji: requires',
        'old-new-now': 'Kabla na baada: now, old na new',
        marks: 'Mishtuko (panic) na vitanzi visivyoisha',
        'more-clauses': 'Aina zaidi za vifungu',
        'weak-contracts': 'Mikataba dhaifu',
      },
    },
    specs: {
      title: 'Kuandika ubainishaji katika AnTT',
      about: 'Sehemu ndogo ya AnTT inayohitajika na mikataba: vitendakazi, orodha, ujirejeaji na kauli za mantiki.',
      lessons: {
        'antt-basics': 'AnTT kutoka sifuri',
        'values-in-clauses': 'Thamani za Rattle ndani ya mkataba',
        'first-spec': 'Andika faili yako ya kwanza ya ubainishaji',
        'lists-recursion': 'Ubainishaji kuhusu orodha',
        propositions: 'Kusema mambo ya kweli',
      },
    },
    proofs: {
      title: 'Uthibitisho wako wa kwanza',
      about: 'Jinsi malengo, ukweli na majibu hufanya kazi, na jinsi ya kuiacha mbinu ifanye sehemu ya kuchosha.',
      lessons: {
        'goals-and-answers': 'Malengo, ukweli na majibu',
        'default-tactic': 'Iache kompyuta ifanye',
        'which-tactic': 'Mbinu ipi wakati upi',
        holes: 'Fanya kazi na kikusanyaji: mapengo',
        'prove-macro': 'Taja ukweli mara moja: prove!', // prove! ni msimbo
        'prove-min': 'Mazoezi: thibitisha min', // min ni kitendakazi
      },
    },
    arithmetic: {
      title: 'Hisabati bila mshangao',
      about: 'Kwa nini kila alama ya kujumlisha inakuuliza swali, na njia tatu nzuri za kujibu.',
      lessons: {
        'every-plus': 'Kila kujumlisha ni swali',
        'three-answers': 'Njia tatu za kujibu',
        'average-practice': 'Mazoezi: wastani sahihi',
      },
    },
    loops: {
      title: 'Vitanzi',
      about:
        'Sehemu pekee ambapo Rattle inahitaji wazo kutoka kwako: kinachobaki kuwa kweli kitanzi kikiendelea, na kwa nini kinaisha.',
      lessons: {
        'why-invariants': 'Kwa nini vitanzi vinahitaji msaada wako',
        'count-loop': 'Kitanzi cha for, hatua kwa hatua', // for ni msimbo
        'while-measure': 'Vitanzi vya while na vipimo', // na while pia
        induction: 'Lema kwa indaksheni',
        'loop-practice': 'Mazoezi: tafuta kisichobadilika',
      },
    },
    ownership: {
      title: 'Umiliki kwa kina',
      about:
        'Rattle ni kali zaidi kuliko Rust kuhusu thamani zinazoondoka kwenye wigo. Hii ndiyo sababu, na jinsi ya kufanya nazo kazi.',
      lessons: {
        'linear-types': 'Linear, Drop na Copy', // Drop na Copy ni majina katika Rust
        consuming: 'Tumia thamani yote',
        'mut-contracts': 'Mikataba ya vitu vinavyobadilika',
      },
    },
    types: {
      title: 'Aina zinazotimiza ahadi',
      about: 'Weka kanuni kwenye aina mara moja, na uruhusu kila mbinu iitegemee.',
      lessons: {
        'invariants-models': 'Visivyobadilika na vielelezo',
        'ghost-traits': 'Sifa zenye ubainishaji',
        'generics-closures': 'Aina za jumla na closures',
      },
    },
    advanced: {
      title: 'Ziara ya sehemu za juu',
      about: 'Faili, nyuzi, async, desimali na viashiria ghafi. Unahitaji tu kuzitambua kwa sasa.',
      lessons: {
        'io-contracts': 'Ahadi kuhusu ingizo na matokeo',
        'threads-locks': 'Nyuzi na makufuli',
        'async-cancel': 'Async na kughairi',
        'floats-simd': 'Desimali na vekta za haraka',
        'unsafe-code': 'Viashiria ghafi na uthibitisho wa mkono',
      },
    },
    trouble: {
      title: 'Inaposhindikana',
      about: 'Jinsi ya kusoma ujumbe wa makosa, na utaratibu tulivu wa malengo yasiyofungika.',
      lessons: {
        'read-errors': 'Soma ujumbe wa kosa',
        'open-goals': 'Utaratibu wa malengo yaliyo wazi',
        'error-table': 'Matatizo ya kawaida na suluhu zake',
      },
    },
    trust: {
      title: 'Maana halisi ya "iliyothibitishwa"',
      about: 'Kile unachopaswa kuendelea kuamini, na jinsi uthibitisho wa kweli unavyoweza kukudanganya.',
      lessons: {
        'trusted-base': 'Unachopaswa kuendelea kuamini',
        misleading: 'Mikataba inayopotosha',
        'axioms-and-ffi': 'Aksioma na msimbo wa nje',
      },
    },
    project: {
      title: 'Mradi wa mwisho: sift', // sift ni jina la mradi
      about:
        'Jenga kreti moja kamili iliyothibitishwa kuanzia wazo hadi uthibitisho wa mwisho, kisha tazama programu mbili kubwa halisi.',
      lessons: {
        'capstone-brief': 'Muhtasari na mpango',
        'capstone-code': 'Mikataba, ubainishaji na msimbo',
        'capstone-invariants': 'Visivyobadilika',
        'capstone-proof': 'Uthibitisho, na kuuvunja',
        'case-studies': 'Programu mbili halisi',
      },
    },
    finish: {
      title: 'Malizia',
      about: 'Jipime mwenyewe, na uhifadhi rejea fupi na faharasa ya istilahi kwa baadaye.',
      lessons: {
        'final-quiz': 'Mtihani wa mwisho',
        'cheat-sheet': 'Rejea fupi',
        glossary: 'Faharasa ya istilahi',
        'next-steps': 'Wapi pa kwenda sasa',
      },
    },
  },

  // Kinachozunguka maneno ya kila somo
  lesson: {
    section: (n, title) => `Sehemu ya ${n}: ${title}`,
    // Lengo linatoka kwenye somo
    goal: (goal) => `<b>Lengo:</b> ${goal}`,
    // Kwa kozi zilizotafsiriwa tu: hukaa juu ya somo ambalo bado halijatafsiriwa
    notTranslated: 'Hakuna aliyetafsiri somo hili bado, kwa hivyo hili hapa kwa Kiingereza.',
    table: 'Jedwali', // jina la kila jedwali, kwa wanaosikiliza ukurasa
    hint: 'Onyesha kidokezo',
    solution: 'Onyesha suluhu',
    quiz: 'Jipime',
    finalQuiz: 'Maswali',
    check: 'Kagua jibu',
    answer: 'Jibu',
    done: 'Weka lengo hili kuwa limefungwa',
    // Viungo viwili mwishoni mwa somo
    cite: 'Nakili nukuu',
    credit: 'Jumuisha sifa unaponakili vifungu virefu',
    links: 'Somo lililotangulia na linalofuata',
    previous: 'Lililotangulia',
    next: 'Linalofuata',
    backTo: 'Rudi kwenye',
    overview: 'Muhtasari wa kozi',
  },

  // Mstari ulio juu ya kipande cha msimbo: ni nini, na kinatoka wapi. Mfupi, kwa sababu kuna kitufe cha "Nakili" pia.
  code: {
    terminal: 'Kituo cha amri',
    output: 'Matokeo',
    error: 'Ujumbe wa kosa',
    goal: 'Lengo lililo wazi',
    signs: 'Ishara',
    fromRepository: 'Kutoka kwenye hazina',
    // Maandishi yanayoonekana kipanya kikikaa juu ya mstari huitwa more
    notCompiled: { line: 'Mfano wa kozi, haujakusanywa', more: 'Umeandikwa kwa kozi hii. Haujakusanywa.' },
    runsAsRust: {
      line: 'Imeendeshwa kama Rust kwa kozi hii',
      more: 'Imekusanywa na kuendeshwa kama Rust ya kawaida, si kwa kikusanyaji cha Rattle.',
    },
    rustRefuses: { line: 'Rust inakataa hii' },
    // Sita za chini hukaa juu ya msimbo ambao zana halisi zimeukagua. verification/REPORT.md inaorodhesha kila ukaguzi.
    checkedByRattle: {
      line: 'Imekaguliwa na kikusanyaji cha Rattle',
      more: 'Imeandikwa kwa kozi hii. Kikusanyaji cha Rattle kiliijenga pamoja na uthibitisho wake.',
    },
    checkedByRattleInContext: {
      line: 'Imekaguliwa na kikusanyaji cha Rattle, katika muktadha',
      more: 'Imeandikwa kwa kozi hii. Kikusanyaji cha Rattle kiliijenga pamoja na uthibitisho wake, ndani ya kreti ndogo inayoongeza kile kipande hiki kinachoacha.',
    },
    rattleRefuses: {
      line: 'Rattle inakataa hii',
      more: 'Imeandikwa kwa kozi hii. Kikusanyaji cha Rattle kinaikataa, kwa sababu inayotolewa na somo.',
    },
    checkedByAntt: { line: 'Imekaguliwa na AnTT', more: 'Imeandikwa kwa kozi hii. AnTT inaikubali.' },
    checkedByAnttInContext: {
      line: 'Imekaguliwa na AnTT, katika muktadha',
      more: 'Imeandikwa kwa kozi hii. AnTT inaikubali, chini ya uingizaji (imports) inaohitaji.',
    },
    builtByBazel: {
      line: 'Imejengwa na Bazel na kikusanyaji cha Rattle',
      more: 'Imeandikwa kwa kozi hii. Bazel ilijenga mradi ambao faili hii ni sehemu yake, kwa kikusanyaji cha Rattle.',
    },
  },

  // Kile ukurasa husema unapoutumia
  script: {
    pageTitle: (lesson) => `${lesson} | Jifunze Rattle`,

    // Swichi mbili kwenye upau. Kila moja inasema inachobadilisha kwenda.
    dark: 'Hali ya giza',
    light: 'Hali ya mwanga',
    plain: 'Muundo sahili',
    canyon: 'Muundo wa korongo',

    // Simu huonyesha kilicho kabla ya <span> pekee, kwa hivyo nambari zote mbili lazima ziwepo hapo
    progress: (closed, all) => `${closed} kati ya ${all}<span> malengo yaliyofungwa</span>`,
    goalClosed: 'Lengo limefungwa:', // husomwa kabla ya kichwa cha somo, kwa wanaosikiliza ukurasa
    closeGoal: 'Funga lengo hili na uendelee',
    closeLastGoal: 'Funga lengo hili',
    reopenGoal: 'Fungua tena lengo hili',
    reopenAll: 'Fungua tena malengo yote? Maendeleo yako katika kozi hii yatafutwa.',

    // Kitufe kikubwa kwenye muhtasari
    start: 'Anza somo la kwanza',
    goOn: (lesson) => `Endelea: ${lesson}`,
    openCheatSheet: 'Fungua rejea fupi',

    copy: 'Nakili',
    copied: 'Imenakiliwa',
    copyYourself: 'Chagua maandishi ili uyanakili', // ikiwa kivinjari hakiruhusu ukurasa kunakili

    quiz: {
      choose: 'Chagua jibu kwanza.',
      right: 'Sahihi.',
      wrong: 'Si sahihi bado. Jaribu jingine.',
      // Chini ya mtihani wa mwisho
      soFar: (right, left) => `${right} sahihi kwa jaribio la kwanza. Maswali yaliyobaki: ${left}.`,
      good: (right, all) => `${right} kati ya ${all} sahihi kwa jaribio la kwanza. Unalijua hili vizuri.`,
      again: (right, all) =>
        `${right} kati ya ${all} sahihi kwa jaribio la kwanza. Rudi kwenye masomo ya yale uliyokosa, kisha jaribu tena.`,
    },
    // Kwenye kibao kidogo ambacho Rattle hushikilia karibu na swali: herufi zisizozidi 5
    sign: { ask: '?', yes: 'Ndiyo', no: 'La' },

    // Chini ya mraba wa maingizo yote kwenye muhtasari. max(201, 77) ni msimbo.
    square: {
      // Hueleza picha kwa wasioweza kuiona. status ni mojawapo ya sentensi za chini.
      picture: (status) => `Ramani ya maingizo yote ya max. ${status}`,
      untried: 'Hakuna ingizo lililojaribiwa bado.',
      newCode: 'Msimbo mpya. Hakuna kilichojaribiwa bado.',
      checking: 'Inakagua…',
      // percent imeandikwa tayari, kama 0.08
      somePassed: (tried, percent) =>
        `Maingizo ${tried.toLocaleString('sw')} yamejaribiwa, na yote yamefaulu. Hiyo ni ${percent}% ya mraba. Je, msimbo ni sahihi?`,
      someFailed: (wrong, tried, x, y, result) =>
        `${wrong.toLocaleString('sw')} kati ya maingizo ${tried.toLocaleString('sw')} yalitoa jibu lisilo sahihi. Kwa mfano, max(${x}, ${y}) ilitoa ${result}.`,
      allPassed: 'Ahadi inatimia kwa maingizo yote 65,536.',
      oneFailed: (x, y, result) => `Ahadi inashindwa kwa ingizo 1 kati ya 65,536: max(${x}, ${y}) ilitoa ${result}.`,
      manyFailed: (wrong, x, y, result) =>
        `Ahadi inashindwa kwa maingizo ${wrong.toLocaleString('sw')}. Kwa mfano, max(${x}, ${y}) ilitoa ${result}.`,
    },
  },
};
