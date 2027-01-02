import { sticker } from '../../shared/stickers.mjs';
import { butte, walker, tidy } from '../../shared/figures.mjs';
import { icon } from '../../playground/art.mjs';
import { fitTiles } from '../fit.mjs';

const boards = [
  ['compiler', 'projects', 'academy', 'explorer'],
  ['playground', 'duels', 'museum', 'mutations'],
  ['daily', 'xray', 'fix', 'detective'],
];
const hours = ['twilight', 'spring', 'peach', 'lemon'];
const art = (key, i) => {
  const mascot = walker(['ra', 'ts', 'py', 'rs'][i]).replaceAll(/skin\d+/g, 'friend-' + key);
  return tidy(`<svg class="scene" viewBox="-192 -150 384 206" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
 <circle cx="128" cy="-105" r="32" fill="#fffae5" opacity=".3"/><circle cx="128" cy="-105" r="24" fill="#fff5c3"/>
 ${butte(-275, 204, 108, 0, 'var(--far)', 'var(--near)')}${butte(75, 172, 67, 0, 'var(--far)', 'var(--near)')}
 <path fill="var(--near)" d="M-2000 0h4000v68h-4000z"/><path d="M-2000 0h4000m-2310 24h211m270 12h100" stroke="var(--far)" stroke-width="8" stroke-linecap="round"/>
 <ellipse cx="0" cy="5" rx="110" ry="9" opacity=".25" fill="#260927"/>
 <g transform="translate(-79 1) scale(1.7)">${mascot}</g>
 <g transform="translate(-28 -144) scale(1.52)">${sticker(key, i % 2 ? 7 : -8)}</g></svg>`);
};
const megaphone = `<svg aria-hidden="true" width="30" height="28" viewBox="0 0 34 31" stroke="#31143f" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.4">
<path d="M6 17 10 29h5l-4-12" fill="#ff77a5"/><path d="M11 8 24 2v22l-13-6H6a5 5 0 0 1 0-10Z" fill="#fff5e0"/><path d="M11 8v10H6A5 5 0 0 1 6 8Z" fill="#fd518b"/><path d="m28 7 3-3m-3 9h4m-4 6 3 3"/></svg>`;

export function spotlight(t, labels, to, tile, ownFont, headlines = []) {
  const href = (key) => {
    if (key === 'projects') return '#projects';
    if (key === 'project') return to('graduate', '#build');
    return to(key);
  };
  const extra = boards
    .map((set, index) => {
      const cells = set.map((key, i) => {
        const [title, about, short, go] = t.tiles[key];
        return { hour: hours[(i + index) % 4], href: href(key), title, about, short, go, picture: art(key, i) };
      });
      return `<template><div class="ways extra"${fitTiles(cells, ownFont)}>${cells.map(tile).join('')}</div></template>`;
    })
    .join('');
  const news = Object.entries(t.news);
  news.splice(1, 0, ...headlines);
  const links = news
    .map(([key, line]) => `<a href="${href(key)}"><strong>${labels[key]}</strong> <span>${line}</span></a>`)
    .join('');
  return `<div class="bulletin">
 <details class="headlines"><summary aria-label="${t.all}" title="${t.all}">${megaphone}<span>${t.headlines}</span></summary>
 <nav aria-label="${t.headlines}">${links}</nav></details>
 <div class="wire" aria-hidden="true" dir="ltr"><div class="roll">${links.replaceAll('<a ', '<a tabindex="-1" ')}</div></div>
 <div class="switches" role="group" aria-label="${t.tour}" hidden>
 <button class="motion" type="button">${icon('pause')}${icon('play')}</button>
 <button class="prev" type="button" aria-label="${t.controls.back}" title="${t.controls.back}">${icon('back')}</button>
 <span class="pages" role="img">${Array.from({ length: boards.length + 1 }, () => '<i></i>').join('')}</span>
 <button class="next" type="button" aria-label="${t.controls.next}" title="${t.controls.next}">${icon('next')}</button>
 </div><span class="sr" role="status"></span>${extra}</div>`;
}
