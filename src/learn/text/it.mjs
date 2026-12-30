import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Impara Rattle',
  description:
    'Un corso gratuito su Rattle, il linguaggio di programmazione la cui compilazione fallisce finché le tue promesse non sono dimostrate. Per principianti, con esercizi e quiz.',
  language: 'Lingua',

  bar: {
    skip: 'Vai alla lezione',
    menu: 'Lezioni',
    brand: 'Impara Rattle',
    brandSpoken: 'Impara Rattle: Panoramica',
    overview: 'Panoramica',
    lessons: (n) => plural('it', n, { one: '1 lezione', many: `${n} lezioni`, other: `${n} lezioni` }),
  },

  home: {
    compiler: {
      title: 'Come abbiamo verificato il codice',
      scope:
        'Abbiamo verificato gli esempi del corso con il compilatore Rattle, il compilatore Rust o AnTT. Alcuni sono pensati per fallire. Gli estratti della documentazione sono stati confrontati solo come testo.',
      report: 'Leggi il rapporto',
      download: 'Scarica il compilatore',
      source: 'Rattlify lo ha compilato dal codice sorgente invariato di Anthropic.',
    },
    title: 'Un test controlla un ingresso. Una dimostrazione li copre tutti.',
    rattle:
      'Rattle è un nuovo linguaggio di programmazione di Anthropic. Scrivi ciò che il tuo codice promette e il programma si compila solo quando quelle promesse sono dimostrate.',
    course: (lessons, exercises) =>
      `Questo corso gratuito parte da zero e si conclude con un tuo programma verificato. ${lessons} brevi lezioni, ${exercises} esercizi e nessun video. Ci vogliono circa 3 ore per leggerlo.`,
    bridge: (lessons) =>
      `Il ponte ha ${lessons} assi, una per ogni lezione. Ogni obiettivo che chiudi posa l’asse successiva.`,

    square: {
      label: 'Provalo: test contro dimostrazione',
      ask: 'Questo <code>max</code> è giusto? Ogni punto nel quadrato è un ingresso, per tutte le 65.536 coppie di numeri da 0 a 255.',
      pick: 'Scegli il codice da controllare',
      runSome: 'Esegui 50 test casuali',
      runAll: 'Controlla ogni ingresso',
      start: 'Inizia dai test casuali. Trovano il bug?',
      x: 'x da 0 a 255',
      y: 'y da 0 a 255',
      why: 'Il tuo browser riesce a provare tutte le coppie, perché due numeri piccoli ne hanno solo 65.536. Due numeri a 64 bit hanno più coppie di quante qualsiasi computer potrebbe mai provare. Ecco perché Rattle usa invece una dimostrazione.',
    },

    learn: {
      title: 'Cosa imparerai',
      points: [
        'Leggere un contratto ad alta voce e notare ciò che ha dimenticato di promettere',
        'Scrivere codice sicuro nella modalità Rust di Rattle, senza alcuna dimostrazione',
        'Descrivere ciò che il codice dovrebbe fare con brevi definizioni in AnTT',
        'Dimostrarlo e lasciare al computer la parte noiosa',
        'Trovare l’unico fatto che rende dimostrabile un ciclo',
        'Giudicare ciò che un programma “verificato” continua a non poter promettere',
      ],
    },
    need: {
      title: 'Cosa ti serve',
      paragraphs: [
        'Dovresti aver già scritto un po’ di codice prima d’ora, in qualsiasi linguaggio. Non ti serve conoscere Rust né matematica avanzata. Puoi imparare tutto qui leggendo. Per eseguire Rattle stesso, ti servono un computer Linux e un po’ di pazienza: la <a href="#what-you-need">sezione 2</a> spiega i dettagli.',
        'Rattle è un’anteprima di ricerca. I suoi autori dicono che non è mantenuto e non andrebbe ancora usato per prodotti reali. Le idee gli sopravvivranno.',
      ],
    },

    content: {
      title: 'Contenuto del corso',
      allClosed: 'Hai chiuso ogni obiettivo. Non resta più nulla da dimostrare qui.',
      size: (lessons, minutes) =>
        `${plural('it', lessons, { one: '1 lezione', many: `${lessons} lezioni`, other: `${lessons} lezioni` })}, ${minutes} min`,
      minutes: (n) => `${n} min`,
      again: 'Ricomincia da capo e riapri tutti gli obiettivi',
    },

    about: {
      title: 'Informazioni su questo corso',
      text: 'Questo è un corso non ufficiale basato sul <a href="repo:">repository pubblico di Anthropic</a> com’era il 17 dicembre 2026. Abbiamo confrontato gli estratti con i file originali. I puntini di sospensione indicano le righe omesse. Per i nostri esempi abbiamo usato il compilatore Rattle compilato da quel codice sorgente, il compilatore Rust o AnTT. Ogni etichetta ti dice cosa è successo. <a href="#how-to-use">Scopri di più</a>',
      startPage: 'Vai alla pagina iniziale',
    },
  },

  sections: {
    start: {
      title: 'Inizia qui',
      about: 'Cos’è Rattle, un contratto che puoi leggere già oggi e cosa copre davvero la parola “verificato”.',
      lessons: {
        'what-is-rattle': 'Cos’è Rattle',
        'first-contract': 'Leggi il tuo primo contratto',
        'honest-limits': 'Cosa “verificato” non significa',
        'how-to-use': 'Come seguire questo corso',
      },
    },
    setup: {
      title: 'Prepara il tuo computer',
      about:
        'Cosa ti serve, come compilare il compilatore e i comandi che userai ogni giorno. Saltala se vuoi solo leggere.',
      lessons: {
        'what-you-need': 'Cosa ti serve',
        'build-compiler': 'Compila il compilatore',
        'first-run': 'Esegui il tuo primo programma verificato',
        'new-project': 'Crea un progetto tutto tuo',
        'daily-commands': 'I comandi che userai ogni giorno',
      },
    },
    rust: {
      title: 'Inizia dal Rust ordinario',
      about:
        'Il Rust che ti serve, l’ownership in parole semplici e il dialetto che ti dà sicurezza della memoria senza dimostrazioni.',
      lessons: {
        'rust-basics': 'Il Rust che ti serve',
        ownership: 'Ownership e prestito',
        'rust-dialect': 'Sicurezza della memoria senza dimostrazioni',
        'bank-program': 'Leggi un programma intero',
        'rust-practice': 'Pratica: niente panic',
      },
    },
    contracts: {
      title: 'Contratti',
      about: 'Come dire cosa richiede una funzione, cosa restituisce e se può bloccarsi o non terminare.',
      lessons: {
        ensures: 'Cosa promette una funzione: ensures',
        requires: 'Cosa richiede una funzione: requires',
        'old-new-now': 'Prima e dopo: now, old e new',
        marks: 'Panic e cicli infiniti',
        'more-clauses': 'Altri tipi di clausole',
        'weak-contracts': 'Contratti deboli',
      },
    },
    specs: {
      title: 'Scrivere specifiche in AnTT',
      about: 'La piccola parte di AnTT che serve ai contratti: funzioni, liste, ricorsione ed enunciati logici.',
      lessons: {
        'antt-basics': 'AnTT da zero',
        'values-in-clauses': 'Come appaiono i valori Rattle nei contratti',
        'first-spec': 'Scrivi il tuo primo file di specifica',
        'lists-recursion': 'Specifiche sulle liste',
        propositions: 'Affermare cose vere',
      },
    },
    proofs: {
      title: 'Le tue prime dimostrazioni',
      about: 'Come funzionano obiettivi, fatti e risposte, e come lasciare che una tattica faccia la parte noiosa.',
      lessons: {
        'goals-and-answers': 'Obiettivi, fatti e risposte',
        'default-tactic': 'Lascia fare al computer',
        'which-tactic': 'Quale tattica e quando',
        holes: 'Lavora con il compilatore: i buchi',
        'prove-macro': 'Afferma un fatto una volta: prove!',
        'prove-min': 'Pratica: verifica min',
      },
    },
    arithmetic: {
      title: 'Aritmetica senza sorprese',
      about: 'Perché ogni segno più ti fa una domanda, e tre buoni modi per rispondere.',
      lessons: {
        'every-plus': 'Ogni segno più è una domanda',
        'three-answers': 'Tre modi per rispondere',
        'average-practice': 'Pratica: una media corretta',
      },
    },
    loops: {
      title: 'Cicli',
      about:
        'L’unico punto in cui Rattle ha bisogno di un’idea da te: cosa resta vero durante il ciclo e perché finisce.',
      lessons: {
        'why-invariants': 'Perché i cicli hanno bisogno del tuo aiuto',
        'count-loop': 'Un ciclo for, passo dopo passo',
        'while-measure': 'Cicli while e misure',
        induction: 'Lemmi per induzione',
        'loop-practice': 'Pratica: trova l’invariante',
      },
    },
    ownership: {
      title: 'Ownership in profondità',
      about: 'Rattle è più severo di Rust sui valori che escono di visibilità. Ecco perché e come lavorarci.',
      lessons: {
        'linear-types': 'Tipi lineari, Drop e Copy',
        consuming: 'Consuma un valore fino in fondo',
        'mut-contracts': 'Contratti per ciò che cambia',
      },
    },
    types: {
      title: 'Tipi che mantengono le promesse',
      about: 'Metti una regola su un tipo una volta sola e lascia che ogni metodo ci faccia affidamento.',
      lessons: {
        'invariants-models': 'Invarianti e modelli',
        'ghost-traits': 'Trait con una specifica',
        'generics-closures': 'Generici e closure',
      },
    },
    advanced: {
      title: 'Un giro tra le parti avanzate',
      about: 'File, thread, async, decimali e puntatori grezzi. Per ora ti basta saperli riconoscere.',
      lessons: {
        'io-contracts': 'Promesse su ingresso e uscita',
        'threads-locks': 'Thread e lock',
        'async-cancel': 'Async e annullamento',
        'floats-simd': 'Decimali e vettori veloci',
        'unsafe-code': 'Puntatori grezzi e dimostrazioni a mano',
      },
    },
    trouble: {
      title: 'Quando non funziona',
      about: 'Come leggere gli errori e una routine tranquilla per gli obiettivi che non si chiudono.',
      lessons: {
        'read-errors': 'Leggi un messaggio di errore',
        'open-goals': 'Una routine per gli obiettivi aperti',
        'error-table': 'Problemi comuni e soluzioni',
      },
    },
    trust: {
      title: 'Cosa significa davvero “verificato”',
      about: 'Di cosa devi ancora fidarti e come una dimostrazione vera può comunque ingannarti.',
      lessons: {
        'trusted-base': 'Di cosa devi ancora fidarti',
        misleading: 'Contratti fuorvianti',
        'axioms-and-ffi': 'Assiomi e codice esterno',
      },
    },
    project: {
      title: 'Progetto finale: sift',
      about:
        'Costruisci un intero crate verificato dall’idea fino all’ultima dimostrazione, poi osserva due grandi programmi reali.',
      lessons: {
        'capstone-brief': 'Il compito e il piano',
        'capstone-code': 'Contratti, specifica e codice',
        'capstone-invariants': 'Gli invarianti',
        'capstone-proof': 'Le dimostrazioni, e come romperle',
        'case-studies': 'Due programmi reali',
      },
    },
    finish: {
      title: 'Conclusione',
      about: 'Mettiti alla prova e tieni da parte la guida rapida e il glossario per dopo.',
      lessons: {
        'final-quiz': 'Quiz finale',
        'cheat-sheet': 'Guida rapida',
        glossary: 'Glossario',
        'next-steps': 'Dove andare ora',
      },
    },
  },

  lesson: {
    section: (n, title) => `Sezione ${n}: ${title}`,
    goal: (goal) => `<b>Obiettivo:</b> ${goal}`,
    notTranslated: 'Nessuno ha ancora tradotto questa lezione, quindi la trovi qui in inglese.',
    table: 'Tabella',
    hint: 'Mostra un indizio',
    solution: 'Mostra la soluzione',
    quiz: 'Mettiti alla prova',
    finalQuiz: 'Le domande',
    check: 'Verifica la risposta',
    answer: 'Risposta',
    done: 'Segna questo obiettivo come chiuso',
    cite: 'Copia citazione',
    credit: 'Includi i crediti quando copi lunghi passaggi',
    links: 'Lezione precedente e successiva',
    previous: 'Precedente',
    next: 'Successiva',
    backTo: 'Torna a',
    overview: 'Panoramica del corso',
  },

  code: {
    terminal: 'Terminale',
    output: 'Output',
    error: 'Messaggio di errore',
    goal: 'Un obiettivo aperto',
    signs: 'Simboli',
    fromRepository: 'Dal repository',
    notCompiled: { line: 'Esempio del corso, non compilato', more: 'Scritto per questo corso. Non è stato compilato.' },
    runsAsRust: {
      line: 'Eseguito come Rust per questo corso',
      more: 'Compilato ed eseguito come Rust ordinario, non con il compilatore Rattle.',
    },
    rustRefuses: { line: 'Rust rifiuta questo codice' },
    checkedByRattle: {
      line: 'Verificato con il compilatore Rattle',
      more: 'Scritto per questo corso. Il compilatore Rattle lo ha compilato con le sue dimostrazioni.',
    },
    checkedByRattleInContext: {
      line: 'Verificato con il compilatore Rattle, nel contesto',
      more: 'Scritto per questo corso. Il compilatore Rattle lo ha compilato con le sue dimostrazioni, dentro un piccolo crate che aggiunge ciò che questo estratto omette.',
    },
    rattleRefuses: {
      line: 'Rattle rifiuta questo codice',
      more: 'Scritto per questo corso. Il compilatore Rattle lo rifiuta, per il motivo spiegato nella lezione.',
    },
    checkedByAntt: { line: 'Verificato con AnTT', more: 'Scritto per questo corso. AnTT lo accetta.' },
    checkedByAnttInContext: {
      line: 'Verificato con AnTT, nel contesto',
      more: 'Scritto per questo corso. AnTT lo accetta, con gli import di cui ha bisogno.',
    },
    builtByBazel: {
      line: 'Compilato con Bazel e il compilatore Rattle',
      more: 'Scritto per questo corso. Bazel ha compilato il progetto di cui fa parte questo file, con il compilatore Rattle.',
    },
  },

  script: {
    pageTitle: (lesson) => `${lesson} | Impara Rattle`,

    dark: 'Modalità scura',
    light: 'Modalità chiara',
    plain: 'Stile semplice',
    canyon: 'Stile canyon',

    progress: (closed, all) => `${closed} di ${all}<span> obiettivi chiusi</span>`,
    goalClosed: 'Obiettivo chiuso:',
    closeGoal: 'Chiudi questo obiettivo e prosegui',
    closeLastGoal: 'Chiudi questo obiettivo',
    reopenGoal: 'Riapri questo obiettivo',
    reopenAll: 'Riaprire tutti gli obiettivi? I tuoi progressi in questo corso verranno cancellati.',

    start: 'Inizia la prima lezione',
    goOn: (lesson) => `Continua: ${lesson}`,
    openCheatSheet: 'Apri la guida rapida',

    copy: 'Copia',
    copied: 'Copiato',
    copyYourself: 'Seleziona il testo per copiarlo',

    quiz: {
      choose: 'Scegli prima una risposta.',
      right: 'Giusto.',
      wrong: 'Non proprio. Provane un’altra.',
      soFar: (right, left) => `${right} giuste al primo tentativo. Domande rimaste: ${left}.`,
      good: (right, all) => `${right} su ${all} giuste al primo tentativo. Conosci bene l’argomento.`,
      again: (right, all) =>
        `${right} su ${all} giuste al primo tentativo. Torna alle lezioni dietro le domande sbagliate e riprova.`,
    },
    sign: { ask: '?', yes: 'Sì', no: 'No' },

    square: {
      picture: (status) => `Una mappa di tutti gli ingressi di max. ${status}`,
      untried: 'Nessun ingresso è stato ancora provato.',
      newCode: 'Nuovo codice. Non è stato ancora provato nulla.',
      checking: 'Controllo in corso…',
      somePassed: (tried, percent) =>
        `${tried.toLocaleString('it')} ingressi provati, e tutti sono passati. È il ${percent}% del quadrato. Il codice è giusto?`,
      someFailed: (wrong, tried, x, y, result) =>
        `${wrong.toLocaleString('it')} ingressi su ${tried.toLocaleString('it')} hanno dato una risposta sbagliata. Per esempio, max(${x}, ${y}) ha dato ${result}.`,
      allPassed: 'La promessa vale per tutti i 65.536 ingressi.',
      oneFailed: (x, y, result) => `La promessa fallisce per 1 ingresso su 65.536: max(${x}, ${y}) ha dato ${result}.`,
      manyFailed: (wrong, x, y, result) =>
        `La promessa fallisce per ${wrong.toLocaleString('it')} ingressi. Per esempio, max(${x}, ${y}) ha dato ${result}.`,
    },
  },
};
