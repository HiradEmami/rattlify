// What the tests share: the site on a server of its own, a Chrome, and hands that really click, tap and type.
import fs from 'node:fs';
import path from 'node:path';
import { openChrome, wait } from '../../scripts/chrome.mjs';
import { startServer } from '../../scripts/server.mjs';
import { ROOT } from '../../src/shared/site.mjs';
import { counter } from './counter.mjs';

export { counter };

// Chrome assigns the final filename when the download finishes. Busy runners can take several seconds.
export async function readDownload(file, expectedSize) {
  for (let attempt = 0; attempt < 300; attempt++) {
    const bytes = fs.statSync(file, { throwIfNoEntry: false })?.size;
    if (bytes && (expectedSize === undefined || bytes === expectedSize)) return fs.readFileSync(file);
    await wait(100);
  }
  throw new Error('Missing or incomplete download: ' + path.basename(file));
}

// test('puzzles', async ({ is, go, click, run }) => { … }) opens everything, runs the test and closes it again
export async function test(name, check, { width, height, args } = {}) {
  const { is, end } = counter(name);
  const server = await startServer({ base: '/repo/' }); // in a folder, as on GitHub Pages
  const cleanup = [];
  const afterClose = (fn) => cleanup.push(fn);
  let browser;
  try {
    browser = await openChrome({ profile: `test-${name.replace(/\W+/g, '-')}`, width, height, args });
    await check({ is, site: server.url, ...browser, ...hands(browser, server.url, is), afterClose });
    is('no mistakes in the console', !browser.logs.some((l) => l.startsWith('EXCEPTION')), browser.logs);
  } catch (e) {
    is('the test ran to its end', false, e.stack);
  } finally {
    await browser?.close();
    server.close();
    for (const fn of cleanup) await fn();
    end();
  }
  process.exit();
}

const KEYS = {
  Tab: [9],
  Enter: [13, '\r'],
  ' ': [32, ' '],
  Escape: [27],
  ArrowLeft: [37],
  ArrowUp: [38],
  ArrowRight: [39],
  ArrowDown: [40],
};

function hands({ cdp, run, photo }, site, is) {
  // Waits until something is true in the page, for ten seconds at most
  const until = async (condition) => {
    for (let i = 0; i < 100 && !(await run(condition).catch(() => false)); i++) await wait(100);
  };
  // A page that is still loading loses your clicks, and on a busy computer it needs longer than ms
  const go = async (url, ms = 500) => {
    await cdp('Page.navigate', { url: /^(file|http)/.test(url) ? url : site + url });
    await wait(ms);
    await until(`document.readyState === 'complete' && document.fonts.status === 'loaded'`);
  };
  // The font stylesheet loads asynchronously. Wait for its layout before recording
  // a scroll position, measuring text or clicking a button that might still move.
  const layoutReady = () =>
    run(`(async () => {
      if (document.readyState !== 'complete') {
        await new Promise(done => addEventListener('load', done, { once: true }));
      }
      await new Promise(requestAnimationFrame);
      await document.fonts.ready;
      await new Promise(requestAnimationFrame);
    })()`);
  // Below 900 px it is a phone with a touch screen
  const size = async (width, height, scheme = 'light', more = []) => {
    const phone = width < 900;
    await cdp('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: phone });
    await cdp('Emulation.setTouchEmulationEnabled', { enabled: phone, maxTouchPoints: 5 });
    await cdp('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: scheme }, ...more] });
  };
  // A place on the element where a finger would go, and whether something else lies over it
  const spot = (sel) =>
    run(`(() => {
      const a = document.querySelector(${JSON.stringify(sel)});
      if (!a) throw new Error('not on the page: ' + ${JSON.stringify(sel)});
      const before = a.getBoundingClientRect();
      if (before.top < 0 || before.bottom > innerHeight - 90) a.scrollIntoView({ block: 'center', behavior: 'instant' });
      const r = a.getBoundingClientRect(), x = r.x + Math.min(r.width / 2, 60), y = r.y + r.height / 2, top = document.elementFromPoint(x, y);
      const free = a === top || a.contains(top) || (top?.contains(a) && top.tagName === 'LABEL') || !!top?.closest('label')?.contains(a);
      return [x, y, free, top?.outerHTML.slice(0, 80)];
    })()`);
  const click = async (sel) => {
    const [x, y, free, top] = await spot(sel);
    is('nothing covers ' + sel, free, top);
    await cdp('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
    await cdp('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
    await cdp('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
    await wait(120);
  };
  const tap = async (sel) => {
    const [x, y, free, top] = await spot(sel);
    is('nothing covers ' + sel, free, top);
    await cdp('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
    await wait(40);
    await cdp('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await wait(400);
  };
  // modifiers: 8 is shift
  const key = async (name, modifiers = 0) => {
    const [windowsVirtualKeyCode, text] = KEYS[name];
    const k = { key: name, code: name === ' ' ? 'Space' : name, windowsVirtualKeyCode, modifiers };
    await cdp('Input.dispatchKeyEvent', { type: text ? 'keyDown' : 'rawKeyDown', text, ...k });
    await cdp('Input.dispatchKeyEvent', { type: 'keyUp', ...k });
    await wait(60);
  };
  // A picture for you to look at, in .work/photos/
  const picture = async (name) => {
    const file = path.join(ROOT, '.work', 'photos', `${name}.png`);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, await photo());
  };
  // Sideways scrolling, cut text, small targets and weak contrast
  const audit = async (what) => {
    const found = await run(AUDIT);
    is(what, !found.length, found.slice(0, 5));
  };
  return { go, until, layoutReady, size, spot, click, tap, key, picture, audit };
}

const AUDIT = fs.readFileSync(new URL('./audit.js', import.meta.url), 'utf8');
