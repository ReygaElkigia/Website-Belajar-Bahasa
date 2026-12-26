"use client";

import { useEffect, useRef, useState } from "react";
import { Eye, EyeOff, Pause, Play, Volume2 } from "lucide-react";
import { Baca, NoteText } from "@/components/Term";
import { calm } from "@/components/lesson/lessonFx";
import { voiceOf, type Item } from "@/lib/lessons";
import { usePlayList } from "@/lib/usePlayList";

/** Yang dibacakan: bentuk pertama bila satu kata punya beberapa bentuk ("a / b"). */
export const sayItem = (it: Item) => voiceOf(it).split(" / ")[0];

/** Kosakata atau frasa satu bab: kartu yang diketuk untuk didengar, artinya bisa ditutup. */
export function BookTerms({ items, tts, dir, wide }: { items: Item[]; tts: string; dir: "ltr" | "rtl"; wide?: boolean }) {
  const { on, all, play, halt } = usePlayList(items.map(sayItem), tts);
  const [veil, setVeil] = useState(false);
  const [seen, setSeen] = useState<Set<string>>(new Set());
  const list = useRef<HTMLUListElement>(null);

  // Saat dibacakan berurutan, kartu yang berbunyi selalu terlihat.
  useEffect(() => {
    if (all && on !== null) list.current?.children[on]?.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" });
  }, [all, on]);

  return (
    <div className="wr">
      <div className="gt-bar">
        <button type="button" className="btn btn-sm" onClick={() => (all ? halt() : play(0, true))}>
          {all ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />} {all ? "Hentikan" : "Dengarkan semua"}
        </button>
        <button
          type="button"
          className="btn btn-sm btn-quiet"
          aria-pressed={veil}
          onClick={() => {
            setVeil(!veil);
            setSeen(new Set());
          }}
        >
          {veil ? <Eye size={16} aria-hidden /> : <EyeOff size={16} aria-hidden />} {veil ? "Tampilkan arti" : "Tebak artinya"}
        </button>
      </div>
      <ul className="bk-terms" ref={list} data-wide={wide || undefined} data-live={all || undefined}>
        {items.map((it, i) => {
          const hidden = veil && !seen.has(it.id);
          return (
            <li key={it.id}>
              <button
                type="button"
                className="bk-term"
                data-on={on === i || undefined}
                onClick={() => {
                  play(i, false);
                  if (hidden) setSeen(new Set(seen).add(it.id));
                }}
              >
                <span className="bk-term-top">
                  <span className="bk-word" lang={tts} dir={dir}>
                    {it.word}
                  </span>
                  <Volume2 size={18} aria-hidden />
                </span>
                {it.roman && <span className="term-roman">{it.roman}</span>}
                {it.baca && <Baca text={it.baca} />}
                {hidden ? (
                  <span className="bk-veil">Lihat arti</span>
                ) : (
                  <span className="bk-mean">
                    <b>{it.meaning}</b> {it.pos && <span className="pos">{it.pos}</span>}
                    {it.note && <NoteText note={it.note} />}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
