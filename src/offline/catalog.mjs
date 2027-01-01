import fs from 'node:fs';
import { pdfFile } from '../cheatsheet/files.mjs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { PAGES, ROOT, SITE, languages, read, speaks } from '../shared/site.mjs';
import { manifest } from './manifest.mjs';

// Only explicit website resources belong in an offline kit. Never walk the
// workspace or include book outputs, temporary files or a browser profile.
export function buildOffline() {
  const file = (name) => path.join(SITE, name);
  if (!fs.existsSync(file('offline/index.html'))) return;
  fs.writeFileSync(file('manifest.webmanifest'), JSON.stringify(manifest, null, 2) + '\n');
  fs.writeFileSync(
    file('sw.js'),
    read('offline', 'storage.js').replace(/^export /gm, '') + '\n' + read('offline', 'worker.js'),
  );
  const files = {},
    packs = {};
  const add = (list, name) => {
    const target = file(name);
    if (!fs.existsSync(target)) {
      if (path.resolve(SITE) !== path.join(ROOT, 'site')) return;
      throw Error('Missing offline resource ' + name);
    }
    const content = fs.readFileSync(target);
    files[name] = { size: content.length, hash: createHash('sha256').update(content).digest('hex') };
    list.push(name);
  };
  for (const lang of Object.keys(languages())) {
    const pages = [];
    for (const [key, folder] of Object.entries(PAGES)) {
      if (!speaks(key, lang)) continue;
      const target = (lang === 'en' ? '' : lang + '/') + folder + 'index.html';
      if (fs.existsSync(file(target))) add(pages, target);
    }
    if (pages.length) packs[lang] = pages;
    if (lang !== 'en' && pages.length && speaks('cheatsheet', lang)) {
      const sheet = pdfFile('bright', lang);
      if (fs.existsSync(file(sheet))) add(pages, sheet);
    }
  }
  if (!packs.en) return;
  const core = [
    'manifest.webmanifest',
    'offline/icon-192.png',
    'offline/icon-512.png',
    'cheatsheet/rattle-cheat-sheet.pdf',
  ];
  for (const resource of core) add(packs.en, resource);
  const prints = [];
  if (fs.existsSync(file('prints')))
    for (const name of fs.readdirSync(file('prints')).sort()) {
      if (/^[a-z0-9-]+\.webp$/.test(name)) {
        const lang = name.match(/-([a-z]{2,3})\.webp$/)?.[1] ?? 'en';
        if (packs[lang]) add(packs[lang], 'prints/' + name);
      }
      if (/^[a-z0-9-]+\.(pdf|png)$/.test(name)) add(prints, 'prints/' + name);
    }
  const json = JSON.stringify({ schema: 1, packs, prints, files }, null, 2) + '\n';
  fs.writeFileSync(file('offline/catalog.json'), json);
}
