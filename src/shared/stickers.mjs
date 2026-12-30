// Hand-drawn objects for the canyon signs, activity cards and compiler bench.
// Keep them independent of the page's skin ids so any number can appear together.
const violet = '#31143f',
  pink = '#ff5998',
  mint = '#49e8c1',
  gold = '#ffcf42',
  milk = '#fff8e4',
  blue = '#77ceff';
const path = (d, fill = 'none', stroke = violet, width = 4) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
const dot = (x, y, r, fill, stroke = violet, w = 4) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
const box = (x, y, w, h, r, fill) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${violet}" stroke-width="4"/>`;
const turn = (angle, art) => `<g transform="rotate(${angle} 50 50)">${art}</g>`;
const glint = (x, y, c = milk) =>
  `<path transform="translate(${x} ${y})" d="M0-10Q1-1 9 0 1 1 0 10-1 1-9 0-1-1 0-10" fill="${c}"/>`;
const eyes = (x, y) =>
  `<g transform="translate(${x} ${y})">${dot(-9, 0, 3, violet, 'none')}${dot(9, 0, 3, violet, 'none')}${path('M-3 5q3 4 6 0', 'none', violet, 3)}</g>`;
const lens =
  dot(40, 39, 28, blue) +
  dot(40, 39, 21, '#c7fcff') +
  path('M26 37q1-8 9-11', 'none', 'white', 5) +
  path('M59 60l9 9', 'none', violet, 10) +
  path('M63 74q-5-5 5-12l5 1 15 15q5 6-4 11h-5z', gold);
const bug =
  path('M43 32l-5-8m19 8 5-8M29 43l-7-5m7 17h-9m11 10-7 6m47-28 7-5m-7 17h9m-11 10 7 6') +
  dot(50, 41, 12, violet) +
  box(29, 38, 42, 37, 17, pink) +
  eyes(50, 50);
const check = path('M34 57l10 10 22-23', 'none', violet, 9) + path('M34 57l10 10 22-23', 'none', mint, 4);
const sword =
  path('M18 10l15 5 41 45-12 12-45-45z', milk) +
  path('M20 17l48 48', 'none', blue, 3) +
  path('M75 68l13 13-9 9-15-15z', pink) +
  path('M53 74l21-21q7-4 8 4L58 82q-9 0-5-8z', gold);
const bolt = path('M58 6 20 57h24l-4 37 40-54H56z', gold) + path('M50 29 36 48h11', 'none', milk, 4);
const pins = (colour, width) =>
  path(
    'M26 22v-9m16 9v-9m16 9v-9m16 9v-9M26 78v9m16-9v9m16-9v9m16-9v9M22 26H13m9 16H13m9 16H13m9 16H13m65-48h9m-9 16h9m-9 16h9m-9 16h9',
    'none',
    colour,
    width,
  );
