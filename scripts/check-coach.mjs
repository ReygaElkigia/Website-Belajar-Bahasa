// Memeriksa Trik guru les (src/data/coach/*.ts): bedah kalimat bisa diurai,
// rumus dan langkah wajar, dan setiap judul cocok dengan slide Mengenal bahasa
// atau topik tata bahasa A1–A2. Topik tanpa trik dilaporkan sebagai catatan.
//
//   node scripts/check-coach.mjs [bahasa ...]

import { readFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const data = join(root, "src", "data");
const SLUGS = ["arab", "hindi", "inggris", "italia", "jepang", "jerman", "korea", "mandarin", "prancis", "rusia", "spanyol", "thai"];
const want = process.argv.slice(2).length ? process.argv.slice(2) : SLUGS;

const { parseSentences } = await import(pathToFileURL(join(data, "coach", "types.ts")).href);
const read = (...p) => readFileSync(join(data, ...p), "utf8").replace(/\r\n/g, "\n");
const unq = (s) => JSON.parse(`"${s}"`);

/** Judul slide Mengenal bahasa untuk satu bahasa (blok RAW di languageIntro.ts). */
function introTitles(slug) {
  const src = read("languageIntro.ts");
  const start = src.indexOf(`\n  ${slug}: {\n`);
  if (start < 0) return [];
  const rest = src.slice(start + 1);
  const end = rest.slice(1).search(/\n  [a-z]+: \{\n|\n};\n/);
  const block = end < 0 ? rest : rest.slice(0, end + 1);
  return [...block.matchAll(/^        title: "((?:[^"\\]|\\.)*)",$/gm)].map((m) => unq(m[1]));
}

/** Blok satu bahasa (`  <bahasa>: [` atau `  <bahasa>: {`) di berkas data bersama. */
function langBlock(src, slug) {
  const start = src.search(new RegExp(`^  ${slug}: [\\[{]$`, "m"));
  if (start < 0) return "";
  const rest = src.slice(start + 1);
  const end = rest.search(/^  [a-z]+: [[{]$|^};$/m);
  return end < 0 ? rest : rest.slice(0, end);
}

const TITLE = /^ +title: "((?:[^"\\]|\\.)*)",$/gm;

/** Judul semua topik A1–C2: dasar (languages), tambahan A1–A2 (grammarDrills), A2–B1 (grammarB1), dan B2–C2 (grammarAdvanced). */
function topicTitles(slug) {
  const lang = read("languages", `${slug}.ts`);
  const g = lang.slice(lang.indexOf("\n  grammar: ["));
  const base = g.slice(0, g.indexOf("\n  ],"));
  const blocks = [base, read("grammarDrills", `${slug}.ts`), langBlock(read("grammarB1.ts"), slug), langBlock(read("grammarAdvanced.ts"), slug)];
  return blocks.flatMap((b) => [...b.matchAll(TITLE)].map((m) => unq(m[1])));
}

let failed = 0;
for (const slug of want) {
  const file = (await import(pathToFileURL(join(data, "coach", `${slug}.ts`)).href)).default;
  const errs = [];
  const check = (kind, title, c) => {
    const at = `${kind} "${title}"`;
    if (!c.analogy || c.analogy.length < 40) errs.push(`${at}: pengandaian terlalu pendek`);
    if (c.analogy && c.analogy.length > 280) errs.push(`${at}: pengandaian ${c.analogy.length} huruf (maks 280)`);
    if (c.steps && (c.steps.length < 2 || c.steps.length > 4)) errs.push(`${at}: langkah harus 2–4`);
    if (c.formula && !c.formula.includes(" + ")) errs.push(`${at}: rumus tanpa " + "`);
    if (!c.parse) errs.push(`${at}: belum ada bedah kalimat`);
    else {
      try {
        parseSentences(c.parse);
      } catch (e) {
        errs.push(`${at}: ${e.message}`);
      }
    }
  };
  const intro = introTitles(slug);
  const topics = topicTitles(slug);
  for (const [t, c] of Object.entries(file.intro)) {
    if (!intro.includes(t)) errs.push(`intro "${t}": tidak ada slide dengan judul ini`);
    check("intro", t, c);
  }
  for (const [t, c] of Object.entries(file.topics)) {
    if (!topics.includes(t)) errs.push(`topik "${t}": tidak ada topik dengan judul ini`);
    check("topik", t, c);
  }
  const dup = topics.filter((t, k) => topics.indexOf(t) !== k);
  if (dup.length) errs.push(`judul topik kembar: ${dup.join(", ")}`);
  const missing = topics.filter((t) => !file.topics[t]);
  const nIntro = Object.keys(file.intro).length;
  const nTopic = Object.keys(file.topics).length;
  console.log(`${slug}: ${nIntro}/${intro.length} slide, ${nTopic}/${topics.length} topik${errs.length ? `, ${errs.length} galat` : ""}`);
  errs.forEach((e) => console.log(`  ✗ ${e}`));
  if (missing.length && nTopic) console.log(`  · belum ada trik: ${missing.join(" | ")}`);
  if (errs.length) failed++;
}
process.exit(failed ? 1 : 0);
