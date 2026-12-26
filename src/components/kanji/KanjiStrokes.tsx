"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { sfx } from "@/lib/sfx";

const START = /^M\s*(-?[\d.]+)[\s,]*(-?[\d.]+)/i;

/** Titik awal goresan, dari perintah M di depan jalurnya. */
export function startOf(path: string): [number, number] {
  const m = START.exec(path);
  return m ? [Number(m[1]), Number(m[2])] : [0, 0];
}

/** Kotak latihan bergaris bantu seperti buku tulis kanji. */
export const Guides = () => <path className="kj-guide" d="M54.5 0V109M0 54.5H109" />;

/**
 * Urutan goresan dari KanjiVG: kanji menulis dirinya sendiri. Kotak kecil di
 * bawahnya satu per langkah; ketuk satu untuk melihat goresan itu ditulis.
 */
export function KanjiStrokes({ paths, kanji }: { paths: string[]; kanji: string }) {
  // step null = seluruh kanji ditulis dari awal; angka = hanya goresan itu yang bergerak.
  const [play, setPlay] = useState<{ step: number | null; run: number }>({ step: null, run: 0 });
  const pace = Math.min(0.6, 6 / paths.length);
  const all = play.step === null;
  const shown = all ? paths : paths.slice(0, play.step! + 1);
  const go = (step: number | null) => {
    sfx.tap();
    setPlay((p) => ({ step, run: p.run + 1 }));
  };
  return (
    <div className="kh-strokes">
      <div className="kh-box">
        <svg key={play.run} viewBox="0 0 109 109" role="img" aria-label={`Urutan goresan ${kanji}, ${paths.length} goresan`}>
          <Guides />
          {paths.map((d, i) => (
            <path key={`g${i}`} className="kj-ghost" d={d} />
          ))}
          {shown.map((d, i) =>
            all || i === play.step ? (
              <path
                key={i}
                className="kj-ink"
                data-now={!all || undefined}
                d={d}
                pathLength={1}
                style={all ? { animationDelay: `${0.3 + i * pace}s`, animationDuration: `${pace * 0.9}s` } : { animationDelay: "0.1s", animationDuration: "0.7s" }}
              />
            ) : (
              <path key={i} className="kh-inked" d={d} />
            ),
          )}
          {!all && <Dot path={paths[play.step!]} n={play.step! + 1} />}
        </svg>
        <button type="button" className="kh-replay" onClick={() => go(null)} aria-label="Putar ulang semua goresan" title="Putar ulang">
          <RotateCcw size={18} aria-hidden />
        </button>
      </div>
      <ol className="kh-frames" aria-label="Langkah goresan">
        {paths.map((_, n) => (
          <li key={n}>
            <button type="button" onClick={() => go(n)} aria-pressed={play.step === n} aria-label={`Lihat goresan ke-${n + 1}`}>
              <svg viewBox="0 0 109 109" aria-hidden>
                {paths.slice(0, n + 1).map((d, i) => (
                  <path key={i} d={d} className={i === n ? "kj-frame-now" : "kj-frame-done"} />
                ))}
              </svg>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Lingkaran bernomor di awal goresan. */
export function Dot({ path, n }: { path: string; n: number }) {
  const [x, y] = startOf(path);
  return (
    <g className="kh-dot" aria-hidden>
      <circle cx={x} cy={y} r={5.2} />
      <text x={x} y={y + 2.5} fontSize={7} textAnchor="middle">
        {n}
      </text>
    </g>
  );
}
