"use client";

import { useEffect } from "react";
import { Play, Square } from "lucide-react";
import { useTour, type TourStop } from "./useTour";

/** Tombol "Putar semua" di halaman satu kata. Baris yang sedang berbunyi (data-tour) ikut menyala. */
export function PlayAll({ stops }: { stops: TourStop[] }) {
  const { at, on, run, stop } = useTour();

  useEffect(() => {
    if (!at) return;
    const row = document.querySelector<HTMLElement>(`[data-tour="${at}"]`);
    if (!row) return;
    row.dataset.on = "";
    return () => {
      delete row.dataset.on;
    };
  }, [at]);

  // Mengetuk suara satu bahasa mengakhiri putaran, supaya tidak saling memotong.
  useEffect(() => {
    if (!on) return;
    const tap = (e: MouseEvent) => (e.target as Element | null)?.closest?.(".speak") && stop();
    document.addEventListener("click", tap, true);
    return () => document.removeEventListener("click", tap, true);
  }, [on, stop]);

  return (
    <button type="button" className="btn btn-sm tour-btn" onClick={() => (on ? stop() : run(stops))}>
      {on ? <Square size={16} fill="currentColor" aria-hidden /> : <Play size={16} fill="currentColor" aria-hidden />}
      {on ? "Berhenti" : `Putar ${stops.length} bahasa`}
    </button>
  );
}
