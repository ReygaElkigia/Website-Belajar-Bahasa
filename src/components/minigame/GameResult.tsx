"use client";

import { useEffect, useRef, useState } from "react";
import { Dumbbell, LayoutGrid, RotateCcw, Star, Volume2, Zap } from "lucide-react";
import { TuuSprite } from "@/components/companion/TuuSprite";
import { calm } from "@/components/lesson/lessonFx";
import { DAILY_XP, STAR_AT, starsOf } from "@/lib/miniGame";
import { sfx } from "@/lib/sfx";
import { speak } from "@/lib/speech";
import { GAMES, type GameLang } from "./games";
import type { MiniResult } from "./GameStage";

/** Hasil satu permainan: bintang mendarat satu per satu, skor berhitung, lalu kata yang perlu diulang. */
export function GameResult({
  lang,
  r,
  record,
  xp,
  daily,
  best,
  onAgain,
  onRetry,
  onExit,
}: {
  lang: GameLang;
  r: MiniResult;
  record: boolean;
  xp: number;
  /** Tantangan harian baru saja tercapai. */
  daily: boolean;
  best: number;
  onAgain: () => void;
  onRetry: () => void;
  onExit: () => void;
}) {
  const stars = starsOf(r.game, r.score);
  const next = STAR_AT[r.game][stars];
  const [shown, setShown] = useState(0);
  const [landed, setLanded] = useState(0);
  const title = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    title.current?.focus({ preventScroll: true });
    if (calm()) {
      setShown(r.score);
      setLanded(stars);
      return;
    }
    const from = performance.now();
    // Pewaktu, bukan rAF: tetap selesai walau tab sedang di latar.
    const count = window.setInterval(() => {
      const k = Math.min(1, (performance.now() - from) / 900);
      setShown(Math.round(r.score * (1 - (1 - k) ** 3)));
      if (k === 1) window.clearInterval(count);
    }, 33);
    const ts = Array.from({ length: stars }, (_, i) =>
      window.setTimeout(() => {
        setLanded(i + 1);
        sfx.star(i);
      }, 500 + i * 380),
    );
    ts.push(
      window.setTimeout(
        () => {
          if (record || daily || stars === 3) {
            sfx.levelUp();
            window.dispatchEvent(new CustomEvent("tutur:confetti", { detail: { power: stars === 3 ? 1.5 : 1 } }));
          } else if (stars) sfx.done();
          else sfx.soft();
        },
        600 + stars * 380,
      ),
    );
    return () => {
      window.clearInterval(count);
      ts.forEach((t) => window.clearTimeout(t));
    };
    // Sekali saja per permainan.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="gr">
      <div className="gr-card">
        <TuuSprite mood={stars === 3 ? "love" : stars ? "proud" : "cheer"} size={104} />
        <h2 ref={title} tabIndex={-1}>
          {stars === 3 ? "Luar biasa!" : stars === 2 ? "Hebat!" : stars === 1 ? "Bagus!" : "Ayo coba lagi!"}
        </h2>
        <span className="gr-stars" role="img" aria-label={`${stars} dari 3 bintang`}>
          {[0, 1, 2].map((k) => (
            <Star key={k} size={k === 1 ? 58 : 46} fill="currentColor" data-on={k < landed || undefined} aria-hidden />
          ))}
        </span>
        <p className="gr-score" aria-label={`${r.score} poin`}>
          {shown} <small>poin</small>
        </p>
        <p className="gr-detail">
          {GAMES[r.game].title}: {r.detail}
        </p>
        <div className="gr-tags">
          <span className="gr-tag" data-tone={record ? "record" : undefined}>
            {record ? "Rekor baru!" : `Rekor ${best}`}
          </span>
          {xp > 0 && (
            <span className="gr-tag" data-tone="xp">
              <Zap size={14} aria-hidden /> +{xp} XP
            </span>
          )}
          {daily && (
            <span className="gr-tag" data-tone="record">
              Tantangan hari ini tercapai, bonus {DAILY_XP} XP
            </span>
          )}
        </div>
        {next && <p className="small gr-next">Kurang {next - r.score} poin lagi untuk bintang berikutnya.</p>}
        <div className="gr-actions">
          <button type="button" className="btn btn-primary btn-lg" onClick={onAgain}>
            <RotateCcw size={20} aria-hidden /> Main lagi
          </button>
          <button type="button" className="btn" onClick={onExit}>
            <LayoutGrid size={18} aria-hidden /> Game lain
          </button>
        </div>
      </div>
      {r.missed.length > 0 && (
        <div className="gr-card gr-missed">
          <h3>Kata yang perlu diulang</h3>
          <ul>
            {r.missed.slice(0, 8).map((w) => (
              <li key={w.id}>
                <button type="button" onClick={() => speak(w.word, lang.tts)} aria-label={`Dengarkan ${w.word}`}>
                  <Volume2 size={18} aria-hidden />
                </button>
                <span>
                  <strong lang={lang.tts} dir={lang.dir}>
                    {w.word}
                  </strong>
                  {w.roman && <small>{w.roman}</small>}
                </span>
                <span>{w.meaning}</span>
              </li>
            ))}
          </ul>
          <button type="button" className="btn" onClick={onRetry}>
            <Dumbbell size={18} aria-hidden /> Main lagi dengan kata ini
          </button>
        </div>
      )}
    </div>
  );
}
