"use client";

import { audio, noiseBuffer, type Bus } from "./audio";

/**
 * Musik latar yang dimainkan langsung oleh peramban: pad lembut, bas, arpeggio
 * petik, melodi kotak musik, dan ketukan lo-fi tipis. Progresi akordnya khas
 * lagu anime (IV-V-iii-vi, "royal road"), dan tiap dunia bahasa punya
 * suasananya sendiri (nada dasar, tempo, kecerahan, tangga nada melodi).
 * Di layar pelajaran dan ujian dipakai versi tenang: tanpa ketukan, lebih jarang.
 *
 * Ringan: tidak ada berkas audio; tiap ketukan hanya beberapa osilator yang
 * dijadwalkan 0,4 detik ke depan, dan semuanya jeda saat tab tersembunyi.
 */

interface Mood {
  /** Nada dasar, dalam semiton dari C. */
  key: number;
  bpm: number;
  /** Progresi bagian A dan B (derajat tangga nada mayor, 0 = I). */
  a: number[];
  b: number[];
  /** 0 = redup (malam), 1 = cerah. */
  bright: number;
  drums: boolean;
  /** Tangga nada melodi (semiton dalam satu oktaf). */
  scale: number[];
}

const MAJOR = [0, 2, 4, 5, 7, 9, 11];
const PENTA = [0, 2, 4, 7, 9];
/** Tangga nada yo (Jepang): pentatonik tanpa terts. */
const YO = [0, 2, 5, 7, 9];

const ROYAL = [3, 4, 2, 5];

const MOODS: Record<string, Mood> = {
  default: { key: 0, bpm: 88, a: ROYAL, b: [5, 3, 0, 4], bright: 0.7, drums: true, scale: PENTA },
  jepang: { key: 2, bpm: 80, a: ROYAL, b: [3, 4, 5, 5], bright: 0.6, drums: true, scale: YO },
  korea: { key: 9, bpm: 74, a: [5, 3, 0, 4], b: ROYAL, bright: 0.45, drums: true, scale: PENTA },
  mandarin: { key: 7, bpm: 92, a: [0, 4, 5, 3], b: [3, 4, 0, 0], bright: 0.7, drums: true, scale: PENTA },
  arab: { key: 4, bpm: 72, a: [5, 3, 4, 5], b: [5, 1, 4, 0], bright: 0.4, drums: true, scale: PENTA },
  jerman: { key: 5, bpm: 84, a: [0, 3, 4, 0], b: [5, 3, 0, 4], bright: 0.55, drums: true, scale: PENTA },
  prancis: { key: 10, bpm: 96, a: [1, 4, 0, 5], b: ROYAL, bright: 0.8, drums: true, scale: PENTA },
  spanyol: { key: 9, bpm: 100, a: [5, 4, 3, 4], b: [3, 4, 5, 5], bright: 0.8, drums: true, scale: PENTA },
  rusia: { key: 2, bpm: 70, a: [5, 3, 0, 4], b: [1, 4, 5, 5], bright: 0.35, drums: false, scale: PENTA },
  italia: { key: 0, bpm: 94, a: [0, 5, 3, 4], b: [3, 4, 0, 0], bright: 0.8, drums: true, scale: PENTA },
  thai: { key: 7, bpm: 78, a: [0, 3, 0, 4], b: [5, 3, 4, 0], bright: 0.6, drums: true, scale: PENTA },
  hindi: { key: 4, bpm: 98, a: [0, 4, 3, 4], b: [5, 3, 4, 0], bright: 0.75, drums: true, scale: PENTA },
};

/** Pola ritme melodi per birama, dalam seperdelapan (0..7). */
const RHYTHMS = [
  [0, 3, 4, 6],
  [0, 2, 4],
  [0, 1, 2, 4, 6],
  [0, 4, 5, 6],
  [0, 3, 6],
  [2, 4, 6, 7],
];

/** Bentuk lagu 16 birama: bagian dan benih melodi per kelompok 4 birama. */
const FORM: { part: "a" | "b"; seed: number }[] = [
  { part: "a", seed: 1 },
  { part: "a", seed: 1 },
  { part: "b", seed: 2 },
  { part: "a", seed: 1 },
];

const hz = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12);

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Nada akord (MIDI) untuk derajat `deg` di nada dasar `key`, berpusat sekitar C4. */
function chord(deg: number, key: number) {
  return [0, 2, 4, 6].map((i) => {
    const d = deg + i;
    return 60 + key + MAJOR[d % 7] + 12 * Math.floor(d / 7);
  });
}

