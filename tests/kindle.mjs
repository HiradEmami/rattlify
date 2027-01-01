// The guide should work in a saved copy of the site. No book or Amazon account is needed to test it.
import { test } from './lib/browser.mjs';

await test('kindle', async ({ is, size, go, run, cdp, tap, key, layoutReady }) => {
  const summary = '.book-kindle summary';
  const open = () => run("document.querySelector('.book-kindle').open");
  const focused = (selector) => run(`document.activeElement.matches('${selector}')`);

  await size(1280, 800);
  await cdp('Emulation.setScriptExecutionDisabled', { value: true });
  await go('index.html#books');
  await cdp('Emulation.setScriptExecutionDisabled', { value: false });
  await run("document.querySelector('.book-formats a:last-child').focus()");
  await key('Tab');
  is('guide follows the two downloads', (await focused(summary)) && !(await open()));
  await key('Enter');
  is('Enter shows the steps without page scripts', await open());
  await key('Tab');
  is('first action downloads the book', await focused('.book-kindle a[download]'));
  await key('Tab');
  is('second action opens Amazon', await focused('.book-kindle a[target="_blank"]'));
  await key('Tab', 8);
  await key('Tab', 8);
  await key(' ');
  is('Space closes the guide', !(await open()));

  for (const page of ['fa/index.html', 'de/learn/index.html', 'ta/offline/index.html']) {
    await size(320, 740, 'dark');
    await go(page);
    await layoutReady();
    await tap(summary);
    is(page + ' opens by touch', await open());
    const fits = await run(`(() => {
      const guide = document.querySelector('.book-kindle');
      const box = guide.getBoundingClientRect();
      return box.left >= 0 && box.right <= innerWidth && guide.querySelector('summary').offsetHeight >= 44 &&
        [...guide.querySelectorAll('li, a, bdi, summary')].every(element => {
          const r = element.getBoundingClientRect();
          return r.width > 0 && r.left >= box.left - 1 && r.right <= box.right + 1;
        });
    })()`);
    is(page + ' guide fits a small screen', fits);
    await tap(summary);
    is(page + ' closes by touch', !(await open()));
  }
});
