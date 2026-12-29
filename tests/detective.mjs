import { pathToFileURL } from 'node:url';
import { test } from './lib/browser.mjs';
import { ADDRESS, languages, speaks, words } from '../src/shared/site.mjs';

await test('detective', async ({ is, go, until, size, click, tap, run, key, cdp, audit, layoutReady }) => {
  const text = (sel) => run('document.querySelector(' + JSON.stringify(sel) + ').textContent');
  const shown = (sel) => run('document.querySelector(' + JSON.stringify(sel) + ').getBoundingClientRect().height>0');
  const share = () => run("document.querySelector('textarea').value");
  const state = () => run('document.body.dataset.state');
  const option = (group, n) => '#' + group + ' button:nth-child(' + (n + 1) + ')';
  const probe = async (n, hit = click) => {
    await hit(option('probes', n));
    await hit('#run');
  };
  const verdict = async (n, want, hit = click) => {
    await hit(option('suspects', n));
    await hit('#submit');
    const kind = await state();
    is('verdict ' + want, kind === want, kind);
  };
  await size(1366, 850);
  await go('index.html', 180);
  await click('.detective-game');
  await until("document.querySelector('#probes button')");
  await layoutReady();
  is('home opens the first case', (await state()) === 'investigating' && (await text('#name')) === 'The silent bell');
  await audit('initial case');
  await click('#share');
  is(
    'unplayed case shares just the challenge',
    (await share()).split('\n').length === 2 && (await share()).endsWith(ADDRESS + 'detective/#bell'),
  );
  await key('Escape');
  await verdict(1, 'open');
  is('no lucky guesses', (await shown('#feedback')) && !(await shown('#mismatch')));
  await click('#hint summary');
  await click(option('probes', 1));
  is(
    'preview predicts without running a test',
    await run(
      "Array.from(document.querySelectorAll('#suspects code'),e=>e.textContent).join()==='→ 0,→ 1,→ 1' && document.querySelectorAll('#evidence tr').length===1",
    ),
  );
  await click('#run');
  is(
    'observed label and disabled duplicate',
    (await text('#run span')) === 'Observed 1' && (await run("document.querySelector('#run').disabled")),
  );
  await verdict(1, 'open');
  await verdict(0, 'conflict');
  is(
    'specific counterexample',
    (await text('#example')) === '5' && (await text('#guess')) === '0' && (await text('#actual')) === '1',
  );
  await audit('contradiction');
  await click('#submit');
  await go('detective/index.html?local=private#bell', 180);
  is(
    'partial evidence and hint persist',
    (await text('#tests')) === '1 / 4' && (await shown('#hint p')) && (await shown('#suspects .ruled-out')),
  );
  await probe(2);
  await run("document.querySelector('#suspects button:nth-child(2)').focus()");
  await key(' ');
  await click('#submit');
  is(
    'keyboard selection wins',
    (await state()) === 'solved' && (await shown('#repair')) && (await shown('a[data-lesson=bell]')),
  );
  await audit('case closed');
  await run(
    "void Object.defineProperty(navigator,'clipboard',{value:{writeText:async v=>{window.copied=v}},configurable:true})",
  );
  await click('#share-win');
  const result = await share();
  is(
    'only case, score and canonical URL are shared',
    result ===
      [
        'Rattlify · Rattle Detective · The silent bell',
        'Tests 2 · False leads 1 · Hint used',
        ADDRESS + 'detective/#bell/2-1h',
      ].join('\n'),
    result,
  );
  await key('Enter');
  is('keyboard copy', (await run('window.copied')) === result);
  await key('Escape');
  for (const [id, a, b, n] of [
    ['gold', 0, 2, 0],
    ['fare', 1, 2, 2],
    ['flood', 0, 1, 2],
    ['seat', 0, 2, 0],
    ['swap', 1, 2, 1],
  ]) {
    await click('#next');
    is('opens ' + id, (await run('location.hash')) === '#' + id);
    await probe(a);
    await probe(b);
    await verdict(n, 'solved');
    is(
      id + ' reveals a single lesson',
      (await shown('a[data-lesson=' + id + ']')) &&
        (await run("document.querySelectorAll('a[data-lesson]:not([hidden])').length===1")),
    );
  }
  is(
    'all cases solved',
    (await text('#progress')) === '6 / 6' && (await shown('#finished')) && !(await shown('#next')),
  );
  await click('#replay');
  is(
    'replay keeps credit and clears the log',
    (await state()) === 'investigating' && (await text('#tests')) === '0 / 4' && (await text('#progress')) === '6 / 6',
  );
  await go('index.html', 150);
  await size(320, 680, 'dark');
  for (const [i, lang] of Object.keys(languages())
    .filter((lang) => speaks('detective', lang))
    .entries()) {
    const t = await words('detective', lang);
    const prefix = lang === 'en' ? '' : lang + '/';
    await run('localStorage.clear()');
    await go(prefix + 'detective/index.html#gold/3-1h', 180);
    is(
      lang + ' localized case',
      (await text('h1')) === t.title &&
        (await text('#name')) === t.script.files.gold.name &&
        (await text('#suspects button span')) === t.script.files.gold.theories[0],
    );
    is(
      lang + ' clean recipient board and target',
      (await shown('#target')) &&
        (await state()) === 'investigating' &&
        (await run("document.querySelectorAll('#evidence tr').length===1 && !document.querySelector('#hint').open")),
    );
    is(
      lang + ' links keep target',
      await run(
        "Array.from(document.querySelectorAll('.languages a')).every(a=>a.hash==='#gold/3-1h'&&!a.getAttribute('href').includes(':'))",
      ),
    );
    await audit(lang + ' phone');
    await click('.picker summary');
    await audit(lang + ' language menu');
    await key('Escape');
    const hit = i === 0 ? tap : click;
    await probe(0, hit);
    is(lang + ' observed label', (await text('#run span')) === t.observed + ' 8');
    await probe(2, hit);
    await verdict(0, 'solved', hit);
    await audit(lang + ' win');
    await click('#share-win');
    const message = await share();
    is(
      lang + ' shares own score',
      message.startsWith('Rattlify · ' + t.title + ' · ' + t.script.files.gold.name + '\n') &&
        message.endsWith(ADDRESS + prefix + 'detective/#gold/2-0n'),
      message,
    );
    await run("void Object.defineProperty(navigator,'clipboard',{value:undefined,configurable:true})");
    await click('[data-copy]');
    is(
      lang + ' manual copy fallback',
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
    'language change keeps progress and target',
    (await state()) === 'solved' && (await run('location.hash')) === '#gold/3-1h' && (await shown('#target')),
  );
  await go(pathToFileURL('site/ja/detective/index.html').href + '#seat', 200);
  await click('#share');
  is('offline share uses public URL', (await share()).endsWith(ADDRESS + 'ja/detective/#seat'));
  await key('Escape');
  await cdp('Page.addScriptToEvaluateOnNewDocument', {
    source:
      "Object.defineProperty(window,'localStorage',{get(){throw Error('disabled')}});Object.defineProperty(navigator,'share',{value:async data=>{window.sent=data.text}})",
  });
  await go('detective/index.html#unknown', 200);
  is('invalid link and blocked storage explained', (await shown('#unknown')) && (await shown('#temporary')));
  await probe(1);
  await probe(2);
  await verdict(1, 'solved');
  await click('#share-win');
  await click('[data-send]');
  is('native share uses the same text', (await run('window.sent')) === (await share()));
});
