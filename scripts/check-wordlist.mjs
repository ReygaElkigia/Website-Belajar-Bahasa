/**
 * Memeriksa daftar kosakata per tingkat (src/data/wordlists/<bahasa>/<tingkat>.ts):
 * jumlah kolom, kolom wajib terisi, kana dan romanisasi berbentuk benar, jenis
 * kata Inggris dikenal, tidak ada kata ganda di seluruh tingkat satu bahasa, dan
 * setiap kata punya judul tema (#).
 *
 *   node scripts/check-wordlist.mjs [bahasa]
 */
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..", "src/data/wordlists");
const ORDER = {
  inggris: ["a1", "a2", "b1", "b2", "c1"],
  jepang: ["n5", "n4", "n3", "n2", "n1"],
  mandarin: ["hsk1", "hsk2", "hsk3", "hsk4", "hsk5", "hsk6"],
  korea: ["topik1", "topik2", "topik3", "topik4", "topik5", "topik6"],
  jerman: ["a1", "a2", "b1", "b2", "c1"],
  prancis: ["a1", "a2", "b1", "b2", "c1"],
  spanyol: ["a1", "a2", "b1", "b2", "c1"],
  italia: ["a1", "a2", "b1", "b2", "c1"],
  rusia: ["a1", "a2", "b1", "b2", "c1"],
  arab: ["a1", "a2", "b1", "b2", "c1"],
  thai: ["a1", "a2", "b1", "b2", "c1"],
  hindi: ["a1", "a2", "b1", "b2", "c1"],
};
/** Jumlah kata yang dituju per tingkat (hanya dilaporkan, tidak menggagalkan). */
const TARGET = { a1: 250, a2: 300, b1: 400, b2: 400, c1: 400, n5: 300, n4: 300, n3: 400, n2: 400, n1: 400, hsk1: 250, hsk2: 250, hsk3: 350, hsk4: 400, hsk5: 350, hsk6: 350, topik1: 250, topik2: 300, topik3: 350, topik4: 350, topik5: 300, topik6: 300 };
const LATIN = new Set(["inggris", "jerman", "prancis", "spanyol", "italia"]);
const COLS = (slug) => (slug === "jepang" ? 4 : 3);
const POS = new Set(["n", "v", "adj", "adv", "prep", "konj", "pron", "num", "frasa"]);
const KANA = /^[぀-ヿー・〜]+$/u;
const ROMAJI = /^[a-zāīūēō'\- ]+$/;
const HANZI = /^[㐀-鿿〇]+$/u;
/** Huruf besar hanya untuk nama diri, mis. Zhōngguó. */
const PINYIN = /^[a-zA-ZāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüĀÁǍÀĒÉĚÈĪÍǏÌŌÓǑÒŪÚǓÙ' ]+$/;
const EN = /^[A-Za-z][A-Za-z'\- .]*$/;
/** Kata bahasa Latin lain: huruf Latin beraksen, apostrof (l', un'), tanda hubung, spasi. */
const LATIN_WORD = /^[\p{Script=Latin}][\p{Script=Latin}'\- .]*$/u;
/** Aksara kata per bahasa non-Latin (spasi boleh untuk frasa). */
const SCRIPT = {
  korea: /^[가-힣 ]+$/u,
  rusia: /^[А-Яа-яЁё\- ]+$/u,
  arab: /^[\u0600-\u06FF ]+$/u,
  thai: /^[\u0E00-\u0E7F ]+$/u,
  hindi: /^[\u0900-\u097F ]+$/u,
};
/** Romanisasi umum: huruf Latin (boleh beraksen/makron), ʿ ʾ untuk Arab, apostrof, tanda hubung, spasi. */
const ROMAN = /^[\p{Script=Latin}\p{M}ʿʾ'"\- ]+$/u;

let failed = 0;
for (const slug of process.argv[2] ? [process.argv[2]] : Object.keys(ORDER)) {
  const errs = [];
  const seen = new Map();
  const counts = [];
  const files = new Set(readdirSync(resolve(ROOT, slug)).map((f) => f.replace(/\.ts$/, "")));
  for (const lv of ORDER[slug]) {
    if (!files.has(lv)) {
      errs.push(`${lv}: berkas tidak ada`);
      continue;
    }
    const src = readFileSync(resolve(ROOT, slug, `${lv}.ts`), "utf8").replace(/\r\n/g, "\n");
    const body = src.slice(src.indexOf("`") + 1, src.lastIndexOf("`"));
    let n = 0;
    // Judul tema (#) jadi alamat ?tema=<id> di situs: harus ada, tidak ganda, dan berisi kata.
    const themes = new Map();
    let theme = null;
    body.split("\n").forEach((raw, i) => {
      const line = raw.trim();
      if (!line) return;
      if (line.startsWith("#")) {
        theme = line.replace(/^#+\s*/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
        if (themes.has(theme)) errs.push(`${lv}:${i + 1} tema "${line}" ganda`);
        themes.set(theme, 0);
        return;
      }
      if (theme === null) errs.push(`${lv}:${i + 1}: kata sebelum judul tema (#)`);
      else themes.set(theme, themes.get(theme) + 1);
      n++;
      const at = `${lv}:${i + 1} "${line.slice(0, 40)}"`;
      const c = line.split("|").map((s) => s.trim());
      if (c.length !== COLS(slug) && c.length !== COLS(slug) + 1) return errs.push(`${at}: ${c.length} kolom, seharusnya ${COLS(slug)} (+1 catatan)`);
      const m = c[COLS(slug) - 1];
      const note = c[COLS(slug)];
      if (note !== undefined) {
        if (!note) errs.push(`${at}: kolom catatan kosong`);
        else if (/—|\bAnda\b/.test(note)) errs.push(`${at}: catatan memuat tanda pisah panjang atau "Anda"`);
        else if (note.startsWith("jarang dipakai") && !note.startsWith("jarang dipakai sehari-hari; lebih sering: ")) errs.push(`${at}: format catatan jarang dipakai salah`);
      }
      if (!c[0] || !m) return errs.push(`${at}: kata atau arti kosong`);
      if (/—|\bAnda\b/.test(m)) errs.push(`${at}: arti memuat tanda pisah panjang atau "Anda"`);
      if (LATIN.has(slug)) {
        if (!(slug === "inggris" ? EN : LATIN_WORD).test(c[0])) errs.push(`${at}: kata memuat huruf di luar aksara Latin`);
        if (!POS.has(c[1])) errs.push(`${at}: jenis kata "${c[1]}" tidak dikenal`);
      } else if (SCRIPT[slug]) {
        if (!SCRIPT[slug].test(c[0])) errs.push(`${at}: kata memuat huruf di luar aksaranya`);
        if (!ROMAN.test(c[1])) errs.push(`${at}: romanisasi kosong atau memuat huruf asing`);
      } else if (slug === "jepang") {
        const pureKana = KANA.test(c[0]);
        if (pureKana && c[1]) errs.push(`${at}: kata sudah kana, kolom kana harus kosong`);
        if (!pureKana && !KANA.test(c[1])) errs.push(`${at}: kana kosong atau bukan kana murni`);
        if (!ROMAJI.test(c[2])) errs.push(`${at}: romaji tidak valid`);
      } else {
        if (!HANZI.test(c[0])) errs.push(`${at}: kata memuat selain hanzi`);
        if (!PINYIN.test(c[1])) errs.push(`${at}: pinyin tidak valid`);
      }
      const key = c[0].toLowerCase() + (slug === "jepang" ? `|${c[1]}` : "");
      if (seen.has(key)) errs.push(`${at}: ganda dengan ${seen.get(key)}`);
      else seen.set(key, `${lv}:${i + 1}`);
    });
    for (const [t, k] of themes) if (!k) errs.push(`${lv}: tema "${t}" kosong`);
    counts.push(`${lv} ${n}/${TARGET[lv]}`);
  }
  console.log(`${slug}: ${counts.join(", ")}${errs.length ? `, ${errs.length} galat` : ""}`);
  errs.slice(0, 40).forEach((e) => console.log(`  ✗ ${e}`));
  if (errs.length > 40) console.log(`  … dan ${errs.length - 40} galat lain`);
  if (errs.length) failed++;
}
process.exit(failed ? 1 : 0);
