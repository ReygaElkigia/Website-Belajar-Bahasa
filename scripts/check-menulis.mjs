/**
 * Memeriksa frasa pembantu latihan menulis (src/data/writingHelp): jumlahnya pas
 * dengan langkah di steps.ts, bagian isian "…" sama banyak dengan artinya, dan
 * bahasa beraksara non-Latin punya romanisasi. Cukup Node biasa.
 *
 *   node scripts/check-menulis.mjs
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const DIR = resolve(import.meta.dirname, "../src/data/writingHelp");
const LATIN = ["inggris", "prancis", "jerman", "spanyol", "italia"];
const OTHER = ["jepang", "korea", "mandarin", "rusia", "arab", "thai", "hindi"];
const gaps = (s) => s.split("…").length - 1;

const { STEPS, MODEL_GIST } = await import(`file://${DIR.replaceAll("\\", "/")}/steps.ts`);
const gloss = STEPS.flatMap((t) => t.flatMap((s) => s.gloss));
let bad = 0;
const fail = (msg) => {
  console.log(msg);
  bad++;
};
if (STEPS.length !== 6 || MODEL_GIST.length !== 6) fail(`Harus 6 tugas: ${STEPS.length} langkah, ${MODEL_GIST.length} garis besar`);

for (const slug of [...LATIN, ...OTHER]) {
  const src = readFileSync(resolve(DIR, `${slug}.ts`), "utf8").replaceAll("\r\n", "\n");
  const rows = src.match(/export default `\n([\s\S]*?)\n`;/)?.[1].split("\n").map((l) => l.split("|").map((x) => x.trim())) ?? [];
  if (rows.length !== gloss.length) fail(`${slug}: ${rows.length} frasa, seharusnya ${gloss.length}`);
  rows.forEach(([text, roman, note], i) => {
    const at = `${slug} baris ${i + 1} (${gloss[i]})`;
    if (!text) fail(`${at}: kosong`);
    else if (gaps(text) !== gaps(gloss[i] ?? "")) fail(`${at}: isian tidak sama: ${text}`);
    if (OTHER.includes(slug)) {
      if (!roman) fail(`${at}: tanpa romanisasi`);
      else if (gaps(roman) !== gaps(text)) fail(`${at}: isian romanisasi tidak sama: ${roman}`);
    } else if (roman) fail(`${at}: bahasa beraksara Latin tidak memakai romanisasi`);
    if (note === "") fail(`${at}: catatan kosong`);
  });
}
if (bad) process.exit(1);
console.log(`Frasa menulis lolos: ${LATIN.length + OTHER.length} bahasa, ${gloss.length} frasa per bahasa.`);
