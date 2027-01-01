import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { test } from './lib/browser.mjs';
import { ROOT, ADDRESS } from '../src/shared/site.mjs';
import build from '../src/museum/build.mjs';
import { exhibits } from '../src/museum/model.js';
import { decode } from '../src/playground/links.js';

await test('museum', async ({ go, site, run, size, wait, until, audit, is, click, tap, key, cdp }) => {
  const text = (s) => run('document.querySelector(' + JSON.stringify(s) + ').textContent');
  const state = () => run('document.querySelector("#status").dataset.kind');
  const active = () => run('document.querySelector(".gallery [aria-pressed=true]").dataset.id');
  const tab = (id) => '[data-id="' + id + '"]';
  const lab = () => run('document.querySelector("#lab").href');
  const model = () => run('document.querySelector("pre code").textContent');
  const count = () => run('document.querySelectorAll("#stamps .earned").length');
  await size(1366, 800);
  await go('index.html');
  await click('.activities a[href="museum/index.html"]');
  await until(
    'location.pathname.endsWith("/museum/index.html") && document.querySelector("#status")?.dataset.kind==="fail"',
  );
  is(
    'opens the museum from home',
    (await active()) === 'ariane' && (await text('output')) === '68' && (await count()) === 0,
  );
  is(
    'illustration is visible',
    await run(
      'document.querySelectorAll(".plate:not([hidden])").length===1 && document.querySelector(".plate:not([hidden])").getBoundingClientRect().height>150',
    ),
  );
  is('first boundary correctly explained', (await text('#feedback')).includes('32,768'));
  await click('#down');
  is('one less fits', (await state()) === 'pass' && (await text('output')) === '67');
  await click('#fix');
  is('fixing a passing case earns no stamp', (await count()) === 0);
  await click('#reset');
  is(
    'reset returns to failure',
    (await state()) === 'fail' && (await text('output')) === '68' && (await model()) === exhibits[0].code[0],
  );
  await run('document.querySelector("#value").focus()');
  await key('ArrowLeft');
  is('keyboard can reach boundary', (await state()) === 'pass');
  await key('ArrowRight');
  await key('Tab');
  await key('Tab');
  await key('Enter');
  is('keyboard can try the fix', (await state()) === 'skip' && (await count()) === 1);
  is('new requirement visible', (await text('pre .changed')).includes('32767'));
  const originalHeight = await run('document.querySelector(".gallery").offsetHeight');
  await click('#next');
  is(
    'next exhibit is Mars',
    (await active()) === 'mars' &&
      (await text('output')) === '20' &&
      (await state()) === 'fail' &&
      (await text('#feedback')).includes('89 N·s'),
  );
  await click('#down');
  is('the same zero in both units', (await state()) === 'pass' && (await text('output')) === '0');
  await click('#up');
  await click('#up');
  is('twice the impulse', (await text('#feedback')).includes('178 N·s'));
  await click('#fix');
  is(
    'conversion satisfies the promise',
    (await state()) === 'pass' && (await count()) === 2 && (await text('pre .changed')) === '{ lbf_s * 445 / 100 }',
  );
  is(
    'collecting a stamp leaves the controls in place',
    (await run('document.querySelector(".gallery").offsetHeight')) === originalHeight,
  );
  await click('#share');
  const shared = await run('document.querySelector("#link").value');
  is('share just this exhibit', shared === site + 'museum/index.html#b1/mars/40/1', shared);
  await run('navigator.clipboard.writeText=async t=>{window.savedLink=t}');
  await click('#copy');
  is('copied link', (await run('window.savedLink')) === shared);
  await key('Escape');
  await click(tab('azure'));
  is('invalid day 29', (await text('output')) === '29' && (await state()) === 'fail');
  await click('#down');
  is('Feb 28 valid', (await state()) === 'pass');
  await click('#up');
  await click('#fix');
  is(
    'uses the given expiry policy',
    (await count()) === 3 && (await state()) === 'pass' && (await text('#feedback')).includes('28, 2013'),
  );
  await click('#next');
  is('nine offline leaves three', (await state()) === 'fail' && (await text('#feedback')).includes('leaves 3'));
  await click('#fix');
  is('capacity guard excludes the request', (await state()) === 'skip' && (await count()) === 4);
  await click('#down');
  is('eight offline is allowed', (await state()) === 'pass' && (await text('#feedback')).includes('keeps 4'));
  await click('#ticket');
  is('tour complete', (await text('#total')) === '4 / 4 stamps' && (await text('#caption')).includes('all four'));
  await audit('complete ticket');
  await run('window.print=()=>{window.printed=true}');
  await click('#print');
  is('print action', await run('window.printed'));
  await cdp('Emulation.setEmulatedMedia', { media: 'print' });
  is(
    'print includes ticket and its credit without controls',
    await run(
      '!document.querySelector("main").offsetHeight && !document.querySelector("#print").offsetHeight && document.querySelector(".souvenir").offsetHeight>100 && document.querySelector("#pass .byline .author").offsetHeight>0 && document.querySelector("#pass .byline [rel=license]").offsetHeight>0',
    ),
  );
  await cdp('Emulation.setEmulatedMedia', { media: 'screen' });
  await key('Escape');
  await click('#next');
  is('loop keeps earlier selection', (await active()) === 'ariane' && (await state()) === 'skip');
  await click('#fix');
  is('undo restores the original and keeps earned stamps', (await state()) === 'fail' && (await count()) === 4);
  await click(tab('mars'));
  is('selected impulse survives switching rooms', (await text('output')) === '40');
  const draft = await lab();
  await go(draft);
  is(
    'same repaired model in Playground',
    (await run('document.querySelector("#code").value')) === exhibits[1].code[1] && (await text('#result')) === '178',
  );
  is(
    'no unrelated compiler record',
    await run('document.querySelector("#record").hidden&&document.querySelector("#original").hidden'),
  );
  await click('[data-group="average"]');
  is('recorded starters still have links', await run('!document.querySelector("#record").hidden'));
  await go(shared);
  is(
    'link restores state',
    (await active()) === 'mars' &&
      (await state()) === 'pass' &&
      (await text('output')) === '40' &&
      (await count()) === 4,
  );
  await run('for(const e of exhibits)localStorage.removeItem(storageKey+e.id)');
  await go('museum/index.html?private=1#b1/mars/40/1');
  is('friend gets no stamps from the link', (await count()) === 0);
  await click('#share');
  is('no private query shared', (await run('document.querySelector("#link").value')) === shared);
  await key('Escape');
  await go('museum/index.html#b1/azure/30/1');
  is(
    'invalid link gives fresh tour',
    (await active()) === 'ariane' &&
      (await state()) === 'fail' &&
      (await run('!document.querySelector("#message").hidden')),
  );
  for (const item of exhibits) {
    await click(tab(item.id));
    await click('#reset');
    is(item.id + ' published report', (await run('document.querySelector("#source").href')) === item.source);
    for (const fixed of [false, true]) {
      if (fixed) await click('#fix');
      const data = decode(new URL(await lab()).hash, {});
      is(
        item.id + ' exact Playground bridge ' + fixed,
        data.mode === 'museum' &&
          data.code === (await model()) &&
          data.code === item.code[Number(fixed)] &&
          data.a === item.start &&
          data.b === 0,
      );
    }
  }
  await size(390, 844);
  await tap(tab('ariane'));
  await tap('#reset');
  await tap('#fix');
  is('touch to try a fix', (await state()) === 'skip');
  await tap('#theme');
  is('theme changes', await run('document.documentElement.dataset.theme==="dark"'));
  await run('delete document.documentElement.dataset.theme');
  for (const [w, h] of [
    [320, 680],
    [390, 844],
    [430, 870],
    [680, 940],
    [768, 960],
    [901, 780],
    [1024, 768],
    [1366, 800],
  ]) {
    for (const scheme of ['light', 'dark']) {
      await size(w, h, scheme);
      for (const [i, item] of exhibits.entries()) {
        await run('select(' + i + ');document.querySelector("#reset").click()');
        await audit(item.id + ' original ' + w + ' ' + scheme);
        await run('document.querySelector("#fix").click()');
        await audit(item.id + ' repaired ' + w + ' ' + scheme);
      }
    }
  }
  const preview = path.join(ROOT, '.work', 'museum-languages');
  process.env.BUILD_LANGS = 'en,xx,xr';
  for (const lang of ['en', 'xx', 'xr']) {
    const dir = path.join(preview, lang === 'en' ? '' : lang, 'museum');
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), await build(lang));
  }
  await size(320, 680);
  await go(pathToFileURL(path.join(preview, 'xr', 'museum', 'index.html')).href + '#b1/azure/29/0');
  await audit('RTL original');
  await tap('#fix');
  await audit('RTL repaired');
  await tap('#ticket');
  await audit('RTL ticket');
  await key('Escape');
  await tap('.picker summary');
  await until('document.querySelector(".languages a").hash === "#b1/azure/29/1"');
  await audit('RTL menu');
  await tap('.languages a[hreflang="en"]');
  await until('document.documentElement.lang==="en"&&document.querySelector("#status")?.dataset.kind==="pass"');
  is(
    'language change keeps the selected exhibit and control',
    (await active()) === 'azure' && (await state()) === 'pass' && (await text('output')) === '29',
  );
  await run('navigator.clipboard.writeText=async()=>{throw new Error("blocked")}');
  await tap('#share');
  await tap('#copy');
  is(
    'offline fallback selects the public link without local paths',
    (await run('document.querySelector("#link").selectionEnd===document.querySelector("#link").value.length')) &&
      (await run('document.querySelector("#link").value')) === ADDRESS + 'museum/#b1/azure/29/1',
  );
});
