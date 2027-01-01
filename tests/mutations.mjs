import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { test } from './lib/browser.mjs';
import { ROOT, ADDRESS } from '../src/shared/site.mjs';
import build from '../src/mutations/build.mjs';
import { prepare } from '../src/mutations/prepare.mjs';
import { readLink, create } from '../src/mutations/game.js';

await test('mutations', async ({ go, size, site, run, click, tap, wait, until, audit, is, cdp, key }) => {
  const deck = prepare();
  const phase = () => run('document.querySelector("main").dataset.phase');
  const text = (selector) => run('document.querySelector(' + JSON.stringify(selector) + ').textContent');
  const level = (n) => '[data-level="' + n + '"]';
  const row = (n) => '[data-pick="' + n + '"]';
  const digit = async (n) => {
    for (const type of ['rawKeyDown', 'keyUp'])
      await cdp('Input.dispatchKeyEvent', { type, key: String(n), code: 'Digit' + n, windowsVirtualKeyCode: 48 + n });
  };
  await size(1366, 800);
  await go('index.html');
  await click('.activities a[href="mutations/index.html"]');
  await until(
    'location.pathname.endsWith("/mutations/index.html") && document.querySelector("main")?.dataset.phase === "study"',
  );
  is('home opens a real puzzle', (await text('#title')) === 'Bonus points');
  is('all three original clauses visible', await run('document.querySelectorAll("[data-pick]:disabled").length===3'));
  const rows = () => run('Array.from(document.querySelectorAll("[data-pick] code"),e=>e.textContent)');
  const original = await rows();
  await click('#mutate');
  const changed = await rows();
  is(
    'one line changed without a highlight',
    changed.filter((line, i) => line !== original[i]).length === 1 &&
      (await run('!document.querySelector(".target,del,ins")')),
  );
  await digit(5);
  is('keys outside this difficulty ignored', (await phase()) === 'hunt');
  await digit(1);
  is('keyboard find earns two points', (await phase()) === 'answer' && (await text('#points')) === '2 pts');
  is(
    'shows the changed boundary',
    (await text('del')) === '<' && (await text('ins')) === '≤' && (await text('#after')) === 'Byte overflow',
  );
  const draft = await run('document.querySelector("#lab").href');
  is('exact example encoded for the playground', draft === site + 'playground/index.html' + deck[0].variants[0].hash);
  is('number key moves focus to the next round', await run('document.activeElement.id === "next"'));
  await key('Enter');
  await key('Enter');
  is('keyboard play starts on the first choice', await run('document.activeElement.dataset.pick === "1"'));
  for (let i = 0; i < 3; i++) await key('Tab');
  await key('Enter');
  is('test returns focus to the choices', await run('document.activeElement.dataset.pick === "1"'));
  is(
    'clue contrasts the two calls',
    (await text('#before')) === 'Returns 7' && (await text('#after')) === 'Promise broken',
  );
  await click(row(2));
  is('one point with a test', (await text('#points')) === '3 pts');
  await click('#next');
  await click(level(2));
  is('expert has five choices', (await rows()).length === 5);
  await click('#mutate');
  await click('#share');
  const shared = await run('document.querySelector("#link").value');
  is('share just this challenge', shared === site + 'mutations/index.html#m1/practice/8/0', shared);
  await run('navigator.clipboard.writeText=async t=>{window.shared=t}');
  await click('#copy');
  is('link copied', (await run('window.shared')) === shared);
  await key('Escape');
  await click(level(0));
  is('return to practice in place', (await text('#round')) === 'Round 3 of 4' && (await text('#points')) === '3 pts');
  for (const n of [3, 2]) {
    await click('#mutate');
    await click(row(n));
    await click('#next');
  }
  is(
    'practice ends with score and local best',
    (await phase()) === 'finished' &&
      (await text('#final b')) === '7 / 8 points' &&
      (await text('.best b')) === 'Best 7',
  );
  await click('#send');
  const resultLink = await run('document.querySelector("#link").value');
  is('score report round trips', readLink(new URL(resultLink).hash).result.score === 7);
  await key('Escape');
  await click('#replay');
  is('fresh run keeps best', (await text('#points')) === '0 pts' && (await text('.best b')) === 'Best 7');
  for (const n of [1, 2, 3, 2]) {
    await click('#mutate');
    await click(row(n));
    await click('#next');
  }
  await run('void (Math.random = () => 0)');
  await click('#new');
  await click('#mutate');
  const freshRows = await rows();
  is(
    'new set has a different first mutation even with seed 1',
    freshRows[0] === original[0] && freshRows.some((line, i) => line !== original[i]),
  );
  await go(draft);
  is(
    'Playground uses the actual changed line',
    await run('document.querySelector("#code").value.includes("bonus ≤ 256")'),
  );
  is('Playground replays the concrete input', (await text('#steps')).includes('256 > 255'));
  await run(
    'const area = document.querySelector("#code"); area.value = area.value.replace("≤ 256","< 256"); area.dispatchEvent(new Event("input"))',
  );
  is('the draft can be repaired', !(await text('#steps')).includes('256 > 255'));
  await click('#reset');
  is('reset returns to the exact mutation', (await text('#steps')).includes('256 > 255'));
  is(
    'no unrelated compiler evidence on a draft',
    await run('document.querySelector("#record").hidden&&document.querySelector("#original").hidden'),
  );
  await click('[data-group="average"]');
  is('real starters keep the record', await run('!document.querySelector("#record").hidden'));
  await go(resultLink);
  is(
    'shared score starts a fresh attempt',
    (await text('#message')).includes('7 points') && (await phase()) === 'study' && (await text('#points')) === '0 pts',
  );
  await go(shared);
  is(
    'friend starts at same original without answers',
    (await text('#title')) === 'Meet in the middle' && (await phase()) === 'study',
  );
  await go('mutations/index.html?omit=private#m1/survival/0/0');
  await click('#mutate');
  is(
    'survival timer begins',
    await run(
      '!document.querySelector("#timer").hidden && document.querySelector("#health span").title==="3 lives left"',
    ),
  );
  await click('#rules');
  await run('timers.set(game,300)');
  await wait(450);
  is('guide pauses the countdown', await run('document.querySelector("#evidence").hidden'));
  await key('Escape');
  await until('!document.querySelector("#evidence").hidden');
  is(
    'timer reveals a clue without losing a life',
    (await phase()) === 'hunt' && (await run('document.querySelector("#health span").title==="3 lives left"')),
  );
  const survival = create('survival', 0, 0);
  const target = (i) => deck[survival.order[i]].variants[0].number;
  await click(row(target(0)));
  is('timed clue still permits a correct answer', (await text('#points')) === '1 pt');
  await click('#next');
  for (let i = 1; i <= 3; i++) {
    await click('#mutate');
    await click(row(target(i) === 1 ? 2 : 1));
    if (i === 2) is('one last life', await run('document.querySelector("#health span").title === "1 life left"'));
    is(
      'miss reveals both rows ' + i,
      await run('!!document.querySelector(".miss") && !!document.querySelector(".target")'),
    );
    await click('#next');
  }
  is('third miss ends survival', (await phase()) === 'finished' && (await text('#final h2')) === 'Out of lives');
  await click('#send');
  const loss = await run('document.querySelector("#link").value');
  is('survival result omits private query and answers', loss === site + 'mutations/index.html#m1/survival/0/0/1000');
  await key('Escape');
  await click('#replay');
  await run(
    'for(let i=0;i<12;i++){document.querySelector("#mutate").click();document.querySelectorAll("[data-pick]")[mutation().number-1].click();document.querySelector("#next").click()}',
  );
  is(
    'perfect survival',
    (await text('#final h2')) === 'You survived!' && (await text('#final b')) === '24 / 24 points',
  );
  await click('#new');
  await click('#share');
  is(
    'new run has a different seed',
    readLink(new URL(await run('document.querySelector("#link").value')).hash).game.seed !== 0,
  );
  await key('Escape');
  await go('mutations/index.html#nonsense');
  is('bad link', (await run('!document.querySelector("#message").hidden')) && (await phase()) === 'study');
  await size(390, 844);
  await tap('#mutate');
  await tap(row(1));
  is('tap an answer', (await phase()) === 'answer');
  for (const [w, h] of [
    [320, 680],
    [390, 844],
    [430, 870],
    [680, 940],
    [768, 960],
    [801, 780],
    [1024, 768],
    [1366, 800],
  ]) {
    for (const scheme of ['light', 'dark']) {
      await size(w, h, scheme);
      await run('selectGame(create("practice",9,0))');
      await audit('study ' + w + ' ' + scheme);
      await run('document.querySelector("#mutate").click()');
      await wait(320);
      await audit('hunt ' + w + ' ' + scheme);
      await run('document.querySelector("#test").click();document.querySelector("[data-pick]").click()');
      await audit('answer ' + w + ' ' + scheme);
    }
  }
  const preview = path.join(ROOT, '.work', 'mutations-languages');
  process.env.BUILD_LANGS = 'en,xx,xr';
  for (const lang of ['en', 'xx', 'xr']) {
    const dir = path.join(preview, lang === 'en' ? '' : lang, 'mutations');
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), await build(lang));
  }
  await size(320, 680);
  await go(pathToFileURL(path.join(preview, 'xr', 'mutations', 'index.html')).href + '#m1/practice/4/0');
  await audit('RTL original');
  await tap('.picker summary');
  await until('document.querySelector(".languages a").hash === location.hash');
  await audit('RTL menu');
  await tap('.languages a[hreflang="en"]');
  await until('document.documentElement.lang==="en" && document.querySelector("#title")?.textContent==="The winner"');
  is('change language keeps the original puzzle', (await text('#title')) === 'The winner');
  await run('navigator.clipboard.writeText=async()=>{throw new Error("blocked")}');
  await tap('#share');
  await tap('#copy');
  is(
    'fallback has selected public link with no local path',
    (await run('document.querySelector("#link").selectionEnd===document.querySelector("#link").value.length')) &&
      (await run('document.querySelector("#link").value')) === ADDRESS + 'mutations/#m1/practice/4/0',
  );
});
