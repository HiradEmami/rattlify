// An illustrated sea chart. Positions drive both the drawing and its HTML
// controls. All scenery scales together, even with no connection or fonts.
import { walker } from '../shared/canyon.mjs';

export const ports = [
  [159, 176, 314, 138],
  [182, 462, 64, 313],
  [440, 299, 374, 437],
  [725, 165, 561, 101],
  [703, 461, 824, 311],
];
const group = (x, y, art, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${art}</g>`;
const use = (id, x, y, s = 1) => group(x, y, `<use href="#${id}"/>`, s);
const oval = (x, y, rx, ry, c) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`;
const stone = (x, y, s) => use('stone', x, y, s);
const pine = (x, y, s) => use('pine', x, y, s);
const palm = (x, y, s) => use('palm', x, y, s);
const glint = (x, y, s) => use('sunspot', x, y, s);
const land =
  'M-121-3Q-117-25-89-25Q-61-48-28-39Q-11-50 13-43Q48-47 67-30Q98-30 106-11Q135 5 107 17Q92 37 47 35Q25 47-3 40Q-46 46-54 34Q-103 35-107 22Q-136 13-121-3Z';
const definitions = `<defs>
<linearGradient id="tide" x1="0" x2=".28" y2="1"><stop stop-color="#7ae7ed"/><stop offset=".5" stop-color="#42cbdc"/><stop offset="1" stop-color="#279bce"/></linearGradient>
<linearGradient id="waterfall" x2="0" y2="1"><stop stop-color="#bffcff"/><stop offset=".52" stop-color="#14ccf1"/><stop offset="1" stop-color="#1984dc"/></linearGradient>
<path id="land" d="${land}"/>
<g id="sunspot" fill="#ffffdd"><path d="M0-12Q2-1 10 0Q1 2 0 12Q-2 2-10 0Q-1-2 0-12"/></g>
<g id="stone"><ellipse cy="1" rx="14" ry="5" fill="#2575a0" opacity=".38"/><path d="M-12 0l6-11 9-2 8 11Q9 5-12 0" fill="#71628c"/><path d="M-12 0l6-11 9-2-4 9Z" fill="#b9a2c6"/></g>
<g id="pine">
 <path d="M0-6V0" stroke="#632e52" stroke-width="8"/>
 <path d="M0-83l-17 33 7-2-13 25 10-2-16 20Q-5 2 28-9L14-29l8 3-13-26 8 3Z" fill="#126567"/>
 <path d="M0-83l-17 33 7-2-13 25 10-2-16 20Q-21-6-8-6L-1-28l-8 1 11-27-6 2Z" fill="#44c36b"/>
 <path d="M0-83l-17 33 7-2 6-12-2 7 11-4Z" fill="#acf25f"/>
</g>
<g id="palm"><path d="M0 0Q-1-37 16-62" stroke="#9e4251" stroke-width="8" fill="none"/><path d="M2-6Q3-29 12-45" stroke="#ffba52" stroke-width="3" fill="none"/>
<path d="M15-54Q3-85-20-62Q-2-63 7-55Q-22-57-25-33Q-7-46 10-47Q-2-39 2-22Q7-36 17-44Q35-36 40-20Q49-42 26-51Q45-57 54-45Q46-72 23-58Q29-78 46-76Q26-88 15-54" fill="#10745c"/>
<path d="M14-55Q-3-80-21-61Q0-68 14-50Q-14-62-25-33Q-7-56 17-50Q42-61 54-45Q49-65 21-55Q26-74 46-76Q21-83 14-55" fill="#82e539"/>
<circle cx="11" cy="-49" r="5" fill="#ffb629"/><circle cx="20" cy="-47" r="5" fill="#db7532"/></g>
<g id="pennant"><path d="M0 6V-40" stroke="#552c4e" stroke-width="5"/><path d="M2-39q17-7 32 1l-9 7 7 8Q16-30 2-20Z" fill="#ff3861"/><circle cy="-42" r="4" fill="#ffe371"/></g>
<g id="cactus"><path d="M0 0V-59M0-23Q-18-22-18-36V-42M2-18Q19-18 19-28V-35" stroke="#27704c" stroke-width="13" fill="none"/><path d="M-3-4V-59M-6-23Q-21-22-21-36V-42M6-18Q15-18 15-28V-35" stroke="#93d739" stroke-width="6" fill="none"/><path d="M0-60l-10-7 6-3 4-6 4 7 7 2Z" fill="#ff417f"/></g>
<g id="cloud"><path d="M-58 0q-10-21 13-24 13-42 47-22 26-20 40 14 29-3 22 23Q55 3-58 0" fill="#fffdf3"/><path d="M-54-9Q-14 3 65-19Q68-3 52-1Q-62 7-54-9" fill="#c8f2ff"/></g>
</defs>`;

function island(top, shade, scene) {
  return `<use href="#land" transform="translate(0 19) scale(1.16 1.28)" fill="#a9ffff" opacity=".35"/>
 <use href="#land" transform="translate(0 16) scale(1.05 1.06)" fill="#13789f" stroke="#d3fff2" stroke-width="4"/>
 <use href="#land" y="12" fill="#873f62"/><use href="#land" y="6" fill="#e98151"/><use href="#land" fill="#ffdc84"/>
 <use href="#land" transform="translate(0 -8) scale(.93 .91)" fill="${shade}"/>
 <use href="#land" transform="translate(0 -15) scale(.93 .88)" fill="${top}"/>
 <path d="M-70 20l5 2m4 0 3 1M71 21l8-1" fill="none" stroke="#fff0b7" stroke-width="3"/>${scene}`;
}
const camp = island(
  '#b3e348',
  '#58b945',
  `
${pine(-74, -22, 1.05)}${pine(36, -31, 1.27)}${pine(67, -18, 1.05)}
${oval(-9, -5, 74, 16, '#7dbb37')}
<path d="M-22 0Q10 1 5 9T39 25L59 19Q18 19 24 6Q31-3-14-10Z" fill="#ffdd86"/>
<path d="M-68-5l41-78 54 4L65-9 19-2Z" fill="#df5341" stroke="#94324c" stroke-width="4"/>
<path d="M-68-5l41-78L19-2Z" fill="#ffdc55"/><path d="M-48-4l22-58L-2-3Z" fill="#80304b"/>
<path d="M-17-80l42 3 26 48L19-28Z" fill="#ff8f28"/>
<path d="M-34-93l12 18m0-18-12 19M23-86l9 15" stroke="#6b3451" stroke-width="5"/>
${use('pennant', -27, -92, 0.81)}${pine(-93, 3, 0.6)}${pine(85, 1, 0.59)}
${stone(55, 7, 0.6)}${stone(68, 4, 0.45)}${stone(-54, 12, 0.43)}
<g transform="translate(-12 19)"><path d="M-11 2L8-4M-8-5L9 3" stroke="#983d4d" stroke-width="7"/><path d="M0 0Q-18-4-10-20l4 4 7-14Q22-6 0 0" fill="#ff4646"/><path d="M1 0Q-6-3 0-16Q10-4 1 0" fill="#ffea43"/></g>`,
);

const canyon = island(
  '#ffb655',
  '#ec7344',
  `
<path d="M-105-24l20-13 6-39 33 4 4 35 36 22Z" fill="#bc4046"/>
<path d="M-90-48l11-28 33 4 2 12-30-2-3 17Z" fill="#ff7541"/>
<path d="M-67-12l10-17 4-46 20-40 54-5L47-90 53-40 73-16 22-9 11-58Q-9-83-24-54L-30-8Z" fill="#ab374d"/>
<path d="M-65-13l9-15 3-48 21-39 53-5 12 26-2 25 21 55-22 2-8-46Q-4-95-29-61L-39-9Z" fill="#ef5d31"/>
<path d="M-48-83l16-32 53-5 6 12-50 4-13 23Zm-7 37 17-4-4 9-13 4Zm81-21 6 1 4 12-6 2Z" fill="#ff973e"/>
<path d="M-32-115l53-5 18 10-54 6-17-2Z" fill="#ffdc71"/>
<path d="M-35-56L-42-9m4-81 4-10M43-58l5 15" stroke="#ffb457" stroke-width="5"/>
${use('cactus', -79, 3, 0.82)}${use('cactus', 80, 3, 1.17)}${use('cactus', 59, 9, 0.53)}
${stone(-48, 11, 0.59)}${stone(21, 12, 0.46)}${stone(37, 13, 0.64)}
<path d="M-8-18Q-25-12 0 4T-19 26" stroke="#ffe494" fill="none" stroke-width="12"/>`,
);

const lagoon = island(
  '#84e554',
  '#12a471',
  `
<path d="M-78-7l10-76L-30-115 20-100 61-90 70-12Z" fill="#455997"/>
<path d="M-72-9l7-59 13-15-9 63 17-9 8-65 13-7 25 9 23 55-7-48 23 11 9 49 17 10Z" fill="#8988cf"/>
<path d="M-64-23l10-38 14-17-4 44M27-76l11 32" stroke="#bca0dd" stroke-width="5" fill="none"/>
<path d="M-78-70Q-81-100-61-105Q-46-129-28-116Q1-133 19-114Q68-116 70-78Q47-60 40-82Q21-61 2-84Q-23-73-40-84Q-56-63-78-70Z" fill="#109166"/>
<path d="M-77-80Q-79-102-61-108Q-50-131-28-121Q1-139 19-119Q62-119 69-87Q47-72 38-96Q28-75 0-93Q-21-83-38-94Q-57-75-77-80Z" fill="#8fe541"/>
${oval(1, -2, 67, 22, '#fff8a0')}${oval(1, -4, 63, 20, '#20cee0')}
<path d="M-20-100Q-4-110 21-101Q16-46 37-6Q-8 9-33-4Q-14-44-20-100" fill="url(#waterfall)"/>
<path d="M-12-93q2 46-7 66M0-91l1 40m11-12 4 34" stroke="#dcfff6" stroke-width="6" fill="none"/>
${[
  [-35, -7],
  [-13, -11],
  [13, -7],
  [32, -9],
  [43, -3],
]
  .map(([x, y]) => oval(x, y, 13, 9, '#efffff'))
  .join('')}
${palm(-89, 1, 0.92)}${palm(69, 5, 1.25)}${palm(44, 13, 0.7)}${stone(-57, 10, 0.5)}${stone(-39, 12, 0.68)}
<path d="M-17 11l13-1m13 2 11-2M-52-28l-3 6M28-31l4 6" stroke="white" stroke-width="4"/>`,
);
const crag = (x, y, s, cap = false) =>
  group(
    x,
    y,
    `<path d="M-65 0l44-108L0-127 46-37 62 0Z" fill="#6040a6"/><path d="M-65 0l44-108 21-19-24 88-6-10Z" fill="#af85ea"/><path d="M0-127l24 72-13-11-8 39-11-45-18 25Z" fill="#8858c4"/>
<path d="M-43-54l22-54L0-127 28-72 7-84 3-66-12-79-11-95Z" fill="${cap ? '#fff9e7' : '#ffc1ec'}"/>`,
    s,
  );
const gem = (x, y, s, rot) =>
  group(
    x,
    y,
    `<g transform="rotate(${rot})"><path d="M0 0l-13-9 2-33 10-13 12 14 2 31Z" fill="#cf247c"/><path d="M0 0l-13-9 2-33 10-13Z" fill="#ff75e5"/><path d="M-11-42l10-13 12 14-13 7Z" fill="#ffd7fb"/></g>`,
    s,
  );
const ridge = island(
  '#ce88ed',
  '#9653ce',
  `
${crag(-54, -23, 0.84)}${crag(-8, -19, 1.05)}
${oval(28, -6, 57, 14, '#9055b9')}
<g transform="translate(30 -10)">
 <path d="M-40 0v-47h80V0Q1 13-40 0" fill="#4a3e86"/><path d="M-39-5v-36H15V4Q-4 9-39-5" fill="#fff1df"/>
 <path d="M-26 0v-18a11 11 0 0 1 22 0V3" fill="#3c295d"/>
 <path d="M-44-44a44 44 0 0 1 88 0Z" fill="#342b79"/><path d="M-44-44q4-54 57-42Q-3-66 7-44Z" fill="#5795ff"/>
 <path d="M-46-44H46M28-28v9" stroke="#ffce41" stroke-width="8"/>
 <g transform="translate(6 -68) rotate(-30)"><rect width="61" height="23" y="-10" rx="8" fill="#362451"/><path d="M29-9v21m25-23v24" stroke="#ffa629" stroke-width="9"/><ellipse cx="62" cy="1" rx="7" ry="15" fill="#97ffff" stroke="#5b3e8b" stroke-width="5"/></g>
</g>
${gem(-65, 8, 0.75, -25)}${gem(-56, 7, 1.13, 7)}${gem(-43, 11, 0.62, 20)}
${gem(82, 5, 0.88, 15)}${gem(89, 9, 0.53, 33)}${glint(-38, -51, 0.77)}${glint(91, -55, 0.61)}`,
);

const spire = (x, y, s) =>
  group(
    x,
    y,
    `
<path d="M-19 0v-65h38V0Z" fill="#ec9570"/><path d="M-19 0v-65H7V0Z" fill="#fff4cc"/>
<path d="M-25-57L-2-109 24-57Z" fill="#de2958"/><path d="M-25-57l23-52 3 52Z" fill="#ff753b"/>
<path d="M-24-58H23" stroke="#ffce42" stroke-width="7"/><path d="M-5-39v12" stroke="#753760" stroke-width="9"/>${use('pennant', -1, -108, 0.6)}`,
    s,
  );
const keep = island(
  '#eee6ff',
  '#96a1ef',
  `
${crag(-71, -20, 0.68, true)}${crag(66, -27, 0.81, true)}
${spire(-3, -34, 1.13)}
<path d="M-69 0v-52l19-6 10 5 17-2v-11h11v10H4v-10h11v10l43-4V0Z" fill="#ffa546"/>
${spire(-51, -3, 0.82)}${spire(49, -4, 0.82)}
<path d="M-29 1v-42h12v8h10v-8H6v8h11v-8h12V1Z" fill="#fff6c1"/>
<path d="M-15 2v-14a15 15 0 0 1 30 0V2" fill="#6a3158"/><path d="M-15 2h30l24 21h-74Z" fill="#feac41"/>
<path d="M-19 7h39m-47 8h55" stroke="#ffe483" stroke-width="5"/>
${pine(79, 8, 0.7)}${pine(-86, 5, 0.63)}${pine(-71, 12, 0.44)}
${glint(29, -106, 1.04)}${glint(-91, -66, 0.64)}`,
);

const whale = `<g transform="translate(460 545) rotate(7)">
 <path d="M-61 7q-20-4-25-27 21-2 29 9 2-19 22-26 1 28-15 37 8 4 21-7C-6-61 64-43 60 4q-3 20-67 17-35-1-54-14" fill="#3758ae"/>
 <path d="M-58 6q23 3 34-17C8-57 65-32 58 4Q8 25-58 6" fill="#7382e9"/>
 <path d="M5 8q28 4 54-7Q56 28-9 20" fill="#f3f4ff"/>
 <path d="M-16 1l-20 19Q-20 25-6 10" fill="#464dbc"/>
 <circle cx="29" cy="-7" r="5" fill="#1e2453"/><circle cx="42" cy="-1" r="4" fill="#ff97bf"/>
 <path d="M3-38q-6-29-24-26M7-38q-4-39 19-38M13-43q7-15 18-11m-34-22-4-8M-70 10q8 6 22 5M24 24q21-2 28-6" fill="none" stroke="#d7ffff" stroke-width="5"/>
</g>`;
const compass = `<g transform="translate(426 79) rotate(18)" stroke="#235974" stroke-width="3">
<circle r="39" fill="#fff4c4"/><circle r="31" fill="#fff" stroke-dasharray="2 6"/>
<path fill="#ffc346" d="M0-54l11 42L51 0 11 12 0 54-11 12-51 0l40-12Z"/>
<path d="M0-54l11 42L0 0l-11-12Z" fill="#ff4974"/><path d="M0 0l11 12L0 54l-11-42Z" fill="#633458"/><circle r="7" fill="#fff6cb"/></g>`;

export const sailor = () => `<svg class="captain" aria-hidden="true" viewBox="-58 -92 116 122">
<g class="float" stroke-linejoin="round" stroke-linecap="round">
 <path d="M-13 3V-84" stroke="#672c51" stroke-width="5"/><path d="M-16-80Q-47-58-49-20L-17-24Z" fill="#fff6ce" stroke="#63234b" stroke-width="3"/>
 <path d="M-16-79q15-9 31-4L6-74l11 6q-18-5-33 1Z" fill="#fc275e"/>
 <g transform="translate(10 1) scale(1.02)">${walker('ra')}</g>
 <path d="M-47-9Q13 1 48-15L32 10Q-4 22-34 11Z" fill="#ff8638" stroke="#622452" stroke-width="4"/>
 <path d="M-42-5Q-4 3 43-9" fill="none" stroke="#ffda54" stroke-width="6"/>
 <path d="M-51 17q11 6 23 0 12 6 24 0 12 6 23 0 11 6 24 0" stroke="#f1ffff" stroke-width="5" fill="none"/>
</g></svg>`;
const artwork = [camp, canyon, lagoon, ridge, keep];
const track = [
  'M154 173C-14 239 274 283 159 443',
  'M185 454Q313 505 284 386Q267 307 440 291',
  'M441 299C624 370 574 171 728 166',
  'M727 165C875 233 610 283 724 456',
];
export function chart() {
  const swells = Array.from({ length: 94 }, (_, i) => {
    const x = (i * 379 + 15) % 908,
      y = (i * 161 + 23) % 622;
    return group(
      x,
      y,
      i % 6 === 0
        ? glint(0, 0, 0.8)
        : `<path d="${i % 4 ? 'M-10 0h19' : 'M-18 0q8 6 16 0q8 6 17 0'}" stroke="#d0ffff" stroke-width="4" opacity="${i % 3 === 0 ? 0.8 : 0.45}"/>`,
      0.5 + (i % 7) / 9,
    );
  }).join('');
  return `<svg class="sea" viewBox="0 0 900 620" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">${definitions}
<rect width="900" height="620" fill="url(#tide)"/>
<path d="M0 320Q232 141 358 276T900 304V620H0" fill="#137fc6" opacity=".11"/>
<path d="M0 460q120-42 324 0t311-12q143-56 265 0v172H0Z" fill="#3253bd" opacity=".12"/>
${swells}${compass}${whale}
${use('cloud', 17, 39, 1.1)}${use('cloud', 842, 591, 1.36)}${use('cloud', 24, 574, 1.15)}${use('cloud', 879, 59, 0.94)}
${stone(294, 248, 0.79)}${stone(308, 253, 0.47)}${stone(46, 437, 0.57)}${stone(562, 420, 0.82)}${stone(550, 426, 0.51)}${stone(84, 90, 0.5)}${stone(814, 252, 0.6)}
${track.map((d, i) => `<path d="${d}" stroke="#0c6687" stroke-width="10" opacity=".35" fill="none"/><path class="leg" data-leg="${i}" d="${d}" stroke="white" fill="none" stroke-width="6" stroke-dasharray="6 14"/>`).join('')}
${ports.map(([x, y], i) => group(x, y, `<g class="landform" data-land="${i}">${artwork[i]}<g data-flag="${i}">${use('pennant', -94, -25, 1.3)}</g></g>`)).join('')}
${glint(261, 64, 1)}${glint(511, 158, 0.86)}${glint(669, 342, 0.81)}${glint(317, 537, 1)}
</svg>`;
}
