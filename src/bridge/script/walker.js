// The walker: one body with five hats. Its feet stand at y = 0, and it looks to the right.
// Its colours come from the CSS class of its language: --c (skin), --cd (darker) and --cl (lighter).
const BODY = 'M-17-30a17 17 0 0 1 34 0v9a11 11 0 0 1-11 11h-12a11 11 0 0 1-11-11z';

const HATS = {
  // sunglasses
  ts: `<g class="hat">
    <path d="M-16-36 21-34" stroke="#101d3d" stroke-width="3"/>
    <path d="M-4-38h13v7a6 6 0 0 1-13 0zM11-38h11v7a5.5 5.5 0 0 1-11 0z" fill="#101d3d"/>
    <path d="m-1-36 5 0-4 6zM14-36l4 0-3 6z" fill="#9fd4ff"/>
  </g>`,
  // a straw hat
  py: `<g class="hat">
    <path d="M-12-45v-9q0-5 5-5h15q5 0 5 5v9z" fill="#ffe08a"/>
    <path d="M7-59h1q5 0 5 5v9h-7z" fill="#e5b84e"/>
    <path d="M-12-50h25v5h-25z" fill="#2c5fa8"/>
    <rect x="-23" y="-47" width="47" height="5" rx="2.5" fill="#f4cb62"/>
  </g>`,
  // a hard hat
  rs: `<g class="hat">
    <path d="M-17-41a17.5 17 0 0 1 35 0z" fill="#ffd21f"/>
    <path d="M6-57a17.5 17 0 0 1 12 16h-9z" fill="#e0a800"/>
    <path d="M-3-58h7v17h-7z" fill="#fff0a3"/>
    <rect x="-19" y="-43" width="44" height="5" rx="2.5" fill="#ffdf57"/>
  </g>`,
  // a nightcap
  c: `<g class="hat">
    <path d="M-17-38C-15-58 4-64 12-52c4 6 5 10 5 14z" fill="#f4f3ff"/>
    <path d="M4-57C-12-68-30-58-33-38c6-8 12-10 20-9z" fill="#f4f3ff"/>
    <path d="M-8-60-13-47M-20-57l0 11M2-58 0-42M11-53 10-42" stroke="#ff7fa5" stroke-width="3.5"/>
    <rect x="-19" y="-42" width="38" height="7" rx="3.5" fill="#ff7fa5"/>
    <circle cx="-33" cy="-36" r="5" fill="#ff7fa5"/>
  </g>`,
  // an explorer's hat
  ra: `<g class="hat">
    <path d="M-12-45C-13-58-6-64 0-60c6-4 13 2 13 15z" fill="#c49a5b"/>
    <path d="M0-60c6-4 13 2 13 15H4c2-6 0-11-4-15z" fill="#9b733b"/>
    <path d="M-12-49h25v4.5h-25z" fill="#551040"/>
    <path d="M-24-44q24-6 49 0-24 6-49 0z" fill="#b1854a"/>
  </g>`,
};

const ARM = '<path d="M-3-21q-4 6-1 10" stroke="var(--cl)" stroke-width="6"/>';
const ARMS = {
  ts: ARM,
  py: ARM,
  rs: ARM,
  // both arms stretched out, as sleepwalkers do
  c: `<path d="M17-16 29-19" stroke="var(--cd)" stroke-width="6"/>
    <path d="M0-11 22-15" stroke="var(--cl)" stroke-width="6.5"/>`,
  // holds a clipboard
  ra: `<g class="clip">
    <rect x="10" y="-33" width="17" height="22" rx="2" fill="#8a5a2b" transform="rotate(8 18 -22)"/>
    <path d="m13-29 13 2-2 14-13-2z" fill="#fff"/>
    <path d="m15-25 8 1m-9 3 8 1m-9 3 5 1" stroke="#551040" stroke-width="1.5"/>
    <path d="M-1-21q5 7 13 3" stroke="var(--cl)" stroke-width="6" fill="none"/>
  </g>`,
};

