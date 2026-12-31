// Fall-IDs, Befehle, Ausschnitte und zitierte Fundstellen stammen aus verification/ und bleiben unverändert.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Beweis-Explorer',
  description:
    'Durchsuche Rattlifys aufgezeichnete Prüfungen und schau dir Quelltext, Compiler-Meldungen und Befehle hinter jedem Fall an.',
  open: 'Beweise erkunden',
  intro: (n) =>
    `Sieh dir Code und Ergebnisse aus ${n} aufgezeichneten Prüfungen an. Manche Programme sollen absichtlich fehlschlagen.`,
  home: 'Zurück zu Rattlify',
  theme: 'Hellen und dunklen Modus umschalten',
  language: 'Sprache',
  share: 'Fall teilen',
  shareNote: 'Dieser Link öffnet den gewählten Fall ohne deine Suche oder Filter.',
  fallback: 'Markiere und kopiere den Text unten.',
  copy: 'Kopieren',
  copied: 'Kopiert',
  close: 'Schließen',
  noScript: 'Aktiviere JavaScript zum Suchen oder lies den Verifizierungsbericht.',
  badLink: 'Dieser Fall-Link ist unbekannt. Wir haben das Startbeispiel geöffnet.',
  search: 'Fälle, Code und Meldungen durchsuchen',
  placeholder: 'Fälle oder Code suchen',
  tool: 'Nach Werkzeug filtern',
  tools: { all: 'Alle Werkzeuge', rattle: 'Rattle', antt: 'AnTT', rust: 'Rust' },
  filter: 'Nach Falltyp filtern',
  kinds: {
    all: 'Alle Fälle',
    proof: 'Beweise',
    refusal: 'Ablehnungen',
    run: 'Programmläufe',
    check: 'AnTT-Prüfungen',
    upstream: 'Upstream',
  },
  kind: {
    proof: 'Beweis',
    refusal: 'Erwartete Ablehnung',
    run: 'Programmlauf',
    check: 'Prüfung',
    upstream: 'Upstream',
  },
  list: 'Fall auswählen',
  browse: 'Durchstöbern',
  count: (n) => plural('de', n, { one: '1 Fall', other: `${n} Fälle` }),
  reset: 'Zurücksetzen',
  none: 'Keine passenden Fälle',
  tryAgain: 'Probier einen Funktionsnamen, eine Lektions-ID oder ein Wort aus einer Compiler-Meldung.',
  previous: 'Vorheriger Fall',
  next: 'Nächster Fall',
  pass: 'Fall bestanden',
  fail: 'Fall fehlgeschlagen',
  unverified: 'Dieser Durchlauf hat das Beispiel nicht verifiziert.',
  refused: 'Der Compiler hat diesen Code mit den erwarteten Meldungen abgelehnt. Deshalb hat der Fall bestanden.',
  refusedTest:
    'Dieser Test hat bestanden, weil der Compiler den Quelltext abgelehnt und genau den Fehlertext ausgegeben hat, den der Test erwartete.',
  upstream: 'Rattle hat das vollständige Projekt geprüft. Dies sind die im Kurs gezeigten Ausschnitte.',
  source: 'Quelltext',
  chooseFile: 'Datei oder Ausschnitt wählen',
  copyFile: 'Quelltext kopieren',
  file: {
    sample: 'Kursbeispiel',
    mixed: 'Beispiel im Kontext',
    context: 'Für diesen Fall geschrieben',
    copy: 'Aus Rattle kopiert',
    excerpt: 'Kursausschnitt',
  },
  full: 'Ganze Datei',
  copyNote:
    'Der Test-Runner kopiert diese Datei aus der festgelegten Revision von Rattle. Ihr Inhalt ist über den Quelllink abrufbar.',
  pathNote:
    'Der Test-Runner ersetzt den Pfad in geschweiften Klammern durch den passenden Ordner in deinem Rattle-Klon.',
  steps: 'Aufgezeichnete Ergebnisse',
  checks: {
    AnTT: 'AnTT-Prüfung',
    compile: 'Kompilieren',
    proof: 'Mit Beweisen bauen',
    run: 'Programm ausführen',
    refusal: 'Compiler-Ablehnung',
    test: 'Upstream-Test',
  },
  expected: 'Erwartet',
  actual: 'Tatsächlich',
  outcome: { pass: 'Bestanden', fail: 'Fehlgeschlagen' },
  diagnostics: 'Passende Diagnosezeilen',
  output: 'Exakte Ausgabe stimmt überein',
  expectedOutput: 'Erwartete Ausgabe',
  constraints: 'Diagnoseprüfungen',
  says: 'Erforderliche Muster',
  never: 'Ausgeschlossene Muster',
  repeat: 'Diesen Fall wiederholen',
  guide: 'Compiler-Leitfaden',
  prepare:
    'Verwende in einem frischen Rattlify-Checkout Node.js 22 oder neuer und führe einmal <code>npm ci</code> aus.',
  setup:
    'Folge dem Compiler-Leitfaden, um Rattle und Bazel unter x86-64-Linux einzurichten. Ersetze den Pfad unten durch das Wurzelverzeichnis deines sauberen Rattle-Klons auf der aufgezeichneten Revision.',
  rustSetup: 'Installiere den Rust-Compiler. Diese Fälle laufen unabhängig von Rattle.',
  anttSetup:
    'Verwende die AnTT-Binärdatei aus dem Rattle-Build unter x86-64-Linux. Ersetze den Pfad unten durch das Wurzelverzeichnis deines Rattle-Klons.',
  warning:
    'Der Befehl aktualisiert die lokalen Verifizierungsprotokolle. Diese Seite zeigt nur gespeicherte Ergebnisse an.',
  copyCommand: 'Befehl kopieren',
  provenance: 'Quellen und Prüfdetails',
  notes: 'Hinweise zum Fall',
  definition: 'Falldefinition',
  revision: 'Rattle-Revision',
  samples: 'Kursbeispiele',
  bridge: 'Die Brücke besuchen',
  noSample: 'Dieser Fall prüft eine Aussage aus dem Text. Er gehört zu keinem Beispiel aus einer Lektion.',
  upstreamSource: 'Im Rattle-Repository getestet',
  report: 'Verifizierungsbericht',
  record: 'Build-Protokoll',
  results: 'Ergebnisdatei',
  more: 'Prüfanleitung',
  provenanceFile: 'Quellen der Ausschnitte',
  replacement: (id, before, after) => `In ${id} ersetzt der Test-Runner ${before} durch ${after}.`,
  names: {
    'accept-order': 'Genau an der Grenze',
    'accept-order-strict': 'Eine strengere Bestellgrenze',
    'add-bonus-checked': 'Vor dem Addieren prüfen',
    'add-bonus-plain': 'Zwei u8-Werte addieren',
    'add-bonus-requires': 'Den Aufrufer die Summe begrenzen lassen',
    'add-bonus-wider': 'In einem größeren Typ addieren',
    'add-bonus-wrapping': 'Die Summe überlaufen lassen',
    'add-ten': 'Versprechen, zehn zu addieren',
    'answer-program': 'Ein Programm, das 42 ausgibt',
    'antt-functions': 'Zwei Funktionen in AnTT',
    'antt-sum': 'Ein Lemma über Summen beweisen',
    average: 'Ein sicherer Durchschnitt',
    'average-plain-body': 'Vor dem Teilen addieren',
    'bridge-big-counter': 'Ein größerer Brückenzähler',
    'bridge-full-counter': 'Ein voller Brückenzähler',
    'bridge-max': 'Die größere Zahl wählen',
    'bridge-max-swapped': 'Die Antworten in max vertauschen',
    'bridge-missing-plank': 'Eine fehlende Planke',
    'bridge-plank-in-range': 'Die Planke im gültigen Bereich halten',
    'clear-both-clauses': 'Die Liste zählen und leeren',
    'clear-both-clauses-lazy': 'Die Liste voll lassen',
    'clear-count-only': 'Nur die Anzahl versprechen',
    digits: 'Halbieren ohne Obergrenze',
    'digits-solved': 'Die Halbierungsschleife begrenzen',
    'find-lazy': 'Eine Suche, die nie nachsieht',
    'find-lazy-both-clauses': 'Die fehlende Suchklausel ergänzen',
    'hello-project': 'Ein hello-Projekt bauen',
    'is-small': 'Mit ltb vergleichen',
    'is-sorted': 'Die Sortierreihenfolge prüfen',
    largest: 'Das größte Element finden',
    'least-by-hand': 'min von Hand beweisen',
    'least-default-tactic': 'min mit der Standardtaktik beweisen',
    'least-swapped': 'Die Antworten in min vertauschen',
    'pattern-any-some': 'Ein Name in einem Muster',
    'pattern-equation': 'Stattdessen eine Gleichung verwenden',
    'pattern-equation-other': 'Einen anderen Wert zurückgeben',
    'rattle-bank': 'Bankprogramm',
    'rattle-cancel': 'Abbruchprogramm',
    'rattle-cards': 'Karten-Traits',
    'rattle-cat': 'Das cat-Programm',
    'rattle-claims': 'Aussagen in Beweistermen',
    'rattle-clauses': 'Klauseln von Hand',
    'rattle-counter': 'Zählerprogramm',
    'rattle-counters': 'Zähler in Beweistermen',
    'rattle-elements': 'Elemente in Beweistermen',
    'rattle-errors-bodies': 'Fehler in Funktionsrümpfen',
    'rattle-errors-rs-contracts': 'Fehler in Verträgen im Rust-Dialekt',
    'rattle-hello': 'Rattles hello-Programm',
    'rattle-invariants': 'Invarianten in Beweistermen',
    'rattle-linear': 'Lineare Typen',
    'rattle-operations': 'Operationen-Programm',
    'rattle-separate-a': 'Getrennte Kompilierung',
    'rattle-slots': 'Slots von Hand',
    'rattle-stack': 'Stapel-Beispiel',
    'rattle-word-frequency': 'Worthäufigkeit',
    'rust-borrowing': 'Einen String ausleihen',
    'rust-grade': 'Eine Note ausgeben',
    'rust-moved-value': 'Einen verschobenen Wert ausleihen',
    'rust-shapes': 'Formen und Options',
    'rust-total': 'Drei Beträge summieren',
    'rust-total-checked': 'Jede Addition prüfen',
    'share-two-goals': 'Zwei Ziele bleiben offen',
    'share-with-nobody': 'Mit niemandem teilen',
    sift: 'Das Projekt sift',
    'sift-below-append': 'Ein Induktionslemma hinzufügen',
    'sift-count-small': 'Die kleineren Elemente zählen',
    'sift-keeps-equal': 'Elemente gleich der Grenze behalten',
    'sift-one-goal-left': 'Ein Ziel offen lassen',
    'sift-skips-positions': 'Jede zweite Position überspringen',
    'sift-without-miss': 'Die Klausel miss entfernen',
    'take-first': 'Von vorn nehmen',
    'three-propositions': 'Drei Aussagen',
    'withdraw-below-zero': 'Mehr als das Guthaben abheben',
  },
  summaries: {
    'accept-order': 'Die Funktion der Übung „Genau an der Grenze“, genau wie die Lektion sie zeigt.',
    'accept-order-strict':
      'Dieselbe Funktion, nachdem jemand <= zu < ändert. Die Lektion sagt, dass es trotzdem besteht. Die Datei ist hier vollständig ausgeschrieben, weil die Lektion nur die erste Form zeigt.',
    'add-bonus-checked': 'Die Antwort „Prüfen“ derselben Lektion.',
    'add-bonus-plain':
      'Die erste Funktion der Lektion „Drei Wege zu antworten“: ein einfaches + auf zwei u8, ohne etwas, das besagt, dass die Summe passt.',
    'add-bonus-requires': 'Die Antwort „Den Aufrufer fragen“ derselben Lektion.',
    'add-bonus-wider':
      'Die vierte Antwort der Lektion „Drei Wege zu antworten“, die die Lektion nur in Worten gibt: die beiden u8 als u16 addieren. Die Lektion sagt, dass das nicht überlaufen kann.',
    'add-bonus-wrapping':
      'Die Antwort „Die Bedeutung ändern“ derselben Lektion. Die Lektion sagt, dass es nichts zu beweisen gibt, daher hat dieses Crate überhaupt keine Beweisdatei.',
    'add-ten':
      'Die Funktion der Lektion „Was eine Funktion verspricht: ensures“, allein in einem Crate, mit der Standardtaktik als Beweisdatei.',
    'answer-program':
      'Das Programm der Lektion „Paniks und Endlosschleifen“: eine totale Funktion mit einem Vertrag und ein main, das ihr Ergebnis ausgibt. Es muss samt Beweis bauen und 42 ausgeben.',
    'antt-functions':
      'Die beiden Funktionen der Lektion „AnTT von null an“, unter einer Zeile, die die Zahlen und die beiden verwendeten Operatoren importiert.',
    'antt-sum':
      'Was der Hinweis am Ende der Lektion „Lemmas durch Induktion“ mit AnTT allein beschreibt: die Importzeilen, die Spezifikation sum aus der Lektion „Spezifikationen über Listen“ und das Lemma aus AnTTs eigenem Leitfaden. antt prüft die Datei ohne --allow-holes, sodass ein Loch zum Scheitern führen würde.',
    average: 'Die Lösung der Lektion „Übung: Ein korrekter Durchschnitt“.',
    'average-plain-body':
      'Was die Lektion „Übung: Ein korrekter Durchschnitt“ über den naheliegenden Rumpf sagt: (a + b) / 2 lässt das Ziel offen, dass a + b nicht überläuft. Die Datei ist hier vollständig ausgeschrieben, weil die Lektion nur den funktionierenden Rumpf zeigt.',
    'bridge-big-counter':
      'Die Seite „Fünf Sprachen, eine Brücke“ sagt, dass Rattle mit einem größeren Zähler richtig weiterzählt, nach dem Beweis, dass die Summe passt. Hier ist der Zähler ein u64, und die Funktion verlangt vom Aufrufer den Fakt, dass noch einer mehr hineinpasst.',
    'bridge-full-counter':
      'Der zweite Fehler auf der Seite „Fünf Sprachen, eine Brücke“, für den die Seite keinen Rattle-Code zeigt: Ein Zähler in einem u8 bekommt eins dazu, und nichts sagt, dass er unter 255 liegt. Die Seite sagt, dass Rattle ablehnt.',
    'bridge-max':
      'Das Rattle-Programm der Seite „Fünf Sprachen, eine Brücke“: das Beispiel aus Rattles Leitfaden in den vier Teilen, die die Seite zeigt (Code, Versprechen, Bedeutung, Beweis), zusammengesetzt wie im Leitfaden. Die Seite sagt, dass das Programm gebaut wird, wenn der Code das Versprechen hält.',
    'bridge-max-swapped':
      'Der dritte Fehler auf der Seite „Fünf Sprachen, eine Brücke“: Die beiden Antworten von max sind vertauscht, sodass der Code die kleinere Zahl wählt und das Versprechen bricht. Die Seite sagt, dass Rattle ablehnt. Der Beweis wird hier der Standardtaktik überlassen, damit der Compiler das Ziel nennt, das offen bleibt.',
    'bridge-missing-plank':
      'Der erste Fehler auf der Seite „Fünf Sprachen, eine Brücke“, für den die Seite keinen Rattle-Code zeigt: Eine Funktion liest die Planke mit einer Zahl, die von außen kommt, und nichts sagt, dass die Brücke so viele Planken hat. Die Seite sagt, dass Rattle es nicht baut. Die Lektion „Jedes Plus ist eine Frage“ sagt, dass das Ziel nach der Liste benannt ist.',
    'bridge-plank-in-range':
      'Dieselbe Funktion mit dem Fakt, den die Seite verlangt: Die Zahl liegt innerhalb der Brücke. Die Seite sagt, dass Rattle dies beweisen muss, bevor ein Wanderer auf eine vorhandene Planke tritt. Die Klausel stammt aus der Lektion „Was eine Funktion braucht: requires“.',
    'clear-both-clauses': 'Dieselbe Übung mit der zweiten Klausel und einem Rumpf, der die Liste tatsächlich leert.',
    'clear-both-clauses-lazy':
      'Der Vertrag mit beiden Klauseln und dem Rumpf, der die Liste voll lässt. Jetzt muss der Build scheitern, und zwar an der Klausel `emptied`. Die Datei ist hier vollständig ausgeschrieben, weil keine Lektion diese Funktion zeigt.',
    'clear-count-only':
      'Die Übung „Finde die Lücke“ aus der Lektion „Vorher und nachher: now, old und new“: der Vertrag, der nur zählt, mit einem Rumpf, der die Länge zurückgibt und die Liste voll lässt. Die Lektion sagt, dass eine solche Funktion besteht.',
    digits:
      'Die Funktion der Übung „Halbieren“, so wie die Lektion sie zeigt: noch ohne Vertrag, ohne Maß und ohne Invariante. Rattle lehnt sie in dieser Form aus einem Grund ab: Nichts sagt, dass count + 1 in ein u32 passt.',
    'digits-solved':
      'Eine vollständige Lösung der Übung „Halbieren“: dieselbe Funktion mit #[total], dem Maß aus der Lektion (n selbst) und einer Invariante, die begründet, warum die Anzahl passt: count + n ist höchstens start. Die Dateien sind hier vollständig ausgeschrieben, weil die Lektion das Maß nur in Worten abfragt.',
    'find-lazy':
      'Der erste Versuch für einen Vertrag von find in der Lektion „Schwache Verträge“, zusammen mit dem faulen Rumpf darunter. Die Lektion sagt: „Das besteht.“ Die Zeile über der Funktion gibt item_at seine Bedeutung, wie in Rattles eigenem Beispiel.',
    'find-lazy-both-clauses':
      'Der echte Vertrag von find mit beiden Klauseln auf dem faulen Rumpf aus der Lektion „Schwache Verträge“. Die Lektion sagt, dass die zweite Klausel den faulen Rumpf stoppt, daher muss der Build an der Klausel `miss` scheitern. Die Datei ist hier vollständig ausgeschrieben.',
    'hello-project':
      'Das Projekt aus der Lektion „Ein eigenes Projekt anlegen“, genau bis aufs Zeichen: die beiden Zeilen von MODULE.bazel mit dem Pfad dieses Rechners anstelle von /home/you/rattle/rattle, eine Kopie von Rattles .bazelversion, hello/BUILD.bazel und das Programm aus Rattles eigenen Tests. Der Befehl der Lektion muss es bauen und ausführen, und das Programm muss hello ausgeben.',
    'is-small': 'Die Funktion derselben Lektion, die mit ltb vergleicht.',
    'is-sorted':
      'Die Funktion aus der Lektion „Jedes Plus ist eine Frage“, die aus Rattles Repository stammt. Die Lektion zählt darin drei Fragen und sagt, dass alle drei aus der Schleife folgen. Hier steht sie allein in einem Crate, mit der Standardtaktik und ohne Invariante.',
    largest:
      'Die Funktion der Übung „Das größte Element“, so wie die Lektion sie zeigt: noch ohne Vertrag und Invariante.',
    'least-by-hand':
      'Dasselbe Crate `least`, mit dem Beweis von Hand aus der Lektion „Übung: min verifizieren“ als gesamter Beweisdatei.',
    'least-default-tactic':
      'Das Crate `least` aus den Lektionen „Deine erste Spezifikationsdatei“ und „Übung: min verifizieren“: Code, Spezifikation und Bazel-Datei wie in den Lektionen gezeigt, und als gesamte Beweisdatei die eine Zeile, die die Standardtaktik aufruft.',
    'least-swapped':
      'Was die Lektion „Übung: min verifizieren“ zum Ausprobieren vorschlägt: das Crate `least` mit vertauschten Zweigen von min, sodass es die größere Zahl zurückgibt. Der Build muss scheitern, mit dem offenen Ziel `returns`. Die Dateien sind hier vollständig ausgeschrieben, weil der Rumpf nicht aus der Lektion stammt.',
    'pattern-any-some':
      'Die Falle aus den Lektionen „Wahre Dinge aussagen“ und „Verträge, die in die Irre führen“: ein einfacher Name in einem Muster. Beide Funktionen geben Some(3) zurück, LIMIT ist 10, und die Lektionen sagen, dass Rattle das ohne Warnung akzeptiert.',
    'pattern-equation':
      'Die Klausel, die die Lektion „Wahre Dinge aussagen“ stattdessen angibt, an einer Funktion, die tatsächlich die Konstante zurückgibt.',
    'pattern-equation-other':
      'Dieselbe Klausel an einer Funktion, die Some(3) zurückgibt. Der Build muss scheitern – genau das unterscheidet die Gleichung vom Muster. Die Datei ist hier vollständig ausgeschrieben.',
    'rattle-bank':
      'Rattles eigenes Programm tests/first_programs/bank, genau wie es in Rattles Repository liegt. Der Kurs zeigt drei Ausschnitte seiner Dateien. Der erste Schritt baut das Programm samt Beweisen. Der zweite ist Rattles eigener Test dafür, der das Programm ausführt und seinen Status sowie seine Ausgabe mit der Erwartung des Repositories vergleicht.',
    'rattle-cancel':
      'Rattles eigenes Programm tests/programs/cancel, genau wie es in Rattles Repository liegt. Der Kurs zeigt einen Ausschnitt seiner Dateien. Der erste Schritt baut das Programm samt Beweisen. Der zweite ist Rattles eigener Test dafür, der das Programm ausführt und seinen Status sowie seine Ausgabe mit der Erwartung des Repositories vergleicht.',
    'rattle-cards':
      'Rattles eigenes Crate tests/programs/impl_trait/cards, genau wie es in Rattles Repository liegt. Der Kurs zeigt einen Ausschnitt seiner Dateien. Der Build prüft die Verträge, Beweise und Typen des Crates.',
    'rattle-cat':
      'Rattles eigenes Programm tests/programs/cat, genau wie es in Rattles Repository liegt. Der Kurs zeigt einen Ausschnitt seiner Dateien. Der erste Schritt baut das Programm samt Beweisen. Der zweite ist Rattles eigener Test dafür, der das Programm ausführt und seinen Status sowie seine Ausgabe mit der Erwartung des Repositories vergleicht.',
    'rattle-claims':
      'Rattles eigenes Crate compiler/proving/proof-terms/tests/examples/claims, genau wie es in Rattles Repository liegt. Der Kurs zeigt zwei Ausschnitte seiner Dateien. Der Build prüft die Verträge, Beweise und Typen des Crates.',
    'rattle-clauses':
      'Rattles eigenes Crate tests/programs/by_hand/clauses, genau wie es in Rattles Repository liegt. Der Kurs zeigt vier Ausschnitte seiner Dateien. Der Build prüft die Verträge, Beweise und Typen des Crates.',
    'rattle-counter':
      'Rattles eigenes Programm tests/programs/counter, genau wie es in Rattles Repository liegt. Der Kurs zeigt zwei Ausschnitte seiner Dateien. Der erste Schritt baut das Programm samt Beweisen. Der zweite ist Rattles eigener Test dafür, der das Programm ausführt und seinen Status sowie seine Ausgabe mit der Erwartung des Repositories vergleicht.',
    'rattle-counters':
      'Rattles eigenes Crate compiler/proving/proof-terms/tests/examples/scalars/counters, genau wie es in Rattles Repository liegt. Der Kurs zeigt einen Ausschnitt seiner Dateien. Der Build prüft die Verträge, Beweise und Typen des Crates.',
    'rattle-elements':
      'Rattles eigenes Crate compiler/proving/proof-terms/tests/examples/elements, genau wie es in Rattles Repository liegt. Der Kurs zeigt zwei Ausschnitte seiner Dateien. Der Build prüft die Verträge, Beweise und Typen des Crates.',
    'rattle-errors-bodies':
      'Rattles eigener Test für die Fehler in tests/errors/bodies.rt, genau wie er in Rattles Repository liegt. Der Test besteht nur, wenn der Compiler diese Datei ablehnt und exakt den Text aus tests/errors/bodies.stderr ausgibt. Der Kurs zeigt drei Ausschnitte dieses Textes.',
    'rattle-errors-rs-contracts':
      'Rattles eigener Test für die Fehler in tests/errors/dialect/rs_contracts.rs, genau wie er in Rattles Repository liegt. Der Test besteht nur, wenn der Compiler diese Datei ablehnt und exakt den Text aus tests/errors/dialect/rs_contracts.stderr ausgibt. Der Kurs zeigt einen Ausschnitt dieses Textes.',
    'rattle-hello':
      'Rattles eigenes Programm tests/programs/hello, genau wie es in Rattles Repository liegt. Der Kurs zeigt einen Ausschnitt seiner Dateien. Der erste Schritt baut das Programm samt Beweisen. Der zweite ist Rattles eigener Test dafür, der das Programm ausführt und seinen Status sowie seine Ausgabe mit der Erwartung des Repositories vergleicht.',
    'rattle-invariants':
      'Rattles eigenes Crate compiler/proving/proof-terms/tests/examples/invariants, genau wie es in Rattles Repository liegt. Der Kurs zeigt einen Ausschnitt seiner Dateien. Der Build prüft die Verträge, Beweise und Typen des Crates.',
    'rattle-linear':
      'Rattles eigenes Programm tests/programs/linear, genau wie es in Rattles Repository liegt. Der Kurs zeigt drei Ausschnitte seiner Dateien. Der erste Schritt baut das Programm samt Beweisen. Der zweite ist Rattles eigener Test dafür, der das Programm ausführt und seinen Status sowie seine Ausgabe mit der Erwartung des Repositories vergleicht.',
    'rattle-operations':
      'Rattles eigenes Programm tests/programs/operations, genau wie es in Rattles Repository liegt. Der Kurs zeigt einen Ausschnitt seiner Dateien. Der erste Schritt baut das Programm samt Beweisen. Der zweite ist Rattles eigener Test dafür, der das Programm ausführt und seinen Status sowie seine Ausgabe mit der Erwartung des Repositories vergleicht.',
    'rattle-separate-a':
      'Rattles eigenes Crate tests/programs/separate/a, genau wie es in Rattles Repository liegt. Der Kurs zeigt vier Ausschnitte seiner Dateien. Der Build prüft die Verträge, Beweise und Typen des Crates.',
    'rattle-slots':
      'Rattles eigenes Crate tests/programs/by_hand/slots, genau wie es in Rattles Repository liegt. Der Kurs zeigt einen Ausschnitt seiner Dateien. Der Build prüft die Verträge, Beweise und Typen des Crates.',
    'rattle-stack':
      'Rattles eigenes Crate tests/runner/stack, genau wie es in Rattles Repository liegt. Der Kurs zeigt einen Ausschnitt seiner Dateien. Der Build prüft die Verträge, Beweise und Typen des Crates.',
    'rattle-word-frequency':
      'Rattles eigenes Programm tests/first_programs/word_frequency, genau wie es in Rattles Repository liegt. Der Kurs zeigt einen Ausschnitt seiner Dateien. Der erste Schritt baut das Programm samt Beweisen. Der zweite ist Rattles eigener Test dafür, der das Programm ausführt und seinen Status sowie seine Ausgabe mit der Erwartung des Repositories vergleicht.',
    'rust-borrowing':
      'Das Programm, das den String mit & und &mut ausleiht. Seine Ausgabe muss dem Feld darunter entsprechen.',
    'rust-grade':
      'Das erste Programm der Rust-Lektion, wie rustc es kompiliert. Seine Ausgabe muss Zeichen für Zeichen dem Feld darunter entsprechen.',
    'rust-moved-value':
      'Das Programm, das einen String verwendet, nachdem es ihn weggegeben hat. rustc muss es genau aus diesem Grund ablehnen: Fehler E0382, Ausleihen des verschobenen Werts `name`.',
    'rust-shapes':
      'Das Programm mit einem struct, einem enum und Option aus der Rust-Lektion. Seine Ausgabe muss dem Feld darunter entsprechen.',
    'rust-total':
      'Das Startprogramm der Übung, das drei Beträge addiert. Die Lektion zeigt keine Ausgabe dafür, daher gibt dieser Fall nur an, was es ausgeben muss: 250 + 1.000 + 5.',
    'rust-total-checked':
      'Die Lösung der Übung mit checked_add, unabhängig von der Übung geprüft. Ihre Ausgabe muss dem Feld darunter entsprechen: eine Summe, die passt, und None für eine, die nicht passt.',
    'share-two-goals':
      'Die Funktion der Übung „Zähle die Ziele“. Die Lektion sagt, dass zwei Ziele offen bleiben: Die Division braucht people ungleich 0, und die Summe muss in ein u32 passen.',
    'share-with-nobody':
      'Der Vertrag der Übung „Finde das Problem“ an einem Rumpf, der 0 zurückgibt, wenn es niemanden zum Teilen gibt. Die Lektion sagt, dass der Vertrag genau das verlangt.',
    sift: 'Das gesamte Crate aus Rattles skills/rattle/SKILL.md, auf dem das Abschlussprojekt des Kurses aufbaut. Die Beweisdatei ist die aus der Lektion, ergänzt um den Importblock, den man laut SKILL.md anstelle des Kommentars einfügen soll.',
    'sift-below-append':
      'Dasselbe Crate mit dem Lemma aus der Lektion „Lemmas durch Induktion“ über der Standardtaktik und der Zeile aus der Lektion, die es der Menge hinzufügt.',
    'sift-count-small':
      'Dasselbe Crate mit der dritten Funktion aus der Übung „Das Crate erweitern“ und einer Schleifeninvariante wie in der Lektion beschrieben: Die bisherige Anzahl plus die Länge von below für den Rest ergibt die endgültige Antwort, und die Anzahl plus die Anzahl der übrigen Elemente ist höchstens so groß wie die Länge der Liste.',
    'sift-keeps-equal':
      'Die erste Änderung unter „Jetzt mach es kaputt“ in der Lektion „Die Beweise – und wie man sie bricht“: x < limit wird zu x <= limit. Die Lektion sagt, dass small dann ein offenes Ziel hat.',
    'sift-one-goal-left':
      'Das Crate des Abschlussprojekts ohne die Antwort für die Klausel `miss`. Die Lektion „Die Beweise – und wie man sie bricht“ sagt, dass die Standardtaktik alles bis auf dieses eine Ziel erledigt.',
    'sift-skips-positions':
      'Die zweite Änderung unter „Jetzt mach es kaputt“: i += 1 wird zu i += 2. Die Lektion sagt, dass find dann ein offenes Ziel hat, nämlich das zur Invariante.',
    'sift-without-miss':
      'Die dritte Änderung unter „Jetzt mach es kaputt“: find verliert seine Klausel `miss` und gibt sofort None zurück, und aus den Beweisen fällt alles weg, was sie über find sagen. Die Lektion sagt, dass es besteht.',
    'take-first':
      'Der Vertrag der Übung „Von vorn nehmen“ an einem Rumpf, der das erste Element mit Vec::remove entfernt.',
    'three-propositions':
      'Die drei Lösungen der Übung „In AnTT übersetzen“, jeweils als requires einer Funktion, die genau die genannten Parameter hat. Das zeigt, dass Rattle jede davon als Aussage liest.',
    'withdraw-below-zero':
      'Der Vertrag aus der Lektion „Wie Rattle-Werte im Vertrag aussehen“, der subtrahiert, mit einem Rumpf, der 0 liefert, wenn der Betrag größer als das Guthaben ist. Die Lektion sagt, dass der Vertrag in diesem Fall 0 verspricht.',
  },
};
