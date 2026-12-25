"use client";

import { audio, getSound, noiseBuffer, setSound } from "./audio";

/**
 * Efek suara ala anime yang disintesis dengan Web Audio (tanpa berkas audio):
 * "pin-pon" saat benar, buzzer "bu-buu" saat salah, kilau "kira-kira",
 * fanfare, kibasan kartu, sihir masuk dunia, dan bunyi tombol yang lembut.
 */

export function sfxOn() {
  return getSound().sfx;
}

export function setSfx(on: boolean) {
  setSound({ sfx: on });
}

let lastAt = 0;

/** Apakah efek suara baru saja diputar (untuk menghindari bunyi ganda). */
export function sfxRecent(ms: number) {
  return performance.now() - lastAt < ms;
}

interface ToneOpts {
  type?: OscillatorType;
  gain?: number;
  slideTo?: number;
  /** Bagian yang dikirim ke gema, 0..1. */
  verb?: number;
  /** Saring frekuensi tinggi agar bunyi kasar (kotak) jadi lembut. */
  lowpass?: number;
  attack?: number;
}

function tone(freq: number, start: number, dur: number, o: ToneOpts = {}) {
  const b = audio();
  if (!b) return;
  const c = b.ctx;
  const t = c.currentTime + start;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = o.type ?? "sine";
  osc.frequency.setValueAtTime(freq, t);
  if (o.slideTo) osc.frequency.exponentialRampToValueAtTime(o.slideTo, t + dur);
  const peak = o.gain ?? 0.15;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + (o.attack ?? 0.008));
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  let node: AudioNode = osc;
  if (o.lowpass) {
    const f = c.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = o.lowpass;
    osc.connect(f);
    node = f;
  }
  node.connect(g).connect(b.sfx);
  if (o.verb) {
    const s = c.createGain();
    s.gain.value = o.verb;
    g.connect(s).connect(b.verb);
  }
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

/** Lonceng kecil: nada dasar dan parsial tak harmonis yang cepat hilang. */
function bell(freq: number, start: number, dur = 0.5, gain = 0.12, verb = 0.3) {
  tone(freq, start, dur, { gain, verb });
  tone(freq * 2.76, start, dur * 0.45, { gain: gain * 0.3, verb });
  tone(freq * 5.4, start, dur * 0.2, { gain: gain * 0.12, verb });
}

/** Desis derau tersaring (kibasan, sapuan sihir). */
function sweep(start: number, dur: number, from: number, to: number, gain = 0.05, q = 1.4) {
  const b = audio();
  if (!b) return;
  const c = b.ctx;
  const t = c.currentTime + start;
  const src = c.createBufferSource();
  src.buffer = noiseBuffer(c);
  const f = c.createBiquadFilter();
  f.type = "bandpass";
  f.Q.value = q;
  f.frequency.setValueAtTime(from, t);
  f.frequency.exponentialRampToValueAtTime(to, t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + dur * 0.3);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(b.sfx);
  const s = c.createGain();
  s.gain.value = 0.3;
  g.connect(s).connect(b.verb);
  src.start(t, Math.random() * 0.4);
  src.stop(t + dur + 0.05);
}

/** Kilau "kira-kira": lonceng tinggi acak dari tangga nada pentatonik. */
const SPARK = [2093, 2349, 2637, 3136, 3520, 4186];
function sparkle(start: number, n = 5, gain = 0.035) {
  for (let i = 0; i < n; i++) bell(SPARK[Math.floor(Math.random() * SPARK.length)], start + i * 0.05 + Math.random() * 0.02, 0.35, gain, 0.5);
}

function play(fn: () => void) {
  if (!sfxOn() || !audio()) return;
  lastAt = performance.now();
  fn();
}

