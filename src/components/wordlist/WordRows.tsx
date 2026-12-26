"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Check, Eye, EyeOff, Pause, Play, Volume2 } from "lucide-react";
import type { ListWord } from "@/data/wordlists/meta";
import { ReportButton } from "@/components/ReportButton";
import { NoteText } from "@/components/Term";
import { burst } from "@/components/lesson/lessonFx";
import { sfx } from "@/lib/sfx";
import { usePlayList } from "@/lib/usePlayList";
import { isWordKnown, markWord, useWordScores, wordKey } from "@/lib/wordScores";
import { readingOf, spoken, toCard, type WordCtx } from "./words";

/** Baris-baris kata: dengar, tandai hafal, laporkan. `tools` = tombol putar semua dan tebak arti. */
export function WordRows({ ctx, words, tools }: { ctx: WordCtx; words: ListWord[]; tools?: boolean }) {
  const { slug, tts, dir } = ctx;
  const scores = useWordScores();
  const path = usePathname();
  const { on, all, play, halt } = usePlayList(words.map(spoken), tts);
  const [veil, setVeil] = useState(false);
  const [seen, setSeen] = useState<Set<string>>(new Set());

  return (
    <div className="wr">
      {tools && (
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
      )}
      <ul className="wl-list">
        {words.map((w, i) => {
          const k = wordKey(slug, w.w);
          const ok = isWordKnown(scores, k);
          return (
            <li key={`${k}|${w.k ?? ""}`} className="wl-row" data-known={ok} data-on={on === i || undefined}>
              <span className="wl-word">
                <span className="wl-w" lang={tts} dir={dir}>
                  {w.w}
                </span>
                <span className="wl-r">{readingOf(w)}</span>
              </span>
              <span className="wl-m">
                {veil && !seen.has(w.w) ? (
                  <button type="button" className="gt-veil" onClick={() => setSeen(new Set(seen).add(w.w))}>
                    Lihat arti
                  </button>
                ) : (
                  <>
                    {w.m}
                    {w.n && <NoteText note={w.n} className="wl-note" />}
                  </>
                )}
              </span>
              <span className="wl-act">
                <button type="button" className="speak" onClick={() => play(i, false)} aria-label={`Dengarkan: ${w.w}`}>
                  <Volume2 size={20} strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  className="wl-known"
                  aria-pressed={ok}
                  aria-label={ok ? `Batalkan tanda hafal: ${w.w}` : `Tandai hafal: ${w.w}`}
                  title={ok ? "Sudah hafal" : "Tandai hafal"}
                  onClick={(e) => {
                    markWord(slug, toCard(ctx, w), !ok);
                    if (ok) return;
                    sfx.sparkle();
                    burst(e.currentTarget, "#2fb36b", 10);
                  }}
                >
                  <Check size={18} aria-hidden />
                </button>
                <ReportButton
                  variant="icon"
                  target={{
                    kind: "kata",
                    lang: slug,
                    ref: `kosakata/${k}`,
                    where: `Kosakata ${ctx.label}`,
                    href: path,
                    text: [w.w, readingOf(w), w.m].filter(Boolean).join(" · "),
                  }}
                />
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
