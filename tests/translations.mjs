// Does the check for translations find what it should find, and nothing else?
import { compareText, compareWords } from '../scripts/check-translations.mjs';
import { plural } from '../src/shared/plural.mjs';
import { counter } from './lib/counter.mjs';

const { is, end } = counter('translations');
const fine = (what, found) => is(what, !found.length, found);
const finds = (what, found, part) => is(what, found.flat().join(' ').includes(part), found);

const english = 'A <b>promise</b> starts with <code>ensures</code>.';
fine('a good translation', compareText(english, 'Une <b>promesse</b> commence par <code>ensures</code>.'));
fine('another order of the words', compareText(english, '<code>ensures</code> commence une <b>promesse</b>.'));
fine('names may stay', compareText('Rattle', 'Rattle'));
const loop = 'The variable `x` gives `loop-x`.';
fine('inline examples can move', compareText(loop, 'Le nom `loop-x` vient de `x`.'));
finds('a lost inline example', compareText(loop, 'La boucle se nomme `loop-x`.'), 'inline code is missing: `x`');
finds('English that was left over', compareText(english, english), 'still in English');
finds(
  'translated code',
  compareText(english, 'Une <b>promesse</b> commence par <code>assure</code>.'),
  'code is missing: ensures',
);
finds('a lost tag', compareText(english, 'Une promesse commence par <code>ensures</code>.'), 'tag is missing: <b>');
finds('an empty text', compareText(english, ' '), 'is empty');

const sample = '<pre><code>let x = 1; // one\nlet y = 2;</code></pre>';
fine('a translated comment in code', compareText(sample, sample.replace('one', 'un')));
finds('a changed line of code', compareText(sample, sample.replace('y = 2', 'y = 3')), 'code is missing');
const link = '<a href="index.html#loops" title="Loops">this lesson about loops</a>';
fine('a translated title', compareText(link, '<a href="index.html#loops" title="Boucles">cette leçon</a>'));
finds(
  'a changed link',
  compareText(link, '<a href="index.html#boucles">cette leçon</a>'),
  'tag is missing: <a href="index.html#loops">',
);

const words = {
  go: 'Go',
  points: (n) => plural('en', n, { one: '1 point', other: `${n} points` }),
  list: ['one two', 'three'],
};
const russian = (n) => plural('ru', n, { one: `${n} очко`, few: `${n} очка`, many: `${n} очков`, other: `${n} очка` });
fine('a good file', compareWords(words, { go: 'Вперёд', points: russian, list: ['раз два', 'три'] }));
finds('a missing key', compareWords(words, { go: 'Вперёд', list: ['раз', 'два'] }), 'points is missing');
finds('a key too many', compareWords({ go: 'Go' }, { go: 'Va', stop: 'Stop' }), "stop isn't in English");
finds(
  'a text instead of a function',
  compareWords(words, { ...words, points: 'очков' }),
  'should be function, is string',
);
finds('a lost number', compareWords(words, { ...words, points: () => 'очков' }), 'should take 1');
finds(
  'a lost number in a sentence',
  compareWords(words, { ...words, points: (n) => `очков${n ? '' : n}` }),
  'gets lost',
);
finds('a shorter list', compareWords(words, { ...words, list: ['раз'] }), 'list.1 is missing');

is('Russian forms', [1, 2, 5, 21].map(russian).join() === '1 очко,2 очка,5 очков,21 очко', [1, 2, 5, 21].map(russian));
end();
