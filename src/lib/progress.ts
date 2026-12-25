"use client";

import { useSyncExternalStore } from "react";
import { renameExamKeys } from "@/data/exams/renamed";
import { BADGES, XP, levelInfo, type BadgeFacts } from "@/data/gamify";
import { unitsFor } from "@/data/curriculum";

/**
 * Progres belajar disimpan di perangkat pengguna (localStorage).
 * Tidak ada akun, tidak ada server.
 */

export interface Card {
  /** Kotak Leitner 1..5. Kotak lebih tinggi = jarak ulang lebih lama. */
  box: number;
  due: number;
}

export interface ProgressState {
  done: Record<string, Record<string, number>>; // lang -> unit -> skor terbaik (0..100)
  cards: Record<string, Record<string, Card>>; // lang -> concept -> kartu
  days: string[]; // tanggal aktif, YYYY-MM-DD
  saved: Record<string, string[]>; // lang -> kata yang ditandai dari kamus
  exams: Record<string, Record<string, number>>; // ujian -> bagian -> skor terbaik (0..100)
  xp: number; // total XP
  xpDays: Record<string, number>; // tanggal -> XP hari itu
  badges: string[]; // lencana yang sudah didapat
  goal: number; // target XP harian
  reviews: number; // jumlah kartu hafalan yang pernah diulang
  reads: Record<string, Record<string, number>>; // lang -> bacaan -> skor terbaik (0..100)
  path: Record<string, Record<string, PathNode>>; // lang -> "unit:n" -> hasil pelajaran jalur
  hearts: { n: number; at: number }; // nyawa jalur belajar dan waktu terakhir terisi
  relaxed: boolean; // mode santai: tanpa batas hati
  mistakes: Record<string, Record<string, number>>; // lang -> id kata/frasa -> berapa kali salah
  placed: Record<string, string>; // lang -> unit awal hasil tes penempatan
  grammar: Record<string, Record<string, PathNode>>; // lang -> id topik tata bahasa -> hasil latihan
  shields: number; // perisai runtunan yang siap dipakai (0..MAX_SHIELDS)
  frozen: string[]; // hari yang diselamatkan perisai, YYYY-MM-DD (bukan hari aktif)
  certs: Record<string, Record<string, string>>; // lang -> level (A1..C2) -> tanggal sertifikat YYYY-MM-DD
  skills: Record<string, Record<string, [number, number]>>; // lang -> keterampilan -> [jawaban benar, semua jawaban]
}

export interface PathNode {
  stars: number; // 1..3
  best: number; // akurasi terbaik 0..100
  times: number;
  /** Waktu tercepat dalam milidetik. Hanya dihitung bila akurasinya minimal PASS,
      agar rekor tidak bisa didapat dengan melewati semua soal. */
  ms?: number;
}

/** Hasil menyimpan satu pelajaran, termasuk apakah waktunya memecahkan rekor. */
export interface LessonResult {
  node: PathNode;
  /** true bila waktu kali ini menjadi rekor (termasuk rekor pertama). */
  record: boolean;
  /** Rekor sebelumnya, bila ada. */
  prevMs?: number;
}

export const MAX_HEARTS = 5;
/** Perisai runtunan: didapat tiap kelipatan SHIELD_EVERY hari runtunan, paling banyak MAX_SHIELDS. */
export const MAX_SHIELDS = 2;
export const SHIELD_EVERY = 7;
export const HEART_MS = 30 * 60_000;

const KEY = "tutur:progress:v1";
const EMPTY: ProgressState = {
  done: {},
  cards: {},
  days: [],
  saved: {},
  exams: {},
  xp: 0,
  xpDays: {},
  badges: [],
  goal: 50,
  reviews: 0,
  reads: {},
  path: {},
  hearts: { n: MAX_HEARTS, at: 0 },
  relaxed: false,
  mistakes: {},
  placed: {},
  grammar: {},
  shields: 0,
  frozen: [],
  certs: {},
  skills: {},
};

/* ---------- Peristiwa permainan (untuk maskot dan notifikasi) ---------- */

