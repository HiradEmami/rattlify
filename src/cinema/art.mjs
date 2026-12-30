import { walker, butte, cloud, stars, rays } from '../shared/canyon.mjs';
import { tidy } from '../shared/figures.mjs';

const ink = '#361335',
  cream = '#fff0c7';
const circle = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const rect = (x, y, w, h, r, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const label = (s, x, y, size, fill = ink) =>
  `<text direction="ltr" x="${x}" y="${y}" fill="${fill}" font-weight="800" text-anchor="middle" font-family="Atkinson Hyperlegible Next, Arial, sans-serif" font-size="${size}">${s}</text>`;
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const group = (name, x, y, body, scale = 1) =>
  `<g transform="translate(${x} ${y}) scale(${scale})"><g class="${name}">${body}</g></g>`;
const glint = (x, y, s) =>
  group('spark', x, y, '<path fill="#fff5c3" d="M0-15Q1-1 12 0 1 1 0 15-1 1-12 0-1-1 0-15Z"/>', s);
const shadow = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="14" opacity=".34" fill="#260927"/>`;
const actor = (x, y, s, skin = 'ra', flip = false) =>
  group('actor ' + skin + '-actor', x, y, `<g transform="scale(${flip ? -s : s} ${s})">${walker(skin)}</g>`);
const cactus = (x, y, s, color) =>
  group(
    'plant',
    x,
    y,
    `<path d="M0 0v-129M0-45Q-45-45-45-77v-14M0-70Q38-70 38-92v-16" stroke="${color}" fill="none" stroke-width="25" stroke-linecap="round"/><path d="M-5-7v-122M-50-90v20M34-107v18" stroke="#fff4b1" opacity=".25" stroke-width="6" stroke-linecap="round"/>`,
    s,
  );
const palette = {
  outlaw: ['#ff7665', '#ffbd5b', '#ffe096', '#ef7646', '#bc3840', '#722345', '#732345'],
  firefly: ['#1b164b', '#554093', '#f18491', '#6555a7', '#352969', '#1d2149', '#182044'],
  bridge: ['#4fc3ef', '#ffe9b2', '#ffe1a3', '#e39254', '#bd513b', '#773044', '#642541'],
  ticket: ['#da4672', '#ff9471', '#ffcf81', '#ce555c', '#7b285a', '#411c4e', '#361735'],
};
function valley(id, key) {
  const [top, middle, low, far, mid, near, ground] = palette[id];
  const night = id === 'firefly',
    bridge = id === 'bridge';
  const light = night
    ? `${stars(Array.from({ length: 47 }, (_, j) => [(83 * j + 5) % 960, (j * j * 17 + 10) % 241]))}${circle(370, 102, 61, '#fff5ce')}${circle(390, 85, 55, '#534091')}`
    : `<g opacity=".53">${rays(454, 228)}</g>${circle(454, 228, 116, '#fff9c9')}${circle(454, 228, 137, '#fff4c238')}<g class="haze" opacity=".78">${cloud(45, 90, 2.1)}${cloud(336, 135, 1.3)}${cloud(766, 82, 2.7)}${cloud(-54, 185, 2.4)}${cloud(503, 57, 1.15)}</g>`;
  return `<defs><linearGradient id="sky-${key}" x2="0" y2="1"><stop stop-color="${top}"/><stop offset=".46" stop-color="${middle}"/><stop offset="1" stop-color="${low}"/></linearGradient></defs>
 <rect width="960" height="500" fill="url(#sky-${key})"/>${light}
 <g class="mountains">${butte(-123, 446, 240, 366, far, mid)}${butte(160, 226, 164, 361, far, mid)}${butte(478, 143, 128, 361, far, mid)}${butte(590, 437, 221, 361, far, mid)}
 <path fill="${mid}" d="M-55 243Q98 205 261 301T590 289L824 211 1020 219V516H-55Z"/>
 <path fill="${near}" d="M-60 312Q161 283 328 364T699 330L997 271V510H-60Z"/></g>
 ${cactus(49, 353, 1.2, near)}${cactus(880, 326, 0.82, near)}
 ${
   bridge
     ? ''
     : `<path fill="${ground}" d="M0 337Q315 371 600 340T960 338V500H0Z"/><path fill="${night ? '#34316a' : '#de6650'}" d="M0 380Q560 324 960 375V537H0Z"/>
 <path d="M0 455Q391 371 960 443V505H0Z" fill="${night ? '#554383' : '#ffb25d'}"/>
 <path d="M19 408h56m76 58h87m615-16h79m-605 18h42m304-21h53m-173-76h60" stroke="${night ? '#9275d6' : '#ffda80'}" stroke-linecap="round" stroke-width="9"/>`
 }`;
}
function token(n, x, y, color) {
  return group(
    'token token' + n,
    x,
    y,
    `${shadow(0, 55, 62)}${circle(0, 5, 59, ink)}${circle(0, 0, 55, color)}${circle(0, 0, 44, '#ffffff3d')}<path d="M-41-12Q-33-36-14-40" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>${label(n, 0, 25, 72)}`,
  );
}

function outlaw() {
  const villain = `${circle(0, 0, 86, ink)}${circle(0, -4, 81, '#e84459')}${circle(-9, -16, 67, '#ff754e')}
 <path fill="${ink}" d="M-111-53q6-23 37-1l18-62q6-17 32-8l24 7 28-7q24-9 31 8l16 62q37-23 39 1-8 20-112 19t-113-19"/>
 <path d="M-69-67q71 16 138 0" fill="none" stroke="#bb3953" stroke-width="12"/>
 ${label('42', 0, 24, 80, '#fff4da')}
 <path fill="${ink}" d="M0 37q-15-9-33 3t-31-1q8 39 64 18 58 22 65-19-14 14-32 2T0 37"/>`;
  return `${shadow(219, 402, 141)}${actor(222, 397, 4.82)}
 ${shadow(683, 404, 149)}
 ${rect(639, 205, 64, 200, 7, '#653032')}${rect(648, 205, 33, 195, 5, '#914532')}
 <g transform="rotate(5 672 202)">
 ${rect(505, 43, 342, 314, 17, '#512137')}${rect(513, 48, 326, 295, 12, '#ba6030')}
 ${rect(526, 62, 300, 267, 7, cream)}
 <path d="M526 257l21-9-21-6m300-113-18 6 18 4M580 329l6-14 9 14" fill="#ba6030"/>
 ${[548, 804].map((x) => [80, 310].map((y) => circle(x, y, 7, '#7c4132')).join('')).join('')}
 ${group('outlaw', 677, 215, villain)}
 ${group('verdict', 678, 190, `${circle(0, 0, 95, '#36c593')}<path d="M-50 1l34 34 66-75" stroke="#fff7d9" stroke-width="23" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`)}
 </g>
 ${token('3', 387, 370, '#72d7ff')}${token('7', 539, 370, '#ffca37')}
 ${group('rule', 394, 80, rect(-124, -42, 248, 78, 36, ink) + label('≥ 3   ≥ 7', 0, 15, 46, cream))}
 ${glint(871, 133, 1.3)}${glint(481, 165, 1.8)}${glint(438, 199, 0.8)}${glint(100, 103, 0.85)}`;
}

const bug = `${circle(0, 0, 23, '#fff47b35')}${circle(0, 0, 15, '#feff9766')}${circle(0, 0, 8, '#ffff94')}<path d="M0-5q-7-20-15-12-3 8 15 12 7-20 15-12 3 8-15 12" fill="#fffed5"/>`;
function firefly() {
  return `${shadow(234, 399, 131)}${actor(234, 395, 4.6)}
 ${shadow(661, 418, 174)}
 <path d="M574 112V82h173v30q53 31 53 73v191q0 38-41 38H563q-41 0-41-38V185q0-42 52-73Z" fill="#53d4dc" fill-opacity=".29" stroke="#bafcff" stroke-width="10"/>
 <path d="M590 138q-39 24-39 50v104" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".74"/>
 ${repeat(27, (i) => group('mote', 575 + ((i * 83) % 198), 153 + ((i * 53) % 228), bug, 0.55 + (i % 4) * 0.17))}
 ${group('lid', 660, 81, rect(-117, -24, 234, 43, 17, ink) + rect(-111, -23, 222, 31, 11, '#ffc347') + rect(-97, -18, 190, 8, 4, cream))}
 ${rect(543, 208, 233, 100, 21, ink)}${label('254', 660, 284, 78, '#fff779').replace('<text', '<text class="dial"')}
 ${group('visitor', 0, 0, bug, 1)}
 ${group('limit', 370, 115, rect(-102, -38, 204, 76, 38, ink) + label('u8 ≤ 255', 0, 14, 39, cream))}
 ${glint(861, 94, 1.5)}${glint(93, 143, 1)}${glint(423, 284, 1.3)}`;
}

function bridge() {
  return `<path fill="#439ec4" d="M0 414q460-72 960 0v86H0Z"/>
 <path fill="#5ed5de" d="M0 453q377-70 960-17v82H0Z"/>
 <path class="ripples" d="M233 429h96m21 44h70m50-42h160m60 29h102" stroke="#cdffff" stroke-width="8" stroke-linecap="round"/>
 <path d="M0 290h250l-70 210H0Zm960 0H721l57 210h182Z" fill="#6d2340"/>
 <path d="M0 300h250l-70 210M960 300H720l57 210" fill="none" stroke="#b64235" stroke-width="35"/>
 <path d="M0 294h250m710 0H721" stroke-width="26" stroke="#f39141" stroke-linecap="round"/>
 <path d="M240 281v-93m492 93v-93" stroke="#59233a" stroke-width="24" stroke-linecap="round"/>
 <path d="M240 214q243 47 492 0M236 311q249 13 500 0" stroke="#f5c282" stroke-width="9" fill="none"/>
 ${repeat(5, (i) => group('plank', 250 + i * 94, 276, rect(0, 0, 91, 47, 7, ink) + rect(2, 2, 86, 33, 5, '#b56337') + rect(2, 1, 86, 16, 6, '#ffbf5b') + circle(18, 9, 4, ink) + circle(74, 9, 4, ink)))}
 ${group('counter', 490, 79, rect(-122, -41, 244, 82, 41, ink) + label('i = 0', 0, 19, 57, cream).replace('<text', '<text class="dial"'))}
 <path d="M843 280V69" stroke="${ink}" stroke-width="11"/><path fill="#f62469" d="M838 72h-91l24 34-24 34h91Z"/>
 ${actor(131, 280, 3.54)}${glint(715, 120, 1.2)}${glint(305, 146, 1)}`;
}

function ticket() {
  const wheel = `${circle(0, 0, 56, ink)}${circle(0, 0, 38, '#885490')}${circle(0, 0, 13, ink)}<path d="M-40 0h80M0-40v80" stroke="${ink}" stroke-width="7"/>`;
  return `<g class="train">${group('wheel', 160, 345, wheel)}${group('wheel', 761, 345, wheel)}
 ${rect(50, 72, 860, 265, 30, '#621f42')}${rect(26, 57, 904, 40, 20, ink)}
 ${rect(59, 274, 842, 12, 4, '#ffbb3c')}${repeat(6, (i) => rect(83 + 137 * i, 127, 103, 103, 17, ink) + rect(89 + 137 * i, 133, 91, 88, 14, '#dc7991') + rect(91 + 137 * i, 135, 86, 12, 6, '#eca091'))}
 </g>
 ${rect(0, 388, 960, 142, 1, '#ffbd73')}${rect(0, 427, 960, 75, 1, '#b45347')}
 <path d="M0 414h960M0 454h960" stroke-width="6" stroke="#81384a"/>${shadow(200, 409, 129)}${shadow(770, 409, 129)}
 ${actor(191, 403, 4.3)}${actor(765, 403, 4.5, 'ts', true)}
 ${group('pass', 0, 0, `<path d="M-112-64H112V-20a20 20 0 0 0 0 40V64H-112V20a20 20 0 0 0 0-40Z" stroke="${ink}" stroke-width="9" fill="#ffcb44"/><path d="M57-60V60" stroke="${ink}" stroke-dasharray="9 7" stroke-width="5"/>${label('07', -17, 25, 76)}${glint(79, -6, 1)}`)}
 ${group('look', 540, 132, `<path d="M-64 0Q0-73 64 0 0 73-64 0Z" stroke="${ink}" stroke-width="7" fill="${cream}"/>${circle(-7, 0, 24, ink)}${circle(-13, -7, 7, '#fff')}`)}
 ${glint(70, 98, 1.4)}${glint(872, 115, 1.4)}`;
}

export function picture(id, small = false) {
  const key = (small ? 'poster-' : 'film-') + id;
  const body = { outlaw, firefly, bridge, ticket }[id]();
  return tidy(`<svg class="art ${id}" viewBox="0 0 960 500" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
 ${valley(id, key)}${body}</svg>`).replace(/skin(\d+)/g, key + '-skin$1');
}
