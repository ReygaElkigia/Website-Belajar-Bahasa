/**
 * Kelompok huruf untuk latihan menulis (halaman Latihan menulis huruf dan Buku
 * latihan menulis). Dipakai di server; komponen klien hanya menerima hasilnya.
 */
import type { Language } from "./types";
import { concepts, units } from "./curriculum";
import mandarinSets from "./strokeSetsMandarin.json";
import kanjiLevels from "./kanji/levels.json";
import type { PracticeSet } from "@/components/writing/StrokePractice";

import { WRITING_SLUGS, isWritingSlug, type WritingSlug } from "./writingSlugs";
import { stripRare } from "./noteText";
export { WRITING_SLUGS, isWritingSlug, type WritingSlug };

/** Aturan menulis per aksara, seperti di halaman depan buku latihan. */
export const WRITING_RULES: Record<WritingSlug, { title: string; rules: string[]; source: string }> = {
  jepang: {
    title: "Aturan menulis kana",
    rules: ["Dari atas ke bawah, dari kiri ke kanan.", "Goresan mendatar biasanya sebelum goresan tegak yang memotongnya.", "Perhatikan ujung goresan: ada yang berhenti (tome), ada yang menyapu (harai), ada yang berkait (hane)."],
    source: "Urutan goresan dari KanjiVG (Ulrich Apel, CC BY-SA 3.0).",
  },
  korea: {
    title: "Aturan menulis Hangul",
    rules: ["Dari atas ke bawah, dari kiri ke kanan.", "Garis mendatar ditulis dari kiri ke kanan, garis tegak dari atas ke bawah.", "ㅇ ditulis berlawanan arah jarum jam, mulai dari atas.", "Dalam satu suku kata, tulis konsonan awal, vokal, lalu konsonan akhir."],
    source: "Urutan goresan dari Hangul Writer (mirodn, lisensi MIT).",
  },
  mandarin: {
    title: "Aturan menulis Hanzi",
    rules: ["Mendatar sebelum tegak (十).", "Sapuan kiri sebelum sapuan kanan (人).", "Dari atas ke bawah, dari kiri ke kanan.", "Dari luar ke dalam, lalu tutup (国).", "Bagian tengah sebelum sisi kiri dan kanan (小)."],
    source: "Data goresan dari Make Me a Hanzi melalui hanzi-writer-data (Arphic Public License).",
  },
  rusia: {
    title: "Aturan menulis huruf Kiril cetak",
    rules: ["Garis tegak dari atas ke bawah, garis mendatar dari kiri ke kanan.", "Lengkungan seperti О dan С ditulis berlawanan arah jarum jam, mulai dari atas.", "Huruf kecil duduk di antara garis tengah dan garis dasar; р, у, ф, д, ц, щ turun ke bawah garis dasar.", "Di sekolah Rusia orang menulis huruf sambung; mulailah dari huruf cetak ini."],
    source: "Urutan goresan disusun oleh Tutur mengikuti cara menulis huruf cetak yang lazim.",
  },
  arab: {
    title: "Aturan menulis huruf Arab",
    rules: ["Tulis dari kanan ke kiri.", "Badan huruf ditulis lebih dulu dalam satu tarikan, titik dan tanda ditambahkan paling akhir.", "Huruf duduk di garis dasar (garis tegas); sebagian huruf seperti ج ر و ي turun ke bawahnya.", "Latihan ini memakai bentuk tunggal; bentuk awal, tengah, dan akhir ada di halaman Huruf."],
    source: "Belum ada data urutan goresan terbuka untuk huruf Arab: latihan berupa jiplakan dengan aturan di atas.",
  },
  thai: {
    title: "Aturan menulis huruf Thai",
    rules: ["Hampir semua huruf dimulai dari 'kepala', yaitu lingkaran kecil, lalu ditulis dalam satu tarikan tanpa mengangkat pena.", "Huruf ditulis dari kiri ke kanan dan duduk di garis dasar.", "Tanda vokal dan nada ditulis setelah konsonannya, di atas, di bawah, atau di sampingnya."],
    source: "Belum ada data urutan goresan terbuka untuk huruf Thai: latihan berupa jiplakan dengan aturan di atas.",
  },
  hindi: {
    title: "Aturan menulis Devanagari",
    rules: ["Tulis bentuk huruf dulu, dari kiri ke kanan.", "Garis atas (शिरोरेखा) ditulis paling akhir dan menyambung antarhuruf dalam satu kata.", "Huruf 'menggantung' dari garis atas (garis tegas paling atas)."],
    source: "Belum ada data urutan goresan terbuka untuk Devanagari: latihan berupa jiplakan dengan aturan di atas.",
  },
};

