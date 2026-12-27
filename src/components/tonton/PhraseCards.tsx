"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw, Volume2 } from "lucide-react";
import type { MediaExpression } from "@/data/media";
import type { WriteLang } from "@/components/menulis/text";
import { Fill } from "@/components/progress/Fill";
import { calm } from "@/components/lesson/lessonFx";
import { sfx } from "@/lib/sfx";
import { speak, stopSpeaking } from "@/lib/speech";
import { sayOf } from "./questions";

/** Kartu ungkapan: depan kalimatnya, belakang artinya. Ketuk untuk mendengar dan membalik. */
export function PhraseCards({ list, lang, onDone, next }: { list: MediaExpression[]; lang: WriteLang; onDone: () => number; next: React.ReactNode }) {
  const [up, setUp] = useState<string[]>([]);
  const [seen, setSeen] = useState<string[]>([]);
  const [xp, setXp] = useState<number | null>(null);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => () => stopSpeaking(), []);
  useEffect(() => {
    if (xp !== null) end.current?.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" });
  }, [xp]);

  const flip = (e: MediaExpression) => {
    sfx.tap();
    if (up.includes(e.text)) return setUp(up.filter((x) => x !== e.text));
    setUp([...up, e.text]);
    speak(sayOf(e), lang.tts);
    if (seen.includes(e.text)) return;
    setSeen([...seen, e.text]);
    if (seen.length + 1 === list.length) {
      setXp(onDone());
      sfx.done();
    }
  };

  return (
    <div className="mn-stage">
      <p className="mn-lead">Tebak dulu artinya, lalu ketuk kartunya untuk mendengar dan membaliknya.</p>
      <div className="mn-count">
        <Fill value={seen.length} max={list.length} />
        <span className="small">
          {seen.length}/{list.length} dibuka
        </span>
      </div>
      <ul className="tn-cards">
        {list.map((e) => {
          const open = up.includes(e.text);
          return (
            <li key={e.text} data-open={open || undefined}>
              <button type="button" className="tn-flip" aria-expanded={open} onClick={() => flip(e)}>
                <span className="tn-side" aria-hidden={open}>
                  <span className="tn-say" lang={lang.tts} dir={lang.dir}>
                    {e.text}
                  </span>
                  {e.roman && <small>{e.roman}</small>}
                </span>
                <span className="tn-side tn-behind" aria-hidden={!open}>
                  <strong>{e.meaning}</strong>
                  {e.note && <small>{e.note}</small>}
                </span>
              </button>
              <button type="button" className="speak" onClick={() => speak(sayOf(e), lang.tts)} aria-label={`Dengarkan: ${sayOf(e)}`}>
                <Volume2 size={18} strokeWidth={1.75} />
              </button>
            </li>
          );
        })}
      </ul>
      {xp !== null && (
        <section className="mn-result tn-result" role="status" ref={end}>
          <div>
            <strong>Semua ungkapan sudah kamu buka.</strong> {xp > 0 && <span className="xp-chip">+{xp} XP</span>}
            <p className="small">Coba kuisnya selagi masih ingat.</p>
          </div>
          <div className="btn-row">
            {next}
            <button type="button" className="btn" onClick={() => (sfx.tap(), setUp([]))}>
              <RotateCcw size={16} aria-hidden /> Tutup semua kartu
            </button>
          </div>
        </section>
      )}
    </div>
  );
}

