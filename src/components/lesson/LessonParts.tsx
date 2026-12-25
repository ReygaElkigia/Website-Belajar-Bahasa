"use client";

import { useEffect, useRef } from "react";
import { Flame, Target, Volume2 } from "lucide-react";
import { sfx } from "@/lib/sfx";
import { speak } from "@/lib/speech";
import { burst, calm } from "./lessonFx";

/** Centang atau silang yang digambar, untuk pilihan jawaban dan lembar umpan balik. */
export function ResultMark({ ok, className = "" }: { ok: boolean; className?: string }) {
  return (
    <span className={`result-mark ${className}`} data-ok={ok || undefined} aria-hidden>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round">
        {ok ? (
          <path d="M5.5 12.8 L10.2 17.2 L18.5 7.6" pathLength={1} />
        ) : (
          <>
            <path d="M7 7 L17 17" pathLength={1} />
            <path d="M17 7 L7 17" pathLength={1} />
          </>
        )}
      </svg>
    </span>
  );
}

/** Tanda di pojok pilihan jawaban setelah diperiksa. */
export function OptionMark({ state }: { state?: "right" | "wrong" }) {
  return state ? <ResultMark ok={state === "right"} className="ex-option-mark" /> : null;
}

/** Seruan besar tiap lima jawaban benar beruntun. Hiasan: jumlahnya juga tertulis di bilah progres. */
export function ComboBanner({ n }: { n: number }) {
  return (
    <div className="combo-banner" aria-hidden>
      <span>
        <Flame size={30} fill="currentColor" /> {n} beruntun!
      </span>
    </div>
  );
}

const STAR_START = 700;
const STAR_STEP = 330;

/** Bintang hasil mendarat satu per satu, masing-masing dengan bunyi dan percikan. */
export function DoneStars({ stars }: { stars: number }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (calm()) return;
    const timers = Array.from({ length: stars }, (_, i) =>
      window.setTimeout(
        () => {
          sfx.star(i);
          burst(box.current?.children[i], "#ffb547", 12);
        },
        STAR_START + i * STAR_STEP + 260,
      ),
    );
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [stars]);
  return (
    <div className="lesson-stars" ref={box} role="img" aria-label={`${stars} dari 3 bintang`}>
      {[0, 1, 2].map((i) => (
        <span key={i}>
          ★{i < stars && <i style={{ animationDelay: `${STAR_START + i * STAR_STEP}ms` }}>★</i>}
        </span>
      ))}
    </div>
  );
}

/** Target harian yang terisi oleh XP pelajaran ini. */
export function GoalMeter({ before, after, goal }: { before: number; after: number; goal: number }) {
  const at = (v: number) => `${Math.min(100, Math.round((v / Math.max(1, goal)) * 100))}%`;
  const done = after >= goal;
  return (
    <div className="lesson-goal" data-done={done || undefined}>
      <span>
        <Target size={16} aria-hidden /> {done ? "Target harian tercapai" : "Target harian"}
      </span>
      <strong>
        {after} / {goal} XP
      </strong>
      <div className="lesson-goal-bar" aria-hidden>
        <i style={{ "--from": at(before), width: at(after) } as React.CSSProperties} />
      </div>
    </div>
  );
}

export interface Missed {
  id: string;
  word: string;
  roman?: string;
  meaning: string;
  /** Kosong untuk teks yang tidak dibacakan. */
  say?: string;
}

/** Kata yang salah di pelajaran ini; ketuk untuk mendengar lagi. */
export function MissedList({ items, tts, dir }: { items: Missed[]; tts: string; dir: "ltr" | "rtl" }) {
  if (!items.length) return null;
  return (
    <section className="lesson-missed" aria-labelledby="missed-title">
      <h2 id="missed-title">Perlu diulang</h2>
      <ul>
        {items.map((m) => (
          <li key={m.id}>
            <button type="button" onClick={() => m.say && speak(m.say.split(" / ")[0], tts)} disabled={!m.say}>
              {m.say && <Volume2 size={18} aria-hidden />}
              <span>
                <span className="lesson-missed-word">
                  <span lang={tts} dir={dir}>
                    {m.word}
                  </span>
                  {m.roman && <span className="ex-roman">{m.roman}</span>}
                </span>
                <span className="lesson-missed-meaning">{m.meaning}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
