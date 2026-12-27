"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, RotateCcw, ThumbsDown, ThumbsUp, Volume2 } from "lucide-react";
import type { ToneSet } from "@/data/workHelp";
import type { WriteLang } from "@/components/menulis/text";
import { ScoreRing } from "@/components/exam/ScoreRing";
import { Fill } from "@/components/progress/Fill";
import { burst, buzz, calm } from "@/components/lesson/lessonFx";
import { tuu } from "@/lib/companion";
import { shuffle } from "@/lib/decks";
import { sfx } from "@/lib/sfx";
import { speak, stopSpeaking } from "@/lib/speech";

interface Card {
  ask: string;
  why: string;
  text: string;
  meaning?: string;
  fit: boolean;
}

/** Satu kalimat, satu keputusan: cocok untuk kantor atau tidak. Tiap situasi muncul dua kali. */
export function ToneQuiz({ sets, lang, onDone, next }: { sets: ToneSet[]; lang: WriteLang; onDone: (score: number) => number; next?: React.ReactNode }) {
  const [round, setRound] = useState(0);
  const cards = useMemo<Card[]>(
    () => shuffle(sets.flatMap((s) => [s.lines[0], shuffle(s.lines.slice(1))[0]].map((l, i) => ({ ask: s.ask, why: s.why, ...l, fit: i === 0 })))),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [sets, round],
  );
  const [k, setK] = useState(0);
  const [pick, setPick] = useState<boolean | null>(null);
  const [right, setRight] = useState(0);
  const [xp, setXp] = useState(0);
  const card = useRef<HTMLDivElement>(null);
  const go = useRef<HTMLButtonElement>(null);
  const c = cards[k];
  const score = Math.round((right / cards.length) * 100);

  useEffect(() => () => stopSpeaking(), []);
  useEffect(() => {
    if (pick === null) return;
    go.current?.focus({ preventScroll: true });
    go.current?.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" });
  }, [pick]);

  const answer = (fit: boolean) => {
    if (!c || pick !== null) return;
    const ok = fit === c.fit;
    setPick(fit);
    if (ok) setRight(right + 1);
    buzz(ok);
    tuu({ type: "answer", correct: ok, source: "exam" });
    if (ok) {
      sfx.right();
      burst(card.current);
    } else sfx.wrong();
  };
  const advance = () => {
    stopSpeaking();
    setPick(null);
    setK(k + 1);
    if (k + 1 < cards.length) return sfx.tap();
    setXp(onDone(score));
    sfx.done();
    if (score >= 70) window.dispatchEvent(new CustomEvent("tutur:confetti", { detail: { power: score === 100 ? 1.4 : 0.9 } }));
  };

  // Panah kiri dan kanan di papan ketik.
  useEffect(() => {
    if (!c || pick !== null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "ArrowLeft") answer(false);
      else if (e.key === "ArrowRight") answer(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!c)
    return (
      <section className="mn-result" role="status">
        <ScoreRing value={score} label="Nilai kuis" />
        <div>
          <strong>
            {right} dari {cards.length} tebakanmu tepat.
          </strong>{" "}
          {xp > 0 && <span className="xp-chip">+{xp} XP</span>}
          <p className="small">{score === 100 ? "Kamu sudah peka dengan nada bicara di kantor." : "Kalimat yang cocok biasanya diawali terima kasih atau maaf, dan meminta dengan bertanya."}</p>
        </div>
        <div className="btn-row">
          {next}
          <button
            type="button"
            className="btn"
            onClick={() => {
              setK(0);
              setRight(0);
              setRound(round + 1);
            }}
          >
            <RotateCcw size={16} aria-hidden /> Main lagi
          </button>
        </div>
      </section>
    );

  const ok = pick === c.fit;
  return (
    <div className="mn-stage kr-tone">
      <div className="mn-count">
        <Fill value={k + (pick === null ? 0 : 1)} max={cards.length} />
        <span className="small">
          {k + 1}/{cards.length} · {right} tepat
        </span>
      </div>
      <div className="kr-card" key={`${round}-${k}`} ref={card} data-state={pick === null ? undefined : ok ? "right" : "wrong"}>
        <p className="small">{c.ask}</p>
        <p className="kr-say" lang={lang.tts} dir={lang.dir}>
          {c.text}
        </p>
        <button type="button" className="speak" onClick={() => speak(c.text, lang.tts)} aria-label="Dengarkan kalimatnya">
          <Volume2 size={20} strokeWidth={1.75} />
        </button>
      </div>
      {pick === null ? (
        <div className="kr-judge">
          <button type="button" className="cg-option" onClick={() => answer(false)}>
            <ThumbsDown size={22} aria-hidden /> Kurang cocok
          </button>
          <button type="button" className="cg-option" onClick={() => answer(true)}>
            <ThumbsUp size={22} aria-hidden /> Cocok
          </button>
        </div>
      ) : (
        <div className="sq-proof" role="status">
          <p>
            <strong>
              {ok ? "Tepat." : "Belum tepat."} Kalimat ini {c.fit ? "cocok" : "kurang cocok"} untuk kantor.
            </strong>
          </p>
          {c.meaning && <p>“{c.meaning}”</p>}
          <p className="small">{c.why}</p>
          <div className="btn-row">
            <button type="button" className="btn btn-primary" ref={go} onClick={advance}>
              {k + 1 < cards.length ? "Lanjut" : "Lihat hasil"} <ArrowRight size={16} aria-hidden />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
