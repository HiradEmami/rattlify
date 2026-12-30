// Alle Texte des Spickzettels. Code in Backticks (`…`), Dateinamen, Rattle, AnTT und Zeichen wie ≡ bleiben unverändert.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Rattle-Spickzettel',
  description:
    'Die Sprache Rattle an einem Ort: Versprechen, Markierungen, Logik, Taktiken, Schleifen, Befehle, häufige Fehler und Zeichen zum Kopieren. Zum Ausdrucken gemacht.',
  languages: 'Sprachen',

  top: {
    heading: 'Rattle-Spickzettel',
    intro: 'Was du immer wieder nachschlägst, an einem Ort. Lass ihn beim Arbeiten offen oder nimm ihn mit.',
    startPage: 'Startseite',
    download: 'PDF laden',
    posters: 'Poster oder Mauspad',
  },

  bar: {
    find: 'Suche',
    parts: 'Teile',
    example: 'z. B.: schleife',
    showEverything: 'Alles zeigen',
    closest: 'Nichts hier enthält alle diese Wörter. Das kommt am nächsten:',
  },

  groups: { 'write-it': 'Schreiben', 'say-it': 'Formulieren', 'prove-it': 'Beweisen', 'build-it': 'Bauen' },

  lesson: 'Lektion',
  lessonAbout: (part) => `Lektion: ${part}`,
  copy: 'Kopieren',

  parts: {
    'one-function-three-files': {
      title: 'Eine Funktion, drei Dateien',
      search:
        'beispiel beispiele hallo welt erste einfach einsteiger anfänger grundlagen anfang zusammen spec specs spezifikation beweis max maximum',
      notes: {
        threeFiles:
          'Der Code, was du versprichst, und der Beweis. Diese eine Zeile lässt eine Taktik jedes Ziel versuchen. Bleibt eines offen, beweist du es von Hand. Das offizielle Beispiel macht das für `max` ohne diese Zeile.',
      },
    },

    promises: {
      title: 'Versprechen',
      search:
        'vertrag verträge versprechen klausel klauseln spec specs spezifikation garantie vorbedingung nachbedingung bedingung prüfung contract promise',
      rows: {
        requires: {
          says: 'Wer die Funktion aufruft, beweist P.',
          search: 'vorbedingung vorher eingabe argument bedingung precondition',
        },
        ensures: {
          says: 'Q ist wahr, wenn die Funktion zurückkehrt.',
          search: 'nachbedingung nachher ausgabe rückgabe ergebnis postcondition',
        },
        ensuresWithName: { says: 'Dasselbe, mit einem eigenen Namen.' },
        panicsOnlyIf: { says: 'Kann nur eine Panik auslösen, wenn P wahr ist.', search: 'panik panic absturz crash' },
        totalIf: { says: 'Endet garantiert, wenn P wahr ist.', search: 'terminierung terminiert endet abbruch fertig' },
        ghost: {
          says: 'Ein Wert, den nur Verträge sehen. Der Aufrufer wählt ihn.',
          search: 'variable parameter geist',
        },
        prove: {
          says: 'Im Rumpf: beweise P hier und nutze es weiter unten.',
          search: 'assert zusicherung fakt tatsache schritt',
        },
      },
      notes: {
        order:
          'Alle außer `prove!` stehen zwischen Signatur und Rumpf, in beliebiger Reihenfolge. Du kannst mehrere `requires` und `ensures` haben. Geht eine Klausel über mehrere Zeilen, beginnt sie unter ihrem `{`.',
      },
    },

    'marks-above-a-function': {
      title: 'Markierungen über Funktionen',
      search: 'markierung markierungen attribut attribute annotation tag',
      rows: {
        noMark: {
          code: '// keine Markierung',
          says: 'Darf eine Panik auslösen oder ewig laufen, aber der Speicher bleibt sicher. Kann nichts ausgeben, außer das Crate hat `#![dialect(Rust)]`.',
        },
        neverPanics: { says: 'Löst keine Panik aus.', search: 'panik panic absturz sicher' },
        total: { says: 'Keine Panik, und sie endet.', search: 'terminierung terminiert endet endlos ewig' },
        unconfined: {
          says: 'Darf mit `println!` ausgeben, Dateien lesen und beenden.',
          search: 'ausgabe drucken eingabe io hallo datei',
        },
        totalFile: { says: 'Ganz oben in der Hauptdatei: Alle Funktionen sind total.' },
        partial: { says: 'Diese Funktion muss nicht total sein, selbst unter `#![total]`.' },
        deriveDrop: {
          says: 'An einem Typ: Seine Werte dürfen verworfen werden. Ohne das muss jeder aufgebraucht werden.',
          search: 'zerstören freigeben speicher löschen unbenutzt linear',
        },
      },
    },

    'names-in-a-contract': {
      title: 'Namen in einem Vertrag',
      search: 'name namen variable variablen wert werte',
      rows: {
        result: {
          says: 'Was die Funktion zurückgibt. Teile eines Paars sind `result.0` und `result.1`.',
          search: 'rückgabe ergebnis ausgabe return',
        },
        value: { says: 'Der Wert selbst, wenn es kein `&` ist.' },
        now: { says: 'Worauf ein `&` zeigt.', search: 'referenz zeiger ausleihe borrow dereferenzieren' },
        old: {
          says: 'Worauf ein `&mut` beim Aufruf zeigte.',
          search: 'alt vorher zuvor veränderlich referenz ausleihe mutable',
        },
        new: { says: 'Was dort steht, wenn die Ausleihe endet.', search: 'neu nachher geändert veränderlich referenz' },
        length: {
          says: 'Wie lang eine Liste ist, nie `xs.len()`. Bei einem `&` schreibst du `length xs.now`.',
          search: 'länge len größe anzahl elemente vec vektor array slice',
        },
        specs: { says: 'Dein eigenes `f` aus `specs/Lib.antt`.' },
        types: { says: 'Die Konstante `LIMIT` in deinem Code.', search: 'const konstante' },
        quoted: {
          says: 'Ein Parameter, der wie ein AnTT-Wort heißt, etwa data, open oder record.',
          search: 'reserviert schlüsselwort anführungszeichen keyword',
        },
      },
    },

    'what-a-contract-sees': {
      title: 'Was ein Vertrag sieht',
      search: 'typ typen zahl zahlen ganzzahl ganzzahlen art umwandeln',
      rows: {
        unsigned: {
          says: 'ℕ, die Zahlen ab 0. Achtung: `3 - 5` ist 0.',
          search: 'ganzzahl vorzeichenlos natürlich minus negativ unsigned',
        },
        signed: {
          says: 'ℤ, mit eigenen Zeichen: `x <ℤ pos 100`, `x +ℤ pos 1`.',
          search: 'ganzzahl int vorzeichenbehaftet negativ minus signed',
        },
        bool: { says: 'Bool, ein Wert. Schreibe `result ≡ true`.', search: 'boolesch wahr falsch boolean' },
        list: {
          says: 'Eine Liste. Bei einem `&` hängst du `.now` an.',
          search: 'array arrays vektor slice listen element elemente',
        },
        string: { says: 'Eine Liste seiner Bytes. Bei einem `&` hängst du `.now` an.', search: 'strings text zeichen' },
        pair: { says: 'Ein Paar mit `.0` und `.1`.', search: 'tupel tuple' },
        box: { says: 'Einfach das T.', search: 'zeiger heap pointer' },
      },
    },

    'saying-it-in-logic': {
      title: 'Logik formulieren',
      search: 'logik formel formeln aussage mathe mathematik',
      rows: {
        equal: { says: 'Sie sind gleich.', search: 'gleichheit identisch' },
        notEqual: { says: 'Sie sind ungleich.', search: 'verschieden ungleichheit' },
        less: {
          says: 'Kleiner als. Höchstens. Für „mindestens“ dreh es um: `b ≤ a`.',
          search: 'kleiner größer mehr weniger mindestens vergleich vergleichen zwischen zahl zahlen',
        },
        and: { says: 'A und B.', search: 'und beide konjunktion' },
        or: { says: 'A oder B.', search: 'oder entweder disjunktion' },
        implies: { says: 'Wenn A, dann B.', search: 'wenn impliziert implikation falls' },
        not: { says: 'A ist falsch.', search: 'nicht negation' },
        forAll: {
          says: 'P ist für jede Zahl i wahr.',
          search: 'alle jeder jede jedes für alle element elemente allquantor quantor forall',
        },
        exists: {
          says: 'Es gibt eine Zahl i, für die P wahr ist.',
          search: 'existiert es gibt mindestens ein element elemente existenzquantor quantor exists',
        },
        trueAndFalse: { says: 'Immer wahr. Nie wahr.' },
      },
    },

    'antt-the-language-of-specs': {
      title: 'AnTT, die Sprache für Specs',
      search: 'spec specs spezifikation syntax sprache',
      rows: {
        call: { says: 'Ruft f mit x und y auf, ohne Kommas.', search: 'aufruf argument argumente funktion' },
        brackets: { says: 'Längere Eingaben kommen in Klammern.' },
        spaces: { says: 'Leerzeichen zählen. `a+b` ist ein einziger Name.' },
        lambda: { says: 'Eine kleine Funktion ohne Namen.', search: 'lambda anonym closure' },
        cond: { says: 'a, wenn der Test wahr ist, sonst b.', search: 'if else wenn sonst bedingung' },
        compare: {
          says: 'Kleiner als, höchstens und gleich, als Bool.',
          search: 'vergleich vergleichen kleiner zahl zahlen',
        },
        cons: { says: 'Eine Liste, die mit x beginnt.', search: 'cons kopf anfang rest' },
        append: {
          says: 'Verbindet zwei Listen. Achte auf die Leerzeichen in `[ x ]`.',
          search: 'anhängen verbinden verketten hinzufügen push ende append concat',
        },
        elim: { says: 'Prüft jeden Fall, wie `match`.', search: 'fälle muster pattern wenn' },
        abbrev: {
          says: 'Beginnt eine Definition, die Verträge nutzen und Beweise aufklappen können.',
          search: 'definieren definition funktion',
        },
        importInSpecs: { says: 'Imports. In einer `.antt`-Datei braucht selbst ℕ einen.', search: 'import' },
        importInCode: { says: 'Imports in einer `.rt`-Datei.', search: 'import' },
        importNumbers: { says: 'Zahlen und ihre Zeichen. `◌` markiert, wo eine Eingabe steht.', search: 'import plus' },
        importLength: {
          says: 'Nicht aus `std.List`, weil jenes nicht in Verträge passt.',
          search: 'import länge len größe',
        },
      },
    },

    'rattle-asks-for-a-proof-here': {
      title: 'Hier verlangt Rattle Beweise',
      searchFirst: 'beweis beweise beweisen prove proof',
      search: 'überlauf overflow panik panic absturz ganzzahl zahl zahlen automatisch pflicht ziel ziele',
      rows: {
        arithmetic: {
          says: 'Das Ergebnis passt in den Typ, kein Überlauf. Dasselbe gilt für `-a`.',
          search: 'überlauf unterlauf overflow underflow zu groß addieren plus minus subtrahieren mal rechnen summe',
        },
        division: {
          says: 'b ist nicht null, und das Ergebnis von `a / b` passt.',
          search: 'teilen division divisor rest modulo null',
        },
        shift: { says: 'n ist mindestens 0 und kleiner als die Bitzahl von a.', search: 'shift schieben bit' },
        index: {
          says: 'i liegt innerhalb der Liste.',
          search: 'index indizierung grenzen array slice vec element zugriff',
        },
        range: {
          says: 'Der ganze Bereich liegt darin. In Text schneidet er kein Zeichen durch.',
          search: 'slice ausschnitt bereich grenzen teil',
        },
        cast: { says: 'n passt in den neuen Typ.', search: 'cast umwandeln konvertieren' },
        floats: {
          says: 'Bei `f64` oder `f32`: Das Ergebnis ist nicht NaN („keine Zahl“).',
          search: 'float gleitkomma kommazahl dezimal',
        },
      },
      notes: {
        mayNotFit:
          'Passt es vielleicht nicht? Verlange es vom Aufrufer mit `requires`, prüfe mit `a.checked_add(b)`, beginne bei 0 neu mit `a.wrapping_add(b)` oder wähle einen größeren Typ. Mit `#![dialect(Rust)]` gibt es hier keinen Beweis: Eine zu große Summe oder ein falscher Index stoppt das Programm.',
      },
    },

    tactics: {
      title: 'Taktiken',
      searchFirst: 'beweis beweise beweisen prove proof',
      search: 'taktik lösen löser automatisch auto ziel ziele lemma standardtaktik',
      rows: {
        refl: { says: 'Beide Seiten sind nach dem Ausrechnen gleich.', search: 'reflexivität' },
        omega: {
          says: 'Plus, Minus und Vergleiche. Zuerst probieren.',
          search: 'beweis rechnen arithmetik linear zahl zahlen ungleichung',
        },
        grind: { says: 'Rechnen gemischt mit Gleichungen und Fällen. Als Nächstes probieren.' },
        grindQf: {
          says: 'Code mit Verzweigungen. Schneller als `grind`, aber gib einem Lemma seine Eingaben mit: `grind_qf (lemma x)`.',
        },
        rewrite: {
          says: 'Ersetzt eine Seite einer Gleichung durch die andere.',
          search: 'umschreiben ersetzen rewrite',
        },
        simp: {
          says: 'Ersetzt immer wieder mit a und b, bis sich nichts mehr ändert.',
          search: 'vereinfachen umschreiben',
        },
        omegaWithFacts: { says: 'Dasselbe `omega`, mit a und b als zusätzliche Fakten.' },
        hole: {
          says: 'Ein Loch. Der Build zeigt an, was dort fehlt.',
          search: 'loch löcher lücke fehlt hänge fest hole',
        },
      },
    },

    'a-loop-and-its-invariant': {
      title: 'Schleife und Invariante',
      search:
        'schleife schleifen invariante invarianten for while wiederholen iteration iterator beweis beweisen maß abnahme terminierung endet zähler zählen loop',
      captions: { specs: 'specs/Lib.antt, nach den Imports', measure: 'Eine while-Schleife, die enden muss' },
      notes: {
        inWords:
          'In Worten: die bisherige Anzahl plus die Anzahl im Rest der Liste ergibt die Gesamtzahl, und `count` wird nie größer als die Länge der Liste.',
        names:
          'Setze den Namen deines Crates dort ein, wo `spikes` steht. Eine `for`-Schleife heißt nach ihrer Variable, also ergibt `x` den Namen `loop-x`, und `x-iterator` ist der Rest der Liste.',
        measure:
          'Das kommt in denselben `record { … }`, hinter die Invariante der Schleife. Es ist eine Zahl, die schrumpft. Die Schleife heißt nach der ersten Variable in ihrer Bedingung. In dieser Zeile ist ein `&` einfach `now.items` und nicht `now.items.now`.',
      },
    },

    'a-type-with-a-rule': {
      title: 'Ein Typ mit einer Regel',
      search: 'struct structs klasse objekt enum daten feld felder invariante invarianten modell eigene typen',
      notes: {
        rule: 'Wer ein `Even` erzeugt oder ändert, beweist die Regel. Alle anderen dürfen sie nutzen. Das Modell besagt, dass Verträge nur eine Zahl sehen.',
      },
    },

    'files-of-a-project': {
      title: 'Dateien eines Projekts',
      searchFirst: 'wo wohin',
      search:
        'datei ordner verzeichnis projekt projekte installieren installation einrichten setup starten anlegen neu konfigurieren herunterladen version abhängigkeit bibliothek crate bazel struktur',
      rows: {
        main: { says: 'Das Programm samt Verträgen. Eine Bibliothek hat `src/lib.rt`.' },
        specs: { says: 'Die Definitionen, die Verträge nutzen.' },
        proofs: { says: 'Die Beweise.' },
        invariants: { says: 'Was in jeder Schleife wahr ist.' },
        build: { says: 'Name des Crates und was es braucht. Eine Bibliothek nutzt `rattle_library`.' },
        module: { says: 'Wo Rattle liegt. Einmal für das ganze Projekt im obersten Ordner.' },
        bazelVersion: { says: 'Die richtige Bazel-Version. Kopiere sie aus Rattles Ordner.' },
      },
    },

    commands: {
      title: 'Befehle',
      search:
        'befehl befehle ausführen bauen kompilieren compiler test tests testen prüfen prüfung terminal shell cargo verifizieren bazel command',
      rows: {
        dev: { says: 'Beim Arbeiten. Zeigt die Ziele, die noch offen sind.' },
        devOnly: { says: 'Nur Funktionen, deren Name mit PREFIX beginnt.' },
        devTests: { says: 'Ein schneller Blick auf deine `#[test]`-Funktionen. Das ist nicht die echte Prüfung.' },
        build: { says: 'Die echte Prüfung. Die `.dev`-Befehle zählen nicht.' },
        run: { says: 'Die echte Prüfung, und danach startet das Programm.' },
        test: {
          says: 'Führt deine `#[test]`-Funktionen aus. TEST ist der Name einer `rattle_test`-Regel in BUILD.bazel.',
        },
        unproved: {
          says: 'Überspringt alle Beweise, also keinerlei Garantien. Braucht weitere Optionen, die in Rattles README stehen.',
        },
      },
    },

    'when-it-doesnt-work': {
      title: 'Wenn es nicht klappt',
      search:
        'fehler fehlermeldung meldung meldungen fehlschlägt schlägt fehl reparieren problem probleme kaputt falsch hilfe feststecken debug bug warnung build fail',
      rows: {
        staysOpen: {
          says: 'Das Ziel sieht leicht aus, bleibt aber offen: schreibe `abbrev pub f`, damit Beweise hineinschauen können.',
        },
        notAField: { says: 'Die Schleife hat einen anderen Namen. Die ausgegebenen Ziele zeigen ihn.' },
        mixedNumbers: { says: 'Vorzeichenbehaftete und vorzeichenlose Zahlen gemischt. Nutze `<ℤ`, `+ℤ` und `pos 5`.' },
        boolAsType: { says: 'Schreibe `b ≡ true` und nicht nur `b`.' },
        lost: { says: 'Füge `#[derive(Drop)]` am Typ hinzu oder `T: Drop`.' },
        unconfined: {
          says: 'Du gibst etwas aus. Füge die Markierung hinzu und halte die Versprechen in einer anderen Funktion.',
        },
        omegaFails: {
          says: 'Ein Fakt fehlt, oder es ist mehr als Rechnen. Lies die ausgegebenen Werte oder probiere `grind`.',
        },
      },
      notes: {
        nameNotFound:
          'Ein Name wird nicht gefunden? Meist fehlt der Import. Ein Ziel über eine Liste bleibt nach einem Push offen? Schreibe diese Zeilen statt der Zeile mit `default_tactic`:',
      },
    },

    'before-you-call-it-done': {
      title: 'Bevor du fertig bist',
      search: 'checkliste prüfen fertig bereit review abgeschlossen schwach gut qualität vollständig',
      checklist: [
        'Jede Art von Ergebnis hat ein Versprechen.',
        'Alles, was sich ändert, ist beschrieben – und auch, was gleich bleibt.',
        'Kein `requires` ist unmöglich.',
        'Es trägt `#[total]`, wenn es enden muss.',
        'Wenn du den Code absichtlich kaputtmachst, schlägt der Build fehl.',
        '`bazel build` endet mit Exit-Status 0.',
      ],
    },

    'signs-to-copy': {
      title: 'Zeichen zum Kopieren',
      search: 'zeichen symbol symbole unicode tippen tastatur sonderzeichen kopieren einfügen pfeil griechisch',
      signs: {
        equals: 'gleich',
        notEqual: 'ungleich',
        atMost: 'höchstens',
        arrow: 'wenn, zu',
        and: 'und',
        or: 'oder',
        not: 'nicht',
        lambda: 'Lambda',
        cons: 'davor',
        mapsTo: 'ergibt',
        always: 'immer',
        never: 'nie',
        nat: 'nat',
        int: 'ganz',
        input: 'Eingabe',
        instance: 'Instanz',
        name: 'Name',
        level: 'Stufe',
        chain: 'Kette',
      },
    },
  },

  end: {
    unofficial:
      'Diese Seite ist inoffiziell. Anthropic hat sie weder erstellt noch geprüft. Rattle ist ganz neu, und seine Vertragssyntax ändert sich noch.',
    license: (repository, license) =>
      `Die längeren Codeausschnitte stammen aus dem <a href="${repository}">offiziellen Repository</a>. Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    startPage: 'Zur Startseite',
  },

  paper: {
    intro: 'Was du immer wieder nachschlägst, an einem Ort.',
    moreFiles: 'Weitere Dateien eines Projekts',
    howToCopy: 'Zum Kopieren von Code nutze die Kopieren-Knöpfe auf der Webseite.',
    unofficial: 'Inoffiziell: Anthropic hat dieses Blatt weder erstellt noch geprüft.',
    madeOn: (date) => `Erstellt am ${date}. Rattle ist ganz neu, und seine Vertragssyntax ändert sich noch.`,
  },

  script: {
    found: (n) => plural('de', n, { one: '1 Teil', other: `${n} Teile, beste zuerst` }),
    foundAloud: (n) => plural('de', n, { one: 'In 1 Teil gefunden.', other: `In ${n} Teilen gefunden.` }),
    closestAloud: (n) =>
      plural('de', n, {
        one: 'Nichts hier enthält alle diese Wörter. Das kommt am nächsten: 1 Teil.',
        other: `Nichts hier enthält alle diese Wörter. Das kommt am nächsten: ${n} Teile.`,
      }),
    nothing: (asked) =>
      `Nichts hier zu „${asked}“. Probiere ein einzelnes Wort wie schleife oder wähle einen Teil aus der Liste.`,
    copied: 'Kopiert',
    selectIt: 'Zum Kopieren markieren',
    copiedSign: (sign) => `${sign} kopiert`,
    cannotCopy: 'Dieser Browser lässt die Seite nicht kopieren. Markiere stattdessen den Text.',
  },

  search: {
    small:
      'ein eine einer eines einem einen der die das den dem des ist sind bin war waren sein sei es seine ich mir mich mein meine wir uns unser du dir dich dein deine ihr euch wie tu tue tut tun tat zu von auf an bei was wer welche welcher welches warum wieso weshalb kann können könnte sollte würde wird werden dies diese dieser dieses da dort bitte',
    soft: '? für in im ins wenn falls oder und mit aus durch als nach benutzen nutzen verwende verwenden wann wo dann brauche brauchen will möchte bekomme machen schreiben erstelle erstellen sag sagen zeig zeigen habe hat haben setze setzen viele viel etwas irgendetwas ding dinge wissen lernen bedeuten bedeutet arbeiten beispiel rattle weg art',
    optional: 'nicht',
    failing: {
      lists: [
        [
          'funktioniert',
          'funktionieren',
          'klappt',
          'klappen',
          'kompiliert',
          'kompilieren',
          'baut',
          'bauen',
          'läuft',
          'laufen',
          'geht',
          'gehen',
          'besteht',
          'bestehen',
        ],
        [
          'nicht',
          'nicht mehr',
          'nie',
          'nicht richtig',
          'gar nicht',
          'einfach nicht',
          'noch nicht',
          'echt nicht',
          'nicht gut',
          'nicht durch',
          'nicht fertig',
          'nicht mit',
          'nicht weiter',
          'nirgends',
        ],
      ],
      means: 'fehler',
    },
    endings: 'en er es em e n s t st te ten ung',
    stem: 4,
  },
};
