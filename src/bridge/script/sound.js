// The sounds, off until somebody turns them on. All of them are made here, so the page loads no sound files.
let audio = null;
let soundOn = false;

// A tone that glides from one pitch to another (in hertz) and fades away
function tone(from, to, seconds, shape = 'sine', loudness = 0.12, delay = 0) {
  const oscillator = audio.createOscillator();
  const volume = audio.createGain();
  const start = audio.currentTime + delay;
  const end = start + seconds;
  oscillator.type = shape;
  oscillator.frequency.setValueAtTime(from, start);
  oscillator.frequency.exponentialRampToValueAtTime(to, end);
  volume.gain.setValueAtTime(loudness, start);
  volume.gain.exponentialRampToValueAtTime(0.001, end);
  oscillator.connect(volume).connect(audio.destination);
  oscillator.start(start);
  oscillator.stop(end);
}

// Rattle's tail: the same short hiss many times, loudest in the middle
function rattle(times) {
  const length = Math.floor(audio.sampleRate * 0.03);
  const hiss = audio.createBuffer(1, length, audio.sampleRate);
  const samples = hiss.getChannelData(0);
  for (let i = 0; i < length; i++) samples[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 2;

  for (let i = 0; i < times; i++) {
    const source = audio.createBufferSource();
    const filter = audio.createBiquadFilter();
    const volume = audio.createGain();
    filter.type = 'highpass';
    filter.frequency.value = 4500;
    volume.gain.value = 0.35 * Math.sin((Math.PI * (i + 1)) / (times + 1));
    source.buffer = hiss;
    source.connect(filter).connect(volume).connect(audio.destination);
    source.start(audio.currentTime + i * 0.038);
  }
}

// What you hear when a walker reaches the missing plank
const SOUNDS = {
  ts() {
    tone(520, 900, 0.5);
    tone(780, 1300, 0.6, 'sine', 0.06, 0.1);
  },
  py() {
    tone(120, 320, 0.18, 'triangle', 0.3);
    tone(300, 140, 0.3, 'triangle', 0.2, 0.18);
  },
  rs() {
    [880, 620, 880, 620].forEach((pitch, i) => tone(pitch, pitch, 0.16, 'square', 0.06, i * 0.18));
  },
  c() {
    tone(90, 60, 0.7, 'sawtooth', 0.06);
    tone(70, 110, 0.5, 'sawtooth', 0.04, 0.8);
  },
  ra() {
    rattle(30);
  },
};
function playSound(language) {
  if (soundOn && audio) SOUNDS[language]();
}

// Wide screens have a button with words, small ones a button with a loudspeaker
const soundButton = $('#snd');
const soundIcon = $('#snd2');

function toggleSound() {
  soundOn = !soundOn;
  if (soundOn) {
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      audio.resume();
      rattle(22);
    } catch {
      soundOn = false;
    }
  } else audio?.suspend();

  const label = soundOn ? T.bridge.soundOff : T.bridge.soundOn;
  soundButton.textContent = label;
  soundIcon.setAttribute('aria-label', label);
  $('.yes', soundIcon).style.display = soundOn ? '' : 'none';
  $('.off', soundIcon).style.display = soundOn ? 'none' : '';
}
soundButton.onclick = toggleSound;
soundIcon.onclick = toggleSound;
