// Standalone preview until Passport joins the localized build. Only this process
// registers the route. No site output, translations or existing saves are changed.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { PAGES, ROOT, SITE, linksFrom } from '../../src/shared/site.mjs';
import { startAgain } from '../../src/shared/figures.mjs';
import { startServer } from '../../scripts/server.mjs';
import { passportLink } from '../../src/passport/card.mjs';
import build from '../../src/passport/build.mjs';

const sample = {
  title: 'Rattlify Passport',
  description: 'Collect stamps as you learn and play. Pick a stamp to see how to earn it.',
  share: 'Share passport',
  open: 'Open passport',
  personal: 'Your stamps',
  friend: 'Shared stamps',
  front: 'On the trail',
  back: 'The challenge circuit',
  comparison: 'You’re viewing a shared collection. Pick a stamp to compare your progress.',
  separate: 'These stamps belong to a shared snapshot. Your own collection stays separate.',
  local: 'Progress comes from this browser. Reopening goals or clearing game progress also updates your passport.',
  disclosure: 'Your link includes only the stamps you’ve earned.',
  unavailable: 'Some progress couldn’t be read. Stamps from those activities may be missing.',
  invalid: 'This link is incomplete. Here’s your own passport.',
  next: 'Up next',
  mine: 'My passport',
  complete: 'All stamps collected!',
  earned: 'Earned',
  empty: 'Not earned',
  tomorrow: 'Come back for the next daily puzzle.',
  progress: 'Your progress',
  stamps: {
    trail: { name: 'First steps', goal: 'Complete your first lesson by closing its goal.' },
    camp: { name: 'Trail camp', goal: 'Close the goals of 10 different lessons.' },
    summit: { name: 'Summit', goal: 'Close every goal in the Rattle course.' },
    piece: { name: 'First piece', goal: 'Solve one of the eight quiet puzzles.' },
    mosaic: { name: 'Puzzle gem', goal: 'Solve every quiet puzzle.' },
    stampede: { name: 'Wrangler', goal: 'Finish the big stampede in the game.' },
    dawn: { name: 'Daybreak', goal: 'Solve today’s Daily Rattle while it’s still the puzzle of the day.' },
    orbit: { name: 'In orbit', goal: 'Solve Daily Rattle on three different days. Practice rounds don’t count.' },
    crack: { name: 'Lockpicker', goal: 'Find a counterexample in Break My Contract.' },
    repair: { name: 'Mechanic', goal: 'Repair one contract in Fix My Contract.' },
    sleuth: { name: 'Sleuth', goal: 'Close your first case in Rattle Detective.' },
    sheriff: {
      name: 'Sheriff',
      goal: 'Finish all six cases and all twelve Break My Contract and Fix My Contract challenges.',
    },
  },
};

export async function preview(name = 'passport-preview') {
  PAGES.passport = 'passport/';
  const root = path.join(ROOT, '.work', name);
  const folder = path.join(root, 'passport');
  fs.mkdirSync(folder, { recursive: true });
  for (const page of ['learn', 'game', 'puzzles', 'daily', 'break', 'fix', 'detective']) {
    const dir = path.join(root, PAGES[page]);
    fs.mkdirSync(dir, { recursive: true });
    fs.copyFileSync(path.join(SITE, PAGES[page], 'index.html'), path.join(dir, 'index.html'));
  }
  const home = fs.readFileSync(path.join(SITE, 'index.html'), 'utf8');
  const link = passportLink(linksFrom('start', 'en').to, sample);
  const position = home.indexOf('<section class="projects" id="projects"');
  if (position < 0) throw Error('Missing projects section');
  fs.writeFileSync(path.join(root, 'index.html'), home.slice(0, position) + link + home.slice(position));
  startAgain();
  fs.writeFileSync(path.join(folder, 'index.html'), await build('en', sample));
  return root;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const root = await preview();
  if (!process.argv.includes('--build-only')) {
    const server = await startServer({ root, port: 4186 });
    console.log(server.url + 'passport/');
  }
}
