// All words of the page "Five languages, one bridge", in Polish.
import { plural } from '../../shared/plural.mjs';

export default {
  // in the browser's tab and in search results
  title: 'Pięć języków, jeden most',
  description: 'Wyślij pięć języków programowania na most z brakującą deską i zobacz, co zrobi każdy z nich.',
  // read aloud: the name of the menu with the other languages of this site
  language: 'Język',
  // read aloud: five buttons, one for each programming language
  chooseLanguage: 'Wybierz język',

  // The bridge with the missing plank, at the top of the page
  bridge: {
    title: 'Pięć języków programowania wchodzi na most',
    intro:
      'Most to lista pięciu rzeczy, po jednej na każdej desce. Wybierz deskę albo przesuń po nich i obserwuj. Deski 6 nie ma.',
    // stands under the title on phones, in place of the text above. Keep it short: at most 70 letters
    shortIntro: 'Most to lista pięciu rzeczy. Deski 6 po prostu nie ma.',
    rattle:
      'Nowy gracz to Rattle. Tam musisz udowodnić, że kod robi to, co obiecuje — inaczej nigdy nie stanie się programem.',
    // stands in front of the six planks, which are buttons with the numbers 1 to 6
    sendEveryone: 'Wyślij wszystkich na deskę',
    hint: 'Przesuń po deskach albo przeciągnij palcem po obrazku.',
    realLife:
      'To dzieje się naprawdę. W 2014 roku błąd <a href="heartbleed">Heartbleed</a> zrobił dokładnie to, co tutaj C: odczytał dane za końcem listy. Pozwoliło to atakującym wykradać hasła i tajne klucze z serwerów bez pozostawienia śladu.',

    // read aloud for the planks 1 to 5, and for the sixth
    plank: (n) => `Deska ${n}`,
    missingPlank: 'Deska 6, brakująca',

    // The walkers go to a plank that is there, 1 to 5. Rattle has to prove it first
    found: (n) => `Deska ${n} jest na miejscu. Zero kłopotu.`,
    foundWithProof: (n) =>
      `Udowodniono, że deska ${n} istnieje, a potem przejście. Ta sama odpowiedź, późniejszy start.`,

    // The walkers go to plank 6. Each text has room for about 130 letters
    missing: {
      ts: 'Maszeruje dalej w pustkę. Zero błędu. Mówi tylko „nic tu nie ma”, a kolejny krok po cichu psuje wynik.',
      py: 'Spada, ale łapie go siatka. Dowiadujesz się, gdy program już działa.',
      rs: 'Wciska hamulec i staje. Dowiadujesz się, gdy program już działa.',
      c: 'Wchodzi jak lunatyk do sąsiedniego domu i bierze, co znajdzie. Zero błędu.',
      ra: '„Czy istnieje deska 6? Udowodnij” — mówi brama. Nikt nie potrafi, więc program nigdy nie powstaje.',
    },
    // what Rattle answers in large letters, where the others show undefined, IndexError, panicked and 1234
    wontBuild: 'Nie zbuduje się',

    // on a small wooden board over Rattle's gate, closed and open. The shorter the better: up to 9 letters fit in full size
    prove: 'Udowodnij',
    proved: 'Udowodniono',

    // read aloud: one walker with its result, such as 30 or IndexError, and the sentence about it from above
    spoken: (name, result, sentence) => `${name}: ${result}. ${sentence}`,
    // read aloud: all five at once. value is what stands on plank n
    allFound: (n, value) => `Deska ${n}: wszystkie pięć wracają z wartością ${value}.`,
    allMissing: 'Deska 6: TypeScript, undefined; Python, IndexError; Rust, panicked; C, 1234; Rattle, Nie zbuduje się.',

    soundOn: 'Włącz dźwięk',
    soundOff: 'Wyłącz dźwięk',
  },

  // Five counters with little wheels of numbers. They are full, and one more walker comes
  counter: {
    title: 'Licznik bramek stracił miejsce na liczby',
    small:
      'Mały licznik zatrzymuje się na 255. C, Rust i Rattle używają tu właśnie takiego, i jest już pełny. Python i TypeScript domyślnie liczą znacznie wyżej. Teraz podchodzi kolejna osoba.',
    big: 'Teraz każdy dostaje duży licznik ustawiony na 9 007 199 254 740 992. Od tej liczby zwykłe liczby w TypeScript nie potrafią już dodać jeden.',

    // buttons, two next to each other also on a narrow phone: at most 20 letters
    add: 'Wpuść kolejnego',
    again: 'Pokaż jeszcze raz',
    tryBig: 'Sprawdź dużą liczbę',
    trySmall: 'Wróć do 255',

    waiting: 'Czeka przy bramce.',
    // a sticker on Rattle's counter, at most 12 letters
    prove: 'Udowodnij',
    // in front of Rust's two counters: its test version and its finished version. At most 9 letters
    testVersion: 'Testowa',
    finishedVersion: 'Gotowa',

    // What each language does. The result stands behind its name: "Python: liczy dalej"
    withSmall: {
      ts: { result: 'liczy dalej', why: 'Jego zwykłe liczby sięgają daleko ponad 255.' },
      py: { result: 'liczy dalej', why: 'Jego liczbom całkowitym nigdy nie kończy się miejsce.' },
      rs: { result: 'to zależy', why: 'Wersja testowa zatrzymuje się z błędem. Wersja gotowa wraca do zera.' },
      c: { result: 'wraca do zera', why: 'Licznik się przekręca i nikt o tym nie wie.' },
      ra: { result: 'nie zbuduje się', why: 'Nie ma miejsca na jeszcze jednego, więc program nigdy nie powstaje.' },
    },
    withBig: {
      ts: { result: 'ani drgnął', why: 'Ta liczba i następna wyglądają dla niego tak samo. Zero błędu.' },
      py: { result: 'poprawnie', why: 'Jego liczby rosną tak bardzo, jak trzeba.' },
      rs: { result: 'poprawnie', why: 'Z większym licznikiem.' },
      c: { result: 'poprawnie', why: 'Z większym licznikiem.' },
      ra: { result: 'poprawnie', why: 'Z większym licznikiem, po udowodnieniu, że suma się zmieści.' },
    },
    named: (name, result) => `${name}: ${result}`,
    // read aloud, five of these in a row
    spoken: (name, result) => `${name}: ${result}.`,
  },

  // Two cacti with the numbers 3 and 7. The crown belongs to the bigger one, but the code has a mistake
  judge: {
    title: 'Nic się nie zawiesza, a odpowiedź jest błędna',
    wrong:
      'Zadanie polega na ukoronowaniu większej liczby. Tutaj x to 3, a y to 7, ale kod mówi: jeśli x jest mniejsze niż y, odpowiedz x. Ups. Ktoś zamienił obie odpowiedzi miejscami. Przeciągnij koronę na drugiego kaktusa, aby to naprawić.',
    right:
      'Zadanie polega na ukoronowaniu większej liczby. Tutaj x to 3, a y to 7, i teraz kod mówi: jeśli x jest mniejsze niż y, odpowiedz y. Korona spoczywa na 7. Przeciągnij ją z powrotem, aby znów zobaczyć błąd.',
    // two buttons
    withMistake: 'Z błędem',
    corrected: 'Poprawiony',
    // read aloud: what the drawing shows
    drawing: 'Dwa kaktusy — mały z napisem 3 i wysoki z napisem 7 — oraz złota korona.',

    // The five languages are the judges. Each holds up a sign with 3 or 7, and Rattle one with Nie. Very short: 2 or 3 letters
    no: 'Nie',
    // read aloud: what is on the sign of a judge
    sign: (name, answer) => `${name} podnosi tabliczkę: ${answer}`,
    wrongVerdict:
      'Czterech sędziów koronuje mniejszego. Program zadziałał, nic się nie zawiesiło i nikt nie dostał ostrzeżenia. Tylko Rattle odmawia. Ktoś zapisał obietnicę: „wynikiem jest większa liczba”, a kod ją łamie.',
    rightVerdict:
      'Zamień obie odpowiedzi z powrotem, a wszyscy pięciu wskażą 7. Rattle ponownie sprawdza kod względem obietnicy i tym razem program powstaje.',
  },

  // A sky of 65,536 stars, and one of them is the bug.
  stars: {
    title: 'Jedna z tych 65 536 gwiazd to błąd',
    intro:
      'Każda gwiazda to jedna para liczb, jaką można podać temu małemu fragmentowi kodu — od 0 i 0 aż po 255 i 255. Tym razem działa poprawnie dla każdej pary oprócz jednej. Test sprawdza jedną gwiazdę. Przetrzyj niebo, aby przetestować dotknięte gwiazdy, i spróbuj ją znaleźć.',
    // four buttons. Three of them stand next to each other, also on phones: at most 16 letters
    oneTest: 'Zrób 1 test',
    hundredTests: 'Zrób 100 testów',
    prove: 'Udowodnij',
    again: 'Ukryj nowy błąd',
    // read aloud: what the drawing shows
    drawing: 'Nocne niebo z 65 536 gwiazdami. Każda gwiazda oznacza jedną możliwą parę wejść.',

    noTests: 'Nie uruchomiono jeszcze żadnych testów.',
    newBug: 'Nowy błąd się ukrywa. Nie uruchomiono jeszcze żadnych testów.',
    // how much of the sky is checked: 0,0015%, 0,15% or 12,5%. digits is how many stand behind the point
    share: (part, digits) =>
      part.toLocaleString('pl', { style: 'percent', minimumFractionDigits: digits, maximumFractionDigits: digits }),
    // one star was tested. It stands for the numbers x and y, and answer is the bigger one
    oneTested: (x, y, answer, tests, share) =>
      `Większa z ${x} i ${y}? Odpowiedź: ${answer}. Poprawnie. Sprawdzono ${tests.toLocaleString('pl')} z 65 536, czyli ${share}.`,
    hundredTested: (tests, share) =>
      `100 losowych testów, wszystkie poprawne. Sprawdzono ${tests.toLocaleString('pl')} z 65 536, czyli ${share}. Błąd wciąż tam jest.`,
    // while somebody rubs the sky, always more than one
    rubbed: (tests, share) =>
      plural('pl', tests, {
        one: `1 test, poprawny. To ${share} nieba. Błąd wciąż tam jest.`,
        few: `${tests.toLocaleString('pl')} testy, wszystkie poprawne. To ${share} nieba. Błąd wciąż tam jest.`,
        many: `${tests.toLocaleString('pl')} testów, wszystkie poprawne. To ${share} nieba. Błąd wciąż tam jest.`,
        other: `${tests.toLocaleString('pl')} testu, wszystkie poprawne. To ${share} nieba. Błąd wciąż tam jest.`,
      }),
    found: (tests) =>
      plural('pl', tests, {
        one: 'Udało się trafić szczęśliwie po 1 teście!',
        few: `Udało się trafić szczęśliwie po ${tests.toLocaleString('pl')} testach!`,
        many: `Udało się trafić szczęśliwie po ${tests.toLocaleString('pl')} testach!`,
        other: `Udało się trafić szczęśliwie po ${tests.toLocaleString('pl')} teście!`,
      }),
    // comes behind the sentence above when it went quickly
    unlikely: 'Szanse były zdecydowanie przeciwko tobie.',
    // on a small sign next to the bug, in two lines. wrong is the smaller number
    bug: (x, y, wrong) => `Większa z ${x} i ${y}?<br>Odpowiedź: ${wrong}. Błąd!`,
    proving: 'Dowodzenie: wszystkie gwiazdy naraz.',
    proofFails:
      'Dowód kończy się niepowodzeniem, więc program nigdy nie powstaje. Komputer mógłby też sprawdzić wszystkie 65 536 gwiazd w mgnieniu oka, ale większe liczby tworzą ich o wiele za dużo. Dowód obejmuje wszystkie. Trudna część: ktoś musiał napisać obietnicę i dowód.',
  },

  // A table: three mistakes, and when each language tells you about them
  when: {
    title: 'Kiedy się o tym dowiadujesz?',
    intro:
      'Te same trzy pomyłki, ułożone według chwili, gdy ktoś ci o nich mówi. Błędna liczba pojawia się dopiero podczas działania programu — tak jak twój wybór deski.',
    // the four columns
    mistake: 'Pomyłka',
    before: 'Zanim ruszy',
    during: 'Podczas działania',
    never: 'Nikt ci nie mówi',
    // the same three, read aloud in front of each box
    spokenBefore: 'Zanim ruszy:',
    spokenDuring: 'Podczas działania:',
    spokenNever: 'Nikt ci nie mówi:',
    // the three rows
    plank: { title: 'Brakująca deska', text: 'Prośba o element 6 z listy pięciu elementów.' },
    counter: {
      title: 'Pełny licznik',
      text: 'Dodanie 1 do 255. Python i TypeScript po prostu liczą dalej do 256, więc tam nie jest to żaden błąd.',
    },
    crown: {
      title: 'Zła korona',
      text: 'Kod, który działa bez zarzutu i wybiera mniejszą liczbę. Rattle wyłapuje to tylko dlatego, że ktoś zapisał obietnicę. W innych językach mógłby to złapać test, ale tutaj nikt go nie napisał.',
    },
    // in small letters under the name Rust
    testVersion: 'wersja testowa',
    finishedVersion: 'wersja gotowa',
    // stands alone in a box where no language belongs
    noOne: 'Nikt',
    others:
      'Wybraliśmy trzy pomyłki, które zwykle prześlizgują się niezauważone. TypeScript i Rust wyłapują wiele innych przed uruchomieniem programu, na przykład pomieszanie tekstu z liczbami. A jeśli wpiszesz błędną liczbę wprost w kodzie, Rust też odmówi jego zbudowania.',
    honest:
      'Wszystkie pięć języków uruchomiliśmy samodzielnie. W przypadku Rattle zbudowaliśmy jego kompilator z kodu źródłowego Anthropic i podaliśmy mu te trzy błędy. Odrzucił każdy z nich. Rattle jest dziełem Anthropic.',
  },

  // What Rattle costs, and the same small program in five languages
  price: {
    title: 'Dlaczego więc nie wszyscy używają Rattle?',
    intro:
      'Bo dowodzenie wymaga pracy, a Rattle to eksperyment. Jego twórcy mówią, że ma znane luki, że go nie utrzymują i że nikt nie powinien używać go w prawdziwych produktach. Poniżej jest kod wybierający większą liczbę. Wersja w Rattle to przykład z jego własnego przewodnika, podzielony tutaj na cztery części.',
    // three large numbers with a text next to each. hours is the first number, the others are 1 and 0
    hours: '4–6 godz.',
    hoursText:
      'na zbudowanie Rattle ze źródeł. Możesz pominąć ten krok dzięki <a href="compiler">gotowemu pakietowi Rattlify dla x86-64 Linux</a>.',
    computersText:
      'rodzaj komputera, na którym działają jego programy: 64-bitowy PC z Linuksem. Bez Windowsa, bez Maca, bez telefonów. Pozostałe działają niemal wszędzie.',
    packagesText:
      'publicznych zbiorów gotowych części, które programiści nazywają pakietami. Pozostałe cztery języki mają ich ogromne biblioteki.',
    // over each piece of code, n is how many lines it has
    lines: (name, n) =>
      plural('pl', n, {
        one: `${name}, 1 linia`,
        few: `${name}, ${n} linie`,
        many: `${name}, ${n} linii`,
        other: `${name}, ${n} linii`,
      }),
    // next to the four parts of the code in Rattle. "larger" is a name in this code, so it stays in English
    parts: {
      code: 'Kod',
      promise: 'Obietnica, którą składa',
      meaning: 'Co znaczy „larger”',
      proof: 'Dowód, że jej dotrzymuje',
    },
  },

  // Five cards at the end: what each language is good for
  pick: {
    title: 'Kogo wysłać na drugą stronę?',
    intro:
      'Rattle jako jedyny tutaj zatrzymuje wszystkie trzy błędy, zanim program powstanie. Cena: ktoś musi napisać obietnicę i dowód, a Rattle wciąż jest tylko eksperymentem.',
    cards: {
      ts: 'Strony i aplikacje webowe. Zamienia się w JavaScript, który uruchamia każda przeglądarka, i wyłapuje pomyłki podczas pisania.',
      py: 'Skrypty, dane i AI. Najszybsza droga od pomysłu do czegoś, co działa.',
      rs: 'Szybkie oprogramowanie, które musi pozostać bezpieczne i z którego prawdziwi ludzie będą korzystać już dziś.',
      c: 'Malutkie urządzenia, systemy operacyjne oraz ogromna ilość kodu już w nim napisanego.',
      ra: 'Nauka i eksperymenty. Jeśli AI pisze kod, dowód potrafi go sprawdzić. Nie używaj go do prawdziwych produktów.',
    },
  },

  footer: {
    start: 'Przejdź na stronę główną',
    title: 'Jak to zostało sprawdzone',
    notes: [
      'Wszystkie błędy uruchomiliśmy naprawdę 18 grudnia 2026 r., używając Python 3.12, Node 24 (dla TypeScript), Rust 1.100 i clang 19 (dla C). Zła liczba przychodziła z zewnątrz już w trakcie działania każdego programu. Wyniki na tej stronie to dokładnie to, co wyszło. W C odczyt za końcem może zrobić cokolwiek: tutaj zwrócił liczbę zapisaną obok, a innego dnia mógłby zawiesić program.',
      'Rattle uruchomiliśmy naprawdę 29 grudnia 2026 r. za pomocą kompilatora zbudowanego z kodu źródłowego Anthropic. Każdy z trzech błędów zapisaliśmy jako mały program w Rattle. Kompilator odrzucił wszystkie trzy i zbudował każdy po naprawieniu błędu. <a href="checked">Raport</a> zawiera dosłowne komunikaty kompilatora. Reszta informacji o Rattle na tej stronie pochodzi z <a href="guide">jego przewodnika</a>, <a href="reference">dokumentacji referencyjnej</a> oraz <a href="trust">listy tego, czemu wciąż trzeba ufać</a>.',
      'Wszystko tutaj korzysta z domyślnych ustawień każdego języka. Istnieją surowsze opcje. TypeScript potrafi ostrzegać o brakujących elementach list jeszcze przed uruchomieniem programu, a plik konfiguracyjny generowany dla nowych projektów już to włącza. Narzędzia budujące C mają tryby sprawdzania. Wersja testowa Rusta (debug) zatrzymuje się przy pełnym liczniku, a wersji gotowej (release) można kazać robić to samo.',
      'Rattle ma też luźniejszy tryb przypominający Rusta. Tam brakujący element listy albo pełny licznik zatrzymuje program dopiero podczas działania.',
      'Dla Rusta istnieją osobne narzędzia do dowodzenia (Verus, Kani), podobnie jak dla C (Frama-C).',
      'Dowód obejmuje tylko to, co ktoś zapisał. Jeśli obietnica jest błędna, udowodniony program też jest błędny.',
      'Ta strona jest nieoficjalna. Anthropic, firma tworząca Rattle, jej nie stworzyło ani nie sprawdzało.',
    ],
  },
};
