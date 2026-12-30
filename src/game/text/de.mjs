// Alle Texte des Spiels Stampede! Namen (Stampede!, Ra, Rattle) und Code (x, a + b, if, u8, %, ≤, ≢, ≡, ×, cross, stampede) bleiben unverändert.
import { plural } from '../../shared/plural.mjs';

export default {
  language: 'Sprache',

  title: 'Stampede! Ein Spiel über Beweise',
  description:
    'Zahlen stürmen die Straße entlang. Tippe alle an, die gegen die Regel verstoßen, bevor sie die Brücke erreichen. Bis 256 auf einmal kommen und nur noch ein Beweis hilft.',

  intro: 'Tippe die Zahlen an, die gegen die Regel verstoßen, <span>bevor sie die Brücke erreichen.</span>',
  play: 'Spielen',
  endlessRounds: 'Endlosrunden',
  puzzles: 'Lieber ruhige Rätsel',
  startPage: 'Startseite',

  noScript: {
    why: 'Dieses Spiel braucht JavaScript, aber es ist in deinem Browser ausgeschaltet.',
    link: 'Zur Startseite',
  },

  labels: { canvas: 'Die Straße zur Brücke mit nummerierten Läufern', otherPages: 'Weitere Seiten', pause: 'Pause' },

  script: {
    sound: 'Ton',
    slower: 'Langsamere Läufer',
    best: (score) => `Dein Rekord liegt bei ${score}.`,

    prove: {
      button: 'Beweis es!',
      done: 'Bewiesen',
      ready: 'Beweis es',
      notReady: (written, all) => `Beweis es. ${written} von ${all} Teilen des Beweises sind geschrieben`,
    },

    planks: (left, all) => `${left} von ${all} Planken übrig`,
    across: (n) => `${n} drüben`,

    rules: {
      small: {
        title: (n) => `Kleiner als ${n}`,
        road: (n) => `unter ${n}`,
        no: (x, n) => `${x} ist nicht kleiner als ${n}.`,
        yes: (x, n) => `${x} ist kleiner als ${n}.`,
        explain: (n) => `x ist die Zahl auf einem Läufer. Die Brücke verlangt, dass x kleiner als ${n} ist.`,
      },
      upto: {
        title: (n) => `${n} oder kleiner`,
        road: (n) => `bis ${n}`,
        no: (x, n) => `${x} ist größer als ${n}.`,
        yes: (x, n) => `${x} ist kleiner als ${n}.`,
        allowedNow: (n) => `${n} darf jetzt durch.`,
        equal: (n) => `${n} ist nicht größer als ${n}.`,
        explain: (n) => `≤ bedeutet „kleiner oder gleich“, also darf auch ${n} hinüber.`,
      },
      not: {
        title: (n) => `Jede Zahl außer ${n}`,
        road: (n) => `nicht ${n}`,
        no: (n) => `${n} ist die einzige Zahl, die nicht hinüberdarf.`,
        yes: (x, n) => `${x} ist nicht ${n}.`,
        explain: (n) => `≢ bedeutet „ist nicht“. Nur ${n} muss draußen bleiben.`,
      },
      even: {
        title: 'Nur gerade Zahlen',
        road: 'gerade',
        no: (x) => `${x} ist ungerade.`,
        yes: (x) => `${x} ist gerade.`,
        explain:
          'Gerade Zahlen enden auf 0, 2, 4, 6 oder 8. % ist der Rest beim Teilen: 7 % 2 ist 1, 8 % 2 ist 0. ≡ bedeutet „ist gleich“.',
      },
      tens: {
        title: 'Nur 0, 10, 20 …',
        road: '0, 10, 20 …',
        no: (x, digit) => `${x} endet auf ${digit}, nicht auf 0.`,
        yes: (x) => `${x} endet auf 0.`,
        zero: '0 % 10 ist 0.',
        explain:
          'Diese Zahlen enden auf 0. % ist der Rest beim Teilen: 25 % 10 ist 5, 30 % 10 ist 0. ≡ bedeutet „ist gleich“.',
      },
      between: {
        title: (a, b) => `Von ${a} bis ${b}`,
        road: (a, b) => `${a} bis ${b}`,
        tooSmall: (x, a) => `${x} ist kleiner als ${a}.`,
        tooBig: (x, b) => `${x} ist größer als ${b}.`,
        yes: (x, a, b) => `${x} liegt zwischen ${a} und ${b}.`,
        explain: '× zwischen zwei Regeln bedeutet „und“. Beide müssen wahr sein.',
      },
      place: {
        title: (last) => `Plätze 0 bis ${last}`,
        road: (last) => `0 bis ${last}`,
        no: (i, last) => `Platz ${i} gibt es nicht, der letzte ist ${last}.`,
        yes: (i) => `Platz ${i} ist in der Liste.`,
        explain: (count, last) => {
          const inWords = { 3: 'drei', 4: 'vier', 5: 'fünf', 6: 'sechs', 7: 'sieben' }[count];
          return `Ein Läufer trägt eine Platznummer, die fette unter einer Kiste. Wir zählen ab 0, also ist der letzte von ${inWords} Plätzen ${last}.`;
        },
      },
      sum: {
        title: 'Zusammen höchstens 255',
        road: 'bis 255',
        no: (a, b, sum) => `${a} + ${b} ist ${sum}, mehr als 255.`,
        yes: (a, b, sum) => `${a} + ${b} ist nur ${sum}.`,
        explain: 'Jeder Läufer trägt zwei Zahlen. Ein u8 endet bei 255 – ist a + b größer, passt es nicht.',
      },
      order: {
        title: 'Die erste ist nicht größer',
        road: 'low, high',
        no: (a, b) => `${a} ist größer als ${b}.`,
        yes: (a, b) => `${a} ist kleiner als ${b}.`,
        equal: (a) => `${a} und ${a} sind gleich, das ist in Ordnung.`,
        explain: 'Jeder Läufer trägt zwei Zahlen, low und high. ≤ lässt auch gleiche durch.',
      },
      nobody: {
        title: 'Kleiner als 0',
        road: 'unter 0',
        no: (x) => `${x} ist nicht kleiner als 0. Niemand ist es.`,
        explain: 'Überleg vor dem Tippen: Wer darf hier überhaupt hinüber?',
        after: 'Niemand konnte hinüber. Eine Regel, die niemand erfüllt, ist nutzlos – selbst mit perfektem Beweis.',
      },
      everybody: {
        title: '255 oder kleiner',
        road: 'bis 255',
        yes: (x) => `${x} passt. Ein u8 ist nie größer als 255.`,
        explain: 'Überleg vor dem Tippen: x ist ein u8, also von 0 bis 255.',
        after: 'Alle dürfen hinüber: Ein u8 ist nie größer als 255. Diese Regel hat gar nichts verlangt.',
      },
    },

    pops: {
      close: (points) => `Knapp! +${points}`,
      saved: (points) => `Puh! +${points}`,
      double: (points) => `Doppelt! +${points}`,
      strike: (points) => `Strike! +${points}`,
      oops: 'Ups!',
      lazy: (points) => `Reicht doch! +${points}`,
      turnBack: (n, points) =>
        plural('de', n, { one: `${n} dreht um! +${points}`, other: `${n} drehen um! +${points}` }),
    },

    say: {
      stop42: { tap: 'Stoppe 42! Tippe sie an.', keys: 'Stoppe 42! Drücke ↓.' },
      let3Cross: 'Ja! Jetzt 3. Sie ist kleiner als 10, also lass sie durch.',
      keep3: 'Nein, lass 3 durch! Sie ist kleiner als 10.',
      lessonDone: 'Gut! Jeder Treffer gibt mir Zeit für einen Beweis. Stoppe die falschen!',

      waves: [
        'Tippe alle an, die gegen die Regel verstoßen!',
        'Triff sie auf dem gelben Streifen für mehr Punkte!',
        'Wen du triffst, der räumt falsche dahinter gleich mit um.',
        'Achte auf die letzte Ziffer.',
        'Vorsicht, manche wechseln die Spur.',
      ],

      proofAsGift: 'Mein Beweis ist fertig! Und da kommen sie …',
      tooMany: { tap: 'Zu viele! Drücke „Beweis es!“', keys: 'Zu viele! Drücke die Leertaste.' },
      proofReady: {
        tap: 'Mein Beweis ist fertig. Drücke „Beweis es!“',
        keys: 'Mein Beweis ist fertig. Drücke die Leertaste!',
      },
      proofStillReady: {
        tap: 'Mein Beweis ist noch bereit. Drücke „Beweis es!“',
        keys: 'Mein Beweis ist noch bereit. Drücke die Leertaste!',
      },
      proved: 'Bewiesen! Nur gute Zahlen kommen durch das neue „if“. Tippe sie für Extrapunkte!',

      sorry: (number, why) => `Entschuldige, ${number}! ${why}`,
      unchecked: (why) => `Die Brücke prüft nicht. ${why}`,
      hidden: 'Warte! Ich kann die Zahl noch nicht sehen.',

      lazy: (points) => `Der Langsame durfte durch. ${points} Punkte fürs Abwarten!`,
      boxesFell: (last) => `Kisten sind gefallen! Der letzte Platz ist jetzt ${last}.`,

      wellDone: ['Gut gemacht!', 'Starke Leistung!', 'Die Brücke steht noch!'],
      didNotLook: 'Siehst du? Ich habe keinen einzigen angeschaut.',
      mendedPlank: 'Ich habe dir eine Planke geflickt.',
      mendedCracks: 'Ich habe die Risse ausgebessert.',
      mendedRound: 'Kein Fehler! Dafür habe ich etwas repariert.',

      allAtOnce: 'Alle 256 auf einmal! Schnell, tippen!',
      smallerThan200: (x) => `${x} ist kleiner als 200!`,
      stop: (caught) => `Stopp! Du hast ${caught} von 56 erwischt. Von Hand schafft das niemand. Beweis es!`,
      openRoad: 'Bewiesen! Das „if“ schickt die falschen heim. Niemand muss aufpassen.',
    },

    cards: {
      sign: {
        over: 'Die Brücke verlangt',
        mayCross: 'Darf durch',
        tapIt: 'Antippen!',
        keys: 'Tasten: ← ↓ → treffen den ersten Läufer einer Spur. Leertaste ist „Beweis es!“',
        go: 'Los!',
      },
      pause: {
        title: 'Pause',
        rules:
          'Tippe die Läufer an, die gegen die Regel verstoßen. Die meisten Punkte gibt es auf dem gelben Streifen. Ein falscher Tipp reißt eine Planke an.',
        proof: 'Jeder Treffer gibt Ra Zeit, einen Beweis zu schreiben. Sobald er fertig ist, drücke „Beweis es!“',
        keys: 'Tasten: ← ↓ → treffen den ersten Läufer einer Spur. Leertaste ist „Beweis es!“, P ist Pause.',
        goOn: 'Weiter',
        stop: 'Spiel beenden',
      },
      lost: {
        title: 'Die Brücke ist weg',
        tappedGoodOne: (why) => `Du hast eine gute Zahl angetippt. ${why}`,
        again: (wave) => `Welle ${wave} nochmal probieren`,
        back: 'Zurück zum Anfang',
        newBest: (round) => `Neuer Rekord! Du hast Runde ${round} erreicht.`,
        notBest: (round, missing, points) =>
          plural('de', missing, {
            one: `Du hast Runde ${round} erreicht. Nur noch ${points} Punkt bis zum neuen Rekord!`,
            other: `Du hast Runde ${round} erreicht. Nur noch ${points} Punkte bis zum neuen Rekord!`,
          }),
        playAgain: 'Nochmal spielen',
      },

      big: {
        ready:
          'Du bist richtig gut darin! Aber ein u8 kann jede Zahl von 0 bis 255 sein – und jetzt kommen alle 256 <strong>auf einmal</strong>.',
        start: 'Her mit ihnen!',
      },
      fail: {
        stamp: 'Das baut nicht',
        why: '<code>cross</code> verlangt <code>x &lt; 200</code>, und wer es aufruft, muss dafür sorgen. <code>stampede</code> tut das nicht: es nimmt jedes x. Deshalb bricht der Build ab, und so ein Programm startet nie.',
        check: 'Zuerst mit „if“ prüfen',
      },
      builds: {
        stamp: 'Das baut',
        why: 'Im <code>if</code> ist x immer kleiner als 200. Das ist der Grund, und der Beweis braucht ihn nur einmal für alle 256 Zahlen, bevor überhaupt jemand losläuft.',
        open: 'Straße freigeben!',
      },
      end: {
        title: 'Alle 200 haben es geschafft!',
        missed: (watched, missed) => {
          const runners = plural('de', watched, { one: `${watched} Läufer`, other: `${watched} Läufer` });
          const badOnes = plural('de', missed, { one: `${missed} falschen`, other: `${missed} falsche` });
          return `Du hast ${runners} von Hand beobachtet und ${badOnes} durchgelassen.`;
        },
        stopped: (watched, stopped) => {
          const runners = plural('de', watched, { one: `${watched} Läufer`, other: `${watched} Läufer` });
          const goodOnes = plural('de', stopped, { one: `${stopped} guten`, other: `${stopped} gute` });
          return `Du hast ${runners} von Hand beobachtet und keinen falschen übersehen, aber ${goodOnes} gestoppt.`;
        },
        perfect: (watched) => {
          const runners = plural('de', watched, { one: `${watched} Läufer`, other: `${watched} Läufer` });
          return `Du hast ${runners} von Hand beobachtet und keinen übersehen. Adleraugen!`;
        },
        caughtAll:
          'Du hast in der letzten Runde sogar alle 56 falschen erwischt. Wahnsinn! Mit dem „if“ muss das niemand.',
        caughtSome: (caught, rest) =>
          `In der letzten Runde hast du ${caught} von 56 falschen erwischt. Das „if“ hat die übrigen ${rest} nach Hause geschickt, ohne dass jemand aufpassen musste.`,
        caughtNone:
          'In der letzten Runde hat das „if“ alle 56 falschen nach Hause geschickt, und niemand musste aufpassen.',
        proof: (lastRound) =>
          `${lastRound} Ra hat es bewiesen, bevor jemand loslief. Derselbe Beweis würde für Milliarden Läufer funktionieren.`,
        inARow: 'Längste Serie',
        keepGoing: 'Weiterspielen',
        learn: 'Rattle lernen',
      },

      pick: {
        over: (round) => `Runde ${round}`,
        title: 'Welches Schild möchtest du?',
        faster: 'Jede Runde wird schneller. Nach einer fehlerfreien Runde flicke ich eine Planke.',
        normal: 'Normale Punkte',
        double: 'Doppelte Punkte',
        stop: 'Hier aufhören',
      },

      score: 'Punkte',
      bestScore: 'Dein Rekord',
    },

    copy: {
      button: 'Ergebnis kopieren',
      done: 'Kopiert',
      failed: 'Kopieren hat nicht geklappt',
      lost: (score, round, number) =>
        `Ich habe ${score} Punkte geholt und Runde ${round} in Stampede! erreicht. Dann hat mich ${number} erwischt. Schaffst du mehr?`,
      won: (watched, missed) =>
        `Ich habe ${watched} Läufer in Stampede! beobachtet und ${missed} übersehen. Der Beweis hat keinen beobachtet und keinen übersehen.`,
    },
  },
};
