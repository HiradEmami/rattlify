import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { test } from './lib/browser.mjs';
import { ADDRESS, SITE, languages, speaks, words } from '../src/shared/site.mjs';
import { values, outcome, puzzle } from '../src/daily/rounds.js';

await test('passport', async ({ is, site, cdp, go, size, click, tap, run, key, until, layoutReady, audit }) => {
  const url = site + 'passport/index.html';
  const open = async (hash = '') => {
    await go(url + hash, 200);
    await layoutReady();
  };
  const text = (sel) => run('document.querySelector(' + JSON.stringify(sel) + ').textContent');
  const shown = (sel) => run('document.querySelector(' + JSON.stringify(sel) + ').checkVisibility()');
  const link = () => run("document.querySelector('#go').href");
  const message = () => run("document.querySelector('textarea').value");
  const saved = () => run('JSON.stringify(localStorage)');
  const tile = (id) => '.tile[data-stamp=' + id + ']';
  const day = '2026-12-20';
  await cdp('Page.addScriptToEvaluateOnNewDocument', {
    source:
      'Date.now=()=>' +
      Date.parse(day + 'T11:00:00Z') +
      ";Object.defineProperty(navigator,'share',{value:async data=>window.sent=data.text})",
  });
  await size(1366, 850);
  await go(site + 'index.html', 180);
  await click('.passport-link');
  await until("document.querySelector('.tile')");
  await layoutReady();
  is('home opens Passport', (await run('location.href')) === url);
  is('empty by default', (await text('#count')) === '0 / 12' && (await saved()) === '{}');
  await audit('empty');
  await click('#next');
  is('suggestion opens first lesson', (await link()).endsWith('/learn/index.html#what-is-rattle'));
  await click('#go');
  await until("document.querySelector('#what-is-rattle .done')");
  await layoutReady();
  await click('#what-is-rattle .done');
  await open();
  is(
    'completion comes from the actual lesson',
    (await text(tile('trail') + ' .tally')) === 'Earned' && (await text(tile('camp') + ' .tally')) === '1 / 10',
  );
  await click(tile('camp'));
  is('next lesson skips closed goal', (await link()).endsWith('/learn/index.html#first-contract'));
  await key('Escape');
  await click(tile('crack'));
  await click('#go');
  await until("document.querySelector('.keys button')");
  await run("Array.from(document.querySelectorAll('.keys button')).find(e=>e.textContent==='9').click()");
  await click('#check');
  is('broke a contract', await run("document.body.dataset.result==='won'"));
  await open();
  await click(tile('repair'));
  await click('#go');
  await until("document.querySelector('#options button')");
  await click('#options button:nth-child(3)');
  await click('#test');
  is('fixed a contract', await run("document.body.dataset.state==='won'"));
  await open();
  await click(tile('sleuth'));
  await click('#go');
  await until("document.querySelector('#probes button')");
  for (const n of [2, 3]) {
    await click('#probes button:nth-child(' + n + ')');
    await click('#run');
  }
  await click('#suspects button:nth-child(2)');
  await click('#submit');
  is('solved a case', await run("document.body.dataset.state==='solved'"));
  await click('#replay');
  await open();
  is(
    'real challenge wins and replays are reflected',
    (await text(tile('sheriff') + ' .tally')) === '3 / 18' && (await text('#count')) === '4 / 12',
  );
  await click(tile('sheriff'));
  is('points at first remaining challenge', (await link()).endsWith('break/index.html#double'));
  await key('Escape');
  await click(tile('dawn'));
  await click('#go');
  await until("document.querySelector('#keys button')");
  const answer = values.find((n) => outcome(puzzle(day), n) === 'won');
  await click('#keys button:nth-child(' + (answer + 1) + ')');
  await click('#submit');
  await open('?example=private');
  is('real daily victory', (await text('#count')) === '5 / 12');
  await click(tile('orbit'));
  is('no more credit today', (await shown('#wait')) && !(await shown('#go')));
  await key('Escape');
  const before = await saved();
  await run(
    "void Object.defineProperty(navigator,'clipboard',{value:{writeText:async v=>{window.copied=v}},configurable:true})",
  );
  await click('#share');
  const result = await message();
  is(
    'only stamps, count and a public link',
    result === ['Rattlify Passport · 5 / 12', '🟩⬜⬜⬜⬜⬜', '🟩⬜🟩🟩🟩⬜', ADDRESS + 'passport/#v1-741'].join('\n'),
    result,
  );
  await key('Enter');
  is('keyboard copy', (await run('window.copied')) === result);
  await click('[data-send]');
  is('native sharing gets exactly the preview', (await run('window.sent')) === result);
  await key('Escape');
  await open('#v1-fff');
  is(
    'shared book is visibly separate',
    (await shown('#mine')) &&
      !(await shown('#share')) &&
      (await shown('#complete')) &&
      (await text('#count')) === '12 / 12',
  );
  await click(tile('sheriff'));
  is('compare against own progress', (await text('#status')).includes('3 / 18'));
  await key('Escape');
  await click('#mine');
  is(
    'switching back restores the original',
    (await text('#count')) === '5 / 12' && !(await run('location.hash')) && (await shown('#share')),
  );
  await open('#v1-800');
  is('impossible snapshot cannot award a badge', (await shown('#unknown')) && (await text('#count')) === '5 / 12');
  is('viewing results does not write storage', before === (await saved()));
  await go(site + 'index.html', 150);
  await run('localStorage.clear()');
  await open(new URL(result.split('\n').at(-1)).hash);
  is('recipient sees the shared score', (await text('#count')) === '5 / 12' && (await shown('#mine')));
  await click('#mine');
  is('recipient starts fresh', (await text('#count')) === '0 / 12' && (await saved()) === '{}');
  await run(
    "localStorage.setItem('learn-rattle.game',JSON.stringify(['guest','guest']));window.dispatchEvent(new StorageEvent('storage',{key:'learn-rattle.game'}))",
  );
  is('cross-tab progress refreshes', (await text(tile('mosaic') + ' .tally')) === '1 / 8');
  for (const [w, h, mode] of [
    [320, 680, 'light'],
    [390, 844, 'dark'],
    [560, 780, 'light'],
    [768, 930, 'dark'],
    [801, 900, 'light'],
    [1024, 756, 'light'],
  ]) {
    await size(w, h, mode);
    await layoutReady();
    await audit('book ' + w);
  }
  await size(375, 780, 'dark', [{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await run("document.documentElement.dir='rtl'");
  await audit('RTL book');
  await tap(tile('piece'));
  await audit('RTL details');
  await key('Escape');
  await tap('#share');
  await audit('phone sharing');
  await run("void Object.defineProperty(navigator,'clipboard',{value:undefined,configurable:true})");
  await click('[data-copy]');
  is(
    'manual copy fallback',
    await run(
      "document.activeElement.tagName==='TEXTAREA'&&document.activeElement.selectionEnd===document.activeElement.value.length",
    ),
  );
  await key('Escape');
  // A new activity language must work from a shared link, on phones and from home.
  const langs = Object.keys(languages()).filter((lang) => speaks('passport', lang));
  for (const lang of langs) {
    const prefix = lang === 'en' ? '' : lang + '/';
    const t = await words('passport', lang);
    await size(320, 680, 'dark');
    await go(site + prefix + 'passport/index.html#v1-741', 180);
    is(
      lang + ' translated shared collection',
      (await text('h1')) === t.title && (await text('#whose')) === t.friend && (await shown('#mine')),
    );
    is(
      lang + ' links keep stamps',
      await run(
        "Array.from(document.querySelectorAll('.languages a')).every(a=>a.hash==='#v1-741'&&!a.getAttribute('href').includes(':'))",
      ),
    );
    await audit(lang + ' shared on phone');
    await click('.picker summary');
    await audit(lang + ' picker');
    await key('Escape');
    await click(tile('sheriff'));
    is(
      lang + ' localized comparison',
      (await text('#requirement')) === t.stamps.sheriff.goal &&
        (await link()).endsWith(prefix + 'break/index.html#max'),
    );
    await audit(lang + ' stamp dialog');
    await key('Escape');
    await click('#mine');
    is(
      lang + ' personal book preserved',
      (await text('#whose')) === t.personal && (await text(tile('piece') + ' .tally')) === t.earned,
    );
    await audit(lang + ' personal on phone');
    await click('#share');
    is(lang + ' public URL', (await message()).endsWith(ADDRESS + prefix + 'passport/#v1-008'));
    await audit(lang + ' copy dialog');
    await key('Escape');
    await size(1300, 810);
    await audit(lang + ' desktop');
  }
  await run("location.hash='v1-741'");
  await until("!document.querySelector('#mine').hidden");
  await click('.picker summary');
  await click('.languages a[hreflang=fr]');
  // The button is parsed before the shared collection is rendered and laid out.
  await until("document.documentElement.lang==='fr' && document.readyState==='complete'");
  await layoutReady();
  is(
    'switch keeps shared data and personal stamps separate',
    (await shown('#mine')) && (await text('#count')) === '5 / 12' && (await run('location.hash')) === '#v1-741',
  );
  await click('#mine');
  is('one stamp follows a language switch', (await text('#count')) === '1 / 12');
  const disk = pathToFileURL(path.join(SITE, 'passport', 'index.html')).href;
  await go(disk + '#v1-001', 180);
  await click('#mine');
  await click('#share');
  is(
    'offline shares never include disk paths',
    (await message()).includes(ADDRESS + 'passport/#v1-') && !(await message()).includes('file:'),
  );
  await key('Escape');
  await cdp('Page.addScriptToEvaluateOnNewDocument', {
    source: "Object.defineProperty(window,'localStorage',{get(){throw Error('disabled')}})",
  });
  await open('#v1-fff');
  is(
    'blocked storage explained, shared view still works',
    (await shown('#temporary')) && (await text('#count')) === '12 / 12',
  );
  await click('#mine');
  is('no phantom stamps', (await text('#count')) === '0 / 12');
});
