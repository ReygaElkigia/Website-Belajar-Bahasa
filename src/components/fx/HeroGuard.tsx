"use client";

import { useEffect } from "react";

/**
 * Kartu judul yang sudah tergulir keluar layar tidak ikut transisi halaman;
 * kalau ikut, ia tampak jatuh dari atas layar. Diputuskan saat tautan diketuk.
 */
export function HeroGuard() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element | null)?.closest?.("a")) return;
      const card = document.querySelector<HTMLElement>(".hero-card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      const shown = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0);
      card.style.viewTransitionName = shown < Math.min(r.height, window.innerHeight) * 0.5 ? "none" : "";
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
