// Draws the picture that chats and social networks show when somebody shares a link to the site.
//   npm run build:share                       draws it again: site/share.png
//   npm run build:share -- .work/big.png 2    twice as sharp and in a file of its own, for the social preview on GitHub
// It is 1280 by 640. Some places cut off a strip at the top and at the bottom, for example GitHub's list of a topic.
// So the words and the figures stay between y = 85 and y = 555.
import fs from 'node:fs';
import path from 'node:path';
import { openChrome } from '../../scripts/chrome.mjs';
import { HAT, SKIN, butte } from '../shared/canyon.mjs';
import { SHARED_PICTURE, SITE, read } from '../shared/site.mjs';

const { width: WIDTH, height: HEIGHT } = SHARED_PICTURE;
const GROUND = 460;
const TITLE = { text: 'Rattlify', x: 88, y: GROUND + 3, size: 286 };
const FONTS =
  'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@800&family=Bagel+Fat+One&display=block';

// ---------- the figures ----------

// Everybody from the bridge, but here each of them does something. As in canyon.mjs, a figure looks to the right and
// stands on y = 0.
const DARK = '#1b0a24';
const EYES = {
  open:
    '<g fill="#fff"><circle cx="3" cy="-31" r="5.5"/><circle cx="14" cy="-31" r="4.8"/></g>' +
    `<g fill="${DARK}"><circle cx="4.6" cy="-30.5" r="2.5"/><circle cx="15" cy="-30.5" r="2.4"/></g>`,
  wide:
    '<g fill="#fff"><circle cx="3" cy="-32" r="7.5"/><circle cx="15" cy="-32" r="6.5"/></g>' +
    `<g fill="${DARK}"><circle cx="4.6" cy="-31" r="2.4"/><circle cx="16" cy="-31" r="2.3"/></g>`,
  shut: '<path d="M-2-31q5 5 9 0M11-31q4 4 7 0" stroke="#241f63" stroke-width="2.5"/>',
  hidden: '', // behind sunglasses
};
const MOUTHS = {
  smile: `<path d="M4-21q4 4 8 0" stroke="${DARK}" stroke-width="2.5"/>`,
  laugh:
    `<path d="M3-22h10q-.5 7-5 7t-5-7z" fill="${DARK}"/>` +
    '<path d="M5.2-17.2q2.8-2.2 5.6 0-1 2.2-2.8 2.2t-2.8-2.2z" fill="#ff7fa5"/>',
  o: `<ellipse cx="9" cy="-19" rx="3" ry="4" fill="${DARK}"/>`,
};
const arm = (line, colour) => `<path d="${line}" stroke="var(--${colour})" stroke-width="6.2"/>`;
const leg = ({ x, y, turn = 0 }, hip, colour) =>
  `<path d="M${hip}-13L${x} ${y - 2}" stroke="var(--${colour})" stroke-width="6"/>` +
  `<ellipse transform="translate(${x + 2} ${y - 2}) rotate(${turn})" rx="6.5" ry="3.5" fill="var(--${colour})"/>`;

// behind: what is behind the body. front: what is in front of it. tilt: how far the body leans, in degrees
function figure({ who, eyes, mouth, feet, behind = '', front = '', hat = HAT[who], tilt = 0 }) {
  const [backFoot, frontFoot] = feet;
  const body =
    `<clipPath id="skin-${who}"><path d="${SKIN}"/></clipPath><path d="${SKIN}" fill="var(--c)"/>` +
    `<path clip-path="url(#skin-${who})" d="M-20-12Q10-8 12-50H30V0H-20z" fill="var(--cd)" opacity=".55"/>` +
    '<path d="M-12.5-27a13 13 0 0 1 6-13" stroke="var(--cl)" stroke-width="3.5"/>';
  return (
    `<g class="${who}" stroke-linecap="round" fill="none">${leg(backFoot, -5, 'cd')}${leg(frontFoot, 6, 'c')}` +
    `<g transform="rotate(${tilt} 0 -12)">${behind}${body}${EYES[eyes]}${MOUTHS[mouth]}${hat}${front}</g></g>`
  );
}

const RATTLE =
  '<path d="M-10-15q-20 4-23-12" stroke="var(--cd)" stroke-width="7"/>' +
  '<g transform="translate(-6 0) rotate(-16 -28 -26)"><g fill="#ffd98f" stroke="#9b5b12" stroke-width="1.5">' +
  '<rect x="-33.5" y="-35" width="11" height="8" rx="4"/><rect x="-33" y="-41" width="10" height="7.5" rx="3.7"/>' +
  '<rect x="-32.2" y="-47" width="8.5" height="7" rx="3.5"/><rect x="-31.2" y="-52" width="6.5" height="6" rx="3"/></g>' +
  '<path d="M-38-50q-4 6-3 13M-43-49q-4 7-2.5 14M-18-50q4 6 3 13" stroke="#fff" stroke-width="2.2"/></g>';
