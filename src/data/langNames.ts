/** Nama bahasa per slug, ringkas untuk komponen klien (tanpa memuat kosakata). */
export const LANG_NAMES: Record<string, string> = {
  jepang: "Jepang",
  korea: "Korea",
  mandarin: "Mandarin",
  arab: "Arab",
  rusia: "Rusia",
  thai: "Thai",
  hindi: "Hindi",
  inggris: "Inggris",
  prancis: "Prancis",
  jerman: "Jerman",
  spanyol: "Spanyol",
  italia: "Italia",
};

export const langName = (slug: string) => LANG_NAMES[slug] ?? slug;
