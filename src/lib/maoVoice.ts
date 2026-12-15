"use client";

import { audio, getSound, onSpeechStart, onUnlock, speechActive, type Bus } from "./audio";

/**
 * Suara Ikana: rekaman suara asli berbahasa Jepang dari あみたろの声素材工房
 * (https://amitaro.net/), dipakai sesuai ketentuannya dengan kredit di halaman
 * Kredit. Tiap seruan punya beberapa rekaman yang dipilih bergantian agar tidak
 * terdengar berulang. Klip ada di public/ikana/voice (hening dipotong, puncak
 * dinormalkan, dikompres ke MP3). Mulut Live2D mengikuti kerasnya rekaman.
 *
 *   yatta    やった♪ / やったぁ♪ / やったねっ♪
 *   sugoi    すごい！ / すごいねぇ♪ / 大正解！
 *   yay      いぇーい♪ / うわーい♪ / ぴんぽーん♪
 *   aww      おしいっ / おしい / は～あ
 *   ganbatte がんばって！ / 一緒にがんばろっ / まだまだこれからっ
 *   daijoubu 大丈夫っ♪ / 大丈夫だよっ / 大丈夫大丈夫♪
 *   yosh     よしっ / よぅし♪ / よーし、やるぞー♪
 *   ehehe    えへへっ / えへへ / うふふっ
 *   eh       えっ？ / ええっ
 *   fuwa     ふわ～あ (menguap) / …ふわぅ
 *   wah      わーお♪ / おぉーぉ！♪ / ぅわーお♪
 *   angry    ぷんっ / こらっ / ちょっとぉー？ / ふんっ / なにしてんのっ
 *   furious  こらーっ！ / いい加減にしてっ！ / んも～っ、怒ったよ！ / しつこいなぁ / やめてよーぉ！
 *   forgive  怒ってないよ (lembut)
 *   scold    あのねぇっ！ / 痛いってばぁ！ / 怒るよっ / ったくもう！ / もう知らないからね！
 *            (diputar berurutan saat Ikana mengomel layar penuh)
 *   pet      えへへ～ぇ / うふふ / …んふっ / ふふっ / ううぅ（ほわほわ） (dielus pelan)
 *   petlove  うれしい…！ / うふふ、わたしのこと好き？ / ごろごろ / あぁ♪ (terus dielus)
 */

const LINES = {
  yatta: 3,
  sugoi: 3,
  yay: 3,
  aww: 3,
  ganbatte: 3,
  daijoubu: 3,
  yosh: 3,
  ehehe: 3,
  eh: 2,
  fuwa: 2,
  wah: 3,
  angry: 5,
  furious: 5,
  forgive: 1,
  scold: 5,
  pet: 5,
  petlove: 4,
} as const;

export type MaoLine = keyof typeof LINES;

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
/** Kerasnya suara Ikana relatif terhadap rekaman pelafalan. */
const VOLUME = 0.7;
/** Resolusi amplop gerak mulut (detik per bingkai). */
const FRAME = 1 / 60;
/** Klip yang belum termuat tetap diputar bila siap paling lambat selama ini (detik). */
const LATE = 1.2;

interface Clip {
  buf: AudioBuffer;
  env: Float32Array;
}

/**
 * Seruan yang bisa terpicu berkali-kali tanpa disengaja (elusan dari tetikus
 * yang melayang di atas kepala, jawaban beruntun di arena kartu) dikelompokkan
 * dan diberi jeda, agar Ikana tidak terus-menerus berbicara. Seruan lain
 * (marah saat dicolek, omelan layar penuh, menguap) tetap langsung berbunyi.
 */
const GROUP: Partial<Record<MaoLine, "pet" | "react">> = {
  pet: "pet",
  petlove: "pet",
  yatta: "react",
  yay: "react",
  sugoi: "react",
  wah: "react",
  aww: "react",
  daijoubu: "react",
  ganbatte: "react",
};
/** Jeda minimum (ms) antar seruan dalam satu kelompok. */
const GAP = { pet: 9000, react: 2500 } as const;
/** Paling banyak seruan berkelompok dalam satu jendela waktu. */
const BUDGET = { n: 4, ms: 20_000 };
const lastGroup: Partial<Record<"pet" | "react", number>> = {};
let grouped: number[] = [];

