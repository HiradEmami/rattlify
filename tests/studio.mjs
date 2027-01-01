import fs from 'node:fs';
import path from 'node:path';
import { test } from './lib/browser.mjs';
import { ROOT, languages } from '../src/shared/site.mjs';
import { portrait } from '../src/studio/drawing.js';
import { decodeLook } from '../src/studio/model.js';

await test('studio', async ({ go, size, run, click, key, until, is, wait, cdp, audit, site, afterClose }) => {
  const folder = fs.mkdtempSync(path.join(ROOT, '.work', 'studio-check-'));
  // Windows may keep the browser's download directory open until Chrome exits.
  afterClose(() => fs.promises.rm(folder, { recursive: true, force: true, maxRetries: 6 }));
  try {
    await cdp('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: folder });
    await cdp('Network.setBlockedURLs', { urls: ['https://*'] });
    const url = site + 'studio/index.html';
    const link = '#ra1-412235';
    const open = async (link) => {
      await go(link, 140);
      await until("document.getElementById('portrait')?.naturalWidth===2048");
    };
    await size(1366, 920);
    await open(url + '?name=Private');
    const snapshot = () => run('JSON.stringify(localStorage)');
    const initial = await snapshot();
    await click('#hat button:nth-child(2)');
    is('one change', await run("location.hash==='#ra1-010000'"));
    await click('#undo');
    is('undo', await run("location.hash==='#ra1-000000'&&$('undo').disabled"));
    await click('#redo');
    is('redo', await run("location.hash==='#ra1-010000'&&$('redo').disabled"));
    await click('#shuffle');
    is('surprise', await run("location.hash!=='#ra1-010000'"));
    await click('#reset');
    is('reset', await run("$('reset').disabled"));
    await click('#undo');
    is('reset is reversible', await run("!$('reset').disabled"));
    await open(url + '?name=Private' + link);
    await run("Object.defineProperty(navigator,'clipboard',{value:null,configurable:true})");
    await click('#share');
    is('manual copy never includes the query', (await run("!$('manual').hidden&&$('manual').value")) === url + link);
    await run("Object.defineProperty(navigator,'clipboard',{value:{writeText:s=>window.copied=s}})");
    await click('#share');
    is('clipboard link has only the design', (await run('window.copied')) === url + link);
    is(
      'language links preserve design',
      await run(
        "[...document.querySelectorAll('.languages a')].every(a=>a.hash===location.hash)&&document.querySelectorAll('.languages a').length===29",
      ),
    );
    await click('.picker summary');
    await key('Escape');
    is('escape returns focus', await run("document.activeElement.matches('.picker summary')"));
    for (const type of ['png', 'svg']) {
      const file = path.join(folder, 'Rattlify-Ra.' + type);
      await click('#' + type);
      for (let i = 0; i < 200 && !fs.existsSync(file); i++) await wait(50);
      const bytes = fs.readFileSync(file);
      if (type === 'png') {
        is('2048 by 2048 PNG', bytes.readUInt32BE(16) === 2048 && bytes.readUInt32BE(20) === 2048);
        const pixels = await run(
          `(async()=>{const img=new Image();img.src='data:image/png;base64,${bytes.toString('base64')}';await img.decode();const ctx=document.createElement('canvas').getContext('2d');ctx.drawImage(img,0,0,100,100);return [ctx.getImageData(0,0,1,1).data[3],ctx.getImageData(50,50,1,1).data[3]]})()`,
        );
        is('transparent sticker corners, solid mascot', pixels[0] === 0 && pixels[1] === 255);
      } else is('exported vector matches the link', bytes.toString() === portrait(decodeLook(link)));
    }
    is('editing, sharing and downloading are private', initial === (await snapshot()));
    await click('#use');
    const saved = await snapshot();
    await audit('saved Passport controls');
    is(
      'explicit local save',
      await run("localStorage.getItem('rattlify.studio.v1')===location.hash&&$('use').disabled"),
    );
    await go('passport/index.html');
    is(
      'personal Passport shows the saved avatar',
      await run("document.querySelector('#mascot img')?.naturalWidth===2048"),
    );
    await go('passport/index.html#v1-fff');
    is(
      'shared Passport omits personal avatar',
      await run("document.querySelector('#mascot').hidden&&!document.querySelector('#mascot img')"),
    );
    await open(url + '#ra1-700001');
    is(
      'visiting a shared design never replaces saved mascot',
      saved === (await snapshot()) && (await run('current[0]===7')),
    );
    await open(url + '#ra1-000009');
    is('malformed design falls back to local choice', (await run('encodeLook(current)')) === link);
    await click('#remove');
    is('remove leaves original storage intact', initial === (await snapshot()));
    await run("Object.defineProperty(window,'localStorage',{get:()=>{throw Error('disabled')}});$('use').click()");
    is('blocked storage has a visible explanation', await run("$('message').textContent===T.unavailable"));
    for (const [lang, { dir, tag = lang }] of Object.entries(languages())) {
      await open(site + (lang === 'en' ? '' : lang + '/') + 'studio/index.html#ra1-325141');
      is(
        lang + ' correct direction, all choices and preview',
        await run(
          `document.documentElement.lang==='${tag}'&&getComputedStyle(document.documentElement).direction==='${dir}'&&document.querySelectorAll('#editor button').length===38&&[...document.images].every(img=>img.naturalWidth>0)&&document.querySelectorAll('[aria-pressed=true]').length===6`,
        ),
      );
      await size(320, 840, 'dark');
      await audit(lang + ' phone');
      await size(821, 850);
      await audit(lang + ' narrow desktop');
      await size(1290, 900);
      await audit(lang + ' desktop');
    }
  } finally {
    await cdp('Browser.setDownloadBehavior', { behavior: 'default' }).catch(() => {});
  }
});
