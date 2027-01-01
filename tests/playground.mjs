import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { test } from './lib/browser.mjs';
import { ROOT, ADDRESS } from '../src/shared/site.mjs';
import { starters } from '../src/playground/starters.mjs';
import { decode } from '../src/playground/links.js';
import build from '../src/playground/build.mjs';

await test('playground', async ({ go, run, click, key, site, size, tap, wait, until, audit, is, cdp }) => {
  const catalog = starters();
  const value = (sel) => run('document.querySelector(' + JSON.stringify(sel) + ').textContent');
  const source = () => run('document.querySelector("#code").value');
  const settled = () => until('document.querySelector(".sweep").dataset.kind !== "pending"');
  const type = async (text) => {
    await run('document.querySelector("#code").focus(); document.querySelector("#code").select()');
    await cdp('Input.insertText', { text });
  };
  await size(1366, 800);
  await go('index.html');
  is('home offers the playground', await run('!!document.querySelector(\'a[href="playground/index.html"]\')'));
  is(
    'Daily Rattle has its own link',
    await run('document.querySelector(".daily-game").getAttribute("href")==="daily/index.html"'),
  );
  await click('.activities a[href="playground/index.html"]');
  await until('location.pathname.endsWith("/playground/index.html")');
  is('the homepage link opens the lab', (await source()) === catalog.guard.code);
  await go('xray/index.html#v1/guard/250/5/2');
  await click('#edit');
  await until('location.pathname.endsWith("playground/index.html") && !!document.querySelector("#result")');
  await settled();
  is(
    'opens the same two inputs and the same listing',
    (await source()) === catalog.guard.code && (await value('#result')) === '255',
  );
  is('requires excludes just the unsafe pairs', (await value('#counts .skip')) === '32,640 excluded');
  await click('#inspect');
  is('first excluded pair', (await value('#result')) === 'Excluded');
  await click('#reset');
  await click('#apply');
  await settled();
  is('a one-character change admits 255 overflows', (await value('#counts .fail')) === '255 failed');
  await click('#inspect');
  is(
    'one concrete failure',
    (await run('document.querySelector("#a").value==="1" && document.querySelector("#b").value==="255"')) &&
      (await value('#steps')).includes('256 > 255'),
  );
  await click('#steps .fail');
  is(
    'clicking the failure finds the operation',
    await run('document.activeElement.id==="code" && document.querySelector("#paint .selected").dataset.line==="5"'),
  );
  await click('#apply');
  is('undo suggested edit', (await source()) === catalog.guard.code);
  await run(
    'const box=document.querySelector("#code"); box.focus(); const index=box.value.indexOf("<");box.setSelectionRange(index,index+1)',
  );
  await click('[data-symbol="≤"]');
  is('symbol keys edit at the selection', (await source()) === catalog.guard.change);
  const custom = '// bonjour 🌟\nfn plus(n: u8) -> u8\n    ensures { result ≡ n + 1 }\n{\n    n + 1\n}';
  await type(custom);
  await settled();
  is(
    'single parameter runs through the whole domain',
    (await value('#counts .pass')) === '255 passed' && (await run('document.querySelector("#b").parentElement.hidden')),
  );
  await click('#inspect');
  is('single failing value', await run('document.querySelector("#a").value==="255"'));
  await click('[data-group="order"]');
  await click('#apply');
  await settled();
  is('missing direction in a shop contract', (await value('#counts .fail')) === '256 failed');
  await click('[data-group="bonus"]');
  is('each starter keeps its draft', (await source()) === custom);
  await click('#reset');
  await click('#reset');
  is('reset is reversible', (await source()) === custom);
  await run('navigator.clipboard.writeText=async text=>{window.copied=text}');
  await click('#copy');
  is('copy the actual code, without gutter', (await run('window.copied')) === custom);
  await run(
    'window.saveAnchor=HTMLAnchorElement.prototype.click;HTMLAnchorElement.prototype.click=function(){window.fileName=this.download;fetch(this.href).then(r=>r.text()).then(s=>window.savedFile=s)}',
  );
  await click('#save');
  await until('window.savedFile!==undefined');
  is(
    'the download contains just the draft',
    (await run('window.fileName')) === 'lib.rt' && (await run('window.savedFile')) === custom,
  );
  await run('HTMLAnchorElement.prototype.click=window.saveAnchor');
  await run('history.replaceState(null,"","?omit=private")');
  await click('#share');
  is(
    'sharing discloses what the link contains',
    (await run('document.querySelector("#sheet").open')) && (await value('#notice')).includes('comments'),
  );
  await click('#copyLink');
  const link = await run('window.copied');
  const state = decode(new URL(link).hash, catalog);
  is(
    'only the current experiment is in the link',
    link.startsWith(site + 'playground/index.html#p1/') && state.code === custom && state.a === 255,
  );
  await key('Escape');
  await go('index.html');
  await go(link);
  await settled();
  is(
    'link restores an edited function and failure',
    (await source()) === custom && (await value('#result')) === 'No return',
  );
  await run('navigator.clipboard.writeText=async()=>{throw new Error("blocked")}');
  await click('#share');
  await click('#copyLink');
  is(
    'manual copy fallback',
    (await run('document.querySelector("#link").selectionEnd===document.querySelector("#link").value.length')) &&
      (await run('document.querySelector("#link").value')) === link,
  );
  await key('Escape');
  await type('fn f(x: u8) -> u8 {\n  x +\n}');
  is(
    'useful location for an unfinished expression',
    (await value('#warning')).includes('Line 3') &&
      (await run('document.querySelector("#counts").childElementCount===0')),
  );
  await click('#find');
  is('syntax diagnostic navigates back to editor', await run('document.activeElement.id==="code"'));
  await type('fn f(x: u8) -> u8 requires {x < 0} {x}');
  await settled();
  is('no vacuous success', (await value('#outcome')) === 'No input gets through');
  await type('fn f(x: u8) -> u8 {x + 1}');
  await type('fn f(x: u8) -> u8 {x}');
  await wait(340);
  is('last edit wins', (await value('#counts')) === '256 passed');
  await go('playground/index.html#bad');
  is(
    'invalid link resets safely',
    (await source()) === catalog.guard.code && (await run('!document.querySelector("#bad").hidden')),
  );
  await click('#theme');
  is('manual theme change', await run('document.documentElement.dataset.theme==="dark"'));
  await go('playground/index.html');
  await size(390, 844);
  await tap('#syntax');
  is('syntax help opens', await run('document.querySelector("#guide").open'));
  await key('Escape');
  for (const [mode, starter] of Object.entries(catalog)) {
    await run(
      'document.querySelector(\'[data-group="' +
        starter.group +
        '"]\').click(); var select=document.querySelector("#mode");select.value="' +
        mode +
        '";select.dispatchEvent(new Event("change"))',
    );
    is(mode + ' uses the recorded source', (await source()) === starter.code);
    is(
      mode + ' links to the starter only',
      (await run('document.querySelector("#record").hash')) === '#' + starter.name,
    );
  }
  for (const [w, h] of [
    [320, 680],
    [390, 844],
    [428, 900],
    [540, 900],
    [768, 960],
    [882, 750],
    [1024, 768],
    [1366, 900],
  ]) {
    for (const scheme of ['light', 'dark']) {
      await size(w, h, scheme);
      await run('document.querySelector("[data-group=order]").click()');
      await wait(140);
      await audit(w + ' ' + scheme + ' shop');
      await run('document.querySelector("#apply").click()');
      await wait(240);
      await audit(w + ' ' + scheme + ' changed');
    }
  }
  await size(320, 680);
  await type('// long text 🧪\n'.repeat(35) + 'fn f(x:u8)->u8 {x}');
  await run('document.querySelector("#code").scrollTop=9999');
  await wait(80);
  is(
    'gutter stays aligned when scrolling',
    await run('Math.abs(document.querySelector("#code").scrollTop-document.querySelector("#paint").scrollTop)<=1'),
  );
  const preview = path.join(ROOT, '.work', 'playground-languages');
  process.env.BUILD_LANGS = 'en,xx,xr';
  for (const lang of ['en', 'xx', 'xr']) {
    const dir = path.join(preview, lang === 'en' ? '' : lang, 'playground');
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), await build(lang));
  }
  await go(pathToFileURL(path.join(preview, 'xr', 'playground', 'index.html')).href);
  await settled();
  await audit('right to left');
  await tap('#apply');
  await tap('.picker summary');
  await until('document.querySelector(".languages a").hash.startsWith("#p1/")');
  await audit('open language menu');
  await tap('.languages a[hreflang="en"]');
  await until('document.documentElement.lang==="en" && !!document.querySelector("#code")');
  is(
    'changing language keeps the draft',
    (await source()) === catalog.guard.change && (await run('document.documentElement.lang==="en"')),
  );
  await tap('#share');
  is(
    'a shared link never exposes a local path',
    await run('document.querySelector("#link").value.startsWith(' + JSON.stringify(ADDRESS + 'playground/#p1/') + ')'),
  );
});
