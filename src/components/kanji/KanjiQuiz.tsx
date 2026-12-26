"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, RotateCcw, Volume2, X } from "lucide-react";
import { ScoreRing } from "@/components/exam/ScoreRing";
import { burst, buzz, calm } from "@/components/lesson/lessonFx";
import { shuffle } from "@/components/wordlist/words";
import { tuu } from "@/lib/companion";
import { CHUNK, getKanjiScores, isKnown, recordAnswer, type KanjiLevel } from "@/lib/kanji";
import { gainXp, noteSkill } from "@/lib/progress";
import { sfx } from "@/lib/sfx";
import { speak } from "@/lib/speech";
import { TTS } from "./KanjiStage";
import { detailsOf, type Details, type Kan } from "./kan";

const ROUND = 10;
const FILES = 3;
const XP_EACH = 2;

type Word = [word: string, reading: string, meaning: string];

interface Q {
  ask: "arti" | "kanji" | "baca";
  it: Kan;
  /** Contoh kata: yang ditanyakan (baca) atau penjelas sesudah dijawab. */
  word?: Word;
  options: string[];
  answer: number;
}

/** Pengecoh: tidak ada arti yang sama dengan jawaban atau satu sama lain. */
function wrongKan(it: Kan, near: Kan[], far: Kan[]) {
  const taken = new Set([it.k, ...it.m]);
  const out: Kan[] = [];
  for (const x of [...shuffle(near), ...shuffle(far)]) {
    if (out.length === 3) break;
    if ([x.k, ...x.m].some((m) => taken.has(m))) continue;
    [x.k, ...x.m].forEach((m) => taken.add(m));
    out.push(x);
  }
  return out;
}

/** Yang belum hafal didahulukan, dari paling banyak tiga berkas rincian supaya cepat dimuat. */
function pick(list: Kan[]): Kan[] {
  const scores = getKanjiScores();
  const known = (x: Kan) => isKnown(scores, x.k);
  const files = new Set<number>();
  const out: Kan[] = [];
  for (const x of [...shuffle(list.filter((x) => !known(x))), ...shuffle(list.filter(known))]) {
    if (out.length === ROUND) break;
    const f = Math.floor(x.at / CHUNK);
    if (!files.has(f) && files.size === FILES) continue;
    files.add(f);
    out.push(x);
  }
  return out;
}

function deal(picked: Kan[], list: Kan[], pool: Kan[], details: Details): Q[] {
  const words = Object.values(details).flatMap((d) => d.ex);
  const readings = [...new Set(words.map((x) => x[1]))];
  return picked.map((it, i) => {
    const ex = details[it.k]?.ex ?? [];
    const word = ex.length ? ex[Math.floor(Math.random() * ex.length)] : undefined;
    const ask = (["arti", "kanji", "baca"] as const)[i % 3];
    if (ask === "baca" && word) {
      // Panjangnya mirip, dan sebisanya berawalan atau berakhiran sama, supaya jawabannya tidak tertebak dari bentuknya.
      const like = (r: string) => Number(r[0] === word[1][0]) + Number(r.at(-1) === word[1].at(-1));
      const also = new Set(words.filter((x) => x[0] === word[0]).map((x) => x[1]));
      const wrong = shuffle(readings.filter((r) => !also.has(r) && Math.abs(r.length - word[1].length) <= 1))
        .sort((a, b) => like(b) - like(a))
        .slice(0, 3);
      const options = shuffle([word[1], ...wrong]);
      if (wrong.length === 3) return { ask, it, word, options, answer: options.indexOf(word[1]) };
    }
    const show = (x: Kan) => (ask === "kanji" ? x.k : x.m[0]);
    const options = shuffle([it, ...wrongKan(it, list, pool)]).map(show);
    return { ask: ask === "kanji" ? "kanji" : "arti", it, word, options, answer: options.indexOf(show(it)) };
  });
}

interface Props {
  level: KanjiLevel;
  /** Kanji yang ditanyakan. */
  list: Kan[];
  /** Semua kanji tingkat ini, untuk pengecoh. */
  pool: Kan[];
  /** Tombol untuk membuka satu kanji yang masih salah. */
  link: (it: Kan, body: React.ReactNode) => React.ReactNode;
  after?: (main: boolean) => React.ReactNode;
}

