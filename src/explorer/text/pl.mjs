// Case IDs, commands, excerpts and quoted findings come from verification/ and stay unchanged.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Eksplorator dowodów',
  description:
    'Przeszukuj zapisane sprawdzenia Rattlify oraz oglądaj kod źródłowy, komunikaty kompilatora i polecenia stojące za każdym przypadkiem.',
  open: 'Przeglądaj dowody',
  intro: (n) =>
    `Obejrzyj kod i wyniki z ${plural('pl', n, {
      one: '1 zapisanego sprawdzenia',
      few: `${n} zapisanych sprawdzeń`,
      many: `${n} zapisanych sprawdzeń`,
      other: `${n} zapisanego sprawdzenia`,
    })}. Część programów ma celowo zakończyć się błędem.`,
  home: 'Wróć do Rattlify',
  theme: 'Przełącz tryb jasny i ciemny',
  language: 'Język',
  share: 'Udostępnij przypadek',
  shareNote: 'Ten link otwiera wybrany przypadek bez twojego wyszukiwania i filtrów.',
  fallback: 'Zaznacz i skopiuj poniższy tekst.',
  copy: 'Kopiuj',
  copied: 'Skopiowano',
  close: 'Zamknij',
  noScript: 'Włącz JavaScript, aby wyszukiwać, albo przeczytaj raport weryfikacji.',
  badLink: 'Ten link do przypadku jest nieznany. Otworzyliśmy przykład startowy.',
  search: 'Szukaj przypadków, kodu i komunikatów',
  placeholder: 'Szukaj przypadków lub kodu',
  tool: 'Filtruj według narzędzia',
  tools: { all: 'Wszystkie narzędzia', rattle: 'Rattle', antt: 'AnTT', rust: 'Rust' },
  filter: 'Filtruj według rodzaju przypadku',
  kinds: {
    all: 'Wszystkie przypadki',
    proof: 'Dowody',
    refusal: 'Odrzucenia',
    run: 'Uruchomienia',
    check: 'Sprawdzenia AnTT',
    upstream: 'Z repozytorium',
  },
  kind: {
    proof: 'Dowód',
    refusal: 'Oczekiwane odrzucenie',
    run: 'Uruchomienie programu',
    check: 'Sprawdzenie',
    upstream: 'Z repozytorium',
  },
  list: 'Wybierz przypadek',
  browse: 'Przeglądaj',
  count: (n) =>
    plural('pl', n, { one: '1 przypadek', few: `${n} przypadki`, many: `${n} przypadków`, other: `${n} przypadku` }),
  reset: 'Resetuj',
  none: 'Brak pasujących przypadków',
  tryAgain: 'Spróbuj nazwy funkcji, identyfikatora lekcji lub słowa z komunikatu kompilatora.',
  previous: 'Poprzedni przypadek',
  next: 'Następny przypadek',
  pass: 'Przypadek zaliczony',
  fail: 'Przypadek niezaliczony',
  unverified: 'To uruchomienie nie zweryfikowało przykładu.',
  refused:
    'Kompilator odrzucił ten kod z oczekiwanymi komunikatami diagnostycznymi. Dlatego przypadek został zaliczony.',
  refusedTest:
    'Ten test przeszedł pomyślnie, ponieważ kompilator odrzucił kod źródłowy i wypisał dokładnie taką treść błędu, jakiej oczekiwał test.',
  upstream: 'Rattle sprawdziło cały projekt. Poniżej znajdują się fragmenty pokazywane w kursie.',
  source: 'Kod źródłowy',
  chooseFile: 'Wybierz plik lub fragment',
  copyFile: 'Kopiuj kod źródłowy',
  file: {
    sample: 'Przykład z kursu',
    mixed: 'Przykład w kontekście',
    context: 'Napisane dla tego przypadku',
    copy: 'Skopiowane z Rattle',
    excerpt: 'Fragment z kursu',
  },
  full: 'Pełny plik',
  copyNote:
    'Skrypt uruchamiający kopiuje ten plik z przypiętej rewizji Rattle. Jego zawartość jest dostępna pod linkiem do źródła.',
  pathNote:
    'Skrypt uruchamiający rozwija ścieżkę w nawiasach klamrowych do odpowiedniego folderu w twojej kopii Rattle.',
  steps: 'Zapisane wyniki',
  checks: {
    AnTT: 'Sprawdzenie AnTT',
    compile: 'Kompilacja',
    proof: 'Budowanie z dowodami',
    run: 'Uruchomienie programu',
    refusal: 'Odrzucenie przez kompilator',
    test: 'Test z repozytorium',
  },
  expected: 'Oczekiwano',
  actual: 'Otrzymano',
  outcome: { pass: 'Zaliczony', fail: 'Niezaliczony' },
  diagnostics: 'Pasujące wiersze diagnostyczne',
  output: 'Dokładny wynik zgodny',
  expectedOutput: 'Oczekiwany wynik',
  constraints: 'Sprawdzenia diagnostyczne',
  says: 'Wymagane wzorce',
  never: 'Wykluczone wzorce',
  repeat: 'Powtórz ten przypadek',
  guide: 'Przewodnik po kompilatorze',
  prepare: 'W świeżej kopii Rattlify użyj Node.js 22 lub nowszego i uruchom raz <code>npm ci</code>.',
  setup:
    'Skorzystaj z przewodnika po kompilatorze, aby skonfigurować Rattle i Bazela na systemie x86-64 Linux. Zastąp poniższą ścieżkę katalogiem głównym swojej czystej kopii Rattle w zapisanej rewizji.',
  rustSetup: 'Zainstaluj kompilator Rusta. Te przypadki działają niezależnie od Rattle.',
  anttSetup:
    'Użyj pliku binarnego AnTT z kompilacji Rattle na systemie x86-64 Linux. Zastąp poniższą ścieżkę katalogiem głównym swojej kopii Rattle.',
  warning: 'To polecenie aktualizuje lokalne zapisy weryfikacji. Ta strona wyświetla wyłącznie zapisane wyniki.',
  copyCommand: 'Kopiuj polecenie',
  provenance: 'Źródła i szczegóły weryfikacji',
  notes: 'Uwagi do przypadku',
  definition: 'Definicja przypadku',
  revision: 'Rewizja Rattle',
  samples: 'Przykłady z kursu',
  bridge: 'Odwiedź most',
  noSample: 'Ten przypadek sprawdza twierdzenie z tekstu. Nie ma przykładu z żadnej lekcji.',
  upstreamSource: 'Przetestowano w repozytorium Rattle',
  report: 'Raport weryfikacji',
  record: 'Zapis kompilacji',
  results: 'Plik z wynikami',
  more: 'Instrukcje weryfikacji',
  provenanceFile: 'Źródła fragmentów',
  replacement: (id, before, after) => `W ${id} skrypt uruchamiający zastępuje ${before} przez ${after}.`,
  names: {
    'accept-order': 'Dokładnie na limicie',
    'accept-order-strict': 'Surowszy limit zamówienia',
    'add-bonus-checked': 'Sprawdź przed dodaniem',
    'add-bonus-plain': 'Dodawanie dwóch wartości u8',
    'add-bonus-requires': 'Poproś wywołującego o ograniczenie sumy',
    'add-bonus-wider': 'Dodaj w szerszym typie',
    'add-bonus-wrapping': 'Pozwól sumie się zawinąć',
    'add-ten': 'Obietnica dodania dziesięciu',
    'answer-program': 'Program wypisujący 42',
    'antt-functions': 'Dwie funkcje w AnTT',
    'antt-sum': 'Udowodnij lemat o sumach',
    average: 'Bezpieczna średnia',
    'average-plain-body': 'Dodaj przed dzieleniem',
    'bridge-big-counter': 'Większy licznik na moście',
    'bridge-full-counter': 'Pełny licznik na moście',
    'bridge-max': 'Wybierz większą liczbę',
    'bridge-max-swapped': 'Zamień odpowiedzi w max',
    'bridge-missing-plank': 'Brakująca deska',
    'bridge-plank-in-range': 'Utrzymaj deskę w zakresie',
    'clear-both-clauses': 'Policz i wyczyść listę',
    'clear-both-clauses-lazy': 'Zostaw listę pełną',
    'clear-count-only': 'Obiecaj tylko liczbę elementów',
    digits: 'Dzielenie przez dwa bez ograniczenia',
    'digits-solved': 'Ogranicz pętlę dzielenia przez dwa',
    'find-lazy': 'Wyszukiwanie, które niczego nie szuka',
    'find-lazy-both-clauses': 'Dodaj brakującą klauzulę wyszukiwania',
    'hello-project': 'Zbuduj projekt hello',
    'is-small': 'Porównaj za pomocą ltb',
    'is-sorted': 'Sprawdź porządek sortowania',
    largest: 'Znajdź największy element',
    'least-by-hand': 'Udowodnij min ręcznie',
    'least-default-tactic': 'Udowodnij min domyślną taktyką',
    'least-swapped': 'Zamień odpowiedzi w min',
    'pattern-any-some': 'Nazwa we wzorcu',
    'pattern-equation': 'Użyj zamiast tego równania',
    'pattern-equation-other': 'Zwróć inną wartość',
    'rattle-bank': 'Program bankowy',
    'rattle-cancel': 'Program anulowania',
    'rattle-cards': 'Traity kart',
    'rattle-cat': 'Program cat',
    'rattle-claims': 'Twierdzenia w termach dowodowych',
    'rattle-clauses': 'Klauzule ręcznie',
    'rattle-counter': 'Program licznika',
    'rattle-counters': 'Liczniki w termach dowodowych',
    'rattle-elements': 'Elementy w termach dowodowych',
    'rattle-errors-bodies': 'Błędy w ciałach funkcji',
    'rattle-errors-rs-contracts': 'Błędy w kontraktach dialektu Rusta',
    'rattle-hello': 'Program hello w Rattle',
    'rattle-invariants': 'Niezmienniki w termach dowodowych',
    'rattle-linear': 'Typy liniowe',
    'rattle-operations': 'Program operacji',
    'rattle-separate-a': 'Osobna kompilacja',
    'rattle-slots': 'Sloty ręcznie',
    'rattle-stack': 'Przykład stosu',
    'rattle-word-frequency': 'Częstość słów',
    'rust-borrowing': 'Pożycz łańcuch znaków',
    'rust-grade': 'Wypisz ocenę',
    'rust-moved-value': 'Pożycz przeniesioną wartość',
    'rust-shapes': 'Kształty i Option',
    'rust-total': 'Zsumuj trzy kwoty',
    'rust-total-checked': 'Sprawdź każde dodawanie',
    'share-two-goals': 'Dwa otwarte cele',
    'share-with-nobody': 'Podziel się z nikim',
    sift: 'Projekt sift',
    'sift-below-append': 'Dodaj lemat indukcyjny',
    'sift-count-small': 'Policz mniejsze elementy',
    'sift-keeps-equal': 'Zachowaj elementy równe limitowi',
    'sift-one-goal-left': 'Zostaw jeden cel otwarty',
    'sift-skips-positions': 'Pomiń co drugą pozycję',
    'sift-without-miss': 'Usuń klauzulę miss',
    'take-first': 'Zdejmij z początku',
    'three-propositions': 'Trzy zdania logiczne',
    'withdraw-below-zero': 'Wypłać więcej niż saldo',
  },
  summaries: {
    'accept-order': 'Funkcja z ćwiczenia „Dokładnie na limicie” w postaci pokazanej w lekcji.',
    'accept-order-strict':
      'Ta sama funkcja po tym, jak ktoś zmienia <= na <. Lekcja mówi, że kod nadal przechodzi weryfikację. Plik został tu zapisany w całości, ponieważ lekcja pokazuje tylko pierwszą wersję.',
    'add-bonus-checked': 'Rozwiązanie „Sprawdź to w kodzie” z tej samej lekcji.',
    'add-bonus-plain':
      'Pierwsza funkcja z lekcji „Trzy sposoby na odpowiedź”: zwykłe + dla dwóch wartości u8, bez niczego, co gwarantuje, że suma się zmieści.',
    'add-bonus-requires': 'Rozwiązanie „Poproś wywołującego” z tej samej lekcji.',
    'add-bonus-wider':
      'Czwarte rozwiązanie z lekcji „Trzy sposoby na odpowiedź”, opisane w lekcji słowami: dodaj dwie wartości u8 jako u16. Lekcja mówi, że to nie może wywołać przepełnienia.',
    'add-bonus-wrapping':
      'Rozwiązanie „Zmień znaczenie operacji” z tej samej lekcji. Lekcja mówi, że nie ma tu nic do udowodnienia, więc ten crate nie ma w ogóle pliku dowodów.',
    'add-ten':
      'Funkcja z lekcji „Co funkcja obiecuje: ensures”, sama w osobnym crate’ie, z domyślną taktyką jako całym plikiem dowodów.',
    'answer-program':
      'Program z lekcji „Paniki i pętle bez końca”: funkcja totalna z kontraktem oraz main, który wypisuje jej wynik. Musi zbudować się wraz z dowodem i wypisać 42.',
    'antt-functions':
      'Dwie funkcje z lekcji „AnTT od zera”, pod linią importującą liczby oraz dwa używane przez nie operatory.',
    'antt-sum':
      'To, co opisuje uwaga na końcu lekcji „Lematy przez indukcję”, przy użyciu samego AnTT: linie importów, specyfikacja sum z lekcji „Specyfikacje dla list” oraz lemat z własnego przewodnika AnTT. antt sprawdza ten plik bez --allow-holes, więc dziura spowodowałaby niepowodzenie.',
    average: 'Rozwiązanie z lekcji „Ćwiczenie: poprawna średnia”.',
    'average-plain-body':
      'To, co lekcja „Ćwiczenie: poprawna średnia” mówi o naturalnym ciele funkcji: (a + b) / 2 zostawia otwarty cel, że a + b nie powoduje przepełnienia. Plik został tu zapisany w całości, ponieważ lekcja pokazuje tylko działające ciało.',
    'bridge-big-counter':
      'Strona „Pięć języków, jeden most” mówi, że Rattle liczy dalej poprawnie z większym licznikiem, po udowodnieniu, że suma się zmieści. Tutaj licznik ma typ u64, a funkcja prosi wywołującego o fakt, że jeszcze jeden element się zmieści.',
    'bridge-full-counter':
      'Druga pomyłka ze strony „Pięć języków, jeden most”, dla której strona nie pokazuje kodu Rattle: licznik typu u8 dostaje jeden więcej i nic nie mówi, że jest mniejszy niż 255. Strona mówi, że Rattle odmawia.',
    'bridge-max':
      'Program Rattle ze strony „Pięć języków, jeden most”: przykład z przewodnika Rattle, w czterech częściach pokazanych na stronie (kod, obietnica, znaczenie, dowód), złożonych tak jak w przewodniku. Strona mówi, że program powstaje, gdy kod dotrzymuje obietnicy.',
    'bridge-max-swapped':
      'Trzecia pomyłka ze strony „Pięć języków, jeden most”: dwie odpowiedzi w max są zamienione miejscami, więc kod wybiera mniejszą liczbę i łamie obietnicę. Strona mówi, że Rattle odmawia. Dowód pozostawiono tu domyślnej taktyce, aby kompilator wskazał nazwę celu, który zostaje otwarty.',
    'bridge-missing-plank':
      'Pierwsza pomyłka ze strony „Pięć języków, jeden most”, dla której strona nie pokazuje kodu Rattle: funkcja odczytuje deskę za pomocą numeru przychodzącego z zewnątrz i nic nie mówi, że most ma tyle desek. Strona mówi, że Rattle tego nie zbuduje. Lekcja „Każdy plus to pytanie” mówi, że nazwa celu pochodzi od listy.',
    'bridge-plank-in-range':
      'Ta sama funkcja z faktem, o który prosi strona: numer mieści się w granicach mostu. Strona mówi, że Rattle musi to udowodnić, zanim wędrowiec wejdzie na istniejącą deskę. Klauzula pochodzi z lekcji „Czego funkcja potrzebuje: requires”.',
    'clear-both-clauses': 'To samo ćwiczenie z drugą klauzulą i ciałem, które rzeczywiście opróżnia listę.',
    'clear-both-clauses-lazy':
      'Kontrakt z obiema klauzulami oraz ciało, które zostawia listę pełną. Teraz budowanie musi zakończyć się błędem przy klauzuli `emptied`. Plik został tu zapisany w całości, ponieważ żadna lekcja nie pokazuje tej funkcji.',
    'clear-count-only':
      'Ćwiczenie „Znajdź lukę” z lekcji „Przed i po: now, old i new”: kontrakt, który tylko liczy elementy, oraz ciało zwracające długość i zostawiające listę pełną. Lekcja mówi, że taka funkcja przeszłaby weryfikację.',
    digits:
      'Funkcja z ćwiczenia „Dzielenie przez dwa” w postaci pokazanej w lekcji: jeszcze bez kontraktu, bez miary i bez niezmiennika. Rattle odrzuca ją w tej postaci z jednego powodu: nic nie gwarantuje, że count + 1 zmieści się w u32.',
    'digits-solved':
      'Pełne rozwiązanie ćwiczenia „Dzielenie przez dwa”: ta sama funkcja z #[total], miarą podaną w lekcji (samo n) oraz niezmiennikiem wyjaśniającym, dlaczego count się mieści: count + n jest co najwyżej równe start. Pliki zostały tu zapisane w całości, ponieważ lekcja pyta o miarę tylko słowami.',
    'find-lazy':
      'Pierwsza próba napisania kontraktu dla find w lekcji „Słabe kontrakty”, wraz z leniwym ciałem, które lekcja pod nim umieszcza. Lekcja mówi: „To przechodzi.” Wiersz nad funkcją nadaje znaczenie item_at, tak jak robi to oficjalny przykład Rattle.',
    'find-lazy-both-clauses':
      'Prawdziwy kontrakt funkcji find, z obiema klauzulami, nałożony na leniwe ciało z lekcji „Słabe kontrakty”. Lekcja mówi, że to druga klauzula powstrzymuje leniwe ciało, więc budowanie musi zakończyć się błędem przy klauzuli `miss`. Plik został tu zapisany w całości.',
    'hello-project':
      'Projekt z lekcji „Stwórz własny projekt”, co do joty: dwa wiersze pliku MODULE.bazel ze ścieżką tej maszyny zamiast /home/you/rattle/rattle, kopia pliku .bazelversion z Rattle, hello/BUILD.bazel oraz program z własnych testów Rattle. Polecenie z lekcji musi go zbudować i uruchomić, a program musi wypisać hello.',
    'is-small': 'Funkcja z tej samej lekcji, która porównuje za pomocą ltb.',
    'is-sorted':
      'Funkcja z lekcji „Każdy plus to pytanie”, pochodząca z repozytorium Rattle. Lekcja nalicza w niej trzy pytania i mówi, że wszystkie trzy wynikają z pętli. Tutaj stoi osobno w crate’ie, z domyślną taktyką i bez niezmiennika.',
    largest:
      'Funkcja z ćwiczenia „Największy element” w postaci pokazanej w lekcji: jeszcze bez kontraktu i bez niezmiennika.',
    'least-by-hand':
      'Ten sam crate `least`, z ręcznym dowodem z lekcji „Ćwiczenie: zweryfikuj min” jako całym plikiem dowodów.',
    'least-default-tactic':
      'Crate `least` z lekcji „Napisz pierwszy plik specyfikacji” oraz „Ćwiczenie: zweryfikuj min”: kod, specyfikacja i plik Bazela dokładnie tak, jak pokazują je lekcje, oraz jeden wiersz proszący o domyślną taktykę jako cały plik dowodów.',
    'least-swapped':
      'To, co lekcja „Ćwiczenie: zweryfikuj min” poleca wypróbować: crate `least` z zamienionymi miejscami dwiema gałęziami min, przez co zwraca większą liczbę. Budowanie musi zakończyć się błędem, z otwartym celem `returns`. Pliki zostały tu zapisane w całości, ponieważ ciało różni się od tego z lekcji.',
    'pattern-any-some':
      'Pułapka z lekcji „Wypowiadanie prawdziwych zdań” oraz „Mylące kontrakty”: zwykła nazwa we wzorcu. Obie funkcje zwracają Some(3), LIMIT wynosi 10, a lekcje mówią, że Rattle akceptuje to bez ostrzeżenia.',
    'pattern-equation':
      'Klauzula, którą lekcja „Wypowiadanie prawdziwych zdań” podaje zamiast niej, użyta dla funkcji rzeczywiście zwracającej tę stałą.',
    'pattern-equation-other':
      'Ta sama klauzula dla funkcji zwracającej Some(3). Budowanie musi zakończyć się błędem, co odróżnia równanie od wzorca. Plik został tu zapisany w całości.',
    'rattle-bank':
      'Własny program Rattle tests/first_programs/bank w postaci z repozytorium Rattle. Kurs pokazuje trzy fragmenty jego plików. Pierwszy krok buduje program wraz z dowodami. Drugi to własny test Rattle, który uruchamia program i porównuje jego kod wyjścia oraz wynik z tym, czego oczekuje repozytorium.',
    'rattle-cancel':
      'Własny program Rattle tests/programs/cancel w postaci z repozytorium Rattle. Kurs pokazuje jeden fragment jego plików. Pierwszy krok buduje program wraz z dowodami. Drugi to własny test Rattle, który uruchamia program i porównuje jego kod wyjścia oraz wynik z tym, czego oczekuje repozytorium.',
    'rattle-cards':
      'Własny crate Rattle tests/programs/impl_trait/cards w postaci z repozytorium Rattle. Kurs pokazuje jeden fragment jego plików. Budowanie sprawdza kontrakty crate’u, jego dowody oraz poprawność typów.',
    'rattle-cat':
      'Własny program Rattle tests/programs/cat w postaci z repozytorium Rattle. Kurs pokazuje jeden fragment jego plików. Pierwszy krok buduje program wraz z dowodami. Drugi to własny test Rattle, który uruchamia program i porównuje jego kod wyjścia oraz wynik z tym, czego oczekuje repozytorium.',
    'rattle-claims':
      'Własny crate Rattle compiler/proving/proof-terms/tests/examples/claims w postaci z repozytorium Rattle. Kurs pokazuje dwa fragmenty jego plików. Budowanie sprawdza kontrakty crate’u, jego dowody oraz poprawność typów.',
    'rattle-clauses':
      'Własny crate Rattle tests/programs/by_hand/clauses w postaci z repozytorium Rattle. Kurs pokazuje cztery fragmenty jego plików. Budowanie sprawdza kontrakty crate’u, jego dowody oraz poprawność typów.',
    'rattle-counter':
      'Własny program Rattle tests/programs/counter w postaci z repozytorium Rattle. Kurs pokazuje dwa fragmenty jego plików. Pierwszy krok buduje program wraz z dowodami. Drugi to własny test Rattle, który uruchamia program i porównuje jego kod wyjścia oraz wynik z tym, czego oczekuje repozytorium.',
    'rattle-counters':
      'Własny crate Rattle compiler/proving/proof-terms/tests/examples/scalars/counters w postaci z repozytorium Rattle. Kurs pokazuje jeden fragment jego plików. Budowanie sprawdza kontrakty crate’u, jego dowody oraz poprawność typów.',
    'rattle-elements':
      'Własny crate Rattle compiler/proving/proof-terms/tests/examples/elements w postaci z repozytorium Rattle. Kurs pokazuje dwa fragmenty jego plików. Budowanie sprawdza kontrakty crate’u, jego dowody oraz poprawność typów.',
    'rattle-errors-bodies':
      'Własny test błędów Rattle dla pliku tests/errors/bodies.rt w postaci z repozytorium Rattle. Test przechodzi tylko wtedy, gdy kompilator odrzuci ten plik i wypisze dokładnie treść tests/errors/bodies.stderr. Kurs pokazuje trzy fragmenty tego tekstu.',
    'rattle-errors-rs-contracts':
      'Własny test błędów Rattle dla pliku tests/errors/dialect/rs_contracts.rs w postaci z repozytorium Rattle. Test przechodzi tylko wtedy, gdy kompilator odrzuci ten plik i wypisze dokładnie treść tests/errors/dialect/rs_contracts.stderr. Kurs pokazuje jeden fragment tego tekstu.',
    'rattle-hello':
      'Własny program Rattle tests/programs/hello w postaci z repozytorium Rattle. Kurs pokazuje jeden fragment jego plików. Pierwszy krok buduje program wraz z dowodami. Drugi to własny test Rattle, który uruchamia program i porównuje jego kod wyjścia oraz wynik z tym, czego oczekuje repozytorium.',
    'rattle-invariants':
      'Własny crate Rattle compiler/proving/proof-terms/tests/examples/invariants w postaci z repozytorium Rattle. Kurs pokazuje jeden fragment jego plików. Budowanie sprawdza kontrakty crate’u, jego dowody oraz poprawność typów.',
    'rattle-linear':
      'Własny program Rattle tests/programs/linear w postaci z repozytorium Rattle. Kurs pokazuje trzy fragmenty jego plików. Pierwszy krok buduje program wraz z dowodami. Drugi to własny test Rattle, który uruchamia program i porównuje jego kod wyjścia oraz wynik z tym, czego oczekuje repozytorium.',
    'rattle-operations':
      'Własny program Rattle tests/programs/operations w postaci z repozytorium Rattle. Kurs pokazuje jeden fragment jego plików. Pierwszy krok buduje program wraz z dowodami. Drugi to własny test Rattle, który uruchamia program i porównuje jego kod wyjścia oraz wynik z tym, czego oczekuje repozytorium.',
    'rattle-separate-a':
      'Własny crate Rattle tests/programs/separate/a w postaci z repozytorium Rattle. Kurs pokazuje cztery fragmenty jego plików. Budowanie sprawdza kontrakty crate’u, jego dowody oraz poprawność typów.',
    'rattle-slots':
      'Własny crate Rattle tests/programs/by_hand/slots w postaci z repozytorium Rattle. Kurs pokazuje jeden fragment jego plików. Budowanie sprawdza kontrakty crate’u, jego dowody oraz poprawność typów.',
    'rattle-stack':
      'Własny crate Rattle tests/runner/stack w postaci z repozytorium Rattle. Kurs pokazuje jeden fragment jego plików. Budowanie sprawdza kontrakty crate’u, jego dowody oraz poprawność typów.',
    'rattle-word-frequency':
      'Własny program Rattle tests/first_programs/word_frequency w postaci z repozytorium Rattle. Kurs pokazuje jeden fragment jego plików. Pierwszy krok buduje program wraz z dowodami. Drugi to własny test Rattle, który uruchamia program i porównuje jego kod wyjścia oraz wynik z tym, czego oczekuje repozytorium.',
    'rust-borrowing':
      'Program pożyczający łańcuch znaków za pomocą & i &mut. Jego wynik musi zgadzać się z panelem poniżej.',
    'rust-grade':
      'Pierwszy program z lekcji o Ruście, skompilowany przez rustc. Jego wynik musi co do znaku zgadzać się z panelem poniżej.',
    'rust-moved-value':
      'Program używający łańcucha znaków po oddaniu jego własności. rustc musi go odrzucić z tego powodu: błąd E0382, pożyczenie przeniesionej wartości `name`.',
    'rust-shapes':
      'Program ze strukturą, typem wyliczeniowym i Option z lekcji o Ruście. Jego wynik musi zgadzać się z panelem poniżej.',
    'rust-total':
      'Program startowy z ćwiczenia, sumujący trzy kwoty. Lekcja nie pokazuje dla niego wyniku, więc ten przypadek sprawdza tylko to, co ma wypisać: 250 + 1 000 + 5.',
    'rust-total-checked':
      'Rozwiązanie ćwiczenia z użyciem checked_add, sprawdzone osobno od ćwiczenia. Jego wynik musi zgadzać się z panelem poniżej: suma, która się mieści, oraz None dla takiej, która się nie mieści.',
    'share-two-goals':
      'Funkcja z ćwiczenia „Policz cele”. Lekcja mówi, że otwarte pozostają dwa cele: dzielenie wymaga, aby people było różne od 0, a suma musi zmieścić się w u32.',
    'share-with-nobody':
      'Kontrakt z ćwiczenia „Znajdź problem” dla ciała zwracającego 0, gdy nie ma z kim się podzielić. Lekcja mówi, że kontrakt prosi dokładnie o to.',
    sift: 'Cały crate z pliku skills/rattle/SKILL.md w Rattle, na którym opiera się projekt końcowy kursu. Plik dowodów to ten pokazany w lekcji, wraz z blokiem importów, który według SKILL.md należy wkleić w miejsce komentarza.',
    'sift-below-append':
      'Ten sam crate z lematem z lekcji „Lematy przez indukcję” umieszczonym nad domyślną taktyką oraz wierszem z lekcji dodającym go do zestawu reguł.',
    'sift-count-small':
      'Ten sam crate z trzecią funkcją z ćwiczenia „Rozbuduj crate” oraz niezmiennikiem jej pętli opisanym w lekcji: dotychczasowa liczba plus długość below z tego, co zostało, daje ostateczną odpowiedź, a liczba plus liczba pozostałych elementów jest co najwyżej równa długości listy.',
    'sift-keeps-equal':
      'Pierwsza zmiana z sekcji „A teraz go zepsuj” w lekcji „Dowody i ich psucie”: x < limit zmienia się na x <= limit. Lekcja mówi, że small ma wtedy otwarty cel.',
    'sift-one-goal-left':
      'Crate z projektu końcowego bez odpowiedzi dla klauzuli `miss`. Lekcja „Dowody i ich psucie” mówi, że domyślna taktyka radzi sobie ze wszystkim oprócz tego jednego celu.',
    'sift-skips-positions':
      'Druga zmiana z sekcji „A teraz go zepsuj”: i += 1 zmienia się na i += 2. Lekcja mówi, że find ma wtedy otwarty cel — ten dotyczący niezmiennika.',
    'sift-without-miss':
      'Trzecia zmiana z sekcji „A teraz go zepsuj”: find traci klauzulę `miss` i od razu zwraca None, a z dowodów znika wszystko, co dotyczy find. Lekcja mówi, że kompilacja przechodzi.',
    'take-first':
      'Kontrakt z ćwiczenia „Zdejmij z początku” dla ciała usuwającego pierwszy element za pomocą Vec::remove.',
    'three-propositions':
      'Trzy odpowiedzi z ćwiczenia „Przetłumacz na AnTT”, każda jako klauzula requires funkcji mającej wszystkie nazwane elementy. Pokazuje to, że Rattle odczytuje każde z nich jako zdanie logiczne.',
    'withdraw-below-zero':
      'Kontrakt odejmowania z lekcji „Wartości Rattle w kontrakcie” wraz z ciałem zwracającym 0, gdy kwota jest większa niż saldo. Lekcja mówi, że kontrakt obiecuje wtedy 0.',
  },
};
