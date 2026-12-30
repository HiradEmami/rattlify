// The words of the course: the frame around the lessons, the overview, and what the page says when you click.
// The lessons themselves are in ../lessons/pl/, one file for each.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Naucz się Rattle',
  description:
    'Darmowy kurs języka Rattle, którego kompilacja kończy się błędem, dopóki twoje obietnice nie zostaną udowodnione. Dla początkujących, z ćwiczeniami i quizami.',
  // The name of the menu with all languages, for people who listen to the page
  language: 'Język',

  // The bar at the top. It has little room on a phone, so keep these short.
  bar: {
    skip: 'Przejdź do lekcji',
    menu: 'Lekcje', // at most 10 letters
    brand: 'Naucz się Rattle',
    brandSpoken: 'Naucz się Rattle: Przegląd',
    // Takes the place of "Learn Rattle" on a phone, in the plain design: at most 10 letters
    overview: 'Przegląd',
    // Shown until the script has started
    lessons: (n) => plural('pl', n, { one: '1 lekcja', few: `${n} lekcje`, many: `${n} lekcji`, other: `${n} lekcji` }),
  },

  // The first page of the course
  home: {
    compiler: {
      title: 'Jak sprawdziliśmy kod',
      scope:
        'Własne przykłady tego kursu sprawdziliśmy kompilatorem Rattle, kompilatorem Rust lub w AnTT. Część z nich ma celowo zakończyć się błędem. Fragmenty z dokumentacji porównaliśmy wyłącznie jako tekst.',
      report: 'Przeczytaj raport',
      download: 'Pobierz kompilator',
      source: 'Rattlify zbudowało go z niezmienionego kodu źródłowego Anthropic.',
    },
    title: 'Test sprawdza jedno wejście. Dowód obejmuje wszystkie.',
    // Two paragraphs under the title
    rattle:
      'Rattle to nowy język programowania od Anthropic. Zapisujesz, co obiecuje twój kod, a program buduje się dopiero wtedy, gdy te obietnice zostaną udowodnione.',
    course: (lessons, exercises) =>
      `Ten darmowy kurs zaczyna od zera i kończy się twoim własnym zweryfikowanym programem. ${plural('pl', lessons, {
        one: `${lessons} krótka lekcja`,
        few: `${lessons} krótkie lekcje`,
        many: `${lessons} krótkich lekcji`,
        other: `${lessons} krótkiej lekcji`,
      })}, ${plural('pl', exercises, {
        one: `${exercises} ćwiczenie`,
        few: `${exercises} ćwiczenia`,
        many: `${exercises} ćwiczeń`,
        other: `${exercises} ćwiczenia`,
      })} i zero filmów. Przeczytanie całości zajmuje około 3 godzin.`,
    bridge: (lessons) =>
      `Most ma ${plural('pl', lessons, {
        one: `${lessons} deskę`,
        few: `${lessons} deski`,
        many: `${lessons} desek`,
        other: `${lessons} deski`,
      })} — po jednej na każdą lekcję. Każdy zamknięty cel kładzie kolejną deskę.`,

    // A square of 256 by 256 points, which you fill by testing or proving a small function
    square: {
      label: 'Wypróbuj: testy kontra dowód',
      ask: 'Czy ta funkcja <code>max</code> jest poprawna? Każdy punkt w kwadracie to jedno wejście spośród wszystkich 65 536 par liczb od 0 do 255.',
      pick: 'Wybierz kod do sprawdzenia',
      runSome: 'Uruchom 50 losowych testów',
      runAll: 'Sprawdź każde wejście',
      start: 'Zacznij od losowych testów. Czy znajdą błąd?',
      x: 'x od 0 do 255',
      y: 'y od 0 do 255',
      why: 'Twoja przeglądarka może sprawdzić wszystkie pary, bo dwie małe liczby dają ich tylko 65 536. Dwie liczby 64-bitowe mają więcej par, niż jakikolwiek komputer zdołałby kiedykolwiek sprawdzić. Dlatego Rattle używa zamiast tego dowodu.',
    },

    learn: {
      title: 'Czego się nauczysz',
      points: [
        'Czytać kontrakt na głos i wyłapywać, czego zapomniał obiecać',
        'Pisać bezpieczny kod w trybie Rust w Rattle, zupełnie bez dowodów',
        'Opisywać, co kod ma robić, za pomocą krótkich definicji w AnTT',
        'Udowadniać to i zostawiać nudną część komputerowi',
        'Znajdować ten jeden fakt, który pozwala udowodnić pętlę',
        'Oceniać, czego „zweryfikowany” program wciąż nie może obiecać',
      ],
    },
    need: {
      title: 'Czego potrzebujesz',
      paragraphs: [
        'Przyda się odrobina doświadczenia w pisaniu kodu w dowolnym języku. Nie musisz znać Rusta ani zaawansowanej matematyki. Wszystkiego tutaj możesz się nauczyć z samej lektury. Aby uruchomić sam język Rattle, potrzebujesz komputera z Linuksem i trochę cierpliwości — szczegóły znajdziesz w <a href="#what-you-need">rozdziale 2</a>.',
        'Rattle to eksperyment badawczy. Jego twórcy zaznaczają, że nie jest utrzymywany i nie należy jeszcze używać go w prawdziwych produktach. Same idee go jednak przetrwają.',
      ],
    },

    content: {
      title: 'Spis treści kursu',
      allClosed: 'Wszystkie cele zostały zamknięte. Nie zostało tu już nic do udowodnienia.',
      size: (lessons, minutes) =>
        `${plural('pl', lessons, {
          one: '1 lekcja',
          few: `${lessons} lekcje`,
          many: `${lessons} lekcji`,
          other: `${lessons} lekcji`,
        })}, ${minutes} min`,
      minutes: (n) => `${n} min`,
      again: 'Zacznij od nowa i otwórz wszystkie cele',
    },

    about: {
      title: 'O tym kursie',
      text: 'To nieoficjalny kurs oparty na <a href="repo:">publicznym repozytorium Anthropic</a> według stanu z 17 grudnia 2026 r. Fragmenty porównaliśmy z oryginalnymi plikami. Wielokropek oznacza pominięte wiersze. Do naszych własnych przykładów użyliśmy kompilatora Rattle zbudowanego z tego kodu źródłowego, kompilatora Rust lub AnTT. Każda etykieta mówi, co dokładnie się wydarzyło. <a href="#how-to-use">Więcej o tym</a>',
      startPage: 'Przejdź na stronę główną',
    },
  },

  // The sections and lessons. A title stands in the list at the side, at the top of its lesson and on the links from
  // one lesson to the next, so about 45 letters is the most that looks good.
  sections: {
    start: {
      title: 'Zacznij tutaj',
      about: 'Czym jest Rattle, jeden kontrakt, który przeczytasz już dziś, i co naprawdę oznacza „zweryfikowany”.',
      lessons: {
        'what-is-rattle': 'Czym jest Rattle',
        'first-contract': 'Przeczytaj swój pierwszy kontrakt',
        'honest-limits': 'Czego „zweryfikowany” nie oznacza',
        'how-to-use': 'Jak korzystać z tego kursu',
      },
    },
    setup: {
      title: 'Skonfiguruj środowisko',
      about:
        'Czego potrzebujesz, jak zbudować kompilator i jakich poleceń będziesz używać na co dzień. Pomiń, jeśli chcesz tylko czytać.',
      lessons: {
        'what-you-need': 'Czego potrzebujesz',
        'build-compiler': 'Zbuduj kompilator',
        'first-run': 'Uruchom pierwszy zweryfikowany program',
        'new-project': 'Stwórz własny projekt',
        'daily-commands': 'Polecenia na co dzień',
      },
    },
    rust: {
      title: 'Zacznij od zwykłego Rusta',
      about: 'Podstawy Rusta, własność prostymi słowami oraz dialekt zapewniający bezpieczeństwo pamięci bez dowodów.',
      lessons: {
        'rust-basics': 'Rust, którego potrzebujesz',
        ownership: 'Własność i pożyczanie',
        'rust-dialect': 'Bezpieczeństwo pamięci bez dowodów',
        'bank-program': 'Przeczytaj cały program',
        'rust-practice': 'Ćwiczenie: nie panikuj',
      },
    },
    contracts: {
      title: 'Kontrakty',
      about: 'Jak zapisać, czego funkcja potrzebuje, co oddaje i czy może się zawiesić lub spanikować.',
      lessons: {
        // ensures, requires, now, old and new are words of the language Rattle
        ensures: 'Co funkcja obiecuje: ensures',
        requires: 'Czego funkcja potrzebuje: requires',
        'old-new-now': 'Przed i po: now, old i new',
        marks: 'Paniki i pętle bez końca',
        'more-clauses': 'Więcej rodzajów klauzul',
        'weak-contracts': 'Słabe kontrakty',
      },
    },
    specs: {
      title: 'Pisanie specyfikacji w AnTT',
      about: 'Niewielka część AnTT potrzebna kontraktom: funkcje, listy, rekurencja i zdania logiczne.',
      lessons: {
        'antt-basics': 'AnTT od zera',
        'values-in-clauses': 'Wartości Rattle w kontrakcie',
        'first-spec': 'Napisz pierwszy plik specyfikacji',
        'lists-recursion': 'Specyfikacje dla list',
        propositions: 'Wypowiadanie prawdziwych zdań',
      },
    },
    proofs: {
      title: 'Twoje pierwsze dowody',
      about: 'Jak działają cele, fakty i odpowiedzi oraz jak powierzyć nudną część taktyce.',
      lessons: {
        'goals-and-answers': 'Cele, fakty i odpowiedzi',
        'default-tactic': 'Niech zrobi to komputer',
        'which-tactic': 'Którą taktykę wybrać',
        holes: 'Praca z kompilatorem: dziury',
        'prove-macro': 'Zapisz fakt raz: prove!', // prove! is code
        'prove-min': 'Ćwiczenie: zweryfikuj min', // min is a function
      },
    },
    arithmetic: {
      title: 'Arytmetyka bez niespodzianek',
      about: 'Dlaczego każdy znak plusa zadaje ci pytanie, i trzy dobre sposoby na odpowiedź.',
      lessons: {
        'every-plus': 'Każdy plus to pytanie',
        'three-answers': 'Trzy sposoby na odpowiedź',
        'average-practice': 'Ćwiczenie: poprawna średnia',
      },
    },
    loops: {
      title: 'Pętle',
      about:
        'Jedyne miejsce, gdzie Rattle potrzebuje twojego pomysłu: co pozostaje prawdą w pętli i dlaczego się kończy.',
      lessons: {
        'why-invariants': 'Dlaczego pętle potrzebują pomocy',
        'count-loop': 'Pętla for krok po kroku', // for is code
        'while-measure': 'Pętle while i miary', // and so is while
        induction: 'Lematy przez indukcję',
        'loop-practice': 'Ćwiczenie: znajdź niezmiennik',
      },
    },
    ownership: {
      title: 'Własność dogłębnie',
      about:
        'Rattle jest surowsze niż Rust wobec wartości wychodzących z zakresu. Zobacz dlaczego i jak z tym pracować.',
      lessons: {
        'linear-types': 'Typy liniowe, Drop i Copy', // Drop and Copy are names in Rust
        consuming: 'Zużyj wartość do końca',
        'mut-contracts': 'Kontrakty dla zmiennych wartości',
      },
    },
    types: {
      title: 'Typy, które dotrzymują obietnic',
      about: 'Nałóż zasadę na typ raz, a każda metoda będzie mogła na niej polegać.',
      lessons: {
        'invariants-models': 'Niezmienniki i modele',
        'ghost-traits': 'Traity ze specyfikacją',
        'generics-closures': 'Generyki i domknięcia',
      },
    },
    advanced: {
      title: 'Przegląd zaawansowanych tematów',
      about:
        'Pliki, wątki, kod asynchroniczny, liczby zmiennoprzecinkowe i surowe wskaźniki. Na razie wystarczy je rozpoznawać.',
      lessons: {
        'io-contracts': 'Obietnice dla wejścia i wyjścia',
        'threads-locks': 'Wątki i blokady',
        'async-cancel': 'Kod asynchroniczny i anulowanie',
        'floats-simd': 'Liczby dziesiętne i szybkie wektory',
        'unsafe-code': 'Surowe wskaźniki i ręczne dowody',
      },
    },
    trouble: {
      title: 'Gdy coś nie działa',
      about: 'Jak czytać komunikaty błędów i spokojny schemat na cele, które nie chcą się zamknąć.',
      lessons: {
        'read-errors': 'Czytanie komunikatów błędów',
        'open-goals': 'Schemat na otwarte cele',
        'error-table': 'Typowe problemy i ich rozwiązania',
      },
    },
    trust: {
      title: 'Co naprawdę znaczy „zweryfikowany”',
      about: 'Czemu wciąż musisz ufać i jak prawdziwy dowód potrafi cię zmylić.',
      lessons: {
        'trusted-base': 'Czemu wciąż musisz ufać',
        misleading: 'Mylące kontrakty',
        'axioms-and-ffi': 'Aksjomaty i obcy kod',
      },
    },
    project: {
      title: 'Projekt końcowy: sift', // sift is the name of the project
      about:
        'Zbuduj jeden kompletny zweryfikowany crate od pomysłu po ostatni dowód, a potem obejrzyj dwa duże prawdziwe programy.',
      lessons: {
        'capstone-brief': 'Założenia i plan',
        'capstone-code': 'Kontrakty, specyfikacja i kod',
        'capstone-invariants': 'Niezmienniki',
        'capstone-proof': 'Dowody i ich psucie',
        'case-studies': 'Dwa prawdziwe programy',
      },
    },
    finish: {
      title: 'Zakończenie',
      about: 'Sprawdź się, a ściągawkę i słowniczek zachowaj na później.',
      lessons: {
        'final-quiz': 'Quiz końcowy',
        'cheat-sheet': 'Ściągawka',
        glossary: 'Słowniczek',
        'next-steps': 'Co dalej',
      },
    },
  },

  // What every lesson has around its own words
  lesson: {
    section: (n, title) => `Rozdział ${n}: ${title}`,
    // The goal comes from the lesson: "Goal: explain to a friend how Rattle differs from an ordinary language."
    goal: (goal) => `<b>Cel:</b> ${goal}`,
    // Only for translated courses: it stands above a lesson that still has to be translated
    notTranslated: 'Nikt jeszcze nie przetłumaczył tej lekcji, więc widzisz ją po angielsku.',
    table: 'Tabela', // the name of every table, for people who listen to the page
    hint: 'Pokaż podpowiedź',
    solution: 'Pokaż rozwiązanie',
    quiz: 'Sprawdź się',
    finalQuiz: 'Pytania',
    check: 'Sprawdź odpowiedź',
    answer: 'Odpowiedź',
    done: 'Oznacz ten cel jako zamknięty',
    // Two links at the end of a lesson. Each is a small line and the title of the other lesson below it.
    cite: 'Kopiuj cytowanie',
    credit: 'Podaj źródło przy kopiowaniu dłuższych fragmentów',
    links: 'Poprzednia i następna lekcja',
    previous: 'Poprzednia',
    next: 'Następna',
    backTo: 'Wróć do',
    overview: 'Przegląd kursu',
  },

  // The line above a piece of code: what it is, and where it comes from. Short, because there is also a "Copy" button.
  code: {
    terminal: 'Terminal',
    output: 'Wynik',
    error: 'Komunikat błędu',
    goal: 'Otwarty cel',
    signs: 'Znaki',
    fromRepository: 'Z repozytorium',
    // The text that appears when the mouse rests on the line is called more
    notCompiled: {
      line: 'Przykład z kursu, niekompilowany',
      more: 'Napisany na potrzeby tego kursu. Nie był kompilowany.',
    },
    runsAsRust: {
      line: 'Uruchomione jako Rust na potrzeby kursu',
      more: 'Skompilowane i uruchomione jako zwykły Rust, nie kompilatorem Rattle.',
    },
    rustRefuses: { line: 'Rust to odrzuca' },
    // The six below stand above code that the real tools have checked. verification/REPORT.md lists each check.
    checkedByRattle: {
      line: 'Sprawdzone kompilatorem Rattle',
      more: 'Napisane na potrzeby tego kursu. Kompilator Rattle zbudował ten kod wraz z jego dowodami.',
    },
    checkedByRattleInContext: {
      line: 'Sprawdzone kompilatorem Rattle, w kontekście',
      more: 'Napisane na potrzeby tego kursu. Kompilator Rattle zbudował ten kod z dowodami wewnątrz małego crate’u, który dopowiada pominięte fragmenty.',
    },
    rattleRefuses: {
      line: 'Rattle to odrzuca',
      more: 'Napisane na potrzeby tego kursu. Kompilator Rattle odrzuca ten kod z powodu podanego w lekcji.',
    },
    checkedByAntt: { line: 'Sprawdzone w AnTT', more: 'Napisane na potrzeby tego kursu. AnTT akceptuje ten kod.' },
    checkedByAnttInContext: {
      line: 'Sprawdzone w AnTT, w kontekście',
      more: 'Napisane na potrzeby tego kursu. AnTT akceptuje ten kod z potrzebnymi importami.',
    },
    builtByBazel: {
      line: 'Zbudowane za pomocą Bazel i kompilatora Rattle',
      more: 'Napisane na potrzeby tego kursu. Bazel zbudował projekt, do którego należy ten plik, używając kompilatora Rattle.',
    },
  },

  // What the page says while you use it
  script: {
    pageTitle: (lesson) => `${lesson} | Naucz się Rattle`,

    // The two switches in the bar. Each says what it switches to.
    dark: 'Tryb ciemny',
    light: 'Tryb jasny',
    plain: 'Prosty wygląd',
    canyon: 'Wygląd kanionu',

    // A phone shows only what stands before <span>, so the two numbers have to be there
    progress: (closed, all) => `${closed} z ${all}<span> celów zamkniętych</span>`,
    goalClosed: 'Cel zamknięty:', // said before the title of a lesson, for people who listen to the page
    closeGoal: 'Zamknij ten cel i przejdź dalej',
    closeLastGoal: 'Zamknij ten cel',
    reopenGoal: 'Otwórz ten cel ponownie',
    reopenAll: 'Otworzyć ponownie wszystkie cele? Twój postęp w tym kursie zostanie wyczyszczony.',

    // The big button on the overview
    start: 'Zacznij pierwszą lekcję',
    goOn: (lesson) => `Kontynuuj: ${lesson}`,
    openCheatSheet: 'Otwórz ściągawkę',

    copy: 'Kopiuj',
    copied: 'Skopiowano',
    copyYourself: 'Zaznacz tekst, aby go skopiować', // if the browser doesn't let the page copy

    quiz: {
      choose: 'Najpierw wybierz odpowiedź.',
      right: 'Zgadza się.',
      wrong: 'Niezupełnie. Spróbuj innej odpowiedzi.',
      // Under the final quiz
      soFar: (right, left) => `${right} poprawnie za pierwszym razem. Pozostało pytań: ${left}.`,
      good: (right, all) => `${right} z ${all} poprawnie za pierwszym razem. Świetnie to rozumiesz.`,
      again: (right, all) =>
        `${right} z ${all} poprawnie za pierwszym razem. Wróć do lekcji dotyczących błędnych odpowiedzi i spróbuj ponownie.`,
    },
    // On a small sign that Rattle holds up next to the quiz: at most 5 letters
    sign: { ask: '?', yes: 'Tak', no: 'Nie' },

    // Under the square of all inputs on the overview. max(201, 77) is code: a function and its two inputs.
    square: {
      // Describes the picture for people who can't see it. status is one of the sentences below.
      picture: (status) => `Mapa wszystkich wejść funkcji max. ${status}`,
      untried: 'Nie sprawdzono jeszcze żadnego wejścia.',
      newCode: 'Nowy kod. Nic jeszcze nie sprawdzono.',
      checking: 'Sprawdzanie…',
      // percent is written out already, such as 0.08
      somePassed: (tried, percent) =>
        plural('pl', tried, {
          one: `Sprawdzono ${tried.toLocaleString('pl')} wejście i przeszło ono pomyślnie. To ${percent}% kwadratu. Czy kod jest poprawny?`,
          few: `Sprawdzono ${tried.toLocaleString('pl')} wejścia i wszystkie przeszły pomyślnie. To ${percent}% kwadratu. Czy kod jest poprawny?`,
          many: `Sprawdzono ${tried.toLocaleString('pl')} wejść i wszystkie przeszły pomyślnie. To ${percent}% kwadratu. Czy kod jest poprawny?`,
          other: `Sprawdzono ${tried.toLocaleString('pl')} wejścia i wszystkie przeszły pomyślnie. To ${percent}% kwadratu. Czy kod jest poprawny?`,
        }),
      someFailed: (wrong, tried, x, y, result) =>
        `${wrong.toLocaleString('pl')} z ${tried.toLocaleString('pl')} wejść ${plural('pl', wrong, {
          one: 'dało',
          few: 'dały',
          many: 'dało',
          other: 'dało',
        })} błędną odpowiedź. Na przykład max(${x}, ${y}) dało ${result}.`,
      allPassed: 'Obietnica jest spełniona dla wszystkich 65 536 wejść.',
      oneFailed: (x, y, result) => `Obietnica zawodzi dla 1 wejścia z 65 536: max(${x}, ${y}) dało ${result}.`,
      manyFailed: (wrong, x, y, result) =>
        `Obietnica zawodzi dla ${wrong.toLocaleString('pl')} wejść. Na przykład max(${x}, ${y}) dało ${result}.`,
    },
  },
};
