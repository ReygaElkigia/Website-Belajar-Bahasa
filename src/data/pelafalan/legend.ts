/** Kunci membaca panduan "cara baca" per bahasa. Terpisah dari data agar ringan di klien. */

export interface BacaLegend {
  accent: string;
  rules: [string, string][];
}

const COMMON: [string, string][] = [
  ["HURUF BESAR", "suku kata yang diberi tekanan"],
  ["e / é", "e seperti “emas” / e seperti “enak”"],
  ["ii, uu, aa", "vokal dibaca panjang"],
  ["sy", "seperti “syarat”"],
];

/** Kunci membaca panduan per bahasa. */
export const LEGEND: Record<string, BacaLegend> = {
  inggris: {
    accent: "Ucapan Amerika (en-US).",
    rules: [
      ...COMMON,
      ["th", "lidah di antara gigi, tanpa suara: think"],
      ["dh", "lidah di antara gigi, bersuara: this"],
      ["zy", "sy yang bergetar: measure"],
      ["v", "bibir bawah menyentuh gigi atas"],
    ],
  },
  prancis: {
    accent: "Ucapan Prancis baku (fr-FR). Tanpa huruf besar: tekanan bahasa Prancis rata.",
    rules: [
      ["e / é", "e seperti “emas” / e seperti “enak”"],
      ["ang, ong, éng", "vokal sengau: udara lewat hidung, ng tidak dibaca penuh"],
      ["ü", "bibir seperti u, lidah seperti i"],
      ["ö", "bibir seperti o, lidah seperti é"],
      ["zy", "sy yang bergetar: bonjour"],
      ["r", "r dari tenggorokan, mirip berkumur pelan"],
    ],
  },
  jerman: {
    accent: "Ucapan Jerman baku (de-DE).",
    rules: [
      ...COMMON,
      ["kh", "seperti “khusus”; setelah i/e lebih lembut, mirip desis"],
      ["ü", "bibir seperti u, lidah seperti i"],
      ["ö", "bibir seperti o, lidah seperti é"],
      ["ts", "z Jerman: Zeit"],
    ],
  },
  spanyol: {
    accent: "Ucapan Spanyol (es-ES). Di Amerika Latin, bunyi th dibaca s.",
    rules: [
      ...COMMON.filter(([k]) => k !== "sy"),
      ["th", "lidah di antara gigi: c dan z Spanyol"],
      ["kh", "seperti “khusus”: j Spanyol"],
      ["rr", "r bergetar panjang"],
    ],
  },
  italia: {
    accent: "Ucapan Italia baku (it-IT).",
    rules: [
      ...COMMON,
      ["tt, pp, kk …", "konsonan ganda ditahan sejenak"],
      ["ts / dz", "z Italia: pizza, zero"],
      ["ly, ny", "gli dan gn: famiglia, gnocchi"],
    ],
  },
};
