/**
 * Memeriksa kalimat latihan bahasa kerja (src/data/workHelp): jumlah baris tiap
 * bagian pas dengan scenes.ts, jawaban tepat punya cukup keping yang berbeda,
 * dan isian "…" sama banyak dengan artinya. Cukup Node biasa.
 *
 *   node scripts/check-kerja.mjs
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const DIR = resolve(import.meta.dirname, "../src/data/workHelp");
const SLUGS = ["inggris", "prancis", "jerman", "spanyol", "italia", "jepang", "korea", "mandarin", "rusia", "arab", "thai", "hindi"];
/** Aksara yang harus muncul di tiap baris, supaya baris bahasa lain tidak nyasar. */
const SCRIPT = { jepang: /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u, korea: /\p{Script=Hangul}/u, mandarin: /\p{Script=Han}/u, rusia: /\p{Script=Cyrillic}/u, arab: /\p{Script=Arabic}/u, thai: /\p{Script=Thai}/u, hindi: /\p{Script=Devanagari}/u };
const gaps = (s) => (s ?? "").split("…").length - 1;

const { SCENES, TALKS, MAILS } = await import(`file://${DIR.replaceAll("\\", "/")}/scenes.ts`);
const mail = MAILS.flatMap((m) => m.steps.flatMap((s) => s.gloss));
const want = { ...Object.fromEntries(SCENES.map((s) => [s.id, s.turns.length * 4])), presentasi: TALKS.flatMap((t) => t.points).length, surel: mail.length };
let bad = 0;
const fail = (msg) => {
  console.log(msg);
  bad++;
};

for (const slug of SLUGS) {
  const src = readFileSync(resolve(DIR, `${slug}.ts`), "utf8").replaceAll("\r\n", "\n");
  const body = src.match(/export default `\n([\s\S]*?)\n`;/)?.[1].split("\n") ?? [];
  const parts = {};
  let now = [];
  for (const l of body) l.startsWith("#") ? (parts[l.slice(1)] = now = []) : now.push(l);
  if (Object.keys(parts).join() !== Object.keys(want).join()) fail(`${slug}: bagiannya ${Object.keys(parts).join()}, seharusnya ${Object.keys(want).join()}`);
  for (const [id, n] of Object.entries(want)) {
    const rows = parts[id] ?? [];
    if (rows.length !== n) fail(`${slug}/${id}: ${rows.length} baris, seharusnya ${n}`);
    const seen = new Set();
    rows.forEach((text, i) => {
      const at = `${slug}/${id} baris ${i + 1}`;
      if (!text.trim()) return fail(`${at}: kosong`);
      if (text !== text.trim()) fail(`${at}: spasi di ujung`);
      if (text === "@") return i === 0 && id === "keluhan" ? undefined : fail(`${at}: "@" hanya untuk keluhan pertama`);
      if (SCRIPT[slug] && !SCRIPT[slug].test(text)) fail(`${at}: bukan aksara ${slug}: ${text}`);
      if (id !== "surel" && seen.has(text)) fail(`${at}: kembar: ${text}`);
      seen.add(text);
      const tiles = text.split("/").map((x) => x.trim());
      if (id === "surel") {
        if (gaps(text) !== gaps(mail[i])) fail(`${at}: isian tidak sama dengan “${mail[i]}”: ${text}`);
      } else if (gaps(text)) fail(`${at}: ada isian: ${text}`);
      if (id !== "surel" && id !== "presentasi" && i % 4 === 1) {
        if (tiles.length < 4 || tiles.length > 7) fail(`${at}: ${tiles.length} keping: ${text}`);
        if (new Set(tiles.map((x) => x.toLowerCase())).size !== tiles.length || tiles.some((x) => !x)) fail(`${at}: keping kembar atau kosong: ${text}`);
      } else if (tiles.length > 1) fail(`${at}: tidak boleh berkeping: ${text}`);
    });
  }
}
if (bad) process.exit(1);
console.log(`Latihan kerja lolos: ${SLUGS.length} bahasa, ${Object.values(want).reduce((a, b) => a + b)} kalimat per bahasa.`);
