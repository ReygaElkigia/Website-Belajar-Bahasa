import { concepts } from "@/data/curriculum";
import type { Language, Term } from "@/data/types";

/**
 * Mencari kata kamus Tutur di dalam kalimat bacaan, supaya bisa diketuk
 * artinya. Dijalankan saat build. Sebuah kata hanya diterima bila artinya juga
 * ada di terjemahan Indonesia kalimat itu: "back" di "come back" tidak menjadi
 * "punggung", dan "wohne" boleh dikenali sebagai bentuk dari "wohnen".
 */

/** Kata di kalimat ke-`line`: huruf `from` sampai `to`, dan kunci artinya di `gloss`. */
export type StoryHit = [line: number, from: number, to: number, id: string];
export interface Gloss {
  meaning: string;
  word: string;
  roman?: string;
}
export interface StoryWords {
  hits: Record<string, StoryHit[]>;
  gloss: Record<string, Gloss>;
}

const ARTICLES = /^(?:der|die|das|the|to|le|la|les|un|une|el|los|las|il|lo|gli|i|una|uno)\s+|^(?:l['’])/iu;
const NO_SPACE = /^(ja|zh|th)/;
/** Partikel Korea yang boleh menempel di belakang kata. */
const KO_SUFFIX = /^(?:에서|에게|한테|부터|까지|하고|께서|으로|로|은|는|이|가|을|를|에|의|와|과|도|만|들|이에요|예요|입니다|이|죠|요)*$/u;
/** Akhiran setelah kata kerja satu suku kata: 가는 dari 가다, tetapi bukan 보통 dari 보다. */
const KO_ENDING = /^[요는고면서지니려기러여]/u;
/** Terlalu sering berarti lain: 이 "ini", 그 "itu". */
const SKIP = new Set(["이", "그"]);
/** Kata yang awalannya kebetulan sama dengan kata kamus lain. */
const LOOKALIKE = new Set(["wird", "wert", "whereas", "quando", "plans", "لذلك"]);
/** Kata sambung dan sandang Arab yang menempel di depan kata. */
const AR_PREFIX = /^(?:وال|بال|كال|فال|لل|ال|و|ف|ب|ل|ك)/u;

/** Tanda vokal Arab: ada di sebagian teks, tidak ada di kamus. */
const HARAKAT = /[\u064b-\u0652\u0670\u0640]/u;
const strip = (s: string, tts: string) => {
  const t = s.toLowerCase().normalize("NFC");
  return /^ar/.test(tts) ? t.replace(new RegExp(HARAKAT, "gu"), "").replace(/[أإآ]/gu, "ا") : t;
};

/** Padanan yang lazim di terjemahan: "kamu" ditulis Anda, "tidak" ditulis bukan. */
const ALSO: Record<string, string[]> = {
  kamu: ["anda", "mu"],
  saya: ["aku", "ku"],
  tidak: ["bukan", "tak"],
  dia: ["ia", "nya", "beliau"],
  sekarang: ["kini"],
  sesudah: ["setelah"],
  namun: ["tetapi", "tapi"],
  sehingga: ["jadi"],
  mengerjakan: ["melakukan"],
  semua: ["segala", "seluruh"],
  pelajar: ["siswa"],
};
/** Sama, untuk arti yang terdiri dari beberapa kata. */
const ALSO_PHRASE: Record<string, string[]> = {
  "malam hari": ["malam"],
  "saudara laki-laki": ["kakak", "adik"],
  "saudara perempuan": ["kakak", "adik"],
  "sepeda motor": ["motor"],
  "hari ini": ["sekarang"],
};

/** Akar kata Indonesia yang kasar: "memasaknya" dan "masakan" sama-sama "asak". */
function root(w: string) {
  let s = w.replace(/(?:nya|lah|kah|ku|mu)$/u, "");
  if (s.length > 5) s = s.replace(/(?:kan|an|i)$/u, "");
  for (const p of ["memper", "meny", "meng", "mem", "men", "me", "ber", "ter", "di", "peng", "pen", "pem", "per", "se", "ke"])
    if (s.startsWith(p) && s.length - p.length >= 3) return s.slice(p.length);
  return s;
}
const words = (s: string) => s.toLowerCase().match(/[\p{L}\p{M}]+/gu) ?? [];

interface Entry {
  id: string;
  /** Bentuk tulis yang dicari, tanpa kata sandang. */
  form: string;
}

/** Arti kata muncul di terjemahan Indonesia kalimatnya. */
function meansIn(meaning: string, sentence: Set<string>, roots: Set<string>) {
  return meaning
    .replace(/\([^)]*\)/gu, "")
    .split(/[/,;]/u)
    .some((part) => {
      const ws = words(part);
      if (ALSO_PHRASE[part.trim()]?.some((x) => sentence.has(x))) return true;
      return ws.length > 0 && ws.every((w) => sentence.has(w) || (w.length > 3 && roots.has(root(w))) || ALSO[w]?.some((x) => sentence.has(x)));
    });
}

const INFINITIVE = /(?:[aeiî]r|re|en|ть|ти|ना)$/u;

/** Panjang awalan yang sama. */
function common(a: string, b: string) {
  let n = 0;
  while (n < a.length && n < b.length && a[n] === b[n]) n++;
  return n;
}

/** Teks apa pun yang berisi kalimat dan terjemahannya: bacaan, atau kalimat nyata satu unit. */
interface Source {
  id: string;
  sentences: { text: string; meaning: string }[];
}

export function storyWords(l: Pick<Language, "tts" | "vocab">, readings: Source[]): StoryWords {
  const { tts } = l;
  const meaning = new Map(concepts.map((c) => [c.id, c.word]));
  const entries: Entry[] = [];
  const exact = new Map<string, Entry[]>();
  for (const c of concepts) {
    const t: Term | undefined = l.vocab[c.id];
    if (!t) continue;
    for (const alt of t.word.split(" / ")) {
      const form = strip(alt.replace(/\([^)]*\)|[!?！？¡¿.。]/gu, "").trim(), tts).replace(ARTICLES, "");
      if (!form || SKIP.has(form) || form.startsWith("-") || form.endsWith("-") || form.startsWith("~")) continue;
      const e = { id: c.id, form };
      entries.push(e);
      exact.set(form, [...(exact.get(form) ?? []), e]);
    }
  }
  const longest = Math.max(...[...exact.keys()].map((f) => words(f).length));
  const out: StoryWords = { hits: {}, gloss: {} };

  for (const r of readings) {
    const hits: StoryHit[] = [];
    r.sentences.forEach((s, line) => {
      // "enam belas" bukan "enam".
      const id = new Set(words(s.meaning.replace(/\p{L}+ (?=belas|puluh|ratus)/giu, "")));
      const roots = new Set([...id].map(root));
      const fits = (e: Entry) => meansIn(meaning.get(e.id) ?? "", id, roots);
      const best = (list: Entry[] | undefined) => list?.find(fits);
      const text = strip(s.text, tts);
      // Letak huruf di teks yang sudah dibersihkan → letaknya di kalimat asli.
      const place = [...s.text].flatMap((c, i) => (/^ar/.test(tts) && HARAKAT.test(c) ? [] : [i]));
      if (text.length !== (/^ar/.test(tts) ? place.length : s.text.length)) return;
      place.push(s.text.length);
      const at = (i: number) => (/^ar/.test(tts) ? place[i] : i);
      const add = (from: number, to: number, e: Entry) => hits.push([line, at(from), at(to), e.id]);
      if (NO_SPACE.test(tts)) findJoined(text, tts, exact, entries, best, fits, add);
      else findSpaced(text, tts, exact, entries, longest, best, fits, add);
    });
    if (!hits.length) continue;
    out.hits[r.id] = hits;
    for (const [, , , id] of hits) {
      const t = l.vocab[id];
      out.gloss[id] ??= { meaning: meaning.get(id) ?? "", word: t.word, ...(t.roman ? { roman: t.roman } : {}) };
    }
  }
  return out;
}

