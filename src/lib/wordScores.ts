"use client";

import { useSyncExternalStore } from "react";
import { forgetCards, getProgress, reviewCard, scheduleCards } from "./progress";

/**
 * Skor hafalan daftar kosakata per tingkat, disimpan di perangkat.
 * Kunci `<bahasa>:<kata>`, skor 0–3; dianggap hafal mulai 2, sama seperti kanji.
 */
const KEY = "tutur:kosakata:v1";
type Store = Record<string, number>;
export const KNOWN_AT = 2;

let cache: Store | null = null;
const listeners = new Set<() => void>();

function read(): Store {
  if (cache) return cache;
  try {
    cache = JSON.parse(localStorage.getItem(KEY) || "{}") as Store;
  } catch {
    cache = {};
  }
  return cache;
}

function write(next: Store) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* penyimpanan penuh atau diblokir: tetap jalan di memori */
  }
  listeners.forEach((l) => l());
}

const EMPTY: Store = {};

export function useWordScores(): Store {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      const onStorage = (e: StorageEvent) => {
        if (e.key === KEY) {
          cache = null;
          cb();
        }
      };
      window.addEventListener("storage", onStorage);
      return () => {
        listeners.delete(cb);
        window.removeEventListener("storage", onStorage);
      };
    },
    read,
    () => EMPTY,
  );
}

/** Skor saat ini di luar komponen React. */
export const getWordScores = (): Store => read();

export const wordKey = (slug: string, w: string) => `${slug}:${w}`;

export function setWordKnown(key: string, known: boolean) {
  const s = { ...read() };
  if (known) s[key] = 3;
  else delete s[key];
  write(s);
}

/** Jawaban kuis: benar menaikkan skor, salah mengembalikannya ke 0. */
export function recordWord(key: string, correct: boolean) {
  const s = { ...read() };
  s[key] = correct ? Math.min(3, (s[key] ?? 0) + 1) : 0;
  if (!s[key]) delete s[key];
  write(s);
}

export const isWordKnown = (scores: Store, key: string) => (scores[key] ?? 0) >= KNOWN_AT;

/* ---------- Ulangan berjarak ----------
 * Kata yang ditandai hafal masuk jadwal ulang yang sama dengan kartu kosakata
 * Arena (kotak Leitner di progres, id `wl:<kata>`), jadi ikut dihitung di
 * dashboard, pengingat Ikana, dan dek "Jatuh tempo hari ini". Isi kartunya
 * disimpan terpisah supaya Arena bisa menampilkannya tanpa memuat daftar kata.
 */

const CARDS = "tutur:kosakata-kartu:v1";

export interface WordCard {
  /** Kata dalam bahasa sasaran. */
  w: string;
  /** Bacaan: kana, romanisasi, atau jenis kata. */
  r?: string;
  /** Teks yang dibacakan, bila berbeda dari kata. */
  s?: string;
  m: string;
  /** Catatan kata, bila ada. */
  n?: string;
  /** Id tingkat daftar kata, mis. "a1" atau "hsk2". */
  lv: string;
  /** Nama tingkat, mis. "HSK 2". */
  label: string;
}

type CardStore = Record<string, WordCard>;

let cardCache: CardStore | null = null;
const cardListeners = new Set<() => void>();

function readCards(): CardStore {
  if (cardCache) return cardCache;
  try {
    cardCache = JSON.parse(localStorage.getItem(CARDS) || "{}") as CardStore;
  } catch {
    cardCache = {};
  }
  return cardCache;
}

function writeCards(next: CardStore) {
  cardCache = next;
  try {
    localStorage.setItem(CARDS, JSON.stringify(next));
  } catch {
    /* tetap jalan di memori */
  }
  cardListeners.forEach((l) => l());
}

const EMPTY_CARDS: CardStore = {};

