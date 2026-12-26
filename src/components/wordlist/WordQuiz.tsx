"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, RotateCcw, Volume2, X } from "lucide-react";
import type { ListWord } from "@/data/wordlists/meta";
import { NoteText } from "@/components/Term";
import { ScoreRing } from "@/components/exam/ScoreRing";
import { burst, buzz, calm } from "@/components/lesson/lessonFx";
import { tuu } from "@/lib/companion";
import { gainXp, noteSkill } from "@/lib/progress";
import { sfx } from "@/lib/sfx";
import { hasNativeAudio, speak, useVoiceStatus } from "@/lib/speech";
import { answerWord, getWordScores, isWordKnown, reviewWord, wordKey } from "@/lib/wordScores";
import { meanings, readingOf, shuffle, soundOf, spoken, toCard, type WordCtx } from "./words";

const ROUND = 10;
const XP_EACH = 2;

interface Q {
  ask: "arti" | "kata" | "dengar";
  word: ListWord;
  options: ListWord[];
}

/** Pengecoh: arti dan bunyinya tidak boleh sama dengan jawaban atau satu sama lain. */
function wrongFor(word: ListWord, near: ListWord[], far: ListWord[]) {
  const taken = new Set([...meanings(word), spoken(word), word.w, soundOf(word)]);
  const out: ListWord[] = [];
  for (const x of [...shuffle(near), ...shuffle(far)]) {
    if (out.length === 3) break;
    const marks = [...meanings(x), spoken(x), x.w, soundOf(x)].filter(Boolean);
    if (marks.some((m) => taken.has(m))) continue;
    marks.forEach((m) => taken.add(m));
    out.push(x);
  }
  return out;
}

function deal(slug: string, words: ListWord[], pool: ListWord[], max: number, audible: (w: ListWord) => boolean): Q[] {
  const scores = getWordScores();
  const known = (w: ListWord) => isWordKnown(scores, wordKey(slug, w.w));
  // Yang belum hafal didahulukan.
  const picked = [...shuffle(words.filter((w) => !known(w))), ...shuffle(words.filter(known))].slice(0, max);
  return picked.map((word, i) => {
    const ask = (["arti", "kata", "dengar"] as const)[i % 3];
    return { ask: ask === "dengar" && !audible(word) ? "arti" : ask, word, options: shuffle([word, ...wrongFor(word, words, pool)]) };
  });
}

interface Props {
  ctx: WordCtx;
  /** Kata yang ditanyakan. */
  words: ListWord[];
  /** Semua kata tingkat ini, untuk pengecoh. */
  pool: ListWord[];
  /** Mode ulangan: hasilnya mengatur jadwal, semua kata ditanyakan sekali. */
  review?: boolean;
  /** Langkah sesudahnya di layar hasil; `main` = jadi tombol utama. */
  after?: (main: boolean) => React.ReactNode;
}

