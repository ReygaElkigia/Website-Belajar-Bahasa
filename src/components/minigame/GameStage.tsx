"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Flame, LogOut, Pause, Play, RotateCcw } from "lucide-react";
import { themeFor, themeVars } from "@/data/themes";
import { sfx } from "@/lib/sfx";
import type { MiniGameId, Word } from "@/lib/miniGame";
import { GAMES, type GameLang } from "./games";

export interface MiniResult {
  game: MiniGameId;
  score: number;
  correct: number;
  total: number;
  missed: Word[];
  /** Id kata yang dijawab benar tanpa tebakan untung-untungan; dicoret dari daftar kata sulit. */
  right: string[];
  detail: string;
}

export interface GameProps {
  lang: GameLang;
  pool: Word[];
  /** Kata sulit yang didahulukan; kosong bila tidak dipilih. */
  focus: Word[];
  onFinish: (r: MiniResult) => void;
}

const Frame = createContext<{ paused: boolean; pause: () => void }>({ paused: false, pause: () => {} });
/** Keadaan jeda panggung, untuk game yang berjalan dengan waktu. */
export const usePaused = () => useContext(Frame).paused;

/** Bilah atas semua game: jeda, keterangan game, combo, dan poin. */
export function Hud({ children, score, unit = "poin", combo = 0 }: { children?: React.ReactNode; score: number; unit?: string; combo?: number }) {
  const { pause } = useContext(Frame);
  return (
    <div className="mg-hud">
      <button type="button" className="mg-pause" onClick={pause} aria-label="Jeda">
        <Pause size={20} aria-hidden />
      </button>
      <span className="mg-hud-info">{children}</span>
      {combo > 1 && (
        <span className="mg-combo" key={combo}>
          <Flame size={15} aria-hidden /> ×{combo}
        </span>
      )}
      <span className="mg-score" aria-live="polite">
        <b key={score}>{score}</b> <small>{unit}</small>
      </span>
    </div>
  );
}

/** Hitung mundur satu permainan; berhenti selama dijeda. */
export function useClock(total: number, onEnd: () => void) {
  const paused = usePaused();
  const [left, setLeft] = useState(total);
  const ref = useRef(total);
  const end = useRef(onEnd);
  useEffect(() => {
    end.current = onEnd;
  });
  useEffect(() => {
    if (paused) return;
    let last = performance.now();
    const id = setInterval(() => {
      const now = performance.now();
      ref.current = Math.max(0, ref.current - (now - last));
      last = now;
      setLeft(ref.current);
      if (ref.current > 0) return;
      clearInterval(id);
      end.current();
    }, 100);
    return () => clearInterval(id);
  }, [paused]);
  /** Tambah (atau kurangi) sisa waktu. */
  const add = (ms: number) => {
    ref.current = Math.min(total, Math.max(0, ref.current + ms));
    setLeft(ref.current);
  };
  return { left, add };
}

export function TimeBar({ left, total }: { left: number; total: number }) {
  return (
    <div className="mg-timebar" data-low={left <= 10_000 || undefined} aria-hidden>
      <span style={{ transform: `scaleX(${left / total})` }} />
    </div>
  );
}

/**
 * Panggung layar penuh: hitung mundur 3-2-1, permainan, lalu hasilnya
 * (`result`). Tombol jeda dan Esc membuka lembar jeda.
 */