/** Kuis kanji: arti, kanji, dan cara baca, satu per satu, lalu hasil. */
export function KanjiQuiz({ level, list, pool, link, after }: Props) {
  const [set, setSet] = useState<Q[] | null>(null);
  const [round, setRound] = useState(0);
  const [k, setK] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [marks, setMarks] = useState<boolean[]>([]);
  const card = useRef<HTMLDivElement>(null);
  const opts = useRef<HTMLUListElement>(null);
  const go = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let live = true;
    // Tanpa rincian (mis. sedang luring) kuisnya tetap jalan, hanya tanpa soal cara baca.
    const picked = pick(list);
    detailsOf(level, picked)
      .catch((): Details => ({}))
      .then((d) => live && setSet(deal(picked, list, pool, d)));
    return () => {
      live = false;
    };
  }, [level, list, pool, round]);

  useEffect(() => {
    if (picked === null) return;
    go.current?.focus({ preventScroll: true });
    go.current?.parentElement?.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" });
  }, [picked]);

  if (!set)
    return (
      <div className="lq sq wq" aria-busy>
        <p className="muted">Menyiapkan soal…</p>
      </div>
    );

  const total = set.length;
  const q = set[k];
  const right = marks.filter(Boolean).length;
  const score = Math.round((right / total) * 100);

  const answer = (i: number) => {
    if (!q || picked !== null) return;
    const ok = i === q.answer;
    setPicked(i);
    setMarks([...marks, ok]);
    buzz(ok);
    tuu({ type: "answer", correct: ok, source: "quiz" });
    recordAnswer(q.it.k, ok);
    noteSkill("jepang", "baca", ok);
    if (ok) {
      sfx.right();
      burst(opts.current?.children[i]);
    } else sfx.wrong();
    if (q.word) speak(q.word[1], TTS);
  };

  const next = () => {
    setPicked(null);
    setK(k + 1);
    if (k + 1 < total) return;
    if (right) gainXp(right * XP_EACH, "Kuis kanji", "jepang");
    tuu({ type: "finish", source: "quiz", score: right, total });
    sfx.done();
    if (score >= 80) window.dispatchEvent(new CustomEvent("tutur:confetti", { detail: { power: score === 100 ? 1.4 : 0.9 } }));
    window.setTimeout(() => card.current?.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" }), 50);
  };

  const missed = set.filter((_, i) => marks[i] === false).map((x) => x.it);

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
              <p className="small muted">{q.ask === "arti" ? "Apa arti kanji ini?" : q.ask === "kanji" ? "Kanji mana yang artinya ini?" : "Bagaimana cara membaca kata ini?"}</p>
              {q.ask === "kanji" ? (
                <p className="wq-word">{q.it.m[0]}</p>
              ) : (
                <p className="kh-ask" lang="ja">
                  {q.ask === "arti" ? q.it.k : q.word![0]}
                </p>
              )}
            </div>
            <ul className="sq-options" ref={opts} data-kanji={q.ask === "kanji" || undefined}>
              {q.options.map((o, i) => {
                const state = picked === null ? undefined : i === q.answer ? "right" : i === picked ? "wrong" : "dim";
                return (
                  <li key={o}>
                    <button type="button" className="cg-option" data-state={state} disabled={picked !== null} onClick={() => answer(i)}>
                      <span className="cg-key" aria-hidden>
                        {String.fromCharCode(65 + i)}
                      </span>
                      <span className="gq-text">
                        <span lang={q.ask === "arti" ? undefined : "ja"}>{o}</span>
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
                  <strong>{picked === q.answer ? "Benar!" : "Belum tepat."}</strong> <b lang="ja">{q.it.k}</b> artinya {q.it.m.join(", ")}.
                </p>
                {q.word && (
                  <p className="kh-proof">
                    <button type="button" className="speak" onClick={() => speak(q.word![1], TTS)} aria-label={`Dengarkan ${q.word[0]}`}>
                      <Volume2 size={18} strokeWidth={1.75} />
                    </button>
                    <ruby lang="ja">
                      {q.word[0]}
                      <rt>{q.word[1]}</rt>
                    </ruby>
                    <span>{q.word[2]}</span>
                  </p>
                )}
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
            {right} dari {total} benar. Kanji yang benar dua kali otomatis ditandai hafal.
            {right > 0 && <span className="xp-chip">+{right * XP_EACH} XP</span>}
          </p>
          {missed.length > 0 && (
            <div className="lq-row">
              <p className="small muted">Masih perlu dilatih (ketuk untuk membukanya)</p>
              <ul>
                {missed.map((x, i) => (
                  <li key={x.k} style={{ animationDelay: `${300 + i * 90}ms` }}>
                    {link(
                      x,
                      <>
                        <span lang="ja">{x.k}</span>
                        <small>{x.m[0]}</small>
                      </>,
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="btn-row lq-actions">
            <button
              type="button"
              className={score >= 80 && after ? "btn" : "btn btn-primary"}
              onClick={() => {
                setSet(null);
                setMarks([]);
                setK(0);
                setRound((r) => r + 1);
              }}
            >
              <RotateCcw size={16} aria-hidden /> Kuis lagi
            </button>
            {after?.(score >= 80)}
          </div>
        </div>
      )}
    </div>
  );
}
