// The page with the posters, desk mats, mouse pads and sheets, and the few words that stand on the prints themselves.
// The tables on the prints come from the cheat sheet: you translate those in src/cheatsheet/text/.
// A size such as 42 × 59.4 cm stays on one line by itself. Write it with spaces around the ×.
export default {
  title: 'Rattle for your wall and your desk', // at the top of the page and in the browser's tab
  // for search engines: one or two sentences, up to about 155 letters
  description:
    'The Rattle cheat sheet as a poster, a desk mat, a mouse pad and a sheet of paper. Pick a style, download it and print it.',
  language: 'Language', // read aloud before the list of languages

  top: {
    home: 'Start page', // the round button with the house, read aloud
    intro:
      'Take the cheat sheet off your screen. Download the PDF for a printer or a copy shop, or the PNG picture for an online shop.',
    how: 'How to print it', // a link to the part "how" below
    prints: 'The prints', // read aloud before the four small prints that hang on a line
    // The labels under them. There is very little room on a phone: short words, none with more than about nine letters.
    // In other languages every word gets a line of its own. \u00a0 is a space where the line doesn't break.
    labels: { poster: 'Poster', 'desk-mat': 'Desk mat', 'mouse-pad': 'Mouse pad', sheet: 'Sheet\u00a0of paper' },
  },

  // The name of each style, above its buttons
  styles: { bright: 'Bright', dark: 'Dark', plain: 'Plain' },

  // Read aloud for a button: "PDF, bright poster, 0.4 MB". format is PDF or PNG and has to stay at the beginning,
  // because that is what the button shows. print is one of the names below, and the size comes in your language.
  button: (format, print, size) => `${format}, ${print}, ${size}`,

  // title: above the part. names: for the buttons, read aloud. pictures: say what is in them, for people who can't see.
  poster: {
    title: 'Poster',
    about:
      'Ten of the fifteen tables, the ones you need every day. Hang it next to your screen. It’s A2, so 42 × 59.4 cm (16.5 × 23.4 inches). You can also print it bigger, as A1, and it stays sharp. On A3 the letters get small. The plain one needs much less ink.',
    names: { bright: 'bright poster', dark: 'dark poster', plain: 'plain poster' },
    pictures: {
      bright: 'The poster with a golden sky, and the tables in layers of brown rock below it.',
      dark: 'The poster at night, with a moon and stars.',
      plain: 'The poster in black on white. Only the figure and the code have colours.',
    },
  },
  'desk-mat': {
    title: 'Desk mat',
    about:
      'The whole cheat sheet under your keyboard, 90 × 40 cm (35.4 × 15.7 inches). The words are at the top. Put your keyboard at the front edge, and you can read nearly all of them.',
    names: { bright: 'bright desk mat', dark: 'dark desk mat' },
    pictures: {
      bright: 'The bright desk mat, with a keyboard and a mouse on its lower half.',
      dark: 'The dark desk mat, with a keyboard and a mouse on its lower half.',
    },
  },
  'mouse-pad': {
    title: 'Mouse pad',
    about: 'Promises, marks, names and logic, on 23.5 × 19.7 cm (9.25 × 7.75 inches).',
    names: { bright: 'bright mouse pad', dark: 'dark mouse pad' },
    pictures: {
      bright: 'The bright mouse pad: four tables, and the canyon below them.',
      dark: 'The dark mouse pad: four tables, and the canyon below them.',
    },
  },
  sheet: {
    title: 'Sheet of paper',
    about: 'The whole cheat sheet on both sides of one A4 sheet. The dark one is nicer on a screen than on paper.',
    names: { bright: 'bright sheet', dark: 'dark sheet', plain: 'plain sheet' },
    pictures: {
      bright: 'The bright sheet, page one.',
      dark: 'The dark sheet, page one.',
      plain: 'The plain sheet, page one.',
    },
    secondPage: 'Page two.', // of the same sheet, read aloud right after the picture of page one
  },

  how: {
    title: 'How to print it',
    home: {
      title: 'At home',
      // the link goes to the part "sheet" above, so it has the same name
      text: 'Download a PDF from <a href="#sheet">Sheet of paper</a> and print it on both sides. If your paper isn’t A4, choose “fit to page”. The poster and the desk mat are too big for this: their letters would get tiny.',
    },
    copyShop: {
      title: 'In a copy shop',
      text: 'Bring the PDF of the poster and ask for A2 or A1. In the US, ask for 18 × 24 inches. If there’s a white border, they can cut it off, and up to 5&nbsp;mm (0.2&nbsp;inches) of the picture with it. No words get lost.',
    },
    online: {
      title: 'Online',
      text: 'Websites that print mats and mouse pads usually want a picture, so upload the PNG. Choose a size close to ours, and look at the preview before you pay: all words should be there.',
    },
    colours:
      'Colours are a little less bright on paper and cloth than on a screen. If a shop can’t use the PDF, give them the PNG.',
  },

  end: {
    unofficial:
      'This site is unofficial. Anthropic didn’t make or check it. Rattle is brand new, and its contract syntax is still changing, so look at the date on your print.',
    // repository and license are addresses. "Copyright 2026 Anthropic PBC" and the name of the licence stay in English.
    code: (repository, license) =>
      `The longer pieces of code are from the <a href="${repository}">official repository</a>. Copyright 2026 Anthropic PBC, <a href="${license}">Apache License 2.0</a>.`,
    cheatSheet: 'Go to the cheat sheet',
    start: 'Go to the start page',
  },

  // What stands on the prints themselves, beside the tables. Draw them after you have changed this: npm run build:prints
  // title: what a program for PDFs shows as the name of the file
  // finePrint: small letters at the lower edge. The poster has room for two lines, the mouse pad and the desk mat for one.
  // "Copyright 2026 Anthropic PBC, Apache License 2.0." stays in English.
  onThePrints: {
    poster: {
      title: 'Rattle poster',
      // Big letters below the name. Two lines, each at most about 40 letters long: the figure stands beside them
      promise: 'Say what your code promises.<br>Then prove it.',
      finePrint:
        'Unofficial: Anthropic didn’t make or check this poster. The longer code is from github.com/anthropics/rattle. Copyright 2026 Anthropic PBC, Apache License 2.0. December 2026. Rattle is brand new, and its contract syntax is still changing.',
    },
    'mouse-pad': {
      title: 'Rattle mouse pad',
      finePrint: 'Unofficial: Anthropic didn’t make or check this mouse pad. December 2026.',
    },
    'desk-mat': {
      title: 'Rattle desk mat',
      finePrint:
        'Unofficial: Anthropic didn’t make or check this mat. The longer code is from github.com/anthropics/rattle. Copyright 2026 Anthropic PBC, Apache License 2.0. December 2026. Rattle is brand new, and its contract syntax is still changing.',
    },
  },
};
