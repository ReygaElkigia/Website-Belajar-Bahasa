"use client";

import { useEffect, useRef, useState } from "react";
import { sfx } from "@/lib/sfx";

/** Aba-aba 3, 2, 1 sebelum waktu berjalan. Ketuk untuk melewati. */
export function Ready({ onGo }: { onGo: () => void }) {
  const [n, setN] = useState(3);
  const go = useRef(onGo);
  useEffect(() => {
    go.current = onGo;
  });
  useEffect(() => {
    const t = window.setTimeout(() => (n > 1 ? setN(n - 1) : go.current()), 650);
    sfx.tap();
    return () => window.clearTimeout(t);
  }, [n]);
  return (
    <button type="button" className="cg-ready" onClick={() => go.current()}>
      <span className="cg-ready-n" key={n} aria-live="assertive">
        {n}
      </span>
      <span className="small muted">Siap-siap. Ketuk untuk langsung mulai.</span>
    </button>
  );
}
