"use client";

import { useEffect, useRef } from "react";

/** Perilaku panggung layar penuh: menu disembunyikan, fokus masuk ke panggung, dan Esc menutupnya. */
export function useRoom(onExit: () => void) {
  const box = useRef<HTMLDivElement>(null);
  const exit = useRef(onExit);
  useEffect(() => {
    exit.current = onExit;
  });
  useEffect(() => {
    document.body.dataset.minigame = "";
    box.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && exit.current();
    window.addEventListener("keydown", onKey);
    return () => {
      delete document.body.dataset.minigame;
      window.removeEventListener("keydown", onKey);
    };
  }, []);
  return box;
}