export function GameStage({ slug, game, note, ready, result, onExit, onRestart, children }: { slug: string; game: MiniGameId; note: string; ready: boolean; result: React.ReactNode; onExit: () => void; onRestart: () => void; children: React.ReactNode }) {
  const g = GAMES[game];
  const [count, setCount] = useState(3);
  const [paused, setPaused] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const resume = useRef<HTMLButtonElement>(null);
  const playing = count === 0 && !result;

  useEffect(() => {
    document.body.dataset.minigame = "";
    box.current?.focus({ preventScroll: true });
    return () => {
      delete document.body.dataset.minigame;
    };
  }, []);

  useEffect(() => {
    if (!ready || count === 0) return;
    sfx.tap();
    const t = setTimeout(() => {
      if (count === 1) sfx.primary();
      setCount(count - 1);
    }, 700);
    return () => clearTimeout(t);
  }, [count, ready]);

  // Tab disembunyikan: jeda otomatis. Esc: jeda, lalu lanjut.
  useEffect(() => {
    if (!playing) return;
    const onHide = () => document.hidden && setPaused(true);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPaused((p) => !p);
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("keydown", onKey);
    };
  }, [playing]);
  useEffect(() => {
    if (paused) resume.current?.focus();
  }, [paused]);

  // Langsung di <body>: pembungkus halaman memakai transform yang mengunci position: fixed.
  return createPortal(
    <div className="mg-stage themed" style={themeVars(themeFor(slug))} data-game={game} ref={box} tabIndex={-1} role="dialog" aria-modal="true" aria-label={g.title}>
      <Scenery game={game} />
      {count > 0 ? (
        <div className="mg-ready">
          <span className="mg-note">{note}</span>
          <h2>{g.title}</h2>
          <p>{g.how}</p>
          <span className="mg-count" key={count} aria-live="assertive">
            {ready ? count : "…"}
          </span>
          <div className="btn-row">
            <button type="button" className="btn" onClick={onExit}>
              Batal
            </button>
            <button type="button" className="btn btn-primary" disabled={!ready} onClick={() => (sfx.primary(), setCount(0))}>
              Langsung mulai
            </button>
          </div>
        </div>
      ) : result ? (
        <div className="mg-body">{result}</div>
      ) : (
        <Frame.Provider value={{ paused, pause: () => (sfx.tap(), setPaused(true)) }}>
          <div className="mg-body" data-paused={paused || undefined} inert={paused}>
            {children}
          </div>
          {paused && (
            <div className="mg-sheet">
              <div className="mg-sheet-card">
                <h2>Dijeda</h2>
                <button type="button" className="btn btn-primary btn-lg" ref={resume} onClick={() => (sfx.primary(), setPaused(false))}>
                  <Play size={20} aria-hidden /> Lanjutkan
                </button>
                <button type="button" className="btn" onClick={onRestart}>
                  <RotateCcw size={18} aria-hidden /> Ulang dari awal
                </button>
                <button type="button" className="btn" onClick={onExit}>
                  <LogOut size={18} aria-hidden /> Keluar
                </button>
              </div>
            </div>
          )}
        </Frame.Provider>
      )}
    </div>,
    document.body,
  );
}

const INK = { stroke: "#1b1f3b", strokeWidth: 2.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** Pemandangan di belakang permainan; warnanya diatur per game di game-hidup.css. */
function Scenery({ game }: { game: MiniGameId }) {
  if (game === "hujan")
    return (
      <div className="mg-scene" aria-hidden>
        <span className="mg-sky" data-t="senja" />
        <span className="mg-sky" data-t="malam">
          {[12, 27, 41, 58, 73, 88].map((x, i) => (
            <i key={x} style={{ left: `${x}%`, top: `${6 + ((i * 7) % 24)}%` }} />
          ))}
        </span>
        <svg className="mg-hills" viewBox="0 0 400 120" preserveAspectRatio="none">
          <path d="M0 60 Q90 10 190 56 T400 40 V120 H0 Z" fill="#7cc97a" {...INK} vectorEffect="non-scaling-stroke" />
          <path d="M0 92 Q110 56 230 88 T400 78 V120 H0 Z" fill="#58b368" {...INK} vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
    );
  if (game === "kolam")
    return (
      <div className="mg-scene" aria-hidden>
        <svg className="mg-seabed" viewBox="0 0 400 110" preserveAspectRatio="xMidYMax slice">
          <path d="M-10 84 Q80 60 180 82 T410 72 V120 H-10 Z" fill="#f3d9a0" {...INK} />
          <path className="mg-weed" d="M46 84 Q34 60 48 42 Q60 24 48 8 Q74 26 62 50 Q54 68 60 84 Z" fill="#2f9e6e" {...INK} />
          <path className="mg-weed" d="M70 84 Q64 66 74 54 Q82 42 76 30 Q94 46 86 62 Q80 74 82 84 Z" fill="#46b883" {...INK} />
          <path className="mg-weed" d="M340 80 Q328 58 342 40 Q352 26 344 12 Q368 30 356 52 Q350 66 354 80 Z" fill="#2f9e6e" {...INK} />
          <path d="M292 82 Q290 62 308 62 Q328 60 328 80 Z" fill="#aab3cc" {...INK} />
        </svg>
        {[8, 22, 37, 55, 69, 84, 94].map((x, i) => (
          <i key={x} className="mg-bubble" style={{ left: `${x}%`, animationDelay: `${-i * 1.7}s`, width: 8 + (i % 3) * 6, height: 8 + (i % 3) * 6 }} />
        ))}
      </div>
    );
  return <div className="mg-scene" aria-hidden />;
}
