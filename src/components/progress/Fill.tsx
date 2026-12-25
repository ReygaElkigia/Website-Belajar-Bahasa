"use client";

import { useSeen } from "@/lib/useSeen";

/** Bilah kemajuan yang terisi saat pertama kali terlihat. */
export function Fill({ value, max = 100 }: { value: number; max?: number }) {
  const [ref, seen] = useSeen<HTMLSpanElement>(1);
  const pct = max > 0 ? Math.max(0, Math.min(100, (value / max) * 100)) : 0;
  return (
    <span ref={ref} className="pg-fill" aria-hidden>
      <i style={{ width: seen ? `${pct}%` : 0 }} />
    </span>
  );
}
