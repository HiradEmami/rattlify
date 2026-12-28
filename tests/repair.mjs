import { pathToFileURL } from 'node:url';
import { test } from './lib/browser.mjs';
import { ADDRESS, languages, speaks, words } from '../src/shared/site.mjs';
await test('repair', async ({ is, go, until, size, click, tap, run, key, cdp, audit, layoutReady }) => {
  const shown = (sel) => run('document.querySelector(' + JSON.stringify(sel) + ').getBoundingClientRect().height>0');
  const text = (sel) => run('document.querySelector(' + JSON.stringify(sel) + ').textContent');
  const share = () => run("document.querySelector('textarea').value");
  const state = () => run('document.body.dataset.state');
  const option = (n) => '#options button:nth-child(' + n + ')';
  const move = async (list, kind, hit = click) => {
    for (const n of list) await hit(option(n));
    await hit('#test');
    is(kind + ' outcome', (await state()) === kind, await state());
  };
  await size(1366, 850);
  await go('index.html', 180);
  await click('.fix-game');
  await until("document.querySelector('#options button')");
  await layoutReady();
  is('home page opens the workshop', (await state()) === 'editing');
  await audit('desktop workshop');
  await go('break/index.html#max', 180);
  // a + b gives 6 for (3,3), whereas the built-in example returns 9.
  await run(
    `for(const token of ['a','+','b']) [...document.querySelectorAll('.keys button')].find(e=>e.textContent===token).click()`,
  );
  await click('#check');
  is('Break My Contract found a loophole', (await text('#actual')) === '6');
  await click('#repair');
  await until("document.querySelector('#options button')");
  await layoutReady();
  is('the same example is shown', (await text('#wrong')) === '6' && (await text('#correct')) === '3');
  is('link only contains the round', await run("location.href.endsWith('/fix/index.html#max')"));
  await click('#share');
  is('puzzle link with no guesses', (await share()).endsWith(ADDRESS + 'fix/#max'));
  await key('Escape');
  await click('#hint summary');
  await move([1], 'weak');
  is('counterexample and count', (await shown('#remaining')) && (await text('#count')) === '285');
  await audit('weak repair');
  await move([2], 'strict');
  is(
    'strict points to correct answer and selected clause',
    (await text('#witness')) === 'a = 0, b = 0  →  r = 0' && (await shown('button.blocked')),
  );
  await audit('strict repair');
  await go('fix/index.html?local=private#max', 170);
  is('partial work persists', (await state()) === 'strict' && (await text('#tries')) === '2');
  await click(option(2));
  is('revisiting a tested subset keeps the score', (await state()) === 'weak' && (await text('#tries')) === '2');
  await run("document.querySelector('#options button:nth-child(3)').focus()");
  await key(' ');
  await click('#test');
  is('keyboard selection wins', (await state()) === 'won');
  await audit('successful repair');
  await run(
    "void Object.defineProperty(navigator,'clipboard',{value:{writeText:async v=>{window.copied=v}},configurable:true})",
  );
  await click('#share-win');
  const result = await share();
  const lines = result.split('\n');
  is(
    'spoiler-free score',
    lines.length === 4 &&
      lines[1] === '🟥🟨🟩' &&
      lines[2] === 'Tries 3 · Hint used' &&
      lines[3] === ADDRESS + 'fix/#max/3h',
    result,
  );
  is(
    'no query, code or guesses',
    !result.includes('private') && !result.includes('r =') && !result.includes('∈') && !result.includes('a + b'),
  );
  await key('Enter');
  is('can copy', (await run('window.copied')) === result);
  await key('Escape');
  for (const [id, list] of [
    ['double', [1, 4]],
    ['gap', [1, 2, 4]],
    ['middle', [2, 3]],
    ['square', [4]],
    ['lock', [1, 3]],
  ]) {
    await click('#next');
    is('next puzzle ' + id, (await run('location.hash')) === '#' + id);
    await move(list, 'won');
  }
  is(
    'all six repaired',
    (await shown('#finished')) && !(await shown('#next')) && (await text('#progress')) === '6 / 6',
  );
  await click('#replay');
  is(
    'practice leaves solved badges intact',
    (await state()) === 'editing' && (await text('#tries')) === '0' && (await text('#progress')) === '6 / 6',
  );
  await run('history.back()');
  await until("location.hash==='#square'");
  is('back to completed repair', (await state()) === 'won');
  await go('fix/index.html#not-a-real-round', 150);
  is('unknown round falls back with a message', await shown('#unknown'));
  // A fresh recipient gets a new document. Changing only a hash retains the old in-memory board.
  await go('index.html', 150);
  await size(320, 680, 'dark');
  for (const [i, lang] of Object.keys(languages())
    .filter((lang) => speaks('fix', lang))
    .entries()) {
    const t = await words('fix', lang);
    const prefix = lang === 'en' ? '' : lang + '/';
    await run('localStorage.clear()');
    await go(prefix + 'fix/index.html#gap/3h', 180);
    is(
      lang + ' translated deep link',
      (await text('h1')) === t.title && (await text(option(2) + ' span')) === t.script.choices.distance,
    );
    is(lang + ' friend gets a target and fresh board', (await shown('#target')) && (await state()) === 'editing');
    is(
      lang + ' language links keep score',
      await run(
        "Array.from(document.querySelectorAll('.languages a')).every(a=>a.hash==='#gap/3h'&&!a.getAttribute('href').includes(':'))",
      ),
    );
    await audit(lang + ' phone');
    await click('.picker summary');
    await audit(lang + ' picker');
    await key('Escape');
    await move([1, 2, 4], 'won', i === 0 ? tap : click);
    await audit(lang + ' win');
    await click('#share-win');
    const message = await share();
    is(lang + ' own score replaces target', message.endsWith(ADDRESS + prefix + 'fix/#gap/1n'), message);
    await run("void Object.defineProperty(navigator,'clipboard',{value:undefined,configurable:true})");
    await click('[data-copy]');
    is(
      lang + ' clipboard fallback',
      await run(
        "document.activeElement.tagName==='TEXTAREA'&&document.activeElement.selectionEnd===document.activeElement.value.length",
      ),
    );
    await key('Escape');
  }
  await click('.picker summary');
  await click('.languages a[hreflang=fr]');
  await until("document.documentElement.lang==='fr' && document.querySelector('#win')");
  is(
    'switching languages preserves the challenge, target, and progress',
    (await state()) === 'won' && (await run('location.hash')) === '#gap/3h' && (await shown('#target')),
  );
  await go(pathToFileURL('site/ja/fix/index.html').href + '#square', 200);
  await click('#share');
  is('offline uses public URL', (await share()).endsWith(ADDRESS + 'ja/fix/#square'));
  await key('Escape');
  await cdp('Page.addScriptToEvaluateOnNewDocument', {
    source:
      "for(const name of ['localStorage','sessionStorage']) Object.defineProperty(window,name,{get(){throw Error('disabled')}})",
  });
  await go('fix/index.html#double', 200);
  is('blocked storage explained', await shown('#temporary'));
  await move([1, 4], 'won');
});