export type GameEvent =
  | { type: "xp"; amount: number; reason: string; lang?: string }
  | { type: "level"; level: number; title: string }
  | { type: "badge"; id: string }
  | { type: "goal"; goal: number }
  /** Perisai runtunan baru didapat; `n` = jumlah perisai sekarang. */
  | { type: "shield"; n: number; streak: number }
  /** Perisai dipakai untuk menyelamatkan runtunan dari hari yang terlewat. */
  | { type: "shield-used"; used: number; left: number; streak: number }
  /** Semua unit satu level selesai: sertifikat siap. */
  | { type: "cert"; lang: string; level: string };

const gameListeners = new Set<(e: GameEvent) => void>();

export function onGameEvent(cb: (e: GameEvent) => void) {
  gameListeners.add(cb);
  return () => {
    gameListeners.delete(cb);
  };
}

function emit(events: GameEvent[]) {
  events.forEach((e) => gameListeners.forEach((l) => l(e)));
}

/** Jarak ulang per kotak, dalam hari. */
export const BOX_DAYS = [0, 0, 1, 3, 7, 16];

let state: ProgressState = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function read(): ProgressState {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return { ...EMPTY, ...parsed, exams: renameExamKeys(parsed.exams) ?? EMPTY.exams };
  } catch {
    return EMPTY;
  }
}

function ensureLoaded() {
  if (!loaded && typeof window !== "undefined") {
    loaded = true;
    const raw = read();
    // Hari yang terlewat sejak kunjungan terakhir diselamatkan perisai (bila cukup),
    // dan sertifikat untuk level yang sudah tuntas sebelum fitur ini dicatat.
    const { next, used } = protectStreak(raw);
    state = backfillCerts(next);
    if (state !== raw) {
      try {
        window.localStorage.setItem(KEY, JSON.stringify(state));
      } catch {
        /* abaikan */
      }
    }
    // Pendengar (Ikana, notifikasi) baru terpasang setelah halaman tampil.
    if (used) window.setTimeout(() => emit([{ type: "shield-used", used, left: state.shields, streak: streak(state.days, state.frozen) }]), 2500);
  }
}

function commit(next: ProgressState) {
  state = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* penyimpanan penuh atau diblokir: progres tetap berlaku untuk sesi ini */
  }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      state = read();
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useProgress(): ProgressState {
  return useSyncExternalStore(
    subscribe,
    () => {
      ensureLoaded();
      return state;
    },
    () => EMPTY,
  );
}

/** Baca progres saat ini di luar render (mis. di effect). */
export function getProgress(): ProgressState {
  ensureLoaded();
  return state;
}

export function today() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

