// Case IDs, commands, excerpts and quoted findings come from verification/ and stay unchanged.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Esploratore delle dimostrazioni',
  description:
    'Cerca tra le verifiche registrate di Rattlify e ispeziona il codice sorgente, la diagnostica del compilatore e i comandi dietro ogni caso.',
  open: 'Esplora le dimostrazioni',
  intro: (n) =>
    `Ispeziona il codice e i risultati di ${n} verifiche registrate. Alcuni programmi sono pensati per fallire.`,
  home: 'Torna a Rattlify',
  theme: 'Cambia tra modalità chiara e scura',
  language: 'Lingua',
  share: 'Condividi caso',
  shareNote: 'Questo link apre il caso selezionato senza la tua ricerca né i tuoi filtri.',
  fallback: 'Seleziona e copia il testo qui sotto.',
  copy: 'Copia',
  copied: 'Copiato',
  close: 'Chiudi',
  noScript: 'Attiva JavaScript per cercare, oppure leggi il rapporto di verifica.',
  badLink: 'Questo link al caso non è riconosciuto. Abbiamo aperto l’esempio iniziale.',
  search: 'Cerca casi, codice e messaggi',
  placeholder: 'Cerca casi o codice',
  tool: 'Filtra per strumento',
  tools: { all: 'Tutti gli strumenti', rattle: 'Rattle', antt: 'AnTT', rust: 'Rust' },
  filter: 'Filtra per tipo di caso',
  kinds: {
    all: 'Tutti i casi',
    proof: 'Dimostrazioni',
    refusal: 'Rifiuti',
    run: 'Esecuzioni',
    check: 'Verifiche AnTT',
    upstream: 'Da Rattle',
  },
  kind: {
    proof: 'Dimostrazione',
    refusal: 'Rifiuto atteso',
    run: 'Esecuzione',
    check: 'Verifica',
    upstream: 'Da Rattle',
  },
  list: 'Scegli un caso',
  browse: 'Sfoglia',
  count: (n) => plural('it', n, { one: '1 caso', many: `${n} casi`, other: `${n} casi` }),
  reset: 'Azzera',
  none: 'Nessun caso trovato',
  tryAgain: 'Prova un nome di funzione, un ID di lezione o una parola di un messaggio del compilatore.',
  previous: 'Caso precedente',
  next: 'Caso successivo',
  pass: 'Caso superato',
  fail: 'Caso fallito',
  unverified: 'Questa esecuzione non ha verificato l’esempio.',
  refused: 'Il compilatore ha rifiutato questo codice con la diagnostica attesa. Ecco perché il caso è superato.',
  refusedTest:
    'Questo test è passato perché il compilatore ha rifiutato il sorgente e ha prodotto esattamente il testo di errore atteso dal test.',
  upstream: 'Rattle ha verificato l’intero progetto. Questi sono gli estratti mostrati nel corso.',
  source: 'Sorgente',
  chooseFile: 'Scegli un file o un estratto',
  copyFile: 'Copia sorgente',
  file: {
    sample: 'Esempio del corso',
    mixed: 'Esempio nel contesto',
    context: 'Scritto per questo caso',
    copy: 'Copiato da Rattle',
    excerpt: 'Estratto del corso',
  },
  full: 'File completo',
  copyNote:
    'Il runner copia questo file dalla revisione fissata di Rattle. Il suo contenuto è disponibile al link del sorgente.',
  pathNote: 'Il runner espande il percorso tra parentesi graffe nella cartella corrispondente del tuo clone di Rattle.',
  steps: 'Risultati registrati',
  checks: {
    AnTT: 'Verifica AnTT',
    compile: 'Compilazione',
    proof: 'Compila con dimostrazioni',
    run: 'Esegui programma',
    refusal: 'Rifiuto del compilatore',
    test: 'Test del repository',
  },
  expected: 'Atteso',
  actual: 'Effettivo',
  outcome: { pass: 'Superato', fail: 'Fallito' },
  diagnostics: 'Righe di diagnostica corrispondenti',
  output: 'Output esatto corrispondente',
  expectedOutput: 'Output atteso',
  constraints: 'Controlli diagnostici',
  says: 'Pattern richiesti',
  never: 'Pattern esclusi',
  repeat: 'Ripeti questo caso',
  guide: 'Guida al compilatore',
  prepare: 'In un nuovo clone di Rattlify, usa Node.js 22 o successivo ed esegui <code>npm ci</code> una volta.',
  setup:
    'Segui la guida al compilatore per configurare Rattle e Bazel su x86-64 Linux. Sostituisci il percorso qui sotto con la radice del tuo clone pulito di Rattle alla revisione registrata.',
  rustSetup: 'Installa il compilatore Rust. Questi casi girano indipendentemente da Rattle.',
  anttSetup:
    'Usa il binario AnTT dalla compilazione di Rattle su x86-64 Linux. Sostituisci il percorso qui sotto con la radice del tuo clone di Rattle.',
  warning: 'Il comando aggiorna i registri di verifica locali. Questa pagina mostra solo i risultati salvati.',
  copyCommand: 'Copia comando',
  provenance: 'Fonti e dettagli della verifica',
  notes: 'Note sul caso',
  definition: 'Definizione del caso',
  revision: 'Revisione di Rattle',
  samples: 'Esempi del corso',
  bridge: 'Visita il ponte',
  noSample: 'Questo caso verifica un’affermazione fatta nel testo. Non ha un esempio tratto da una lezione.',
  upstreamSource: 'Testato nel repository di Rattle',
  report: 'Rapporto di verifica',
  record: 'Registro di compilazione',
  results: 'File dei risultati',
  more: 'Istruzioni di verifica',
  provenanceFile: 'Fonti degli estratti',
  replacement: (id, before, after) => `In ${id}, il runner sostituisce ${before} con ${after}.`,
  names: {
    'accept-order': 'Esattamente al limite',
    'accept-order-strict': 'Un limite più severo sull’ordine',
    'add-bonus-checked': 'Controlla prima di sommare',
    'add-bonus-plain': 'Sommare due valori u8',
    'add-bonus-requires': 'Chiedi al chiamante di limitare la somma',
    'add-bonus-wider': 'Somma in un tipo più grande',
    'add-bonus-wrapping': 'Lascia che la somma riparta da capo',
    'add-ten': 'Prometti di aggiungere dieci',
    'answer-program': 'Un programma che stampa 42',
    'antt-functions': 'Due funzioni in AnTT',
    'antt-sum': 'Dimostra un lemma sulle somme',
    average: 'Una media sicura',
    'average-plain-body': 'Sommare prima di dividere',
    'bridge-big-counter': 'Un contatore del ponte più grande',
    'bridge-full-counter': 'Un contatore del ponte pieno',
    'bridge-max': 'Scegli il numero maggiore',
    'bridge-max-swapped': 'Scambia le risposte in max',
    'bridge-missing-plank': 'Un’asse mancante',
    'bridge-plank-in-range': 'Mantieni l’asse nell’intervallo',
    'clear-both-clauses': 'Conta e svuota la lista',
    'clear-both-clauses-lazy': 'Lascia piena la lista',
    'clear-count-only': 'Prometti solo il conteggio',
    digits: 'Dimezzamento senza un limite',
    'digits-solved': 'Limita il ciclo di dimezzamento',
    'find-lazy': 'Una ricerca che non cerca mai',
    'find-lazy-both-clauses': 'Aggiungi la clausola di ricerca mancante',
    'hello-project': 'Compila un progetto hello',
    'is-small': 'Confronta con ltb',
    'is-sorted': 'Controlla l’ordinamento',
    largest: 'Trova l’elemento più grande',
    'least-by-hand': 'Dimostra min a mano',
    'least-default-tactic': 'Dimostra min con la tattica predefinita',
    'least-swapped': 'Scambia le risposte in min',
    'pattern-any-some': 'Un nome in un pattern',
    'pattern-equation': 'Usa invece un’equazione',
    'pattern-equation-other': 'Restituisci un valore diverso',
    'rattle-bank': 'Programma della banca',
    'rattle-cancel': 'Programma di annullamento',
    'rattle-cards': 'Trait delle carte',
    'rattle-cat': 'Il programma cat',
    'rattle-claims': 'Affermazioni nei termini di dimostrazione',
    'rattle-clauses': 'Clausole a mano',
    'rattle-counter': 'Programma del contatore',
    'rattle-counters': 'Contatori nei termini di dimostrazione',
    'rattle-elements': 'Elementi nei termini di dimostrazione',
    'rattle-errors-bodies': 'Errori nei corpi delle funzioni',
    'rattle-errors-rs-contracts': 'Errori nei contratti del dialetto Rust',
    'rattle-hello': 'Il programma hello di Rattle',
    'rattle-invariants': 'Invarianti nei termini di dimostrazione',
    'rattle-linear': 'Tipi lineari',
    'rattle-operations': 'Programma delle operazioni',
    'rattle-separate-a': 'Compilazione separata',
    'rattle-slots': 'Slot a mano',
    'rattle-stack': 'Esempio dello stack',
    'rattle-word-frequency': 'Frequenza delle parole',
    'rust-borrowing': 'Presta una stringa',
    'rust-grade': 'Stampa un voto',
    'rust-moved-value': 'Presta un valore spostato',
    'rust-shapes': 'Forme e Option',
    'rust-total': 'Somma tre importi',
    'rust-total-checked': 'Controlla ogni somma',
    'share-two-goals': 'Due obiettivi lasciati aperti',
    'share-with-nobody': 'Condividi con nessuno',
    sift: 'Il progetto sift',
    'sift-below-append': 'Aggiungi un lemma per induzione',
    'sift-count-small': 'Conta gli elementi più piccoli',
    'sift-keeps-equal': 'Tieni gli elementi uguali al limite',
    'sift-one-goal-left': 'Lascia un obiettivo aperto',
    'sift-skips-positions': 'Salta una posizione sì e una no',
    'sift-without-miss': 'Rimuovi la clausola miss',
    'take-first': 'Prendi dal davanti',
    'three-propositions': 'Tre proposizioni',
    'withdraw-below-zero': 'Preleva più del saldo',
  },
  summaries: {
    'accept-order': 'La funzione dell’esercizio “Esattamente al limite”, così come la mostra la lezione.',
    'accept-order-strict':
      'La stessa funzione dopo che qualcuno cambia <= in <. La lezione dice che passa comunque. Il file è scritto per esteso qui, perché la lezione mostra solo la prima forma.',
    'add-bonus-checked': 'La risposta “Controllalo” della stessa lezione.',
    'add-bonus-plain':
      'La prima funzione della lezione “Tre modi per rispondere”: un semplice + su due u8, senza nulla che dica che la somma ci sta.',
    'add-bonus-requires': 'La risposta “Chiedilo al chiamante” della stessa lezione.',
    'add-bonus-wider':
      'La quarta risposta della lezione “Tre modi per rispondere”, che la lezione spiega a parole: somma i due u8 come u16. La lezione dice che questo non può andare in overflow.',
    'add-bonus-wrapping':
      'La risposta “Cambia il significato” della stessa lezione. La lezione dice che non c’è nulla da dimostrare, quindi questo crate non ha affatto un file di dimostrazione.',
    'add-ten':
      'La funzione della lezione “Cosa promette una funzione: ensures”, da sola in un crate, con la tattica predefinita come file di dimostrazione.',
    'answer-program':
      'Il programma della lezione “Panic e cicli infiniti”: una funzione totale con un contratto e un main che stampa la sua risposta. Deve compilarsi con la sua dimostrazione e stampare 42.',
    'antt-functions':
      'Le due funzioni della lezione “AnTT da zero”, sotto una riga che importa i numeri e i due operatori che usano.',
    'antt-sum':
      'Ciò che descrive la nota in fondo alla lezione “Lemmi per induzione”, con il solo AnTT: le righe di importazione, la specifica sum della lezione “Specifiche sulle liste” e il lemma della guida ufficiale di AnTT. antt controlla il file senza --allow-holes, quindi un buco lo farebbe fallire.',
    average: 'La risposta della lezione “Pratica: una media corretta”.',
    'average-plain-body':
      'Ciò che la lezione “Pratica: una media corretta” dice del corpo più naturale: (a + b) / 2 lascia aperto l’obiettivo che a + b non vada in overflow. Il file è scritto per esteso qui, perché la lezione mostra solo il corpo che funziona.',
    'bridge-big-counter':
      'La pagina “Cinque linguaggi, un ponte” dice che Rattle continua a contare correttamente con un contatore più grande, dopo aver dimostrato che la somma ci sta. Qui il contatore è un u64 e la funzione chiede al chiamante il fatto che uno in più ci stia.',
    'bridge-full-counter':
      'Il secondo errore della pagina “Cinque linguaggi, un ponte”, per il quale la pagina non mostra codice Rattle: un contatore in un u8 riceve uno in più e nulla dice che sia sotto 255. La pagina dice che Rattle rifiuta.',
    'bridge-max':
      'Il programma Rattle della pagina “Cinque linguaggi, un ponte”: l’esempio della guida di Rattle, nelle quattro parti mostrate dalla pagina (codice, promessa, significato, dimostrazione), messe insieme come nella guida. La pagina dice che il programma viene creato quando il codice mantiene la promessa.',
    'bridge-max-swapped':
      'Il terzo errore della pagina “Cinque linguaggi, un ponte”: le due risposte di max sono scambiate, quindi il codice sceglie il numero minore e rompe la promessa. La pagina dice che Rattle rifiuta. Qui la dimostrazione è affidata alla tattica predefinita, così che il compilatore nomini l’obiettivo che resta aperto.',
    'bridge-missing-plank':
      'Il primo errore della pagina “Cinque linguaggi, un ponte”, per il quale la pagina non mostra codice Rattle: una funzione legge l’asse con un numero che arriva dall’esterno e nulla dice che il ponte abbia così tante assi. La pagina dice che Rattle non lo compila. La lezione “Ogni segno più è una domanda” dice che l’obiettivo prende il nome dalla lista.',
    'bridge-plank-in-range':
      'La stessa funzione con il fatto richiesto dalla pagina: il numero è dentro il ponte. La pagina dice che Rattle deve dimostrarlo prima che un passante vada su un’asse che c’è. La clausola è quella della lezione “Cosa richiede una funzione: requires”.',
    'clear-both-clauses': 'Lo stesso esercizio con la seconda clausola e un corpo che svuota davvero la lista.',
    'clear-both-clauses-lazy':
      'Il contratto con entrambe le clausole e il corpo che lascia piena la lista. Ora la compilazione deve fallire alla clausola `emptied`. Il file è scritto per esteso qui, perché nessuna lezione mostra questa funzione.',
    'clear-count-only':
      'L’esercizio “Trova la lacuna” della lezione “Prima e dopo: now, old e new”: il contratto che conta soltanto, con un corpo che restituisce la lunghezza e lascia piena la lista. La lezione dice che una funzione del genere passerebbe.',
    digits:
      'La funzione dell’esercizio “Dimezzamento”, così come la mostra la lezione: nessun contratto, nessuna misura e nessun invariante ancora. Rattle la rifiuta così com’è per un solo motivo: nulla dice che count + 1 entri in un u32.',
    'digits-solved':
      'Una risposta completa all’esercizio “Dimezzamento”: la stessa funzione con #[total], la misura data dalla lezione (n stesso) e un invariante che spiega perché il conteggio ci sta: count + n è al massimo start. I file sono scritti per esteso qui, perché la lezione chiede la misura solo a parole.',
    'find-lazy':
      'Il primo tentativo di contratto per find nella lezione “Contratti deboli”, con il corpo pigro che la lezione mette sotto. La lezione dice: “Questo passa.” La riga sopra la funzione dà significato a item_at, come fa l’esempio stesso di Rattle.',
    'find-lazy-both-clauses':
      'Il vero contratto di find, con entrambe le clausole, sul corpo pigro della lezione “Contratti deboli”. La lezione dice che è la seconda clausola a fermare il corpo pigro, quindi la compilazione deve fallire alla clausola `miss`. Il file è scritto per esteso qui.',
    'hello-project':
      'Il progetto della lezione “Crea un progetto tutto tuo”, alla lettera: le due righe di MODULE.bazel con il percorso di questa macchina al posto di /home/you/rattle/rattle, una copia del file .bazelversion di Rattle, hello/BUILD.bazel e il programma preso dai test di Rattle. Il comando della lezione deve compilarlo ed eseguirlo, e il programma deve stampare hello.',
    'is-small': 'La funzione della stessa lezione che confronta con ltb.',
    'is-sorted':
      'La funzione della lezione “Ogni segno più è una domanda”, presa dal repository di Rattle. La lezione conta tre domande al suo interno e dice che tutte e tre seguono dal ciclo. Qui sta da sola in un crate, con la tattica predefinita e nessun invariante.',
    largest:
      'La funzione dell’esercizio “L’elemento più grande”, così come la mostra la lezione: nessun contratto e nessun invariante ancora.',
    'least-by-hand':
      'Lo stesso crate `least`, con la dimostrazione a mano della lezione “Pratica: verifica min” come intero file di dimostrazione.',
    'least-default-tactic':
      'Il crate `least` delle lezioni “Scrivi il tuo primo file di specifica” e “Pratica: verifica min”: il codice, la specifica e il file Bazel come li mostrano le lezioni, e la singola riga che chiede la tattica predefinita come intero file di dimostrazione.',
    'least-swapped':
      'Ciò che la lezione “Pratica: verifica min” invita il lettore a provare: il crate `least` con i due rami di min scambiati, così che dia il numero maggiore. La compilazione deve fallire, lasciando aperto l’obiettivo `returns`. I file sono scritti per esteso qui, perché il corpo non è quello della lezione.',
    'pattern-any-some':
      'La trappola delle lezioni “Affermare cose vere” e “Contratti fuorvianti”: un semplice nome in un pattern. Entrambe le funzioni restituiscono Some(3), LIMIT vale 10, e le lezioni dicono che Rattle lo accetta senza alcun avviso.',
    'pattern-equation':
      'La clausola che la lezione “Affermare cose vere” propone al suo posto, su una funzione che restituisce davvero la costante.',
    'pattern-equation-other':
      'La stessa clausola su una funzione che restituisce Some(3). La compilazione deve fallire, ed è ciò che distingue l’equazione dal pattern. Il file è scritto per esteso qui.',
    'rattle-bank':
      'Il programma tests/first_programs/bank di Rattle stesso, così com’è nel repository di Rattle. Il corso mostra tre estratti dei suoi file. Il primo passo compila il programma con le sue dimostrazioni. Il secondo è il test stesso di Rattle, che esegue il programma e confronta il suo stato e il suo output con ciò che il repository si aspetta.',
    'rattle-cancel':
      'Il programma tests/programs/cancel di Rattle stesso, così com’è nel repository di Rattle. Il corso mostra un estratto dei suoi file. Il primo passo compila il programma con le sue dimostrazioni. Il secondo è il test stesso di Rattle, che esegue il programma e confronta il suo stato e il suo output con ciò che il repository si aspetta.',
    'rattle-cards':
      'Il crate tests/programs/impl_trait/cards di Rattle stesso, così com’è nel repository di Rattle. Il corso mostra un estratto dei suoi file. La compilazione verifica i contratti, le dimostrazioni e i tipi del crate.',
    'rattle-cat':
      'Il programma tests/programs/cat di Rattle stesso, così com’è nel repository di Rattle. Il corso mostra un estratto dei suoi file. Il primo passo compila il programma con le sue dimostrazioni. Il secondo è il test stesso di Rattle, che esegue il programma e confronta il suo stato e il suo output con ciò che il repository si aspetta.',
    'rattle-claims':
      'Il crate compiler/proving/proof-terms/tests/examples/claims di Rattle stesso, così com’è nel repository di Rattle. Il corso mostra due estratti dei suoi file. La compilazione verifica i contratti, le dimostrazioni e i tipi del crate.',
    'rattle-clauses':
      'Il crate tests/programs/by_hand/clauses di Rattle stesso, così com’è nel repository di Rattle. Il corso mostra quattro estratti dei suoi file. La compilazione verifica i contratti, le dimostrazioni e i tipi del crate.',
    'rattle-counter':
      'Il programma tests/programs/counter di Rattle stesso, così com’è nel repository di Rattle. Il corso mostra due estratti dei suoi file. Il primo passo compila il programma con le sue dimostrazioni. Il secondo è il test stesso di Rattle, che esegue il programma e confronta il suo stato e il suo output con ciò che il repository si aspetta.',
    'rattle-counters':
      'Il crate compiler/proving/proof-terms/tests/examples/scalars/counters di Rattle stesso, così com’è nel repository di Rattle. Il corso mostra un estratto dei suoi file. La compilazione verifica i contratti, le dimostrazioni e i tipi del crate.',
    'rattle-elements':
      'Il crate compiler/proving/proof-terms/tests/examples/elements di Rattle stesso, così com’è nel repository di Rattle. Il corso mostra due estratti dei suoi file. La compilazione verifica i contratti, le dimostrazioni e i tipi del crate.',
    'rattle-errors-bodies':
      'Il test di Rattle per gli errori in tests/errors/bodies.rt, così com’è nel repository di Rattle. Il test passa solo se il compilatore rifiuta quel file e stampa esattamente il testo di tests/errors/bodies.stderr. Il corso mostra tre estratti di quel testo.',
    'rattle-errors-rs-contracts':
      'Il test di Rattle per gli errori in tests/errors/dialect/rs_contracts.rs, così com’è nel repository di Rattle. Il test passa solo se il compilatore rifiuta quel file e stampa esattamente il testo di tests/errors/dialect/rs_contracts.stderr. Il corso mostra un estratto di quel testo.',
    'rattle-hello':
      'Il programma tests/programs/hello di Rattle stesso, così com’è nel repository di Rattle. Il corso mostra un estratto dei suoi file. Il primo passo compila il programma con le sue dimostrazioni. Il secondo è il test stesso di Rattle, che esegue il programma e confronta il suo stato e il suo output con ciò che il repository si aspetta.',
    'rattle-invariants':
      'Il crate compiler/proving/proof-terms/tests/examples/invariants di Rattle stesso, così com’è nel repository di Rattle. Il corso mostra un estratto dei suoi file. La compilazione verifica i contratti, le dimostrazioni e i tipi del crate.',
    'rattle-linear':
      'Il programma tests/programs/linear di Rattle stesso, così com’è nel repository di Rattle. Il corso mostra tre estratti dei suoi file. Il primo passo compila il programma con le sue dimostrazioni. Il secondo è il test stesso di Rattle, che esegue il programma e confronta il suo stato e il suo output con ciò che il repository si aspetta.',
    'rattle-operations':
      'Il programma tests/programs/operations di Rattle stesso, così com’è nel repository di Rattle. Il corso mostra un estratto dei suoi file. Il primo passo compila il programma con le sue dimostrazioni. Il secondo è il test stesso di Rattle, che esegue il programma e confronta il suo stato e il suo output con ciò che il repository si aspetta.',
    'rattle-separate-a':
      'Il crate tests/programs/separate/a di Rattle stesso, così com’è nel repository di Rattle. Il corso mostra quattro estratti dei suoi file. La compilazione verifica i contratti, le dimostrazioni e i tipi del crate.',
    'rattle-slots':
      'Il crate tests/programs/by_hand/slots di Rattle stesso, così com’è nel repository di Rattle. Il corso mostra un estratto dei suoi file. La compilazione verifica i contratti, le dimostrazioni e i tipi del crate.',
    'rattle-stack':
      'Il crate tests/runner/stack di Rattle stesso, così com’è nel repository di Rattle. Il corso mostra un estratto dei suoi file. La compilazione verifica i contratti, le dimostrazioni e i tipi del crate.',
    'rattle-word-frequency':
      'Il programma tests/first_programs/word_frequency di Rattle stesso, così com’è nel repository di Rattle. Il corso mostra un estratto dei suoi file. Il primo passo compila il programma con le sue dimostrazioni. Il secondo è il test stesso di Rattle, che esegue il programma e confronta il suo stato e il suo output con ciò che il repository si aspetta.',
    'rust-borrowing':
      'Il programma che presta la stringa con & e &mut. Il suo output deve coincidere con il riquadro sottostante.',
    'rust-grade':
      'Il primo programma della lezione su Rust, così come lo compila rustc. Il suo output deve coincidere alla lettera con il riquadro sottostante.',
    'rust-moved-value':
      'Il programma che usa una stringa dopo averla ceduta. rustc deve rifiutarlo per quel motivo: errore E0382, un prestito del valore spostato `name`.',
    'rust-shapes':
      'Il programma con una struct, un enum e Option tratto dalla lezione su Rust. Il suo output deve coincidere con il riquadro sottostante.',
    'rust-total':
      'Il programma iniziale dell’esercizio, che somma tre importi. La lezione non ne mostra l’output, quindi questo caso indica solo cosa deve stampare: 250 + 1.000 + 5.',
    'rust-total-checked':
      'La soluzione dell’esercizio con checked_add, verificata separatamente dall’esercizio. Il suo output deve coincidere con il riquadro sottostante: un totale che ci sta e None per uno che non ci sta.',
    'share-two-goals':
      'La funzione dell’esercizio “Conta gli obiettivi”. La lezione dice che restano aperti due obiettivi: la divisione richiede che people sia diverso da 0, e la somma deve entrare in un u32.',
    'share-with-nobody':
      'Il contratto dell’esercizio “Trova il problema”, su un corpo che restituisce 0 quando non c’è nessuno con cui condividere. La lezione dice che il contratto chiede esattamente questo.',
    sift: 'L’intero crate di skills/rattle/SKILL.md di Rattle, su cui è costruito il progetto finale del corso. Il file di dimostrazione è quello mostrato nella lezione, con il blocco di importazioni che SKILL.md dice di incollare al posto del commento.',
    'sift-below-append':
      'Lo stesso crate con il lemma della lezione “Lemmi per induzione” sopra la tattica predefinita e la riga della lezione che lo aggiunge all’insieme.',
    'sift-count-small':
      'Lo stesso crate con la terza funzione dell’esercizio “Estendi il crate” e un invariante per il suo ciclo come lo descrive la lezione: il conteggio finora più la lunghezza di below per ciò che resta è la risposta finale, e il conteggio più il numero di elementi rimasti è al massimo la lunghezza della lista.',
    'sift-keeps-equal':
      'La prima modifica di “Ora rompilo” nella lezione “Le dimostrazioni, e come romperle”: x < limit diventa x <= limit. La lezione dice che allora small ha un obiettivo aperto.',
    'sift-one-goal-left':
      'Il crate del progetto finale senza la risposta per la clausola `miss`. La lezione “Le dimostrazioni, e come romperle” dice che la tattica predefinita fa tutto tranne quell’unico obiettivo.',
    'sift-skips-positions':
      'La seconda modifica di “Ora rompilo”: i += 1 diventa i += 2. La lezione dice che allora find ha un obiettivo aperto, quello sull’invariante.',
    'sift-without-miss':
      'La terza modifica di “Ora rompilo”: find perde la sua clausola `miss` e restituisce subito None, e le dimostrazioni perdono ciò che dicono su find. La lezione dice che passa.',
    'take-first':
      'Il contratto dell’esercizio “Prendi dal davanti”, su un corpo che rimuove il primo elemento con Vec::remove.',
    'three-propositions':
      'Le tre risposte dell’esercizio “Traduci in AnTT”, ciascuna come clausola requires di una funzione che ha ciò che essa nomina. Mostra che Rattle legge ognuna come un’affermazione.',
    'withdraw-below-zero':
      'Il contratto della lezione “Come appaiono i valori Rattle nei contratti” che sottrae, con un corpo che restituisce 0 quando l’importo è maggiore del saldo. La lezione dice che allora il contratto promette 0.',
  },
};
