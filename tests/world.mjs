import { test } from './lib/browser.mjs';
import { speaks } from '../src/shared/site.mjs';
import { islands } from '../src/world/model.js';
import { SECTIONS } from '../src/learn/sections.mjs';
const ids = Object.values(SECTIONS).flatMap((s) => Object.keys(s));
await test('world', async ({ go, size, click, key, run, until, is, audit, cdp, site, wait }) => {
  await size(1440, 920);
  await go('world/index.html');
  const pin = (i) => '[data-island="' + i + '"]';
  const here = async (i) => await run(`document.querySelector('.pin[aria-pressed=true]')?.dataset.island==='${i}'`);
  const resume = () => run("document.querySelector('#resume').hash");
  const select = (code) =>
    run(`document.querySelector('#edition').value=${JSON.stringify(code)};
         document.querySelector('#edition').dispatchEvent(new Event('change'))`);
  await audit('desktop');
  is('new journey', (await here(0)) && (await resume()) === '#' + ids[0]);
  const seen = [];
  for (const [i, { id, trips }] of islands.entries()) {
    await click(pin(i));
    await until(`location.hash==='#${id}'`);
    is('opens ' + id, await here(i));
    const links = await run("[...document.querySelectorAll('#chapters a')].map(a=>a.hash.slice(1))");
    seen.push(...links);
    is('three chapters ' + id, await run("document.querySelectorAll('#chapters details').length===3"));
    is(
      'activities for ' + id,
      (await run("[...document.querySelectorAll('[data-trip]:not([hidden])')].map(a=>a.dataset.trip)")).join() ===
        trips.join(),
    );
  }
  is('whole course once', seen.join() === ids.join());
  await key('ArrowRight');
  await until("location.hash==='#camp'");
  is('keyboard wraps to first island', await here(0));
  await click('#previous');
  is('previous wraps to last island', await here(4));
  await click('#return');
  is('return to personal progress', await here(0));
  await click('#next');
  is('next island', await here(1));
  if (await run("!!document.querySelector('.picker')")) {
    await size(320, 800);
    await click('.picker summary');
    await audit('compact language menu');
    is(
      'changing the map language keeps the island',
      await run(
        "[...document.querySelectorAll('.picker a')].every(a=>a.hash==='#canyon'&&a.getAttribute('href').startsWith('../'))",
      ),
    );
    await key('Escape');
    is('closing the menu returns focus', await run("document.activeElement.matches('.picker summary')"));
    await size(1440, 920);
  }
  await run(
    "Object.defineProperty(navigator,'clipboard',{value:{writeText:async url=>window.copied=url},configurable:true})",
  );
  await click('#copy');
  is('only the island in the link', (await run('window.copied')) === site + 'world/index.html#canyon');
  await run("Object.defineProperty(navigator,'clipboard',{value:null})");
  await click('#copy');
  is(
    'manual copy fallback',
    await run("document.querySelector('#manual').value===window.copied&&!document.querySelector('#manual').hidden"),
  );
  await select('ar');
  is(
    'right-to-left lesson',
    await run(
      "document.querySelector('#resume strong').dir==='rtl'&&document.querySelector('#resume').pathname.endsWith('/ar/learn/index.html')",
    ),
  );
  const arabicXray = speaks('xray', 'ar');
  const xray = () =>
    run(`(() => {
    const link = document.querySelector('[data-trip=xray]');
    const label = link.querySelector('span');
    return [link.href, label.lang, label.dir, !!label.querySelector('small')];
  })()`);
  const [href, lang, dir, fallback] = await xray();
  is(
    'X-Ray follows the chosen course when available',
    href === site + (arabicXray ? 'ar/' : '') + 'xray/index.html' &&
      lang === (arabicXray ? 'ar' : 'en') &&
      dir === (arabicXray ? 'rtl' : 'ltr') &&
      fallback === !arabicXray,
  );
  // Keep the unavailable case covered even after all editions have X-Ray.
  await run(`(() => {
    const stops = T.editions.ar.stops;
    const original = stops.xray;
    stops.xray = { ...T.editions.en.stops.xray, available: false };
    draw(selected);
    stops.xray = original;
  })()`);
  const [url, language, direction, marked] = await xray();
  is(
    'unavailable trip clearly marked in English',
    marked && language === 'en' && direction === 'ltr' && url === site + 'xray/index.html',
  );
  await select('ar');
  await click('#chapters summary');
  for (const width of [320, 390, 420, 675, 781, 830, 942, 1240]) {
    await size(width, 890, width % 2 ? 'light' : 'dark');
    await audit('RTL ' + width);
  }
  await size(390, 870);
  for (const code of await run("[...document.querySelector('#edition').options].map(o=>o.value)")) {
    await select(code);
    await audit('open lesson list ' + code);
  }
  await select('fr');
  await go('world/index.html#lagoon');
  is(
    'language remembered',
    (await here(2)) && (await run("document.querySelector('#resume').pathname.endsWith('/fr/learn/index.html')")),
  );
  await select('en');
  await size(1320, 900);
  await go('world/index.html');
  await click('#resume');
  // The goal markup arrives before the script that wires the button and reveals the selected lesson.
  await until(
    "document.body.dataset.view === 'lesson' && document.querySelector('#what-is-rattle .done')?.checkVisibility()",
  );
  is('opens real lesson', await run("location.hash==='#what-is-rattle'"));
  await run("document.querySelector('#what-is-rattle .done').click()");
  await go('world/index.html');
  is(
    'real lesson credited',
    (await run("document.querySelector('#score').textContent==='1 of 65 lessons'")) &&
      (await resume()) === '#first-contract',
  );
  await go('learn/index.html#what-is-rattle');
  await run("document.querySelector('#what-is-rattle .done').click()");
  await go('world/index.html');
  is('reopening a goal removes credit', await run("document.querySelector('#score').textContent==='0 of 65 lessons'"));
  const progress = (closed, last) =>
    run(
      `localStorage.setItem('learn-rattle.closed',${JSON.stringify(JSON.stringify(closed))});localStorage.setItem('learn-rattle.last',${JSON.stringify(JSON.stringify(last))});window.dispatchEvent(new StorageEvent('storage',{key:'learn-rattle.closed'}))`,
    );
  await progress(ids.slice(0, 14), 'count-loop');
  is('follows last open lesson', (await here(2)) && (await resume()) === '#count-loop');
  is(
    'only one flag earned',
    await run("[...document.querySelectorAll('[data-flag]')].filter(e=>e.style.display!=='none').length===1"),
  );
  await go('world/index.html#ridge');
  is(
    'shared island does not award progress',
    (await here(3)) && (await run("JSON.parse(localStorage.getItem('learn-rattle.closed')).length===14")),
  );
  await go('world/index.html#missing');
  is('unknown hash recovers', await here(2));
  await progress(ids, null);
  is(
    'completion links to graduation',
    await run(
      "!document.querySelector('#diploma').hidden&&document.querySelector('#diploma').pathname.endsWith('/graduate/index.html')",
    ),
  );
  is(
    'finishing shows all flags',
    await run(
      "document.querySelectorAll('.pin i:not([hidden])').length===5&&document.querySelector('#guide').textContent.includes('complete')",
    ),
  );
  await size(320, 800);
  await audit('completed');
  await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await wait(50);
  is('reduced motion', await run("getComputedStyle(document.querySelector('.float')).animationName==='none'"));
  await run("localStorage.setItem('learn-rattle.closed','{');localStorage.setItem('rattlify.world.language','{}')");
  await go('world/index.html');
  is(
    'bad storage recovers',
    (await here(0)) && (await run("document.querySelector('#storage').textContent.includes('browser')")),
  );
  await cdp('Emulation.setScriptExecutionDisabled', { value: true });
  await go('world/index.html');
  await cdp('Emulation.setScriptExecutionDisabled', { value: false });
  is(
    'lessons work without JavaScript',
    (await run("document.querySelectorAll('noscript ol a').length")) === ids.length,
  );
});
