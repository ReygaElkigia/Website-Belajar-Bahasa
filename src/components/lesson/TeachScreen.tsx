"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, GraduationCap, Volume2, X } from "lucide-react";
import type { TeachSlide } from "@/data/languageIntro";
import { MaoLive2D } from "../mao/MaoLive2D";
import { maoMouth, maoMouthStop } from "@/lib/maoVoice";
import { speak, stopSpeaking } from "@/lib/speech";
import { sfx } from "@/lib/sfx";
import { CoachBoard } from "./CoachBoard";

/** Kecepatan teks penjelasan muncul (huruf per detik). */
const CPS = 75;

/**
 * Penjelasan bergaya guru les: Ikana berbicara (mulutnya bergerak selama teks
 * muncul), satu slide per gagasan, dengan contoh yang bisa didengar. Dipakai
 * pelajaran Pengantar unit, pelajaran Mengenal bahasa, dan latihan tata
 * bahasa yang dibuka dari Jalur.
 */
export function TeachScreen({
  slides,
  tts,
  dir,
  narrow,
  share = 0.35,
  doneLabel,
  onDone,
  onLeave,
}: {
  slides: TeachSlide[];
  tts: string;
  dir?: string;
  narrow: boolean;
  /** Bagian bilah progres yang dipakai penjelasan (sisanya untuk soal). */
  share?: number;
  doneLabel: string;
  onDone: () => void;
  onLeave: () => void;
}) {
  const [i, setI] = useState(0);
  const slide = slides[i];
  const full = slide.say;
  const [shown, setShown] = useState(0);
  const typing = shown < full.length;
  /** Waktu mulai teks muncul; dimundurkan jauh saat pengguna ingin langsung membaca semuanya. */
  const t0 = useRef(0);

  // Teks muncul bertahap sambil Ikana "berbicara"; tanpa animasi bila pengguna memintanya.
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) {
      setShown(full.length);
      return;
    }
    setShown(0);
    const ms = (full.length / CPS) * 1000;
    maoMouth(ms);
    t0.current = performance.now();
    const id = window.setInterval(() => {
      const n = Math.min(full.length, Math.round(((performance.now() - t0.current) / 1000) * CPS));
      setShown(n);
      if (n >= full.length) window.clearInterval(id);
    }, 30);
    return () => {
      window.clearInterval(id);
      maoMouthStop();
    };
  }, [full]);

  useEffect(() => () => stopSpeaking(), []);

  const reveal = useCallback(() => {
    t0.current = -1e9;
    setShown(full.length);
    maoMouthStop();
  }, [full]);

  const go = useCallback(
    (d: number) => {
      stopSpeaking();
      maoMouthStop();
      if (d > 0 && i >= slides.length - 1) {
        onDone();
        return;
      }
      sfx.tap();
      setI((k) => Math.max(0, Math.min(slides.length - 1, k + d)));
    },
    [i, slides.length, onDone],
  );

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el?.tagName === "BUTTON" && e.key === "Enter") return;
      if (e.key === "Enter" || e.key === "ArrowRight") {
        e.preventDefault();
        go(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(-1);
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [go]);

  const paras = useMemo(() => full.slice(0, shown).split("\n\n"), [full, shown]);
  const mood = typing ? (slide.mood === "think" || slide.mood === "focus" ? slide.mood : "happy") : (slide.mood ?? "happy");
  const last = i === slides.length - 1;
  const pct = Math.round(((i + 1) / slides.length) * share * 100);

  return (
    <div className="lesson lesson-learn lesson-teach">
      <header className="lesson-top">
        <button type="button" className="icon-btn" onClick={onLeave} aria-label="Keluar dari pelajaran">
          <X size={24} />
        </button>
        <div className="lesson-bar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Progres pelajaran">
          <i style={{ width: `${Math.max(4, pct)}%` }} />
        </div>
      </header>

      <main className="lesson-body">
        {narrow && <MaoLive2D mood={mood} className="lesson-buddy" />}
        <div className="lesson-stage">
          <div className="ex teach" key={i}>
            <span className="ex-badge">
              <GraduationCap size={12} aria-hidden /> {slide.kicker}
            </span>
            <h2 className="ex-title">{slide.title}</h2>
            <button type="button" className="teach-bubble" onClick={reveal} aria-label={typing ? "Tampilkan seluruh penjelasan" : undefined} tabIndex={typing ? 0 : -1}>
              <span className="teach-name">Ikana</span>
              {/* Pembaca layar langsung mendapat teks lengkap. */}
              <span className="sr-only">{full}</span>
              <span aria-hidden>
                {paras.map((p, k) => (
                  <span key={k} className="teach-para">
                    {p}
                    {typing && k === paras.length - 1 && <span className="teach-caret" />}
                  </span>
                ))}
              </span>
            </button>
            {!typing && slide.points && (
              <ol className="teach-points">
                {slide.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ol>
            )}
            {!typing && (slide.formula || slide.steps || slide.parse) && <CoachBoard slide={slide} tts={tts} dir={dir} />}
            {!typing && slide.examples && slide.examples.length > 0 && (
              <ul className="learn-list teach-examples" aria-label="Contoh">
                {slide.examples.map((e) => (
                  <li key={e.text}>
                    <button type="button" className="learn-card" onClick={() => speak(e.text, tts)}>
                      <span className="learn-speak" aria-hidden>
                        <Volume2 size={20} />
                      </span>
                      <span className="learn-text">
                        <span className="learn-phrase" lang={tts} dir={dir}>
                          {e.text}
                        </span>
                        {e.roman && <span className="ex-roman">{e.roman}</span>}
                      </span>
                      <span className="learn-meaning">{e.meaning}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </main>

      <footer className="lesson-foot">
        {!narrow && <MaoLive2D mood={mood} className="lesson-mao" />}
        <div className="lesson-foot-inner teach-foot">
          {i > 0 ? (
            <button type="button" className="btn btn-quiet teach-back" onClick={() => go(-1)}>
              <ChevronLeft size={18} aria-hidden /> Kembali
            </button>
          ) : (
            <span className="learn-count">{slides.length > 1 ? `${slides.length} bagian penjelasan` : "Penjelasan singkat"}</span>
          )}
          <span className="teach-dots" aria-hidden>
            {slides.map((s, k) => (
              <i key={k} data-on={k === i || undefined} data-seen={k < i || undefined} />
            ))}
          </span>
          <button type="button" className="btn btn-primary btn-lg lesson-go" onClick={() => go(1)} autoFocus>
            {last ? doneLabel : "Lanjut"}
          </button>
        </div>
      </footer>
    </div>
  );
}
