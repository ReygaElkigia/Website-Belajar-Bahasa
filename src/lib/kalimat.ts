/**
 * Kalimat nyata dari Tatoeba (https://tatoeba.org, CC BY 2.0 FR), dipilih per
 * unit oleh scripts/tatoeba/build-kalimat.mjs dan disimpan di public/kalimat/.
 * Berkas per bahasa baru diunduh saat dibutuhkan, jadi tidak menambah berat
 * halaman lain.
 */

export interface Kalimat {
  /** Nomor kalimat di Tatoeba */
  id: number;
  /** Teks dalam bahasa sasaran */
  t: string;
  /** Furigana gaya Tatoeba, mis. "[彼女|かの|じょ]は" (bahasa Jepang) */
  f?: string;
  /** Romanisasi: pinyin, Revised Romanization, atau transliterasi */
  r?: string;
  /** Terjemahan bahasa Indonesia */
  ind: string;
  /** Nomor kalimat Indonesia di Tatoeba */
  iid: number;
  /** Terjemahan disambungkan lewat kalimat bahasa Inggris */
  via?: boolean;
  /** Konsep kosakata unit yang muncul di kalimat */
  k: string[];
  /** "tutur": contoh tulisan Tutur untuk unit yang belum punya kalimat Tatoeba (belum diperiksa penutur asli). */
  src?: "tutur";
}

export interface KalimatData {
  sumber: string;
  url: string;
  lisensi: string;
  lisensiUrl: string;
  dibuat: string;
  unit: Record<string, Kalimat[]>;
}

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
const cache = new Map<string, Promise<KalimatData>>();

export function loadKalimat(slug: string): Promise<KalimatData> {
  let p = cache.get(slug);
  if (!p) {
    p = fetch(`${BASE}/kalimat/${slug}.json`).then((r) => {
      if (!r.ok) throw new Error(`Gagal memuat kalimat (${r.status})`);
      return r.json() as Promise<KalimatData>;
    });
    p.catch(() => cache.delete(slug));
    cache.set(slug, p);
  }
  return p;
}

export const tatoebaUrl = (id: number) => `https://tatoeba.org/id/sentences/show/${id}`;

/** Potongan teks dengan bacaan opsional, untuk ditampilkan sebagai <ruby>. */
export interface RubyPart {
  base: string;
  rt?: string;
}

/**
 * Mengurai furigana Tatoeba. "[鶏肉|とり|にく]" berarti tiap huruf punya bacaannya
 * sendiri; "[今日|きょう]" berarti satu bacaan untuk seluruh kata; "[5|]" tanpa bacaan.
 */
export function parseFurigana(src: string): RubyPart[] {
  const out: RubyPart[] = [];
  const re = /\[([^\]|]+)\|([^\]]*)\]/g;
  let last = 0;
  for (let m = re.exec(src); m; m = re.exec(src)) {
    if (m.index > last) out.push({ base: src.slice(last, m.index) });
    const base = m[1];
    const readings = m[2].split("|");
    const chars = [...base];
    if (readings.length === chars.length) chars.forEach((c, i) => out.push(readings[i] ? { base: c, rt: readings[i] } : { base: c }));
    else out.push(m[2] ? { base, rt: readings.join("") } : { base });
    last = re.lastIndex;
  }
  if (last < src.length) out.push({ base: src.slice(last) });
  return out;
}

const SEGMENT_LOCALE: Record<string, string> = { "ja-JP": "ja", "zh-CN": "zh", "th-TH": "th" };

/**
 * Memecah kalimat menjadi kepingan kata untuk latihan menyusun kalimat.
 * Bahasa tanpa spasi (Jepang, Mandarin, Thai) memakai Intl.Segmenter bawaan
 * peramban; tanda baca tidak ikut menjadi kepingan.
 */
export function tokenize(text: string, tts: string): string[] {
  const loc = SEGMENT_LOCALE[tts];
  if (loc && typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const seg = new Intl.Segmenter(loc, { granularity: "word" });
    const words = [...seg.segment(text)].filter((s) => s.isWordLike).map((s) => s.segment);
    return loc === "ja" ? bunsetsu(words) : words;
  }
  return text
    .split(/\s+/)
    .map((w) => w.replace(/^[«»"'“”„¿¡(]+|[«»"'“”.,!?;:)。！？؟،]+$/gu, ""))
    .filter(Boolean);
}

const HIRAGANA = /^[ぁ-ゟ]+$/;
const HAS_KANJI_KATA = /[一-鿿々゠-ヿ]/;
/** Partikel yang menutup satu bunsetsu: sesudahnya kata baru dimulai. */
const PARTICLES = new Set(["は", "が", "を", "に", "で", "と", "も", "へ", "の", "より", "から", "まで", "や", "ね", "よ"]);
/** Awalan sopan yang menempel ke kata sesudahnya (お茶, ご飯). */
const PREFIXES = new Set(["お", "ご"]);

/**
 * Bahasa Jepang dipecah per bunsetsu, seperti di buku pelajaran: hiragana yang
 * menempel ke kanji atau katakana (okurigana dan partikel) digabung, sehingga
 * "飲"+"みたい" menjadi "飲みたい", "お茶"+"が" menjadi "お茶が", dan
 * "見せ"+"てく"+"れ"+"ま"+"せん"+"か" menjadi "見せてくれませんか".
 * Setelah partikel, keping baru dimulai ("人は" | "よく").
 */
function bunsetsu(words: string[]): string[] {
  const out: string[] = [];
  let open = false; // keping terakhir masih bisa disambung
  let prefix = "";
  for (const w of words) {
    if (PREFIXES.has(w)) {
      prefix += w;
      continue;
    }
    const word = prefix + w;
    prefix = "";
    const prev = out[out.length - 1];
    // Hiragana pendek menempel ke keping sebelumnya; potongan 1-2 huruf juga ke kata
    // hiragana ("おはよう"+"ござ"+"い"+"ます" menjadi "おはようございます").
    if (open && prev && HIRAGANA.test(word) && word.length <= 4 && (HAS_KANJI_KATA.test(prev) || word.length <= 2)) {
      out[out.length - 1] = prev + word;
      if (PARTICLES.has(word)) open = false;
    } else {
      out.push(word);
      open = !PARTICLES.has(word);
    }
  }
  if (prefix) out.push(prefix);
  return out;
}

/** Bandingkan susunan tanpa peduli huruf besar dan tanda baca. */
export const sameTokens = (a: string[], b: string[]) =>
  a.length === b.length && a.every((w, i) => w.toLocaleLowerCase() === b[i].toLocaleLowerCase());
