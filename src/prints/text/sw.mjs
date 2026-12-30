// Ukurasa wenye mabango, mikeka ya meza, pedi za kipanya na karatasi, pamoja na maneno machache yaliyo kwenye machapisho yenyewe.
// Majedwali kwenye machapisho yanatoka kwenye rejea fupi: src/cheatsheet/text/sw.mjs.
// Kipimo kama 42 × 59.4 cm hukaa kwenye mstari mmoja pekee. Kiandike kikiwa na nafasi kuzunguka ×.
export default {
  title: 'Rattle kwa ukuta wako na meza yako', // juu ya ukurasa na kwenye kichupo cha kivinjari
  // kwa injini za utafutaji: sentensi moja au mbili, hadi takriban herufi 155
  description:
    'Rejea fupi ya Rattle kama bango, mkeka wa meza, pedi ya kipanya na karatasi ya kuchapisha. Chagua mtindo, pakua na uchapishe.',
  language: 'Lugha', // husomwa kwa sauti kabla ya orodha ya lugha

  top: {
    home: 'Ukurasa wa mwanzo', // kitufe cha mviringo chenye nyumba, husomwa kwa sauti
    intro:
      'Ondoa rejea fupi kutoka kwenye skrini yako. Pakua PDF kwa printa au duka la kuchapisha, au picha ya PNG kwa duka la mtandaoni.',
    how: 'Jinsi ya kuchapisha', // kiungo kwenda sehemu ya "how" hapa chini
    prints: 'Machapisho', // husomwa kwa sauti kabla ya machapisho manne madogo yanayoning'inia kwenye mstari
    // Lebo chini yake. Kuna nafasi ndogo sana kwenye simu: maneno mafupi, lisizidi herufi 9.
    labels: {
      poster: 'Bango',
      'desk-mat': 'Mkeka\u00a0wa meza',
      'mouse-pad': 'Pedi\u00a0ya kipanya',
      sheet: 'Karatasi',
    },
  },

  // Jina la kila mtindo, juu ya vitufe vyake
  styles: { bright: 'Angavu', dark: 'Giza', plain: 'Sahili' },

  // Husomwa kwa sauti kwa kitufe: "PDF, bango angavu, 0.4 MB". format ni PDF au PNG na lazima ibaki mwanzoni.
  button: (format, print, size) => `${format}, ${print}, ${size}`,

  // title: juu ya sehemu. names: kwa vitufe, husomwa kwa sauti. pictures: hueleza kilichomo ndani yake.
  poster: {
    title: 'Bango',
    about:
      'Majedwali kumi kati ya kumi na matano, yale unayohitaji kila siku. Litundike karibu na skrini yako. Ni A2, yaani 42 × 59.4 cm (inchi 16.5 × 23.4). Unaweza pia kulichapisha kubwa zaidi, kama A1, na linabaki wazi. Kwenye A3 herufi huwa ndogo. Lile sahili linahitaji wino mchache sana.',
    names: { bright: 'bango angavu', dark: 'bango la giza', plain: 'bango sahili' },
    pictures: {
      bright: 'Bango lenye anga la dhahabu, na majedwali katika tabaka za miamba ya kahawia chini yake.',
      dark: 'Bango la usiku, lenye mwezi na nyota.',
      plain: 'Bango la rangi nyeusi juu ya nyeupe. Kielelezo na msimbo pekee ndivyo vyenye rangi.',
    },
  },
  'desk-mat': {
    title: 'Mkeka wa meza',
    about:
      'Rejea fupi yote chini ya kibodi yako, 90 × 40 cm (inchi 35.4 × 15.7). Maneno yako sehemu ya juu. Weka kibodi yako kwenye ukingo wa mbele, na utaweza kusoma karibu yote.',
    names: { bright: 'mkeka angavu wa meza', dark: 'mkeka wa giza wa meza' },
    pictures: {
      bright: 'Mkeka angavu wa meza, ukiwa na kibodi na kipanya kwenye nusu yake ya chini.',
      dark: 'Mkeka wa giza wa meza, ukiwa na kibodi na kipanya kwenye nusu yake ya chini.',
    },
  },
  'mouse-pad': {
    title: 'Pedi ya kipanya',
    about: 'Ahadi, alama, majina na mantiki, kwenye 23.5 × 19.7 cm (inchi 9.25 × 7.75).',
    names: { bright: 'pedi angavu ya kipanya', dark: 'pedi ya giza ya kipanya' },
    pictures: {
      bright: 'Pedi angavu ya kipanya: majedwali manne, na korongo chini yake.',
      dark: 'Pedi ya giza ya kipanya: majedwali manne, na korongo chini yake.',
    },
  },
  sheet: {
    title: 'Karatasi',
    about:
      'Rejea fupi yote kwenye pande zote mbili za karatasi moja ya A4. Ile ya giza inapendeza zaidi kwenye skrini kuliko kwenye karatasi.',
    names: { bright: 'karatasi angavu', dark: 'karatasi ya giza', plain: 'karatasi sahili' },
    pictures: {
      bright: 'Karatasi angavu, ukurasa wa kwanza.',
      dark: 'Karatasi ya giza, ukurasa wa kwanza.',
      plain: 'Karatasi sahili, ukurasa wa kwanza.',
    },
    secondPage: 'Ukurasa wa pili.', // wa karatasi hiyo hiyo, husomwa mara tu baada ya picha ya ukurasa wa kwanza
  },

  how: {
    title: 'Jinsi ya kuchapisha',
    home: {
      title: 'Nyumbani',
      // kiungo kinaenda kwenye sehemu ya "sheet" hapo juu, kwa hivyo kina jina lile lile
      text: 'Pakua PDF kutoka <a href="#sheet">Karatasi</a> na uchapishe pande zote mbili. Ikiwa karatasi yako si A4, chagua “toshea kwenye ukurasa”. Bango na mkeka wa meza ni vikubwa mno kwa hili: herufi zake zingekuwa ndogo sana.',
    },
    copyShop: {
      title: 'Katika duka la kuchapisha',
      text: 'Peleka PDF ya bango na uombe A2 au A1. Nchini Marekani, omba inchi 18 × 24. Ikiwa kuna ukingo mweupe, wanaweza kuukata, pamoja na hadi 5&nbsp;mm (0.2&nbsp;inchi) za picha. Hakuna maneno yanayopotea.',
    },
    online: {
      title: 'Mtandaoni',
      text: 'Tovuti zinazochapisha mikeka na pedi za kipanya kwa kawaida huhitaji picha, kwa hivyo pakia PNG. Chagua kipimo kinachokaribiana na chetu, na tazama onyesho la awali kabla ya kulipa: maneno yote yanapaswa kuonekana.',
    },
    colours:
      'Rangi huwa hafifu kidogo kwenye karatasi na kitambaa kuliko kwenye skrini. Ikiwa duka haliwezi kutumia PDF, wape PNG.',
  },

  end: {
    unofficial:
      'Tovuti hii si rasmi. Anthropic haikuitengeneza wala kuikagua. Rattle ni mpya kabisa, na sintaksia yake ya mikataba bado inabadilika, kwa hivyo tazama tarehe kwenye chapisho lako.',
    // repository na license ni anwani. "Copyright 2026 Anthropic PBC" na jina la leseni hubaki kwa Kiingereza.
    code: (repository, license) =>
      `Vipande virefu vya msimbo vinatoka kwenye <a href="${repository}">hazina rasmi</a>. Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    cheatSheet: 'Nenda kwenye rejea fupi',
    start: 'Nenda kwenye ukurasa wa mwanzo',
  },

  // Kinachokaa kwenye machapisho yenyewe, kando ya majedwali.
  onThePrints: {
    poster: {
      title: 'Bango la Rattle',
      // Herufi kubwa chini ya jina. Mistari miwili, kila mmoja usizidi takriban herufi 40
      promise: 'Sema msimbo wako unachoahidi.<br>Kisha kithibitishe.',
      finePrint:
        'Si rasmi: Anthropic haikutengeneza wala kukagua bango hili. Msimbo mrefu unatoka github.com/anthropics/rattle. Copyright 2026 Anthropic PBC, Apache License 2.0. Desemba 2026. Rattle ni mpya kabisa, na sintaksia yake ya mikataba bado inabadilika.',
    },
    'mouse-pad': {
      title: 'Pedi ya kipanya ya Rattle',
      finePrint: 'Si rasmi: Anthropic haikutengeneza wala kukagua pedi hii ya kipanya. Desemba 2026.',
    },
    'desk-mat': {
      title: 'Mkeka wa meza wa Rattle',
      finePrint:
        'Si rasmi: Anthropic haikutengeneza wala kukagua mkeka huu. Msimbo mrefu unatoka github.com/anthropics/rattle. Copyright 2026 Anthropic PBC, Apache License 2.0. Desemba 2026. Rattle ni mpya kabisa, na sintaksia yake ya mikataba bado inabadilika.',
    },
  },
};
