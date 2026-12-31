// The history is sourced in model.js. Keep the examples distinct from the original incidents.
export default {
  title: 'Museum der Softwarefehler',
  description: 'Untersuche vier echte Pannen. Ändere eine Eingabe, brich ein Versprechen und teste eine Korrektur.',
  intro: 'Vier echte Pannen. Kannst du sie mit einem Vertrag erkennen?',
  open: 'Museum besuchen',
  home: 'Zurück zu Rattlify',
  language: 'Sprache',
  theme: 'Hellen und dunklen Modus umschalten',
  share: 'Teilen',
  close: 'Schließen',
  gallery: 'Wähle ein Exponat',
  exhibit: (n) => `Exponat ${n}`,
  run: 'Selbst ausprobieren',
  fail: 'Versprechen gebrochen',
  pass: 'Versprechen gehalten',
  skip: 'Aufruf ausgeschlossen',
  fix: 'Korrektur testen',
  undo: 'Korrektur rückgängig machen',
  reset: 'Beispiel zurücksetzen',
  playground: 'Im Experimentierbereich öffnen',
  draft: 'Museumsbeispiel',
  next: 'Nächstes Exponat',
  first: 'Erstes Exponat',
  decrease: 'Eingabe verringern',
  increase: 'Eingabe erhöhen',
  tiny: 'Diese vereinfachten Beispiele laufen im Simulator von Rattlify. Die ursprünglichen Systeme nutzten andere Software.',
  noScript: 'Aktiviere JavaScript, um die Verträge auszuprobieren.',
  badLink: 'Dieser Link zum Exponat ist ungültig. Der Rundgang beginnt hier.',
  shareTitle: 'Dieses Exponat teilen',
  shareNote:
    'Der Link öffnet dieses Exponat mit derselben Eingabe und demselben Code. Deine Stempel bleiben in diesem Browser.',
  copy: 'Link kopieren',
  copied: 'Kopiert',
  fallback: 'Markiere den Link und kopiere ihn von Hand.',
  ticket: 'Museumskarte',
  stamps: (n, total) => `${n} von ${total} Stempeln`,
  earned: 'Stempel erhalten',
  unearned: 'Noch offen',
  hint: 'Brich das Versprechen und behebe den Fehler mit derselben Eingabe, um einen Stempel zu erhalten.',
  complete: 'Rundgang abgeschlossen!',
  finale: 'Du hast alle vier Fehler entdeckt. Jeder Stempel steht für einen Fall, den du getestet und korrigiert hast.',
  print: 'Karte drucken',
  revisit: 'Zurück zu den Exponaten',
  cases: {
    ariane: {
      name: 'Ariane 5',
      topic: 'Ganzzahlüberlauf',
      title: 'Eine Zahl zu groß',
      history:
        'Beim Erstflug der Ariane 5 überschritt ein Wert den Bereich einer vorzeichenbehafteten 16-Bit-Ganzzahl. Derselbe Umwandlungsfehler legte beide Trägheitsreferenzsysteme lahm.',
      source: 'Untersuchung zu Flug 501 (PDF)',
      label: 'Betrag über 32.700',
      fail: (n, result) =>
        `32.700 + ${n} = ${Number(result).toLocaleString('de')}. Die größte 16-Bit-Ganzzahl mit Vorzeichen ist 32.767. Probiere 67.`,
      skip: (n) =>
        `Die neue Vorbedingung schließt ${(32700 + n).toLocaleString('de')} vor der Umwandlung aus. Der aufrufende Code braucht weiterhin eine Ausweichlösung oder einen breiteren Typ.`,
      pass: (n, result) =>
        `Das Ergebnis ist ${Number(result).toLocaleString('de')}. Es passt. Gehe über 67, um die Grenze zu überschreiten.`,
      note: 'Wir berechnen den Wert mit u64 und bilden nur die Obergrenze der Umwandlung ab.',
    },
    mars: {
      name: 'Raumsonde Mars Climate Orbiter',
      topic: 'Falsche Einheiten',
      title: 'Eine fehlende Umrechnung',
      history:
        'Die Bodensoftware übermittelte die Impulse der Triebwerke in Pfundkraftsekunden. Die Navigation erwartete Newtonsekunden und unterschätzte die Wirkung um etwa den Faktor 4,45. Die NASA verlor die Raumsonde.',
      source: 'Unfallbericht der NASA (PDF)',
      label: 'Impuls in lbf·s',
      fail: (n, result, want) =>
        `Wer ${n} lbf·s als ${result} N·s liest, erhält einen zu kleinen Impuls. Das Modell erwartet ${want} N·s.`,
      pass: (n, want) =>
        n === 0
          ? 'Null sieht in beiden Einheiten gleich aus. Probiere einen positiven Impuls, um den Unterschied zu sehen.'
          : `Die Funktion rechnet ${n} lbf·s jetzt in etwa ${want} N·s um. Die Einheiten stimmen überein.`,
      note: 'Wir nähern den Faktor mit 445 / 100 an und verwenden Vielfache von 20, damit das Modell nicht runden muss.',
    },
    azure: {
      name: 'Windows Azure',
      topic: 'Schalttag',
      title: 'Das Datum, das es nie gab',
      history:
        'Am 29. Februar 2012 addierte Azure ein Jahr, um das Ablaufdatum eines Zertifikats festzulegen. Den 29. Februar 2013 gab es nicht. Der Fehler störte den Dienst.',
      source: 'Vorfallsbericht von Microsoft',
      label: 'Tag im Februar 2012',
      fail: () =>
        `Den 29. ins Jahr 2013 zu übertragen ergibt ein ungültiges Datum. Der Februar hatte damals nur 28 Tage.`,
      pass: (n, result) =>
        n === 29
          ? 'Das Modell nutzt den 28. Februar 2013, den letzten gültigen Tag des Monats.'
          : `Den ${result}. Februar gibt es in beiden Jahren. Probiere den 29.`,
      note: 'Wir haben den letzten gültigen Tag gewählt. Eine andere Ablaufregel könnte den 1. März vorsehen.',
    },
    s3: {
      name: 'Amazon S3',
      topic: 'Kapazitätsgrenze',
      title: 'Zu wenige Server in Betrieb',
      history:
        'Bei Wartungsarbeiten im Norden Virginias nahm eine falsche Eingabe mehr Server als geplant vom Netz. Zwei S3-Subsysteme mussten neu starten, was den Dienst unterbrach.',
      source: 'Vorfallsbericht von AWS',
      label: 'Server vom Netz nehmen',
      fail: (n, result) =>
        `Nimmst du ${n} von 12 vom Netz, bleiben ${result} übrig. Dieses Beispiel braucht mindestens 4 laufende Server.`,
      pass: (n, result) => `In der Gruppe laufen ${result} von 12 Servern weiter. Nimm mehr als 8 vom Netz.`,
      skip: (n) =>
        `Die Vorbedingung blockiert die Anfrage, ${n} Server vom Netz zu nehmen. Der aufrufende Code muss mindestens 4 von 12 online lassen.`,
      note: 'Die Serverzahlen dienen zur Veranschaulichung. AWS führte nach dem Vorfall Prüfungen der Mindestkapazität ein.',
    },
  },
};
