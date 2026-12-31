import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Kompilator Rattle',
  open: 'Zbuduj go samodzielnie',
  language: 'Język',
  home: 'Wróć do Rattlify',
  theme: 'Przełącz tryb jasny lub ciemny',
  description:
    'Zobacz, jak Rattlify zbudowało kompilator Rattle firmy Anthropic ze źródeł, powtórz kompilację na Linuksie i stwórz własny mały kompilator.',
  intro: 'Kompilator jest napisany w Rattle. Kto więc skompilował go jako pierwszy?',
  subtitle:
    'Zbudowaliśmy kompilator Anthropic ze źródeł, aby sprawdzić kurs. Prześledź proces budowania od pierwszych narzędzi aż po dwa identyczne pliki wykonywalne.',
  download: 'Pobierz naszą kompilację dla Linuksa',
  build: 'Zbuduj ze źródeł',
  try: 'Stwórz mały kompilator',
  trail: 'Jak buduje sam siebie',
  stage: 'Etap',
  stages: [
    [
      'Zacznij od Rusta',
      'Cargo buduje AnTT — asystenta dowodzenia, który potrafi też uruchamiać programy. Dzięki temu możemy wystartować bez pliku wykonywalnego Rattle.',
    ],
    [
      'Pierwszy kompilator',
      'AnTT uruchamia niewielki kompilator napisany w AnTT. Tłumaczy on kod źródłowy samego kompilatora Rattle na wolny plik wykonywalny bez weryfikatora dowodów.',
    ],
    [
      'Pełny kompilator',
      'Pierwszy plik wykonywalny ponownie kompiluje ten sam kod źródłowy. Tym razem wynik zawiera już weryfikator dowodów. Rattle buduje teraz samo siebie.',
    ],
    [
      'Nabierz prędkości',
      'Pełny kompilator tworzy szybszą wersję rozwojową. Poradzi ona sobie z kosztownymi optymalizacjami w kolejnym kroku.',
    ],
    [
      'Włącz optymalizację',
      'Kompilator rozwojowy buduje ten sam kod źródłowy z optymalizacjami O3. Zachowaj te bajty do końcowego porównania.',
    ],
    [
      'Porównaj każdy bajt',
      'Zoptymalizowany kompilator powtarza to budowanie. W naszym uruchomieniu etapy 4 i 5 wytworzyły dokładnie te same bajty.',
    ],
  ],
  record: 'Nasz zapis kompilacji',
  jobs: 'Nasz czterowątkowy runner GitHub nie zdołał ukończyć kompilacji w jednym zadaniu. Ograniczyliśmy pracę równoległą i zapisaliśmy ukończone kroki w trzech zadaniach. Kompilacja trwała około 6 godzin i 25 minut.',
  caution:
    'Obie kopie pochodzą z jednego uruchomienia. Inna maszyna może wytworzyć inne bajty. Samo to sprawdzenie nie dowodzi, że kompilator jest poprawny.',
  sources: ['Log kompilacji', 'Uwagi do przepływu pracy', 'Etapy bootstrapu', 'Założenia zaufania'],
  system: 'Czego będziesz potrzebować',
  needs:
    'Użyj systemu x86-64 Linux z AVX2. Na budowanie ze źródeł zaplanuj 32 GiB RAM oraz 4–6 godzin na 12 rdzeniach. Zadbaj o dostęp do sieci oraz miejsce na zestaw narzędzi i pliki kompilacji.',
  tools:
    'Zainstaluj Git, GCC, rustup, Bash 4.4 lub nowszy oraz GNU coreutils 8.31 lub nowsze. Do przykładu zainstaluj Bazelisk jako bazel. Repozytorium przypina konkretną wersję Bazela.',
  warning:
    'Rattle to eksperymentalna wersja badawcza. Pracuj w piaskownicy z zaufanymi przykładami. Trzymaj je z dala od produkcji i niezaufanego kodu.',
  upstream: 'Oryginalne instrukcje budowania',
  install: 'Pobierz Bazelisk',
  commands: [
    [
      'Pobierz dokładny kod źródłowy',
      'Zacznij w świeżym katalogu. Sklonuj całe repozytorium, aby sąsiednie foldery antt i x86-model pozostały na swoim miejscu. Wykonaj wszystkie trzy bloki w tej samej sesji Basha.',
    ],
    [
      'Uruchom bootstrap',
      'Podpowłoka instaluje cel kompilacji dla zestawu narzędzi Rust używanego przez AnTT. Kompilacja potrafi milczeć przez godzinę. Poczekaj, aż zakończy się powodzeniem. Twój kompilator znajdzie się w build/rattle.',
    ],
    [
      'Udowodnij program i go uruchom',
      'Pozostań w podfolderze rattle. Przy pierwszym uruchomieniu Bazel sprawdza logikę i bibliotekę standardową. Program cat powinien wypisać ci z powrotem hello.',
    ],
  ],
  copy: 'Kopiuj polecenia',
  copied: 'Skopiowano',
  manual: 'Polecenia zaznaczone. Użyj akcji Kopiuj na swoim urządzeniu.',
  tiny: 'Stwórz mały kompilator',
  demo: 'Wypróbuj język mający wyłącznie pojedyncze cyfry, dodawanie i mnożenie. Ten model edukacyjny działa tutaj, w twojej przeglądarce. Prawdziwy kompilator Rattle działa na Linuksie.',
  expression: 'Wyrażenie',
  run: 'Kompiluj',
  compare: 'Spróbuj innego',
  invalid: 'Wpisuj na przemian cyfrę i operator. Używaj + lub *, łącznie do 12 cyfr.',
  explain: [
    ['Przeczytaj źródło', 'Podziel je na cyfry i operatory. Zignoruj spacje.'],
    ['Pogrupuj składniki', 'Mnożenie wykonuj przed dodawaniem. Nawiasy pokazują, które operacje należą do siebie.'],
    ['Wygeneruj instrukcje', 'Zapisz każdą parę danych wejściowych przed jej operatorem. PUSH odkłada liczbę na stos.'],
    [
      'Wykonaj instrukcje',
      'ADD lub MUL pobiera dwie ostatnie liczby i odkłada z powrotem ich sumę lub iloczyn. Ostatnia liczba to wynik.',
    ],
  ],
  result: 'Wynik',
  extend:
    'Spróbuj zmienić kolejność operatorów. Która instrukcja się przesuwa? Aby zbudować własną wersję, zacznij od zapisania liczb i operatorów na osobnych karteczkach, a potem ułóż je w kolejności wykonywania.',
  next: 'Zobacz prawdziwy kompilator wyrażeń w Rattle',
  evidence: 'Sprawdź dowody',
  browse: (n) =>
    `Przeglądaj ${plural('pl', n, {
      one: '1 zapisany przypadek',
      few: `${n} zapisane przypadki`,
      many: `${n} zapisanych przypadków`,
      other: `${n} zapisanego przypadku`,
    })} z kursu, w tym przykłady, które narzędzia powinny odrzucić. Otwórz przypadek, aby zobaczyć dane wejściowe, oczekiwany wynik oraz to, co wydarzyło się naprawdę.`,
  explore: 'Otwórz Eksplorator dowodów',
  report: 'Przeczytaj raport',
};
