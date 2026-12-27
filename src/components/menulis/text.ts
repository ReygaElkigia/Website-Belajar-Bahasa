import { GAP } from "@/data/writingHelp/gap";
import type { WriteStep } from "@/data/writingHelp";

export interface WriteTask {
  id: string;
  level: string;
  title: string;
  prompt: string;
  minutes: number;
  unit: "kata" | "karakter";
  min: number;
  checklist: string[];
  model: string;
  /** Garis besar isi contoh dalam bahasa Indonesia. */
  gist: string;
  steps: WriteStep[];
}

export interface WriteLang {
  slug: string;
  name: string;
  tts: string;
  dir: "ltr" | "rtl";
}

/** Panjang tulisan dalam satuan tugasnya; sama dengan cara menghitung di latihan ujian. */
export function lengthOf(text: string, unit: WriteTask["unit"]) {
  if (unit === "karakter") return [...text.replace(/\n/g, "")].length;
  return text.trim() ? text.trim().split(/\s+/).length : 0;
}

const TIGHT = new Set(["ja-JP", "zh-CN"]);

/** Menyambung potongan tiap langkah: A1 dan A2 jadi satu paragraf, tingkat lain satu paragraf per langkah. */
export function joinParts(parts: string[], level: string, tts: string) {
  const sep = level.startsWith("A") ? (TIGHT.has(tts) ? "" : " ") : "\n\n";
  return parts
    .map((p) => p.trim())
    .filter(Boolean)
    .join(sep);
}

/** Kalimat-kalimat sebuah naskah beserta sisa spasinya. Bahasa Thai tidak memakai titik: dipotong di spasi, tidak terlalu pendek. */
export function sentencesOf(text: string, tts: string): string[] {
  if (tts.startsWith("th")) {
    const out: string[] = [];
    for (const bit of text.match(/\S+\s*/g) ?? []) {
      const last = out[out.length - 1];
      if (last && last.trim().length < 30 && !last.includes("\n")) out[out.length - 1] += bit;
      else out.push(bit);
    }
    return out;
  }
  return text.match(/[^.!?。！？।؟\n]+(?:[.!?。！？।؟…]+["”»」』)]*)?\s*|[.!?。！？।؟…\n]+\s*/g) ?? [];
}

export interface Bit {
  text: string;
  /** Bentuk untuk dibandingkan; kosong untuk spasi dan tanda baca. */
  key: string;
}

/** Tanpa harakat Arab, huruf kecil. */
const plain = (w: string) => w.toLowerCase().replace(/[\u064B-\u0652]/g, "");

/** Memecah teks menjadi kata; bahasa tanpa spasi memakai pemecah kata milik peramban. */
export function bitsOf(text: string, tts: string): Bit[] {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    return [...new Intl.Segmenter(tts, { granularity: "word" }).segment(text)].map((s) => ({ text: s.segment, key: s.isWordLike ? plain(s.segment) : "" }));
  }
  return (text.match(/[\p{L}\p{M}\p{N}'’]+|[^\p{L}\p{M}\p{N}'’]+/gu) ?? []).map((w) => ({ text: w, key: /[\p{L}\p{N}]/u.test(w) ? plain(w) : "" }));
}

/** Kata isi, bukan partikel atau kata sambung pendek: hanya ini yang ditandai saat dua naskah dibandingkan. */
export function isContent(key: string, tts: string) {
  const letters = (key.match(/\p{L}/gu) ?? []).length;
  const lang = tts.slice(0, 2);
  // Partikel dan akhiran Jepang ditulis dengan hiragana saja.
  if (lang === "ja") return /[\p{Script=Han}\p{Script=Katakana}]/u.test(key);
  if (lang === "zh" || lang === "ko" || lang === "hi") return letters >= 2;
  return letters >= (lang === "ar" || lang === "th" ? 3 : 4);
}

export interface Check {
  ok: boolean;
  text: string;
}

/** Pemeriksaan yang bisa dipastikan tanpa menilai isi atau tata bahasa. */
export function checksOf(text: string, task: WriteTask, parts: string[] | undefined, tts: string): Check[] {
  const out: Check[] = [];
  const n = lengthOf(text, task.unit);
  out.push(n >= task.min ? { ok: true, text: `Panjangnya cukup: ${n} ${task.unit}.` } : { ok: false, text: `Kurang ${task.min - n} ${task.unit} lagi.` });
  const gaps = text.split(GAP).length - 1;
  if (gaps) out.push({ ok: false, text: `Masih ada ${gaps} titik-titik yang belum diisi.` });
  // Hanya untuk yang menulis per langkah; yang langsung menulis naskah tidak punya potongan.
  if (parts?.some((p) => p.trim())) {
    const empty = task.steps.filter((_, i) => !parts[i]?.trim());
    out.push(empty.length ? { ok: false, text: `Langkah yang belum ditulis: ${empty.map((s) => s.title.toLowerCase()).join(", ")}.` } : { ok: true, text: "Semua langkah sudah ditulis." });
  }
  // Huruf besar di awal kalimat, hanya untuk aksara yang punya huruf besar.
  // Baris sesudah sapaan berkoma ("Liebe Anna,") memang boleh huruf kecil.
  const low = sentencesOf(text, tts)
    .map((s) => s.trim())
    .filter((s, i, all) => !all[i - 1]?.endsWith(",") && /^["“«(¡¿]*\p{Ll}/u.test(s));
  if (low.length) out.push({ ok: false, text: `Awal kalimat belum huruf besar: “${low[0].slice(0, 28)}${low[0].length > 28 ? "…" : ""}”` });
  return out;
}

/** Huruf yang tidak ada di papan ketik Indonesia. */
export const EXTRA_KEYS: Record<string, string> = {
  prancis: "é è ê à â ç ù û î ô œ",
  jerman: "ä ö ü ß Ä Ö Ü",
  spanyol: "á é í ó ú ü ñ ¿ ¡",
  italia: "à è é ì ò ù È",
};
