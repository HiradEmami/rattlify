// Die Texte der Startseite. Namen bleiben in jeder Sprache unverändert: Rattle, Stampede!, Anthropic.
import { plural } from '../../shared/plural.mjs';

export default {
  language: 'Sprache',
  christmas: 'Weihnachtsdekoration',
  projects: {
    mac: 'Entwickle native Mac-Apps mit Rattle (Beta).',
    heading: 'Open-Source-Projekte rund um Rattle',
    compiler: 'Entdecke den Community-Compiler und finde fertige Builds.',
    packages: 'Finde Pakete für dein Projekt und verwalte Abhängigkeiten.',
    editor: 'Sieh direkt im Editor, welche Beweise noch Arbeit brauchen.',
    exercises: 'Repariere kleine Programme und beweise, dass sie ihre Versprechen halten.',
    more: 'Mehr auf <bdi>Awesome Rattle</bdi>',
  },
  community: {
    invite: 'Hat dir Rattlify gefallen? Ein Stern hilft anderen beim Finden.',
    star: 'Stern auf GitHub',
    follow: 'HiradEmami folgen',
  },

  title: 'Das ist Rattle',
  description:
    'Rattle ist eine Programmiersprache, die dein Programm erst baut, wenn seine Versprechen bewiesen sind. Schau ihr mit vier anderen Sprachen auf einer Brücke zu, stoppe eine Stampede aus Zahlen oder lerne sie im kostenlosen Kurs.',

  first: {
    heading: 'Das ist Rattle',
    about: 'Ein inoffizieller Leitfaden zu Rattle, Anthropics Sprache für Beweise, dass Code seine Versprechen hält.',
    compiler: 'Compiler-Prüfungen und Download',
    bridge: 'Mit der Brücke starten',
    how: 'Wie funktioniert das?',
  },

  tiles: {
    bridge: {
      title: 'Brücke',
      about: 'Fünf Sprachen treffen auf eine fehlende Planke. Sieh, was jede tut.',
      short: 'Eine fehlende Planke',
      go: 'Ansehen',
    },
    game: {
      title: 'Spiel',
      about: 'Stampede! Tippe die Zahlen an, die gegen die Regel verstoßen.',
      short: 'Stampede!',
      go: 'Spielen',
    },
    course: {
      title: 'Kurs',
      about: (n) =>
        plural('de', n, {
          one: `${n} kurze Lektion für alle, die schon einmal etwas Code geschrieben haben.`,
          other: `${n} kurze Lektionen für alle, die schon einmal etwas Code geschrieben haben.`,
        }),
      short: (n) => plural('de', n, { one: `${n} kurze Lektion`, other: `${n} kurze Lektionen` }),
    },
    cheatsheet: {
      title: 'Spickzettel',
      about: 'Schlage Dinge nach oder drucke ihn als Poster oder Mauspad.',
      short: 'Nachschlagen',
      go: 'Öffnen',
    },
  },

  introduction: {
    heading: 'Wie funktioniert das?',
    steps: [
      {
        title: 'Jemand schreibt ein Versprechen',
        text: '„Du bekommst die größere der beiden Zahlen.“ Es ist kurz, sodass ein Mensch prüfen kann, ob das Richtige verlangt wird.',
      },
      {
        title: 'Jemand schreibt den Code und den Beweis',
        text: 'Das kannst du sein oder eine KI. Beides kann lang werden, aber niemand muss jede Zeile lesen.',
      },
      {
        title: 'Der Computer prüft den Beweis',
        text: 'Der Beweis zeigt, dass der Code das Versprechen für jede Zahl hält. <span class="nb">Ein Test probiert nur einige.</span>',
      },
    ],
    example: 'Nur eine Demo. Der Beweis steht in einer anderen Datei.',
    where: ({ bridge = '', game = '', puzzles = '' }) =>
      `Rattle ist ein Experiment, baue damit also noch keine echten Produkte. <strong>Neu hier?</strong> Schau dir zuerst <a href="${bridge}">die Brücke</a> an und spiel dann <a href="${game}">das Spiel</a> oder löse <a href="${puzzles}">acht ruhige Rätsel</a>. Der Kurs und der Spickzettel sind dafür da, selbst Rattle zu schreiben.`,
  },

  footer: 'Diese Seite ist inoffiziell. Anthropic hat sie weder erstellt noch geprüft.',

  script: {
    learn: 'Lernen',
    goOn: 'Weiter',
    proved: '✓ Bewiesen. Du bekommst dein Programm.',
    broken: '✗ Das Versprechen ist gebrochen. Kein Programm.',
    breakIt: 'Code kaputtmachen',
    repairIt: 'Code reparieren',
  },
};
