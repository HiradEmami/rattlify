import { test } from './lib/browser.mjs';
import { ADDRESS, languages, words } from '../src/shared/site.mjs';
import { pathToFileURL } from 'node:url';

await test('contracts', async ({ is, go, size, click, tap, run, key, until, audit, layoutReady }) => {
  const result = () => run('document.body.dataset.result');
  const current = () => run("document.querySelector('[aria-current=step]').dataset.round");
  const shown = (sel) => run('document.querySelector(' + JSON.stringify(sel) + ').getBoundingClientRect().height>0');
  const solve = async (pieces) => {
    await run(
      `for(const token of ${JSON.stringify(pieces)}) [...document.querySelectorAll('.keys button')].find(e=>e.textContent===token).click();document.querySelector('#check').click();`,
    );
    is('a loophole wins', (await result()) === 'won');
  };
  await size(1366, 800);
  await go('break/?from=friend#unknown', 150);
  is('unknown round falls back with a message', (await current()) === 'max' && (await shown('#unknown')));
  await click('#hint summary');
  is('hint opens', await shown('#hint p'));
  await click('#check');
  is('incomplete expression gets feedback', await shown('#incomplete'));
  await click('#values button');
  await click('#ops button');
  await click('#undo');
  await click('#check');
  is('broken promise', (await result()) === 'failed');
  await click('#clear');
  await click('#values button:last-child');
  await click('#check');
  is('correct function', (await result()) === 'honest');
  await click('#values button:nth-child(4)');
  await click('#check');
  is('loophole', (await result()) === 'won');
  is(
    'reveals counterexample',
    await run("document.querySelector('#actual').textContent!==document.querySelector('#wanted').textContent"),
  );
  await audit('winning panel');
  await click('#share-win');
  await audit('share dialog');
  is(
    'canonical link with no query or solution',
    (await run("document.querySelector('#url').value")) === ADDRESS + 'break/#max',
  );
  await run(
    "void Object.defineProperty(navigator,'clipboard',{value:{writeText:async value=>window.copied=value},configurable:true})",
  );
  await key('Enter');
  is('copies the public link', (await run('window.copied')) === ADDRESS + 'break/#max');
  await key('Escape');
  await click('#next');
  is('next round starts empty', (await current()) === 'double' && !(await shown('.result')));
  await run('history.back()');
  await until("location.hash==='#unknown'");
  is('back recovers previous challenge', (await current()) === 'max');
  await click('[data-round=double]');
  for (const tokens of [['4'], ['|a − b|', '×', '2'], ['min(a, b)'], ['n', '×', '3'], ['a', '≥', 'b']]) {
    await solve(tokens);
    if ((await current()) !== 'lock') await click('#next');
  }
  is('all six solved', await shown('#finished'));
  await click('#next');
  is('restart', (await current()) === 'max' && (await run("document.querySelectorAll('.done').length===0")));
  await size(320, 680);
  await tap('[data-round=gap]');
  await solve(['|a − b|', '×', '2']);
  await tap('.picker summary');
  await tap('.languages a:last-child');
  await until("location.pathname.includes('/zh/break/') && document.querySelector('[aria-current=step]')");
  is(
    'changing language keeps the challenge and progress',
    (await current()) === 'gap' &&
      (await run(
        "location.pathname.includes('/zh/break/') && document.querySelector('[data-round=gap]').classList.contains('done')",
      )),
  );
  for (const lang of Object.keys(languages())) {
    const prefix = lang === 'en' ? '' : lang + '/';
    const text = await words('break', lang);
    await size(320, 680, 'dark');
    await go(prefix + 'break/index.html#lock', 180);
    is(
      lang + ' localized deep link',
      (await current()) === 'lock' &&
        (await run("document.querySelector('#name').textContent")) === text.script.rounds.lock.name,
    );
    is(
      lang + ' language switch preserves challenge',
      await run("Array.from(document.querySelectorAll('.languages a')).every(a=>a.hash==='#lock')"),
    );
    await audit(lang + ' narrow layout');
    await click('.picker summary');
    await audit(lang + ' narrow language picker');
    await key('Escape');
    await solve(['a', '≥', 'b']);
    // The result scrolls into view and animates. Measure and tap only once it has landed.
    await until("document.querySelector('.result').getAnimations().length === 0");
    await layoutReady();
    await audit(lang + ' narrow win');
    await tap('#share-win');
    await until("document.querySelector('#url').closest('dialog').open");
    is(lang + ' opens the share dialog on tap', await shown('#url'));
    is(
      lang + ' preserves language in shared link',
      (await run("document.querySelector('#url').value")) === ADDRESS + prefix + 'break/#lock',
    );
    await run("void Object.defineProperty(navigator,'clipboard',{value:undefined,configurable:true})");
    await tap('#copy');
    is(
      lang + ' manual copy',
      await run(
        "document.activeElement.id==='url'&&document.activeElement.selectionEnd===document.activeElement.value.length",
      ),
    );
    await tap('#close');
    await size(1090, 760);
    await click('.picker summary');
    await audit(lang + ' language picker');
    await key('Escape');
    is(lang + ' picker closes', !(await run("document.querySelector('.picker').open")));
    await click('[data-round=middle]');
    await audit(lang + ' desktop layout');
  }
  await go(pathToFileURL('site/fr/break/index.html').href + '#square', 250);
  await click('#share');
  is(
    'offline sharing never includes local file names',
    (await run("document.querySelector('#url').value")) === ADDRESS + 'fr/break/#square',
  );
  await key('Escape');
  await run("void Object.defineProperty(window,'localStorage',{get(){throw Error('disabled')}})");
  await solve(['n', '×', '3']);
});