const PROMISES =
  '<g transform="translate(21.5 -6.5) rotate(9) scale(.8) translate(-18.5 22)">' +
  '<rect x="10" y="-33" width="17" height="22" rx="2" fill="#8a5a2b"/>' +
  '<rect x="12" y="-30" width="13" height="16.5" fill="#fff"/>' +
  '<path d="M14-26.5h8.5M14-22.5h8.5M14-18.5h5" stroke="#551040" stroke-width="1.6"/></g>';

// standsOn: where on the title its feet are, first the back foot, then the front foot if that one is not in the air
// sitsAt:   the middle of the figure, for the one that sits on the letters and has its legs in front of them
// flip:     it looks to the left
const CAST = [
  {
    // C++ walks in its sleep, and the R ends here
    who: 'cc',
    size: 2.55,
    eyes: 'shut',
    mouth: 'smile',
    standsOn: [193],
    feet: [
      { x: -5, y: 0 },
      { x: 17, y: -6, turn: -24 },
    ],
    tilt: 5,
    hat: HAT.cc.replaceAll('#ff7fa5', '#5b2fb8'), // pink would be lost in the pink sky
    behind: arm('M14-19 31-23', 'cd'),
    front: arm('M2-14 26-19', 'cl'),
  },
  {
    // TypeScript has seen it coming
    who: 'ts',
    size: 2.75,
    eyes: 'hidden',
    mouth: 'o',
    standsOn: [366, 338],
    flip: true,
    feet: [
      { x: -6, y: 0 },
      { x: 5, y: 0 },
    ],
    tilt: -4,
    behind: arm('M14-20Q24-21 28-31', 'cd'),
    front: arm('M-5-15Q9-7 23-19', 'cl'),
  },
  {
    // Python has found an armchair
    who: 'py',
    size: 2.5,
    eyes: 'open',
    mouth: 'laugh',
    sitsAt: 559,
    feet: [
      { x: -6, y: 6, turn: 8 },
      { x: 6, y: 8, turn: -8 },
    ],
    behind: arm('M-14-23Q-19-33.5-27-33.5-35-33-36-24', 'cl') + arm('M14-23Q17-33.5 25-33.5 33-33 34-24', 'cd'),
  },
  {
    // Rust keeps its balance on the dot
    who: 'rs',
    size: 2.5,
    eyes: 'wide',
    mouth: 'o',
    standsOn: [813],
    feet: [
      { x: -3, y: 0 },
      { x: 17, y: -9, turn: -30 },
    ],
    tilt: 9,
    behind: arm('M13-24Q24-28 29-38', 'cd'),
    front: arm('M-12-23Q-22-22-27-32', 'cl'),
  },
  {
    // Rattle stands firmly on both sides of the y
    who: 'ra',
    size: 3.25,
    eyes: 'open',
    mouth: 'laugh',
    standsOn: [1080, 985],
    flip: true,
    feet: [
      { x: -14, y: 0 },
      { x: 14, y: 0 },
    ],
    behind: RATTLE,
    front: PROMISES + arm('M-5-15q7 9 19 7.5', 'cl'),
  },
];

// surface: for every x the height of the highest letter there
function place(member, surface) {
  const { size, standsOn, sitsAt, flip } = member;
  const turn = flip ? -1 : 1;
  const at = (x, y, feet = member.feet) =>
    `<g transform="translate(${x} ${y}) scale(${turn * size} ${size})">${figure({ ...member, feet })}</g>`;
  // Its seat is the bar of the t, a little left of its middle. A body begins 10 above the feet.
  if (sitsAt) return at(sitsAt, surface[sitsAt - 20] + 10 * size);

  const heights = standsOn.map((x) => Math.min(...surface.slice(x - 5, x + 6)));
  const highest = Math.min(...heights);
  const floor = highest + 1.2 * size; // the feet touch the letter also where it is round
  const [back, front] = member.feet;
  // The middle of a foot is 2 in front of its leg
  if (standsOn.length === 1) return at(standsOn[0] - turn * (back.x + 2) * size, floor);
  const middle = (back.x + front.x) / 2;
  const step = Math.abs(standsOn[1] - standsOn[0]) / size;
  const feet = [
    { ...back, x: middle - step / 2, y: (heights[0] - highest) / size },
    { ...front, x: middle + step / 2, y: (heights[1] - highest) / size },
  ];
  return at((standsOn[0] + standsOn[1]) / 2 - turn * (middle + 2) * size, floor, feet);
}

// ---------- the canyon ----------

