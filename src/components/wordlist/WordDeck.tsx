"use client";

import { useCallback, useState } from "react";
import { Check, RotateCcw, Volume2 } from "lucide-react";
import type { ListWord } from "@/data/wordlists/meta";
import { NoteText } from "@/components/Term";
import { useSwipe } from "@/components/cards/useSwipe";
import { tuu } from "@/lib/companion";
import { sfx } from "@/lib/sfx";
import { speak } from "@/lib/speech";
import { getWordScores, isWordKnown, markWord, wordKey } from "@/lib/wordScores";
import { soundOf, spoken, toCard, type WordCtx } from "./words";

/**
 * Tumpukan kartu satu tema: balik, lalu lempar ke kanan (hafal) atau ke kiri
 * (belum). Kartu "belum" kembali ke bawah tumpukan sampai semuanya hafal.
 */
export function WordDeck({ ctx, words, after }: { ctx: WordCtx; words: ListWord[]; after: React.ReactNode }) {
  const { slug, tts, dir } = ctx;
  // Yang belum hafal saja; isi tumpukan dibaca sekali saat dibuka.
  const [queue, setQueue] = useState(() => words.filter((w) => !isWordKnown(getWordScores(), wordKey(slug, w.w))));
  const [turn, setTurn] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const word = queue[0];

  const grade = useCallback(
    (ok: boolean) => {
      const [w, ...rest] = queue;
      if (!w) return;
      const known = isWordKnown(getWordScores(), wordKey(slug, w.w));
      if (ok !== known) markWord(slug, toCard(ctx, w), ok);
      tuu({ type: "answer", correct: ok, source: "card" });
      if (ok && !rest.length) {
        sfx.done();
        window.dispatchEvent(new CustomEvent("tutur:confetti", { detail: { power: 0.9 } }));
      } else (ok ? sfx.right : sfx.soft)();
      setQueue(ok ? rest : [...rest, w]);
      setTurn((n) => n + 1);
      setFlipped(false);
    },
    [queue, slug, ctx],
  );
  const { fly, handlers, toss, busy, dragged } = useSwipe(flipped, grade);

  const flip = () => {
    if (busy() || !word) return;
    sfx.flip();
    if (!flipped) speak(spoken(word), tts);
    setFlipped(!flipped);
  };

  if (!word)
    return (
      <div className="lq lq-end wd-end">
        <span className="wd-done" aria-hidden>
          <Check size={40} strokeWidth={3} />
        </span>
        <h2>Semua kata di tema ini hafal!</h2>
        <p>Kata-kata ini muncul lagi untuk diulang beberapa hari ke depan supaya tidak lupa.</p>
        <div className="btn-row lq-actions">
          {after}
          <button
            type="button"
            className="btn"
            onClick={() => setQueue(words)}
          >
            <RotateCcw size={16} aria-hidden /> Buka semua kartu lagi
          </button>
        </div>
      </div>
    );

  return (
    <div
      className="cg-classic wd"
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
        aria-label={flipped ? `${word.w} artinya ${word.m}. Balik ke depan` : `${word.w}. Balik kartu`}
      >
        <span className="cg-fly" key={turn} ref={fly}>
          <span className="cg-flip-inner">
            <span className="cg-face cg-front" aria-hidden={flipped}>
              <span className="cg-target is-big">
                <span className="cg-word" lang={tts} dir={dir}>
                  {word.w}
                </span>
                {soundOf(word) && <span className="cg-roman">{soundOf(word)}</span>}
              </span>
              <span className="cg-hint">Apa artinya? Ketuk untuk membalik.</span>
            </span>
            <span className="cg-face cg-face-back" aria-hidden={!flipped}>
              <span className="cg-id">{word.m}</span>
              <span className="cg-target">
                <span className="cg-word" lang={tts} dir={dir}>
                  {word.w}
                </span>
              </span>
              {word.n && <NoteText note={word.n} className="cg-note" />}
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
        <button type="button" className="cg-say" aria-label={`Dengarkan: ${word.w}`} onClick={() => speak(spoken(word), tts)}>
          <Volume2 size={20} aria-hidden />
        </button>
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
