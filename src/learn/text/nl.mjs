// De woorden van de cursus: het kader rond de lessen, het overzicht en wat de pagina zegt wanneer je klikt.
// De lessen zelf staan in ../lessons/nl/, één bestand per les.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Leer Rattle',
  description:
    'Een gratis cursus Rattle, de programmeertaal die pas bouwt zodra je beloften bewezen zijn. Voor beginners, met oefeningen en quizzen.',
  // De naam van het menu met alle talen, voor mensen die naar de pagina luisteren
  language: 'Taal',

  // De balk bovenaan. Op een telefoon is weinig ruimte, dus houd deze kort.
  bar: {
    skip: 'Ga naar de les',
    menu: 'Lessen', // hooguit 10 letters
    brand: 'Leer Rattle',
    brandSpoken: 'Leer Rattle: Overzicht',
    // Vervangt "Leer Rattle" op een telefoon in het eenvoudige ontwerp: hooguit 10 letters
    overview: 'Overzicht',
    // Getoond totdat het script is gestart
    lessons: (n) => plural('nl', n, { one: '1 les', other: `${n} lessen` }),
  },

  // De eerste pagina van de cursus
  home: {
    compiler: {
      title: 'Hoe we de code controleerden',
      scope:
        'We hebben de eigen voorbeelden van de cursus gecontroleerd met de Rattle-compiler, de Rust-compiler of AnTT. Sommige horen te falen. Fragmenten uit de documentatie zijn alleen als tekst vergeleken.',
      report: 'Lees het rapport',
      download: 'Download de compiler',
      source: 'Door Rattlify gebouwd uit de ongewijzigde broncode van Anthropic.',
    },
    title: 'Een test controleert één invoer. Een bewijs dekt ze allemaal.',
    // Twee alinea's onder de titel
    rattle:
      'Rattle is een nieuwe programmeertaal van Anthropic. Je schrijft op wat je code belooft, en het programma wordt pas gebouwd zodra die beloften bewezen zijn.',
    course: (lessons, exercises) =>
      `Deze gratis cursus begint bij nul en eindigt met een eigen geverifieerd programma. ${lessons} korte lessen, ${exercises} oefeningen en geen video’s. Het lezen duurt ongeveer 3 uur.`,
    bridge: (lessons) =>
      `De brug heeft ${lessons} planken, één voor elke les. Elk doel dat je sluit, legt de volgende plank.`,

    // Een vierkant van 256 bij 256 punten, dat je vult door een kleine functie te testen of te bewijzen
    square: {
      label: 'Probeer het: testen tegenover een bewijs',
      ask: 'Klopt deze <code>max</code>? Elk punt in het vierkant is één invoer, voor alle 65.536 paren getallen van 0 tot 255.',
      pick: 'Kies de code om te controleren',
      runSome: 'Draai 50 willekeurige testen',
      runAll: 'Controleer elke invoer',
      start: 'Begin met de willekeurige testen. Vinden ze de fout?',
      x: 'x van 0 tot 255',
      y: 'y van 0 tot 255',
      why: 'Je browser kan alle paren proberen, omdat twee kleine getallen er maar 65.536 hebben. Twee 64-bits getallen hebben meer paren dan welke computer ooit zou kunnen uitproberen. Daarom gebruikt Rattle in plaats daarvan een bewijs.',
    },

    learn: {
      title: 'Wat je gaat leren',
      points: [
        'Een contract hardop lezen en zien wat het vergeten is te beloven',
        'Veilige code schrijven in de Rust-modus van Rattle, helemaal zonder bewijzen',
        'Met korte definities in AnTT beschrijven wat code moet doen',
        'Het bewijzen en de computer het saaie werk laten doen',
        'Het ene feit vinden dat een lus bewijsbaar maakt',
        'Beoordelen wat een “geverifieerd” programma nog steeds niet kan beloven',
      ],
    },
    need: {
      title: 'Wat je nodig hebt',
      paragraphs: [
        'Je moet al eens wat code hebben geschreven, in welke taal dan ook. Je hoeft geen Rust of hogere wiskunde te kennen. Je kunt alles hier leren door te lezen. Om Rattle zelf uit te voeren heb je een Linux-computer en wat geduld nodig; <a href="#what-you-need">hoofdstuk 2</a> geeft de details.',
        'Rattle is een onderzoeksprototype. De makers zeggen dat het niet wordt onderhouden en nog niet voor echte producten mag worden gebruikt. De ideeën zullen het overleven.',
      ],
    },

    content: {
      title: 'Inhoud van de cursus',
      allClosed: 'Je hebt elk doel gesloten. Hier valt niets meer te bewijzen.',
      size: (lessons, minutes) =>
        `${plural('nl', lessons, { one: '1 les', other: `${lessons} lessen` })}, ${minutes} min`,
      minutes: (n) => `${n} min`,
      again: 'Begin opnieuw en heropen alle doelen',
    },

    about: {
      title: 'Over deze cursus',
      text: 'Dit is een onofficiële cursus op basis van <a href="repo:">de openbare repository van Anthropic</a> zoals die op 17 december 2026 was. Fragmenten zijn vergeleken met de oorspronkelijke bestanden; een beletselteken geeft weggelaten regels aan. Voor onze eigen voorbeelden gebruikten we de Rattle-compiler gebouwd uit die broncode, de Rust-compiler of AnTT. Elk label vertelt wat er gebeurde. <a href="#how-to-use">Meer daarover</a>',
      startPage: 'Ga naar de startpagina',
    },
  },

  // De hoofdstukken en lessen. Een titel staat in de lijst aan de zijkant, bovenaan de les en op de links
  // tussen lessen, dus ongeveer 45 letters is het maximum dat goed oogt.
  sections: {
    start: {
      title: 'Begin hier',
      about: 'Wat Rattle is, één contract dat je vandaag al kunt lezen, en wat het woord “geverifieerd” echt dekt.',
      lessons: {
        'what-is-rattle': 'Wat Rattle is',
        'first-contract': 'Lees je eerste contract',
        'honest-limits': 'Wat “geverifieerd” niet betekent',
        'how-to-use': 'Hoe je deze cursus volgt',
      },
    },
    setup: {
      title: 'Je computer instellen',
      about:
        'Wat je nodig hebt, hoe je de compiler bouwt en welke opdrachten je dagelijks gebruikt. Sla dit over als je alleen wilt lezen.',
      lessons: {
        'what-you-need': 'Wat je nodig hebt',
        'build-compiler': 'Bouw de compiler',
        'first-run': 'Draai je eerste geverifieerde programma',
        'new-project': 'Maak je eigen project',
        'daily-commands': 'Opdrachten voor elke dag',
      },
    },
    rust: {
      title: 'Begin met gewoon Rust',
      about:
        'Het beetje Rust dat je nodig hebt, eigendom in gewone woorden, en het dialect dat geheugenveiligheid biedt zonder bewijzen.',
      lessons: {
        'rust-basics': 'De Rust die je nodig hebt',
        ownership: 'Eigendom en lenen',
        'rust-dialect': 'Geheugenveiligheid zonder bewijzen',
        'bank-program': 'Lees een heel programma',
        'rust-practice': 'Oefening: geen panic',
      },
    },
    contracts: {
      title: 'Contracten',
      about: 'Hoe je zegt wat een functie nodig heeft, wat ze teruggeeft en of ze kan crashen of blijven hangen.',
      lessons: {
        // ensures, requires, now, old en new zijn woorden uit Rattle
        ensures: 'Wat een functie belooft: ensures',
        requires: 'Wat een functie nodig heeft: requires',
        'old-new-now': 'Voor en na: now, old en new',
        marks: 'Panics en eindeloze lussen',
        'more-clauses': 'Meer soorten clausules',
        'weak-contracts': 'Zwakke contracten',
      },
    },
    specs: {
      title: 'Specs schrijven in AnTT',
      about:
        'Het kleine deel van AnTT dat contracten nodig hebben: functies, lijsten, recursie en logische uitspraken.',
      lessons: {
        'antt-basics': 'AnTT vanaf nul',
        'values-in-clauses': 'Hoe Rattle-waarden er in een contract uitzien',
        'first-spec': 'Schrijf je eerste spec-bestand',
        'lists-recursion': 'Specs over lijsten',
        propositions: 'Ware dingen zeggen',
      },
    },
    proofs: {
      title: 'Je eerste bewijzen',
      about: 'Hoe doelen, feiten en antwoorden werken, en hoe je een tactiek het saaie werk laat doen.',
      lessons: {
        'goals-and-answers': 'Doelen, feiten en antwoorden',
        'default-tactic': 'Laat de computer het doen',
        'which-tactic': 'Welke tactiek wanneer',
        holes: 'Samenwerken met de compiler: gaten',
        'prove-macro': 'Stel een feit één keer vast: prove!', // prove! is code
        'prove-min': 'Oefening: verifieer min', // min is een functie
      },
    },
    arithmetic: {
      title: 'Rekenen zonder verrassingen',
      about: 'Waarom elk plusteken je een vraag stelt, en drie goede manieren om te antwoorden.',
      lessons: {
        'every-plus': 'Elke plus is een vraag',
        'three-answers': 'Drie manieren om te antwoorden',
        'average-practice': 'Oefening: een juist gemiddelde',
      },
    },
    loops: {
      title: 'Lussen',
      about:
        'De ene plek waar Rattle een idee van jou nodig heeft: wat waar blijft tijdens de lus, en waarom hij eindigt.',
      lessons: {
        'why-invariants': 'Waarom lussen jouw hulp nodig hebben',
        'count-loop': 'Een for-lus, stap voor stap', // for is code
        'while-measure': 'While-lussen en maten', // en while ook
        induction: 'Lemma’s met inductie',
        'loop-practice': 'Oefening: vind de invariant',
      },
    },
    ownership: {
      title: 'Eigendom in de diepte',
      about:
        'Rattle is strenger dan Rust bij waarden die buiten bereik gaan. Hier lees je waarom en hoe je ermee werkt.',
      lessons: {
        'linear-types': 'Lineair, Drop en Copy', // Drop en Copy zijn namen in Rust
        consuming: 'Een waarde opgebruiken',
        'mut-contracts': 'Contracten voor dingen die veranderen',
      },
    },
    types: {
      title: 'Types die beloften houden',
      about: 'Zet een regel één keer op een type en laat elke methode erop vertrouwen.',
      lessons: {
        'invariants-models': 'Invarianten en modellen',
        'ghost-traits': 'Traits met een specificatie',
        'generics-closures': 'Generics en closures',
      },
    },
    advanced: {
      title: 'Rondleiding langs geavanceerde delen',
      about: 'Bestanden, threads, async, kommagetallen en ruwe pointers. Voor nu hoef je ze alleen te herkennen.',
      lessons: {
        'io-contracts': 'Beloften over invoer en uitvoer',
        'threads-locks': 'Threads en locks',
        'async-cancel': 'Async en annuleren',
        'floats-simd': 'Kommagetallen en snelle vectoren',
        'unsafe-code': 'Ruwe pointers en handmatige bewijzen',
      },
    },
    trouble: {
      title: 'Als het niet werkt',
      about: 'Hoe je foutmeldingen leest en een rustige aanpak voor doelen die niet willen sluiten.',
      lessons: {
        'read-errors': 'Een foutmelding lezen',
        'open-goals': 'Een aanpak voor open doelen',
        'error-table': 'Veelvoorkomende problemen en oplossingen',
      },
    },
    trust: {
      title: 'Wat “geverifieerd” echt betekent',
      about: 'Wat je nog steeds moet vertrouwen, en hoe een kloppend bewijs je op het verkeerde been kan zetten.',
      lessons: {
        'trusted-base': 'Wat je nog steeds moet vertrouwen',
        misleading: 'Contracten die misleiden',
        'axioms-and-ffi': 'Axioma’s en externe code',
      },
    },
    project: {
      title: 'Eindproject: sift', // sift is de naam van het project
      about:
        'Bouw één complete geverifieerde crate van idee tot laatste bewijs, en bekijk daarna twee grote echte projecten.',
      lessons: {
        'capstone-brief': 'De opdracht en het plan',
        'capstone-code': 'Contracten, spec en code',
        'capstone-invariants': 'De invarianten',
        'capstone-proof': 'De bewijzen, en ze kapotmaken',
        'case-studies': 'Twee echte programma’s',
      },
    },
    finish: {
      title: 'Afronding',
      about: 'Test jezelf, en bewaar het spiekbriefje en de woordenlijst voor later.',
      lessons: {
        'final-quiz': 'Eindquiz',
        'cheat-sheet': 'Spiekbriefje',
        glossary: 'Woordenlijst',
        'next-steps': 'Hoe nu verder',
      },
    },
  },

  // Wat elke les rond haar eigen tekst heeft
  lesson: {
    section: (n, title) => `Hoofdstuk ${n}: ${title}`,
    // Het doel komt uit de les: "Doel: aan een vriend uitleggen hoe Rattle verschilt van een gewone taal."
    goal: (goal) => `<b>Doel:</b> ${goal}`,
    // Alleen voor vertaalde cursussen: staat boven een les die nog vertaald moet worden
    notTranslated: 'Niemand heeft deze les nog vertaald, dus staat ze hier in het Engels.',
    table: 'Tabel', // de naam van elke tabel, voor mensen die naar de pagina luisteren
    hint: 'Toon een hint',
    solution: 'Toon de oplossing',
    quiz: 'Test jezelf',
    finalQuiz: 'De vragen',
    check: 'Controleer antwoord',
    answer: 'Antwoord',
    done: 'Markeer dit doel als gesloten',
    // Twee links onderaan een les. Elke link is een kleine regel met de titel van de andere les eronder.
    cite: 'Bronvermelding kopiëren',
    credit: 'Bron vermelden bij het kopiëren van lange passages',
    links: 'Vorige en volgende les',
    previous: 'Vorige',
    next: 'Volgende',
    backTo: 'Terug naar',
    overview: 'Cursusoverzicht',
  },

  // De regel boven een stuk code: wat het is en waar het vandaan komt. Kort, want er staat ook een knop "Kopieer".
  code: {
    terminal: 'Terminal',
    output: 'Uitvoer',
    error: 'Foutmelding',
    goal: 'Een open doel',
    signs: 'Tekens',
    fromRepository: 'Uit de repository',
    // De tekst die verschijnt als de muis op de regel rust heet more
    notCompiled: {
      line: 'Cursusvoorbeeld, niet gecompileerd',
      more: 'Geschreven voor deze cursus. Niet gecompileerd.',
    },
    runsAsRust: {
      line: 'Uitgevoerd als Rust voor deze cursus',
      more: 'Gecompileerd en uitgevoerd als gewoon Rust, niet met de Rattle-compiler.',
    },
    rustRefuses: { line: 'Rust weigert deze' },
    // The six below stand above code that the real tools have checked. verification/REPORT.md lists each check.
    checkedByRattle: {
      line: 'Gecontroleerd met de Rattle-compiler',
      more: 'Geschreven voor deze cursus. De Rattle-compiler bouwde het met zijn bewijzen.',
    },
    checkedByRattleInContext: {
      line: 'Gecontroleerd met de Rattle-compiler, in context',
      more: 'Geschreven voor deze cursus. De Rattle-compiler bouwde het met zijn bewijzen, in een kleine crate die aanvult wat dit stuk weglaat.',
    },
    rattleRefuses: {
      line: 'Rattle weigert deze',
      more: 'Geschreven voor deze cursus. De Rattle-compiler weigert deze, om de reden die de les geeft.',
    },
    checkedByAntt: { line: 'Gecontroleerd met AnTT', more: 'Geschreven voor deze cursus. AnTT accepteert dit.' },
    checkedByAnttInContext: {
      line: 'Gecontroleerd met AnTT, in context',
      more: 'Geschreven voor deze cursus. AnTT accepteert dit, met de imports die het nodig heeft.',
    },
    builtByBazel: {
      line: 'Gebouwd met Bazel en de Rattle-compiler',
      more: 'Geschreven voor deze cursus. Bazel bouwde het project waar dit bestand bij hoort, met de Rattle-compiler.',
    },
  },

  // Wat de pagina zegt terwijl je haar gebruikt
  script: {
    pageTitle: (lesson) => `${lesson} | Leer Rattle`,

    // De twee schakelaars in de balk. Elke zegt waarnaar ze omschakelt.
    dark: 'Donkere modus',
    light: 'Lichte modus',
    plain: 'Eenvoudig ontwerp',
    canyon: 'Canyon-ontwerp',

    // Een telefoon toont alleen wat vóór <span> staat, dus de twee getallen moeten daar staan
    progress: (closed, all) => `${closed} van ${all}<span> doelen gesloten</span>`,
    goalClosed: 'Doel gesloten:', // voorgelezen vóór de titel van een les, voor mensen die naar de pagina luisteren
    closeGoal: 'Sluit dit doel en ga verder',
    closeLastGoal: 'Sluit dit doel',
    reopenGoal: 'Heropen dit doel',
    reopenAll: 'Alle doelen heropenen? Je voortgang in deze cursus wordt gewist.',

    // De grote knop op het overzicht
    start: 'Begin met de eerste les',
    goOn: (lesson) => `Ga verder: ${lesson}`,
    openCheatSheet: 'Open het spiekbriefje',

    copy: 'Kopieer',
    copied: 'Gekopieerd',
    copyYourself: 'Selecteer de tekst om te kopiëren', // als de browser kopiëren niet toestaat

    quiz: {
      choose: 'Kies eerst een antwoord.',
      right: 'Goed.',
      wrong: 'Niet helemaal. Probeer een ander antwoord.',
      // Onder de eindquiz
      soFar: (right, left) => `${right} in één keer goed. Nog te gaan: ${left}.`,
      good: (right, all) => `${right} van ${all} in één keer goed. Je hebt dit goed onder de knie.`,
      again: (right, all) =>
        `${right} van ${all} in één keer goed. Ga terug naar de lessen achter de vragen die je miste en probeer het daarna opnieuw.`,
    },
    // Op een klein bordje dat Rattle naast de quiz omhooghoudt: hooguit 5 letters
    sign: { ask: '?', yes: 'Ja', no: 'Nee' },

    // Onder het vierkant van alle invoeren op het overzicht. max(201, 77) is code: een functie en haar twee invoeren.
    square: {
      // Beschrijft de afbeelding voor mensen die haar niet kunnen zien. status is één van de zinnen hieronder.
      picture: (status) => `Een kaart van alle invoeren van max. ${status}`,
      untried: 'Er is nog geen invoer geprobeerd.',
      newCode: 'Nieuwe code. Er is nog niets geprobeerd.',
      checking: 'Controleren…',
      // percent is al uitgeschreven, zoals 0.08
      somePassed: (tried, percent) =>
        `${tried.toLocaleString('nl')} invoeren geprobeerd, en allemaal geslaagd. Dat is ${percent}% van het vierkant. Klopt de code?`,
      someFailed: (wrong, tried, x, y, result) =>
        `${wrong.toLocaleString('nl')} van ${tried.toLocaleString('nl')} invoeren gaven een fout antwoord. Bijvoorbeeld: max(${x}, ${y}) gaf ${result}.`,
      allPassed: 'De belofte geldt voor alle 65.536 invoeren.',
      oneFailed: (x, y, result) => `De belofte faalt voor 1 invoer op 65.536: max(${x}, ${y}) gaf ${result}.`,
      manyFailed: (wrong, x, y, result) =>
        `De belofte faalt voor ${wrong.toLocaleString('nl')} invoeren. Bijvoorbeeld: max(${x}, ${y}) gaf ${result}.`,
    },
  },
};
