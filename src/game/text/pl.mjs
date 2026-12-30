// All words of the game Stampede! in Polish.
// Not translated: Stampede!, Ra, Rattle, and code: x, a + b, if, u8, %, ≤, ≢, ≡, ×, cross, stampede.
import { plural } from '../../shared/plural.mjs';

export default {
  // For screen readers: the name of the list of languages
  language: 'Język',

  // In the tab of the browser and in search results
  title: 'Stampede! Gra o dowodach',
  description:
    'Liczby pędzą drogą. Stukaj te, które łamią zasadę, zanim dotrą do mostu — aż naraz nadbiegnie 256 i pomoże tylko dowód.',

  // The first screen. The words in <span> stay together in one line, if there is room.
  intro: 'Stukaj liczby, które łamią zasadę, <span>zanim dotrą do mostu.</span>',
  play: 'Graj',
  endlessRounds: 'Rundy bez końca',
  puzzles: 'Zamiast tego spokojne łamigłówki',
  startPage: 'Strona główna',

  // Instead of the game, if JavaScript is switched off
  noScript: {
    why: 'Ta gra wymaga JavaScriptu, a w twojej przeglądarce jest on wyłączony.',
    link: 'Przejdź na stronę główną',
  },

  // Only for screen readers
  labels: { canvas: 'Droga do mostu z ponumerowanymi biegaczami', otherPages: 'Inne strony', pause: 'Pauza' },

  // Everything the game says while it runs
  script: {
    // Two switches. They stand on the first screen too.
    sound: 'Dźwięk',
    slower: 'Wolniejsi biegacze',
    // On the first screen. score: a number such as 1,250
    best: (score) => `Twój najlepszy wynik to ${score}.`,

    // The big button under Ra. At most about 12 letters. Several sentences below say “Udowodnij”: use the same words there.
    prove: {
      button: 'Udowodnij!',
      done: 'Udowodniono',
      // For screen readers: the button when it can be pressed, and before that
      ready: 'Udowodnij',
      notReady: (written, all) => `Udowodnij. Napisano ${written} z ${all} części dowodu`,
    },

    // For screen readers: the row of planks at the top
    planks: (left, all) => `Pozostało ${left} z ${all} desek`,
    // On a small label under the bridge, in the big stampede. n: how many have crossed
    across: (n) => `${n} za mostem`,

    // The rules on the signs.
    // title: on the sign, the rule in words.
    // road: painted on the road in big letters, so as short as possible, at most about 10 letters.
    // no: why a number may not cross. yes: why it may. Ra says them, so they are whole sentences.
    // explain: on the card that explains the rule, at most about 130 letters.
    rules: {
      small: {
        title: (n) => `Mniejsze niż ${n}`,
        road: (n) => `poniżej ${n}`,
        no: (x, n) => `${x} nie jest mniejsze niż ${n}.`,
        yes: (x, n) => `${x} jest mniejsze niż ${n}.`,
        explain: (n) => `x to liczba na biegaczu. Most wymaga, aby x było mniejsze niż ${n}.`,
      },
      upto: {
        title: (n) => `${n} lub mniej`,
        road: (n) => `do ${n}`,
        no: (x, n) => `${x} jest większe niż ${n}.`,
        yes: (x, n) => `${x} jest mniejsze niż ${n}.`,
        // The limit itself: in the second wave, right after the rule “smaller than 10”, and in all later ones
        allowedNow: (n) => `${n} może teraz przejść.`,
        equal: (n) => `${n} nie jest większe niż ${n}.`,
        explain: (n) => `≤ znaczy „mniejsze lub równe”, więc ${n} też może przejść.`,
      },
      not: {
        title: (n) => `Każda liczba oprócz ${n}`,
        road: (n) => `nie ${n}`,
        no: (n) => `${n} to jedyna liczba, która nie może przejść.`,
        yes: (x, n) => `${x} to nie ${n}.`,
        explain: (n) => `≢ znaczy „nie jest równe”. Tylko ${n} nie ma wstępu.`,
      },
      even: {
        title: 'Tylko liczby parzyste',
        road: 'parzyste',
        no: (x) => `${x} jest nieparzyste.`,
        yes: (x) => `${x} jest parzyste.`,
        explain:
          'Parzyste kończą się na 0, 2, 4, 6 lub 8. % to reszta z dzielenia: 7 % 2 daje 1, a 8 % 2 daje 0. ≡ znaczy „równa się”.',
      },
      tens: {
        title: 'Tylko 0, 10, 20 …',
        road: '0, 10, 20 …',
        // digit: the last digit of x
        no: (x, digit) => `${x} kończy się na ${digit}, nie na 0.`,
        yes: (x) => `${x} kończy się na 0.`,
        zero: '0 % 10 to 0.',
        explain:
          'Te liczby kończą się na 0. % to reszta z dzielenia: 25 % 10 daje 5, a 30 % 10 daje 0. ≡ znaczy „równa się”.',
      },
      between: {
        title: (a, b) => `Od ${a} do ${b}`,
        road: (a, b) => `${a} do ${b}`,
        tooSmall: (x, a) => `${x} jest mniejsze niż ${a}.`,
        tooBig: (x, b) => `${x} jest większe niż ${b}.`,
        yes: (x, a, b) => `${x} mieści się od ${a} do ${b}.`,
        explain: '× między dwiema zasadami znaczy „i”. Obie muszą być prawdziwe.',
      },
      // A list of boxes. Its places are counted from 0.
      place: {
        title: (last) => `Miejsca od 0 do ${last}`,
        road: (last) => `0 do ${last}`,
        no: (i, last) => `Nie ma miejsca ${i}, ostatnie to ${last}.`,
        yes: (i) => `Miejsce ${i} jest na liście.`,
        // count: how many places there are, from 3 to 7
        explain: (count, last) => {
          const inWords = { 3: 'trzech', 4: 'czterech', 5: 'pięciu', 6: 'sześciu', 7: 'siedmiu' }[count];
          return `Biegacz ma numer miejsca — ten pogrubiony pod skrzynką. Liczymy od 0, więc ostatnie z ${inWords} miejsc to ${last}.`;
        },
      },
      // Two numbers on every runner, and their sum
      sum: {
        title: 'Razem 255 lub mniej',
        road: 'do 255',
        no: (a, b, sum) => `${a} + ${b} daje ${sum}, więcej niż 255.`,
        yes: (a, b, sum) => `${a} + ${b} daje tylko ${sum}.`,
        explain: 'Każdy biegacz ma dwie liczby. Typ u8 kończy się na 255, więc większe a + b się nie mieści.',
      },
      // Two numbers on every runner. In the code they are called low and high.
      order: {
        title: 'Pierwsza nie jest większa',
        road: 'low, high',
        no: (a, b) => `${a} jest większe niż ${b}.`,
        yes: (a, b) => `${a} jest mniejsze niż ${b}.`,
        equal: (a) => `${a} i ${a} są równe, i to jest w porządku.`,
        explain: 'Każdy biegacz ma dwie liczby: low i high. ≤ przepuszcza też równe.',
      },
      // Two jokes: a rule that nobody can keep, and one that everybody keeps. Ra says “after” when the wave is over.
      nobody: {
        title: 'Mniejsze niż 0',
        road: 'poniżej 0',
        no: (x) => `${x} nie jest mniejsze niż 0. Żadna nie jest.`,
        explain: 'Pomyśl przed stuknięciem. Kto może tu przejść?',
        after: 'Nikt nie mógł przejść. Zasada, której nikt nie spełnia, jest bezużyteczna nawet z idealnym dowodem.',
      },
      everybody: {
        title: '255 lub mniej',
        road: 'do 255',
        yes: (x) => `${x} jest w porządku. u8 nigdy nie przekracza 255.`,
        explain: 'Pomyśl przed stuknięciem. x ma typ u8, więc wynosi od 0 do 255.',
        after: 'Każdy może przejść: u8 nigdy nie przekracza 255. Ta zasada niczego nie wymagała.',
      },
    },

    // Big words that fly up from a runner. One or two short words. points: a number such as 60
    pops: {
      close: (points) => `Blisko! +${points}`,
      saved: (points) => `Uff! +${points}`,
      // One hit has knocked over two runners, or more
      double: (points) => `Podwójne! +${points}`,
      strike: (points) => `Kombo! +${points}`,
      // A good one was tapped
      oops: 'Ups!',
      // The lazy helper, who always does only just enough, has crossed
      lazy: (points) => `Wystarczy! +${points}`,
      // The proof sends n bad ones home
      turnBack: (n, points) =>
        plural('pl', n, {
          one: `${n} zawraca! +${points}`,
          few: `${n} zawracają! +${points}`,
          many: `${n} zawraca! +${points}`,
          other: `${n} zawraca! +${points}`,
        }),
    },

    // What Ra says in her bubble. At most about 80 letters.
    // Where there are two ways to say the same, tap is for fingers and the mouse, and keys for the keyboard.
    say: {
      // The first two runners of the very first game are always 42 and 3, and the rule is “smaller than 10”.
      stop42: { tap: 'Zatrzymaj 42! Stuknij ją.', keys: 'Zatrzymaj 42! Naciśnij ↓.' },
      let3Cross: 'Tak! Teraz 3. Jest mniejsze niż 10, więc przepuść je.',
      keep3: 'Nie, przepuść 3! Jest mniejsze niż 10.',
      lessonDone: 'Świetnie! Każde trafienie daje mi czas na dowód. Zatrzymuj złe!',

      // At the start of each of the five waves
      waves: [
        'Stukaj każdego, kto łamie zasadę!',
        'Trafiaj na żółtym pasie, aby zdobyć więcej punktów!',
        'Trafiony przewraca też złych biegnących za nim.',
        'Patrz na ostatnią cyfrę.',
        'Uwaga, niektórzy zmieniają pasy.',
      ],

      // The proof
      proofAsGift: 'Mój dowód jest gotowy! A oto i oni…',
      tooMany: { tap: 'Za dużo! Kliknij „Udowodnij”.', keys: 'Za dużo! Naciśnij spację.' },
      proofReady: { tap: 'Dowód gotowy. Kliknij „Udowodnij”!', keys: 'Dowód gotowy. Naciśnij spację!' },
      proofStillReady: {
        tap: 'Dowód nadal gotowy. Kliknij „Udowodnij”!',
        keys: 'Dowód nadal gotowy. Naciśnij spację!',
      },
      proved: 'Udowodniono! Tylko dobre przejdą przez „if”. Stukaj je po dodatkowe punkty!',

      // Mistakes. number: what stands on the runner, such as 9.
      // why: a whole sentence from the rules above, such as “9 is smaller than 10.”
      sorry: (number, why) => `Przepraszam, ${number}! ${why}`,
      unchecked: (why) => `Most nie sprawdza. ${why}`,
      // Somebody holds an umbrella over the number
      hidden: 'Chwila! Jeszcze nie widzę liczby.',

      // The lazy helper has crossed. It is slow, and its number is the last one that is allowed.
      lazy: (points) => `Ten wolny miał prawo przejść. ${points} pkt za cierpliwość!`,
      // The list on the sign gets shorter. last: its last place now
      boxesFell: (last) => `Skrzynki spadły! Ostatnie miejsce to teraz ${last}.`,

      // At the end of a wave: one of these three, or didNotLook if there was a proof
      wellDone: ['Świetnie!', 'Dobra robota!', 'Most wciąż stoi!'],
      didNotLook: 'Widzisz? Nie spojrzałam na ani jednego z nich.',
      mendedPlank: 'Naprawiłam ci deskę.',
      mendedCracks: 'Załatałam pęknięcia.',
      // After an endless round without a mistake
      mendedRound: 'Zero pomyłek! To coś naprawiłam.',

      // The big stampede: 256 runners, and 56 of them may not cross
      allAtOnce: 'Wszystkie 256 naraz! Szybko, stukaj!',
      smallerThan200: (x) => `${x} jest mniejsze niż 200!`,
      stop: (caught) => `Stop! Złapano ${caught} z 56. Ręcznie nikt nie zdąży. Udowodnij!`,
      openRoad: 'Udowodniono! „if” odsyła złych do domu. Nikt nie musi pilnować.',
    },

    // The cards between the waves. Words in <code> are code and stay as they are.
    cards: {
      // Before a wave. The title of this card is the rule, and “over” stands above it.
      sign: {
        over: 'Most wymaga',
        // Next to two runners: one that may cross, and one that has to be tapped
        mayCross: 'Może przejść',
        tapIt: 'Stuknij!',
        keys: 'Klawisze: ← ↓ → trafiają pierwszego biegacza na pasie. Spacja to „Udowodnij”.',
        go: 'Start!',
      },
      pause: {
        title: 'Pauza',
        rules: 'Stukaj biegaczy, którzy łamią zasadę. Najwięcej punktów daje żółty pas. Błędne stuknięcie pęka deskę.',
        proof: 'Każde trafienie daje Ra czas na napisanie dowodu. Gdy będzie gotowy, kliknij „Udowodnij”.',
        keys: 'Klawisze: ← ↓ → trafiają pierwszego biegacza na pasie. Spacja to „Udowodnij”, P to pauza.',
        goOn: 'Wznów',
        stop: 'Zakończ grę',
      },
      // The last plank is gone
      lost: {
        title: 'Most runął',
        // why: a whole sentence from the rules above
        tappedGoodOne: (why) => `To był dobry biegacz. ${why}`,
        again: (wave) => `Spróbuj ponownie fali ${wave}`,
        back: 'Wróć na początek',
        // In the endless rounds
        newBest: (round) => `Nowy rekord! Udało ci się dotrzeć do rundy ${round}.`,
        // missing: how many points were missing. points: the same number as it is written, such as 1,250
        notBest: (round, missing, points) =>
          plural('pl', missing, {
            one: `Runda ${round} osiągnięta. Jeszcze tylko ${points} punkt do nowego rekordu!`,
            few: `Runda ${round} osiągnięta. Jeszcze tylko ${points} punkty do nowego rekordu!`,
            many: `Runda ${round} osiągnięta. Jeszcze tylko ${points} punktów do nowego rekordu!`,
            other: `Runda ${round} osiągnięta. Jeszcze tylko ${points} punktu do nowego rekordu!`,
          }),
        playAgain: 'Zagraj ponownie',
      },

      // The big stampede: before it, when the program doesn’t build, when it does, and after it
      big: {
        ready:
          'Świetnie ci idzie! Ale typ u8 to każda liczba od 0 do 255, a teraz nadbiega wszystkie 256 <strong>naraz</strong>.',
        start: 'Dawaj ich!',
      },
      fail: {
        stamp: 'To się nie buduje',
        why: '<code>cross</code> wymaga <code>x &lt; 200</code>, a wywołujący musi o to zadbać. <code>stampede</code> tego nie robi: przyjmuje każde x. Budowanie więc staje i taki program nigdy nie rusza.',
        check: 'Sprawdź to najpierw przez „if”',
      },
      builds: {
        stamp: 'To się buduje',
        why: 'Wewnątrz <code>if</code> wartość x jest zawsze mniejsza niż 200. To wystarczy, a dowód potrzebuje tego tylko raz dla wszystkich 256 liczb, zanim ktokolwiek ruszy.',
        open: 'Otwórz drogę!',
      },
      end: {
        title: 'Wszystkie 200 dotarły!',
        // How the five waves went. watched: how many runners came. missed: bad ones that got through. stopped: good ones that were tapped
        missed: (watched, missed) => {
          const runners = plural('pl', watched, {
            one: `${watched} biegacza`,
            few: `${watched} biegaczy`,
            many: `${watched} biegaczy`,
            other: `${watched} biegacza`,
          });
          const badOnes = plural('pl', missed, {
            one: `${missed} złego`,
            few: `${missed} złych`,
            many: `${missed} złych`,
            other: `${missed} złego`,
          });
          return `Ręcznie sprawdzono ${runners} i przepuszczono ${badOnes}.`;
        },
        stopped: (watched, stopped) => {
          const runners = plural('pl', watched, {
            one: `${watched} biegacza`,
            few: `${watched} biegaczy`,
            many: `${watched} biegaczy`,
            other: `${watched} biegacza`,
          });
          const goodOnes = plural('pl', stopped, {
            one: `${stopped} dobrego`,
            few: `${stopped} dobrych`,
            many: `${stopped} dobrych`,
            other: `${stopped} dobrego`,
          });
          return `Ręcznie sprawdzono ${runners} bez przepuszczenia złych, ale zatrzymano ${goodOnes}.`;
        },
        perfect: (watched) => {
          const runners = plural('pl', watched, {
            one: `${watched} biegacza`,
            few: `${watched} biegaczy`,
            many: `${watched} biegaczy`,
            other: `${watched} biegacza`,
          });
          return `Ręcznie sprawdzono ${runners} i nie przepuszczono ani jednego złego. Sokoli wzrok!`;
        },
        // How the big stampede went. caught: how many of the 56 bad ones were hit. rest: how many the “if” sent home
        caughtAll:
          'W ostatniej rundzie udało ci się złapać nawet wszystkich 56 złych! Z „if” nikt nie musi tego robić.',
        caughtSome: (caught, rest) =>
          `W ostatniej rundzie udało ci się złapać ${caught} z 56 złych. „if” odesłało pozostałych ${rest} do domu i nikt nie musiał patrzeć.`,
        caughtNone: 'W ostatniej rundzie „if” odesłało wszystkich 56 złych do domu i nikt nie musiał patrzeć.',
        // lastRound: one of the three texts above
        proof: (lastRound) =>
          `${lastRound} Ra udowodniła to, zanim ktokolwiek ruszył. Ten sam dowód zadziałałby dla miliardów biegaczy.`,
        inARow: 'Najdłuższa seria',
        keepGoing: 'Graj dalej',
        learn: 'Naucz się Rattle',
      },

      // The endless rounds: two signs to choose from
      pick: {
        over: (round) => `Runda ${round}`,
        title: 'Który znak wybierasz?',
        // Only in the first round
        faster: 'W każdej rundzie jest szybciej. Po rundzie bez pomyłki naprawiam deskę.',
        normal: 'Zwykłe punkty',
        double: 'Podwójne punkty',
        stop: 'Zakończ tutaj',
      },

      // Names of numbers on the last cards
      score: 'Wynik',
      bestScore: 'Twój najlepszy wynik',
    },

    // A button that copies a short text for friends
    copy: {
      button: 'Skopiuj mój wynik',
      done: 'Skopiowano',
      failed: 'Kopiowanie nie zadziałało',
      // number: what stands on the runner that broke the last plank
      lost: (score, round, number) =>
        `Mój wynik w Stampede!: ${score} pkt i runda ${round}, aż zatrzymało mnie ${number}. Pobijesz to?`,
      won: (watched, missed) =>
        `Mój wynik w Stampede!: ${watched} ręcznie sprawdzonych biegaczy, ${missed} przepuszczonych. Dowód nie sprawdził żadnego i nie przepuścił nikogo.`,
    },
  },
};
