// The same two figures as in the promise puzzles. This time the player is the lazy one.
import { butte, cloud, hammock, sun, tidy, walker } from '../shared/figures.mjs';

export function canyon(challenge) {
  const rocks = [
    butte(-100, 210, 63, 2, '#fa9483', '#cb536c'),
    butte(84, 138, 102, 2, '#fa9483', '#cb536c'),
    butte(274, 230, 151, 2, '#e56975', '#b53868'),
    butte(365, 187, 97, 2, '#bd3764', '#7b2655'),
    butte(-42, 191, 45, 2, '#ce496b', '#a4265f'),
  ].join('');
  return tidy(`<svg class="canyon" viewBox="0 -211 480 238" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <title>${challenge}</title>
    ${sun(284, -129, 60)}${cloud(50, -143, 0.62)}${cloud(348, -166, 0.83)}
    <path d="M39-111l3 9 9 3-9 3-3 9-3-9-9-3 9-3zm144-82 2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#fffadc"/>
    ${rocks}
    <path d="M-750-5H900v60H-750Z" fill="#692153"/>
    <path d="M-750-5H900" stroke="#f77175" stroke-width="7"/>
    <g fill="#400f41"><ellipse cx="176" cy="8" rx="137" ry="6"/><ellipse cx="377" cy="5" rx="67" ry="7"/></g>
    <g transform="translate(176 0)">${hammock(walker('zz'))}</g>
    <g transform="translate(377 1) scale(-1.89 1.89)">${walker('ra')}</g>
    <g class="cheer" fill="none" stroke="#fff9af" stroke-width="7" stroke-linecap="round">
      <path d="M105-126l-14-14m35 8-7-22m32 20 3-18"/>
    </g>
  </svg>`);
}

const icons = {
  back: '<path d="M20 12H4m7-7-7 7 7 7"/>',
  globe: '<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/>',
  share:
    '<circle cx="5" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8 11 7-5M8 13l7 5"/>',
  star: '<path d="m12 2 3 6.6 7 .9-5 5.2 1 7-6-3.4-6 3.4 1-7-5-5.2 7-.9Z" fill="#ffc633"/>',
  undo: '<path d="M4 10h10a6 6 0 0 1 0 12h-2M9 5l-5 5 5 5"/>',
  clear: '<path d="M3 6h18M9 6V3h6v3m-10 0 1 15h12l1-15m-9 5v5m4-5v5"/>',
  hint: '<path d="M9 21h6m-6-4c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9Z"/>',
  run: '<path d="M6 4v16l13-8Z" fill="currentColor"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  people: '<circle cx="9" cy="8" r="4"/><path d="M2 21v-2a7 6 0 0 1 14 0v2m0-16a4 4 0 0 1 0 7m3 3q4 1 3 6"/>',
};
export function icon(name) {
  return `<svg class="icon ${name}" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
}