/** Boleh berbunyi sekarang? Mencatat waktunya bila ya. important: hadiah (selesai, naik level) selalu berbunyi. */
function allowed(line: MaoLine, important = false) {
  const g = GROUP[line];
  if (!g) return true;
  const now = performance.now();
  if (important) {
    lastGroup[g] = now;
    grouped.push(now);
    return true;
  }
  if (now - (lastGroup[g] ?? -Infinity) < GAP[g]) return false;
  grouped = grouped.filter((t) => now - t < BUDGET.ms);
  if (grouped.length >= BUDGET.n) return false;
  // Seruan reaksi tidak memotong Ikana yang masih berbicara.
  if (g === "react" && voiceBusyMs() > 250) return false;
  lastGroup[g] = now;
  grouped.push(now);
  return true;
}

const loading = new Map<string, Promise<Clip | null>>();
const ready = new Map<string, Clip>();
const lastPick: Partial<Record<MaoLine, number>> = {};

let speaking: { start: number; end: number; env: Float32Array; silent?: boolean } | null = null;
let current: { stop: (at: number) => void } | null = null;

/** Amplop buka mulut 0..1 per bingkai, dari kerasnya (RMS) rekaman. */
function envelope(buf: AudioBuffer) {
  const x = buf.getChannelData(0);
  const step = Math.max(1, Math.round(buf.sampleRate * FRAME));
  const env = new Float32Array(Math.ceil(x.length / step));
  let max = 0;
  for (let i = 0; i < env.length; i++) {
    const a = i * step;
    const b = Math.min(x.length, a + step);
    let s = 0;
    for (let j = a; j < b; j++) s += x[j] * x[j];
    env[i] = Math.sqrt(s / Math.max(1, b - a));
    max = Math.max(max, env[i]);
  }
  for (let i = 0; i < env.length; i++) {
    const v = env[i] / (max || 1);
    env[i] = v < 0.08 ? 0 : Math.min(1, Math.pow(v, 0.6) * 1.1);
  }
  return env;
}

function load(ctx: BaseAudioContext, name: string) {
  let p = loading.get(name);
  if (!p) {
    p = fetch(`${BASE}/ikana/voice/${name}.mp3`)
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(String(r.status)))))
      .then((a) => ctx.decodeAudioData(a))
      .then((buf) => {
        const clip = { buf, env: envelope(buf) };
        ready.set(name, clip);
        return clip;
      })
      .catch(() => {
        loading.delete(name);
        return null;
      });
    loading.set(name, p);
  }
  return p;
}

/**
 * Suara soal selalu didahulukan: begitu pelafalan mulai, seruan Ikana yang
 * sedang berbunyi dipotong halus. Seruan baru menunggu pelafalan selesai.
 */
if (typeof window !== "undefined")
  onSpeechStart(() => {
    const b = audio();
    if (b && current) current.stop(b.ctx.currentTime);
    speaking = null;
  });

/** Paling lama menunggu suara soal selesai sebelum seruan dibatalkan (ms). */
const WAIT_SPEECH = 2500;

/** Muat semua rekaman Ikana (sekitar 390 KB) di latar setelah gestur pertama. */
function preload() {
  const b = audio();
  if (!b || !getSound().voice) return;
  for (const [line, n] of Object.entries(LINES)) {
    for (let i = 1; i <= n; i++) void load(b.ctx, `${line}-${i}`);
  }
}
if (typeof window !== "undefined") onUnlock(() => window.setTimeout(preload, 400));

/** Tingkat buka mulut Ikana saat ini, 0..1 (untuk parameter ParamMouthOpenY). */
export function mouthLevel() {
  const s = speaking;
  if (!s) return 0;
  const now = performance.now();
  if (now >= s.end) {
    speaking = null;
    return 0;
  }
  if (now < s.start) return 0;
  const f = (now - s.start) / 1000 / FRAME;
  const i = Math.floor(f);
  const a = s.env[i] ?? 0;
  const b = s.env[i + 1] ?? 0;
  return a + (b - a) * (f - i);
}

