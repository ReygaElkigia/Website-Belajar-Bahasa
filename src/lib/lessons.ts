/**
 * Penyusun pelajaran jalur belajar. Setiap unit dipecah menjadi pelajaran
 * singkat: Pengantar (Ikana menjelaskan tujuan dan tata bahasa unit), lalu
 * satu pelajaran "Kata baru" untuk setiap lima kata, diselingi
 * latihan kalimat (Lengkapi kalimat, Pakai kata) setiap dua pelajaran kata,
 * lalu Frasa dan Tantangan unit. Setiap pelajaran berisi sekitar sepuluh
 * latihan beragam yang dibuat dari kosakata, frasa, tata bahasa, dan dialog
 * unit itu.
 */

import { concepts, phraseConcepts } from "@/data/curriculum";
import { EXTRA_PHRASES_PER_UNIT, FREE_UNITS, LESSON_DIALOG, LESSON_FREE, LESSON_PHRASES_2, SPEAKING_UNITS } from "@/data/speaking/units";
import type { Drill, DrillOpt } from "@/data/grammarDrills/parse";
import type { TeachSlide } from "@/data/languageIntro";

export interface Item {
  id: string;
  word: string;
  roman?: string;
  /** Cara baca dengan ejaan Indonesia (bahasa beraksara Latin). */
  baca?: string;
  meaning: string;
  note?: string;
  kind: "word" | "phrase";
  /** Gambar bantu (emoji) untuk kartu bergambar di awal latihan; lihat data/conceptPictures. */
  pic?: string;
  /** Kelas kata (nomina, verba, ...) dari kurikulum; dipakai untuk latihan menyusun frasa. */
  pos?: string;
  /** Teks yang dibacakan bila berbeda dari tulisannya (mis. huruf "th" dibacakan "think, this"). */
  say?: string;
  /** Pelajaran huruf atau kanji di Jalur: teks soal menyesuaikan ("Huruf baru", "Bagaimana bunyinya?"). */
  glyph?: "huruf" | "kanji";
}

/** Teks yang dibacakan untuk sebuah kata, frasa, atau huruf. */
export const voiceOf = (it: Item) => it.say ?? it.word;

export interface UnitPack {
  id: string;
  title: string;
  level: string;
  words: Item[];
  phrases: Item[];
  /** Dialog untuk pelajaran Percakapan. */
  dialog?: DialogPack;
  /** Pertanyaan terbuka untuk pelajaran Bicara bebas (unit B2–C2). */
  free?: FreePack[];
  /** Soal isian tata bahasa dari topik unit ini (id = <topik>:<nomor>). */
  drills?: { id: string; drill: Drill }[];
  /** Slide penjelasan Ikana untuk pelajaran Pengantar (tujuan unit dan tata bahasanya). */
  teach?: TeachSlide[];
  /** Unit tanpa aturan baru: soal ulasan aturan unit sebelumnya untuk Pengantar. */
  review?: { id: string; drill: Drill }[];
}

/** Satu pertanyaan Bicara bebas: pertanyaan, contoh jawaban, dan kata kunci penilai. */
export interface FreePack {
  id: string;
  question: Item;
  answer: Item;
  keywords: { word: string; reading?: string; meaning: string }[];
}

/** Satu baris dialog: a = lawan bicara (diperankan Ikana), b = pengguna. */
export interface DialogLine extends Item {
  who: "a" | "b";
}

export interface DialogPack {
  title: string;
  partner: string;
  /** Peran pengguna bila bukan dirinya sendiri, mis. "Resepsionis". */
  you?: string;
  scene: string;
  lines: DialogLine[];
}

export type Exercise =
  | { type: "intro"; item: Item; options: Item[]; pics?: boolean }
  | { type: "meaning"; item: Item; options: Item[]; pics?: boolean }
  | { type: "word"; item: Item; options: Item[] }
  | { type: "listen"; item: Item; options: Item[] }
  | { type: "match"; items: Item[] }
  | { type: "type"; item: Item }
  /** listen: kalimat hanya diperdengarkan (tanpa tulisan), lalu disusun dari ubin. */
  | { type: "build"; item: Item; dir: "to-id" | "to-target"; tiles: string[]; answer: string[]; listen?: boolean }
  | { type: "speak"; item: Item }
  /** Isian: soal tata bahasa, atau "Lengkapi kalimat" dari frasa unit (badge Kosakata). */
  | { type: "gap"; id: string; drill: Drill; options: DrillOpt[]; badge?: string }
  /** Menulis huruf: ghost = jiplak huruf samar; tanpa ghost = tulis dari ingatan. file = data urutan goresan di public/strokes. */
  | { type: "write"; item: Item; file?: string; guides: WriteGuides; ghost: boolean }
  /** Percakapan: baca dan dengarkan seluruh dialog dulu. */
  | { type: "dialog"; dialog: DialogPack }
  /** Percakapan: pilih balasan untuk baris lawan bicara sebelum baris ke-at. */
  | { type: "reply"; dialog: DialogPack; at: number; options: Item[] }
  /** Percakapan: bermain peran, ucapkan baris ke-at setelah mendengar lawan bicara. */
  | { type: "roleplay"; dialog: DialogPack; at: number }
  /** Bicara bebas: jawab pertanyaan terbuka dengan kalimat sendiri. */
  | { type: "free"; prompt: FreePack };

/** Garis bantu kotak tulis per aksara (sama dengan latihan menulis di halaman Huruf). */
export type WriteGuides = "cjk" | "latin" | "arab" | "thai" | "deva";

/** Bahan latihan menulis untuk satu aksara: garis bantu dan berkas data goresan per huruf. */
export interface WriteInfo {
  guides: WriteGuides;
  files: Record<string, string>;
}

/** Bahan satu topik tata bahasa untuk dilatih. */
export interface GrammarPack {
  id: string;
  title: string;
  level: string;
  drills: Drill[];
  examples: { text: string; roman?: string; meaning: string }[];
  /** Penjelasan topik, ditampilkan Ikana sebelum soal bila dibuka dari Jalur. */
  body?: string;
  /** Slide Trik guru les sesudah penjelasan (topik A1–A2). */
  coach?: TeachSlide;
}

export interface LessonDef {
  n: number;
  key: string;
  title: string;
  about: string;
  icon: "book" | "chat" | "talk" | "free" | "trophy" | "puzzle" | "teach";
}

/** Pelajaran Pengantar di awal setiap unit: Ikana menjelaskan tujuan dan tata bahasa unit, lalu soal singkat. */
export const LESSON_INTRO = 0;

/** Jumlah kata baru per pelajaran. */
export const WORDS_PER_LESSON = 5;
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

const wordsInUnit = (unit: string) => concepts.filter((c) => c.unit === unit).length;
const phrasesInUnit = (unit: string) => phraseConcepts.filter((p) => p.unit === unit).length + (SPEAKING_UNITS.has(unit) ? EXTRA_PHRASES_PER_UNIT : 0);
/** Frasa dibagi dua pelajaran bila lebih dari 6. */
const splitPhrases = (unit: string) => phrasesInUnit(unit) > 6;

/** Latihan kalimat di sela pelajaran kata: n = LESSON_USE + k (k = 0, 1, ...). */
export const LESSON_USE = 50;
const USE_KINDS = [
  { title: "Lengkapi kalimat", about: "Isi kata yang hilang dalam kalimat, lalu dengarkan dan susun kalimatnya." },
  { title: "Pakai kata", about: "Pilih kata dan bentuk yang tepat, susun kalimat, dan balas percakapan." },
] as const;

/** Latihan kalimat ke-berapa (0, 1, ...) untuk nomor pelajaran n; -1 bila bukan. */
export function useLessonIndex(n: number) {
  return n >= LESSON_USE && n < LESSON_USE + 20 ? n - LESSON_USE : -1;
}

/**
 * Pelajaran satu unit, berurutan. Nomor pelajaran (n) dan kuncinya tetap:
 * 0 Pengantar (penjelasan Ikana), 1 dan 2 untuk sepuluh kata pertama, 3 Frasa, 4 Tantangan; kata tambahan
 * mendapat n = 5, 6, ... dan disisipkan sebelum Frasa. Setiap dua pelajaran
 * kata (bila masih ada kata berikutnya) disela latihan kalimat n = 50, 51, ...
 * agar jalur tidak berisi "Kata baru" terus. Progres lama tetap cocok.
 */
export function lessonDefs(unit: string): LessonDef[] {
  const chunks = Math.max(2, Math.ceil(wordsInUnit(unit) / WORDS_PER_LESSON));
  const extra: LessonDef[] = Array.from({ length: chunks - 2 }, (_, k) => ({
    n: 5 + k,
    key: `${unit}:${5 + k}`,
    title: `Kata baru ${ROMAN[2 + k] ?? 3 + k}`,
    about: "Lima kata berikutnya, plus ulangan kata sebelumnya.",
    icon: "book",
  }));
  const wordDefs: LessonDef[] = [
    { n: 1, key: `${unit}:1`, title: "Kata baru I", about: "Kenali lima kata pertama.", icon: "book" },
    { n: 2, key: `${unit}:2`, title: "Kata baru II", about: "Lima kata berikutnya, plus ulangan.", icon: "book" },
    ...extra,
  ];
  const words: LessonDef[] = [];
  wordDefs.forEach((d, i) => {
    words.push(d);
    if (i % 2 === 1 && i < wordDefs.length - 1) {
      const k = (i - 1) / 2;
      const kind = USE_KINDS[k % USE_KINDS.length];
      words.push({ n: LESSON_USE + k, key: `${unit}:${LESSON_USE + k}`, title: kind.title, about: kind.about, icon: "puzzle" });
    }
  });
  return [
    { n: LESSON_INTRO, key: `${unit}:${LESSON_INTRO}`, title: "Pengantar", about: "Ikana menjelaskan tujuan unit dan aturan tata bahasanya.", icon: "teach" },
    ...words,
    { n: 3, key: `${unit}:3`, title: splitPhrases(unit) ? "Frasa I" : "Frasa", about: "Susun kalimat dan dengarkan frasa unit.", icon: "chat" },
    ...(splitPhrases(unit)
      ? [{ n: LESSON_PHRASES_2, key: `${unit}:${LESSON_PHRASES_2}`, title: "Frasa II", about: "Frasa berikutnya, plus ulangan.", icon: "chat" as const }]
      : []),
    ...(SPEAKING_UNITS.has(unit)
      ? [{ n: LESSON_DIALOG, key: `${unit}:${LESSON_DIALOG}`, title: "Percakapan", about: "Dengarkan dialog, pilih balasan, lalu bermain peran dan bicara.", icon: "talk" as const }]
      : []),
    ...(FREE_UNITS.has(unit)
      ? [{ n: LESSON_FREE, key: `${unit}:${LESSON_FREE}`, title: "Bicara bebas", about: "Jawab pertanyaan terbuka dengan kalimatmu sendiri.", icon: "free" as const }]
      : []),
    { n: 4, key: `${unit}:4`, title: "Tantangan unit", about: "Campuran semua latihan. Lulus dengan akurasi 70% untuk menamatkan unit.", icon: "trophy" },
  ];
}

/**
 * Jalur Cepat bicara: pelajaran Ucapan siap pakai (n = 80, dan 81 bila frasa
 * unit lebih dari 6), lalu Percakapan dan Bicara bebas yang sama dengan jalur
 * Akademik. Tanpa huruf, kosakata lepas, tata bahasa, mengetik, atau bacaan.
 */
export const LESSON_TALK = 80;
export const LESSON_TALK_2 = 81;

