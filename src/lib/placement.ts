import { mainForm, segment, shuffle, speechScore } from "@/lib/lessons";
import { scrap, wordKey } from "@/components/daily/pieces";

/** Tes penempatan: pembuat soal, penilaian per level, dan jalannya pendakian. */

export interface PItem {
  id: string;
  word: string;
  roman?: string;
  meaning: string;
  pos?: string;
}

export interface PlacementLevel {
  level: string;
  /** Kemampuan di level ini, dalam kata sehari-hari. */
  goal: string;
  unit: { id: string; index: number; title: string };
  words: PItem[];
  phrases: PItem[];
}

export type Skill = "kata" | "dengar" | "baca" | "susun";
export const SKILLS: { id: Skill; name: string }[] = [
  { id: "kata", name: "Kosakata" },
  { id: "dengar", name: "Mendengar" },
  { id: "baca", name: "Memahami kalimat" },
  { id: "susun", name: "Menyusun kalimat" },
];

/** "balik": artinya ditampilkan, kata bahasa asingnya yang dipilih. */
export type Kind = "arti" | "balik" | "dengar" | "baca" | "susun";

export interface Question {
  kind: Kind;
  skill: Skill;
  item: PItem;
  /** Pilihan jawaban, termasuk `item`. Kosong untuk soal susun. */
  options: PItem[];
  answer: string[];
  tiles: string[];
}

export interface Mark {
  level: number;
  skill: Skill;
  item: PItem;
  ok: boolean;
  unsure?: boolean;
}

/* ---------- Penilaian ---------- */

/** Lima soal per level, ditambah dua soal penentu bila hasilnya di ambang. */
export const BASE = 5;
export const FULL = 7;

/**
 * Lulus dengan paling banyak satu salah dari lima. Dua salah: dua soal penentu
 * harus benar semua. Tiga salah: gagal, sisanya tidak perlu ditanyakan. Peluang
 * lulus karena menebak saja di bawah 1 persen per level.
 */
export function verdict(marks: boolean[]): "pass" | "fail" | "more" {
  const wrong = marks.filter((m) => !m).length;
  if (wrong >= 3) return "fail";
  if (marks.length >= FULL || (marks.length >= BASE && wrong <= 1)) return "pass";
  return "more";
}

/* ---------- Pembuat soal ---------- */

const glosses = (m: string) =>
  m
    .toLowerCase()
    .replace(/\([^)]*\)/g, " ")
    .split(/[/,;]/)
    .map((x) => x.replace(/[^\p{L}\p{N}\s-]/gu, " ").replace(/\s+/g, " ").trim())
    .filter(Boolean);
const within = (a: string, b: string) => ` ${a} `.includes(` ${b} `) || ` ${b} `.includes(` ${a} `);

/** Dua kata yang artinya atau tulisannya tumpang tindih tidak boleh jadi pilihan di soal yang sama. */
export function clash(a: PItem, b: PItem) {
  const wa = a.word.split(" / ").map(wordKey);
  if (b.word.split(" / ").some((w) => wa.includes(wordKey(w)))) return true;
  const gb = glosses(b.meaning);
  return glosses(a.meaning).some((x) => gb.some((y) => within(x, y)));
}

