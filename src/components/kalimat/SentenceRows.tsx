"use client";

import { useRef, useState } from "react";
import { Check, Eye, EyeOff, Languages, Pause, Play, Snail, Volume2 } from "lucide-react";
import { Words } from "@/components/bacaan/Words";
import { WordPop, type Picked } from "@/components/bacaan/WordPop";
import type { Kalimat } from "@/lib/kalimat";
import { useSentencesDone } from "@/lib/sentenceScores";
import { speak } from "@/lib/speech";
import { usePlayList } from "@/lib/usePlayList";
import { SentenceSource } from "./SentenceText";
import type { SentenceCtx } from "./sentences";

/** Daftar kalimat: dibacakan satu per satu atau semuanya, kata bergaris bisa diketuk artinya. */
export function SentenceRows({ ctx, list, tools }: { ctx: SentenceCtx; list: Kalimat[]; tools?: boolean }) {
  const { slug, tts, dir, hits, gloss } = ctx;
  const done = useSentencesDone(slug);
  const [slow, setSlow] = useState(false);
  const [reading, setReading] = useState(true);
  const [veil, setVeil] = useState(false);
  const [seen, setSeen] = useState<Set<number>>(new Set());
  const [word, setWord] = useState<Picked | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const { on, all, play, halt } = usePlayList(
    list.map((s) => s.t),
    tts,
    slow,
  );
  const hasReading = list.some((s) => s.f || s.r);
  const hasWords = list.some((s) => hits.get(s.id)?.length);

  const tapWord = (el: HTMLElement, id: string, surface: string) => {
    if (word?.el === el) {
      setWord(null);
      return;
    }
    halt();
    setWord({ el, id, surface });
    speak(surface, tts);
  };

  return (
    <div className="ks-read">
      {tools && (
        <div className="ks-tools">
          <button type="button" className="btn btn-sm btn-primary" onClick={() => (all ? halt() : play(0, true))}>
            {all ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />} {all ? "Hentikan" : "Dengarkan semua"}
          </button>
          <button
            type="button"
            className="btn btn-sm"
            aria-pressed={veil}
            onClick={() => {
              setVeil(!veil);
              setSeen(new Set());
            }}
          >
            {veil ? <Eye size={16} aria-hidden /> : <EyeOff size={16} aria-hidden />} {veil ? "Tampilkan arti" : "Tebak artinya"}
          </button>
          <button type="button" className="btn btn-sm btn-quiet reader-toggle" aria-pressed={slow} onClick={() => setSlow(!slow)}>
            <Snail size={16} aria-hidden /> Pelan
          </button>
          {hasReading && (
            <button type="button" className="btn btn-sm btn-quiet reader-toggle" aria-pressed={reading} onClick={() => setReading(!reading)}>
              <Languages size={16} aria-hidden /> Cara baca
            </button>
          )}
        </div>
      )}
      {tools && hasWords && <p className="small muted ks-hint">Ketuk kata bergaris untuk melihat artinya.</p>}
      <div className="reader-page" ref={box}>
        <ul className="gt-examples ks-list" data-live={all || undefined}>
          {list.map((s, i) => (
            <li key={s.id} data-on={on === i || undefined}>
              <button type="button" className="speak" onClick={() => play(i, false)} aria-label={`Dengarkan: ${s.t}`}>
                <Volume2 size={20} strokeWidth={1.75} />
              </button>
              <div>
                <span className="gt-target sentence-text" lang={tts} dir={dir}>
                  <Words text={s.t} hits={hits.get(s.id)} active={word?.el} onTap={tapWord} furigana={reading ? s.f : undefined} />
                </span>
                {reading && s.r && <span className="term-roman">{s.r}</span>}
                {veil && !seen.has(s.id) ? (
                  <button type="button" className="gt-veil" onClick={() => setSeen(new Set(seen).add(s.id))}>
                    Lihat arti
                  </button>
                ) : (
                  <span className="gt-meaning">{s.ind}</span>
                )}
                <SentenceSource s={s} />
              </div>
              {done.includes(s.id) && (
                <span className="ks-ok" title="Pernah kamu jawab benar">
                  <Check size={14} strokeWidth={4} aria-hidden />
                  <span className="sr-only">Pernah dijawab benar</span>
                </span>
              )}
            </li>
          ))}
        </ul>
        {word && gloss[word.id] && <WordPop key={word.id + word.surface} picked={word} gloss={gloss[word.id]} box={box} langSlug={slug} tts={tts} dir={dir} onClose={() => setWord(null)} />}
      </div>
    </div>
  );
}
