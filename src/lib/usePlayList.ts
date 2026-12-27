"use client";

import { useEffect, useRef, useState } from "react";
import { speak, stopSpeaking } from "@/lib/speech";

/**
 * Membacakan daftar teks: satu baris, atau semuanya berurutan. `on` = baris
 * yang sedang berbunyi, `all` = sedang memutar semuanya. `pitch` = nada tiap baris,
 * `clips` = alamat rekaman yang diputar menggantikan suara bacaan di baris itu.
 */
export function usePlayList(texts: string[], tts: string, slow = false, pitch?: number[], clips?: (string | null)[]) {
  const [on, setOn] = useState<number | null>(null);
  const [all, setAll] = useState(false);
  // Naik setiap ada suara baru: kabar "selesai" dari suara lama diabaikan.
  const turn = useRef(0);
  const timer = useRef(0);
  const tape = useRef<HTMLAudioElement | null>(null);

  const halt = () => {
    turn.current++;
    window.clearTimeout(timer.current);
    tape.current?.pause();
    stopSpeaking();
    setOn(null);
    setAll(false);
  };
  useEffect(
    () => () => {
      if (!turn.current) return;
      turn.current++;
      window.clearTimeout(timer.current);
      tape.current?.pause();
      stopSpeaking();
    },
    [],
  );

  const play = (from: number, rest: boolean) => {
    const mine = ++turn.current;
    window.clearTimeout(timer.current);
    tape.current?.pause();
    setAll(rest);
    const step = (i: number) => {
      if (mine !== turn.current) return;
      if (i >= texts.length || (!rest && i > from)) {
        setOn(null);
        setAll(false);
        return;
      }
      setOn(i);
      const since = Date.now();
      let done = false;
      const after = () => {
        if (done || mine !== turn.current) return;
        done = true;
        window.clearTimeout(timer.current);
        // Perangkat tanpa suara bahasa ini langsung "selesai": beri waktu membaca.
        timer.current = window.setTimeout(() => step(i + 1), rest ? (Date.now() - since < 250 ? 1800 : 450) : 0);
      };
      timer.current = window.setTimeout(after, 5000 + texts[i].length * 260);
      const clip = clips?.[i];
      if (clip) {
        stopSpeaking();
        const a = (tape.current = new Audio(clip));
        a.onended = after;
        a.onerror = after;
        a.play().catch(after);
        return;
      }
      speak(texts[i], tts, { slow, pitch: pitch?.[i], onEnd: after });
    };
    step(from);
  };

  return { on, all, play, halt };
}
