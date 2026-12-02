import { useProgress } from '../store/progress';

let ctx: AudioContext | null = null;

function tone(freq: number, start: number, dur: number, type: OscillatorType = 'sine', gain = 0.12) {
  if (!ctx) ctx = new AudioContext();
  const t0 = ctx.currentTime + start;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(gain, t0 + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

function knock(start = 0, gain = 0.35) {
  if (!ctx) ctx = new AudioContext();
  const len = Math.floor(ctx.sampleRate * 0.05);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 4);
  const src = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 900;
  const g = ctx.createGain();
  g.gain.value = gain;
  src.buffer = buf;
  src.connect(filter).connect(g).connect(ctx.destination);
  src.start(ctx.currentTime + start);
}

const sounds = {
  move: () => knock(),
  capture: () => {
    knock(0, 0.45);
    knock(0.06, 0.25);
  },
  correct: () => {
    tone(660, 0, 0.12);
    tone(990, 0.08, 0.18);
  },
  wrong: () => {
    tone(220, 0, 0.18, 'square', 0.05);
    tone(180, 0.1, 0.22, 'square', 0.05);
  },
  success: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.3, 'triangle', 0.1)),
  levelUp: () => [392, 523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.07, 0.35, 'triangle', 0.09)),
};

export type SoundName = keyof typeof sounds;

export function play(name: SoundName) {
  if (!useProgress.getState().settings.sound) return;
  try {
    sounds[name]();
  } catch {
    /* audio unavailable */
  }
}

export function playMoveSound(san: string) {
  play(san.includes('x') ? 'capture' : 'move');
}
