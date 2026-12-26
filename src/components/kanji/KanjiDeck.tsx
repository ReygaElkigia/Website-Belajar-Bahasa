"use client";

import { useCallback, useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import { useSwipe } from "@/components/cards/useSwipe";
import { tuu } from "@/lib/companion";
import { getKanjiScores, isKnown, setKnown } from "@/lib/kanji";
import { sfx } from "@/lib/sfx";
import { speak } from "@/lib/speech";
import { TTS } from "./KanjiStage";
import type { Details, Kan } from "./kan";

/** Tumpukan kartu kanji: balik, lalu lempar ke kanan (hafal) atau ke kiri (belum). */
export function KanjiDeck({ list, details, after }: { list: Kan[]; details: Details | null; after: React.ReactNode }) {
  // Yang belum hafal saja; isi tumpukan dibaca sekali saat dibuka.
  const [queue, setQueue] = useState(() => list.filter((x) => !isKnown(getKanjiScores(), x.k)));
  const [turn, setTurn] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const it = queue[0];
  const d = it && details?.[it.k];
  const ex = d?.ex[0];

  const grade = useCallback(
    (ok: boolean) => {
      const [x, ...rest] = queue;
      if (!x) return;
      if (ok !== isKnown(getKanjiScores(), x.k)) setKnown(x.k, ok);
      tuu({ type: "answer", correct: ok, source: "card" });
      if (ok && !rest.length) {
        sfx.done();
        window.dispatchEvent(new CustomEvent("tutur:confetti", { detail: { power: 0.9 } }));
      } else (ok ? sfx.right : sfx.soft)();
      setQueue(ok ? rest : [...rest, x]);
      setTurn((n) => n + 1);
      setFlipped(false);
    },
    [queue],
  );
  const { fly, handlers, toss, busy, dragged } = useSwipe(flipped, grade);

  const flip = () => {
    if (busy() || !it) return;
    sfx.flip();
    if (!flipped && ex) speak(ex[1], TTS);
    setFlipped(!flipped);
  };

  if (!it)
    return (
      <div className="lq lq-end wd-end">
        <span className="wd-done" aria-hidden>
          <Check size={40} strokeWidth={3} />
        </span>
        <h2>Semua kanji di kelompok ini hafal!</h2>
        <p>Buka lagi sesekali. Di kuis campuran, kanji yang salah dijawab kembali jadi belum hafal.</p>
        <div className="btn-row lq-actions">
          {after}
          <button type="button" className="btn" onClick={() => setQueue(list)}>
            <RotateCcw size={16} aria-hidden /> Buka semua kartu lagi
          </button>
        </div>
      </div>
    );

  return (
    <div
      className="cg-classic wd kh-deck"
      onKeyDown={(e) => {
        if (!flipped || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
        e.preventDefault();
        toss(e.key === "ArrowRight");
      }}
    >
      <p className="cg-count" aria-live="polite">
        Sisa {queue.length} kartu
      </p>
      <button
        type="button"
        className="cg-flip"
        data-flipped={flipped || undefined}
        data-more={queue.length > 1 || undefined}
        onClick={() => {
          if (!dragged()) flip();
        }}
        {...handlers}
        aria-label={flipped ? `${it.k} artinya ${it.m.join(", ")}. Balik ke depan` : `${it.k}. Balik kartu`}
      >
        <span className="cg-fly" key={turn} ref={fly}>
          <span className="cg-flip-inner">
            <span className="cg-face cg-front" aria-hidden={flipped}>
              <span className="kh-big" lang="ja">
                {it.k}
              </span>
              <span className="cg-hint">Apa artinya? Ketuk untuk membalik.</span>
            </span>
            <span className="cg-face cg-face-back" aria-hidden={!flipped}>
              <span className="cg-id">{it.m.join(", ")}</span>
              {ex ? (
                <span className="kh-back-ex">
                  <ruby lang="ja">
                    {ex[0]}
                    <rt>{ex[1]}</rt>
                  </ruby>
                  <span className="small">{ex[2]}</span>
                </span>
              ) : (
                <span className="kh-back-k" lang="ja">
                  {it.k}
                </span>
              )}
            </span>
          </span>
          <span className="cg-stamp" data-for="yes" aria-hidden>
            Hafal
          </span>
          <span className="cg-stamp" data-for="no" aria-hidden>
            Belum
          </span>
        </span>
      </button>
      <div className="cg-classic-actions">
        {flipped ? (
          <>
            <button type="button" className="btn cg-again" onClick={() => toss(false)}>
              <RotateCcw size={18} aria-hidden /> Belum hafal
            </button>
            <button type="button" className="btn btn-primary cg-knew" onClick={() => toss(true)}>
              <Check size={18} aria-hidden /> Sudah hafal
            </button>
          </>
        ) : (
          <button type="button" className="btn btn-primary" onClick={flip}>
            Balik kartu
          </button>
        )}
      </div>
      <p className="tiny muted cg-keys">{flipped ? "Geser kartu ke kanan kalau hafal, ke kiri kalau belum." : "Kartu yang belum hafal akan muncul lagi."}</p>
    </div>
  );
}
