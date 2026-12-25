"use client";

import { useEffect, useState } from "react";
import { calm } from "@/components/lesson/lessonFx";
import { useSeen } from "@/lib/useSeen";

const COUNT_MS = 1100;

/** Angka yang menghitung naik sampai `to` begitu `go` bernilai true. */
function useCount(to: number, go: boolean) {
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
      const t = Math.min(1, (now - t0) / COUNT_MS);
      setN(Math.round(to * (1 - (1 - t) ** 3)));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    // Di tab latar gambar bisa tertahan; angka akhirnya tetap harus benar.
    const end = window.setTimeout(() => setN(to), COUNT_MS + 200);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(end);
    };
  }, [to, go]);
  return n;
}

/** Cincin skor 0..100 yang terisi saat terlihat. `big` = cincin utama di layar hasil. */
export function ScoreRing({ value, label, big }: { value: number; label: string; big?: boolean }) {
  const [ref, seen] = useSeen<HTMLSpanElement>(0.6);
  const n = useCount(value, seen);
  return (
    <span ref={ref} className="score-ring" data-big={big || undefined} data-tier={value >= 80 ? "high" : value >= 50 ? "mid" : "low"}>
      <svg viewBox="0 0 40 40" aria-hidden>
        <circle cx="20" cy="20" r="17" pathLength="100" />
        {value > 0 && <circle cx="20" cy="20" r="17" pathLength="100" style={{ strokeDashoffset: seen ? 100 - value : 100 }} />}
      </svg>
      <strong aria-hidden>{big ? `${n}%` : n}</strong>
      <span className="sr-only">
        {label}: {value}%
      </span>
    </span>
  );
}
