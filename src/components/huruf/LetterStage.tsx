"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, PenLine, Volume2, X } from "lucide-react";
import type { Glyph as Letter } from "@/data/types";
import type { WriteInfo } from "@/lib/lessons";
import { Glyph, load, type StrokeData } from "@/components/writing/StrokePractice";
import { sayOf } from "./letters";

/** Huruf yang dipilih: goresannya digambar satu per satu, dengan bunyi dan catatannya. */
export function LetterStage({ letter, run, tts, dir, write, playing, onSay, onRedraw, onMove, onClose }: { letter: Letter; run: number; tts: string; dir: "ltr" | "rtl"; write: WriteInfo | null; playing: boolean; onSay: () => void; onRedraw: () => void; onMove: (d: number) => void; onClose: () => void }) {
  const file = write?.files[letter.char];
  const [data, setData] = useState<{ file: string; data: StrokeData } | null>(null);
  useEffect(() => {
    if (!file) return;
    let live = true;
    load(file)
      .then((d) => live && setData({ file, data: d }))
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [file]);
  const strokes = file && data?.file === file ? data.data : null;
  const count = strokes?.chars[letter.char]?.s.length;
  const long = [...letter.char].length > 3;
  return (
    <div className="ls" role="region" aria-label="Huruf yang dipilih">
      <button type="button" className="ls-draw" data-playing={playing || undefined} onClick={onRedraw} aria-label={`Lihat lagi cara menulis ${letter.char}`}>
        {strokes ? (
          <Glyph key={`${letter.char}-${run}`} data={strokes} ch={letter.char} mode="animate" numbers guides={write!.guides} run={run} uid={`ls-${run}`} />
        ) : (
          <span key={`${letter.char}-${run}`} className="ls-font" data-long={long || undefined} data-dir={dir} lang={tts} dir={dir}>
            {letter.char}
          </span>
        )}
      </button>
      <div className="ls-info" key={letter.char}>
        <p className="ls-roman" aria-live="polite">
          <span className="sr-only">{letter.char} dibaca </span>
          {letter.roman}
        </p>
        <p className="ls-note">{[letter.note, count ? `${count} goresan` : ""].filter(Boolean).join(" · ")}</p>
      </div>
      <div className="ls-tools">
        <button type="button" className="icon-btn" onClick={() => onMove(-1)} aria-label="Huruf sebelumnya">
          <ChevronLeft size={22} aria-hidden />
        </button>
        <button type="button" className="btn btn-primary btn-sm" onClick={onSay} aria-label={`Dengarkan ${sayOf(letter)}`}>
          <Volume2 size={18} aria-hidden /> Dengar
        </button>
        {strokes && (
          <button type="button" className="btn btn-sm ls-redraw" onClick={onRedraw}>
            <PenLine size={18} aria-hidden /> <span>Tulis ulang</span>
          </button>
        )}
        <button type="button" className="icon-btn" onClick={() => onMove(1)} aria-label="Huruf berikutnya">
          <ChevronRight size={22} aria-hidden />
        </button>
      </div>
      <button type="button" className="ls-x" onClick={onClose} aria-label="Tutup panel huruf">
        <X size={18} aria-hidden />
      </button>
    </div>
  );
}