export const sfx = {
  /** Benar: "pin-pon!" naik, disusul kilau. */
  right() {
    play(() => {
      bell(1046.5, 0, 0.32, 0.13);
      bell(1568, 0.11, 0.55, 0.13);
      sparkle(0.2, 3, 0.025);
    });
  },
  /** Salah: buzzer kuis "bu-buu" yang lembut. */
  wrong() {
    play(() => {
      tone(196, 0, 0.11, { type: "square", gain: 0.07, lowpass: 1400 });
      tone(147, 0.15, 0.32, { type: "square", gain: 0.07, lowpass: 1100, slideTo: 138 });
    });
  },
  /** Ketukan ubin/pilihan: "puk" kecil. */
  tap() {
    play(() => tone(880, 0, 0.06, { gain: 0.07, slideTo: 620 }));
  },
  /** Tombol biasa: gelembung "pop" dengan nada sedikit acak. */
  pop() {
    play(() => {
      const f = 620 + Math.random() * 260;
      tone(f, 0, 0.07, { gain: 0.06, slideTo: f * 1.6 });
    });
  },
  /** Tombol utama: "pyon!" dua nada naik. */
  primary() {
    play(() => {
      tone(784, 0, 0.08, { type: "triangle", gain: 0.08 });
      tone(1175, 0.06, 0.16, { type: "triangle", gain: 0.08, verb: 0.2 });
    });
  },
  /** Sakelar: naik saat menyala, turun saat padam. */
  toggle(on: boolean) {
    play(() => tone(on ? 880 : 1320, 0, 0.09, { type: "triangle", gain: 0.06, slideTo: on ? 1320 : 880 }));
  },
  /** Kartu dibalik: kibasan. */
  flip() {
    play(() => sweep(0, 0.2, 700, 3200, 0.06));
  },
  /** Combo: arpeggio naik makin tinggi, plus kilau. */
  combo(n: number) {
    play(() => {
      const base = 784 * Math.pow(2, Math.min(n, 20) / 40);
      [1, 1.25, 1.5, 2].forEach((m, i) => bell(base * m, i * 0.07, 0.3, 0.1));
      sparkle(0.28, 5, 0.03);
    });
  },
  /** Hati berkurang: "pyuu" turun. */
  heart() {
    play(() => tone(660, 0, 0.35, { gain: 0.1, slideTo: 200 }));
  },
  /** XP bertambah: koin "chi-ring". */
  coin() {
    play(() => {
      bell(1976, 0, 0.12, 0.07, 0.2);
      bell(2637, 0.07, 0.35, 0.07, 0.3);
    });
  },
  /** Pelajaran/kuis selesai: fanfare dengan hujan kilau. */
  done() {
    play(() => {
      [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.1, 0.22, { type: "triangle", gain: 0.11, verb: 0.25 }));
      [1047, 1319, 1568].forEach((f) => tone(f, 0.45, 0.7, { type: "triangle", gain: 0.07, verb: 0.35 }));
      sparkle(0.5, 7, 0.03);
    });
  },
  /** Selesai dengan nilai rendah: lembut, tidak menghakimi. */
  soft() {
    play(() => {
      bell(784, 0, 0.4, 0.08);
      bell(988, 0.14, 0.6, 0.08);
    });
  },
  /** Bintang hasil mendarat: lonceng yang makin tinggi. */
  star(i: number) {
    play(() => {
      bell([1319, 1568, 2093][Math.min(2, i)], 0, 0.5, 0.11);
      sparkle(0.08, 3, 0.02);
    });
  },
  /** Naik level: fanfare besar. */
  levelUp() {
    play(() => {
      const seq = [523, 659, 784, 659, 784, 1047, 784, 1047, 1319];
      seq.forEach((f, i) => tone(f, i * 0.075, 0.16, { type: "square", gain: 0.045, lowpass: 2600, verb: 0.2 }));
      [1047, 1319, 1568, 2093].forEach((f) => tone(f, 0.7, 1.1, { type: "triangle", gain: 0.06, verb: 0.4 }));
      sparkle(0.75, 10, 0.03);
    });
  },
  /** Lencana baru: glissando lonceng ajaib. */
  badge() {
    play(() => {
      [1047, 1175, 1319, 1568, 1760, 2093, 2349, 2637].forEach((f, i) => bell(f, i * 0.045, 0.4, 0.06));
      sparkle(0.4, 6, 0.03);
    });
  },
  /** Masuk dunia bahasa: sapuan sihir dan lonceng naik. */
  magic() {
    play(() => {
      sweep(0, 0.7, 400, 6000, 0.05, 0.9);
      [784, 988, 1175, 1568, 1976].forEach((f, i) => bell(f, 0.08 + i * 0.08, 0.6, 0.05));
      sparkle(0.45, 6, 0.03);
    });
  },
  /** Ganti tema: kilau naik (terang) atau lonceng malam turun (gelap). */
  theme(dark: boolean) {
    play(() => {
      const notes = dark ? [1568, 1319, 1047, 784] : [784, 1047, 1319, 1568];
      notes.forEach((f, i) => bell(f, i * 0.06, 0.4, 0.05));
    });
  },
  /** Tersimpan untuk offline, hadiah kecil. */
  sparkle() {
    play(() => sparkle(0, 6, 0.04));
  },
};
