/**
 * Latihan Tanya jawab dengan Ikana: tipe data dan mesin balasan.
 *
 * Mesin balasan sengaja dipisah lewat antarmuka ChatEngine. Versi sekarang
 * (offlineEngine) menilai jawaban di perangkat tanpa AI: bahasa yang dipakai,
 * panjang, kemiripan dengan contoh jawaban, dan kata kunci. Kelak mesin lain
 * (misalnya yang memanggil AI lewat server) cukup memenuhi antarmuka yang sama.
 */

import { CHAT_REACTIONS, type ReactKind, type ReactLine } from "@/data/chatReactions";
import { gradeFree, speechScore } from "@/lib/lessons";
import type { MascotMood } from "@/components/mascot/Mascot";

export type ChatLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

/** Satu kalimat bahasa target beserta cara baca dan artinya. */
export interface ChatLine {
  word: string;
  roman?: string;
  baca?: string;
  meaning: string;
}

/** Satu giliran: Ikana berkata/bertanya, pengguna menjawab bebas. */
export interface ChatTurn {
  ask: ChatLine;
  /** Contoh jawaban yang wajar. */
  example: ChatLine;
  /** Kata kunci yang diharapkan (pertanyaan terbuka B2–C2). */
  keywords?: string[];
  kind: "dialog" | "open";
}

export interface ChatTopic {
  id: string;
  title: string;
  level: ChatLevel;
  /** Peran Ikana, mis. "Pelayan"; kosong untuk pertanyaan terbuka. */
  partner?: string;
  /** Peran pengguna bila bukan dirinya sendiri. */
  you?: string;
  scene?: string;
  turns: ChatTurn[];
}

export interface ChatContext {
  slug: string;
  tts: string;
  langName: string;
}

export type Verdict = "empty" | "lang" | "short" | "good" | "great";

export interface ChatReply {
  verdict: Verdict;
  /** Tanggapan Ikana dalam bahasa target (kosong bila jawaban belum ada). */
  react?: ChatLine;
  /** Penjelasan dalam bahasa Indonesia. */
  note: string;
  mood: MascotMood;
  /** Jawaban belum bisa dinilai: tetap di pertanyaan yang sama. */
  retry: boolean;
  /** Kata kunci atau kata contoh yang ikut terpakai. */
  used: string[];
}

export interface ChatEngine {
  reply(turn: ChatTurn, answer: string, ctx: ChatContext): ChatReply;
}

/* ---------- Pemeriksa bahasa ---------- */

/** Aksara bahasa target. Bahasa beraksara Latin tidak tercantum. */
const SCRIPT: Record<string, RegExp> = {
  ja: /[\u3040-\u30ff\u4e00-\u9fff]/,
  zh: /[\u4e00-\u9fff]/,
  ko: /[\uac00-\ud7af\u1100-\u11ff]/,
  ar: /[\u0600-\u06ff]/,
  ru: /[\u0400-\u04ff]/,
  th: /[\u0e00-\u0e7f]/,
  hi: /[\u0900-\u097f]/,
};

/** Kata tugas bahasa Indonesia yang jarang muncul di bahasa target beraksara Latin. */
const INDO = new Set(
  "saya aku kamu anda tidak bukan yang dan ini itu mau ada bisa sudah belum terima kasih apa dari dengan untuk akan sedang juga karena tapi tetapi kalau bagaimana berapa siapa kapan dimana mana sekali banyak sangat baik".split(
    " ",
  ),
);

const loose = (s: string) =>
  s
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[\p{P}\p{S}]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

const NO_SPACE = /^(ja|zh|th)/;

/** Jawaban dianggap bukan bahasa target bila tidak memuat aksaranya, atau didominasi kata Indonesia. */
function wrongLanguage(answer: string, tts: string): boolean {
  const code = tts.slice(0, 2);
  const script = SCRIPT[code];
  if (script) return !script.test(answer);
  const words = loose(answer).split(" ").filter(Boolean);
  if (!words.length) return false;
  const hits = words.filter((w) => INDO.has(w)).length;
  return hits >= 2 && hits / words.length >= 0.34;
}

/** Panjang jawaban: kata untuk bahasa berspasi, kira-kira dua huruf per kata untuk bahasa tanpa spasi. */
function lengthOf(answer: string, tts: string) {
  const t = loose(answer);
  if (!t) return 0;
  return NO_SPACE.test(tts) ? Math.round(t.replace(/\s/g, "").length / 2) : t.split(" ").length;
}