type Glyph = { char: string; roman: string };

/** Tingkat unit (CEFR) ke tingkat HSK, sama dengan jalur per tingkat Mandarin. */
const HSK = { A1: "HSK 1", A2: "HSK 2", B1: "HSK 3", B2: "HSK 4", C1: "HSK 5", C2: "HSK 6" } as const;

/**
 * Baris tabel huruf (sepanjang cols), tanpa sel kosong. Baris pendek yang
 * berurutan digabung selama muat lima huruf, jadi わ・を dan ん satu halaman.
 */
function tableRows(sec: Language["alphabet"]["sections"][number] | undefined): string[][] {
  if (!sec) return [];
  const cols = sec.cols ?? 5;
  const rows: string[][] = [];
  for (let i = 0; i < sec.items.length; i += cols) {
    const row = sec.items.slice(i, i + cols).filter((g): g is NonNullable<typeof g> => !!g).map((g) => g.char);
    if (!row.length) continue;
    const last = rows[rows.length - 1];
    if (last && last.length < cols && row.length < cols && last.length + row.length <= cols) last.push(...row);
    else rows.push(row);
  }
  return rows;
}

const sectionGlyphs = (l: Language, i: number): Glyph[] =>
  (l.alphabet.sections[i]?.items ?? []).filter((g): g is NonNullable<typeof g> => !!g).map((g) => ({ char: g.char, roman: g.roman }));

/** Kelompok huruf per bahasa, sama dengan halaman Latihan menulis huruf. */
export function writingSets(l: Language): PracticeSet[] {
  const s = l.slug as WritingSlug;
  // Romanisasi huruf dari halaman Huruf, untuk label kotak huruf.
  const glyphs: Glyph[] = l.alphabet.sections.flatMap((_, i) => sectionGlyphs(l, i));
  if (s === "jepang") {
    // Halaman buku mengikuti baris tabel kana (あ行, か行, ...); dakuten dan handakuten ikut hiragana.
    const kanaRows = (...idx: number[]) => idx.flatMap((i) => tableRows(l.alphabet.sections[i]));
    // Tabel dakuten di halaman Huruf hanya hiragana; katakananya ガ〜ポ diturunkan (titik kode + 0x60).
    const toKata = (c: string) => String.fromCodePoint(c.codePointAt(0)! + 0x60);
    const kataDaku = sectionGlyphs(l, 2).map((g) => ({ char: toKata(g.char), roman: g.roman }));
    return [
      { id: "hiragana", title: "Hiragana", file: "jepang-hiragana", glyphs, guides: "cjk", pages: kanaRows(0, 2) },
      {
        id: "katakana",
        title: "Katakana",
        file: "jepang-katakana",
        glyphs: [...glyphs, ...kataDaku],
        guides: "cjk",
        pages: [...kanaRows(1), ...kanaRows(2).map((row) => row.map(toKata))],
      },
    ];
  }
  if (s === "korea")
    return [
      { id: "konsonan", title: "Konsonan dasar", file: "korea-jamo", only: [..."ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ"], glyphs, guides: "cjk" },
      { id: "vokal", title: "Vokal dasar", file: "korea-jamo", only: [..."ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ"], glyphs, guides: "cjk" },
      { id: "ganda", title: "Konsonan ganda", file: "korea-jamo", only: [..."ㄲㄸㅃㅆㅉ"], glyphs, guides: "cjk" },
      { id: "gabungan", title: "Vokal gabungan", file: "korea-jamo", only: [..."ㅐㅒㅔㅖㅘㅙㅚㅝㅞㅟㅢ"], glyphs, guides: "cjk" },
    ];
  if (s === "mandarin")
    return (mandarinSets as [string, string, string[]][]).map(([id, title, chars], i) => ({
      id,
      title: `Unit ${i + 1}: ${title}`,
      group: HSK[units.find((u) => u.id === id)?.level ?? "A1"],
      file: `mandarin-${id}`,
      only: chars,
      note: "Hanzi baru dari kosakata dan frasa unit ini. Hanzi yang sudah muncul di unit sebelumnya tidak diulang.",
      guides: "cjk" as const,
    }));
  if (s === "rusia")
    return [
      { id: "besar", title: "Huruf besar", file: "rusia-besar", glyphs, guides: "latin" },
      { id: "kecil", title: "Huruf kecil", file: "rusia-kecil", glyphs, guides: "latin" },
    ];
  return l.alphabet.sections
    .map((sec, i) => ({
      id: `s${i}`,
      title: sec.title,
      glyphs: sectionGlyphs(l, i),
      guides: (s === "arab" ? "arab" : s === "thai" ? "thai" : "deva") as PracticeSet["guides"],
    }))
    .filter((x) => x.glyphs.length > 0 && x.glyphs.every((g) => [...g.char].length <= 3))
    .slice(0, 3);
}

