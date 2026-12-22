"use client";

import { useCallback, useState } from "react";
import { speak, stopSpeaking } from "@/lib/speech";

/** Ucapkan satu teks (menghentikan yang sebelumnya) dan ketahui apakah masih berbunyi. */
export function useSay(): [boolean, (text: string, tts: string) => void] {
  const [speaking, setSpeaking] = useState(false);
  const say = useCallback((text: string, tts: string) => {
    stopSpeaking();
    setSpeaking(speak(text, tts, { onEnd: () => setSpeaking(false) }));
  }, []);
  return [speaking, say];
}
