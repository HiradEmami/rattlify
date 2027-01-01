// The page with the posters, desk mats, mouse pads and sheets, and the few words that stand on the prints themselves.
// A size such as 42 × 59,4 cm stays on one line by itself. Write it with spaces around the ×.
export default {
  title: 'Rattle na ścianę i na biurko', // at the top of the page and in the browser's tab
  // for search engines: one or two sentences, up to about 155 letters
  description:
    'Ściągawka z Rattle jako plakat, mata na biurko, podkładka pod mysz i kartka papieru. Wybierz styl, pobierz i wydrukuj.',
  language: 'Język', // read aloud before the list of languages

  top: {
    home: 'Strona główna', // the round button with the house, read aloud
    intro:
      'Zdejmij ściągawkę z ekranu. Pobierz plik PDF do drukarki lub punktu ksero albo obraz PNG do sklepu internetowego.',
    how: 'Jak to wydrukować', // a link to the part "how" below
    prints: 'Wydruki', // read aloud before the four small prints that hang on a line
    // The labels under them. Short words, none with more than about nine letters.
    labels: {
      poster: 'Plakat',
      'desk-mat': 'Mata\u00a0na biurko',
      'mouse-pad': 'Podkładka pod\u00a0mysz',
      sheet: 'Kartka papieru',
    },
  },

  // The name of each style, above its buttons
  styles: { bright: 'Jasny', dark: 'Ciemny', plain: 'Prosty' },

  // Read aloud for a button: "PDF, jasny plakat, 0,4 MB". format stays at the beginning.
  button: (format, print, size) => `${format}, ${print}, ${size}`,

  // title: above the part. names: for the buttons, read aloud. pictures: say what is in them, for people who can't see.
  poster: {
    title: 'Plakat',
    about:
      'Dziesięć z piętnastu tabel — te, których potrzebujesz na co dzień. Powieś go obok ekranu. Ma format A2, czyli 42 × 59,4 cm (16,5 × 23,4 cala). Możesz go też wydrukować większy, jako A1, i nadal pozostanie ostry. Na A3 litery robią się małe. Wersja prosta zużywa dużo mniej tuszu.',
    names: { bright: 'jasny plakat', dark: 'ciemny plakat', plain: 'prosty plakat' },
    pictures: {
      bright: 'Plakat ze złotym niebem i tabelami na warstwach brązowych skał poniżej.',
      dark: 'Plakat w wersji nocnej, z księżycem i gwiazdami.',
      plain: 'Plakat czarny na białym tle. Kolory mają tylko postać i kod.',
    },
  },
  'desk-mat': {
    title: 'Mata na biurko',
    about:
      'Cała ściągawka pod twoją klawiaturą, 90 × 40 cm (35,4 × 15,7 cala). Tekst jest u góry. Postaw klawiaturę bliżej przedniej krawędzi, a przeczytasz niemal wszystko.',
    names: { bright: 'jasna mata na biurko', dark: 'ciemna mata na biurko' },
    pictures: {
      bright: 'Jasna mata na biurko z klawiaturą i myszą na jej dolnej połowie.',
      dark: 'Ciemna mata na biurko z klawiaturą i myszą na jej dolnej połowie.',
    },
  },
  'mouse-pad': {
    title: 'Podkładka pod mysz',
    about: 'Obietnice, znaczniki, nazwy i logika, na formacie 23,5 × 19,7 cm (9,25 × 7,75 cala).',
    names: { bright: 'jasna podkładka pod mysz', dark: 'ciemna podkładka pod mysz' },
    pictures: {
      bright: 'Jasna podkładka pod mysz: cztery tabele, a pod nimi kanion.',
      dark: 'Ciemna podkładka pod mysz: cztery tabele, a pod nimi kanion.',
    },
  },
  sheet: {
    title: 'Kartka papieru',
    about: 'Cała ściągawka po obu stronach jednej kartki A4. Ciemna wersja lepiej wygląda na ekranie niż na papierze.',
    names: { bright: 'jasna kartka', dark: 'ciemna kartka', plain: 'prosta kartka' },
    pictures: {
      bright: 'Jasna kartka, strona pierwsza.',
      dark: 'Ciemna kartka, strona pierwsza.',
      plain: 'Prosta kartka, strona pierwsza.',
    },
    secondPage: 'Strona druga.', // of the same sheet, read aloud right after the picture of page one
  },

  how: {
    title: 'Jak to wydrukować',
    home: {
      title: 'W domu',
      // the link goes to the part "sheet" above, so it has the same name
      text: 'Pobierz plik PDF z sekcji <a href="#sheet">Kartka papieru</a> i wydrukuj go dwustronnie. Jeśli nie masz papieru A4, wybierz „dopasuj do strony”. Plakat i mata na biurko są na to za duże — ich litery byłyby malutkie.',
    },
    copyShop: {
      title: 'W punkcie ksero',
      text: 'Przynieś plik PDF plakatu i poproś o wydruk A2 lub A1. W USA poproś o 18 × 24 cale. Jeśli zostanie biała ramka, można ją przyciąć wraz z maksymalnie 5&nbsp;mm (0,2&nbsp;cala) grafiki. Żadne słowa nie znikną.',
    },
    online: {
      title: 'Przez internet',
      text: 'Sklepy drukujące maty i podkładki pod mysz zwykle wymagają obrazu, więc prześlij plik PNG. Wybierz rozmiar zbliżony do naszego i sprawdź podgląd przed zapłatą: wszystkie słowa powinny być widoczne.',
    },
    colours:
      'Kolory na papierze i tkaninie są nieco mniej jaskrawe niż na ekranie. Jeśli drukarnia nie przyjmuje PDF-a, wyślij jej PNG.',
  },

  end: {
    unofficial:
      'Ta strona jest nieoficjalna. Anthropic jej nie stworzyło ani nie sprawdzało. Rattle jest zupełnie nowe, a składnia jego kontraktów wciąż się zmienia, więc sprawdź datę na wydruku.',
    // repository and license are addresses. "Copyright 2026 Anthropic PBC" and the name of the licence stay in English.
    code: (repository, license) =>
      `Dłuższe fragmenty kodu pochodzą z <a href="${repository}">oficjalnego repozytorium</a>. Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    cheatSheet: 'Przejdź do ściągawki',
    start: 'Przejdź na stronę główną',
  },

  // What stands on the prints themselves, beside the tables.
  // "Copyright 2026 Anthropic PBC, Apache License 2.0." stays in English.
  onThePrints: {
    poster: {
      title: 'Plakat Rattle',
      // Big letters below the name. Two lines, each at most about 40 letters long: the figure stands beside them
      promise: 'Napisz, co obiecuje twój kod.<br>Potem to udowodnij.',
      finePrint:
        'Nieoficjalne: Anthropic nie stworzyło ani nie sprawdzało tego plakatu. Dłuższy kod pochodzi z github.com/anthropics/rattle. Copyright 2026 Anthropic PBC, Apache License 2.0. Grudzień 2026. Rattle jest zupełnie nowe, a składnia jego kontraktów wciąż się zmienia.',
    },
    'mouse-pad': {
      title: 'Podkładka pod mysz Rattle',
      finePrint: 'Nieoficjalne: Anthropic nie stworzyło ani nie sprawdzało tej podkładki. Grudzień 2026.',
    },
    'desk-mat': {
      title: 'Mata na biurko Rattle',
      finePrint:
        'Nieoficjalne: Anthropic nie stworzyło ani nie sprawdzało tej maty. Dłuższy kod pochodzi z github.com/anthropics/rattle. Copyright 2026 Anthropic PBC, Apache License 2.0. Grudzień 2026. Rattle jest zupełnie nowe, a składnia jego kontraktów wciąż się zmienia.',
    },
  },
};
