/** Latar, tokoh, dan ekspresi tiap baris untuk adegan di data/media.ts. */

export type Place = "sekolah" | "kelas" | "reruntuhan" | "atap" | "kafe" | "kantor" | "gunung" | "hutan" | "gua" | "lapangan" | "stasiun" | "jalan" | "dapur" | "rumah" | "toko" | "kantin";
export type Time = "siang" | "sore" | "malam";
/** n biasa, s senang, m kesal, k kaget, d sedih atau cemas, t yakin. */
export type Mood = "n" | "s" | "m" | "k" | "d" | "t";
export type Hair = "pendek" | "cepak" | "panjang" | "bob" | "kuncir" | "gelung" | "kerudung" | "guru";

export interface Look {
  style: Hair;
  hair: string;
  skin: string;
  shirt: string;
  small?: boolean;
  glasses?: boolean;
  beard?: boolean;
}

export interface SceneLook {
  place: Place;
  time: Time;
  cast: [Look, Look];
  moods: Mood[];
}

const HAIR: Record<string, string> = { hitam: "#23253a", cokelat: "#5a3a26", pirang: "#e5b04a", abu: "#b9bdc9", merah: "#a5452c", biru: "#35539c" };
const SKIN = ["#f7d7ba", "#efc39d", "#d9a274", "#a86f4a"];
const SHIRT: Record<string, string> = { biru: "#2f6be8", hijau: "#1f8a56", merah: "#d43d5e", ungu: "#7b4bd1", kuning: "#f2b632", putih: "#f4f4fa", gelap: "#3a3f63", jingga: "#ee7b3a" };

/** `gaya rambut kulit baju`, lalu boleh `kecil`, `kacamata`, `janggut`. */
function look(s: string): Look {
  const [style, hair, skin, shirt, ...more] = s.split(" ");
  return { style: style as Hair, hair: HAIR[hair], skin: SKIN[Number(skin)], shirt: SHIRT[shirt], small: more.includes("kecil"), glasses: more.includes("kacamata"), beard: more.includes("janggut") };
}

/** `latar waktu | tokoh A | tokoh B | ekspresi tiap baris`. */
const RAW: Record<string, string> = {
  "jepang/sekolah": "sekolah siang | pendek hitam 0 gelap | bob cokelat 0 putih | kkkmsn",
  "jepang/pertarungan": "reruntuhan sore | pendek merah 0 gelap | panjang biru 0 merah | dtmttt",
  "korea/kafe": "kafe siang | pendek hitam 0 hijau | panjang cokelat 0 kuning | dssnss",
  "korea/kantor": "kantor sore | cepak abu 1 gelap kacamata | pendek hitam 0 putih | ndntss",
  "mandarin/perguruan": "gunung siang | pendek hitam 0 biru kecil | guru abu 1 putih | tndmts",
  "mandarin/kelas": "kelas siang | kuncir hitam 0 merah kecil | pendek hitam 1 biru kecil | ndsssk",
  "inggris/petualangan": "reruntuhan siang | pendek cokelat 2 jingga | kuncir merah 0 hijau | kknstk",
  "inggris/taman": "rumah siang | kuncir pirang 0 merah kecil | cepak cokelat 0 biru janggut | sndssn",
  "prancis/terlambat": "jalan siang | bob merah 0 kuning | pendek cokelat 1 biru | kmktss",
  "prancis/pahlawan": "atap malam | panjang hitam 2 merah | cepak hitam 3 ungu | ktdtss",
  "jerman/belanja": "toko siang | kuncir pirang 0 merah kecil | cepak cokelat 0 hijau kacamata | nnmnss",
  "jerman/petualangan": "hutan sore | pendek pirang 0 biru | bob merah 0 jingga | sndmtn",
  "spanyol/telenovela": "rumah malam | panjang hitam 1 merah | cepak hitam 1 putih janggut | mdmdkd",
  "spanyol/keluarga": "rumah siang | kuncir cokelat 1 kuning kecil | panjang cokelat 1 ungu | snmsss",
  "italia/dapur": "dapur siang | gelung abu 0 ungu kacamata | pendek cokelat 0 hijau kecil | sssssn",
  "italia/bioskop": "rumah sore | panjang cokelat 0 merah | pendek hitam 1 gelap janggut | mkmsss",
  "rusia/petak-umpet": "hutan siang | kuncir pirang 0 merah kecil | pendek cokelat 0 biru kecil | ssstks",
  "rusia/nenek": "dapur siang | kerudung merah 0 hijau | pendek pirang 0 putih kecil | snmsss",
  "arab/bola": "lapangan siang | pendek hitam 2 merah | cepak hitam 1 merah | tktsss",
  "arab/petualangan": "gua malam | panjang hitam 1 ungu | pendek hitam 2 jingga | kndsss",
  "thai/teman": "kantin siang | panjang hitam 1 putih | pendek hitam 1 putih | snddns",
  "thai/rumah": "rumah malam | bob hitam 1 jingga | pendek hitam 1 biru kecil | ndksnn",
  "hindi/stasiun": "stasiun sore | pendek hitam 2 biru | panjang hitam 2 kuning | kndmsk",
  "hindi/nenek": "dapur sore | pendek hitam 2 kuning kecil | gelung abu 2 merah kacamata | dknssn",
};

export function sceneLook(slug: string, scene: string): SceneLook {
  const raw = RAW[`${slug}/${scene}`];
  if (!raw) throw new Error(`Adegan ${slug}/${scene} belum punya latar di watchCast.ts`);
  const [at, a, b, moods] = raw.split(" | ");
  const [place, time] = at.split(" ") as [Place, Time];
  return { place, time, cast: [look(a), look(b)], moods: [...moods] as Mood[] };
}
