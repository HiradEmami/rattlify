// The words of the start page. Names stay as they are in every language: Rattle, Stampede!, Anthropic.
import { plural } from '../../shared/plural.mjs';

export default {
  // What a screen reader calls the menu with the other languages
  language: 'Język',
  // The button with the little tree, from 1 December to 6 January. Only a screen reader says it.
  christmas: 'Świąteczne dekoracje',
  projects: {
    mac: 'Twórz natywne aplikacje na Maca w Rattle (beta).',
    heading: 'Otwarte projekty Rattle',
    compiler: 'Poznaj kompilator społeczności i znajdź gotowe kompilacje.',
    packages: 'Znajdź pakiety do swojego projektu i zarządzaj zależnościami.',
    editor: 'Sprawdzaj, które dowody wymagają jeszcze pracy, bez wychodzenia z edytora.',
    exercises: 'Naprawiaj małe programy i udowadniaj, że robią to, co obiecują.',
    more: 'Więcej na <bdi>Awesome Rattle</bdi>',
  },
  community: {
    invite: 'Podobało ci się Rattlify? Gwiazdka pomoże innym osobom trafić tu w nauce.',
    star: 'Gwiazdka na GitHubie',
    follow: 'Obserwuj HiradEmami',
  },

  // For the browser's tab and for search engines
  title: 'Poznaj Rattle',
  description:
    'Rattle to język programowania, który buduje program dopiero wtedy, gdy jego obietnice zostaną udowodnione. Zobacz, jak przechodzi przez most z czterema innymi językami, zatrzymaj pęd liczb albo poznaj go w darmowym kursie.',

  // The first screen. All of it has to fit without scrolling, so keep it about as short as in English.
  first: {
    // The very big letters, best not more than 15. On a phone they break into two lines.
    heading: 'Poznaj Rattle',
    about: 'Nieoficjalny przewodnik po Rattle, języku Anthropic do dowodzenia, że kod dotrzymuje obietnic.',
    compiler: 'Kompilator: raport i pobieranie',
    bridge: 'Zacznij od mostu',
    how: 'Jak to działa?',
  },

  // The four pictures that lead to the pages.
  // title: one or two short words, best not more than 12 letters.
  // about: one or two short sentences, three lines in the picture.
  // short: two or three words, one line. A small screen shows it instead of "about".
  // go: the button, one word. A screen reader reads it together with the title: "Watch Bridge".
  tiles: {
    bridge: {
      title: 'Most',
      about: 'Pięć języków trafia na brakującą deskę. Zobacz, jak zachowa się każdy z nich.',
      short: 'Brakująca deska',
      go: 'Zobacz',
    },
    game: { title: 'Gra', about: 'Stampede! Stukaj liczby, które łamią zasadę.', short: 'Stampede!', go: 'Zagraj' },
    // Its button is in "script", below. n: how many lessons the course has
    course: {
      title: 'Kurs',
      about: (n) =>
        plural('pl', n, {
          one: `${n} krótka lekcja dla każdego, kto napisał już trochę kodu.`,
          few: `${n} krótkie lekcje dla każdego, kto napisał już trochę kodu.`,
          many: `${n} krótkich lekcji dla każdego, kto napisał już trochę kodu.`,
          other: `${n} krótkiej lekcji dla każdego, kto napisał już trochę kodu.`,
        }),
      short: (n) =>
        plural('pl', n, {
          one: `${n} krótka lekcja`,
          few: `${n} krótkie lekcje`,
          many: `${n} krótkich lekcji`,
          other: `${n} krótkiej lekcji`,
        }),
    },
    cheatsheet: {
      title: 'Ściągawka',
      about: 'Sprawdzaj w locie albo wydrukuj jako plakat lub podkładkę pod mysz.',
      short: 'Sprawdź szybko',
      go: 'Otwórz',
    },
  },

  // Below the first screen
  introduction: {
    heading: 'Jak to działa?',
    // What stands in <span class="nb">…</span> moves to the next line together, if there is room for it
    steps: [
      {
        title: 'Ktoś zapisuje obietnicę',
        text: '„Dostajesz większą z dwóch liczb.” Jest krótka, więc człowiek łatwo sprawdzi, czy prosi o właściwą rzecz.',
      },
      {
        title: 'Ktoś pisze kod i dowód',
        text: 'To możesz być ty albo AI. Oba mogą być długie, ale nikt nie musi czytać każdej linijki.',
      },
      {
        title: 'Komputer sprawdza dowód',
        text: 'Dowód pokazuje, że kod dotrzymuje obietnicy dla każdej liczby. <span class="nb">Test sprawdza tylko kilka.</span>',
      },
    ],
    // Stands next to the name of the file, src/lib.rt
    example: 'Tylko demonstracja. Dowód jest w innym pliku.',
    // The three addresses are filled in by the builder
    where: ({ bridge = '', game = '', puzzles = '' }) =>
      `Rattle to eksperyment, więc nie buduj na nim jeszcze prawdziwych produktów. <strong>Jesteś tu pierwszy raz?</strong> Najpierw zobacz <a href="${bridge}">most</a>, potem zagraj w <a href="${game}">grę</a> albo rozwiąż <a href="${puzzles}">osiem spokojnych łamigłówek</a>. Kurs i ściągawka pomogą ci pisać w Rattle samodzielnie.`,
  },

  footer: 'Ta strona jest nieoficjalna. Anthropic jej nie stworzyło ani nie sprawdzało.',

  // What changes while you use the page
  script: {
    // The button of the course: before the first lesson, and for somebody who has already finished some
    learn: 'Ucz się',
    goOn: 'Kontynuuj',
    // Below the code in the introduction. The button breaks the code and repairs it again.
    proved: '✓ Udowodnione. Dostajesz swój program.',
    broken: '✗ Obietnica złamana. Brak programu.',
    breakIt: 'Zepsuj kod',
    repairIt: 'Napraw kod',
  },
};
