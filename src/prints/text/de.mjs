// Die Seite für Poster, Schreibtischunterlagen, Mauspads und Merkblätter sowie die wenigen Texte direkt auf den Drucken.
export default {
  title: 'Rattle für Wand und Schreibtisch',
  description:
    'Der Rattle-Spickzettel als Poster, Schreibtischunterlage, Mauspad und Blatt Papier. Stil wählen, herunterladen und drucken.',
  language: 'Sprache',

  top: {
    home: 'Startseite',
    intro:
      'Hol den Spickzettel vom Bildschirm herunter. Lade das PDF für den Drucker oder Copyshop herunter oder das PNG-Bild für einen Onlineshop.',
    how: 'So druckst du es',
    prints: 'Die Drucke',
    labels: { poster: 'Poster', 'desk-mat': 'Unterlage', 'mouse-pad': 'Mauspad', sheet: 'Blatt Papier' },
  },

  styles: { bright: 'Hell', dark: 'Dunkel', plain: 'Schlicht' },

  button: (format, print, size) => `${format}, ${print}, ${size}`,

  poster: {
    title: 'Poster',
    about:
      'Zehn der fünfzehn Tabellen – die, die du jeden Tag brauchst. Häng es neben deinen Bildschirm. Es hat das Format A2, also 42 × 59,4 cm (16,5 × 23,4 Zoll). Du kannst es auch größer als A1 drucken, es bleibt scharf. Auf A3 wird die Schrift klein. Die schlichte Variante braucht viel weniger Tinte.',
    names: { bright: 'helles Poster', dark: 'dunkles Poster', plain: 'schlichtes Poster' },
    pictures: {
      bright: 'Das Poster mit goldenem Himmel und den Tabellen auf Schichten aus braunem Fels darunter.',
      dark: 'Das Poster bei Nacht, mit Mond und Sternen.',
      plain: 'Das Poster in Schwarz auf Weiß. Nur die Figur und der Code sind farbig.',
    },
  },
  'desk-mat': {
    title: 'Schreibtischunterlage',
    about:
      'Der ganze Spickzettel unter deiner Tastatur, 90 × 40 cm (35,4 × 15,7 Zoll). Der Text steht oben. Leg deine Tastatur an die vordere Kante, dann kannst du fast alles lesen.',
    names: { bright: 'helle Schreibtischunterlage', dark: 'dunkle Schreibtischunterlage' },
    pictures: {
      bright: 'Die helle Schreibtischunterlage mit Tastatur und Maus auf der unteren Hälfte.',
      dark: 'Die dunkle Schreibtischunterlage mit Tastatur und Maus auf der unteren Hälfte.',
    },
  },
  'mouse-pad': {
    title: 'Mauspad',
    about: 'Versprechen, Markierungen, Namen und Logik auf 23,5 × 19,7 cm (9,25 × 7,75 Zoll).',
    names: { bright: 'helles Mauspad', dark: 'dunkles Mauspad' },
    pictures: {
      bright: 'Das helle Mauspad: vier Tabellen und der Canyon darunter.',
      dark: 'Das dunkle Mauspad: vier Tabellen und der Canyon darunter.',
    },
  },
  sheet: {
    title: 'Blatt Papier',
    about:
      'Der ganze Spickzettel beidseitig auf einem A4-Blatt. Die dunkle Variante wirkt auf dem Bildschirm besser als auf Papier.',
    names: { bright: 'helles Blatt', dark: 'dunkles Blatt', plain: 'schlichtes Blatt' },
    pictures: {
      bright: 'Das helle Blatt, Seite eins.',
      dark: 'Das dunkle Blatt, Seite eins.',
      plain: 'Das schlichte Blatt, Seite eins.',
    },
    secondPage: 'Seite zwei.',
  },

  how: {
    title: 'So druckst du es',
    home: {
      title: 'Zuhause',
      text: 'Lade ein PDF unter <a href="#sheet">Blatt Papier</a> herunter und drucke es beidseitig aus. Wenn dein Papier kein A4 ist, wähle „An Seite anpassen“. Poster und Schreibtischunterlage sind dafür zu groß: Ihre Schrift wäre winzig.',
    },
    copyShop: {
      title: 'Im Copyshop',
      text: 'Bring das PDF des Posters mit und frag nach A2 oder A1. In den USA frag nach 18 × 24 Zoll. Falls ein weißer Rand bleibt, darf er abgeschnitten werden – samt bis zu 5&nbsp;mm (0,2&nbsp;Zoll) vom Bild. Kein Wort geht verloren.',
    },
    online: {
      title: 'Online',
      text: 'Websites, die Unterlagen und Mauspads bedrucken, verlangen meist ein Bild – lade also das PNG hoch. Wähle eine Größe nahe an unserer und prüfe die Vorschau vor dem Bezahlen: Alle Wörter müssen zu sehen sein.',
    },
    colours:
      'Auf Papier und Stoff wirken Farben etwas weniger leuchtend als auf dem Bildschirm. Wenn eine Druckerei das PDF nicht nutzen kann, gib ihr das PNG.',
  },

  end: {
    unofficial:
      'Diese Seite ist inoffiziell. Anthropic hat sie weder erstellt noch geprüft. Rattle ist ganz neu, und seine Vertragssyntax ändert sich noch – achte also auf das Datum auf deinem Druck.',
    code: (repository, license) =>
      `Die längeren Codeausschnitte stammen aus dem <a href="${repository}">offiziellen Repository</a>. Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    cheatSheet: 'Zum Spickzettel',
    start: 'Zur Startseite',
  },

  onThePrints: {
    poster: {
      title: 'Rattle-Poster',
      promise: 'Sag, was dein Code verspricht.<br>Dann beweis es.',
      finePrint:
        'Inoffiziell: Anthropic hat dieses Poster weder erstellt noch geprüft. Der längere Code stammt aus github.com/anthropics/rattle. Copyright 2026 Anthropic PBC, Apache License 2.0. Dezember 2026. Rattle ist ganz neu, und seine Vertragssyntax ändert sich noch.',
    },
    'mouse-pad': {
      title: 'Rattle-Mauspad',
      finePrint: 'Inoffiziell: Anthropic hat dieses Mauspad weder erstellt noch geprüft. Dezember 2026.',
    },
    'desk-mat': {
      title: 'Rattle-Schreibtischunterlage',
      finePrint:
        'Inoffiziell: Anthropic hat diese Unterlage weder erstellt noch geprüft. Der längere Code stammt aus github.com/anthropics/rattle. Copyright 2026 Anthropic PBC, Apache License 2.0. Dezember 2026. Rattle ist ganz neu, und seine Vertragssyntax ändert sich noch.',
    },
  },
};
