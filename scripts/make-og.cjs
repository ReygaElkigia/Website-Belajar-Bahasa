/**
 * Membuat gambar pratinjau tautan (Open Graph, 1200x630) ke public/og/.
 * Jalankan manual bila judul atau poster berubah: node scripts/make-og.cjs
 * Butuh Playwright dengan Chromium terpasang (tidak dipakai saat build).
 */
const { chromium } = require("playwright");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, "public", "og");
const LANGS = [
  ["inggris", "Inggris", "English"],
  ["jepang", "Jepang", "日本語"],
  ["korea", "Korea", "한국어"],
  ["mandarin", "Mandarin", "中文"],
  ["arab", "Arab", "العربية"],
  ["jerman", "Jerman", "Deutsch"],
  ["prancis", "Prancis", "Français"],
  ["spanyol", "Spanyol", "Español"],
  ["rusia", "Rusia", "Русский"],
  ["italia", "Italia", "Italiano"],
  ["thai", "Thai", "ภาษาไทย"],
  ["hindi", "Hindi", "हिन्दी"],
];

const font = (f) => "data:font/woff2;base64," + fs.readFileSync(path.join(ROOT, "node_modules", f)).toString("base64");
const NUNITO = font("@fontsource-variable/nunito/files/nunito-latin-wght-normal.woff2");
const MPLUS = font("@fontsource/m-plus-rounded-1c/files/m-plus-rounded-1c-latin-800-normal.woff2");

function html({ poster, kicker, title, native, sub }) {
  const bg = "data:image/webp;base64," + fs.readFileSync(path.join(ROOT, "public", "video", poster)).toString("base64");
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  @font-face { font-family: Nunito; src: url(${NUNITO}); font-weight: 200 1000; }
  @font-face { font-family: MPlus; src: url(${MPLUS}); font-weight: 800; }
  * { box-sizing: border-box; margin: 0; }
  body { width: 1200px; height: 630px; overflow: hidden; font-family: Nunito, "Noto Sans CJK JP", "Noto Sans Thai", "Noto Sans Devanagari", "Noto Sans Arabic", sans-serif; color: #1b1f3b; }
  .bg { position: absolute; inset: 0; background: url(${bg}) center/cover; }
  .shade { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(14,17,36,.55) 0%, rgba(14,17,36,.15) 60%, rgba(14,17,36,0) 100%); }
  .card { position: absolute; left: 64px; top: 70px; width: 700px; padding: 44px 52px 46px; background: #fff; border: 4px solid #1b1f3b; border-radius: 36px; box-shadow: 12px 12px 0 #1b1f3b; }
  .brand { font: 800 30px/1 MPlus, Nunito, sans-serif; display: flex; align-items: center; gap: 10px; }
  .dot { width: 16px; height: 16px; border-radius: 50%; background: #ffb547; border: 3px solid #1b1f3b; }
  .kicker { margin-top: 30px; font-weight: 800; font-size: 26px; color: #4e5578; }
  h1 { margin-top: 6px; font: 800 64px/1.08 MPlus, Nunito, sans-serif; letter-spacing: -0.5px; }
  .native { margin-top: 14px; font-size: 54px; font-weight: 700; color: #2f6be8; }
  .sub { margin-top: 22px; font-size: 26px; font-weight: 700; color: #4e5578; }
  </style></head><body><div class="bg"></div><div class="shade"></div>
  <div class="card"><div class="brand">Tutur <span class="dot"></span></div>
  <p class="kicker">${kicker}</p><h1>${title}</h1>${native ? `<p class="native">${native}</p>` : ""}<p class="sub">${sub}</p></div></body></html>`;
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  const jobs = [
    ["tutur", { poster: "default.webp", kicker: "Belajar bahasa dari bahasa Indonesia", title: "12 bahasa dunia, A1 sampai C2", native: "", sub: "Jalur belajar, bacaan, menulis, dan latihan ujian resmi. Gratis, tanpa daftar." }],
    ...LANGS.map(([slug, name, native]) => [slug, { poster: `${slug}.webp`, kicker: "Belajar dari bahasa Indonesia", title: `Bahasa ${name}`, native, sub: "32 unit A1–C2 · bacaan · menulis · latihan ujian" }]),
  ];
  for (const [id, data] of jobs) {
    await p.setContent(html(data), { waitUntil: "load" });
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(OUT, `${id}.jpg`), type: "jpeg", quality: 82 });
    console.log("og", id);
  }
  await b.close();
})();
