// Die Texte der Rätsel. Namen (Rattle, Stampede!) und Code in <code>…</code> bleiben unverändert.
import { plural } from '../../shared/plural.mjs';

export default {
  language: 'Sprache',

  title: 'Überliste den faulen Helfer',
  description:
    'Acht ruhige Rätsel über Versprechen. Der faule Helfer hält jedes Versprechen, das du verlangst – mit so wenig Arbeit wie möglich. Kannst du die richtigen verlangen?',

  heading: 'Überliste den faulen Helfer',
  how: 'Acht ruhige Rätsel. Der Helfer hält jedes Versprechen mit so wenig Arbeit wie möglich. Bring ihn dazu, den Auftrag richtig zu erledigen!',
  noScript: 'Diese Rätsel brauchen JavaScript, aber es ist in deinem Browser ausgeschaltet.',

  puzzles: 'Rätsel',
  answer: 'Die Antwort des Helfers',

  end: {
    text: 'Wenn eine KI den Code schreibt und ein Computer den Beweis prüft, bleibt eine Aufgabe für Menschen: das Richtige zu verlangen. Genau das hast du gerade geübt.',
    course: 'Rattle lernen',
    bridge: 'Fünf Sprachen, eine Brücke',
    again: 'Nochmal von vorn spielen',
  },

  footer: {
    fair: 'Der Helfer kennt in jedem Rätsel ein paar Tricks. Dein Browser probiert sie wirklich an vielen kleinen Beispielen aus – den faulsten zuerst – und zeigt den ersten, der alle deine Versprechen hält.',
    game: 'Stampede! spielen',
    start: 'Zur Startseite',
  },

  script: {
    puzzle: (n, name) => `Rätsel ${n}: ${name}`,
    solvedPuzzle: (n, name) => `Rätsel ${n}: ${name}, gelöst`,
    count: (solved, all) => `${solved} von ${all} gelöst`,

    wish: (wish) => `<span class="who">Du fragst:</span> „${wish}“`,
    question: {
      usual: 'Welche Versprechen willst du?',
      youPromise: 'Was versprichst du im Gegenzug?',
      youAreLazy: 'Was gibst du ein?',
    },

    button: { ask: 'Helfer fragen', type: 'Eingeben', next: 'Nächstes Rätsel', finish: 'Abschließen' },

    helper: {
      asleep: 'Zzz… Weck mich, wenn du bereit bist.',
      ready: 'Alles klar. War das alles?',
      youPromise: 'Ich bin bereit. Was versprichst du mir?',
      youAreLazy: 'Du bist dran! Wie faul kannst du sein?',
      pickOne: 'Wähle zuerst eins aus!',
      lazier: 'Wow. Das ist ja noch fauler als ich!',
      tooMuchWork: 'Die Website sagt ja. Aber das nennst du faul?',
      notAccepted: 'Ha, damit lässt dich die Website nicht rein.',
      end: 'Ich gebe auf. Du denkst wirklich an alles!',
    },

    board: {
      empty: 'Hier siehst du, was du bekommst.',
      lastAnswer: 'Die letzte Antwort:',
      noPromise: 'Du hast kein Versprechen verlangt, also:',
      trick: 'Jedes Versprechen ist gehalten. Aber schau:',
      stuck: 'Das schafft niemand',
      tryAgain: 'Nochmal probieren',
      notLazy: 'Nicht faul genug',
      solved: 'Gelöst! Jetzt muss der Helfer es richtig machen.',
      solvedLazily: 'Gelöst! Fauler geht es nicht.',
      end: 'Ein Trick bleibt noch',
      impossible: 'unmöglich',
      refused: 'Diese Liste nehme ich nicht',
      wanted: 'Du wolltest',
    },
    promisedTooMuch: 'Du hast zu viel versprochen. Jetzt darf der Helfer eine völlig gute Liste ablehnen.',
    onlyNeeded: (promises) => `Du brauchtest nur ${promises.map((promise) => `„${promise}“`).join(' und ')}.`,
    notNeeded: (promise) => `Du brauchtest „${promise}“ nicht. Der Rest reicht.`,
    seeTrick: 'Willst du einen Trick sehen? Nimm ein nötiges Versprechen weg und frag nochmal.',
    seeTrickOfYours: 'Willst du einen Trick sehen? Versprich eine Sache mehr und frag nochmal.',
    more: (section, lesson) => `Mehr im Kurs, Abschnitt ${section}: ${lesson}`,

    aloud: { helper: (sentence) => `Der Helfer sagt: ${sentence}`, row: (name, value) => `${name}: ${value}.` },

    comma: ', ',
    nothing: 'nichts',
    empty: 'leer',

    rounds: {
      biggest: {
        name: 'Die größte Zahl',
        wish: 'Meine Liste enthält Zahlen bis 1.000. Welche ist die größte?',
        about: 'Die Antwort:',
        brought: 'Deine Liste',
        got: 'Die Antwort',
        promises: {
          atLeast: 'Sie ist mindestens so groß wie jede Zahl in der Liste.',
          inList: 'Sie ist eine der Zahlen in der Liste.',
          bigger: 'Sie ist größer als jede Zahl in der Liste.',
        },
        ways: {
          zero: 'Null. Ich sage immer 0.',
          million: 'Eine Million! Die schlägt alles in deiner Liste.',
          first: 'Ich lese einfach die erste Zahl vor. Die steht in der Liste!',
          honest: 'Na gut. Ich schaue die ganze Liste durch.',
        },
        impossible: { bigger: 'Größer als alle und gleichzeitig eine davon? Das schafft niemand.' },
        learnt:
          'Ein Versprechen verhindert, dass die Antwort zu klein ist. Das andere verhindert, dass sie erfunden ist. Du brauchst beide Hälften.',
        short: 'Verlange beide Hälften: nicht zu klein und nicht erfunden.',
        word: 'In Rattle heißt ein Versprechen über die Antwort <code>ensures</code>.',
      },

      order: {
        name: 'Bring es in Ordnung',
        wish: 'Sortiere meine Liste von klein nach groß. Sie enthält ganze Zahlen von 0 bis 1.000.',
        about: 'Die neue Liste:',
        brought: 'Deine Liste',
        got: 'Neue Liste',
        promises: {
          inOrder: 'Sie geht von klein nach groß.',
          asLong: 'Sie ist genauso lang wie die alte Liste.',
          hasAll: 'Sie enthält jede Zahl, die in der alten Liste war.',
          sameNumbers: 'Sie enthält dieselben Zahlen wie die alte Liste, und jede genauso oft.',
        },
        ways: {
          untouched: 'Hier hast du deine Liste zurück. Ich habe sie nicht angerührt.',
          nothing: 'Eine leere Liste. Nichts darin ist in der falschen Reihenfolge!',
          zeros: 'Nur Nullen. Genauso lang wie deine und perfekt sortiert.',
          upToThousand: 'Hier sind alle Zahlen bis tausend. Deine sind irgendwo dabei.',
          repeatLast: 'Irgendetwas war zweimal drin. Ich weiß nicht mehr was, also habe ich die letzte wiederholt.',
          honest: 'Na gut. Ich sortiere sie wirklich.',
        },
        learnt:
          '„Sortiert“ sagt nichts darüber, was in der Liste steht. „Dieselben Zahlen, jede genauso oft“ ist die Hälfte, die Menschen vergessen.',
        short: 'Sag, was drin sein muss, und nicht nur, wie es aussieht.',
        word: 'Das ist eine berühmte Falle, und der Kurs hat eine ganze Lektion darüber.',
      },

      guest: {
        name: 'Die Gästeliste',
        wish: 'Finde einen Namen auf der Gästeliste. Sag mir seine Nummer oder sag ‚nicht da‘.',
        about: 'Die Antwort:',
        brought: 'Du suchst',
        got: 'Die Antwort',
        names: { ana: 'Anna', ben: 'Ben', cleo: 'Cleo', dora: 'Dora' },
        search: (name, names) => `${name}, in der Liste ${names}`,
        searchNobody: (name) => `${name}, in der leeren Liste`,
        place: (n) => `Nummer ${n}`,
        notThere: '„nicht da“',
        promises: {
          hit: 'Wenn es eine Nummer ist, steht der Name auf diesem Platz der Liste.',
          miss: 'Wenn es „nicht da“ ist, steht der Name nicht auf der Liste.',
          alwaysNumber: 'Es ist immer eine Nummer und nie „nicht da“.',
        },
        ways: {
          notThere: 'Nicht da. Ich habe nicht mal nachgesehen.',
          numberOne: 'Nummer 1. Alle sind Nummer 1!',
          honest: 'Na gut. Ich lese die Liste von oben bis unten.',
        },
        impossible: {
          alwaysNumber:
            'Und wenn der Name nicht auf der Liste steht? Dann stimmt keine Nummer, und „nicht da“ darf ich nicht sagen.',
        },
        learnt:
          'Hier gibt es zwei Arten von Antworten: eine Nummer und „nicht da“. Jede Art braucht ein eigenes Versprechen.',
        short: 'Jede Art von Antwort braucht ein eigenes Versprechen.',
        word: 'Ein offizielles Rattle-Beispiel hat genau diese beiden Versprechen. Sie heißen <code>hit</code> für gefunden und <code>miss</code> für nicht gefunden.',
      },

      password: {
        name: 'Jetzt bist du faul',
        wish: 'Eine Website verlangt ein Passwort von dir. Tu nur so viel, wie du unbedingt musst!',
        given: 'Das Passwort muss enthalten:',
        promises: {
          long: 'mindestens 8 Zeichen',
          capital: 'einen Großbuchstaben',
          number: 'eine Ziffer',
          sign: 'ein Sonderzeichen wie ! oder ?',
        },
        picks: {
          short: { password: 'Aa1!', says: 'Faul, aber zu kurz.' },
          hard: {
            password: 'kP8!mZ4?wQ6',
            says: 'Hat alle vier Dinge. Aber wer kann sich das merken? Viel zu viel Arbeit für einen faulen Helfer.',
          },
          common: {
            password: 'Passwort1!',
            says: 'Hat alle vier Dinge, und es gehört zu den ersten, die ein Dieb probiert.',
          },
          goats: {
            password: 'sieben lila ziegen spielen schach',
            says: 'Das ist wirklich schwer zu erraten! Aber es hat keinen Großbuchstaben, keine Ziffer und kein Sonderzeichen.',
          },
        },
        learnt:
          'Diese Regeln sind zu schwach und zu streng zugleich. Sie lassen „Passwort1!“ durch und sperren die schachspielenden Ziegen aus, die viel schwerer zu erraten sind.',
        short: 'Eine schlechte Regel bleibt schlecht, auch wenn sie erfüllt wird.',
        word: 'Ein Beweis zeigt nur, dass ein Versprechen gehalten wurde. Ob es das richtige Versprechen war, liegt an dir.',
      },

      bill: {
        name: 'Rechnung teilen',
        wish: 'Teile eine Rechnung so gerecht wie möglich unter Freunden auf. Ganze Euro, keine Cent.',
        about: 'Was jeder zahlt, in ganzen Euro:',
        brought: 'Die Rechnung',
        got: 'Sie zahlen',
        sum: (dollars, friends) =>
          plural('de', friends, {
            one: `${dollars} € für ${friends} Freund`,
            other: `${dollars} € für ${friends} Freunde`,
          }),
        dollars: (n) => `${n} €`,
        promises: {
          sum: 'Alle Beträge zusammen ergeben genau die Rechnung.',
          equal: 'Alle zahlen genau gleich viel.',
          near: 'Der höchste und der niedrigste Betrag liegen höchstens 1 € auseinander.',
          notNegative: 'Niemand zahlt weniger als 0 €.',
        },
        ways: {
          nobody: 'Niemand zahlt irgendetwas. Sehr fair!',
          firstFriend: 'Der erste Freund zahlt für alle. Fertig.',
          honest: 'Na gut. Ich teile es ordentlich auf.',
        },
        impossible: { equal: 'Drei Freunde, 10 €, alle gleich viel und keine Cent? Das schafft niemand.' },
        learnt:
          'Ein Versprechen kann auch zu streng sein. „Genau gleich viel“ klingt gerechter, aber dann kommen drei Freunde in ganzen Euro nie auf 10 €.',
        short: 'Verlange nichts, was niemand schaffen kann.',
        word: 'Du brauchtest zwei Versprechen zugleich. In Rattle verbindest du sie mit <code>×</code>, das „und“ bedeutet.',
      },

      empty: {
        name: 'Deine Seite der Abmachung',
        wish: 'Und jetzt die größte Zahl einer beliebigen Liste – selbst einer leeren.',
        given:
          'Diesmal stehen die Versprechen des Helfers fest: Die Antwort ist eine der Zahlen in der Liste und mindestens so groß wie alle anderen.',
        about: 'Deine Liste:',
        brought: 'Deine Liste',
        got: 'Die Antwort',
        promises: {
          single: 'Sie hat höchstens eine Zahl.',
          some: 'Sie hat mindestens eine Zahl.',
          sorted: 'Sie ist von klein nach groß sortiert.',
        },
        ways: {
          onlyOne: 'Nur eine Zahl drin? Dann ist das die größte.',
          readLast: 'Schon sortiert? Dann lese ich einfach nur die letzte.',
          honest: 'Na gut. Bring mir irgendeine Liste, in der etwas steht.',
        },
        impossible: {
          single: 'Eine leere Liste hat auch höchstens eine Zahl. Und trotzdem keine größte!',
          sorted: 'Eine leere Liste ist auch sortiert. Und hat trotzdem keine größte Zahl!',
          otherwise:
            'Was ist die größte Zahl in einer leeren Liste? Es gibt keine! Du musst mir zuerst etwas versprechen.',
        },
        learnt:
          'Manchmal kann der Helfer sein Versprechen nur halten, wenn auch du etwas versprichst. Versprich aber nur, was er braucht, sonst darf er eine völlig gute Liste ablehnen.',
        short: 'Manchmal musst auch du etwas versprechen.',
        word: 'In Rattle heißt das Versprechen dessen, der fragt, <code>requires</code>.',
      },

      photos: {
        name: 'Verschiebe meine Fotos',
        wish: 'Verschiebe meine Fotos vom Handy auf den Laptop.',
        about: 'Danach:',
        brought: 'Vorher',
        got: 'Danach',
        names: { beach: 'Strand', cat: 'Katze', birthday: 'Geburtstag', snow: 'Schnee', foot: 'mein Fuß' },
        places: (phone, laptop) => `Handy: ${phone}. Laptop: ${laptop}.`,
        promises: {
          arrived: 'Der Laptop hat jedes Foto, das auf dem Handy war.',
          stays: 'Das Handy hat noch alle seine Fotos.',
          gone: 'Auf dem Handy sind keine Fotos mehr.',
          kept: 'Der Laptop hat noch jedes Foto, das er vorher hatte.',
          nothingNew: 'Niemand hat ein neues Foto hinzugefügt.',
        },
        ways: {
          nothing: 'Ich habe nichts getan. Alles liegt noch da, wo es war.',
          deleted: 'Ich habe alle gelöscht. Dein Handy ist schön leer!',
          copied: 'Ich habe sie kopiert. Sie sind auch noch auf deinem Handy.',
          replaced: 'Ein Klick, und deine Fotos haben alles auf dem Laptop ersetzt.',
          extraPhoto: 'Alles verschoben! Ups, ich habe auch ein Foto von meinem Fuß gemacht.',
          honest: 'Na gut. Ich übertrage sie einzeln.',
        },
        impossible: { stays: 'Alle Fotos noch auf dem Handy und keine Fotos mehr auf dem Handy? Das schafft niemand.' },
        learnt:
          'Wenn sich etwas ändert, sag, wie es danach aussieht – und auch, was so bleiben muss, wie es war. An die Geburtstagsfotos denkt niemand, bis sie weg sind.',
        short: 'Sag auch, was so bleiben muss, wie es war.',
        word: 'In Rattle heißen diese beiden Zeitpunkte <code>old</code> und <code>new</code>.',
      },

      twice: {
        name: 'Das Doppelte',
        wish: 'Ich gebe dir eine ganze Zahl. Gib mir das Doppelte zurück.',
        about: 'Die Antwort:',
        brought: 'Deine Zahl',
        got: 'Die Antwort',
        promises: {
          two: 'Für 2 ist es 4.',
          even: 'Für jede Zahl ist es gerade.',
          ten: 'Für 10 ist es 20.',
          every: 'Für jede Zahl ist es diese Zahl plus sich selbst.',
          hundred: 'Für 100 ist es 200.',
        },
        ways: {
          zero: 'Null. Ich sage immer 0.',
          always: ([number]) => `Ich sage immer ${2 * number}. Für ${number} stimmt das!`,
          byHeart: (numbers) =>
            `Ich habe die Antworten auswendig gelernt: ${numbers.map((n) => `${n} ist ${2 * n}`).join(', ')}. Alles andere ist 0.`,
          honest: 'Jede Zahl? Das kann ich nicht auswendig lernen. Na gut, ich rechne es aus.',
        },
        learnt:
          'Egal wie viele Zahlen du probierst: Der Helfer lernt diese Antworten auswendig. Gegen das richtige Versprechen über jede Zahl hilft das nicht mehr.',
        short: 'Sag es für jede Zahl, nicht nur für ein paar.',
        word: 'Ein paar Zahlen zu probieren heißt Testen. Ein Beweis deckt alle ab – und genau das verlangt Rattle.',
      },
    },

    end: {
      title: 'Du hast den faulen Helfer überlistet',
      trick: 'Ich könnte einfach nie antworten. In Rattle verhindert auch das die Markierung <code>#[total]</code>.',
    },
  },
};
