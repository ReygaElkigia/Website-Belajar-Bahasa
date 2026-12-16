/**
 * Trik guru les: pengandaian untuk pemula, rumus papan tulis, langkah
 * menerapkannya, dan bedah kalimat S-P-O-K. Ditampilkan sebagai slide
 * "Trik guru les" sesudah penjelasan di pelajaran Mengenal bahasa dan
 * Pengantar unit.
 *
 * Berkas ini sengaja tanpa impor agar bisa diperiksa langsung dengan Node.
 */

/** Unsur kalimat ala pelajaran bahasa Indonesia di sekolah. */
export type Role = "S" | "P" | "O" | "K" | "Pel";

export const ROLES: Record<Role, { name: string; ask: string }> = {
  S: { name: "Subjek", ask: "siapa atau apa yang dibicarakan" },
  P: { name: "Predikat", ask: "melakukan apa, atau bagaimana" },
  O: { name: "Objek", ask: "apa atau siapa yang dikenai" },
  Pel: { name: "Pelengkap", ask: "melengkapi predikat" },
  K: { name: "Keterangan", ask: "kapan, di mana, dengan apa" },
};

export interface Seg {
  text: string;
  roman?: string;
  role: Role;
  /** Catatan kecil di bawah potongan, mis. "は penanda topik". */
  note?: string;
}

/** Satu kalimat yang dibedah: kalimat bahasa sasaran dan padanan Indonesianya. */
export interface Parsed {
  target: Seg[];
  native: Seg[];
}

/** Data mentah satu trik, ditulis per bahasa di src/data/coach/<bahasa>.ts. */
export interface Coach {
  /** Pengandaian untuk pemula, diucapkan Ikana. Satu sampai dua kalimat pendek, mis. "Bayangkan …". */
  analogy: string;
  /** Rumus papan tulis, potongan dipisah " + ", mis. "S + は + O + を + P". Huruf S/P/O/K/Pel diberi warna. */
  formula?: string;
  /** Langkah menerapkan ala guru les, 2–4 langkah singkat. */
  steps?: string[];
  /**
   * Bedah kalimat, satu kalimat per baris:
   *
   *   teks ~ romanisasi : PERAN : catatan / teks : PERAN  =>  Saya : S / makan : P
   *
   * Romanisasi (~) dan catatan (: ketiga) boleh dihilangkan. PERAN: S, P, O, K, Pel.
   */
  parse?: string;
}

/** Trik satu bahasa: `intro` memakai judul slide Mengenal bahasa, `topics` memakai judul topik tata bahasa A1 sampai C2. */
export interface CoachFile {
  intro: Record<string, Coach>;
  topics: Record<string, Coach>;
}

const ROLE_KEYS = Object.keys(ROLES);

function seg(raw: string): Seg {
  const [head, role, ...rest] = raw.split(" : ").map((s) => s.trim());
  if (!role || !ROLE_KEYS.includes(role)) throw new Error(`peran tidak dikenal "${role ?? ""}" di "${raw}"`);
  const [text, roman] = head.split(" ~ ").map((s) => s.trim());
  if (!text) throw new Error(`potongan kosong di "${raw}"`);
  const note = rest.join(" : ").trim();
  return { text, roman: roman || undefined, role: role as Role, note: note || undefined };
}

/** Mengurai kolom `parse`; melempar galat agar data yang rusak gagal saat build. */
export function parseSentences(src: string): Parsed[] {
  return src
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((line) => {
      const [t, n] = line.split("=>");
      if (!n) throw new Error(`baris bedah kalimat tanpa "=>": ${line}`);
      return { target: t.split(" / ").map(seg), native: n.split(" / ").map(seg) };
    });
}

/**
 * Potongan rumus papan tulis. Pemisahnya " + " atau ", " (pemisah anak kalimat,
 * mis. "If + S + had + V3, S + would have + V3"); `join` adalah tanda yang
 * ditulis sebelum potongan itu.
 */
export function formulaParts(formula: string): { text: string; role?: Role; join?: "+" | "," }[] {
  // "K, + P" dan "K, P" ditulis sama: koma sebagai pemisah anak kalimat.
  return formula.replace(/,\s*\+\s*/g, ", ").split(" + ").flatMap((chunk, i) =>
    chunk.split(", ").map((p, k) => {
      const text = p.trim();
      return { text, role: ROLE_KEYS.includes(text) ? (text as Role) : undefined, join: k ? ("," as const) : i ? ("+" as const) : undefined };
    }),
  );
}
