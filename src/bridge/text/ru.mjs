// All words of the page "Five languages, one bridge", in Russian.
// Untranslated: language names, code, and program outputs (undefined, IndexError, panicked, 1234).
import { plural } from '../../shared/plural.mjs';

export default {
  // in the browser's tab and in search results
  title: 'Пять языков, один мост',
  description: 'Отправь пять языков программирования через мост без одной доски и посмотри, что сделает каждый.',
  // read aloud: the name of the menu with the other languages of this site
  language: 'Язык',
  // read aloud: five buttons, one for each programming language
  chooseLanguage: 'Выбрать язык',

  // The bridge with the missing plank, at the top of the page
  bridge: {
    title: 'Пять языков программирования заходят на мост',
    intro:
      'Мост — это список из пяти вещей, по одной на доску. Нажми на доску или проведи по ним и смотри. Доски 6 нет.',
    // stands under the title on phones, in place of the text above. Keep it short: at most 70 letters
    shortIntro: 'Мост — список из пяти вещей. Доски 6 нет.',
    rattle:
      'Новый здесь — Rattle. В нём нужно доказать, что код выполняет обещанное, иначе программа вообще не соберётся.',
    // stands in front of the six planks, which are buttons with the numbers 1 to 6
    sendEveryone: 'Отправить всех на доску',
    hint: 'Проведи по доскам или смахни картинку.',
    realLife:
      'Так бывает и в жизни. В 2014 году ошибка <a href="heartbleed">Heartbleed</a> сделала то же, что C здесь: прочитала данные за концом буфера. Атакующие смогли без следов вытаскивать пароли и секретные ключи с веб-серверов.',

    // read aloud for the planks 1 to 5, and for the sixth
    plank: (n) => `Доска ${n}`,
    missingPlank: 'Доска 6, отсутствует',

    // The walkers go to a plank that is there, 1 to 5. Rattle has to prove it first
    found: (n) => `Доска ${n} на месте. Никаких проблем.`,
    foundWithProof: (n) => `Доказал, что доска ${n} есть, и прошёл. Тот же ответ, старт чуть позже.`,

    // The walkers go to plank 6. Each text has room for about 130 letters
    missing: {
      ts: 'Шагает прямо по воздуху. Ошибки нет. Просто говорит «тут пусто», и всё, что использует это дальше, тихо ломается.',
      py: 'Падает, но ловит сетка. Узнаешь во время работы программы.',
      rs: 'Бьёт по тормозам и останавливается. Узнаешь во время работы программы.',
      c: 'Лунатиком заходит к соседям и забирает, что найдёт. Ошибки нет.',
      ra: '«А доска 6 точно есть? Докажи», — говорят ворота. Никто не может, и программа не создаётся.',
    },
    // what Rattle answers in large letters, where the others show undefined, IndexError, panicked and 1234
    wontBuild: 'Не соберётся',

    // on a small wooden board over Rattle's gate, closed and open. The shorter the better: up to 9 letters fit in full size
    prove: 'Докажи',
    proved: 'Доказано',

    // read aloud: one walker with its result, such as 30 or IndexError, and the sentence about it from above
    spoken: (name, result, sentence) => `${name}: ${result}. ${sentence}`,
    // read aloud: all five at once. value is what stands on plank n
    allFound: (n, value) => `Доска ${n}: все пятеро возвращаются с ${value}.`,
    allMissing:
      'Доска 6: TypeScript — undefined; Python — IndexError; Rust — panicked; C — 1234; Rattle — Не соберётся.',

    soundOn: 'Включить звук',
    soundOff: 'Выключить звук',
  },

  // Five counters with little wheels of numbers. They are full, and one more walker comes
  counter: {
    title: 'На счётчике закончились числа',
    small:
      'Маленький счётчик останавливается на 255. C, Rust и Rattle используют здесь его, и он полон. Python и TypeScript по умолчанию считают гораздо дальше. И тут приходит ещё один путник.',
    big: 'Теперь у всех большой счётчик на 9\u00a0007\u00a0199\u00a0254\u00a0740\u00a0992. Начиная с этого числа обычные числа TypeScript больше не могут прибавлять по единице.',

    // buttons, two next to each other also on a narrow phone: at most 20 letters
    add: 'Впустить ещё одного',
    again: 'Показать снова',
    tryBig: 'Огромное число',
    trySmall: 'Назад к 255',

    waiting: 'Ждут у ворот.',
    // a sticker on Rattle's counter, at most 12 letters
    prove: 'Докажи',
    // in front of Rust's two counters: its test version and its finished version. At most 9 letters
    testVersion: 'Тест',
    finishedVersion: 'Релиз',

    // What each language does. The result stands behind its name: "Python: считает дальше"
    withSmall: {
      ts: { result: 'считает дальше', why: 'Его обычные числа идут далеко за 255.' },
      py: { result: 'считает дальше', why: 'У его целых чисел место не кончается.' },
      rs: { result: 'как повезёт', why: 'Тестовая версия падает с ошибкой. Готовая версия сбрасывается в ноль.' },
      c: { result: 'сброс в ноль', why: 'Счётчик проворачивается, и никто не предупреждает.' },
      ra: { result: 'не соберётся', why: 'Для ещё одного нет места, так что программа не создаётся.' },
    },
    withBig: {
      ts: { result: 'не сдвинулся', why: 'Это число и следующее для него одинаковы. Ошибки нет.' },
      py: { result: 'верно', why: 'Его числа растут сколько нужно.' },
      rs: { result: 'верно', why: 'Со счётчиком побольше.' },
      c: { result: 'верно', why: 'Со счётчиком побольше.' },
      ra: { result: 'верно', why: 'Со счётчиком побольше — после доказательства, что сумма поместится.' },
    },
    named: (name, result) => `${name}: ${result}`,
    // read aloud, five of these in a row
    spoken: (name, result) => `${name}: ${result}.`,
  },

  // Two cacti with the numbers 3 and 7. The crown belongs to the bigger one, but the code has a mistake
  judge: {
    title: 'Ничего не падает, а ответ неверный',
    wrong:
      'Задача — короновать большее число. Здесь x равно 3, а y равно 7, но в коде написано: если x меньше y, верни x. Ой. Кто-то перепутал ответы. Перетащи корону на другой кактус, чтобы исправить.',
    right:
      'Задача — короновать большее число. Здесь x равно 3, а y равно 7, и теперь код говорит: если x меньше y, верни y. Корона на 7. Перетащи обратно, чтобы снова увидеть ошибку.',
    // two buttons
    withMistake: 'С ошибкой',
    corrected: 'Исправлено',
    // read aloud: what the drawing shows
    drawing: 'Два кактуса: маленький с числом 3, высокий с числом 7, и золотая корона.',

    // The five languages are the judges. Each holds up a sign with 3 or 7, and Rattle one with Нет. Very short: 2 or 3 letters
    no: 'Нет',
    // read aloud: what is on the sign of a judge
    sign: (name, answer) => `${name} поднимает: ${answer}`,
    wrongVerdict:
      'Четыре судьи коронуют маленький. Программа отработала, ничего не упало и никто не предупредил. Отказывается только Rattle. Кто-то записал обещание «ответ — большее число», и код его нарушает.',
    rightVerdict:
      'Поменяй два ответа обратно — и все пятеро сходятся на 7. Rattle снова проверяет код против обещания, и на этот раз программа собирается.',
  },

  // A sky of 65 536 stars, and one of them is the bug.
  stars: {
    title: 'Одна из этих 65\u00a0536 звёзд — ошибка',
    intro:
      'Каждая звезда — пара чисел, которую можно передать этой маленькой функции, от 0 и 0 до 255 и 255. На этот раз она верна для всех пар, кроме одной. Тест проверяет одну звезду. Потри небо, чтобы проверить звёзды, и попробуй её найти.',
    // four buttons. Three of them stand next to each other, also on phones: at most 16 letters
    oneTest: '1 тест',
    hundredTests: '100 тестов',
    prove: 'Докажи',
    again: 'Новая ошибка',
    // read aloud: what the drawing shows
    drawing: 'Ночное небо с 65\u00a0536 звёздами. Каждая звезда — возможная пара входных чисел.',

    noTests: 'Тестов ещё не было.',
    newBug: 'Спряталась новая ошибка. Тестов ещё не было.',
    // how much of the sky is checked: 0,0015 %, 0,15 % or 12,5 %. digits is how many stand behind the comma
    share: (part, digits) =>
      part.toLocaleString('ru', { style: 'percent', minimumFractionDigits: digits, maximumFractionDigits: digits }),
    // one star was tested. It stands for the numbers x and y, and answer is the bigger one
    oneTested: (x, y, answer, tests, share) =>
      `Большее из ${x} и ${y}? Ответ ${answer}. Верно. Проверено ${tests.toLocaleString('ru')} из 65\u00a0536, это ${share}.`,
    hundredTested: (tests, share) =>
      `100 случайных тестов — все верны. Проверено ${tests.toLocaleString('ru')} из 65\u00a0536, это ${share}. Ошибка всё ещё где-то там.`,
    // while somebody rubs the sky, always more than one
    rubbed: (tests, share) =>
      plural('ru', tests, {
        one: `${tests.toLocaleString('ru')} тест, верно. Это ${share} неба. Ошибка всё ещё где-то там.`,
        few: `${tests.toLocaleString('ru')} теста, все верны. Это ${share} неба. Ошибка всё ещё где-то там.`,
        many: `${tests.toLocaleString('ru')} тестов, все верны. Это ${share} неба. Ошибка всё ещё где-то там.`,
        other: `${tests.toLocaleString('ru')} теста, все верны. Это ${share} неба. Ошибка всё ещё где-то там.`,
      }),
    found: (tests) =>
      plural('ru', tests, {
        one: `Повезло найти с ${tests.toLocaleString('ru')} теста!`,
        few: `Повезло найти после ${tests.toLocaleString('ru')} тестов!`,
        many: `Повезло найти после ${tests.toLocaleString('ru')} тестов!`,
        other: `Повезло найти после ${tests.toLocaleString('ru')} тестов!`,
      }),
    // comes behind the sentence above when it went quickly
    unlikely: 'Шансы были сильно против тебя.',
    // on a small sign next to the bug, in two lines. wrong is the smaller number
    bug: (x, y, wrong) => `Большее из ${x} и ${y}?<br>Ответ ${wrong}. Неверно!`,
    proving: 'Доказываем: все звёзды сразу.',
    proofFails:
      'Доказательство падает, программа не создаётся. Компьютер мог бы перебрать и все 65\u00a0536 звёзд за миг, но для больших чисел пар слишком много. Доказательство покрывает их все. Трудная часть: кто-то должен написать обещание и доказательство.',
  },

  // A table: three mistakes, and when each language tells you about them
  when: {
    title: 'Когда ты об этом узнаешь?',
    intro:
      'Те же три ошибки, разложенные по моменту, когда кто-то тебе о них скажет. Плохое число приходит только во время работы программы — как твой выбор доски.',
    // the four columns
    mistake: 'Ошибка',
    before: 'До запуска',
    during: 'Во время работы',
    never: 'Никто не скажет',
    // the same three, read aloud in front of each box
    spokenBefore: 'До запуска:',
    spokenDuring: 'Во время работы:',
    spokenNever: 'Никто не скажет:',
    // the three rows
    plank: { title: 'Пропавшая доска', text: 'Запросить элемент 6 в списке из пяти.' },
    counter: {
      title: 'Полный счётчик',
      text: 'Прибавить 1 к 255. Python и TypeScript просто считают до 256, для них это не ошибка.',
    },
    crown: {
      title: 'Не та корона',
      text: 'Код, который отлично запускается и выбирает меньшее число. Rattle ловит её только потому, что кто-то записал обещание. В других языках её мог бы поймать тест, но здесь его никто не написал.',
    },
    // in small letters under the name Rust
    testVersion: 'тест-версия',
    finishedVersion: 'готовая версия',
    // stands alone in a box where no language belongs
    noOne: 'Никто',
    others:
      'Мы выбрали три ошибки, которые обычно проскакивают. TypeScript и Rust ловят много других ещё до запуска — например, путаницу текста и чисел. И если вписать плохое число прямо в код, Rust тоже откажется собирать.',
    honest:
      'Все пять языков мы запускали сами. Для Rattle мы собрали компилятор из исходного кода Anthropic и дали ему эти три ошибки — он отверг каждую. Rattle создала компания Anthropic.',
  },

  // What Rattle costs, and the same small program in five languages
  price: {
    title: 'Почему же не все используют Rattle?',
    intro:
      'Потому что доказательства — это труд, и Rattle пока эксперимент. Авторы пишут, что в нём есть известные дыры, они его не поддерживают, и для реальных продуктов он не годится. Ниже — код выбора большего числа. Версия на Rattle взята из его руководства и разделена на четыре части.',
    // three large numbers with a text next to each. hours is the first number, the others are 1 and 0
    hours: '4–6 ч',
    hoursText:
      'на сборку Rattle из исходников. Этот шаг можно пропустить с <a href="compiler">готовой сборкой Rattlify для x86-64 Linux</a>.',
    computersText:
      'тип компьютера для его программ: 64-битный ПК с Linux. Ни Windows, ни Mac, ни телефонов. Остальные работают почти везде.',
    packagesText:
      'публичных коллекций готовых деталей, которые программисты зовут пакетами. У остальных четырёх они огромные.',
    // over each piece of code, n is how many lines it has
    lines: (name, n) =>
      plural('ru', n, {
        one: `${name}, ${n} строка`,
        few: `${name}, ${n} строки`,
        many: `${name}, ${n} строк`,
        other: `${name}, ${n} строки`,
      }),
    // next to the four parts of the code in Rattle. "larger" is a name in this code, so it stays in English
    parts: {
      code: 'Код',
      promise: 'Обещание, которое он даёт',
      meaning: 'Что значит «larger»',
      proof: 'Доказательство, что оно выполнено',
    },
  },

  // Five cards at the end: what each language is good for
  pick: {
    title: 'Кого отправишь через мост?',
    intro:
      'Rattle — единственный здесь, кто ловит все три ошибки ещё до создания программы. Цена: кто-то должен написать обещание и доказательство, и Rattle всё ещё эксперимент.',
    cards: {
      ts: 'Сайты и веб-приложения. Превращается в JavaScript, работает в каждом браузере и ловит путаницу, пока ты печатаешь.',
      py: 'Скрипты, данные и ИИ. Самый быстрый путь от идеи к рабочей вещи.',
      rs: 'Быстрый софт, который должен быть надёжным и которым пользуются уже сегодня.',
      c: 'Крошечные устройства, операционные системы и горы кода, уже написанного на нём.',
      ra: 'Учёба и эксперименты. Если код пишет ИИ, доказательство его проверит. Для реальных продуктов не используй.',
    },
  },

  footer: {
    start: 'На стартовую страницу',
    title: 'Как это проверялось',
    notes: [
      'Мы запустили ошибки по-настоящему 18 декабря 2026 года на Python 3.12, Node 24 (для TypeScript), Rust 1.100 и clang 19 (для C). Плохое число приходило снаружи во время работы каждой программы. На странице показано, что получилось. В C чтение за границей может сделать что угодно: здесь вернулось число по соседству, а в другой день программа могла бы упасть.',
      'Мы запустили Rattle по-настоящему 29 декабря 2026 года с помощью компилятора, который собрали из исходников Anthropic. Каждую из трёх ошибок мы записали как небольшую программу на Rattle. Компилятор отверг все три, а после исправления ошибки собрал каждую из них. В <a href="checked">отчёте</a> приведены точные сообщения компилятора. Остальное, что эта страница говорит о Rattle, взято из <a href="guide">руководства</a>, <a href="reference">справочника</a> и <a href="trust">списка того, чему приходится доверять</a>.',
      'Везде использованы стандартные настройки языков. Есть более строгие режимы. TypeScript умеет предупреждать об отсутствующих элементах списка ещё до запуска — в файлах настроек новых проектов это уже включено. У компиляторов C есть режимы проверок. Тестовая версия Rust (debug) падает при переполнении счётчика, а готовую (release) можно настроить так же.',
      'У Rattle есть и более мягкий режим, как в Rust. Там выход за границы списка или переполнение останавливают программу только во время работы.',
      'Для Rust есть отдельные инструменты доказательств (Verus, Kani), как и для C (Frama-C).',
      'Доказательство покрывает только то, что записал человек. Если обещание неверно, доказанная программа тоже неверна.',
      'Эта страница неофициальная. Anthropic, компания, которая создаёт Rattle, её не делала и не проверяла.',
    ],
  },
};
