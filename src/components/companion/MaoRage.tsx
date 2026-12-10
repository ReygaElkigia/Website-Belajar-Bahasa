"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { maoSay } from "@/lib/maoVoice";
import { duckMusic } from "@/lib/audio";
import { MaoLive2D } from "../mao/MaoLive2D";
import type { TuuMood } from "./TuuSprite";

/**
 * Telur paskah: Ikana yang terus dicolek sampai marah sekali dua kali berturut-turut
 * melompat ke layar penuh dan mengomel. Tiap baris omelan punya rekaman Jepangnya
 * sendiri (maoSay "scold", berurutan) dan terjemahan di bawahnya.
 * Kanvas Live2D pindah ke sini karena slot ini prioritasnya tertinggi (lib/maoStage),
 * lalu kembali ke pojok saat omelan selesai.
 */
const SCRIPT: { jp: string; text: string; mood: TuuMood; ms: number; shake?: boolean }[] = [
  { jp: "あのねぇっ！", text: "Dengar, ya! Dari tadi kamu colek-colek aku teruuus!", mood: "furious", ms: 3400, shake: true },
  { jp: "痛いってばぁ！", text: "Itu sakit, tahu! Aku ini pemandu belajarmu, bukan mainan!", mood: "furious", ms: 3600, shake: true },
  { jp: "怒るよっ", text: "Kalau ada waktu buat mencolekku, pakai buat menghafal kosakata!", mood: "angry", ms: 3800 },
  { jp: "ったくもう！", text: "Ya ampun... dasar murid bandel.", mood: "pout", ms: 3000 },
  { jp: "もう知らないからね！", text: "Sudah! Aku kembali ke pojok. Awas kalau diulangi!", mood: "angry", ms: 3200 },
];

export function MaoRage({ onDone }: { onDone: (apologized: boolean) => void }) {
  const [step, setStep] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const done = useRef(onDone);
  done.current = onDone;
  const ended = useRef(false);
  const voiced = useRef(-1);
  const voiceMs = useRef(0);

  /** Tutup dengan animasi keluar singkat. */
  const finish = (apologized: boolean) => {
    if (ended.current) return;
    ended.current = true;
    setLeaving(true);
    window.setTimeout(() => done.current(apologized), 320);
  };
  const finishRef = useRef(finish);
  finishRef.current = finish;

  // Baris demi baris: suara, terjemahan, lalu lanjut.
  useEffect(() => {
    const line = SCRIPT[step];
    if (!line) {
      finishRef.current(false);
      return;
    }
    // Sekali per baris, walau efek dijalankan ulang (Strict Mode).
    if (voiced.current < step) {
      voiced.current = step;
      voiceMs.current = maoSay("scold", { variant: step + 1, delay: step === 0 ? 0.25 : 0 });
    }
    const ms = Math.max(line.ms, voiceMs.current + 900);
    duckMusic(ms);
    const id = window.setTimeout(() => setStep((s) => s + 1), ms);
    return () => window.clearTimeout(id);
  }, [step]);

  // Dialog modal: fokus ke tombol maaf, Esc juga berarti minta maaf, halaman tidak ikut tergulir.
  useEffect(() => {
    btn.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") finishRef.current(true);
      if (e.key === "Tab") {
        e.preventDefault();
        btn.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      html.style.overflow = prev;
    };
  }, []);

  const line = SCRIPT[Math.min(step, SCRIPT.length - 1)];

  return createPortal(
    <div className="mao-rage" data-leaving={leaving || undefined} role="dialog" aria-modal="true" aria-label="Ikana sedang mengomel">
      <div className="mao-rage-lines" aria-hidden />
      <div className="mao-rage-stage" data-shake={line.shake || undefined}>
        <MaoLive2D mood={line.mood} priority={9} className="mao-rage-model" />
        {line.mood !== "pout" && <AngerMark big={line.mood === "furious"} />}
      </div>
      <div className="mao-rage-talk" aria-live="assertive">
        <p className="mao-rage-name">Ikana</p>
        <p className="mao-rage-jp" lang="ja" key={`jp${step}`}>
          {line.jp}
        </p>
        <p className="mao-rage-text" key={`id${step}`}>
          {line.text}
        </p>
        <div className="mao-rage-foot">
          <span className="mao-rage-dots" aria-hidden>
            {SCRIPT.map((_, i) => (
              <i key={i} data-on={i <= step || undefined} />
            ))}
          </span>
          <button ref={btn} type="button" className="btn btn-primary mao-rage-sorry" onClick={() => finish(true)}>
            Maaf, Ikana…
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

/** Tanda urat marah ala anime di dekat kepala Ikana. */
export function AngerMark({ big }: { big: boolean }) {
  return (
    <svg className={`mao-anger${big ? " is-big" : ""}`} viewBox="0 0 40 40" aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round">
        <path d="M4 15 Q15 15 15 4" />
        <path d="M25 4 Q25 15 36 15" />
        <path d="M36 25 Q25 25 25 36" />
        <path d="M15 36 Q15 25 4 25" />
      </g>
    </svg>
  );
}
