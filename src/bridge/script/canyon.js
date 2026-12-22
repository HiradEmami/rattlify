// The canyon with its bridge: the same shapes five times, at five hours of the day. The colours come from the CSS.
// The bridge lies at y = 0 from x = 62 to x = 242. Down is positive, as always in SVG.

// A table mountain, standing on the line bottom. shade is the colour of its dark side.
function butte(x, width, height, bottom, colour, shade) {
  const across = (part) => x + width * part;
  const up = (part) => bottom - height * part;
  const rightSide = `L${across(0.77)} ${up(0.52)}C${across(0.8)} ${up(0.42)} ${across(0.9)} ${up(0.3)} ${across(1)} ${bottom}`;
  const whole =
    `M${x} ${bottom}C${across(0.1)} ${up(0.3)} ${across(0.2)} ${up(0.42)} ${across(0.23)} ${up(0.52)}` +
    `L${across(0.26)} ${up(1)}Q${across(0.5)} ${up(1) - 4} ${across(0.74)} ${up(1)}${rightSide}z`;
  const darkSide =
    `M${across(0.56)} ${up(1) - 2}Q${across(0.65)} ${up(1) - 1.5} ${across(0.74)} ${up(1)}${rightSide}` +
    `H${across(0.5)}C${across(0.62)} ${up(0.4)} ${across(0.52)} ${up(0.6)} ${across(0.56)} ${up(1) - 2}z`;
  return `<path d="${whole}" fill="${colour}"/><path d="${darkSide}" fill="${shade}" opacity=".45"/>`;
}

const cloud = (x, y, scale) =>
  `<path class="cloud" transform="translate(${x} ${y}) scale(${scale})" d="M0 0a9 9 0 0 1 4-17 15 15 0 0 1 28-5 12 12 0 0 1 20 7 8 8 0 0 1 2 15z" fill="#fff"/>`;

// Stars for C's night, as [x, y]. Phones hide those that would shine through the title.
const NIGHT_STARS = [
  [30, -150],
  [70, -190],
  [112, -130],
  [150, -204],
  [176, -150],
  [296, -226],
  [22, -222],
  [96, -236],
  [204, -236],
  [290, -120],
  [140, -96],
  [60, -104],
  [-40, -80],
  [-110, -50],
  [-180, -78],
  [-240, -40],
  [-300, -84],
  [226, -100],
];
const nightStar = ([x, y], i) => {
  const behindTitle = y < -118 && x > -60 && x < 212;
  return `<circle${behindTitle ? ' class="hm"' : ''} cx="${x}" cy="${y}" r="${1.4 + (i % 3) * 0.9}" fill="#fff"/>`;
};

// One of nine beams of the rising sun over Rattle's bridge
const sunbeam = (i) => {
  const end = (degrees) => {
    const angle = (degrees * Math.PI) / 180;
    return `${175 + 700 * Math.cos(angle)} ${700 * Math.sin(angle)}`;
  };
  return `<path d="M175 0 ${end(-174 + i * 21)} ${end(-165 + i * 21)}z" fill="#fff4df" opacity=".38"/>`;
};

// What hangs high in the sky has the class hi. Small screens move it by --dx, out of the way of the title.
const SKIES = {
  // noon
  ts: `<g class="hi" style="--dx:-150px">
      <circle cx="262" cy="-168" r="30" fill="#fffbe0"/>
      <circle cx="262" cy="-168" r="43" fill="#fffbe0" opacity=".35"/>
      ${cloud(20, -176, 1.5)}
    </g>
    ${cloud(-170, -60, 1.2)}`,
  // the golden afternoon, with birds
  py: `<circle cx="212" cy="-128" r="46" fill="#fffbe6"/>
    <circle cx="212" cy="-128" r="64" fill="#fffbe6" opacity=".4"/>
    <path class="hi" style="--dx:36px" d="M60-168q8-9 14 0 6-9 14 0M92-150q6-7 11 0 5-7 11 0M36-142q5-6 9 0 4-6 9 0" stroke="#8a4a08" stroke-width="3" fill="none"/>`,
  // sunset
  rs: `<circle cx="150" cy="-46" r="78" fill="#ffe27a"/>
    <circle cx="150" cy="-46" r="104" fill="#ffb84d" opacity=".4"/>
    <path d="M-40-150h120M120-176h170M170-128h120M-200-70h150" stroke="#ffb36b" stroke-width="7" stroke-linecap="round" opacity=".75"/>`,
  // night
  c: `<path class="hi" style="--dx:-130px" d="M250-196a34 34 0 1 0 22 58 29 29 0 1 1-22-58z" fill="#fff6cf"/>
    ${NIGHT_STARS.map(nightStar).join('')}`,
  // dawn
  ra: `${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(sunbeam).join('')}
    <circle cx="175" cy="-8" r="58" fill="#fff8d9"/>`,
};