export function talkDefs(unit: string): LessonDef[] {
  const two = splitPhrases(unit);
  return [
    { n: LESSON_TALK, key: `${unit}:${LESSON_TALK}`, title: two ? "Ucapan siap pakai I" : "Ucapan siap pakai", about: "Dengarkan ucapan sehari-hari, pahami artinya, lalu tirukan.", icon: "chat" },
    ...(two ? [{ n: LESSON_TALK_2, key: `${unit}:${LESSON_TALK_2}`, title: "Ucapan siap pakai II", about: "Ucapan berikutnya, plus ulangan.", icon: "chat" as const }] : []),
    ...(SPEAKING_UNITS.has(unit)
      ? [{ n: LESSON_DIALOG, key: `${unit}:${LESSON_DIALOG}`, title: "Percakapan", about: "Dengarkan dialog, pilih balasan, lalu bermain peran dan bicara.", icon: "talk" as const }]
      : []),
    ...(FREE_UNITS.has(unit)
      ? [{ n: LESSON_FREE, key: `${unit}:${LESSON_FREE}`, title: "Bicara bebas", about: "Jawab pertanyaan terbuka dengan kalimatmu sendiri.", icon: "free" as const }]
      : []),
  ];
}

/** Pelajaran satu unit menurut jalur yang dipilih. */
export function pathDefs(unit: string, mode: "akademik" | "bicara"): LessonDef[] {
  return mode === "bicara" ? talkDefs(unit) : lessonDefs(unit);
}

/** Semua pelajaran satu unit dari kedua jalur, untuk mencari pelajaran menurut nomornya. */
export const anyDefs = (unit: string): LessonDef[] => [...lessonDefs(unit), ...talkDefs(unit).filter((d) => d.n === LESSON_TALK || d.n === LESSON_TALK_2)];

/** Pelajaran kata baru ke-berapa (0, 1, 2, ...) untuk nomor pelajaran n; -1 bila bukan pelajaran kata. */
export function wordLessonIndex(n: number) {
  return n === 1 || n === 2 ? n - 1 : n >= 5 && n < LESSON_PHRASES_2 ? n - 3 : -1;
}

/* ---------- Utilitas ---------- */

export function shuffle<T>(a: T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

const sample = <T,>(a: T[], n: number) => shuffle(a).slice(0, n);

/**
 * Kata untuk soal pasangkan: tanpa dua kata yang tulisannya atau artinya sama
 * (mis. 发现 = temuan dan penemuan), agar setiap pasangan hanya punya satu jawaban.
 */
function matchSet(list: Item[], n = 5) {
  const words = new Set<string>();
  const meanings = new Set<string>();
  const out: Item[] = [];
  for (const it of list) {
    if (words.has(it.word) || meanings.has(it.meaning)) continue;
    words.add(it.word);
    meanings.add(it.meaning);
    out.push(it);
    if (out.length === n) break;
  }
  return out;
}

function options(item: Item, pool: Item[], n = 4) {
  const others = pool.filter((p) => p.id !== item.id && p.meaning !== item.meaning && p.word !== item.word);
  return shuffle([item, ...sample(others, n - 1)]);
}

/** Gambar yang terlihat hampir sama dianggap satu gambar (matahari, fajar, malam). */
const LOOKALIKE: string[][] = [
  ["☀", "🌞"],
  ["🌅", "🌄"],
  ["🌙", "🌃"],
];

/**
 * Kunci pembanding gambar: tanpa warna kulit, pemilih varian, dan penyambung,
 * jadi 👋 dan 👋🏼, atau 🗺️ dan 🗺, tidak pernah muncul bersama sebagai pilihan.
 */
export function picKey(pic: string) {
  const base = pic.replace(/[\u{1F3FB}-\u{1F3FF}\uFE0F\u200D]/gu, "");
  const group = LOOKALIKE.findIndex((g) => g.includes(base));
  return group >= 0 ? `~${group}` : base;
}

/**
 * Pilihan bergambar: kata dan dua pengecoh yang semuanya punya gambar berbeda.
 * null bila gambarnya kurang, sehingga soal memakai pilihan tulisan biasa.
 */
function picOptions(item: Item, pool: Item[], near: Item[] = []): Item[] | null {
  if (!item.pic) return null;
  const used = new Set([picKey(item.pic)]);
  // Kata yang tulisannya sama (mis. 发现 = temuan dan penemuan) tidak boleh muncul dua kali.
  const words = new Set([item.word]);
  const picked: Item[] = [];
  // Pengecoh dari unit yang sama didahulukan, baru dari unit lain.
  for (const p of [...shuffle(near), ...shuffle(pool)]) {
    if (!p.pic || used.has(picKey(p.pic)) || words.has(p.word) || p.id === item.id || p.meaning === item.meaning) continue;
    used.add(picKey(p.pic));
    words.add(p.word);
    picked.push(p);
    if (picked.length === 2) return shuffle([item, ...picked]);
  }
  return null;
}

/** Soal arti dengan gambar bila bisa, untuk bagian awal latihan. */
function pictureChoice(type: "intro" | "meaning", item: Item, pool: Item[], near?: Item[]): Exercise {
  const po = picOptions(item, pool, near);
  return po ? { type, item, options: po, pics: true } : { type, item, options: options(item, pool) };
}

/** Bentuk utama kata (sebelum " / "), dipakai untuk suara dan pengetikan. */
export const mainForm = (w: string) => w.split(" / ")[0].trim();

// Termasuk tanda baca Arab (، ؛ ؟) dan Dewanagari (। ॥) agar tidak menempel pada ubin kata.
const PUNCT = /[.,!?;:"“”‘’¿¡。、，；：！？「」…()«»—–\-،؛؟।॥]/g;

/** Pecah kalimat menjadi ubin kata. Bahasa tanpa spasi memakai Intl.Segmenter. */
export function segment(text: string, locale: string): string[] {
  const clean = text.replace(PUNCT, " ").replace(/\s+/g, " ").trim();
  const Seg = (Intl as unknown as { Segmenter?: new (l: string, o: { granularity: "word" }) => { segment(s: string): Iterable<{ segment: string; isWordLike?: boolean }> } }).Segmenter;
  const noSpace = /^(ja|zh|th)/.test(locale);
  if (noSpace && Seg) {
    const out: string[] = [];
    for (const s of new Seg(locale, { granularity: "word" }).segment(clean)) {
      if (s.isWordLike || s.segment.trim()) {
        const t = s.segment.trim();
        if (t) out.push(t);
      }
    }
    // Gabungkan potongan satu huruf berturut-turut agar ubin tidak terlalu banyak.
    const merged: string[] = [];
    for (const t of out) {
      const last = merged[merged.length - 1];
      if (last && [...last].length === 1 && [...t].length === 1 && merged.length > 0) merged[merged.length - 1] = last + t;
      else merged.push(t);
    }
    return merged.length ? merged : [clean];
  }
  if (noSpace) {
    const chars = [...clean.replace(/\s/g, "")];
    const out: string[] = [];
    for (let i = 0; i < chars.length; i += 2) out.push(chars.slice(i, i + 2).join(""));
    return out;
  }
  return clean.split(" ").filter(Boolean);
}

/* ---------- Menyusun frasa dari kata yang baru dikenalkan ---------- */

/** Arti utama tanpa keterangan: "ayam (daging)" -> "ayam", "Tuan / Bapak" -> "Tuan". */
const plainMeaning = (m: string) => m.split(" / ")[0].replace(/\s*\([^)]*\)/g, "").trim();

/**
 * Gabungkan dua kata benda dengan "dan" dalam bahasa tujuan, mis. 水と寿司
 * (mizu to sushi) = "air dan sushi". tiles = ubin untuk menyusun ke bahasa
 * tujuan, atau null bila kata sambungnya menempel (Arab).
 */
function pairPhrase(a: Item, b: Item, locale: string): { item: Item; tiles: string[] | null } {
  const A = mainForm(a.word);
  const B = mainForm(b.word);
  const ra = a.roman ? mainForm(a.roman) : undefined;
  const rb = b.roman ? mainForm(b.roman) : undefined;
  const r = (join: string) => (ra && rb ? `${ra}${join}${rb}` : undefined);
  const lang = locale.slice(0, 2);
  let word: string;
  let roman: string | undefined;
  let tiles: string[] | null;
  if (lang === "ja") [word, roman, tiles] = [`${A}と${B}`, r(" to "), [A, "と", B]];
  else if (lang === "zh") [word, roman, tiles] = [`${A}和${B}`, r(" hé "), [A, "和", B]];
  else if (lang === "ko") [word, roman, tiles] = [`${A}하고 ${B}`, r("-hago "), [`${A}하고`, B]];
  else if (lang === "ar") [word, roman, tiles] = [`${A} و${B}`, r(" wa-"), null];
  else {
    const AND: Record<string, [string, string?]> = {
      th: ["และ", "lae"],
      hi: ["और", "aur"],
      ru: ["и", "i"],
      en: ["and"],
      fr: ["et"],
      de: ["und"],
      it: ["e"],
      // Spanyol: "y" menjadi "e" sebelum bunyi i-.
      es: [/^h?i(?![aeiouáéíóú])/i.test(B) ? "e" : "y"],
    };
    const [and, andRoman] = AND[lang] ?? ["+"];
    [word, roman, tiles] = [`${A} ${and} ${B}`, andRoman ? r(` ${andRoman} `) : undefined, [A, and, B]];
  }
  const meaning = `${plainMeaning(a.meaning)} dan ${plainMeaning(b.meaning)}`;
  return { item: { id: `pair:${a.id}+${b.id}`, word, roman, meaning, kind: "phrase" }, tiles };
}

/**
 * Latihan menyusun frasa dari kata yang sudah dikenalkan di pelajaran ini:
 * pertama ke bahasa Indonesia, lalu ke bahasa tujuan. Pengecoh juga diambil
 * dari kata yang sudah dikenalkan, jadi tidak ada kata yang belum pernah dilihat.
 */
function phraseBuilds(fresh: Item[], locale: string): Exercise[] {
  const nouns = shuffle(fresh.filter((w) => w.pos === "nomina"));
  const out: Exercise[] = [];
  const extrasFrom = (list: string[], answer: string[], n: number) =>
    shuffle([...new Set(list)].filter((t) => t && !answer.includes(t))).slice(0, n);
  if (nouns.length >= 2) {
    const first = pairPhrase(nouns[0], nouns[1], locale);
    const answer = segment(first.item.meaning, "id");
    const others = fresh.filter((w) => w !== nouns[0] && w !== nouns[1]).flatMap((w) => segment(plainMeaning(w.meaning), "id"));
    out.push({ type: "build", item: first.item, dir: "to-id", answer, tiles: shuffle([...answer, ...extrasFrom(others, answer, 3)]) });
  }
  if (nouns.length >= 3) {
    const [x, y] = nouns.length >= 4 ? [nouns[2], nouns[3]] : [nouns[2], nouns[0]];
    const second = pairPhrase(x, y, locale);
    if (second.tiles) {
      const others = fresh.filter((w) => w !== x && w !== y).map((w) => mainForm(w.word));
      out.push({ type: "build", item: second.item, dir: "to-target", answer: second.tiles, tiles: shuffle([...second.tiles, ...extrasFrom(others, second.tiles, 2)]) });
    }
  }
  // Unit tanpa cukup kata benda (mis. sapaan): susun arti kata yang lebih dari satu kata.
  if (!out.length) {
    const multi = fresh.filter((w) => segment(plainMeaning(w.meaning), "id").length >= 2);
    for (const w of shuffle(multi).slice(0, 2)) {
      const answer = segment(plainMeaning(w.meaning), "id");
      const others = fresh.filter((o) => o !== w).flatMap((o) => segment(plainMeaning(o.meaning), "id"));
      out.push({ type: "build", item: { ...w, meaning: plainMeaning(w.meaning) }, dir: "to-id", answer, tiles: shuffle([...answer, ...extrasFrom(others, answer, 3)]) });
    }
  }
  return out;
}

function buildExercise(item: Item, dir: "to-id" | "to-target", locale: string, pool: Item[]): Extract<Exercise, { type: "build" }> {
  const answer = dir === "to-id" ? segment(item.meaning, "id") : segment(item.word, locale);
  const extraSource = pool.filter((p) => p.id !== item.id);
  const extra = new Set<string>();
  for (const p of shuffle(extraSource)) {
    for (const t of dir === "to-id" ? segment(p.meaning, "id") : segment(p.word, locale)) {
      if (!answer.includes(t)) extra.add(t);
      if (extra.size >= Math.min(4, Math.max(2, Math.ceil(answer.length / 2)))) break;
    }
    if (extra.size >= 3) break;
  }
  return { type: "build", item, dir, answer, tiles: shuffle([...answer, ...extra]) };
}

/* ---------- Latihan kalimat: lengkapi, dengar dan susun, tata bahasa, balasan ---------- */

/** Bahasa dengan soal isian yang diperbanyak: kalimat dialog ikut jadi sumber, isian kata tugas, soal lebih banyak per pelajaran. */
const RICH_CLOZE = /^(ja|zh|ko|th|en|de|fr|es|it|ru|ar|hi)/;
/** Bahasa yang soal isiannya hanya kata unit dan partikel/kata tugas (tanpa cadangan potongan kalimat). */
const FUNC_ONLY = /^(ja|zh|ko)/;
/** Awal teks berupa tanda baca: kata sebelumnya ada di akhir kalimat atau anak kalimat. */
const PUNCT_START = /^[\s。．.!！?？,，、;；:：…]/u;

/** Bahasa yang katanya menempel pada partikel atau tanpa spasi: cari sebagai potongan teks. */
const SUBSTRING_LANG = /^(ja|zh|th|ko)/;
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, (c) => `\\${c}`);

