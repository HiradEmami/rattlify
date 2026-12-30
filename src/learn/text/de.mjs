// Die Texte des Kurses: der Rahmen rund um die Lektionen, die Übersicht und die interaktiven Meldungen.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Rattle lernen',
  description:
    'Ein kostenloser Kurs in Rattle, der Programmiersprache, deren Build erst gelingt, wenn deine Versprechen bewiesen sind. Für Einsteiger, mit Übungen und Quizfragen.',
  language: 'Sprache',

  bar: {
    skip: 'Zur Lektion springen',
    menu: 'Lektionen',
    brand: 'Rattle lernen',
    brandSpoken: 'Rattle lernen: Übersicht',
    overview: 'Übersicht',
    lessons: (n) => plural('de', n, { one: '1 Lektion', other: `${n} Lektionen` }),
  },

  home: {
    compiler: {
      title: 'Wie wir den Code geprüft haben',
      scope:
        'Wir haben die eigenen Beispiele des Kurses mit dem Rattle-Compiler, dem Rust-Compiler oder AnTT geprüft. Manche sollen absichtlich fehlschlagen. Ausschnitte aus der Dokumentation haben wir nur als Text verglichen.',
      report: 'Bericht lesen',
      download: 'Compiler herunterladen',
      source: 'Rattlify hat ihn aus Anthropics unverändertem Quellcode gebaut.',
    },
    title: 'Ein Test prüft eine Eingabe. Ein Beweis deckt alle ab.',
    rattle:
      'Rattle ist eine neue Programmiersprache von Anthropic. Du schreibst auf, was dein Code verspricht, und das Programm wird erst gebaut, wenn diese Versprechen bewiesen sind.',
    course: (lessons, exercises) =>
      `Dieser kostenlose Kurs startet bei null und endet mit deinem eigenen verifizierten Programm. ${lessons} kurze Lektionen, ${exercises} Übungen und keine Videos. Zum Lesen brauchst du etwa 3 Stunden.`,
    bridge: (lessons) =>
      `Die Brücke hat ${lessons} Planken, eine für jede Lektion. Jedes Ziel, das du schließt, legt die nächste Planke.`,

    square: {
      label: 'Ausprobieren: Tests gegen einen Beweis',
      ask: 'Stimmt dieses <code>max</code>? Jeder Punkt im Quadrat ist eine Eingabe, für alle 65.536 Zahlenpaare von 0 bis 255.',
      pick: 'Wähle den Code zum Prüfen',
      runSome: '50 Zufallstests ausführen',
      runAll: 'Jede Eingabe prüfen',
      start: 'Starte mit den Zufallstests. Finden sie den Fehler?',
      x: 'x von 0 bis 255',
      y: 'y von 0 bis 255',
      why: 'Dein Browser kann alle Paare durchprobieren, weil es bei zwei kleinen Zahlen nur 65.536 davon gibt. Zwei 64-Bit-Zahlen haben mehr Paare, als je ein Computer durchprobieren könnte. Deshalb nutzt Rattle stattdessen einen Beweis.',
    },

    learn: {
      title: 'Was du lernst',
      points: [
        'Einen Vertrag laut lesen und erkennen, was er zu versprechen vergaß',
        'Sicheren Code in Rattles Rust-Modus schreiben, ganz ohne Beweise',
        'Mit kurzen Definitionen in AnTT beschreiben, was Code tun soll',
        'Es beweisen und den Computer die Fleißarbeit erledigen lassen',
        'Die eine Tatsache finden, die eine Schleife beweisbar macht',
        'Beurteilen, was ein „verifiziertes“ Programm trotzdem nicht versprechen kann',
      ],
    },
    need: {
      title: 'Was du brauchst',
      paragraphs: [
        'Du solltest schon einmal etwas Code geschrieben haben, egal in welcher Sprache. Du brauchst weder Rust noch höhere Mathematik zu kennen. Du kannst hier alles allein durchs Lesen lernen. Wenn du Rattle selbst ausführen möchtest, brauchst du einen Linux-Rechner und etwas Geduld – <a href="#what-you-need">Abschnitt 2</a> hat die Details.',
        'Rattle ist eine Forschungsvorschau. Seine Entwickler sagen, dass es nicht gepflegt wird und noch nicht für echte Produkte genutzt werden sollte. Die Ideen dahinter werden bleiben.',
      ],
    },

    content: {
      title: 'Kursinhalt',
      allClosed: 'Du hast jedes Ziel geschlossen. Hier bleibt nichts mehr zu beweisen.',
      size: (lessons, minutes) =>
        `${plural('de', lessons, { one: '1 Lektion', other: `${lessons} Lektionen` })}, ${minutes} Min.`,
      minutes: (n) => `${n} Min.`,
      again: 'Von vorn beginnen und alle Ziele wieder öffnen',
    },

    about: {
      title: 'Über diesen Kurs',
      text: 'Dies ist ein inoffizieller Kurs auf Basis von <a href="repo:">Anthropics öffentlichem Repository</a> mit Stand vom 17. Dezember 2026. Ausschnitte haben wir mit den Originaldateien verglichen. Auslassungspunkte markieren weggelassene Zeilen. Für unsere eigenen Beispiele haben wir den aus diesem Quellcode gebauten Rattle-Compiler, den Rust-Compiler oder AnTT verwendet. Jede Kennzeichnung sagt dir, was passiert ist. <a href="#how-to-use">Mehr dazu</a>',
      startPage: 'Zur Startseite',
    },
  },

  sections: {
    start: {
      title: 'Hier anfangen',
      about: 'Was Rattle ist, ein Vertrag, den du heute schon lesen kannst, und was „verifiziert“ wirklich abdeckt.',
      lessons: {
        'what-is-rattle': 'Was Rattle ist',
        'first-contract': 'Lies deinen ersten Vertrag',
        'honest-limits': 'Was „verifiziert“ nicht bedeutet',
        'how-to-use': 'Wie du diesen Kurs nutzt',
      },
    },
    setup: {
      title: 'Deinen Rechner einrichten',
      about:
        'Was du brauchst, wie du den Compiler baust und welche Befehle du täglich nutzt. Überspringe das, wenn du nur lesen willst.',
      lessons: {
        'what-you-need': 'Was du brauchst',
        'build-compiler': 'Den Compiler bauen',
        'first-run': 'Dein erstes verifiziertes Programm',
        'new-project': 'Ein eigenes Projekt anlegen',
        'daily-commands': 'Die Befehle für jeden Tag',
      },
    },
    rust: {
      title: 'Mit normalem Rust starten',
      about:
        'Das Rust, das du brauchst, Ownership einfach erklärt und der Dialekt für Speichersicherheit ohne Beweise.',
      lessons: {
        'rust-basics': 'Das Rust, das du brauchst',
        ownership: 'Ownership und Borrowing',
        'rust-dialect': 'Speichersicherheit ohne Beweise',
        'bank-program': 'Ein ganzes Programm lesen',
        'rust-practice': 'Übung: Keine Panik',
      },
    },
    contracts: {
      title: 'Verträge',
      about:
        'Wie du angibst, was eine Funktion braucht, was sie zurückgibt und ob sie abstürzen oder hängen bleiben darf.',
      lessons: {
        ensures: 'Was eine Funktion verspricht: ensures',
        requires: 'Was eine Funktion braucht: requires',
        'old-new-now': 'Vorher und nachher: now, old und new',
        marks: 'Paniks und Endlosschleifen',
        'more-clauses': 'Weitere Arten von Klauseln',
        'weak-contracts': 'Schwache Verträge',
      },
    },
    specs: {
      title: 'Spezifikationen in AnTT schreiben',
      about: 'Der kleine Teil von AnTT, den Verträge brauchen: Funktionen, Listen, Rekursion und logische Aussagen.',
      lessons: {
        'antt-basics': 'AnTT von null an',
        'values-in-clauses': 'Wie Rattle-Werte im Vertrag aussehen',
        'first-spec': 'Deine erste Spezifikationsdatei',
        'lists-recursion': 'Spezifikationen über Listen',
        propositions: 'Wahre Dinge aussagen',
      },
    },
    proofs: {
      title: 'Deine ersten Beweise',
      about: 'Wie Ziele, Fakten und Antworten funktionieren und wie eine Taktik die Fleißarbeit übernimmt.',
      lessons: {
        'goals-and-answers': 'Ziele, Fakten und Antworten',
        'default-tactic': 'Lass den Computer das machen',
        'which-tactic': 'Welche Taktik wann',
        holes: 'Mit dem Compiler arbeiten: Löcher',
        'prove-macro': 'Ein Fakt einmal festhalten: prove!',
        'prove-min': 'Übung: min verifizieren',
      },
    },
    arithmetic: {
      title: 'Rechnen ohne Überraschungen',
      about: 'Warum jedes Pluszeichen dir eine Frage stellt und drei gute Wege zu antworten.',
      lessons: {
        'every-plus': 'Jedes Plus ist eine Frage',
        'three-answers': 'Drei Wege zu antworten',
        'average-practice': 'Übung: Ein korrekter Durchschnitt',
      },
    },
    loops: {
      title: 'Schleifen',
      about:
        'Die eine Stelle, an der Rattle eine Idee von dir braucht: was während der Schleife wahr bleibt und warum sie endet.',
      lessons: {
        'why-invariants': 'Warum Schleifen deine Hilfe brauchen',
        'count-loop': 'Eine for-Schleife, Schritt für Schritt',
        'while-measure': 'while-Schleifen und Maße',
        induction: 'Lemmas durch Induktion',
        'loop-practice': 'Übung: Die Invariante finden',
      },
    },
    ownership: {
      title: 'Ownership im Detail',
      about:
        'Bei Werten, die ihren Geltungsbereich verlassen, ist Rattle strenger als Rust. Hier erfährst du warum und wie du damit umgehst.',
      lessons: {
        'linear-types': 'Linear, Drop und Copy',
        consuming: 'Einen Wert aufbrauchen',
        'mut-contracts': 'Verträge für veränderliche Werte',
      },
    },
    types: {
      title: 'Typen, die Versprechen halten',
      about: 'Lege eine Regel einmal für einen Typ fest und lass jede Methode sich darauf verlassen.',
      lessons: {
        'invariants-models': 'Invarianten und Modelle',
        'ghost-traits': 'Traits mit einer Spezifikation',
        'generics-closures': 'Generics und Closures',
      },
    },
    advanced: {
      title: 'Ein Rundgang durch die fortgeschrittenen Teile',
      about: 'Dateien, Threads, Async, Kommazahlen und rohe Zeiger. Fürs Erste reicht es, sie wiederzuerkennen.',
      lessons: {
        'io-contracts': 'Versprechen über Ein- und Ausgabe',
        'threads-locks': 'Threads und Sperren',
        'async-cancel': 'Async und Abbruch',
        'floats-simd': 'Kommazahlen und schnelle Vektoren',
        'unsafe-code': 'Rohe Zeiger und Beweise von Hand',
      },
    },
    trouble: {
      title: 'Wenn es nicht klappt',
      about: 'Wie du Fehlermeldungen liest, und eine ruhige Routine für Ziele, die nicht schließen wollen.',
      lessons: {
        'read-errors': 'Eine Fehlermeldung lesen',
        'open-goals': 'Eine Routine für offene Ziele',
        'error-table': 'Häufige Probleme und ihre Lösungen',
      },
    },
    trust: {
      title: 'Was „verifiziert“ wirklich bedeutet',
      about: 'Worauf du dich trotzdem verlassen musst und wie ein echter Beweis dich täuschen kann.',
      lessons: {
        'trusted-base': 'Worauf du noch vertrauen musst',
        misleading: 'Verträge, die in die Irre führen',
        'axioms-and-ffi': 'Axiome und fremder Code',
      },
    },
    project: {
      title: 'Abschlussprojekt: sift',
      about:
        'Baue ein vollständiges verifiziertes Crate von der Idee bis zum letzten Beweis und schau dir dann zwei große echte an.',
      lessons: {
        'capstone-brief': 'Die Aufgabe und der Plan',
        'capstone-code': 'Verträge, Spezifikation und Code',
        'capstone-invariants': 'Die Invarianten',
        'capstone-proof': 'Die Beweise – und wie man sie bricht',
        'case-studies': 'Zwei echte Programme',
      },
    },
    finish: {
      title: 'Abschluss',
      about: 'Teste dich selbst und behalte den Spickzettel und das Glossar für später.',
      lessons: {
        'final-quiz': 'Abschlussquiz',
        'cheat-sheet': 'Spickzettel',
        glossary: 'Glossar',
        'next-steps': 'Wie es weitergeht',
      },
    },
  },

  lesson: {
    section: (n, title) => `Abschnitt ${n}: ${title}`,
    goal: (goal) => `<b>Ziel:</b> ${goal}`,
    notTranslated: 'Niemand hat diese Lektion bisher übersetzt, deshalb steht sie hier auf Englisch.',
    table: 'Tabelle',
    hint: 'Tipp zeigen',
    solution: 'Lösung zeigen',
    quiz: 'Teste dich',
    finalQuiz: 'Die Fragen',
    check: 'Antwort prüfen',
    answer: 'Antwort',
    done: 'Dieses Ziel als geschlossen markieren',
    cite: 'Zitat kopieren',
    credit: 'Bei langen Ausschnitten bitte Quelle angeben',
    links: 'Vorherige und nächste Lektion',
    previous: 'Zurück',
    next: 'Weiter',
    backTo: 'Zurück zu',
    overview: 'Kursübersicht',
  },

  code: {
    terminal: 'Terminal',
    output: 'Ausgabe',
    error: 'Fehlermeldung',
    goal: 'Ein offenes Ziel',
    signs: 'Zeichen',
    fromRepository: 'Aus dem Repository',
    notCompiled: {
      line: 'Kursbeispiel, nicht kompiliert',
      more: 'Für diesen Kurs geschrieben. Es wurde nicht kompiliert.',
    },
    runsAsRust: {
      line: 'Als Rust für diesen Kurs ausgeführt',
      more: 'Als normales Rust kompiliert und ausgeführt, nicht mit dem Rattle-Compiler.',
    },
    rustRefuses: { line: 'Rust lehnt dies ab' },
    checkedByRattle: {
      line: 'Mit dem Rattle-Compiler geprüft',
      more: 'Für diesen Kurs geschrieben. Der Rattle-Compiler hat es samt Beweisen gebaut.',
    },
    checkedByRattleInContext: {
      line: 'Mit dem Rattle-Compiler geprüft, im Kontext',
      more: 'Für diesen Kurs geschrieben. Der Rattle-Compiler hat es samt Beweisen in einem kleinen Crate gebaut, das ergänzt, was dieser Ausschnitt weglässt.',
    },
    rattleRefuses: {
      line: 'Rattle lehnt dies ab',
      more: 'Für diesen Kurs geschrieben. Der Rattle-Compiler lehnt es aus dem Grund ab, den die Lektion nennt.',
    },
    checkedByAntt: { line: 'Mit AnTT geprüft', more: 'Für diesen Kurs geschrieben. AnTT akzeptiert es.' },
    checkedByAnttInContext: {
      line: 'Mit AnTT geprüft, im Kontext',
      more: 'Für diesen Kurs geschrieben. AnTT akzeptiert es mit den nötigen Imports.',
    },
    builtByBazel: {
      line: 'Mit Bazel und dem Rattle-Compiler gebaut',
      more: 'Für diesen Kurs geschrieben. Bazel hat das Projekt, zu dem diese Datei gehört, mit dem Rattle-Compiler gebaut.',
    },
  },

  script: {
    pageTitle: (lesson) => `${lesson} | Rattle lernen`,

    dark: 'Dunkler Modus',
    light: 'Heller Modus',
    plain: 'Schlichtes Design',
    canyon: 'Canyon-Design',

    progress: (closed, all) => `${closed} von ${all}<span> Zielen geschlossen</span>`,
    goalClosed: 'Ziel geschlossen:',
    closeGoal: 'Dieses Ziel schließen und weiter',
    closeLastGoal: 'Dieses Ziel schließen',
    reopenGoal: 'Dieses Ziel wieder öffnen',
    reopenAll: 'Alle Ziele wieder öffnen? Dein Fortschritt in diesem Kurs wird gelöscht.',

    start: 'Mit der ersten Lektion starten',
    goOn: (lesson) => `Weiter: ${lesson}`,
    openCheatSheet: 'Spickzettel öffnen',

    copy: 'Kopieren',
    copied: 'Kopiert',
    copyYourself: 'Text zum Kopieren markieren',

    quiz: {
      choose: 'Wähle zuerst eine Antwort.',
      right: 'Richtig.',
      wrong: 'Nicht ganz. Probier eine andere.',
      soFar: (right, left) => `${right} beim ersten Versuch richtig. Offene Fragen: ${left}.`,
      good: (right, all) => `${right} von ${all} beim ersten Versuch richtig. Das sitzt.`,
      again: (right, all) =>
        `${right} von ${all} beim ersten Versuch richtig. Schau dir die Lektionen zu den verfehlten Fragen noch einmal an und probier es erneut.`,
    },
    sign: { ask: '?', yes: 'Ja', no: 'Nein' },

    square: {
      picture: (status) => `Eine Karte aller Eingaben von max. ${status}`,
      untried: 'Es wurde noch keine Eingabe probiert.',
      newCode: 'Neuer Code. Es wurde noch nichts probiert.',
      checking: 'Prüfe…',
      somePassed: (tried, percent) =>
        `${tried.toLocaleString('de')} Eingaben probiert, und alle haben bestanden. Das sind ${percent} % des Quadrats. Stimmt der Code?`,
      someFailed: (wrong, tried, x, y, result) =>
        `${wrong.toLocaleString('de')} von ${tried.toLocaleString('de')} Eingaben lieferten ein falsches Ergebnis. Zum Beispiel ergab max(${x}, ${y}) den Wert ${result}.`,
      allPassed: 'Das Versprechen gilt für alle 65.536 Eingaben.',
      oneFailed: (x, y, result) =>
        `Das Versprechen scheitert bei 1 von 65.536 Eingaben: max(${x}, ${y}) ergab ${result}.`,
      manyFailed: (wrong, x, y, result) =>
        `Das Versprechen scheitert bei ${wrong.toLocaleString('de')} Eingaben. Zum Beispiel ergab max(${x}, ${y}) den Wert ${result}.`,
    },
  },
};
