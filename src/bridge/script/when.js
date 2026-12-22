// The table: three mistakes, and when each language tells you about them.

// The head of a walker with its name, and sometimes a note in small letters under it
const headWithName = (language, note = '') =>
  `<div class="hdh">${portrait(language)}${nameOf(language)}${note && `<small>${note}</small>`}</div>`;
const heads = (...languages) => languages.map((language) => headWithName(language)).join('');

// For each mistake: who tells you before the program runs, who while it runs, and who never
const MISTAKES = [
  { ...T.when.plank, before: heads('ra'), during: heads('py', 'rs'), never: heads('ts', 'c') },
  {
    ...T.when.counter,
    before: heads('ra'),
    during: headWithName('rs', T.when.testVersion),
    never: heads('c') + headWithName('rs', T.when.finishedVersion),
  },
  { ...T.when.crown, before: heads('ra'), during: `<b>${T.when.noOne}</b>`, never: heads('ts', 'py', 'rs', 'c') },
];

const mistakeRow = ({ title, text, before, during, never }) =>
  `<div class="w0 ln"><b>${title}</b>${text}</div>
  <div class="w1 ln heads"><span class="sr">${T.when.spokenBefore} </span>${before}</div>
  <div class="w2 ln heads"><span class="sr">${T.when.spokenDuring} </span>${during}</div>
  <div class="w3 ln heads"><span class="sr">${T.when.spokenNever} </span>${never}</div>`;

$('#table').innerHTML = `<div class="w0 hd">${T.when.mistake}</div>
  <div class="w1 hd">${T.when.before}</div>
  <div class="w2 hd">${T.when.during}</div>
  <div class="w3 hd">${T.when.never}</div>
  ${MISTAKES.map(mistakeRow).join('')}`;
watchWalkers($('#table'));
