"use client";

import { Star, Volume2 } from "lucide-react";
import type { LangInfo } from "@/lib/lexicon";
import type { GameCard } from "@/lib/decks";
import type { GameMode } from "@/lib/cardGame";
import { speak } from "@/lib/speech";
import { Baca } from "@/components/Term";
import type { MascotMood } from "@/components/mascot/Mascot";

export interface GameResult {
  mode: GameMode;
  correct: number;
  total: number;
  score: number;
  stars: number;
  maxCombo: number;
  missed: GameCard[];
  /** Baris ringkas untuk layar hasil, mis. "8 langkah, 41 detik". */
  detail: string;
}

export interface GameProps {
  lang: LangInfo;
  cards: GameCard[];
  /** Semua kartu bahasa ini, untuk pengecoh pilihan ganda. */
  pool: GameCard[];
  /** true: tampilkan bahasa Indonesia, jawab dalam bahasa sasaran. */
  reverse: boolean;
  srs: boolean;
  /** Catat kata yang salah ke daftar "Sering salah" (hanya kosakata dan frasa). */
  track: boolean;
  /** Sisi Indonesia berisi "arti" (kata) atau "bunyi" (huruf). */
  backLabel: "arti" | "bunyi";
  onFinish: (r: GameResult) => void;
  onMood: (mood: MascotMood) => void;
}

export function Stars({ n, size = 16, label = true }: { n: number; size?: number; label?: boolean }) {
  return (
    <span className="cg-stars" role={label ? "img" : undefined} aria-label={label ? `${n} dari 3 bintang` : undefined} aria-hidden={!label}>
      {[1, 2, 3].map((i) => (
        <Star key={i} size={size} className={i <= n ? "on" : "off"} aria-hidden />
      ))}
    </span>
  );
}

/** Sisi bahasa sasaran: tulisan, romanisasi, dan catatan. */
export function TargetText({ card, lang, big = false }: { card: GameCard; lang: LangInfo; big?: boolean }) {
  return (
    <span className={`cg-target${big ? " is-big" : ""}`}>
      <span className="cg-word" lang={lang.tts} dir={lang.dir}>
        {card.front}
      </span>
      {card.roman && <span className="cg-roman">{card.roman}</span>}
      {card.baca && <Baca text={card.baca} className="cg-baca" />}
    </span>
  );
}

export function SayButton({ card, lang, label = "Dengarkan" }: { card: GameCard; lang: LangInfo; label?: string }) {
  if (!card.say) return null;
  return (
    <button
      type="button"
      className="cg-say"
      aria-label={`${label}: ${card.front}`}
      onClick={(e) => {
        e.stopPropagation();
        speak(card.say!, lang.tts);
      }}
    >
      <Volume2 size={20} aria-hidden />
    </button>
  );
}

/** Pilih `n` pengecoh dengan teks jawaban berbeda dari kartu benar dan satu sama lain. */
export function distractors(card: GameCard, from: GameCard[], fallback: GameCard[], n: number, side: "front" | "back") {
  const used = new Set([card[side]]);
  const out: GameCard[] = [];
  const take = (list: GameCard[]) => {
    for (const c of list) {
      if (out.length >= n) return;
      if (used.has(c[side])) continue;
      used.add(c[side]);
      out.push(c);
    }
  };
  take(shuffleCopy(from));
  take(shuffleCopy(fallback));
  return out;
}

function shuffleCopy<T>(list: T[]) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