/** Kata untuk halaman latihan kata di buku. */
export interface BookWord {
  text: string;
  roman?: string;
  meaning: string;
}

/** Satu buku: kelompok huruf, plus kata yang hanya memakai huruf kelompok itu. */
export type WritingBookSet = PracticeSet & {
  /** Kanji JLPT: data goresan dimuat dari public/kanji per potongan 60 kanji. */
  kanji?: { level: "n5" | "n4" | "n3" | "n2" | "n1"; pos: number[] };
  words?: BookWord[];
};

const MAX_WORDS = 12;
/** Aksara yang katanya bisa ditulis satu huruf per kotak. */
const WORD_SLUGS = new Set(["jepang", "mandarin", "rusia", "korea"]);
const KANA = /^[ぁ-ゖァ-ヺー]+/;

/**
 * Kata dari kosakata (urut kurikulum, jadi kata mudah lebih dulu) yang semua
 * hurufnya ada di kelompok ini, 2–5 huruf. Untuk Jepang, bacaan kana di catatan
 * juga dipakai agar kata berkanji bisa dilatih dalam hiragana.
 */
function wordsFor(l: Language, chars: Set<string>): BookWord[] {
  const out: BookWord[] = [];
  const seen = new Set<string>();
  for (const c of concepts) {
    const t = l.vocab[c.id];
    if (!t) continue;
    const kana = l.slug === "jepang" ? stripRare(t.note)?.match(KANA)?.[0] : undefined;
    for (const text of [t.word, t.word.toLowerCase(), kana]) {
      if (!text || seen.has(text)) continue;
      const cs = [...text];
      if (cs.length < 2 || cs.length > 5 || !cs.every((ch) => chars.has(ch))) continue;
      seen.add(text);
      out.push({ text, roman: t.roman, meaning: c.word });
      break;
    }
    if (out.length >= MAX_WORDS) break;
  }
  return out.length >= 3 ? out : [];
}

/** Kelompok untuk Buku latihan menulis: kelompok huruf (plus kanji N5 dan N4 untuk Jepang), masing-masing dengan latihan kata. */
export function writingBookSets(l: Language, strokeChars: (file: string) => string[]): WritingBookSet[] {
  const base: WritingBookSet[] = writingSets(l);
  if (l.slug === "jepang") {
    const levels = kanjiLevels as unknown as Record<string, [string, string, number][]>;
    for (const level of ["n5", "n4", "n3", "n2", "n1"] as const) {
      const L = level.toUpperCase();
      const rows = levels[L];
      // Tingkat besar (N3 ke atas) dibagi jilid sekitar 120 kanji (±25 halaman) agar buku tidak terlalu panjang.
      const parts = rows.length > 200 ? Math.ceil(rows.length / 125) : 1;
      const size = Math.ceil(rows.length / parts);
      for (let p = 0; p < parts; p++) {
        const from = p * size;
        const part = rows.slice(from, from + size);
        const range = `${from + 1}–${from + part.length}`;
        base.push({
          id: parts > 1 ? `kanji-${level}-${p + 1}` : `kanji-${level}`,
          title: parts > 1 ? `Kanji ${L} · ${range}` : `Kanji ${L}`,
          ...(parts > 1 ? { group: `Kanji ${L}`, tab: range } : {}),
          guides: "cjk",
          only: part.map((r) => r[0]),
          glyphs: part.map((r) => ({ char: r[0], roman: r[1].split(";")[0] })),
          kanji: { level, pos: part.map((_, i) => from + i) },
          note:
            parts > 1
              ? `Kanji JLPT ${L} nomor ${range} dari ${rows.length}, urut dari yang paling sering dipakai.`
              : `${rows.length} kanji JLPT ${L}, urut dari yang paling sering dipakai.`,
        });
      }
    }
  }
  return base.map((set) => {
    const chars = set.only ?? (set.file ? strokeChars(set.file) : (set.glyphs ?? []).map((g) => g.char));
    // Kanji: kata contoh sering memakai kana atau kanji level lain. Arab, Thai, dan Devanagari menyambung
    // atau menumpuk huruf dalam kata, jadi satu huruf per kotak tidak cocok: tanpa latihan kata.
    const words = set.kanji || !WORD_SLUGS.has(l.slug) ? [] : wordsFor(l, new Set(chars));
    return words.length ? { ...set, words } : set;
  });
}
