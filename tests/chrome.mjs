// A test browser takes 20 to 50 MB. So it has to clean up behind itself, also after a run that broke off.
import fs from 'node:fs';
import path from 'node:path';
import { openChrome } from '../scripts/chrome.mjs';
import { ROOT } from '../src/shared/site.mjs';
import { counter } from './lib/counter.mjs';

const { is, end } = counter('chrome');
const profile = 'test-chrome';
const folder = path.join(ROOT, '.work', 'chrome', profile);

try {
  // What a run leaves behind that was stopped in the middle
  const old = path.join(folder, 'left-behind.txt');
  fs.mkdirSync(folder, { recursive: true });
  fs.writeFileSync(old, '');

  let browser = await openChrome({ profile });
  is('it starts without the files of an earlier run', !fs.existsSync(old));
  is('it works', (await browser.run('6 * 7')) === 42);
  is('its files are there while it is open', fs.existsSync(folder));
  await browser.close();
  is('its files are gone when it is closed', !fs.existsSync(folder));

  browser = await openChrome({ profile });
  is('it starts again under the same name', (await browser.run('6 * 7')) === 42);
  browser.cdp('Browser.crash').catch(() => {});
  await browser.close();
  is('its files are gone after a crash', !fs.existsSync(folder));
} catch (e) {
  is('the test ran to its end', false, e.stack);
} finally {
  end();
}
process.exit();