const dayKey = (x: Date) =>
  `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;

/**
 * Bila ada hari yang terlewat sejak hari aktif terakhir dan perisainya cukup,
 * hari-hari itu ditandai diselamatkan (frozen) sehingga runtunan tidak putus.
 * Bila perisai tidak cukup, tidak ada yang dipakai (runtunan memang putus).
 */
function protectStreak(s: ProgressState): { next: ProgressState; used: number } {
  if (!s.shields || !s.days.length) return { next: s, used: 0 };
  const on = new Set([...s.days, ...s.frozen]);
  const missing: string[] = [];
  const d = new Date();
  d.setDate(d.getDate() - 1);
  while (!on.has(dayKey(d)) && missing.length <= s.shields) {
    missing.push(dayKey(d));
    d.setDate(d.getDate() - 1);
  }
  if (!missing.length || missing.length > s.shields) return { next: s, used: 0 };
  return {
    next: { ...s, shields: s.shields - missing.length, frozen: [...s.frozen, ...missing].slice(-60) },
    used: missing.length,
  };
}

function withToday(s: ProgressState): ProgressState {
  const t = today();
  if (s.days.includes(t)) return s;
  // Hari baru (mis. situs dibiarkan terbuka melewati tengah malam): cek perisai dulu.
  const { next } = protectStreak(s);
  return { ...next, days: [...next.days, t].slice(-400) };
}

/** Level yang semua unitnya sudah lulus (skor ≥ PASS) untuk satu bahasa. */
export function levelsDone(s: ProgressState, lang: string): string[] {
  const by: Record<string, boolean> = {};
  for (const u of unitsFor(lang)) by[u.level] = (by[u.level] ?? true) && (s.done[lang]?.[u.id] ?? 0) >= PASS;
  return Object.entries(by)
    .filter(([, ok]) => ok)
    .map(([lv]) => lv);
}

/** Catat tanggal sertifikat untuk level yang tuntas tapi belum tercatat (tanpa peristiwa). */
function backfillCerts(s: ProgressState): ProgressState {
  let certs = s.certs;
  for (const lang of Object.keys(s.done)) {
    for (const lv of levelsDone(s, lang)) {
      if (certs[lang]?.[lv]) continue;
      certs = { ...certs, [lang]: { ...certs[lang], [lv]: today() } };
    }
  }
  return certs === s.certs ? s : { ...s, certs };
}

export function badgeFacts(s: ProgressState): BadgeFacts {
  const langs = Object.keys(s.done);
  const passed = langs.map((l) => Object.values(s.done[l]).filter((x) => x >= PASS).length);
  const full = langs.some((l) => unitsFor(l).every((u) => (s.done[l]?.[u.id] ?? 0) >= PASS));
  return {
    unitsPassed: passed.reduce((a, b) => a + b, 0),
    languagesWithUnit: passed.filter((n) => n > 0).length,
    fullLanguage: full,
    bestUnit: Math.max(0, ...langs.flatMap((l) => Object.values(s.done[l]))),
    bestLanguage: langs
      .map((l): [number, number] => [unitsFor(l).filter((u) => (s.done[l]?.[u.id] ?? 0) >= PASS).length, unitsFor(l).length])
      .reduce((a, b) => (b[0] / b[1] > a[0] / a[1] ? b : a), [0, unitsFor("jepang").length]),
    perfectUnit: langs.some((l) => Object.values(s.done[l]).some((x) => x >= 100)),
    wordsLearned: Object.keys(s.cards).reduce((n, l) => n + learnedCount(s, l), 0),
    cardsReviewed: s.reviews,
    examParts: Object.values(s.exams).reduce((n, e) => n + Object.keys(e).length, 0),
    readingsB1: Object.values(s.reads).filter((r) => (r.rina ?? 0) >= PASS).length,
    readingsPassed: Object.values(s.reads).reduce((n, r) => n + Object.values(r).filter((x) => x >= PASS).length, 0),
    streak: streak(s.days, s.frozen),
    goalDays: Object.values(s.xpDays).filter((x) => x >= s.goal).length,
    level: levelInfo(s.xp).level,
  };
}

/** Terapkan perubahan progres plus XP, lalu kirim peristiwa naik level, target, dan lencana. */
function commitWithXp(next: ProgressState, amount: number, reason: string, lang?: string) {
  const t = today();
  const before = state;
  let s = withToday(next);
  // Sertifikat dan perisai dikirim lebih dulu: Ikana menampilkannya dan mengantrekan
  // perayaan lain (naik level, lencana) di belakangnya.
  const events: GameEvent[] = [];
  // Perisai runtunan: tiap kali runtunan mencapai kelipatan SHIELD_EVERY hari.
  const run0 = streak(before.days, before.frozen);
  const run1 = streak(s.days, s.frozen);
  if (run1 > run0 && run1 % SHIELD_EVERY === 0 && s.shields < MAX_SHIELDS) {
    s = { ...s, shields: s.shields + 1 };
    events.unshift({ type: "shield", n: s.shields, streak: run1 });
  }
  // Sertifikat: level yang baru saja tuntas untuk bahasa ini.
  if (lang) {
    for (const lv of levelsDone(s, lang)) {
      if (s.certs[lang]?.[lv]) continue;
      s = { ...s, certs: { ...s.certs, [lang]: { ...s.certs[lang], [lv]: t } } };
      events.unshift({ type: "cert", lang, level: lv });
    }
  }
  if (amount > 0) {
    s = { ...s, xp: s.xp + amount, xpDays: { ...s.xpDays, [t]: (s.xpDays[t] ?? 0) + amount } };
    events.push({ type: "xp", amount, reason, lang });
    const l0 = levelInfo(before.xp);
    const l1 = levelInfo(s.xp);
    if (l1.level > l0.level) events.push({ type: "level", level: l1.level, title: l1.title });
    if ((before.xpDays[t] ?? 0) < s.goal && s.xpDays[t] >= s.goal) events.push({ type: "goal", goal: s.goal });
  }
  const facts = badgeFacts(s);
  const fresh = BADGES.filter((b) => !s.badges.includes(b.id) && b.test(facts)).map((b) => b.id);
  if (fresh.length) {
    s = { ...s, badges: [...s.badges, ...fresh] };
    fresh.forEach((id) => events.push({ type: "badge", id }));
  }
  commit(s);
  emit(events);
}

/** XP untuk aksi kecil, mis. jawaban benar. */
export function gainXp(amount: number, reason: string, lang?: string) {
  ensureLoaded();
  commitWithXp(state, amount, reason, lang);
}

export function setGoal(goal: number) {
  ensureLoaded();
  commit({ ...state, goal });
}

export function completeUnit(lang: string, unit: string, score: number) {
  ensureLoaded();
  const prev = state.done[lang]?.[unit] ?? 0;
  let bonus = 0;
  if (score >= PASS && prev < PASS) bonus += XP.unitPass;
  if (score >= 100 && prev < 100) bonus += XP.perfect;
  commitWithXp(
    { ...state, done: { ...state.done, [lang]: { ...state.done[lang], [unit]: Math.max(prev, score) } } },
    bonus,
    score >= 100 ? "Unit sempurna" : "Unit lulus",
    lang,
  );
}

export function saveExamPart(exam: string, part: string, score: number, lang?: string) {
  ensureLoaded();
  const first = state.exams[exam]?.[part] === undefined;
  const prev = state.exams[exam]?.[part] ?? 0;
  commitWithXp(
    { ...state, exams: { ...state.exams, [exam]: { ...state.exams[exam], [part]: Math.max(prev, score) } } },
    first ? XP.examPart : 0,
    "Bagian ujian selesai",
    lang,
  );
}

/** Menyelesaikan soal pemahaman bacaan bertingkat. Bonus hanya saat pertama kali lulus. */
export function completeReading(lang: string, id: string, score: number) {
  ensureLoaded();
  const prev = state.reads[lang]?.[id] ?? 0;
  commitWithXp(
    { ...state, reads: { ...state.reads, [lang]: { ...state.reads[lang], [id]: Math.max(prev, score) } } },
    score >= PASS && prev < PASS ? XP.reading : 0,
    "Bacaan selesai",
    lang,
  );
}

export function reviewCard(lang: string, id: string, knew: boolean) {
  ensureLoaded();
  const deck = state.cards[lang] ?? {};
  const prev = deck[id] ?? { box: 1, due: 0 };
  const box = knew ? Math.min(prev.box + 1, 5) : 1;
  const due = Date.now() + BOX_DAYS[box] * 86_400_000;
  commitWithXp(
    { ...state, reviews: state.reviews + 1, cards: { ...state.cards, [lang]: { ...deck, [id]: { box, due } } } },
    knew ? XP.cardKnew : XP.cardAgain,
    "Kartu hafalan",
    lang,
  );
}

/** Memasukkan kartu ke jadwal ulang tanpa XP (mis. kata yang baru ditandai hafal). Kartu yang sudah terjadwal tidak diubah. */
export function scheduleCards(lang: string, ids: string[], box = 2) {
  ensureLoaded();
  const deck = { ...(state.cards[lang] ?? {}) };
  const due = Date.now() + BOX_DAYS[box] * 86_400_000;
  let changed = false;
  for (const id of ids)
    if (!deck[id]) {
      deck[id] = { box, due };
      changed = true;
    }
  if (changed) commit({ ...state, cards: { ...state.cards, [lang]: deck } });
}

/** Mengeluarkan kartu dari jadwal ulang. */
export function forgetCards(lang: string, ids: string[]) {
  ensureLoaded();
  const deck = { ...(state.cards[lang] ?? {}) };
  let changed = false;
  for (const id of ids)
    if (deck[id]) {
      delete deck[id];
      changed = true;
    }
  if (changed) commit({ ...state, cards: { ...state.cards, [lang]: deck } });
}

export function toggleSaved(lang: string, id: string) {
  ensureLoaded();
  const list = state.saved[lang] ?? [];
  const next = list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
  commit({ ...state, saved: { ...state.saved, [lang]: next } });
}

export function resetProgress() {
  commit(EMPTY);
}

/** Runtunan hari; hari yang diselamatkan perisai (`frozen`) ikut dihitung. */
export function streak(days: string[], frozen: string[] = []) {
  const set = new Set([...days, ...frozen]);
  let count = 0;
  const d = new Date();
  // Hari ini belum aktif tidak memutus runtunan kemarin.
  const key = (x: Date) =>
    `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
  if (!set.has(key(d))) d.setDate(d.getDate() - 1);
  while (set.has(key(d))) {
    count++;
    d.setDate(d.getDate() - 1);
  }
  return count;
}