/** Kata-kata isi dari contoh jawaban yang juga dipakai pengguna (bahasa berspasi saja). */
function sharedWords(answer: string, example: string, tts: string): string[] {
  if (NO_SPACE.test(tts)) return [];
  const said = new Set(loose(answer).split(" "));
  const seen = new Set<string>();
  return loose(example)
    .split(" ")
    .filter((w) => [...w].length >= 3 && said.has(w) && !seen.has(w) && seen.add(w));
}

/* ---------- Mesin offline ---------- */

let rot = 0;
function pickReact(slug: string, kind: ReactKind): ChatLine | undefined {
  const list = CHAT_REACTIONS[slug]?.[kind];
  if (!list?.length) return undefined;
  const [word, reading]: ReactLine = list[rot++ % list.length];
  return { word, roman: reading || undefined, meaning: "" };
}

export const offlineEngine: ChatEngine = {
  reply(turn, answer, { slug, tts, langName }) {
    const said = answer.trim();
    if (!said) {
      return { verdict: "empty", note: "Belum ada jawaban yang tertangkap. Coba lagi, atau ketik jawabanmu.", mood: "think", retry: true, used: [] };
    }
    if (wrongLanguage(said, tts)) {
      return {
        verdict: "lang",
        react: pickReact(slug, "lang"),
        note: `Sepertinya jawabanmu belum dalam bahasa ${langName}. Coba lagi, atau tekan Lewati untuk melihat contoh jawabannya.`,
        mood: "think",
        retry: true,
        used: [],
      };
    }

    const len = lengthOf(said, tts);
    const sim = speechScore(said, turn.example.word);
    const shared = sharedWords(said, turn.example.word, tts);
    const kw = turn.keywords?.length ? gradeFree(said, turn.keywords, tts) : undefined;
    const used = kw ? kw.used : shared;

    const great = sim >= 0.72 || (kw ? kw.ok : shared.length >= 3);
    if (great) {
      return {
        verdict: "great",
        react: pickReact(slug, "great"),
        note: kw
          ? `Jawaban lengkap, dengan kata kunci ${kw.used.join(", ")}.`
          : sim >= 0.72
            ? "Jawabanmu hampir sama dengan contoh. Sekarang coba variasikan dengan kalimatmu sendiri."
            : "Jawabanmu nyambung dan memakai kata yang tepat.",
        mood: "cheer",
        retry: false,
        used,
      };
    }
    if (len <= 1) {
      return {
        verdict: "short",
        react: pickReact(slug, "short"),
        note: "Jawabannya baru satu kata. Coba jawab dengan kalimat lengkap seperti contoh di bawah.",
        mood: "think",
        retry: false,
        used,
      };
    }
    return {
      verdict: "good",
      react: pickReact(slug, "good"),
      note: kw
        ? kw.used.length
          ? `Bagus, kamu memakai ${kw.used.join(", ")}. Coba tambahkan juga: ${kw.missing.slice(0, 2).join(", ")}.`
          : `Kalimatmu sudah bahasa ${langName}. Supaya lebih kaya, coba pakai kata seperti ${turn.keywords!.slice(0, 2).join(", ")}.`
        : shared.length
          ? `Bagus, kamu memakai ${shared.join(", ")} seperti di contoh. Bandingkan sisanya dengan contoh di bawah.`
          : `Kalimatmu sudah bahasa ${langName}. Ikana belum bisa memeriksa artinya satu per satu, jadi bandingkan dengan contoh di bawah.`,
      mood: "happy",
      retry: false,
      used,
    };
  },
};

/* ---------- Catatan latihan di perangkat ---------- */

export const CHAT_KEY = "tutur:tanya:v1";

export interface ChatMemory {
  /** Topik yang pernah diselesaikan per bahasa. */
  done: Record<string, string[]>;
  last?: Record<string, string>;
}

export function readChatMemory(): ChatMemory {
  try {
    const raw = localStorage.getItem(CHAT_KEY);
    if (raw) return { done: {}, ...JSON.parse(raw) };
  } catch {
    /* rusak atau diblokir */
  }
  return { done: {} };
}

export function saveTopicDone(slug: string, topic: string) {
  const m = readChatMemory();
  const list = new Set(m.done[slug] ?? []);
  list.add(topic);
  const next: ChatMemory = { ...m, done: { ...m.done, [slug]: [...list] }, last: { ...m.last, [slug]: topic } };
  try {
    localStorage.setItem(CHAT_KEY, JSON.stringify(next));
  } catch {
    /* diblokir */
  }
}
