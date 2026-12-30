// All words of the cheat sheet in Polish.
import { plural } from '../../shared/plural.mjs';

export default {
  // The title of the page and of the PDF
  title: 'Ściągawka z Rattle',
  // For search engines, at most about 160 letters
  description:
    'Język Rattle w jednym miejscu: obietnice, znaczniki, logika, taktyki, pętle, polecenia, częste błędy i znaki do skopiowania. Gotowa do druku.',
  // Read aloud for the list of languages
  languages: 'Języki',

  top: {
    heading: 'Ściągawka z Rattle',
    intro: 'Wszystko, do czego ciągle wracasz, w jednym miejscu. Miej ją otwartą przy pracy albo zabierz ze sobą.',
    startPage: 'Strona główna',
    // Two labels on small papers that hang on a line: at most about 12 and 22 letters
    download: 'Pobierz PDF',
    posters: 'Plakat lub podkładka',
  },

  // The bar with the search field and the list of parts
  bar: {
    // Stands in front of the field and on the button next to it: one short word each
    find: 'Szukaj',
    parts: 'Części',
    // Grey in the empty field, at most about 18 letters
    example: 'np.: pętla',
    showEverything: 'Pokaż wszystko',
    closest: 'Nic tu nie zawiera wszystkich tych słów. Najbliżej są te wyniki:',
  },

  // Four groups of parts. They are also in the list on the left: at most about 20 letters
  groups: { 'write-it': 'Napisz to', 'say-it': 'Opisz to', 'prove-it': 'Udowodnij to', 'build-it': 'Zbuduj to' },

  // The link next to every title, and what is read aloud for it
  lesson: 'Lekcja',
  lessonAbout: (part) => `Lekcja: ${part}`,
  // The button above a piece of code
  copy: 'Kopiuj',

  // The sixteen parts, in the order in which they stand on paper.
  parts: {
    'one-function-three-files': {
      title: 'Jedna funkcja, trzy pliki',
      search:
        'przykład przyklady hello world pierwszy prosty podstawy podstawowy początek poczatek razem specyfikacja spec dowód dowod max maksimum',
      notes: {
        threeFiles:
          'Kod, twoje obietnice i dowód. Ta jedna linia pozwala taktyce spróbować każdego celu. Jeśli któryś zostanie otwarty, dowodzisz go ręcznie. Oficjalny przykład robi tak dla `max`, bez tej linii.',
      },
    },

    promises: {
      title: 'Obietnice',
      search:
        'kontrakt kontrakty obietnica obietnice klauzula klauzule specyfikacja spec gwarancja warunek wstępny końcowy sprawdzenie contract promise',
      rows: {
        requires: {
          says: 'Kto wywołuje funkcję, ten udowadnia P.',
          search: 'warunek wstępny przed wejście argument precondition',
        },
        ensures: {
          says: 'Q jest prawdziwe, gdy funkcja wraca.',
          search: 'warunek końcowy po wyjście wynik zwrot postcondition',
        },
        ensuresWithName: { says: 'To samo, tylko z własną nazwą.' },
        panicsOnlyIf: {
          says: 'Może spanikować tylko wtedy, gdy P jest prawdziwe.',
          search: 'panika awaria panic crash',
        },
        totalIf: { says: 'Na pewno się kończy, gdy P jest prawdziwe.', search: 'koniec zakończenie stop terminacja' },
        ghost: {
          says: 'Wartość widoczna tylko dla kontraktów. Wybiera ją wywołujący.',
          search: 'zmienna parametr duch',
        },
        prove: {
          says: 'Wewnątrz ciała funkcji: udowodnij tu P i używaj go dalej.',
          search: 'asercja fakt krok assert',
        },
      },
      notes: {
        order:
          'Wszystko poza `prove!` stoi między sygnaturą a ciałem funkcji, w dowolnej kolejności. Możesz dodać kilka `requires` i `ensures`. Klauzula wielowierszowa zaczyna się poniżej `{`.',
      },
    },

    'marks-above-a-function': {
      title: 'Znaczniki nad funkcją',
      search: 'znacznik znaczniki atrybut atrybuty adnotacja adnotacje etykieta mark attribute',
      rows: {
        noMark: {
          // A comment in the code: the words after // are translated
          code: '// brak znacznika',
          says: 'Może spanikować lub działać w nieskończoność, ale pamięć jest bezpieczna. Nie wypisuje na ekran, chyba że crate ma `#![dialect(Rust)]`.',
        },
        neverPanics: { says: 'Nie panikuje.', search: 'panika awaria bezpieczne panic' },
        total: { says: 'Nie panikuje i zawsze się kończy.', search: 'koniec zakończenie nieskończona pętla totalna' },
        unconfined: {
          says: 'Może wypisywać przez `println!`, czytać pliki i kończyć program.',
          search: 'wypisywanie druk wejście wyjście io pliki hello',
        },
        totalFile: { says: 'Na górze pliku głównego: wszystkie funkcje są totalne.' },
        partial: { says: 'Ta funkcja nie musi być totalna, nawet pod `#![total]`.' },
        deriveDrop: {
          says: 'Na typie: wolno wyrzucać jego wartości. Bez tego każdą trzeba zużyć.',
          search: 'zniszcz zwolnij pamięć usuń nieużywane drop',
        },
      },
    },

    'names-in-a-contract': {
      title: 'Nazwy w kontrakcie',
      search: 'nazwa nazwy zmienna zmienne wartość wartości',
      rows: {
        result: {
          says: 'To, co zwraca funkcja. Części pary to `result.0` i `result.1`.',
          search: 'zwrot zwraca wynik wyjście return',
        },
        value: { says: 'Sama wartość, jeśli nie jest przez `&`.' },
        now: { says: 'To, na co wskazuje `&`.', search: 'referencja wskaźnik pożyczka pożyczone dereferencja' },
        old: {
          says: 'To, na co wskazywało `&mut` w chwili wywołania.',
          search: 'stare przed poprzednie zmienna mutowalna referencja pożyczka',
        },
        new: {
          says: 'To, co jest tam po zakończeniu pożyczki.',
          search: 'nowe po zmienione mutowalna referencja pożyczka',
        },
        length: {
          says: 'Długość listy — nigdy `xs.len()`. Dla `&` napisz `length xs.now`.',
          search: 'długość rozmiar liczba elementów ile len vec wektor tablica wycinek slice',
        },
        specs: { says: 'Twoje własne `f` z pliku `specs/Lib.antt`.' },
        types: { says: 'Stała `LIMIT` z twojego kodu.', search: 'stała const' },
        quoted: {
          // data, open and record are words of the language AnTT: leave them
          says: 'Parametr o nazwie słowa z AnTT, np. data, open lub record.',
          search: 'zastrzeżone słowo kluczowe cudzysłów',
        },
      },
    },

    'what-a-contract-sees': {
      title: 'Co widzi kontrakt',
      search: 'typ typy liczba liczby całkowite całkowita rodzaj konwersja',
      rows: {
        unsigned: {
          says: 'ℕ, liczby od 0 w górę. Uwaga: `3 - 5` daje 0.',
          search: 'całkowite bez znaku naturalne minus ujemne unsigned',
        },
        signed: {
          says: 'ℤ, z własnymi znakami: `x <ℤ pos 100`, `x +ℤ pos 1`.',
          search: 'całkowite ze znakiem ujemne minus int signed',
        },
        bool: {
          says: 'Bool, czyli wartość. Pisz `result ≡ true`.',
          search: 'logiczny prawda fałsz boolean true false',
        },
        list: {
          says: 'Lista. Dla `&` dopisz `.now`.',
          search: 'tablica tablice wektor wycinek wycinki lista listy element elementy array slice vec',
        },
        string: { says: 'Lista jej bajtów. Dla `&` dopisz `.now`.', search: 'napis napisy tekst znaki string' },
        pair: { says: 'Para, z polami `.0` i `.1`.', search: 'krotka krotki tuple' },
        box: { says: 'Po prostu samo T.', search: 'wskaźnik sterta heap' },
      },
    },

    'saying-it-in-logic': {
      title: 'Zapis w logice',
      search: 'logika formuła formuły zdanie matematyka',
      rows: {
        equal: { says: 'Są sobie równe.', search: 'równe równość takie samo' },
        notEqual: { says: 'Nie są równe.', search: 'różne nierówność nierówne' },
        less: {
          says: 'Mniejsze niż. Co najwyżej. Dla „co najmniej” odwróć: `b ≤ a`.',
          search: 'mniejsze większe najmniej najwyżej porównanie porównaj między liczba liczby',
        },
        and: { says: 'A i B.', search: 'i oraz oba koniunkcja' },
        or: { says: 'A lub B.', search: 'lub albo alternatywa' },
        implies: { says: 'Jeśli A, to B.', search: 'jeśli wynika implikacja gdy' },
        not: { says: 'A jest fałszywe.', search: 'nie negacja zaprzeczenie' },
        forAll: {
          says: 'P jest prawdziwe dla każdej liczby i.',
          search: 'dla każdego każdy dowolny wszystkie element elementy kwantyfikator forall',
        },
        exists: {
          says: 'Istnieje liczba i, dla której P jest prawdziwe.',
          search: 'istnieje pewien jakiś element elementy kwantyfikator exists',
        },
        trueAndFalse: { says: 'Zawsze prawda. Nigdy prawda.' },
      },
    },

    'antt-the-language-of-specs': {
      title: 'AnTT, język specyfikacji',
      search: 'specyfikacja spec składnia język',
      rows: {
        call: { says: 'Wywołuje f z x i y, bez przecinków.', search: 'wywołanie argument argumenty funkcja' },
        brackets: { says: 'Dłuższe wejścia bierz w nawiasy.' },
        spaces: { says: 'Spacje mają znaczenie. `a+b` to jedna nazwa.' },
        lambda: { says: 'Mała funkcja bez nazwy.', search: 'lambda anonimowa domknięcie' },
        cond: { says: 'a, jeśli test jest prawdziwy, a b, jeśli nie.', search: 'jeśli inaczej warunek if else' },
        compare: {
          says: 'Mniejsze, co najwyżej i równe jako wartość Bool.',
          search: 'porównanie porównaj mniejsze liczba liczby',
        },
        cons: { says: 'Lista zaczynająca się od x.', search: 'cons głowa ogon początek' },
        append: {
          says: 'Łączy dwie listy. Pilnuj spacji w `[ x ]`.',
          search: 'łącz łączenie doklej dodaj koniec append concat',
        },
        elim: { says: 'Rozpatruje każdy przypadek, jak `match`.', search: 'przypadki wzorzec dopasowanie match' },
        abbrev: {
          says: 'Rozpoczyna definicję, której używają kontrakty i do której zaglądają dowody.',
          search: 'definicja definiuj funkcja',
        },
        importInSpecs: { says: 'Importy. W pliku `.antt` nawet ℕ wymaga importu.', search: 'import' },
        importInCode: { says: 'Importy w pliku `.rt`.', search: 'import' },
        importNumbers: { says: 'Liczby i ich znaki. `◌` oznacza miejsce na wejście.', search: 'import plus' },
        importLength: {
          says: 'Nie z `std.List`, bo tamta nie pasuje do kontraktu.',
          search: 'import długość rozmiar len',
        },
      },
    },

    'rattle-asks-for-a-proof-here': {
      title: 'Gdzie Rattle wymaga dowodu',
      searchFirst: 'dowód dowod dowody udowodnij dowodzenie proof',
      search: 'przepełnienie overflow panika awaria liczby całkowite automatyczne zobowiązanie cel cele',
      rows: {
        arithmetic: {
          says: 'Wynik mieści się w typie, więc nie ma przepełnienia. To samo dotyczy `-a`.',
          search:
            'przepełnienie niedomiar overflow underflow za duże dodawanie plus minus odejmowanie mnożenie arytmetyka suma',
        },
        division: {
          says: 'b nie jest zerem, a wynik `a / b` się mieści.',
          search: 'dzielenie dzielnik reszta modulo zero',
        },
        shift: {
          says: 'n wynosi co najmniej 0 i jest mniejsze od liczby bitów w a.',
          search: 'przesunięcie bitowe shift',
        },
        index: {
          says: 'i mieści się w liście.',
          search: 'indeks indeksowanie poza zakresem tablica wycinek vec dostęp element',
        },
        range: {
          says: 'Cały zakres mieści się w środku. W tekście nie przecina znaku na pół.',
          search: 'wycinek wycinki podciąg zakres poza zakresem slice',
        },
        cast: { says: 'n mieści się w nowym typie.', search: 'rzutowanie konwersja zmiana typu cast' },
        floats: {
          says: 'Dla `f64` lub `f32`: wynik nie jest NaN, czyli „nie-liczbą”.',
          search: 'zmiennoprzecinkowe ułamki dziesiętne float',
        },
      },
      notes: {
        mayNotFit:
          'Może się nie zmieścić? Poproś wywołującego przez `requires`, sprawdź przez `a.checked_add(b)`, zawijaj od 0 przez `a.wrapping_add(b)` albo wybierz większy typ. Z `#![dialect(Rust)]` nie ma tu dowodu: za duża suma lub zły indeks zatrzymuje program.',
      },
    },

    tactics: {
      title: 'Taktyki',
      searchFirst: 'dowód dowod dowody udowodnij dowodzenie proof',
      search: 'taktyka taktyki rozwiąż solver automatyczne auto cel cele lemat',
      rows: {
        refl: { says: 'Obie strony są takie same po wyliczeniu.', search: 'zwrotność równość' },
        omega: {
          says: 'Plus, minus i porównania. Wypróbuj najpierw.',
          search: 'dowód arytmetyka liniowa liczby nierówność',
        },
        grind: { says: 'Arytmetyka połączona z równaniami i przypadkami. Wypróbuj jako kolejną.' },
        grindQf: {
          says: 'Kod z rozgałęzieniami. Szybsza niż `grind`, ale podaj lematowi argumenty: `grind_qf (lemma x)`.',
        },
        rewrite: { says: 'Zastępuje jedną stronę równania drugą.', search: 'przepisz zastąp podstaw' },
        simp: {
          says: 'Zastępuje za pomocą a i b w kółko, aż nic się nie zmienia.',
          search: 'uprość uproszczenie przepisz',
        },
        omegaWithFacts: { says: 'Ta sama `omega`, z a i b jako dodatkowymi faktami.' },
        hole: { says: 'Dziura. Kompilacja wypisuje, czego tu brakuje.', search: 'dziura dziury brakuje utknąłem hole' },
      },
    },

    'a-loop-and-its-invariant': {
      title: 'Pętla i jej niezmiennik',
      search:
        'pętla petla pętle niezmiennik niezmienniki for while powtarzaj iteracja iterator dowód miara zakończenie koniec licznik zliczanie loop',
      captions: { specs: 'specs/Lib.antt, po importach', measure: 'Pętla while, która musi się skończyć' },
      notes: {
        // Stands in front of the next one on a screen, but not on paper. It says what the long line of the code means
        inWords:
          'Słowami: dotychczasowy wynik plus wynik z reszty listy daje pełny wynik, a `count` nigdy nie przekracza długości listy.',
        names:
          'Wpisz nazwę swojego crate’u w miejsce `spikes`. Pętla `for` bierze nazwę od swojej zmiennej, więc `x` daje `loop-x`, a `x-iterator` to reszta listy.',
        measure:
          'To trafia do tego samego `record { … }`, za niezmiennikiem pętli. To liczba, która maleje. Pętla bierze nazwę od pierwszej zmiennej w warunku. W tej linii dla `&` pisz po prostu `now.items`, a nie `now.items.now`.',
      },
    },

    'a-type-with-a-rule': {
      title: 'Typ z zasadą',
      search: 'struktura struct klasa obiekt enum dane pole pola niezmiennik model własny typ',
      notes: {
        rule: 'Kto tworzy lub zmienia `Even`, ten udowadnia zasadę. Wszyscy inni mogą na niej polegać. Model mówi, że kontrakty widzą tu po prostu liczbę.',
      },
    },

    'files-of-a-project': {
      title: 'Pliki projektu',
      searchFirst: 'gdzie umieścić położyć',
      search:
        'plik folder foldery katalog projekt projekty instalacja konfiguracja start utwórz nowy pobierz wersja zależności biblioteka crate bazel struktura',
      rows: {
        main: { says: 'Program z kontraktami. Biblioteka ma `src/lib.rt`.' },
        specs: { says: 'Definicje używane przez kontrakty.' },
        proofs: { says: 'Dowody.' },
        invariants: { says: 'To, co jest prawdziwe w każdej pętli.' },
        build: { says: 'Nazwa crate’u i jego zależności. Biblioteka używa `rattle_library`.' },
        module: { says: 'Gdzie znaleźć Rattle. Jeden plik na cały projekt, w głównym katalogu.' },
        bazelVersion: { says: 'Właściwa wersja Bazel. Skopiuj z folderu Rattle.' },
      },
    },

    commands: {
      title: 'Polecenia',
      search:
        'polecenie komenda uruchom buduj kompiluj kompilator test testy sprawdź terminal powłoka shell cargo weryfikuj bazel',
      // PREFIX and TEST stand in the commands: leave them
      rows: {
        dev: { says: 'Podczas pracy. Pokazuje cele, które wciąż są otwarte.' },
        devOnly: { says: 'Tylko funkcje o nazwach zaczynających się od PREFIX.' },
        devTests: { says: 'Szybki podgląd funkcji `#[test]`. To nie jest prawdziwe sprawdzenie.' },
        build: { says: 'Prawdziwe sprawdzenie. Polecenia `.dev` się nie liczą.' },
        run: { says: 'Prawdziwe sprawdzenie, a potem uruchomienie programu.' },
        test: { says: 'Uruchamia funkcje `#[test]`. TEST to nazwa reguły `rattle_test` w BUILD.bazel.' },
        unproved: {
          says: 'Pomija wszystkie dowody, więc nie daje żadnych gwarancji. Wymaga dodatkowych opcji opisanych w README Rattle.',
        },
      },
    },

    'when-it-doesnt-work': {
      title: 'Gdy coś nie działa',
      search:
        'błąd blad błędy komunikat komunikaty niepowodzenie napraw problem problemy zepsute źle pomoc utknąłem debugowanie ostrzeżenie budowanie error fail',
      rows: {
        staysOpen: {
          says: 'Cel wygląda na prosty, ale zostaje otwarty: napisz `abbrev pub f`, aby dowody mogły zajrzeć do środka.',
        },
        notAField: { says: 'Pętla ma inną nazwę. Pokazują ją wypisane cele.' },
        mixedNumbers: { says: 'Pomieszano liczby ze znakiem i bez znaku. Użyj `<ℤ`, `+ℤ` i `pos 5`.' },
        boolAsType: { says: 'Napisz `b ≡ true`, a nie samo `b`.' },
        lost: { says: 'Dodaj `#[derive(Drop)]` do typu albo `T: Drop`.' },
        unconfined: { says: 'Coś wypisujesz. Dodaj ten znacznik, a obietnice przenieś do innej funkcji.' },
        omegaFails: {
          says: 'Brakuje faktu albo to coś więcej niż arytmetyka. Przeczytaj wypisane wartości lub spróbuj `grind`.',
        },
      },
      notes: {
        nameNotFound:
          'Nie znaleziono nazwy? Najczęściej brakuje importu. Cel dotyczący listy zostaje otwarty po dopisaniu elementu? Wpisz te wiersze zamiast linii z `default_tactic`:',
      },
    },

    'before-you-call-it-done': {
      title: 'Zanim uznasz za gotowe',
      search: 'lista kontrolna sprawdzenie gotowe przegląd słaby dobry jakość kompletne checklist',
      checklist: [
        'Każdy rodzaj wyniku ma swoją obietnicę.',
        'Wszystko, co się zmienia, jest opisane — podobnie jak to, co pozostaje bez zmian.',
        'Żadne `requires` nie jest niemożliwe do spełnienia.',
        'Ma `#[total]`, jeśli musi się kończyć.',
        'Gdy celowo zepsujesz kod, budowanie kończy się błędem.',
        '`bazel build` kończy się kodem wyjścia 0.',
      ],
    },

    'signs-to-copy': {
      title: 'Znaki do skopiowania',
      search: 'znak znaki symbol symbole unicode klawiatura specjalne kopiuj wklej strzałka greckie',
      // Small names under the signs: one or two short words, at most about 10 letters
      signs: {
        equals: 'równa się',
        notEqual: 'różne',
        atMost: 'najwyżej',
        arrow: 'jeśli, do',
        and: 'i',
        or: 'lub',
        not: 'nie',
        lambda: 'lambda',
        cons: 'z przodu',
        mapsTo: 'daje',
        always: 'zawsze',
        never: 'nigdy',
        nat: 'nat',
        int: 'całk',
        input: 'wejście',
        instance: 'instancja',
        name: 'nazwa',
        level: 'poziom',
        chain: 'łańcuch',
      },
    },
  },

  // At the foot of the page. The links are put in from outside: keep <a href="${…}"> and </a> around the same words
  end: {
    unofficial:
      'Ta strona jest nieoficjalna. Anthropic jej nie stworzyło ani nie sprawdzało. Rattle jest zupełnie nowe, a składnia jego kontraktów wciąż się zmienia.',
    license: (repository, license) =>
      `Dłuższe fragmenty kodu pochodzą z <a href="${repository}">oficjalnego repozytorium</a>. Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    startPage: 'Przejdź na stronę główną',
  },

  // Only on paper and in the PDF
  paper: {
    intro: 'Wszystko, do czego ciągle wracasz, w jednym miejscu.',
    // A long table goes on in the next column, under this title
    moreFiles: 'Więcej plików projektu',
    howToCopy: 'Aby skopiować kod, użyj przycisków Kopiuj na stronie.',
    unofficial: 'Nieoficjalne: Anthropic nie stworzyło ani nie sprawdzało tej ściągawki.',
    // date: such as 19 December 2026, written as your language does
    madeOn: (date) => `Utworzono ${date}. Rattle jest zupełnie nowe, a składnia jego kontraktów wciąż się zmienia.`,
  },

  // What the page says while you use it. n is a number of parts
  script: {
    found: (n) =>
      plural('pl', n, {
        one: '1 część',
        few: `${n} części, najlepsze najpierw`,
        many: `${n} części, najlepsze najpierw`,
        other: `${n} części, najlepsze najpierw`,
      }),
    // Read aloud
    foundAloud: (n) =>
      plural('pl', n, {
        one: 'Znaleziono w 1 części.',
        few: `Znaleziono w ${n} częściach.`,
        many: `Znaleziono w ${n} częściach.`,
        other: `Znaleziono w ${n} części.`,
      }),
    closestAloud: (n) =>
      plural('pl', n, {
        one: 'Nic tu nie zawiera wszystkich tych słów. Najbliżej jest 1 część.',
        few: `Nic tu nie zawiera wszystkich tych słów. Najbliżej są ${n} części.`,
        many: `Nic tu nie zawiera wszystkich tych słów. Najbliżej jest ${n} części.`,
        other: `Nic tu nie zawiera wszystkich tych słów. Najbliżej jest ${n} części.`,
      }),
    nothing: (asked) => `Nic tu nie ma o „${asked}”. Spróbuj jednego słowa, np. pętla, albo wybierz część z listy.`,
    // On the button above a piece of code, for a moment
    copied: 'Skopiowano',
    selectIt: 'Zaznacz, aby skopiować',
    // Read aloud
    copiedSign: (sign) => `Skopiowano ${sign}`,
    cannotCopy: 'Ta przeglądarka nie pozwala stronie kopiować. Zaznacz tekst ręcznie.',
  },

  // How the search understands a question such as "how do I write a loop proof". Nobody sees these words.
  search: {
    // Never looked for, because they are in every question
    small:
      'to jest są sa był byl była byla było bylo być byc ja mnie mój moj moja moje my nasz ty twój twoj twoja twoje jak co gdzie kiedy kto dlaczego czemu czy mogę moge można mozna trzeba ten ta te tam proszę prosze w z na do o po od za przez dla że ze się sie',
    // Only looked for if the question has no other word
    soft: '? jeśli jesli lub albo oraz i a ale bez przy jako użyć uzyc używać uzywac potrzebuję potrzebuje chcę chce zrobić zrobic napisać napisac stworzyć stworzyc utworzyć utworzyc powiedzieć powiedziec pokazać pokazac mieć miec dać dac dużo duzo wiele coś cos rzecz rzeczy wiedzieć wiedziec nauczyć nauczyc znaczy oznacza działa dziala o przykład przyklad rattle sposób sposob',
    // Left out if nothing has it together with the other words
    optional: 'nie',
    // "nie działa" is a question about an error.
    failing: {
      lists: [
        [
          'nie',
          'wcale nie',
          'nadal nie',
          'już nie',
          'juz nie',
          'wciąż nie',
          'wciaz nie',
          'nigdy nie',
          'przestało',
          'przestalo',
          'przestał',
          'przestal',
          'przestaje',
          'nie chce',
        ],
        [
          'działa',
          'dziala',
          'działać',
          'dzialac',
          'kompiluje',
          'kompilować',
          'buduje',
          'budować',
          'przechodzi',
          'przejść',
          'uruchamia',
          'startuje',
          'chodzi',
          'rusza',
        ],
      ],
      means: 'błąd',
    },
    // A word that isn't on the page is tried again without its ending. At least `stem` letters stay
    endings: 'ami ach om ów ow em ie ej ego emu ym ymi ych ią ia ię iem iu y i e a u ą ę',
    stem: 4,
  },
};
