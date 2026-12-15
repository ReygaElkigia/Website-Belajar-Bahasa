/**
 * Memeriksa kosakata setiap bahasa (blok `vocab` di src/data/languages/<bahasa>.ts):
 * setiap konsep di curriculum.ts untuk unit yang tampil punya baris, kata tidak
 * kosong, bahasa beraksara non-Latin punya romanisasi, tidak ada id ganda atau asing.
 * Membutuhkan Node 23.6+.
 *
 *   node scripts/check-kosakata.mjs [bahasa]
 */
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const SLUGS = ["inggris", "jepang", "korea", "mandarin", "arab", "jerman", "prancis", "spanyol", "rusia", "italia", "thai", "hindi"];
const LATIN = new Set(["inggris", "jerman", "prancis", "spanyol", "italia"]);
const { concepts, unitsFor } = await import(pathToFileURL(resolve(ROOT, "src/data/curriculum.ts")).href);

let failed = 0;
for (const slug of process.argv[2] ? [process.argv[2]] : SLUGS) {
  const src = readFileSync(resolve(ROOT, `src/data/languages/${slug}.ts`), "utf8").replace(/\r\n/g, "\n");
  const m = src.match(/\n {2}vocab: `([^`]*)`/);
  if (!m) throw new Error(`${slug}: blok vocab tidak ditemukan`);
  const rows = {};
  const errs = [];
  for (const raw of m[1].split("\n")) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const [id, word, roman] = line.split("|").map((s) => s.trim());
    if (rows[id]) errs.push(`${id}: ganda`);
    rows[id] = { word, roman };
  }
  const shown = new Set(unitsFor(slug).map((u) => u.id));
  const want = concepts.filter((c) => shown.has(c.unit));
  for (const c of want) {
    const r = rows[c.id];
    if (!r) errs.push(`${c.id} (${c.word}): tidak ada`);
    else if (!r.word) errs.push(`${c.id}: kata kosong`);
    else if (!LATIN.has(slug) && !r.roman) errs.push(`${c.id}: romanisasi kosong`);
  }
  const known = new Set(concepts.map((c) => c.id));
  for (const id of Object.keys(rows)) if (!known.has(id)) errs.push(`${id}: id tidak dikenal`);
  if (errs.length) {
    failed++;
    console.log(`${slug}: ${errs.length} masalah`);
    for (const e of errs.slice(0, 30)) console.log(`  ${e}`);
  } else console.log(`${slug}: ${want.length} kata lengkap`);
}
process.exit(failed ? 1 : 0);
