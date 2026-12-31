export default {
  title: 'Il compilatore Rattle',
  open: 'Compilalo tu',
  language: 'Lingua',
  home: 'Torna a Rattlify',
  theme: 'Cambia tra modalità chiara e scura',
  description:
    'Scopri come Rattlify ha compilato il compilatore Rattle di Anthropic dal codice sorgente, ripeti la compilazione su Linux e costruisci un piccolo compilatore tutto tuo.',
  intro: 'Il compilatore è scritto in Rattle. Allora chi lo ha compilato per primo?',
  subtitle:
    'Abbiamo compilato il compilatore di Anthropic dal codice sorgente per verificare il corso. Segui la compilazione dai primi strumenti fino a due eseguibili identici.',
  download: 'Scarica la nostra build per Linux',
  build: 'Compila dal sorgente',
  try: 'Costruisci un piccolo compilatore',
  trail: 'Come si compila da solo',
  stage: 'Fase',
  stages: [
    [
      'Si parte da Rust',
      'Cargo compila AnTT, un assistente alla dimostrazione che sa anche eseguire programmi. Così abbiamo un modo per partire senza un eseguibile di Rattle.',
    ],
    [
      'Il primo compilatore',
      'AnTT esegue un piccolo compilatore scritto in AnTT. Traduce il codice sorgente dello stesso compilatore Rattle in un eseguibile lento senza il dimostratore.',
    ],
    [
      'Il compilatore completo',
      'Il primo eseguibile compila di nuovo quel sorgente. Stavolta il risultato include il dimostratore. Ora Rattle sta compilando sé stesso.',
    ],
    [
      'Aumenta la velocità',
      'Il compilatore completo crea una build di sviluppo più veloce, capace di reggere le ottimizzazioni costose del passo successivo.',
    ],
    [
      'Attiva l’ottimizzazione',
      'Il compilatore di sviluppo compila lo stesso sorgente con le ottimizzazioni O3. Tieni da parte questi byte per il confronto finale.',
    ],
    [
      'Confronta ogni byte',
      'Il compilatore ottimizzato ripete quella compilazione. Nella nostra esecuzione, le fasi 4 e 5 hanno prodotto esattamente gli stessi byte.',
    ],
  ],
  record: 'Il nostro registro di compilazione',
  jobs: 'Il nostro runner GitHub a quattro thread non riusciva a finire in un solo job. Abbiamo limitato il lavoro parallelo e salvato i passi completati su tre job. La compilazione ha richiesto circa 6 ore e 25 minuti.',
  caution:
    'Entrambe le copie vengono dalla stessa esecuzione. Una macchina diversa può produrre byte diversi. Questa verifica da sola non può dimostrare che il compilatore sia corretto.',
  sources: ['Log di compilazione', 'Note sul workflow', 'Fasi di bootstrap', 'Ipotesi di fiducia'],
  system: 'Cosa ti serve',
  needs:
    'Usa x86-64 Linux con AVX2. Per la compilazione dal sorgente, prevedi 32 GiB di RAM e 4–6 ore su 12 core. Servono accesso alla rete e spazio per la toolchain e i file di compilazione.',
  tools:
    'Installa Git, GCC, rustup, Bash 4.4 o successivo e GNU coreutils 8.31 o successivo. Per l’esempio, installa Bazelisk come bazel. Il repository fissa la versione di Bazel.',
  warning:
    'Rattle è un’anteprima di ricerca. Lavora in una sandbox con esempi fidati. Tienilo lontano dalla produzione e da codice non fidato.',
  upstream: 'Istruzioni di compilazione ufficiali',
  install: 'Scarica Bazelisk',
  commands: [
    [
      'Ottieni il codice sorgente esatto',
      'Parti da una cartella vuota. Clona l’intero repository così che le cartelle sorelle antt e x86-model restino al loro posto. Esegui tutti e tre i blocchi nella stessa sessione Bash.',
    ],
    [
      'Avvia il bootstrap',
      'La subshell installa il target per la toolchain Rust di AnTT. La compilazione può restare silenziosa per un’ora. Aspetta che termini con successo. Il tuo compilatore sarà in build/rattle.',
    ],
    [
      'Dimostra un programma ed eseguilo',
      'Resta nella sottocartella rattle. Alla prima esecuzione Bazel verifica la logica e la libreria standard. Il programma cat dovrebbe ristamparti hello.',
    ],
  ],
  copy: 'Copia comandi',
  copied: 'Copiato',
  manual: 'Comandi selezionati. Usa l’azione Copia del tuo dispositivo.',
  tiny: 'Costruisci un piccolo compilatore',
  demo: 'Prova un linguaggio con solo cifre singole, addizione e moltiplicazione. Questo modello didattico gira qui nel tuo browser. Il vero compilatore Rattle gira su Linux.',
  expression: 'Espressione',
  run: 'Compila',
  compare: 'Provane un’altra',
  invalid: 'Alterna una cifra e un operatore. Usa + o *, con al massimo 12 cifre in tutto.',
  explain: [
    ['Leggi il sorgente', 'Dividilo in cifre e operatori. Ignora gli spazi.'],
    ['Raggruppa i termini', 'Moltiplica prima di sommare. Le parentesi mostrano quali operazioni vanno insieme.'],
    [
      'Emetti le istruzioni',
      'Scrivi ogni coppia di ingressi prima del suo operatore. PUSH mette un numero sullo stack.',
    ],
    [
      'Esegui le istruzioni',
      'ADD o MUL prende gli ultimi due numeri e rimette sullo stack la loro somma o il loro prodotto. L’ultimo numero è la risposta.',
    ],
  ],
  result: 'Risultato',
  extend:
    'Prova a cambiare l’ordine degli operatori. Quale istruzione si sposta? Per costruire la tua versione, inizia scrivendo i numeri e gli operatori su bigliettini separati, poi disponili nell’ordine di esecuzione.',
  next: 'Guarda un vero compilatore di espressioni in Rattle',
  evidence: 'Controlla le prove',
  browse: (n) =>
    `Esplora ${n} casi registrati dal corso, compresi esempi che gli strumenti devono rifiutare. Apri un caso per vedere gli ingressi, il risultato atteso e ciò che è successo davvero.`,
  explore: 'Apri l’Esploratore delle dimostrazioni',
  report: 'Leggi il rapporto',
};
