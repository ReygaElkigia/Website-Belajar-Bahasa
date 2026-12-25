"use client";

import { useEffect, useState } from "react";
import { Check, Heart, Volume2 } from "lucide-react";
import type { LangInfo } from "@/lib/lexicon";
import type { GameCard } from "@/lib/decks";
import type { GameMode } from "@/lib/cardGame";
import { calm } from "@/components/lesson/lessonFx";

/** Lama satu peragaan; sama dengan --demo di latihan-hidup.css. */
const STEP = 2800;

/** Memutar tiap peragaan sekali bergiliran saat terlihat, lalu diam. Yang disorot selalu berputar. */
export function useDemoLap(n: number, seen: boolean) {
  const [at, setAt] = useState(-1);
  const [hover, setHover] = useState(-1);
  useEffect(() => {
    if (!seen || calm()) return;
    let i = 0;
    setAt(0);
    const t = window.setInterval(() => {
      i++;
      if (i < n) setAt(i);
      else {
        setAt(-1);
        window.clearInterval(t);
      }
    }, STEP);
    return () => window.clearInterval(t);
  }, [n, seen]);
  return [hover >= 0 ? hover : at, setHover] as const;
}

/** Tiga kartu dengan tulisan terpendek, supaya muat di peragaan kecil. */
export const demoCards = (cards: GameCard[]) => [...cards].sort((a, b) => a.front.length + a.back.length - b.front.length - b.back.length).slice(0, 3);

/** Peragaan kecil cara main satu mode, memakai kata dari dek yang akan dimainkan. */
export function ModeDemo({ mode, cards, lang, on }: { mode: GameMode; cards: GameCard[]; lang: LangInfo; on: boolean }) {
  const [a, b = a] = cards;
  if (!a) return null;
  const word = (c: GameCard) => (
    <span lang={lang.tts} dir={lang.dir}>
      {c.front}
    </span>
  );
  return (
    <span className="mdemo" data-mode={mode} data-on={on || undefined} aria-hidden>
      {mode === "klasik" && (
        <>
          <span className="md-card">
            <b>{word(a)}</b>
            <b>{a.back}</b>
          </span>
          <Check className="md-ok" size={16} strokeWidth={3.5} />
        </>
      )}
      {mode === "kilat" && (
        <>
          <span className="md-time" />
          <span className="md-opt md-hit">{a.back}</span>
          <span className="md-opt">{b.back}</span>
          <span className="md-plus">+100</span>
        </>
      )}
      {mode === "pasangkan" && (
        <span className="md-grid">
          <span className="md-tile md-pair">{word(a)}</span>
          <span className="md-tile" />
          <span className="md-tile" />
          <span className="md-tile md-pair">{a.back}</span>
        </span>
      )}
      {mode === "dengar" && (
        <>
          <span className="md-ear">
            <Volume2 size={18} />
          </span>
          <span className="md-opt">{b.back}</span>
          <span className="md-opt md-hit">{a.back}</span>
        </>
      )}
      {mode === "bertahan" && (
        <>
          <span className="md-hearts">
            <Heart size={15} />
            <Heart size={15} />
            <Heart size={15} />
          </span>
          <span className="md-run">
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
        </>
      )}
    </span>
  );
}