// ---------- what is different on each bridge ----------

// The lines in the rock
const strata = (path) =>
  `<path d="${path}" stroke="var(--mid)" stroke-width="5" fill="none" opacity="0.6" stroke-linecap="round"/>`;

// The cliff on the right. C has a house there, on a rock of its own, and the sleepwalker ends up in it.
const CLIFF = `<path d="M289-2H900V800H300l-9-600 7-70-12-60z" fill="var(--near)"/>
  <path d="M289-2H900v7H287z" fill="var(--far)"/>
  ${strata('M306 36H900M312 76H900M306 128H900')}`;
const HOUSE = `<path d="M216 0h84l4 40-6 60 8 600h-92l6-600-6-50z" fill="var(--near)"/>
  ${strata('M234 40h40M236 84h44')}
  <path d="M214 0h88v6h-88z" fill="var(--far)"/>
  <g transform="translate(258 0) scale(1.2) translate(-258 0)">
    <rect x="228" y="-60" width="60" height="60" fill="#6a5fd0"/>
    <path d="M268-60h20V0h-20z" fill="#4a41a6"/>
    <path d="m220-58 38-30 38 30z" fill="#ff7fa5"/>
    <path d="m258-88 38 30h-22z" fill="#c9527a"/>
    <path d="M234 0v-46a13 13 0 0 1 26 0V0z" fill="#120f3a"/>
    <rect class="win" x="267" y="-57" width="14" height="16" rx="2" fill="#241f63"/>
    <path d="M274-57v16m-7-8h14" stroke="#120f3a" stroke-width="2"/>
  </g>`;

// Python's net. Its threads are drawn in scenes.js, because they give way when somebody falls in.
const NET = `<path class="net n1" stroke="#fff" stroke-width="4" fill="none"/>
  <path class="net n2" stroke="#fff" stroke-width="2" fill="none" opacity=".85"/>
  <path d="M60 62v-12M290 62v-12" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`;

// Rust's barrier, which drops in front of the missing plank, with a warning light on top
const BARRIER = `<path d="M207 0v-126M231 0v-126" stroke="#33100c" stroke-width="5"/>
  <path d="M200-126h38v-7h-38z" fill="#33100c"/>
  <g class="beam" opacity="0"><path d="m219-140-80-24v48zM219-140l80-24v48z" fill="#fff2b0" opacity=".75"/></g>
  <path d="M209-133a10 11 0 0 1 20 0z" fill="#fff"/>
  <g class="shut">
    <rect x="206" y="-78" width="26" height="78" rx="3" fill="#fff"/>
    <path d="M206-60 232-76v15L206-45zM206-30l26-16v15L206-15z" fill="#e0231c"/>
  </g>`;

// Rattle's gate at the beginning of the bridge, with its board, and the lines of the rattling tail
const GATE = `<path d="M60 0v-106M86 0v-106" stroke="#551040" stroke-width="6" stroke-linecap="round"/>
  <g class="gate">
    <rect x="62" y="-76" width="22" height="76" rx="2" fill="#f3d2a0"/>
    <path d="M62-60h22M62-42h22M62-22h22M64-2l18-72" stroke="#9b5b12" stroke-width="3"/>
  </g>
  <g class="board">
    <rect x="25" y="-126" width="96" height="29" rx="5" fill="#fff"/>
    <text class="bt" x="73" y="-105" text-anchor="middle" font-family="var(--head)" font-size="19" fill="#551040">${T.bridge.prove}</text>
  </g>
  <path class="buzz" d="M-3-86l-4-9M8-92v-10M-12-76l-8-5" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity="0"/>`;

// What C brings back from the house, and the letters of its sleep
const SACK = `<g class="sack" opacity="0">
    <path d="M0-34q-8-4-4-10h16q4 6-4 10c16 4 20 34 8 34h-24c-12 0-8-30 8-34z" fill="#fff6cf"/>
    <path d="M-5-35h18" stroke="#ff7fa5" stroke-width="4" stroke-linecap="round"/>
    <text x="4" y="-9" text-anchor="middle" font-family="var(--head)" font-size="15" fill="#14134a">1234</text>
  </g>
  <g class="zz" fill="#fff" font-family="var(--head)">
    <text font-size="15">z</text>
    <text font-size="20" x="11" y="-13">z</text>
  </g>`;