const art = {
  eggs:
    path('M17 60C17 35 36 7 50 7S83 34 83 60C83 105 17 105 17 60Z', gold) +
    path('M20 43 34 53 50 40 66 53 80 43 83 61 66 72 50 59 34 72 17 61Z', pink) +
    dot(51, 26, 6, milk, 'none') +
    dot(50, 77, 6, mint, violet, 3) +
    glint(89, 22, gold) +
    glint(10, 33, mint),
  search: lens + glint(39, 44, '#008b96') + glint(81, 27, gold),
  learn:
    path('M7 23Q30 12 50 28Q73 12 94 23V80Q70 70 50 85Q25 70 7 80Z', mint) +
    path('M11 14Q32 9 50 20Q69 9 89 14V70Q70 64 50 77Q32 64 11 70Z', milk) +
    path('M50 20V77M21 31l17 3M21 43l17 3M61 33l16-3M61 45l16-3') +
    path('M65 15V37L72 31L79 36V13Z', pink, violet, 3),
  cheatsheet:
    box(18, 9, 65, 81, 8, milk) +
    box(29, 21, 41, 13, 4, blue) +
    path('M30 46H69M30 57H55M30 68H43') +
    turn(18, path('M71 30H83V74L77 85L71 74Z', gold)),
  game:
    path('M27 27Q10 26 6 65T35 71L41 62H59L65 71Q97 97 94 65T73 27Z', pink) +
    path('M29 37V55M20 46H38', 'none', violet, 7) +
    dot(68, 51, 6, gold) +
    dot(78, 39, 6, mint),
  prints:
    box(17, 7, 66, 85, 6, milk) +
    box(26, 16, 48, 54, 4, blue) +
    dot(58, 33, 10, gold) +
    path('M26 56 41 36 58 57 66 49 74 61V69H26Z', mint) +
    path('M37 81H62'),
  studio:
    turn(
      -12,
      path('M7 56C6 3 82 0 90 43Q97 73 70 67Q53 64 58 79C64 99 10 92 7 56Z', '#ffdeb0') +
        dot(21, 51, 7, pink, violet, 3) +
        dot(33, 31, 7, gold, violet, 3) +
        dot(55, 26, 7, mint, violet, 3) +
        dot(74, 38, 7, blue, violet, 3) +
        eyes(41, 58) +
        path('M73 62Q78 48 89 12Q96 4 96 18L83 67Z', gold) +
        path('M73 56 85 60 81 72 68 67Z', milk) +
        path('M68 67Q59 72 57 88Q84 88 81 71Z', pink),
    ) + glint(13, 17, gold),
  graduate:
    path('M24 33v24q23 15 50 0V33Z', '#744585') +
    path('M5 31 51 9 96 29 49 51Z', '#56356c') +
    path('M87 35v25', 'none', violet, 7) +
    path('M87 35v25', 'none', gold, 3) +
    path('M87 51q-8 7-6 15h13q1-10-7-15Z', gold) +
    turn(
      -14,
      box(12, 65, 66, 21, 6, milk) +
        path('M41 78l-6 19 11-5 8 4 2-17Z', pink) +
        dot(49, 75, 11, gold) +
        dot(49, 75, 4, pink, 'none'),
    ),
  world:
    path('M7 25l26-10 33 11 25-8 3 58-26 10-34-10-26 9Z', milk) +
    path('M11 28l20-8 1 52-20 7ZM68 30l20-7 2 50-21 8Z', mint, 'none') +
    path('M35 21l28 9 2 51-29-9Z', gold, 'none') +
    path('M16 62q0-30 20-9t23 5') +
    path('M66 59Q28 21 55 10Q75 1 84 19Q90 33 66 59Z', pink) +
    dot(66, 26, 8, milk),
  bridge:
    path('M6 76Q50 23 94 76M6 80h88M22 30v50M78 30v50M22 30Q49 69 78 30', 'none', violet, 7) +
    path('M22 18l26 7-26 9z', pink) +
    path('M78 18l-21 6 21 8z', gold) +
    path('M9 85q9 8 19 0t21 0t21 0t20 0', 'none', blue, 6),
  puzzles: path('M16 33h19Q23 9 48 9t12 24h21v18Q57 39 57 62t24 11v16H18V71Q-7 81 6 54q4-9 10-3z', mint) + eyes(35, 58),
  offline:
    box(36, 7, 28, 22, 10, milk) +
    box(7, 47, 86, 39, 10, blue) +
    box(16, 16, 68, 78, 20, mint) +
    box(23, 58, 54, 29, 8, gold) +
    path('M24 69h52M64 70v7') +
    path('M50 24v24m-11-10 11 11 11-11', 'none', violet, 6),
  cinema:
    box(9, 33, 82, 55, 10, pink) +
    box(9, 33, 82, 15, 3, violet) +
    path('M17 46l9-11m10 11 9-11m10 11 9-11m10 11 9-11', 'none', milk, 6) +
    '<g transform="rotate(-16 10 34)">' +
    box(9, 18, 82, 15, 4, violet) +
    path('M17 20l9 11m10-11 9 11m10-11 9 11m10-11 9 11', 'none', gold, 6) +
    '</g>' +
    path('M43 56v24l20-12Z', milk, violet, 3) +
    glint(80, 71, gold),
  compiler:
    pins(violet, 9) +
    pins(gold, 4) +
    box(17, 17, 66, 66, 11, mint) +
    box(25, 25, 50, 50, 8, violet) +
    path('M40 40 31 50l9 10m20-20 9 10-9 10m-7-24-6 28', 'none', milk, 5) +
    dot(72, 73, 4, gold),
  xray:
    box(16, 12, 68, 76, 11, blue) +
    box(22, 18, 56, 64, 7, violet) +
    path('M33 35h9m7 0h15M36 50h26m-8 0v15H43m21 0h2', 'none', mint, 5) +
    path('M11 45h78v9H11z', pink) +
    path('M16 49h68', 'none', milk, 2),
  playground:
    path('M38 16v24L13 75q-6 13 10 13h54q15 0 9-13L62 40V16z', milk) +
    path('M30 53q9-6 20 0t20 0l16 22q6 13-9 13H23q-16 0-10-13z', mint) +
    box(32, 10, 36, 11, 5, gold) +
    eyes(50, 68) +
    dot(72, 29, 6, pink) +
    dot(84, 13, 4, blue, 'none'),
  mutations:
    path('M28 14q0 26 22 36t22 36M72 14q0 26-22 36T28 86', 'none', violet, 14) +
    path('M28 14q0 26 22 36t22 36', 'none', pink, 7) +
    path('M72 14q0 26-22 36T28 86', 'none', blue, 7) +
    bolt,
  museum:
    path('M19 78V46a31 31 0 0 1 62 0v32z', '#c8f7ff') +
    dot(50, 12, 6, gold) +
    `<g transform="translate(9 5) scale(.82)">${bug}</g>` +
    box(11, 74, 78, 13, 5, gold) +
    path('M28 42q0-9 9-14', 'none', 'white', 5),
  duels: sword + `<g transform="translate(100) scale(-1 1)">${sword.replace(blue, mint)}</g>` + glint(49, 16, gold),
  academy:
    path('M12 79h76v10H12z', pink) +
    box(12, 61, 73, 19, 6, milk) +
    path('M20 70h58M82 34v25', 'none', violet, 5) +
    path('M26 31v21q19 15 47 0V31', blue) +
    path('M7 29 50 9l43 20-43 19z', mint) +
    path('M50 28l33 4v20', 'none', violet, 4) +
    dot(83, 54, 6, gold),
  explorer:
    box(30, 11, 54, 71, 7, gold) +
    box(36, 18, 42, 59, 5, milk) +
    path('M45 31h22M48 43h19M48 55h13') +
    `<g transform="translate(66 22) scale(-.76 .76)">${lens}${path('M30 41l7 7 14-17', 'none', '#0f6f63', 6)}</g>`,
  projects:
    path('M28 72V24m0 43q2-12 26-16t18-25', 'none', violet, 13) +
    path('M28 72V24m0 43q2-12 26-16t18-25', 'none', milk, 6) +
    dot(28, 78, 12, mint) +
    dot(28, 21, 12, pink) +
    dot(72, 21, 12, gold),
  daily:
    box(13, 20, 74, 66, 10, milk) +
    path('M13 38v-9q0-9 10-9h54q10 0 10 10v8z', pink) +
    path('M29 12v15m42-15v15', 'none', violet, 7) +
    check,
  break:
    path('M14 13h33l-7 31 14 6-26 35H14zM60 13h23l7 8v64H44l24-39-15-8z', milk) +
    path('M22 25h11m36 3h10M21 36h9m40 40h10') +
    path('M8 57l9 3M5 72l13-3m61-25 11-2m-9 13 12 4', 'none', gold, 5),
  fix:
    path('M55 15q10-8 22-3L61 28l11 11 16-16q6 25-18 29H59L28 86Q14 96 10 78l36-38q-3-15 9-25z', blue) +
    dot(23, 76, 4, milk) +
    path('M15 22h19m-9-10v20m38 42h20M73 64v20', 'none', gold, 6),
  detective: lens + eyes(40, 39),
  passport:
    box(20, 10, 63, 80, 8, gold) +
    box(16, 8, 62, 78, 8, mint) +
    dot(47, 44, 19, milk) +
    path('M28 44h38m-19-19q-17 19 0 38 17-19 0-38M32 73h30'),
};
export function sticker(key, angle = -9) {
  if (!Object.hasOwn(art, key)) throw new Error('Missing picture for ' + key);
  return `<g stroke-linecap="round" stroke-linejoin="round">${turn(angle, art[key])}${glint(9, 20)}${glint(90, 73)}${glint(80, 8, gold)}</g>`;
}
export const badgeArt = (key) =>
  `<svg class="sticker" aria-hidden="true" viewBox="-4 -5 109 111">${sticker(key)}</svg>`;
