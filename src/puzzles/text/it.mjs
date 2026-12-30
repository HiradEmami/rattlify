import { plural } from '../../shared/plural.mjs';

export default {
  language: 'Lingua',

  title: 'Batti in astuzia l’aiutante pigro',
  description:
    'Otto rompicapi tranquilli sulle promesse. L’aiutante pigro mantiene ogni promessa che gli chiedi, con il minimo lavoro possibile. Riesci a chiedergli quelle giuste?',

  heading: 'Batti in astuzia l’aiutante pigro',
  how: 'Otto rompicapi tranquilli. L’aiutante mantiene ogni promessa, con il minimo sforzo possibile. Fagli fare bene il suo compito!',
  noScript: 'Questi rompicapi richiedono JavaScript, che al momento è disattivato nel tuo browser.',

  puzzles: 'Rompicapi',
  answer: 'La risposta dell’aiutante',

  end: {
    text: 'Quando un’IA scrive il codice e un computer verifica la dimostrazione, alle persone resta un solo compito: chiedere la cosa giusta. È esattamente ciò che hai appena allenato.',
    course: 'Impara Rattle',
    bridge: 'Cinque linguaggi, un ponte',
    again: 'Ricomincia dall’inizio',
  },

  footer: {
    fair: 'L’aiutante conosce qualche trucco in ogni rompicapo. Il tuo browser li prova davvero su tanti piccoli esempi, dal più pigro in poi, e mostra il primo che mantiene tutte le tue promesse.',
    game: 'Gioca a Stampede!',
    start: 'Vai alla pagina iniziale',
  },

  script: {
    puzzle: (n, name) => `Rompicapo ${n}: ${name}`,
    solvedPuzzle: (n, name) => `Rompicapo ${n}: ${name}, risolto`,
    count: (solved, all) => `${solved} di ${all} risolti`,

    wish: (wish) => `<span class="who">Tu chiedi:</span> “${wish}”`,
    question: { usual: 'Quali promesse vuoi?', youPromise: 'Cosa prometti in cambio?', youAreLazy: 'Cosa digiti?' },

    button: { ask: 'Chiedi all’aiutante', type: 'Inserisci', next: 'Prossimo rompicapo', finish: 'Fine' },

    helper: {
      asleep: 'Zzz… Svegliami quando sei pronto.',
      ready: 'Va bene. È tutto?',
      youPromise: 'Sono pronto. Cosa mi prometti?',
      youAreLazy: 'Tocca a te! Quanto sai essere pigro?',
      pickOne: 'Scegline prima una!',
      lazier: 'Wow. Così sei più pigro di me!',
      tooMuchWork: 'Il sito dice di sì. Ma questa la chiami pigrizia?',
      notAccepted: 'Ah, con questa il sito non ti fa entrare.',
      end: 'Mi arrendo. Pensi proprio a tutto!',
    },

    board: {
      empty: 'Qui vedrai cosa ottieni.',
      lastAnswer: 'L’ultima risposta:',
      noPromise: 'Non hai chiesto nessuna promessa, quindi:',
      trick: 'Ogni promessa è mantenuta. Ma guarda:',
      stuck: 'Nessuno può farlo',
      tryAgain: 'Riprova',
      notLazy: 'Non abbastanza pigro',
      solved: 'Risolto! Ora l’aiutante deve farlo per bene.',
      solvedLazily: 'Risolto! Più pigro di così non si può.',
      end: 'Resta un ultimo trucco',
      impossible: 'impossibile',
      refused: 'Questa lista non la accetto',
      wanted: 'Volevi',
    },
    promisedTooMuch: 'Hai promesso troppo. Ora l’aiutante può rifiutare una lista perfettamente valida.',
    onlyNeeded: (promises) =>
      promises.length === 1
        ? `Ti serviva solo “${promises[0]}”.`
        : `Ti servivano solo ${promises.map((promise) => `“${promise}”`).join(' e ')}.`,
    notNeeded: (promise) => `Non ti serviva “${promise}”. Il resto basta già.`,
    seeTrick: 'Vuoi vedere un trucco? Togli una promessa che ti serviva e chiedi di nuovo.',
    seeTrickOfYours: 'Vuoi vedere un trucco? Prometti una cosa in più e chiedi di nuovo.',
    more: (section, lesson) => `Altro nel corso, sezione ${section}: ${lesson}`,

    aloud: { helper: (sentence) => `L’aiutante dice: ${sentence}`, row: (name, value) => `${name}: ${value}.` },

    comma: ', ',
    nothing: 'niente',
    empty: 'vuota',

    rounds: {
      biggest: {
        name: 'Il numero più grande',
        wish: 'La mia lista contiene numeri fino a 1.000. Qual è il più grande?',
        about: 'La risposta:',
        brought: 'La tua lista',
        got: 'La risposta',
        promises: {
          atLeast: 'È grande almeno quanto ogni numero nella lista.',
          inList: 'È uno dei numeri nella lista.',
          bigger: 'È più grande di ogni numero nella lista.',
        },
        ways: {
          zero: 'Zero. Io dico sempre zero.',
          million: 'Un milione! Quello batte tutto ciò che c’è nella tua lista.',
          first: 'Leggo solo il primo numero. È nella lista!',
          honest: 'Va bene. Guardo tutta la lista.',
        },
        impossible: { bigger: 'Più grande di tutti, e anche uno di loro? Nessuno può farlo.' },
        learnt:
          'Una promessa impedisce alla risposta di essere troppo piccola. L’altra le impedisce di essere inventata. Ti servono entrambe le metà.',
        short: 'Chiedi entrambe le metà: non troppo piccolo e non inventato.',
        word: 'In Rattle, una promessa sulla risposta si chiama <code>ensures</code>.',
      },

      order: {
        name: 'Metti in ordine',
        wish: 'Metti in ordine la mia lista, dal più piccolo al più grande. Contiene numeri interi da 0 a 1.000.',
        about: 'La nuova lista:',
        brought: 'La tua lista',
        got: 'Nuova lista',
        promises: {
          inOrder: 'Va dal più piccolo al più grande.',
          asLong: 'È lunga quanto la vecchia lista.',
          hasAll: 'Contiene ogni numero che era nella vecchia lista.',
          sameNumbers: 'Contiene gli stessi numeri della vecchia lista, e ciascuno lo stesso numero di volte.',
        },
        ways: {
          untouched: 'Ecco di nuovo la tua lista. Non l’ho nemmeno toccata.',
          nothing: 'Una lista vuota. Niente dentro è fuori posto!',
          zeros: 'Solo zeri. Lunga quanto la tua, e in ordine perfetto.',
          upToThousand: 'Ecco tutti i numeri fino a mille. I tuoi sono lì in mezzo da qualche parte.',
          repeatLast: 'Qualcosa c’era due volte. Non ricordo cosa, quindi ho ripetuto l’ultimo.',
          honest: 'Va bene. La ordino sul serio.',
        },
        learnt:
          '“In ordine” non dice niente su cosa c’è nella lista. “Gli stessi numeri, ciascuno lo stesso numero di volte” è la metà che di solito si dimentica.',
        short: 'Di’ cosa deve esserci dentro, non solo che aspetto ha.',
        word: 'Questa è una trappola famosa, e il corso ci dedica un’intera lezione.',
      },

      guest: {
        name: 'La lista degli invitati',
        wish: 'Trova un nome nella lista degli invitati. Dimmi il suo numero, oppure di’ “assente”.',
        about: 'La risposta:',
        brought: 'Cerchi',
        got: 'La risposta',
        names: { ana: 'Anna', ben: 'Bruno', cleo: 'Cleo', dora: 'Dora' },
        search: (name, names) => `${name}, nella lista ${names}`,
        searchNobody: (name) => `${name}, nella lista senza nessuno`,
        place: (n) => `numero ${n}`,
        notThere: '“assente”',
        promises: {
          hit: 'Se è un numero, il nome ha quel numero nella lista.',
          miss: 'Se è “assente”, il nome non è nella lista.',
          alwaysNumber: 'È sempre un numero, mai “assente”.',
        },
        ways: {
          notThere: 'Assente. Non ho nemmeno guardato.',
          numberOne: 'Numero 1. Tutti sono il numero 1!',
          honest: 'Va bene. Leggo la lista dall’inizio alla fine.',
        },
        impossible: {
          alwaysNumber: 'E se il nome non è nella lista? Allora nessun numero è giusto, e non mi lasci dire “assente”.',
        },
        learnt:
          'Qui ci sono due tipi di risposta, un numero e “assente”. Ogni tipo ha bisogno di una propria promessa.',
        short: 'Ogni tipo di risposta ha bisogno di una propria promessa.',
        word: 'Un esempio ufficiale di Rattle ha proprio queste due promesse. Si chiamano <code>hit</code>, per trovato, e <code>miss</code>, per non trovato.',
      },

      password: {
        name: 'Tocca a te fare il pigro',
        wish: 'Un sito web vuole una password da te. Fai solo il minimo indispensabile!',
        given: 'La password deve avere:',
        promises: {
          long: 'almeno 8 caratteri',
          capital: 'una lettera maiuscola',
          number: 'un numero',
          sign: 'un simbolo, come ! o ?',
        },
        picks: {
          short: { password: 'Aa1!', says: 'Pigra, ma troppo corta.' },
          hard: {
            password: 'mK4!pS8?zL3',
            says: 'Ha tutte e quattro le cose. Ma chi se la ricorda? Decisamente troppo lavoro per un aiutante pigro.',
          },
          common: {
            password: 'Password1!',
            says: 'Ha tutte e quattro le cose, ed è una delle prime che proverebbe un ladro.',
          },
          goats: {
            password: 'sette capre viola giocano a scacchi',
            says: 'Questa è davvero difficile da indovinare! Però non ha maiuscole, né numeri, né simboli.',
          },
        },
        learnt:
          'Queste regole sono troppo deboli e troppo rigide allo stesso tempo. Lasciano entrare “Password1!” e tengono fuori le capre che giocano a scacchi, molto più difficili da indovinare.',
        short: 'Una regola sbagliata resta sbagliata anche quando viene rispettata.',
        word: 'Una dimostrazione mostra solo che una promessa è stata mantenuta. Che sia la promessa giusta dipende da te.',
      },

      bill: {
        name: 'Dividi il conto',
        wish: 'Dividi un conto tra amici nel modo più equo possibile. Euro interi, senza centesimi.',
        about: 'Cosa paga ciascun amico, in euro interi:',
        brought: 'Il conto',
        got: 'Pagano',
        sum: (dollars, friends) =>
          plural('it', friends, {
            one: `${dollars} € per ${friends} amico`,
            many: `${dollars} € per ${friends} amici`,
            other: `${dollars} € per ${friends} amici`,
          }),
        dollars: (n) => `${n} €`,
        promises: {
          sum: 'Tutti insieme fanno esattamente il conto.',
          equal: 'Tutti pagano esattamente lo stesso.',
          near: 'Il massimo e il minimo differiscono al massimo di 1 €.',
          notNegative: 'Nessuno paga meno di 0 €.',
        },
        ways: {
          nobody: 'Nessuno paga niente. Molto equo!',
          firstFriend: 'Il primo amico paga per tutti. Fatto.',
          honest: 'Va bene. Lo divido come si deve.',
        },
        impossible: { equal: 'Tre amici, 10 €, tutti uguale e senza centesimi? Nessuno può farlo.' },
        learnt:
          'Una promessa può anche essere troppo rigida. “Esattamente lo stesso” suona più equo, ma così tre amici non riescono mai a fare 10 € in euro interi.',
        short: 'Non chiedere ciò che nessuno può fare.',
        word: 'Ti servivano due promesse contemporaneamente. In Rattle puoi unirle con <code>×</code>, che significa “e”.',
      },

      empty: {
        name: 'La tua parte dell’accordo',
        wish: 'E ora il numero più grande di qualsiasi lista, anche di una vuota.',
        given:
          'Stavolta le promesse dell’aiutante sono fisse: la risposta è uno dei numeri nella lista, ed è grande almeno quanto tutti gli altri.',
        about: 'La tua lista:',
        brought: 'La tua lista',
        got: 'La risposta',
        promises: {
          single: 'Contiene al massimo un numero.',
          some: 'Contiene almeno un numero.',
          sorted: 'È in ordine, dal più piccolo al più grande.',
        },
        ways: {
          onlyOne: 'Un solo numero dentro? Allora il più grande è quello.',
          readLast: 'Già in ordine? Allora leggo solo l’ultimo.',
          honest: 'Va bene. Portami qualsiasi lista che contenga qualcosa.',
        },
        impossible: {
          single: 'Anche una lista vuota ha al massimo un numero. E continua a non avere il più grande!',
          sorted: 'Anche una lista vuota è in ordine. E continua a non avere un numero più grande!',
          otherwise: 'Qual è il numero più grande in una lista vuota? Non esiste! Prima devi promettermi qualcosa tu.',
        },
        learnt:
          'A volte l’aiutante può mantenere la sua promessa solo se prometti qualcosa anche tu. Ma prometti solo ciò che gli serve, altrimenti può rifiutare una lista perfettamente valida.',
        short: 'A volte devi promettere qualcosa anche tu.',
        word: 'In Rattle, la promessa di chi chiama si chiama <code>requires</code>.',
      },

      photos: {
        name: 'Sposta le mie foto',
        wish: 'Sposta le mie foto dal telefono al portatile.',
        about: 'Dopo:',
        brought: 'Prima',
        got: 'Dopo',
        names: { beach: 'spiaggia', cat: 'gatto', birthday: 'compleanno', snow: 'neve', foot: 'il mio piede' },
        places: (phone, laptop) => `Telefono: ${phone}. Portatile: ${laptop}.`,
        promises: {
          arrived: 'il portatile ha tutte le foto che erano sul telefono.',
          stays: 'il telefono ha ancora tutte le sue foto.',
          gone: 'non ci sono più foto sul telefono.',
          kept: 'il portatile ha ancora tutte le foto che aveva prima.',
          nothingNew: 'nessuno ha aggiunto una nuova foto.',
        },
        ways: {
          nothing: 'Non ho fatto niente. È tutto dov’era.',
          deleted: 'Le ho cancellate tutte. Il tuo telefono è bello vuoto!',
          copied: 'Le ho copiate. Sono ancora anche sul tuo telefono.',
          replaced: 'Un clic, e le tue foto hanno sostituito tutto sul portatile.',
          extraPhoto: 'Tutte spostate! Ops, ho anche scattato una foto al mio piede.',
          honest: 'Va bene. Le trasferisco una per una.',
        },
        impossible: { stays: 'Tutte le foto ancora sul telefono e nessuna foto sul telefono? Nessuno può farlo.' },
        learnt:
          'Quando qualcosa cambia, di’ come appare dopo e anche cosa deve restare com’era. Nessuno pensa alle foto del compleanno finché non spariscono.',
        short: 'Di’ cosa deve restare com’era.',
        word: 'In Rattle, questi due momenti si chiamano <code>old</code> e <code>new</code>.',
      },

      twice: {
        name: 'Il doppio',
        wish: 'Ti do un numero intero. Dammi il doppio.',
        about: 'La risposta:',
        brought: 'Il tuo numero',
        got: 'La risposta',
        promises: {
          two: 'Per 2, è 4.',
          even: 'Per ogni numero, è pari.',
          ten: 'Per 10, è 20.',
          every: 'Per ogni numero, è quel numero più sé stesso.',
          hundred: 'Per 100, è 200.',
        },
        ways: {
          zero: 'Zero. Io dico sempre zero.',
          always: ([number]) => `Io dico sempre ${2 * number}. Per ${number} è giusto!`,
          byHeart: (numbers) =>
            `Ho imparato le risposte a memoria: ${numbers.map((n) => `${n} fa ${2 * n}`).join(', ')}. Tutto il resto fa 0.`,
          honest: 'Ogni numero? Quello non posso impararlo a memoria. Va bene, faccio la somma.',
        },
        learnt:
          'Qualunque quantità di numeri tu provi, l’aiutante impara quelle risposte a memoria. Contro la promessa giusta per ogni numero, quel trucco non funziona più.',
        short: 'Dillo per ogni numero, non solo per alcuni.',
        word: 'Provare alcuni numeri si chiama testare. Una dimostrazione li copre tutti, ed è questo che chiede Rattle.',
      },
    },

    end: {
      title: 'Hai battuto in astuzia l’aiutante pigro',
      trick:
        'Potrei semplicemente non rispondere mai. In Rattle, il marcatore <code>#[total]</code> ferma anche questo.',
    },
  },
};
