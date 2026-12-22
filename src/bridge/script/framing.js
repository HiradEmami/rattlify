// Fits the scenes into the window: side by side on wide screens, one that fills the screen on small ones.
const fromTheRight = document.documentElement.dir === 'rtl';

function frame(scene) {
  const width = scene.figure.clientWidth;
  const height = scene.figure.clientHeight;
  if (!width || !height) return;

  let scale; // pixels for one unit of the drawing
  let left; // the place in the drawing at the left edge
  let bridgeY; // how far down the bridge is, in pixels
  if (!small.matches) {
    scale = width / 322;
    left = -22;
    bridgeY = Math.min(height * 0.54, Math.max(150 * scale + 8, height - 150 - 84 * scale));
  } else {
    const titleEnd = scene.title.offsetTop + scene.title.offsetHeight;
    const upright = width <= 640 && height > 320;
    if (upright) {
      scale = Math.min(width / 322, (height - titleEnd - 64) / 232);
      left = 139 - width / scale / 2;
      bridgeY = Math.min(titleEnd + 10 + 146 * scale, height - 172);
    } else {
      scale = Math.min(width / 400, (height - titleEnd * 0.5 - 24) / 262, 2.6);
      // the bridge on one side, the words on the other, where a reader begins
      left = fromTheRight ? -22 : 304 - width / scale;
      bridgeY = Math.min(titleEnd * 0.5 + 10 + 152 * scale, height - 100 * scale - 14);
    }
  }
  scene.svg.setAttribute('viewBox', `${left} ${-bridgeY / scale} ${width / scale} ${height / scale}`);
}

function layout() {
  scenes.forEach(frame);
  if (small.matches) {
    placeScenes();
    markFace(scenes.indexOf(current));
    return;
  }
  scenes.forEach((scene) => {
    scene.figure.style.cssText = '';
    scene.sky.style.transform = '';
    scene.mountains.style.transform = '';
  });
}
const sendUnseen = () => scenes.filter((scene) => !scene.seen).forEach((scene) => send(scene, DELAY[scene.key]));

scenes.forEach(park);
layout();
new ResizeObserver(layout).observe(stage);
document.fonts?.ready.then(layout);
small.addEventListener('change', () => {
  layout();
  if (!small.matches) sendUnseen();
});

// The walkers set off when you can see them
const firstLook = new IntersectionObserver(
  ([entry]) => {
    if (!entry.isIntersecting) return;
    firstLook.disconnect();
    if (small.matches) arrive(scenes.indexOf(current));
    else scenes.forEach((scene) => send(scene, DELAY[scene.key]));
  },
  { threshold: 0.4 },
);
firstLook.observe(stage);
