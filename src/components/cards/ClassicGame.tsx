"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { Check, RotateCcw } from "lucide-react";
import { getProgress, reviewCard } from "@/lib/progress";
import { isListCard, reviewListCard } from "@/lib/wordScores";
import { shuffle } from "@/lib/decks";
import { starsFor } from "@/lib/cardGame";
import { sfx } from "@/lib/sfx";
import { speak } from "@/lib/speech";
import { tuu } from "@/lib/companion";
import { burst, buzz, calm } from "@/components/lesson/lessonFx";
import { SayButton, TargetText, type GameProps } from "./ui";
import { NoteText } from "@/components/Term";

const SESSION = 12;
/** Jarak geser (px) yang dihitung sebagai jawaban. */
const THROW = 84;

/** Mode klasik: balik kartu dan nilai sendiri. Dek kosakata ikut jadwal ulang. */
export function ClassicGame({ lang, cards, reverse, srs, backLabel, onFinish, onMood }: GameProps) {
  const deck = useMemo(() => {
    if (!srs) return shuffle(cards).slice(0, SESSION);
    // Jatuh tempo dulu, lalu kartu baru, lalu sisanya menurut jadwal.
    const box = getProgress().cards[lang.slug] ?? {};
    const now = Date.now();
    const due = shuffle(cards.filter((c) => box[c.id] && box[c.id].due <= now));
    const fresh = shuffle(cards.filter((c) => !box[c.id]));
    const later = cards.filter((c) => box[c.id] && box[c.id].due > now).sort((a, b) => box[a.id].due - box[b.id].due);
    return [...due, ...fresh, ...later].slice(0, SESSION);
    // Dek dibekukan selama satu sesi.
  }, []);
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [knew, setKnew] = useState(0);
  const [missed, setMissed] = useState<typeof deck>([]);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const card = deck[i];

  const fly = useRef<HTMLSpanElement>(null);
  const drag = useRef({ on: false, moved: false, x: 0, dx: 0 });
  const leaving = useRef(0);
  useEffect(() => () => window.clearTimeout(leaving.current), []);

  const flip = useCallback(() => {
    if (leaving.current) return;
    sfx.flip();
    tuu({ type: "flip" });
    setFlipped((f) => {
      if (!f && card?.say && reverse) speak(card.say, lang.tts);
      return !f;
    });
  }, [card, reverse, lang.tts]);

  const grade = useCallback(
    (ok: boolean) => {
      if (!card || !flipped) return;
      if (srs) (isListCard(card.id) ? reviewListCard : reviewCard)(lang.slug, card.id, ok);
      tuu({ type: "answer", correct: ok, source: "card" });
      if (ok) {
        sfx.right();
        onMood(combo + 1 >= 3 ? "cheer" : "happy");
      } else {
        sfx.soft();
        onMood("think");
      }
      const nextCombo = ok ? combo + 1 : 0;
      const nextKnew = knew + (ok ? 1 : 0);
      const nextMissed = ok ? missed : [...missed, card];
      setCombo(nextCombo);
      setMaxCombo((m) => Math.max(m, nextCombo));
      setKnew(nextKnew);
      setMissed(nextMissed);
      setFlipped(false);
      if (i + 1 >= deck.length) {
        const pct = Math.round((nextKnew / deck.length) * 100);
        onFinish({
          mode: "klasik",
          correct: nextKnew,
          total: deck.length,
          score: nextKnew * 100,
          stars: starsFor(pct, [60, 80, 100]),
          maxCombo: Math.max(maxCombo, nextCombo),
          missed: nextMissed,
          detail: `${nextKnew} dari ${deck.length} kartu sudah hafal`,
        });
      } else setI(i + 1);
    },
    [card, flipped, srs, lang.slug, combo, knew, missed, i, deck.length, maxCombo, onFinish, onMood],
  );

  // Kartu terlempar ke kanan (hafal) atau ke kiri (belum), baru dinilai.
  const toss = useCallback(
    (ok: boolean) => {
      const el = fly.current;
      if (!flipped || leaving.current) return;
      buzz(ok);
      if (!el || calm()) {
        grade(ok);
        return;
      }
      if (ok) burst(el, "#2fb36b", 10);
      const dx = drag.current.dx;
      const way = ok ? 1 : -1;
      el.dataset.side = ok ? "yes" : "no";
      el.animate(
        [
          { transform: `translateX(${dx}px) rotate(${dx / 22}deg)`, opacity: 1 },
          { transform: `translateX(${way * 115}%) rotate(${way * 14}deg)`, opacity: 0 },
        ],
        { duration: 210, easing: "ease-in", fill: "forwards" },
      );
      leaving.current = window.setTimeout(() => {
        leaving.current = 0;
        drag.current.dx = 0;
        grade(ok);
      }, 210);
    },
    [flipped, grade],
  );

  const onDown = (e: ReactPointerEvent) => {
    drag.current = { on: flipped && e.isPrimary && e.button === 0 && !leaving.current, moved: false, x: e.clientX, dx: 0 };
  };
  const onMove = (e: ReactPointerEvent<HTMLElement>) => {
    const d = drag.current;
    const el = fly.current;
    if (!d.on || !el) return;
    d.dx = e.clientX - d.x;
    if (!d.moved) {
      if (Math.abs(d.dx) < 8) return;
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    el.style.transform = `translateX(${d.dx}px) rotate(${d.dx / 22}deg)`;
    el.dataset.side = d.dx > 0 ? "yes" : "no";
    el.style.setProperty("--pull", String(Math.min(1, Math.abs(d.dx) / THROW)));
  };
  const onUp = (cancelled: boolean) => {
    const d = drag.current;
    const el = fly.current;
    if (!d.on || !el) return;
    d.on = false;
    if (!d.moved) return;
    if (!cancelled && Math.abs(d.dx) >= THROW) {
      toss(d.dx > 0);
      return;
    }
    const from = el.style.transform;
    d.dx = 0;
    el.style.transform = "";
    el.style.removeProperty("--pull");
    delete el.dataset.side;
    if (!calm()) el.animate([{ transform: from }, { transform: "none" }], { duration: 260, easing: "cubic-bezier(0.3, 1.5, 0.5, 1)" });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Tombol yang sedang fokus menangani Spasi dan Enter sendiri.
      if (e.target instanceof Element && e.target.closest("input, textarea, select, button, a")) {
        if (e.key === " " || e.key === "Enter") return;
        if (e.target.closest("input, textarea, select")) return;
      }
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        flip();
      } else if (flipped && (e.key === "1" || e.key === "ArrowLeft")) toss(false);
      else if (flipped && (e.key === "2" || e.key === "ArrowRight")) toss(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [flip, toss, flipped]);

  if (!card) return null;
  return (
    <div className="cg-classic">
      <div className="cg-progress" aria-hidden>
        <span style={{ width: `${(i / deck.length) * 100}%` }} />
      </div>
      <p className="cg-count" aria-live="polite">
        Kartu {i + 1} dari {deck.length}
      </p>
      <button type="button" className="cg-flip" data-flipped={flipped || undefined}
        onClick={() => {
          // Selesai menggeser bukan ketukan.
          if (drag.current.moved) drag.current.moved = false;
          else flip();
        }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={() => onUp(false)}
        onPointerCancel={() => onUp(true)}
        aria-label={flipped ? "Balik ke depan" : "Balik kartu"}
      >
        <span className="cg-fly" key={i} ref={fly}>
        <span className="cg-flip-inner">
          <span className="cg-face cg-front" aria-hidden={flipped}>
            {reverse ? <span className="cg-id">{card.back}</span> : <TargetText card={card} lang={lang} big />}
            <span className="cg-hint">{reverse ? `Apa dalam bahasa ${lang.name}?` : `Apa ${backLabel}nya?`} Ketuk untuk membalik.</span>
          </span>
          <span className="cg-face cg-face-back" aria-hidden={!flipped}>
            {reverse ? <TargetText card={card} lang={lang} big /> : <span className="cg-id">{card.back}</span>}
            {!reverse && <TargetText card={card} lang={lang} />}
            {card.note && <NoteText note={card.note} className="cg-note" />}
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
        <SayButton card={card} lang={lang} />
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
      <p className="tiny muted cg-keys">
        <span className="cg-keys-touch">{flipped ? "Geser kartu ke kanan kalau hafal, ke kiri kalau belum." : "Ketuk kartu untuk melihat jawabannya."}</span>
        <span className="cg-keys-board">Spasi: balik · 1 atau ←: belum · 2 atau →: hafal. Kartu juga bisa digeser.</span>
      </p>
    </div>
  );
}
