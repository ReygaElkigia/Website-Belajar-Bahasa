import type { Deck, GameCard } from "@/lib/decks";
import { MODES, deckStars, type GameMode, type ModeBest, type useCardScores } from "@/lib/cardGame";

type Scores = ReturnType<typeof useCardScores>;

/** Mode yang bisa dimainkan dengan dek ini. */
export function modesFor(deck: Deck) {
  const unique = new Set(deck.cards.map((c) => c.back)).size;
  return MODES.filter((m) => {
    if (m.id === "pasangkan") return unique >= 3;
    if (m.id === "dengar") return unique >= 4 && deck.cards.some((c) => c.say);
    if (m.id === "kilat" || m.id === "bertahan") return unique >= 4;
    return true;
  });
}

export const DUE_DECK = "pintar-jatuh-tempo";
export const WRONG_DECK = "pintar-sering-salah";
export const QUICK_DECK = "pintar-kilat";
const QUICK_MAX = 40;

/**
 * Mode yang paling berguna untuk dek ini: hafalkan dulu lewat Klasik, lalu mode
 * yang bintangnya paling sedikit. null = semua mode sudah bintang tiga.
 */
export function bestMode(deck: Deck, best: Partial<Record<GameMode, ModeBest>>): GameMode | null {
  // Hanya Klasik yang memperbarui jadwal ulang.
  if (deck.id === DUE_DECK) return "klasik";
  const order: GameMode[] = ["klasik", "dengar", "pasangkan", "kilat", "bertahan"];
  const can = new Set(modesFor(deck).map((m) => m.id));
  const list = order.filter((m) => can.has(m)).map((id) => ({ id, stars: best[id]?.stars ?? 0 }));
  // Jawaban benar di Klasik dinilai sendiri, jadi tidak menghapus kata dari daftar "Sering salah".
  if (deck.id === WRONG_DECK) return can.has("dengar") ? "dengar" : can.has("bertahan") ? "bertahan" : "klasik";
  if (!best.klasik) return "klasik";
  const low = Math.min(...list.map((m) => m.stars));
  return low >= 3 ? null : list.find((m) => m.stars === low)!.id;
}

export interface TodayPick {
  deck: Deck;
  mode: GameMode;
  reason: string;
}

/** Latihan yang paling dibutuhkan hari ini: jatuh tempo, lalu sering salah, lalu dek unit berikutnya. */
export function pickToday(smart: Deck[], units: Deck[], scores: Scores, lang: string, placed?: string): TodayPick | null {
  const due = smart.find((d) => d.id === DUE_DECK);
  if (due) return { deck: due, mode: "klasik", reason: `${due.cards.length} kata sudah waktunya diulang supaya tidak lupa.` };
  const wrong = smart.find((d) => d.id === WRONG_DECK);
  if (wrong) return { deck: wrong, mode: bestMode(wrong, scores[lang]?.[wrong.id] ?? {}) ?? "klasik", reason: `${wrong.cards.length} kata ini masih sering kamu jawab salah.` };
  if (!units.length) return null;
  const from = Math.max(0, units.findIndex((d) => d.id === `unit-${placed}`));
  const open = (d: Deck) => deckStars(scores, lang, d.id).best < 3;
  const deck = units.slice(from).find(open) ?? units.find(open);
  if (!deck) return { deck: units[from], mode: bestMode(units[from], scores[lang]?.[units[from].id] ?? {}) ?? "klasik", reason: "Semua dek sudah dapat tiga bintang. Jaga hafalanmu." };
  const st = deckStars(scores, lang, deck.id).best;
  const played = !!scores[lang]?.[deck.id];
  return {
    deck,
    mode: bestMode(deck, scores[lang]?.[deck.id] ?? {}) ?? "klasik",
    reason: played ? `Kamu baru dapat ${st} dari 3 bintang di dek ini.` : deck === units[0] ? "Dek pertama di jalur belajarmu." : "Dek berikutnya yang belum kamu mainkan.",
  };
}

/** Campuran untuk Latihan kilat: kata jatuh tempo dan yang sering salah dulu, sisanya dari dek hari ini. */
export function quickDeck(smart: Deck[], today: TodayPick | null, units: Deck[]): Deck | null {
  const seen = new Set<string>();
  const cards: GameCard[] = [];
  const need = smart.filter((d) => d.id === DUE_DECK || d.id === WRONG_DECK);
  for (const d of [...need, ...(today ? [today.deck] : []), ...units.slice(0, 1)])
    for (const c of d.cards) if (cards.length < QUICK_MAX && !seen.has(c.id)) (seen.add(c.id), cards.push(c));
  const deck: Deck = { id: QUICK_DECK, kind: "kosakata", title: "Campuran hari ini", tag: `${cards.length} kata`, premium: false, srs: false, cards };
  return modesFor(deck).some((m) => m.id === "kilat") ? deck : null;
}
