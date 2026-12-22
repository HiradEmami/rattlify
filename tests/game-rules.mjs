// The rules of the game Stampede!, without a browser: node tests/game-rules.mjs
// Are the runners that get sent really good or bad, and do the words fit? In every language that the game speaks.
// node tests/game-rules.mjs show fr prints all signs and some sentences in French. Good for reading a translation.
import { PSEUDO } from '../src/shared/pseudo.mjs';
import { languages, read, speaks, words, wordsForScript } from '../src/shared/site.mjs';
import { counter } from './lib/counter.mjs';

const { is, end } = counter('game-rules');
const TIMES = 400; // so many good and bad runners for every rule
const OFFERS = 4000; // so many times two signs to choose from
const LONGEST_EXPLANATION = { en: 130, others: 180 }; // letters, so that the card isn't too high on a phone

// The same rules once more, written from what the code on the sign says. N stands for every number.
const isEven = ([x]) => x % 2 === 0;
const SECOND_OPINION = {
  'x < N': ([x], n) => x < n,
  'x ≤ N': ([x], n) => x <= n,
  'x ≢ N': ([x], n) => x !== n,
  'x % 2 ≡ 0': isEven,
  'x % 10 ≡ 0': ([x]) => isEven([x]) && x % 5 === 0,
  '(N ≤ x) × (x ≤ N)': ([x], low, high) => low <= x && x <= high,
  'i < length xs.now': ([i], length) => i >= 0 && i < length,
  'a + b ≤ 255': ([a, b]) => a + b <= 255,
  'low ≤ high': ([low, high]) => low <= high,
};

if (process.argv[2] === 'show') {
  await show(process.argv[3] ?? 'en');
} else {
  for (const lang of Object.keys(languages())) {
    if (speaks('game', lang)) await checkRules(lang);
  }
  end();
}

// The parts of the game's script that know the rules, and a game that has just begun
async function loadRules(lang) {
  const text = await words('game', lang);
  const game = { places: 5, lastKinds: [], jokes: [], wave: 0, round: 0 };
  const { dir } = languages()[lang] ?? PSEUDO[lang];
  const page = { documentElement: { lang: 'en', dir }, querySelector: () => ({ getContext: () => null }) };
  const parts = ['tools', 'difficulty', 'rules'].map((name) => read('game', `script/${name}.js`));
  const script = `${wordsForScript(text.script)}\n${parts.join('\n')}\nreturn { WAVES, makeRule, offerSigns };`;
  const run = new Function('document', 'matchMedia', 'game', script);
  return { game, ...run(page, () => ({}), game) };
}

function allRules(WAVES) {
  const limits = [20, 25, 50, 100, 200];
  return [
    ...WAVES.map((wave) => wave.rule),
    ['small', 200], // the big stampede
    ...limits.flatMap((n) => [
      ['small', n],
      ['upto', n],
    ]),
    ...[3, 7, 11, 20].map((n) => ['not', n]),
    ['tens'],
    ['sum'],
    ['order'],
    ['between', 10, 40],
    ['between', 30, 60],
    ['place', 3],
    ['place', 7],
    ['nobody'],
    ['everybody'],
  ];
}

async function checkRules(lang) {
  const { game, WAVES, makeRule, offerSigns } = await loadRules(lang);
  for (const [kind, ...numbers] of allRules(WAVES)) {
    const rule = makeRule(kind, ...numbers);
    game.places = rule.places || 5;
    checkRule(rule, numbers, lang);
  }
  for (let i = 0; i < OFFERS; i++) {
    game.lastKinds = [];
    for (const offer of offerSigns(i % 12)) {
      is(`${lang}: an offer is complete`, offer.rate[0] > 0 && makeRule(...offer.rule).code, offer);
    }
  }
}

function checkRule(rule, numbers, lang) {
  const name = `${lang}: ${rule.code}`;
  const mayCross = secondOpinion(rule, numbers);
  is(`${name} has a second opinion`, mayCross);
  if (!mayCross) return;

  const isNumber = (x) => Number.isInteger(x) && x >= 0 && x <= 255;
  for (let i = 0; i < TIMES; i++) {
    const good = rule.good();
    const bad = rule.bad();
    if (rule.kind !== 'nobody') is(`${name}: ${good} may cross`, rule.ok(good) && mayCross(good));
    if (rule.kind !== 'everybody') is(`${name}: ${bad} may not cross`, !rule.ok(bad) && !mayCross(bad));
    for (const values of [good, bad]) is(`${name}: ${values} is a u8`, values.every(isNumber));
    is(
      `${name}: ${rule.label(good)} fits on a runner`,
      rule.label(good).every((row) => row.length < 7),
    );
  }
  for (const values of rule.must) is(`${name}: ${values} is a u8`, values.every(isNumber));
  if (rule.samples.length) {
    const [good, bad] = rule.samples;
    is(`${name}: one good sample and one bad one`, rule.ok(good) && !rule.ok(bad), rule.samples);
  }
  if (Array.isArray(rule.lazy)) is(`${name}: the lazy helper keeps the rule`, rule.ok(rule.lazy), rule.lazy);

  const longest = LONGEST_EXPLANATION[lang] ?? LONGEST_EXPLANATION.others;
  const isShort = rule.explain.length < longest;
  is(`${name}: the explanation is short, and the caller is code`, isShort && /^if /.test(rule.caller), rule.explain);
}

function secondOpinion({ kind, code, places }, numbers) {
  if (kind === 'nobody') return () => false;
  if (kind === 'everybody') return () => true;
  const test = SECOND_OPINION[code] ?? SECOND_OPINION[code.replace(/\d+/g, 'N')];
  return test && ((values) => test(values, ...(places ? [places] : numbers)));
}

// Everything that can be read about the rules
async function show(lang) {
  const { game, WAVES, makeRule } = await loadRules(lang);
  for (const [kind, ...numbers] of allRules(WAVES)) {
    const rule = makeRule(kind, ...numbers);
    game.places = rule.places || 5;
    console.log(`\n${rule.title}   [on the road: ${rule.road}]   ${rule.code}`);
    console.log(`  ${rule.explain}`);
    const sentences = [rule.no(rule.bad()), rule.yes(rule.good()), rule.after].filter(Boolean);
    for (const sentence of sentences) console.log(`  - ${sentence}`);
  }
}
