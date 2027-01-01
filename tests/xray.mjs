import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { test } from './lib/browser.mjs';
import { ROOT } from '../src/shared/site.mjs';
import build from '../src/xray/build.mjs';
import { listings } from '../src/xray/sources.mjs';
import { examples } from '../src/xray/model.js';

await test('xray', async ({ go, run, click, tap, key, size, until, is, site, audit, wait, cdp }) => {
  await size(1366, 768);
  await go('index.html');
  is('home points to Proof X-Ray', await run('!!document.querySelector(\'a[href="xray/index.html"]\')'));
  await go('xray/index.html?private=omit');
  const value = (selector) => run('document.querySelector(' + JSON.stringify(selector) + ').textContent');
  const proof = () => value('#proof');
  const choose = async (mode) =>
    run(
      'document.querySelector("#mode").value="' +
        mode +
        '";document.querySelector("#mode").dispatchEvent(new Event("change"))',
    );
  is('first example is proved', (await proof()) === 'Proved');
  await click('#edge');
  is('last valid sum', (await value('#answer')) === '255');
  await run('document.querySelector("#b").focus()');
  await key('ArrowRight');
  is('one more blocks the caller', (await value('#status')) === 'Caller blocked' && (await proof()) === 'Proved');
  await click('#next');
  is(
    'a blocked call ends on the precondition',
    await run(
      'document.querySelector(".line.on").dataset.number==="2"&&document.querySelector("#next").innerText.includes("Start over")',
    ),
  );
  await click('#witness');
  await choose('plain');
  is(
    'recorded compiler refusal stays visible',
    (await proof()) === 'Rejected' && (await value('#status')) === 'Overflow',
  );
  await click('#edge');
  is(
    'a safe pair cannot change the recorded compiler result',
    (await proof()) === 'Rejected' && (await value('#status')) === 'Matches',
  );
  await click('#witness');
  await choose('checked');
  is('checked addition gives None', (await value('#answer')) === '260 → None');
  await choose('wrap');
  is('wrapping returns four', (await value('#answer')) === '260 → 4');
  await click('[data-example="order"]');
  await click('#witness');
  is(
    'strict tie is a genuine mismatch despite the proof',
    (await proof()) === 'Proved' && (await value('#status')) === 'Wrong answer',
  );
  await click('#next');
  await run('navigator.clipboard.writeText=async s=>{window.savedLink=s}');
  await click('#share');
  const link = await run('window.savedLink');
  is(
    'the link omits private parameters and keeps the selected step',
    link === site + 'xray/index.html#v1/strict/100/100/1',
    link,
  );
  await go('xray/index.html#v1/halves/255/255/3');
  is('odd halves lose one', (await value('#answer')) === '254' && (await value('#status')) === 'Wrong answer');
  await choose('repair');
  is('recovered halves reach 255', (await value('#answer')) === '255');
  await go(link);
  is(
    'restoring the tie also restores the step',
    (await value('#count')) === 'Step 2 of 4' && (await value('#answer')) === 'Reject',
  );
  await choose('inclusive');
  is('the same inputs now produce the right result', (await value('#answer')) === 'Accept');
  await click('.atlas summary');
  await until('document.querySelector("#legend b")!==null');
  is('all shop decisions are right with the inclusive test', (await value('#legend b')) === '65,536');
  await choose('strict');
  is('256 ties are rejected', (await value('#legend')).includes('256'));
  // The plot may start on a fractional pixel. Aim at integer coordinates inside column 60, row 128.
  const [x, y] = await run(`(() => {
    const canvas = document.querySelector('canvas');
    canvas.scrollIntoView({block:'center'});
    const {left, top} = canvas.getBoundingClientRect();
    return [Math.ceil(left) + 60, Math.ceil(top) + 128];
  })()`);
  for (const type of ['mousePressed', 'mouseReleased'])
    await cdp('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 });
  is(
    'a point changes both numbers',
    await run('document.querySelector("#a").value==="60"&&document.querySelector("#b").value==="127"'),
  );
  await click('#play');
  is('can play', await run('document.querySelector("#play").classList.contains("running")'));
  await until('document.querySelector("#count").textContent === "Step 2 of 4"');
  is('play advances to the comparison', (await value('#count')) === 'Step 2 of 4');
  await click('#play');
  is('can pause', await run('!document.querySelector("#play").classList.contains("running")'));
  await run('navigator.clipboard.writeText=async()=>{throw new Error("blocked")}');
  await click('#share');
  is(
    'clipboard failure offers a selectable URL',
    await run(
      'document.querySelector("dialog").open&&document.querySelector("dialog input").value.endsWith(location.hash)',
    ),
  );
  await key('Escape');
  await go('xray/index.html#v1/guard/255/255/3');
  is('invalid link gets an explanation', await run('!document.querySelector("#bad").hidden'));
  await size(390, 844);
  await tap('#reset');
  is('reset returns to the starting pair', (await value('#answer')) === '240');
  const sources = listings();
  for (const [group, config] of Object.entries(examples)) {
    await run('document.querySelector("[data-example=' + group + ']").click()');
    for (const mode of config.modes) {
      await choose(mode);
      const src = sources[mode];
      is('literal code copied from record for ' + mode, (await value('#source')) === src.code);
      is('report link for ' + mode, (await run('document.querySelector("#proof").hash')) === '#' + src.name);
      is('lesson for ' + mode, (await run('document.querySelector("#lesson").hash')) === '#' + src.lesson);
    }
  }
  await run('document.querySelector(".atlas").open=true');
  for (const [w, h] of [
    [320, 680],
    [390, 844],
    [768, 960],
    [820, 730],
    [1024, 768],
    [1366, 900],
  ]) {
    for (const scheme of ['light', 'dark']) {
      await size(w, h, scheme);
      await wait(60);
      await audit(w + ' ' + scheme);
    }
  }

  // Exercise the language menu even when the new page has only an English edition.
  const preview = path.join(ROOT, '.work', 'xray-languages');
  process.env.BUILD_LANGS = 'en,xx,xr';
  for (const lang of ['en', 'xx', 'xr']) {
    const folder = path.join(preview, lang === 'en' ? '' : lang, 'xray');
    fs.mkdirSync(folder, { recursive: true });
    fs.writeFileSync(path.join(folder, 'index.html'), await build(lang));
  }
  await size(320, 680);
  const file = pathToFileURL(path.join(preview, 'xr', 'xray', 'index.html'));
  await go(file.href + '#v1/strict/100/100/3');
  is('right-to-left preview', await run('document.documentElement.dir === "rtl"'));
  await audit('right-to-left on a narrow phone');
  await tap('.picker summary');
  await until('document.querySelector(".languages a").hash === location.hash');
  await audit('open language menu');
  await key('Escape');
  is('Escape closes the language menu', await run('!document.querySelector(".picker").open'));
  await tap('.picker summary');
  await tap('.languages a[hreflang="en"]');
  await until('document.documentElement.lang === "en" && document.readyState === "complete"');
  is(
    'changing language keeps the exact example, pair and step',
    (await run('document.documentElement.lang === "en" && location.hash === "#v1/strict/100/100/3"')) &&
      (await value('#story-title')) === 'A proof with a loophole',
  );
});
