// The pictures of the start page, drawn once while the site is built. All of it is SVG as text.
import { SKY, butte, cloud, racer, sun, tidy, walker } from '../shared/figures.mjs';
import { LETTER_SNOW, asReindeer, lights, rattle, snowOn } from './christmas.mjs';

// The four tiles share one view, so that the ground, y = 0, is at the same height in all of them
const tile = (...layers) =>
  tidy(
    `<svg class="scene" viewBox="-192 -150 384 206" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${layers.join('\n')}</svg>`,
  );
const place = (drawing, x, y, size) => `<g transform="translate(${x} ${y}) scale(${size})">${drawing}</g>`;

// Table mountains: left edge, width, height. At Christmas there is snow on them.
const mountain = (left, width, height, front, side) =>
  butte(left, width, height, 4, front, side) + snowOn(left + width * 0.25, left + width * 0.75, 2 - height);
const farMountain = (left, width, height) => mountain(left, width, height, 'var(--far)', 'var(--mid)');
const nearMountain = (left, width, height) => mountain(left, width, height, 'var(--mid)', 'var(--near)');

const GROUND =
  '<path d="M-3000 0H3000V400H-3000z" fill="var(--near)"/>' +
  '<path d="M-3000 0H3000V7H-3000z" fill="var(--far)"/>' +
  snowOn(-700, 700, 1) +
  '<path d="M-520 24h190M-250 34h120M-60 22h150M150 38h110M330 24h200" stroke="var(--mid)" stroke-width="5" opacity=".6" stroke-linecap="round"/>';

// The tile of the bridge: five languages on a bridge at night, and plank 6 is missing
export function bridgeAtNight() {
  const plankWidth = 57;
  const left = -164; // where the bridge starts
  const right = left + 6 * plankWidth;

  const moon =
    '<path transform="translate(-92 35) scale(.9)" d="M250-196a34 34 0 1 0 22 58 29 29 0 1 1-22-58z" fill="#fff6cf"/>';
  const places = [
    [-300, -96],
    [-262, -138],
    [-214, -70],
    [-176, -128],
    [-128, -100],
    [-84, -142],
    [-38, -108],
    [8, -136],
    [52, -98],
    [84, -144],
    [214, -84],
    [246, -132],
    [300, -100],
  ];
  const stars = places.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${[1.5, 2.5, 3.4][i % 3]}" fill="#fff"/>`);
  const mountains = [
    farMountain(-470, 230, 120),
    farMountain(-190, 190, 96),
    farMountain(120, 230, 110),
    farMountain(330, 220, 130),
    nearMountain(-30, 130, 52),
    nearMountain(-330, 120, 44),
  ];
  const canyon =
    '<path d="M-3000 4H3000v500H-3000z" fill="var(--deep)"/>' +
    `<path d="M${left - 10} 60q90 10 180 2t190-2v60H${left - 10}z" fill="var(--far)" opacity=".25"/>`;

  // The right cliff is the left one in a mirror
  const cliff =
    `<path d="M-3000 0H${left - 6}q8 1 5 12l-6 26q-7 20 0 44l-9 420H-3000z" fill="var(--near)"/>` +
    `<path d="M-3000 0H${left - 6}q8 1 5 7H-3000z" fill="var(--far)"/>` +
    snowOn(left - 540, left, 1);
  const cliffs = `${cliff}<g transform="translate(${left + right} 0) scale(-1 1)">${cliff}</g>`;

  const posts = [left - 4, left + 3 * plankWidth, right + 4];
  const hanging = (from, to) => `Q${(from + to) / 2} -8 ${to}-40`;
  const rope =
    `<path d="${posts.map((x) => `M${x} 2v-46`).join('')}" stroke="#6b3b14" stroke-width="7" stroke-linecap="round"/>` +
    `<path d="M${posts[0]}-40${hanging(posts[0], posts[1])}${hanging(posts[1], posts[2])}" stroke="#6b3b14" stroke-width="4.50" fill="none"/>`;

  const plank = (number) => {
    const x = left + (number - 1) * plankWidth;
    const wood =
      `<rect x="${x + 2}" width="${plankWidth - 4}" height="13" rx="4" fill="#e8ac66"/>` +
      `<rect x="${x + 2}" y="8" width="${plankWidth - 4}" height="6" rx="3" fill="#9a5c25"/>`;
    const gap = `<rect x="${x + 4}" y="1" width="${plankWidth - 8}" height="11" rx="4" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="7 6"/>`;
    return `${number === 6 ? gap : wood}<text x="${x + plankWidth / 2}" y="43">${number}</text>`;
  };
  const planks = [1, 2, 3, 4, 5, 6].map(plank).join('');

  // Who stands on which plank, with which eyes, and how far from its middle
  const standing = [
    ['cc', 1, 'shut', -2],
    ['ts', 2, 'open', -1],
    ['py', 3, 'open', -5],
    ['rs', 4, 'open', -10],
    ['ra', 5, 'open', 1],
  ];
  const walkers = standing.map(([who, number, eyes, aside]) =>
    place(who === 'ra' ? rattle() : walker(who, eyes), left + (number - 0.5) * plankWidth + aside, 1, 1.2),
  );

  return tile(
    moon,
    stars.join(''),
    mountains.join(''),
    canyon,
    cliffs,
    lights(posts, -106),
    rope,
    `<g font-family="Bagel Fat One,system-ui" font-size="26" text-anchor="middle" fill="#fff">${planks}</g>`,
    walkers.join(''),
  );
}

