"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Check, Eye, Volume2, X } from "lucide-react";
import { pickDistinct, shuffle, type Word } from "@/lib/miniGame";
import { sfx } from "@/lib/sfx";
import { hasNativeAudio, preloadNativeAudio, speak, useVoiceStatus } from "@/lib/speech";
import { tuu } from "@/lib/companion";
import type { GameLang, MiniResult } from "./MiniGames";

const ROUNDS = 10;
/** Poin jawaban benar tanpa dan dengan melihat tulisan. */
const EAR = 15;
const PEEK = 5;

/** Kata yang enak didengar: tanpa kurung atau garis miring yang ikut dibacakan. */
const listenable = (w: Word) => !/[()/]/.test(w.word);

interface Round {
  w: Word;
  options: string[];
}

function makeRounds(pool: Word[]): Round[] {
  const usable = pool.filter(listenable);
  const list = usable.length >= 4 ? usable : pool;
  return pickDistinct(list, ROUNDS).map((w) => ({
    w,
    options: shuffle([w.meaning, ...pickDistinct(list, 3, [w]).map((o) => o.meaning)]),
  }));
}

/**
 * Dengar & Tebak: kata diucapkan tanpa tulisan, pilih artinya dari empat
 * pilihan. Melihat tulisan boleh, tapi poinnya lebih kecil.
 */
export function ListenGame({ lang, pool, onFinish }: { lang: GameLang; pool: Word[]; onFinish: (r: MiniResult) => void }) {
  const rounds = useMemo(() => makeRounds(pool), [pool]);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [peek, setPeek] = useState(false);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const stats = useRef({ correct: 0, byEar: 0, missed: [] as Word[] });
  const scoreRef = useRef(0);
  const ended = useRef(false);
  const voice = useVoiceStatus(lang.tts);

  const round = rounds[i];
  const done = picked !== null;
  const right = done && picked === round.w.meaning;
  // Tanpa suara perangkat dan tanpa rekaman asli, tulisan langsung ditampilkan tanpa potongan poin.
  const mute = (voice === "missing" || voice === "unsupported") && hasNativeAudio(round.w.word, lang.tts) !== true;
  const showText = peek || done || mute;

  useEffect(() => preloadNativeAudio(lang.tts), [lang.tts]);

  const play = useCallback(() => {
    if (round) speak(round.w.word, lang.tts);
  }, [round, lang.tts]);

  // Setiap soal baru langsung diucapkan.
  useEffect(() => {
    play();
  }, [play]);

  const next = useCallback(() => {
    if (ended.current) return;
    if (i + 1 >= rounds.length) {
      ended.current = true;
      const s = stats.current;
      onFinish({
        game: "dengar",
        score: scoreRef.current,
        correct: s.correct,
        total: rounds.length,
        missed: s.missed,
        detail: `${s.correct} benar dari ${rounds.length} soal, ${s.byEar} ditebak hanya dari suara`,
      });
      return;
    }
    sfx.tap();
    setI(i + 1);
    setPicked(null);
    setPeek(false);
  }, [i, rounds.length, onFinish]);

  const choose = (meaning: string) => {
    if (done || ended.current) return;
    setPicked(meaning);
    const s = stats.current;
    if (meaning === round.w.meaning) {
      s.correct++;
      const ear = !peek && !mute;
      if (ear) s.byEar++;
      const c = combo + 1;
      setCombo(c);
      scoreRef.current += (peek ? PEEK : EAR) + Math.min(c - 1, 5) * 2;
      setScore(scoreRef.current);
      if (c > 1 && c % 5 === 0) sfx.combo(c);
      else sfx.right();
      tuu({ type: "answer", correct: true, source: "card" });
    } else {
      s.missed.push(round.w);
      setCombo(0);
      sfx.wrong();
      tuu({ type: "answer", correct: false, source: "card" });
    }
  };

  // Benar: lanjut sendiri setelah tulisan sempat terlihat. Salah: tunggu tombol Lanjut.
  useEffect(() => {
    if (!right) return;
    const t = setTimeout(next, 1000);
    return () => clearTimeout(t);
  }, [right, next]);

  // Papan ketik: 1–4 memilih, spasi memutar ulang, Enter lanjut.
  const keyRef = useRef<(e: KeyboardEvent) => void>(() => {});
  useEffect(() => {
    keyRef.current = (e) => {
      const n = Number(e.key);
      if (n >= 1 && n <= round.options.length) choose(round.options[n - 1]);
      else if (e.key === " ") play();
      else if (e.key === "Enter" && done && !right) next();
      else return;
      e.preventDefault();
    };
  });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest("input, textarea")) return;
      keyRef.current(e);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!round) return null;

  return (
    <div className="mg-play">
      <div className="mg-hud">
        <span className="mg-round">
          Soal {i + 1}/{rounds.length}
        </span>
        <span className="mg-score" aria-live="polite">
          {score} <small>poin</small>
        </span>
        {combo > 1 && <span className="mg-combo">×{combo}</span>}
      </div>

      <div className="ls-card" data-verdict={done ? (right ? "ok" : "bad") : undefined}>
        <button type="button" className="ls-play" onClick={play} aria-label="Putar lagi">
          <Volume2 size={40} aria-hidden />
        </button>
        {showText ? (
          <div className="ls-text" key={`t${i}`}>
            <span className="ls-word" lang={lang.tts} dir={lang.dir}>
              {round.w.word}
            </span>
            {round.w.roman && <span className="ls-roman">{round.w.roman}</span>}
          </div>
        ) : (
          <button type="button" className="btn btn-sm ls-peek" onClick={() => setPeek(true)}>
            <Eye size={16} aria-hidden /> Lihat tulisan (poin {PEEK})
          </button>
        )}
        {mute && !done && <p className="tiny muted ls-note">Suara belum tersedia di perangkat ini, jadi tulisannya ditampilkan.</p>}
      </div>

      <div className="ls-options" role="group" aria-label="Pilih artinya">
        {round.options.map((m, k) => {
          const state = !done ? undefined : m === round.w.meaning ? "ok" : m === picked ? "bad" : "dim";
          return (
            <button key={m} type="button" className="ls-opt" data-state={state} onClick={() => choose(m)} disabled={done}>
              <span className="ls-key" aria-hidden>
                {k + 1}
              </span>
              <span className="ls-opt-text">{m}</span>
              {state === "ok" && <Check size={20} strokeWidth={3} aria-hidden />}
              {state === "bad" && <X size={20} strokeWidth={3} aria-hidden />}
            </button>
          );
        })}
      </div>

      {done && !right ? (
        <button type="button" className="btn btn-primary ls-next" onClick={next} autoFocus>
          {i + 1 >= rounds.length ? "Lihat hasil" : "Lanjut"} <ArrowRight size={18} aria-hidden />
        </button>
      ) : (
        <p className="tiny muted ls-hint">
          Ketuk speaker untuk mendengar lagi. Kalau bisa menebak tanpa melihat tulisan, kamu dapat poin {EAR}. Di papan ketik: 1–4 untuk memilih, spasi untuk memutar ulang.
        </p>
      )}
    </div>
  );
}
