// All layers share a 512-unit artboard. Both downloads use the exact preview drawing.
const ink = '#31143f',
  paper = '#fffbec',
  gold = '#ffce42',
  aqua = '#57eccb',
  pink = '#ff629d';
const palettes = [
  ['#f53380', '#bd155e', '#ff8bb3'],
  ['#ff843d', '#cf4438', '#ffd084'],
  ['#ffca3c', '#e78422', '#ffef91'],
  ['#35dcb7', '#128e91', '#adffdf'],
  ['#51bcff', '#4464d0', '#bbf6ff'],
  ['#b789ff', '#7652c8', '#f0c2ff'],
  ['#ff9bbd', '#e6578a', '#ffdfdf'],
  ['#655879', '#44355d', '#afa2c9'],
];
const path = (d, c = 'none', w = 7, s = ink) => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
const flat = (d, c) => path(d, c, 0);
const dot = (x, y, r, c, w = 0) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${ink}" stroke-width="${w}"/>`;
const group = (transform, art) => `<g transform="${transform}">${art}</g>`;
const spark = (x, y, size, c = paper) =>
  group(`translate(${x} ${y}) scale(${size / 20})`, flat('M0-22Q3-3 19 0Q3 3 0 22Q-3 3-19 0Q-3-3 0-22', c));
const star = (x, y, r, c = gold, w = 3) =>
  group(`translate(${x} ${y}) scale(${r / 20})`, path('M0-20 6-7 20-5 10 5 13 19 0 12-13 19-10 5-20-5-6-7Z', c, w));
