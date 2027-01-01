import fs from 'node:fs';
import path from 'node:path';
import { readDownload, test } from './lib/browser.mjs';
import { ROOT, languages, words } from '../src/shared/site.mjs';
import { hunt, keyFor } from '../src/eggs/model.js';
await test('eggs', async ({ go, size, run, click, key, until, is, audit, site, cdp, wait, layoutReady }) => {
  const folder = fs.mkdtempSync(path.join(ROOT, '.work', 'eggs-check-'));
  try {
    await cdp('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: folder });
    await cdp('Network.setBlockedURLs', { urls: ['https://*'] });
    const url = site + 'eggs/index.html';
    const host = "document.querySelector('.egg-offer')";
    const root = host + '.shadowRoot';
    const offer = () => run('!!' + host);
    const type = (value) =>
      run(
        `(()=>{const q=document.querySelector('#query');q.value=${JSON.stringify(value)};q.dispatchEvent(new Event('input'))})()`,
      );
    const download = async (id) => {
      const file = path.join(folder, 'Rattlify-' + id + '.svg');
      await click('#download');
      const bytes = await readDownload(file);
      is(id + ' credited', bytes.toString().includes('CC BY 4.0'));
      is(
        id + ' standalone SVG',
        await run(
          `(async()=>{const img=new Image();img.src='data:image/svg+xml;base64,${bytes.toString('base64')}';await img.decode();return img.naturalWidth===1024&&img.naturalHeight===1024})()`,
        ),
      );
    };
    await size(1366, 920);
    await go('search/index.html#q=42');
    is('opening shared search is not a find', !(await offer()));
    await type('420');
    is('exact match only', !(await offer()));
    await type('۴۲');
    is('localized digits', await offer());
    await run(root + ".querySelector('.dismiss').click()");
    is('dismissed with no save', !(await offer()) && !(await run("localStorage.getItem('rattlify.eggs.v1.orbit')")));
    await go('studio/index.html#ra1-010020');
    is('opening shared wizard design is not a find', !(await offer()));
    await go(url + '#sheriff');
    is('link cannot grant a sticker', await run("!$('detail').open&&$('bonus').disabled&&!shelf().length"));
    for (const [index, { id, look }] of hunt.entries()) {
      await click('#' + id);
      is(
        id + ' hint',
        await run(
          "$('detail').open&&!$('go').hidden&&$('download').hidden&&$('clue').textContent===T.clues[" + index + ']',
        ),
      );
      const to = await run("$('go').href");
      await click('#go');
      const destination = new URL(to);
      await until('location.pathname===' + JSON.stringify(destination.pathname) + "&&document.readyState==='complete'");
      await layoutReady();
      const opened = new URL(await run('location.href'));
      is(
        id + ' correct page',
        opened.pathname === destination.pathname && (!destination.hash || opened.hash === destination.hash),
      );
      const actions = {
        orbit: () => type('42'),
        bolt: async () => {
          // A smooth jump to #how can still be moving the button between a pointer press and release.
          await run("document.querySelector('.try button').scrollIntoView({ block: 'center', behavior: 'instant' })");
          await layoutReady();
          for (let i = 0; i < 4; i++) {
            await click('.try button');
            if (i === 1) is('one repair is not enough', !(await offer()));
          }
        },
        magic: async () => {
          await click('#hat button:nth-child(2)');
          await click('#prop button:nth-child(3)');
        },
        trail: async () => {
          for (const n of [1, 3, 2, 1]) await click('.planks li:nth-child(' + n + ') a');
        },
        moon: async () => {
          await click('.theme');
          await click('.theme');
        },
        sheriff: async () => {
          for (const s of ['trail', 'sheriff']) {
            await click('[data-stamp=' + s + ']');
            await key('Escape');
            await wait(120);
          }
        },
      };
      await actions[id]();
      is(id + ' appears', await offer());
      const stored = `localStorage.getItem('${keyFor(id)}')`;
      is(id + ' requires explicit collection', !(await run(stored)));
      await run(root + ".querySelector('.crack').click()");
      is(id + ' collected', (await run(stored)) === '1');
      await run(root + ".querySelector('a').click()");
      await until("document.getElementById('detail')?.open");
      is(
        id + ' return to sticker',
        await run(
          'location.href===' +
            JSON.stringify(url + '#' + id) +
            "&&$('remix').hash==='#ra1-" +
            look +
            "'&&shelf().length===" +
            (index + 1),
        ),
      );
      await download(id);
      await click('#again');
      is(id + ' review clue', await run("$('clue').textContent===T.clues[" + index + ']'));
      await key('Escape');
    }
    await click('#bonus');
    await audit('bonus');
    await download('golden');
    await key('Escape');
    await go(url + '?name=Private#orbit');
    is(
      'all six remembered',
      await run("!$('bonus').disabled&&$('detail').open&&document.querySelectorAll('.card.earned').length===6"),
    );
    await key('Escape');
    await run("Object.defineProperty(navigator,'clipboard',{value:null,configurable:true})");
    await click('#share');
    is(
      'share omits query, answers and fragment',
      (await run("$('manual').value")) === 'Easter Eggs · Rattlify · 6 / 6\n' + url,
    );
    await go('fr/eggs/index.html');
    is('progress crosses languages', await run("!$('bonus').disabled&&shelf().length===6"));
    await run('hunt.forEach(h=>localStorage.removeItem(keyFor(h.id)))');
    for (const [lang, { dir, tag = lang }] of Object.entries(languages())) {
      const t = await words('eggs', lang);
      const prefix = lang === 'en' ? '' : lang + '/';
      await size(320, 840, 'dark');
      await go(prefix + 'eggs/index.html', 120);
      is(
        lang + ' localized',
        (await run('document.documentElement.lang')) === tag &&
          (await run("document.querySelector('h1').textContent")) === t.title,
      );
      is(
        lang + ' six local links',
        await run(
          `T.links.length===6&&T.links.every(l=>new URL(l,location.href).href.startsWith('${site + prefix}'))&&T.targets.every(Boolean)&&document.querySelectorAll('.languages a').length===29`,
        ),
      );
      await audit(lang + ' narrow');
      is(
        lang + ' numbers clear of check marks',
        await run(
          "[...document.querySelectorAll('.card')].every(c=>{const a=c.querySelector('.no').getBoundingClientRect(),b=c.querySelector('.tick').getBoundingClientRect();return a.right<b.left||b.right<a.left})",
        ),
      );
      await run("$('trail').click()");
      is(
        lang + ' puzzle hint',
        (await run("$('clue').textContent")) === t.clues[3] &&
          (await run('getComputedStyle(document.documentElement).direction')) === dir,
      );
      await audit(lang + ' clue');
      await run("$('detail').close()");
      await size(1280, 950);
      await audit(lang + ' wide');
    }
    await go('search/index.html');
    await run(
      "for(const area of ['localStorage','sessionStorage'])Object.defineProperty(window,area,{get(){throw Error('denied')}});true",
    );
    await type('42');
    is(
      'no storage, direct save',
      await run(
        `(()=>{const root=${root};root.querySelector('button').click();return root.querySelector('a').download==='Rattlify-orbit.svg'})()`,
      ),
    );
  } finally {
    await cdp('Browser.setDownloadBehavior', { behavior: 'default' }).catch(() => {});
    fs.rmSync(folder, { recursive: true, force: true, maxRetries: 4 });
  }
});
