/**
 * Memeriksa halaman Tonton: tiap adegan di media.ts punya latar, dua tokoh, dan
 * satu ekspresi per baris di watchCast.ts, dan arti yang cukup berbeda supaya
 * kuisnya selalu punya tiga pilihan (empat untuk ungkapan). Cukup Node biasa.
 *
 *   node scripts/check-tonton.mjs
 */
import { resolve } from "node:path";

const DIR = resolve(import.meta.dirname, "../src/data").replaceAll("\\", "/");
const { mediaFor } = await import(`file://${DIR}/media.ts`);
const { sceneLook } = await import(`file://${DIR}/watchCast.ts`);
const SLUGS = ["inggris", "prancis", "jerman", "spanyol", "italia", "jepang", "korea", "mandarin", "rusia", "arab", "thai", "hindi"];
const plain = (s) => s.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, "").trim();
let bad = 0;
const fail = (msg) => {
  console.log(msg);
  bad++;
};
/** Sama dengan aturan di components/tonton/questions.ts. */
const alike = (a, b) => {
  const [x, y] = [plain(a.meaning), plain(b.meaning)];
  const near = Math.abs(x.split(" ").length - y.split(" ").length) < 2;
  return (near && (x.includes(y) || y.includes(x))) || plain(a.text) === plain(b.text);
};
/** Pilihan paling sedikit yang bisa dibuat untuk `s` dari `pool`. */
const room = (s, pool) => {
  const rest = pool.filter((x) => !alike(s, x));
  // Yang mirip satu sama lain hanya boleh muncul satu.
  return 1 + rest.filter((x, i) => !rest.slice(0, i).some((y) => alike(x, y))).length;
};

let scenes = 0;
for (const slug of SLUGS) {
  const m = mediaFor(slug);
  if (!m) {
    fail(`${slug}: tidak ada data tontonan`);
    continue;
  }
  const ids = [...m.scenes.map((s) => s.id), "ungkapan", ...m.clips.map((c) => `klip-${c.id}`)];
  if (new Set(ids).size !== ids.length) fail(`${slug}: ada id ruang yang sama`);
  for (const s of m.scenes) {
    scenes++;
    const at = `${slug}/${s.id}`;
    try {
      const look = sceneLook(slug, s.id);
      if (look.moods.length !== s.lines.length || look.moods.some((x) => !"nsmkdt".includes(x))) fail(`${at}: ekspresi tidak pas dengan ${s.lines.length} baris`);
      for (const c of look.cast) for (const k of ["style", "hair", "skin", "shirt"]) if (!c[k]) fail(`${at}: tokoh tanpa ${k}`);
    } catch (e) {
      fail(e.message);
    }
    for (const l of s.lines) {
      if (room(l, s.lines) < 3) fail(`${at}: pilihan arti kurang untuk "${l.text}"`);
      if (room(l, s.lines.filter((x) => x.who === l.who)) < 3) fail(`${at}: pilihan balasan kurang untuk "${l.text}"`);
    }
  }
  for (const e of m.expressions) if (room(e, m.expressions) < 4) fail(`${slug}: pilihan ungkapan kurang untuk "${e.text}"`);
}
if (bad) process.exit(1);
console.log(`Tontonan lolos: ${SLUGS.length} bahasa, ${scenes} adegan.`);
