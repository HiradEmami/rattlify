// The canyon and the figures that walk in it, drawn the same way as on the bridge page. All of it is SVG as text.
// Pages that are drawn while building import it (see figures.mjs). The course draws in the browser: its builder puts this
// file into the page, only without the word export. So it may not import anything.
let uid = 0; // every figure needs an id of its own in the page
export const startAgain = () => {
  uid = 0;
};
// The body, and what each figure wears: TypeScript, Python, C++, Rust and Ra, the Rattle figure
export const SKIN = 'M-17-30a17 17 0 0 1 34 0v9a11 11 0 0 1-11 11h-12a11 11 0 0 1-11-11z';
export const HAT = {
  ts: '<path d="M-16-36 21-34" stroke="#101d3d" stroke-width="3"/><path d="M-4-38h13v7a6 6 0 0 1-13 0zM11-38h11v7a5.5 5.5 0 0 1-11 0z" fill="#101d3d"/><path d="m-1-36 5 0-4 6zM14-36l4 0-3 6z" fill="#9fd4ff"/>',
  py: '<path d="M-12-45v-9q0-5 5-5h15q5 0 5 5v9z" fill="#ffe08a"/><path d="M7-59h1q5 0 5 5v9h-7z" fill="#e5b84e"/><path d="M-12-50h25v5h-25z" fill="#2c5fa8"/><rect x="-23" y="-47" width="47" height="5" rx="2.5" fill="#f4cb62"/>',
  cc: '<path d="M-17-38C-15-58 4-64 12-52c4 6 5 10 5 14z" fill="#f4f3ff"/><path d="M4-57C-12-68-30-58-33-38c6-8 12-10 20-9z" fill="#f4f3ff"/><path d="M-8-60-13-47M-20-57l0 11M2-58 0-42M11-53 10-42" stroke="#ff7fa5" stroke-width="3.500"/><rect x="-19" y="-42" width="38" height="7" rx="3.500" fill="#ff7fa5"/><circle cx="-33" cy="-36" r="5" fill="#ff7fa5"/>',
  rs: '<path d="M-17-41a17.500 17 0 0 1 35 0z" fill="#ffd21f"/><path d="M6-57a17.500 17 0 0 1 12 16h-9z" fill="#e0a800"/><path d="M-3-58h7v17h-7z" fill="#fff0a3"/><rect x="-19" y="-43" width="44" height="5" rx="2.500" fill="#ffdf57"/>',
  ra: '<path d="M-12-45C-13-58-6-64 0-60c6-4 13 2 13 15z" fill="#c49a5b"/><path d="M0-60c6-4 13 2 13 15H4c2-6 0-11-4-15z" fill="#9b733b"/><path d="M-12-49h25v4.500h-25z" fill="#551040"/><path d="M-24-44q24-6 49 0-24 6-49 0z" fill="#b1854a"/>',
};
const ARM = {
  cc: '<path d="M17-16 29-19" stroke="var(--cd)" stroke-width="6"/><path d="M0-11 22-15" stroke="var(--cl)" stroke-width="6.500"/>',
  ra: '<rect x="10" y="-33" width="17" height="22" rx="2" fill="#8a5a2b" transform="rotate(8 18 -22)"/><path d="m13-29 13 2-2 14-13-2z" fill="#fff"/><path d="m15-25 8 1m-9 3 8 1m-9 3 5 1" stroke="#551040" stroke-width="1.500"/><path d="M-1-21q5 7 13 3" stroke="var(--cl)" stroke-width="6" fill="none"/>',
};
const RATTLE =
  '<g class="tail"><g transform="translate(5 0)"><path d="M-12-15q-14 3-16-13" stroke="var(--cd)" stroke-width="7"/><g fill="#ffd98f" stroke="#9b5b12" stroke-width="1.500"><rect x="-33" y="-35" width="11" height="8" rx="4"/><rect x="-33" y="-41" width="10" height="7.500" rx="3.700"/><rect x="-32" y="-47" width="8.500" height="7" rx="3.500"/><rect x="-31" y="-52" width="6.500" height="6" rx="3"/></g></g></g>';
