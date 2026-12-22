// What is behind the words on a print: the sky, table mountains, the ground with its layers of rock, and Ra.
// The drawing is as big as the paper, so all numbers are millimetres.
import { butte, cloud, sun, walker } from '../shared/figures.mjs';
import { oneLine, twoDecimals } from './svg.mjs';

// The moon of the course's night sky, in its own place and size there
const MOON = { path: 'M250-196a34 34 0 1 0 22 58 29 29 0 1 1-22-58z', x: 258, y: -162, radius: 24 };

const place = (x, y, scale, drawing) => `<g transform="translate(${x} ${y}) scale(${scale})">${drawing}</g>`;

const moon = ({ x, y, radius }) =>
  `<path transform="translate(${x} ${y}) scale(${radius / MOON.radius}) translate(${-MOON.x} ${-MOON.y})" d="${MOON.path}" fill="#fff6cf"/>`;

// A number from 0 to 1 that looks like chance, but is the same every time, so a print can be drawn again as it was
function chance(seed) {
  let t = Math.imul(seed ^ 0x6d2b79f5, 0x9e3779b1);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32;
}

// Stars are thrown into the sky, and stay if they are free: not at the edge of the paper, not close to another star,
// and not in one of the places to keep dark, each [left, top, right, bottom].
function stars({ throws, width, height, dark }) {
  const sky = [];
  for (let i = 0; i < throws; i++) {
    const x = chance(i * 2 + 1) * width;
    const y = chance(i * 2 + 2) * height;
    const onPaper = x > 4 && x < width - 4 && y > 4;
    const inTheWay = dark.some(
      ([left, top, right, bottom]) => x > left - 2 && x < right + 2 && y > top - 2 && y < bottom + 2,
    );
    const crowded = sky.some((star) => Math.hypot(star.x - x, star.y - y) < 11);
    if (onPaper && !inTheWay && !crowded) sky.push({ x, y, radius: [0.5, 0.8, 1.2][i % 3] });
  }
  return sky.map(({ x, y, radius }) => `<circle cx="${x}" cy="${y}" r="${radius}" fill="#fff"/>`).join('');
}

const mountain = ({ x, width, height, near }) =>
  butte(x, width, height, 4, near ? 'var(--mid)' : 'var(--far)', near ? 'var(--near)' : 'var(--mid)');

// Where mountains are, as places for stars() to keep dark
export const placesOf = ({ ground, scale, list }) =>
  list.map(({ x, width, height }) => [x * scale, ground - height * scale, (x + width) * scale, ground]);

// A layer of rock, from its wavy top down to the end of the paper
function layer(top, index, paper) {
  const wave = (paper.width + 10) / 6;
  const slope = (index % 3) - 1;
  let line = `M-5 ${top}`;
  for (let i = 0; i < 7; i++) {
    const bend = (i + index) % 2 ? 5 : -5;
    line += `q${wave / 2} ${bend} ${wave} ${slope}`;
  }
  return `<path d="${line}V${paper.height + 5}H-5z" fill="var(--layer${index + 1})"/>`;
}

// Everything together, from the back to the front. designs.mjs has the numbers.
// .day and .night: designs.css shows the one that fits the style.
export function landscape(paper, { light, clouds = [], starry, mountains, layers, ra }) {
  const daySky = sun(light.x, light.y, light.radius);
  const nightSky = stars({ width: paper.width, ...starry }) + moon(light);
  const drawing = [
    `<g class="day">${daySky}</g>`,
    `<g class="night">${nightSky}</g>`,
    `<g class="day">${clouds.map(({ x, y, scale }) => cloud(x, y, scale)).join('')}</g>`,
    place(0, mountains.ground, mountains.scale, mountains.list.map(mountain).join('')),
    ...layers.map((top, index) => layer(top, index, paper)),
    place(ra.x, ra.ground, ra.scale, walker('ra')),
  ];
  return twoDecimals(oneLine(drawing.join('')));
}
