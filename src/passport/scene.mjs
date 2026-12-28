import { butte, cloud, sun, tidy, walker } from '../shared/figures.mjs';

export const booklet = () =>
  `<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="icon" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="3"/><circle cx="12" cy="10" r="4.3"/><path d="M8 10h8m-4-4q4 4 0 8-4-4 0-8ZM8 18h8"/></svg>`;

export function journey() {
  return tidy(`<svg class="scene" viewBox="0 -228 480 243" aria-hidden="true">
 ${sun(146, -121, 73)}${cloud(26, -161, 0.7)}${cloud(358, -145, 0.85)}
 ${butte(-20, 227, 75, 2, '#ee9360', '#c45048')}${butte(75, 170, 54, 2, '#cf6560', '#933e50')}${butte(290, 248, 99, 2, '#d25f58', '#994355')}
 <path fill="#154950" d="M0 0h480v20H0z"/><ellipse fill="#193246" cx="239" cy="7" rx="178" ry="7"/>
 <path fill="none" stroke="#286778" stroke-dasharray="6 8" stroke-linecap="round" stroke-width="3" d="M37-88Q-22-200 121-163C307-108 237-249 202-189S298-122 360-194"/>
 <g transform="translate(356 -194) rotate(-8)" stroke="#21334b" stroke-width="3" stroke-linejoin="round"><path fill="#fffdf3" d="M-21-9 68-17 33 23 11 6-4 14 2 0Z"/><path fill="#88d5e0" d="M-4 14 2 0 68-17 11 6Z"/></g>
 <g transform="translate(141 -4) rotate(-10)" stroke="#55223f" stroke-width="5" stroke-linejoin="round">
 <path d="M-21-68v-14q0-7 7-7h27q7 0 7 7v14" fill="none" stroke-width="9"/>
 <rect width="115" height="78" rx="13" x="-60" y="-75" fill="#ec8632"/>
 <rect width="101" height="63" rx="9" x="-53" y="-69" fill="#ffc946" stroke="none"/>
 <path stroke-width="12" stroke="#ae4e31" d="M-34-74V0M30-74V0"/><path stroke-width="4" stroke="#ffb355" d="M-36-74V0M28-74V0"/>
 <g transform="rotate(22 0 -43)"><rect x="-15" y="-58" width="31" height="27" fill="#42a797" stroke="#fffbce"/><path d="m-14-33 11-16 9 11 6-5 4 10" fill="#27616b" stroke="none" /></g></g>
 <g transform="translate(261 0) scale(-2.12 2.12)">${walker('ra')}</g>
 <g transform="translate(329 -11) rotate(12)" stroke-linejoin="round">
 <rect x="-35" y="-94" width="77" height="97" rx="9" fill="#fff2b0" stroke="#2c1737" stroke-width="5"/>
 <rect x="-37" y="-100" width="75" height="96" rx="9" fill="#22415d" stroke="#2c1737" stroke-width="5"/>
 <path d="M-26-96v88" stroke="#397087" stroke-width="5"/>
 <g fill="none" stroke="#ffcd56" stroke-width="3.5"><circle cx="5" cy="-57" r="21"/><path d="M-16-57h42M5-78q-17 21 0 42 17-21 0-42ZM-12-22h34"/></g>
 </g><path fill="#fffbed" d="m395-128 3 10 10 3-10 3-3 10-3-10-10-3 10-3ZM61-135l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z"/>
 </svg>`);
}

