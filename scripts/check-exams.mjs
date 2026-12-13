// Periksa data ujian: id unik, kunci jawaban valid, opsi tidak kembar,
// batas kata model jawaban, dan jumlah soal minimal per ujian.
//
// Pemakaian (data dikompilasi dulu ke .tmp):
//   npx tsc src/data/exams/index.ts --outDir .tmp/exams --rootDir src --module commonjs --target es2022 --skipLibCheck --esModuleInterop --ignoreConfig
//   node scripts/check-exams.mjs [id-awalan ...]
import { createRequire } from "node:module";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const require = createRequire(import.meta.url);
// EXAMS_DIR: folder hasil kompilasi lain (mis. .tmp/exams-ielts) bila beberapa pemeriksaan berjalan bersamaan.
const DIR = process.env.EXAMS_DIR ? path.resolve(ROOT, process.env.EXAMS_DIR) : path.join(ROOT, ".tmp", "exams");
const { exams, questionCount } = require(path.join(DIR, "data", "exams", "index.js"));

const only = process.argv.slice(2);
const errors = [];
const warn = [];
const ids = new Set();
// Kata dihitung per spasi; Thai dipenggal dengan Intl.Segmenter (sama seperti
// countWords di situs); Jepang dan Mandarin dilewati karena dihitung per karakter.
const thai = (s) => /[฀-๿]/.test(s);
const words = (s) =>
  thai(s)
    ? [...new Intl.Segmenter("th", { granularity: "word" }).segment(s)].filter((x) => x.isWordLike).length
    : s.trim().split(/\s+/).filter(Boolean).length;
const spaced = (s) => thai(s) || !/[぀-ヿ一-鿿]/.test(s);

for (const e of exams) {
  if (ids.has(e.id)) errors.push(`${e.id}: id ujian kembar`);
  ids.add(e.id);
  if (only.length && !only.some((p) => e.id.startsWith(p))) continue;
  const n = questionCount(e);
  if (n < 15) errors.push(`${e.id}: hanya ${n} soal`);
  for (const f of ["name", "fullName", "org", "level", "about"]) if (!e[f]) errors.push(`${e.id}: ${f} kosong`);
  if (!e.format?.length || !e.scoring?.length || !e.tips?.length || !e.sources?.length) errors.push(`${e.id}: format/scoring/tips/sources kosong`);
  const parts = new Set();
  // Bank soal diperiksa seperti satu bagian tambahan; setiap soalnya wajib punya jenis tugas.
  const bank = e.bank?.length ? [{ id: "bank", questions: e.bank }] : [];
  for (const q of e.bank ?? []) if (!q.task) errors.push(`${e.id}/bank: soal tanpa task (${q.prompt.slice(0, 40)})`);
  for (const p of [...e.parts, ...bank]) {
    if (parts.has(p.id)) errors.push(`${e.id}/${p.id}: id bagian kembar`);
    parts.add(p.id);
    p.questions.forEach((q, i) => {
      const at = `${e.id}/${p.id}#${i + 1}`;
      if (!q.prompt?.trim()) errors.push(`${at}: prompt kosong`);
      const opts = (o) => {
        if (new Set(o.map((x) => x.trim())).size !== o.length) errors.push(`${at}: opsi kembar (${o.join(" | ")})`);
        if (o.some((x) => !x.trim())) errors.push(`${at}: opsi kosong`);
      };
      if (q.type === "mc") {
        opts(q.options);
        if (!(q.answer >= 0 && q.answer < q.options.length)) errors.push(`${at}: kunci di luar opsi`);
      } else if (q.type === "multi") {
        opts(q.options);
        if (!q.answers.length || q.answers.some((a) => a < 0 || a >= q.options.length)) errors.push(`${at}: kunci multi salah`);
      } else if (q.type === "gap") {
        const marks = (q.text.match(/\[(\d+)\]/g) ?? []).length;
        if (marks !== q.gaps.length) errors.push(`${at}: ${marks} penanda rumpang, ${q.gaps.length} pilihan`);
        q.gaps.forEach((g) => {
          opts(g.options);
          if (!(g.answer >= 0 && g.answer < g.options.length)) errors.push(`${at}: kunci rumpang salah`);
        });
      } else if (q.type === "order") {
        if (q.items.length < 2) errors.push(`${at}: urutan kurang dari 2 butir`);
        if (new Set(q.items).size !== q.items.length) errors.push(`${at}: butir urutan kembar`);
      } else if (q.type === "type") {
        if (!q.answer?.trim()) errors.push(`${at}: jawaban isian kosong`);
      } else if (q.type === "write") {
        if (!q.checklist?.length) errors.push(`${at}: checklist kosong`);
        if (q.minWords && q.maxWords && q.minWords > q.maxWords) errors.push(`${at}: minWords > maxWords`);
        if (q.model && spaced(q.model) && q.unit !== "karakter") {
          const w = words(q.model);
          if ((q.minWords && w < q.minWords) || (q.maxWords && w > q.maxWords)) warn.push(`${at}: model ${w} kata, batas ${q.minWords ?? "-"}–${q.maxWords ?? "-"}`);
        }
      } else if (q.type === "speak") {
        if (!q.checklist?.length) errors.push(`${at}: checklist kosong`);
      } else errors.push(`${at}: jenis soal tidak dikenal (${q.type})`);
    });
  }
}

for (const w of warn) console.log("peringatan:", w);
if (errors.length) {
  for (const e of errors) console.log("GALAT:", e);
  process.exit(1);
}
const shown = exams.filter((e) => !only.length || only.some((p) => e.id.startsWith(p)));
console.log(`Ujian lolos: ${shown.length} ujian, ${shown.reduce((n, e) => n + questionCount(e), 0)} soal.`);
