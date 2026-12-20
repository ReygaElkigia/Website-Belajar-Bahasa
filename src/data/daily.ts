import type { Language } from "@/data/types";
import { unitsFor } from "@/data/curriculum";
import { unitPhrasesAll } from "@/data/speaking";

/** Satu kalimat tugas harian: ucapan siap pakai dari unit jalur, urut dari salam dan perkenalan. */
export interface DailyPhrase {
  id: string;
  word: string;
  roman?: string;
  baca?: string;
  meaning: string;
  /** Judul unit (tema) asal kalimat. */
  theme: string;
}

/** Semua kalimat tugas harian satu bahasa, urut sesuai unit jalur (makin lama makin sulit). */
export function dailyPhrases(lang: Language): DailyPhrase[] {
  return unitsFor(lang.slug).flatMap((u) =>
    unitPhrasesAll(lang, u.id).map((p) => ({
      id: p.id,
      word: p.term.word,
      ...(p.term.roman ? { roman: p.term.roman } : {}),
      ...(p.term.baca ? { baca: p.term.baca } : {}),
      meaning: p.meaning,
      theme: u.title,
    })),
  );
}

/** Ringkasan untuk kartu di beranda: tema dan jumlah kalimatnya, berurutan. */
export function dailyThemes(lang: Language): [string, number][] {
  const out: [string, number][] = [];
  for (const p of dailyPhrases(lang)) {
    const last = out[out.length - 1];
    if (last && last[0] === p.theme) last[1]++;
    else out.push([p.theme, 1]);
  }
  return out;
}
