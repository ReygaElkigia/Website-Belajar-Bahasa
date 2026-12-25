"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Check, Eye, EyeOff, Play, Square, Zap } from "lucide-react";
import type { GlyphSection } from "@/data/types";
import type { WriteInfo } from "@/lib/lessons";
import { MASTER, useLetterScores } from "@/lib/letterScores";
import { preloadNativeAudio, speak, stopSpeaking } from "@/lib/speech";
import { sfx } from "@/lib/sfx";
import { calm } from "@/components/lesson/lessonFx";
import { useTour } from "@/components/dictionary/useTour";
import { Fill } from "@/components/progress/Fill";
import { LetterQuiz } from "./LetterQuiz";
import { LetterStage } from "./LetterStage";
import { canQuiz, sayOf, uniq } from "./letters";

/** Letak huruf di papan: "bagian-urutan". */
const at = (s: number, i: number) => `${s}-${i}`;

/**
 * Tabel huruf satu bahasa: ketuk untuk mendengar dan melihat goresannya, dengar
 * satu bagian berurutan, sembunyikan bunyinya untuk menguji diri, atau main tebak huruf.
 */
export function LetterBoard({ slug, tts, dir, sections, write }: { slug: string; tts: string; dir: "ltr" | "rtl"; sections: GlyphSection[]; write: WriteInfo | null }) {
  const scores = useLetterScores(slug);
  const tour = useTour();
  const [pick, setPick] = useState<string | null>(null);
  const [run, setRun] = useState(0);
  const [touring, setTouring] = useState<number | null>(null);
  const [hide, setHide] = useState(false);
  const [quiz, setQuiz] = useState<{ s: number; run: number } | null>(null);
  const top = useRef<HTMLDivElement>(null);

  useEffect(() => preloadNativeAudio(tts), [tts]);

  const known = (c: string) => (scores[c] ?? 0) >= MASTER;
  const quizable = useMemo(() => sections.map((s, i) => ({ s, i })).filter((x) => canQuiz(x.s)), [sections]);
  const all = useMemo(() => uniq(quizable.flatMap((x) => x.s.items)), [quizable]);
  const total = all.filter((g) => known(g.char)).length;
  // Bagian pertama yang belum tuntas; bila semua tuntas, ulang dari awal.
  const next = (quizable.find((x) => uniq(x.s.items).some((g) => !known(g.char))) ?? quizable[0])?.i;

  const order = useMemo(() => sections.flatMap((s, si) => s.items.flatMap((g, i) => (g ? [at(si, i)] : []))), [sections]);
  const letter = (key: string) => {
    const [s, i] = key.split("-").map(Number);
    return sections[s]?.items[i] ?? null;
  };
  const cell = (key: string) => top.current?.querySelector<HTMLElement>(`[data-at="${key}"]`);
  const current = pick ? letter(pick) : null;

  useEffect(() => {
    // Huruf yang sedang dibunyikan dalam putaran ikut tampil di panel.
    if (!tour.on || !tour.at) return;
    setPick(tour.at);
    setRun((r) => r + 1);
    cell(tour.at)?.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" });
  }, [tour.on, tour.at]);

  const choose = (key: string) => {
    const g = letter(key);
    if (!g) return;
    setTouring(null);
    setPick(key);
    setRun((r) => r + 1);
    tour.run([{ slug: key, text: sayOf(g), tts }]);
    // Jangan sampai huruf yang dipilih tertutup panelnya sendiri.
    cell(key)?.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" });
  };

  const start = (s: number) => {
    tour.stop();
    setTouring(null);
    setPick(null);
    sfx.primary();
    setQuiz((q) => ({ s, run: (q?.run ?? 0) + 1 }));
  };
  // Permainan dan papan selalu dibuka dari atas.
  const playing = quiz?.run ?? 0;
  const was = useRef(0);
  useEffect(() => {
    if (playing === was.current) return;
    was.current = playing;
    top.current?.scrollIntoView({ block: "start", behavior: calm() ? "auto" : "smooth" });
  }, [playing]);

  if (quiz)
    return (
      <div className="hb" ref={top}>
        <LetterQuiz
          key={quiz.run}
          slug={slug}
          tts={tts}
          dir={dir}
          section={sections[quiz.s]}
          sections={quizable.map((x) => x.s)}
          onExit={() => {
            stopSpeaking();
            setQuiz(null);
          }}
          onAgain={() => start(uniq(sections[quiz.s].items).some((g) => !known(g.char)) ? quiz.s : (next ?? quiz.s))}
        />
      </div>
    );

  return (
    <div className="hb" ref={top}>
      {next !== undefined && (
        <div className="hb-top">
          <div className="hb-sum">
            <p>
              <strong>{total}</strong> dari {all.length} huruf dikuasai
            </p>
            <Fill value={total} max={all.length} />
          </div>
          <button type="button" className="cg-quick" onClick={() => start(next)}>
            <span className="cg-quick-icon" aria-hidden>
              <Zap size={22} />
            </span>
            <span className="cg-quick-body">
              <strong>Tebak huruf</strong>
              <span className="small">10 soal {sections[next].title}, langsung mulai</span>
            </span>
            <ArrowRight size={20} aria-hidden />
          </button>
          <div className="hb-nav">
            {sections.length > 1 &&
              sections.map((s, i) => (
                <a key={s.title} className="chip" href={`#huruf-${i + 1}`}>
                  {s.title}
                </a>
              ))}
            <button
              type="button"
              className="chip hb-hide"
              aria-pressed={hide}
              onClick={() => {
                sfx.toggle(!hide);
                setHide(!hide);
              }}
            >
              {hide ? <Eye size={16} aria-hidden /> : <EyeOff size={16} aria-hidden />}
              {hide ? "Tampilkan bunyi" : "Sembunyikan bunyi"}
            </button>
          </div>
        </div>
      )}

      {sections.map((s, si) => {
        const cols = s.cols ?? 5;
        // Daftar pola bunyi (3 kolom) tampil sebagai kartu rata kiri; tabel huruf tetap berupa kisi.
        const wide = cols <= 3;
        const letters = uniq(s.items);
        const can = canQuiz(s);
        const on = tour.on && touring === si;
        return (
          <section key={s.title} className="glyph-section" id={`huruf-${si + 1}`}>
            <div className="hb-head">
              <h2>{s.title}</h2>
              {can && (
                <span className="hb-count" data-full={letters.every((g) => known(g.char)) || undefined}>
                  {letters.filter((g) => known(g.char)).length}/{letters.length} dikuasai
                </span>
              )}
              <span className="hb-acts">
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => {
                    if (on) {
                      tour.stop();
                      setTouring(null);
                      return;
                    }
                    setTouring(si);
                    tour.run(s.items.flatMap((g, i) => (g ? [{ slug: at(si, i), text: sayOf(g), tts }] : [])));
                  }}
                >
                  {on ? <Square size={15} fill="currentColor" aria-hidden /> : <Play size={15} fill="currentColor" aria-hidden />}
                  {on ? "Berhenti" : "Dengar semua"}
                </button>
                {can && (
                  <button type="button" className="btn btn-sm" onClick={() => start(si)}>
                    <Zap size={16} aria-hidden /> Tebak
                  </button>
                )}
              </span>
            </div>
            {s.note && <p className="small muted mt-2">{s.note}</p>}
            <div
              className={wide ? "glyph-grid wide" : "glyph-grid"}
              data-hide={hide || undefined}
              style={
                wide
                  ? undefined
                  : ({
                      "--cols": cols,
                      // Tabel kana 5 kolom harus tetap 5 kolom agar barisnya sejajar.
                      "--cols-sm": cols === 5 ? 5 : Math.min(cols, 4),
                      // Kisi huruf tidak perlu melebar penuh; sel sekitar 150px paling mudah dipindai.
                      maxWidth: cols * 150,
                    } as React.CSSProperties)
              }
            >
              {s.items.map((g, i) => {
                if (!g) return <span key={i} className="glyph-empty" aria-hidden />;
                const key = at(si, i);
                const lv = can ? (scores[g.char] ?? 0) : 0;
                return (
                  <button
                    key={i}
                    type="button"
                    className="glyph"
                    data-at={key}
                    data-playing={tour.at === key}
                    data-on={pick === key || undefined}
                    data-lv={lv || undefined}
                    onClick={() => choose(key)}
                    aria-label={hide && pick !== key ? `${g.char}, bunyi disembunyikan` : `${g.char}, dibaca ${g.roman}${g.note ? `, ${g.note}` : ""}${lv >= MASTER ? ", sudah dikuasai" : ""}`}
                  >
                    <span className="glyph-char" lang={tts} dir={dir} data-long={[...g.char].length > 3 && /[a-z]/i.test(g.char)}>
                      {g.char}
                    </span>
                    <span className="glyph-roman">{g.roman}</span>
                    {g.note && <span className="glyph-note">{g.note}</span>}
                    {lv >= MASTER && (
                      <span className="glyph-ok" aria-hidden>
                        <Check size={12} strokeWidth={4} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}

      {current && pick && (
        <LetterStage
          letter={current}
          run={run}
          tts={tts}
          dir={dir}
          write={write}
          playing={!!tour.at}
          onSay={() => {
            setTouring(null);
            tour.run([{ slug: pick, text: sayOf(current), tts }]);
          }}
          onRedraw={() => setRun((r) => r + 1)}
          onMove={(d) => {
            const i = order.indexOf(pick);
            choose(order[(i + d + order.length) % order.length]);
          }}
          onClose={() => {
            tour.stop();
            setTouring(null);
            setPick(null);
          }}
        />
      )}
    </div>
  );
}