/** Skor minimal agar sebuah unit dianggap selesai. */
export const PASS = 70;

export function unitsDone(s: ProgressState, lang: string) {
  return Object.entries(s.done[lang] ?? {}).filter(([, score]) => score >= PASS).map(([u]) => u);
}

export function learnedCount(s: ProgressState, lang: string) {
  return Object.values(s.cards[lang] ?? {}).filter((c) => c.box >= 3).length;
}

/* ---------- Jalur belajar: hati dan pelajaran ---------- */

/** Hati saat ini setelah diisi ulang otomatis satu per 30 menit. */
export function heartsNow(s: ProgressState, now = Date.now()) {
  const h = s.hearts ?? { n: MAX_HEARTS, at: 0 };
  if (h.n >= MAX_HEARTS) return { n: MAX_HEARTS, next: 0 };
  const gained = Math.floor((now - h.at) / HEART_MS);
  const n = Math.min(MAX_HEARTS, h.n + Math.max(0, gained));
  const next = n >= MAX_HEARTS ? 0 : h.at + (gained + 1) * HEART_MS;
  return { n, next };
}

export function loseHeart() {
  ensureLoaded();
  if (state.relaxed) return;
  const now = Date.now();
  const cur = heartsNow(state, now);
  const n = Math.max(0, cur.n - 1);
  // Penghitung isi ulang dimulai dari hati pertama yang hilang.
  const at = cur.n >= MAX_HEARTS ? now : cur.next - HEART_MS;
  commit({ ...state, hearts: { n, at } });
}

