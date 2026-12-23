// What the start page wears from 1 December to 6 January. Everything here has the class festive, and what it replaces
// has the class usual. The class christmas on <html> decides which of them you see, see head.js and css/christmas.css.
import { HAT } from '../shared/canyon.mjs';
import { walker } from '../shared/figures.mjs';

// Snow that lies on something flat: from left to right, y is the edge under it. Below it hangs down in soft bumps.
export function snowOn(left, right, y) {
  const bumps = Math.max(2, Math.round((right - left) / 17));
  const width = (right - left) / bumps;
  const hanging = Array.from({ length: bumps }, (_, i) => `q${-width / 2} ${[15, 7, 19, 10][i % 4]} ${-width} 0`);
  return `<path class="festive" fill="var(--snow,#fff)" d="M${left} ${y + 2}q0-7 9-7H${right - 9}q9 0 9 7${hanging.join('')}z"/>`;
}

// Rattle with a Santa hat instead of its own
const SANTA =
  '<path d="M-17-43C-17-57-8-64 2-63.500 13-63 22-58 26-47L18-49 17-43z" fill="#e3262f"/>' +
  '<path d="M4-63.400C14-62.500 22-57.500 26-47L18-49 17-43H8C12-51 10-58 4-63.400z" fill="#a90f22"/>' +
  '<rect x="-21" y="-47.500" width="43" height="8.500" rx="4.200" fill="#fff"/>' +
  '<path d="M-17-41.300h35" stroke="#d9d3ea" stroke-width="2"/>' +
  '<circle cx="26" cy="-46" r="5.200" fill="#fff"/><path d="M22.500-43.500q3.500 3 7-.5" stroke="#d9d3ea" stroke-width="2"/>';
export const rattle = () =>
  walker('ra').replace(HAT.ra, `<g class="usual">${HAT.ra}</g><g class="festive">${SANTA}</g>`);

// Antlers and a red nose for one of the runners, see racer() in figures.mjs
const REINDEER =
  '<g class="festive"><path d="M-8-51C-11-56-13-60-20-64M-12.500-57-24-56M-15-60.500-14-69M8-51C11-56 13-60 20-64M12.500-57 24-56M15-60.500 14-69" stroke="#7a4420" stroke-width="3.600"/>' +
  '<circle cy="-32" r="3.600" fill="#ff2233"/><circle cx="-1.100" cy="-33.200" r="1.100" fill="#ffc4c4"/></g>';
export const asReindeer = (runner) => runner.replace(/<\/g><\/g>$/, `${REINDEER}</g></g>`);

// Coloured lights on a string between poles: their x, and the y where the string is tied
const COLOURS = ['#ff5f57', '#ffc633', '#4fd894', '#6cc8ff', '#ff8db0'];
export function lights(poles, y) {
  const sag = 34;
  const wood = `<path d="${poles.map((x) => `M${x} 2V${y - 3}`).join('')}" stroke="#6b3b14" stroke-width="5.500" stroke-linecap="round"/>`;
  const between = poles.slice(1).map((right, i) => [poles[i], right]);
  const string = between.map(([left, right]) => `M${left} ${y}Q${(left + right) / 2} ${y + sag} ${right} ${y}`);
  const bulbs = between.flatMap(([left, right], span) =>
    [1, 2, 3, 4, 5, 6].map((i) => {
      const part = i / 7;
      const x = left + (right - left) * part;
      const top = y + 2 * part * (1 - part) * sag;
      const colour = COLOURS[(span * 6 + i) % COLOURS.length];
      return (
        `<g class="${i % 2 ? 'bulb' : 'bulb late'}"><circle cx="${x}" cy="${top + 5}" r="10" fill="${colour}" opacity=".28"/>` +
        `<ellipse cx="${x}" cy="${top + 5}" rx="3.700" ry="4.700" fill="${colour}"/></g>`
      );
    }),
  );
  return `<g class="festive">${wood}<path d="${string.join('')}" stroke="#0d0b33" stroke-width="2.400" fill="none"/>${bulbs.join('')}</g>`;
}

// Puts snow on everything in a line of text that points to the open sky, so it fits every heading in every script.
// size: how thick, in px. The stylesheet picks the filter that suits the size of the letters. The holes in letters such
// as e and a stay free, because there is more of the letter above them. The filter also draws the shadow of the letters.
const filter = (id, size) => {
  const below = [1, 2.2, 3.4, 4.6, 5.8, 7].map((times) => size * times);
  return `<filter id="${id}" x="-3%" y="-15%" width="106%" height="130%" color-interpolation-filters="sRGB">
${below.map((dy, i) => `<feOffset in="SourceAlpha" dy="${dy}" result="b${i}"/>`).join('')}
<feMerge result="covered">${below.map((_, i) => `<feMergeNode in="b${i}"/>`).join('')}</feMerge>
<feComposite in="SourceAlpha" in2="covered" operator="out"/><feOffset dy="${-size * 0.35}"/><feGaussianBlur stdDeviation="${size * 0.36}"/>
<feComponentTransfer result="snow"><feFuncA type="linear" slope="9" intercept="-3.600"/></feComponentTransfer>
<feFlood flood-color="#fff"/><feComposite in2="snow" operator="in" result="white"/>
<feFlood style="flood-color:var(--mid)"/><feComposite in2="SourceAlpha" operator="in"/><feOffset dx="${size * 0.55}" dy="${size * 0.3}" result="shadow"/>
<feMerge><feMergeNode in="shadow"/><feMergeNode in="SourceGraphic"/><feMergeNode in="white"/></feMerge></filter>`;
};
export const LETTER_SNOW = `<defs>${filter('snow', 9)}${filter('snow-small', 5)}</defs>`;

// The button that takes everything off again and puts it back
export const treeButton = (name) =>
  `<button type="button" class="tree" aria-pressed="true" aria-label="${name}" title="${name}">` +
  '<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M10.500 19h3v4h-3z" fill="#b9743a"/>' +
  '<path class="green" d="M12 3.500 17.500 10H15l4 5h-2.500l4 5h-17l4-5H5l4-5H6.500z" fill="#35c27a"/>' +
  '<g class="balls"><circle cx="10.500" cy="10.500" r="1.300" fill="#ffc633"/><circle cx="14" cy="14" r="1.300" fill="#ff6b78"/><circle cx="8.500" cy="16.800" r="1.300" fill="#8fd3ff"/><circle cx="15.500" cy="17.800" r="1.300" fill="#ffc633"/></g>' +
  '<path class="star" d="m12 .5 1.100 2.300 2.500.3-1.800 1.700.4 2.500L12 6.100 9.800 7.300l.4-2.500-1.800-1.700 2.500-.3z" fill="#ffc633"/></svg></button>';
