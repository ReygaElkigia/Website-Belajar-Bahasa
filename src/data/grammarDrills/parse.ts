/**
 * Format soal latihan tata bahasa, satu soal per baris:
 *
 *   kalimat dengan ___ | jawaban | salah 1 / salah 2 | arti | alasan | romanisasi
 *
 * - Isian: kalimat berisi tepat satu `___`; pilihan mengisi celah itu.
 * - Pilih kalimat benar: kolom pertama berisi `?`; jawaban dan pilihan salah
 *   berupa kalimat utuh.
 * - Romanisasi pilihan ditulis dalam kurung kurawal: `は {wa}`.
 * - Cek pemahaman: kolom pertama diawali `! `; kalimatnya bahasa Indonesia
 *   (tidak dibacakan suara bahasa sasaran), kolom arti menjadi contoh atau
 *   petunjuk. Untuk pemula yang belum bisa membaca hurufnya.
 * - Kolom romanisasi terakhir (kalimat lengkap yang benar) boleh dikosongkan.
 *
 * Berkas ini sengaja tanpa impor agar bisa diperiksa langsung dengan Node.
 */

export interface DrillOpt {
  text: string;
  roman?: string;
}

export interface Drill {
  kind: "gap" | "pick";
  /** Kalimat dengan `___` (isian) atau kosong (pilih kalimat benar). */
  prompt: string;
  answer: DrillOpt;
  wrong: DrillOpt[];
  /** Arti kalimat dalam bahasa Indonesia. */
  meaning: string;
  /** Penjelasan singkat mengapa jawabannya benar. */
  why: string;
  /** Romanisasi kalimat lengkap yang benar, untuk aksara non-Latin. */
  roman?: string;
  /** Cek pemahaman berbahasa Indonesia (prompt diawali "! "). */
  native?: boolean;
}

/** File latihan satu bahasa. */
export interface DrillFile {
  /** Topik tambahan A1–A2, masing-masing terkait satu unit jalur. */
  topics: { unit: string; title: string; body: string; examples: string }[];
  /** Soal per judul topik. Judul harus sama persis dengan judul catatan tata bahasa. */
  drills: Record<string, string>;
}

export const GAP = "___";

function opt(raw: string): DrillOpt {
  const m = raw.match(/^(.*?)\s*\{([^}]*)\}\s*$/);
  return m ? { text: m[1].trim(), roman: m[2].trim() || undefined } : { text: raw.trim() };
}

/** Mengurai satu baris; melempar galat berisi alasan bila formatnya salah. */
export function parseDrill(line: string): Drill {
  const parts = line.split("|").map((s) => s.trim());
  if (parts.length < 5 || parts.length > 6) throw new Error(`harus 5–6 kolom, ada ${parts.length}`);
  const [rawPrompt, answer, wrong, meaning, why, roman] = parts;
  const native = rawPrompt.startsWith("! ");
  const prompt = native ? rawPrompt.slice(2).trim() : rawPrompt;
  const kind = prompt === "?" ? "pick" : "gap";
  if (kind === "gap" && prompt.split(GAP).length !== 2) throw new Error("kalimat isian harus berisi tepat satu ___");
  const wrongs = wrong.split(" / ").map(opt).filter((o) => o.text);
  if (wrongs.length < 1 || wrongs.length > 3) throw new Error(`pilihan salah harus 1–3, ada ${wrongs.length}`);
  const a = opt(answer);
  if (!a.text) throw new Error("jawaban kosong");
  if (wrongs.some((w) => w.text === a.text)) throw new Error("pilihan salah sama dengan jawaban");
  if (new Set(wrongs.map((w) => w.text)).size !== wrongs.length) throw new Error("pilihan salah ganda");
  if (!meaning) throw new Error("arti kosong");
  if (!why) throw new Error("alasan kosong");
  return { kind, prompt: kind === "pick" ? "" : prompt, answer: a, wrong: wrongs, meaning, why, roman: roman || undefined, ...(native ? { native: true } : {}) };
}

export function parseDrills(src: string): Drill[] {
  return src
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"))
    .map(parseDrill);
}

/** Kalimat lengkap yang benar dari satu soal. */
export function fullSentence(d: Drill) {
  return d.kind === "pick" ? d.answer.text : d.prompt.replace(GAP, d.answer.text);
}