function sunrise(x, y, radius) {
  const far = (degrees) => {
    const angle = (degrees * Math.PI) / 180;
    return `${(x + 1500 * Math.cos(angle)).toFixed(1)} ${(y + 1500 * Math.sin(angle)).toFixed(1)}`;
  };
  const ray = (i) => `<path d="M${x} ${y} ${far(-176 + i * 21)} ${far(-166 + i * 21)}z" fill="#fff4df" opacity=".42"/>`;
  return (
    [0, 1, 2, 3, 4, 5, 6, 7, 8].map(ray).join('') +
    `<circle cx="${x}" cy="${y}" r="${radius * 1.32}" fill="#fff8d9" opacity=".45"/>` +
    `<circle cx="${x}" cy="${y}" r="${radius}" fill="#fff8d9"/>`
  );
}
const mountain = (left, width, height) => butte(left, width, height, GROUND, 'var(--far)', 'var(--mid)');

function pageWithPicture() {
  const { text, x, y, size } = TITLE;
  const colours = read('start', 'css/colours.css');
  return `<!DOCTYPE html>
<meta charset="utf-8">
<link rel="stylesheet" href="${FONTS}">
<style>
${colours.slice(colours.indexOf('.dusk {'))}
body { margin: 0; }
svg { display: block; }
.title { font: ${size}px "Bagel Fat One"; }
.words { font: 800 44px "Atkinson Hyperlegible Next"; }
</style>
<svg class="dawn" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
<linearGradient id="sky" x2="0" y2="1"><stop stop-color="var(--s1)"/><stop offset=".78" stop-color="var(--s2)"/></linearGradient>
<path d="M0 0H1280V640H0z" fill="url(#sky)"/>
${sunrise(1036, GROUND, 172)}${mountain(-118, 300, 236)}${mountain(1150, 300, 190)}
<path d="M0 ${GROUND}H1280V640H0z" fill="var(--near)"/><path d="M0 ${GROUND}H1280v9H0z" fill="var(--far)"/>
<path d="M0 584Q190 566 400 582T820 584 1280 574V640H0z" fill="var(--deep)" opacity=".55"/>
<text class="title" x="${x + 10}" y="${y + 6.3}" fill="var(--mid)">${text}</text>
<text class="title" x="${x}" y="${y}" fill="var(--on)">${text}</text>
<text class="words" x="${x + 9}" y="${GROUND + 61}" fill="#fff">Learn Rattle in your browser</text>
<g id="cast"></g>
</svg>`;
}

// ---------- in the browser ----------

// These functions run in the page.
// The fonts come from outside. Without them the picture would be wrong, so this says which ones are missing.
async function missingFonts() {
  const wanted = ['400 40px "Bagel Fat One"', '800 40px "Atkinson Hyperlegible Next"'];
  const isThere = async (font) => (await document.fonts.load(font, 'Rattlify').catch(() => [])).length > 0;
  let missing = wanted;
  for (let i = 0; i < 100 && missing.length; i++) {
    if (i) await new Promise((done) => setTimeout(done, 100));
    const found = await Promise.all(wanted.map(isThere));
    missing = wanted.filter((_, n) => !found[n]);
  }
  return missing;
}
function measureTitle({ text, x, y, size }, width, height) {
  const canvas = new OffscreenCanvas(width, height).getContext('2d');
  canvas.font = `${size}px "Bagel Fat One"`;
  canvas.fillText(text, x, y);
  const { data } = canvas.getImageData(0, 0, width, height);
  const isInk = (column, row) => data[(row * width + column) * 4 + 3] > 127;
  return Array.from({ length: width }, (_, column) => {
    let row = 0;
    while (row < height && !isInk(column, row)) row++;
    return row;
  });
}

const [file = path.join(SITE, SHARED_PICTURE.file), sharpness = 1] = process.argv.slice(2);
const chrome = await openChrome({ profile: 'share', width: WIDTH, height: HEIGHT });
try {
  const { cdp, run, photo } = chrome;
  await cdp('Emulation.setDeviceMetricsOverride', {
    width: WIDTH,
    height: HEIGHT,
    deviceScaleFactor: Number(sharpness),
    mobile: false,
  });
  const { frameTree } = await cdp('Page.getFrameTree');
  await cdp('Page.setDocumentContent', { frameId: frameTree.frame.id, html: pageWithPicture() });
  const missing = await run(`(${missingFonts})()`);
  if (missing.length) throw new Error(`These fonts did not come: ${missing.join(', ')}. Is there a connection?`);

  const surface = await run(`(${measureTitle})(${JSON.stringify(TITLE)}, ${WIDTH}, ${HEIGHT})`);
  const cast = CAST.map((member) => place(member, surface)).join('');
  await run(`document.getElementById('cast').innerHTML = ${JSON.stringify(cast)}`);
  const picture = await photo();
  fs.writeFileSync(file, picture);
  console.log(`${file}  ${Math.round(picture.length / 1024)} KB`);
} finally {
  await chrome.close();
}
