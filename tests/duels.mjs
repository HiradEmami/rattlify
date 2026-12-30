import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { test } from './lib/browser.mjs';
import { ROOT, ADDRESS } from '../src/shared/site.mjs';
import build from '../src/duels/build.mjs';
import { readLink, link, draw, time } from '../src/duels/model.js';
import { deck } from '../src/duels/deck.mjs';

await test('duels', async ({ go, site, run, size, wait, until, audit, is, click, tap, key, cdp }) => {
  const text = (s) => run('document.querySelector(' + JSON.stringify(s) + ').textContent');
  const phase = () => run('document.querySelector("main").dataset.phase');
  const side = (n) => '[data-side="' + n + '"]';
  const option = (kind) => '[data-pick="' + kind + '"]';
  const digit = async (n) => {
    for (const type of ['rawKeyDown', 'keyUp'])
      await cdp('Input.dispatchKeyEvent', { type, key: String(n), code: 'Digit' + n, windowsVirtualKeyCode: 48 + n });
  };
  const seeRound = (i) => until('document.querySelector("#round").textContent === "Round ' + (i + 1) + ' of 5"');
  const snapshot = () => run('Array.from(document.querySelectorAll("#game code"),c=>c.textContent)');
  const url = () => run('document.querySelector("#link").value');
  const card = async () => {
    await click('#card');
    await until('!document.querySelector("#save").disabled || !document.querySelector("#error").hidden');
    is(
      'PNG is ready',
      await run('!document.querySelector("#canvas").hidden && !document.querySelector("#save").disabled'),
    );
    await run(
      'HTMLAnchorElement.prototype.click=function(){window.fileInfo=[this.download,this.href.slice(0,22),this.href.length]}',
    );
    await click('#save');
    const data = await run('window.fileInfo');
    is(
      'save exports a real PNG',
      data?.[0] === 'rattlify-duel.png' && data[1] === 'data:image/png;base64,' && data[2] > 10000,
    );
    is(
      'image includes a colored scene and scoreboard',
      await run(
        '(()=>{const c=document.querySelector("#canvas"),p=c.getContext("2d");return c.width===1200&&c.height===840&&p.getImageData(60,200,1,1).data[3]===255&&p.getImageData(60,505,1,1).data[0]>230})()',
      ),
    );
    await key('Escape');
  };
  await size(1366, 800);
  await go('index.html');
  await click('.activities a[href="duels/index.html"]');
  await until(
    'location.pathname.endsWith("/duels/index.html")&&document.querySelector("main")?.dataset.phase==="ready"',
  );
  is('lobby on homepage link', (await phase()) === 'ready' && (await text('#start span')) === 'Play as Ruby');
  await click('#rules');
  is('rules explain how to judge the match', (await text('#guide')).includes('faster player'));
  await key('Escape');
  await click(side(1));
  is('can choose Jade', (await text('#start span')) === 'Play as Jade');
  const first = [];
  await click('#start');
  is('Jade plays first', (await text('#turn strong')) === 'Jade’s turn' && (await phase()) === 'play');
  await wait(240);
  is('clock runs while choosing', (await text('#time')) !== '00:00.0');
  for (let i = 0; i < 5; i++) {
    await seeRound(i);
    first.push(await snapshot());
    await digit(2);
    if (i === 0) {
      await digit(3);
      is(
        'double input ignored',
        (await text('#round')) === 'Round 1 of 5' && (await text('#tips')) === 'Answer locked',
      );
    }
  }
  is(
    'first player can share',
    (await phase()) === 'sent' &&
      (await run('!document.querySelector("#send").hidden && document.querySelector("#card").hidden')),
  );
  await click('#send');
  const invite = await url();
  const match = readLink(new URL(invite).hash);
  is(
    'invitation carries one score',
    invite.startsWith(site + 'duels/index.html#d1/') && match.results.length === 1 && match.host === 1,
  );
  const group = draw(match.seed, deck());
  is(
    'invitations reproduce exact functions and calls',
    JSON.stringify(group.map((c) => [c.code, c.label])) === JSON.stringify(first),
  );
  is('score counts one answer per round', match.results[0].hits === group.filter((c) => c.kind === 'skip').length);
  await run('navigator.clipboard.writeText=async t=>{window.savedLink=t}');
  await click('#copy');
  is('copies the real invitation link', (await run('window.savedLink')) === invite);
  await key('Escape');
  await click('#review');
  const missed = group.find((c) => c.kind !== 'skip');
  is(
    'review starts at first miss',
    (await text('#recap .input code')) === missed.label && (await text('#pick')) === 'Call excluded',
  );
  const lab = await run('document.querySelector("#lab").href');
  is('selected call opens in Playground', lab === site + 'playground/index.html' + missed.hash);
  await click('#next');
  await click('#prev');
  is('review is navigable', (await text('#recap .input code')) === missed.label);
  await key('Escape');
  await go(lab);
  is('imported exercise has the same code', (await run('document.querySelector("#code").value')) === missed.code);
  is(
    'exercise has no compiler record',
    await run('document.querySelector("#record").hidden&&document.querySelector("#original").hidden'),
  );
  await size(390, 844);
  await go(invite.replace('#', '?private=1#'));
  is('fresh device assigns other side', (await phase()) === 'invite' && (await text('#start span')) === 'Play as Ruby');
  is(
    'no opponent score before the finish',
    await run('document.querySelector("#standings").hidden && document.querySelector("#review").hidden'),
  );
  await tap('#start');
  for (let i = 0; i < 5; i++) {
    await seeRound(i);
    is('identical call ' + i, JSON.stringify(await snapshot()) === JSON.stringify(first[i]));
    await tap(option(group[i].kind));
  }
  is('perfect second player wins', (await phase()) === 'final' && (await text('#title')) === 'Ruby wins!');
  is(
    'correct columns and times',
    (await text('#standings div:first-child small')) === '100% accuracy' &&
      (await text('#standings div:last-child bdi')) === time(match.results[0].ticks),
  );
  await tap('#send');
  const results = await url();
  const both = readLink(new URL(results).hash);
  is(
    'result strips private URL state',
    results === site + 'duels/index.html' + link(both) &&
      both.host === 1 &&
      both.seed === match.seed &&
      both.results[1].hits === 5,
  );
  await key('Escape');
  await size(1366, 800);
  await go(results);
  is(
    'return link shows same winner with no answer history',
    (await text('#title')) === 'Ruby wins!' && (await run('document.querySelector("#review").hidden')),
  );
  await card();
  await click('#new');
  is('new match returns to a clean lobby', (await phase()) === 'ready' && (await run('location.hash===""')));
  await click('#start');
  for (let i = 0; i < 5; i++) {
    await seeRound(i);
    await click(option('pass'));
  }
  await click('#hand');
  is(
    'local handoff conceals first player history',
    (await phase()) === 'handoff' &&
      (await run('document.querySelector("#review").hidden&&document.querySelector("#standings").hidden')),
  );
  await click('#start');
  for (let i = 0; i < 5; i++) {
    await seeRound(i);
    await digit(3);
  }
  is(
    'two local turns reach a shareable result',
    (await phase()) === 'final' && (await run('!document.querySelector("#card").hidden')),
  );
  const same = { hits: 3, ticks: 350 };
  const tied = link({ seed: 456, host: 1, results: [same, same] });
  const faster = link({ seed: 456, host: 1, results: [{ hits: 3, ticks: 349 }, same] });
  await go('duels/index.html' + faster);
  is(
    'tenth of a second breaks tie',
    (await text('#title')) === 'Jade wins!' && (await text('#detail')).includes('faster'),
  );
  await go('duels/index.html' + tied);
  is(
    'equal scores and time tie',
    (await text('#title')) === 'It’s a draw!' && (await run('!document.querySelector(".winner")')),
  );
  await go('duels/index.html#d1/0/0/no');
  is(
    'invalid challenge cannot start as a result',
    (await phase()) === 'ready' && (await run('!document.querySelector("#bad").hidden')),
  );
  await click('#theme');
  is('theme changes', await run('document.documentElement.dataset.theme==="dark"'));
  await run('delete document.documentElement.dataset.theme');
  for (const [w, h] of [
    [320, 680],
    [390, 844],
    [470, 800],
    [720, 900],
    [768, 960],
    [861, 780],
    [1024, 768],
    [1366, 800],
  ]) {
    for (const scheme of ['light', 'dark']) {
      await size(w, h, scheme);
      await run('reset({seed:102,host:0,results:[]});document.querySelector("#bad").hidden=true');
      await audit('ready ' + w + ' ' + scheme);
      await run('document.querySelector("#start").click()');
      await audit('play ' + w + ' ' + scheme);
      await run('stop();match.results.push({hits:3,ticks:245});answers=cards.map(c=>c.kind);lobby("sent")');
      await audit('sent ' + w + ' ' + scheme);
      await run('match.results.push({hits:4,ticks:224});lobby("final")');
      await audit('final ' + w + ' ' + scheme);
    }
  }
  const preview = path.join(ROOT, '.work', 'duels-languages');
  process.env.BUILD_LANGS = 'en,xx,xr';
  for (const lang of ['en', 'xx', 'xr']) {
    const dir = path.join(preview, lang === 'en' ? '' : lang, 'duels');
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), await build(lang));
  }
  await size(320, 680);
  const offline = pathToFileURL(path.join(preview, 'xr', 'duels', 'index.html')).href;
  await go(offline + new URL(invite).hash);
  await audit('RTL invitation');
  await tap('.picker summary');
  await until('document.querySelector(".languages a").hash===location.hash');
  await audit('RTL menu');
  await tap('.languages a[hreflang="en"]');
  await until('document.documentElement.lang==="en"&&document.querySelector("main")?.dataset.phase==="invite"');
  is(
    'language change keeps invitation',
    (await phase()) === 'invite' && (await run('location.hash')) === new URL(invite).hash,
  );
  await tap('#start');
  is('offline play keeps first call', JSON.stringify(await snapshot()) === JSON.stringify(first[0]));
  await go(offline + tied);
  await audit('RTL result');
  await size(1024, 768);
  await go(pathToFileURL(path.join(preview, 'duels', 'index.html')).href + tied);
  await card();
  await run('navigator.clipboard.writeText=async()=>{throw new Error("blocked")}');
  await click('#send');
  await click('#copy');
  is(
    'offline clipboard fallback has no local path',
    (await run('document.querySelector("#link").selectionEnd===document.querySelector("#link").value.length')) &&
      (await url()) === ADDRESS + 'duels/' + tied,
  );
});
