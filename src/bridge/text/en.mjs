// All words of the page "Five languages, one bridge", in English.
// To translate the page, copy this file to fr.mjs (or ar, ja, …) and change what stands between the quotes.
//
// - Some texts contain tags, such as <a href="guide">its guide</a> or <br>. Leave the tags, translate the words.
// - ${…} is a number or a name that the page fills in. It may stand anywhere in your sentence.
// - Quotes inside a text: “these” or the ones of your language, never the straight " because it ends a text too early.
// - These stay as they are: the names of the languages, code, and what the programs print
//   (undefined, IndexError, panicked, 1234).
// - Where five texts belong to five languages, they are called ts (TypeScript), py (Python), rs (Rust), c (C), ra (Rattle).
import { plural } from '../../shared/plural.mjs';

export default {
  // in the browser's tab and in search results
  title: 'Five languages, one bridge',
  description: 'Send five programming languages across a bridge with a missing plank and watch what each one does.',
  // read aloud: the name of the menu with the other languages of this site
  language: 'Language',
  // read aloud: five buttons, one for each programming language
  chooseLanguage: 'Choose a language',

  // The bridge with the missing plank, at the top of the page
  bridge: {
    title: 'Five programming languages walk onto a bridge',
    intro:
      'The bridge is a list of five things, one on each plank. Pick a plank, or slide along them, and watch. There is no plank 6.',
    // stands under the title on phones, in place of the text above. Keep it short: at most 70 letters
    shortIntro: 'The bridge is a list of five things. There is no plank 6.',
    rattle:
      'The new one is Rattle. There, you must prove that the code does what it promises, or it never becomes a program.',
    // stands in front of the six planks, which are buttons with the numbers 1 to 6
    sendEveryone: 'Send everyone to plank',
    hint: 'Slide along the planks, or swipe the picture.',
    realLife:
      'This happens in real life. In 2014 a bug called <a href="heartbleed">Heartbleed</a> did what C does here: it read past the end of its data. It let attackers pull passwords and secret keys out of web servers without leaving a trace.',

    // read aloud for the planks 1 to 5, and for the sixth
    plank: (n) => `Plank ${n}`,
    missingPlank: 'Plank 6, missing',

    // The walkers go to a plank that is there, 1 to 5. Rattle has to prove it first
    found: (n) => `Plank ${n} is there. No trouble at all.`,
    foundWithProof: (n) => `Proved that plank ${n} exists, then crossed. Same answer, later start.`,

    // The walkers go to plank 6. Each text has room for about 130 letters
    missing: {
      ts: 'Strolls on over thin air. No error. It just says “nothing here”, and whatever uses it next quietly goes wrong.',
      py: 'Falls, and a net catches it. You find out while the program runs.',
      rs: 'Slams on the brakes and stops. You find out while the program runs.',
      c: 'Sleepwalks into the house next door and takes what it finds. No error.',
      ra: '“Is there a plank 6? Prove it,” says the gate. Nobody can, so the program is never made.',
    },
    // what Rattle answers in large letters, where the others show undefined, IndexError, panicked and 1234
    wontBuild: 'Won’t build',

    // on a small wooden board over Rattle's gate, closed and open. The shorter the better: up to 9 letters fit in full size
    prove: 'Prove it',
    proved: 'Proved',

    // read aloud: one walker with its result, such as 30 or IndexError, and the sentence about it from above
    spoken: (name, result, sentence) => `${name}: ${result}. ${sentence}`,
    // read aloud: all five at once. value is what stands on plank n
    allFound: (n, value) => `Plank ${n}: all five come back with ${value}.`,
    allMissing: 'Plank 6: TypeScript, undefined; Python, IndexError; Rust, panicked; C, 1234; Rattle, Won’t build.',

    soundOn: 'Turn sound on',
    soundOff: 'Turn sound off',
  },

  // Five counters with little wheels of numbers. They are full, and one more walker comes
  counter: {
    title: 'The toll counter has run out of numbers',
    small:
      'A small counter stops at 255. C, Rust and Rattle use one here, and it is full. Python and TypeScript count much higher by default. Now one more walker comes.',
    big: 'Now everyone gets a big counter, set to 9,007,199,254,740,992. From this number on, TypeScript’s normal numbers can no longer count up by one.',

    // buttons, two next to each other also on a narrow phone: at most 20 letters
    add: 'Let one more in',
    again: 'Show that again',
    tryBig: 'Try a huge number',
    trySmall: 'Back to 255',

    waiting: 'Waiting at the gate.',
    // a sticker on Rattle's counter, at most 12 letters
    prove: 'Prove it',
    // in front of Rust's two counters: its test version and its finished version. At most 9 letters
    testVersion: 'Test',
    finishedVersion: 'Finished',

    // What each language does. The result stands behind its name: "Python: keeps counting"
    withSmall: {
      ts: { result: 'keeps counting', why: 'Its ordinary numbers go far past 255.' },
      py: { result: 'keeps counting', why: 'Its whole numbers never run out of room.' },
      rs: {
        result: 'it depends',
        why: 'Its test version stops with an error. Its finished version goes back to zero.',
      },
      c: { result: 'back to zero', why: 'The counter rolls over and nobody is told.' },
      ra: { result: 'won’t build', why: 'There is no room for one more, so the program is never made.' },
    },
    withBig: {
      ts: { result: 'didn’t move', why: 'This number and the next one look the same to it. No error.' },
      py: { result: 'correct', why: 'Its numbers grow as big as they need to.' },
      rs: { result: 'correct', why: 'With a bigger counter.' },
      c: { result: 'correct', why: 'With a bigger counter.' },
      ra: { result: 'correct', why: 'With a bigger counter, after proving that the sum fits.' },
    },
    named: (name, result) => `${name}: ${result}`,
    // read aloud, five of these in a row
    spoken: (name, result) => `${name}: ${result}.`,
  },

  // Two cacti with the numbers 3 and 7. The crown belongs to the bigger one, but the code has a mistake
  judge: {
    title: 'Nothing crashes, and the answer is wrong',
    wrong:
      'The job is to crown the bigger number. Here x is 3 and y is 7, but the code says: if x is smaller than y, answer x. Oops. Somebody swapped the two answers. Drag the crown to the other cactus to fix it.',
    right:
      'The job is to crown the bigger number. Here x is 3 and y is 7, and now the code says: if x is smaller than y, answer y. The crown sits on the 7. Drag it back to see the mistake again.',
    // two buttons
    withMistake: 'With the mistake',
    corrected: 'Corrected',
    // read aloud: what the drawing shows
    drawing: 'Two cacti, a small one labelled 3 and a tall one labelled 7, and a gold crown.',

    // The five languages are the judges. Each holds up a sign with 3 or 7, and Rattle one with No. Very short: 2 or 3 letters
    no: 'No',
    // read aloud: what is on the sign of a judge
    sign: (name, answer) => `${name} holds up: ${answer}`,
    wrongVerdict:
      'Four judges crown the small one. The program ran, nothing crashed and nobody was warned. Only Rattle refuses. Somebody had written down a promise, “the answer is the larger number”, and the code breaks it.',
    rightVerdict:
      'Swap the two answers back and all five agree on 7. Rattle checks the code against the promise again, and this time the program gets made.',
  },

  // A sky of 65,536 stars, and one of them is the bug.
  // tests is how many stars are checked, as a number. tests.toLocaleString('en') writes 1234 as 1,234:
  // put the letters of your language there, and also in plural('en', …) and in share.
  stars: {
    title: 'One of these 65,536 stars is a bug',
    intro:
      'Each star is one pair of numbers you could give to that little piece of code, from 0 and 0 up to 255 and 255. This time it is right for every pair except one. A test checks one star. Rub the sky to test the stars you touch, and try to find it.',
    // four buttons. Three of them stand next to each other, also on phones: at most 16 letters
    oneTest: 'Run 1 test',
    hundredTests: 'Run 100 tests',
    prove: 'Prove it',
    again: 'Hide a new bug',
    // read aloud: what the drawing shows
    drawing: 'A night sky with 65,536 stars. Each star stands for one possible pair of inputs.',

    noTests: 'No tests run yet.',
    newBug: 'A new bug is hiding. No tests run yet.',
    // how much of the sky is checked: 0.0015%, 0.15% or 12.5%. digits is how many stand behind the point
    share: (part, digits) =>
      part.toLocaleString('en', { style: 'percent', minimumFractionDigits: digits, maximumFractionDigits: digits }),
    // one star was tested. It stands for the numbers x and y, and answer is the bigger one
    oneTested: (x, y, answer, tests, share) =>
      `The bigger of ${x} and ${y}? It said ${answer}. Correct. You have checked ${tests.toLocaleString('en')} of 65,536, or ${share}.`,
    hundredTested: (tests, share) =>
      `100 random tests, all correct. You have checked ${tests.toLocaleString('en')} of 65,536, or ${share}. The bug is still out there.`,
    // while somebody rubs the sky, always more than one
    rubbed: (tests, share) =>
      plural('en', tests, {
        one: `1 test, correct. That is ${share} of the sky. The bug is still out there.`,
        other: `${tests.toLocaleString('en')} tests, all correct. That is ${share} of the sky. The bug is still out there.`,
      }),
    found: (tests) =>
      plural('en', tests, {
        one: 'Found it by luck after 1 test!',
        other: `Found it by luck after ${tests.toLocaleString('en')} tests!`,
      }),
    // comes behind the sentence above when it went quickly
    unlikely: 'The odds were very much against you.',
    // on a small sign next to the bug, in two lines. wrong is the smaller number
    bug: (x, y, wrong) => `The bigger of ${x} and ${y}?<br>It said ${wrong}. Wrong!`,
    proving: 'Proving: every star at once.',
    proofFails:
      'The proof fails, so the program is never made. A computer could also try all 65,536 stars in a blink, but bigger numbers make far too many. A proof covers them all. The hard part: somebody had to write the promise and the proof.',
  },

  // A table: three mistakes, and when each language tells you about them
  when: {
    title: 'When do you find out?',
    intro:
      'The same three mistakes, sorted by the moment somebody tells you about them. The bad number only turns up while the program is running, like your pick of plank.',
    // the four columns
    mistake: 'The mistake',
    before: 'Before it runs',
    during: 'While it runs',
    never: 'Nobody tells you',
    // the same three, read aloud in front of each box
    spokenBefore: 'Before it runs:',
    spokenDuring: 'While it runs:',
    spokenNever: 'Nobody tells you:',
    // the three rows
    plank: { title: 'The missing plank', text: 'Asking for item 6 in a list of five.' },
    counter: {
      title: 'The full counter',
      text: 'Adding 1 to 255. Python and TypeScript simply count on to 256, so it is no mistake there.',
    },
    crown: {
      title: 'The wrong crown',
      text: 'Code that runs perfectly and picks the smaller number. Rattle catches it only because somebody wrote the promise down. A test could catch it in the others, but here nobody wrote one.',
    },
    // in small letters under the name Rust
    testVersion: 'test version',
    finishedVersion: 'finished version',
    // stands alone in a box where no language belongs
    noOne: 'No one',
    others:
      'We picked three mistakes that usually slip past. TypeScript and Rust do catch many others before the program runs, such as mixing up text and numbers. And if you type the bad number straight into the code, Rust refuses to build it too.',
    honest:
      'We ran all five languages ourselves. For Rattle, we built its compiler from Anthropic’s source and gave it the three mistakes. It refused each one. Rattle is made by Anthropic.',
  },

  // What Rattle costs, and the same small program in five languages
  price: {
    title: 'So why isn’t everyone using Rattle?',
    intro:
      'Because proof is work, and because Rattle is an experiment. Its makers say it has known holes, that they do not maintain it, and that nobody should use it for real products. Below is the code that picks the bigger number. The Rattle version is the example from its own guide, sorted here into its four parts.',
    // three large numbers with a text next to each. hours is the first number, the others are 1 and 0
    hours: '4–6 h',
    hoursText:
      'to build Rattle from source. You can skip that step with <a href="compiler">Rattlify’s download for x86-64 Linux</a>.',
    computersText:
      'kind of computer its programs run on: a 64-bit PC with Linux. No Windows, no Mac, no phones. The others run nearly everywhere.',
    packagesText:
      'public collections of ready-made parts, which programmers call packages. The other four have huge ones.',
    // over each piece of code, n is how many lines it has
    lines: (name, n) => plural('en', n, { one: `${name}, 1 line`, other: `${name}, ${n} lines` }),
    // next to the four parts of the code in Rattle. "larger" is a name in this code, so it stays in English
    parts: {
      code: 'The code',
      promise: 'The promise it makes',
      meaning: 'What “larger” means',
      proof: 'The proof that it keeps it',
    },
  },

  // Five cards at the end: what each language is good for
  pick: {
    title: 'Who should you send across?',
    intro:
      'Rattle is the only one here that stops all three mistakes before the program exists. The price: somebody has to write the promise and the proof, and Rattle is still only an experiment.',
    cards: {
      ts: 'Websites and web apps. It turns into JavaScript, which every browser runs, and it catches mix-ups while you type.',
      py: 'Scripts, data and AI. The quickest way from an idea to something that works.',
      rs: 'Fast software that has to stay safe, and that real people will use today.',
      c: 'Tiny devices, operating systems and the huge amount of code already written in it.',
      ra: 'Learning and trying things out. If AI writes the code, a proof can check it. Do not use it for real products.',
    },
  },

  footer: {
    start: 'Go to the start page',
    title: 'How this was checked',
    notes: [
      'We ran the mistakes for real on 18 December 2026, with Python 3.12, Node 24 (for TypeScript), Rust 1.100 and clang 19 (for C). The bad number came in from outside while each program was running. The results on this page are what came out. In C, reading past the end can do anything: here it returned the number stored next door, and on another day it might crash.',
      'We ran Rattle for real on 29 December 2026, with a compiler that we built from Anthropic’s source. We wrote each of the three mistakes as a small program in Rattle. The compiler refused all three, and it built each one once the mistake was put right. <a href="checked">The report</a> has the compiler’s own words. The rest of what this page says about Rattle comes from <a href="guide">its guide</a>, <a href="reference">its reference</a> and <a href="trust">its list of what you have to trust</a>.',
      'Everything here uses each language’s built-in settings. Stricter options exist. TypeScript can flag missing list items before the program runs, and the settings file it writes for new projects now switches that on. The tools that build C have checking modes. Rust’s test version (debug) stops at a full counter, and its finished version (release) can be told to do the same.',
      'Rattle also has a looser, Rust-like mode. There, a missing list item or a full counter only stops the program while it runs.',
      'Separate proof tools exist for Rust (Verus, Kani) and for C (Frama-C).',
      'A proof covers only what somebody wrote down. If the promise is wrong, the proven program is wrong too.',
      'This page is unofficial. Anthropic, the company that makes Rattle, didn’t make or check it.',
    ],
  },
};
