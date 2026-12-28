"use client";

import { useEffect, useRef, useState } from "react";
import { asker, shuffle, type Word } from "@/lib/miniGame";
import { burst, buzz } from "@/components/lesson/lessonFx";
import { sfx } from "@/lib/sfx";
import { speak } from "@/lib/speech";
import { tuu } from "@/lib/companion";
import { Hud, usePaused, type GameProps } from "./GameStage";
import { floatText } from "./gameFx";

const PAIRS = 6;
const short = (w: Word) => w.word.length <= 18;

interface Card {
  key: string;
  w: Word;
  side: "word" | "meaning";
}

/**
 * Kartu Memori: semua kartu tertutup. Buka dua sekaligus untuk menemukan
 * pasangan kata dan artinya; makin sedikit langkah, makin tinggi skornya.
 */
export function MemoryGame({ lang, pool, focus, onFinish }: GameProps) {
  const [cards] = useState<Card[]>(() => {
    const ws = asker(pool.filter(short), focus.filter(short))(PAIRS);
    return shuffle(ws.flatMap((w) => [{ key: `${w.id}:w`, w, side: "word" as const }, { key: `${w.id}:m`, w, side: "meaning" as const }]));
  });
  const grid = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number[]>([]);
  const [done, setDone] = useState<Set<string>>(new Set());
  const [moves, setMoves] = useState(0);
  const [wrong, setWrong] = useState(false);
  // Waktu bermain, tidak termasuk saat dijeda.
  const paused = usePaused();
  const spent = useRef(0);
  const since = useRef(0);
  useEffect(() => {
    if (paused) return;
    since.current = Date.now();
    return () => {
      spent.current += Date.now() - since.current;
      since.current = 0;
    };
  }, [paused]);
  /** Berapa kali tiap kata salah dipasangkan. Meleset sekali-dua kali itu wajar: letaknya belum diketahui. */
  const slips = useRef(new Map<Word, number>());

  const flip = (k: number) => {
    const c = cards[k];
    if (open.length >= 2 || open.includes(k) || done.has(c.w.id)) return;
    sfx.flip();
    if (c.side === "word") speak(c.w.word, lang.tts);
    const now = [...open, k];
    setOpen(now);
    if (now.length < 2) return;
    setMoves((m) => m + 1);
    const [a, b] = now.map((x) => cards[x]);
    if (a.w.id === b.w.id) {
      setTimeout(() => {
        sfx.right();
        buzz(true);
        now.forEach((x) => burst(grid.current?.children[x], "#ffd23f", 8));
        floatText(grid.current?.children[k], "Cocok!");
        tuu({ type: "answer", correct: true, source: "card" });
        setDone((d) => new Set(d).add(a.w.id));
        setOpen([]);
      }, 380);
    } else {
      for (const x of [a.w, b.w]) slips.current.set(x, (slips.current.get(x) ?? 0) + 1);
      setWrong(true);
      setTimeout(() => {
        setWrong(false);
        setOpen([]);
      }, 950);
    }
  };

  useEffect(() => {
    if (!cards.length || done.size < cards.length / 2) return;
    const secs = Math.round((spent.current + (since.current ? Date.now() - since.current : 0)) / 1000);
    const pairs = cards.length / 2;
    // Sempurna = langkah sama dengan jumlah pasangan; tiap langkah lebih mengurangi skor.
    const score = Math.max(20, 100 - (moves - pairs) * 6) + Math.max(0, 60 - secs);
    const t = setTimeout(
      () =>
        onFinish({
          game: "memori",
          score,
          correct: pairs,
          total: pairs,
          missed: [...slips.current].filter(([, n]) => n >= 4).map(([w]) => w),
          // Terbuka di langkah yang sama bisa kebetulan: tidak dihitung sebagai hafal.
          right: [],
          detail: `${moves} langkah, ${secs} detik`,
        }),
      600,
    );
    return () => clearTimeout(t);
  }, [done, cards, moves, onFinish]);

  return (
    <div className="mg-play">
      <Hud score={moves} unit="langkah">
        <span className="mg-round">
          {done.size}/{cards.length / 2} pasangan
        </span>
      </Hud>
      <div className="mm-grid" ref={grid}>
        {cards.map((c, k) => {
          const shown = open.includes(k) || done.has(c.w.id);
          return (
            <button
              key={c.key}
              type="button"
              className="mm-card"
              data-open={shown || undefined}
              data-done={done.has(c.w.id) || undefined}
              data-wrong={(wrong && open.includes(k)) || undefined}
              data-side={c.side}
              style={{ animationDelay: `${k * 45}ms` }}
              onClick={() => flip(k)}
              aria-label={shown ? (c.side === "word" ? c.w.word : c.w.meaning) : `Kartu ${k + 1}, tertutup`}
            >
              <span className="mm-inner">
                <span className="mm-back" aria-hidden />
                <span className="mm-face">
                  {c.side === "word" ? (
                    <>
                      <span lang={lang.tts} dir={lang.dir} className="mm-word">
                        {c.w.word}
                      </span>
                      {c.w.roman && <small>{c.w.roman}</small>}
                    </>
                  ) : (
                    <span className="mm-meaning">{c.w.meaning}</span>
                  )}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
