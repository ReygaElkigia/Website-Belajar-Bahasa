"use client";

import { useEffect, useState } from "react";
import { calm } from "@/components/lesson/lessonFx";

/** Angka yang menghitung naik sampai `to` begitu `go` bernilai true. */
export function useCount(to: number, go = true, ms = 1100) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!go) return;
    if (calm()) {
      setN(to);
      return;
    }
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.max(0, Math.min(1, (now - t0) / ms));
      setN(Math.round(to * (1 - (1 - t) ** 3)));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    // Di tab latar gambar bisa tertahan; angka akhirnya tetap harus benar.
    const end = window.setTimeout(() => setN(to), ms + 200);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(end);
    };
  }, [to, go, ms]);
  return n;
}
