// De woorden van de puzzels in het Nederlands. De namen Rattle en Stampede! en de code in <code>…</code> blijven staan.
import { plural } from '../../shared/plural.mjs';

export default {
  // Hoe een schermlezer het menu met de andere talen noemt
  language: 'Taal',

  // Voor het browsertabblad en zoekmachines
  title: 'Wees de luie helper te slim af',
  description:
    'Acht rustige puzzels over beloften. De luie helper houdt elke belofte die je vraagt, met zo weinig mogelijk werk. Vraag jij de juiste?',

  heading: 'Wees de luie helper te slim af',
  how: 'Acht rustige puzzels. De helper houdt elke belofte, met zo weinig mogelijk werk. Zorg dat hij het echt goed doet!',
  noScript: 'Deze puzzels hebben JavaScript nodig, en dat staat uit in je browser.',

  // Alleen voor schermlezers: de rij nummers bovenaan en de tekening met de helper
  puzzles: 'Puzzels',
  answer: 'Het antwoord van de helper',

  // Na de laatste puzzel. De titel staat hieronder in "script".
  end: {
    text: 'Wanneer een AI de code schrijft en een computer het bewijs controleert, blijft er één taak voor mensen over: vragen om het juiste. Dat heb je zojuist geoefend.',
    course: 'Leer Rattle',
    bridge: 'Vijf talen, één brug',
    again: 'Speel opnieuw vanaf het begin',
  },

  footer: {
    fair: 'De helper kent bij elke puzzel een paar trucs. Je browser probeert ze echt uit op veel kleine voorbeelden, de luiste eerst, en toont de eerste die al je beloften houdt.',
    game: 'Speel Stampede!',
    start: 'Ga naar de startpagina',
  },

  // Wat verschijnt terwijl je speelt
  script: {
    puzzle: (n, name) => `Puzzel ${n}: ${name}`,
    solvedPuzzle: (n, name) => `Puzzel ${n}: ${name}, opgelost`,
    count: (solved, all) => `${solved} van ${all} opgelost`,

    wish: (wish) => `<span class="who">Jij vraagt:</span> “${wish}”`,
    question: { usual: 'Welke beloften wil je?', youPromise: 'Wat beloof jij terug?', youAreLazy: 'Wat typ je in?' },

    button: { ask: 'Vraag de helper', type: 'Typ het in', next: 'Volgende puzzel', finish: 'Afronden' },

    helper: {
      asleep: 'Zzz… Maak me wakker als je klaar bent.',
      ready: 'Goed dan. Is dat alles?',
      youPromise: 'Ik ben er klaar voor. Wat beloof jij mij?',
      youAreLazy: 'Jouw beurt! Hoe lui kun je zijn?',
      pickOne: 'Kies er eerst één!',
      lazier: 'Wauw. Dat is nog luier dan ik!',
      tooMuchWork: 'De website zegt ja. Maar noem je dat lui?',
      notAccepted: 'Ha, daarmee laat de website je er niet in.',
      end: 'Ik geef het op. Jij denkt aan alles!',
    },

    board: {
      empty: 'Hier zie je wat je krijgt.',
      lastAnswer: 'Het laatste antwoord:',
      noPromise: 'Je vroeg geen enkele belofte, dus:',
      trick: 'Elke belofte is gehouden. Maar kijk:',
      stuck: 'Niemand kan dit',
      tryAgain: 'Probeer opnieuw',
      notLazy: 'Niet lui genoeg',
      solved: 'Opgelost! Nu moet de helper het echt goed doen.',
      solvedLazily: 'Opgelost! Zo lui als het maar kan.',
      end: 'Eén truc blijft over',
      impossible: 'onmogelijk',
      refused: 'Deze lijst neem ik niet aan',
      wanted: 'Jij wilde',
    },
    promisedTooMuch: 'Je hebt te veel beloofd. Nu mag de helper een prima lijst weigeren.',
    onlyNeeded: (promises) => `Je had alleen ${promises.map((promise) => `“${promise}”`).join(' en ')} nodig.`,
    notNeeded: (promise) => `Je had “${promise}” niet nodig. De rest is genoeg.`,
    seeTrick: 'Wil je een truc zien? Haal een belofte weg die je nodig had en vraag opnieuw.',
    seeTrickOfYours: 'Wil je een truc zien? Beloof nog één ding extra en vraag opnieuw.',
    more: (section, lesson) => `Meer in de cursus, hoofdstuk ${section}: ${lesson}`,

    aloud: { helper: (sentence) => `De helper zegt: ${sentence}`, row: (name, value) => `${name}: ${value}.` },

    comma: ', ',
    nothing: 'niets',
    empty: 'leeg',

    rounds: {
      biggest: {
        name: 'Het grootste getal',
        wish: 'Mijn lijst heeft getallen tot 1.000. Welke is het grootst?',
        about: 'Het antwoord:',
        brought: 'Jouw lijst',
        got: 'Het antwoord',
        promises: {
          atLeast: 'Het is minstens zo groot als elk getal in de lijst.',
          inList: 'Het is één van de getallen in de lijst.',
          bigger: 'Het is groter dan elk getal in de lijst.',
        },
        ways: {
          zero: 'Nul. Ik zeg altijd nul.',
          million: 'Een miljoen! Dat verslaat alles in jouw lijst.',
          first: 'Ik lees gewoon het eerste getal voor. Het staat in de lijst!',
          honest: 'Goed dan. Ik bekijk de hele lijst wel.',
        },
        impossible: { bigger: 'Groter dan allemaal, en er ook nog één van zijn? Dat kan niemand.' },
        learnt:
          'De ene belofte voorkomt dat het antwoord te klein is. De andere voorkomt dat het verzonnen is. Je hebt beide helften nodig.',
        short: 'Vraag om beide helften: niet te klein en niet verzonnen.',
        word: 'In Rattle heet een belofte over het antwoord <code>ensures</code>.',
      },

      order: {
        name: 'Zet op volgorde',
        wish: 'Zet mijn lijst op volgorde, van klein naar groot. Er staan gehele getallen van 0 tot 1.000 in.',
        about: 'De nieuwe lijst:',
        brought: 'Jouw lijst',
        got: 'Nieuwe lijst',
        promises: {
          inOrder: 'Hij loopt van klein naar groot.',
          asLong: 'Hij is even lang als de oude lijst.',
          hasAll: 'Elk getal uit de oude lijst staat erin.',
          sameNumbers: 'Hij bevat dezelfde getallen als de oude lijst, en elk even vaak.',
        },
        ways: {
          untouched: 'Hier is je lijst terug. Ik heb hem niet aangeraakt.',
          nothing: 'Een lege lijst. Niets erin staat in de verkeerde volgorde!',
          zeros: 'Nul, nul, nul. Even lang als die van jou, en keurig op volgorde.',
          upToThousand: 'Hier zijn alle getallen tot duizend. Die van jou zitten er vast tussen.',
          repeatLast: 'Er stond iets twee keer in. Ik vergat wat, dus ik herhaalde de laatste.',
          honest: 'Goed dan. Ik sorteer hem echt wel.',
        },
        learnt:
          '“Op volgorde” zegt niets over wat er in de lijst staat. “Dezelfde getallen, elk even vaak” is de helft die mensen vergeten.',
        short: 'Zeg wat erin moet zitten, en niet alleen hoe het eruitziet.',
        word: 'Dit is een beroemde valkuil, en de cursus heeft er een hele les over.',
      },

      guest: {
        name: 'De gastenlijst',
        wish: 'Zoek een naam op de gastenlijst. Zeg het nummer, of zeg “niet aanwezig”.',
        about: 'Het antwoord:',
        brought: 'Je zoekt',
        got: 'Het antwoord',
        names: { ana: 'Ana', ben: 'Ben', cleo: 'Cleo', dora: 'Dora' },
        search: (name, names) => `${name}, in de lijst ${names}`,
        searchNobody: (name) => `${name}, in een lege lijst`,
        place: (n) => `nummer ${n}`,
        notThere: '“niet aanwezig”',
        promises: {
          hit: 'Als het een nummer is, staat de naam op dat nummer in de lijst.',
          miss: 'Als het “niet aanwezig” is, staat de naam niet op de lijst.',
          alwaysNumber: 'Het is altijd een nummer, nooit “niet aanwezig”.',
        },
        ways: {
          notThere: 'Niet aanwezig. Ik heb niet eens gekeken.',
          numberOne: 'Nummer 1. Iedereen is nummer 1!',
          honest: 'Goed dan. Ik lees de lijst van boven naar beneden.',
        },
        impossible: {
          alwaysNumber:
            'En als de naam niet op de lijst staat? Dan klopt geen enkel nummer, en ik mag geen “niet aanwezig” zeggen.',
        },
        learnt:
          'Er zijn hier twee soorten antwoorden: een nummer en “niet aanwezig”. Elk soort heeft een eigen belofte nodig.',
        short: 'Elk soort antwoord heeft een eigen belofte nodig.',
        word: 'Een officieel Rattle-voorbeeld heeft precies deze twee beloften. Ze heten <code>hit</code>, voor gevonden, en <code>miss</code>, voor niet gevonden.',
      },

      password: {
        name: 'Nu mag jij lui zijn',
        wish: 'Een website wil een wachtwoord van je. Doe niet meer dan strikt nodig!',
        given: 'Het wachtwoord moet bevatten:',
        promises: {
          long: 'minstens 8 tekens',
          capital: 'een hoofdletter',
          number: 'een cijfer',
          sign: 'een teken, zoals ! of ?',
        },
        picks: {
          short: { password: 'Aa1!', says: 'Lui, maar te kort.' },
          hard: {
            password: 'kP8!mW4?zN6',
            says: 'Het heeft alle vier de dingen. Maar wie onthoudt dat? Veel te veel werk voor een luie helper.',
          },
          common: {
            password: 'Wachtwoord1!',
            says: 'Het heeft alle vier de dingen, en het is één van de eerste die een inbreker probeert.',
          },
          goats: {
            password: 'zeven paarse geiten spelen schaak',
            says: 'Die is echt heel lastig te raden! Maar er zit geen hoofdletter, geen cijfer en geen teken in.',
          },
        },
        learnt:
          'Deze regels zijn te zwak en te streng tegelijk. Ze laten “Wachtwoord1!” door en houden de schakende geiten tegen, die veel moeilijker te raden zijn.',
        short: 'Een slechte regel blijft slecht, ook als hij wordt nageleefd.',
        word: 'Een bewijs laat alleen zien dat een belofte is gehouden. Of het de juiste belofte was, is aan jou.',
      },

      bill: {
        name: 'De rekening delen',
        wish: 'Verdeel een rekening zo eerlijk mogelijk tussen vrienden. Hele euro’s, geen centen.',
        about: 'Wat elke vriend betaalt, in hele euro’s:',
        brought: 'De rekening',
        got: 'Zij betalen',
        sum: (euros, friends) =>
          plural('nl', friends, {
            one: `€${euros} voor ${friends} vriend`,
            other: `€${euros} voor ${friends} vrienden`,
          }),
        dollars: (n) => `€${n}`,
        promises: {
          sum: 'Alles bij elkaar is precies de rekening.',
          equal: 'Iedereen betaalt precies hetzelfde.',
          near: 'De hoogste en de laagste schelen hoogstens €1.',
          notNegative: 'Niemand betaalt minder dan €0.',
        },
        ways: {
          nobody: 'Niemand betaalt iets. Lekker eerlijk!',
          firstFriend: 'De eerste vriend betaalt voor iedereen. Klaar.',
          honest: 'Goed dan. Ik verdeel het netjes.',
        },
        impossible: { equal: 'Drie vrienden, €10, allemaal hetzelfde, en geen centen? Dat kan niemand.' },
        learnt:
          'Een belofte kan ook te streng zijn. “Precies hetzelfde” klinkt eerlijker, maar drie vrienden kunnen in hele euro’s nooit op €10 uitkomen.',
        short: 'Vraag niet om iets dat niemand kan.',
        word: 'Je had twee beloften tegelijk nodig. In Rattle verbind je ze met <code>×</code>, wat “en” betekent.',
      },

      empty: {
        name: 'Jouw deel van de afspraak',
        wish: 'En nu het grootste getal uit elke lijst, zelfs uit een lege.',
        given:
          'Dit keer staan de beloften van de helper vast: het antwoord is één van de getallen in de lijst, en minstens zo groot als alle andere.',
        about: 'Jouw lijst:',
        brought: 'Jouw lijst',
        got: 'Het antwoord',
        promises: {
          single: 'Hij heeft hoogstens één getal.',
          some: 'Hij heeft minstens één getal.',
          sorted: 'Hij staat op volgorde, van klein naar groot.',
        },
        ways: {
          onlyOne: 'Maar één getal erin? Dan is dat de grootste.',
          readLast: 'Al op volgorde? Dan lees ik alleen de laatste.',
          honest: 'Goed dan. Kom maar op met elke lijst waar iets in zit.',
        },
        impossible: {
          single: 'Een lege lijst heeft ook hoogstens één getal. En nog steeds geen grootste!',
          sorted: 'Een lege lijst staat ook op volgorde. En heeft nog steeds geen grootste getal!',
          otherwise: 'Wat is het grootste getal in een lege lijst? Dat is er niet! Jij moet mij eerst iets beloven.',
        },
        learnt:
          'Soms kan de helper zijn belofte alleen houden als jij ook iets belooft. Maar beloof niet meer dan nodig, anders mag hij een prima lijst weigeren.',
        short: 'Soms moet jij zelf ook iets beloven.',
        word: 'In Rattle heet de belofte van degene die iets vraagt <code>requires</code>.',
      },

      photos: {
        name: 'Verplaats mijn foto’s',
        wish: 'Verplaats mijn foto’s van mijn telefoon naar mijn laptop.',
        about: 'Achteraf:',
        brought: 'Vooraf',
        got: 'Achteraf',
        names: { beach: 'strand', cat: 'kat', birthday: 'verjaardag', snow: 'sneeuw', foot: 'mijn voet' },
        places: (phone, laptop) => `Telefoon: ${phone}. Laptop: ${laptop}.`,
        promises: {
          arrived: 'heeft de laptop elke foto die op de telefoon stond.',
          stays: 'heeft de telefoon nog al zijn foto’s.',
          gone: 'staan er geen foto’s meer op de telefoon.',
          kept: 'heeft de laptop nog elke foto die er al op stond.',
          nothingNew: 'heeft niemand een nieuwe foto toegevoegd.',
        },
        ways: {
          nothing: 'Ik heb niets gedaan. Alles staat nog waar het stond.',
          deleted: 'Ik heb ze allemaal gewist. Je telefoon is lekker leeg!',
          copied: 'Ik heb ze gekopieerd. Ze staan ook nog op je telefoon.',
          replaced: 'Eén klik, en jouw foto’s hebben alles op de laptop vervangen.',
          extraPhoto: 'Allemaal verplaatst! Oeps, ik maakte ook een foto van mijn voet.',
          honest: 'Goed dan. Ik zet ze één voor één over.',
        },
        impossible: { stays: 'Alle foto’s nog op de telefoon, én geen foto’s op de telefoon? Dat kan niemand.' },
        learnt:
          'Als er iets verandert, zeg dan hoe het er achteraf uitziet én wat hetzelfde moet blijven. Niemand denkt aan de verjaardagsfoto’s totdat ze weg zijn.',
        short: 'Zeg ook wat hetzelfde moet blijven.',
        word: 'In Rattle heten deze twee momenten <code>old</code> en <code>new</code>.',
      },

      twice: {
        name: 'Twee keer zoveel',
        wish: 'Ik geef je een geheel getal. Geef mij twee keer zoveel.',
        about: 'Het antwoord:',
        brought: 'Jouw getal',
        got: 'Het antwoord',
        promises: {
          two: 'Voor 2 is het 4.',
          even: 'Voor elk getal is het even.',
          ten: 'Voor 10 is het 20.',
          every: 'Voor elk getal is het dat getal plus zichzelf.',
          hundred: 'Voor 100 is het 200.',
        },
        ways: {
          zero: 'Nul. Ik zeg altijd nul.',
          always: ([number]) => `Ik zeg altijd ${2 * number}. Dat klopt voor ${number}!`,
          byHeart: (numbers) =>
            `Ik leerde de antwoorden uit mijn hoofd: ${numbers.map((n) => `${n} is ${2 * n}`).join(', ')}. Al het andere is 0.`,
          honest: 'Elk getal? Dat kan ik niet uit mijn hoofd leren. Goed dan, ik reken het wel uit.',
        },
        learnt:
          'Hoeveel getallen je ook probeert, de helper leert die antwoorden uit zijn hoofd. Tegen de juiste belofte voor elk getal helpt dat niet meer.',
        short: 'Zeg het voor elk getal, en niet maar voor een paar.',
        word: 'Een paar getallen proberen heet testen. Een bewijs dekt ze allemaal, en dat is wat Rattle vraagt.',
      },
    },

    end: {
      title: 'Je was de luie helper te slim af',
      trick:
        'Ik zou ook gewoon nooit kunnen antwoorden. In Rattle houdt de markering <code>#[total]</code> ook dat tegen.',
    },
  },
};
