export default {
  title: 'Kikusanyaji cha Rattle',
  open: 'Kijenge mwenyewe',
  language: 'Lugha',
  home: 'Rudi Rattlify',
  theme: 'Badili hali ya mwanga au giza',
  description:
    'Ona jinsi Rattlify ilivyojenga kikusanyaji cha Rattle cha Anthropic kutoka msimbo chanzo, rudia ujenzi kwenye Linux na tengeneza kikusanyaji chako kidogo.',
  intro: 'Kikusanyaji kimeandikwa kwa Rattle. Basi nani alikikusanya kwanza?',
  subtitle:
    'Tulijenga kikusanyaji cha Anthropic kutoka msimbo chanzo ili kukagua kozi. Fuatilia ujenzi kuanzia zana za kwanza hadi programu mbili tekelezi zinazofanana kabisa.',
  download: 'Pata toleo letu la Linux',
  build: 'Jenga kutoka chanzo',
  try: 'Tengeneza kikusanyaji kidogo',
  trail: 'Jinsi kinavyojijenga chenyewe',
  stage: 'Hatua',
  stages: [
    [
      'Anza na Rust',
      'Cargo hujenga AnTT, msaidizi wa uthibitisho ambaye pia anaweza kuendesha programu. Hilo hutupa njia ya kuanza bila programu tekelezi ya Rattle.',
    ],
    [
      'Kikusanyaji cha kwanza',
      'AnTT huendesha kikusanyaji kidogo kilichoandikwa kwa AnTT. Hutafsiri msimbo chanzo wa kikusanyaji cha Rattle chenyewe kuwa programu tekelezi ya polepole bila kikagua uthibitisho.',
    ],
    [
      'Kikusanyaji kamili',
      'Programu tekelezi ya kwanza hukusanya msimbo chanzo huo tena. Wakati huu matokeo yanajumuisha kikagua uthibitisho. Sasa Rattle inajijenga yenyewe.',
    ],
    [
      'Ongeza kasi',
      'Kikusanyaji kamili hutengeneza toleo la uundaji lenye kasi zaidi. Linaweza kushughulikia uboreshaji mzito katika hatua inayofuata.',
    ],
    [
      'Washa uboreshaji',
      'Kikusanyaji cha uundaji hujenga msimbo chanzo huohuo kwa uboreshaji wa O3. Hifadhi baiti hizi kwa ulinganisho wa mwisho.',
    ],
    [
      'Linganisha kila baiti',
      'Kikusanyaji kilichoboreshwa hurudia ujenzi huo. Katika uendeshaji wetu, hatua ya 4 na 5 zilitoa baiti zilezile hasa.',
    ],
  ],
  record: 'Rekodi yetu ya ujenzi',
  jobs: 'Kiendeshaji chetu cha GitHub chenye nyuzi nne hakikuweza kumaliza katika kazi moja. Tulipunguza kazi za pamoja na kuhifadhi hatua zilizokamilika katika kazi tatu. Ujenzi ulichukua takriban saa 6 na dakika 25.',
  caution:
    'Nakala zote mbili zilitoka uendeshaji mmoja. Mashine tofauti inaweza kutoa baiti tofauti. Ukaguzi huu pekee hauwezi kuthibitisha kuwa kikusanyaji ni sahihi.',
  sources: ['Kumbukumbu ya ujenzi', 'Maelezo ya mtiririko', 'Hatua za bootstrap', 'Misingi ya uaminifu'],
  system: 'Utakachohitaji',
  needs:
    'Tumia x86-64 Linux yenye AVX2. Kwa ujenzi kutoka chanzo, panga kuwa na 32 GiB za RAM na saa 4–6 kwenye viini 12. Kuwa na muunganisho wa intaneti na nafasi ya kutosha kwa zana na faili za ujenzi.',
  tools:
    'Sakinisha Git, GCC, rustup, Bash 4.4 au toleo jipya zaidi na GNU coreutils 8.31 au toleo jipya zaidi. Kwa mfano huu, sakinisha Bazelisk kama bazel. Hazina huweka toleo maalum la Bazel.',
  warning:
    'Rattle ni onyesho la utafiti. Fanya kazi katika mazingira yaliyotengwa (sandbox) ukiwa na mifano unayoiamini. Iweke mbali na bidhaa halisi na msimbo usioaminika.',
  upstream: 'Maelekezo ya ujenzi ya hazina asili',
  install: 'Pata Bazelisk',
  commands: [
    [
      'Pata msimbo chanzo halisi',
      'Anza katika folda mpya. Nakili hazina nzima ili folda shiriki za antt na x86-model zibaki mahali pake. Endesha mafungu yote matatu katika kipindi hichohicho cha Bash.',
    ],
    [
      'Endesha bootstrap',
      'Kituo kidogo (subshell) husakinisha lengo kwa zana za Rust za AnTT. Ujenzi unaweza kukaa kimya kwa saa nzima. Subiri ukamilike kwa mafanikio. Kikusanyaji chako kitakuwa katika build/rattle.',
    ],
    [
      'Thibitisha programu na uiendeshe',
      'Baki katika folda ndogo ya rattle. Bazel hukagua mantiki na maktaba ya kawaida katika uendeshaji wa kwanza. Programu ya cat inapaswa kukuchapishia hello.',
    ],
  ],
  copy: 'Nakili amri',
  copied: 'Imenakiliwa',
  manual: 'Amri zimechaguliwa. Tumia kitendo cha Nakili cha kifaa chako.',
  tiny: 'Tengeneza kikusanyaji kidogo',
  demo: 'Jaribu lugha yenye tarakimu moja moja, kujumlisha na kuzidisha pekee. Kielelezo hiki cha kufundishia huendeshwa hapa kwenye kivinjari chako. Kikusanyaji halisi cha Rattle huendeshwa kwenye Linux.',
  expression: 'Usemi',
  run: 'Kusanya',
  compare: 'Jaribu mwingine',
  invalid: 'Pishanisha tarakimu na kiendeshaji. Tumia + au *, zisizozidi tarakimu 12 kwa jumla.',
  explain: [
    ['Soma msimbo chanzo', 'Ugawanye kuwa tarakimu na viendeshaji. Puuza nafasi tupu.'],
    ['Panga vipengele', 'Zidisha kabla ya kujumlisha. Mabano huonyesha ni operesheni zipi zinakwenda pamoja.'],
    ['Toa maelekezo', 'Andika kila jozi ya maingizo kabla ya kiendeshaji chake. PUSH huweka nambari juu ya rundo.'],
    [
      'Endesha maelekezo',
      'ADD au MUL huchukua nambari mbili za mwisho na kurudisha jumla au zao lake. Nambari ya mwisho ndiyo jibu.',
    ],
  ],
  result: 'Matokeo',
  extend:
    'Jaribu kubadilisha mpangilio wa viendeshaji. Ni elekezo lipi linalohama? Ili kutengeneza toleo lako mwenyewe, anza kwa kuandika nambari na viendeshaji kwenye kadi tofauti, kisha vipange kwa mpangilio wa utekelezaji.',
  next: 'Ona kikusanyaji halisi cha misemo katika Rattle',
  evidence: 'Kagua ushahidi',
  browse: (n) =>
    `Chunguza visa ${n} vilivyorekodiwa kutoka kwenye kozi, ikijumuisha mifano ambayo zana zinapaswa kuikataa. Fungua kisa ili kuona maingizo, matokeo yaliyotarajiwa na kilichotokea kweli.`,
  explore: 'Fungua Kichunguza Uthibitisho',
  report: 'Soma ripoti',
};
