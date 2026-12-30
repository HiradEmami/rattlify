import { walker, butte, cloud, rays, stars } from '../shared/canyon.mjs';
import { sticker } from '../shared/stickers.mjs';

const palettes = [
  ['#63c6fa', '#fff5cc', '#5fa3da', '#316197', '#193660'],
  ['#ffcc43', '#fff3b7', '#e89742', '#ba4f22', '#782039'],
  ['#ff816d', '#ffe0a6', '#f17150', '#bd3645', '#702044'],
  ['#332567', '#997ac8', '#765aab', '#422868', '#241539'],
  ['#ff83ae', '#ffe7ca', '#ee8198', '#b83466', '#6b1a47'],
];
const place = (x, y, k, art) => `<g transform="translate(${x} ${y}) scale(${k})">${art}</g>`;
const sparkle = (x, y, s) => place(x, y, s, '<path d="M0-12Q2-2 12 0 2 2 0 12-2 2-12 0-2-2 0-12" fill="#fff9cd"/>');
function cactus(x, y, k, color) {
  return place(
    x,
    y,
    k,
    `<path fill="none" stroke="${color}" stroke-width="14" stroke-linecap="round" d="M0 0v-91M0-34Q-28-34-28-53v-8M0-51Q26-51 26-67v-13"/>`,
  );
}

// A panoramic plate for each chapter. The book follows the course's five times of day.
const objects = [
  'projects',
  'compiler',
  'fix',
  'break',
  'xray',
  'explorer',
  'playground',
  'mutations',
  'passport',
  'academy',
  'duels',
  'detective',
  'museum',
  'daily',
  'academy',
];
export function plate(part) {
  const [sky, haze, far, mid, near] = palettes[Math.floor((part - 1) / 3) % 5];
  const night = part >= 10 && part <= 12;
  const x = part % 2 ? 174 : 545;
  const stamp = part % 2 ? 410 : 172;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="292" viewBox="0 0 720 292" aria-hidden="true">
 <defs><linearGradient id="sky${part}" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset="1" stop-color="${haze}"/></linearGradient></defs>
 <rect width="720" height="292" fill="url(#sky${part})"/>
 <circle cx="${x}" cy="102" r="67" fill="#fff5c3" opacity=".34"/><circle cx="${x}" cy="102" r="50" fill="#fff7cf"/>
 ${
   night
     ? stars([
         [72, 54],
         [350, 20],
         [591, 13],
         [232, 70],
         [623, 100],
         [333, 86],
         [685, 41],
         [198, 129],
         [472, 41],
       ])
     : cloud(42, 65, 1.3) + cloud(560, 96, 2.1)
 }
 ${butte(-66, 339, 124 + (part % 4) * 22, 254, far, mid)}${butte(440, 318, 161 - (part % 4) * 14, 264, far, mid)}
 <path d="M0 180Q183 228 284 211T720 152V292H0Z" fill="${mid}"/>
 <path d="M0 236H720V292H0Z" fill="${near}"/>
 <path d="M0 235H720M35 263h84m35 11h34m412-10h99" fill="none" stroke="${far}" stroke-linecap="round" stroke-width="7"/>
 ${cactus(part % 2 ? 63 : 655, 234, 0.95, near)}
 <ellipse cx="360" cy="241" rx="203" ry="17" opacity=".31" fill="#271431"/>
 ${place(part % 2 ? 275 : 475, 236, 2.82, walker('ra'))}
 ${place(stamp, 37, 2.05, sticker(objects[part - 1]))}
 ${sparkle(381, 71, 1.1)}${sparkle(625, 49, 0.7)}</svg>`;
}

export function coverScene(sample) {
  const [sky, haze, far, mid, near] = sample ? palettes[0] : palettes[4];
  const boards = Array.from(
    { length: 12 },
    (_, i) =>
      `<rect x="${i * 64 - 22}" y="739" width="62" height="39" rx="8" fill="#bd6535" stroke="#54203c" stroke-width="5"/><rect x="${i * 64 - 22}" y="735" width="62" height="18" rx="7" fill="#ffbc5f" stroke="#54203c" stroke-width="4"/>`,
  ).join('');
  return `<svg class="landscape" width="720" height="960" viewBox="0 0 720 960" aria-hidden="true">
 <defs><linearGradient id="horizon" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset=".7" stop-color="${haze}"/></linearGradient></defs>
 <rect width="720" height="960" fill="url(#horizon)"/>
 ${rays(372, 594)}
 <circle cx="370" cy="584" r="190" fill="#fff3b3" opacity=".45"/><circle cx="370" cy="584" r="151" fill="#fffadf"/>
 ${cloud(-60, 365, 3.2)}${cloud(562, 420, 2.25)}${cloud(635, 329, 1.5)}
 ${butte(-173, 435, 301, 789, far, mid)}${butte(444, 448, 340, 792, far, mid)}
 <path d="M0 525Q85 509 153 614T358 729Q523 695 573 599T720 570V960H0Z" fill="${mid}"/>
 <path d="M0 653Q214 782 355 776T720 637V960H0Z" fill="${near}"/>
 ${cactus(42, 584, 1.15, near)}${cactus(694, 584, 1.33, near)}
 <path d="M54 548V811m611-263v263M54 623Q353 755 665 623" stroke="#53253b" stroke-width="24" fill="none" stroke-linecap="round"/>
 <path d="M54 548V787m611-239v239" stroke="#b86037" stroke-width="13" stroke-linecap="round"/>
 <path d="M39 580h30m-30 11h30m581-11h30m-30 11h30" stroke="#ffb951" stroke-width="8" stroke-linecap="round"/>
 ${boards}
 ${place(114, 734, 2.05, walker('cc'))}${place(204, 737, 2.58, walker('ts'))}
 ${place(519, 735, 2.48, walker('py'))}${place(608, 734, 2.01, walker('rs'))}
 ${place(366, 733, 5.2, walker('ra'))}
 ${sparkle(195, 437, 1.3)}${sparkle(164, 468, 0.65)}${sparkle(564, 515, 1.6)}${sparkle(514, 420, 0.8)}
 <path d="M-5 787Q260 865 725 783v193H-5Z" fill="#301338"/>
 <path d="M69 882h106m370 0h106" stroke="#ee92b6" stroke-width="3" stroke-linecap="round"/>
 ${sparkle(191, 882, 0.6)}${sparkle(529, 882, 0.6)}</svg>`;
}