/**
 * Gerak mulut tanpa suara selama ms: Ikana "menjelaskan" sambil teks
 * penjelasannya muncul. Tidak memotong rekaman yang sedang berbunyi; berhenti
 * sendiri begitu pelafalan contoh dimulai.
 */
export function maoMouth(ms: number) {
  const now = performance.now();
  if (current || ms <= 0) return;
  const n = Math.ceil(ms / 1000 / FRAME);
  const env = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i * FRAME;
    // Suku kata sekitar 4–5 per detik, dengan jeda kecil seperti orang berbicara.
    const syl = Math.max(0, Math.sin(t * Math.PI * 2 * 4.4));
    const breath = Math.sin(t * Math.PI * 2 * 0.45) > -0.75 ? 1 : 0.15;
    env[i] = Math.min(1, syl * (0.35 + 0.25 * Math.abs(Math.sin(t * 2.3))) * breath);
  }
  speaking = { start: now, end: now + ms, env, silent: true };
}

/** Hentikan gerak mulut tanpa suara (mis. saat slide berganti). */
export function maoMouthStop() {
  if (speaking?.silent) speaking = null;
}

/** Sisa waktu (ms) Ikana masih berbicara; 0 bila diam. */
export function voiceBusyMs() {
  return speaking && !speaking.silent ? Math.max(0, speaking.end - performance.now()) : 0;
}

function play(b: Bus, clip: Clip, delay: number) {
  const c = b.ctx;
  // Ditunda lalu ternyata suara soal sudah mulai: jangan menyela.
  if (speechActive()) return 0;
  const t0 = c.currentTime + delay + 0.02;
  // Ucapan baru memotong ucapan lama.
  current?.stop(t0);

  const src = c.createBufferSource();
  src.buffer = clip.buf;
  const g = c.createGain();
  g.gain.value = VOLUME;
  src.connect(g).connect(b.voice);
  src.start(t0);

  const start = performance.now() + (t0 - c.currentTime) * 1000;
  speaking = { start, end: start + clip.buf.duration * 1000, env: clip.env };

  let stopped = false;
  const handle = {
    stop(at: number) {
      if (stopped) return;
      stopped = true;
      g.gain.setTargetAtTime(0, at, 0.015);
      try {
        src.stop(at + 0.08);
      } catch {
        /* sudah berhenti */
      }
    },
  };
  current = handle;
  src.onended = () => {
    stopped = true;
    g.disconnect();
    if (current === handle) current = null;
  };
  return Math.round((t0 - c.currentTime + clip.buf.duration) * 1000);
}

/**
 * Ikana mengucapkan satu seruan. Mengembalikan lama ucapan (ms) termasuk jeda
 * awal (perkiraan bila rekamannya belum termuat), atau 0 bila suara Ikana
 * dimatikan / audio belum boleh berbunyi.
 */
export function maoSay(
  line: MaoLine,
  opts: { delay?: number; variant?: number; important?: boolean; waited?: number } = {},
): number {
  if (!getSound().voice) return 0;
  const b = audio();
  if (!b) return 0;
  // Suara soal sedang berbunyi: tunggu sampai selesai, lalu coba sekali lagi.
  if (speechActive()) {
    const waited = opts.waited ?? 0;
    if (waited >= WAIT_SPEECH) return 0;
    window.setTimeout(() => maoSay(line, { ...opts, delay: 0.15, waited: waited + 200 }), 200);
    return 0;
  }
  if (!allowed(line, opts.important)) return 0;

  // Pilih rekaman acak, tidak sama dengan yang terakhir untuk seruan ini.
  const n: number = LINES[line];
  let k = opts.variant ?? 1 + Math.floor(Math.random() * n);
  if (opts.variant === undefined && n > 1 && k === lastPick[line]) k = (k % n) + 1;
  lastPick[line] = k;
  const name = `${line}-${k}`;
  const delay = opts.delay ?? 0;

  const clip = ready.get(name);
  if (clip) return play(b, clip, delay);

  const asked = performance.now();
  void load(b.ctx, name).then((c) => {
    const late = (performance.now() - asked) / 1000;
    const bus = audio();
    if (c && bus && late <= delay + LATE) play(bus, c, Math.max(0, delay - late));
  });
  return Math.round(delay * 1000 + 900);
}
