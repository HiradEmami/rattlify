// The pictures in the page: the sky behind the road, Ra, the lazy helper and the icons on the round buttons.
import { butte, cloud, walker } from '../shared/figures.mjs';

// Line breaks are only there to make the code readable, and nobody sees more than two digits behind the point.
export const oneLine = (html) => html.replace(/\n\s*/g, '');
const tidy = (svg) => oneLine(svg).replace(/(\d+\.\d{2})\d+/g, '$1');

// The lazy helper runs on the canvas, so it is a picture of its own, with its colours and one pair of eyes.
export function drawLazyHelper() {
  const style = '.zz{--c:#2fa866;--cd:#14713f;--cl:#a5efc4}.e-wide,.e-shut,.m2,.m3{display:none}';
  return tidy(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-50 -75 100 85" width="400" height="340">
    <style>${style}</style>${walker('zz')}
  </svg>`);
}

export const drawRa = () => `<svg viewBox="-42 -68 78 72" aria-hidden="true">${tidy(walker('ra'))}</svg>`;

/* ---------- the sky ---------- */
const STARS = [
  [-520, -170],
  [-430, -120],
  [-350, -178],
  [-270, -140],
  [-190, -186],
  [-110, -150],
  [-40, -182],
  [60, -160],
  [130, -188],
  [230, -130],
  [310, -176],
  [400, -150],
  [500, -182],
  [560, -120],
  [-560, -90],
  [180, -100],
  [-300, -84],
];
const star = ([x, y], i) => `<circle cx="${x}" cy="${y}" r="${1.1 + (i % 3) * 0.6}"/>`;

// Table mountains: left edge, width, height, and the colours of the front and the side
const BUTTES = [
  [-640, 300, 92, 'far', 'mid'],
  [-330, 170, 52, 'far', 'mid'],
  [120, 210, 66, 'far', 'mid'],
  [330, 300, 108, 'far', 'mid'],
  [-190, 110, 34, 'mid', 'near'],
  [60, 90, 26, 'mid', 'near'],
  [-520, 130, 40, 'mid', 'near'],
  [440, 120, 36, 'mid', 'near'],
];
// left edge, height, size
const CLOUDS = [
  [-150, -112, 0.9],
  [-420, -140, 1.3],
  [330, -118, 1.2],
  [62, -78, 0.6],
];
const GROUND = 3; // a little below the horizon

// The stylesheet shows the sun or the stars
export function drawSky() {
  const buttes = BUTTES.map(([x, width, height, front, side]) =>
    butte(x, width, height, GROUND, `var(--${front})`, `var(--${side})`),
  );
  const clouds = CLOUDS.map(([x, y, size]) => cloud(x, y, size));
  return [
    tidy(`<svg viewBox="-600 -200 1200 202" preserveAspectRatio="xMidYMax slice">
      <g class="day">
        <circle cx="150" cy="-128" r="21" fill="#fffbe0"/>
        <circle cx="150" cy="-128" r="31" fill="#fffbe0" opacity=".4"/>
      </g>
      <g class="night" fill="#fff">
        ${STARS.map(star).join('')}
        <path d="M152-146a19 19 0 1 0 13 32 16 16 0 1 1-13-32z" fill="#fff6cf"/>
      </g>`),
    `<g class="clouds">${clouds.join('')}</g>`,
    `${tidy(buttes.join(''))}</svg>`,
  ].join('\n');
}

/* ---------- icons ---------- */
const lineIcon = (width, paths) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

export const drawIcons = () => ({
  home: lineIcon('2.600', '<path d="M3.500 11 12 4l8.500 7M6 9.500V20h12V9.500"/>'),
  globe: lineIcon(
    '2.200',
    '<path d="M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M3.500 9.500h17m-17 5h17M12 3q-8 9 0 18 8-9 0-18"/>',
  ),
  pause:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" stroke="currentColor" stroke-width="4.500" stroke-linecap="round"/></svg>',
  // a loudspeaker, with waves when it is on and a cross when it is off
  sound: lineIcon(
    '2.400',
    oneLine(`<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/>
      <path class="on" d="M15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>
      <path class="off" d="m16 9.500 5 5m0-5-5 5"/>`),
  ),
});
