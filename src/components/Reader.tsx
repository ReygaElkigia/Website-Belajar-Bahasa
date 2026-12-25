"use client";

import { useEffect, useRef, useState } from "react";
import { Eye, EyeOff, Languages, Pause, Play, Snail, Volume2 } from "lucide-react";
import { preloadNativeAudio, speak, stopSpeaking } from "@/lib/speech";
import type { Gloss, StoryHit } from "@/lib/storyWords";
import type { Reading } from "@/data/readings";
import { calm } from "./lesson/lessonFx";
import { StoryQuiz } from "./bacaan/StoryQuiz";
import { WordPop, type Picked } from "./bacaan/WordPop";

interface Props {
  reading: Reading;
  langSlug: string;
  tts: string;
  dir: "ltr" | "rtl";
  /** Kata kamus di tiap kalimat (lib/storyWords.ts): bisa diketuk artinya. */
  hits?: StoryHit[];
  gloss?: Record<string, Gloss>;
  /** Tampil di layar hasil, mis. tautan ke cerita berikutnya. */
  next?: React.ReactNode;
}

/** Jeda antarkalimat. */
const GAP = 350;
/** Perangkat tanpa suara bahasa ini langsung "selesai": beri waktu membaca kalimatnya. */
const NO_VOICE = 2200;

/**
 * Pembaca cerita bertingkat: dengarkan per kalimat atau seluruhnya, ketuk kata
 * atau kalimat untuk artinya, lalu jawab soal pemahaman.
 */