/* ---------- Keadaan pemutar ---------- */

let b: Bus | null = null;
let song: GainNode | null = null;
let timer = 0;
let running = false;
let nextTime = 0;
let step = 0;
let mood: Mood = MOODS.default;
let moodName = "default";
let focus = false;
let pending: { mood: Mood; name: string; focus: boolean } | null = null;
let melody: number[] = [];
/** Nada akord birama yang sedang dimainkan. */
let barNotes: number[] = chord(0, 0);
let lastNote = 79;

function env(g: GainNode, t: number, peak: number, attack: number, decay: number) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
}

function voiceOsc(c: AudioContext, type: OscillatorType, f: number, t: number, end: number, out: AudioNode, detune = 0) {
  const o = c.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  if (detune) o.detune.setValueAtTime(detune, t);
  o.connect(out);
  o.start(t);
  o.stop(end);
}

function pad(c: AudioContext, notes: number[], t: number, dur: number) {
  const lp = c.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 600 + mood.bright * 1400;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(focus ? 0.035 : 0.045, t + 0.6);
  g.gain.setValueAtTime(focus ? 0.035 : 0.045, t + dur - 0.1);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.5);
  lp.connect(g).connect(song!);
  for (const n of notes) {
    // Akord disusun di sekitar G3..G4 agar lembut.
    const m = n > 67 ? n - 12 : n;
    voiceOsc(c, "triangle", hz(m), t, t + dur + 0.6, lp, -7);
    voiceOsc(c, "triangle", hz(m), t, t + dur + 0.6, lp, 7);
  }
}

function pluck(c: AudioContext, midi: number, t: number, peak: number, decay: number, type: OscillatorType = "triangle") {
  const g = c.createGain();
  env(g, t, peak, 0.005, decay);
  g.connect(song!);
  voiceOsc(c, type, hz(midi), t, t + decay + 0.05, g);
}

/** Kotak musik: nada dasar ditambah dua parsial tinggi yang cepat hilang. */
function musicBox(c: AudioContext, midi: number, t: number, long = false) {
  const f = hz(midi);
  const decay = long ? 2.4 : 1.2;
  const g = c.createGain();
  env(g, t, focus ? 0.04 : 0.055, 0.004, decay);
  g.connect(song!);
  voiceOsc(c, "sine", f, t, t + decay + 0.05, g);
  const h = c.createGain();
  env(h, t, 0.012, 0.002, 0.3);
  h.connect(song!);
  voiceOsc(c, "sine", f * 3, t, t + 0.35, h);
  voiceOsc(c, "sine", f * 4.2, t, t + 0.35, h);
}

function kick(c: AudioContext, t: number) {
  const g = c.createGain();
  env(g, t, 0.22, 0.003, 0.22);
  g.connect(song!);
  const o = c.createOscillator();
  o.frequency.setValueAtTime(130, t);
  o.frequency.exponentialRampToValueAtTime(42, t + 0.18);
  o.connect(g);
  o.start(t);
  o.stop(t + 0.28);
}

function hiss(c: AudioContext, t: number, type: BiquadFilterType, freq: number, peak: number, decay: number) {
  const src = c.createBufferSource();
  src.buffer = noiseBuffer(c);
  const f = c.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  f.Q.value = 1.2;
  const g = c.createGain();
  env(g, t, peak, 0.002, decay);
  src.connect(f).connect(g).connect(song!);
  src.start(t, Math.random() * 0.5);
  src.stop(t + decay + 0.05);
}

/** Melodi satu birama (MIDI per seperdelapan, 0 = diam), dari benih agar bagian yang sama berulang sama. */
function makeMelody(seed: number, barInPart: number, notes: number[], last: boolean) {
  const r = rng(seed * 131 + barInPart * 17 + mood.key * 7 + Math.round(mood.bpm));
  const pattern = RHYTHMS[Math.floor(r() * RHYTHMS.length)];
  const chordPc = new Set(notes.map((n) => (n - mood.key) % 12));
  const pool: number[] = [];
  for (let m = 72; m <= 89; m++) if (mood.scale.includes((((m - 60 - mood.key) % 12) + 12) % 12)) pool.push(m);
  const out = new Array<number>(8).fill(0);
  let idx = pool.indexOf(pool.reduce((p, m) => (Math.abs(m - lastNote) < Math.abs(p - lastNote) ? m : p), pool[0]));
  for (const pos of last ? [0, 4] : pattern) {
    idx = Math.max(0, Math.min(pool.length - 1, idx + Math.round((r() - 0.5) * 4)));
    let n = pool[idx];
    if (pos === 0 || pos === 4) {
      // Ketukan kuat: geser ke nada akord terdekat.
      const near = pool.filter((m) => chordPc.has((((m - 60 - mood.key) % 12) + 12) % 12));
      if (near.length) n = near.reduce((p, m) => (Math.abs(m - n) < Math.abs(p - n) ? m : p), near[0]);
      idx = pool.indexOf(n);
    }
    out[pos] = n;
  }
  lastNote = out.filter(Boolean).pop() ?? lastNote;
  return out;
}

