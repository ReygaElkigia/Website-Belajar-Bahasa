"use client";

import { useEffect, useRef, useState } from "react";
import { stopSpeaking } from "./speech";

interface Rec {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start(): void;
  abort(): void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
}

const ctor = () => {
  const w = window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec };
  return w.SpeechRecognition || w.webkitSpeechRecognition;
};

/** Peramban ini bisa mengenali ucapan? Hanya dipanggil di peramban. */
export const micSupported = () => typeof window !== "undefined" && !!ctor();

const MIC_ERRORS: Record<string, string> = {
  "not-allowed": "Izin mikrofon ditolak. Izinkan mikrofon di pengaturan browser.",
  "no-speech": "Suaramu tidak terdengar. Coba lagi lebih dekat ke mikrofon.",
  network: "Pengenal suara butuh internet. Periksa sambunganmu, lalu coba lagi.",
};

/** Mikrofon peramban: sekali dengar, hasilnya beberapa tebakan ucapan. */
export function useMic(lang: string, onHeard: (guesses: string[]) => void) {
  const [can, setCan] = useState(false);
  const [on, setOn] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const rec = useRef<Rec | null>(null);
  const heard = useRef(onHeard);
  useEffect(() => {
    heard.current = onHeard;
  });
  useEffect(() => {
    setCan(!!ctor());
    return () => rec.current?.abort();
  }, []);

  const start = () => {
    const R = ctor();
    if (!R || on) return;
    stopSpeaking();
    const r = new R();
    r.lang = lang;
    r.interimResults = false;
    r.maxAlternatives = 3;
    r.onresult = (e) => heard.current(Array.from(e.results[0] ?? []).map((a) => a.transcript));
    r.onerror = (e) => {
      if (e.error !== "aborted") setErr(MIC_ERRORS[e.error] ?? "Suara tidak tertangkap. Coba lagi.");
    };
    r.onend = () => setOn(false);
    rec.current = r;
    setErr(null);
    setOn(true);
    try {
      r.start();
    } catch {
      setOn(false);
    }
  };
  return { can, on, err, start, stop: () => rec.current?.abort() };
}
