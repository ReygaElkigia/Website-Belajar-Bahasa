import type { Kalimat } from "@/lib/kalimat";
import { tokenize } from "@/lib/kalimat";
import type { Gloss, StoryHit } from "@/lib/storyWords";
import { sentencesDone } from "@/lib/sentenceScores";
import { shuffle } from "@/components/wordlist/words";

/** Kalimat dan bahasa yang sedang dibuka. */
export interface SentenceCtx {
  slug: string;
  /** Nama bahasa, mis. "Jepang". */
  name: string;
  tts: string;
  dir: "ltr" | "rtl";
  /** Kata kamus di tiap kalimat, menurut nomor kalimat. */
  hits: Map<number, StoryHit[]>;
  gloss: Record<string, Gloss>;
}

export interface SentenceUnit {
  id: string;
  title: string;
  level: string;
  list: Kalimat[];
}

export type Q =
  | { kind: "susun"; s: Kalimat; tokens: string[]; order: number[] }
  | { kind: "arti"; s: Kalimat; options: string[]; answer: number }
  | { kind: "isi"; s: Kalimat; from: number; to: number; options: string[]; romans: (string | undefined)[]; answer: number };

const ROUND = 10;

/* ---------- Pengecoh arti ---------- */

const SAME: Record<string, string> = { aku: "saya", ku: "saya", anda: "kamu", kau: "kamu", engkau: "kamu", mu: "kamu", tak: "tidak", hai: "halo", bu: "ibu", pak: "bapak", ayah: "bapak" };
const wordsOf = (s: string) =>
  new Set(
    (s.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [])
      .map((w) => w.replace(/(?:kah|lah)$/u, ""))
      .map((w) => SAME[w] ?? w)
      .filter(Boolean),
  );

/** Dua terjemahan yang hampir sama ("Aku lapar" dan "Saya lapar") tidak boleh jadi pilihan bersama. */
function alike(a: Set<string>, b: Set<string>) {
  const both = [...a].filter((w) => b.has(w)).length;
  return both / (a.size + b.size - both) >= 0.5;
}

function wrongMeanings(s: Kalimat, near: Kalimat[], far: Kalimat[]) {
  const taken = [wordsOf(s.ind)];
  const out: string[] = [];
  // Panjangnya mirip, supaya jawaban tidak ketahuan dari panjang kalimatnya.
  const close = (list: Kalimat[]) => {
    const gap = (x: Kalimat) => Math.abs(x.ind.length - s.ind.length);
    return shuffle([...list].sort((a, b) => gap(a) - gap(b)).slice(0, 14));
  };
  for (const x of [...close(near), ...close(far), ...shuffle(far)]) {
    if (out.length === 3) break;
    const w = wordsOf(x.ind);
    if (x.id === s.id || taken.some((t) => alike(t, w))) continue;
    taken.push(w);
    out.push(x.ind);
  }
  return out;
}

/* ---------- Kata yang hilang ---------- */

interface Option {
  id: string;
  text: string;
  /** Di awal kalimat: huruf besarnya bukan bagian dari kata. */
  first: boolean;
}

const optionsIn = (ctx: SentenceCtx, list: Kalimat[]): Option[] =>
  list.flatMap((s) => (ctx.hits.get(s.id) ?? []).map(([, from, to, id]) => ({ id, text: s.t.slice(from, to), first: from === 0 })));

const parts = (meaning: string) =>
  meaning
    .toLowerCase()
    .replace(/\([^)]*\)/gu, "")
    .split(/[/,;]/u)
    .map((x) => x.trim())
    .filter(Boolean);

const upper = (s: string) => s.charAt(0).toLocaleUpperCase() + s.slice(1);
const cased = (s: string) => s.toLowerCase() !== s.toUpperCase();

