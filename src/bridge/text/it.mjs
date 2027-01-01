import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Cinque linguaggi, un ponte',
  description: 'Manda cinque linguaggi di programmazione su un ponte a cui manca un’asse e guarda cosa fa ciascuno.',
  language: 'Lingua',
  chooseLanguage: 'Scegli un linguaggio',

  bridge: {
    title: 'Cinque linguaggi di programmazione salgono su un ponte',
    intro:
      'Il ponte è una lista di cinque cose, una su ogni asse. Scegli un’asse, oppure scorri lungo di esse, e guarda. L’asse 6 non esiste.',
    shortIntro: 'Il ponte è una lista di cinque cose. L’asse 6 non esiste.',
    rattle:
      'Il nuovo arrivato è Rattle. Lì devi dimostrare che il codice fa ciò che promette, altrimenti non diventa mai un programma.',
    sendEveryone: 'Manda tutti sull’asse',
    hint: 'Scorri lungo le assi, oppure trascina il dito sull’immagine.',
    realLife:
      'Questo succede nella vita reale. Nel 2014 un bug chiamato <a href="heartbleed">Heartbleed</a> fece esattamente ciò che fa C qui: lesse oltre la fine dei propri dati. Permise agli aggressori di estrarre password e chiavi segrete dai server web senza lasciare traccia.',

    plank: (n) => `Asse ${n}`,
    missingPlank: 'Asse 6, mancante',

    found: (n) => `L’asse ${n} c’è. Nessun problema.`,
    foundWithProof: (n) => `Dimostrato che l’asse ${n} esiste, poi attraversato. Stessa risposta, partenza più tarda.`,

    missing: {
      ts: 'Cammina tranquillo nel vuoto. Nessun errore. Dice solo “qui non c’è nulla”, e ciò che lo usa dopo sbaglia in silenzio.',
      py: 'Cade, e una rete lo prende al volo. Lo scopri mentre il programma è in esecuzione.',
      rs: 'Inchioda sui freni e si ferma. Lo scopri mentre il programma è in esecuzione.',
      c: 'Entra da sonnambulo nella casa accanto e prende ciò che trova. Nessun errore.',
      ra: '“Esiste un’asse 6? Dimostralo,” dice il cancello. Nessuno può farlo, quindi il programma non nasce mai.',
    },
    wontBuild: 'Non compila',

    prove: 'Dimostra',
    proved: 'Dimostrato',

    spoken: (name, result, sentence) => `${name}: ${result}. ${sentence}`,
    allFound: (n, value) => `Asse ${n}: tutti e cinque tornano con ${value}.`,
    allMissing: 'Asse 6: TypeScript, undefined; Python, IndexError; Rust, panicked; C, 1234; Rattle, Non compila.',

    soundOn: 'Attiva audio',
    soundOff: 'Disattiva audio',
  },

  counter: {
    title: 'Il contatore del pedaggio ha finito i numeri',
    small:
      'Un contatore piccolo si ferma a 255. C, Rust e Rattle ne usano uno qui, ed è pieno. Python e TypeScript per impostazione predefinita contano molto più in alto. Ora arriva un altro passante.',
    big: 'Ora tutti ricevono un grande contatore, impostato a 9.007.199.254.740.992. Da questo numero in poi, i numeri normali di TypeScript non riescono più a salire di uno.',

    add: 'Fanne entrare uno',
    again: 'Mostra di nuovo',
    tryBig: 'Un numero enorme',
    trySmall: 'Torna a 255',

    waiting: 'In attesa al cancello.',
    prove: 'Dimostralo',
    testVersion: 'Test',
    finishedVersion: 'Finale',

    withSmall: {
      ts: { result: 'continua a contare', why: 'I suoi numeri ordinari vanno molto oltre 255.' },
      py: { result: 'continua a contare', why: 'I suoi numeri interi non finiscono mai lo spazio.' },
      rs: { result: 'dipende', why: 'La versione di test si ferma con un errore. La versione finale torna a zero.' },
      c: { result: 'torna a zero', why: 'Il contatore ricomincia da capo e nessuno viene avvisato.' },
      ra: { result: 'non compila', why: 'Non c’è spazio per uno in più, quindi il programma non nasce mai.' },
    },
    withBig: {
      ts: { result: 'non si è mosso', why: 'Questo numero e il successivo gli sembrano uguali. Nessun errore.' },
      py: { result: 'corretto', why: 'I suoi numeri crescono quanto serve.' },
      rs: { result: 'corretto', why: 'Con un contatore più grande.' },
      c: { result: 'corretto', why: 'Con un contatore più grande.' },
      ra: { result: 'corretto', why: 'Con un contatore più grande, dopo aver dimostrato che la somma ci sta.' },
    },
    named: (name, result) => `${name}: ${result}`,
    spoken: (name, result) => `${name}: ${result}.`,
  },

  judge: {
    title: 'Nulla va in crash, e la risposta è sbagliata',
    wrong:
      'Il compito è incoronare il numero più grande. Qui x è 3 e y è 7, ma il codice dice: se x è minore di y, rispondi x. Ops. Qualcuno ha scambiato le due risposte. Trascina la corona sull’altro cactus per correggerlo.',
    right:
      'Il compito è incoronare il numero più grande. Qui x è 3 e y è 7, e ora il codice dice: se x è minore di y, rispondi y. La corona è sul 7. Trascinala indietro per rivedere l’errore.',
    withMistake: 'Con l’errore',
    corrected: 'Corretto',
    drawing: 'Due cactus, uno piccolo con il numero 3 e uno alto con il numero 7, e una corona d’oro.',

    no: 'No',
    sign: (name, answer) => `${name} mostra: ${answer}`,
    wrongVerdict:
      'Quattro giudici incoronano quello piccolo. Il programma è andato in esecuzione, nulla è andato in crash e nessuno ha ricevuto avvisi. Solo Rattle rifiuta. Qualcuno aveva scritto una promessa, “la risposta è il numero maggiore”, e il codice la rompe.',
    rightVerdict:
      'Rimetti a posto le due risposte e tutti e cinque concordano su 7. Rattle ricontrolla il codice rispetto alla promessa, e stavolta il programma viene creato.',
  },

  stars: {
    title: 'Una di queste 65.536 stelle è un bug',
    intro:
      'Ogni stella è una coppia di numeri che potresti dare a quel piccolo pezzo di codice, da 0 e 0 fino a 255 e 255. Stavolta è giusto per ogni coppia tranne una. Un test controlla una stella. Strofina il cielo per testare le stelle che tocchi e prova a trovarla.',
    oneTest: 'Esegui 1 test',
    hundredTests: 'Esegui 100 test',
    prove: 'Dimostralo',
    again: 'Nascondi un bug',
    drawing: 'Un cielo notturno con 65.536 stelle. Ogni stella rappresenta una possibile coppia di ingressi.',

    noTests: 'Nessun test ancora eseguito.',
    newBug: 'Si nasconde un nuovo bug. Nessun test ancora eseguito.',
    share: (part, digits) =>
      part.toLocaleString('it', { style: 'percent', minimumFractionDigits: digits, maximumFractionDigits: digits }),
    oneTested: (x, y, answer, tests, share) =>
      `Il maggiore tra ${x} e ${y}? Ha detto ${answer}. Corretto. Hai controllato ${tests.toLocaleString('it')} su 65.536, cioè ${share}.`,
    hundredTested: (tests, share) =>
      `100 test casuali, tutti corretti. Hai controllato ${tests.toLocaleString('it')} su 65.536, cioè ${share}. Il bug è ancora là fuori.`,
    rubbed: (tests, share) =>
      plural('it', tests, {
        one: `1 test, corretto. È il ${share} del cielo. Il bug è ancora là fuori.`,
        many: `${tests.toLocaleString('it')} test, tutti corretti. È il ${share} del cielo. Il bug è ancora là fuori.`,
        other: `${tests.toLocaleString('it')} test, tutti corretti. È il ${share} del cielo. Il bug è ancora là fuori.`,
      }),
    found: (tests) =>
      plural('it', tests, {
        one: 'Trovato per fortuna dopo 1 test!',
        many: `Trovato per fortuna dopo ${tests.toLocaleString('it')} test!`,
        other: `Trovato per fortuna dopo ${tests.toLocaleString('it')} test!`,
      }),
    unlikely: 'Le probabilità erano decisamente contro di te.',
    bug: (x, y, wrong) => `Il maggiore tra ${x} e ${y}?<br>Ha detto ${wrong}. Sbagliato!`,
    proving: 'Dimostrazione in corso: tutte le stelle insieme.',
    proofFails:
      'La dimostrazione fallisce, quindi il programma non nasce mai. Un computer potrebbe anche provare tutte e 65.536 le stelle in un lampo, ma con numeri più grandi ce ne sono decisamente troppe. Una dimostrazione le copre tutte. La parte difficile: qualcuno ha dovuto scrivere la promessa e la dimostrazione.',
  },

  when: {
    title: 'Quando lo scopri?',
    intro:
      'Gli stessi tre errori, ordinati secondo il momento in cui qualcuno te ne avvisa. Il numero sbagliato arriva solo mentre il programma è in esecuzione, come la tua scelta dell’asse.',
    mistake: 'L’errore',
    before: 'Prima dell’esecuzione',
    during: 'Durante l’esecuzione',
    never: 'Nessuno ti avvisa',
    spokenBefore: 'Prima dell’esecuzione:',
    spokenDuring: 'Durante l’esecuzione:',
    spokenNever: 'Nessuno ti avvisa:',
    plank: { title: 'L’asse mancante', text: 'Chiedere l’elemento 6 in una lista di cinque.' },
    counter: {
      title: 'Il contatore pieno',
      text: 'Aggiungere 1 a 255. Python e TypeScript continuano semplicemente a 256, quindi lì non è un errore.',
    },
    crown: {
      title: 'La corona sbagliata',
      text: 'Codice che gira alla perfezione e sceglie il numero minore. Rattle lo blocca solo perché qualcuno ha scritto la promessa. Un test avrebbe potuto trovarlo negli altri, ma qui nessuno ne ha scritto uno.',
    },
    testVersion: 'versione di test',
    finishedVersion: 'versione finale',
    noOne: 'Nessuno',
    others:
      'Abbiamo scelto tre errori che di solito sfuggono. TypeScript e Rust ne bloccano comunque molti altri prima dell’esecuzione, come mescolare testo e numeri. E se scrivi il numero sbagliato direttamente nel codice, anche Rust si rifiuta di compilarlo.',
    honest:
      'Abbiamo eseguito personalmente tutti e cinque i linguaggi. Per Rattle, abbiamo compilato il suo compilatore dal codice sorgente di Anthropic e gli abbiamo dato i tre errori. Li ha rifiutati tutti e tre. Rattle è creato da Anthropic.',
  },

  price: {
    title: 'Allora perché non usano tutti Rattle?',
    intro:
      'Perché dimostrare richiede lavoro, e perché Rattle è un esperimento. I suoi autori dicono che ha lacune note, che non lo mantengono e che nessuno dovrebbe usarlo per prodotti reali. Sotto c’è il codice che sceglie il numero maggiore. La versione in Rattle è l’esempio della sua stessa guida, diviso qui nelle sue quattro parti.',
    hours: '4–6 h',
    hoursText:
      'per compilare Rattle dal codice sorgente. Puoi saltare questo passaggio con <a href="compiler">il download di Rattlify per x86-64 Linux</a>.',
    computersText:
      'tipo di computer su cui girano i suoi programmi: un PC a 64 bit con Linux. Niente Windows, niente Mac, niente telefoni. Gli altri girano quasi ovunque.',
    packagesText:
      'raccolte pubbliche di componenti pronti all’uso, che i programmatori chiamano pacchetti. Gli altri quattro ne hanno di enormi.',
    lines: (name, n) =>
      plural('it', n, { one: `${name}, 1 riga`, many: `${name}, ${n} righe`, other: `${name}, ${n} righe` }),
    parts: {
      code: 'Il codice',
      promise: 'La promessa che fa',
      meaning: 'Cosa significa “larger”',
      proof: 'La dimostrazione che la mantiene',
    },
  },

  pick: {
    title: 'Chi dovresti mandare sul ponte?',
    intro:
      'Rattle è l’unico qui che ferma tutti e tre gli errori prima che il programma esista. Il prezzo: qualcuno deve scrivere la promessa e la dimostrazione, e Rattle è ancora solo un esperimento.',
    cards: {
      ts: 'Siti e app web. Si trasforma in JavaScript, che gira su ogni browser, e blocca le sviste mentre scrivi.',
      py: 'Script, dati e IA. La strada più rapida da un’idea a qualcosa che funziona.',
      rs: 'Software veloce che deve restare sicuro, e che persone reali useranno già oggi.',
      c: 'Dispositivi minuscoli, sistemi operativi e l’enorme quantità di codice già scritto in esso.',
      ra: 'Imparare e sperimentare. Se un’IA scrive il codice, una dimostrazione può verificarlo. Non usarlo per prodotti reali.',
    },
  },

  footer: {
    start: 'Vai alla pagina iniziale',
    title: 'Come è stato verificato',
    notes: [
      'Abbiamo eseguito davvero gli errori il 18 dicembre 2026, con Python 3.12, Node 24 (per TypeScript), Rust 1.100 e clang 19 (per C). Il numero sbagliato arrivava dall’esterno mentre ogni programma era in esecuzione. I risultati su questa pagina sono quelli usciti davvero. In C, leggere oltre la fine può fare qualsiasi cosa: qui ha restituito il numero salvato accanto, e un altro giorno potrebbe andare in crash.',
      'Abbiamo eseguito davvero Rattle il 29 dicembre 2026, con un compilatore che abbiamo compilato dal codice sorgente di Anthropic. Abbiamo scritto ciascuno dei tre errori come un piccolo programma in Rattle. Il compilatore li ha rifiutati tutti e tre, e ha compilato ciascuno una volta corretto l’errore. <a href="checked">Il rapporto</a> contiene le parole stesse del compilatore. Il resto di ciò che questa pagina dice su Rattle proviene dalla <a href="guide">sua guida</a>, dal <a href="reference">suo manuale di riferimento</a> e dalla <a href="trust">sua lista di ciò di cui devi fidarti</a>.',
      'Tutto qui usa le impostazioni predefinite di ciascun linguaggio. Esistono opzioni più severe. TypeScript può segnalare elementi mancanti nelle liste prima dell’esecuzione, e il file di configurazione che crea per i nuovi progetti ora attiva questa opzione. Gli strumenti che compilano C hanno modalità di controllo. La versione di test di Rust (debug) si ferma con un contatore pieno, e si può dire alla versione finale (release) di fare lo stesso.',
      'Rattle ha anche una modalità più permissiva, simile a Rust. Lì un elemento mancante o un contatore pieno ferma il programma solo durante l’esecuzione.',
      'Esistono strumenti separati di dimostrazione per Rust (Verus, Kani) e per C (Frama-C).',
      'Una dimostrazione copre solo ciò che qualcuno ha scritto. Se la promessa è sbagliata, anche il programma dimostrato è sbagliato.',
      'Questa pagina non è ufficiale. Anthropic, l’azienda che crea Rattle, non l’ha creata né verificata.',
    ],
  },
};
