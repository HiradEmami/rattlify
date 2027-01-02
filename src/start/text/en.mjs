// The words of the start page. Names stay as they are in every language: Rattle, Stampede!, Anthropic.
// Change 'en' in plural('en', …) to your language. For digits such as ۶۵, write n.toLocaleString('fa') instead of n.
import { plural } from '../../shared/plural.mjs';

export default {
  // What a screen reader calls the menu with the other languages
  language: 'Language',
  // The button with the little tree, from 1 December to 6 January. Only a screen reader says it.
  christmas: 'Christmas decorations',
  projects: {
    mac: 'Build native Mac apps with Rattle (beta).',
    heading: 'Open-source Rattle projects',
    compiler: 'Explore the community compiler and find prebuilt versions.',
    packages: 'Find packages for your project and manage dependencies.',
    editor: 'See which proofs still need work without leaving your editor.',
    exercises: 'Fix small programs and prove they do what they promise.',
    more: 'More on <bdi>Awesome Rattle</bdi>',
  },
  community: {
    invite: 'Enjoyed Rattlify? A star helps other learners find it.',
    star: 'Star on GitHub',
    follow: 'Follow HiradEmami',
  },

  // For the browser's tab and for search engines
  title: 'Meet Rattle',
  description:
    'Rattle is a programming language that only builds your program once its promises are proved. Watch it cross a bridge with four other languages, stop a stampede of numbers, or learn it in a free course.',

  // The first screen. All of it has to fit without scrolling, so keep it about as short as in English.
  first: {
    // The very big letters, best not more than 15. On a phone they break into two lines.
    heading: 'Meet Rattle',
    about: 'An unofficial guide to Rattle, Anthropic’s language for proving that code keeps its promises.',
    compiler: 'Compiler checks and download',
    bridge: 'Start with the bridge',
    how: 'How does it work?',
  },

  // The four pictures that lead to the pages.
  // title: one or two short words, best not more than 12 letters.
  // about: one or two short sentences, three lines in the picture.
  // short: two or three words, one line. A small screen shows it instead of "about".
  // go: the button, one word. A screen reader reads it together with the title: "Watch Bridge".
  tiles: {
    bridge: {
      title: 'Bridge',
      about: 'Five languages meet a missing plank. See what each one does.',
      short: 'A missing plank',
      go: 'Watch',
    },
    game: { title: 'Game', about: 'Stampede! Tap the numbers that break the rule.', short: 'Stampede!', go: 'Play' },
    // Its button is in "script", below. n: how many lessons the course has
    course: {
      title: 'Course',
      about: (n) =>
        plural('en', n, {
          one: `${n} short lesson for anyone who has written a little code before.`,
          other: `${n} short lessons for anyone who has written a little code before.`,
        }),
      short: (n) => plural('en', n, { one: `${n} short lesson`, other: `${n} short lessons` }),
    },
    cheatsheet: {
      title: 'Cheat sheet',
      about: 'Look things up, or print it as a poster or a mouse pad.',
      short: 'Look things up',
      go: 'Open',
    },
  },

  // Below the first screen
  introduction: {
    heading: 'How does it work?',
    // What stands in <span class="nb">…</span> moves to the next line together, if there is room for it
    steps: [
      {
        title: 'Somebody writes a promise',
        text: '“You get the larger of the two numbers.” It’s short, so a person can check that it asks for the right thing.',
      },
      {
        title: 'Somebody writes the code and the proof',
        text: 'That can be you or an AI. Both can get long, but nobody has to read every line.',
      },
      {
        title: 'The computer checks the proof',
        text: 'The proof shows that the code keeps the promise for every number. <span class="nb">A test only tries a few.</span>',
      },
    ],
    // Stands next to the name of the file, src/lib.rt
    example: 'Just a demo. The proof is in another file.',
    // The three addresses are filled in by the builder
    where: ({ bridge, game, puzzles }) =>
      `Rattle is an experiment, so don’t build real products with it yet. <strong>New here?</strong> Watch <a href="${bridge}">the bridge</a> first, and then play <a href="${game}">the game</a>, or solve <a href="${puzzles}">eight quiet puzzles</a>. The course and the cheat sheet are for writing Rattle yourself.`,
  },

  footer: 'This site is unofficial. Anthropic didn’t make or check it.',

  // What changes while you use the page
  script: {
    // The button of the course: before the first lesson, and for somebody who has already finished some
    learn: 'Learn',
    goOn: 'Continue',
    // Below the code in the introduction. The button breaks the code and repairs it again.
    proved: '✓ Proved. You get your program.',
    broken: '✗ The promise is broken. No program.',
    breakIt: 'Break the code',
    repairIt: 'Repair the code',
  },
};
