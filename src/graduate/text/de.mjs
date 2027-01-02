export default {
  project: {
    title: 'Baue deine erste eigene App',
    beta: 'Beta · Auf macOS 27 getestet',
    intro:
      'Baue einen Teetimer für den Mac. Beweise mit Rattle, dass der Countdown richtig zählt, und teste das in Rust geschriebene Fenster separat.',
    setup:
      'Du brauchst einen Mac mit Apple-Chip, Rust und die Xcode-Befehlszeilenwerkzeuge. Für den Beweis brauchst du außerdem Docker Desktop.',
    question: 'Was passiert, wenn der Timer bei null noch einmal tickt?',
    answer:
      'Er versucht, von 0 noch 1 abzuziehen. Ein vorzeichenloser Zähler kann −1 nicht speichern. Ziehe nur dann 1 ab, wenn noch Zeit übrig ist.',
    open: 'Timer bauen (auf Englisch)',
  },
  title: 'Abschlusszertifikat',
  description: 'Erreiche alle # Lernziele, um dein Rattlify-Zertifikat zu erhalten.',
  open: 'Zertifikat ansehen',
  goals: 'Lernziele',
  resume: 'Weiterlernen',
  ready: 'Du hast den Kurs abgeschlossen!',
  name: 'Dein Name',
  privacy: 'Dein Name erscheint auf dem Zertifikat. Rattlify speichert ihn nicht.',
  sample: 'Vorschau',
  heading: 'Abschlusszertifikat',
  award: 'Verliehen an',
  statement: 'Für den Abschluss aller # Lektionen des Programmierkurses für Rattle.',
  issued: 'Ausgestellt am',
  record: 'Lernfortschritt nach eigenen Angaben',
  save: 'Herunterladen',
  error: 'Der Download ist fehlgeschlagen. Versuche, diese Seite zu drucken.',
};
