"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { speak, stopSpeaking } from "@/lib/speech";

export interface TourStop {
  slug: string;
  text: string;
  tts: string;
}

/** Jeda antarbahasa, dan batas tunggu bila perangkat tidak mengabari suaranya selesai. */
const GAP = 260;
const STUCK = 6000;

/**
 * Mengucapkan satu kata dalam banyak bahasa berurutan. `at` = bahasa yang sedang
 * berbunyi, `on` = sedang keliling (bukan satu ketukan).
 */
export function useTour() {
  const [at, setAt] = useState<string | null>(null);
  const [on, setOn] = useState(false);
  // Naik setiap kali ada permintaan baru: kabar "selesai" dari suara lama diabaikan.
  const turn = useRef(0);
  const timer = useRef(0);

  const stop = useCallback(() => {
    turn.current++;
    window.clearTimeout(timer.current);
    stopSpeaking();
    setAt(null);
    setOn(false);
  }, []);

  const run = useCallback((stops: TourStop[]) => {
    const mine = ++turn.current;
    const step = (i: number) => {
      window.clearTimeout(timer.current);
      if (mine !== turn.current) return;
      const s = stops[i];
      if (!s) {
        setAt(null);
        setOn(false);
        return;
      }
      setAt(s.slug);
      let done = false;
      const next = () => {
        if (done || mine !== turn.current) return;
        done = true;
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => step(i + 1), i + 1 < stops.length ? GAP : 0);
      };
      timer.current = window.setTimeout(next, STUCK);
      speak(s.text, s.tts, { onEnd: next });
    };
    setOn(stops.length > 1);
    step(0);
  }, []);

  // Pindah halaman atau menutup kartu menghentikan suaranya, tapi hanya suara yang kami mulai.
  useEffect(
    () => () => {
      if (!turn.current) return;
      turn.current++;
      window.clearTimeout(timer.current);
      stopSpeaking();
    },
    [],
  );

  return { at, on, run, stop };
}
