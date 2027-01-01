import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { test } from './lib/browser.mjs';
import { ROOT, SITE } from '../src/shared/site.mjs';
import { startServer } from '../scripts/server.mjs';

await test('offline', async ({ go, size, run, click, key, until, is, audit, cdp, wait }) => {
  const folder = fs.mkdtempSync(path.join(ROOT, '.work', 'offline-check-'));
  const base = '/rattlify/';
  let host;
  try {
    fs.cpSync(SITE, folder, { recursive: true });
    host = await startServer({ base, root: folder });
    const site = host.url;
    const hub = site + 'offline/';
    const file = (name) => path.join(folder, name);
    const waitReady = () => until("document.querySelector('#kit')?.hidden===false");
    const ready = "document.querySelector('#kit')?.dataset.ready==='true'";
    const feedback = "document.querySelector('#feedback').textContent";
    const keyOf = () => run('shelf.read().then(r=>r?.key)');
    const change = async (selector) => {
      await run(`document.querySelector('${selector}').click()`);
    };
    const finish = async () => {
      for (let i = 0; i < 600; i++) {
        if (await run("!document.querySelector('#choices').disabled")) return run(feedback);
        await wait(100);
      }
      throw Error('Offline operation timed out: ' + (await run(feedback)));
    };
    await cdp('Network.setBlockedURLs', { urls: ['https://*'] });
    await size(1366, 820);
    if (fs.existsSync(file('fr/offline/index.html'))) {
      await size(320, 800);
      await go(site + 'fr/offline/');
      await waitReady();
      is(
        'first visit offers the current edition without installing it',
        await run(
          "document.querySelector('input[value=fr]').checked && document.querySelector('#where').value==='fr' && document.querySelector('[data-page=learn]').pathname.endsWith('/fr/learn/index.html')",
        ),
      );
      await click('.picker summary');
      await audit('open language menu on a phone');
      is(
        'the language menu fits horizontally and scrolls vertically',
        await run(`(() => {
          const menu = document.querySelector('.picker .languages');
          const box = menu.getBoundingClientRect();
          return box.width > 0 && box.left >= 0 && box.right <= innerWidth &&
            menu.scrollWidth <= menu.clientWidth && getComputedStyle(menu).overflowY === 'auto';
        })()`),
      );
      await size(1366, 820);
    }
    await go(hub);
    await waitReady();
    is(
      'no worker or cache until requested',
      await run('navigator.serviceWorker.getRegistrations().then(async r=>!r.length&&!(await caches.keys()).length)'),
    );
    const manifest = await run("fetch(document.querySelector('link[rel=manifest]').href).then(r=>r.json())");
    is('app launches within its project path', new URL(manifest.start_url, site).href === hub);
    await audit('initial');
    await run(
      "localStorage.setItem('learn-rattle.done','[1,2]');localStorage.setItem('rattlify.cinema.watched','[\"bridge\"]');caches.open('another-project')",
    );
    await click('#extras summary');
    await change('input[value=fr]');
    await click('#extras summary');
    await click('#save');
    const first = await finish();
    const before = await keyOf();
    is(
      'French and English were saved',
      before && (await run(ready + " && document.querySelector('#where').value==='fr'")),
      first,
    );
    is(
      'cached without print originals',
      await run(
        "shelf.read().then(s=>!s.prints&&!!s.entries['fr/learn/index.html']&&!s.entries['prints/rattle-poster-dark.png'])",
      ),
    );
    is(
      'scope stays within the project',
      await run(
        'navigator.serviceWorker.getRegistrations().then(r=>r.length===1&&r[0].scope===' + JSON.stringify(site) + ')',
      ),
    );
    await audit('saved');
    await run("caches.open(shelf.prefix+'kit-interrupted')");
    is('a half-written download cannot hide the previous copy', (await keyOf()) === before);
    await change('input[value=es]');
    await run("document.querySelector('#save').click();document.querySelector('#cancel').click()");
    await finish();
    is('cancel keeps previous kit', (await keyOf()) === before);
    is(
      'next save reclaims interrupted downloads',
      await run("caches.has(shelf.prefix+'kit-interrupted').then(has=>!has)"),
    );
    const es = 'es/learn/index.html';
    const original = fs.readFileSync(file(es));
    fs.writeFileSync(file(es), 'Truncated lesson');
    await click('#save');
    const reason = await finish();
    is(
      'corrupt response cannot replace saved copy',
      (await keyOf()) === before && reason.includes('previous copy'),
      reason,
    );
    fs.writeFileSync(file(es), original);
    await change('input[value=es]');
    // Publish a changed course on this temporary test server.
    const page = 'fr/learn/index.html';
    const updated = Buffer.concat([fs.readFileSync(file(page)), Buffer.from('<!-- updated course -->')]);
    fs.writeFileSync(file(page), updated);
    const catalog = file('offline/catalog.json');
    const data = JSON.parse(fs.readFileSync(catalog, 'utf8'));
    data.files[page] = { size: updated.length, hash: createHash('sha256').update(updated).digest('hex') };
    fs.writeFileSync(catalog, JSON.stringify(data));
    await click('#refresh');
    await finish();
    is('changed selected file offers an update', await run("!document.querySelector('#save').disabled"));
    await click('#save');
    await finish();
    is(
      'new kit replaces old one',
      (await keyOf()) !== before &&
        (await run('caches.keys().then(keys=>!keys.includes(' + JSON.stringify(before) + '))')),
    );
    await click('#refresh');
    await finish();
    is('up-to-date check', await run(feedback + ".includes('latest')"));
    await run("document.querySelector('#prints').click()");
    await click('#save');
    await finish();
    is(
      'print originals opt in',
      await run("shelf.read().then(s=>s.prints&&!!s.entries['prints/rattle-poster-dark.png'])"),
    );
    // The content server is stopped. Disable the HTTP cache and restart the
    // worker as well, so only persistent Cache Storage can serve these pages.
    is('unselected Spanish course is absent', await run("shelf.read().then(s=>!s.entries['es/learn/index.html'])"));
    await host.close();
    host = null;
    await cdp('Network.setCacheDisabled', { cacheDisabled: true });
    is('no network access to the site', await run("fetch('../es/learn/',{cache:'no-store'}).then(()=>false,()=>true)"));
    await cdp('ServiceWorker.enable');
    await cdp('ServiceWorker.stopAllWorkers');
    await wait(150);
    await go(site + 'fr/learn/#first-contract');
    is(
      'cold start in French, directory URL and fragment intact',
      await run(
        "document.documentElement.lang==='fr'&&location.hash==='#first-contract'&&!!document.querySelector('#first-contract')",
      ),
    );
    is(
      'updated lesson survived',
      await run("fetch('index.html').then(r=>r.text()).then(s=>s.includes('updated course'))"),
    );
    await go(site + 'cinema/index.html?from=offline#bridge/23');
    is(
      'Cinema deep link plays from the kit',
      await run("document.querySelector('#stage .dial')?.textContent==='i = 3'"),
    );
    await go(site + 'daily/');
    is('daily challenge boots offline', await run("document.querySelector('h1')?.textContent.includes('Daily')"));
    await go(site + 'fr/graduate/');
    is(
      'French certificate renders offline',
      await run(
        "document.documentElement.lang==='fr'&&!document.querySelector('#desk').hidden&&document.querySelector('#caption').textContent.includes('Aperçu')",
      ),
    );
    await go(site + 'fr/studio/#ra1-123451');
    is(
      'French studio can edit a shared sticker offline',
      await run(
        "document.documentElement.lang==='fr'&&document.querySelector('#portrait')?.naturalWidth===2048&&document.querySelector('#hat button:nth-child(3)').ariaPressed==='true'",
      ),
    );
    await go(site + 'fr/search/#q=ensures');
    is(
      'French search works offline',
      await run("document.documentElement.lang==='fr'&&document.querySelector('.hit')?.hash==='#ensures'"),
    );
    await click('.hit');
    await until("location.pathname.includes('/fr/learn/') && document.body.dataset.view === 'lesson'");
    is(
      'offline result opens the French lesson',
      await run("location.hash==='#ensures'&&document.querySelector('#ensures')?.checkVisibility()"),
    );
    is(
      'French cheat sheet is cached',
      await run("fetch('../../cheatsheet/rattle-cheat-sheet-fr.pdf').then(r=>r.text()).then(s=>s.startsWith('%PDF-'))"),
    );
    await go(site + 'fr/search/');
    await run("const q=document.querySelector('#query');q.value='42';q.dispatchEvent(new Event('input'))");
    await run("document.querySelector('.egg-offer').shadowRoot.querySelector('.crack').click()");
    await go(site + 'fr/eggs/');
    is(
      'collecting a French sticker works offline',
      await run("document.documentElement.lang==='fr'&&document.querySelector('#orbit').classList.contains('earned')"),
    );
    await run("localStorage.removeItem('rattlify.eggs.v1.orbit')");
    await go(site + 'world/index.html#lagoon');
    is(
      'world map opens offline on the selected island',
      await run("document.querySelector('#resume')?.hash==='#every-plus'"),
    );
    await go(site);
    is('bare project URL resolves', await run("!!document.querySelector('.offline-game')"));
    await go(site + 'es/learn/');
    await until("document.querySelector('#missing')?.hidden===false");
    is(
      'unsaved language goes to the offline page',
      await run(
        "location.pathname.endsWith('/offline/index.html') && document.querySelector('#missing')?.hidden===false",
      ),
      await run('[location.href,document.title,document.body.innerText.slice(0,120)]'),
    );
    await go(hub);
    await waitReady();
    is('saved copy still available', await run(ready));
    is(
      'optional PDF can be read offline',
      await run(
        "fetch('../prints/rattle-poster-dark.pdf').then(r=>r.blob()).then(async b=>(await b.slice(0,4).text())==='%PDF')",
      ),
    );
    for (const width of [320, 390, 768, 920]) {
      await size(width, 820, width === 390 ? 'dark' : 'light');
      await audit('offline ' + width);
      await run("document.querySelector('#extras').open=true");
      await audit('languages ' + width);
      await run("document.querySelector('#extras').open=false");
    }
    await size(1366, 820);
    await click('#remove');
    await key('Escape');
    is('escape preserves copy', !!(await keyOf()));
    await click('#remove');
    await click('#erase');
    await until("document.querySelector('#remove').hidden");
    is(
      'removal only clears the Rattlify cache',
      await run("caches.keys().then(k=>k.length===1&&k[0]==='another-project')"),
    );
    is(
      'lesson and cinema progress untouched',
      await run(
        "localStorage.getItem('learn-rattle.done')==='[1,2]'&&localStorage.getItem('rattlify.cinema.watched')==='[\"bridge\"]'",
      ),
    );
  } finally {
    await host?.close();
    fs.rmSync(folder, { recursive: true, force: true, maxRetries: 4 });
  }
});
