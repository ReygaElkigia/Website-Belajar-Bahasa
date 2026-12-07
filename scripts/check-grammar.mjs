/**
 * Memeriksa latihan tata bahasa: format setiap soal, judul topik yang cocok,
 * dan jumlah soal per topik. Membutuhkan Node 23.6+ (TypeScript tanpa flag).
 *
 *   node scripts/check-grammar.mjs            semua bahasa
 *   node scripts/check-grammar.mjs jepang     satu bahasa
 */
import { readFileSync, existsSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const SLUGS = ["inggris", "jepang", "korea", "mandarin", "arab", "jerman", "prancis", "spanyol", "rusia", "italia", "thai", "hindi"];
const NON_LATIN = new Set(["jepang", "korea", "mandarin", "arab", "rusia", "thai", "hindi"]);
const A12_UNITS = ["salam", "kenalan", "angka", "keluarga", "makan", "waktu", "arah", "belanja", "transportasi", "kesehatan", "cuaca", "kegiatan", "hobi"];
const MIN_DRILLS = 5;

const { parseDrill, GAP } = await import(pathToFileURL(resolve(ROOT, "src/data/grammarDrills/parse.ts")).href);

const read = (p) => readFileSync(resolve(ROOT, p), "utf8");
const titlesIn = (block) => [...block.matchAll(/^\s+title: "((?:[^"\\]|\\.)*)",?$/gm)].map((m) => m[1].replace(/\\"/g, '"'));

/** Potongan sumber RAW untuk satu bahasa di grammarB1.ts / grammarAdvanced.ts. */
function rawBlock(src, slug) {
  const start = src.indexOf(`\n  ${slug}: `);
  if (start < 0) return "";
  const rest = src.slice(start + 1);
  const end = rest.search(/\n  [a-z]+: [\[{]|\n};/);
  return end < 0 ? rest : rest.slice(0, end);
}

function existingTitles(slug) {
  const lang = read(`src/data/languages/${slug}.ts`);
  const g = lang.slice(lang.indexOf("grammar: ["), lang.indexOf("videos: ["));
  return {
    A1: titlesIn(g),
    B1: titlesIn(rawBlock(read("src/data/grammarB1.ts"), slug)),
    LANJUT: titlesIn(rawBlock(read("src/data/grammarAdvanced.ts"), slug)),
  };
}

let failed = 0;
const want = process.argv[2] ? [process.argv[2]] : SLUGS;
const total = { topics: 0, drills: 0 };

for (const slug of want) {
  const errs = [];
  const warns = [];
  const file = resolve(ROOT, `src/data/grammarDrills/${slug}.ts`);
  if (!existsSync(file)) {
    console.log(`${slug}: belum ada berkas latihan`);
    continue;
  }
  const mod = await import(pathToFileURL(file).href + `?t=${Date.now()}`);
  const data = mod.default;
  const ex = existingTitles(slug);
  const newTitles = [];
  for (const t of data.topics ?? []) {
    if (!A12_UNITS.includes(t.unit)) errs.push(`topik "${t.title}": unit "${t.unit}" bukan unit A1–A2`);
    if (!t.title || !t.body) errs.push(`topik "${t.title}": judul atau penjelasan kosong`);
    const exLines = (t.examples ?? "").split("\n").map((l) => l.trim()).filter(Boolean);
    if (exLines.length < 2) errs.push(`topik "${t.title}": contoh minimal 2`);
    for (const l of exLines) {
      const n = l.split("|").length;
      if (n !== 2 && n !== 3) errs.push(`topik "${t.title}": contoh harus 2–3 kolom: ${l}`);
      if (NON_LATIN.has(slug) && n !== 3) warns.push(`topik "${t.title}": contoh tanpa romanisasi: ${l}`);
    }
    newTitles.push(t.title);
  }
  const all = [...ex.A1, ...newTitles, ...ex.B1, ...ex.LANJUT];
  const dup = all.filter((t, i) => all.indexOf(t) !== i);
  if (dup.length) errs.push(`judul ganda: ${dup.join(", ")}`);
  for (const key of Object.keys(data.drills ?? {})) if (!all.includes(key)) errs.push(`judul latihan tidak dikenal: "${key}"`);
  let n = 0;
  for (const title of all) {
    const src = data.drills?.[title];
    if (!src) {
      errs.push(`topik tanpa latihan: "${title}"`);
      continue;
    }
    const lines = src.split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#"));
    if (lines.length < MIN_DRILLS) errs.push(`"${title}": hanya ${lines.length} soal (minimal ${MIN_DRILLS})`);
    const seen = new Set();
    for (const l of lines) {
      try {
        const d = parseDrill(l);
        const key = d.kind === "gap" ? d.prompt : d.answer.text;
        if (seen.has(key)) errs.push(`"${title}": soal ganda: ${l}`);
        seen.add(key);
        if (NON_LATIN.has(slug) && !d.roman) warns.push(`"${title}": tanpa romanisasi kalimat: ${l}`);
        if (d.kind === "gap" && d.prompt.includes(GAP + GAP)) errs.push(`"${title}": celah ganda: ${l}`);
        n++;
      } catch (e) {
        errs.push(`"${title}": ${e.message}: ${l}`);
      }
    }
  }
  total.topics += all.length;
  total.drills += n;
  console.log(`${slug}: ${all.length} topik (${newTitles.length} baru), ${n} soal${errs.length ? `, ${errs.length} galat` : ""}${warns.length ? `, ${warns.length} peringatan` : ""}`);
  for (const e of errs) console.log(`  GALAT ${e}`);
  for (const w of warns.slice(0, 10)) console.log(`  catatan ${w}`);
  if (warns.length > 10) console.log(`  … ${warns.length - 10} catatan lain`);
  if (errs.length) failed++;
}

if (want.length > 1) console.log(`\nTotal: ${total.topics} topik, ${total.drills} soal`);
process.exit(failed ? 1 : 0);
