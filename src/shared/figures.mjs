// The figures that the course doesn't need: the lazy helper with its sleep mask and its hammock, the runners of
// Stampede!, the sun. All of it is SVG as text. The ground is at y = 0 everywhere.
import { HAT, butte, cloud, SKY, startAgain, walker } from './canyon.mjs';

export { butte, cloud, SKY, startAgain, walker };

// The lazy helper is a walker in green, walker('zz'), with a sleep mask instead of a hat
HAT.zz =
  '<g class="mask">' +
  // the strap, only there while it sleeps
  '<path class="s1" d="M-14-42.400 12-41.200" stroke="#3b1a5c" stroke-width="3"/>' +
  '<path d="M-9-48.500q6.500-2.500 11 1 2 1.600 4 .4 4.500-3 10-.4 3 2.500 1.600 6.500-2 5-7 4.200-3.400-.8-4.600-3.200-1-1.600-2.400.2-2.600 4-7.600 3.600-5.600-.8-6.800-5.600-.6-5 1.800-6.700z" fill="#7a3fb0"/>' +
  '<path d="M-7-43q3.500 2.600 7 .4M9-42.300q3 2 5.600 0" stroke="#e9d3ff" stroke-width="1.600"/>' +
  '</g>';

// Its colours and its eyes, for the stylesheet of every page where it appears
export const LAZY =
  '.zz{--c:#2fa866;--cd:#14713f;--cl:#a5efc4}.zz .e-shut,.zz:not([data-eye=shut]) .s1{display:none!important}';

// A post of the hammock: the wood, its dark side, and the rope around it
const post = (x) =>
  `<path d="M${x} 2v-124" stroke="#8a5220" stroke-width="11" stroke-linecap="round"/>` +
  `<path d="M${x + 3} 0v-120" stroke="#6b3b14" stroke-width="4" stroke-linecap="round"/>` +
  `<path d="M${x - 7}-98h14" stroke="#ffe9b0" stroke-width="6" stroke-linecap="round"/>`;

// A hammock between two posts, at -118 and 118, with somebody in it. The front of the cloth covers the legs.
export const hammock = (who) => `${post(-118)}${post(118)}
<g class="sway"><path d="M-114-98-84-80M-114-98-80-66M114-98 84-80M114-98 80-66" stroke="#ffe9b0" stroke-width="2.500"/>
<path d="M-86-82Q0-16 86-82Q60-26 0-24T-86-82z" fill="#b0336b"/>
<g class="lying"><g transform="translate(34 -24) rotate(-63) scale(1.72)">${who}</g></g>
<path d="M-86-82Q-58-30 0-28T86-82Q78-8 0-6T-86-82z" fill="#ff7fa5"/><clipPath id="cloth"><path d="M-86-82Q-58-30 0-28T86-82Q78-8 0-6T-86-82z"/></clipPath><path clip-path="url(#cloth)" d="M-72-66Q-50-14-28-2M-42-42Q-26-10-6 2M42-42Q26-10 8 2M72-66Q50-14 30-2" stroke="#ffe3ec" stroke-width="7" opacity=".85" fill="none"/></g>`;

// The sun and the light around it
export const sun = (x, y, r) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#fffbe0"/><circle cx="${x}" cy="${y}" r="${r * 1.42}" fill="#fffbe0" opacity=".38"/>`;

