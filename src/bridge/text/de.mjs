// Alle Texte der Seite „Fünf Sprachen, eine Brücke“ auf Deutsch.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Fünf Sprachen, eine Brücke',
  description:
    'Schicke fünf Programmiersprachen über eine Brücke mit einer fehlenden Planke und sieh zu, was jede tut.',
  language: 'Sprache',
  chooseLanguage: 'Sprache wählen',

  bridge: {
    title: 'Fünf Programmiersprachen gehen auf eine Brücke',
    intro:
      'Die Brücke ist eine Liste aus fünf Dingen, eins auf jeder Planke. Wähle eine Planke oder fahre über sie hinweg und schau zu. Planke 6 gibt es nicht.',
    shortIntro: 'Die Brücke ist eine Liste mit fünf Dingen. Planke 6 fehlt.',
    rattle:
      'Die neue heißt Rattle. Dort musst du beweisen, dass der Code hält, was er verspricht – sonst wird nie ein Programm daraus.',
    sendEveryone: 'Alle schicken zu Planke',
    hint: 'Fahre über die Planken oder wische über das Bild.',
    realLife:
      'Das passiert im echten Leben. 2014 tat ein Fehler namens <a href="heartbleed">Heartbleed</a> genau das, was C hier tut: Er las über das Ende seiner Daten hinaus. So konnten Angreifer Passwörter und geheime Schlüssel spurlos aus Webservern ziehen.',

    plank: (n) => `Planke ${n}`,
    missingPlank: 'Planke 6, fehlt',

    found: (n) => `Planke ${n} ist da. Überhaupt kein Problem.`,
    foundWithProof: (n) => `Bewiesen, dass Planke ${n} existiert, dann hinüber. Gleiche Antwort, späterer Start.`,

    missing: {
      ts: 'Spaziert einfach über dünne Luft. Kein Fehler. Es sagt nur „hier ist nichts“, und alles danach geht still schief.',
      py: 'Fällt, und ein Netz fängt es auf. Du merkst es erst, während das Programm läuft.',
      rs: 'Steigt voll in die Eisen und stoppt. Du merkst es erst, während das Programm läuft.',
      c: 'Schlafwandelt ins Nachbarhaus und nimmt mit, was dort liegt. Kein Fehler.',
      ra: '„Gibt es Planke 6? Beweis es“, sagt das Tor. Niemand kann es, also wird das Programm nie gebaut.',
    },
    wontBuild: 'Baut nicht',

    prove: 'Beweisen',
    proved: 'Bewiesen',

    spoken: (name, result, sentence) => `${name}: ${result}. ${sentence}`,
    allFound: (n, value) => `Planke ${n}: Alle fünf kommen mit ${value} zurück.`,
    allMissing: 'Planke 6: TypeScript, undefined; Python, IndexError; Rust, panicked; C, 1234; Rattle, Baut nicht.',

    soundOn: 'Ton einschalten',
    soundOff: 'Ton ausschalten',
  },

  counter: {
    title: 'Dem Mautzähler sind die Zahlen ausgegangen',
    small:
      'Ein kleiner Zähler endet bei 255. C, Rust und Rattle nutzen hier so einen, und er ist voll. Python und TypeScript zählen standardmäßig viel weiter. Jetzt kommt noch ein Wanderer.',
    big: 'Jetzt bekommen alle einen großen Zähler, eingestellt auf 9.007.199.254.740.992. Ab dieser Zahl können TypeScripts normale Zahlen nicht mehr um eins weiterzählen.',

    add: 'Noch einen rein',
    again: 'Nochmal zeigen',
    tryBig: 'Riesige Zahl testen',
    trySmall: 'Zurück zu 255',

    waiting: 'Wartet am Tor.',
    prove: 'Beweis es',
    testVersion: 'Test',
    finishedVersion: 'Fertig',

    withSmall: {
      ts: { result: 'zählt weiter', why: 'Seine normalen Zahlen reichen weit über 255 hinaus.' },
      py: { result: 'zählt weiter', why: 'Seinen ganzen Zahlen geht nie der Platz aus.' },
      rs: {
        result: 'kommt drauf an',
        why: 'Die Testversion stoppt mit einem Fehler. Die fertige Version springt zurück auf null.',
      },
      c: { result: 'zurück auf null', why: 'Der Zähler läuft über und niemand erfährt davon.' },
      ra: { result: 'baut nicht', why: 'Für einen weiteren ist kein Platz, also wird das Programm nie gebaut.' },
    },
    withBig: {
      ts: { result: 'blieb stehen', why: 'Diese Zahl und die nächste sehen für es gleich aus. Kein Fehler.' },
      py: { result: 'richtig', why: 'Seine Zahlen wachsen so groß, wie sie müssen.' },
      rs: { result: 'richtig', why: 'Mit einem größeren Zähler.' },
      c: { result: 'richtig', why: 'Mit einem größeren Zähler.' },
      ra: { result: 'richtig', why: 'Mit einem größeren Zähler, nach dem Beweis, dass die Summe passt.' },
    },
    named: (name, result) => `${name}: ${result}`,
    spoken: (name, result) => `${name}: ${result}.`,
  },

  judge: {
    title: 'Nichts stürzt ab, und die Antwort ist falsch',
    wrong:
      'Der Auftrag lautet, die größere Zahl zu krönen. Hier ist x gleich 3 und y gleich 7, aber im Code steht: Wenn x kleiner als y ist, antworte x. Ups. Jemand hat die beiden Antworten vertauscht. Zieh die Krone auf den anderen Kaktus, um es zu reparieren.',
    right:
      'Der Auftrag lautet, die größere Zahl zu krönen. Hier ist x gleich 3 und y gleich 7, und jetzt steht im Code: Wenn x kleiner als y ist, antworte y. Die Krone sitzt auf der 7. Zieh sie zurück, um den Fehler nochmal zu sehen.',
    withMistake: 'Mit dem Fehler',
    corrected: 'Korrigiert',
    drawing:
      'Zwei Kakteen, ein kleiner mit der Beschriftung 3 und ein großer mit der Beschriftung 7, und eine goldene Krone.',

    no: 'Nö',
    sign: (name, answer) => `${name} hält hoch: ${answer}`,
    wrongVerdict:
      'Vier Richter krönen den kleinen. Das Programm lief, nichts stürzte ab und niemand wurde gewarnt. Nur Rattle weigert sich. Jemand hatte ein Versprechen aufgeschrieben – „die Antwort ist die größere Zahl“ – und der Code bricht es.',
    rightVerdict:
      'Vertauscht man die beiden Antworten zurück, sind sich alle fünf bei der 7 einig. Rattle prüft den Code erneut gegen das Versprechen, und diesmal wird das Programm gebaut.',
  },

  stars: {
    title: 'Einer dieser 65.536 Sterne ist ein Fehler',
    intro:
      'Jeder Stern ist ein Zahlenpaar, das du diesem kleinen Stück Code geben könntest, von 0 und 0 bis 255 und 255. Diesmal stimmt es für jedes Paar außer einem. Ein Test prüft einen Stern. Wische über den Himmel, um die berührten Sterne zu testen, und versuche ihn zu finden.',
    oneTest: '1 Test',
    hundredTests: '100 Tests',
    prove: 'Beweisen',
    again: 'Neu verstecken',
    drawing: 'Ein Nachthimmel mit 65.536 Sternen. Jeder Stern steht für ein mögliches Eingabepaar.',

    noTests: 'Noch keine Tests ausgeführt.',
    newBug: 'Ein neuer Fehler versteckt sich. Noch keine Tests ausgeführt.',
    share: (part, digits) =>
      part.toLocaleString('de', { style: 'percent', minimumFractionDigits: digits, maximumFractionDigits: digits }),
    oneTested: (x, y, answer, tests, share) =>
      `Die größere Zahl aus ${x} und ${y}? Es sagte ${answer}. Richtig. Du hast ${tests.toLocaleString('de')} von 65.536 geprüft, also ${share}.`,
    hundredTested: (tests, share) =>
      `100 Zufallstests, alle richtig. Du hast ${tests.toLocaleString('de')} von 65.536 geprüft, also ${share}. Der Fehler ist noch da draußen.`,
    rubbed: (tests, share) =>
      plural('de', tests, {
        one: `1 Test, richtig. Das sind ${share} des Himmels. Der Fehler ist noch da draußen.`,
        other: `${tests.toLocaleString('de')} Tests, alle richtig. Das sind ${share} des Himmels. Der Fehler ist noch da draußen.`,
      }),
    found: (tests) =>
      plural('de', tests, {
        one: 'Mit Glück schon nach 1 Test gefunden!',
        other: `Mit Glück nach ${tests.toLocaleString('de')} Tests gefunden!`,
      }),
    unlikely: 'Die Chancen standen gewaltig gegen dich.',
    bug: (x, y, wrong) => `Die größere aus ${x} und ${y}?<br>Es sagte ${wrong}. Falsch!`,
    proving: 'Beweise: jeden Stern auf einmal.',
    proofFails:
      'Der Beweis scheitert, also wird das Programm nie gebaut. Ein Computer könnte alle 65.536 Sterne auch im Nu durchprobieren, aber größere Zahlen ergeben viel zu viele Paare. Ein Beweis deckt alle ab. Der schwere Teil: Jemand musste das Versprechen und den Beweis schreiben.',
  },

  when: {
    title: 'Wann erfährst du es?',
    intro:
      'Dieselben drei Fehler, sortiert nach dem Moment, in dem dir jemand Bescheid sagt. Die ungültige Zahl taucht erst auf, während das Programm läuft – genau wie deine Wahl der Planke.',
    mistake: 'Der Fehler',
    before: 'Vor dem Start',
    during: 'Während es läuft',
    never: 'Niemand sagt es dir',
    spokenBefore: 'Vor dem Start:',
    spokenDuring: 'Während es läuft:',
    spokenNever: 'Niemand sagt es dir:',
    plank: { title: 'Die fehlende Planke', text: 'Eintrag 6 aus einer Liste mit fünf Dingen verlangen.' },
    counter: {
      title: 'Der volle Zähler',
      text: '1 zu 255 addieren. Python und TypeScript zählen einfach bis 256 weiter, dort ist es also kein Fehler.',
    },
    crown: {
      title: 'Die falsche Krone',
      text: 'Code, der fehlerfrei läuft und die kleinere Zahl wählt. Rattle fängt ihn nur ab, weil jemand das Versprechen aufgeschrieben hat. Ein Test hätte ihn in den anderen finden können, aber hier hat niemand einen geschrieben.',
    },
    testVersion: 'Testversion',
    finishedVersion: 'fertige Version',
    noOne: 'Niemand',
    others:
      'Wir haben drei Fehler gewählt, die oft durchschlüpfen. TypeScript und Rust fangen viele andere schon vor dem Start ab, etwa wenn Text und Zahlen verwechselt werden. Und wenn du die falsche Zahl direkt in den Code schreibst, weigert sich auch Rust, ihn zu bauen.',
    honest:
      'Wir haben alle fünf Sprachen selbst ausgeführt. Für Rattle haben wir seinen Compiler aus Anthropics Quellcode gebaut und ihm die drei Fehler gegeben. Er hat jeden abgelehnt. Rattle stammt von Anthropic.',
  },

  price: {
    title: 'Warum nutzt dann nicht jeder Rattle?',
    intro:
      'Weil Beweisen Arbeit ist und weil Rattle ein Experiment ist. Seine Entwickler sagen, dass es bekannte Schwachstellen hat, nicht gepflegt wird und niemand es für echte Produkte nutzen sollte. Unten steht der Code, der die größere Zahl wählt. Die Rattle-Version ist das Beispiel aus dem eigenen Leitfaden, hier in seine vier Teile gegliedert.',
    hours: '4–6 Std.',
    hoursText:
      'um Rattle aus dem Quellcode zu bauen. Du kannst diesen Schritt mit <a href="compiler">Rattlifys Download für x86-64 Linux</a> überspringen.',
    computersText:
      'Art von Computer, auf der seine Programme laufen: ein 64-Bit-PC mit Linux. Kein Windows, kein Mac, keine Smartphones. Die anderen laufen fast überall.',
    packagesText:
      'öffentliche Sammlungen fertiger Bausteine, die Programmierer Pakete nennen. Die anderen vier haben riesige davon.',
    lines: (name, n) => plural('de', n, { one: `${name}, 1 Zeile`, other: `${name}, ${n} Zeilen` }),
    parts: {
      code: 'Der Code',
      promise: 'Das Versprechen, das er gibt',
      meaning: 'Was „larger“ bedeutet',
      proof: 'Der Beweis, dass er es hält',
    },
  },

  pick: {
    title: 'Wen solltest du hinüberschicken?',
    intro:
      'Rattle ist hier die einzige Sprache, die alle drei Fehler stoppt, bevor das Programm existiert. Der Preis: Jemand muss das Versprechen und den Beweis schreiben, und Rattle ist noch nur ein Experiment.',
    cards: {
      ts: 'Websites und Web-Apps. Es wird zu JavaScript, das jeder Browser ausführt, und fängt Verwechslungen schon beim Tippen ab.',
      py: 'Skripte, Daten und KI. Der schnellste Weg von einer Idee zu etwas, das funktioniert.',
      rs: 'Schnelle Software, die sicher bleiben muss und heute schon von echten Menschen genutzt wird.',
      c: 'Winzige Geräte, Betriebssysteme und die gewaltige Menge an Code, die bereits darin geschrieben wurde.',
      ra: 'Zum Lernen und Ausprobieren. Wenn KI den Code schreibt, kann ein Beweis ihn prüfen. Nicht für echte Produkte verwenden.',
    },
  },

  footer: {
    start: 'Zur Startseite',
    title: 'Wie das geprüft wurde',
    notes: [
      'Wir haben die Fehler am 18. Dezember 2026 wirklich ausgeführt, mit Python 3.12, Node 24 (für TypeScript), Rust 1.100 und clang 19 (für C). Die ungültige Zahl kam von außen, während jedes Programm lief. Die Ergebnisse auf dieser Seite sind genau das, was herauskam. In C kann das Lesen über das Ende hinaus alles Mögliche tun: Hier gab es die direkt daneben gespeicherte Zahl zurück, an einem anderen Tag könnte es abstürzen.',
      'Wir haben Rattle am 29. Dezember 2026 wirklich ausgeführt, mit einem Compiler, den wir aus Anthropics Quellcode gebaut haben. Wir haben jeden der drei Fehler als kleines Programm in Rattle geschrieben. Der Compiler hat alle drei abgelehnt und jedes gebaut, sobald der Fehler behoben war. <a href="checked">Der Bericht</a> enthält die eigenen Worte des Compilers. Alles Weitere, was diese Seite über Rattle sagt, stammt aus <a href="guide">seinem Leitfaden</a>, <a href="reference">seiner Referenz</a> und <a href="trust">seiner Liste dessen, worauf man vertrauen muss</a>.',
      'Alles hier nutzt die Standardeinstellungen jeder Sprache. Es gibt strengere Optionen. TypeScript kann fehlende Listeneinträge vor dem Start melden, und die Konfigurationsdatei, die es für neue Projekte anlegt, schaltet das inzwischen ein. Die Werkzeuge zum Bauen von C haben Prüfmodi. Rusts Testversion (Debug) stoppt bei einem vollen Zähler, und seiner fertigen Version (Release) lässt sich dasselbe vorschreiben.',
      'Rattle hat auch einen lockereren, Rust-ähnlichen Modus. Dort stoppt ein fehlender Listeneintrag oder ein voller Zähler das Programm erst, während es läuft.',
      'Für Rust gibt es eigene Beweiswerkzeuge (Verus, Kani) und ebenso für C (Frama-C).',
      'Ein Beweis deckt nur das ab, was jemand aufgeschrieben hat. Ist das Versprechen falsch, ist auch das bewiesene Programm falsch.',
      'Diese Seite ist inoffiziell. Anthropic, das Unternehmen hinter Rattle, hat sie weder erstellt noch geprüft.',
    ],
  },
};
