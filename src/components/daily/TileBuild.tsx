"use client";

import { useRef, useState } from "react";
import { useTileFlight } from "@/components/lesson/lessonFx";
import { sfx } from "@/lib/sfx";
import { noSpaces, wordKey } from "./pieces";

/** Susun ubin kata menjadi kalimat. Setelah diperiksa, kata yang letaknya benar dari depan tetap di tempatnya. */
export function TileBuild({
  answer,
  tiles,
  tts,
  dir,
  locked = false,
  onCheck,
  children,
}: {
  answer: string[];
  tiles: string[];
  tts: string;
  dir: "ltr" | "rtl";
  locked?: boolean;
  onCheck: (ok: boolean, text: string) => void;
  /** Isi di samping tombol Periksa, mis. sisa kesempatan. */
  children?: React.ReactNode;
}) {
  const [chosen, setChosen] = useState<string[]>([]);
  const box = useRef<HTMLDivElement>(null);
  const snap = useTileFlight(box, chosen);
  const tap = (k: string) => {
    sfx.tap();
    snap();
    setChosen((c) => (c.includes(k) ? c.filter((x) => x !== k) : [...c, k]));
  };
  const check = () => {
    const words = chosen.map((k) => tiles[Number(k)]);
    const right = words.map((w, i) => !!answer[i] && wordKey(w) === wordKey(answer[i]));
    const ok = words.length === answer.length && right.every(Boolean);
    const keep = right.indexOf(false) < 0 ? words.length : right.indexOf(false);
    if (!ok) {
      snap();
      setChosen(chosen.slice(0, keep));
    }
    onCheck(ok, words.join(noSpaces(tts) ? "" : " "));
  };
  return (
    <div className="dl-tiles" ref={box}>
      <div className="dl-line" dir={dir} lang={tts} aria-label="Susunanmu">
        {chosen.map((k) => (
          <button key={k} type="button" className="ex-tile" data-tile={k} disabled={locked} onClick={() => tap(k)}>
            {tiles[Number(k)]}
          </button>
        ))}
        {!chosen.length && (
          <span className="dl-line-hint" lang="id" dir="ltr">
            Ketuk kata di bawah secara berurutan
          </span>
        )}
      </div>
      <div className="dl-bank" dir={dir} lang={tts}>
        {tiles.map((t, i) => {
          const k = String(i);
          const used = chosen.includes(k);
          return (
            <button key={k} type="button" className="ex-tile" data-tile={k} data-used={used || undefined} disabled={used || locked} onClick={() => tap(k)}>
              {t}
            </button>
          );
        })}
      </div>
      <div className="dl-check">
        {children}
        <button type="button" className="btn btn-primary" disabled={!chosen.length || locked} onClick={check}>
          Periksa
        </button>
      </div>
    </div>
  );
}