/** Kata sandang di depan kata benda: "der Hund" juga dicari sebagai "Hund" (mis. di "den Hund"). */
const ARTICLES = new Set(["der", "die", "das", "den", "dem", "des", "ein", "eine", "the", "a", "an", "le", "la", "les", "l'", "un", "une", "el", "los", "las", "il", "lo", "gli", "i", "uno", "una"]);

/**
 * Letak sebuah kata unit di dalam kalimat, atau null. Kata dengan kata
 * sandang juga dicari tanpa kata sandangnya. Kata satu huruf CJK dilewati
 * karena mudah tertukar dengan bagian kata lain (日 di 日本).
 */
/**
 * Bentuk kata Jepang yang dicari di kalimat (shape): 0 bentuk kamus, 1 tanpa する
 * (勉強する → 勉強します), 2 tanpa kana terakhir (食べる → 食べません), 3 kanji
 * awalnya saja (働く → 働いて, 辛い → 辛く). Bentuk 1–3 hanya untuk verba dan
 * adjektiva; pengecohnya memakai bentuk yang sama agar tidak tertebak dari bentuknya.
 */
const JA_SHAPES: ((w: string) => string | null)[] = [
  (w) => w,
  (w) => (w.endsWith("する") && [...w].length > 2 ? w.slice(0, -2) : null),
  (w) => (/[\u3041-\u3096]$/.test(w) && /\p{Script=Han}/u.test(w) && [...w].length >= 2 ? w.slice(0, -1) : null),
  (w) => w.match(/^\p{Script=Han}+/u)?.[0] ?? null,
];
const JA_INFLECTS = new Set(["verba", "adjektiva"]);

/* ---------- Bahasa Korea: batchim, kata benda, partikel ---------- */

/** Huruf akhir suku kata Hangul: 0 tanpa batchim, 1 batchim ㄹ, 2 batchim lain; -1 bukan Hangul. */
function koFinal(word: string): number {
  const c = word.codePointAt(word.length - 1) ?? 0;
  if (c < 0xac00 || c > 0xd7a3) return -1;
  const jong = (c - 0xac00) % 28;
  return jong === 0 ? 0 : jong === 8 ? 1 : 2;
}

/** Partikel Korea: bentuk [setelah konsonan, setelah vokal], romanisasi, dan fungsinya. */
const KO_PARTICLES: Record<string, { forms: [string, string]; roman: [string, string]; role: string }> = {
  topic: { forms: ["은", "는"], roman: ["eun", "neun"], role: "menandai topik kalimat (은 setelah konsonan, 는 setelah vokal)" },
  subj: { forms: ["이", "가"], roman: ["i", "ga"], role: "menandai subjek (이 setelah konsonan, 가 setelah vokal)" },
  obj: { forms: ["을", "를"], roman: ["eul", "reul"], role: "menandai objek (을 setelah konsonan, 를 setelah vokal)" },
  dir: { forms: ["으로", "로"], roman: ["euro", "ro"], role: "menandai arah, alat, atau peran (으로 setelah konsonan selain ㄹ)" },
  and: { forms: ["과", "와"], roman: ["gwa", "wa"], role: "berarti “dan” atau “dengan” (과 setelah konsonan, 와 setelah vokal)" },
  e: { forms: ["에", "에"], roman: ["e", "e"], role: "menandai tujuan, waktu, atau tempat keberadaan" },
  eseo: { forms: ["에서", "에서"], roman: ["eseo", "eseo"], role: "menandai tempat kegiatan atau asal (“dari”)" },
  ui: { forms: ["의", "의"], roman: ["ui", "ui"], role: "menandai kepemilikan" },
  ege: { forms: ["에게", "에게"], roman: ["ege", "ege"], role: "berarti “kepada” (untuk orang atau hewan)" },
  hante: { forms: ["한테", "한테"], roman: ["hante", "hante"], role: "berarti “kepada” (untuk orang atau hewan, lisan)" },
  buteo: { forms: ["부터", "부터"], roman: ["buteo", "buteo"], role: "berarti “mulai dari”" },
  kkaji: { forms: ["까지", "까지"], roman: ["kkaji", "kkaji"], role: "berarti “sampai”" },
  hago: { forms: ["하고", "하고"], roman: ["hago", "hago"], role: "berarti “dan” atau “dengan”" },
  do: { forms: ["도", "도"], roman: ["do", "do"], role: "berarti “juga”" },
};
/**
 * Pengecoh per partikel, dipilih agar tidak bermakna sama: 은/는, 이/가, 을/를
 * saling bisa menggantikan, begitu pula 에/로 (arah) dan 에게/한테.
 */
const KO_WRONG: Record<string, string[]> = {
  topic: ["e", "eseo", "dir"],
  subj: ["e", "eseo", "dir"],
  obj: ["e", "eseo", "dir"],
  // 에 dan 에서 tidak saling jadi pengecoh: 자카르타에/에서 살아요 sama-sama benar.
  e: ["subj", "ui", "and"],
  eseo: ["subj", "ui", "and"],
  ui: ["e", "eseo", "dir"],
  dir: ["ui", "and", "eseo"],
  and: ["eseo", "dir", "obj"],
  hago: ["eseo", "dir", "obj"],
  ege: ["eseo", "ui", "dir"],
  hante: ["eseo", "ui", "dir"],
  buteo: ["ui", "and", "obj"],
  kkaji: ["ui", "and", "obj"],
  do: ["eseo", "ui", "dir"],
};
/** Bentuk partikel yang cocok untuk kata benda ini. */
function koForm(key: string, stem: string): { text: string; roman: string } {
  const p = KO_PARTICLES[key];
  const fin = koFinal(stem);
  const i = key === "dir" ? (fin === 2 ? 0 : 1) : fin === 0 ? 1 : 0;
  return { text: p.forms[i], roman: p.roman[i] };
}
/** Akhiran yang boleh menempel pada kata benda Korea (partikel, jamak, kopula). */
const KO_SUFFIX = /^(?:에서|에게|한테|부터|까지|하고|께서|으로|로|은|는|이|가|을|를|에|의|와|과|도|만|들|이에요|예요|이야|야|입니다|이죠|죠|요)*$/u;
/** Kata benda umum yang belum ada di kosakata tetapi sering dipakai di kalimat. */
const KO_EXTRA_NOUNS = ["저희", "나", "오늘", "내일", "어제", "여기", "거기", "저기", "근처", "내년", "작년", "올해", "요즘", "이분", "음식", "요리", "일정", "정보", "결과", "내용", "경우", "관심", "영향", "연습", "시골", "바닷가", "부분", "제안", "자카르타", "일주일", "주말", "아침", "저녁", "점심"];
const nounCache = new WeakMap<Item[], Set<string>>();
let koNouns = new Set<string>(KO_EXTRA_NOUNS);
const NOUN_POS = new Set(["nomina", "kata ganti", "kata tanya", "arah", "kata tunjuk"]);
/** Kata benda bahasa yang sedang dipelajari (bentuk utama), dari seluruh kosakata. */
function setNouns(words: Item[]) {
  let set = nounCache.get(words);
  if (!set) {
    set = new Set(KO_EXTRA_NOUNS);
    for (const w of words) if (NOUN_POS.has(w.pos ?? "")) set.add(mainForm(w.word));
    nounCache.set(words, set);
  }
  koNouns = set;
  let info = infoCache.get(words);
  if (!info) {
    info = { nouns: new Set(), adjs: new Set(), art: new Map() };
    for (const w of words) {
      const main = mainForm(w.word);
      const parts = main.split(/\s+/);
      if (w.pos === "nomina") {
        info.nouns.add(unmark(parts[parts.length - 1]));
        if (parts.length === 2) info.art.set(parts[1].toLowerCase(), parts[0].toLowerCase());
      } else if (w.pos === "adjektiva" && parts.length === 1) info.adjs.add(unmark(main));
    }
    infoCache.set(words, info);
  }
  vocabNouns = info.nouns;
  vocabAdjs = info.adjs;
  nounArt = info.art;
}

/** Partikel Korea yang bisa dikosongkan: kata benda yang dikenal + satu partikel di akhir kata. */
function koGaps(text: string): { at: number; stem: string; key: string; text: string }[] {
  const out: { at: number; stem: string; key: string; text: string }[] = [];
  const keys = Object.keys(KO_PARTICLES);
  for (const m of text.matchAll(/[\p{L}\p{M}]+/gu)) {
    const tok = m[0];
    for (const key of keys) {
      const forms = new Set(KO_PARTICLES[key].forms);
      const form = [...forms].find((x) => tok.endsWith(x) && tok.length > x.length);
      if (!form) continue;
      const stem = tok.slice(0, -form.length);
      if (!koNouns.has(stem) || koForm(key, stem).text !== form) continue;
      out.push({ at: (m.index ?? 0) + stem.length, stem, key, text: form });
      break;
    }
  }
  return out;
}

/** Potongan kata beserta posisinya (Intl.Segmenter), kosong bila peramban tidak mendukung. */
function segments(text: string, locale: string): { segment: string; index: number }[] {
  const Seg = (Intl as unknown as { Segmenter?: new (l: string, o: { granularity: "word" }) => { segment(s: string): Iterable<{ segment: string; index: number }> } }).Segmenter;
  return Seg ? [...new Seg(locale, { granularity: "word" }).segment(text)] : [];
}

/**
 * Kata Jepang di kalimat, hanya bila awal dan akhirnya tepat di batas kata
 * (お/水/を cocok untuk 水; 大学生 tidak cocok untuk 学生).
 */
function findJa(text: string, w: Item): { at: number; text: string; shape: number } | null {
  const Seg = (Intl as unknown as { Segmenter?: new (l: string, o: { granularity: "word" }) => { segment(s: string): Iterable<{ segment: string; index: number }> } }).Segmenter;
  if (!Seg) return null;
  const edges = new Set<number>([text.length]);
  for (const p of new Seg("ja-JP", { granularity: "word" }).segment(text)) edges.add(p.index);
  // Kanji awal (話 dari 話す) dicoba sebelum "tanpa kana terakhir" agar pengecohnya rapi (知, 住, 分), bukan 分か.
  const shapes = JA_INFLECTS.has(w.pos ?? "") ? [0, 1, 3, 2] : [0];
  for (const alt of w.word.split(" / ").map((x) => x.trim()).filter(Boolean))
    for (const shape of shapes) {
      const form = JA_SHAPES[shape](alt);
      if (!form || (shape > 0 && form === alt)) continue;
      for (let at = text.indexOf(form); at >= 0; at = text.indexOf(form, at + 1))
        if (edges.has(at) && edges.has(at + form.length)) return { at, text: form, shape };
    }
  return null;
}

