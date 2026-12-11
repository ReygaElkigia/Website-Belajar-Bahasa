"use client";

import { useCallback, useRef, useState } from "react";

export interface Heart {
  id: number;
  x: number;
  d: number;
}

/** Hati kecil yang melayang dari kepala Ikana saat dielus. */
export function useHearts() {
  const id = useRef(0);
  const [hearts, setHearts] = useState<Heart[]>([]);
  const add = useCallback((n: number) => {
    const fresh = Array.from({ length: n }, (_, i) => ({ id: ++id.current, x: 22 + Math.random() * 56, d: i * 0.18 }));
    setHearts((h) => [...h, ...fresh].slice(-8));
    const ids = new Set(fresh.map((h) => h.id));
    window.setTimeout(() => setHearts((h) => h.filter((x) => !ids.has(x.id))), 2000);
  }, []);
  return [hearts, add] as const;
}

export function MaoHearts({ hearts }: { hearts: Heart[] }) {
  if (!hearts.length) return null;
  return (
    <span className="mao-hearts" aria-hidden>
      {hearts.map((h) => (
        <svg key={h.id} viewBox="0 0 24 24" style={{ left: `${h.x}%`, animationDelay: `${h.d}s` }}>
          <path d="M12 21s-7.4-4.5-9.5-9.1C1 8.5 3.1 4.5 6.8 4.5c2.1 0 3.5 1.1 4.2 2.5.7-1.4 2.1-2.5 4.2-2.5 3.7 0 5.8 4 4.3 7.4C19.4 16.5 12 21 12 21z" fill="currentColor" />
        </svg>
      ))}
    </span>
  );
}
