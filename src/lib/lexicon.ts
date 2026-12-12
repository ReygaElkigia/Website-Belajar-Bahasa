import type { Glyph, Term } from "@/data/types";

/** Data ringan satu bahasa untuk komponen klien (tanpa kosakata). */
export interface LangInfo {
  slug: string;
  name: string;
  tts: string;
  dir: "ltr" | "rtl";
}

export interface Lexicon {
  vocab: Record<string, Term>;
  phrases: Record<string, Term>;
  /** Aksara per bagian (tanpa sel kosong). */
  alphabet?: { title: string; sections: { title: string; items: Glyph[] }[] };
}

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
const cache = new Map<string, Promise<Lexicon>>();

/**
 * Kosakata dan frasa satu bahasa dari /data/kosakata/<slug>.json (dibuat saat
 * build). Diunduh sekali per bahasa lalu disimpan di memori.
 */
export function loadLexicon(slug: string): Promise<Lexicon> {
  let p = cache.get(slug);
  if (!p) {
    p = fetch(`${BASE}/data/kosakata/${slug}.json`).then((r) => {
      if (!r.ok) throw new Error(`Gagal memuat kosakata (${r.status})`);
      return r.json() as Promise<Lexicon>;
    });
    p.catch(() => cache.delete(slug));
    cache.set(slug, p);
  }
  return p;
}
