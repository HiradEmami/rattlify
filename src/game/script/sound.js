// All sounds are made here, from tones and noise. There are no sound files.
// Browsers allow sound only after the first tap or key, so startAudio() is called from there.
let audio = null;
let loudness; // everything goes through here
let noise; // half a second of noise, for everything that hisses and cracks

function startAudio() {
  if (audio) {
    if (audio.state !== 'running') audio.resume().catch(() => {});
    return;
  }
  try {
    audio = new (window.AudioContext || window.webkitAudioContext)();
    loudness = audio.createGain();
    loudness.gain.value = 0.5;
    loudness.connect(audio.createDynamicsCompressor()).connect(audio.destination);
    noise = audio.createBuffer(1, audio.sampleRate / 2, audio.sampleRate);
    const samples = noise.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  } catch {
    audio = null; // no sound in this browser
  }
}
const isQuiet = () => !audio || saved.mute || audio.state !== 'running' || game.mode === 'title';

// A tone that fades away. to: the frequency it slides to. after: seconds until it starts
function tone(frequency, seconds, { type = 'triangle', volume = 0.2, to, after = 0 } = {}) {
  if (isQuiet()) return;
  const start = audio.currentTime + after;
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  if (to) oscillator.frequency.exponentialRampToValueAtTime(to, start + seconds);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
  oscillator.connect(gain).connect(loudness);
  oscillator.start(start);
  oscillator.stop(start + seconds + 0.03);
}

// Noise around one frequency. A large sharpness sounds more like a tone, a small one more like wind.
function hiss(frequency, seconds, { volume = 0.2, after = 0, sharpness = 1 } = {}) {
  if (isQuiet()) return;
  const start = audio.currentTime + after;
  const source = audio.createBufferSource();
  const filter = audio.createBiquadFilter();
  const gain = audio.createGain();
  source.buffer = noise;
  filter.type = 'bandpass';
  filter.frequency.value = frequency;
  filter.Q.value = sharpness;
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
  source.connect(filter).connect(gain).connect(loudness);
  source.start(start, Math.random() * 0.2, seconds + 0.02);
}

// note(0), note(1) … go up on a scale of five notes. Whatever is played from it sounds good together.
const SCALE = [0, 2, 4, 7, 9];
const note = (n, lowest = 262) => lowest * 2 ** ((SCALE[n % 5] + 12 * Math.floor(n / 5)) / 12);

// tune([0, 2, 4], 0.09, …): some notes, one every 0.09 seconds
const tune = (notes, gap, seconds, { lowest, after = 0, ...options }) =>
  notes.forEach((n, i) => tone(note(n, lowest), seconds, { ...options, after: after + i * gap }));

const SOUND = {
  // Every right tap in a row plays the next note
  hit(inARow) {
    const n = Math.min(inARow, 14);
    tone(note(n), 0.22, { volume: 0.24 });
    tone(note(n) * 2, 0.12, { type: 'sine', volume: 0.1 });
    hiss(1400, 0.09, { volume: 0.3 });
  },
  flyAway: () => tone(500, 0.5, { type: 'sine', volume: 0.09, to: 1700 }),
  star: () => tone(2100, 0.35, { type: 'sine', volume: 0.07 }),
  knock(n) {
    hiss(900, 0.14, { volume: 0.5 });
    tone(note(5 + n * 2), 0.2, { type: 'square', volume: 0.2 });
  },
  across() {
    tone(784, 0.16, { type: 'sine', volume: 0.11 });
    tone(1175, 0.3, { type: 'sine', volume: 0.09, after: 0.07 });
  },
  // one after the other, the 200 of the big stampede play a scale
  acrossBig: (n) => tone(note(Math.floor(n / 20) % 11, 392), 0.12, { type: 'sine', volume: 0.07 }),
  dull: () => tone(120, 0.06, { volume: 0.08 }),
  oops() {
    tone(300, 0.16, { type: 'sawtooth', volume: 0.12, to: 280 });
    tone(235, 0.42, { type: 'sawtooth', volume: 0.13, to: 150, after: 0.17 });
  },
  // a plank breaks and falls
  snap() {
    hiss(600, 0.2, { volume: 0.9, sharpness: 0.6 });
    hiss(2400, 0.12, { volume: 0.5, after: 0.03 });
    tone(170, 0.35, { type: 'square', volume: 0.14, to: 50 });
    tone(900, 0.9, { type: 'sine', volume: 0.07, to: 160, after: 0.12 });
  },
  mend() {
    for (const after of [0, 0.16, 0.32]) {
      hiss(1800, 0.05, { volume: 0.5, after });
      tone(420, 0.06, { type: 'square', volume: 0.08, after });
    }
  },
  proofReady: () => tune([5, 7, 9, 10], 0.07, 0.16, { volume: 0.16 }),
  stamp() {
    tone(95, 0.22, { type: 'square', volume: 0.25, to: 45 });
    hiss(300, 0.12, { volume: 0.9 });
  },
  proved() {
    SOUND.stamp();
    tune([5, 7, 9, 10], 0.06, 0.5, { volume: 0.13, after: 0.1 });
  },
  doesNotBuild() {
    SOUND.stamp();
    tone(150, 0.5, { type: 'sawtooth', volume: 0.12, after: 0.15 });
  },
  go: () => tune([5, 7, 9], 0.09, 0.18, { volume: 0.15 }),
  won: () => tune([5, 7, 9, 10, 12, 14, 15], 0.1, 0.34, { volume: 0.16 }),
  lost: () => tune([9, 7, 5, 4, 2, 0], 0.13, 0.3, { type: 'sawtooth', volume: 0.12, lowest: 220 }),
  whistle() {
    tone(1900, 0.5, { type: 'sine', volume: 0.16, to: 2300 });
    tone(2500, 0.5, { type: 'sine', volume: 0.06, to: 2100 });
  },
  rumble() {
    hiss(90, 0.18, { volume: 0.5, sharpness: 0.5 });
    tone(52, 0.16, { type: 'sine', volume: 0.16 });
  },
  step: () => hiss(260, 0.03, { volume: 0.16 }),
  sprint: () => tone(700, 0.18, { volume: 0.07, to: 1300 }),
  hop: () => tone(420, 0.12, { volume: 0.06, to: 800 }),
  giggle() {
    for (const after of [0, 0.08, 0.16]) tone(880, 0.07, { type: 'square', volume: 0.04, to: 1250, after });
  },
};

// The music: hooves, a bass and a shaker. It gets faster from wave to wave, see game.tempo.
const REST = -1;
const BASS = [0, REST, 0, REST, 3, REST, 2, REST, 0, REST, 0, 4, 3, REST, 2, 1];

// Called twice in every beat. i counts them.
function playMusic(i) {
  if (game.mode !== 'wave' && game.mode !== 'big') return;
  const bass = BASS[i % BASS.length];
  if (bass !== REST) tone(note(bass, game.proved ? 131 : 98), 0.2, { volume: 0.13 });
  hiss(6200, 0.03, { volume: i % 2 ? 0.05 : 0.09 });
  if (i % 4 === 0) tone(110, 0.12, { type: 'sine', volume: 0.22, to: 48 });
  if (game.mode === 'big' || game.rush) {
    tone(190, 0.04, { volume: 0.07, to: 130 });
    if (i % 2) tone(150, 0.04, { volume: 0.05, to: 100, after: 0.07 });
  }
  // a bell for twenty right ones in a row
  if (game.combo >= 20 && i % 4 === 2) tone(note(i % 8 === 2 ? 9 : 7), 0.1, { type: 'square', volume: 0.03 });
}
