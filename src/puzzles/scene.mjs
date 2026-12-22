// The picture of the puzzles, drawn once while the site is built: the lazy helper in its hammock at noon, and Rattle,
// who checks its answers. The ground is at y = 0.
import { butte, cloud, hammock, sun, tidy, walker } from '../shared/figures.mjs';

// Table mountains: left edge, width, height
const farMountain = (left, width, height) => butte(left, width, height, 4, 'var(--far)', 'var(--mid)');
const nearMountain = (left, width, height) => butte(left, width, height, 4, 'var(--mid)', 'var(--near)');

export function drawScene() {
  const clouds = [cloud(-250, -120, 1.1), cloud(330, -120, 1.5), cloud(-480, -150, 1.6)].join('');
  const farMountains = [
    farMountain(-420, 250, 120),
    farMountain(120, 230, 96),
    farMountain(-190, 170, 70),
    farMountain(350, 260, 140),
    farMountain(-700, 260, 100),
  ].join('');
  const nearMountains = [nearMountain(-300, 120, 46), nearMountain(210, 130, 40)].join('');
  const ground =
    '<path d="M-1600 0H1600V60H-1600z" fill="var(--near)"/>' +
    '<path d="M-1600 0H1600V6H-1600z" fill="var(--far)" opacity=".7"/>';

  // The helper is there twice. picture.css shows the one on its feet (.up) when it has to work.
  return tidy(`<svg class="scene" viewBox="-178 -152 372 162" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
${sun(42, -110, 18)}<g class="cloud">${clouds}</g>
${farMountains}
${nearMountains}
${ground}
<g transform="translate(-42 4)">${hammock(walker('zz', 'shut'))}</g>
<g class="up" transform="translate(-40 6) scale(1.9)">${walker('zz', 'open', 'flat')}</g>
<g transform="translate(128 6) scale(1.3)">${walker('ra')}</g></svg>`);
}