// ---------- one whole scene ----------

const FIRST_PLANK = 64;
const PLANK_STEP = 30; // from one plank to the next

const plank = (n) => {
  const x = FIRST_PLANK + (n - 1) * PLANK_STEP;
  return `<rect x="${x}" width="27" height="8" rx="2.5" fill="#e8ac66"/>
    <rect x="${x}" y="5" width="27" height="4" rx="2" fill="#9a5c25"/>
    <text x="${x + 13.5}" y="29">${n}</text>`;
};
// You can click on a place on the bridge
const clickArea = (n) =>
  `<rect class="hit" data-n="${n}" x="${FIRST_PLANK - 1.5 + (n - 1) * PLANK_STEP}" y="-52" width="30" height="90" rx="5"/>`;

const FAR_MOUNTAINS = [
  [138, 176, 150],
  [-70, 170, 104],
  [-330, 210, 88],
  [-620, 240, 110],
];
const NEAR_MOUNTAINS = [
  [52, 96, 44],
  [232, 130, 64],
  [-230, 150, 50],
];

// From back to front. The scene is much wider and higher than the bridge, so it fills windows of every shape.
function canyon(language) {
  const id = newId('g');
  // A gradient keeps the edge under the planks antialiased at fractional zoom.
  return `<defs>
    <linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--s1)"/><stop offset="1" stop-color="var(--s2)"/></linearGradient>
    <linearGradient id="${id}d" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="var(--deep)"/>
      <stop offset="1" stop-color="var(--deep)"/>
    </linearGradient>
  </defs>
  <rect x="-1200" y="-460" width="2000" height="500" fill="url(#${id})"/>
  <g class="skyg">${SKIES[language]}</g>
  <g class="farg">
    ${FAR_MOUNTAINS.map(([x, width, height]) => butte(x, width, height, 14, 'var(--far)', 'var(--mid)')).join('')}
    ${NEAR_MOUNTAINS.map(([x, width, height]) => butte(x, width, height, 14, 'var(--mid)', 'var(--near)')).join('')}
  </g>

  <rect x="-1200" y="9" width="2000" height="800" fill="url(#${id}d)"/>
  <path d="M40 44q60 12 120 2t150 4v26q-70-10-130 0t-140-4z" fill="var(--far)" opacity=".22"/>
  <path d="M40 96q70 14 130 2t140 6v40q-70-12-134 0t-136-6z" fill="var(--near)" opacity=".4"/>
  <path d="M40 176q60 16 130 4t140 4v700H40z" fill="var(--deep)" opacity=".45"/>

  <path d="M-1200 0H57q8 1 5 12l-6 26q-7 20 0 44l-9 60q-5 40 4 80l-8 600H-1200z" fill="var(--near)"/>
  <path d="M-1200 0H57q8 1 5 7H-1200z" fill="var(--far)"/>
  ${strata('M-1200 34H40M-1200 62H22M-1200 104H44M-1200 150H18')}
  ${language === 'c' ? HOUSE : CLIFF}
  ${language === 'py' ? NET : ''}

  <path d="M60-2v-26M214-2v-26" stroke="#6b3b14" stroke-width="5" stroke-linecap="round"/>
  <path d="M60-25Q137-2 214-25" stroke="#6b3b14" stroke-width="3" fill="none"/>
  <g font-family="var(--head)" font-size="19" text-anchor="middle" fill="#fff">
    ${[1, 2, 3, 4, 5].map(plank).join('')}
    <rect x="215" y="1" width="25" height="7" rx="2.5" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 4"/>
    <text x="227.5" y="29" ${language === 'c' ? '' : 'opacity=".8"'}>6</text>
  </g>
  ${language === 'rs' ? BARRIER : ''}

  <g class="actor" pointer-events="none">${walker(language)}</g>
  <g>${[1, 2, 3, 4, 5, 6].map(clickArea).join('')}</g>
  <g class="front" pointer-events="none">
    ${language === 'ra' ? GATE : ''}
    ${language === 'c' ? SACK : ''}
    <g class="coin" opacity="0">
      <circle r="17" fill="#fff"/>
      <circle r="13.5" fill="none" stroke="var(--c)" stroke-width="2"/>
      <text y="6.5" text-anchor="middle" font-family="var(--head)" font-size="18" fill="#2b1038"></text>
    </g>
  </g>`;
}
