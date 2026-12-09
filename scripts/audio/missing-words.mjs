// Daftar kosakata yang belum punya rekaman penutur asli, siap direkam lewat
// Lingua Libre. Menulis docs/rekaman/<slug>.md (blok wikitext untuk halaman
// "Commons:Lingua Libre/List/<kode>/Tutur" plus tabel arti dan romanisasi)
// dan docs/rekaman/README.md (ringkasan semua bahasa).
//
// Kata diurutkan per unit (A1 dulu) dan ditulis persis seperti di kosakata
// Tutur (bentuk pertama, tanpa catatan dalam kurung), sehingga rekaman yang
// nanti muncul di Commons langsung cocok saat fetch-commons-catalog.mjs
// dijalankan ulang.
//
// Pemakaian: node scripts/audio/missing-words.mjs
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..", "..");
const OUT = path.join(ROOT, "docs", "rekaman");

/** Kode ISO 639-3 yang dipakai Lingua Libre untuk nama daftar dan berkas. */
const ISO = {
  inggris: "eng", jepang: "jpn", korea: "kor", mandarin: "cmn", arab: "ara", jerman: "deu",
  prancis: "fra", spanyol: "spa", rusia: "rus", italia: "ita", thai: "tha", hindi: "hin",
};

const curriculum = fs.readFileSync(path.join(ROOT, "src", "data", "curriculum.ts"), "utf8");
const units = [...curriculum.matchAll(/\{ id: "([a-z0-9]+)", title: "([^"]+)"[^}]*level: "([A-C][12])"/g)].map(([, id, title, level]) => ({ id, title, level }));
const unitIndex = Object.fromEntries(units.map((u, i) => [u.id, i]));
const unitById = Object.fromEntries(units.map((u) => [u.id, u]));

/** Konsep kosakata dalam urutan kurikulum: id -> { unit, meaning, order }. */
const concepts = {};
let order = 0;
const conceptBlock = curriculum.split("export const concepts")[1].split("export const phraseConcepts")[0] ?? "";
for (const [, unit, body] of conceptBlock.matchAll(/c\("([a-z0-9]+)",\s*"[^"]+",\s*\[([\s\S]*?)\]\),/g)) {
  for (const [, id, meaning] of body.matchAll(/\["([^"]+)",\s*"([^"]+)"\]/g)) {
    if (!concepts[id]) concepts[id] = { unit, meaning, order: order++ };
  }
}

function vocab(slug) {
  const src = fs.readFileSync(path.join(ROOT, "src", "data", "languages", `${slug}.ts`), "utf8");
  const name = /name: "([^"]+)"/.exec(src)[1];
  const block = src.split("vocab: `")[1].split("`")[0];
  const rows = [];
  for (const raw of block.trim().split(/\r?\n/)) {
    const parts = raw.split("|").map((s) => s.trim());
    if (parts.length < 2 || !parts[0] || parts[0].startsWith("#")) continue;
    const first = parts[1].split(" / ")[0].replace(/\s*\(.*?\)\s*/g, " ").trim();
    rows.push({ id: parts[0], word: first, roman: (parts[2] ?? "").split(" / ")[0] });
  }
  return { name, rows };
}

const credits = JSON.parse(fs.readFileSync(path.join(ROOT, "src", "data", "audio-credits.json"), "utf8"));
const esc = (s) => String(s).replace(/\|/g, "\\|");
fs.mkdirSync(OUT, { recursive: true });