// Each stamp has its own die. The same artwork is printed in two inks,
// with an extra check on earned stamps for people who can't see the colours.
const shapes = {
  circle: 'M0-46a46 46 0 1 1 0 92 46 46 0 1 1 0-92Z',
  hex: 'M-24-43H24L49 0 24 43H-24L-49 0Z',
  shield: 'M-42-34Q-18-35 0-47 18-35 42-34L39 4Q35 33 0 47-35 33-39 4Z',
  ticket: 'M-39-39H39Q39-28 51-28V28Q39 28 39 39H-39Q-39 28-51 28V-28Q-39-28-39-39Z',
  arch: 'M-42 34V-2A42 42 0 0 1 42-2V34Q0 49-42 34Z',
};
const star = '<path d="M0-9 3-3 10-2 5 3 6 10 0 6-6 10-5 3-10-2-3-3Z" fill="var(--sun)"/>';
const rays = Array.from({ length: 5 }, (_, i) => `<path d="M0-24v-6" transform="rotate(${i * 45 - 90})"/>`).join('');
const cuts = {
  trail: [
    'circle',
    '<g transform="rotate(32)"><path d="M-22 0 0-29 22 0 0 29Z" fill="var(--paper)"/><path d="M-22 0 0-29V0Z M22 0 0 29V0Z" fill="var(--sun)"/><circle r="4" fill="currentColor"/></g>',
  ],
  camp: [
    'ticket',
    '<path d="M-21-20 8 21H-38L-10-21M-16-11H12L38 21H7" fill="var(--sun)"/><path d="M-25 21-16 5-7 21Z" fill="currentColor"/><path d="M14-13V-25M8-19H20M28-6v-8m-4 4h8"/>',
  ],
  summit: [
    'shield',
    '<path d="M0-7V-30l18 6-18 6" fill="var(--sun)"/><path d="M-27 12-10-14 3 0 13-9 27 12Z" fill="var(--paper)"/><path d="m-18-2 7 3 5-4 6 4M-14 19h28M-4 25h8"/>',
  ],
  piece: [
    'hex',
    '<path d="M-20-20h12a8 8 0 1 1 16 0h12v13a8 8 0 1 0 0 14v13H7a8 8 0 1 1-14 0h-13V8a8 8 0 1 0 0-16Z" fill="var(--sun)"/>',
  ],
  mosaic: [
    'circle',
    '<path d="M-30-10-16-25H16L30-10 0 25Z" fill="var(--sun)"/><path d="M-30-10H30M0 25-12-10 0-25 12-10Z" fill="var(--paper)"/><path d="M-16-25-12-10M16-25 12-10M-29 10h8m-4-4v8m46-4h8m-4-4v8"/>',
  ],
  stampede: [
    'arch',
    '<path d="M-32 19Q-20 9-22-4Q-24-28-5-17L5-14Q20-24 22-4Q22 10 32 19Q0 30-32 19Z" fill="var(--sun)"/><path d="M-23 4Q0 0 23 4L25 12Q0 8-25 12Z" fill="currentColor"/><path d="M-30 17Q0 7 30 17"/>',
  ],
  dawn: [
    'arch',
    '<g transform="translate(0 5)"> ' +
      rays +
      '<circle r="16" fill="var(--sun)"/></g><path d="M-31 6H31V22H-31" fill="var(--paper)" stroke="none"/><path d="M-31 6H31M-23 14H23M-11 22H11"/>',
  ],
  orbit: [
    'circle',
    '<circle r="22" fill="var(--sun)"/><ellipse rx="36" ry="9" transform="rotate(-32)" fill="none"/><g transform="translate(-22 -23) scale(.63)">' +
      star +
      '</g><g transform="translate(25 19) scale(.6)">' +
      star +
      '</g><circle cx="8" cy="-11" r="3" fill="currentColor" stroke="none"/>',
  ],
  crack: [
    'ticket',
    '<path d="M-12 0V-12a12 12 0 0 1 24 0" fill="none" stroke-width="6"/><rect x="-20" y="-6" width="40" height="29" rx="6" fill="var(--sun)"/><circle cy="6" r="4" fill="currentColor"/><path d="M0 6v9" stroke-width="5"/>',
  ],
  repair: [
    'hex',
    '<path d="M22-12Q27 8 7 5L-9 23Q-23 31-24 15L-4-5Q-10-26 13-24L3-14 12-5Z" fill="var(--sun)"/><circle cx="-16" cy="17" r="2"/><path d="M-25-12h11m-5-6v12m34 22h10m-5-5v10" />',
  ],
  sleuth: [
    'circle',
    '<path d="M9 10 23 24" stroke-width="12"/><path d="M9 10 23 24" stroke-width="5" stroke="var(--sun)"/><circle cx="-6" cy="-6" r="20" fill="var(--paper)"/><g transform="translate(-6 -6)">' +
      star +
      '</g>',
  ],
  sheriff: [
    'shield',
    '<g transform="scale(2.4) translate(0 -2)" stroke-width="1.5">' +
      star +
      '</g><path d="m-8-3 6 7 10-13" stroke-width="4.5"/><path d="M-8 25H8"/>',
  ],
};
export function stamp(id) {
  const [shape, picture] = cuts[id];
  const path = shapes[shape];
  return tidy(`<svg class="seal" viewBox="-57 -53 114 106" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round">
 <path d="${path}" fill="var(--paper)" stroke-width="4.6"/>
 <path d="${path}" transform="scale(.86)" stroke-width="2" stroke-dasharray="2.5 4"/>
 ${picture}
 </svg>`);
}
