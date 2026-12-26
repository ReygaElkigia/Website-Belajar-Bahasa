"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import Link from "@/components/Link";
import { useProgress } from "@/lib/progress";
import { useWordCards, wordCardsFor } from "@/lib/wordScores";

/** Ringkasan ulangan di halaman Kosakata: kata hafal yang jatuh tempo per tingkat. */
export function WordReviewSummary({ slug }: { slug: string }) {
  const cards = useWordCards();
  const progress = useProgress();
  const [now] = useState(() => Date.now());
  const boxes = progress.cards[slug] ?? {};
  const all = wordCardsFor(cards, slug, boxes, false, now);
  if (!all.length) return null;
  const due = wordCardsFor(cards, slug, boxes, true, now);
  const byLevel = new Map<string, { label: string; n: number }>();
  for (const c of due) {
    const x = byLevel.get(c.lv) ?? { label: c.label, n: 0 };
    x.n++;
    byLevel.set(c.lv, x);
  }
  const base = `/bahasa/${slug}/kosakata/`;

  return (
    <div className="wl-due wl-due-summary" role="status">
      <RotateCcw size={20} aria-hidden />
      <div>
        {due.length ? (
          <>
            <p>
              <strong>{due.length} kata hafal</strong> waktunya diulang. Pilih tingkatnya, atau ulangi semuanya sekaligus di Arena kartu.
            </p>
            <div className="chips">
              {[...byLevel].map(([lv, x]) => (
                <Link key={lv} className="chip" href={`${base}${lv}/?tema=ulang`}>
                  {x.label}: {x.n} kata
                </Link>
              ))}
            </div>
          </>
        ) : (
          <p>
            <strong>{all.length} kata hafal</strong> sedang dijadwalkan ulang. Belum ada yang perlu diulang hari ini.
          </p>
        )}
      </div>
      <Link className="btn btn-sm" href={`/latihan/?bahasa=${slug}`}>
        Buka Arena kartu
      </Link>
    </div>
  );
}
