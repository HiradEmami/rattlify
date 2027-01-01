import { test } from './lib/browser.mjs';
import { languages, words } from '../src/shared/site.mjs';
await test('search', async ({ go, size, run, click, key, until, is, audit, site, cdp }) => {
  await cdp('Network.setBlockedURLs', { urls: ['https://*'] });
  const query = async (value) => run(`input.value=${JSON.stringify(value)};input.dispatchEvent(new Event('input'))`);
  const frame = "document.querySelector('#rattlify-finder iframe')?.contentDocument";
  const dialog = frame + "?.querySelector('#query')";
  const shortcut = async (mods) => {
    for (const type of ['rawKeyDown', 'keyUp'])
      await cdp('Input.dispatchKeyEvent', { type, key: 'k', code: 'KeyK', windowsVirtualKeyCode: 75, modifiers: mods });
    await until(dialog + '?.matches(":focus")');
  };
  await size(1366, 920);
  await go('index.html');
  await click('.shortcuts .find-site');
  await until(dialog + '?.matches(":focus")');
  is('home opens focused search', await run(dialog + '?.matches(":focus")'));
  await key('Escape');
  await until("!document.querySelector('#rattlify-finder')");
  is('Escape restores invoking control', await run("document.activeElement.matches('.find-site')"));
  await go('studio/index.html#ra1-123451');
  await shortcut(2);
  is('Ctrl K launches from an activity', await run('!!' + dialog));
  await run(frame + ".querySelector('#close').click()");
  await until("!document.querySelector('#rattlify-finder')");
  is('close preserves design', await run("location.hash==='#ra1-123451'&&current.join('')==='123451'"));
  await go('learn/index.html#requires');
  await shortcut(4);
  is('Command K launches from a lesson', await run('!!' + dialog));
  await cdp('Input.insertText', { text: 'ensures' });
  await key('Enter');
  await until("location.hash==='#ensures'&&!document.querySelector('#rattlify-finder')");
  is(
    'open another lesson from overlay',
    await run(
      "location.hash==='#ensures'&&!document.querySelector('#rattlify-finder')&&document.querySelector('#ensures').checkVisibility()",
    ),
  );
  await go('search/index.html');
  const before = await run('JSON.stringify(localStorage)');
  await audit('initial page');
  await query('ensures');
  is(
    'ranked and highlighted',
    await run(
      "document.querySelector('.hit').hash==='#ensures'&&document.querySelector('.hit strong mark').textContent==='ensures'",
    ),
  );
  await key('ArrowDown');
  is('down chooses first', await run("document.activeElement===document.querySelector('.hit')"));
  await key('ArrowUp');
  is('up returns to input', await run('document.activeElement===input'));
  await click('[data-group="lessons"]');
  is(
    'filter only lessons',
    await run("[...document.querySelectorAll('.hit')].every(a=>a.pathname.includes('/learn/'))"),
  );
  await query('ensuers');
  is('offers spelling help', await run("!$('suggest').hidden&&$('suggest').textContent.endsWith('ensures')"));
  await click('#suggest');
  is('applies suggested spelling', await run("input.value==='ensures'"));
  await query('<img src=x onerror=alert(1)>');
  is('unsafe text stays text', await run("!$('nothing').hidden&&!document.querySelector('#engine img')"));
  await click('#clear');
  await click('[data-group="all"]');
  await click('#more');
  is(
    'loads more and focuses next link',
    await run("$('hits').children.length===24&&document.activeElement===$('hits').children[12]"),
  );
  is(
    'typing never stores search history',
    before === (await run('JSON.stringify(localStorage)')) && (await run('!location.hash&&!location.search')),
  );
  await query('&mut');
  await run("document.querySelector('.languages [hreflang=fr]').click()");
  await until("document.documentElement.lang==='fr'&&document.querySelector('#query')?.value==='&mut'");
  is(
    'language change keeps literal ampersand',
    await run("document.documentElement.lang==='fr'&&input.value==='&mut'"),
  );
  await go(site + 'search/#q=ensures');
  await key('Enter');
  await until("location.pathname.includes('/learn/') && document.body.dataset.view === 'lesson'");
  is(
    'direct result opens correct lesson',
    await run("location.hash==='#ensures'&&!!document.querySelector('#ensures')"),
  );
  for (const [lang, { dir, tag = lang }] of Object.entries(languages())) {
    await go((lang === 'en' ? '' : lang + '/') + 'search/index.html', 120);
    const title = (await words('studio', lang)).title;
    is(
      lang + ' locale',
      await run(
        `document.documentElement.lang==='${tag}'&&getComputedStyle(document.documentElement).direction==='${dir}'&&document.querySelectorAll('.languages a').length===29`,
      ),
    );
    await size(320, 800, 'dark');
    await audit(lang + ' compact');
    await query(title);
    is(
      lang + ' finds local studio',
      await run("document.querySelector('.hit')?.getAttribute('href')==='../studio/index.html'"),
    );
    await audit(lang + ' phone');
    await size(1240, 880);
    await query('ensures');
    await audit(lang + ' desktop results');
  }
});