type Add = (from: number, to: number, e: Entry) => void;

/** Bahasa yang memisahkan kata dengan spasi. */
function findSpaced(text: string, tts: string, exact: Map<string, Entry[]>, entries: Entry[], longest: number, best: (l?: Entry[]) => Entry | undefined, fits: (e: Entry) => boolean, add: Add) {
  const toks = [...text.matchAll(/[\p{L}\p{M}]+(?:['’-][\p{L}\p{M}]+)*/gu)].map((m) => ({ at: m.index, end: m.index + m[0].length, w: m[0] }));
  for (let i = 0; i < toks.length; i++) {
    let done = false;
    for (let n = Math.min(longest, toks.length - i); n >= 1 && !done; n--) {
      const from = toks[i].at;
      const to = toks[i + n - 1].end;
      const e = best(exact.get(text.slice(from, to)));
      if (!e) continue;
      add(from, to, e);
      i += n - 1;
      done = true;
    }
    if (done) continue;
    let { at, end, w } = toks[i];
    // l'anniversaire dicari sebagai anniversaire, grandfather's sebagai grandfather.
    const cut = w.search(/['’]/u);
    if (cut > 0) {
      const after = cut <= 3 && w.length - cut > 3;
      if (after) at += cut + 1;
      else end = at + cut;
      w = after ? w.slice(cut + 1) : w.slice(0, cut);
      const e = best(exact.get(w));
      if (e) {
        add(at, end, e);
        continue;
      }
    }
    if (/^ko/.test(tts)) {
      // Kata benda dengan partikel: 학교에서. Yang terpanjang menang.
      const noun = entries.filter((e) => w.startsWith(e.form) && w.length > e.form.length && KO_SUFFIX.test(w.slice(e.form.length)) && fits(e)).sort((a, b) => b.form.length - a.form.length);
      const e = noun[0];
      if (e) {
        add(at, at + e.form.length, e);
        continue;
      }
      const verb = entries.find((x) => x.form.endsWith("다") && w.startsWith(x.form.slice(0, -1)) && (x.form.length > 2 || KO_ENDING.test(w.slice(1))) && fits(x));
      if (verb) add(at, end, verb);
      continue;
    }
    if (/^ar/.test(tts) && !LOOKALIKE.has(w)) {
      const pre = AR_PREFIX.exec(w)?.[0].length ?? 0;
      const e = pre ? best(exact.get(w.slice(pre))) : undefined;
      if (e) {
        add(at, end, e);
        continue;
      }
    }
    if (LOOKALIKE.has(w)) continue;
    // Bentuk berubah: awalan yang sama cukup panjang, dan artinya ada di terjemahan.
    let top: Entry | undefined;
    let score = 0;
    for (const e of entries) {
      if (/\s/u.test(e.form)) continue;
      const n = common(w, e.form);
      // Tiga huruf yang sama cukup hanya untuk kata kerja (vivo dari vivir); selain itu than ~ that ikut lolos.
      const near = n / Math.max(w.length, e.form.length);
      const sc = near + (n === e.form.length ? 0.1 : 0);
      if (n < (INFINITIVE.test(e.form) ? 3 : 4) || near < 0.6 || sc <= score || !fits(e)) continue;
      top = e;
      score = sc;
    }
    if (top) add(at, end, top);
  }
}

/** Jepang, Mandarin, Thai: kata terpanjang yang awal dan akhirnya tepat di batas kata. */
function findJoined(text: string, tts: string, exact: Map<string, Entry[]>, entries: Entry[], best: (l?: Entry[]) => Entry | undefined, fits: (e: Entry) => boolean, add: Add) {
  const edges = [0, ...[...new Intl.Segmenter(tts, { granularity: "word" }).segment(text)].map((p) => p.index + p.segment.length)];
  const ja = /^ja/.test(tts);
  for (let i = 0; i < edges.length - 1; i++) {
    let hit = false;
    for (let k = Math.min(edges.length - 1, i + 6); k > i && !hit; k--) {
      const w = text.slice(edges[i], edges[k]);
      const e = best(exact.get(w));
      if (!e) continue;
      add(edges[i], edges[k], e);
      i = k - 1;
      hit = true;
    }
    if (hit || !ja) continue;
    // 食べます dari 食べる: kanji dan awal okurigananya sama.
    const rest = text.slice(edges[i]);
    const e = entries
      .filter((x) => /[\u3041-\u3096]$/u.test(x.form) && /\p{Script=Han}/u.test(x.form) && rest.startsWith(x.form.slice(0, -1)) && !/^\p{Script=Han}/u.test(rest.slice(x.form.length - 1)) && fits(x))
      .sort((a, b) => b.form.length - a.form.length)[0];
    if (!e) continue;
    const tail = /^(?:[\u3041-\u3096]{0,2}?(?:ました|ません|ます)|[\u3041-\u3096]{0,2})/u.exec(rest.slice(e.form.length - 1))?.[0].length ?? 0;
    let to = edges[i] + e.form.length - 1 + tail;
    to = edges.find((x) => x >= to) ?? to;
    add(edges[i], to, e);
    while (i < edges.length - 1 && edges[i + 1] < to) i++;
  }
}
