"use client";

import { useCount } from "@/lib/useCount";
import { useSeen } from "@/lib/useSeen";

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
