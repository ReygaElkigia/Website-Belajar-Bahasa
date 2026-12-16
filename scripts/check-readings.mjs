/**
 * Memeriksa teks bacaan A1–B2 (src/data/readingTextsBasic/<bahasa>.ts) dan C2
 * (src/data/readingTextsC2/<bahasa>.ts):
 * setiap cerita ada, jumlah kalimat sama dengan versi Indonesia, dan
 * romanisasi ada untuk aksara non-Latin. Membutuhkan Node 23.6+.
 *
 *   node scripts/check-readings.mjs [bahasa]
 */
import { existsSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const SLUGS = ["inggris", "jepang", "korea", "mandarin", "arab", "jerman", "prancis", "spanyol", "rusia", "italia", "thai", "hindi"];
const NON_LATIN = new Set(["jepang", "korea", "mandarin", "arab", "rusia", "thai", "hindi"]);
const { BASIC_STORIES } = await import(pathToFileURL(resolve(ROOT, "src/data/readingsBasic.ts")).href);
const { C2_STORIES } = await import(pathToFileURL(resolve(ROOT, "src/data/readingsC2.ts")).href);
const SETS = [
  { dir: "readingTextsBasic", stories: BASIC_STORIES },
  { dir: "readingTextsC2", stories: C2_STORIES },
];

let failed = 0;
for (const slug of process.argv[2] ? [process.argv[2]] : SLUGS) for (const { dir, stories } of SETS) {
  const file = resolve(ROOT, `src/data/${dir}/${slug}.ts`);
  if (!existsSync(file)) {
    console.log(`${slug} (${dir}): belum ada`);
    failed++;
    continue;
  }
  const texts = (await import(pathToFileURL(file).href + `?t=${Date.now()}`)).default;
  const errs = [];
  let n = 0;
  for (const key of Object.keys(texts)) if (!stories.some((s) => s.id === key)) errs.push(`cerita tidak dikenal: ${key}`);
  for (const s of stories) {
    const src = texts[s.id];
    if (!src) {
      errs.push(`${s.id}: belum ada`);
      continue;
    }
    const rows = src.trim().split("\n").map((l) => l.split("|").map((x) => x.trim()));
    if (rows.length !== s.lines.length) errs.push(`${s.id}: ${rows.length} kalimat, seharusnya ${s.lines.length}`);
    rows.forEach((r, i) => {
      if (!r[0]) errs.push(`${s.id} baris ${i + 1}: teks kosong`);
      if (r.length > 2) errs.push(`${s.id} baris ${i + 1}: lebih dari 2 kolom`);
      if (NON_LATIN.has(slug) && !r[1]) errs.push(`${s.id} baris ${i + 1}: tanpa romanisasi`);
      if (!NON_LATIN.has(slug) && r[1]) errs.push(`${s.id} baris ${i + 1}: aksara Latin tidak perlu romanisasi`);
      if (/[{}]/.test(r[0])) errs.push(`${s.id} baris ${i + 1}: placeholder belum diganti`);
    });
    n += rows.length;
  }
  console.log(`${slug} (${dir}): ${n} kalimat${errs.length ? `, ${errs.length} galat` : ""}`);
  errs.forEach((e) => console.log(`  GALAT ${e}`));
  if (errs.length) failed++;
}
process.exit(failed ? 1 : 0);
