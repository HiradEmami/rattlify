import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { test } from './lib/browser.mjs';
import { ADDRESS, ROOT } from '../src/shared/site.mjs';
import build from '../src/academy/build.mjs';
import { tasks, hashOf } from '../src/academy/model.js';
import t from '../src/academy/text/en.mjs';

await test('academy', async ({ is, site, go, run, until, click, tap, key, size, audit, cdp }) => {
  const page = 'academy/index.html';
  const text = (selector) => run('document.querySelector(' + JSON.stringify(selector) + ').textContent');
  const getPlan = () => run('[...document.querySelectorAll("#plan a")].map(a=>a.hash.slice(1)).join(",")');
  const link = () => run('document.querySelector("#link").value');
  const count = (selector) => run('document.querySelectorAll(' + JSON.stringify(selector) + ').length');
  const progress = () => text('#progress p');
  const number = async (value) => {
    await run('document.querySelector("#answer").value=' + JSON.stringify(value));
    await click('#check');
  };
  const print = async (control, title) => {
    await run('window.print=()=>window.didPrint=true;window.didPrint=false');
    await click(control);
    await cdp('Emulation.setEmulatedMedia', { media: 'print' });
    is(
      title + ' is printable',
      (await text('#paper h2')).includes(title) &&
        (await run(`
      window.didPrint && !document.querySelector("main").offsetHeight &&
      document.querySelector("#paper").offsetHeight>100 &&
      ![...document.querySelectorAll("button")].some(b=>b.offsetHeight) &&
      [...document.querySelectorAll("#paper article")].every(sheet=>
        sheet.querySelector(".byline .author").offsetHeight>0 && sheet.querySelector("[rel=license]").offsetHeight>0)`)),
    );
    await cdp('Emulation.setEmulatedMedia', { media: 'screen' });
  };
  await size(1366, 800);
  await go(page + '?private=omit');
  is('starts with three linked lessons', (await getPlan()) === 'first-contract,requires,weak-contracts');
  await click('[data-preset="arithmetic"]');
  is('estimate follows preset', (await text('#estimate')).includes('19 min'));
  await click('#plan li:nth-child(2) [data-action="up"]');
  await click('#plan li:last-child [data-action="remove"]');
  await click('#plan li:last-child [data-action="remove"]');
  is(
    'teacher cannot remove the only remaining lesson',
    await run('document.querySelector("#plan [data-action=remove]").disabled'),
  );
  await click('#add');
  is(
    'the existing lesson cannot be added twice',
    await run('document.querySelector("[data-add=three-answers]").hidden'),
  );
  await audit('lesson library');
  await click('[data-add="requires"]');
  await click('#plan li:first-child [data-action="down"]');
  const ids = ['requires', 'three-answers'];
  is(
    'custom order in the teacher bookmark',
    (await getPlan()) === ids.join() && (await run('location.hash==="#p1/requires,three-answers"')),
  );
  await print('#worksheet', t.sheetTitle);
  const worksheet = await text('#paper');
  is(
    'worksheet has prompts and space to work, no answer key',
    (await count('#paper .ruled')) === 2 &&
      worksheet.includes(t.exercises.requires.trace) &&
      !worksheet.includes(t.exercises.requires.result),
  );
  await click('#key');
  await print('#print-key', t.key);
  is(
    'answer key matches the custom playlist',
    (await count('#paper section')) === 2 && (await text('#paper')).includes(t.exercises['three-answers'].why),
  );
  await key('Escape');
  await click('#share');
  const shared = site + page + '#a1/requires,three-answers';
  is('copy only the assignment without private query parameters', (await link()) === shared, await link());
  await run('navigator.clipboard.writeText=async t=>window.academyCopy=t');
  await click('#copy');
  is('copy works', (await run('window.academyCopy')) === shared);
  await key('Escape');
  await click('#preview');
  await until('!document.querySelector("#student").hidden');
  is(
    'student view opens the exact lesson',
    await run('document.querySelector("#read").getAttribute("href")==="../learn/index.html#requires"'),
  );
  await number('bad');
  is('invalid input prompts for a number', (await text('#feedback')) === t.invalid);
  await number('4');
  is(
    'miss gives a relevant hint',
    (await text('#feedback')).includes(t.exercises.requires.hint) && (await progress()) === t.progress(0, 4),
  );
  await cdp('Input.insertText', { text: '3' });
  await key('Enter');
  is(
    'keyboard retry succeeds and explains why',
    (await text('#feedback')).includes(t.exercises.requires.result) && (await progress()) === t.progress(1, 4),
  );
  await key('Enter');
  is('keyboard moves to the second exercise', (await text('#prompt')) === t.exercises.requires.ask);
  await click('[data-pick="0"]');
  is('wrong choice gets a hint', (await text('#feedback')).includes(t.exercises.requires.clue));
  await click('[data-pick="2"]');
  is('correct choice locks the question', (await count('#choices button:disabled')) === 3);
  await click('#report');
  is(
    'accurate partial report',
    (await text('#results')).includes(t.underway) && (await text('#results > div')).includes(t.tries(4)),
  );
  await audit('partial report');
  await key('Escape');
  await go(page + '#a1/three-answers,requires');
  is('another assignment starts fresh', (await progress()) === t.progress(0, 4));
  await number('5');
  await go(shared);
  is(
    'progress resumes at the next open exercise',
    (await progress()) === t.progress(2, 4) && (await text('#prompt')) === t.exercises['three-answers'].trace,
  );
  await number('5');
  await click('#next');
  await click('[data-pick="0"]');
  await click('#next');
  const result = await text('#results > div');
  is(
    'report distinguishes first tries from retries',
    result.includes(t.complete) &&
      result.includes(t.progress(4, 4)) &&
      result.includes(t.first(2)) &&
      result.includes(t.tries(6)),
    result,
  );
  await print('#print-report', t.report);
  is(
    'report lists each lesson without answers',
    (await count('#paper section')) === 2 && !(await text('#paper')).includes(t.exercises.requires.result),
  );
  await run(`URL.createObjectURL = blob => {window.reportFile=blob.text();return "blob:test"};
    HTMLAnchorElement.prototype.click = function(){ window.downloadName=this.download; }`);
  await click('#download');
  const saved = await run('window.reportFile');
  is(
    'plain text export has class link, attribution and totals',
    (await run('window.downloadName')) === 'rattlify-academy.txt' &&
      saved.includes(shared) &&
      saved.includes('CC BY 4.0') &&
      saved.includes('HiradEmami') &&
      saved.includes(t.tries(6)) &&
      !saved.includes('private'),
  );
  await key('Escape');
  await click('#edit');
  await click('#share');
  is('sharing after completion never shares attempts or answers', (await link()) === shared);
  await key('Escape');
  await run('localStorage.removeItem("rattlify.academy."+location.hash.replace("#p1/", "#a1/"))');
  await go(shared);
  is('another student gets a fresh assignment', (await progress()) === t.progress(0, 4));
  await number('3');
  await click('#reset');
  await key('Escape');
  is('cancel keeps progress', (await progress()) === t.progress(1, 4));
  await click('#reset');
  await click('#confirm');
  is('confirmed reset reopens the assignment', (await progress()) === t.progress(0, 4));
  await go(page + '#a1/three-answers,requires');
  is('reset leaves other assignments alone', (await progress()) === t.progress(1, 4));
  await go(page + '#a1/requires,requires');
  is(
    'bad assignment links fall back visibly',
    await run('!document.querySelector("#bad").hidden && !document.querySelector("#teacher").hidden'),
  );
  await size(390, 844);
  await tap('#theme');
  is('theme switches', await run('document.documentElement.dataset.theme==="dark"'));
  await tap('[data-preset="data"]');
  is('touch playlist selection', (await getPlan()) === 'old-new-now,mut-contracts,invariants-models');
  await run('delete document.documentElement.dataset.theme');
  const sizes = [
    [320, 680],
    [390, 844],
    [480, 800],
    [768, 980],
    [801, 780],
    [1024, 768],
    [1366, 800],
  ];
  for (const [w, h] of sizes)
    for (const scheme of ['light', 'dark']) {
      await size(w, h, scheme);
      await audit('plan ' + w + ' ' + scheme);
    }
  await go(page + hashOf(Object.keys(tasks)));
  for (const [w, h] of sizes)
    for (const scheme of ['light', 'dark']) {
      await size(w, h, scheme);
      await run('document.querySelector("#queue button:last-child").click()');
      await audit('assignment ' + w + ' ' + scheme);
      await run('document.querySelector("#steps button:last-child").click()');
      await audit('choices ' + w + ' ' + scheme);
    }
  await run(
    'for(const [i,id] of ids.entries()) { show(i*2); check(String(tasks[id].number)); show(i*2+1); check(tasks[id].choice); }',
  );
  is('all 24 exercises can be solved', (await progress()) === t.progress(24, 24));

  const preview = path.join(ROOT, '.work', 'academy-languages');
  process.env.BUILD_LANGS = 'en,xx,xr';
  for (const lang of ['en', 'xx', 'xr']) {
    const dir = path.join(preview, lang === 'en' ? '' : lang, 'academy');
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), await build(lang));
  }
  await cdp('Network.setBlockedURLs', { urls: ['https://*', 'http://*'] });
  await size(320, 680);
  await go(pathToFileURL(path.join(preview, 'xr', page)).href);
  await audit('RTL plan');
  await tap('#add');
  await audit('RTL library');
  await tap('[data-add="every-plus"]');
  await tap('.picker summary');
  await audit('RTL menu');
  await tap('.languages a[hreflang=en]');
  await until('document.documentElement.lang==="en"');
  is(
    'language change keeps the custom playlist',
    (await getPlan()) === 'first-contract,requires,weak-contracts,every-plus',
  );
  await run('navigator.clipboard.writeText=async()=>{throw new Error("blocked")}');
  await tap('#share');
  await tap('#copy');
  is(
    'offline sharing selects the public URL without local paths',
    (await link()) === ADDRESS + 'academy/#a1/first-contract,requires,weak-contracts,every-plus' &&
      (await run('document.querySelector("#link").selectionEnd===document.querySelector("#link").value.length')),
  );
  await key('Escape');
  await run('Object.defineProperty(window,"localStorage",{get(){throw new Error("blocked")}});true');
  await tap('#preview');
  await number('14');
  is(
    'blocked storage still allows practice with a warning',
    (await progress()) === t.progress(1, 8) && (await text('#storage')) === t.storage,
  );
  await tap('#edit');
  await tap('#preview');
  is('practice stays in this tab when storage is blocked', (await progress()) === t.progress(1, 8));
  await tap('#reset');
  await tap('#confirm');
  is(
    'blocked reset clears this tab and explains its limits',
    (await progress()) === t.progress(0, 8) && (await text('#storage')) === t.clearWarning,
  );
});
