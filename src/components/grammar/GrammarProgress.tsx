"use client";

import { useEffect, useState } from "react";
import { Timer } from "lucide-react";
import { fmtDuration, useProgress } from "@/lib/progress";

function useMounted() {
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return m;
}

/** Hasil terbaik satu topik: bintang, akurasi, dan waktu tercepat. */
export function GrammarStatus({ slug, id }: { slug: string; id: string }) {
  const p = useProgress();
  const mounted = useMounted();
  const node = mounted ? p.grammar?.[slug]?.[id] : undefined;
  if (!node) return <span className="grammar-status small muted">Belum dilatih</span>;
  return (
    <span className="grammar-status small" data-done aria-label={`Terbaik ${node.best}%, ${node.stars} dari 3 bintang`}>
      <span className="grammar-stars" aria-hidden>
        {[1, 2, 3].map((s) => (
          <span key={s} data-on={s <= node.stars || undefined}>
            ★
          </span>
        ))}
      </span>
      <span>{node.best}%</span>
      {node.ms !== undefined && (
        <span className="grammar-time">
          <Timer size={14} aria-hidden /> {fmtDuration(node.ms)}
        </span>
      )}
    </span>
  );
}