export function gainHeart(k = 1) {
  ensureLoaded();
  const cur = heartsNow(state);
  const n = Math.min(MAX_HEARTS, cur.n + k);
  commit({ ...state, hearts: { n, at: n >= MAX_HEARTS ? 0 : state.hearts.at || Date.now() } });
}

export function setRelaxed(relaxed: boolean) {
  ensureLoaded();
  commit({ ...state, relaxed });
}

/**
 * Simpan hasil satu pelajaran jalur, beri XP, dan tandai unit selesai bila ini tantangan akhir.
 * `ms` adalah lama pengerjaan; yang tercepat disimpan sebagai rekor pelajaran itu.
 */
export function completeLesson(
  lang: string,
  key: string,
  accuracy: number,
  xp: number,
  unitScore?: { unit: string; score: number },
  ms?: number,
): LessonResult {
  ensureLoaded();
  const prev = state.path[lang]?.[key];
  const stars = accuracy >= 95 ? 3 : accuracy >= 80 ? 2 : 1;
  const counts = ms !== undefined && ms > 0 && accuracy >= PASS;
  const record = counts && (prev?.ms === undefined || ms < prev.ms);
  const fastest = record ? ms : prev?.ms;
  const node: PathNode = {
    stars: Math.max(prev?.stars ?? 0, stars),
    best: Math.max(prev?.best ?? 0, accuracy),
    times: (prev?.times ?? 0) + 1,
    ...(fastest !== undefined ? { ms: fastest } : {}),
  };
  let next: ProgressState = { ...state, path: { ...state.path, [lang]: { ...state.path[lang], [key]: node } } };
  if (unitScore) {
    const p = next.done[lang]?.[unitScore.unit] ?? 0;
    next = { ...next, done: { ...next.done, [lang]: { ...next.done[lang], [unitScore.unit]: Math.max(p, unitScore.score) } } };
  }
  commitWithXp(next, xp, "Pelajaran selesai", lang);
  return { node, record, prevMs: prev?.ms };
}

