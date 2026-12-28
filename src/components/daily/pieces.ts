import { mainForm, norm, speechScore } from "@/lib/lessons";

/** Batas kemiripan ucapan agar dianggap benar. Sedikit lebih ketat daripada latihan Ucapkan di pelajaran (0,6)
 * supaya mengucapkan separuh kalimat saja belum dianggap benar. */
export const PASS_SCORE = 0.7;

/** Sepotong kalimat di layar (satu kata) beserta satuan yang dicocokkan dengan ucapan. */
export interface Piece {
  text: string;
  /** Satu kata, atau huruf-hurufnya untuk bahasa tanpa spasi; kosong untuk tanda baca. */
  units: string[];
}

const NO_SPACE = /^(ja|zh|th)/;
export const noSpaces = (tts: string) => NO_SPACE.test(tts);
/** Apostrof dan tanda hubung di dalam kata tidak memisahkan kata; harakat Arab diabaikan. */
const plain = (s: string) => norm(s.replace(/['’‘‐-]/g, "")).replace(/[\u064B-\u0652\u0670]/g, "");
export const wordKey = (s: string) => plain(s).replace(/\s/g, "");

type Seg = { segment(s: string): Iterable<{ segment: string; isWordLike?: boolean }> };

/** Potongan yang bukan kata utuh, mis. "てい" dari ています; tidak layak jadi pengecoh. */
export const scrap = (w: string, tts: string) => noSpaces(tts) && (Array.from(w).length < 2 || /^[ぁ-ゖ]{1,2}$/.test(w));

/** Potong kalimat menjadi kata; tanda baca ikut kata sebelumnya. */
export function pieces(sentence: string, tts: string): Piece[] {
  const text = mainForm(sentence);
  const out: Piece[] = [];
  if (!noSpaces(tts)) {
    for (const w of text.split(/\s+/)) {
      const k = wordKey(w);
      const last = out[out.length - 1];
      // Tanda baca yang berdiri sendiri ("ça va ?", "—") menempel ke kata sebelumnya.
      if (!k && last) last.text += `\u00a0${w}`;
      else out.push({ text: w, units: k ? [k] : [] });
    }
    return out;
  }
  const Ctor = (Intl as unknown as { Segmenter?: new (l: string, o: { granularity: "word" }) => Seg }).Segmenter;
  const raw = Ctor ? Array.from(new Ctor(tts, { granularity: "word" }).segment(text), (s) => s.segment) : (text.match(/[\s\S]{1,2}/gu) ?? [text]);
  for (const t of raw) {
    const units = Array.from(wordKey(t));
    const last = out[out.length - 1];
    if (!units.length && last) last.text += t;
    // Dua potongan satu huruf digabung supaya kalimat tidak tercerai-berai.
    else if (last && units.length === 1 && last.units.length === 1 && /[\p{L}\p{M}]$/u.test(last.text)) {
      last.text += t;
      last.units.push(...units);
    } else out.push({ text: t, units });
  }
  return out;
}

const alike = (a: string, b: string) => a === b || (a.length > 3 && b.length > 3 && speechScore(a, b) >= 0.75);

/** Nomor potongan yang terdengar di ucapan, memakai urutan sama terpanjang (LCS). */
export function heardPieces(list: Piece[], heard: string, tts: string): Set<number> {
  const said = noSpaces(tts) ? Array.from(wordKey(heard)) : plain(heard).split(" ").filter(Boolean);
  const a = list.flatMap((p, i) => p.units.map((u) => ({ u, i })));
  const m = a.length;
  const n = said.length;
  const d = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--)
    for (let j = n - 1; j >= 0; j--) d[i][j] = alike(a[i].u, said[j]) ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
  const hits = new Map<number, number>();
  for (let i = 0, j = 0; i < m && j < n; ) {
    if (alike(a[i].u, said[j]) && d[i][j] === d[i + 1][j + 1] + 1) {
      hits.set(a[i].i, (hits.get(a[i].i) ?? 0) + 1);
      i++;
      j++;
    } else if (d[i + 1][j] >= d[i][j + 1]) i++;
    else j++;
  }
  return new Set(list.flatMap((p, i) => ((hits.get(i) ?? 0) >= Math.ceil(p.units.length * 0.6) ? [i] : [])));
}

/** Kemungkinan teks yang paling mirip dengan kalimat target. */
export function bestOf(guesses: string[], target: string) {
  let best = { text: guesses[0] ?? "", score: 0 };
  for (const g of guesses) {
    const score = speechScore(g, target);
    if (score > best.score) best = { text: g, score };
  }
  return best;
}
