/**
 * Memeriksa terjemahan latihan berbicara (src/data/speaking/<bahasa>.ts untuk
 * A1–B1, lanjut/<bahasa>.ts untuk B2–C2, bebas/<bahasa>.ts untuk Bicara bebas):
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
const { freePrompts, freeIds } = await imp("src/data/speaking/freeScript.ts");
/** Salinan aturan gradeFree (src/lib/lessons.ts): minimal 2 kata kunci dan 6 kata. */
const NO_SPACES = new Set(["jepang", "mandarin", "thai"]);
const ANYWHERE = new Set(["arab", "jerman"]);
const loose = (s) =>
  s.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase().replace(/[\p{P}\p{S}]/gu, " ").replace(/\s+/g, " ").trim();
function gradeFree(text, keywords, slug) {
  const noSpace = NO_SPACES.has(slug);
  const t = loose(text);
  const hay = noSpace ? t.replace(/\s/g, "") : ` ${t} `;
  const used = keywords.filter((k) => {
    const n = loose(k);
    return n && hay.includes(noSpace ? n.replace(/\s/g, "") : ANYWHERE.has(slug) ? n : ` ${n}`);
  }).length;
  const words = noSpace ? Math.round(t.replace(/\s/g, "").length / 2) : t.split(" ").length;
  return { ok: used >= 2 && words >= 6, used, words };
}

const keywordIds = new Set();
for (const p of freePrompts) {
  const ids = freeIds(p.unit, p.n);
  want.set(ids.q, p.question);
  want.set(ids.a, p.answer);
  want.set(ids.k, p.keywords.join(" / "));
  keywordIds.add(ids.k);
}

// Cara baca: huruf yang sama dengan panduan pelafalan (scripts/check-pelafalan.mjs).
const BACA = /^[a-zA-ZéüöÉÜÖ \-,.?!/']+$/;

let failed = 0;
for (const slug of process.argv[2] ? [process.argv[2]] : SLUGS) {
  const files = [`src/data/speaking/${slug}.ts`, `src/data/speaking/lanjut/${slug}.ts`, `src/data/speaking/bebas/${slug}.ts`];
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
    else if (keywordIds.has(id)) {
      // Kata kunci dipisah " / ": jumlah dan urutannya sama dengan naskah (artinya diambil dari sana)
      // dan dengan kolom bacaan.
      const k = r.text.split("/").map((s) => s.trim()).filter(Boolean);
      const rd = r.reading.split("/").map((s) => s.trim()).filter(Boolean);
      const n = want.get(id).split(" / ").length;
      if (k.length !== n) errs.push(`${id}: kata kunci harus ${n} (sama dengan naskah), ada ${k.length}`);
      else if (k.length !== rd.length) errs.push(`${id}: jumlah kata kunci (${k.length}) dan bacaannya (${rd.length}) berbeda`);
    }
  }
  // Contoh jawaban harus lulus penilai Bicara bebas (gradeFree di src/lib/lessons.ts).
  for (const p of freePrompts) {
    const ids = freeIds(p.unit, p.n);
    const a = rows[ids.a]?.text;
    const k = rows[ids.k]?.text.split("/").map((s) => s.trim()).filter(Boolean);
    if (!a || !k) continue;
    const g = gradeFree(a, k, slug);
    if (!g.ok) errs.push(`${ids.a}: contoh jawaban tidak lulus penilai (${g.used} kata kunci, ${g.words} kata)`);
  }
  for (const id of Object.keys(rows)) if (!want.has(id)) errs.push(`${id}: id tidak dikenal`);
  if (errs.length) {
    failed++;
    console.log(`${slug}: ${errs.length} masalah`);
    for (const e of errs.slice(0, 30)) console.log(`  ${e}`);
  } else console.log(`${slug}: ${want.size} baris lengkap`);
}
process.exit(failed ? 1 : 0);
