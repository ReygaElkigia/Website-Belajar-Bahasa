// Membuat latar bergaya pixel art untuk setiap dunia bahasa.
//
// Pemandangan SVG (src/components/anime/Scene.tsx) digambar sekali, diperkecil
// ke resolusi rendah, lalu warnanya diringkas ke palet terbatas. Situs
// menampilkannya dengan image-rendering: pixelated sehingga piksel tetap tajam.
// Hasil: public/scenes/<id>.png, beberapa KB per dunia, tanpa SVG di HTML.
//
// Pemakaian (dari akar repo):
//   npx tsc src/components/anime/Scene.tsx src/data/themes.ts --outDir .tmp/pixel --rootDir src \
//     --module commonjs --target es2022 --jsx react-jsx --skipLibCheck --esModuleInterop --ignoreConfig
//   node scripts/pixel/build-scenes.mjs
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..", "..");
const sharp = require("sharp");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { Scene } = require(path.join(ROOT, ".tmp", "pixel", "components", "anime", "Scene.js"));
const { themes } = require(path.join(ROOT, ".tmp", "pixel", "data", "themes.js"));

/** Resolusi pixel art (rasio 12:5 sama dengan pemandangan aslinya). */
const PW = Number(process.env.PIXEL_W ?? 192);
const PH = Math.round((PW * 5) / 12);
/** Jumlah warna palet: sedikit warna memberi kesan retro. */
const COLORS = Number(process.env.PIXEL_COLORS ?? 16);

const out = path.join(ROOT, "public", "scenes");
fs.mkdirSync(out, { recursive: true });

let total = 0;
for (const theme of Object.values(themes)) {
  const svg = renderToStaticMarkup(React.createElement(Scene, { theme, id: `px${theme.id}`, depth: false, compact: false })).replace(
    "<svg ",
    '<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="600" ',
  );
  const file = path.join(out, `${theme.id}.png`);
  await sharp(Buffer.from(svg))
    .resize(PW, PH, { kernel: "mitchell" })
    .png({ palette: true, colors: COLORS, dither: 0, compressionLevel: 9, effort: 10 })
    .toFile(file);
  const kb = fs.statSync(file).size / 1024;
  total += kb;
  console.log(`${theme.id.padEnd(9)} ${PW}x${PH}  ${kb.toFixed(1)} KB`);
}
console.log(`total ${total.toFixed(1)} KB untuk ${Object.keys(themes).length} dunia`);
