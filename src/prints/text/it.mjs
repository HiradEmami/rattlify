export default {
  title: 'Rattle per la tua parete e la tua scrivania',
  description:
    'La guida rapida di Rattle come poster, tappetino da scrivania, tappetino per mouse e foglio di carta. Scegli uno stile, scaricalo e stampalo.',
  language: 'Lingua',

  top: {
    home: 'Pagina iniziale',
    intro:
      'Porta la guida rapida fuori dallo schermo. Scarica il PDF per una stampante o una copisteria, oppure l’immagine PNG per un negozio online.',
    how: 'Come stamparla',
    prints: 'Le stampe',
    labels: {
      poster: 'Poster',
      'desk-mat': 'Tappetino scrivania',
      'mouse-pad': 'Tappetino mouse',
      sheet: 'Foglio\u00a0di carta',
    },
  },

  styles: { bright: 'Chiaro', dark: 'Scuro', plain: 'Semplice' },

  button: (format, print, size) => `${format}, ${print}, ${size}`,

  poster: {
    title: 'Poster',
    about:
      'Dieci delle quindici tabelle, quelle che ti servono ogni giorno. Appendilo accanto allo schermo. È in formato A2, quindi 42 × 59,4 cm (16,5 × 23,4 pollici). Puoi stamparlo anche più grande, in A1, e resta nitido. In A3 i caratteri diventano piccoli. La versione semplice usa molto meno inchiostro.',
    names: { bright: 'poster chiaro', dark: 'poster scuro', plain: 'poster semplice' },
    pictures: {
      bright: 'Il poster con un cielo dorato e le tabelle su strati di roccia marrone sotto di esso.',
      dark: 'Il poster di notte, con la luna e le stelle.',
      plain: 'Il poster in nero su bianco. Solo la figura e il codice sono a colori.',
    },
  },
  'desk-mat': {
    title: 'Tappetino da scrivania',
    about:
      'L’intera guida rapida sotto la tastiera, 90 × 40 cm (35,4 × 15,7 pollici). I testi sono in alto. Metti la tastiera sul bordo anteriore e potrai leggerli quasi tutti.',
    names: { bright: 'tappetino da scrivania chiaro', dark: 'tappetino da scrivania scuro' },
    pictures: {
      bright: 'Il tappetino da scrivania chiaro, con una tastiera e un mouse nella metà inferiore.',
      dark: 'Il tappetino da scrivania scuro, con una tastiera e un mouse nella metà inferiore.',
    },
  },
  'mouse-pad': {
    title: 'Tappetino per mouse',
    about: 'Promesse, marcatori, nomi e logica, su 23,5 × 19,7 cm (9,25 × 7,75 pollici).',
    names: { bright: 'tappetino per mouse chiaro', dark: 'tappetino per mouse scuro' },
    pictures: {
      bright: 'Il tappetino per mouse chiaro: quattro tabelle e il canyon sotto di esse.',
      dark: 'Il tappetino per mouse scuro: quattro tabelle e il canyon sotto di esse.',
    },
  },
  sheet: {
    title: 'Foglio di carta',
    about:
      'L’intera guida rapida fronte-retro su un unico foglio A4. La versione scura è più gradevole su schermo che su carta.',
    names: { bright: 'foglio chiaro', dark: 'foglio scuro', plain: 'foglio semplice' },
    pictures: {
      bright: 'Il foglio chiaro, pagina uno.',
      dark: 'Il foglio scuro, pagina uno.',
      plain: 'Il foglio semplice, pagina uno.',
    },
    secondPage: 'Pagina due.',
  },

  how: {
    title: 'Come stamparla',
    home: {
      title: 'A casa',
      text: 'Scarica un PDF da <a href="#sheet">Foglio di carta</a> e stampalo fronte-retro. Se la tua carta non è A4, scegli “adatta alla pagina”. Il poster e il tappetino da scrivania sono troppo grandi per questo: i caratteri diventerebbero minuscoli.',
    },
    copyShop: {
      title: 'In copisteria',
      text: 'Porta il PDF del poster e chiedi un A2 o un A1. Negli Stati Uniti, chiedi 18 × 24 pollici. Se c’è un bordo bianco, possono tagliarlo via, insieme fino a 5&nbsp;mm (0,2&nbsp;pollici) dell’immagine. Nessuna parola andrà persa.',
    },
    online: {
      title: 'Online',
      text: 'I siti che stampano tappetini di solito richiedono un’immagine, quindi carica il PNG. Scegli una misura vicina alla nostra e controlla l’anteprima prima di pagare: devono vedersi tutte le parole.',
    },
    colours:
      'I colori sono un po’ meno brillanti su carta e tessuto che su schermo. Se un negozio non accetta il PDF, dagli il PNG.',
  },

  end: {
    unofficial:
      'Questo sito non è ufficiale. Anthropic non lo ha creato né verificato. Rattle è nuovissimo e la sintassi dei suoi contratti cambia ancora, quindi controlla la data sulla tua stampa.',
    code: (repository, license) =>
      `I brani di codice più lunghi provengono dal <a href="${repository}">repository ufficiale</a>. Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    cheatSheet: 'Vai alla guida rapida',
    start: 'Vai alla pagina iniziale',
  },

  onThePrints: {
    poster: {
      title: 'Poster di Rattle',
      promise: 'Di’ cosa promette il tuo codice.<br>Poi dimostralo.',
      finePrint:
        'Non ufficiale: Anthropic non ha creato né verificato questo poster. Il codice più lungo è da github.com/anthropics/rattle. Copyright 2026 Anthropic PBC, Apache License 2.0. Dicembre 2026. Rattle è nuovissimo e la sintassi dei suoi contratti cambia ancora.',
    },
    'mouse-pad': {
      title: 'Tappetino per mouse di Rattle',
      finePrint: 'Non ufficiale: Anthropic non ha creato né verificato questo tappetino. Dicembre 2026.',
    },
    'desk-mat': {
      title: 'Tappetino da scrivania di Rattle',
      finePrint:
        'Non ufficiale: Anthropic non ha creato né verificato questo tappetino. Il codice più lungo è da github.com/anthropics/rattle. Copyright 2026 Anthropic PBC, Apache License 2.0. Dicembre 2026. Rattle è nuovissimo e la sintassi dei suoi contratti cambia ancora.',
    },
  },
};
