"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { sfx } from "@/lib/sfx";

export const CLIP_STEPS = [
  { id: "dengar", title: "Dengar tanpa teks", about: "Tonton sekali tanpa subtitle. Tangkap suasana dan kata yang sudah kamu kenal." },
  { id: "baca", title: "Baca dalam bahasa aslinya", about: "Nyalakan subtitle bahasa yang kamu pelajari lewat tombol CC, bukan subtitle Indonesia." },
  { id: "tiru", title: "Tirukan", about: "Pakai jeda otomatis. Ucapkan ulang tiap potongan dengan nada dan kecepatan yang sama." },
  { id: "ulang", title: "Ulangi besok", about: "Klip yang sama terasa jauh lebih mudah di tontonan ketiga." },
];

/** Empat langkah menonton; yang sedang dikerjakan terbuka. */
export function ClipSteps({ done, onStep, next }: { done: Record<string, number>; onStep: (step: string) => number; next?: React.ReactNode }) {
  const [xp, setXp] = useState(0);
  const now = CLIP_STEPS.findIndex((s) => done[s.id] === undefined);
  return (
    <section className="tn-steps">
      <h2>Cara menontonnya</h2>
      <ol>
        {CLIP_STEPS.map((s, i) => {
          const ok = done[s.id] !== undefined;
          return (
            <li key={s.id} data-state={ok ? "done" : i === now ? "now" : undefined}>
              <span className="tn-num" aria-hidden>
                {ok ? <Check size={18} strokeWidth={3} /> : i + 1}
              </span>
              <div>
                <strong>
                  {s.title}
                  {ok && <span className="sr-only"> (selesai)</span>}
                </strong>
                {(i === now || now === -1) && <p className="small">{s.about}</p>}
                {i === now && (
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => {
                      sfx.right();
                      setXp(onStep(s.id));
                    }}
                  >
                    <Check size={16} aria-hidden /> Sudah
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      <p role="status" className="small">
        {xp > 0 && <span className="xp-chip">+{xp} XP</span>}
        {now === -1 && " Keempat langkahnya selesai."}
      </p>
      {now === -1 && next && <div className="btn-row">{next}</div>}
    </section>
  );
}
