export default {
  title: 'Der Rattle-Compiler',
  open: 'Selbst bauen',
  language: 'Sprache',
  home: 'Zurück zu Rattlify',
  theme: 'Hellen oder dunklen Modus umschalten',
  description:
    'Sieh dir an, wie Rattlify Anthropics Rattle-Compiler aus dem Quellcode gebaut hat, wiederhole den Build unter Linux und baue deinen eigenen winzigen Compiler.',
  intro: 'Der Compiler ist in Rattle geschrieben. Wer hat ihn also zuerst kompiliert?',
  subtitle:
    'Wir haben Anthropics Compiler aus dem Quellcode gebaut, um den Kurs zu prüfen. Verfolge den Build von den ersten Werkzeugen bis zu zwei identischen ausführbaren Dateien.',
  download: 'Unseren Linux-Build laden',
  build: 'Aus dem Quellcode bauen',
  try: 'Winzigen Compiler bauen',
  trail: 'Wie er sich selbst baut',
  stage: 'Stufe',
  stages: [
    [
      'Mit Rust starten',
      'Cargo baut AnTT, einen Beweisassistenten, der auch Programme ausführen kann. So können wir ohne eine ausführbare Rattle-Datei anfangen.',
    ],
    [
      'Der erste Compiler',
      'AnTT führt einen kleinen Compiler aus, der in AnTT geschrieben ist. Er übersetzt den Quellcode von Rattles eigenem Compiler in eine langsame ausführbare Datei ohne Beweiser.',
    ],
    [
      'Der vollständige Compiler',
      'Die erste ausführbare Datei kompiliert denselben Quellcode noch einmal. Diesmal enthält das Ergebnis den Beweiser. Rattle baut sich jetzt selbst.',
    ],
    [
      'Tempo aufnehmen',
      'Der vollständige Compiler erzeugt einen schnelleren Entwicklungs-Build. Dieser bewältigt die aufwendigen Optimierungen im nächsten Schritt.',
    ],
    [
      'Optimierung einschalten',
      'Der Entwicklungs-Compiler baut denselben Quellcode mit O3-Optimierungen. Diese Bytes behalten wir für den abschließenden Vergleich.',
    ],
    [
      'Jedes Byte vergleichen',
      'Der optimierte Compiler wiederholt diesen Build. In unserem Durchlauf erzeugten Stufe 4 und Stufe 5 exakt dieselben Bytes.',
    ],
  ],
  record: 'Unser Build-Protokoll',
  jobs: 'Unser GitHub-Runner mit vier Threads konnte den Build nicht in einem einzigen Job abschließen. Wir haben die parallele Arbeit begrenzt und abgeschlossene Schritte über drei Jobs hinweg gespeichert. Der Build dauerte etwa 6 Stunden und 25 Minuten.',
  caution:
    'Beide Kopien stammen aus einem einzigen Durchlauf. Ein anderer Rechner erzeugt möglicherweise andere Bytes. Diese Prüfung allein kann nicht beweisen, dass der Compiler korrekt ist.',
  sources: ['Build-Protokoll', 'Workflow-Notizen', 'Bootstrap-Stufen', 'Vertrauensannahmen'],
  system: 'Was du brauchst',
  needs:
    'Nutze x86-64-Linux mit AVX2. Plane für den Build aus dem Quellcode 32 GiB Arbeitsspeicher und 4–6 Stunden auf 12 Kernen ein. Sorge für Internetzugang und genug Platz für Toolchain und Build-Dateien.',
  tools:
    'Installiere Git, GCC, rustup, Bash 4.4 oder neuer sowie GNU coreutils 8.31 oder neuer. Für das Beispiel installiere Bazelisk als bazel. Das Repository legt die genaue Bazel-Version fest.',
  warning:
    'Rattle ist eine Forschungsvorschau. Arbeite in einer Sandbox mit vertrauenswürdigen Beispielen. Halte es von Produktivsystemen und nicht vertrauenswürdigem Code fern.',
  upstream: 'Build-Anleitung im Originalprojekt',
  install: 'Bazelisk holen',
  commands: [
    [
      'Den exakten Quellcode holen',
      'Starte in einem leeren Verzeichnis. Klone das gesamte Repository, damit die benachbarten Ordner antt und x86-model an Ort und Stelle bleiben. Führe alle drei Blöcke in derselben Bash-Sitzung aus.',
    ],
    [
      'Das Bootstrap ausführen',
      'Die Subshell installiert das Ziel für AnTTs Rust-Toolchain. Der Build kann eine Stunde lang still bleiben. Warte, bis er erfolgreich abgeschlossen ist. Dein Compiler liegt dann in build/rattle.',
    ],
    [
      'Ein Programm beweisen und ausführen',
      'Bleib im Unterordner rattle. Beim ersten Durchlauf prüft Bazel die Logik und die Standardbibliothek. Das Programm cat sollte dir hello zurückgeben.',
    ],
  ],
  copy: 'Befehle kopieren',
  copied: 'Kopiert',
  manual: 'Befehle markiert. Nutze die Kopierfunktion deines Geräts.',
  tiny: 'Baue einen winzigen Compiler',
  demo: 'Probier eine Sprache aus, die nur einzelne Ziffern, Addition und Multiplikation kennt. Dieses Lernmodell läuft direkt hier in deinem Browser. Der echte Rattle-Compiler läuft unter Linux.',
  expression: 'Ausdruck',
  run: 'Kompilieren',
  compare: 'Anderes Beispiel',
  invalid: 'Wechsle Ziffern und Operatoren ab. Nutze + oder *, mit insgesamt höchstens 12 Ziffern.',
  explain: [
    ['Quelltext lesen', 'Zerlege ihn in Ziffern und Operatoren. Ignoriere Leerzeichen.'],
    ['Terme gruppieren', 'Multiplikation vor Addition. Klammern zeigen, welche Operationen zusammengehören.'],
    ['Befehle ausgeben', 'Schreibe jedes Eingabepaar vor seinen Operator. PUSH legt eine Zahl auf den Stapel.'],
    [
      'Befehle ausführen',
      'ADD oder MUL nimmt die letzten beiden Zahlen und legt ihre Summe oder ihr Produkt zurück. Die letzte Zahl ist das Ergebnis.',
    ],
  ],
  result: 'Ergebnis',
  extend:
    'Ändere einmal die Reihenfolge der Operatoren. Welcher Befehl wandert? Um deine eigene Version zu bauen, schreibe die Zahlen und Operatoren zuerst auf einzelne Karten und ordne sie dann in Ausführungsreihenfolge an.',
  next: 'Einen echten Ausdrucks-Compiler in Rattle ansehen',
  evidence: 'Die Belege prüfen',
  browse: (n) =>
    `Entdecke ${n} aufgezeichnete Fälle aus dem Kurs, darunter Beispiele, die die Werkzeuge ablehnen müssen. Öffne einen Fall, um Eingaben, erwartetes Ergebnis und das tatsächliche Resultat zu sehen.`,
  explore: 'Beweis-Explorer öffnen',
  report: 'Bericht lesen',
};
