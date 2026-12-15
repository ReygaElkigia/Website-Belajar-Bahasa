/**
 * Penyusun pelajaran jalur belajar. Setiap unit dipecah menjadi pelajaran
 * singkat: satu pelajaran "Kata baru" untuk setiap lima kata, lalu Frasa dan
 * Tantangan unit. Setiap pelajaran berisi sekitar sepuluh latihan beragam
 * yang dibuat dari kosakata dan frasa unit itu.
 */

import { concepts, phraseConcepts } from "@/data/curriculum";
import { EXTRA_PHRASES_PER_UNIT, FREE_UNITS, LESSON_DIALOG, LESSON_FREE, LESSON_PHRASES_2, SPEAKING_UNITS } from "@/data/speaking/units";
import type { Drill, DrillOpt } from "@/data/grammarDrills/parse";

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
  | { type: "build"; item: Item; dir: "to-id" | "to-target"; tiles: string[]; answer: string[] }
  | { type: "speak"; item: Item }
  | { type: "gap"; id: string; drill: Drill; options: DrillOpt[] }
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
}

export interface LessonDef {
  n: number;
  key: string;
  title: string;
  about: string;
  icon: "book" | "chat" | "talk" | "free" | "trophy";
}

/** Jumlah kata baru per pelajaran. */
export const WORDS_PER_LESSON = 5;
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

const wordsInUnit = (unit: string) => concepts.filter((c) => c.unit === unit).length;
const phrasesInUnit = (unit: string) => phraseConcepts.filter((p) => p.unit === unit).length + (SPEAKING_UNITS.has(unit) ? EXTRA_PHRASES_PER_UNIT : 0);
/** Frasa dibagi dua pelajaran bila lebih dari 6. */
const splitPhrases = (unit: string) => phrasesInUnit(unit) > 6;

/**
 * Pelajaran satu unit, berurutan. Nomor pelajaran (n) dan kuncinya tetap:
 * 1 dan 2 untuk sepuluh kata pertama, 3 Frasa, 4 Tantangan; kata tambahan
 * mendapat n = 5, 6, ... dan disisipkan sebelum Frasa. Progres lama tetap cocok.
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
  return [
    { n: 1, key: `${unit}:1`, title: "Kata baru I", about: "Kenali lima kata pertama.", icon: "book" },
    { n: 2, key: `${unit}:2`, title: "Kata baru II", about: "Lima kata berikutnya, plus ulangan.", icon: "book" },
    ...extra,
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

/** Pelajaran kata baru ke-berapa (0, 1, 2, ...) untuk nomor pelajaran n; -1 bila bukan pelajaran kata. */
export function wordLessonIndex(n: number) {
  return n === 1 || n === 2 ? n - 1 : n >= 5 && n < LESSON_PHRASES_2 ? n - 3 : -1;
}

/* ---------- Utilitas ---------- */

function shuffle<T>(a: T[]): T[] {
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

const PUNCT = /[.,!?;:"“”‘’¿¡。、！？「」…()«»—–-]/g;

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

function buildExercise(item: Item, dir: "to-id" | "to-target", locale: string, pool: Item[]): Exercise {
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

/* ---------- Penyusun pelajaran ---------- */

export function buildLesson(unit: UnitPack, n: number, allWords: Item[], locale: string, canSpeak: boolean): Exercise[] {
  const words = unit.words;
  const ex: Exercise[] = [];
  const pool = allWords.length >= 4 ? allWords : words;
  const wi = wordLessonIndex(n);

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
    ex.push({ type: "type", item: sample(fresh, 1)[0] });
    if (fresh.length > 3) ex.push({ type: "meaning", item: mix[3], options: options(mix[3], pool) });
    return ex;
  }

  if (n === LESSON_DIALOG && unit.dialog) return buildDialogLesson(unit.dialog, canSpeak, locale);
  if (n === LESSON_FREE && unit.free?.length) return unit.free.map((prompt) => ({ type: "free" as const, prompt }));

  if (n === 3 || n === LESSON_PHRASES_2) {
    // Lebih dari 6 frasa: Frasa I separuh pertama, Frasa II sisanya plus dua ulangan.
    const all = unit.phrases.length ? unit.phrases : words.slice(0, 3);
    const half = all.length > 6 ? Math.ceil(all.length / 2) : all.length;
    const phrases = n === 3 ? all.slice(0, half) : [...all.slice(half), ...sample(all.slice(0, half), 2)];
    const phrasePool = [...phrases, ...pool.filter((p) => p.kind === "phrase")];
    for (const p of phrases) {
      ex.push({ type: "meaning", item: p, options: options(p, phrasePool.length >= 4 ? phrasePool : [...phrasePool, ...pool]) });
      ex.push(buildExercise(p, "to-id", locale, phrasePool));
    }
    for (const p of sample(phrases, Math.min(2, phrases.length))) ex.push(buildExercise(p, "to-target", locale, phrasePool));
    ex.push({ type: "listen", item: sample(phrases, 1)[0], options: options(sample(phrases, 1)[0], phrasePool.length >= 4 ? phrasePool : pool) });
    ex.push({ type: "match", items: matchSet(shuffle(words)) });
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
  ex.push({ type: "type", item: ws[4] ?? ws[0] });
  if (ps[1]) ex.push(buildExercise(ps[1], "to-id", locale, phrasePool));
  if (canSpeak) ex.push({ type: "speak", item: ws[5] ?? ws[0] });
  ex.push({ type: "meaning", item: ws[6] ?? ws[1], options: options(ws[6] ?? ws[1], pool) });
  if (ps[2]) ex.push({ type: "listen", item: ps[2], options: options(ps[2], phrasePool.length >= 4 ? phrasePool : pool) });
  ex.push({ type: "word", item: ws[7] ?? ws[2], options: options(ws[7] ?? ws[2], pool) });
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
 * goresan, lalu tulis beberapa dari ingatan tanpa contoh.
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