/**
 * Simpan hasil latihan satu topik tata bahasa: akurasi terbaik, bintang, dan
 * waktu tercepat (dengan aturan yang sama seperti pelajaran jalur).
 */
export function completeGrammar(lang: string, topic: string, accuracy: number, xp: number, ms?: number): LessonResult {
  ensureLoaded();
  const prev = state.grammar?.[lang]?.[topic];
  const stars = accuracy >= 95 ? 3 : accuracy >= 80 ? 2 : 1;
  const counts = ms !== undefined && ms > 0 && accuracy >= PASS;
  const record = counts && (prev?.ms === undefined || ms < prev.ms);
  const fastest = record ? ms : prev?.ms;
  const node: PathNode = {
    stars: Math.max(prev?.stars ?? 0, stars),
    best: Math.max(prev?.best ?? 0, accuracy),
    times: (prev?.times ?? 0) + 1,
    ...(fastest !== undefined ? { ms: fastest } : {}),
  };
  const grammar = { ...state.grammar, [lang]: { ...state.grammar?.[lang], [topic]: node } };
  commitWithXp({ ...state, grammar }, xp, "Latihan tata bahasa", lang);
  return { node, record, prevMs: prev?.ms };
}

/** Format waktu rekor, mis. 1:05. */
export function fmtDuration(ms: number) {
  const s = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/* ---------- Kesalahan dan tes penempatan ---------- */

const MAX_MISTAKES = 60;

/** Mencatat kata atau frasa yang dijawab salah, untuk diulang di sesi "Ulangi kesalahan". */
/** Catat satu jawaban untuk profil keterampilan di dashboard (lihat lib/skills.ts). */
export function noteSkill(lang: string, skill: string, ok: boolean) {
  ensureLoaded();
  const [right, n] = state.skills?.[lang]?.[skill] ?? [0, 0];
  const cur: [number, number] = [right + (ok ? 1 : 0), n + 1];
  commit({ ...state, skills: { ...state.skills, [lang]: { ...state.skills?.[lang], [skill]: cur } } });
}

export function noteMistake(lang: string, id: string) {
  ensureLoaded();
  const cur = { ...(state.mistakes[lang] ?? {}) };
  delete cur[id];
  cur[id] = (state.mistakes[lang]?.[id] ?? 0) + 1;
  // Simpan yang terbaru saja agar daftar tetap ringkas.
  const keys = Object.keys(cur);
  for (const k of keys.slice(0, Math.max(0, keys.length - MAX_MISTAKES))) delete cur[k];
  commit({ ...state, mistakes: { ...state.mistakes, [lang]: cur } });
}

/** Menghapus kata dari daftar kesalahan setelah dijawab benar di sesi ulangan. */
export function clearMistake(lang: string, id: string) {
  ensureLoaded();
  if (!state.mistakes[lang]?.[id]) return;
  const cur = { ...state.mistakes[lang] };
  delete cur[id];
  commit({ ...state, mistakes: { ...state.mistakes, [lang]: cur } });
}

export function mistakeIds(s: ProgressState, lang: string) {
  return Object.keys(s.mistakes?.[lang] ?? {});
}

/** Menyimpan hasil tes penempatan: unit tempat jalur dimulai. Unit sebelumnya tetap terbuka untuk diulang. */
export function setPlacement(lang: string, unit: string | null) {
  ensureLoaded();
  const placed = { ...state.placed };
  if (unit) placed[lang] = unit;
  else delete placed[lang];
  commit({ ...state, placed });
}

