"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Pause, Play, Timer, X } from "lucide-react";
import { pickDistinct, type Word } from "@/lib/miniGame";
import { sfx } from "@/lib/sfx";
import { speak } from "@/lib/speech";
import { tuu } from "@/lib/companion";
import type { GameLang, MiniResult } from "./MiniGames";

/** Lama permainan dan potongan waktu untuk jawaban salah (milidetik). */
const TIME = 45_000;
const PENALTY = 2_000;
/** Jarak geser (px) agar kartu dianggap dijawab. */
const SWIPE = 70;

interface Card {
  w: Word;
  /** Arti yang ditampilkan: arti kata ini atau arti kata lain. */
  shown: string;
  match: boolean;
}

function makeCard(pool: Word[], prev?: Word): Card {
  const [w, other] = pickDistinct(pool, 2, prev ? [prev] : []);
  const match = !other || Math.random() < 0.5;
  return { w, shown: match ? w.meaning : other.meaning, match };
}

/**
 * Cocok atau Tidak: kata bahasa sasaran tampil bersama sebuah arti. Putuskan
 * secepatnya apakah artinya cocok, sebanyak mungkin dalam 45 detik.
 */
export function QuickMatch({ lang, pool, onFinish }: { lang: GameLang; pool: Word[]; onFinish: (r: MiniResult) => void }) {
  const [card, setCard] = useState<Card>(() => makeCard(pool));
  const [n, setN] = useState(0);
  const [left, setLeft] = useState(TIME);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [paused, setPaused] = useState(false);
  const [flash, setFlash] = useState<"ok" | "bad" | null>(null);
  const [reveal, setReveal] = useState<Card | null>(null);
  const [drag, setDrag] = useState<number | null>(null);
  const stats = useRef({ correct: 0, total: 0, maxCombo: 0, missed: [] as Word[] });
  const leftRef = useRef(TIME);
  const scoreRef = useRef(0);
  const busy = useRef(false);
  const ended = useRef(false);
  const startX = useRef<number | null>(null);

  const finish = useCallback(() => {
    if (ended.current) return;
    ended.current = true;
    const s = stats.current;
    onFinish({
      game: "cocok",
      score: scoreRef.current,
      correct: s.correct,
      total: s.total,
      missed: s.missed,
      detail: `${s.correct} benar dari ${s.total} kartu, combo terbaik ${s.maxCombo}`,
    });
  }, [onFinish]);

  // Waktu berjalan hanya saat tidak dijeda.
  useEffect(() => {
    if (paused) return;
    let last = performance.now();
    const id = setInterval(() => {
      const now = performance.now();
      leftRef.current -= now - last;
      last = now;
      if (leftRef.current <= 0) {
        leftRef.current = 0;
        clearInterval(id);
        finish();
      }
      setLeft(leftRef.current);
    }, 100);
    return () => clearInterval(id);
  }, [paused, finish]);

  // Tab disembunyikan: jeda otomatis.
  useEffect(() => {
    const onHide = () => document.hidden && setPaused(true);
    document.addEventListener("visibilitychange", onHide);
    return () => document.removeEventListener("visibilitychange", onHide);
  }, []);

  const nextCard = useCallback(
    (prev: Word) => {
      setCard(makeCard(pool, prev));
      setN((x) => x + 1);
      setReveal(null);
      busy.current = false;
    },
    [pool],
  );

  const answer = (yes: boolean) => {
    if (busy.current || paused || ended.current) return;
    busy.current = true;
    const s = stats.current;
    s.total++;
    if (yes === card.match) {
      s.correct++;
      const c = combo + 1;
      s.maxCombo = Math.max(s.maxCombo, c);
      setCombo(c);
      scoreRef.current += 10 + Math.min(c - 1, 10) * 2;
      setScore(scoreRef.current);
      setFlash("ok");
      if (c > 1 && c % 5 === 0) sfx.combo(c);
      else sfx.right();
      if (card.match) speak(card.w.word, lang.tts);
      tuu({ type: "answer", correct: true, source: "card" });
      setTimeout(() => nextCard(card.w), 220);
    } else {
      if (!s.missed.some((m) => m.id === card.w.id)) s.missed.push(card.w);
      setCombo(0);
      setFlash("bad");
      setReveal(card);
      sfx.wrong();
      tuu({ type: "answer", correct: false, source: "card" });
      leftRef.current = Math.max(0, leftRef.current - PENALTY);
      setLeft(leftRef.current);
      setTimeout(() => nextCard(card.w), 1100);
    }
  };

  // Papan ketik: ← Tidak, → Cocok.
  const answerRef = useRef(answer);
  useEffect(() => {
    answerRef.current = answer;
  });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") answerRef.current(false);
      else if (e.key === "ArrowRight") answerRef.current(true);
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!flash) return;
    const t = setTimeout(() => setFlash(null), 360);
    return () => clearTimeout(t);
  }, [flash]);

  // Geser kartu: kanan = cocok, kiri = tidak.
  const onDown = (e: React.PointerEvent) => {
    if (busy.current || paused) return;
    startX.current = e.clientX;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* penunjuk sudah dilepas */
    }
  };
  const onMove = (e: React.PointerEvent) => {
    if (startX.current === null) return;
    setDrag(e.clientX - startX.current);
  };
  const onUp = () => {
    if (startX.current === null) return;
    const dx = drag ?? 0;
    startX.current = null;
    setDrag(null);
    if (Math.abs(dx) >= SWIPE) answer(dx > 0);
  };

  const secs = Math.ceil(left / 1000);
  const lean = drag === null ? null : drag > 24 ? "yes" : drag < -24 ? "no" : null;

  return (
    <div className="mg-play">
      <div className="mg-hud">
        <span className="qm-time" data-low={secs <= 10 || undefined} aria-label={`Sisa waktu ${secs} detik`}>
          <Timer size={18} aria-hidden /> {secs}
        </span>
        <span className="mg-score" aria-live="polite">
          {score} <small>poin</small>
        </span>
        {combo > 1 && <span className="mg-combo">×{combo}</span>}
        <button type="button" className="icon-btn mg-pause" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Lanjutkan" : "Jeda"}>
          {paused ? <Play size={20} aria-hidden /> : <Pause size={20} aria-hidden />}
        </button>
      </div>

      <div className="qm-timer" data-low={secs <= 10 || undefined} aria-hidden>
        <span style={{ transform: `scaleX(${left / TIME})` }} />
      </div>

      {paused ? (
        <button type="button" className="qm-card qm-paused" onClick={() => setPaused(false)}>
          <Play size={30} aria-hidden />
          Dijeda. Ketuk untuk lanjut.
        </button>
      ) : (
        <div
          key={n}
          className="qm-card"
          data-flash={flash ?? undefined}
          data-lean={lean ?? undefined}
          data-dragging={drag !== null || undefined}
          style={drag !== null ? { transform: `translateX(${drag}px) rotate(${drag / 18}deg)` } : undefined}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={() => {
            startX.current = null;
            setDrag(null);
          }}
        >
          <span className="qm-word" lang={lang.tts} dir={lang.dir}>
            {card.w.word}
          </span>
          {card.w.roman && <span className="qm-roman">{card.w.roman}</span>}
          <span className="qm-eq">artinya</span>
          <strong className="qm-meaning">{card.shown}?</strong>
        </div>
      )}

      <p className="qm-reveal" aria-live="polite">
        {reveal && (
          <>
            {reveal.match ? "Sebenarnya cocok: " : "Bukan. "}
            <span lang={lang.tts} dir={lang.dir}>
              {reveal.w.word}
            </span>{" "}
            artinya <strong>{reveal.w.meaning}</strong>
          </>
        )}
      </p>

      <div className="qm-actions">
        <button type="button" className="qm-btn qm-no" onClick={() => answer(false)} disabled={paused}>
          <X size={24} strokeWidth={3} aria-hidden /> Tidak
        </button>
        <button type="button" className="qm-btn qm-yes" onClick={() => answer(true)} disabled={paused}>
          <Check size={24} strokeWidth={3} aria-hidden /> Cocok
        </button>
      </div>
      <p className="tiny muted qm-hint">Bisa juga geser kartu ke kanan (cocok) atau ke kiri (tidak), atau tekan ← dan → di papan ketik.</p>
    </div>
  );
}
