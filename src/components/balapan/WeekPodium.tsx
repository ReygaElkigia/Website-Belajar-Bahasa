"use client";

import { Crown } from "lucide-react";
import { TuuSprite } from "@/components/companion/TuuSprite";
import { weekLabel, type Race, type Week } from "@/lib/race";

/** Tiga minggu terbaik. Minggu yang diketuk ikut jadi lawan di lintasan. */
export function WeekPodium({ race, chosen, onChoose }: { race: Race; chosen?: string; onChoose: (w: Week) => void }) {
  const top = race.ranked.slice(0, 3);
  return (
    <ol className="bl-podium">
      {[1, 0, 2].map((i) => {
        const w = top[i];
        const me = w?.key === race.now.key;
        const inside = (
          <>
            {i === 0 && <Crown className="bl-crown" size={28} fill="currentColor" aria-hidden />}
            {me && <TuuSprite mood="cheer" size={48} />}
            <strong>{w ? (me ? "Minggu ini" : weekLabel(w.key)) : "Kosong"}</strong>
            <span>{w ? `${w.total.toLocaleString("id-ID")} XP` : "Menunggumu"}</span>
            <b>
              <span className="sr-only">Peringkat </span>
              {i + 1}
            </b>
          </>
        );
        return (
          <li key={i} data-place={i + 1} data-empty={!w || undefined} style={{ "--i": 2 - i } as React.CSSProperties}>
            {w && !me ? (
              <button type="button" aria-pressed={chosen === w.key} onClick={() => onChoose(w)}>
                {inside}
              </button>
            ) : (
              <div>{inside}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
