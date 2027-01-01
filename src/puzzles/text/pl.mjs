// The words of the puzzles in Polish.
// Rattle, Stampede!, and code in <code>…</code> stay as they are.
import { plural } from '../../shared/plural.mjs';

export default {
  // What a screen reader calls the menu with the other languages
  language: 'Język',

  // For the browser's tab and for search engines
  title: 'Przechytrz leniwego pomocnika',
  description:
    'Osiem spokojnych łamigłówek o obietnicach. Leniwy pomocnik dotrzymuje każdej obietnicy przy jak najmniejszym wysiłku. Czy poprosisz o te właściwe?',

  heading: 'Przechytrz leniwego pomocnika',
  how: 'Osiem spokojnych łamigłówek. Pomocnik dotrzymuje każdej obietnicy przy minimalnym wysiłku. Spraw, by wykonał zadanie porządnie!',
  noScript: 'Te łamigłówki wymagają JavaScriptu, a w twojej przeglądarce jest on wyłączony.',

  // Only for screen readers: the row of numbers at the top, and the picture with the helper
  puzzles: 'Łamigłówki',
  answer: 'Odpowiedź pomocnika',

  // After the last puzzle. The title is in "script", below.
  end: {
    text: 'Gdy AI pisze kod, a komputer sprawdza dowód, ludziom zostaje jedno zadanie: poprosić o właściwą rzecz. Właśnie to udało ci się przećwiczyć.',
    course: 'Naucz się Rattle',
    bridge: 'Pięć języków, jeden most',
    again: 'Zagraj ponownie od początku',
  },

  footer: {
    fair: 'W każdej łamigłówce pomocnik zna kilka sztuczek. Twoja przeglądarka naprawdę testuje je na wielu małych przykładach — od najleniwiej zrobionej — i pokazuje pierwszą, która dotrzymuje wszystkich twoich obietnic.',
    game: 'Zagraj w Stampede!',
    start: 'Przejdź na stronę główną',
  },

  // What appears while you play
  script: {
    // A puzzle by its number and its name: the title of the browser's tab, and the planks at the top for screen readers
    puzzle: (n, name) => `Łamigłówka ${n}: ${name}`,
    solvedPuzzle: (n, name) => `Łamigłówka ${n}: ${name}, rozwiązana`,
    count: (solved, all) => `Rozwiązano ${solved} z ${all}`,

    // Above a puzzle. The wish is what you want from the helper, in the quotation marks of your language.
    wish: (wish) => `<span class="who">Prosisz:</span> „${wish}”`,
    question: { usual: 'Jakich obietnic wymagasz?', youPromise: 'Co obiecujesz w zamian?', youAreLazy: 'Co wpiszesz?' },

    // The big button
    button: { ask: 'Poproś pomocnika', type: 'Wpisz to', next: 'Następna łamigłówka', finish: 'Zakończ' },

    // What the helper says before it answers. Its answers are with the puzzles, below.
    helper: {
      asleep: 'Chrrr… Obudź mnie, gdy wszystko będzie gotowe.',
      ready: 'W porządku. Czy to już wszystko?',
      youPromise: 'Jestem gotowy. Co mi obiecujesz?',
      youAreLazy: 'Twoja kolej! Na ile lenistwa cię stać?',
      // in the puzzle about passwords
      pickOne: 'Najpierw coś wybierz!',
      lazier: 'O rany. To jeszcze bardziej leniwe ode mnie!',
      tooMuchWork: 'Strona się zgadza. Ale to ma być lenistwo?',
      notAccepted: 'Ha, z tym strona cię nie wpuści.',
      end: 'Poddaję się. Myślisz o wszystkim!',
    },

    // The board below the picture
    board: {
      empty: 'Tutaj zobaczysz, co dostaniesz.',
      lastAnswer: 'Ostatnia odpowiedź:',
      noPromise: 'Nie ma żadnej obietnicy, więc:',
      trick: 'Każda obietnica została dotrzymana. Ale spójrz:',
      stuck: 'Nikt tego nie potrafi',
      tryAgain: 'Spróbuj ponownie',
      notLazy: 'Za mało leniwe',
      solved: 'Rozwiązane! Teraz pomocnik musi zrobić to porządnie.',
      solvedLazily: 'Rozwiązane! Bardziej leniwie się nie da.',
      end: 'Została jeszcze jedna sztuczka',
      // a row, after "The answer"
      impossible: 'niemożliwe',
      refused: 'Nie przyjmuję tej listy',
      // the name of a row, as "Your list" and "The answer"
      wanted: 'Oczekiwano',
    },
    promisedTooMuch: 'Obiecano za dużo. Teraz pomocnik może odrzucić zupełnie dobrą listę.',
    // promises: one or two of the promises below, without the full stop
    onlyNeeded: (promises) => `Wystarczyło: ${promises.map((promise) => `„${promise}”`).join(' i ')}.`,
    notNeeded: (promise) => `Nie trzeba było: „${promise}”. Reszta wystarcza.`,
    seeTrick: 'Chcesz zobaczyć sztuczkę? Usuń jedną z potrzebnych obietnic i poproś ponownie.',
    seeTrickOfYours: 'Chcesz zobaczyć sztuczkę? Obiecaj jeszcze jedną rzecz i poproś ponownie.',
    // lesson: the title of a lesson, as a link
    more: (section, lesson) => `Więcej w kursie, rozdział ${section}: ${lesson}`,

    // Only for screen readers: everything that has changed, as one text
    aloud: { helper: (sentence) => `Pomocnik mówi: ${sentence}`, row: (name, value) => `${name}: ${value}.` },

    // Between the things in a list: 3, 9, 4.
    comma: ', ',
    // A list with nothing in it: "Your list: nothing", "Phone: nothing". In the sixth puzzle: "Your list: empty"
    nothing: 'nic',
    empty: 'pusta',

    // The eight puzzles.
    rounds: {
      biggest: {
        name: 'Największa liczba',
        wish: 'Moja lista ma liczby do 1000. Która z nich jest największa?',
        about: 'Odpowiedź:',
        brought: 'Twoja lista',
        got: 'Odpowiedź',
        promises: {
          atLeast: 'Jest co najmniej tak duża jak każda liczba na liście.',
          inList: 'Jest jedną z liczb na liście.',
          bigger: 'Jest większa od każdej liczby na liście.',
        },
        ways: {
          zero: 'Zero. Zawsze mówię zero.',
          million: 'Milion! To przebija wszystko z twojej listy.',
          first: 'Po prostu czytam pierwszą liczbę. Jest na liście!',
          honest: 'Dobra. Przejrzę całą listę.',
        },
        impossible: { bigger: 'Większa od wszystkich i jednocześnie jedna z nich? Nikt tego nie potrafi.' },
        learnt:
          'Jedna obietnica nie pozwala odpowiedzi być za małą. Druga nie pozwala jej wymyślić. Potrzebujesz obu połówek.',
        short: 'Poproś o obie połówki: nie za mała i nie zmyślona.',
        word: 'W Rattle obietnica dotycząca wyniku nazywa się <code>ensures</code>.',
      },

      order: {
        name: 'Ułóż w kolejności',
        wish: 'Ułóż moją listę od najmniejszej do największej. Zawiera liczby całkowite od 0 do 1000.',
        about: 'Nowa lista:',
        brought: 'Twoja lista',
        got: 'Nowa lista',
        promises: {
          inOrder: 'Idzie od najmniejszej do największej.',
          asLong: 'Jest tak samo długa jak stara lista.',
          hasAll: 'Zawiera każdą liczbę ze starej listy.',
          sameNumbers: 'Zawiera te same liczby co stara lista, każdą tyle samo razy.',
        },
        ways: {
          untouched: 'Masz swoją listę z powrotem. Nawet jej nie tknąłem.',
          nothing: 'Pusta lista. Nic w niej nie jest w złej kolejności!',
          zeros: 'Same zera. Tak długa jak twoja i w idealnym porządku.',
          upToThousand: 'Proszę, wszystkie liczby do tysiąca. Twoje gdzieś tam są.',
          repeatLast: 'Coś tam było dwa razy. Zapomniałem co, więc powtórzyłem ostatnią.',
          honest: 'Dobra. Naprawdę ją posortuję.',
        },
        learnt:
          '„W kolejności” nic nie mówi o tym, co jest na liście. „Te same liczby, każda tyle samo razy” to połówka, o której ludzie zapominają.',
        short: 'Powiedz, co ma być w środku, a nie tylko jak to wygląda.',
        word: 'To słynna pułapka i kurs poświęca jej całą lekcję.',
      },

      guest: {
        name: 'Lista gości',
        wish: 'Znajdź imię na liście gości. Podaj jego numer albo powiedz »nie ma«.',
        about: 'Odpowiedź:',
        brought: 'Szukasz',
        got: 'Odpowiedź',
        // Four short first names, in alphabetical order
        names: { ana: 'Ala', ben: 'Bartek', cleo: 'Celina', dora: 'Daria' },
        // After "You look for". names: such as "Ala, Bartek, Celina"
        search: (name, names) => `${name}, na liście ${names}`,
        searchNobody: (name) => `${name}, na liście bez nikogo`,
        // After "The answer"
        place: (n) => `numer ${n}`,
        notThere: '„nie ma”',
        promises: {
          hit: 'Jeśli to numer, to imię ma właśnie ten numer na liście.',
          miss: 'Jeśli to „nie ma”, tego imienia nie ma na liście.',
          alwaysNumber: 'To zawsze jest numer, nigdy „nie ma”.',
        },
        ways: {
          notThere: 'Nie ma. Nawet nie patrzyłem.',
          numberOne: 'Numer 1. Każdy ma numer 1!',
          honest: 'Dobra. Przeczytam listę od góry do dołu.',
        },
        impossible: {
          alwaysNumber:
            'A jeśli imienia nie ma na liście? Wtedy żaden numer nie jest dobry, a nie pozwalasz mi powiedzieć „nie ma”.',
        },
        learnt: 'Są tu dwa rodzaje odpowiedzi: numer oraz „nie ma”. Każdy z nich potrzebuje własnej obietnicy.',
        short: 'Każdy rodzaj odpowiedzi potrzebuje własnej obietnicy.',
        word: 'Oficjalny przykład Rattle ma dokładnie te dwie obietnice. Nazywają się <code>hit</code> (znaleziono) i <code>miss</code> (nie znaleziono).',
      },

      password: {
        name: 'Twoja kolej na lenistwo',
        wish: 'Strona internetowa chce od ciebie hasła. Zrób tylko tyle, ile absolutnie musisz!',
        given: 'Hasło musi zawierać:',
        // The rules of the website. A password with all four opens the door.
        promises: {
          long: 'co najmniej 8 znaków',
          capital: 'wielką literę',
          number: 'cyfrę',
          sign: 'znak, np. ! albo ?',
        },
        // The passwords to choose from, and what the board says about them.
        picks: {
          short: { password: 'Aa1!', says: 'Lenistwo, ale za krótkie.' },
          hard: {
            password: 'mK4!pW8?zR3',
            says: 'Ma wszystkie cztery rzeczy. Ale kto to zapamięta? Zdecydowanie za dużo pracy dla leniwego pomocnika.',
          },
          // A password that thieves try first in Polish
          common: {
            password: 'Haslo123!',
            says: 'Ma wszystkie cztery rzeczy i jest jednym z pierwszych, jakie wypróbowałby włamywacz.',
          },
          // Five silly words, without a capital letter, a number or a sign.
          goats: {
            password: 'siedem fioletowych kóz gra w szachy',
            says: 'To naprawdę trudno zgadnąć! Ale nie ma wielkiej litery, cyfry ani znaku.',
          },
        },
        learnt:
          'Te zasady są jednocześnie za słabe i za surowe. Wpuszczają „Haslo123!”, a odrzucają kozy grające w szachy, które znacznie trudniej zgadnąć.',
        short: 'Zła zasada wciąż jest zła, nawet gdy jest dotrzymana.',
        word: 'Dowód pokazuje tylko, że obietnica została dotrzymana. Czy była to właściwa obietnica, zależy od ciebie.',
      },

      bill: {
        name: 'Podziel rachunek',
        wish: 'Podziel rachunek między znajomych najsprawiedliwiej jak się da. Pełne złotówki, bez groszy.',
        about: 'Ile płaci każda osoba, w pełnych złotych:',
        brought: 'Rachunek',
        got: 'Płacą',
        // After "The bill", friends: 1 to 5. And after "They pay": 4 zł, 3 zł, 3 zł
        sum: (dollars, friends) =>
          plural('pl', friends, {
            one: `${dollars} zł na ${friends} osobę`,
            few: `${dollars} zł na ${friends} osoby`,
            many: `${dollars} zł na ${friends} osób`,
            other: `${dollars} zł na ${friends} osoby`,
          }),
        dollars: (n) => `${n} zł`,
        promises: {
          sum: 'Wszystkie kwoty razem dają dokładnie rachunek.',
          equal: 'Każdy płaci dokładnie tyle samo.',
          near: 'Najwyższa i najniższa kwota różnią się najwyżej o 1 zł.',
          notNegative: 'Nikt nie płaci mniej niż 0 zł.',
        },
        ways: {
          nobody: 'Nikt nic nie płaci. Bardzo sprawiedliwie!',
          firstFriend: 'Pierwsza osoba płaci za wszystkich. Gotowe.',
          honest: 'Dobra. Podzielę to porządnie.',
        },
        impossible: { equal: 'Trzy osoby, 10 zł, po równo i bez groszy? Nikt tego nie potrafi.' },
        learnt:
          'Obietnica może być też zbyt surowa. „Dokładnie tyle samo” brzmi sprawiedliwiej, ale trzy osoby nigdy nie złożą się na 10 zł w pełnych złotówkach.',
        short: 'Nie proś o coś, czego nikt nie potrafi zrobić.',
        word: 'Potrzebne były dwie obietnice naraz. W Rattle możesz je połączyć znakiem <code>×</code>, który znaczy „i”.',
      },

      empty: {
        name: 'Twoja strona umowy',
        wish: 'A teraz największa liczba na dowolnej liście — nawet na pustej.',
        given:
          'Tym razem obietnice pomocnika są ustalone: odpowiedź to jedna z liczb na liście, co najmniej tak duża jak wszystkie pozostałe.',
        about: 'Twoja lista:',
        brought: 'Twoja lista',
        got: 'Odpowiedź',
        // Here you promise something to the helper
        promises: {
          single: 'Ma co najwyżej jedną liczbę.',
          some: 'Ma co najmniej jedną liczbę.',
          sorted: 'Jest ułożona od najmniejszej do największej.',
        },
        ways: {
          onlyOne: 'Tylko jedna liczba w środku? No to właśnie ona jest największa.',
          readLast: 'Już ułożona? To przeczytam tylko ostatnią.',
          honest: 'Dobra. Przynieś dowolną listę, na której coś jest.',
        },
        impossible: {
          single: 'Pusta lista też ma co najwyżej jedną liczbę. I nadal nie ma największej!',
          sorted: 'Pusta lista też jest ułożona. I nadal nie ma największej liczby!',
          otherwise: 'Jaka jest największa liczba na pustej liście? Żadna! Najpierw musisz mi coś obiecać.',
        },
        learnt:
          'Czasem pomocnik dotrzyma obietnicy tylko wtedy, gdy ty też coś obiecasz. Obiecuj jednak tylko to, czego potrzebuje, inaczej może odrzucić dobrą listę.',
        short: 'Czasem ty też musisz coś obiecać.',
        word: 'W Rattle obietnica składana przez pytającego nazywa się <code>requires</code>.',
      },

      photos: {
        name: 'Przenieś moje zdjęcia',
        wish: 'Przenieś moje zdjęcia z telefonu na laptopa.',
        // The promises go on after this, so they begin with a small letter
        about: 'Potem:',
        brought: 'Przedtem',
        got: 'Potem',
        // What is on the photos. "foot" is the helper's own photo.
        names: { beach: 'plaża', cat: 'kot', birthday: 'urodziny', snow: 'śnieg', foot: 'moja stopa' },
        // phone and laptop: such as "plaża, kot", or "nic"
        places: (phone, laptop) => `Telefon: ${phone}. Laptop: ${laptop}.`,
        promises: {
          arrived: 'laptop ma każde zdjęcie, które było w telefonie.',
          stays: 'telefon nadal ma wszystkie swoje zdjęcia.',
          gone: 'w telefonie nie ma już żadnych zdjęć.',
          kept: 'laptop nadal ma każde zdjęcie, które miał wcześniej.',
          nothingNew: 'nikt nie dodał nowego zdjęcia.',
        },
        ways: {
          nothing: 'Nic nie zrobiłem. Wszystko jest tam, gdzie było.',
          deleted: 'Skasowałem wszystkie. Twój telefon jest ładnie pusty!',
          copied: 'Skopiowałem je. Nadal są też w twoim telefonie.',
          replaced: 'Jedno kliknięcie i twoje zdjęcia zastąpiły wszystko na laptopie.',
          extraPhoto: 'Wszystko przeniesione! Ups, zrobiłem też zdjęcie mojej stopy.',
          honest: 'Dobra. Przeniosę je pojedynczo.',
        },
        impossible: {
          stays: 'Wszystkie zdjęcia nadal w telefonie i żadnych zdjęć w telefonie? Nikt tego nie potrafi.',
        },
        learnt:
          'Gdy coś się zmienia, powiedz, jak ma wyglądać potem — i co ma pozostać bez zmian. Nikt nie myśli o zdjęciach z urodzin, dopóki nie znikną.',
        short: 'Powiedz, co ma zostać tak jak było.',
        word: 'W Rattle te dwa momenty nazywają się <code>old</code> i <code>new</code>.',
      },

      twice: {
        name: 'Dwa razy tyle',
        wish: 'Dam ci liczbę całkowitą. Oddaj mi dwa razy tyle.',
        about: 'Odpowiedź:',
        brought: 'Twoja liczba',
        got: 'Odpowiedź',
        promises: {
          two: 'Dla 2 daje 4.',
          even: 'Dla każdej liczby jest parzysta.',
          ten: 'Dla 10 daje 20.',
          every: 'Dla każdej liczby jest tą liczbą dodaną do samej siebie.',
          hundred: 'Dla 100 daje 200.',
        },
        // numbers: the ones that you have asked about, one of 2, 10 and 100 for "always", and two or three for "byHeart"
        ways: {
          zero: 'Zero. Zawsze mówię zero.',
          always: ([number]) => `Zawsze mówię ${2 * number}. Dla ${number} się zgadza!`,
          byHeart: (numbers) =>
            `Umiem odpowiedzi na pamięć: ${numbers.map((n) => `dla ${n} to ${2 * n}`).join(', ')}. Cała reszta to 0.`,
          honest: 'Każda liczba? Tego nie wykuję na pamięć. Dobra, policzę to.',
        },
        learnt:
          'Ilekolwiek liczb sprawdzisz, pomocnik nauczy się ich na pamięć. Przy właściwej obietnicy o każdej liczbie ta sztuczka już nie działa.',
        short: 'Powiedz to o każdej liczbie, a nie tylko o kilku.',
        word: 'Sprawdzanie kilku liczb nazywa się testowaniem. Dowód obejmuje je wszystkie — i właśnie tego wymaga Rattle.',
      },
    },

    end: {
      title: 'Udało ci się przechytrzyć leniwego pomocnika',
      // The helper speaks
      trick: 'Mógłbym po prostu nigdy nie odpowiedzieć. W Rattle blokuje to również znacznik <code>#[total]</code>.',
    },
  },
};
