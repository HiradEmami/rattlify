// The words of the course: the frame around the lessons, the overview, and what the page says when you click.
// The lessons themselves are in ../lessons/en/, one file for each.
//
// To translate: copy this file to fr.mjs (or your language), translate what stands between the quotes, and change 'en'
// in plural('en', …) and toLocaleString('en') to your language. Leave the names before the colons, everything in ${…},
// the tags <…>, and links such as href="page:puzzles" as they are. <code>…</code> is code and is never translated.
import { plural } from '../../shared/plural.mjs';

export default {
  title: 'Learn Rattle',
  description:
    'A free course in Rattle, the programming language whose build fails until your promises are proved. For beginners, with exercises and quizzes.',
  // The name of the menu with all languages, for people who listen to the page
  language: 'Language',

  // The bar at the top. It has little room on a phone, so keep these short.
  bar: {
    skip: 'Skip to the lesson',
    menu: 'Lessons', // at most 10 letters
    brand: 'Learn Rattle',
    brandSpoken: 'Learn Rattle: Overview',
    // Takes the place of "Learn Rattle" on a phone, in the plain design: at most 10 letters
    overview: 'Overview',
    // Shown until the script has started
    lessons: (n) => plural('en', n, { one: '1 lesson', other: `${n} lessons` }),
  },

  // The first page of the course
  home: {
    compiler: {
      title: 'How we checked the code',
      scope:
        'We checked the course’s own examples with the Rattle compiler, the Rust compiler or AnTT. Some are meant to fail. We compared documentation excerpts as text only.',
      report: 'Read the report',
      download: 'Download the compiler',
      source: 'Rattlify built it from Anthropic’s unchanged source.',
    },
    title: 'A test checks one input. A proof covers them all.',
    // Two paragraphs under the title
    rattle:
      'Rattle is a new programming language from Anthropic. You write down what your code promises, and the program only builds once those promises are proved.',
    course: (lessons, exercises) =>
      `This free course starts from zero and ends with a verified program of your own. ${lessons} short lessons, ${exercises} exercises, and no videos. It takes about 3 hours to read.`,
    bridge: (lessons) =>
      `The bridge has ${lessons} planks, one for each lesson. Every goal that you close lays the next plank.`,

    // A square of 256 by 256 points, which you fill by testing or proving a small function
    square: {
      label: 'Try it: tests against a proof',
      ask: 'Is this <code>max</code> right? Each point in the square is one input, for all 65,536 pairs of numbers from 0 to 255.',
      pick: 'Pick the code to check',
      runSome: 'Run 50 random tests',
      runAll: 'Check every input',
      start: 'Start with the random tests. Do they find the bug?',
      x: 'x from 0 to 255',
      y: 'y from 0 to 255',
      why: 'Your browser can try all the pairs, because two small numbers have only 65,536 of them. Two 64-bit numbers have more pairs than any computer could ever try. That is why Rattle uses a proof instead.',
    },

    learn: {
      title: 'What you will learn',
      points: [
        'Read a contract aloud and spot what it forgot to promise',
        "Write safe code in Rattle's Rust mode, with no proofs at all",
        'Describe what code should do with short definitions in AnTT',
        'Prove it, and let the computer do the dull part',
        'Find the one fact that makes a loop provable',
        'Judge what a "verified" program still can\'t promise',
      ],
    },
    need: {
      title: 'What you need',
      paragraphs: [
        'You should have written a little code before, in any language. You don\'t need to know Rust or higher maths. You can learn everything here by reading. To run Rattle itself, you need a Linux computer and some patience, and <a href="#what-you-need">section 2</a> has the details.',
        "Rattle is a research preview. Its makers say that it isn't maintained and shouldn't be used for real products yet. The ideas will outlast it.",
      ],
    },

    content: {
      title: 'Course content',
      allClosed: 'You closed every goal. There is nothing left to prove here.',
      size: (lessons, minutes) =>
        `${plural('en', lessons, { one: '1 lesson', other: `${lessons} lessons` })}, ${minutes} min`,
      minutes: (n) => `${n} min`,
      again: 'Start over and reopen all goals',
    },

    about: {
      title: 'About this course',
      text: 'This is an unofficial course based on <a href="repo:">Anthropic\'s public repository</a> as it stood on 17 December 2026. We compared excerpts with the original files. An ellipsis marks lines we left out. For our own examples we used the Rattle compiler built from that source, the Rust compiler or AnTT. Each label tells you what happened. <a href="#how-to-use">More about that</a>',
      startPage: 'Go to the start page',
    },
  },

  // The sections and lessons. A title stands in the list at the side, at the top of its lesson and on the links from
  // one lesson to the next, so about 45 letters is the most that looks good.
  sections: {
    start: {
      title: 'Start here',
      about: 'What Rattle is, one contract you can read today, and what the word "verified" really covers.',
      lessons: {
        'what-is-rattle': 'What Rattle is',
        'first-contract': 'Read your first contract',
        'honest-limits': 'What "verified" does not mean',
        'how-to-use': 'How to take this course',
      },
    },
    setup: {
      title: 'Set up your machine',
      about:
        'What you need, how to build the compiler, and the commands you will use every day. Skip it if you only want to read.',
      lessons: {
        'what-you-need': 'What you need',
        'build-compiler': 'Build the compiler',
        'first-run': 'Run your first verified program',
        'new-project': 'Make a project of your own',
        'daily-commands': 'The commands you will use every day',
      },
    },
    rust: {
      title: 'Start with ordinary Rust',
      about:
        'The Rust you need, ownership in plain words, and the dialect that gives you memory safety with no proofs.',
      lessons: {
        'rust-basics': 'The Rust you need',
        ownership: 'Ownership and borrowing',
        'rust-dialect': 'Memory safety with no proofs',
        'bank-program': 'Read a whole program',
        'rust-practice': "Practice: don't panic",
      },
    },
    contracts: {
      title: 'Contracts',
      about: 'How to say what a function needs, what it gives back, and whether it can crash or hang.',
      lessons: {
        // ensures, requires, now, old and new are words of the language Rattle
        ensures: 'What a function promises: ensures',
        requires: 'What a function needs: requires',
        'old-new-now': 'Before and after: now, old and new',
        marks: 'Panics and endless loops',
        'more-clauses': 'More kinds of clauses',
        'weak-contracts': 'Weak contracts',
      },
    },
    specs: {
      title: 'Writing specs in AnTT',
      about: 'The small part of AnTT that contracts need: functions, lists, recursion and logical statements.',
      lessons: {
        'antt-basics': 'AnTT from zero',
        'values-in-clauses': 'How Rattle values look in a contract',
        'first-spec': 'Write your first spec file',
        'lists-recursion': 'Specs about lists',
        propositions: 'Saying true things',
      },
    },
    proofs: {
      title: 'Your first proofs',
      about: 'How goals, facts and answers work, and how to let a tactic do the boring part.',
      lessons: {
        'goals-and-answers': 'Goals, facts and answers',
        'default-tactic': 'Let the computer do it',
        'which-tactic': 'Which tactic when',
        holes: 'Work with the compiler: holes',
        'prove-macro': 'State a fact once: prove!', // prove! is code
        'prove-min': 'Practice: verify min', // min is a function
      },
    },
    arithmetic: {
      title: 'Arithmetic without surprises',
      about: 'Why every plus sign asks you a question, and three good ways to answer.',
      lessons: {
        'every-plus': 'Every plus is a question',
        'three-answers': 'Three ways to answer',
        'average-practice': 'Practice: a correct average',
      },
    },
    loops: {
      title: 'Loops',
      about: 'The one place where Rattle needs an idea from you: what stays true while the loop runs, and why it ends.',
      lessons: {
        'why-invariants': 'Why loops need your help',
        'count-loop': 'A for loop, step by step', // for is code
        'while-measure': 'While loops and measures', // and so is while
        induction: 'Lemmas by induction',
        'loop-practice': 'Practice: find the invariant',
      },
    },
    ownership: {
      title: 'Ownership in depth',
      about: 'Rattle is stricter than Rust about values that go out of scope. Here is why, and how to work with it.',
      lessons: {
        'linear-types': 'Linear, Drop and Copy', // Drop and Copy are names in Rust
        consuming: 'Use a value up',
        'mut-contracts': 'Contracts for things that change',
      },
    },
    types: {
      title: 'Types that keep promises',
      about: 'Put a rule on a type once, and let every method rely on it.',
      lessons: {
        'invariants-models': 'Invariants and models',
        'ghost-traits': 'Traits with a specification',
        'generics-closures': 'Generics and closures',
      },
    },
    advanced: {
      title: 'A tour of the advanced parts',
      about: 'Files, threads, async, decimals and raw pointers. You only need to recognise these for now.',
      lessons: {
        'io-contracts': 'Promises about input and output',
        'threads-locks': 'Threads and locks',
        'async-cancel': 'Async and cancelling',
        'floats-simd': 'Decimals and fast vectors',
        'unsafe-code': 'Raw pointers and proofs by hand',
      },
    },
    trouble: {
      title: "When it doesn't work",
      about: "How to read errors, and a calm routine for goals that won't close.",
      lessons: {
        'read-errors': 'Read an error message',
        'open-goals': 'A routine for open goals',
        'error-table': 'Common problems and their fixes',
      },
    },
    trust: {
      title: 'What "verified" really means',
      about: 'What you still have to trust, and how a true proof can fool you.',
      lessons: {
        'trusted-base': 'What you still have to trust',
        misleading: 'Contracts that mislead',
        'axioms-and-ffi': 'Axioms and foreign code',
      },
    },
    project: {
      title: 'Final project: sift', // sift is the name of the project
      about: 'Build one complete verified crate from an idea to its last proof, then look at two big real ones.',
      lessons: {
        'capstone-brief': 'The brief and the plan',
        'capstone-code': 'Contracts, spec and code',
        'capstone-invariants': 'The invariants',
        'capstone-proof': 'The proofs, and breaking them',
        'case-studies': 'Two real programs',
      },
    },
    finish: {
      title: 'Finish',
      about: 'Test yourself, and keep the cheat sheet and the glossary for later.',
      lessons: {
        'final-quiz': 'Final quiz',
        'cheat-sheet': 'Cheat sheet',
        glossary: 'Glossary',
        'next-steps': 'Where to go next',
      },
    },
  },

  // What every lesson has around its own words
  lesson: {
    section: (n, title) => `Section ${n}: ${title}`,
    // The goal comes from the lesson: "Goal: explain to a friend how Rattle differs from an ordinary language."
    goal: (goal) => `<b>Goal:</b> ${goal}`,
    // Only for translated courses: it stands above a lesson that still has to be translated
    notTranslated: 'Nobody has translated this lesson yet, so here it is in English.',
    table: 'Table', // the name of every table, for people who listen to the page
    hint: 'Show a hint',
    solution: 'Show the solution',
    quiz: 'Check yourself',
    finalQuiz: 'The questions',
    check: 'Check answer',
    answer: 'Answer',
    done: 'Mark this goal as closed',
    // Two links at the end of a lesson. Each is a small line and the title of the other lesson below it.
    cite: 'Copy citation',
    credit: 'Include credit when copying long passages',
    links: 'Previous and next lesson',
    previous: 'Previous',
    next: 'Next',
    backTo: 'Back to',
    overview: 'Course overview',
  },

  // The line above a piece of code: what it is, and where it comes from. Short, because there is also a "Copy" button.
  code: {
    terminal: 'Terminal',
    output: 'Output',
    error: 'Error message',
    goal: 'An open goal',
    signs: 'Signs',
    fromRepository: 'From the repository',
    // The text that appears when the mouse rests on the line is called more
    notCompiled: { line: 'Course example, not compiled', more: 'Written for this course. It has not been compiled.' },
    runsAsRust: {
      line: 'Run as Rust for this course',
      more: 'Compiled and run as ordinary Rust, not with the Rattle compiler.',
    },
    rustRefuses: { line: 'Rust refuses this one' },
    // The six below stand above code that the real tools have checked. verification/REPORT.md lists each check.
    checkedByRattle: {
      line: 'Checked with the Rattle compiler',
      more: 'Written for this course. The Rattle compiler built it with its proofs.',
    },
    checkedByRattleInContext: {
      line: 'Checked with the Rattle compiler, in context',
      more: 'Written for this course. The Rattle compiler built it with its proofs, inside a small crate that adds what this piece leaves out.',
    },
    rattleRefuses: {
      line: 'Rattle refuses this one',
      more: 'Written for this course. The Rattle compiler refuses it, for the reason that the lesson gives.',
    },
    checkedByAntt: { line: 'Checked with AnTT', more: 'Written for this course. AnTT accepts it.' },
    checkedByAnttInContext: {
      line: 'Checked with AnTT, in context',
      more: 'Written for this course. AnTT accepts it, under the imports that it needs.',
    },
    builtByBazel: {
      line: 'Built with Bazel and the Rattle compiler',
      more: 'Written for this course. Bazel built the project that this file is part of, with the Rattle compiler.',
    },
  },

  // What the page says while you use it
  script: {
    pageTitle: (lesson) => `${lesson} | Learn Rattle`,

    // The two switches in the bar. Each says what it switches to.
    dark: 'Dark mode',
    light: 'Light mode',
    plain: 'Plain design',
    canyon: 'Canyon design',

    // A phone shows only what stands before <span>, so the two numbers have to be there
    progress: (closed, all) => `${closed} of ${all}<span> goals closed</span>`,
    goalClosed: 'Goal closed:', // said before the title of a lesson, for people who listen to the page
    closeGoal: 'Close this goal and go on',
    closeLastGoal: 'Close this goal',
    reopenGoal: 'Reopen this goal',
    reopenAll: 'Reopen all goals? Your progress in this course will be cleared.',

    // The big button on the overview
    start: 'Start the first lesson',
    goOn: (lesson) => `Continue: ${lesson}`,
    openCheatSheet: 'Open the cheat sheet',

    copy: 'Copy',
    copied: 'Copied',
    copyYourself: 'Select the text to copy it', // if the browser doesn't let the page copy

    quiz: {
      choose: 'Choose an answer first.',
      right: 'Right.',
      wrong: 'Not quite. Try another one.',
      // Under the final quiz
      soFar: (right, left) => `${right} right on the first try. Questions to go: ${left}.`,
      good: (right, all) => `${right} of ${all} right on the first try. You know this well.`,
      again: (right, all) =>
        `${right} of ${all} right on the first try. Go back to the lessons behind the ones you missed, and then try again.`,
    },
    // On a small sign that Rattle holds up next to the quiz: at most 5 letters
    sign: { ask: '?', yes: 'Yes', no: 'No' },

    // Under the square of all inputs on the overview. max(201, 77) is code: a function and its two inputs.
    square: {
      // Describes the picture for people who can't see it. status is one of the sentences below.
      picture: (status) => `A map of all inputs of max. ${status}`,
      untried: 'No input has been tried yet.',
      newCode: 'New code. Nothing has been tried yet.',
      checking: 'Checking…',
      // percent is written out already, such as 0.08
      somePassed: (tried, percent) =>
        `${tried.toLocaleString('en')} inputs tried, and all of them passed. That is ${percent}% of the square. Is the code right?`,
      someFailed: (wrong, tried, x, y, result) =>
        `${wrong.toLocaleString('en')} of ${tried.toLocaleString('en')} inputs gave a wrong answer. For example, max(${x}, ${y}) gave ${result}.`,
      allPassed: 'The promise holds for all 65,536 inputs.',
      oneFailed: (x, y, result) => `The promise fails for 1 input in 65,536: max(${x}, ${y}) gave ${result}.`,
      manyFailed: (wrong, x, y, result) =>
        `The promise fails for ${wrong.toLocaleString('en')} inputs. For example, max(${x}, ${y}) gave ${result}.`,
    },
  },
};