export function useWordCards(): CardStore {
  return useSyncExternalStore(
    (cb) => {
      cardListeners.add(cb);
      const onStorage = (e: StorageEvent) => {
        if (e.key === CARDS) {
          cardCache = null;
          cb();
        }
      };
      window.addEventListener("storage", onStorage);
      return () => {
        cardListeners.delete(cb);
        window.removeEventListener("storage", onStorage);
      };
    },
    readCards,
    () => EMPTY_CARDS,
  );
}

/** Id kartu di jadwal ulang progres. */
export const reviewId = (w: string) => `wl:${w}`;
const slugOf = (key: string) => key.slice(0, key.indexOf(":"));

/** Kartu kata yang sudah jatuh tempo (atau semuanya) untuk satu bahasa. */
export function wordCardsFor(cards: CardStore, slug: string, boxes: Record<string, { due: number }>, onlyDue: boolean, now = Date.now()) {
  return Object.entries(cards)
    .filter(([key]) => slugOf(key) === slug)
    .filter(([, c]) => {
      const b = boxes[reviewId(c.w)];
      return b && (!onlyDue || b.due <= now);
    })
    .map(([, c]) => c);
}

/** Menyimpan isi kartu dan menjadwalkan kata-kata hafal yang belum terjadwal. */
export function scheduleWords(slug: string, items: WordCard[]) {
  if (!items.length) return;
  const store = readCards();
  const next = { ...store };
  let changed = false;
  for (const c of items) {
    const key = wordKey(slug, c.w);
    if (!next[key] || next[key].lv !== c.lv || next[key].m !== c.m || next[key].n !== c.n) {
      next[key] = c;
      changed = true;
    }
  }
  if (changed) writeCards(next);
  scheduleCards(
    slug,
    items.map((c) => reviewId(c.w)),
  );
}

function dropWord(slug: string, w: string) {
  const key = wordKey(slug, w);
  const store = readCards();
  if (store[key]) {
    const next = { ...store };
    delete next[key];
    writeCards(next);
  }
  forgetCards(slug, [reviewId(w)]);
}

/** Tanda hafal manual: hafal masuk jadwal ulang (diulang besok), batal hafal keluar dari jadwal. */
export function markWord(slug: string, card: WordCard, known: boolean) {
  setWordKnown(wordKey(slug, card.w), known);
  if (known) scheduleWords(slug, [card]);
  else dropWord(slug, card.w);
}

const isScheduled = (slug: string, w: string) => !!getProgress().cards[slug]?.[reviewId(w)];
const isDue = (slug: string, w: string, now = Date.now()) => {
  const b = getProgress().cards[slug]?.[reviewId(w)];
  return !!b && b.due <= now;
};

/** Hasil ulangan satu kata: naik kotak bila ingat; bila lupa, kembali ke kotak 1 dan tidak lagi dihitung hafal. */
export function reviewWord(slug: string, card: WordCard, ok: boolean) {
  scheduleWords(slug, [card]);
  reviewListCard(slug, reviewId(card.w), ok);
}

/** Ulangan kartu `wl:<kata>` dari Arena: jadwal dan tanda hafal ikut diperbarui. */
export function reviewListCard(slug: string, id: string, ok: boolean) {
  reviewCard(slug, id, ok);
  const s = { ...read() };
  s[wordKey(slug, id.slice(3))] = ok ? 3 : 1;
  write(s);
}

export const isListCard = (id: string) => id.startsWith("wl:");

/**
 * Jawaban kuis daftar kata. Kata terjadwal yang jatuh tempo, atau yang dijawab
 * salah, dihitung sebagai ulangan; kata yang baru jadi hafal masuk jadwal.
 */
export function answerWord(slug: string, card: WordCard, ok: boolean) {
  if (isScheduled(slug, card.w) && (isDue(slug, card.w) || !ok)) return reviewWord(slug, card, ok);
  recordWord(wordKey(slug, card.w), ok);
  if (isWordKnown(read(), wordKey(slug, card.w))) scheduleWords(slug, [card]);
}