export function Reader({ reading, langSlug, tts, dir, hits, gloss, next }: Props) {
  const lines = reading.sentences;
  const hasRoman = lines.some((s) => s.roman);
  const speakers = [...new Set(lines.map((x) => x.speaker))];
  const [showRoman, setShowRoman] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [slow, setSlow] = useState(false);
  const [opened, setOpened] = useState<Set<number>>(new Set());
  const [playing, setPlaying] = useState<number | null>(null);
  const [live, setLive] = useState(false);
  const [flash, setFlash] = useState<number | null>(null);
  const [word, setWord] = useState<Picked | null>(null);
  const lineRefs = useRef<(HTMLLIElement | null)[]>([]);
  const text = useRef<HTMLDivElement>(null);
  // Naik setiap ada suara baru: kabar "selesai" dari suara lama diabaikan.
  const turn = useRef(0);
  const timer = useRef(0);

  useEffect(() => preloadNativeAudio(tts), [tts]);
  useEffect(
    () => () => {
      if (!turn.current) return;
      turn.current++;
      window.clearTimeout(timer.current);
      stopSpeaking();
    },
    [],
  );

  const stop = () => {
    turn.current++;
    window.clearTimeout(timer.current);
    stopSpeaking();
    setPlaying(null);
    setLive(false);
  };

  /** Bacakan mulai kalimat ke-i; `one` = kalimat itu saja. */
  const play = (i: number, one = false, slowly = slow) => {
    const mine = ++turn.current;
    window.clearTimeout(timer.current);
    setLive(!one);
    setWord(null);
    const step = (n: number) => {
      if (mine !== turn.current) return;
      if (n >= lines.length || (one && n > i)) {
        setPlaying(null);
        setLive(false);
        return;
      }
      setPlaying(n);
      if (!one) lineRefs.current[n]?.scrollIntoView({ block: "center", behavior: calm() ? "auto" : "smooth" });
      let done = false;
      const since = Date.now();
      const after = () => {
        if (done || mine !== turn.current) return;
        done = true;
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => step(n + 1), one ? 0 : Date.now() - since < 250 ? NO_VOICE : GAP);
      };
      // Perangkat yang tidak pernah mengabari suaranya selesai tidak boleh membuat cerita berhenti.
      timer.current = window.setTimeout(after, 5000 + lines[n].text.length * (slowly ? 400 : 260));
      speak(lines[n].text, tts, { slow: slowly, onEnd: after });
    };
    step(i);
  };

  const toggleLine = (i: number) =>
    setOpened((o) => {
      const n = new Set(o);
      if (!n.delete(i)) n.add(i);
      return n;
    });

  const jumpTo = (line: number) => {
    const i = line - 1;
    lineRefs.current[i]?.scrollIntoView({ block: "center", behavior: calm() ? "auto" : "smooth" });
    setFlash(i);
    window.setTimeout(() => setFlash(null), 1600);
  };

  const tapWord = (el: HTMLElement, id: string, surface: string) => {
    if (word?.el === el) {
      setWord(null);
      return;
    }
    stop();
    setWord({ el, id, surface });
    turn.current++;
    speak(surface, tts);
  };

  return (
    <div className="reader">
      <div className="reader-read">
        <div className="reader-tools panel" data-live={live || undefined}>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => (live ? stop() : play(0))}>
            {live ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />}
            {live ? "Hentikan" : "Dengarkan semua"}
          </button>
          <button type="button" className="btn btn-sm" onClick={() => setShowAll((v) => !v)} aria-pressed={showAll}>
            {showAll ? <EyeOff size={16} aria-hidden /> : <Eye size={16} aria-hidden />}
            {showAll ? "Sembunyikan arti" : "Semua arti"}
          </button>
          <button
            type="button"
            className="btn btn-sm btn-quiet reader-toggle"
            onClick={() => {
              setSlow(!slow);
              // Sedang dibacakan: lanjut dari kalimat ini dengan kecepatan baru.
              if (live && playing !== null) play(playing, false, !slow);
            }}
            aria-pressed={slow}
          >
            <Snail size={16} aria-hidden /> Pelan
          </button>
          {hasRoman && (
            <button type="button" className="btn btn-sm btn-quiet reader-toggle" onClick={() => setShowRoman((v) => !v)} aria-pressed={showRoman}>
              <Languages size={16} aria-hidden /> Romanisasi
            </button>
          )}
          {live && (
            <span className="reader-bar" aria-hidden>
              <i style={{ width: `${(((playing ?? 0) + 1) / lines.length) * 100}%` }} />
            </span>
          )}
        </div>
        <p className="small muted reader-hint">{hits?.length ? "Ketuk kata bergaris untuk artinya, atau kalimatnya untuk terjemahan lengkap." : "Ketuk kalimat untuk melihat artinya."}</p>

        <div className="reader-page" ref={text}>
        <ol className="reader-text panel" data-live={live || undefined}>
          {lines.map((s, i) => {
            const open = showAll || opened.has(i);
            return (
              <li
                key={i}
                ref={(el) => {
                  lineRefs.current[i] = el;
                }}
                className="reader-line"
                data-playing={playing === i || undefined}
                data-flash={flash === i || undefined}
              >
                <span className="reader-num" aria-hidden>
                  {i + 1}
                </span>
                <div className="reader-body">
                  {s.speaker && (
                    <span className="reader-speaker" data-turn={"abc"[Math.min(2, speakers.indexOf(s.speaker))]}>
                      {s.speaker}
                    </span>
                  )}
                  {/* Mengetuk kalimat = jalan pintas; tombol mata di kanan melakukan hal yang sama untuk papan ketik. */}
                  <p className="reader-sentence" onClick={() => toggleLine(i)} lang={tts} dir={dir}>
                    <Words text={s.text} hits={hits?.filter((h) => h[0] === i)} active={word?.el} onTap={tapWord} />
                  </p>
                  {showRoman && s.roman && <span className="term-roman">{s.roman}</span>}
                  {open && <span className="reader-meaning">{s.meaning}</span>}
                </div>
                <span className="reader-acts">
                  <button type="button" className="speak" onClick={() => toggleLine(i)} aria-expanded={open} disabled={showAll} aria-label={`Arti kalimat ${i + 1}`}>
                    {open ? <EyeOff size={18} strokeWidth={1.75} /> : <Eye size={18} strokeWidth={1.75} />}
                  </button>
                  <button type="button" className="speak" onClick={() => play(i, true)} aria-label={`Dengarkan kalimat ${i + 1}`}>
                    <Volume2 size={18} strokeWidth={1.75} />
                  </button>
                </span>
              </li>
            );
          })}
        </ol>
        {word && gloss?.[word.id] && <WordPop key={word.id + word.surface} picked={word} gloss={gloss[word.id]} box={text} langSlug={langSlug} tts={tts} dir={dir} onClose={() => setWord(null)} />}
        </div>
      </div>

      <StoryQuiz reading={reading} langSlug={langSlug} tts={tts} dir={dir} onLine={jumpTo} next={next} />
    </div>
  );
}

/** Kalimat dengan kata kamus yang bisa diketuk. */
function Words({ text, hits, active, onTap }: { text: string; hits?: StoryHit[]; active?: HTMLElement; onTap: (el: HTMLElement, id: string, surface: string) => void }) {
  if (!hits?.length) return <>{text}</>;
  const out: React.ReactNode[] = [];
  let at = 0;
  for (const [, from, to, id] of hits) {
    if (from > at) out.push(text.slice(at, from));
    const surface = text.slice(from, to);
    // <span>, bukan <button>: huruf Arab dan Hindi tetap tersambung, dan barisnya tetap bisa patah.
    out.push(
      <span
        key={from}
        role="button"
        tabIndex={0}
        className="rw"
        aria-haspopup="dialog"
        ref={(el) => {
          if (el) el.dataset.on = String(el === active);
        }}
        onClick={(e) => {
          e.stopPropagation();
          onTap(e.currentTarget, id, surface);
        }}
        onKeyDown={(e) => {
          if (e.key !== "Enter" && e.key !== " ") return;
          e.preventDefault();
          onTap(e.currentTarget, id, surface);
        }}
      >
        {surface}
      </span>,
    );
    at = to;
  }
  if (at < text.length) out.push(text.slice(at));
  return <>{out}</>;
}