function findWord(text: string, w: Item, locale: string): { at: number; text: string; shape?: number } | null {
  if (/^ja/.test(locale)) return findJa(text, w);
  const main = mainForm(w.word);
  const parts = main.split(/\s+/);
  const forms = [main, ...(parts.length === 2 && ARTICLES.has(parts[0].toLowerCase()) ? [parts[1]] : [])];
  for (const f of forms) {
    if (!f) continue;
    if (/^ko/.test(locale)) {
      // Kata benda Korea di awal satu kata, diikuti partikel atau kopula saja (물을, 학생이에요),
      // bukan di tengah kata lain (학생 di 대학생, 한국 di 한국어).
      for (const m of text.matchAll(/[\p{L}\p{M}]+/gu))
        if (m[0].startsWith(f) && KO_SUFFIX.test(m[0].slice(f.length))) return { at: m.index ?? 0, text: f };
      continue;
    }
    if (SUBSTRING_LANG.test(locale)) {
      if ([...f].length < 2) {
        // Mandarin: 水 di 请给我一杯/水 diterima, tetapi tidak di dalam kata lain (水 di 水果).
        const tok = /^zh/.test(locale) ? segments(text, locale).find((p) => p.segment === f) : undefined;
        if (tok) return { at: tok.index, text: f };
        continue;
      }
      // Mandarin: tolak potongan di dalam kata yang lebih panjang (学生 di 大学生); kata yang
      // dipecah pemecah kata (印度/尼西亚) tetap diterima.
      const toks = /^(zh|th)/.test(locale) ? segments(text, locale) : [];
      // Thai: awal dan akhir kata harus di batas kata (ดี tidak di dalam ดีใจ).
      const edges = new Set(toks.flatMap((t) => [t.index, t.index + t.segment.length]));
      for (let at = text.indexOf(f); at >= 0; at = text.indexOf(f, at + 1)) {
        if (/^th/.test(locale) ? !(edges.has(at) && edges.has(at + f.length)) : toks.some((t) => t.index <= at && at + f.length <= t.index + t.segment.length && t.segment.length > f.length)) continue;
        return { at, text: f };
      }
    } else {
      const m = new RegExp(`(^|[^\\p{L}\\p{M}])(${escapeRe(f)})(?=$|[^\\p{L}\\p{M}])`, "iu").exec(text);
      if (m) return { at: m.index + m[1].length, text: m[2] };
    }
  }
  return null;
}

/** Bagian arti kata: "permisi / maaf (sopan)" menjadi ["permisi", "maaf"]. */
const meaningParts = (m: string) =>
  m
    .toLowerCase()
    .replace(/\s*\([^)]*\)/g, "")
    .split(/\s*[/,;]\s*/)
    .map((x) => x.replace(/[^\p{L}\p{N}]+/gu, " ").trim())
    .filter((x) => x.length >= 2);

/** Tanpa tanda baca di ujung, mis. "¡Bienvenido!" menjadi "Bienvenido" sebagai pilihan isian. */
const bare = (s: string) => s.replace(/^[¡¿"“‘(«]+|[.,!?;:"”’)»。、！？،؛؟।]+$/g, "").trim();

/** Huruf besar di awal pilihan bila jawaban di awal kalimat juga berhuruf besar. */
const caseLike = (model: string, s: string) => (/^\p{Lu}/u.test(model) && /^\p{Ll}/u.test(s) ? s[0].toUpperCase() + s.slice(1) : s);

/** "Lengkapi kalimat": kata unit dikosongkan dari frasa, pilihannya kata unit lain (kelas kata sama dulu). */
function wordCloze(phrase: Item, w: Item, hit: { at: number; text: string; shape?: number }, pool: Item[]): Exercise | null {
  const shape = hit.shape ?? 0;
  const lower = phrase.word.toLowerCase();
  const used = new Set([hit.text.toLowerCase()]);
  const wrong: DrillOpt[] = [];
  // Pengecoh tidak boleh juga benar: artinya tidak sama dengan jawaban dan tidak ada di terjemahan kalimat
  // (mis. ごめんなさい "maaf" untuk 遅れて___ "Maaf, saya terlambat").
  const mine = new Set(meaningParts(w.meaning));
  const sentence = ` ${phrase.meaning.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ")} `;
  const fits = (p: Item) => meaningParts(p.meaning).some((x) => mine.has(x) || sentence.includes(` ${x} `));
  // Entri imbuhan (-에서, -ing) bukan kata utuh: tidak dipakai sebagai pengecoh.
  const others = pool.filter((p) => p.id !== w.id && p.meaning !== w.meaning && !fits(p) && !/^-|-$/.test(mainForm(p.word)));
  // Bentuk berubah (shape > 0): pengecoh dari kelas kata yang sama dengan bentuk yang sama, tanpa romanisasi.
  let order = shape > 0 ? shuffle(others.filter((p) => p.pos === w.pos)) : [...shuffle(others.filter((p) => p.pos === w.pos)), ...shuffle(others.filter((p) => p.pos !== w.pos))];
  // Korea: partikel yang menempel ikut huruf akhir (이름이, 학교가), jadi pengecoh harus berakhiran sama.
  const fin = koFinal(hit.text);
  if (fin >= 0 && /^[\uac00-\ud7a3]/.test(phrase.word.slice(hit.at + hit.text.length))) order = order.filter((p) => koFinal(bare(mainForm(p.word))) === fin && (!NOUN_POS.has(w.pos ?? "") || NOUN_POS.has(p.pos ?? "")));
  for (const p of order) {
    const form = shape > 0 ? JA_SHAPES[shape](mainForm(p.word)) : mainForm(p.word);
    if (!form || (shape > 0 && form === mainForm(p.word))) continue;
    const text = caseLike(hit.text, bare(form));
    if (!text || used.has(text.toLowerCase()) || lower.includes(text.toLowerCase())) continue;
    used.add(text.toLowerCase());
    wrong.push({ text, roman: shape === 0 && p.roman ? mainForm(p.roman) : undefined });
    if (wrong.length === 3) break;
  }
  if (wrong.length < 2) return null;
  const whole = shape === 0 && hit.text.length === mainForm(w.word).length;
  const answer: DrillOpt = { text: hit.text, roman: whole && w.roman ? mainForm(w.roman) : undefined };
  const drill: Drill = {
    kind: "gap",
    prompt: `${phrase.word.slice(0, hit.at)}___${phrase.word.slice(hit.at + hit.text.length)}`,
    answer,
    wrong,
    meaning: phrase.meaning,
    why: shape > 0 ? `“${hit.text}” dari ${mainForm(w.word)}, artinya ${plainMeaning(w.meaning)}.` : `“${hit.text}” artinya ${plainMeaning(w.meaning)}.`,
    roman: phrase.roman,
  };
  return { type: "gap", id: `cloze:${phrase.id}:${w.id}`, drill, options: shuffle([answer, ...wrong]), badge: "Kosakata" };
}

/**
 * Cadangan bila frasa tidak memuat kata unit: kosongkan potongan terpanjang,
 * pengecohnya potongan dari frasa lain di unit yang sama.
 */
function tokenCloze(phrase: Item, others: Item[], locale: string): Exercise | null {
  // Pemecah kata bahasa Jepang menghasilkan potongan kana yang tidak bermakna (にし, った): lewati.
  if (/^ja/.test(locale)) return null;
  const toks = [...new Set(segment(phrase.word, locale))].filter((t) => [...t].length >= 2 && !/^\d+$/.test(t));
  if (toks.length < 2) return null;
  const t = toks.reduce((a, b) => ([...b].length > [...a].length ? b : a));
  const hit = findWord(phrase.word, { id: "", word: t, meaning: "", kind: "word" }, locale);
  if (!hit) return null;
  const initial = hit.at === 0;
  const seen = new Set(toks.map((x) => x.toLowerCase()));
  const pool: string[] = [];
  // Kata pertama kalimat lain berhuruf besar hanya karena di awal kalimat: dipakai bila jawabannya juga di awal.
  for (const o of others) {
    if (o.id === phrase.id) continue;
    segment(o.word, locale).forEach((x, i) => {
      if ([...x].length < 2 || /^\d+$/.test(x) || (i === 0 && !initial)) return;
      const text = caseLike(hit.text, x);
      if (seen.has(text.toLowerCase())) return;
      seen.add(text.toLowerCase());
      pool.push(text);
    });
  }
  // Pengecoh yang panjangnya mirip lebih sulit ditebak dari bentuknya saja.
  const wrong = shuffle(pool)
    .sort((a, b) => Math.abs([...a].length - [...t].length) - Math.abs([...b].length - [...t].length))
    .slice(0, 3)
    .map((text) => ({ text }));
  if (wrong.length < 2) return null;
  const answer: DrillOpt = { text: hit.text };
  const drill: Drill = {
    kind: "gap",
    prompt: `${phrase.word.slice(0, hit.at)}___${phrase.word.slice(hit.at + hit.text.length)}`,
    answer,
    wrong,
    meaning: phrase.meaning,
    why: `Artinya: “${phrase.meaning}”`,
    roman: phrase.roman,
  };
  return { type: "gap", id: `cloze:${phrase.id}:${t}`, drill, options: shuffle([answer, ...wrong]), badge: "Kosakata" };
}

/** Partikel bahasa Jepang untuk soal isian: bacaan dan fungsinya. */
const JA_PARTICLES: Record<string, [string, string]> = {
  は: ["wa", "menandai topik kalimat"],
  が: ["ga", "menandai subjek"],
  を: ["o", "menandai objek"],
  に: ["ni", "menandai tujuan, waktu, atau tempat keberadaan"],
  へ: ["e", "menandai arah"],
  で: ["de", "menandai tempat kegiatan atau alat"],
  と: ["to", "berarti “dan” atau “bersama”"],
  も: ["mo", "berarti “juga”"],
  の: ["no", "menandai kepemilikan atau keterangan"],
  から: ["kara", "berarti “dari” atau “karena”"],
  まで: ["made", "berarti “sampai”"],
  か: ["ka", "menandai pertanyaan"],
};
/** Pasangan yang sering sama-sama benar tidak dijadikan pengecoh satu sama lain. */
const JA_CLASH: Record<string, string[]> = { は: ["が", "も"], が: ["は"], に: ["へ", "で"], へ: ["に"], で: ["に"], も: ["は"] };

/**
 * Kata tugas bahasa Mandarin: pinyin dan fungsinya. Hanya dipakai bila pemecah
 * kata memisahkannya sebagai satu kata (了 di 我饿/了, bukan di 了解).
 */
const ZH_FUNC: Record<string, [string, string]> = {
  吗: ["ma", "menandai pertanyaan ya/tidak"],
  呢: ["ne", "menandai pertanyaan balik (“bagaimana dengan…?”)"],
  吧: ["ba", "menandai ajakan, saran, atau dugaan"],
  了: ["le", "menandai tindakan selesai atau perubahan keadaan"],
  的: ["de", "menghubungkan keterangan atau pemilik dengan kata benda"],
  是: ["shì", "berarti “adalah”"],
  很: ["hěn", "berarti “sangat”, biasa di depan kata sifat"],
  也: ["yě", "berarti “juga”"],
  都: ["dōu", "berarti “semua” atau “sama-sama”"],
  不: ["bù", "menyangkal: “tidak”"],
  没: ["méi", "menyangkal 有 atau kejadian yang sudah lewat: “tidak/belum”"],
  在: ["zài", "berarti “di” atau menandai kegiatan yang sedang berlangsung"],
  和: ["hé", "berarti “dan” atau “dengan”"],
  把: ["bǎ", "menaruh objek di depan kata kerja"],
  从: ["cóng", "berarti “dari”"],
};
/**
 * Pengecoh kata tugas Mandarin per posisi, dipilih agar tidak gramatikal di
 * tempat itu: di akhir kalimat kata keterangan/preposisi; di depan predikat
 * partikel akhir; setelah kata kerja atau di depan kata benda kata yang tidak
 * bisa di situ.
 */
const ZH_WRONG_FINAL = ["很", "和", "从", "把"];
const ZH_WRONG_PRED = ["吗", "呢", "吧", "了"];
const ZH_WRONG_LINK = ["很", "吗", "吧", "也"];
const ZH_PRED = new Set(["是", "很", "也", "都", "不", "没", "在", "把", "从"]);
const ZH_FINAL_ONLY = new Set(["吗", "呢", "吧"]);

