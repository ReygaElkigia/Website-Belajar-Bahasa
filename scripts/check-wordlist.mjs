/**
 * Memeriksa daftar kosakata per tingkat (src/data/wordlists/<bahasa>/<tingkat>.ts):
 * jumlah kolom, kolom wajib terisi, kana dan romanisasi berbentuk benar, jenis
 * kata Inggris dikenal, dan tidak ada kata ganda di seluruh tingkat satu bahasa.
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
};
/** Jumlah kata yang dituju per tingkat (hanya dilaporkan, tidak menggagalkan). */
const TARGET = { a1: 250, a2: 300, b1: 400, b2: 400, c1: 400, n5: 300, n4: 300, n3: 400, n2: 400, n1: 400, hsk1: 250, hsk2: 250, hsk3: 350, hsk4: 400, hsk5: 350, hsk6: 350 };
const COLS = { inggris: 3, jepang: 4, mandarin: 3 };
const POS = new Set(["n", "v", "adj", "adv", "prep", "konj", "pron", "num", "frasa"]);
const KANA = /^[぀-ヿー・〜]+$/u;
const ROMAJI = /^[a-zāīūēō'\- ]+$/;
const HANZI = /^[㐀-鿿〇]+$/u;
/** Huruf besar hanya untuk nama diri, mis. Zhōngguó. */
const PINYIN = /^[a-zA-ZāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüĀÁǍÀĒÉĚÈĪÍǏÌŌÓǑÒŪÚǓÙ' ]+$/;
const EN = /^[A-Za-z][A-Za-z'\- .]*$/;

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
    body.split("\n").forEach((raw, i) => {
      const line = raw.trim();
      if (!line || line.startsWith("#")) return;
      n++;
      const at = `${lv}:${i + 1} "${line.slice(0, 40)}"`;
      const c = line.split("|").map((s) => s.trim());
      if (c.length !== COLS[slug]) return errs.push(`${at}: ${c.length} kolom, seharusnya ${COLS[slug]}`);
      const m = c[c.length - 1];
      if (!c[0] || !m) return errs.push(`${at}: kata atau arti kosong`);
      if (/—|\bAnda\b/.test(m)) errs.push(`${at}: arti memuat tanda pisah panjang atau "Anda"`);
      if (slug === "inggris") {
        if (!EN.test(c[0])) errs.push(`${at}: kata Inggris memuat huruf asing`);
        if (!POS.has(c[1])) errs.push(`${at}: jenis kata "${c[1]}" tidak dikenal`);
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
    counts.push(`${lv} ${n}/${TARGET[lv]}`);
  }
  console.log(`${slug}: ${counts.join(", ")}${errs.length ? `, ${errs.length} galat` : ""}`);
  errs.slice(0, 40).forEach((e) => console.log(`  ✗ ${e}`));
  if (errs.length > 40) console.log(`  … dan ${errs.length - 40} galat lain`);
  if (errs.length) failed++;
}
process.exit(failed ? 1 : 0);