function gapFor(ctx: SentenceCtx, s: Kalimat, near: Option[], far: Option[]): Q | null {
  const ind = ` ${(s.ind.toLowerCase().match(/[\p{L}\p{M}]+/gu) ?? []).join(" ")} `;
  const own = ctx.hits.get(s.id) ?? [];
  const mine = new Set(own.map((h) => h[3]));
  for (const [, from, to, id] of shuffle(own)) {
    const right = s.t.slice(from, to);
    // Kalimat yang isinya cuma satu kata tidak punya petunjuk.
    if (right.length >= s.t.replace(/[\s\p{P}]/gu, "").length) continue;
    const meant = new Set(parts(ctx.gloss[id].meaning));
    const taken = new Set([right.toLowerCase()]);
    // Cara baca hanya untuk bentuk kamus; bentuk yang sudah berubah tidak punya.
    const roman = new Map<string, string | undefined>();
    const note = (text: string, of: string) => {
      const { word, roman: r } = ctx.gloss[of];
      roman.set(text, word.split(" / ")[0].toLowerCase() === text.toLowerCase() ? r?.split(" / ")[0] : undefined);
      return text;
    };
    note(right, id);
    const wrong: string[] = [];
    for (const o of [...shuffle(near), ...shuffle(far)]) {
      if (wrong.length === 3) break;
      const m = parts(ctx.gloss[o.id].meaning);
      if (mine.has(o.id) || (o.first && cased(o.text)) || taken.has(o.text.toLowerCase())) continue;
      // Sudah tertulis di kalimatnya sendiri.
      if (s.t.toLowerCase().includes(o.text.toLowerCase())) continue;
      // Artinya juga cocok dengan terjemahannya: bisa ikut benar.
      if (m.some((x) => meant.has(x) || ind.includes(` ${x} `))) continue;
      m.forEach((x) => meant.add(x));
      taken.add(o.text.toLowerCase());
      wrong.push(note(from === 0 ? upper(o.text) : o.text, o.id));
    }
    if (wrong.length < 3) continue;
    const options = shuffle([right, ...wrong]);
    return { kind: "isi", s, from, to, options, romans: options.map((o) => roman.get(o)), answer: options.indexOf(right) };
  }
  return null;
}

/* ---------- Satu ronde ---------- */

function buildFor(ctx: SentenceCtx, s: Kalimat): Q | null {
  const tokens = tokenize(s.t, ctx.tts);
  if (tokens.length < 3 || tokens.length > 9 || new Set(tokens).size < 2) return null;
  let order = shuffle(tokens.map((_, i) => i));
  while (order.every((k, i) => tokens[k] === tokens[i])) order = shuffle(order);
  return { kind: "susun", s, tokens, order };
}

const KINDS = ["arti", "susun", "isi"] as const;

/** Sepuluh soal bergantian jenisnya. Kalimat yang belum pernah benar didahulukan; unit kecil menanyakan kalimatnya dua kali dengan cara lain. */
export function dealRound(ctx: SentenceCtx, list: Kalimat[], all: Kalimat[]): Q[] {
  const done = new Set(sentencesDone(ctx.slug));
  const picked = [...shuffle(list.filter((s) => !done.has(s.id))), ...shuffle(list.filter((s) => done.has(s.id)))].slice(0, ROUND);
  const near = optionsIn(ctx, list);
  const far = optionsIn(ctx, all);
  const used = new Map<number, Set<string>>();
  const out: Q[] = [];
  for (let pass = 0; pass < 2; pass++) {
    for (const s of picked) {
      if (out.length >= ROUND) return out;
      const was = used.get(s.id) ?? new Set();
      for (let i = 0; i < KINDS.length; i++) {
        const kind = KINDS[(out.length + i) % KINDS.length];
        if (was.has(kind)) continue;
        let q: Q | null = null;
        if (kind === "susun") q = buildFor(ctx, s);
        else if (kind === "isi") q = gapFor(ctx, s, near, far);
        else {
          const options = shuffle([s.ind, ...wrongMeanings(s, list, all)]);
          q = { kind, s, options, answer: options.indexOf(s.ind) };
        }
        if (!q) continue;
        out.push(q);
        used.set(s.id, was.add(kind));
        break;
      }
    }
  }
  return out;
}
