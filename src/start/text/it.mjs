import { plural } from '../../shared/plural.mjs';

export default {
  language: 'Lingua',
  christmas: 'Decorazioni di Natale',
  projects: {
    mac: 'Crea app native per Mac con Rattle (beta).',
    heading: 'Progetti Rattle open source',
    compiler: 'Esplora il compilatore della community e trova le versioni precompilate.',
    packages: 'Trova pacchetti per il tuo progetto e gestisci le dipendenze.',
    editor: 'Vedi quali dimostrazioni hanno ancora bisogno di lavoro senza uscire dal tuo editor.',
    exercises: 'Sistema piccoli programmi e dimostra che mantengono le loro promesse.',
    more: 'Altro su <bdi>Awesome Rattle</bdi>',
  },
  community: {
    invite: 'Ti è piaciuto Rattlify? Una stella aiuta altri studenti a trovarlo.',
    star: 'Metti una stella su GitHub',
    follow: 'Segui HiradEmami',
  },

  title: 'Scopri Rattle',
  description:
    'Rattle è un linguaggio di programmazione che compila il tuo programma solo quando le sue promesse sono dimostrate. Guardalo attraversare un ponte con altri quattro linguaggi, ferma una corsa di numeri o imparalo con un corso gratuito.',

  first: {
    heading: 'Scopri Rattle',
    about: 'Guida non ufficiale a Rattle, il linguaggio di Anthropic che verifica le promesse del codice.',
    compiler: 'Verifiche e download del compilatore',
    bridge: 'Inizia dal ponte',
    how: 'Come funziona?',
  },

  tiles: {
    bridge: {
      title: 'Ponte',
      about: 'Cinque linguaggi incontrano un’asse mancante. Guarda cosa fa ciascuno.',
      short: 'Un’asse mancante',
      go: 'Guarda',
    },
    game: { title: 'Gioco', about: 'Stampede! Tocca i numeri che violano la regola.', short: 'Stampede!', go: 'Gioca' },
    course: {
      title: 'Corso',
      about: (n) =>
        plural('it', n, {
          one: `${n} breve lezione per chi ha già scritto un po’ di codice.`,
          many: `${n} brevi lezioni per chi ha già scritto un po’ di codice.`,
          other: `${n} brevi lezioni per chi ha già scritto un po’ di codice.`,
        }),
      short: (n) =>
        plural('it', n, { one: `${n} breve lezione`, many: `${n} brevi lezioni`, other: `${n} brevi lezioni` }),
    },
    cheatsheet: {
      title: 'Guida rapida',
      about: 'Consulta tutto al volo, oppure stampala come poster o tappetino per mouse.',
      short: 'Consulta al volo',
      go: 'Apri',
    },
  },

  introduction: {
    heading: 'Come funziona?',
    steps: [
      {
        title: 'Qualcuno scrive una promessa',
        text: '“Ottieni il maggiore dei due numeri.” È breve, così una persona può verificare che chieda la cosa giusta.',
      },
      {
        title: 'Qualcuno scrive il codice e la dimostrazione',
        text: 'Puoi essere tu o un’IA. Entrambi possono diventare lunghi, ma nessuno deve leggere ogni riga.',
      },
      {
        title: 'Il computer verifica la dimostrazione',
        text: 'La dimostrazione mostra che il codice mantiene la promessa per ogni numero. <span class="nb">Un test ne prova solo alcuni.</span>',
      },
    ],
    example: 'Solo una demo. La dimostrazione è in un altro file.',
    where: ({ bridge = '', game = '', puzzles = '' }) =>
      `Rattle è un esperimento, quindi non usarlo ancora per prodotti reali. <strong>È la tua prima volta qui?</strong> Guarda prima <a href="${bridge}">il ponte</a>, poi gioca <a href="${game}">al gioco</a> oppure risolvi <a href="${puzzles}">otto rompicapi tranquilli</a>. Il corso e la guida rapida servono per scrivere Rattle in prima persona.`,
  },

  footer: 'Questo sito non è ufficiale. Anthropic non lo ha creato né verificato.',

  script: {
    learn: 'Impara',
    goOn: 'Continua',
    proved: '✓ Dimostrato. Ottieni il tuo programma.',
    broken: '✗ La promessa è rotta. Nessun programma.',
    breakIt: 'Rompi il codice',
    repairIt: 'Ripara il codice',
  },
};