function playStep(c: AudioContext, t: number) {
  const eighth = 60 / mood.bpm / 2;
  const bar = Math.floor(step / 8);
  const e = step % 8;

  if (e === 0) {
    if (pending) {
      mood = pending.mood;
      moodName = pending.name;
      focus = pending.focus;
      pending = null;
      step = 0;
      return playStep(c, t);
    }
    const section = FORM[Math.floor(bar / 4) % FORM.length];
    const prog = section.part === "a" ? mood.a : mood.b;
    const deg = prog[bar % 4];
    const notes = chord(deg, mood.key);
    pad(c, notes, t, eighth * 8);
    const lastBar = bar % 16 === 15;
    melody = makeMelody(section.seed + (bar % 16 === 7 ? 5 : 0), bar % 4, notes, lastBar);
    barNotes = notes;
  }
  const notes = barNotes;
  const root = notes[0] - 24;

  // Bas: ketukan 1 dan 3, sedikit nada kelima menjelang birama berikutnya.
  if (e === 0) pluck(c, root, t, 0.1, eighth * 3, "triangle");
  if (e === 4) pluck(c, root, t, 0.08, eighth * 2, "triangle");
  if (e === 7 && !focus) pluck(c, root + 7, t, 0.05, eighth, "triangle");

  // Arpeggio petik (di mode tenang hanya tiap seperempat).
  if (!focus || e % 2 === 0) {
    const order = [0, 1, 2, 3, 2, 1, 2, 3];
    pluck(c, notes[order[e]] + 12, t, focus ? 0.018 : 0.026, 0.3);
  }

  // Melodi kotak musik.
  const m = melody[e];
  if (m) musicBox(c, m, t, bar % 16 === 15 && e === 0);

  // Ketukan lo-fi tipis.
  if (mood.drums && !focus) {
    if (e === 0 || e === 4 || (e === 5 && bar % 2 === 1)) kick(c, t);
    if (e === 2 || e === 6) hiss(c, t, "bandpass", 2200, 0.05, 0.07);
    if (e % 2 === 1) hiss(c, t + eighth * 0.12, "highpass", 7000, 0.018, 0.035);
  }
}

function tick() {
  if (!b || !running) return;
  const c = b.ctx;
  while (nextTime < c.currentTime + 0.4) {
    playStep(c, nextTime);
    nextTime += 60 / mood.bpm / 2;
    step++;
  }
}

/** Mulai musik (aman dipanggil berulang). */
export function musicStart() {
  if (running) return;
  b = audio();
  if (!b) return;
  const c = b.ctx;
  running = true;
  song = c.createGain();
  song.gain.setValueAtTime(0.0001, c.currentTime);
  song.gain.exponentialRampToValueAtTime(1, c.currentTime + 2.5);
  song.connect(b.music);
  if (pending) {
    mood = pending.mood;
    moodName = pending.name;
    focus = pending.focus;
    pending = null;
  }
  step = 0;
  nextTime = c.currentTime + 0.15;
  tick();
  timer = window.setInterval(tick, 120);
}

/** Hentikan musik dengan memudar. */
export function musicStop() {
  if (!running || !b || !song) return;
  running = false;
  window.clearInterval(timer);
  const g = song;
  const c = b.ctx;
  g.gain.cancelScheduledValues(c.currentTime);
  g.gain.setTargetAtTime(0.0001, c.currentTime, 0.25);
  window.setTimeout(() => g.disconnect(), 1500);
  song = null;
}

export function musicPlaying() {
  return running;
}

/** Ganti suasana sesuai dunia bahasa (`slug`) dan mode tenang; berlaku mulai birama berikutnya. */
export function musicMood(slug: string | null, calm: boolean) {
  const name = slug && MOODS[slug] ? slug : "default";
  if (name === moodName && calm === focus && !pending) return;
  pending = { mood: MOODS[name], name, focus: calm };
}
