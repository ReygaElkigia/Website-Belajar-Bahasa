"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Heart } from "lucide-react";
import { asker, rainable, shuffle, type Word } from "@/lib/miniGame";
import { burst, buzz } from "@/components/lesson/lessonFx";
import { sfx } from "@/lib/sfx";
import { speak } from "@/lib/speech";
import { tuu } from "@/lib/companion";
import { Hud, usePaused, type GameProps } from "./GameStage";
import { cheer, floatText } from "./gameFx";

const LANES = 3;
const HEARTS = 3;
/** Combo sepanjang ini mengembalikan satu nyawa yang hilang. */
const HEAL = 8;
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
 * turun dengan parasut. Ketuk kata yang cocok sebelum menyentuh tanah. Langit
 * berubah dari siang ke malam seiring banyaknya kata yang tertangkap.
 */
export function WordRain({ lang, pool, focus, onFinish }: GameProps) {
  const [ask] = useState(() => asker(pool.filter(rainable), focus.filter(rainable)));
  const paused = usePaused();
  const [round, setRound] = useState(0);
  const [drops, setDrops] = useState<Drop[]>([]);
  const [target, setTarget] = useState<Word | null>(null);
  const [hearts, setHearts] = useState(HEARTS);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [flash, setFlash] = useState<"ok" | "bad" | null>(null);
  const stats = useRef({ correct: 0, total: 0, maxCombo: 0, missed: [] as Word[], right: [] as string[] });
  const busy = useRef(false);
  const ended = useRef(false);
  const scoreRef = useRef(0);
  const heartsRef = useRef(HEARTS);

  const next = useCallback(() => {
    const [t, ...others] = ask(LANES);
    if (!t) return;
    const lanes = shuffle([...Array(LANES).keys()]);
    setTarget(t);
    setDrops(shuffle([t, ...others]).map((w, i) => ({ w, lane: lanes[i], delay: i === 0 ? 0 : Math.random() * 0.9, state: "fall" })));
    setRound((r) => r + 1);
    busy.current = false;
  }, [ask]);

  useEffect(() => next(), [next]);

  // Langit panggung mengikuti jumlah kata yang tertangkap.
  const sky = stats.current.correct >= 20 ? "malam" : stats.current.correct >= 10 ? "senja" : "siang";
  useEffect(() => {
    const stage = document.querySelector<HTMLElement>(".mg-stage");
    if (stage) stage.dataset.sky = sky;
    return () => {
      delete stage?.dataset.sky;
    };
  }, [sky]);

  const finish = useCallback(() => {
      if (ended.current) return;
      ended.current = true;
      const s = stats.current;
      onFinish({ game: "hujan", score: scoreRef.current, correct: s.correct, total: s.total, missed: s.missed, right: s.right, detail: `${s.correct} kata tertangkap, combo terbaik ${s.maxCombo}` });
  }, [onFinish]);

  const loseHeart = useCallback(
    (w: Word) => {
      stats.current.total++;
      if (!stats.current.missed.some((m) => m.id === w.id)) stats.current.missed.push(w);
      setCombo(0);
      setFlash("bad");
      sfx.wrong();
      buzz(false);
      tuu({ type: "answer", correct: false, source: "card" });
      heartsRef.current -= 1;
      setHearts(heartsRef.current);
      setTimeout(heartsRef.current <= 0 ? finish : next, 700);
    },
    [finish, next],
  );

  const tap = (d: Drop, el: HTMLElement) => {
    if (busy.current || paused || d.state !== "fall" || !target) return;
    if (d.w.word === target.word) {
      busy.current = true;
      const s = stats.current;
      s.correct++;
      s.total++;
      const c = combo + 1;
      s.maxCombo = Math.max(s.maxCombo, c);
      setCombo(c);
      s.right.push(d.w.id);
      const got = 10 + Math.min(c - 1, 10) * 2;
      scoreRef.current += got;
      floatText(el, `+${got}`);
      burst(el, "#ffd23f", 8);
      buzz(true);
      setScore(scoreRef.current);
      setDrops((ds) => ds.map((x) => (x === d ? { ...x, state: "hit" } : x)));
      setFlash("ok");
      if (c % HEAL === 0 && heartsRef.current < HEARTS) {
        heartsRef.current++;
        setHearts(heartsRef.current);
        sfx.sparkle();
        cheer("+1 nyawa!");
      } else if (c % 5 === 0) {
        sfx.combo(c);
        cheer(`Combo ${c}!`);
      } else sfx.right();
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
      <Hud score={score} combo={combo}>
        <span className="mg-hearts" role="img" aria-label={`${hearts} nyawa`}>
          {[...Array(HEARTS).keys()].map((i) => (
            <Heart key={i} size={20} className={i < hearts ? "on" : "off"} aria-hidden />
          ))}
        </span>
      </Hud>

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
            onPointerDown={(e) => tap(d, e.currentTarget)}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && tap(d, e.currentTarget)}
            onClick={(e) => e.detail === 0 && tap(d, e.currentTarget)}
            onAnimationEnd={(e) => e.animationName === "wr-fall" && landed(d)}
          >
            <svg className="wr-chute" viewBox="0 0 80 46" aria-hidden>
              <path d="M6 24 L36 44 M74 24 L44 44 M40 20 V44" fill="none" stroke="#1b1f3b" strokeWidth="2" />
              <path className="wr-canopy" d="M4 25 Q8 3 40 3 Q72 3 76 25 Q64 17 53 24 Q40 16 27 24 Q16 17 4 25 Z" stroke="#1b1f3b" strokeWidth="2.5" strokeLinejoin="round" />
            </svg>
            <span lang={lang.tts} dir={lang.dir}>
              {d.w.word}
            </span>
            {d.w.roman && <small>{d.w.roman}</small>}
          </button>
        ))}
      </div>
    </div>
  );
}
