// The order of the three choices matters. The answer indices live in ../model.js.
// The examples themselves stay in the language of the program.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Rattlify-Akademie',
  description:
    'Stelle eine Lektionsliste zusammen, teile einen Rattle-Auftrag mit deiner Klasse und drucke Übungen oder einen Abschlussbericht aus.',
  open: 'Unterricht planen',
  intro: 'Wähle eine Liste, passe sie an und gib deiner Klasse einen einzigen Link.',
  studentIntro: 'Lies jede Lektion und löse beide Aufgaben. Bring deinen Bericht zum Unterricht mit.',
  home: 'Zurück zu Rattlify',
  language: 'Sprache',
  theme: 'Hellen und dunklen Modus umschalten',
  help: 'Leitfaden für die Klasse',
  close: 'Schließen',
  noScript:
    'Aktiviere JavaScript, um einen Auftrag zu erstellen oder Antworten zu prüfen. Lesen kannst du die Lektionen auch so.',
  badLink:
    'Dieser Aufgabenlink ist unvollständig oder ungültig. Bitte um einen neuen Link. Hier ist eine Liste zum Einstieg.',
  guide: [
    [
      'Für Lehrkräfte',
      'Wähle eine Liste und füge Lektionen hinzu, entferne sie oder ändere ihre Reihenfolge. Setze ein Lesezeichen für deinen Plan. Teile den Aufgabenlink mit der Klasse oder drucke ein Arbeitsblatt. Die Lösungen haben eine eigene Drucktaste.',
    ],
    [
      'Für Lernende',
      'Öffne deinen Link und lies die Kurslektion in einem neuen Tab. Löse die Aufgaben in beliebiger Reihenfolge. Nach jedem Fehler kommt ein Hinweis. Du kannst es erneut versuchen und jede Erklärung nachlesen.',
    ],
    [
      'Arbeit abgeben',
      'Öffne den Bericht, drucke ihn oder speichere ihn als Textdatei. Gib ihn selbst bei deiner Lehrkraft ab. Die Akademie hat weder Postfach noch Klassenliste. Alle können die Lösungen sehen, also nutze die Aufgaben zum Üben.',
    ],
    [
      'Computer gemeinsam nutzen',
      'Wenn der Browserspeicher verfügbar ist, öffnet dieselbe Liste in derselben Reihenfolge hier denselben Fortschritt. Speichere den Bericht und setze den Auftrag zurück, bevor du den Computer weitergibst.',
    ],
  ],
  playlists: 'Lektionslisten',
  topics: {
    contracts: 'Erste Verträge',
    arithmetic: 'Sichere Arithmetik',
    loops: 'Über Schleifen nachdenken',
    data: 'Daten ändern',
  },
  custom: 'Eigene Liste',
  assignment: 'Dein Auftrag',
  summary: (lessons, minutes) =>
    plural('de', lessons, { one: lessons + ' Lektion', other: lessons + ' Lektionen' }) +
    ' · ' +
    plural('de', 2 * lessons, { one: 2 * lessons + ' Aufgabe', other: 2 * lessons + ' Aufgaben' }) +
    ' · ' +
    'ca. ' +
    minutes +
    ' Min.',
  minutes: (n) => n + ' Min.',
  planning: 'Die Zeiten umfassen die Lektüre und etwa vier Minuten pro Aufgabenpaar.',
  add: 'Lektion hinzufügen',
  earlier: (name) => `„${name}“ nach vorne verschieben`,
  later: (name) => `„${name}“ nach hinten verschieben`,
  remove: (name) => `„${name}“ entfernen`,
  moved: (name, n) => `„${name}“ ist jetzt Lektion ${n}.`,
  removed: (name) => `„${name}“ entfernt.`,
  added: (name) => `„${name}“ hinzugefügt.`,
  preview: 'Schüleransicht',
  teacher: 'Lehreransicht',
  share: 'Auftrag teilen',
  shareNote:
    'Schicke deiner Klasse diesen Link. Er enthält die Lektionen in der richtigen Reihenfolge. Der Fortschritt bleibt im jeweiligen Browser.',
  offline:
    'Dieser Link öffnet die öffentliche Website. Öffne offline die Akademie in einer lokalen Kopie von Rattlify und hänge den Teil ab # an ihre Adresse an.',
  copy: 'Link kopieren',
  copied: 'Link kopiert',
  fallback: 'Markiere den Link und kopiere ihn von Hand.',
  worksheet: 'Arbeitsblatt drucken',
  sheetTitle: 'Übungsblatt',
  key: 'Lösungen',
  printKey: 'Lösungen drucken',
  who: 'Dein Name',
  date: 'Datum',
  paperInstructions: 'Schreibe die Zahl auf, kreise eine Antwort ein und begründe deine Wahl.',
  working: 'Begründung',
  disclaimer:
    'Die Akademie vergleicht Antworten mit festen Lösungen. Gehe die Beispiele von Hand durch. Hier läuft kein Compiler.',
  read: 'Lektion lesen',
  readNewTab: 'Lektion in neuem Tab lesen',
  progress: (n, total) => `${n} von ${total} Aufgaben gelöst`,
  part: (n, total) => `Lektion ${n} von ${total}`,
  steps: ['1. Nachvollziehen', '2. Erklären'],
  solved: 'Gelöst',
  answer: 'Deine Zahl',
  check: 'Antwort prüfen',
  invalid: 'Gib eine ganze Zahl mit 1 bis 8 Ziffern ein.',
  wrong: 'Versuch es noch einmal.',
  correct: 'Richtig!',
  next: 'Nächste Aufgabe',
  report: 'Abschlussbericht',
  printReport: 'Bericht drucken',
  download: 'Als Text speichern',
  complete: 'Auftrag abgeschlossen',
  underway: 'In Arbeit',
  first: (n) => `${n} direkt beim ersten Versuch richtig`,
  tries: (n) => plural('de', n, { one: n + ' Versuch', other: n + ' Versuche' }),
  reportNote:
    'Dieser Bericht erfasst deine Übungen in diesem Browser. Speichere oder drucke ihn für deine Lehrkraft. Nichts wird automatisch abgegeben.',
  reset: 'Fortschritt zurücksetzen',
  confirm:
    'Alle Versuche für diesen Auftrag in diesem Browser löschen? Speichere zuerst deinen Bericht. Andere Aufträge bleiben unverändert.',
  cancel: 'Meine Arbeit behalten',
  storage:
    'Der Browser konnte den Fortschritt nicht speichern. Lass den Tab offen und speichere den Bericht, bevor du gehst.',
  clearWarning:
    'Dieser Tab wurde zurückgesetzt. Der Browserspeicher ist gesperrt. Älterer Fortschritt könnte später wieder erscheinen.',
  local:
    'Der Fortschritt bleibt in diesem Browser. Setze ihn an einem gemeinsam genutzten Computer nach dem Speichern des Berichts zurück.',
  exercises: {
    'first-contract': {
      goal: 'Verfolge einen Zweig und lies sein Versprechen.',
      trace: 'Welche Zahl gibt dieser Ausdruck zurück?',
      hint: 'Ist 14 kleiner als 9? Folge dem Zweig für diese Antwort.',
      result: '14 ist größer als 9, also gibt der else-Zweig x zurück, das ist 14.',
      ask: 'Welches Versprechen beschreibt das Ergebnis für jedes Eingabepaar?',
      choices: [
        'Es wird immer x zurückgegeben.',
        'Zurück kommt der größere Wert oder bei Gleichheit der gemeinsame Wert.',
        'Zurück kommt der kleinere Wert.',
      ],
      clue: 'Vertausche die Eingaben und probiere dann zwei gleiche Zahlen. Welches Versprechen besteht beide Tests?',
      why: 'Ist x kleiner, wählt der Zweig y. Sonst ist x mindestens so groß wie y. Das Ergebnis ist also immer ein Maximum.',
    },
    requires: {
      goal: 'Finde den letzten sicheren Index.',
      trace: 'Indizes beginnen bei null. Welchen Index darf ein verifizierter Aufrufer hier höchstens übergeben?',
      hint: 'Zähle die Elemente und sieh dir die strikte Ungleichung genau an.',
      result: 'Die Länge ist 4. Zulässig sind die Indizes 0, 1, 2 und 3.',
      ask: 'Ein neuer Index kommt aus einer Benutzereingabe. Wer muss zeigen, dass die Anforderung erfüllt ist?',
      choices: [
        'Die Funktion kann damit warten, bis sie das Element gelesen hat.',
        'Der Vertrag prüft es zur Laufzeit.',
        'Der Aufrufer muss vor dem Aufruf nachweisen, dass die Grenze eingehalten wird.',
      ],
      clue: 'Die Funktion darf sich von Anfang an auf die Grenze verlassen.',
      why: 'Ein verifizierter Aufrufer kann den Aufruf in einen Zweig legen, der den Index prüft. Die Zweigbedingung liefert dann den nötigen Nachweis.',
    },
    'weak-contracts': {
      goal: 'Finde einen Fall, den das Versprechen übersieht.',
      trace:
        'Der Laden soll Bestellungen bis einschließlich der Grenze annehmen. Ein Fehler macht aus „kleiner oder gleich“ ein „kleiner“. Welcher Bestellwert deckt das auf?',
      hint: 'Über der Grenze lehnen beide Versionen ab. Darunter nehmen beide an.',
      result:
        'Nur bei Gleichheit unterscheiden sich die Regeln. Eine Bestellung im Wert von 80 sollte durchgehen, doch die neue Regel lehnt sie ab.',
      ask: 'Der Pfeil bedeutet „impliziert“. Welches zusätzliche Versprechen schließt einen Laden aus, der alles ablehnt?',
      choices: [
        'Jede Bestellung innerhalb der Grenze muss angenommen werden.',
        'Jede angenommene Bestellung muss die Grenze einhalten.',
        'Jede Bestellung über der Grenze muss abgelehnt werden.',
      ],
      clue: 'Stell dir vor, accepted ist immer false. Welchen Satz würde dieser Laden verletzen?',
      why: 'Die ursprüngliche Regel beschränkt nur angenommene Bestellungen. Die umgekehrte Implikation verlangt auch die Annahme, sobald der Betrag passt.',
    },
    'every-plus': {
      goal: 'Rechne von einer Typgrenze aus rückwärts.',
      trace: 'Wie groß darf points zu Beginn sein, damit in einem u8 noch Platz für den Bonus bleibt?',
      hint: 'Ziehe den Bonus vom größten Wert ab, der in den Typ passt.',
      result: '238 + 17 ergibt genau 255. Ein Punkt mehr ergäbe 256.',
      ask: 'Welche Bedingung lässt jeden sicheren Anfangsstand zu und schließt jeden unsicheren aus?',
      choices: ['points ist kleiner als 238.', 'points ist höchstens 238.', 'points ist höchstens 255.'],
      clue: 'Teste die Regel bei 238 und 239.',
      why: 'Die erste Bedingung verliert einen sicheren Grenzwert. Die letzte lässt Punktestände zu, die überlaufen würden.',
    },
    'three-answers': {
      goal: 'Wähle den Umgang mit einem Überlauf.',
      trace: 'Bei modularer Addition mit u8 geht es nach 255 wieder bei 0 los. Welche Zahl kommt zurück?',
      hint: 'Ein u8 hat 256 mögliche Werte. Ziehe einen ganzen Umlauf von der Summe ab.',
      result: '249 + 12 ergibt 261. Beim Umlauf gehen 256 ab und 5 bleiben übrig.',
      ask: 'Eine Lehrkraft möchte zu große Punktestände kennzeichnen. Welche Strategie passt?',
      choices: [
        'checked_add verwenden und None markieren.',
        'wrapping_add verwenden und das Ergebnis behalten.',
        'Den Bonus jedes Mal verwerfen.',
      ],
      clue: 'Die Lehrkraft muss einen Überlauf von einem kleinen gültigen Punktestand unterscheiden können.',
      why: 'Passt die Summe, liefert checked_add sie in Some. None zeigt, dass die Lehrkraft eingreifen muss.',
    },
    'average-practice': {
      goal: 'Hole eine verlorene Einheit im Mittelwert zurück.',
      trace: 'Ganzzahldivision rundet ab. Was gibt der Ausdruck tatsächlich zurück?',
      hint: 'Runde jedes Divisionsergebnis vor der Addition ab.',
      result: 'Die Hälften ergeben abgerundet 4 und 6. Ihre Summe ist 10, eins weniger als der richtige Mittelwert 11.',
      ask: 'Wann musst du bei nichtnegativen ganzen Zahlen 1 zu diesem Ausdruck addieren, um den abgerundeten Mittelwert zu erhalten?',
      choices: [
        'Wenn mindestens eine Eingabe gerade ist.',
        'Wenn genau eine Eingabe ungerade ist.',
        'Wenn beide Eingaben ungerade sind.',
      ],
      clue: 'Eine einzelne verworfene Hälfte entfällt beim Abrunden des Mittelwerts. Was passiert mit zwei Hälften?',
      why: 'Jede ungerade Eingabe verliert eine halbe Einheit. Zwei ungerade Eingaben verlieren eine ganze Einheit, die der abgerundete Mittelwert behalten müsste.',
    },
    'why-invariants': {
      goal: 'Erkenne, was gleich bleibt.',
      trace:
        'Eine Schleife legt jede Runde eine Münze vom Tablett in die Kiste. Wie viele Münzen liegen nach fünf Runden noch auf dem Tablett?',
      hint: 'Anfangs liegen 12 Münzen auf dem Tablett. Pro Runde geht eine weg.',
      result: 'Auf dem Tablett liegen 12 − 5 = 7 Münzen und in der Kiste 5.',
      ask: 'Was gilt am Anfang und nach jeder Runde?',
      choices: [
        'Das Tablett ist leer.',
        'Die Kiste enthält mehr als null Münzen.',
        'Auf dem Tablett und in der Kiste sind zusammen 12 Münzen.',
      ],
      clue: 'Prüfe zuerst den Anfang. Betrachte dann den Moment nach der ersten Münze.',
      why: 'Eine Anzahl sinkt um 1, die andere steigt um 1. Ihre Summe bleibt 12, auch am Anfang und am Ende.',
    },
    'count-loop': {
      goal: 'Verfolge einen Zähler durch eine Liste.',
      trace: 'Starte count bei 0. Welchen Wert hat count direkt nach den ersten drei Messwerten?',
      hint: 'Der Messwert 10 liegt genau auf der Grenze. Besteht er einen strikten Größer-als-Test?',
      result: 'Von 11, 10 und 4 besteht nur 11. Der Zähler count steht auf 1. Zwei weitere Treffer folgen noch.',
      ask: 'Was kannst du in jedem Schritt zum aktuellen Zählerstand addieren, um den Endstand zu erhalten?',
      choices: [
        'Die Anzahl ungelesener Werte über 10.',
        'Die Anzahl ungelesener Werte.',
        'Die Anzahl bereits gelesener Werte.',
      ],
      clue: 'Probiere es ganz am Anfang, wenn auch 10 und 4 noch ungelesen sind.',
      why: 'Jeder Treffer wandert genau einmal aus den ungelesenen Treffern in count. Ein kleinerer oder gleicher Wert ändert keinen der beiden Teile.',
    },
    'while-measure': {
      goal: 'Zeige, warum eine Schleife endet.',
      trace: 'Wie viele Runden bleiben direkt nach der vierten Erhöhung?',
      hint: 'Die Schleife endet, wenn i den Wert 9 erreicht. Bestimme den Abstand vom aktuellen Wert.',
      result: 'Nach vier Runden ist i gleich 4. Bis 9 fehlen noch 9 − 4 = 5 Runden.',
      ask: 'Welche natürliche Zahl sinkt in jeder Runde?',
      choices: ['i', 'n − i', 'n + i'],
      clue: 'Halte n fest und erhöhe in Gedanken i um eins.',
      why: 'Der Restabstand beginnt bei 9 und sinkt pro Runde um 1. Bei 0 ist die Schleifenbedingung falsch.',
    },
    'old-new-now': {
      goal: 'Prüfe, ob unberührte Daten erhalten bleiben.',
      trace: 'Indizes beginnen bei null. Welcher Wert steht nach diesem einen Schreibzugriff an Index 2?',
      hint: 'Geschrieben wird in die Mitte. Sieh dir das letzte Element der alten Liste an.',
      result: 'Die Liste wird zu [8, 4, 3]. An Index 2 bleibt die 3.',
      ask: 'Welches Versprechen verhindert für diese Eingabe auch das Überschreiben des ersten und letzten Elements?',
      choices: [
        'Die neue Liste hat Länge 3.',
        'Das neue mittlere Element ist 4.',
        'Die neue Liste ist genau [8, 4, 3].',
      ],
      clue: 'Könnte ein Programm, das [0, 4, 0] schreibt, dein Versprechen halten?',
      why: 'Die genaue Beschreibung der neuen Liste schützt neben der geänderten Position auch die beiden unberührten.',
    },
    'mut-contracts': {
      goal: 'Lies eine Stapeloperation rückwärts.',
      trace: 'Der Operator ++ verbindet zwei Listen. Welche Zahl muss pop zurückgeben?',
      hint: 'Welches Element steht ganz am Ende der alten Liste?',
      result: 'Das Ergebnis füllt den letzten Platz der alten Liste aus, also muss es 6 sein.',
      ask: 'Welche Liste muss nach pop übrig bleiben?',
      choices: ['[8, 4]', '[4, 8]', '[4, 8, 6]'],
      clue: 'Hänge das zurückgegebene Element an deine Liste an. Stimmen Reihenfolge und Länge wieder mit dem Original überein?',
      why: 'Verbindet man [4, 8] mit [6], entsteht genau die alte Liste. Die Gleichung legt die Reihenfolge der verbleibenden Elemente fest.',
    },
    'invariants-models': {
      goal: 'Nutze die Ordnungsregel eines Typs.',
      trace: 'Die Breite eines Intervalls ist high minus low. Wie breit ist dieses Intervall?',
      hint: 'Miss den Abstand der Endpunkte. Gleiche Endpunkte ergäben null.',
      result: '18 − 5 ist 13. Die Ordnungsregel verhindert ein negatives Ergebnis.',
      ask: 'Eine Methode lässt low bei 5. Welcher neue Wert für high würde die Regel verletzen?',
      choices: ['4', '5', '7'],
      clue: 'Die Endpunkte dürfen sich treffen. Was passiert, wenn high unter low fällt?',
      why: 'Bei high gleich 4 müsste 5 ≤ 4 gelten. Code, der ein Intervall erzeugt oder ändert, muss die Ordnungsregel einhalten.',
    },
  },
};
