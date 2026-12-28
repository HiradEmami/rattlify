import { pathToFileURL } from 'node:url';
import { test } from './lib/browser.mjs';
import { ADDRESS, languages, speaks, words } from '../src/shared/site.mjs';
import { puzzle, values, outcome, DAY } from '../src/daily/rounds.js';

await test('daily', async ({ is, go, size, click, tap, run, key, cdp, audit, until, layoutReady }) => {
  const today = '2026-12-27';
  const midnight = Date.parse(today);
  const prefix = (lang) => (lang === 'en' ? '' : lang + '/');
  const clock = Date.parse(today + 'T23:59:59Z');
  await cdp('Page.addScriptToEvaluateOnNewDocument', { source: 'Date.now=()=>' + clock });
  const shown = (sel) => run('document.querySelector(' + JSON.stringify(sel) + ').getBoundingClientRect().height>0');
  const text = (sel) => run('document.querySelector(' + JSON.stringify(sel) + ').textContent');
  const state = () => run('document.body.dataset.state');
  const answer = (date, kind) => values.find((n) => outcome(puzzle(date), n) === kind);
  const pick = (n) => '#keys button:nth-child(' + (n + 1) + ')';
  const guess = async (kind, date = today, hit = click) => {
    await hit(pick(answer(date, kind)));
    await hit('#submit');
    is(kind + ' guess', (await state()) === kind, await state());
  };
  const contents = () => run("document.querySelector('textarea').value");
  await size(1366, 820);
  await go('index.html', 180);
  await click('.daily-game');
  await until("document.querySelector('#keys button')");
  await layoutReady();
  is('homepage opens today', (await run("document.querySelector('time').dateTime")) == today);
  is('UTC countdown', (await text('#timer')) === '00:00:01');
  await audit('desktop');
  await click('#share');
  is('challenge link before playing', (await contents()).endsWith(ADDRESS + 'daily/#' + today));
  await key('Escape');
  await guess('failed');
  is('failed promise is marked', await shown('[data-kept=false]'));
  await click('#hint');
  await guess('honest');
  is('all promises hold', await run("document.querySelectorAll('[data-kept=true]').length===3"));
  await go('daily/index.html?test=private', 180);
  is('hint and previous guesses survive reload', (await shown('#clue')) && (await text('#tries')) === '2');
  await guess('won');
  is('one day credited', (await text('#streak')) === '1');
  is('explanation', (await text('#fix')) === 'r = a + b');
  await audit('unlocked');
  await run(
    "void Object.defineProperty(navigator,'clipboard',{value:{writeText:async v=>{window.copied=v}},configurable:true})",
  );
  await click('#share-win');
  const result = await contents();
  const lines = result.split('\n');
  is(
    'spoiler-free result',
    lines.length === 4 &&
      lines[1] === '🟥🟨🟩' &&
      lines[2] === 'Tries 3 · Hint used' &&
      lines[3] === ADDRESS + 'daily/#' + today + '/3h',
    result,
  );
  is(
    'no query, private data or answer',
    !result.includes('private') && !result.includes('return') && !result.includes('a + b'),
  );
  await key('Enter');
  is('copies all lines', (await run('window.copied')) === result);
  await key('Escape');
  await run('localStorage.clear()');
  await go('index.html', 130);
  await go('daily/index.html#' + today + '/3h', 150);
  is(
    'a friend sees the goal and a fresh board',
    (await shown('#target')) && (await state()) === 'playing' && (await text('#tries')) === '0',
  );
  await click('.picker summary');
  await click('.languages a[hreflang=fr]');
  await until("document.documentElement.lang==='fr' && document.querySelector('#keys button')");
  is(
    'language change preserves score and day',
    (await run('location.hash')) === '#' + today + '/3h' && (await shown('#target')),
  );
  await run('Date.now=()=>' + (midnight + DAY));
  await until("!document.querySelector('#archive').hidden");
  is(
    'midnight preserves open board',
    (await run("document.querySelector('time').dateTime")) == today && (await shown('#today')),
  );
  await guess('won');
  is('a late win earns no credit', (await text('#streak')) === '0');
  await click('#today');
  await until("document.querySelector('time').dateTime==='2026-12-28'");
  is('advance to new day', (await state()) === 'playing' && !(await shown('#archive')));
  await go('daily/index.html#9999-12-25/1n', 170);
  is('future links give a fresh daily puzzle', (await shown('#unknown')) && !(await shown('#target')));
  const prev = '2026-12-26';
  for (const [index, lang] of Object.keys(languages())
    .filter((lang) => speaks('daily', lang))
    .entries()) {
    const t = await words('daily', lang);
    // The puzzle for a given day only exercises a subset of the number templates.
    const { rules, clue, why } = t.script;
    for (const [label, template] of Object.entries({
      low: rules.low,
      high: rules.high,
      multiple: rules.multiple,
      skip: rules.skip,
      clue,
      why,
    })) {
      is(lang + ' keeps the number in ' + label, template.split('{n}').length === 2, template);
    }
    await run('localStorage.clear()');
    await size(320, 680, 'dark');
    await go(prefix(lang) + 'daily/index.html#' + prev + '/2n', 160);
    is(
      lang + ' translated day',
      (await text('h1')) === t.title && (await text('#job')) === t.script.jobs[puzzle(prev).job],
    );
    is(lang + ' dated link opens practice', (await shown('#archive')) && (await shown('#target')));
    is(
      lang + ' all language links preserve the challenge',
      await run(
        "Array.from(document.querySelectorAll('.languages a')).every(a=>a.hash==='#2026-12-26/2n'&&!a.getAttribute('href').includes(':'))",
      ),
    );
    await audit(lang + ' narrow layout');
    await click('.picker summary');
    await audit(lang + ' picker');
    await key('Escape');
    await guess('won', prev, index === 0 ? tap : click);
    await audit(lang + ' result');
    await click('#share-win');
    const message = await contents();
    is(
      lang + ' share points to correct locale',
      message.endsWith(ADDRESS + prefix(lang) + 'daily/#' + prev + '/1n'),
      message,
    );
    await run("void Object.defineProperty(navigator,'clipboard',{value:undefined,configurable:true})");
    await click('[data-copy]');
    is(
      lang + ' copy blocked',
      await run(
        "document.activeElement.tagName==='TEXTAREA'&&document.activeElement.selectionEnd===document.activeElement.value.length",
      ),
    );
    await key('Escape');
    await size(1100, 760);
    await audit(lang + ' desktop result');
  }
  await go(pathToFileURL('site/fa/daily/index.html').href + '#' + prev, 200);
  await click('#share');
  is('file sharing uses public URL', (await contents()).endsWith(ADDRESS + 'fa/daily/#' + prev));
  await key('Escape');
  await cdp('Page.addScriptToEvaluateOnNewDocument', {
    source: "Object.defineProperty(window,'localStorage',{get(){throw Error('disabled')}})",
  });
  await go('daily/index.html', 180);
  is('explains unavailable storage', await shown('#temporary'));
  await guess('won');
});