const summary = [];
for (const slug of Object.keys(ISO)) {
  const { name, rows } = vocab(slug);
  const have = credits[slug] ?? {};
  const seen = new Set();
  const missing = rows
    .filter((r) => !have[r.id] && concepts[r.id] && r.word)
    // Potongan kata ("اتصل بـ", "-ing") ditolak fetch-commons-catalog.mjs, jadi tidak perlu direkam.
    .filter((r) => !/ـ/.test(r.word) && !/(^-|-$)/.test(r.word))
    // Satu kata cukup direkam sekali walau dipakai beberapa konsep.
    .filter((r) => !seen.has(r.word) && seen.add(r.word))
    .sort((a, b) => unitIndex[concepts[a.id].unit] - unitIndex[concepts[b.id].unit] || concepts[a.id].order - concepts[b.id].order);
  summary.push({ slug, name, total: rows.length, have: Object.keys(have).length, missing: missing.length });
  const file = path.join(OUT, `${slug}.md`);
  if (!missing.length) {
    if (fs.existsSync(file)) fs.rmSync(file);
    continue;
  }

  const listTitle = `Commons:Lingua Libre/List/${ISO[slug]}/Tutur`;
  const wikitext = ["{{Lingua Libre list", "| method = ", "| items = word", "| dictionary = no", "| multilingual = no", "}}"];
  for (let i = 0; i < missing.length; i += 100) {
    wikitext.push(`== ${i + 1}-${Math.min(i + 100, missing.length)} ==`);
    for (const r of missing.slice(i, i + 100)) wikitext.push(`# ${r.word}`);
  }

  const md = [
    `# Kata bahasa ${name} yang belum punya rekaman`,
    "",
    `${missing.length} kata, diurutkan dari unit A1. Dibuat oleh \`scripts/audio/missing-words.mjs\` dari kosakata Tutur dan \`src/data/audio-credits.json\`; jangan disunting manual.`,
    "",
    `Cara merekam ada di [README](README.md). Salin blok di bawah ke halaman Commons \`${listTitle}\`.`,
    "",
    "```wikitext",
    ...wikitext,
    "```",
    "",
    "| No | Unit | Arti | Kata | Romanisasi |",
    "|---:|---|---|---|---|",
    ...missing.map((r, i) => {
      const u = unitById[concepts[r.id].unit];
      return `| ${i + 1} | ${u.level} ${esc(u.title)} | ${esc(concepts[r.id].meaning)} | ${esc(r.word)} | ${esc(r.roman)} |`;
    }),
    "",
  ];
  fs.writeFileSync(file, md.join("\n"));
}

summary.sort((a, b) => b.missing - a.missing);
const readme = [
  "# Daftar kata untuk direkam",
  "",
  "Tombol dengar Tutur memutar rekaman penutur asli dari Wikimedia Commons (terutama Lingua Libre) dan Tatoeba. Kata yang belum punya rekaman dibacakan suara perangkat. Rekaman bebas yang sudah ada di Commons dan Tatoeba sudah dicocokkan semua, jadi cara menambah rekaman adalah merekam kata yang masih kurang.",
  "",
  "Berkas di folder ini dibuat ulang dengan `node scripts/audio/missing-words.mjs`. Kolom *Belum* menghitung kata unik: kata yang sama untuk beberapa arti cukup direkam sekali, dan potongan kata (misalnya اتصل بـ) tidak dimasukkan.",
  "",
  "| Bahasa | Kata | Sudah direkam | Belum | Daftar |",
  "|---|---:|---:|---:|---|",
  ...summary.map((s) => `| ${s.name} | ${s.total} | ${s.have} | ${s.missing} | ${s.missing ? `[${s.slug}.md](${s.slug}.md)` : "lengkap"} |`),
  "",
  "## Cara merekam lewat Lingua Libre",
  "",
  "1. Perekam sebaiknya penutur asli bahasa tersebut. Rekaman diunggah ke Wikimedia Commons atas nama perekam, jadi perlu akun Wikimedia.",
  "2. Buat halaman daftar di Commons dengan nama yang tertulis di berkas bahasa (misalnya `Commons:Lingua Libre/List/ara/Tutur`), lalu tempel blok `wikitext` dari berkas itu. Formatnya mengikuti daftar Lingua Libre lain: templat `{{Lingua Libre list}}`, satu kata per baris berawalan `#`, dikelompokkan per 100 kata.",
  "3. Buka [lingualibre.org](https://lingualibre.org), pilih **Record**, masuk dengan akun Wikimedia, pilih bahasa dan profil penutur, lalu muat daftar tadi dan rekam kata demi kata.",
  "4. Pilih lisensi bebas. Tutur hanya memakai rekaman CC0, CC BY, atau CC BY-SA (bawaan Lingua Libre: CC BY-SA 4.0).",
  "5. Rekam kata persis seperti tertulis. Untuk bahasa Arab, harakat yang ada di daftar ikut dibaca; rekaman berharakat hanya dipakai bila vokalnya sesuai romanisasi Tutur.",
  "",
  "## Setelah rekaman muncul di Commons",
  "",
  "Hapus cache kategori bahasa itu supaya didata ulang, lalu jalankan skrip rekaman seperti biasa (lihat bagian audio di README utama):",
  "",
  "```bash",
  "rm .tmp/commons-arab.json",
  "node scripts/audio/fetch-commons-catalog.mjs .tmp/audio-raw.json arab",
  "node scripts/audio/build-audio-index.mjs .tmp/audio-raw.json",
  "node scripts/audio/missing-words.mjs",
  "```",
  "",
];
fs.writeFileSync(path.join(OUT, "README.md"), readme.join("\n"));
for (const s of summary) console.log(`${s.name.padEnd(10)} ${String(s.have).padStart(3)} / ${s.total}  belum ${s.missing}`);