// The tile of the game: numbers run past at noon. The ones above 9 break the rule and look grumpy.
export function stampedeAtNoon() {
  const sky = [sun(150, -118, 18), cloud(-190, -104, 1.2), cloud(250, -112, 1.4), cloud(-360, -80, 1.4)];
  const mountains = [
    farMountain(-470, 250, 130),
    farMountain(-210, 170, 74),
    farMountain(110, 230, 112),
    farMountain(380, 260, 140),
    nearMountain(-310, 120, 46),
    nearMountain(240, 130, 44),
  ];
  // coat, number, x, y, size, which leg is up
  const running = [
    ['plum', 300, -96, -4, 1.02, -1],
    ['gold', 9, 62, -4, 1.02, 1],
    ['teal', 8, -40, 2, 1.3, 1],
    ['coral', 0, 112, 3, 1.3, -1],
    ['orange', 42, 34, 8, 1.75, 1],
  ];
  const runners = running.map(([coat, number, x, y, size, step]) => {
    const runner = racer(coat, number, step, number > 9);
    return place(number === 42 ? asReindeer(runner) : runner, x, y, size);
  });
  return tile(sky.join(''), mountains.join(''), GROUND + runners.join(''));
}

// The tile of the course: step by step up to the flag, at dusk
export function stepsAtDusk() {
  const mountains = [
    farMountain(-500, 260, 130),
    farMountain(-250, 180, 84),
    farMountain(170, 250, 120),
    farMountain(420, 240, 100),
    nearMountain(-340, 130, 46),
    nearMountain(290, 130, 44),
  ];
  const step = (number) => {
    const x = -96 + number * 50;
    const y = -number * 17;
    return (
      `<path d="M${x} ${y}h60v${number * 17 + 4}h-60z" fill="var(--mid)"/>` +
      `<rect x="${x - 3}" y="${y - 1}" width="56" height="10" rx="3.50" fill="#f0b871"/>` +
      `<rect x="${x - 3}" y="${y + 5}" width="56" height="5" rx="2.50" fill="#9a5c25"/>`
    );
  };
  const steps = [5, 4, 3, 2, 1].map(step).join('');
  const flag =
    '<path d="M184-84v-62" stroke="#4f0d0b" stroke-width="6" stroke-linecap="round"/>' +
    '<path class="flag" d="M181-146h-46l12 13-12 13h46z" fill="#fff3d0"/>';
  return tile(
    `<g transform="translate(-30 0)">${SKY[3]}</g>`,
    mountains.join(''),
    GROUND + steps + flag,
    place(rattle(), 34, -33, 1.45),
  );
}

// The tile of the cheat sheet: a notice board with a piece of code on it
export function noticeBoard() {
  const sky = [sun(-150, -122, 18), cloud(-330, -100, 1.4), cloud(260, -110, 1.4)];
  const mountains = [
    farMountain(-460, 250, 110),
    farMountain(-240, 190, 84),
    farMountain(90, 240, 124),
    farMountain(360, 250, 100),
    nearMountain(-330, 120, 40),
    nearMountain(250, 120, 44),
  ];
  // The words of the code, only as coloured lines: x, y, length, colour
  const codeWords = [
    [-98, -126, 44, '#ff9a5c'],
    [-98, -109, 26, '#ff8db0'],
    [-60, -109, 34, '#fff'],
    [-14, -109, 22, '#7cc8ff'],
    [-84, -92, 40, '#ff8db0'],
    [-32, -92, 30, '#fff'],
    [34, -92, 42, '#fff'],
    [-84, -75, 22, '#ff8db0'],
    [-50, -75, 52, '#fff'],
    [-98, -58, 60, '#fff'],
    [-26, -58, 34, '#7cc8ff'],
  ];
  const line = ([x, y, length, colour]) =>
    `<path d="M${x} ${y}h${length}" stroke="${colour}" stroke-width="7" stroke-linecap="round"/>`;
  const wood =
    '<path d="M-96 2v-60M76 2v-60" stroke="#8a5220" stroke-width="11" stroke-linecap="round"/>' +
    '<rect x="-120" y="-150" width="220" height="118" rx="10" fill="#8a5220"/>' +
    '<rect x="-112" y="-142" width="204" height="102" rx="5" fill="#1d0b29"/>';
  const sameSign = '<path d="M9-97h14M9-92h14M9-87h14" stroke="#ffc633" stroke-width="2.60" stroke-linecap="round"/>';
  const board = `${wood}\n${codeWords.map(line).join('')}${sameSign}${snowOn(-122, 102, -149)}`;
  return tile(
    sky.join(''),
    mountains.join(''),
    GROUND + `<g transform="translate(50 4) scale(.97)">${board}</g>` + place(walker('ts'), -128, 5, 1.5),
  );
}

// The sunrise behind the big letters
export function sunrise() {
  const mountains = [
    farMountain(-1110, 300, 136),
    farMountain(-730, 240, 100),
    farMountain(-470, 200, 148),
    farMountain(-60, 190, 120),
    nearMountain(-880, 150, 58),
    nearMountain(-560, 150, 62),
  ];
  return tidy(
    `<svg class="sun" viewBox="-1000 -300 1000 303" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">${LETTER_SNOW}<g class="rays" transform="translate(-320 0)">${SKY[5]}</g>
${mountains.join('')}<path d="M-3000 0H100V60H-3000z" fill="var(--near)"/><path class="festive" d="M-3000-3H100V60H-3000z" fill="#fff"/></svg>`,
  );
}

// Rattle, next to the big letters and on top of the code
export const host = () => `<svg class="host" viewBox="-36 -62 66 63.6" aria-hidden="true">${rattle()}</svg>`;
export const guide = () => `<svg class="guide" viewBox="-30 -62 60 64" aria-hidden="true">${rattle()}</svg>`;
