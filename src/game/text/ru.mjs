// All words of the game Stampede! Translated to Russian.
// Not translated: the names Stampede!, Ra and Rattle, and everything that is code: x, a + b, if, u8, %, ≤, ≢, ≡, ×, cross, stampede.
import { plural } from '../../shared/plural.mjs';

export default {
  // For screen readers: the name of the list of languages
  language: 'Язык',

  // In the tab of the browser and in search results
  title: 'Stampede! Игра о доказательствах',
  description:
    'Числа несутся по дороге. Нажимай на те, что нарушают правило, пока они не добежали до моста. Пока не прибегут все 256 сразу — тогда спасёт только доказательство.',

  // The first screen. The words in <span> stay together in one line, if there is room.
  intro: 'Нажимай на числа, нарушающие правило, <span>пока они не добежали до моста.</span>',
  play: 'Играть',
  endlessRounds: 'Бесконечные раунды',
  puzzles: 'Лучше спокойные задачки',
  startPage: 'На главную',

  // Instead of the game, if JavaScript is switched off
  noScript: { why: 'Этой игре нужен JavaScript, а в твоём браузере он выключен.', link: 'На стартовую страницу' },

  // Only for screen readers
  labels: { canvas: 'Дорога к мосту с бегущими числами', otherPages: 'Другие страницы', pause: 'Пауза' },

  // Everything the game says while it runs
  script: {
    // Two switches. They stand on the first screen too.
    sound: 'Звук',
    slower: 'Медленнее',
    // On the first screen. score: a number such as 1 250
    best: (score) => `Рекорд: ${score}.`,

    // The big button under Ra. At most about 12 letters. Several sentences below say «Докажи!»: use the same words there.
    prove: {
      button: 'Докажи!',
      done: 'Доказано',
      // For screen readers: the button when it can be pressed, and before that
      ready: 'Докажи',
      notReady: (written, all) => `Докажи. Написано частей доказательства: ${written} из ${all}`,
    },

    // For screen readers: the row of planks at the top
    planks: (left, all) => `Осталось досок: ${left} из ${all}`,
    // On a small label under the bridge, in the big stampede. n: how many have crossed
    across: (n) => `${n} прошли`,

    // The rules on the signs.
    rules: {
      small: {
        title: (n) => `Меньше ${n}`,
        road: (n) => `< ${n}`,
        no: (x, n) => `${x} не меньше ${n}.`,
        yes: (x, n) => `${x} меньше ${n}.`,
        explain: (n) => `x — число на бегуне. Мост пропускает, только если x меньше ${n}.`,
      },
      upto: {
        title: (n) => `${n} или меньше`,
        road: (n) => `до ${n}`,
        no: (x, n) => `${x} больше ${n}.`,
        yes: (x, n) => `${x} меньше ${n}.`,
        // The limit itself: in the second wave, right after the rule “smaller than 10”, and in all later ones
        allowedNow: (n) => `${n} теперь можно.`,
        equal: (n) => `${n} не больше ${n}.`,
        explain: (n) => `≤ значит «меньше или равно», так что ${n} тоже пройдёт.`,
      },
      not: {
        title: (n) => `Любое, кроме ${n}`,
        road: (n) => `не ${n}`,
        no: (n) => `${n} — единственное число, которому нельзя идти.`,
        yes: (x, n) => `${x} — это не ${n}.`,
        explain: (n) => `≢ значит «не равно». Не пускай только ${n}.`,
      },
      even: {
        title: 'Только чётные',
        road: 'чётные',
        no: (x) => `${x} — нечётное.`,
        yes: (x) => `${x} — чётное.`,
        explain:
          'Чётные числа кончаются на 0, 2, 4, 6 или 8. % — остаток от деления: 7 % 2 = 1, а 8 % 2 = 0. ≡ значит «равно».',
      },
      tens: {
        title: 'Только 0, 10, 20 …',
        road: '0, 10, 20 …',
        // digit: the last digit of x
        no: (x, digit) => `${x} кончается на ${digit}, а не на 0.`,
        yes: (x) => `${x} кончается на 0.`,
        zero: '0 % 10 равно 0.',
        explain: 'Эти числа кончаются на 0. % — остаток от деления: 25 % 10 = 5, а 30 % 10 = 0. ≡ значит «равно».',
      },
      between: {
        title: (a, b) => `От ${a} до ${b}`,
        road: (a, b) => `${a}–${b}`,
        tooSmall: (x, a) => `${x} меньше ${a}.`,
        tooBig: (x, b) => `${x} больше ${b}.`,
        yes: (x, a, b) => `${x} от ${a} до ${b}.`,
        explain: '× между двумя правилами значит «и». Оба должны выполняться.',
      },
      // A list of boxes. Its places are counted from 0.
      place: {
        title: (last) => `Места от 0 до ${last}`,
        road: (last) => `0–${last}`,
        no: (i, last) => `Места ${i} нет, последнее — ${last}.`,
        yes: (i) => `Место ${i} есть в списке.`,
        // count: how many places there are, from 3 to 7
        explain: (count, last) => {
          const inWords = { 3: 'трёх', 4: 'четырёх', 5: 'пяти', 6: 'шести', 7: 'семи' }[count];
          return `У бегуна есть номер места — жирная цифра под коробкой. Счёт идёт с 0, поэтому последнее из ${inWords} мест — ${last}.`;
        },
      },
      // Two numbers on every runner, and their sum
      sum: {
        title: 'В сумме 255 или меньше',
        road: 'до 255',
        no: (a, b, sum) => `${a} + ${b} = ${sum}, это больше 255.`,
        yes: (a, b, sum) => `${a} + ${b} всего ${sum}.`,
        explain: 'У каждого бегуна два числа. u8 доходит до 255: если a + b больше, оно не поместится.',
      },
      // Two numbers on every runner. In the code they are called low and high.
      order: {
        title: 'Первое не больше второго',
        road: 'low, high',
        no: (a, b) => `${a} больше ${b}.`,
        yes: (a, b) => `${a} меньше ${b}.`,
        equal: (a) => `${a} и ${a} равны — так можно.`,
        explain: 'У каждого бегуна два числа, low и high. ≤ пропускает равные.',
      },
      // Two jokes: a rule that nobody can keep, and one that everybody keeps. Ra says “after” when the wave is over.
      nobody: {
        title: 'Меньше 0',
        road: '< 0',
        no: (x) => `${x} не меньше 0. Никто не меньше 0.`,
        explain: 'Подумай, прежде чем нажать. Кто тут вообще может пройти?',
        after:
          'Никто не смог пройти. Правило, которое нельзя выполнить, бесполезно — даже с идеальным доказательством.',
      },
      everybody: {
        title: '255 или меньше',
        road: 'до 255',
        yes: (x) => `${x} подходит. u8 никогда не бывает больше 255.`,
        explain: 'Подумай, прежде чем нажать. x — это u8, то есть от 0 до 255.',
        after: 'Пройти может каждый: u8 никогда не больше 255. Это правило ничего не требует.',
      },
    },

    // Big words that fly up from a runner. One or two short words. points: a number such as 60
    pops: {
      close: (points) => `Впритык! +${points}`,
      saved: (points) => `Уф! +${points}`,
      // One hit has knocked over two runners, or more
      double: (points) => `Дубль! +${points}`,
      strike: (points) => `Страйк! +${points}`,
      // A good one was tapped
      oops: 'Ой!',
      // The lazy helper, who always does only just enough, has crossed
      lazy: (points) => `Сойдёт! +${points}`,
      // The proof sends n bad ones home
      turnBack: (n, points) =>
        plural('ru', n, {
          one: `${n} назад! +${points}`,
          few: `${n} назад! +${points}`,
          many: `${n} назад! +${points}`,
          other: `${n} назад! +${points}`,
        }),
    },

    // What Ra says in her bubble. At most about 80 letters.
    say: {
      // The first two runners of the very first game are always 42 and 3, and the rule is “smaller than 10”.
      stop42: { tap: 'Останови 42! Нажми на него.', keys: 'Останови 42! Жми ↓.' },
      let3Cross: 'Да! Теперь 3. Оно меньше 10 — пусть проходит.',
      keep3: 'Нет, пропусти 3! Оно меньше 10.',
      lessonDone: 'Отлично! Каждый удар даёт мне время написать доказательство. Лови плохих!',

      // At the start of each of the five waves
      waves: [
        'Нажимай на всех, кто нарушает правило!',
        'Лови их на жёлтой полосе — будет больше очков!',
        'Сбитый бегун валит нарушителей за собой.',
        'Смотри на последнюю цифру.',
        'Осторожно, некоторые меняют полосу.',
      ],

      // The proof
      proofAsGift: 'Доказательство готово! А вот и они…',
      tooMany: { tap: 'Слишком много! Жми «Докажи!».', keys: 'Слишком много! Жми пробел.' },
      proofReady: { tap: 'Доказательство готово. Жми «Докажи!»!', keys: 'Доказательство готово. Жми пробел!' },
      proofStillReady: {
        tap: 'Доказательство всё ещё готово. Жми «Докажи!»!',
        keys: 'Доказательство всё ещё готово. Жми пробел!',
      },
      proved: 'Доказано! Через новый «if» пройдут только верные. Нажимай на них за бонус!',

      // Mistakes. number: what stands on the runner, such as 9.
      sorry: (number, why) => `Ой, ${number}! ${why}`,
      unchecked: (why) => `Мост не проверяет. ${why}`,
      // Somebody holds an umbrella over the number
      hidden: 'Подожди! Я пока не вижу число.',

      // The lazy helper has crossed. It is slow, and its number is the last one that is allowed.
      lazy: (points) => `Этот тихоня проходит по правилу. ${points} очков за терпение!`,
      // The list on the sign gets shorter. last: its last place now
      boxesFell: (last) => `Коробки упали! Теперь последнее место — ${last}.`,

      // At the end of a wave: one of these three, or didNotLook if there was a proof
      wellDone: ['Молодец!', 'Отлично!', 'Мост на месте!'],
      didNotLook: 'Видишь? Я даже не глянула ни на одного.',
      mendedPlank: 'Я починила тебе доску.',
      mendedCracks: 'Я заделала трещины.',
      // After an endless round without a mistake
      mendedRound: 'Без ошибок! За это я кое-что починила.',

      // The big stampede: 256 runners, and 56 of them may not cross
      allAtOnce: 'Все 256 сразу! Быстрее, нажимай!',
      smallerThan200: (x) => `${x} меньше 200!`,
      stop: (caught) => `Стоп! Поймано ${caught} из 56. Вручную не успеть. Докажи!`,
      openRoad: 'Доказано! «if» отправляет лишних домой. Следить не нужно.',
    },

    // The cards between the waves. Words in <code> are code and stay as they are.
    cards: {
      // Before a wave. The title of this card is the rule, and “over” stands above it.
      sign: {
        over: 'Мосту нужно',
        // Next to two runners: one that may cross, and one that has to be tapped
        mayCross: 'Можно',
        tapIt: 'Нажми!',
        keys: 'Клавиши: ← ↓ → бьют первого на полосе. Пробел — «Докажи!».',
        go: 'Вперёд!',
      },
      pause: {
        title: 'Пауза',
        rules: 'Нажимай на бегунов, нарушающих правило. На жёлтой полосе дают больше очков. Ошибка трескает доску.',
        proof: 'Каждый удар даёт Ra время на доказательство. Когда готово — жми «Докажи!».',
        keys: 'Клавиши: ← ↓ → бьют первого на полосе. Пробел — «Докажи!», P — пауза.',
        goOn: 'Дальше',
        stop: 'Закончить игру',
      },
      // The last plank is gone
      lost: {
        title: 'Мост рухнул',
        // why: a whole sentence from the rules above
        tappedGoodOne: (why) => `Ты задел верное число. ${why}`,
        again: (wave) => `Повторить волну ${wave}`,
        back: 'В начало',
        // In the endless rounds
        newBest: (round) => `Новый рекорд! Ты дошёл до раунда ${round}.`,
        // missing: how many points were missing. points: the same number as it is written, such as 1 250
        notBest: (round, missing, points) =>
          plural('ru', missing, {
            one: `Ты дошёл до раунда ${round}. Ещё ${points} очко — и новый рекорд!`,
            few: `Ты дошёл до раунда ${round}. Ещё ${points} очка — и новый рекорд!`,
            many: `Ты дошёл до раунда ${round}. Ещё ${points} очков — и новый рекорд!`,
            other: `Ты дошёл до раунда ${round}. Ещё ${points} очка — и новый рекорд!`,
          }),
        playAgain: 'Сыграть ещё',
      },

      // The big stampede: before it, when the program doesn’t build, when it does, and after it
      big: {
        ready: 'Отлично получается! Но u8 бывает любым от 0 до 255, и сейчас все 256 побегут <strong>сразу</strong>.',
        start: 'Пусть бегут!',
      },
      fail: {
        stamp: 'Не собирается',
        why: '<code>cross</code> требует <code>x &lt; 200</code>, и вызывающий должен это гарантировать. <code>stampede</code> не требует: она берёт любой x. Сборка падает — программа даже не запустится.',
        check: 'Сначала проверь через «if»',
      },
      builds: {
        stamp: 'Собирается',
        why: 'Внутри <code>if</code> число x всегда меньше 200. Этого достаточно: доказательство срабатывает один раз на все 256 чисел, ещё до старта.',
        open: 'Открывай дорогу!',
      },
      end: {
        title: 'Все 200 прошли!',
        // How the five waves went. watched: how many runners came. missed: bad ones that got through. stopped: good ones that were tapped
        missed: (watched, missed) => {
          const runners = plural('ru', watched, {
            one: `${watched} бегуном`,
            few: `${watched} бегунами`,
            many: `${watched} бегунами`,
            other: `${watched} бегунами`,
          });
          const badOnes = plural('ru', missed, {
            one: `${missed} нарушителя`,
            few: `${missed} нарушителей`,
            many: `${missed} нарушителей`,
            other: `${missed} нарушителей`,
          });
          return `Ты вручную проследил за ${runners} и пропустил ${badOnes}.`;
        },
        stopped: (watched, stopped) => {
          const runners = plural('ru', watched, {
            one: `${watched} бегуном`,
            few: `${watched} бегунами`,
            many: `${watched} бегунами`,
            other: `${watched} бегунами`,
          });
          const goodOnes = plural('ru', stopped, {
            one: `${stopped} правильного`,
            few: `${stopped} правильных`,
            many: `${stopped} правильных`,
            other: `${stopped} правильных`,
          });
          return `Ты вручную проследил за ${runners} и не пропустил плохих, но остановил ${goodOnes}.`;
        },
        perfect: (watched) => {
          const runners = plural('ru', watched, {
            one: `${watched} бегуном`,
            few: `${watched} бегунами`,
            many: `${watched} бегунами`,
            other: `${watched} бегунами`,
          });
          return `Ты вручную проследил за ${runners} и ничего не пропустил. Глаз-алмаз!`;
        },
        // How the big stampede went. caught: how many of the 56 bad ones were hit. rest: how many the “if” sent home
        caughtAll: 'В последнем раунде ты поймал даже всех 56 нарушителей. Вот это да! Но с «if» так мучиться не надо.',
        caughtSome: (caught, rest) =>
          `В последнем раунде ты поймал ${caught} из 56 нарушителей. Остальных ${rest} отправил домой «if» — и никто не следил.`,
        caughtNone: 'В последнем раунде «if» отправил всех 56 нарушителей домой — и никто не следил.',
        // lastRound: one of the three texts above
        proof: (lastRound) =>
          `${lastRound} Ra доказала всё ещё до старта. То же доказательство сработало бы и для миллиардов бегунов.`,
        inARow: 'Подряд больше всего',
        keepGoing: 'Дальше',
        learn: 'Учить Rattle',
      },

      // The endless rounds: two signs to choose from
      pick: {
        over: (round) => `Раунд ${round}`,
        title: 'Какой знак выберешь?',
        // Only in the first round
        faster: 'Каждый раунд быстрее. За раунд без ошибок я чиню доску.',
        normal: 'Обычные очки',
        double: 'Двойные очки',
        stop: 'Хватит',
      },

      // Names of numbers on the last cards
      score: 'Счёт',
      bestScore: 'Лучший счёт',
    },

    // A button that copies a short text for friends
    copy: {
      button: 'Скопировать результат',
      done: 'Скопировано',
      failed: 'Не удалось скопировать',
      // number: what stands on the runner that broke the last plank
      lost: (score, round, number) =>
        `У меня ${score} очков и раунд ${round} в Stampede! Подвело число ${number}. Сможешь лучше?`,
      won: (watched, missed) =>
        `В Stampede! я проследил за ${watched} бегунами и пропустил ${missed}. Доказательство не следило ни за одним и не пропустило никого.`,
    },
  },
};