/** Kuis kata: soal satu per satu (arti, kata, dengar), lalu hasil. */
export function WordQuiz({ ctx, words, pool, review, after }: Props) {
  const { slug, tts, dir } = ctx;
  const voice = useVoiceStatus(tts);
  const make = () => deal(slug, words, pool, review ? words.length : ROUND, (w) => voice === "ok" || !!hasNativeAudio(spoken(w), tts));
  const [set, setSet] = useState<Q[]>(make);
  const [k, setK] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [marks, setMarks] = useState<boolean[]>([]);
  const card = useRef<HTMLDivElement>(null);
  const opts = useRef<HTMLUListElement>(null);
  const go = useRef<HTMLButtonElement>(null);
  const total = set.length;
  const q = set[k];
  const right = marks.filter(Boolean).length;
  const score = Math.round((right / total) * 100);
  const good = picked !== null && q?.options[picked] === q?.word;

  useEffect(() => {
    if (q?.ask !== "dengar") return;
    const t = window.setTimeout(() => speak(spoken(q.word), tts), 300);
    return () => window.clearTimeout(t);
  }, [q, tts]);

  useEffect(() => {
    if (picked === null) return;
    go.current?.focus({ preventScroll: true });
    go.current?.parentElement?.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" });
  }, [picked]);

  const answer = (i: number) => {
    if (!q || picked !== null) return;
    const ok = q.options[i] === q.word;
    setPicked(i);
    setMarks([...marks, ok]);
    buzz(ok);
    tuu({ type: "answer", correct: ok, source: "quiz" });
    (review ? reviewWord : answerWord)(slug, toCard(ctx, q.word), ok);
    if (q.ask === "dengar") noteSkill(slug, "dengar", ok);
    if (ok) {
      sfx.right();
      burst(opts.current?.children[i]);
    } else sfx.wrong();
    if (q.ask !== "dengar") speak(spoken(q.word), tts);
  };

  const next = () => {
    setPicked(null);
    setK(k + 1);
    if (k + 1 < total) return;
    if (right && !review) gainXp(right * XP_EACH, "Kuis kosakata", slug);
    tuu({ type: "finish", source: "quiz", score: right, total });
    sfx.done();
    if (score >= 80) window.dispatchEvent(new CustomEvent("tutur:confetti", { detail: { power: score === 100 ? 1.4 : 0.9 } }));
    window.setTimeout(() => card.current?.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" }), 50);
  };

  const target = (w: ListWord) => (
    <span lang={tts} dir={dir}>
      {w.w}
    </span>
  );
  const missed = set.filter((_, i) => marks[i] === false).map((x) => x.word);

  return (
    <div className="lq sq wq" ref={card}>
      {q ? (
        <>
          <div className="lq-dots" role="img" aria-label={`Soal ${k + 1} dari ${total}, ${right} benar`}>
            {set.map((_, i) => (
              <i key={i} data-state={i < marks.length ? (marks[i] ? "right" : "wrong") : i === k ? "now" : undefined} />
            ))}
          </div>
          <div className="sq-body" key={k}>
            <div className="wq-ask">
              <p className="small muted">{q.ask === "arti" ? "Apa arti kata ini?" : q.ask === "kata" ? "Kata mana yang artinya ini?" : "Apa arti kata yang kamu dengar?"}</p>
              {q.ask === "dengar" ? (
                <button type="button" className="cg-listen" onClick={() => speak(spoken(q.word), tts)} aria-label="Putar lagi">
                  <Volume2 size={40} aria-hidden />
                  <span className="small">Ketuk untuk mendengar lagi</span>
                </button>
              ) : q.ask === "arti" ? (
                <>
                  <p className="wq-word">
                    {target(q.word)}
                    <button type="button" className="speak" onClick={() => speak(spoken(q.word), tts)} aria-label={`Dengarkan: ${q.word.w}`}>
                      <Volume2 size={20} strokeWidth={1.75} />
                    </button>
                  </p>
                  {soundOf(q.word) && <p className="wq-sound">{soundOf(q.word)}</p>}
                </>
              ) : (
                <p className="wq-word">{meanings(q.word)[0]}</p>
              )}
            </div>
            <ul className="sq-options" ref={opts}>
              {q.options.map((o, i) => {
                const state = picked === null ? undefined : o === q.word ? "right" : i === picked ? "wrong" : "dim";
                return (
                  <li key={o.w}>
                    <button type="button" className="cg-option" data-state={state} disabled={picked !== null} onClick={() => answer(i)}>
                      <span className="cg-key" aria-hidden>
                        {String.fromCharCode(65 + i)}
                      </span>
                      <span className="gq-text">
                        {q.ask === "kata" ? target(o) : <span>{meanings(o)[0]}</span>}
                        {q.ask === "kata" && soundOf(o) && <small>{soundOf(o)}</small>}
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
                  <strong>{good ? "Benar!" : "Belum tepat."}</strong> <b>{target(q.word)}</b>
                  {readingOf(q.word) && ` (${readingOf(q.word)})`} artinya {meanings(q.word).join(", ")}.
                </p>
                {q.word.n && <NoteText note={q.word.n} className="wl-note" />}
                <div className="btn-row">
                  <button ref={go} type="button" className="btn btn-primary btn-sm" onClick={next}>
                    {k + 1 < total ? "Soal berikutnya" : "Lihat hasil"} <ArrowRight size={16} aria-hidden />
                  </button>
                </div>
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="lq-end sq-end" aria-live="polite">
          <ScoreRing value={score} label="Nilai kuis" big />
          <h2>{score === 100 ? "Sempurna!" : score >= 80 ? "Hebat!" : score >= 50 ? "Lumayan!" : "Pelan-pelan saja"}</h2>
          <p>
            {right} dari {total} benar.{" "}
            {review ? "Yang masih ingat dijadwalkan lebih lama, yang lupa tinggal diulang sekali lagi." : "Kata yang benar dua kali otomatis ditandai hafal."}
            {right > 0 && !review && <span className="xp-chip">+{right * XP_EACH} XP</span>}
          </p>
          {missed.length > 0 && (
            <div className="lq-row">
              <p className="small muted">Masih perlu dilatih (ketuk untuk mendengar)</p>
              <ul>
                {missed.map((w, i) => (
                  <li key={w.w} style={{ animationDelay: `${300 + i * 90}ms` }}>
                    <button type="button" className="lq-mini wq-mini" onClick={() => speak(spoken(w), tts)} aria-label={`Dengarkan ${w.w}, artinya ${meanings(w)[0]}`}>
                      {target(w)}
                      <small>{meanings(w)[0]}</small>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="btn-row lq-actions">
            {!review && (
              <button
                type="button"
                className={score >= 80 && after ? "btn" : "btn btn-primary"}
                onClick={() => {
                  setSet(make());
                  setMarks([]);
                  setK(0);
                }}
              >
                <RotateCcw size={16} aria-hidden /> Kuis lagi
              </button>
            )}
            {after?.(!!review || score >= 80)}
          </div>
        </div>
      )}
    </div>
  );
}