/** Mirip bahasa Indonesia (inflation, inflasi), jadi bisa ditebak tanpa belajar. */
export function cognate(it: PItem) {
  const latin = [it.word, it.roman ?? ""].flatMap((w) => w.split(" / ")).filter((w) => /^[\p{Script=Latin}\p{M}\s'-]+$/u.test(w));
  return latin.some((w) => glosses(it.meaning).some((g) => speechScore(w, g) >= 0.55));
}

function choices(item: PItem, pool: PItem[], sentence: boolean): PItem[] {
  const free = shuffle(pool.filter((x) => x.id !== item.id && !clash(item, x)));
  // Kalimat: pengecoh yang panjangnya setara. Kata: pengecoh dari jenis kata yang sama.
  const ranked = sentence
    ? free.sort((a, b) => Math.abs(a.meaning.length - item.meaning.length) - Math.abs(b.meaning.length - item.meaning.length)).slice(0, 7)
    : [...free.filter((x) => x.pos === item.pos), ...free.filter((x) => x.pos !== item.pos)];
  const out: PItem[] = [];
  for (const x of sentence ? shuffle(ranked) : ranked) {
    if (out.length === 3) break;
    if (!out.some((o) => clash(o, x))) out.push(x);
  }
  return shuffle([item, ...out]);
}

/** Kalimat yang enak disusun: tidak terlalu pendek supaya tidak bisa ditebak, tidak terlalu panjang untuk layar HP. */
export function buildable(p: PItem, tts: string) {
  const n = segment(mainForm(p.word), tts).length;
  return n >= 3 && n <= 8;
}

function tilesFor(item: PItem, pool: PItem[], tts: string) {
  const answer = segment(mainForm(item.word), tts);
  const used = new Set(answer.map(wordKey));
  const extra: string[] = [];
  for (const p of shuffle(pool)) {
    if (extra.length === 2) break;
    const w = shuffle(segment(mainForm(p.word), tts))[0];
    if (!w || used.has(wordKey(w)) || scrap(w, tts)) continue;
    used.add(wordKey(w));
    extra.push(w);
  }
  return { answer, tiles: shuffle([...answer, ...extra]) };
}

/** Tujuh soal untuk satu level: lima soal utama, lalu dua soal penentu. */
export function makeQuestions(lv: PlacementLevel, tts: string, voice: boolean): Question[] {
  const words = shuffle(lv.words.filter((w) => !cognate(w)));
  const phrases = shuffle(lv.phrases);
  const at = phrases.findIndex((p) => buildable(p, tts));
  const build = at < 0 ? undefined : phrases.splice(at, 1)[0];
  const word = (kind: "arti" | "balik"): Question => {
    const item = words.shift()!;
    return { kind, skill: "kata", item, options: choices(item, lv.words, false), answer: [], tiles: [] };
  };
  const line = (kind: "dengar" | "baca"): Question => {
    const item = phrases.shift()!;
    return { kind, skill: kind, item, options: choices(item, lv.phrases, true), answer: [], tiles: [] };
  };
  const last: Question = build ? { kind: "susun", skill: "susun", item: build, options: [], ...tilesFor(build, lv.phrases, tts) } : line("baca");
  return [word("arti"), voice ? line("dengar") : word("balik"), line("baca"), word("balik"), last, voice ? line("dengar") : line("baca"), word("arti")];
}

/* ---------- Pendakian ---------- */

export interface Run {
  /** Level yang sedang diuji. */
  li: number;
  from: number;
  climb: Record<number, "pass" | "fail">;
  marks: Mark[];
  qs: Question[];
  qi: number;
  phase: "soal" | "pos" | "hasil";
  /** Level berikutnya, saat sedang di pos. */
  next: number | null;
}

/** Naik setelah lulus, turun setelah gagal, selesai begitu batasnya ketemu. */
export function nextStop(climb: Run["climb"], li: number, total: number): number | null {
  if (climb[li] === "pass") return li + 1 < total && climb[li + 1] !== "fail" ? li + 1 : null;
  return li > 0 && climb[li - 1] !== "pass" ? li - 1 : null;
}

/** Level tertinggi yang lulus, atau -1. */
export const topPassed = (climb: Run["climb"]) => Object.keys(climb).reduce((m, k) => (climb[+k] === "pass" ? Math.max(m, +k) : m), -1);

export const startRun = (from: number, qs: Question[]): Run => ({ li: from, from, climb: {}, marks: [], qs, qi: 0, phase: "soal", next: null });

export const levelMarks = (run: Run) => run.marks.filter((m) => m.level === run.li);

/** Setelah satu soal dijawab: soal berikutnya, pos berikutnya, atau hasil. */
export function advance(run: Run, total: number): Run {
  const marks = levelMarks(run);
  const v = verdict(marks.map((m) => m.ok));
  if (v === "more") return { ...run, qi: marks.length };
  const climb = { ...run.climb, [run.li]: v };
  const next = nextStop(climb, run.li, total);
  return { ...run, climb, next, phase: next === null ? "hasil" : "pos" };
}

/* ---------- Hasil terakhir, disimpan di perangkat ---------- */

export interface PlacementResult {
  date: string;
  /** Level tertinggi yang lulus; kosong bila A1 belum lulus. */
  level: string | null;
}

const KEY = "tutur:penempatan:v1";

export function lastPlacement(slug: string): PlacementResult | undefined {
  try {
    const r = JSON.parse(localStorage.getItem(KEY) ?? "{}")?.[slug];
    return r && typeof r.date === "string" ? r : undefined;
  } catch {
    return undefined;
  }
}

export function savePlacement(slug: string, r: PlacementResult) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...JSON.parse(localStorage.getItem(KEY) ?? "{}"), [slug]: r }));
  } catch {
    /* penyimpanan penuh atau diblokir */
  }
}
