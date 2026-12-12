/**
 * Dek kartu untuk Arena Kartu: dibangun di peramban dari kosakata satu bahasa
 * (loadLexicon), daftar unit dan frasa, aksara, dan (khusus Jepang) kanji JLPT.
 */
import { concepts, phraseConcepts, unitsFor } from "@/data/curriculum";
import type { Lexicon } from "./lexicon";
import { isPremiumLevel } from "./account";

export type DeckKind = "huruf" | "kosakata" | "frasa" | "kanji";

export interface GameCard {
  id: string;
  /** Sisi bahasa sasaran. */
  front: string;
  roman?: string;
  note?: string;
  /** Sisi bahasa Indonesia (arti, atau bunyi untuk huruf). */
  back: string;
  /** Teks untuk suara; kosong = tidak dibacakan. */
  say?: string;
}

export interface Deck {
  id: string;
  kind: DeckKind;
  title: string;
  /** Keterangan singkat, mis. level. */
  tag: string;
  level?: string;
  premium: boolean;
  cards: GameCard[];
  /** Kartu kosakata ikut jadwal ulang (kotak Leitner) di Progres. */
  srs: boolean;
}

export interface DeckGroup {
  kind: DeckKind;
  title: string;
  blurb: string;
  decks: Deck[];
}

const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;
const MIN_DECK = 6;

/** Kanji per level: [kanji, arti, goresan]. Dimuat terpisah karena besar. */
export type KanjiLevels = Record<"N5" | "N4" | "N3" | "N2" | "N1", [string, string, number][]>;
export const loadKanji = () => import("@/data/kanji/levels.json").then((m) => m.default as unknown as KanjiLevels);

const KANJI_CHUNK = 40;
const KANJI_FREE = new Set(["N5", "N4"]);

export function buildDecks(slug: string, lex: Lexicon, kanji?: KanjiLevels | null): DeckGroup[] {
  const groups: DeckGroup[] = [];

  // Huruf: tiap bagian aksara yang cukup besar, ditambah satu dek berisi semuanya.
  const sections = lex.alphabet?.sections ?? [];
  if (sections.length) {
    const toCards = (items: { char: string; roman: string; note?: string; say?: string }[], prefix: string) =>
      items.map((g, i) => ({
        id: `${prefix}${i}:${g.char}`,
        front: g.char,
        back: g.roman,
        note: g.note,
        say: g.say ?? g.char,
      }));
    const decks: Deck[] = sections
      .filter((s) => s.items.length >= MIN_DECK)
      .map((s, i) => ({ id: `huruf-${i}`, kind: "huruf", title: s.title, tag: `${s.items.length} huruf`, premium: false, srs: false, cards: dedupe(toCards(s.items, `h${i}-`)) }));
    const all = dedupe(sections.flatMap((s, i) => toCards(s.items, `h${i}-`)));
    if (all.length >= MIN_DECK && decks.length !== 1)
      decks.push({ id: "huruf-semua", kind: "huruf", title: `Semua: ${lex.alphabet!.title}`, tag: `${all.length} huruf`, premium: false, srs: false, cards: all });
    if (decks.length) groups.push({ kind: "huruf", title: lex.alphabet!.title, blurb: "Kenali bentuk dan bunyi tiap huruf.", decks });
  }

  // Kosakata: satu dek per unit.
  const vocabDecks: Deck[] = unitsFor(slug)
    .map((u) => {
      const cards = concepts
        .filter((c) => c.unit === u.id && lex.vocab[c.id])
        .map((c) => {
          const t = lex.vocab[c.id];
          return { id: c.id, front: t.word, roman: t.roman, note: t.note, back: c.word, say: t.word };
        });
      return { id: `unit-${u.id}`, kind: "kosakata" as const, title: u.title, tag: u.level, level: u.level, premium: isPremiumLevel(u.level), srs: true, cards };
    })
    .filter((d) => d.cards.length >= 4);
  if (vocabDecks.length) groups.push({ kind: "kosakata", title: "Kosakata per unit", blurb: "Satu dek untuk setiap unit jalur belajar.", decks: vocabDecks });

  // Frasa: satu dek per level (dek per unit terlalu kecil).
  const unitLevel = Object.fromEntries(unitsFor(slug).map((u) => [u.id, u.level]));
  const phraseDecks: Deck[] = LEVELS.map((lv) => {
    const cards = phraseConcepts
      .filter((p) => unitLevel[p.unit] === lv && lex.phrases[p.id])
      .map((p) => {
        const t = lex.phrases[p.id];
        return { id: p.id, front: t.word, roman: t.roman, note: t.note, back: p.text, say: t.word };
      });
    return { id: `frasa-${lv}`, kind: "frasa" as const, title: `Frasa ${lv}`, tag: `${cards.length} frasa`, level: lv, premium: isPremiumLevel(lv), srs: false, cards };
  }).filter((d) => d.cards.length >= 4);
  if (phraseDecks.length) groups.push({ kind: "frasa", title: "Frasa sehari-hari", blurb: "Kalimat utuh yang langsung bisa dipakai.", decks: phraseDecks });

  // Kanji JLPT (bahasa Jepang).
  if (slug === "jepang" && kanji) {
    const decks: Deck[] = [];
    (["N5", "N4", "N3", "N2", "N1"] as const).forEach((lv) => {
      const rows = kanji[lv] ?? [];
      const parts = Math.ceil(rows.length / KANJI_CHUNK);
      for (let p = 0; p < parts; p++) {
        const slice = rows.slice(p * KANJI_CHUNK, (p + 1) * KANJI_CHUNK);
        decks.push({
          id: `kanji-${lv}-${p + 1}`,
          kind: "kanji",
          title: `Kanji ${lv} · ${p + 1}`,
          tag: `${slice.length} kanji`,
          level: lv,
          premium: !KANJI_FREE.has(lv),
          srs: false,
          cards: slice.map(([k, meaning, strokes]) => ({ id: `kanji:${k}`, front: k, back: meaning, note: `${strokes} goresan` })),
        });
      }
    });
    groups.push({ kind: "kanji", title: "Kanji JLPT", blurb: "Kanji N5 sampai N1, 40 kanji per dek. N5 dan N4 gratis.", decks });
  }

  return groups;
}

/** Kartu dengan sisi depan atau arti yang sama membuat pilihan ganda membingungkan. */
function dedupe(cards: GameCard[]) {
  const seen = new Set<string>();
  return cards.filter((c) => {
    const k = `${c.front}|${c.back}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

export function shuffle<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
