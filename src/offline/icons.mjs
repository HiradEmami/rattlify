// Regenerate the two checked-in install icons after changing the illustration.
import fs from 'node:fs';
import path from 'node:path';
import { openChrome } from '../../scripts/chrome.mjs';
import { SITE } from '../shared/site.mjs';
import { actorStyle, appIcon } from './art.mjs';

const browser = await openChrome({ profile: 'offline-icons-' + process.pid, width: 512, height: 512 });
try {
  await browser.run(
    `document.body.innerHTML=${JSON.stringify('<style>body{margin:0}svg{display:block;width:100%;height:auto}' + actorStyle + '</style>' + appIcon())}`,
  );
  fs.mkdirSync(path.join(SITE, 'offline'), { recursive: true });
  for (const width of [192, 512]) {
    await browser.cdp('Emulation.setDeviceMetricsOverride', {
      width,
      height: width,
      mobile: false,
      deviceScaleFactor: 1,
    });
    const bytes = await browser.photo();
    if (bytes.readUInt32BE(16) !== width || bytes.readUInt32BE(20) !== width) throw Error('Incorrect icon size');
    fs.writeFileSync(path.join(SITE, 'offline', `icon-${width}.png`), bytes);
  }
} finally {
  await browser.close();
}
