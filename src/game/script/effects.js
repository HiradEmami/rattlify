// Small things that fly through the picture. How they look: see EFFECTS in draw.js.
// Every effect has an age and a life in seconds. Those with a speed also have a weight, which pulls them down.

function addEffect(kind, life, more = {}) {
  game.effects.push({ kind, life, age: 0, ...more });
}

function addDust(x, y, count, colour) {
  if (lessMotion.matches) count = 3;
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * TAU + Math.random();
    const speed = 90 + Math.random() * 190;
    addEffect('dust', 0.3 + Math.random() * 0.3, {
      x,
      y,
      speedX: Math.cos(angle) * speed,
      speedY: Math.sin(angle) * speed,
      weight: 260,
      radius: (2 + Math.random() * 4) * view.unit ** 0.5,
      colour,
    });
  }
}

function addConfetti(count) {
  if (lessMotion.matches) count = 24;
  for (let i = 0; i < count; i++) {
    addEffect('paper', 4.5, {
      x: Math.random() * view.width,
      y: -20 - Math.random() * view.height * 0.5,
      speedX: (Math.random() - 0.5) * 60,
      speedY: 130 + Math.random() * 150,
      weight: 30,
      radius: 4 + Math.random() * 5,
      angle: Math.random() * 6,
      colour: randomOf(['#ffc633', '#ff5fa2', '#fff', '#3ddc84', '#8f55dc', '#ff8a1f']),
    });
  }
}

function moveEffects(dt) {
  for (const effect of game.effects) {
    effect.age += dt;
    if (effect.weight === undefined) continue;
    effect.speedY += dt * effect.weight;
    effect.x += effect.speedX * dt;
    effect.y += effect.speedY * dt;
  }
  game.effects = game.effects.filter((effect) => effect.age < effect.life);
}

/* ---------- words that fly up ---------- */
// Letters of Chinese, Japanese and Korean are wider than others
const lettersIn = (text) => [...text].reduce((sum, letter) => sum + (letter > '\u2e7f' ? 1.6 : 1), 0);
const halfWidth = (word) => word.letters * 6.5 * word.size;
const risenY = (word) => word.y - word.age * RISE;

// size: 1 is usual. Behind the title the game plays itself, and no words fly there.
function flyWord(text, x, y, colour, size = 1) {
  if (game.mode === 'title') return null;
  const word = { text: withFormulas(text), letters: lettersIn(text), x, y, colour, size, age: 0 };

  // Big words stay below the sign, and small ones on the road
  let highest = view.horizon + 56;
  if (size > 1) highest = view.low ? view.horizon * 0.72 : view.signEnd + 70;
  word.y = Math.max(y, highest);

  // If a young word is in the way, the new one starts above it, or below it if there is no room above
  let direction = -1;
  for (let i = 0; i < 6; i++) {
    const inTheWay = game.flyingWords.find(
      (other) =>
        other.age < 0.5 &&
        Math.abs(other.x - word.x) < halfWidth(other) + halfWidth(word) &&
        Math.abs(risenY(other) - word.y) < 15 * (other.size + size),
    );
    if (!inTheWay) break;
    const gap = 15.5 * (inTheWay.size + size);
    if (risenY(inTheWay) - gap < highest) direction = 1;
    word.y = risenY(inTheWay) + direction * gap;
  }

  game.flyingWords.push(word);
  if (game.flyingWords.length > 9) game.flyingWords.shift();
  return word;
}

// The same from the place of a runner: so many units above its feet
function flyWordFrom(runner, above, text, colour, size) {
  return flyWord(text, runner.x, runner.y - above * view.unit * runner.size, colour, size);
}
