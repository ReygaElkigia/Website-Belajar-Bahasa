import type { MediaExpression, MediaScene } from "@/data/media";
import { shuffle } from "@/lib/decks";

export interface Sample {
  text: string;
  roman?: string;
  meaning: string;
  note?: string;
}

export interface WatchQ {
  id: string;
  ask: string;
  /** Kalimat yang didengar atau dibaca di soal. */
  line?: Sample;
  /** Petunjuk berbahasa Indonesia di soal. */
  hint?: string;
  /** Pilihannya kalimat bahasa asing, bukan arti. */
  foreign: boolean;
  options: Sample[];
  answer: Sample;
  skill: "dengar" | "baca" | "kosakata";
}

const plain = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, "").trim();
/** Dua arti yang hampir sama ("Janji." dan "Janji, ya.") tidak boleh jadi pilihan di soal yang sama. */
const alike = (a: Sample, b: Sample) => {
  const [x, y] = [plain(a.meaning), plain(b.meaning)];
  const near = Math.abs(x.split(" ").length - y.split(" ").length) < 2;
  return (near && (x.includes(y) || y.includes(x))) || plain(a.text) === plain(b.text);
};

function pick(answer: Sample, pool: Sample[], n: number): Sample[] {
  const out = [answer];
  for (const s of shuffle(pool)) if (out.length < n && !out.some((o) => alike(o, s))) out.push(s);
  return shuffle(out);
}

/** Enam soal dari satu adegan: arti tiga baris, dan balasan untuk tiga baris lain. */
export function sceneQuestions(scene: MediaScene): WatchQ[] {
  const { lines, cast } = scene;
  const replies = shuffle(lines.map((_, i) => i).filter((i) => i > 0)).slice(0, 3);
  const heard = shuffle(lines.map((_, i) => i).filter((i) => !replies.includes(i)));
  const a = heard.map<WatchQ>((i) => ({ id: `arti-${i}`, ask: `Apa arti ucapan ${cast[lines[i].who]}?`, line: lines[i], foreign: false, options: pick(lines[i], lines, 3), answer: lines[i], skill: "dengar" }));
  const b = replies.map<WatchQ>((i) => ({
    id: `balas-${i}`,
    ask: `Apa kata ${cast[lines[i].who]} setelah ini?`,
    line: lines[i - 1],
    foreign: true,
    options: pick(
      lines[i],
      lines.filter((l) => l.who === lines[i].who),
      3,
    ),
    answer: lines[i],
    skill: "baca",
  }));
  return a.flatMap((q, i) => [q, b[i]]);
}

/** Delapan soal ungkapan: separuh dari bunyi ke arti, separuh dari arti ke ungkapan. */
export function phraseQuestions(list: MediaExpression[]): WatchQ[] {
  return shuffle(list).map((e, i) =>
    i % 2
      ? { id: `ungkap-${i}`, ask: "Ungkapan mana yang cocok?", hint: e.meaning, foreign: true, options: pick(e, list, 4), answer: e, skill: "kosakata" }
      : { id: `arti-${i}`, ask: "Apa artinya?", line: e, foreign: false, options: pick(e, list, 4), answer: e, skill: "dengar" },
  );
}

/** Ungkapan dengan dua bentuk ("A / B") dibacakan bentuk pertamanya. */
export const sayOf = (s: Sample) => s.text.split(" / ")[0];
