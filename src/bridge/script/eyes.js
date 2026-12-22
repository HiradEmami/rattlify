// Everybody on the page watches your finger or your mouse.
const visible = new Set(); // the drawings on the screen. Nobody else has to look
const visibility = new IntersectionObserver((entries) => {
  for (const { isIntersecting, target } of entries) {
    if (isIntersecting) visible.add(target);
    else visible.delete(target);
  }
});
// Every script calls this for its own new walkers
function watchWalkers(box) {
  const drawings = $$('svg', box).filter((svg) => $('.w', svg) && !svg.parentElement.closest('svg'));
  drawings.forEach((svg) => visibility.observe(svg));
}

let lookingAt = null; // [x, y] on the screen, or null for straight ahead
let nextLook = 0;
let restTimer = 0;

function moveEyes() {
  nextLook = 0;
  // first measure all, then move all. The other way round the browser has to calculate the page again for each of them
  const looking = [];
  for (const drawing of visible) {
    if (!drawing.isConnected) visible.delete(drawing);
    else for (const one of $$('.w', drawing)) looking.push({ one, box: lookingAt && one.getBoundingClientRect() });
  }
  for (const { one, box } of looking) {
    let x = 0;
    let y = 0;
    if (lookingAt) {
      const dx = lookingAt[0] - box.left - box.width / 2;
      const dy = lookingAt[1] - box.top - box.height * 0.45;
      const distance = Math.hypot(dx, dy) || 1;
      const reach = Math.min(1, distance / 70) * 1.9;
      x = (dx / distance) * reach;
      y = (dy / distance) * reach;
    }
    one.style.setProperty('--ex', `${x.toFixed(2)}px`);
    one.style.setProperty('--ey', `${y.toFixed(2)}px`);
  }
}

function lookAt(event) {
  if (still) return;
  lookingAt = event ? [event.clientX, event.clientY] : null;
  if (!nextLook) nextLook = touch ? setTimeout(moveEyes, 50) : requestAnimationFrame(moveEyes);
  clearTimeout(restTimer);
  if (!event) return;
  if (event.pointerType === 'mouse') moveSky(event);
  else restTimer = setTimeout(lookAt, 1100); // a finger goes away without a word
}

// On wide screens sky and mountains move a little against the mouse
function moveSky(event) {
  if (small.matches || !stage.contains(event.target)) return;
  const box = stage.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width - 0.5;
  const y = (event.clientY - box.top) / box.height - 0.5;
  scenes.forEach((scene) => {
    scene.sky.style.transform = `translate(${-x * 26}px,${-y * 14}px)`;
    scene.mountains.style.transform = `translateX(${-x * 9}px)`;
  });
}

addEventListener('pointermove', lookAt, { passive: true });
addEventListener('pointerdown', lookAt, { passive: true });
document.documentElement.addEventListener('pointerleave', () => lookAt());
watchWalkers(stage);
watchWalkers(cast);
