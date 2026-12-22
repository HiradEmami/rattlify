// The words of the puzzles. The names Rattle and Stampede! and the code in <code>…</code> stay as they are.
// The rules of the game are in rounds.js, under the same names as here. node tests/puzzles-rules.mjs checks that every
// sentence that a puzzle needs is there, and node tests/puzzles-rules.mjs show fr prints in French what the helper says
// and when.
//
// Change 'en' in plural('en', …) to your language. Lists of numbers are written as usual in your language, so Persian
// gets ۹ instead of 9. Write the numbers in your sentences in the same way: n.toLocaleString('fa') does it in a function.
import { plural } from '../../shared/plural.mjs';

export default {
  // What a screen reader calls the menu with the other languages
  language: 'Language',

  // For the browser's tab and for search engines
  title: 'Outsmart the lazy helper',
  description:
    'Eight quiet puzzles about promises. The lazy helper keeps every promise you ask for, with as little work as possible. Can you ask for the right ones?',

  heading: 'Outsmart the lazy helper',
  how: 'Eight quiet puzzles. The helper keeps every promise, with as little work as it can. Make it do the job right!',
  noScript: 'These puzzles need JavaScript, and it’s switched off in your browser.',

  // Only for screen readers: the row of numbers at the top, and the picture with the helper
  puzzles: 'Puzzles',
  answer: 'The helper’s answer',

  // After the last puzzle. The title is in "script", below.
  end: {
    text: 'When an AI writes the code and a computer checks the proof, one job is left for people: asking for the right thing. That’s what you have just practised.',
    course: 'Learn Rattle',
    bridge: 'Five languages, one bridge',
    again: 'Play again from the start',
  },

  footer: {
    fair: 'The helper knows a few tricks in every puzzle. Your browser really tries them on lots of small examples, the laziest first, and shows the first one that keeps all your promises.',
    game: 'Play Stampede!',
    start: 'Go to the start page',
  },

  // What appears while you play
  script: {
    // A puzzle by its number and its name: the title of the browser's tab, and the planks at the top for screen readers
    puzzle: (n, name) => `Puzzle ${n}: ${name}`,
    solvedPuzzle: (n, name) => `Puzzle ${n}: ${name}, solved`,
    count: (solved, all) => `${solved} of ${all} solved`,

    // Above a puzzle. The wish is what you want from the helper, in the quotation marks of your language.
    wish: (wish) => `<span class="who">You ask:</span> “${wish}”`,
    question: {
      usual: 'Which promises do you want?',
      youPromise: 'What do you promise in return?',
      youAreLazy: 'What do you type in?',
    },

    // The big button
    button: { ask: 'Ask the helper', type: 'Type it in', next: 'Next puzzle', finish: 'Finish' },

    // What the helper says before it answers. Its answers are with the puzzles, below.
    helper: {
      asleep: 'Zzz… Wake me when you’re ready.',
      ready: 'All right. Is that everything?',
      youPromise: 'I’m ready. What do you promise me?',
      youAreLazy: 'Your turn! How lazy can you be?',
      // in the puzzle about passwords
      pickOne: 'Pick one first!',
      lazier: 'Wow. That’s lazier than me!',
      tooMuchWork: 'The website says yes. But you call that lazy?',
      notAccepted: 'Ha, the website won’t let you in with that.',
      end: 'I give up. You think of everything!',
    },

    // The board below the picture
    board: {
      empty: 'Here you’ll see what you get.',
      lastAnswer: 'The last answer:',
      noPromise: 'You didn’t ask for a promise, so:',
      trick: 'Every promise is kept. But look:',
      stuck: 'Nobody can do this',
      tryAgain: 'Try again',
      notLazy: 'Not lazy enough',
      solved: 'Solved! Now the helper has to do it right.',
      solvedLazily: 'Solved! As lazy as it gets.',
      end: 'One trick is left',
      // a row, after "The answer"
      impossible: 'impossible',
      refused: 'I don’t take this list',
      // the name of a row, as "Your list" and "The answer"
      wanted: 'You wanted',
    },
    promisedTooMuch: 'You promised too much. Now the helper may refuse a perfectly good list.',
    // promises: one or two of the promises below, without the full stop
    onlyNeeded: (promises) => `You only needed ${promises.map((promise) => `“${promise}”`).join(' and ')}.`,
    notNeeded: (promise) => `You didn’t need “${promise}”. The rest is enough.`,
    seeTrick: 'Do you want to see a trick? Take away a promise that you needed and ask again.',
    seeTrickOfYours: 'Do you want to see a trick? Promise one more thing and ask again.',
    // lesson: the title of a lesson, as a link
    more: (section, lesson) => `More in the course, section ${section}: ${lesson}`,

    // Only for screen readers: everything that has changed, as one text
    aloud: { helper: (sentence) => `The helper says: ${sentence}`, row: (name, value) => `${name}: ${value}.` },

    // Between the things in a list: 3, 9, 4. In Arabic and Persian it is '، ' and in Chinese and Japanese '、'.
    comma: ', ',
    // A list with nothing in it: "Your list: nothing", "Phone: nothing". In the sixth puzzle: "Your list: empty"
    nothing: 'nothing',
    empty: 'empty',

    // The eight puzzles. In each of them:
    //   about       The beginning of every promise below it: "The answer: It is one of the numbers in the list."
    //   brought     The name of the row that shows what you bring, such as your list.
    //   got         The name of the row with the helper's answer. Both names best have no word with more than 12 letters.
    //   promises    What you can ask for. One sentence each, and short: they are buttons.
    //   ways        What the helper says when it has found a way to keep your promises. It is lazy, cheeky and friendly.
    //   impossible  What it says when nobody could keep that promise.
    //   learnt      What you learn from the puzzle.
    //   short       The same as one short rule, for the list at the end.
    //   word        What it has to do with Rattle.
    rounds: {
      biggest: {
        name: 'The biggest number',
        wish: 'My list has numbers up to 1,000. Which one is the biggest?',
        about: 'The answer:',
        brought: 'Your list',
        got: 'The answer',
        promises: {
          atLeast: 'It is at least as big as every number in the list.',
          inList: 'It is one of the numbers in the list.',
          bigger: 'It is bigger than every number in the list.',
        },
        ways: {
          zero: 'Zero. I always say zero.',
          million: 'A million! That beats everything in your list.',
          first: 'I just read out the first number. It’s in the list!',
          honest: 'Fine. I’ll look through the whole list.',
        },
        impossible: { bigger: 'Bigger than all of them, and also one of them? Nobody can do that.' },
        learnt:
          'One promise stops the answer from being too small. The other stops it from being made up. You need both halves.',
        short: 'Ask for both halves: not too small, and not made up.',
        word: 'In Rattle, a promise about the answer is called <code>ensures</code>.',
      },

      order: {
        name: 'Put it in order',
        wish: 'Put my list in order, from small to big. It has whole numbers from 0 to 1,000.',
        about: 'The new list:',
        brought: 'Your list',
        got: 'The new list',
        promises: {
          inOrder: 'It goes from small to big.',
          asLong: 'It is as long as the old list.',
          hasAll: 'It has every number that was in the old list.',
          sameNumbers: 'It has the same numbers as the old list, and each one as many times.',
        },
        ways: {
          untouched: 'Here’s your list back. I didn’t touch it.',
          nothing: 'An empty list. Nothing in it is in the wrong order!',
          zeros: 'Only zeros. As long as yours, and in perfect order.',
          upToThousand: 'Here are all the numbers up to a thousand. Yours are in there somewhere.',
          repeatLast: 'Something was in there twice. I forget what, so I repeated the last one.',
          honest: 'Fine. I’ll really sort it.',
        },
        learnt:
          '“In order” says nothing about what is in the list. “The same numbers, each one as many times” is the half that people forget.',
        short: 'Say what has to be in it, and not only how it looks.',
        word: 'This is a famous trap, and the course has a whole lesson on it.',
      },

      guest: {
        name: 'The guest list',
        wish: 'Find a name on the guest list. Tell me its number, or say ‘not there’.',
        about: 'The answer:',
        brought: 'You look for',
        got: 'The answer',
        // Four short first names, in alphabetical order
        names: { ana: 'Ana', ben: 'Ben', cleo: 'Cleo', dora: 'Dora' },
        // After "You look for". names: such as "Ana, Ben, Cleo"
        search: (name, names) => `${name}, in the list ${names}`,
        searchNobody: (name) => `${name}, in the list with nobody on it`,
        // After "The answer"
        place: (n) => `number ${n}`,
        notThere: '“not there”',
        promises: {
          hit: 'If it is a number, the name has that number on the list.',
          miss: 'If it is “not there”, the name isn’t on the list.',
          alwaysNumber: 'It is always a number, and never “not there”.',
        },
        ways: {
          notThere: 'Not there. I didn’t even look.',
          numberOne: 'Number 1. Everybody is number 1!',
          honest: 'Fine. I’ll read the list from top to bottom.',
        },
        impossible: {
          alwaysNumber:
            'And if the name isn’t on the list? Then no number is right, and you won’t let me say “not there”.',
        },
        learnt: 'There are two kinds of answer here, a number and “not there”. Each kind needs a promise of its own.',
        short: 'Every kind of answer needs a promise of its own.',
        word: 'An official Rattle example has exactly these two promises. They are called <code>hit</code>, for found, and <code>miss</code>, for not found.',
      },

      password: {
        name: 'Your turn to be lazy',
        wish: 'A website wants a password from you. Do only as much as you have to!',
        given: 'The password has to have:',
        // The rules of the website. A password with all four opens the door.
        promises: {
          long: 'at least 8 characters',
          capital: 'a capital letter',
          number: 'a number',
          sign: 'a sign, like ! or ?',
        },
        // The passwords to choose from, and what the board says about them. "short" and "goats" must break a rule,
        // "hard" and "common" must keep all four: the test of the rules checks it.
        picks: {
          short: { password: 'Aa1!', says: 'Lazy, but too short.' },
          hard: {
            password: 'qT7!vR2?xM9',
            says: 'It has all four things. But who can remember that? Far too much work for a lazy helper.',
          },
          // A password that thieves try first in your language
          common: {
            password: 'Password1!',
            says: 'It has all four things, and it’s one of the first that a thief would try.',
          },
          // Five silly words, without a capital letter, a number or a sign. An accent is fine, an apostrophe is a sign.
          goats: {
            password: 'seven purple goats play chess',
            says: 'That one is really hard to guess! But it has no capital letter, no number and no sign.',
          },
        },
        learnt:
          'These rules are too weak and too strict at the same time. They let “Password1!” in, and they keep out the goats that play chess, which are much harder to guess.',
        short: 'A bad rule is still bad when it is kept.',
        word: 'A proof only shows that a promise was kept. Whether it was the right promise is up to you.',
      },

      bill: {
        name: 'Split the bill',
        // You may use another currency, but it has to be the same everywhere in this puzzle
        wish: 'Split a bill between friends as fairly as you can. Whole dollars, no cents.',
        about: 'What each friend pays, in whole dollars:',
        brought: 'The bill',
        got: 'They pay',
        // After "The bill", friends: 1 to 5. And after "They pay": $4, $3, $3
        sum: (dollars, friends) =>
          plural('en', friends, {
            one: `$${dollars} for ${friends} friend`,
            other: `$${dollars} for ${friends} friends`,
          }),
        dollars: (n) => `$${n}`,
        promises: {
          sum: 'All of them together are exactly the bill.',
          equal: 'Everybody pays exactly the same.',
          near: 'The highest and the lowest are at most $1 apart.',
          notNegative: 'Nobody pays less than $0.',
        },
        ways: {
          nobody: 'Nobody pays anything. Very fair!',
          firstFriend: 'The first friend pays for everyone. Done.',
          honest: 'Fine. I’ll share it out properly.',
        },
        impossible: { equal: 'Three friends, $10, all the same, and no cents? Nobody can do that.' },
        learnt:
          'A promise can also be too strict. “Exactly the same” sounds fairer, but then three friends can never make $10 in whole dollars.',
        short: 'Don’t ask for what nobody can do.',
        word: 'You needed two promises at the same time. In Rattle you can join them with <code>×</code>, which means “and”.',
      },

      empty: {
        name: 'Your side of the deal',
        wish: 'And now the biggest number of any list, even of an empty one.',
        given:
          'This time the helper’s promises are fixed: the answer is one of the numbers in the list, and at least as big as all of them.',
        about: 'Your list:',
        brought: 'Your list',
        got: 'The answer',
        // Here you promise something to the helper
        promises: {
          single: 'It has at most one number.',
          some: 'It has at least one number.',
          sorted: 'It is in order, from small to big.',
        },
        ways: {
          onlyOne: 'Only one number in it? Then that’s the biggest.',
          readLast: 'Already in order? Then I only read the last one.',
          honest: 'Fine. Bring me any list with something in it.',
        },
        impossible: {
          single: 'An empty list has at most one number too. And still no biggest one!',
          sorted: 'An empty list is in order too. And it still has no biggest number!',
          otherwise:
            'What is the biggest number in an empty list? There isn’t one! You have to promise me something first.',
        },
        learnt:
          'Sometimes the helper can only keep its promise if you promise something too. But promise only what it needs, or it may refuse a perfectly good list.',
        short: 'Sometimes you have to promise something too.',
        word: 'In Rattle, the promise of the one who asks is called <code>requires</code>.',
      },

      photos: {
        name: 'Move my photos',
        wish: 'Move my photos from my phone to my laptop.',
        // The promises go on after this, so in English they begin with a small letter
        about: 'Afterwards:',
        brought: 'Before',
        got: 'Afterwards',
        // What is on the photos. "foot" is the helper's own photo.
        names: { beach: 'beach', cat: 'cat', birthday: 'birthday', snow: 'snow', foot: 'my foot' },
        // phone and laptop: such as "beach, cat", or "nothing"
        places: (phone, laptop) => `Phone: ${phone}. Laptop: ${laptop}.`,
        promises: {
          arrived: 'the laptop has every photo that was on the phone.',
          stays: 'the phone still has all its photos.',
          gone: 'there are no photos on the phone any more.',
          kept: 'the laptop still has every photo that it had before.',
          nothingNew: 'nobody has added a new photo.',
        },
        ways: {
          nothing: 'I did nothing. Everything is where it was.',
          deleted: 'I deleted them all. Your phone is nice and empty!',
          copied: 'I copied them. They’re still on your phone as well.',
          replaced: 'One click, and your photos replaced everything on the laptop.',
          extraPhoto: 'All moved! Oops, I also took a photo of my foot.',
          honest: 'Fine. I’ll carry them over one by one.',
        },
        impossible: { stays: 'All photos still on the phone, and no photos on the phone? Nobody can do that.' },
        learnt:
          'When something changes, say how it looks afterwards, and also what has to stay the way it was. Nobody thinks of the birthday photos until they’re gone.',
        short: 'Say what has to stay the way it was.',
        word: 'In Rattle, these two moments are called <code>old</code> and <code>new</code>.',
      },

      twice: {
        name: 'Twice as much',
        wish: 'I’ll give you a whole number. Give me twice as much.',
        about: 'The answer:',
        brought: 'Your number',
        got: 'The answer',
        promises: {
          two: 'For 2, it is 4.',
          even: 'For every number, it is even.',
          ten: 'For 10, it is 20.',
          every: 'For every number, it is that number plus itself.',
          hundred: 'For 100, it is 200.',
        },
        // numbers: the ones that you have asked about, one of 2, 10 and 100 for "always", and two or three for "byHeart"
        ways: {
          zero: 'Zero. I always say zero.',
          always: ([number]) => `I always say ${2 * number}. That’s right for ${number}!`,
          byHeart: (numbers) =>
            `I learnt the answers by heart: ${numbers.map((n) => `${n} is ${2 * n}`).join(', ')}. Anything else is 0.`,
          honest: 'Every number? I can’t learn that by heart. Fine, I’ll do the sum.',
        },
        learnt:
          'However many numbers you try, the helper learns those answers by heart. Against the right promise about every number, that doesn’t help any more.',
        short: 'Say it for every number, and not just for a few.',
        word: 'To try a few numbers is called testing. A proof covers them all, and that is what Rattle asks for.',
      },
    },

    end: {
      title: 'You outsmarted the lazy helper',
      // The helper speaks
      trick: 'I could simply never answer. In Rattle, the mark <code>#[total]</code> stops that too.',
    },
  },
};
