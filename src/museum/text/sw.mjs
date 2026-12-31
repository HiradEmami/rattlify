// The history is sourced in model.js. Keep the examples distinct from the original incidents.
export default {
  title: 'Makumbusho ya Hitilafu za Programu',
  description: 'Chunguza hitilafu nne halisi. Badili ingizo, vunja ahadi na ujaribu kuirekebisha.',
  intro: 'Hitilafu nne halisi. Je, unaweza kuzigundua kwa mkataba?',
  open: 'Tembelea makumbusho',
  home: 'Rudi Rattlify',
  language: 'Lugha',
  theme: 'Badili hali ya mwanga na giza',
  share: 'Shiriki',
  close: 'Funga',
  gallery: 'Chagua kielelezo',
  exhibit: (n) => `Kielelezo cha ${n}`,
  run: 'Jaribu mwenyewe',
  fail: 'Ahadi imevunjwa',
  pass: 'Ahadi imetimizwa',
  skip: 'Mwito umezuiwa',
  fix: 'Jaribu marekebisho',
  undo: 'Tendua marekebisho',
  reset: 'Rejesha mfano',
  playground: 'Fungua katika eneo la majaribio',
  draft: 'Mfano wa makumbusho',
  next: 'Kielelezo kinachofuata',
  first: 'Kielelezo cha kwanza',
  decrease: 'Punguza ingizo',
  increase: 'Ongeza ingizo',
  tiny: 'Mifano hii iliyorahisishwa inaendeshwa katika kiigaji cha Rattlify. Mifumo halisi ilitumia programu tofauti.',
  noScript: 'Washa JavaScript ili ujaribu mikataba.',
  badLink: 'Kiungo cha kielelezo si halali. Ziara inaanzia hapa.',
  shareTitle: 'Shiriki kielelezo hiki',
  shareNote: 'Kiungo hufungua kielelezo kwa ingizo na msimbo uleule. Mihuri yako inabaki katika kivinjari hiki.',
  copy: 'Nakili kiungo',
  copied: 'Imenakiliwa',
  fallback: 'Chagua kiungo na ukinakili mwenyewe.',
  ticket: 'Tiketi ya makumbusho',
  stamps: (n, total) => `Mihuri ${n} kati ya ${total}`,
  earned: 'Muhuri umepatikana',
  unearned: 'Bado hujaupata',
  hint: 'Vunja ahadi kisha urekebishe hitilafu kwa ingizo lilelile ili upate muhuri.',
  complete: 'Ziara imekamilika!',
  finale: 'Umegundua hitilafu zote nne. Kila muhuri unaonyesha kisa ulichojaribu na kurekebisha.',
  print: 'Chapisha tiketi',
  revisit: 'Rudi kwenye vielelezo',
  cases: {
    ariane: {
      name: 'Ariane 5',
      topic: 'Namba kamili kuzidi kiwango',
      title: 'Namba kubwa mno',
      history:
        'Katika safari ya kwanza ya Ariane 5, thamani ilizidi upeo wa namba kamili ya biti 16 yenye ishara. Kosa lilelile la ubadilishaji lilizima mifumo yote miwili ya marejeo ya inersia.',
      source: 'Uchunguzi wa safari ya 501 (PDF)',
      label: 'Kiasi kinachozidi 32,700',
      fail: (n, result) =>
        `32,700 + ${n} = ${Number(result).toLocaleString('sw')}. Namba kamili kubwa zaidi ya biti 16 yenye ishara ni 32,767. Jaribu 67.`,
      skip: (n) =>
        `Sharti jipya linaondoa ${(32700 + n).toLocaleString('sw')} kabla ya ubadilishaji. Mwito bado unahitaji njia mbadala au aina yenye upeo mpana zaidi.`,
      pass: (n, result) =>
        `Matokeo ni ${Number(result).toLocaleString('sw')}. Yamo ndani ya upeo. Pita 67 ili uvuke kikomo.`,
      note: 'Tunatumia u64 kukokotoa thamani na kuiga kikomo cha juu tu cha ubadilishaji.',
    },
    mars: {
      name: 'Chombo cha anga cha Mars Climate Orbiter',
      topic: 'Vipimo visivyolingana',
      title: 'Ubadilishaji ulisahaulika',
      history:
        'Programu ya ardhini ilituma msukumo wa injini kwa pauni-nguvu sekunde. Mfumo wa urambazaji ulitarajia nyutoni sekunde na kukadiria athari kuwa ndogo mara 4.45 hivi. NASA ilipoteza chombo cha kuzunguka sayari.',
      source: 'Ripoti ya ajali ya NASA (PDF)',
      label: 'Msukumo kwa lbf·s',
      fail: (n, result, want) =>
        `Kusoma ${n} lbf·s kama ${result} N·s kunafanya msukumo uwe mdogo sana. Kielelezo kinatarajia ${want} N·s.`,
      pass: (n, want) =>
        n === 0
          ? 'Sifuri inaonekana sawa kwa vipimo vyote viwili. Jaribu msukumo chanya uone tofauti.'
          : `Sasa kitendakazi kinabadilisha ${n} lbf·s kuwa takriban ${want} N·s. Vipimo vinalingana.`,
      note: 'Tunakadiria kigezo kuwa 445 / 100 na kutumia vizidisho vya 20 ili tusilazimike kukadiria matokeo.',
    },
    azure: {
      name: 'Windows Azure',
      topic: 'Siku ya ziada ya Februari',
      title: 'Tarehe ambayo haikuwapo',
      history:
        'Tarehe 29 Februari 2012, Azure iliongeza mwaka mmoja kupata tarehe ya mwisho ya uhalali wa cheti. Tarehe 29 Februari 2013 haikuwapo. Kosa hilo lilivuruga huduma.',
      source: 'Ripoti ya tukio ya Microsoft',
      label: 'Siku ya Februari 2012',
      fail: () => `Kunakili siku ya 29 hadi 2013 kunatoa tarehe batili. Februari hiyo ilikuwa na siku 28 tu.`,
      pass: (n, result) =>
        n === 29
          ? 'Kielelezo kinatumia 28 Februari 2013, siku halali ya mwisho ya mwezi huo.'
          : `Tarehe ${result} Februari ipo katika miaka yote miwili. Jaribu siku ya 29.`,
      note: 'Tulichagua siku halali ya mwisho. Sera nyingine ya kumaliza uhalali inaweza kuchagua 1 Machi.',
    },
    s3: {
      name: 'Amazon S3',
      topic: 'Kikomo cha uwezo',
      title: 'Seva chache mno zilibaki zikifanya kazi',
      history:
        'Wakati wa matengenezo kaskazini mwa Virginia, ingizo lisilo sahihi liliondoa seva nyingi zaidi mtandaoni kuliko ilivyopangwa. Mifumo midogo miwili ya S3 ililazimika kuwashwa upya na huduma ikakatika.',
      source: 'Ripoti ya tukio ya AWS',
      label: 'Seva za kuondoa mtandaoni',
      fail: (n, result) =>
        `Ukiondoa ${n} kati ya 12 mtandaoni, zinabaki ${result}. Mfano huu unahitaji angalau 4 zikifanya kazi.`,
      pass: (n, result) => `Kundi linaacha ${result} kati ya 12 zikifanya kazi. Jaribu kuondoa zaidi ya 8 mtandaoni.`,
      skip: (n) =>
        `Sharti la awali linazuia ombi la kuondoa seva ${n}. Anayeita kitendakazi lazima aache angalau 4 kati ya 12 mtandaoni.`,
      note: 'Idadi ya seva ni kwa mfano tu. AWS iliongeza ukaguzi wa uwezo wa chini baada ya tukio hilo.',
    },
  },
};
