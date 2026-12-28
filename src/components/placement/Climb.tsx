"use client";

import { useEffect, useState } from "react";
import { Check, Flag, X } from "lucide-react";
import { TuuSprite, type TuuMood } from "@/components/companion/TuuSprite";

/** Letak enam pos di gambar gunung (viewBox 0 -24 360 324), dari kaki sampai puncak. */
const CAMPS: [number, number][] = [
  [56, 268],
  [192, 256],
  [122, 206],
  [240, 180],
  [184, 136],
  [197, 84],
];
const TRAIL = ["M56 268Q130 288 192 256", "M192 256Q168 218 122 206", "M122 206Q184 216 240 180", "M240 180Q232 146 184 136", "M184 136Q214 118 197 84"];
const pct = ([x, y]: [number, number]) => ({ left: `${(x / 360) * 100}%`, top: `${((y + 24) / 324) * 100}%` });

/** Gunung dengan satu pos per level. Ikana berdiri di pos `at` dan berpindah saat nilainya berubah. */
export function Climb({
  levels,
  climb,
  at,
  from = at,
  top = -1,
  mood = "happy",
  size = 74,
}: {
  levels: string[];
  climb: Record<number, "pass" | "fail">;
  /** Pos tempat Ikana berdiri; -1 di kaki gunung. */
  at: number;
  /** Pos asal bila Ikana berjalan ke `at` saat gambarnya tampil. */
  from?: number;
  /** Pos tertinggi yang sudah dilewati. */
  top?: number;
  mood?: TuuMood;
  size?: number;
}) {
  const [arrived, setArrived] = useState(from === at);
  useEffect(() => {
    const t = window.setTimeout(() => setArrived(true), 450);
    return () => window.clearTimeout(t);
  }, []);
  const here = arrived ? at : from;
  const spot = here < 0 ? pct([22, 284]) : pct(CAMPS[here]);
  const label = levels.map((l, i) => `${l} ${climb[i] === "fail" ? "belum lewat" : i <= top ? "lewat" : "belum dicoba"}`).join(", ");
  return (
    <div className="pt-climb" role="img" aria-label={`Peta pendakian: ${label}`}>
      <svg viewBox="0 -24 360 324" aria-hidden>
        <path className="pt-far" d="M0 226L48 150L84 188L122 128L170 210L262 120L300 168L334 138L360 176V300H0Z" />
        <path className="pt-peak" d="M4 300L58 226L84 236L122 166L142 176L197 52L240 128L256 118L306 210L324 204L358 300Z" />
        <path className="pt-snow" d="M197 52L240 128L225 119L211 134L196 118L181 133L165 121Z" />
        {TRAIL.map((d, i) => (
          <path key={d} className="pt-trail" d={d} pathLength={1} data-on={i < top || undefined} />
        ))}
      </svg>
      {levels.map((l, i) => (
        <span key={l} className="pt-camp" style={pct(CAMPS[i])} data-state={climb[i] === "fail" ? "fail" : i <= top ? "pass" : undefined} data-at={i === at || undefined}>
          {l}
          {climb[i] === "fail" ? <X size={13} strokeWidth={4} /> : i <= top ? <Check size={13} strokeWidth={4} /> : i === levels.length - 1 ? <Flag size={12} strokeWidth={3} /> : null}
        </span>
      ))}
      <span className="pt-hiker" style={spot}>
        <TuuSprite mood={mood} size={size} />
      </span>
    </div>
  );
}
