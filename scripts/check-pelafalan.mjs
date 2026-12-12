/**
 * Memeriksa panduan "cara baca" (src/data/pelafalan/*.json): setiap kata dan frasa
 * bahasa beraksara Latin punya panduan, hanya memakai huruf yang diizinkan, dan
 * huruf besar hanya menandai satu suku kata bertekanan per kata. Cukup Node biasa (tanpa TypeScript).
 *
 *   node scripts/check-pelafalan.mjs
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const SLUGS = ["inggris", "prancis", "jerman", "spanyol", "italia"];
const ALLOWED = /^[a-zA-ZéüöÉÜÖ \-,.?!/']+$/;

/** id kata dan frasa di berkas bahasa (blok teks `id | kata | …`). */
function ids(slug) {
  const src = readFileSync(resolve(ROOT, `src/data/languages/${slug}.ts`), "utf8");
  const block = (name) => {
    const m = src.match(new RegExp(`\\n  ${name}: \`([^\`]*)\``));
    if (!m) throw new Error(`${slug}: blok ${name} tidak ditemukan`);
    return m[1].split("\n").filter((l) => l.includes("|")).map((l) => l.split("|")[0].trim());
  };
  return { vocab: block("vocab"), phrases: block("phrases") };
}

let bad = 0;
for (const slug of SLUGS) {
  let data;
  try {
    data = JSON.parse(readFileSync(resolve(ROOT, `src/data/pelafalan/${slug}.json`), "utf8"));
  } catch (e) {
    console.log(`${slug}: berkas tidak ada atau rusak (${e.message})`);
    bad++;
    continue;
  }
  const want = ids(slug);
  const problems = [];
  for (const kind of ["vocab", "phrases"]) {
    const have = data[kind] ?? {};
    if (want[kind].length) for (const id of want[kind]) if (!have[id]?.trim()) problems.push(`${kind}.${id}: kosong`);
    for (const [id, text] of Object.entries(have)) {
      if (!ALLOWED.test(text)) problems.push(`${kind}.${id}: huruf tidak diizinkan: ${text}`);
      if (slug === "prancis" && /[A-ZÉÜÖ]/.test(text)) problems.push(`${kind}.${id}: Prancis tanpa huruf besar: ${text}`);
      // Setiap suku kata ditulis seluruhnya besar atau seluruhnya kecil.
      for (const syl of text.split(/[\s\-/,.?!']+/).filter(Boolean))
        if (/[A-ZÉÜÖ]/.test(syl) && /[a-zéüö]/.test(syl)) problems.push(`${kind}.${id}: suku kata campuran "${syl}": ${text}`);
    }
  }
  const total = Object.keys(data.vocab ?? {}).length + Object.keys(data.phrases ?? {}).length;
  console.log(`${slug}: ${total} panduan${problems.length ? `, ${problems.length} masalah` : ""}`);
  problems.slice(0, 15).forEach((p) => console.log("  " + p));
  bad += problems.length;
}
if (bad) process.exit(1);
