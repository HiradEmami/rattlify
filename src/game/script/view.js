// Where everything is in the picture, for every size of screen.
//
// The road runs from the horizon down to the bridge. `progress` says how far somebody is on it:
// 0 at the horizon, 1 at the bridge, 1.5 at the lower edge of the picture. `lane` is -1, 0 or 1, from left to right.
const view = { width: 0, height: 0 };

// Screens come in three shapes. The numbers are shares of the width, the height or the length of the road.
const SHAPES = {
  // a phone held upright
  tall: { horizon: 0.3, underSign: 60, bridge: 0.76, roadWidth: 0.86, widthToLength: 1.5, runner: 0.33 },
  // a tablet or a computer
  wide: { horizon: 0.34, underSign: 74, bridge: 0.79, roadWidth: 0.62, widthToLength: 1.7, runner: 0.33 },
  // a phone on its side: the sign stands to the left of the road
  low: { horizon: 0.3, bridge: 0.85, roadWidth: 0.55, widthToLength: 2, runner: 0.44 },
};
const LARGEST_RUNNER = 170; // pixels

function shapeOf(width, height) {
  if (height <= 540 && width > height) return 'low';
  return width < 700 ? 'tall' : 'wide';
}

// y of the far end of the road. It begins below the sign, or below the title, but not too far down.
function horizonFor(shape, height, signEnd) {
  const usual = height * SHAPES[shape].horizon;
  if (shape === 'low') return usual;
  const onTitle = game.mode === 'title';
  const underSign = signEnd + (onTitle ? 34 : SHAPES[shape].underSign);
  return Math.min(Math.max(usual, underSign), height * (onTitle ? 0.56 : 0.44));
}

// signEnd: y where the sign or the title at the top ends
function layout(signEnd = 0) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!width || !height) return;

  const shape = shapeOf(width, height);
  const share = SHAPES[shape];
  const low = shape === 'low';
  const pixelRatio = Math.min(devicePixelRatio || 1, 2);

  const horizon = Math.round(horizonFor(shape, height, signEnd));
  const bridge = Math.round(height * share.bridge);
  const roadLength = bridge - horizon;
  const roadWidth = Math.min(width * share.roadWidth, roadLength * share.widthToLength);
  const middle = low ? clamp(width - roadWidth * 0.58 - 6, width * 0.6, width * 0.68) : width * 0.5;
  const roadEdge = middle + roadWidth * 0.58;
  const runnerSize = Math.min((roadWidth / 3) * 0.94, roadLength * share.runner, LARGEST_RUNNER);

  Object.assign(view, {
    width,
    height,
    pixelRatio,
    low,
    tall: shape === 'tall',
    signEnd,
    horizon, // y of the far end of the road
    bridge, // y where the road ends and the bridge begins
    roadWidth, // at the bridge
    middle, // x of the middle of the road
    runnerSize, // how tall a runner is at the bridge, in pixels
    unit: runnerSize / 58, // runners are drawn 58 units tall. One unit is so many pixels.
  });

  canvas.width = Math.round(width * pixelRatio);
  canvas.height = Math.round(height * pixelRatio);
  forgetSprites();
  forgetGround();

  // The stylesheet puts the sky, the sign and Ra in the right places
  root.style.setProperty('--horizon', `${view.horizon}px`);
  root.style.setProperty('--bridge', `${view.bridge}px`);
  root.style.setProperty('--road-middle', `${view.middle}px`);
  root.style.setProperty('--road-edge', `${Math.round(roadEdge)}px`);
  root.classList.toggle('low', low);
  root.classList.toggle('side', !low && width - roadEdge > 290); // enough room for Ra next to the road
  root.classList.toggle('dark', isDark());
}

// Things far away are half as large as those at the bridge
const depth = (progress) => 0.5 + 0.5 * progress;
const yAt = (progress) =>
  progress <= 1
    ? mix(view.horizon, view.bridge, progress)
    : view.bridge + ((view.height - view.bridge) * (progress - 1)) / 0.5;
const xAt = (lane, progress) => view.middle + ((lane * view.roadWidth) / 3) * depth(progress);
const halfRoadAt = (progress) => view.roadWidth * depth(progress) * 0.53;

// After half of its time a runner isn't half way: it starts slowly and seems to come closer faster and faster
const progressAfter = (time) => (time < 1 ? Math.pow(Math.max(time, 0), 1.2) : time);

/* ---------- day and night ---------- */
const DAY = {
  field: ['#5a90df', '#3d75cf', '#1f55b8'],
  roadside: '#174699',
  road: ['#d3e8fd', '#93c1f4'],
  strip: '#ffd98f',
  paint: '#7a4a08',
  stones: ['#5a90df', '#143f94'],
  canyon: ['#17489f', '#0e2f78', '#081c50'],
  edge: '#6ea0e6',
  river: '#0b276a',
};
const NIGHT = {
  field: ['#4a3791', '#37276f', '#21154f'],
  roadside: '#1a103f',
  road: ['#a9a0ea', '#7168c4'],
  strip: '#e2a950',
  paint: '#3b1c06',
  stones: ['#5a48a8', '#170d38'],
  canyon: ['#241757', '#150c38', '#090419'],
  edge: '#7a6bd0',
  river: '#0d0624',
};

// The course has a switch for the theme. Without it the game does what the computer does.
const nightOutside = matchMedia('(prefers-color-scheme:dark)');
const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : nightOutside.matches);
const colours = () => (isDark() ? NIGHT : DAY);
nightOutside.addEventListener?.('change', () => {
  forgetGround();
  root.classList.toggle('dark', isDark());
});

/* ---------- fonts ---------- */
// They are named once, in the stylesheet. A language with other letters can bring its own.
const fontNamed = (name) => getComputedStyle(root).getPropertyValue(name).trim();
const TITLE_FONT = fontNamed('--head');
const NUMBER_FONT = fontNamed('--bib');
const CODE_FONT = fontNamed('--mono');
const titleFont = (pixels) => `400 ${pixels}px ${TITLE_FONT}`;
const numberFont = (pixels) => `900 ${pixels}px ${NUMBER_FONT}`;
const codeFont = (pixels) => `500 ${pixels}px ${CODE_FONT}`;