const stroke = (d, w, c = ink) => path(d, 'none', w, c);
const tube = (d, w, c) => stroke(d, w + 13) + stroke(d, w, c);
const folds = stroke('M169 146Q249 130 346 146', 15, '#70364b');
function hat(i) {
  switch (i) {
    case 0:
      return group(
        'rotate(-6 256 154)',
        path('M159 156Q154 37 220 65Q247 79 269 65Q333 32 352 156Z', '#f4ac52') +
          flat('M276 67Q332 45 348 151L300 149Q311 74 276 67', '#c16a3b') +
          stroke('M182 107Q186 84 203 85', 9, '#ffde87') +
          stroke('M225 93Q247 106 270 91', 6, '#a45234') +
          folds +
          path('M162 125Q250 111 345 126L351 155H160Z', '#8a3853') +
          path(
            'M96 128C146 162 185 128 257 141S350 159 406 127Q445 109 414 154C369 218 297 179 250 177S121 211 83 152Q56 99 96 128Z',
            '#ffbf61',
          ) +
          flat('M95 149Q149 182 239 156Q331 189 406 154C372 210 298 175 249 173S123 205 95 149', '#d88040') +
          stroke('M124 154Q145 160 174 154', 6, '#ffe095') +
          dot(252, 140, 27, '#eb7733', 5) +
          star(252, 139, 23, '#ffe976', 3),
      );
    case 1:
      return group(
        'rotate(-6 256 150)',
        path('M156 167Q251 13 356 44Q312 68 333 158Z', '#7656db') +
          flat('M345 46Q291 63 283 159H330Q311 66 345 46', '#523eb0') +
          path('M175 137Q251 117 325 133L331 155H167Z', pink) +
          path('M105 155Q239 124 391 158Q449 188 269 184Q42 197 105 155Z', '#9474ff') +
          star(349, 55, 26) +
          star(259, 95, 21) +
          spark(294, 74, 10) +
          spark(222, 119, 10) +
          dot(240, 145, 12, gold, 5),
      );
    case 2:
      return group(
        'rotate(5 260 121)',
        path('M163 105V175Q252 150 351 174V99Z', '#473570') +
          path('M83 100 252 42 423 103 252 155Z', '#785599') +
          stroke('M123 101 243 62', 7, '#b795db') +
          tube('M252 96 377 119V183', 6, gold) +
          dot(252, 96, 12, gold, 5) +
          path('M377 163Q359 174 361 202H393Q395 175 377 163Z', gold, 6) +
          dot(377, 165, 10, '#ff9550', 5),
      );
    case 3:
      return (
        tube('M126 229C124 66 383 66 385 229', 21, '#8563ec') +
        stroke('M153 153Q183 122 217 118', 7, '#e6d9ff') +
        [133, 378]
          .map((x) =>
            group(
              `translate(${x} 242)`,
              path('M0-47Q24-47 24-26V31Q22 52 0 48Q-29 44-29 0T0-47Z', '#614cb3') +
                dot(-2, 0, 20, aqua, 5) +
                stroke('M-8 4V-5M0 10V-11M8 5V-5', 4),
            ),
          )
          .join('')
      );
    case 4:
      return group(
        'rotate(-8 256 150)',
        path('M164 166 144 77 207 117 252 51 300 116 368 76 349 166Z', gold) +
          flat('M161 128 214 141 251 107 294 140 355 124 346 163H167Z', '#ff9d28') +
          path('M164 148Q260 131 350 148V172Q251 158 164 172Z', '#ffda52') +
          [dot(144, 77, 12, pink, 6), dot(252, 51, 14, pink, 6), dot(368, 76, 12, pink, 6)].join('') +
          path('M253 105 274 130 253 155 232 130Z', aqua, 6) +
          spark(247, 125, 8),
      );
    default:
      return '';
  }
}
function mood(i) {
  const eye = (x, y) =>
    dot(x, y, 36, 'white', 6) +
    dot(x + 5, y + 4, 23, ink) +
    dot(x - 2, y - 6, 8, 'white') +
    dot(x + 13, y + 11, 4, 'white');
  const up = 'M184 244Q214 200 240 244M279 244Q307 201 334 244';
  const eyes = [
    eye(211, 231) + eye(303, 231),
    stroke('M183 243Q206 208 239 238', 12) + eye(303, 231),
    star(210, 234, 37, '#ffed59', 4) + star(304, 234, 37, '#ffed59', 4) + spark(201, 231, 11) + spark(295, 231, 11),
    path(
      'M171 215Q212 206 249 216Q253 267 212 264Q177 265 171 215ZM267 216Q301 207 344 215Q340 265 303 264Q265 267 267 216Z',
      '#412c63',
    ) +
      stroke('M250 224Q258 218 267 224', 10) +
      stroke('M193 244 211 225M211 247 224 233M287 244 305 225M305 247 318 233', 7, '#9af6f3'),
    stroke(up, 13),
    stroke('M182 228Q210 261 238 228M278 228Q306 261 334 228', 10),
  ][i];
  const grin =
    path('M229 274Q256 280 285 274Q281 307 257 307Q234 307 229 274Z', ink, 6) +
    flat('M237 291Q254 281 276 292Q258 317 237 291', pink);
  return (
    eyes +
    (i === 5
      ? dot(256, 284, 12, ink) + dot(266, 276, 12, '#bceaff', 4)
      : i === 3
        ? stroke('M236 279Q256 299 279 274', 9)
        : i === 4
          ? group('translate(-65 -64) scale(1.25 1.22)', grin)
          : grin)
  );
}
function suit(i) {
  const shirt = 'M150 306Q255 338 362 306L361 352Q357 405 300 405H209Q151 403 150 352Z';
  switch (i) {
    case 0:
      return (
        path('M167 306Q135 289 112 309L138 321 111 337Q146 355 168 329Z', '#088790') +
        path('M147 299Q260 336 365 299L355 327 262 382 156 328Z', aqua) +
        stroke('M181 329 262 367 333 329', 5, '#098f88') +
        star(262, 343, 15, gold, 4)
      );
    case 1:
      return (
        path(shirt, '#7655df') +
        path('M144 301Q138 339 255 341Q372 338 368 301Q259 330 144 301Z', '#b096ff') +
        path('M203 401 220 373H292L311 401Z', '#937aff', 5) +
        stroke('M228 339V361M282 339V361', 6, paper)
      );
    case 2:
      return (
        path(shirt, paper) +
        path('M202 319 249 393 254 323M310 319 264 393 259 323', aqua, 5) +
        path('M196 308 174 335 205 344 190 354 252 403ZM314 308 336 335 305 344 320 354 260 403Z', '#daecff', 5) +
        dot(325, 365, 14, pink, 5) +
        stroke('M318 365H332M325 358V372', 5, paper)
      );
    case 3:
      return (
        path(shirt, '#483770') +
        path('M170 300 257 354 341 300 353 327 257 394 158 327Z', gold) +
        stroke('M176 318 257 373 336 318', 6, '#ef8633')
      );
    case 4:
      return (
        path('M149 352H180V303L210 310V336H301V310L331 303V352H362Q359 405 302 405H208Q152 405 149 352Z', '#488ae0') +
        dot(196, 345, 9, gold, 4) +
        dot(316, 345, 9, gold, 4) +
        path('M226 354H286Q286 392 256 392T226 354Z', '#82cdff', 5)
      );
    default:
      return '';
  }
}
function prop(i, c) {
  const hand = dot(400, 337, 19, c, 7);
  return [
    path(
      'M390 296C381 280 363 259 377 251Q386 246 396 260Q390 238 404 237Q416 236 418 260Q425 241 436 248Q447 255 435 277Q449 266 455 277Q462 292 423 309Q404 317 390 296Z',
      c,
    ) + stroke('M443 224 453 214M456 245 475 239M421 216 424 202', 7),
    group(
      'rotate(10 409 295)',
      path('M372 237H452Q459 237 459 244V356H364V244Q364 237 372 237Z', '#bb7349') +
        path('M375 248H447V344H375Z', paper, 4) +
        path('M393 256V231H429V256Z', gold, 5) +
        stroke('M387 274H432M387 288H419', 6) +
        stroke('M393 312 405 322 430 301', 8, '#008974'),
    ) + dot(373, 335, 15, c, 6),
    tube('M392 366 430 251', 12, '#8255cb') + star(430, 248, 43, '#ffdb4b') + spark(425, 238, 11) + hand,
    path('M427 280Q478 270 458 311L430 322Z', '#f78737') +
      path('M365 274H443L437 328Q434 352 401 352Q372 351 370 329Z', '#ffb438') +
      star(404, 308, 15, paper, 3) +
      stroke('M386 257Q379 247 388 235M408 256Q421 245 410 230', 7, paper) +
      dot(373, 331, 15, c, 6),
    path('M389 249Q345 224 366 272L399 290M437 249Q481 224 460 272L427 290Z', '#ffac30', 6) +
      path('M380 232H446Q445 288 422 296V323L446 333V347H379V333L403 323V296Q381 289 380 232Z', gold) +
      star(413, 261, 16, paper, 3) +
      dot(383, 339, 15, c, 6),
    tube('M395 354Q434 303 416 254', 10, '#26c889') +
      path('M414 318Q420 283 461 288Q449 321 414 318Z', aqua, 6) +
      Array.from({ length: 6 }, (_, j) => group(`rotate(${j * 60} 414 253)`, dot(414, 226, 18, paper, 5))).join('') +
      dot(414, 253, 21, gold, 6) +
      hand,
  ][i];
}
function figure([color, h, face, outfit, item]) {
  const [c, shade, light] = palettes[color];
  const boot = (x) =>
    group(
      `translate(${x} 0)`,
      tube('M0 386V431', 23, shade) +
        path('M-16 428Q-15 408 9 415L28 424Q39 432 30 447H-19Z', '#704056') +
        stroke('M-14 437H30', 5, '#edad6c'),
    );
  const tail =
    tube('M191 368Q87 403 77 310', 30, shade) +
    group(
      'rotate(-20 77 310)',
      path('M57 273V252Q77 214 96 252V273Z', '#ffea80') +
        path('M54 291Q39 254 76 260Q112 255 99 292Z', '#ffb92c') +
        path('M49 307Q31 277 76 282Q116 276 105 307Q83 331 49 307Z', gold) +
        stroke('M63 295H72M63 271H70', 6, paper),
    );
  const body =
    path('M148 249C143 95 359 93 363 241L365 328Q365 407 297 407H215Q147 407 147 339Z', c, 9) +
    flat('M160 205C173 147 246 130 289 153Q183 156 160 242Z', light) +
    flat('M351 210C372 341 323 386 242 387Q179 384 153 339Q153 402 218 402H300Q362 404 360 328L358 245Z', shade) +
    [186, 326]
      .map((x) =>
        group(
          `translate(${x} 274)`,
          flat('M-21 0a21 12 0 1 0 42 0a21 12 0 1 0-42 0', '#ff89a1') + stroke('M-6-3-9 3M5-3 2 3', 4, paper),
        ),
      )
      .join('');
  const arm = item === 0 ? 'M345 331Q397 353 410 292' : 'M346 335Q363 357 395 337';
  return (
    tail +
    boot(199) +
    boot(293) +
    tube(arm, 28, c) +
    body +
    mood(face) +
    suit(outfit) +
    tube('M158 322Q122 339 157 365', 28, c) +
    dot(163, 362, 20, c, 7) +
    stroke('M151 356 155 352', 5, light) +
    hat(h) +
    prop(item, c)
  );
}
const skies = [
  ['#ff964c', '#ffdf81'],
  ['#332476', '#b978e7'],
  ['#48cceb', '#beffef'],
  ['#85bcea', '#fff1d2'],
  ['#ffaece', '#ff7590'],
];
function backdrop(i) {
  if (i === 5) return '';
  const [top, bottom] = skies[i];
  const sky = `<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs><rect width="512" height="512" fill="url(#sky)"/>`;
  const cloud = (x, y) =>
    group(
      `translate(${x} ${y})`,
      flat('M-80 0Q-78-24-54-17Q-44-44-15-34Q-3-78 30-45Q62-57 67-22Q100-19 108 0Z', '#fff2c2'),
    );
  const cactus = (x, y, k) =>
    group(
      `translate(${x} ${y}) scale(${k})`,
      stroke('M0 0V-101M0-34Q-36-32-31-68M0-58Q27-58 27-85', 17, '#863957') + stroke('M-4-86V-101', 4, '#ce5c51'),
    );
  const pine = (x, y, k) =>
    group(
      `translate(${x} ${y}) scale(${k})`,
      flat('M0-147-35-90H-21L-48-41H-29L-56 0H55L28-41H44L20-90H32Z', '#18685e'),
    );
  const ground = [
    dot(403, 94, 83, '#ffdc76') +
      dot(403, 94, 64, '#fff2a1') +
      cloud(12, 104) +
      cloud(485, 174) +
      flat(
        'M0 304V163H42L58 227H75L83 193H125L136 258L264 292L415 224L428 198H447L459 191H503L512 214V410H0Z',
        '#f58447',
      ) +
      flat('M0 274L37 274L45 236H54L69 302L97 303L135 350L339 353L386 277H441L461 246H512V472H0Z', '#d45746') +
      flat('M0 322Q273 418 512 316V512H0Z', '#ffae4e') +
      flat('M0 415Q177 351 512 417V512H0Z', '#ffcb67') +
      cactus(35, 438, 0.87) +
      cactus(472, 418, 0.76) +
      flat('M0 420Q114 434 173 512H0ZM512 403Q439 413 356 512H512Z', '#cd5444') +
      flat('M0 455Q94 463 112 512H0ZM512 432Q466 459 410 512H512Z', '#813753'),
    flat('M402 37A58 58 0 1 0 476 115Q384 137 402 37', '#ffe391') +
      Array.from({ length: 43 }, (_, j) => dot((j * 59) % 512, (j * 131) % 337, 1 + (j % 4), '#f1daff')).join('') +
      flat('M0 293 89 195 184 307 394 296 461 181 512 219V512H0Z', '#7451b6') +
      flat('M0 348Q243 415 512 318V512H0Z', '#473179') +
      flat('M0 391Q117 506 512 390V512H0Z', '#9877eb') +
      cactus(465, 453, 0.72),
    dot(431, 107, 68, '#fff08c') +
      cloud(20, 163) +
      cloud(487, 189) +
      flat('M0 327Q56 185 177 283L396 283Q456 166 512 236V512H0Z', '#1bb196') +
      flat('M0 312H512V512H0Z', '#15aeca') +
      flat('M0 384Q74 341 148 387T295 387T512 369V512H0Z', '#62f4de') +
      stroke('M16 336H80M447 367H482M9 398H45', 7, paper) +
      flat('M0 437Q230 373 512 447V512H0Z', '#ffda7c'),
    cloud(117, 123) +
      cloud(480, 108) +
      flat('M0 204 95 59 243 254 417 79 512 231V512H0Z', '#6279a5') +
      flat('M41 142 95 59 159 143 96 122 82 141 68 123ZM346 154 417 79 479 178 426 142 390 156 392 134Z', paper) +
      flat('M0 249Q219 327 512 262V512H0Z', '#359586') +
      pine(24, 335, 1.3) +
      pine(488, 330, 1.5) +
      pine(421, 354, 1) +
      flat('M0 375Q289 420 512 351V512H0Z', '#adf0ac') +
      flat('M0 390Q126 420 182 512H0ZM512 376Q420 395 360 512H512Z', '#49be85'),
    Array.from({ length: 18 }, (_, j) =>
      group(`rotate(${20 * j} 256 256)`, flat('M256 256 201-136H272Z', '#ffdb83')),
    ).join('') +
      dot(256, 256, 216, '#ff9bb5') +
      dot(256, 256, 200, '#ffcc6c'),
  ][i];
  return (
    sky +
    ground +
    spark(72, 174, 23) +
    spark(50, 201, 10) +
    spark(450, 147, 21) +
    spark(471, 125, 9) +
    spark(399, 397, 19) +
    spark(102, 411, 15) +
    spark(116, 56, 14) +
    spark(328, 34, 11)
  );
}
function artwork(content, box = '0 0 512 512', size = 2048) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${box}" stroke-linecap="round" stroke-linejoin="round">${content}</svg>`;
}
export function portrait(look) {
  const art = figure(look);
  // Expand the silhouette behind the artwork like the white rim of a die-cut sticker.
  const rim = art
    .replace(/stroke="[^"]*"/g, 'stroke="white"')
    .replace(/stroke-width="([\d.]+)"/g, (_, n) => `stroke-width="${Number(n) + 18}"`);
  const floor = look[5] === 5 ? '' : '<ellipse cx="255" cy="447" rx="162" ry="25" fill="#331438" opacity=".23"/>';
  return artwork(
    '<title>Ra · Rattlify</title><metadata>Rattlify · © 2026 HiradEmami · https://hirademami.github.io/rattlify/ · CC BY 4.0 · https://creativecommons.org/licenses/by/4.0/</metadata>' +
      backdrop(look[5]) +
      floor +
      rim +
      art,
  );
}
export const asImage = (svg) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
export function sample(row, i) {
  switch (row) {
    case 0:
      return artwork(
        dot(24, 24, 19, palettes[i][0], 3) + stroke('M14 19Q15 15 21 14', 4, palettes[i][2]),
        '0 0 48 48',
        44,
      );
    case 1:
      if (i !== 5) return artwork(hat(i), i === 3 ? '92 38 328 328' : '67 -65 378 378', 56);
      break;
    case 2:
      return artwork(mood(i), '160 160 192 192', 52);
    case 3:
      if (i !== 5) return artwork(suit(i), '98 211 300 300', 60);
      break;
    case 4:
      return artwork(prop(i, pink), i === 0 ? '346 172 149 149' : '340 195 149 180', 48);
    case 5:
      if (i !== 5) return artwork(backdrop(i), undefined, 56);
      return '';
  }
  return artwork(dot(24, 24, 16, 'none', 3) + stroke('M13 35 35 13', 3), '0 0 48 48', 44);
}
