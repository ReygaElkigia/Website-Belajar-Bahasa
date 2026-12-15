/**
 * Memeriksa terjemahan latihan berbicara (src/data/speaking/<bahasa>.ts untuk
 * A1–B1, src/data/speaking/lanjut/<bahasa>.ts untuk B2–C2):
 * setiap frasa tambahan dan baris dialog di naskah ada, teksnya tidak kosong,
 * kolom romanisasi atau cara baca terisi, dan tidak ada id asing.
 * Membutuhkan Node 23.6+.
 *
 *   node scripts/check-speaking.mjs [bahasa]
 */
import { existsSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const SLUGS = ["inggris", "jepang", "korea", "mandarin", "arab", "jerman", "prancis", "spanyol", "rusia", "italia", "thai", "hindi"];
const imp = (p) => import(pathToFileURL(resolve(ROOT, p)).href + `?t=${Date.now()}`);
const { extraPhrases, dialogScripts, dialogLineId } = await imp("src/data/speaking/script.ts");
const { parseSpoken, LATIN } = await imp("src/data/speaking/parse.ts");

const want = new Map();
for (const p of extraPhrases) want.set(p.id, p.text);
for (const d of dialogScripts) d.lines.forEach((l, i) => want.set(dialogLineId(d.unit, i), l.text));

// Cara baca: huruf yang sama dengan panduan pelafalan (scripts/check-pelafalan.mjs).
const BACA = /^[a-zA-ZéüöÉÜÖ \-,.?!/']+$/;

let failed = 0;
for (const slug of process.argv[2] ? [process.argv[2]] : SLUGS) {
  const files = [`src/data/speaking/${slug}.ts`, `src/data/speaking/lanjut/${slug}.ts`];
  const missing = files.filter((f) => !existsSync(resolve(ROOT, f)));
  if (missing.length) {
    console.log(`${slug}: belum ada ${missing.join(", ")}`);
    failed++;
    continue;
  }
  const errs = [];
  const rows = {};
  for (const f of files) {
    for (const [id, r] of Object.entries(parseSpoken((await imp(f)).default))) {
      if (rows[id]) errs.push(`${id}: ganda di dua berkas`);
      rows[id] = r;
    }
  }
  for (const id of want.keys()) {
    const r = rows[id];
    if (!r) errs.push(`${id}: tidak ada`);
    else if (!r.reading) errs.push(`${id}: kolom ${LATIN.has(slug) ? "cara baca" : "romanisasi"} kosong`);
    else if (LATIN.has(slug) && !BACA.test(r.reading)) errs.push(`${id}: cara baca memakai huruf yang tidak diizinkan: ${r.reading}`);
    else if (!LATIN.has(slug) && /[a-z]{3,}/.test(r.text)) errs.push(`${id}: teks memakai huruf Latin: ${r.text}`);
  }
  for (const id of Object.keys(rows)) if (!want.has(id)) errs.push(`${id}: id tidak dikenal`);
  if (errs.length) {
    failed++;
    console.log(`${slug}: ${errs.length} masalah`);
    for (const e of errs.slice(0, 30)) console.log(`  ${e}`);
  } else console.log(`${slug}: ${want.size} baris lengkap`);
}
process.exit(failed ? 1 : 0);
