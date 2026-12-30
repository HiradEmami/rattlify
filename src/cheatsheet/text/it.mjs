import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Guida rapida a Rattle',
  description:
    'Il linguaggio Rattle in un solo posto: promesse, marcatori, logica, tattiche, cicli, comandi, errori comuni e simboli da copiare. Pensata per essere stampata.',
  languages: 'Lingue',

  top: {
    heading: 'Guida rapida a Rattle',
    intro: 'Tutto ciò che consulti di continuo, in un solo posto. Tienila aperta mentre lavori o portala con te.',
    startPage: 'Pagina iniziale',
    download: 'Scarica PDF',
    posters: 'Poster o tappetino',
  },

  bar: {
    find: 'Cerca',
    parts: 'Parti',
    example: 'esempio: ciclo',
    showEverything: 'Mostra tutto',
    closest: 'Nulla qui contiene tutte queste parole. Questo è il risultato più vicino:',
  },

  groups: { 'write-it': 'Scrivi', 'say-it': 'Esprimi', 'prove-it': 'Dimostra', 'build-it': 'Compila' },

  lesson: 'Lezione',
  lessonAbout: (part) => `Lezione: ${part}`,
  copy: 'Copia',

  parts: {
    'one-function-three-files': {
      title: 'Una funzione, tre file',
      search:
        'esempio esempi hello world primo semplice principiante base basi iniziare insieme specifica specifiche dimostrazione max massimo example proof spec',
      notes: {
        threeFiles:
          'Il codice, ciò che prometti e la dimostrazione. Questa sola riga lascia che una tattica provi ogni obiettivo. Se uno resta aperto, lo dimostri a mano. L’esempio ufficiale fa così per `max`, senza questa riga.',
      },
    },

    promises: {
      title: 'Promesse',
      search:
        'contratto contratti promessa promesse clausola clausole specifica specifiche garanzia precondizione postcondizione condizione controllo contract promise spec',
      rows: {
        requires: {
          says: 'Chi chiama la funzione dimostra P.',
          search: 'precondizione prima ingresso input argomento condizione precondition',
        },
        ensures: {
          says: 'Q è vero quando la funzione termina.',
          search: 'postcondizione dopo uscita output ritorno risultato postcondition return',
        },
        ensuresWithName: { says: 'Lo stesso, con un nome proprio.' },
        panicsOnlyIf: { says: 'Può andare in panic solo se P è vero.', search: 'panic crash blocco errore' },
        totalIf: {
          says: 'Termina di sicuro se P è vero.',
          search: 'termina terminazione ferma finisce terminate halt',
        },
        ghost: {
          says: 'Un valore che solo i contratti vedono. Lo sceglie chi chiama.',
          search: 'variabile parametro fantasma ghost variable parameter',
        },
        prove: {
          says: 'Dentro il corpo: dimostra P qui e usalo più sotto.',
          search: 'asserzione assert fatto passo dimostra',
        },
      },
      notes: {
        order:
          'Tutte tranne `prove!` stanno tra la firma e il corpo, in qualsiasi ordine. Puoi avere più `requires` e `ensures`. Se una clausola occupa più righe, inizia sotto la sua `{`.',
      },
    },

    'marks-above-a-function': {
      title: 'Marcatori sopra una funzione',
      search: 'marcatore marcatori attributo attributi annotazione annotazioni etichetta tag mark attribute',
      rows: {
        noMark: {
          code: '// nessun marcatore',
          says: 'Può andare in panic o girare all’infinito, ma la memoria è sicura. Non può stampare, a meno che il crate non abbia `#![dialect(Rust)]`.',
        },
        neverPanics: { says: 'Non va in panic.', search: 'panic crash sicuro safe' },
        total: {
          says: 'Non va in panic e termina.',
          search: 'termina terminazione ferma infinito sempre terminate halt forever',
        },
        unconfined: {
          says: 'Può stampare con `println!`, leggere file e uscire.',
          search: 'stampa stampare output input ingresso io file hello',
        },
        totalFile: { says: 'In cima al file principale: tutte le funzioni sono totali.' },
        partial: { says: 'Questa funzione non deve essere totale, nemmeno sotto `#![total]`.' },
        deriveDrop: {
          says: 'Su un tipo: puoi scartarne i valori. Senza, ognuno va consumato.',
          search: 'distruggi libera memoria elimina inutilizzato destroy free drop',
        },
      },
    },

    'names-in-a-contract': {
      title: 'Nomi in un contratto',
      search: 'nome nomi variabile variabili valore valori name variable value',
      rows: {
        result: {
          says: 'Ciò che la funzione restituisce. Le parti di una coppia sono `result.0` e `result.1`.',
          search: 'ritorno restituisce output risultato return',
        },
        value: { says: 'Il valore stesso, se non è un `&`.' },
        now: {
          says: 'Ciò a cui punta un `&`.',
          search: 'riferimento puntatore prestito dereferenziazione reference pointer borrow',
        },
        old: {
          says: 'Ciò a cui puntava un `&mut` alla chiamata.',
          search: 'vecchio prima precedente iniziale mutabile riferimento prestito old mutable borrow',
        },
        new: {
          says: 'Ciò che c’è quando il prestito finisce.',
          search: 'dopo cambiato modificato mutabile riferimento prestito new mutable borrow',
        },
        length: {
          says: 'Quanto è lunga una lista, mai `xs.len()`. Per un `&`, scrivi `length xs.now`.',
          search: 'len lunghezza dimensione conta elementi vec vettore array slice',
        },
        specs: { says: 'La tua `f` da `specs/Lib.antt`.' },
        types: { says: 'La costante `LIMIT` nel tuo codice.', search: 'const costante' },
        quoted: {
          says: 'Un parametro con il nome di una parola di AnTT, come data, open o record.',
          search: 'riservata parola chiave virgolette keyword quotes',
        },
      },
    },

    'what-a-contract-sees': {
      title: 'Cosa vede un contratto',
      search: 'tipo tipi numero numeri intero interi genere convertire conversione type number integer',
      rows: {
        unsigned: {
          says: 'ℕ, i numeri da 0 in su. Attenzione: `3 - 5` fa 0.',
          search: 'intero interi senza segno naturale naturali meno negativo unsigned natural',
        },
        signed: {
          says: 'ℤ, con i propri segni: `x <ℤ pos 100`, `x +ℤ pos 1`.',
          search: 'intero interi int con segno negativo meno signed',
        },
        bool: {
          says: 'Bool, che è un valore. Scrivi `result ≡ true`.',
          search: 'booleano vero falso boolean true false',
        },
        list: {
          says: 'Una lista. Per un `&`, aggiungi `.now`.',
          search: 'array vettore slice lista liste elemento elementi vec',
        },
        string: {
          says: 'Una lista dei suoi byte. Per un `&`, aggiungi `.now`.',
          search: 'stringa stringhe testo caratteri string',
        },
        pair: { says: 'Una coppia, con `.0` e `.1`.', search: 'tupla tuple coppia pair' },
        box: { says: 'Solo il T.', search: 'puntatore heap pointer' },
      },
    },

    'saying-it-in-logic': {
      title: 'Dirlo in logica',
      search: 'logica formula formule proposizione matematica logic math',
      rows: {
        equal: { says: 'Sono uguali.', search: 'stesso uguale uguaglianza equal' },
        notEqual: { says: 'Sono diversi.', search: 'diverso disuguale disuguaglianza not equal' },
        less: {
          says: 'Minore di. Al massimo. Per “almeno”, giralo: `b ≤ a`.',
          search: 'minore maggiore più piccolo grande almeno confronto confronta tra numero numeri compare',
        },
        and: { says: 'A e B.', search: 'e entrambi congiunzione and' },
        or: { says: 'A o B.', search: 'o oppure disgiunzione or' },
        implies: { says: 'Se A, allora B.', search: 'se implica implicazione quando if implies' },
        not: { says: 'A è falso.', search: 'non negazione not' },
        forAll: {
          says: 'P è vero per ogni numero i.',
          search: 'per ogni ciascuno tutti qualunque elemento elementi quantificatore forall',
        },
        exists: {
          says: 'Esiste un numero i per cui P è vero.',
          search: 'esiste esistono qualche elemento elementi quantificatore exists',
        },
        trueAndFalse: { says: 'Sempre vero. Mai vero.' },
      },
    },

    'antt-the-language-of-specs': {
      title: 'AnTT, linguaggio di specifiche',
      search: 'specifica specifiche sintassi linguaggio spec syntax',
      rows: {
        call: { says: 'Chiama f con x e y, senza virgole.', search: 'applica argomento argomenti funzione apply call' },
        brackets: { says: 'Gli ingressi più lunghi vanno tra parentesi.' },
        spaces: { says: 'Gli spazi contano. `a+b` è un solo nome.' },
        lambda: { says: 'Una piccola funzione senza nome.', search: 'lambda anonima closure' },
        cond: { says: 'a se il test è vero, altrimenti b.', search: 'se altrimenti condizione if else' },
        compare: {
          says: 'Minore di, al massimo e uguale, come Bool.',
          search: 'confronta confronto minore numero numeri compare',
        },
        cons: { says: 'Una lista che inizia con x.', search: 'cons testa primo coda head tail' },
        append: {
          says: 'Unisce due liste. Attento agli spazi in `[ x ]`.',
          search: 'concatena concat aggiungi unisci fine append push',
        },
        elim: { says: 'Esamina ogni caso, come `match`.', search: 'casi pattern se match' },
        abbrev: {
          says: 'Apre una definizione che i contratti usano e le dimostrazioni ispezionano.',
          search: 'definisci definizione funzione define',
        },
        importInSpecs: { says: 'Import. In un file `.antt`, persino ℕ ne richiede uno.', search: 'import importa' },
        importInCode: { says: 'Import in un file `.rt`.', search: 'import importa' },
        importNumbers: {
          says: 'Numeri e relativi segni. `◌` indica dove va un ingresso.',
          search: 'import importa più plus',
        },
        importLength: {
          says: 'Non da `std.List`, perché quella non entra in un contratto.',
          search: 'import importa len lunghezza dimensione',
        },
      },
    },

    'rattle-asks-for-a-proof-here': {
      title: 'Qui Rattle chiede dimostrazioni',
      searchFirst: 'dimostra dimostrazione dimostrazioni dimostrare prove proof',
      search:
        'overflow panic crash intero interi numero numeri automatico obbligo obblighi obiettivo obiettivi goal obligation',
      rows: {
        arithmetic: {
          says: 'Il risultato entra nel tipo, senza overflow. Lo stesso vale per `-a`.',
          search: 'overflow underflow troppo grande somma più meno sottrai moltiplica aritmetica add plus minus',
        },
        division: {
          says: 'b non è zero, e il risultato di `a / b` entra nel tipo.',
          search: 'dividi divisione divisore resto modulo zero divide',
        },
        shift: { says: 'n è almeno 0, e minore del numero di bit di a.', search: 'shift scorrimento bit' },
        index: {
          says: 'i è dentro la lista.',
          search: 'indice indicizzazione fuori limiti array slice vec elemento accesso index bounds',
        },
        range: {
          says: 'L’intero intervallo è dentro. Nel testo, non taglia a metà un carattere.',
          search: 'slice sottostringa intervallo fuori limiti parte range bounds',
        },
        cast: { says: 'n entra nel nuovo tipo.', search: 'cast converti conversione' },
        floats: {
          says: 'Se sono `f64` o `f32`: il risultato non è NaN, cioè “non è un numero”.',
          search: 'float virgola mobile decimale decimali',
        },
      },
      notes: {
        mayNotFit:
          'Potrebbe non entrarci? Chiedilo al chiamante con `requires`, controlla con `a.checked_add(b)`, riparti da 0 con `a.wrapping_add(b)` o scegli un tipo più grande. Con `#![dialect(Rust)]` qui non c’è dimostrazione: una somma troppo grande o un indice errato ferma il programma.',
      },
    },

    tactics: {
      title: 'Tattiche',
      searchFirst: 'dimostra dimostrazione dimostrazioni dimostrare prove proof',
      search: 'tattica risolutore automatico auto obiettivo obiettivi lemma tactic solver goal',
      rows: {
        refl: { says: 'I due lati coincidono una volta sviluppati.', search: 'riflessività reflexivity' },
        omega: {
          says: 'Somme, sottrazioni e confronti. Provala per prima.',
          search: 'dimostra dimostrazione aritmetica lineare numero numeri disuguaglianza arithmetic',
        },
        grind: { says: 'Aritmetica mista a equazioni e casi. Provala dopo.' },
        grindQf: {
          says: 'Codice con rami. È più veloce di `grind`, ma passa gli ingressi ai lemmi: `grind_qf (lemma x)`.',
        },
        rewrite: {
          says: 'Sostituisce un lato di un’equazione con l’altro.',
          search: 'riscrivi sostituisci rewrite replace',
        },
        simp: { says: 'Sostituisce con a e b, finché non cambia più nulla.', search: 'semplifica riscrivi simplify' },
        omegaWithFacts: { says: 'La stessa `omega`, con a e b come fatti aggiuntivi.' },
        hole: {
          says: 'Un buco. La compilazione stampa ciò che manca lì.',
          search: 'buco buchi mancante bloccato hole holes stuck',
        },
      },
    },

    'a-loop-and-its-invariant': {
      title: 'Un ciclo e il suo invariante',
      search:
        'ciclo cicli loop loops invariante invarianti for while ripeti iterazione iteratore dimostrazione dimostra misura termina terminazione fine contatore conta',
      captions: { specs: 'specs/Lib.antt, dopo i suoi import', measure: 'Un ciclo while che deve terminare' },
      notes: {
        inWords:
          'A parole: il conteggio fin qui, più il conteggio nel resto della lista, è il conteggio totale, e `count` non supera mai la lunghezza della lista.',
        names:
          'Metti il nome del tuo crate al posto di `spikes`. Un ciclo `for` prende il nome dalla sua variabile, quindi `x` dà `loop-x`, e `x-iterator` è ciò che resta della lista.',
        measure:
          'Va nello stesso `record { … }`, dopo l’invariante del ciclo. È un numero che diminuisce. Il ciclo prende il nome dalla prima variabile nella condizione. In questa riga, un `&` è solo `now.items`, non `now.items.now`.',
      },
    },

    'a-type-with-a-rule': {
      title: 'Un tipo con una regola',
      search: 'struct classe oggetto enum dato campo campi invariante invarianti modello tipi propri type',
      notes: {
        rule: 'Chi crea o modifica un `Even` dimostra la regola. Tutti gli altri possono usarla. Il modello dice che i contratti vedono solo un numero.',
      },
    },

    'files-of-a-project': {
      title: 'I file di un progetto',
      searchFirst: 'dove mettere metto',
      search:
        'file cartella cartelle progetto progetti installa installazione configurazione setup inizia iniziare crea nuovo configura scarica versione dipendenza dipendenze libreria crate bazel struttura',
      rows: {
        main: { says: 'Il programma, con i suoi contratti. Una libreria ha `src/lib.rt`.' },
        specs: { says: 'Le definizioni usate dai contratti.' },
        proofs: { says: 'Le dimostrazioni.' },
        invariants: { says: 'Ciò che resta vero in ogni ciclo.' },
        build: { says: 'Il nome del crate e ciò di cui ha bisogno. Una libreria usa `rattle_library`.' },
        module: { says: 'Dove trovare Rattle. Uno per l’intero progetto, nella cartella principale.' },
        bazelVersion: { says: 'La versione giusta di Bazel. Copiala dalla cartella di Rattle.' },
      },
    },

    commands: {
      title: 'Comandi',
      search:
        'comando esegui eseguire compila compilare compilatore test testa controllo controllare terminale shell cargo verifica bazel build run',
      rows: {
        dev: { says: 'Mentre lavori. Mostra gli obiettivi ancora aperti.' },
        devOnly: { says: 'Solo le funzioni il cui nome inizia con PREFIX.' },
        devTests: { says: 'Un rapido controllo sulle tue funzioni `#[test]`. Non è la verifica reale.' },
        build: { says: 'La verifica reale. I comandi `.dev` non contano.' },
        run: { says: 'La verifica reale, e poi esegue il programma.' },
        test: { says: 'Esegue le tue funzioni `#[test]`. TEST è il nome di una regola `rattle_test` in BUILD.bazel.' },
        unproved: {
          says: 'Salta tutte le dimostrazioni, quindi nessuna garanzia. Richiede altre opzioni, nel README di Rattle.',
        },
      },
    },

    'when-it-doesnt-work': {
      title: 'Quando non funziona',
      search:
        'errore errori messaggio messaggi fallisce fallito fallire sistema sistemare problema problemi rotto sbagliato aiuto bloccato debug bug avviso warning build fail',
      rows: {
        staysOpen: {
          says: 'L’obiettivo sembra facile ma resta aperto: scrivi `abbrev pub f`, così le dimostrazioni possono guardare dentro.',
        },
        notAField: { says: 'Il ciclo ha un altro nome. Gli obiettivi stampati lo mostrano.' },
        mixedNumbers: { says: 'Numeri con e senza segno mescolati. Usa `<ℤ`, `+ℤ` e `pos 5`.' },
        boolAsType: { says: 'Scrivi `b ≡ true` e non solo `b`.' },
        lost: { says: 'Aggiungi `#[derive(Drop)]` al tipo, oppure `T: Drop`.' },
        unconfined: {
          says: 'Stai stampando qualcosa. Aggiungi il marcatore e tieni le promesse in un’altra funzione.',
        },
        omegaFails: {
          says: 'Manca un fatto, o serve più dell’aritmetica. Leggi i valori che stampa, oppure prova `grind`.',
        },
      },
      notes: {
        nameNotFound:
          'Un nome non viene trovato? Quasi sempre manca l’import. Un obiettivo su una lista resta aperto dopo un push? Scrivi queste righe al posto di quella con `default_tactic`:',
      },
    },

    'before-you-call-it-done': {
      title: 'Prima di considerarlo finito',
      search: 'checklist controllo controlla finito pronto revisione fatto debole buono qualità completo done',
      checklist: [
        'Ogni tipo di risultato ha una promessa.',
        'Tutto ciò che cambia è descritto, e anche ciò che resta uguale.',
        'Nessun `requires` è impossibile.',
        'Ha `#[total]`, se deve terminare.',
        'Se rompi il codice apposta, la compilazione fallisce.',
        '`bazel build` termina con codice di uscita 0.',
      ],
    },

    'signs-to-copy': {
      title: 'Simboli da copiare',
      search:
        'segno simbolo simboli carattere caratteri unicode scrivi scrivere tastiera speciale copia incolla freccia greco sign symbol',
      signs: {
        equals: 'uguale',
        notEqual: 'diverso',
        atMost: 'al massimo',
        arrow: 'se, verso',
        and: 'e',
        or: 'o',
        not: 'non',
        lambda: 'lambda',
        cons: 'in testa',
        mapsTo: 'dà',
        always: 'sempre',
        never: 'mai',
        nat: 'nat',
        int: 'int',
        input: 'ingresso',
        instance: 'istanza',
        name: 'nome',
        level: 'livello',
        chain: 'catena',
      },
    },
  },

  end: {
    unofficial:
      'Questo sito non è ufficiale. Anthropic non lo ha creato né verificato. Rattle è nuovissimo e la sintassi dei suoi contratti cambia ancora.',
    license: (repository, license) =>
      `I brani di codice più lunghi provengono dal <a href="${repository}">repository ufficiale</a>. Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    startPage: 'Vai alla pagina iniziale',
  },

  paper: {
    intro: 'Tutto ciò che consulti di continuo, in un solo posto.',
    moreFiles: 'Altri file di un progetto',
    howToCopy: 'Per copiare il codice, usa i pulsanti Copia sulla pagina web.',
    unofficial: 'Non ufficiale: Anthropic non ha creato né verificato questo foglio.',
    madeOn: (date) => `Creato il ${date}. Rattle è nuovissimo e la sintassi dei suoi contratti cambia ancora.`,
  },

  script: {
    found: (n) =>
      plural('it', n, {
        one: '1 parte',
        many: `${n} parti, le migliori prima`,
        other: `${n} parti, le migliori prima`,
      }),
    foundAloud: (n) =>
      plural('it', n, { one: 'Trovato in 1 parte.', many: `Trovato in ${n} parti.`, other: `Trovato in ${n} parti.` }),
    closestAloud: (n) =>
      plural('it', n, {
        one: 'Nulla qui contiene tutte queste parole. Questo è il risultato più vicino: 1 parte.',
        many: `Nulla qui contiene tutte queste parole. Questo è il risultato più vicino: ${n} parti.`,
        other: `Nulla qui contiene tutte queste parole. Questo è il risultato più vicino: ${n} parti.`,
      }),
    nothing: (asked) =>
      `Nulla qui su “${asked}”. Prova una sola parola, come ciclo, oppure scegli una parte dalla lista.`,
    copied: 'Copiato',
    selectIt: 'Selezionalo per copiarlo',
    copiedSign: (sign) => `Copiato ${sign}`,
    cannotCopy: 'Questo browser non permette alla pagina di copiare. Seleziona invece il testo.',
  },

  search: {
    small:
      'il lo la i gli le un uno una di a da in con su per tra fra del dello della dei degli delle al allo alla ai agli alle dal dallo dalla dai dagli dalle nel nello nella nei negli nelle sul sullo sulla sui sugli sulle è sono sei siamo siete era ero essere stato io tu lui lei noi voi loro mi ti ci vi si mio tuo suo nostro vostro come cosa che chi quale quali perché quando dove posso puoi può possiamo potete possono devo devi deve voglio vuoi vuole questo questa questi queste quello quella quelli quelle favore',
    soft: '? se o e oppure ma anche solo usando usare uso usa fare faccio fai fa scrivere scrivo scrivi scrive dire dico dici dice mostrare mostra mettere metto metti mette avere ho hai ha abbiamo hanno serve servono bisogno qualcosa niente nulla sapere imparare significa significato funziona funzionano esempio rattle modo',
    optional: 'non',
    failing: {
      lists: [
        [
          'non',
          'non mi',
          'non si',
          'non ti',
          'non ci',
          'non riesce a',
          'non riesco a',
          'non vuole',
          'non può',
          'non posso',
          'non sta',
          'senza',
          'mai',
          'impossibile',
        ],
        [
          'funziona',
          'funzionano',
          'funzionare',
          'va',
          'compila',
          'compilano',
          'compilare',
          'passa',
          'passano',
          'gira',
          'parte',
          'riesce',
          'builda',
          'build',
        ],
      ],
      means: 'fallisce',
    },
    endings: 'azioni azione menti mento are ere ire ando endo ato ito uto iamo ate ite ano ono o a i e',
    stem: 4,
  },
};