// Only Rattle has one, with a rattle at its end
const TAIL = `<g class="tail"><g transform="translate(5 0)">
  <path d="M-12-15q-14 3-16-13" stroke="var(--cd)" stroke-width="7"/>
  <g fill="#ffd98f" stroke="#9b5b12" stroke-width="1.5">
    <rect x="-33" y="-35" width="11" height="8" rx="4"/>
    <rect x="-33" y="-41" width="10" height="7.5" rx="3.7"/>
    <rect x="-32" y="-47" width="8.5" height="7" rx="3.5"/>
    <rect x="-31" y="-52" width="6.5" height="6" rx="3"/>
  </g>
</g></g>`;

// All eyes and mouths are there at the same time, and the CSS shows the pair from data-eye and data-m
const FACE = `<g class="e-open">
    <circle cx="3" cy="-31" r="5.5" fill="#fff"/>
    <circle cx="14" cy="-31" r="4.8" fill="#fff"/>
    <g class="pup">
      <circle cx="4.6" cy="-30.5" r="2.5" fill="#1b0a24"/>
      <circle cx="15" cy="-30.5" r="2.4" fill="#1b0a24"/>
    </g>
  </g>
  <g class="e-wide">
    <circle cx="3" cy="-32" r="7.5" fill="#fff"/>
    <circle cx="15" cy="-32" r="6.5" fill="#fff"/>
    <g class="pup">
      <circle cx="4" cy="-30" r="2.2" fill="#1b0a24"/>
      <circle cx="15.5" cy="-30" r="2.2" fill="#1b0a24"/>
    </g>
  </g>
  <path class="e-shut" d="M-2-31q5 5 9 0M11-31q4 4 7 0" stroke="#241f63" stroke-width="2.5"/>
  <path class="e-x" d="m-1-35 8 8m0-8-8 8m12-8 7 7m0-7-7 7" stroke="#1b0a24" stroke-width="2.8"/>
  <path class="m m1" d="M4-21q4 4 8 0" stroke="#1b0a24" stroke-width="2.5"/>
  <ellipse class="m m2" cx="9" cy="-19" rx="3" ry="4" fill="#1b0a24"/>
  <path class="m m3" d="M4-19h8" stroke="#1b0a24" stroke-width="2.5"/>`;

// Every clipPath and every gradient on the page needs an id of its own
let ids = 0;
const newId = (letter) => letter + ++ids;

// C walks in its sleep
const usualEye = (language) => (language === 'c' ? 'shut' : 'open');

// eye: open, wide, shut or x. mouth: smile, o or flat
function walker(language, eye = usualEye(language), mouth = 'smile') {
  const id = newId('b');
  return `<g class="w" data-eye="${eye}" data-m="${mouth}" stroke-linecap="round" fill="none"><g class="lean">
  ${language === 'ra' ? TAIL : ''}
  <path class="leg" d="M-5-13V-2" stroke="var(--cd)" stroke-width="6"/>
  <ellipse class="ft" cx="-3" cy="-2" rx="6.5" ry="3.5" fill="var(--cd)"/>
  <path class="leg" d="M6-13V-2" stroke="var(--c)" stroke-width="6"/>
  <ellipse class="ft" cx="8" cy="-2" rx="6.5" ry="3.5" fill="var(--c)"/>
  <g class="bod">
    <clipPath id="${id}"><path d="${BODY}"/></clipPath>
    <path class="skin" d="${BODY}" fill="var(--c)"/>
    <g clip-path="url(#${id})"><path d="M-20-12Q10-8 12-50H30V0H-20z" fill="var(--cd)" opacity=".55"/></g>
    <path d="M-12.5-27a13 13 0 0 1 6-13" stroke="var(--cl)" stroke-width="3.5"/>
    ${FACE}
    ${HATS[language]}
    ${ARMS[language]}
  </g>
</g></g>`;
}

// A walker as a small picture of its own
const portrait = (language, eye, mouth) =>
  `<svg class="${language}" viewBox="-37 -70 74 72" aria-hidden="true">${walker(language, eye, mouth)}</svg>`;
