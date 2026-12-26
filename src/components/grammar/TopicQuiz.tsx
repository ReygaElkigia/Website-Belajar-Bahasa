"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, Check, RotateCcw, Volume2, X } from "lucide-react";
import { fullSentence, GAP, type Drill, type DrillOpt } from "@/data/grammarDrills/parse";
import { tuu } from "@/lib/companion";
import { completeGrammar, noteSkill, useProgress } from "@/lib/progress";
import { sfx } from "@/lib/sfx";
import { speak } from "@/lib/speech";
import { burst, buzz, calm, flyFrom } from "@/components/lesson/lessonFx";
import { ScoreRing } from "@/components/exam/ScoreRing";

function shuffled<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const deal = (drills: Drill[]) => shuffled(drills).map((d) => ({ d, options: shuffled<DrillOpt>([d.answer, ...d.wrong]) }));

/** Latihan satu topik: soal satu per satu dengan alasannya, lalu hasil. Nilainya sama dengan latihan di Jalur. */
export function TopicQuiz({ topic, drills, slug, tts, dir, next }: { topic: string; drills: Drill[]; slug: string; tts: string; dir: "ltr" | "rtl"; next?: React.ReactNode }) {
  const p = useProgress();
  const best = p.grammar?.[slug]?.[topic]?.best;
  const [set, setSet] = useState(() => deal(drills));
  const [k, setK] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [marks, setMarks] = useState<boolean[]>([]);
  const [xp, setXp] = useState(0);
  const card = useRef<HTMLDivElement>(null);
  const opts = useRef<HTMLUListElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const go = useRef<HTMLButtonElement>(null);
  const total = set.length;
  const cur = set[k];
  const right = marks.filter(Boolean).length;
  const score = Math.round((right / total) * 100);

  // Kata yang dipilih meluncur dari tombolnya ke celah kalimat.
  useLayoutEffect(() => {
    if (picked === null) return;
    const from = opts.current?.querySelectorAll(".gq-text")[picked];
    if (from && word.current) flyFrom(word.current, from.getBoundingClientRect(), 320);
  }, [picked]);
  useEffect(() => {
    if (picked === null) return;
    go.current?.focus({ preventScroll: true });
    go.current?.parentElement?.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" });
  }, [picked]);

  const answer = (i: number) => {
    if (!cur || picked !== null) return;
    const ok = cur.options[i].text === cur.d.answer.text;
    setPicked(i);
    setMarks([...marks, ok]);
    buzz(ok);
    tuu({ type: "answer", correct: ok, source: "quiz" });
    noteSkill(slug, "tata", ok);
    if (ok) {
      sfx.right();
      burst(opts.current?.children[i]);
    } else sfx.wrong();
    if (!cur.d.native) speak(fullSentence(cur.d), tts);
  };

  const advance = () => {
    setPicked(null);
    setK(k + 1);
    if (k + 1 < total) return;
    // Rumus XP yang sama dengan latihan tata bahasa di Jalur.
    let run = 0;
    let top = 0;
    for (const m of marks) top = Math.max(top, (run = m ? run + 1 : 0));
    const gain = 10 + (right === total ? 5 : 0) + Math.min(6, Math.floor(top / 5) * 2);
    setXp(gain);
    completeGrammar(slug, topic, score, gain);
    tuu({ type: "finish", source: "quiz", score });
    sfx.done();
    if (score >= 80) window.dispatchEvent(new CustomEvent("tutur:confetti", { detail: { power: score === 100 ? 1.4 : 0.9 } }));
    window.setTimeout(() => card.current?.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" }), 50);
  };

  const [before, after] = cur && cur.d.kind === "gap" ? cur.d.prompt.split(GAP) : ["", ""];
  const lang = cur?.d.native ? { lang: "id", dir: "ltr" as const } : { lang: tts, dir };
  const good = cur && picked !== null && cur.options[picked].text === cur.d.answer.text;

  return (
    <section id="gt-latihan" className="gt-part" aria-labelledby="gt-latihan-h">
      <div className="gt-bar">
        <h2 id="gt-latihan-h">Latihan</h2>
        {best !== undefined && <span className="small muted">Nilai terbaik {best}%</span>}
      </div>
      <div className="lq sq" ref={card}>
        {cur ? (
          <>
            <div className="lq-dots" role="img" aria-label={`Soal ${k + 1} dari ${total}, ${right} benar`}>
              {set.map((_, i) => (
                <i key={i} data-state={i < marks.length ? (marks[i] ? "right" : "wrong") : i === k ? "now" : undefined} />
              ))}
            </div>
            <div className="sq-body" key={k}>
              <p className="small muted gq-ask">{cur.d.kind === "pick" ? "Pilih kalimat yang benar" : cur.d.native ? "Lengkapi pernyataannya" : "Lengkapi kalimatnya"}</p>
              {cur.d.kind === "gap" && (
                <p className="sq-q gq-line" {...lang}>
                  {before}
                  <span className="gq-slot" data-state={picked === null ? undefined : good ? "right" : "wrong"}>
                    {picked === null ? " " : <span ref={word}>{cur.options[picked].text}</span>}
                  </span>
                  {after}
                </p>
              )}
              <p className="gq-meaning">{cur.d.meaning}</p>
              <ul className="sq-options" ref={opts} data-wide={cur.d.kind === "pick" || undefined}>
                {cur.options.map((o, i) => {
                  const state = picked === null ? undefined : o.text === cur.d.answer.text ? "right" : i === picked ? "wrong" : "dim";
                  return (
                    <li key={o.text}>
                      <button type="button" className="cg-option" data-state={state} disabled={picked !== null} onClick={() => answer(i)}>
                        <span className="cg-key" aria-hidden>
                          {String.fromCharCode(65 + i)}
                        </span>
                        <span className="gq-text">
                          <span {...lang}>{o.text}</span>
                          {o.roman && <small>{o.roman}</small>}
                        </span>
                        {state === "right" && <Check size={18} className="sq-mark" aria-label="Benar" />}
                        {state === "wrong" && <X size={18} className="sq-mark" aria-label="Salah" />}
                      </button>
                    </li>
                  );
                })}
              </ul>
              {picked !== null && (
                <div className="sq-proof" role="status">
                  <p>
                    <strong>{good ? "Benar!" : "Belum tepat."}</strong> {cur.d.why}
                  </p>
                  {!cur.d.native && (
                    <p className="gq-full">
                      <button type="button" className="speak" onClick={() => speak(fullSentence(cur.d), tts)} aria-label="Dengarkan kalimat yang benar">
                        <Volume2 size={18} strokeWidth={1.75} />
                      </button>
                      <span>
                        <span className="sq-line" lang={tts} dir={dir}>
                          {fullSentence(cur.d)}
                        </span>
                        {cur.d.roman && <span className="term-roman">{cur.d.roman}</span>}
                      </span>
                    </p>
                  )}
                  <div className="btn-row">
                    <button ref={go} type="button" className="btn btn-primary btn-sm" onClick={advance}>
                      {k + 1 < total ? "Soal berikutnya" : "Lihat hasil"} <ArrowRight size={16} aria-hidden />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="lq-end sq-end" aria-live="polite">
            <ScoreRing value={score} label="Nilai latihan" big />
            <h3>{score === 100 ? "Sempurna!" : score >= 80 ? "Topik dikuasai!" : "Baca catatannya sekali lagi, yuk"}</h3>
            <p>
              {right} dari {total} benar. {score < 80 && "Topik dianggap dikuasai kalau nilainya 80% ke atas."}
              <span className="xp-chip">+{xp} XP</span>
            </p>
            <div className="btn-row lq-actions">
              {score >= 80 && next}
              <button
                type="button"
                className={score >= 80 && next ? "btn" : "btn btn-primary"}
                onClick={() => {
                  setSet(deal(drills));
                  setMarks([]);
                  setK(0);
                }}
              >
                <RotateCcw size={16} aria-hidden /> Latihan lagi
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
