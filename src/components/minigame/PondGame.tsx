"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Timer } from "lucide-react";
import { asker, rainable, shuffle, type Word } from "@/lib/miniGame";
import { buzz, burst, calm } from "@/components/lesson/lessonFx";
import { sfx } from "@/lib/sfx";
import { speak } from "@/lib/speech";
import { tuu } from "@/lib/companion";
import { TuuSprite } from "@/components/companion/TuuSprite";
import { Hud, TimeBar, useClock, type GameProps } from "./GameStage";
import { cheer, floatText } from "./gameFx";

const TIME = 60_000;
const PENALTY = 3_000;
const WANTED = 3;
const FISH = 6;

interface Fish {
  w: Word;
  wanted: boolean;
  /** Lama berenang satu arah (detik) dan titik awalnya (0..2, bolak-balik). */
  dur: number;
  at: number;
  state: "swim" | "caught" | "puff";
}

/**
 * Kolam Kata: Ikana menyebut tiga arti, enam ikan berenang membawa kata.
 * Tangkap ketiganya; salah tangkap, ikannya menggembung dan waktu berkurang.
 */
export function PondGame({ lang, pool, focus, onFinish }: GameProps) {
  const [ask] = useState(() => asker(pool.filter(rainable), focus.filter(rainable)));
  const school = (round: number): Fish[] => {
    const wanted = ask(WANTED);
    const others = ask(FISH - WANTED, wanted);
    const speed = Math.max(4.2, 8 - round * 0.35);
    return shuffle([...wanted, ...others]).map((w) => ({ w, wanted: wanted.includes(w), dur: speed + Math.random() * 3, at: Math.random() * 2, state: "swim" }));
  };
  const [fish, setFish] = useState<Fish[]>(() => school(0));
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const stats = useRef({ correct: 0, total: 0, maxCombo: 0, missed: [] as Word[], right: [] as string[], score: 0, combo: 0 });
  const timer = useRef<number | undefined>(undefined);
  const left = fish.filter((f) => f.wanted && f.state !== "caught").length;

  const { left: time, add } = useClock(TIME, () => {
    const s = stats.current;
    onFinish({ game: "kolam", score: s.score, correct: s.correct, total: s.total, missed: s.missed, right: s.right, detail: `${s.correct} ikan tertangkap, combo terbaik ${s.maxCombo}` });
  });
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const tap = (f: Fish, el: HTMLElement) => {
    if (f.state !== "swim" || time <= 0) return;
    const s = stats.current;
    s.total++;
    speak(f.w.word, lang.tts);
    if (f.wanted) {
      s.correct++;
      s.combo++;
      s.maxCombo = Math.max(s.maxCombo, s.combo);
      s.right.push(f.w.id);
      const last = left === 1;
      const got = 10 + Math.min(s.combo - 1, 5) * 2 + (last ? 10 : 0);
      s.score += got;
      setScore(s.score);
      setCombo(s.combo);
      setFish((all) => all.map((x) => (x === f ? { ...x, state: "caught" } : x)));
      floatText(el, `+${got}`);
      burst(el, "#35b6e6", 8);
      buzz(true);
      if (s.combo % 5 === 0) {
        sfx.combo(s.combo);
        cheer(`Combo ${s.combo}!`);
      } else sfx.right();
      tuu({ type: "answer", correct: true, source: "card" });
      if (last)
        timer.current = window.setTimeout(() => {
          setRound(round + 1);
          setFish(school(round + 1));
        }, 700);
    } else {
      s.combo = 0;
      if (!s.missed.some((m) => m.id === f.w.id)) s.missed.push(f.w);
      setCombo(0);
      setFish((all) => all.map((x) => (x === f ? { ...x, state: "puff" } : x)));
      floatText(el, "−3 detik", "bad");
      buzz(false);
      sfx.wrong();
      tuu({ type: "answer", correct: false, source: "card" });
      add(-PENALTY);
    }
  };

  const secs = Math.ceil(time / 1000);
  const still = calm();
  return (
    <div className="mg-play">
      <Hud score={score} combo={combo}>
        <span className="mg-time" data-low={secs <= 10 || undefined} aria-label={`Sisa waktu ${secs} detik`}>
          <Timer size={18} aria-hidden /> {secs}
        </span>
      </Hud>
      <TimeBar left={time} total={TIME} />
      <div className="pd-order" key={round}>
        <TuuSprite mood="happy" size={56} />
        <div>
          <span className="tiny">Ikana mau ikan yang artinya</span>
          <ul>
            {fish
              .filter((f) => f.wanted)
              .map((f) => (
                <li key={f.w.id} data-got={f.state === "caught" || undefined}>
                  {f.state === "caught" && <Check size={16} strokeWidth={3.5} aria-label="Tertangkap" />}
                  {f.w.meaning}
                </li>
              ))}
          </ul>
        </div>
      </div>
      <div className="pd-water">
        {fish.map((f, i) => (
          <div className="pd-lane" key={`${round}-${f.w.id}`}>
            <button
              type="button"
              className="pd-fish"
              data-state={f.state}
              data-tone={i % 4}
              style={still ? { left: `${(f.at / 2) * 100}%`, transform: `translateX(-${(f.at / 2) * 100}%)` } : { animationDuration: `${f.dur}s`, animationDelay: `${-f.at * f.dur}s` }}
              // Ikan bergerak: tangkap saat jari menyentuh, bukan saat dilepas.
              onPointerDown={(e) => tap(f, e.currentTarget)}
              onKeyDown={(e) => {
                if (e.key !== "Enter" && e.key !== " ") return;
                e.preventDefault();
                tap(f, e.currentTarget);
              }}
              onClick={(e) => e.detail === 0 && tap(f, e.currentTarget)}
            >
              <FishSkin dur={f.dur} at={f.at} />
              <span className="pd-word" lang={lang.tts} dir={lang.dir}>
                {f.w.word}
              </span>
              {f.state === "puff" ? <small>{f.w.meaning}</small> : f.w.roman && <small>{f.w.roman}</small>}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Badan ikan di belakang tulisan; hanya badannya yang berbalik arah. */
export function FishSkin({ dur = 6, at = 0 }: { dur?: number; at?: number }) {
  return (
    <span className="pd-skin" aria-hidden style={{ animationDuration: `${dur * 2}s`, animationDelay: `${-at * dur}s` }}>
      <svg className="pd-tail" viewBox="0 0 30 44">
        <path d="M29 22 Q18 10 3 3 Q9 22 3 41 Q18 34 29 22 Z" stroke="#1b1f3b" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
      <i className="pd-torso" />
      <i className="pd-eye" />
    </span>
  );
}
