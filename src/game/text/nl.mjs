// Alle woorden van het spel Stampede! in het Nederlands.
// Niet vertaald: de namen Stampede!, Ra en Rattle, en alles wat code is: x, a + b, if, u8, %, ≤, ≢, ≡, ×, cross, stampede.
import { plural } from '../../shared/plural.mjs';

export default {
  // Voor schermlezers: de naam van de lijst met talen
  language: 'Taal',

  // In het browsertabblad en in zoekresultaten
  title: 'Stampede! Een spel over bewijzen',
  description:
    'Getallen stormen over de weg. Tik op degene die de regel breken voordat ze de brug bereiken. Totdat er 256 tegelijk komen en alleen een bewijs nog helpt.',

  // Het eerste scherm. De woorden in <span> blijven op één regel staan, als er ruimte is.
  intro: 'Tik op de getallen die de regel breken, <span>voordat ze de brug bereiken.</span>',
  play: 'Speel',
  endlessRounds: 'Eindeloze ronden',
  puzzles: 'Liever rustige puzzels',
  startPage: 'Startpagina',

  // In plaats van het spel, als JavaScript is uitgeschakeld
  noScript: { why: 'Dit spel heeft JavaScript nodig, en dat staat uit in je browser.', link: 'Ga naar de startpagina' },

  // Alleen voor schermlezers
  labels: { canvas: 'De weg naar de brug, met genummerde lopers', otherPages: 'Andere pagina’s', pause: 'Pauze' },

  // Alles wat het spel zegt terwijl het draait
  script: {
    // Twee schakelaars. Ze staan ook op het eerste scherm.
    sound: 'Geluid',
    slower: 'Langzamere lopers',
    // Op het eerste scherm. score: een getal zoals 1.250
    best: (score) => `Je hoogste score is ${score}.`,

    // De grote knop onder Ra. Hooguit ongeveer 12 letters.
    prove: {
      button: 'Bewijs het!',
      done: 'Bewezen',
      // Voor schermlezers: de knop wanneer hij kan worden ingedrukt, en daarvoor
      ready: 'Bewijs het',
      notReady: (written, all) => `Bewijs het. ${written} van ${all} delen van het bewijs zijn geschreven`,
    },

    // Voor schermlezers: de rij planken bovenaan
    planks: (left, all) => `${left} van ${all} planken over`,
    // Op een klein label onder de brug, in de grote stormloop. n: hoeveel er zijn overgestoken
    across: (n) => `${n} over`,

    // De regels op de borden.
    // title: op het bord, de regel in woorden.
    // road: in grote letters op de weg, zo kort mogelijk, hooguit ongeveer 10 letters.
    // no / yes: Ra spreekt ze uit, dus hele zinnen.
    // explain: op de kaart die de regel uitlegt, hooguit ongeveer 130 letters (max 179).
    rules: {
      small: {
        title: (n) => `Kleiner dan ${n}`,
        road: (n) => `onder ${n}`,
        no: (x, n) => `${x} is niet kleiner dan ${n}.`,
        yes: (x, n) => `${x} is kleiner dan ${n}.`,
        explain: (n) => `x is het getal op een loper. De brug vereist dat x kleiner is dan ${n}.`,
      },
      upto: {
        title: (n) => `${n} of kleiner`,
        road: (n) => `t/m ${n}`,
        no: (x, n) => `${x} is groter dan ${n}.`,
        yes: (x, n) => `${x} is kleiner dan ${n}.`,
        // De grens zelf: in de tweede golf direct na "kleiner dan 10", en in latere golven
        allowedNow: (n) => `${n} mag nu wel.`,
        equal: (n) => `${n} is niet groter dan ${n}.`,
        explain: (n) => `≤ betekent “kleiner of gelijk”, dus ${n} mag ook oversteken.`,
      },
      not: {
        title: (n) => `Elk getal behalve ${n}`,
        road: (n) => `niet ${n}`,
        no: (n) => `${n} is het enige getal dat niet mag oversteken.`,
        yes: (x, n) => `${x} is niet ${n}.`,
        explain: (n) => `≢ betekent “is niet”. Alleen ${n} moet buiten blijven.`,
      },
      even: {
        title: 'Alleen even getallen',
        road: 'even',
        no: (x) => `${x} is oneven.`,
        yes: (x) => `${x} is even.`,
        explain:
          'Even getallen eindigen op 0, 2, 4, 6 of 8. % is de rest na delen: 7 % 2 is 1, en 8 % 2 is 0. ≡ betekent “is gelijk aan”.',
      },
      tens: {
        title: 'Alleen 0, 10, 20 …',
        road: '0, 10, 20 …',
        // digit: het laatste cijfer van x
        no: (x, digit) => `${x} eindigt op ${digit}, niet op 0.`,
        yes: (x) => `${x} eindigt op 0.`,
        zero: '0 % 10 is 0.',
        explain:
          'Deze getallen eindigen op 0. % is de rest na delen: 25 % 10 is 5, en 30 % 10 is 0. ≡ betekent “is gelijk aan”.',
      },
      between: {
        title: (a, b) => `Van ${a} tot ${b}`,
        road: (a, b) => `${a} t/m ${b}`,
        tooSmall: (x, a) => `${x} is kleiner dan ${a}.`,
        tooBig: (x, b) => `${x} is groter dan ${b}.`,
        yes: (x, a, b) => `${x} ligt van ${a} tot ${b}.`,
        explain: '× tussen twee regels betekent “en”. Beide moeten waar zijn.',
      },
      // Een lijst met vakjes. De plaatsen tellen vanaf 0.
      place: {
        title: (last) => `Plaatsen 0 t/m ${last}`,
        road: (last) => `0 t/m ${last}`,
        no: (i, last) => `Plaats ${i} bestaat niet, de laatste is ${last}.`,
        yes: (i) => `Plaats ${i} staat in de lijst.`,
        // count: hoeveel plaatsen er zijn, van 3 tot 7
        explain: (count, last) => {
          const inWords = { 3: 'drie', 4: 'vier', 5: 'vijf', 6: 'zes', 7: 'zeven' }[count];
          return `Een loper heeft een plaatsnummer, het dikke getal onder een vakje. We tellen vanaf 0, dus de laatste van ${inWords} plaatsen is ${last}.`;
        },
      },
      // Twee getallen op elke loper, en hun som
      sum: {
        title: 'Samen hoogstens 255',
        road: 't/m 255',
        no: (a, b, sum) => `${a} + ${b} is ${sum}, meer dan 255.`,
        yes: (a, b, sum) => `${a} + ${b} is maar ${sum}.`,
        explain: 'Elke loper heeft twee getallen. Een u8 stopt bij 255, dus als a + b groter is, past het niet.',
      },
      // Twee getallen op elke loper. In de code heten ze low en high.
      order: {
        title: 'De eerste is niet groter',
        road: 'low, high',
        no: (a, b) => `${a} is groter dan ${b}.`,
        yes: (a, b) => `${a} is kleiner dan ${b}.`,
        equal: (a) => `${a} en ${a} zijn gelijk, en dat is prima.`,
        explain: 'Elke loper heeft twee getallen, low en high. ≤ laat gelijke getallen door.',
      },
      // Twee grapjes: een regel die niemand kan houden, en een die iedereen houdt.
      nobody: {
        title: 'Kleiner dan 0',
        road: 'onder 0',
        no: (x) => `${x} is niet kleiner dan 0. Niemand is dat.`,
        explain: 'Denk na voordat je tikt. Wie mag hier oversteken?',
        after:
          'Niemand kon oversteken. Een regel waar niemand aan kan voldoen is nutteloos, zelfs met een perfect bewijs.',
      },
      everybody: {
        title: '255 of kleiner',
        road: 't/m 255',
        yes: (x) => `${x} is goed. Een u8 is nooit groter dan 255.`,
        explain: 'Denk na voordat je tikt. x is een u8, dus van 0 tot 255.',
        after: 'Iedereen mag oversteken: een u8 is nooit groter dan 255. Die regel vroeg om niets.',
      },
    },

    // Grote woorden die opvliegen van een loper. Eén of twee korte woorden.
    pops: {
      close: (points) => `Krap! +${points}`,
      saved: (points) => `Pfoe! +${points}`,
      // Eén treffer heeft twee lopers of meer omvergeworpen
      double: (points) => `Dubbel! +${points}`,
      strike: (points) => `Strike! +${points}`,
      // Een goede loper werd aangetikt
      oops: 'Oeps!',
      // De luie helper is overgestoken
      lazy: (points) => `Goed genoeg! +${points}`,
      // Het bewijs stuurt n foute lopers terug
      turnBack: (n, points) =>
        plural('nl', n, { one: `${n} keert om! +${points}`, other: `${n} keren om! +${points}` }),
    },

    // Wat Ra zegt in haar tekstballon. Hooguit ongeveer 80 letters.
    say: {
      stop42: { tap: 'Stop 42! Tik erop.', keys: 'Stop 42! Druk op ↓.' },
      let3Cross: 'Ja! Nu 3. Dat is kleiner dan 10, dus laat het door.',
      keep3: 'Nee, laat 3 door! Het is kleiner dan 10.',
      lessonDone: 'Goed zo! Elke treffer geeft me tijd voor een bewijs. Stop de foute!',

      waves: [
        'Tik op iedereen die de regel breekt!',
        'Raak ze op de gele strook voor extra punten!',
        'Wie je raakt, gooit de foute erachter omver.',
        'Kijk naar het laatste cijfer.',
        'Pas op, sommige wisselen van baan.',
      ],

      proofAsGift: 'Mijn bewijs is klaar! En daar komen ze …',
      tooMany: { tap: 'Te veel! Druk op “Bewijs het”.', keys: 'Te veel! Druk op de spatiebalk.' },
      proofReady: {
        tap: 'Mijn bewijs is klaar. Druk op “Bewijs het”!',
        keys: 'Mijn bewijs is klaar. Druk op de spatiebalk!',
      },
      proofStillReady: {
        tap: 'Mijn bewijs staat nog klaar. Druk op “Bewijs het”!',
        keys: 'Mijn bewijs staat nog klaar. Druk op de spatiebalk!',
      },
      proved: 'Bewezen! Alleen goede getallen komen langs de nieuwe “if”. Tik erop voor extra punten!',

      sorry: (number, why) => `Sorry, ${number}! ${why}`,
      unchecked: (why) => `De brug controleert niet. ${why}`,
      hidden: 'Wacht! Ik kan het getal nog niet zien.',

      lazy: (points) => `Die langzame mocht door. ${points} punten voor het wachten!`,
      boxesFell: (last) => `Er vielen vakjes af! Nu is de laatste plaats ${last}.`,

      wellDone: ['Goed gedaan!', 'Knap werk!', 'De brug staat er nog!'],
      didNotLook: 'Zie je? Ik heb er niet één zelf hoeven bekijken.',
      mendedPlank: 'Ik heb een plank voor je gemaakt.',
      mendedCracks: 'Ik heb de scheuren hersteld.',
      mendedRound: 'Geen fouten! Dus ik heb iets gerepareerd.',

      allAtOnce: 'Alle 256 tegelijk! Snel, tik!',
      smallerThan200: (x) => `${x} is kleiner dan 200!`,
      stop: (caught) => `Stop! Je pakte ${caught} van de 56. Niemand kan dit met de hand. Bewijs het!`,
      openRoad: 'Bewezen! De “if” stuurt de foute naar huis. Niemand hoeft op te letten.',
    },

    // De kaarten tussen de golven. Woorden in <code> zijn code en blijven staan.
    cards: {
      sign: {
        over: 'De brug vereist',
        mayCross: 'Mag over',
        tapIt: 'Tik erop!',
        keys: 'Toetsen: ← ↓ → raken de eerste loper in een baan. Spatie is “Bewijs het”.',
        go: 'Start!',
      },
      pause: {
        title: 'Gepauzeerd',
        rules:
          'Tik op de lopers die de regel breken. Op de gele strook krijg je de meeste punten. Een verkeerde tik scheurt een plank.',
        proof: 'Elke treffer geeft Ra tijd om een bewijs te schrijven. Druk zodra het klaar is op “Bewijs het”.',
        keys: 'Toetsen: ← ↓ → raken de eerste loper in een baan. Spatie is “Bewijs het”, P is pauze.',
        goOn: 'Ga verder',
        stop: 'Stop dit spel',
      },
      lost: {
        title: 'De brug is weg',
        tappedGoodOne: (why) => `Je tikte een goede aan. ${why}`,
        again: (wave) => `Probeer golf ${wave} opnieuw`,
        back: 'Terug naar het begin',
        newBest: (round) => `Nieuwe topscore! Je haalde ronde ${round}.`,
        notBest: (round, missing, points) =>
          plural('nl', missing, {
            one: `Je haalde ronde ${round}. Nog maar ${points} punt meer voor een nieuw record!`,
            other: `Je haalde ronde ${round}. Nog maar ${points} punten meer voor een nieuw record!`,
          }),
        playAgain: 'Speel opnieuw',
      },

      big: {
        ready:
          'Je bent hier goed in! Maar een u8 kan elk getal van 0 tot 255 zijn, en nu komen alle 256 <strong>tegelijk</strong>.',
        start: 'Laat maar komen!',
      },
      fail: {
        stamp: 'Dit bouwt niet',
        why: '<code>cross</code> vereist <code>x &lt; 200</code>, en wie het aanroept moet daarvoor zorgen. <code>stampede</code> doet dat niet: het accepteert elke x. Daarom stopt de build en start zo’n programma nooit.',
        check: 'Controleer eerst met “if”',
      },
      builds: {
        stamp: 'Dit bouwt wel',
        why: 'Binnen de <code>if</code> is x altijd kleiner dan 200. Dat is de reden, en het bewijs heeft het maar één keer nodig voor alle 256 getallen, voordat iemand rent.',
        open: 'Open de weg!',
      },
      end: {
        title: 'Alle 200 hebben het gehaald!',
        missed: (watched, missed) => {
          const runners = plural('nl', watched, { one: `${watched} loper`, other: `${watched} lopers` });
          const badOnes = plural('nl', missed, { one: `${missed} foute`, other: `${missed} foute` });
          return `Je hield ${runners} met de hand in de gaten en liet er ${badOnes} door.`;
        },
        stopped: (watched, stopped) => {
          const runners = plural('nl', watched, { one: `${watched} loper`, other: `${watched} lopers` });
          const goodOnes = plural('nl', stopped, { one: `${stopped} goede`, other: `${stopped} goede` });
          return `Je hield ${runners} met de hand in de gaten en miste geen enkele foute, maar stopte ${goodOnes}.`;
        },
        perfect: (watched) => {
          const runners = plural('nl', watched, { one: `${watched} loper`, other: `${watched} lopers` });
          return `Je hield ${runners} met de hand in de gaten en miste er geen één. Scherpe ogen!`;
        },
        caughtAll: 'Je pakte in de laatste ronde zelfs alle 56 foute. Wauw! Met de “if” hoeft niemand dat.',
        caughtSome: (caught, rest) =>
          `In de laatste ronde pakte je ${caught} van de 56 foute. De “if” stuurde de andere ${rest} naar huis, en niemand hoefde op te letten.`,
        caughtNone: 'In de laatste ronde stuurde de “if” alle 56 foute naar huis, en niemand hoefde op te letten.',
        proof: (lastRound) =>
          `${lastRound} Ra bewees het voordat er iemand rende. Hetzelfde bewijs werkt voor miljarden lopers.`,
        inARow: 'Langste reeks',
        keepGoing: 'Ga door',
        learn: 'Leer Rattle',
      },

      pick: {
        over: (round) => `Ronde ${round}`,
        title: 'Welk bord wil je?',
        faster: 'Elke ronde wordt sneller. Na een foutloze ronde repareer ik een plank.',
        normal: 'Normale punten',
        double: 'Dubbele punten',
        stop: 'Stop hier',
      },

      score: 'Score',
      bestScore: 'Je hoogste score',
    },

    copy: {
      button: 'Kopieer mijn resultaat',
      done: 'Gekopieerd',
      failed: 'Kopiëren is niet gelukt',
      lost: (score, round, number) =>
        `Ik haalde ${score} punten en bereikte ronde ${round} in Stampede! Toen kreeg ${number} me te pakken. Kun jij beter?`,
      won: (watched, missed) =>
        `Ik hield ${watched} lopers in de gaten in Stampede! en miste er ${missed}. Het bewijs bekeek er geen één en miste er geen één.`,
    },
  },
};
