"use client";

import { audio, getSound, noiseBuffer } from "./audio";

/**
 * Suara Ikana: suara imut sintetis (tanpa rekaman). Gelombang gergaji bernada
 * tinggi dilewatkan ke tiga filter formant yang membentuk vokal a/i/u/e/o,
 * ditambah konsonan dari derau, jadi terdengar seperti "Yatta!", "Sugoi!",
 * "Ganbatte!" khas karakter anime. Formant digeser ke atas agar terdengar
 * seperti suara anak/karakter kecil.
 */

type Vowel = "a" | "i" | "u" | "e" | "o";
/** [konsonan, vokal, nada (semiton), durasi vokal (detik), nada akhir?, kekerasan?] */
type Seg = [string, Vowel, number, number, number?, number?];

const LINES = {
  yatta: [["y", "a", 0, 0.09], ["t", "a", 5, 0.2, 7]],
  sugoi: [["s", "u", 2, 0.08], ["g", "o", 5, 0.1], ["", "i", 9, 0.18, 11]],
  yay: [["y", "a", 2, 0.28, 9]],
  aww: [["", "a", 4, 0.38, -3]],
  ganbatte: [["g", "a", 0, 0.09], ["n", "u", 0, 0.05, 0, 0.5], ["b", "a", 3, 0.09], ["t", "e", 7, 0.2, 9]],
  daijoubu: [["d", "a", 2, 0.07], ["", "i", 4, 0.06], ["j", "o", 5, 0.12], ["b", "u", 7, 0.16, 9]],
  yosh: [["y", "o", 0, 0.12], ["sh", "i", 4, 0.07, 4, 0.3]],
  ehehe: [["", "e", 7, 0.07], ["h", "e", 9, 0.07], ["h", "e", 7, 0.1]],
  eh: [["", "e", 0, 0.22, 10]],
  fuwa: [["f", "u", 0, 0.12], ["w", "a", 2, 0.42, -5]],
  wah: [["w", "a", 0, 0.3, 7]],
  uwa: [["", "u", 5, 0.08], ["w", "a", 9, 0.3, 0]],
} satisfies Record<string, Seg[]>;

export type MaoLine = keyof typeof LINES;

/** Formant vokal (Hz) untuk suara dewasa; dikali SHIFT agar imut. */
const FORMANTS: Record<Vowel, [number, number, number]> = {
  a: [800, 1250, 2600],
  i: [310, 2300, 3000],
  u: [360, 1350, 2400],
  e: [480, 1950, 2650],
  o: [480, 880, 2550],
};
const SHIFT = 1.18;
/** Seberapa terbuka mulut untuk tiap vokal (dipakai sinkron bibir Live2D). */
const OPEN: Record<Vowel, number> = { a: 1, o: 0.75, e: 0.6, u: 0.4, i: 0.35 };

const STOPS: Record<string, number> = { t: 4200, k: 2200, p: 900, ch: 3600 };
const VOICED: Record<string, number> = { b: 900, d: 3500, g: 2000, j: 3200 };
const FRICATIVES: Record<string, { f: number; q: number; g: number; d: number }> = {
  s: { f: 6500, q: 2.5, g: 0.22, d: 0.08 },
  sh: { f: 3400, q: 2, g: 0.22, d: 0.09 },
  f: { f: 5000, q: 0.8, g: 0.07, d: 0.07 },
  h: { f: 1800, q: 0.7, g: 0.08, d: 0.05 },
};
const NASAL: [number, number, number] = [260, 1100, 2400];

interface Mouth {
  s: number;
  e: number;
  open: number;
}
let mouth: Mouth[] = [];
let current: { stop: (at: number) => void } | null = null;

/** Tingkat buka mulut Ikana saat ini, 0..1 (untuk parameter ParamMouthOpenY). */
export function mouthLevel() {
  if (!mouth.length) return 0;
  const now = performance.now();
  for (const m of mouth) {
    if (now >= m.s && now <= m.e) {
      const x = (now - m.s) / (m.e - m.s);
      return m.open * Math.min(1, x * 6, (1 - x) * 5);
    }
  }
  if (now > mouth[mouth.length - 1].e) mouth = [];
  return 0;
}

/** Sisa waktu (ms) Ikana masih berbicara; 0 bila diam. */
export function voiceBusyMs() {
  if (!mouth.length) return 0;
  return Math.max(0, mouth[mouth.length - 1].e - performance.now());
}

/**
 * Ikana mengucapkan satu seruan. Mengembalikan lama ucapan (ms) termasuk jeda
 * awal, atau 0 bila suara Ikana dimatikan / audio belum boleh berbunyi.
 */
