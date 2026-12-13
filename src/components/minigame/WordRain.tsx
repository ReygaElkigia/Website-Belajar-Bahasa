"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Heart, Pause, Play } from "lucide-react";
import { pickDistinct, rainable, shuffle, type Word } from "@/lib/miniGame";
import { sfx } from "@/lib/sfx";
import { speak } from "@/lib/speech";
import { tuu } from "@/lib/companion";
import type { GameLang, MiniResult } from "./MiniGames";

const LANES = 3;
const HEARTS = 3;
/** Lama jatuh (detik): mulai santai, makin cepat setiap jawaban benar. */
const fallTime = (n: number) => Math.max(3.4, 8 - n * 0.28);

interface Drop {
  w: Word;
  lane: number;
  delay: number;
  state: "fall" | "hit" | "miss";
}

/**
 * Hujan Kata: arti bahasa Indonesia tampil di bawah, kata bahasa sasaran
 * berjatuhan. Ketuk kata yang cocok sebelum menyentuh tanah.
 */
export function WordRain({ lang, pool, onFinish }: { lang: GameLang; pool: Word[]; onFinish: (r: MiniResult) => void }) {
  const words = useRef(pool.filter(rainable));
  const [round, setRound] = useState(0);
  const [drops, setDrops] = useState<Drop[]>([]);
  const [target, setTarget] = useState<Word | null>(null);
  const [hearts, setHearts] = useState(HEARTS);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [paused, setPaused] = useState(false);
  const [flash, setFlash] = useState<"ok" | "bad" | null>(null);
  const stats = useRef({ correct: 0, total: 0, maxCombo: 0, missed: [] as Word[] });
  const busy = useRef(false);
  const ended = useRef(false);
  const scoreRef = useRef(0);
  const heartsRef = useRef(HEARTS);

  const next = useCallback(() => {
    const [t, ...others] = pickDistinct(words.current, LANES);
    if (!t) return;
    const lanes = shuffle([...Array(LANES).keys()]);
    setTarget(t);
    setDrops(shuffle([t, ...others]).map((w, i) => ({ w, lane: lanes[i], delay: i === 0 ? 0 : Math.random() * 0.9, state: "fall" })));
    setRound((r) => r + 1);
    busy.current = false;
  }, []);

  useEffect(() => next(), [next]);

  // Tab disembunyikan: jeda otomatis agar kata tidak jatuh tanpa ditonton.
  useEffect(() => {
    const onHide = () => document.hidden && setPaused(true);
    document.addEventListener("visibilitychange", onHide);
    return () => document.removeEventListener("visibilitychange", onHide);
  }, []);

  const finish = useCallback(() => {
      if (ended.current) return;
      ended.current = true;
      const s = stats.current;
      onFinish({ game: "hujan", score: scoreRef.current, correct: s.correct, total: s.total, missed: s.missed, detail: `${s.correct} kata tertangkap, combo terbaik ${s.maxCombo}` });
  }, [onFinish]);

  const loseHeart = useCallback(
    (w: Word) => {
      stats.current.total++;
      if (!stats.current.missed.some((m) => m.id === w.id)) stats.current.missed.push(w);
      setCombo(0);
      setFlash("bad");
      sfx.wrong();
      tuu({ type: "answer", correct: false, source: "card" });
      heartsRef.current -= 1;
      setHearts(heartsRef.current);
      setTimeout(heartsRef.current <= 0 ? finish : next, 700);
    },
    [finish, next],
  );

  const tap = (d: Drop) => {
    if (busy.current || paused || d.state !== "fall" || !target) return;
    if (d.w.word === target.word) {
      busy.current = true;
      const s = stats.current;
      s.correct++;
      s.total++;
      const c = combo + 1;
      s.maxCombo = Math.max(s.maxCombo, c);
      setCombo(c);
      scoreRef.current += 10 + Math.min(c - 1, 10) * 2;
      setScore(scoreRef.current);
      setDrops((ds) => ds.map((x) => (x === d ? { ...x, state: "hit" } : x)));
      setFlash("ok");
      if (c > 1 && c % 5 === 0) sfx.combo(c);
      else sfx.right();
      speak(d.w.word, lang.tts);
      tuu({ type: "answer", correct: true, source: "card" });
      setTimeout(next, 420);
    } else {
      busy.current = true;
      setDrops((ds) => ds.map((x) => (x === d ? { ...x, state: "miss" } : x)));
      loseHeart(target);
    }
  };

  // Kata yang benar menyentuh tanah.
  const landed = (d: Drop) => {
    if (busy.current || d.state !== "fall" || d.w.word !== target?.word) return;
    busy.current = true;
    setDrops((ds) => ds.map((x) => (x === d ? { ...x, state: "miss" } : x)));
    loseHeart(d.w);
  };

  useEffect(() => {
    if (!flash) return;
    const t = setTimeout(() => setFlash(null), 380);
    return () => clearTimeout(t);
  }, [flash]);

  const dur = fallTime(stats.current.correct);

  return (
    <div className="mg-play">
      <div className="mg-hud">
        <span className="mg-hearts" aria-label={`${hearts} nyawa`}>
          {[...Array(HEARTS).keys()].map((i) => (
            <Heart key={i} size={20} className={i < hearts ? "on" : "off"} aria-hidden />
          ))}
        </span>
        <span className="mg-score" aria-live="polite">
          {score} <small>poin</small>
        </span>
        {combo > 1 && <span className="mg-combo">×{combo}</span>}
        <button type="button" className="icon-btn mg-pause" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Lanjutkan" : "Jeda"}>
          {paused ? <Play size={20} aria-hidden /> : <Pause size={20} aria-hidden />}
        </button>
      </div>

      <p className="wr-prompt" aria-live="polite">
        <span className="tiny muted">Ketuk kata yang artinya</span>
        <strong>{target?.meaning ?? "…"}</strong>
      </p>

      <div className="wr-field" data-paused={paused || undefined} data-flash={flash ?? undefined}>
        {drops.map((d) => (
          <button
            key={`${round}-${d.w.id}`}
            type="button"
            className="wr-drop"
            data-state={d.state}
            style={{ left: `calc(${(d.lane + 0.5) * (100 / LANES)}% )`, animationDuration: `${dur}s`, animationDelay: `${d.delay}s` }}
            onPointerDown={() => tap(d)}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && tap(d)}
            onAnimationEnd={(e) => e.animationName === "wr-fall" && landed(d)}
          >
            <span lang={lang.tts} dir={lang.dir}>
              {d.w.word}
            </span>
            {d.w.roman && <small>{d.w.roman}</small>}
          </button>
        ))}
        {paused && (
          <button type="button" className="wr-paused" onClick={() => setPaused(false)}>
            <Play size={28} aria-hidden /> Lanjutkan
          </button>
        )}
        <span className="wr-ground" aria-hidden />
      </div>

    </div>
  );
}
