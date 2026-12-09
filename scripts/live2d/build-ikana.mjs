// Siapkan model Live2D Ikana untuk situs dari paket VTube Studio aslinya
// ("CuteMaidFishGirl" oleh animouto studio).
//
// Pemakaian: node scripts/live2d/build-ikana.mjs <folder-model>
// <folder-model> berisi CuteMaidFishGirl.moc3, CuteMaidFishGirl.4096/, dst.
// (di paket aslinya: StreamingAssets/Live2DModels/CuteMaidFishGirl).
//
// Yang dilakukan:
// - tekstur 4096x8192 diperkecil ke 1024x2048 dan disimpan sebagai WebP: Ikana
//   tampil paling besar beberapa ratus piksel, jadi 1024 px masih tajam, memori
//   grafisnya ~30 MB (bukan 450 MB), dan unduhannya ~1 MB (PNG aslinya ~46 MB);
// - hanya berkas yang dipakai situs yang disalin (moc3, fisika, gerakan diam);
//   ekspresi disusun langsung dari parameter di src/lib/maoStage.ts;
// - nama berkas diganti menjadi Ikana.*.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..", "..");
const SRC = process.argv[2];
if (!SRC) throw new Error("Pemakaian: node scripts/live2d/build-ikana.mjs <folder-model>");
const NAME = "CuteMaidFishGirl";
const OUT = path.join(ROOT, "public", "live2d", "ikana");
const SIZE = 1024;

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, `Ikana.${SIZE}`), { recursive: true });
fs.mkdirSync(path.join(OUT, "motions"), { recursive: true });

const src = JSON.parse(fs.readFileSync(path.join(SRC, `${NAME}.model3.json`), "utf8"));
const textures = [];
for (const [i, tex] of src.FileReferences.Textures.entries()) {
  const name = `Ikana.${SIZE}/texture_0${i}.webp`;
  await sharp(path.join(SRC, tex))
    // Tekstur aslinya 4096x8192 (bukan persegi): lebar diperkecil, rasio tetap.
    .resize({ width: SIZE, kernel: "lanczos3" })
    .webp({ quality: 88, alphaQuality: 100, effort: 6 })
    .toFile(path.join(OUT, name));
  textures.push(name);
  console.log(`${tex} -> ${name} (${(fs.statSync(path.join(OUT, name)).size / 1e6).toFixed(2)} MB)`);
}

fs.copyFileSync(path.join(SRC, `${NAME}.moc3`), path.join(OUT, "Ikana.moc3"));
// Fisika dan gerakan disalin tanpa spasi berlebih (isinya sama).
const min = (from, to) => fs.writeFileSync(path.join(OUT, to), JSON.stringify(JSON.parse(fs.readFileSync(path.join(SRC, from), "utf8"))));
min(src.FileReferences.Physics, "Ikana.physics3.json");
min("Animation/idle_default.motion3.json", "motions/idle.motion3.json");

const model = {
  Version: 3,
  FileReferences: {
    Moc: "Ikana.moc3",
    Textures: textures,
    Physics: "Ikana.physics3.json",
    Motions: { Idle: [{ File: "motions/idle.motion3.json" }] },
  },
  Groups: [
    { Target: "Parameter", Name: "EyeBlink", Ids: ["ParamEyeROpen", "ParamEyeLOpen"] },
    { Target: "Parameter", Name: "LipSync", Ids: ["ParamMouthOpenY"] },
  ],
};
fs.writeFileSync(path.join(OUT, "Ikana.model3.json"), JSON.stringify(model, null, "\t"));

let total = 0;
for (const f of fs.readdirSync(OUT, { recursive: true })) {
  const p = path.join(OUT, f);
  if (fs.statSync(p).isFile()) total += fs.statSync(p).size;
}
console.log(`selesai: ${(total / 1e6).toFixed(1)} MB di public/live2d/ikana`);
