// Each shot can be reconstructed from a timestamp, including the direction
// of the train wheels, the height of a jump and the position of every plank.
function projection(svg, id) {
  const one = (s) => svg.querySelector('.' + s);
  const list = (s) => Array.from(svg.querySelectorAll('.' + s));
  const transform = (el, x, y, angle = 0, k = 1) =>
    el.setAttribute('transform', `translate(${x} ${y}) rotate(${angle}) scale(${k})`);
  const opacity = (el, n) => (el.style.opacity = bound(n));
  const ease = (x) => {
    const t = bound(x);
    return t * t * (3 - 2 * t);
  };
  const hop = (x) => 4 * bound(x) * (1 - bound(x));
  const set = (el, text) => {
    if (el.textContent !== text) el.textContent = text;
  };
  const actor = one('ra-actor'),
    face = one('w'),
    body = one('bod'),
    tail = one('tail');
  const glints = list('spark'),
    motes = list('mote'),
    planks = list('plank');
  const sky = one('haze'),
    hills = one('mountains');
  function outlaw(p, t) {
    const show = ease((p - 1) * 3),
      hide = ease((p - 3.7) * 3),
      caught = ease((p - 4) * 2.5);
    const b = hop((p - 2) * 1.6);
    transform(one('outlaw'), 0, -18 * b + 395 * caught, Math.sin(t * 2.7) * 4 + 72 * caught, 1 + 0.09 * b);
    opacity(one('outlaw'), 1 - caught);
    opacity(one('verdict'), ease((p - 4.4) * 3));
    transform(one('verdict'), 0, 0, -5, 1.3 - 0.3 * ease((p - 4.4) * 3));
    opacity(one('rule'), show - hide);
    transform(one('rule'), 0, -132 * (1 - show + hide));
    set(one('rule').querySelector('text'), p < 2 ? '≥ 3    ≥ 7' : p < 2.5 ? '42 ≥ 3' : p < 3 ? '42 ≥ 7' : '∈ { 3, 7 }');
    transform(one('token3'), -28 * caught, -37 * hop((p - 0.15) * 2), -12 * caught, 1 - 0.16 * caught);
    opacity(one('token3'), 1 - 0.5 * caught);
    transform(one('token7'), 57 * caught, -43 * hop((p - 0.42) * 2) - 32 * caught, 6 * caught, 1 + 0.24 * caught);
    transform(actor, 11 * b, -17 * b, 0);
  }
  function firefly(p, t) {
    const enter = ease((p - 1) * 1.55),
      escape = ease((p - 1.8) * 6);
    const block = ease((p - 2) * 2),
      leave = ease((p - 4.76) * 1.12);
    const visit = one('visitor');
    transform(
      visit,
      350 + 310 * enter - 175 * escape + 175 * block + 166 * leave,
      207 - 158 * enter + 183 * ease((p - 1.45) * 3) - 159 * escape - 7 * block + 184 * leave + 10 * Math.sin(t * 3),
      0,
      1.68,
    );
    opacity(visit, 1 - ease((p - 1.65) * 10) + ease((p - 1.98) * 9));
    const lift = ease((p - 0.8) * 4) - ease((p - 1.63) * 4);
    transform(one('lid'), -165 * lift, -26 * lift, -14 * lift);
    set(one('dial'), p < 1.6 ? '254' : '255');
    opacity(one('limit'), ease((p - 2.2) * 2));
    set(one('limit').querySelector('text'), p < 4 ? '256 > 255' : 'n < 255');
    transform(one('limit'), 0, Math.sin(2 * t) * 4);
    for (const [i, m] of motes.entries()) {
      transform(m, 15 * Math.sin(t * 1.1 + i * 3), 16 * Math.cos(t * 1.7 + i * 4));
      opacity(m, 0.68 + 0.31 * Math.sin(t * 3 + i));
    }
  }
  function bridge(p, t) {
    const starts = [2, 2.4, 2.8, 4, 4.52];
    let count = 0;
    for (const [i, el] of planks.entries()) {
      const drop = bound((p - starts[i]) / 0.18);
      const y = -344 * (1 - drop * drop);
      transform(el, 0, y, 16 * (1 - drop));
      if (drop === 1) count++;
    }
    set(one('dial'), 'i = ' + count);
    transform(one('ripples'), Math.sin(t * 0.79) * 43, 0);
    const walk = ease((p - 5) * 1.15);
    transform(actor, 660 * walk, -10 * Math.abs(Math.sin(walk * 9 * Math.PI)));
    const stride = Math.sin(walk * 9 * Math.PI) * 4;
    for (const [i, foot] of list('ft').entries()) transform(foot, i ? stride : -stride, 0);
    for (const [i, leg] of list('leg').entries())
      leg.setAttribute('transform', `rotate(${(i ? 1 : -1) * stride * 4} ${i ? 6 : -5} -13)`);
  }
  function ticket(p, t) {
    const moved = ease((p - 1) * 1.55) - ease((p - 3) * 1.9);
    const look = ease((p - 3.85) * 2.8) - ease((p - 4.7) * 3.3);
    const board = ease((p - 5) * 2),
      depart = ease((p - 5.3) * 1.4);
    transform(
      one('pass'),
      347 + 248 * moved + 81 * look,
      -95 * hop((p - 1) * 1.55) - 86 * hop((p - 3) * 1.9) + 269 + 6 * Math.sin(2 * t) - 110 * board,
      14 * moved - 7,
      1 - 0.8 * board,
    );
    opacity(one('pass'), 1 - board);
    opacity(one('look'), look);
    transform(one('look'), -50 * look, 6 * Math.sin(3 * t));
    transform(one('ts-actor'), -47 * look, -18 * hop((p - 1.4) * 3));
    transform(actor, 41 * board - 980 * depart, -160 * board - 15 * hop((p - 2) * 2), 0, 1 - 0.68 * board);
    transform(one('train'), -980 * depart, 0);
    for (const wheel of list('wheel')) transform(wheel, 0, 0, -1003 * depart);
  }
  const pose = { outlaw, firefly, bridge, ticket }[id];
  return (frame, still) => {
    const { index: n, fraction } = frame;
    const p = n + (still ? 0.87 : fraction);
    const t = still ? n : frame.second;
    if (sky) transform(sky, (t * 3) % 180, 0);
    transform(hills, Math.sin(t / 6) * 10, 0);
    for (const [j, g] of glints.entries()) transform(g, 0, 0, t * 12 + j * 32, 1 + 0.23 * Math.sin(t * 3 + j));
    transform(body, 0, 0.53 * Math.sin(3 * t), 0.8 * Math.sin(2 * t));
    tail.setAttribute('transform', `rotate(${Math.sin(t * 4) * 6} -12 -15)`);
    const startled = n === 2 && id !== 'bridge';
    face.dataset.eye = !still && t % 3.77 > 3.61 ? 'shut' : startled ? 'wide' : 'open';
    face.dataset.m = startled ? 'o' : 'smile';
    pose(p, t);
  };
}