/* ---------- Bahasa lain: kata tugas, kata sandang, kesesuaian kata kerja ---------- */

type FGap = { index: number; ans: string; roman?: string; role: string; wrong: DrillOpt[]; badge: string };

/** Kata dan kosakata kata benda/sifat bahasa yang sedang dipelajari (dari setNouns). */
let vocabNouns = new Set<string>();
let vocabAdjs = new Set<string>();
/** Kata benda → kata sandangnya di kosakata ("der Hund" → hund: der). */
let nounArt = new Map<string, string>();
const infoCache = new WeakMap<Item[], { nouns: Set<string>; adjs: Set<string>; art: Map<string, string> }>();
const unmark = (s: string) => s.normalize("NFC").replace(/[ً-ْٰ]/g, "").toLowerCase();

/** Kata (huruf dan tanda) beserta posisinya; apostrof di tengah ikut (c'est, l'ami). */
const wordToks = (text: string) => [...text.matchAll(/[\p{L}\p{M}]+(?:['’][\p{L}\p{M}]+)*/gu)].map((m) => ({ t: m[0], at: m.index ?? 0, end: (m.index ?? 0) + m[0].length }));

/* Thai: kata tugas. Pengecoh dipilih agar salah di posisi itu (mis. ไม่ tidak bisa di akhir kalimat tanya). */
const TH_POLITE = /^(?:ครับผม|ครับ|ค่ะ|คะ|นะ|จ้ะ|จ้า|ล่ะ)+$/u;
const TH_PRON = new Set(["ฉัน", "ผม", "คุณ", "เขา", "เธอ", "เรา", "พวกเรา", "พวกเขา", "พวกคุณ", "มัน", "ท่าน", "หนู"]);
const TH_FUNC: Record<string, { roman: string; role: string; at: "final" | "mid" | "pron" | "yu"; wrong: string[] }> = {
  ไหม: { roman: "mai", role: "menandai pertanyaan ya/tidak di akhir kalimat", at: "final", wrong: ["ไม่", "ของ", "จาก"] },
  ไม่: { roman: "mai", role: "menyangkal: “tidak”, di depan kata kerja atau kata sifat", at: "mid", wrong: ["ไหม", "ของ", "กับ"] },
  ของ: { roman: "khong", role: "berarti “milik”: … ของฉัน = … saya", at: "pron", wrong: ["ไหม", "ไม่", "จะ"] },
  จะ: { roman: "cha", role: "menandai kejadian yang akan datang, di depan kata kerja", at: "mid", wrong: ["ไหม", "ของ", "กับ"] },
  แล้ว: { roman: "laeo", role: "berarti “sudah”, di akhir kalimat", at: "final", wrong: ["ของ", "จาก", "กับ"] },
  ที่: { roman: "thi", role: "berarti “di”: อยู่ที่ … = berada di …", at: "yu", wrong: ["ไหม", "ไม่", "ของ"] },
  กับ: { roman: "kap", role: "berarti “dengan” atau “dan”", at: "mid", wrong: ["ไหม", "ไม่", "จะ"] },
  จาก: { roman: "chak", role: "berarti “dari”", at: "mid", wrong: ["ไหม", "ไม่", "ของ"] },
};
function thGaps(text: string): FGap[] {
  const toks = segments(text, "th-TH").filter((p) => /[฀-๿]/.test(p.segment));
  return toks.flatMap((p, i) => {
    const r = TH_FUNC[p.segment];
    if (i === 0 || !r) return [];
    const after = text.slice(p.index + p.segment.length);
    const chunk = after.split(/[\s.!?…,"“”]/u)[0];
    const final = chunk === "" || TH_POLITE.test(chunk);
    const next = toks[i + 1]?.segment ?? "";
    const ok =
      r.at === "final" ? final : r.at === "mid" ? !final && !TH_POLITE.test(next) && toks[i - 1].segment !== "หรือ" : r.at === "pron" ? TH_PRON.has(next) && !final : toks[i - 1].segment === "อยู่" && !final;
    if (!ok) return [];
    const wrong = r.wrong.filter((x) => !text.includes(x));
    if (wrong.length < 2) return [];
    return [{ index: p.index, ans: p.segment, roman: r.roman, role: r.role, wrong: wrong.map((t) => ({ text: t, roman: TH_FUNC[t].roman })), badge: "Kata tugas" }];
  });
}

/* Kata sandang Jerman, Prancis, Spanyol, Italia: di depan kata benda yang gendernya diketahui dari kosakata.
   Pengecohnya kata sandang yang mustahil untuk kata benda tunggal itu, dalam kasus apa pun. */
const GENDER_NAME: Record<string, string> = { m: "maskulin", f: "feminin", n: "netral" };
const ART_GENDER: Record<string, Record<string, string>> = {
  de: { der: "m", die: "f", das: "n" },
  fr: { le: "m", la: "f" },
  es: { el: "m", la: "f" },
  it: { il: "m", lo: "m", la: "f" },
};
function articleWrong(lang: string, art: string, ans: string, noun: string): string[] | null {
  const g = ART_GENDER[lang]?.[art];
  if (!g) return null;
  if (lang === "de") {
    const possible: Record<string, string[]> = { m: ["der", "den", "dem", "des", "ein", "einen", "einem", "eines"], f: ["die", "der", "eine", "einer"], n: ["das", "dem", "des", "ein", "einem", "eines"] };
    if (!possible[g].includes(ans)) return null;
    let bad: Record<string, string[]> = { m: ["die", "das", "eine"], f: ["das", "den", "dem", "ein", "einen"], n: ["der", "die", "den", "eine", "einen"] };
    // Jamak sama dengan tunggal (der Lehrer → die Lehrer, den Mädchen): kata sandang jamak tidak dipakai sebagai pengecoh.
    if (g !== "f" && /(?:er|el|en|chen|lein)$/.test(noun)) bad = { ...bad, [g]: bad[g].filter((x) => !["die", "der", "den"].includes(x)) };
    return bad[g];
  }
  if (lang === "fr") {
    const own = g === "m" ? ["le", "un"] : ["la", "une"];
    if (!own.includes(ans)) return null;
    // Kata benda berakhiran s/x/z sama bentuk jamaknya (le pays → les pays).
    return [...(g === "m" ? ["la", "une"] : ["le", "un"]), ...(/[sxz]$/.test(noun) ? [] : ["les"])];
  }
  if (lang === "es") {
    const own = g === "m" ? ["el", "un"] : ["la", "una"];
    if (!own.includes(ans)) return null;
    return [...(g === "m" ? ["la", "una"] : ["el", "un"]), ...(/s$/.test(noun) ? [] : ["los", "las"])];
  }
  const own = art === "lo" ? ["lo", "uno"] : g === "m" ? ["il", "un"] : ["la", "una"];
  if (!own.includes(ans)) return null;
  const wrong: Record<string, string[]> = { il: ["la", "lo", "una", "uno"], lo: ["il", "la", "una"], un: ["una", "uno", "la"], uno: ["un", "una", "la"], la: ["il", "lo", "un"], una: ["un", "uno", "il"] };
  return wrong[ans];
}
function articleGaps(text: string, lang: string): FGap[] {
  const toks = wordToks(text);
  return toks.flatMap((w, i) => {
    const next = toks[i + 1];
    if (!next || !/^\s+$/.test(text.slice(w.end, next.at))) return [];
    const noun = next.t.toLowerCase();
    const art = nounArt.get(noun);
    const ans = w.t.toLowerCase();
    if (!art) return [];
    const bad = articleWrong(lang, art, ans, noun);
    if (!bad || bad.length < 2) return [];
    const wrong = sample(bad, 3).map((t) => ({ text: caseLike(w.t, t) }));
    const g = GENDER_NAME[ART_GENDER[lang][art]];
    return [{ index: w.at, ans: w.t, role: `cocok untuk ${next.t}, kata benda ${g} (${art} ${next.t})`, wrong, badge: "Kata sandang" }];
  });
}

/* Kesesuaian kata kerja dengan kata ganti subjek (I am, ich bin, je suis, yo soy, io sono).
   Orang: 1 saya, 2 kamu, 3 dia, 4 kami, 5 kalian, 6 mereka. */
const AGREE: Record<string, { pron: Record<string, string>; verbs: Record<string, string>[]; after: "space" | "hyphen" | "none" }> = {
  en: {
    pron: { i: "1", you: "2", we: "4", they: "6", he: "3", she: "3", it: "3" },
    verbs: [{ am: "1", is: "3", are: "2456" }, { have: "12456", has: "3" }, { do: "12456", does: "3" }],
    after: "space",
  },
  de: {
    pron: { ich: "1", du: "2", er: "3", es: "3", wir: "4", ihr: "5" },
    verbs: [{ bin: "1", bist: "2", ist: "3", sind: "46", seid: "5" }, { habe: "1", hast: "2", hat: "3", haben: "46", habt: "5" }],
    after: "space",
  },
  fr: {
    pron: { je: "1", tu: "2", il: "3", elle: "3", on: "3", nous: "4", vous: "5", ils: "6", elles: "6" },
    verbs: [{ suis: "1", es: "2", est: "3", sommes: "4", "êtes": "5", sont: "6" }, { ai: "1", as: "2", a: "3", avons: "4", avez: "5", ont: "6" }],
    after: "hyphen",
  },
  es: {
    pron: { yo: "1", "tú": "2", "él": "3", ella: "3", usted: "3", nosotros: "4", nosotras: "4", ellos: "6", ellas: "6", ustedes: "6" },
    verbs: [{ soy: "1", eres: "2", es: "3", somos: "4", son: "6" }, { estoy: "1", "estás": "2", "está": "3", estamos: "4", "están": "6" }, { tengo: "1", tienes: "2", tiene: "3", tenemos: "4", tienen: "6" }],
    after: "none",
  },
  it: {
    pron: { io: "1", tu: "2", lui: "3", lei: "3", noi: "4", voi: "5", loro: "6" },
    verbs: [{ sono: "16", sei: "2", "è": "3", siamo: "4", siete: "5" }, { ho: "1", hai: "2", ha: "3", abbiamo: "4", avete: "5", hanno: "6" }],
    after: "none",
  },
};
function agreeGaps(text: string, lang: string): FGap[] {
  const A = AGREE[lang];
  const toks = wordToks(text);
  return toks.flatMap((w, i) => {
    const ans = w.t.toLowerCase();
    const vi = A.verbs.findIndex((v) => v[ans]);
    if (vi < 0) return [];
    const prev = toks[i - 1];
    const next = toks[i + 1];
    let pron: { t: string; person: string } | null = null;
    if (prev && /^\s+$/.test(text.slice(prev.end, w.at)) && A.pron[prev.t.toLowerCase()]) {
      // Bahasa yang subjeknya boleh dilesapkan (es, it): kata ganti harus di awal kalimat atau anak kalimat (bukan "para ella es").
      const before = text.slice(0, prev.at);
      if (A.after === "none" && !/(^|[.,;:!?¿¡"“«—]\s*)$/u.test(before)) return [];
      pron = { t: prev.t, person: A.pron[prev.t.toLowerCase()] };
    } else if (next && A.after !== "none" && A.pron[next.t.toLowerCase()]) {
      const gap = text.slice(w.end, next.at);
      if (A.after === "space" ? /^\s+$/.test(gap) : gap === "-") pron = { t: next.t, person: A.pron[next.t.toLowerCase()] };
    }
    if (!pron) return [];
    const forms = A.verbs[vi];
    // Kata kerja harus sudah sesuai dengan kata gantinya (bukan "can he have", "il vous a").
    if (!forms[ans].includes(pron.person)) return [];
    let bad = Object.keys(forms).filter((f) => !forms[f].includes(pron.person));
    if (lang === "de" && pron.t.toLowerCase() === "es") bad = bad.filter((f) => f !== "sind"); // es sind viele …
    // Inggris: have/do hanya punya satu bentuk lain; tambah satu bentuk be yang juga tidak sesuai.
    if (bad.length < 2 && vi > 0) bad.push(sample(Object.keys(A.verbs[0]).filter((f) => !A.verbs[0][f].includes(pron.person)), 1)[0]);
    if (bad.length < 2) return [];
    const wrong = sample(bad, 3).map((t) => ({ text: caseLike(w.t, t) }));
    return [{ index: w.at, ans: w.t, role: `dipakai bersama “${pron.t}”`, wrong, badge: "Kata kerja" }];
  });
}

/* Rusia: kata ganti milik dan "satu" harus sesuai jenis kata benda bentuk dasar sesudahnya (моя книга). */
const RU_FAMILIES: [string, string][][] = [
  [["мой", "moy"], ["моя", "moya"], ["моё", "moyo"], ["мои", "moi"]],
  [["твой", "tvoy"], ["твоя", "tvoya"], ["твоё", "tvoyo"], ["твои", "tvoi"]],
  [["наш", "nash"], ["наша", "nasha"], ["наше", "nashe"], ["наши", "nashi"]],
  [["ваш", "vash"], ["ваша", "vasha"], ["ваше", "vashe"], ["ваши", "vashi"]],
  [["один", "odin"], ["одна", "odna"], ["одно", "odno"], ["одни", "odni"]],
  [["свой", "svoy"], ["своя", "svoya"], ["своё", "svoyo"], ["свои", "svoi"]],
  [["какой", "kakoy"], ["какая", "kakaya"], ["какое", "kakoye"], ["какие", "kakiye"]],
  [["чей", "chey"], ["чья", "ch'ya"], ["чьё", "ch'yo"], ["чьи", "ch'i"]],
  [["этот", "etot"], ["эта", "eta"], ["это", "eto"], ["эти", "eti"]],
];
/** "это" juga berarti "ini adalah" (Это книга): tidak dijadikan jawaban maupun pengecoh. */
const RU_SKIP = new Set(["это"]);
const ruKey = (s: string) => s.toLowerCase().replace(/ё/g, "е");
function ruGaps(text: string): FGap[] {
  const toks = wordToks(text);
  return toks.flatMap((w, i) => {
    const fam = RU_FAMILIES.find((f) => f.some(([x]) => ruKey(x) === ruKey(w.t)));
    const next = toks[i + 1];
    if (!fam || !next || !/^\s+$/.test(text.slice(w.end, next.at)) || !vocabNouns.has(next.t.toLowerCase())) return [];
    const me = fam.find(([x]) => ruKey(x) === ruKey(w.t))!;
    if (RU_SKIP.has(ruKey(me[0]))) return [];
    const wrong = fam.filter((x) => x !== me && !RU_SKIP.has(x[0])).map(([t, roman]) => ({ text: caseLike(w.t, t), roman }));
    return [{ index: w.at, ans: w.t, roman: me[1], role: `harus sesuai jenis kata benda “${next.t}”`, wrong, badge: "Kata ganti" }];
  });
}

/* Arab: kata tunjuk sesuai gender kata sesudahnya (kata benda ber-ال, kosakata kata benda/sifat, هو/هي). */
const AR_DEM: Record<string, { roman: string; role: string; wrong: string[] }> = {
  هذا: { roman: "hādhā", role: "berarti “ini”, untuk kata maskulin", wrong: ["هذه", "تلك"] },
  هذه: { roman: "hādhihi", role: "berarti “ini”, untuk kata feminin (juga benda jamak)", wrong: ["هذا", "ذلك"] },
  ذلك: { roman: "dhālika", role: "berarti “itu”, untuk kata maskulin", wrong: ["تلك", "هذه"] },
  تلك: { roman: "tilka", role: "berarti “itu”, untuk kata feminin (juga benda jamak)", wrong: ["ذلك", "هذا"] },
};
function arGaps(text: string): FGap[] {
  const toks = wordToks(text);
  return toks.flatMap((w, i) => {
    const r = AR_DEM[unmark(w.t)];
    const next = toks[i + 1];
    if (!r || !next || !/^\s+$/.test(text.slice(w.end, next.at))) return [];
    const n = unmark(next.t);
    if (!(n.startsWith("ال") || n === "هو" || n === "هي" || vocabNouns.has(n) || vocabAdjs.has(n))) return [];
    return [{ index: w.at, ans: w.t, roman: r.roman, role: r.role, wrong: r.wrong.map((t) => ({ text: t, roman: AR_DEM[t].roman })), badge: "Kata tunjuk" }];
  });
}

/* Hindi: kata kerja "adalah" sesuai subjek kata ganti di awal kalimat (मैं … हूँ, आप … हैं). */
const HI_COP: Record<string, string> = { "हूँ": "hūṃ", "हूं": "hūṃ", "है": "hai", "हैं": "haiṃ", "हो": "ho" };
const HI_PRON: Record<string, { want: string[]; wrong: string[] }> = {
  मैं: { want: ["हूँ", "हूं"], wrong: ["है", "हैं", "हो"] },
  तुम: { want: ["हो"], wrong: ["हूँ", "है", "हैं"] },
  आप: { want: ["हैं"], wrong: ["हूँ", "है", "हो"] },
  हम: { want: ["हैं"], wrong: ["हूँ", "है", "हो"] },
  // वह/यह/वे/ये: है dan हैं (hormat) sama-sama mungkin.
  वह: { want: ["है", "हैं"], wrong: ["हूँ", "हो"] },
  यह: { want: ["है", "हैं"], wrong: ["हूँ", "हो"] },
  वे: { want: ["है", "हैं"], wrong: ["हूँ", "हो"] },
  ये: { want: ["है", "हैं"], wrong: ["हूँ", "हो"] },
};
const HI_POSTP = new Set(["का", "की", "के", "को", "से", "ने", "में", "पर", "तक"]);
function hiGaps(text: string): FGap[] {
  const toks = wordToks(text);
  const s = toks[0]?.t === "क्या" ? 1 : 0;
  const pron = toks[s] && HI_PRON[toks[s].t];
  if (!pron || HI_POSTP.has(toks[s + 1]?.t ?? "")) return [];
  const cops = toks.filter((t) => HI_COP[t.t]);
  if (cops.length !== 1 || toks.some((t, i) => i !== s && HI_PRON[t.t])) return [];
  const c = cops[0];
  if (!pron.want.includes(c.t)) return [];
  return [{ index: c.at, ans: c.t, roman: HI_COP[c.t], role: `dipakai bersama “${toks[s].t}”`, wrong: pron.wrong.map((t) => ({ text: t, roman: HI_COP[t] })), badge: "Kata kerja" }];
}

/** Isian tata bahasa untuk bahasa selain Jepang, Mandarin, dan Korea. */
function otherGaps(text: string, locale: string): FGap[] {
  const lang = locale.slice(0, 2);
  if (lang === "th") return thGaps(text);
  if (lang === "ru") return ruGaps(text);
  if (lang === "ar") return arGaps(text);
  if (lang === "hi") return hiGaps(text);
  if (!AGREE[lang]) return [];
  return [...(ART_GENDER[lang] ? articleGaps(text, lang) : []), ...agreeGaps(text, lang)];
}

/** Satu kata tugas yang bisa dikosongkan (bukan kata pertama) beserta pengecohnya. */
function funcGap(text: string, locale: string): FGap | null {
  const parts = segments(text, locale);
  if (/^ja/.test(locale)) {
    const pick = sample(parts.filter((p, i) => i > 0 && JA_PARTICLES[p.segment]), 1)[0];
    if (!pick) return null;
    const ans = pick.segment;
    const wrong = sample(Object.keys(JA_PARTICLES).filter((x) => x !== ans && x !== "か" && !(JA_CLASH[ans] ?? []).includes(x)), 3).map((t) => ({ text: t, roman: JA_PARTICLES[t][0] }));
    return { index: pick.index, ans, roman: JA_PARTICLES[ans][0], role: JA_PARTICLES[ans][1], wrong, badge: "Partikel" };
  }
  if (/^ko/.test(locale)) {
    const pick = sample(koGaps(text), 1)[0];
    if (!pick) return null;
    const ans = koForm(pick.key, pick.stem);
    const wrong = KO_WRONG[pick.key].map((k) => koForm(k, pick.stem)).filter((x) => x.text !== ans.text);
    return { index: pick.at, ans: ans.text, roman: ans.roman, role: KO_PARTICLES[pick.key].role, wrong: wrong.map((x) => ({ text: x.text, roman: x.roman })), badge: "Partikel" };
  }
  if (!/^zh/.test(locale)) return sample(otherGaps(text, locale), 1)[0] ?? null;
  const words = parts.filter((p) => p.segment.trim());
  const opts = words.flatMap((p, i) => {
    if (i === 0 || !ZH_FUNC[p.segment]) return [];
    const after = text.slice(p.index + p.segment.length);
    const final = after === "" || PUNCT_START.test(after);
    if (ZH_FINAL_ONLY.has(p.segment) && !final) return [];
    const pool = final ? ZH_WRONG_FINAL : ZH_PRED.has(p.segment) ? ZH_WRONG_PRED : ZH_WRONG_LINK;
    // Pengecoh yang sudah ada di kalimat tidak dipakai agar tidak membingungkan.
    const wrong = sample(pool.filter((x) => x !== p.segment && !text.includes(x)), 3);
    return wrong.length >= 2 ? [{ p, wrong }] : [];
  });
  const pick = sample(opts, 1)[0];
  if (!pick) return null;
  const ans = pick.p.segment;
  return { index: pick.p.index, ans, roman: ZH_FUNC[ans][0], role: ZH_FUNC[ans][1], wrong: pick.wrong.map((t) => ({ text: t, roman: ZH_FUNC[t][0] })), badge: "Kata tugas" };
}

/** "Lengkapi kalimat" partikel/kata tugas: satu dikosongkan (bukan kata pertama), pilih yang tepat. */
function particleCloze(phrase: Item, locale: string): Exercise | null {
  const g = funcGap(phrase.word, locale);
  if (!g) return null;
  const answer: DrillOpt = { text: g.ans, roman: g.roman };
  const drill: Drill = {
    kind: "gap",
    prompt: `${phrase.word.slice(0, g.index)}___${phrase.word.slice(g.index + g.ans.length)}`,
    answer,
    wrong: g.wrong,
    meaning: phrase.meaning,
    why: `${g.badge === "Partikel" ? "Partikel" : "Kata"} “${g.ans}”${g.roman ? ` (${g.roman})` : ""} ${g.role}.`,
    roman: phrase.roman,
  };
  return { type: "gap", id: `cloze:${phrase.id}:p${g.index}`, drill, options: shuffle([answer, ...g.wrong]), badge: g.badge };
}

/** Kalimat sumber soal isian: frasa unit; bahasa RICH_CLOZE juga baris dialog unit. */
const clozeSentences = (unit: UnitPack, locale: string): Item[] => (RICH_CLOZE.test(locale) ? [...unit.phrases, ...(unit.dialog?.lines ?? [])] : unit.phrases);

/** Satu soal lengkapi kalimat untuk frasa ini: kata unit bila ada, kalau tidak potongan terpanjang. */
function clozeFor(phrase: Item, words: Item[], pool: Item[], phrases: Item[], locale: string): Exercise | null {
  for (const w of shuffle(words)) {
    const hit = findWord(phrase.word, w, locale);
    if (!hit || hit.text.length >= phrase.word.replace(PUNCT, "").trim().length) continue;
    const ex = wordCloze(phrase, w, hit, pool);
    if (ex) return ex;
  }
  return particleCloze(phrase, locale) ?? tokenCloze(phrase, phrases, locale);
}

/**
 * Beberapa soal lengkapi kalimat dari frasa unit, utamakan yang mengosongkan
 * kata yang sudah dipelajari (words). used = frasa yang sudah terpakai.
 */
function clozes(phrases: Item[], words: Item[], pool: Item[], locale: string, n: number, used = new Set<string>(), fallback = true): Exercise[] {
  const out: Exercise[] = [];
  const usedWords = new Set<string>();
  const rich = RICH_CLOZE.test(locale);
  const wordPass = (cap: number) => {
    for (const p of shuffle(phrases)) {
      if (out.length >= cap) break;
      if (used.has(p.id)) continue;
      for (const w of shuffle(words.filter((w) => !usedWords.has(w.id)))) {
        const hit = findWord(p.word, w, locale);
        if (!hit || hit.text.length >= p.word.replace(PUNCT, "").trim().length) continue;
        const ex = wordCloze(p, w, hit, pool);
        if (ex) {
          out.push(ex);
          used.add(p.id);
          usedWords.add(w.id);
          break;
        }
      }
    }
  };
  // Bahasa RICH_CLOZE: sebagian soal untuk partikel/kata tugas, inti pemakaian kata dalam kalimat.
  wordPass(rich && fallback ? Math.ceil(n * 0.6) : n);
  if (fallback)
    for (const p of shuffle(phrases)) {
      if (out.length >= n) break;
      if (used.has(p.id)) continue;
      const ex = rich ? particleCloze(p, locale) ?? (FUNC_ONLY.test(locale) ? null : tokenCloze(p, phrases, locale)) : tokenCloze(p, phrases, locale);
      if (ex) {
        out.push(ex);
        used.add(p.id);
      }
    }
  if (rich) wordPass(n);
  return out;
}

/** "Dengar dan susun": kalimat hanya diperdengarkan, lalu disusun dari ubin. */
function dictation(p: Item, locale: string, pool: Item[]): Exercise | null {
  if (!buildable(p.word, locale)) return null;
  return { ...buildExercise(p, "to-target", locale, pool), listen: true };
}

/** Soal isian tata bahasa dari topik unit ini, acak. */
function unitGaps(unit: UnitPack, n: number): Exercise[] {
  return gapExercises(sample(unit.drills ?? [], n));
}

/** Soal isian/pilih kalimat dari daftar soal tata bahasa, urutan tetap. */
export function gapExercises(drills: { id: string; drill: Drill }[]): Exercise[] {
  return drills.map(({ id, drill }) => ({ type: "gap" as const, id, drill, options: shuffle([drill.answer, ...drill.wrong]) }));
}

/** Pilih balasan untuk satu baris dialog unit (bukan baris pertama). */
function dialogReply(dialog?: DialogPack): Exercise | null {
  if (!dialog) return null;
  const mine = dialog.lines.map((l, i) => ({ l, i })).filter(({ l, i }) => l.who === "b" && i > 0);
  const pick = sample(mine, 1)[0];
  if (!pick || mine.length < 3) return null;
  const others = sample(mine.filter((m) => m.i !== pick.i), 2).map((m) => m.l);
  return { type: "reply", dialog, at: pick.i, options: shuffle([pick.l, ...others]) };
}

/**
 * Latihan kalimat di sela pelajaran kata. Hanya memakai kata yang sudah
 * dipelajari sampai titik ini. k = 0: Lengkapi kalimat (banyak isian), k = 1:
 * Pakai kata (tata bahasa unit, dengar dan susun, balasan dialog).
 */
function buildUseLesson(unit: UnitPack, k: number, pool: Item[], locale: string): Exercise[] {
  const learned = unit.words.slice(0, Math.min(unit.words.length, (2 * k + 2) * WORDS_PER_LESSON));
  const optPool = learned.length >= 4 ? learned : unit.words;
  const phrases = unit.phrases;
  const phrasePool = [...phrases, ...pool.filter((p) => p.kind === "phrase")];
  const used = new Set<string>();
  const focusCloze = k % USE_KINDS.length === 0;
  const gaps = unitGaps(unit, focusCloze ? 1 : 3);
  const more = RICH_CLOZE.test(locale) ? 1 : 0;
  // Unit tanpa soal tata bahasa: tambah soal isian dari frasa.
  const cl = clozes(clozeSentences(unit, locale), learned, optPool, locale, (focusCloze ? 5 : 3) + more + (focusCloze ? 1 : 3) - gaps.length, used);
  const free = shuffle(phrases.filter((p) => !used.has(p.id)));
  const dict = free.map((p) => dictation(p, locale, phrasePool)).filter((e): e is Exercise => !!e).slice(0, focusCloze ? 1 : 2);
  dict.forEach((d) => "item" in d && used.add(d.item.id));
  const build = free.find((p) => !used.has(p.id) && buildable(p.word, locale));
  if (build) used.add(build.id);
  const ex: Exercise[] = [{ type: "match", items: matchSet(shuffle(learned)) }, ...cl, ...gaps, ...dict];
  if (build) ex.push(buildExercise(build, focusCloze ? "to-target" : "to-id", locale, phrasePool));
  const reply = focusCloze ? null : dialogReply(unit.dialog);
  if (reply) ex.push(reply);
  if (!focusCloze) ex.push({ type: "type", item: sample(learned, 1)[0] });
  // Frasa yang jarang memuat kata unit (mis. bahasa Jepang): lengkapi sampai 9 soal dengan dengar dan susun atau susun arti.
  for (const p of free) {
    if (ex.length >= 9) break;
    if (used.has(p.id)) continue;
    used.add(p.id);
    ex.push((ex.length % 2 ? dictation(p, locale, phrasePool) : null) ?? buildExercise(p, "to-id", locale, phrasePool));
  }
  // Pasangkan tetap di awal sebagai pemanasan; sisanya diacak tanpa dua jenis sama berturut-turut.
  return [ex[0], ...interleave(shuffle(ex.slice(1)))];
}

/* ---------- Penyusun pelajaran ---------- */

export function buildLesson(unit: UnitPack, n: number, allWords: Item[], locale: string, canSpeak: boolean): Exercise[] {
  const words = unit.words;
  const ex: Exercise[] = [];
  const pool = allWords.length >= 4 ? allWords : words;
  setNouns(pool);
  const wi = wordLessonIndex(n);

  // Pengantar: setelah penjelasan Ikana, tiga soal tata bahasa unit untuk cek pemahaman.
  if (n === LESSON_INTRO) {
    const per = new Map<string, { id: string; drill: Drill }[]>();
    for (const d of unit.drills?.length ? unit.drills : (unit.review ?? [])) {
      const t = d.id.slice(0, d.id.lastIndexOf(":"));
      per.set(t, [...(per.get(t) ?? []), d]);
    }
    // Soal dibagi rata dari setiap topik unit.
    const groups = [...per.values()].map((g) => shuffle(g));
    const picked: { id: string; drill: Drill }[] = [];
    for (let i = 0; picked.length < 3 && groups.some((g) => g[i]); i++) for (const g of groups) if (g[i] && picked.length < 3) picked.push(g[i]);
    return gapExercises(picked);
  }

  if (wi >= 0) {
    // Unit lama berisi 10 kata: pelajaran 1 dan 2 masing-masing lima kata, seperti sebelumnya.
    const start = Math.min(wi * WORDS_PER_LESSON, Math.max(0, words.length - WORDS_PER_LESSON));
    const fresh = words.slice(start, start + WORDS_PER_LESSON);
    const review = start > 0 ? sample(words.slice(0, start), 2) : [];
    // Kata baru dikenalkan dengan gambar; soal sesudahnya hanya tulisan.
    for (const w of fresh) ex.push(pictureChoice("intro", w, pool, words));
    const mix = shuffle([...fresh, ...review]);
    mix.slice(0, 3).forEach((w, i) => ex.push(i % 2 ? { type: "listen", item: w, options: options(w, pool) } : { type: "word", item: w, options: options(w, pool) }));
    // Menyusun frasa dari kata yang baru dikenalkan, diselingi soal lain.
    const builds = phraseBuilds(fresh, locale);
    if (builds[0]) ex.push(builds[0]);
    ex.push({ type: "match", items: matchSet(shuffle([...fresh, ...review])) });
    if (builds[1]) ex.push(builds[1]);
    // Bahasa RICH_CLOZE: dua isian (kata baru dan partikel/kata tugas); bahasa lain satu isian kata baru.
    const rich = RICH_CLOZE.test(locale);
    ex.push(...clozes(clozeSentences(unit, locale), fresh, words, locale, rich ? 2 : 1, new Set(), rich));
    ex.push({ type: "type", item: sample(fresh, 1)[0] });
    if (fresh.length > 3) ex.push({ type: "meaning", item: mix[3], options: options(mix[3], pool) });
    return ex;
  }

  const ui = useLessonIndex(n);
  if (ui >= 0) return buildUseLesson(unit, ui, pool, locale);

  if (n === LESSON_DIALOG && unit.dialog) return buildDialogLesson(unit.dialog, canSpeak, locale);
  if (n === LESSON_TALK || n === LESSON_TALK_2) return buildTalkLesson(unit, n, pool, canSpeak);
  if (n === LESSON_FREE && unit.free?.length) return unit.free.map((prompt) => ({ type: "free" as const, prompt }));

  if (n === 3 || n === LESSON_PHRASES_2) {
    // Lebih dari 6 frasa: Frasa I separuh pertama, Frasa II sisanya plus dua ulangan.
    const all = unit.phrases.length ? unit.phrases : words.slice(0, 3);
    const half = all.length > 6 ? Math.ceil(all.length / 2) : all.length;
    const phrases = n === 3 ? all.slice(0, half) : [...all.slice(half), ...sample(all.slice(0, half), 2)];
    const phrasePool = [...phrases, ...pool.filter((p) => p.kind === "phrase")];
    // Soal kedua tiap frasa bergantian: susun arti, lengkapi kalimat, atau dengar dan susun.
    phrases.forEach((p, i) => {
      ex.push({ type: "meaning", item: p, options: options(p, phrasePool.length >= 4 ? phrasePool : [...phrasePool, ...pool]) });
      const alt = i % 3 === 1 ? clozeFor(p, words, words, all, locale) : i % 3 === 2 ? dictation(p, locale, phrasePool) : null;
      ex.push(alt ?? buildExercise(p, "to-id", locale, phrasePool));
    });
    for (const p of sample(phrases, Math.min(2, phrases.length))) ex.push(buildExercise(p, "to-target", locale, phrasePool));
    ex.push({ type: "listen", item: sample(phrases, 1)[0], options: options(sample(phrases, 1)[0], phrasePool.length >= 4 ? phrasePool : pool) });
    ex.push({ type: "match", items: matchSet(shuffle(words)) });
    ex.push(...unitGaps(unit, 1));
    // Bahasa RICH_CLOZE: dua isian tambahan dari baris dialog unit.
    if (RICH_CLOZE.test(locale) && unit.dialog) ex.push(...clozes(unit.dialog.lines, words, words, locale, 2));
    return interleave(ex);
  }

  // Tantangan unit: campuran yang lebih sulit
  const ws = shuffle(words);
  const ps = shuffle(unit.phrases);
  const phrasePool = [...unit.phrases, ...pool.filter((p) => p.kind === "phrase")];
  ex.push({ type: "word", item: ws[0], options: options(ws[0], pool) });
  ex.push({ type: "listen", item: ws[1], options: options(ws[1], pool) });
  ex.push({ type: "type", item: ws[2] });
  ex.push({ type: "match", items: matchSet(ws.slice(3)) });
  if (ps[0]) ex.push(buildExercise(ps[0], "to-target", locale, phrasePool));
  const tc = clozes(clozeSentences(unit, locale), words, words, locale, RICH_CLOZE.test(locale) ? 2 : 1, new Set(ps.slice(0, 3).map((p) => p.id)));
  ex.push(...(tc.length ? tc : [{ type: "type" as const, item: ws[4] ?? ws[0] }]));
  if (ps[1]) ex.push(buildExercise(ps[1], "to-id", locale, phrasePool));
  ex.push(...unitGaps(unit, 1));
  if (canSpeak) ex.push({ type: "speak", item: ws[5] ?? ws[0] });
  ex.push({ type: "meaning", item: ws[6] ?? ws[1], options: options(ws[6] ?? ws[1], pool) });
  if (ps[2]) ex.push({ type: "listen", item: ps[2], options: options(ps[2], phrasePool.length >= 4 ? phrasePool : pool) });
  ex.push({ type: "word", item: ws[7] ?? ws[2], options: options(ws[7] ?? ws[2], pool) });
  return ex;
}

/**
 * Ucapan siap pakai (jalur Cepat bicara): setiap ucapan didengar dan dipahami
 * artinya, lalu ditirukan dengan mikrofon; ditutup dua soal dengar tanpa
 * tulisan. Tanpa pengenal suara, menirukan diganti soal dengar.
 */
export function buildTalkLesson(unit: UnitPack, n: number, pool: Item[], canSpeak: boolean): Exercise[] {
  const all = unit.phrases.length ? unit.phrases : unit.words.slice(0, 6);
  const half = all.length > 6 ? Math.ceil(all.length / 2) : all.length;
  const fresh = n === LESSON_TALK ? all.slice(0, half) : all.slice(half);
  const review = n === LESSON_TALK_2 ? sample(all.slice(0, half), 2) : [];
  const src = all.length >= 4 ? all : [...all, ...pool];
  const ex: Exercise[] = [];
  for (const p of fresh) {
    ex.push({ type: "meaning", item: p, options: options(p, src) });
    ex.push(canSpeak ? { type: "speak", item: p } : { type: "listen", item: p, options: options(p, src) });
  }
  for (const p of shuffle([...review, ...sample(fresh, 2)])) ex.push({ type: "listen", item: p, options: options(p, src) });
  return ex;
}

/**
 * Pelajaran huruf atau kanji di Jalur: kenalkan setiap huruf baru, lalu
 * latihan arti, bentuk, dengar (khusus huruf), dan pasangkan. Pelajaran
 * ulangan mengacak seluruh kumpulan tanpa pengenalan.
 */
export function buildTrackLesson(fresh: Item[], pool: Item[], listen: boolean, review = false): Exercise[] {
  const src = pool.length >= 4 ? pool : [...pool, ...fresh];
  const kinds: ("meaning" | "word" | "listen")[] = listen ? ["meaning", "word", "listen"] : ["meaning", "word"];
  const ex: Exercise[] = [];
  const quiz = (list: Item[]) => list.forEach((w, i) => ex.push({ type: kinds[i % kinds.length], item: w, options: options(w, src) }));
  if (review) {
    const picked = sample(fresh, 10);
    quiz(picked.slice(0, 5));
    ex.push({ type: "match", items: matchSet(shuffle(fresh)) });
    quiz(picked.slice(5));
    return ex;
  }
  for (const w of fresh) ex.push({ type: "intro", item: w, options: options(w, src) });
  const mix = shuffle(fresh);
  quiz(mix.slice(0, 4));
  if (fresh.length >= 3) ex.push({ type: "match", items: matchSet(shuffle(fresh)) });
  quiz(mix.slice(4, 7));
  return ex;
}

/**
 * Latihan menulis satu paket huruf: jiplak setiap huruf sesuai urutan
 * goresan, lalu tulis dari ingatan tanpa contoh (memory huruf, acak).
 */
export function buildWriteLesson(items: Item[], write: WriteInfo, memory = 2): Exercise[] {
  const ex: Exercise[] = items.map((it) => ({ type: "write", item: it, file: write.files[it.word], guides: write.guides, ghost: true }));
  for (const it of sample(items, Math.min(memory, items.length))) ex.push({ type: "write", item: it, file: write.files[it.word], guides: write.guides, ghost: false });
  return ex;
}

/**
 * Pelajaran Percakapan: baca dan dengarkan dialog, pilih balasan untuk setiap
 * baris lawan bicara, lalu bermain peran dengan mengucapkan baris sendiri.
 * Tanpa pengenal suara, bermain peran diganti menyusun kalimat balasan.
 */
export function buildDialogLesson(dialog: DialogPack, canSpeak: boolean, locale: string): Exercise[] {
  const ex: Exercise[] = [{ type: "dialog", dialog }];
  const mine = dialog.lines.map((l, i) => ({ l, i })).filter(({ l }) => l.who === "b");
  for (const { l, i } of mine) {
    const others = shuffle(mine.filter((m) => m.i !== i).map((m) => m.l)).slice(0, 2);
    ex.push({ type: "reply", dialog, at: i, options: shuffle([l, ...others]) });
  }
  for (const { l, i } of mine) {
    if (canSpeak) ex.push({ type: "roleplay", dialog, at: i });
    else ex.push(buildExercise(l, "to-target", locale, dialog.lines));
  }
  return ex;
}

/** Latihan isi hati: ulangan acak dari kata unit yang sudah dibuka. */
export function buildPractice(items: Item[], locale: string, canSpeak: boolean): Exercise[] {
  const ws = sample(items.filter((i) => i.kind === "word"), 8);
  const ps = sample(items.filter((i) => i.kind === "phrase"), 2);
  const ex: Exercise[] = [];
  // Soal pertama memakai gambar sebagai pemanasan; sisanya tulisan.
  ws.slice(0, 3).forEach((w, i) =>
    ex.push(i === 0 ? pictureChoice("meaning", w, items) : i === 1 ? { type: "listen", item: w, options: options(w, items) } : { type: "meaning", item: w, options: options(w, items) }),
  );
  if (ws.length >= 4) ex.push({ type: "match", items: matchSet(ws.slice(3)) });
  if (ws[0]) ex.push({ type: "type", item: ws[0] });
  for (const p of ps) ex.push(buildExercise(p, "to-id", locale, items.filter((i) => i.kind === "phrase")));
  if (canSpeak && ws[1]) ex.push({ type: "speak", item: ws[1] });
  return ex;
}

/**
 * Sesi "Ulangi kesalahan": setiap kata atau frasa yang pernah salah muncul
 * sekali lagi dengan jenis latihan yang berganti-ganti.
 */
export function buildReview(items: Item[], pool: Item[], locale: string): Exercise[] {
  const words = pool.filter((i) => i.kind === "word");
  const phrases = pool.filter((i) => i.kind === "phrase");
  const ex: Exercise[] = shuffle(items)
    .slice(0, 12)
    .map((it, k): Exercise => {
      if (it.kind === "phrase") return buildExercise(it, k % 2 ? "to-target" : "to-id", locale, phrases.length >= 4 ? phrases : pool);
      const mode = k % 3;
      if (mode === 0) return { type: "meaning", item: it, options: options(it, words) };
      if (mode === 1) return { type: "listen", item: it, options: options(it, words) };
      return { type: "type", item: it };
    });
  return interleave(ex);
}

function interleave(ex: Exercise[]) {
  // Hindari dua latihan bertipe sama berturut-turut bila memungkinkan.
  const out: Exercise[] = [];
  const rest = [...ex];
  while (rest.length) {
    const last = out[out.length - 1]?.type;
    const i = rest.findIndex((e) => e.type !== last);
    out.push(rest.splice(i === -1 ? 0 : i, 1)[0]);
  }
  return out;
}

/* ---------- Latihan tata bahasa ---------- */

/** Contoh yang layak disusun ulang: bukan tabel bentuk (→, /) dan panjangnya wajar. */
function buildable(text: string, locale: string) {
  if (/→|\s\/\s|…|\.\.\./.test(text)) return false;
  const n = segment(text, locale).length;
  return n >= 3 && n <= 9;
}

/**
 * Sesi latihan tata bahasa: soal isian dan pilih kalimat benar, ditambah
 * menyusun kalimat dari contoh catatan. Satu topik memakai semua soalnya;
 * latihan campuran mengambil soal acak dari beberapa topik.
 */
export function buildGrammar(topics: GrammarPack[], locale: string, size = 10): Exercise[] {
  const single = topics.length === 1;
  const drills = topics.flatMap((t) => t.drills.map((d, i) => ({ d, id: `${t.id}:${i}` })));
  const picked = single ? shuffle(drills) : sample(drills, size);
  const ex: Exercise[] = picked.map(({ d, id }) => ({ type: "gap", id, drill: d, options: shuffle([d.answer, ...d.wrong]) }));
  const items: Item[] = topics.flatMap((t) =>
    t.examples.map((e, i) => ({ id: `g:${t.id}:${i}`, word: e.text, roman: e.roman, meaning: e.meaning, kind: "phrase" as const })),
  );
  const pool: Item[] = [
    ...items,
    ...drills.map(({ d, id }) => ({
      id: `d:${id}`,
      word: d.kind === "pick" ? d.answer.text : d.prompt.replace("___", d.answer.text),
      meaning: d.meaning,
      kind: "phrase" as const,
    })),
  ];
  const builds = sample(
    items.filter((it) => buildable(it.word, locale)),
    2,
  );
  // Susun kalimat diselipkan di tengah dan di akhir agar sesi tidak monoton.
  builds.forEach((b, k) => ex.splice(k === 0 ? Math.min(3, ex.length) : ex.length, 0, buildExercise(b, "to-target", locale, pool)));
  return ex;
}

/* ---------- Penilaian ---------- */

export function norm(s: string) {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(PUNCT, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function lev(a: string, b: string) {
  const m = a.length;
  const n = b.length;
  const d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}

/** Jawaban ketik: cocok, atau salah ketik kecil (dianggap benar dengan catatan). */
export function checkTyped(input: string, item: Item): "right" | "typo" | "wrong" {
  const v = norm(input);
  if (!v) return "wrong";
  const answers = item.meaning.split(/\s*[/(),]\s*/).map(norm).filter(Boolean);
  answers.push(norm(item.meaning));
  if (answers.includes(v)) return "right";
  if (answers.some((a) => a.length > 4 && lev(a, v) <= (a.length > 9 ? 2 : 1))) return "typo";
  return "wrong";
}

export function checkBuild(picked: string[], answer: string[]) {
  const join = (a: string[]) => norm(a.join(" ")).replace(/\s/g, "");
  return join(picked) === join(answer);
}

/** Teks untuk mencocokkan kata kunci: huruf kecil, tanpa tanda baca dan tanda diakritik. */
function looseText(s: string) {
  return s
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[\p{P}\p{S}]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Bahasa yang ditulis tanpa spasi antarkata. */
const NO_SPACES = /^(ja|zh|th)/;

export interface FreeGrade {
  ok: boolean;
  /** 0..100 */
  score: number;
  words: number;
  used: string[];
  missing: string[];
}

/** Jawaban Bicara bebas lulus bila memakai minimal 2 kata kunci dan cukup panjang. */
export const FREE_MIN_KEYWORDS = 2;
export const FREE_MIN_WORDS = 6;

/**
 * Menilai jawaban bebas: kata kunci unit yang terpakai dan panjang jawaban dalam
 * kata. Kata kunci cocok di awal kata (akar kata tetap terhitung walau berakhiran,
 * tetapi "tos" tidak cocok di dalam "datos"). Bahasa Arab dan Jerman cukup cocok
 * sebagian karena awalan (ال, و) dan kata majemuk menempel. Untuk bahasa tanpa
 * spasi, kata kunci cocok di mana saja dan dua aksara dihitung satu kata.
 * Aturan yang sama ada di scripts/check-speaking.mjs untuk menguji contoh jawaban.
 */
export function gradeFree(text: string, keywords: string[], locale: string): FreeGrade {
  const noSpace = NO_SPACES.test(locale);
  const anywhere = /^(ar|de)/.test(locale);
  const t = looseText(text);
  const hay = noSpace ? t.replace(/\s/g, "") : ` ${t} `;
  const used: string[] = [];
  const missing: string[] = [];
  for (const k of keywords) {
    const n = looseText(k);
    const hit = !!n && hay.includes(noSpace ? n.replace(/\s/g, "") : anywhere ? n : ` ${n}`);
    (hit ? used : missing).push(k);
  }
  const words = !t ? 0 : noSpace ? Math.round(t.replace(/\s/g, "").length / 2) : t.split(" ").length;
  const score = Math.round(100 * (0.6 * Math.min(1, used.length / 3) + 0.4 * Math.min(1, words / 12)));
  return { ok: used.length >= FREE_MIN_KEYWORDS && words >= FREE_MIN_WORDS, score, words, used, missing };
}

/** Kemiripan ucapan (pengenalan suara) dengan target, 0..1. */
export function speechScore(heard: string, target: string) {
  const a = norm(heard).replace(/\s/g, "");
  const b = norm(mainForm(target)).replace(/\s/g, "");
  if (!a || !b) return 0;
  return 1 - lev(a, b) / Math.max(a.length, b.length);
}