// walker('ra', 'wide', 'smile'): eyes open, wide or shut, mouth 1 to 3 in the stylesheet
export function walker(k, eye = 'open', mouth = 'smile') {
  const id = 'skin' + ++uid;
  return `<g class="w ${k}" data-eye="${eye}" data-m="${mouth}" stroke-linecap="round" fill="none">${k === 'ra' ? RATTLE : ''}
      <path class="leg" d="M-5-13V-2" stroke="var(--cd)" stroke-width="6"/><ellipse class="ft" cx="-3" cy="-2" rx="6.500" ry="3.500" fill="var(--cd)"/>
      <path class="leg" d="M6-13V-2" stroke="var(--c)" stroke-width="6"/><ellipse class="ft" cx="8" cy="-2" rx="6.500" ry="3.500" fill="var(--c)"/>
      <g class="bod"><clipPath id="${id}"><path d="${SKIN}"/></clipPath><path d="${SKIN}" fill="var(--c)"/><g clip-path="url(#${id})"><path d="M-20-12Q10-8 12-50H30V0H-20z" fill="var(--cd)" opacity=".55"/></g>
      <path d="M-12.500-27a13 13 0 0 1 6-13" stroke="var(--cl)" stroke-width="3.500"/>
      <g class="e-open"><circle cx="3" cy="-31" r="5.500" fill="#fff"/><circle cx="14" cy="-31" r="4.800" fill="#fff"/><circle cx="4.600" cy="-30.500" r="2.500" fill="#1b0a24"/><circle cx="15" cy="-30.500" r="2.400" fill="#1b0a24"/></g>
      <g class="e-wide"><circle cx="3" cy="-32" r="7.500" fill="#fff"/><circle cx="15" cy="-32" r="6.500" fill="#fff"/><circle cx="4" cy="-29" r="2.200" fill="#1b0a24"/><circle cx="15.500" cy="-29" r="2.200" fill="#1b0a24"/></g>
      <path class="e-shut" d="M-2-31q5 5 9 0M11-31q4 4 7 0" stroke="#241f63" stroke-width="2.500"/>
      <path class="m m1" d="M4-21q4 4 8 0" stroke="#1b0a24" stroke-width="2.500"/><ellipse class="m m2" cx="9" cy="-19" rx="3" ry="4" fill="#1b0a24"/><path class="m m3" d="M4-19h8" stroke="#1b0a24" stroke-width="2.500"/>
      ${HAT[k]}${ARM[k] || '<path d="M-3-21q-4 6-1 10" stroke="var(--cl)" stroke-width="6"/>'}</g></g>`;
}
// A table mountain: left edge, width, height, ground, front colour, side colour
export const butte = (x, w, h, b, f, d) => {
  const p = `M${x} ${b}C${x + w * 0.1} ${b - h * 0.3} ${x + w * 0.2} ${b - h * 0.42} ${x + w * 0.23} ${b - h * 0.52}L${x + w * 0.26} ${b - h}Q${x + w * 0.5} ${b - h - 4} ${x + w * 0.74} ${b - h}L${x + w * 0.77} ${b - h * 0.52}C${x + w * 0.8} ${b - h * 0.42} ${x + w * 0.9} ${b - h * 0.3} ${x + w} ${b}z`;
  return `<path d="${p}" fill="${f}"/><path d="M${x + w * 0.56} ${b - h - 2}Q${x + w * 0.65} ${b - h - 1.5} ${x + w * 0.74} ${b - h}L${x + w * 0.77} ${b - h * 0.52}C${x + w * 0.8} ${b - h * 0.42} ${x + w * 0.9} ${b - h * 0.3} ${x + w} ${b}H${x + w * 0.5}C${x + w * 0.62} ${b - h * 0.4} ${x + w * 0.52} ${b - h * 0.6} ${x + w * 0.56} ${b - h - 2}z" fill="${d}" opacity=".45"/>`;
};
export const cloud = (x, y, s) =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0a9 9 0 0 1 4-17 15 15 0 0 1 28-5 12 12 0 0 1 20 7 8 8 0 0 1 2 15z" fill="#fff"/>`;
export const stars = (list) =>
  list.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${1.4 + (i % 3) * 0.9}" fill="#fff"/>`).join('');
export const rays = (cx, cy) =>
  [0, 1, 2, 3, 4, 5, 6, 7, 8]
    .map((i) => {
      const at = (deg) =>
        `${cx + 1400 * Math.cos((deg * Math.PI) / 180)} ${cy + 1400 * Math.sin((deg * Math.PI) / 180)}`;
      return `<path d="M${cx} ${cy} ${at(-174 + i * 21)} ${at(-165 + i * 21)}z" fill="#fff4df" opacity=".38"/>`;
    })
    .join('') + `<circle cx="${cx}" cy="${cy - 8}" r="58" fill="#fff8d9"/>`;
// What hangs in the sky at each hour. The middle of the view is at x = 139.
export const SKY = {
  1: `<circle cx="262" cy="-168" r="30" fill="#fffbe0"/><circle cx="262" cy="-168" r="43" fill="#fffbe0" opacity=".35"/><g class="hi">${cloud(40, -196, 1.4)}</g>`,
  2: '<circle cx="212" cy="-128" r="46" fill="#fffbe6"/><circle cx="212" cy="-128" r="64" fill="#fffbe6" opacity=".4"/><path class="hi" d="M60-168q8-9 14 0 6-9 14 0M92-150q6-7 11 0 5-7 11 0M36-142q5-6 9 0 4-6 9 0" stroke="#8a4a08" stroke-width="3" fill="none"/>',
  3: '<circle cx="150" cy="-46" r="78" fill="#ffe27a"/><circle cx="150" cy="-46" r="104" fill="#ffb84d" opacity=".4"/><path class="hi" d="M-20-150h110M120-176h150M190-128h100" stroke="#ffb36b" stroke-width="7" stroke-linecap="round" opacity=".75"/>',
  4: `<path d="M250-196a34 34 0 1 0 22 58 29 29 0 1 1-22-58z" fill="#fff6cf"/><g class="hi">${stars([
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
    [-4, -80],
  ])}</g>`,
  5: rays(175, 0),
};