// The runners of Stampede!, in the same shape as on the game's canvas
const COATS = {
  orange: { main: '#ff8a1f', dark: '#c25a04', light: '#ffd0a1' },
  gold: { main: '#ffc21f', dark: '#c78700', light: '#fff0b3' },
  plum: { main: '#8f55dc', dark: '#5b2a9c', light: '#d9bfff' },
  teal: { main: '#12a594', dark: '#086258', light: '#93ecdf' },
  coral: { main: '#ff5f57', dark: '#b52a2a', light: '#ffc1b8' },
};
// What each of them wears on its head
const RUNNER_HATS = {
  // a headband
  orange:
    '<rect x="-21.5" y="-48" width="43" height="5" rx="2.5" fill="#fff"/>' +
    '<path d="M-21-45.400h42" stroke="#2c5fa8" stroke-width="1.800"/>',
  // a cap
  gold:
    '<path d="M-17-47a17 10 0 0 1 34 0z" fill="#2b1038"/>' +
    '<rect x="-19" y="-48.5" width="38" height="4" rx="2" fill="#2b1038"/>',
  // three hairs
  plum: '<path d="M-3-53Q-8-60-13-59M0-54v-8M3-53Q8-60 13-59" stroke="#5b2a9c" stroke-width="3.500"/>',
  // a helmet
  teal:
    '<path d="M-20-45a20 13 0 0 1 40 0z" fill="#ffd21f"/>' +
    '<rect x="-23" y="-47" width="46" height="4.500" rx="2.200" fill="#e0a800"/>' +
    '<rect x="-3.500" y="-59" width="7" height="13" rx="3" fill="#fff0a3"/>',
  // curls
  coral:
    '<g fill="#ffe3ec"><circle cx="-12" cy="-51" r="5"/><circle cy="-54" r="5"/><circle cx="12" cy="-51" r="5"/></g>',
};
const RUNNER_BODY = 'M-21-33a21 21 0 0 1 42 0v11a13 13 0 0 1-13 13h-16a13 13 0 0 1-13-13z';
const CROSS_FACE = '<path d="M-14-45-3-41M14-45 3-41M-4-28h8" stroke="#1b0a24" stroke-width="2.600"/>';
const HAPPY_FACE = '<path d="M-4.500-29.400q4.500 4 9 0" stroke="#1b0a24" stroke-width="2.600"/>';

// racer('teal', 8, 1) is a runner with the number 8 on its shirt. step: 1 or -1, the leg that is up. cross: a grumpy one
export const racer = (coat, number, step = 1, cross = false) => {
  const { main, dark, light } = COATS[coat];
  const leg = (side, colour) => {
    const lift = side === step ? 8 : 0;
    return (
      `<path d="M${side * 8}-13L${side * 8.5} ${-3 - lift}" stroke="${colour}" stroke-width="7.500"/>` +
      `<ellipse cx="${side * 9}" cy="${-2.5 - lift}" rx="7" ry="4" fill="${colour}"/>`
    );
  };
  const arms =
    `<path d="M-20-25Q-28-20-25 ${-12 - step * 5}" stroke="${light}" stroke-width="6"/>` +
    `<path d="M20-25Q28-20 25 ${-12 + step * 5}" stroke="${dark}" stroke-width="6"/>`;
  const body =
    `<path d="${RUNNER_BODY}" fill="${main}"/>` +
    `<path d="M3-53.800a21 21 0 0 1 18 20.800v11a13 13 0 0 1-13 13H-12Q10-14 11-34 11-46 3-53.800z" fill="${dark}" opacity=".55"/>` +
    `<path d="M-16-33a16 16 0 0 1 8-13.500" stroke="${light}" stroke-width="3.600"/>`;
  const eyes =
    '<g fill="#fff"><circle cx="-7.600" cy="-37" r="6.400"/><circle cx="7.600" cy="-37" r="6.400"/></g>' +
    '<g fill="#1b0a24"><circle cx="-7.600" cy="-35.800" r="3.200"/><circle cx="7.600" cy="-35.800" r="3.200"/></g>';
  const shirt =
    '<rect x="-18" y="-26" width="36" height="23" rx="5" fill="#fff" stroke="#2b1038" stroke-width="1.800"/>' +
    `<text y="-8" font-family="Atkinson Hyperlegible Next,system-ui,sans-serif" font-weight="800" font-size="19" text-anchor="middle" fill="#2b1038">${number}</text>`;
  return (
    `<g class="bod" fill="none" stroke-linecap="round">${leg(-1, dark)}${leg(1, main)}` +
    `<g transform="rotate(${step * 3})">${arms}${body}${RUNNER_HATS[coat]}\n  ` +
    `${eyes}${cross ? CROSS_FACE : HAPPY_FACE}${shirt}</g></g>`
  );
};

// Makes a drawing shorter before it goes into a page: two decimals are enough, and no line breaks with indents
export const tidy = (svg) => svg.replace(/(\d+\.\d{2})\d+/g, '$1').replace(/\n\s+/g, '');