export function maoSay(line: MaoLine, opts: { delay?: number } = {}): number {
  if (!getSound().voice) return 0;
  const b = audio();
  if (!b) return 0;
  const c = b.ctx;
  const segs = LINES[line] as Seg[];
  const delay = opts.delay ?? 0;
  const t0 = c.currentTime + delay + 0.02;
  const perf0 = performance.now() - c.currentTime * 1000;
  const perf = (t: number) => perf0 + t * 1000;

  // Ucapan baru memotong ucapan lama.
  current?.stop(t0);
  mouth = [];

  const base = 455 * Math.pow(2, (Math.random() * 2 - 1) / 12);
  const hz = (semi: number) => base * Math.pow(2, semi / 12);

  const out = c.createGain();
  out.gain.value = 1.2;
  out.connect(b.voice);

  const src = c.createOscillator();
  src.type = "sawtooth";
  const vib = c.createOscillator();
  vib.frequency.value = 6;
  const vibDepth = c.createGain();
  vibDepth.gain.value = base * 0.012;
  vib.connect(vibDepth).connect(src.frequency);
  const lp = c.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 4200;
  const amp = c.createGain();
  src.connect(lp).connect(amp);

  const fq = [6, 9, 11];
  const fg = [1, 0.7, 0.35];
  const formants = [0, 1, 2].map((i) => {
    const f = c.createBiquadFilter();
    f.type = "bandpass";
    f.Q.value = fq[i];
    const g = c.createGain();
    g.gain.value = fg[i];
    amp.connect(f).connect(g).connect(out);
    return f;
  });
  const setF = (fs: [number, number, number], t: number, ramp: boolean) =>
    formants.forEach((f, i) => {
      if (ramp) f.frequency.linearRampToValueAtTime(fs[i] * SHIFT, t);
      else f.frequency.setValueAtTime(fs[i] * SHIFT, t);
    });

  const noise = (t: number, dur: number, freq: number, q: number, gain: number) => {
    const n = c.createBufferSource();
    n.buffer = noiseBuffer(c);
    const f = c.createBiquadFilter();
    f.type = "bandpass";
    f.frequency.value = freq;
    f.Q.value = q;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + Math.min(0.02, dur * 0.4));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    n.connect(f).connect(g).connect(out);
    n.start(t, Math.random() * 0.5);
    n.stop(t + dur + 0.02);
  };

  // Titik awal.
  const first = segs[0];
  const firstF = first[0] === "y" ? FORMANTS.i : first[0] === "w" || first[0] === "f" ? FORMANTS.u : FORMANTS[first[1]];
  amp.gain.setValueAtTime(0, t0);
  src.frequency.setValueAtTime(hz(first[2]), t0);
  setF(firstF, t0, false);

  let t = t0;
  segs.forEach(([cons, v, semi, dur, endSemi, strength], idx) => {
    const peak = 0.55 * (strength ?? 1);
    const last = idx === segs.length - 1;
    let cd = 0;
    let glide = Math.min(0.035, dur / 2);

    if (cons in STOPS) {
      cd = 0.045;
      if (idx > 0) amp.gain.linearRampToValueAtTime(0, t + 0.01);
      noise(t + cd - 0.012, 0.03, STOPS[cons], 1.5, 0.25);
    } else if (cons in VOICED) {
      cd = cons === "j" ? 0.05 : 0.04;
      amp.gain.linearRampToValueAtTime(peak * 0.12, t + 0.012);
      setF(NASAL, t + 0.012, true);
      noise(t + cd - (cons === "j" ? 0.035 : 0.01), cons === "j" ? 0.045 : 0.02, VOICED[cons], 1.5, 0.12);
    } else if (cons === "m" || cons === "n") {
      cd = 0.05;
      amp.gain.linearRampToValueAtTime(peak * 0.3, t + 0.012);
      setF(NASAL, t + 0.012, true);
    } else if (cons === "y" || cons === "w") {
      cd = 0.045;
      amp.gain.linearRampToValueAtTime(peak * 0.6, t + 0.02);
      setF(cons === "y" ? FORMANTS.i : FORMANTS.u, t + 0.02, true);
      glide = Math.min(0.06, dur * 0.6);
    } else if (cons in FRICATIVES) {
      const fr = FRICATIVES[cons];
      cd = fr.d;
      if (idx > 0) amp.gain.linearRampToValueAtTime(0, t + 0.012);
      noise(t, cd + 0.015, fr.f, fr.q, fr.g);
    }

    const vs = t + cd;
    const pitchAt = vs + Math.min(0.02, dur / 3);
    src.frequency.linearRampToValueAtTime(hz(semi), pitchAt);
    src.frequency.linearRampToValueAtTime(hz(endSemi ?? semi), vs + dur);
    setF(FORMANTS[v], vs + glide, true);
    amp.gain.linearRampToValueAtTime(peak, vs + Math.min(0.02, dur / 2));
    if (last) {
      amp.gain.linearRampToValueAtTime(peak * 0.8, vs + dur * 0.7);
      amp.gain.linearRampToValueAtTime(0, vs + dur);
    }
    mouth.push({ s: perf(vs), e: perf(vs + dur), open: OPEN[v] * Math.min(1, (strength ?? 1) + 0.3) });
    t = vs + dur;
  });

  const end = t + 0.05;
  src.start(t0);
  vib.start(t0);
  src.stop(end);
  vib.stop(end);
  let stopped = false;
  const handle = {
    stop(at: number) {
      if (stopped) return;
      stopped = true;
      amp.gain.cancelScheduledValues(at);
      amp.gain.setTargetAtTime(0, at, 0.01);
      try {
        src.stop(at + 0.06);
        vib.stop(at + 0.06);
      } catch {
        /* sudah berhenti */
      }
    },
  };
  current = handle;
  src.onended = () => {
    stopped = true;
    out.disconnect();
    if (current === handle) current = null;
  };

  return Math.round((t - c.currentTime) * 1000);
}
