// Mga salita ng kurso: ang balangkas sa paligid ng mga aralin, ang buod, at ang sinasabi ng pahina kapag nag-click ka.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Pag-aralan ang Rattle',
  description:
    'Isang libreng kurso sa Rattle, ang programming language na nabibigo ang build hanggang mapatunayan ang mga pangako mo. Para sa mga baguhan, may mga pagsasanay at pagsusulit.',
  language: 'Wika',

  bar: {
    skip: 'Lumaktaw sa aralin',
    menu: 'Mga aralin',
    brand: 'Pag-aralan ang Rattle',
    brandSpoken: 'Pag-aralan ang Rattle: Buod',
    overview: 'Buod',
    lessons: (n) => plural('fil', n, { one: `${n} aralin`, other: `${n} aralin` }),
  },

  home: {
    compiler: {
      title: 'Paano namin sinuri ang code',
      scope:
        'Sinuri namin ang sariling mga halimbawa ng kurso gamit ang Rattle compiler, ang Rust compiler, o ang AnTT. Ang ilan ay sadyang dapat mabigo. Bilang teksto lang namin inihambing ang mga sipi mula sa dokumentasyon.',
      report: 'Basahin ang ulat',
      download: 'I-download ang compiler',
      source: 'Binuo ito ng Rattlify mula sa hindi binagong source ng Anthropic.',
    },
    title: 'Isang input ang sinusuri ng test. Lahat ng ito ay sakop ng patunay.',
    rattle:
      'Ang Rattle ay isang bagong programming language mula sa Anthropic. Isinusulat mo kung ano ang ipinapangako ng code mo, at nabubuo lang ang program kapag napatunayan na ang mga pangakong iyon.',
    course: (lessons, exercises) =>
      `Nagsisimula sa zero ang libreng kursong ito at nagtatapos sa sarili mong beripikadong program. ${lessons} maikling aralin, ${exercises} pagsasanay, at walang video. Aabutin ng humigit-kumulang 3 oras ang pagbabasa.`,
    bridge: (lessons) =>
      `May ${lessons} tabla ang tulay, isa para sa bawat aralin. Bawat layuning isinasara mo ay naglalatag ng susunod na tabla.`,

    square: {
      label: 'Subukan ito: mga test laban sa patunay',
      ask: 'Tama ba itong <code>max</code>? Bawat tuldok sa parisukat ay isang input, para sa lahat ng 65,536 pares ng numero mula 0 hanggang 255.',
      pick: 'Piliin ang code na susuriin',
      runSome: 'Magpatakbo ng 50 random na test',
      runAll: 'Suriin ang bawat input',
      start: 'Magsimula sa mga random na test. Mahahanap ba nila ang bug?',
      x: 'x mula 0 hanggang 255',
      y: 'y mula 0 hanggang 255',
      why: 'Kayang subukan ng browser mo ang lahat ng pares, dahil 65,536 lang ang pares ng dalawang maliliit na numero. Ang dalawang 64-bit na numero ay may mas maraming pares kaysa sa kayang subukan ng alinmang computer. Iyan ang dahilan kung bakit patunay ang gamit ng Rattle.',
    },

    learn: {
      title: 'Ang matututuhan mo',
      points: [
        'Basahin nang malakas ang isang kontrata at hanapin ang nakalimutan nitong ipangako',
        'Magsulat ng ligtas na code sa Rust mode ng Rattle, nang walang anumang patunay',
        'Ilarawan ang dapat gawin ng code gamit ang maiikling depinisyon sa AnTT',
        'Patunayan ito, at hayaan ang computer na gumawa ng nakakabagot na bahagi',
        'Hanapin ang nag-iisang katotohanan na nagpapagawa sa isang loop na mapatunayan',
        'Hatulan kung ano pa rin ang hindi kayang ipangako ng isang "beripikadong" program',
      ],
    },
    need: {
      title: 'Ang kailangan mo',
      paragraphs: [
        'Dapat nakapagsulat ka na ng kaunting code noon, sa anumang wika. Hindi mo kailangang marunong ng Rust o mataas na matematika. Matututuhan mo ang lahat dito sa pamamagitan ng pagbabasa. Para patakbuhin mismo ang Rattle, kailangan mo ng Linux computer at kaunting pasensya, at nasa <a href="#what-you-need">seksyon 2</a> ang mga detalye.',
        'Isang research preview ang Rattle. Sinasabi ng mga gumawa nito na hindi ito pinapanatili at hindi pa dapat gamitin sa mga totoong produkto. Mas magtatagal ang mga ideya nito kaysa rito.',
      ],
    },

    content: {
      title: 'Nilalaman ng kurso',
      allClosed: 'Isinara mo na ang bawat layunin. Wala nang natitirang patutunayan dito.',
      size: (lessons, minutes) =>
        `${plural('fil', lessons, { one: `${lessons} aralin`, other: `${lessons} aralin` })}, ${minutes} min`,
      minutes: (n) => `${n} min`,
      again: 'Magsimula ulit at buksan muli ang lahat ng layunin',
    },

    about: {
      title: 'Tungkol sa kursong ito',
      text: 'Isa itong hindi opisyal na kurso batay sa <a href="repo:">pampublikong repository ng Anthropic</a> noong 17 Disyembre 2026. Inihambing namin ang mga sipi sa mga orihinal na file. Nagpapahiwatig ng mga nilaktawang linya ang ellipsis. Para sa sarili naming mga halimbawa, ginamit namin ang Rattle compiler na binuo mula sa source na iyon, ang Rust compiler, o ang AnTT. Sinasabi ng bawat label kung ano ang nangyari. <a href="#how-to-use">Higit pa tungkol doon</a>',
      startPage: 'Pumunta sa unang pahina',
    },
  },

  sections: {
    start: {
      title: 'Magsimula rito',
      about:
        'Ano ang Rattle, isang kontratang mababasa mo ngayon, at kung ano talaga ang saklaw ng salitang "beripikado".',
      lessons: {
        'what-is-rattle': 'Ano ang Rattle',
        'first-contract': 'Basahin ang unang kontrata mo',
        'honest-limits': 'Ang hindi ibig sabihin ng "beripikado"',
        'how-to-use': 'Paano kunin ang kursong ito',
      },
    },
    setup: {
      title: 'I-set up ang makina mo',
      about:
        'Ang kailangan mo, paano i-build ang compiler, at ang mga utos na gagamitin mo araw-araw. Laktawan ito kung magbabasa ka lang.',
      lessons: {
        'what-you-need': 'Ang kailangan mo',
        'build-compiler': 'I-build ang compiler',
        'first-run': 'Patakbuhin ang unang beripikadong program',
        'new-project': 'Gumawa ng sarili mong proyekto',
        'daily-commands': 'Mga utos na gagamitin mo araw-araw',
      },
    },
    rust: {
      title: 'Magsimula sa karaniwang Rust',
      about:
        'Ang Rust na kailangan mo, pagmamay-ari sa simpleng salita, at ang diyalektong nagbibigay ng kaligtasan sa memory nang walang patunay.',
      lessons: {
        'rust-basics': 'Ang Rust na kailangan mo',
        ownership: 'Pagmamay-ari at paghiram',
        'rust-dialect': 'Kaligtasan sa memory nang walang patunay',
        'bank-program': 'Magbasa ng buong program',
        'rust-practice': 'Pagsasanay: huwag mag-panic',
      },
    },
    contracts: {
      title: 'Mga kontrata',
      about:
        'Paano sabihin kung ano ang kailangan ng function, ano ang ibinabalik nito, at kung puwede itong mag-crash o mag-hang.',
      lessons: {
        ensures: 'Ang ipinapangako ng function: ensures',
        requires: 'Ang kailangan ng function: requires',
        'old-new-now': 'Bago at pagkatapos: now, old at new',
        marks: 'Mga panic at walang katapusang loop',
        'more-clauses': 'Iba pang uri ng mga clause',
        'weak-contracts': 'Mahihinang kontrata',
      },
    },
    specs: {
      title: 'Pagsulat ng mga spec sa AnTT',
      about:
        'Ang maliit na bahagi ng AnTT na kailangan ng mga kontrata: mga function, listahan, recursion, at lohikal na pahayag.',
      lessons: {
        'antt-basics': 'AnTT mula sa zero',
        'values-in-clauses': 'Itsura ng mga value ng Rattle sa kontrata',
        'first-spec': 'Isulat ang unang spec file mo',
        'lists-recursion': 'Mga spec tungkol sa mga listahan',
        propositions: 'Pagsasabi ng mga totoong bagay',
      },
    },
    proofs: {
      title: 'Ang mga una mong patunay',
      about:
        'Paano gumagana ang mga layunin, katotohanan, at sagot, at paano hayaan ang isang taktika sa nakakabagot na bahagi.',
      lessons: {
        'goals-and-answers': 'Mga layunin, katotohanan, at sagot',
        'default-tactic': 'Hayaan ang computer na gumawa nito',
        'which-tactic': 'Aling taktika at kailan',
        holes: 'Makipagtulungan sa compiler: mga hole',
        'prove-macro': 'Isaad nang minsan: prove!',
        'prove-min': 'Pagsasanay: i-verify ang min',
      },
    },
    arithmetic: {
      title: 'Aritmetika nang walang sorpresa',
      about: 'Bakit nagtatanong ang bawat plus sign sa iyo, at tatlong magandang paraan para sumagot.',
      lessons: {
        'every-plus': 'Bawat plus ay isang tanong',
        'three-answers': 'Tatlong paraan para sumagot',
        'average-practice': 'Pagsasanay: tamang average',
      },
    },
    loops: {
      title: 'Mga loop',
      about:
        'Ang nag-iisang lugar kung saan kailangan ng Rattle ng ideya mula sa iyo: ano ang nananatiling totoo habang tumatakbo ang loop, at bakit ito nagtatapos.',
      lessons: {
        'why-invariants': 'Bakit kailangan ng loop ang tulong mo',
        'count-loop': 'Isang for loop, hakbang-hakbang',
        'while-measure': 'Mga while loop at panukat',
        induction: 'Mga lemma gamit ang induction',
        'loop-practice': 'Pagsasanay: hanapin ang invariant',
      },
    },
    ownership: {
      title: 'Malalimang pagmamay-ari',
      about:
        'Mas mahigpit ang Rattle kaysa sa Rust sa mga value na lumalabas sa scope. Heto kung bakit, at paano ito pakibagayan.',
      lessons: {
        'linear-types': 'Linear, Drop at Copy',
        consuming: 'Ubusin ang isang value',
        'mut-contracts': 'Mga kontrata para sa mga nagbabago',
      },
    },
    types: {
      title: 'Mga type na tumutupad ng pangako',
      about: 'Maglagay ng tuntunin sa isang type nang minsan, at hayaan ang bawat method na umasa rito.',
      lessons: {
        'invariants-models': 'Mga invariant at modelo',
        'ghost-traits': 'Mga trait na may espesipikasyon',
        'generics-closures': 'Mga generic at closure',
      },
    },
    advanced: {
      title: 'Pasilip sa mas malalalim na bahagi',
      about: 'Mga file, thread, async, decimal, at raw pointer. Kailangan mo lang makilala ang mga ito sa ngayon.',
      lessons: {
        'io-contracts': 'Mga pangako sa input at output',
        'threads-locks': 'Mga thread at lock',
        'async-cancel': 'Async at pagkansela',
        'floats-simd': 'Mga decimal at mabibilis na vector',
        'unsafe-code': 'Mga raw pointer at manwal na patunay',
      },
    },
    trouble: {
      title: 'Kapag hindi ito gumana',
      about: 'Paano magbasa ng mga error, at isang kalmadong paraan para sa mga layuning ayaw magsara.',
      lessons: {
        'read-errors': 'Magbasa ng error message',
        'open-goals': 'Paraan para sa mga bukas na layunin',
        'error-table': 'Karaniwang problema at mga lunas',
      },
    },
    trust: {
      title: 'Ano talaga ang ibig sabihin ng "beripikado"',
      about: 'Ano pa rin ang kailangan mong pagkatiwalaan, at paano ka malilinlang ng isang totoong patunay.',
      lessons: {
        'trusted-base': 'Ang kailangan mo pa ring pagkatiwalaan',
        misleading: 'Mga kontratang nakalilinlang',
        'axioms-and-ffi': 'Mga axiom at dayuhang code',
      },
    },
    project: {
      title: 'Huling proyekto: sift',
      about:
        'Bumuo ng isang kumpletong beripikadong crate mula sa ideya hanggang sa huling patunay nito, pagkatapos ay tingnan ang dalawang malaking totoong halimbawa.',
      lessons: {
        'capstone-brief': 'Ang plano at saklaw',
        'capstone-code': 'Mga kontrata, spec, at code',
        'capstone-invariants': 'Ang mga invariant',
        'capstone-proof': 'Mga patunay, at pagsira sa mga ito',
        'case-studies': 'Dalawang totoong program',
      },
    },
    finish: {
      title: 'Pagtatapos',
      about: 'Subukin ang sarili mo, at itabi ang cheat sheet at talasalitaan para sa susunod.',
      lessons: {
        'final-quiz': 'Huling pagsusulit',
        'cheat-sheet': 'Cheat sheet',
        glossary: 'Talasalitaan',
        'next-steps': 'Saan susunod na pupunta',
      },
    },
  },

  lesson: {
    section: (n, title) => `Seksyon ${n}: ${title}`,
    goal: (goal) => `<b>Layunin:</b> ${goal}`,
    notTranslated: 'Wala pang nagsasalin ng araling ito, kaya nasa Ingles muna ito.',
    table: 'Talahanayan',
    hint: 'Magpakita ng pahiwatig',
    solution: 'Ipakita ang solusyon',
    quiz: 'Subukin ang sarili',
    finalQuiz: 'Ang mga tanong',
    check: 'Suriin ang sagot',
    answer: 'Sagot',
    done: 'Markahan ang layuning ito bilang sarado',
    cite: 'Kopyahin ang sipi',
    credit: 'Maglagay ng kredito kapag kumokopya ng mahahabang bahagi',
    links: 'Nakaraan at susunod na aralin',
    previous: 'Nakaraan',
    next: 'Susunod',
    backTo: 'Bumalik sa',
    overview: 'Buod ng kurso',
  },

  code: {
    terminal: 'Terminal',
    output: 'Output',
    error: 'Error message',
    goal: 'Isang bukas na layunin',
    signs: 'Mga tanda',
    fromRepository: 'Mula sa repository',
    notCompiled: {
      line: 'Halimbawa ng kurso, hindi na-compile',
      more: 'Isinulat para sa kursong ito. Hindi ito na-compile.',
    },
    runsAsRust: {
      line: 'Pinatakbo bilang Rust para sa kursong ito',
      more: 'Na-compile at pinatakbo bilang karaniwang Rust, hindi gamit ang Rattle compiler.',
    },
    rustRefuses: { line: 'Tinatanggihan ito ng Rust' },
    checkedByRattle: {
      line: 'Sinuri gamit ang Rattle compiler',
      more: 'Isinulat para sa kursong ito. Binuo ito ng Rattle compiler kasama ang mga patunay nito.',
    },
    checkedByRattleInContext: {
      line: 'Sinuri gamit ang Rattle compiler, sa konteksto',
      more: 'Isinulat para sa kursong ito. Binuo ito ng Rattle compiler kasama ang mga patunay nito, sa loob ng isang maliit na crate na nagdaragdag sa hindi isinama ng bahaging ito.',
    },
    rattleRefuses: {
      line: 'Tinatanggihan ito ng Rattle',
      more: 'Isinulat para sa kursong ito. Tinatanggihan ito ng Rattle compiler, para sa dahilang ibinigay sa aralin.',
    },
    checkedByAntt: { line: 'Sinuri gamit ang AnTT', more: 'Isinulat para sa kursong ito. Tinatanggap ito ng AnTT.' },
    checkedByAnttInContext: {
      line: 'Sinuri gamit ang AnTT, sa konteksto',
      more: 'Isinulat para sa kursong ito. Tinatanggap ito ng AnTT, sa ilalim ng mga import na kailangan nito.',
    },
    builtByBazel: {
      line: 'Binuo gamit ang Bazel at ang Rattle compiler',
      more: 'Isinulat para sa kursong ito. Binuo ng Bazel ang proyektong kinabibilangan ng file na ito, gamit ang Rattle compiler.',
    },
  },

  script: {
    pageTitle: (lesson) => `${lesson} | Pag-aralan ang Rattle`,

    dark: 'Madilim na mode',
    light: 'Maliwanag na mode',
    plain: 'Simpleng disenyo',
    canyon: 'Disenyong Canyon',

    progress: (closed, all) => `${closed} sa ${all}<span> layunin ang sarado</span>`,
    goalClosed: 'Saradong layunin:',
    closeGoal: 'Isara ang layuning ito at magpatuloy',
    closeLastGoal: 'Isara ang layuning ito',
    reopenGoal: 'Buksan muli ang layuning ito',
    reopenAll: 'Buksan muli ang lahat ng layunin? Mabubura ang progreso mo sa kursong ito.',

    start: 'Simulan ang unang aralin',
    goOn: (lesson) => `Magpatuloy: ${lesson}`,
    openCheatSheet: 'Buksan ang cheat sheet',

    copy: 'Kopyahin',
    copied: 'Nakopya',
    copyYourself: 'Piliin ang teksto para kopyahin ito',

    quiz: {
      choose: 'Pumili muna ng sagot.',
      right: 'Tama.',
      wrong: 'Hindi pa eksakto. Subukan ang iba.',
      soFar: (right, left) => `${right} tama sa unang subok. Mga natitirang tanong: ${left}.`,
      good: (right, all) => `${right} sa ${all} ang tama sa unang subok. Kabisado mo na ito.`,
      again: (right, all) =>
        `${right} sa ${all} ang tama sa unang subok. Balikan ang mga aralin sa likod ng mga namali mo, at subukan ulit.`,
    },
    sign: { ask: '?', yes: 'Oo', no: 'Hindi' },

    square: {
      picture: (status) => `Mapa ng lahat ng input ng max. ${status}`,
      untried: 'Wala pang input na nasubukan.',
      newCode: 'Bagong code. Wala pang nasubukan.',
      checking: 'Sinusuri…',
      somePassed: (tried, percent) =>
        `${tried.toLocaleString('fil')} input ang nasubukan, at lahat ay pumasa. Iyan ay ${percent}% ng parisukat. Tama ba ang code?`,
      someFailed: (wrong, tried, x, y, result) =>
        `${wrong.toLocaleString('fil')} sa ${tried.toLocaleString('fil')} input ang nagbigay ng maling sagot. Halimbawa, ang max(${x}, ${y}) ay nagbigay ng ${result}.`,
      allPassed: 'Totoo ang pangako para sa lahat ng 65,536 input.',
      oneFailed: (x, y, result) =>
        `Nabibigo ang pangako sa 1 input sa 65,536: ang max(${x}, ${y}) ay nagbigay ng ${result}.`,
      manyFailed: (wrong, x, y, result) =>
        `Nabibigo ang pangako sa ${wrong.toLocaleString('fil')} input. Halimbawa, ang max(${x}, ${y}) ay nagbigay ng ${result}.`,
    },
  },
};
