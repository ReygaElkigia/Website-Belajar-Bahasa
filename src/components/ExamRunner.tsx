"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ReportButton } from "./ReportButton";
import type { ReportTarget } from "@/lib/reports";
import { ArrowDown, ArrowUp, Check, Mic, RotateCcw, Square, Timer, Turtle, Volume2, X } from "lucide-react";
import type { PracticePart, Question } from "@/data/exams/types";
import { speak } from "@/lib/speech";
import { gainXp, saveExamPart } from "@/lib/progress";
import { tuu } from "@/lib/companion";
import { CHEER_WRONG, PRAISE, XP } from "@/data/gamify";
import { Mascot, MascotSays } from "./mascot/Mascot";
import BidiText from "./BidiText";
import { countWords, scoreMulti, scoreOrder, scoreTyped, scoreWords } from "@/lib/examScore";
import { preview } from "@/lib/examBank";
import { usePathname } from "next/navigation";

interface Props {
  examId: string;
  /** Nama ujian untuk laporan kesalahan. */
  examName?: string;
  langSlug: string;
  part: PracticePart;
  tts: string;
  dir: "ltr" | "rtl";
  onExit: () => void;
  /** Batas waktu total dalam detik (mode simulasi). Soal yang belum dijawab saat waktu habis dihitung 0. */
  timeLimit?: number;
}

/** Hasil satu soal: skor 0..1 dan apakah dinilai otomatis. */
export interface Result {
  score: number;
  auto: boolean;
  /** Mode ujian: jawaban berbicara/menulis yang dinilai sendiri setelah ujian. */
  pending?: boolean;
  text?: string;
  /** Kecocokan ucapan dengan teks (0..100), bila ada. */
  match?: number;
}

export const isAuto = (q: Question) => q.type !== "speak" && q.type !== "write";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  // Hindari urutan acak yang kebetulan sudah benar.
  if (a.length > 1 && a.every((x, i) => x === arr[i])) [a[0], a[1]] = [a[1], a[0]];
  return a;
}

export function ExamRunner({ examId, examName, langSlug, part, tts, dir, onExit, timeLimit }: Props) {
  const path = usePathname();
  const [i, setI] = useState(0);
  const [answered, setResults] = useState<Result[]>([]);
  const [timedOut, setTimedOut] = useState(false);
  const [run, setRun] = useState(0);
  const q = part.questions[i];
  const done = timedOut || i >= part.questions.length;
  // Saat waktu habis, soal yang belum dijawab dihitung 0 seperti di ujian sungguhan.
  const results = useMemo(
    () => (timedOut ? part.questions.map((x, k) => answered[k] ?? { score: 0, auto: isAuto(x) }) : answered),
    [timedOut, part.questions, answered],
  );
  const missed = timedOut ? part.questions.length - answered.filter(Boolean).length : 0;

  const record = useCallback((r: Result) => {
    const xp = r.auto ? Math.round(XP.correct * r.score) : XP.selfCheck;
    if (xp > 0) gainXp(xp, r.auto ? "Soal ujian" : "Penilaian diri", langSlug);
    if (r.auto) tuu({ type: "answer", correct: r.score >= 0.5, source: "exam" });
    setResults((rs) => {
      const next = [...rs];
      next[i] = r;
      return next;
    });
  }, [i, langSlug]);

  const autoResults = results.filter((r) => r?.auto);
  const selfResults = results.filter((r) => r && !r.auto);
  const autoPct = autoResults.length ? Math.round((autoResults.reduce((s, r) => s + r.score, 0) / autoResults.length) * 100) : null;
  const selfPct = selfResults.length ? Math.round((selfResults.reduce((s, r) => s + r.score, 0) / selfResults.length) * 100) : null;

  useEffect(() => {
    if (!done) return;
    const all = results.filter(Boolean);
    if (!all.length) return;
    const pct = Math.round((all.reduce((s, r) => s + r.score, 0) / all.length) * 100);
    saveExamPart(examId, part.id, pct, langSlug);
    tuu({ type: "finish", source: "exam", score: pct });
  }, [done, results, examId, part.id, langSlug]);

  const restart = () => {
    setI(0);
    setResults([]);
    setTimedOut(false);
    setRun((r) => r + 1);
  };

  if (done) {
    return (
      <div className="panel" aria-live="polite">
        <div className="row" style={{ gap: 14, flexWrap: "nowrap" }}>
          <Mascot mood={(autoPct ?? selfPct ?? 0) >= 70 ? "cheer" : "think"} size={110} live />
          <p className="muted small">Selesai: {part.title}. Kalau ini pertama kalinya kamu menuntaskan bagian ini, ada bonus +{XP.examPart} XP.</p>
        </div>
        <dl className="stats mt-4" style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
          <div>
            <dt>Dinilai otomatis</dt>
            <dd>{autoPct === null ? "–" : `${autoPct}%`}</dd>
          </div>
          <div>
            <dt>Penilaian diri</dt>
            <dd>{selfPct === null ? "–" : `${selfPct}%`}</dd>
          </div>
        </dl>
        {timedOut && (
          <p className="small mt-4" style={{ color: "var(--margin)" }}>
            Waktu habis. {missed} dari {part.questions.length} soal belum dijawab dan dihitung salah.
          </p>
        )}
        <p className="small muted mt-5">
          Persentase ini cuma gambaran latihan dan tidak dikonversi ke skor resmi, karena tiap penyelenggara
          punya skala dan pembobotan sendiri.
        </p>
        <div className="btn-row mt-5">
          <button type="button" className="btn btn-primary" onClick={restart}>
            <RotateCcw size={18} strokeWidth={1.75} aria-hidden />
            Ulangi bagian ini
          </button>
          <button type="button" className="btn" onClick={onExit}>
            Pilih bagian lain
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="row between" style={{ marginBottom: 12 }}>
        <p className="small muted">
          {part.section}. Soal {i + 1} dari {part.questions.length}
          {q.task ? <> · <span lang={tts}>{q.task}</span></> : null}
        </p>
        <span className="row" style={{ gap: 8 }}>
          {timeLimit ? <Countdown key={run} seconds={timeLimit} label="Sisa waktu" onDone={() => setTimedOut(true)} /> : null}
          <button type="button" className="btn btn-quiet btn-sm" onClick={onExit}>
            Keluar
          </button>
        </span>
      </div>
      <div className="quiz-progress" aria-hidden>
        <i style={{ width: `${(i / part.questions.length) * 100}%` }} />
      </div>
      <QuestionView
        key={`${part.id}-${i}`}
        q={q}
        tts={tts}
        dir={dir}
        result={results[i]}
        langSlug={langSlug}
        onResult={record}
        onNext={() => setI((x) => x + 1)}
        last={i + 1 === part.questions.length}
        report={{
          kind: "soal",
          lang: langSlug,
          ref: `ujian/${examId}/${part.id}/${i + 1}`,
          where: `${examName ?? "Latihan"} · ${part.title} · Soal ${i + 1}`,
          href: path,
          text: preview(q),
          answer: answerText(q),
        }}
      />
    </div>
  );
}

interface QProps {
  q: Question;
  langSlug: string;
  tts: string;
  dir: "ltr" | "rtl";
  result?: Result;
  onResult: (r: Result) => void;
  onNext: () => void;
  last: boolean;
  /** Teks tombol lanjut, bila berbeda dari bawaan. */
  nextLabel?: string;
  /** Data untuk tombol "Laporkan kesalahan" setelah soal dijawab. */
  report?: ReportTarget;
}

/** Jawaban kunci dalam bentuk teks, untuk laporan kesalahan. */
export function answerText(q: Question): string | undefined {
  if (q.type === "mc") return q.options[q.answer];
  if (q.type === "multi") return q.answers.map((i) => q.options[i]).join(", ");
  if (q.type === "gap") return q.gaps.map((g) => g.options[g.answer]).join(" / ");
  if (q.type === "type") return q.answer;
  return undefined;
}

export function QuestionView({ q, tts, dir, result, onResult, onNext, last, langSlug, nextLabel, report }: QProps) {
  const checked = !!result;
  return (
    <div className="exam-q">
      {q.audio && <AudioPlayer text={q.audio} tts={tts} />}
      {q.passage && (
        <div className="exam-passage" lang={tts} dir={dir}>
          {q.passage}
        </div>
      )}
      {q.type === "mc" && <Mc q={q} tts={tts} dir={dir} checked={checked} onResult={onResult} />}
      {q.type === "multi" && <Multi q={q} tts={tts} dir={dir} checked={checked} onResult={onResult} />}
      {q.type === "order" && <Order q={q} tts={tts} dir={dir} checked={checked} onResult={onResult} />}
      {q.type === "gap" && <Gap q={q} tts={tts} dir={dir} checked={checked} onResult={onResult} />}
      {q.type === "type" && <Typed q={q} tts={tts} dir={dir} checked={checked} onResult={onResult} />}
      {q.type === "speak" && <Speak q={q} tts={tts} dir={dir} checked={checked} onResult={onResult} />}
      {q.type === "write" && <Write q={q} tts={tts} dir={dir} checked={checked} onResult={onResult} />}

      {checked && (
        <div className="feedback" data-ok={result.auto ? result.score >= 0.99 : true} aria-live="polite">
          <MascotSays mood={!result.auto || result.score >= 0.99 ? "happy" : result.score > 0 ? "think" : "sad"} size={84} live>
            {!result.auto || result.score >= 0.99 ? (
              <b lang={PRAISE[langSlug]?.tts}>{PRAISE[langSlug]?.text}</b>
            ) : (
              CHEER_WRONG[q.prompt.length % CHEER_WRONG.length]
            )}
          </MascotSays>
          <span>
            <strong>
              {result.auto
                ? result.score >= 0.99
                  ? "Benar."
                  : result.score > 0
                    ? `Sebagian benar (${Math.round(result.score * 100)}%).`
                    : "Belum tepat."
                : `Penilaian diri: ${Math.round(result.score * 100)}%.`}
            </strong>{" "}
            {q.explain && <BidiText text={q.explain} />}
          </span>
          <button type="button" className="btn btn-primary btn-sm" onClick={onNext} autoFocus>
            {nextLabel ?? (last ? "Lihat hasil" : "Soal berikutnya")}
          </button>
        </div>
      )}
      {checked && report && (
        <div className="report-row">
          <ReportButton target={report} />
        </div>
      )}
    </div>
  );
}

/* ---------- Audio ---------- */

/**
 * Memecah naskah dialog berlabel ("男：…女：…", "Woman: … Man: …") menjadi
 * giliran bicara. Label tidak ikut dibacakan; tiap pembicara mendapat nada
 * suara berbeda, seperti dua pengisi suara di ujian asli. Satu label di awal
 * naskah dibuang; naskah lain dengan kurang dari dua label dibacakan apa adanya.
 */
const LABEL = /(?:^|(?<=[\s。．.!?！？؟]))([\p{L}\p{M}][\p{L}\p{M}'’\-]*)\s?[:：]\s*/gu;
const PITCHES = [0.85, 1.2, 1.0];

function splitDialogue(text: string): { text: string; pitch?: number }[] {
  const hits = [...text.matchAll(LABEL)].filter((m) => m[1].length <= 24);
  // Monolog berlabel tunggal di awal ("Professor: …", "남자: …"): labelnya tidak dibacakan.
  if (hits.length === 1 && hits[0].index === 0) return [{ text: text.slice(hits[0][0].length).trim(), pitch: PITCHES[0] }];
  if (hits.length < 2) return [{ text }];
  const who: string[] = [];
  const turns: { text: string; pitch?: number }[] = [];
  const head = text.slice(0, hits[0].index).trim();
  if (head) turns.push({ text: head });
  hits.forEach((m, k) => {
    const start = (m.index ?? 0) + m[0].length;
    const end = k + 1 < hits.length ? hits[k + 1].index : text.length;
    const said = text.slice(start, end).trim();
    if (!said) return;
    if (!who.includes(m[1])) who.push(m[1]);
    turns.push({ text: said, pitch: PITCHES[who.indexOf(m[1]) % PITCHES.length] });
  });
  return turns;
}

export function AudioPlayer({ text, tts, cbt }: { text: string; tts: string; cbt?: boolean }) {
  const [plays, setPlays] = useState(0);
  const [playing, setPlaying] = useState(false);
  const run = useRef(0);
  const turns = useMemo(() => splitDialogue(text), [text]);
  const play = (slow = false) => {
    const id = ++run.current;
    const say = (k: number): boolean => {
      if (id !== run.current) return false;
      if (k >= turns.length) {
        setPlaying(false);
        return false;
      }
      return speak(turns[k].text, tts, { slow, pitch: turns[k].pitch, onEnd: () => window.setTimeout(() => say(k + 1), 250) });
    };
    const ok = say(0);
    if (ok) {
      setPlaying(true);
      setPlays((n) => n + 1);
    }
  };
  return (
    <div className="exam-audio">
      <button type="button" className="btn" data-playing={playing} onClick={() => play()}>
        <Volume2 size={18} strokeWidth={1.75} aria-hidden />
        {plays === 0 ? "Putar audio" : "Putar lagi"}
      </button>
      <button type="button" className="btn btn-quiet btn-sm" onClick={() => play(true)}>
        <Turtle size={16} strokeWidth={1.75} aria-hidden />
        Pelan
      </button>
      <span className="tiny muted">
        {cbt ? "Dengarkan baik-baik sebelum menjawab." : plays > 1 ? `Sudah diputar ${plays} kali. Di ujian asli, audio biasanya cuma diputar sekali atau dua kali.` : "Audionya dibacakan suara bawaan perangkatmu."}
      </span>
    </div>
  );
}

/* ---------- Tipe soal ---------- */

interface TypeProps<T extends Question> {
  q: T;
  tts: string;
  dir: "ltr" | "rtl";
  checked: boolean;
  onResult: (r: Result) => void;
  /** Mode ujian berbasis komputer: tanpa tombol periksa dan tanpa umpan balik. */
  cbt?: boolean;
  /** Mode ujian: daftarkan cara membaca jawaban saat ini (dipanggil saat "Berikutnya"). */
  bind?: (get: () => Result | null) => void;
}

/** Jenis soal dalam mode ujian menyerahkan jawabannya saat pengguna menekan "Berikutnya". */
function useBind(bind: TypeProps<Question>["bind"], get: () => Result | null) {
  useEffect(() => {
    bind?.(get);
  });
}

export interface QuestionInputProps {
  q: Question;
  tts: string;
  dir: "ltr" | "rtl";
  checked: boolean;
  onResult: (r: Result) => void;
  cbt?: boolean;
  bind?: (get: () => Result | null) => void;
}

/** Bagian jawab satu soal (tanpa audio dan bacaan), dipakai juga oleh mode ujian. */
export function QuestionInput(p: QuestionInputProps) {
  const { q } = p;
  if (q.type === "mc") return <Mc {...p} q={q} />;
  if (q.type === "multi") return <Multi {...p} q={q} />;
  if (q.type === "order") return <Order {...p} q={q} />;
  if (q.type === "gap") return <Gap {...p} q={q} />;
  if (q.type === "type") return <Typed {...p} q={q} />;
  if (q.type === "speak") return <Speak {...p} q={q} />;
  return <Write {...p} q={q as Extract<Question, { type: "write" }>} />;
}

function Prompt({ text, tts, dir }: { text: string; tts: string; dir: "ltr" | "rtl" }) {
  // Perintah soal bisa berbahasa Indonesia meski bahasanya RTL; arahnya mengikuti huruf pertama.
  return (
    <p className="exam-prompt" lang={tts} dir={dir === "rtl" ? "auto" : dir}>
      {text}
    </p>
  );
}

function Mc({ q, tts, dir, checked, onResult, cbt, bind }: TypeProps<Extract<Question, { type: "mc" }>>) {
  const [picked, setPicked] = useState<number | null>(null);
  useBind(bind, () => (picked === null ? null : { score: picked === q.answer ? 1 : 0, auto: true }));
  const choose = (n: number) => {
    if (checked) return;
    setPicked(n);
    if (!cbt) onResult({ score: n === q.answer ? 1 : 0, auto: true });
  };
  useKeys(q.options.length, choose, !checked);
  return (
    <>
      <Prompt text={q.prompt} tts={tts} dir={dir} />
      <ul className="options">
        {q.options.map((o, n) => {
          const state = checked ? (n === q.answer ? "right" : n === picked ? "wrong" : undefined) : cbt && n === picked ? "picked" : undefined;
          return (
            <li key={n}>
              <button
                type="button"
                className="option"
                data-state={state}
                disabled={checked}
                onClick={() => choose(n)}
                role={cbt ? "radio" : undefined}
                aria-checked={cbt ? n === picked : undefined}
              >
                <kbd aria-hidden>{n + 1}</kbd>
                <span lang={tts} dir={dir}>
                  {o}
                </span>
                {state === "right" && <Check size={18} className="opt-icon ok" aria-label="Benar" />}
                {state === "wrong" && <X size={18} className="opt-icon bad" aria-label="Salah" />}
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}

function Multi({ q, tts, dir, checked, onResult, cbt, bind }: TypeProps<Extract<Question, { type: "multi" }>>) {
  const [picked, setPicked] = useState<number[]>([]);
  useBind(bind, () => (picked.length ? { score: scoreMulti(picked, q.answers), auto: true } : null));
  const toggle = (n: number) => setPicked((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n]));
  return (
    <>
      <Prompt text={q.prompt} tts={tts} dir={dir} />
      <ul className="options one-col">
        {q.options.map((o, n) => {
          const on = picked.includes(n);
          const right = q.answers.includes(n);
          const state = checked ? (right ? "right" : on ? "wrong" : undefined) : on ? "picked" : undefined;
          return (
            <li key={n}>
              <button type="button" className="option" role="checkbox" aria-checked={on} data-state={state} disabled={checked} onClick={() => toggle(n)}>
                <span className="checkbox" aria-hidden>
                  {on && <Check size={14} strokeWidth={2.5} />}
                </span>
                <span lang={tts} dir={dir}>
                  {o}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {!checked && !cbt && (
        <button
          type="button"
          className="btn btn-primary mt-4"
          disabled={!picked.length}
          onClick={() => onResult({ score: scoreMulti(picked, q.answers), auto: true })}
        >
          Periksa jawaban
        </button>
      )}
    </>
  );
}

function Order({ q, tts, dir, checked, onResult, cbt, bind }: TypeProps<Extract<Question, { type: "order" }>>) {
  const [order, setOrder] = useState<string[]>(() => shuffle(q.items));
  useBind(bind, () => ({ score: scoreOrder(order, q.items), auto: true }));
  const move = (n: number, d: -1 | 1) => {
    setOrder((o) => {
      const m = n + d;
      if (m < 0 || m >= o.length) return o;
      const next = [...o];
      [next[n], next[m]] = [next[m], next[n]];
      return next;
    });
  };
  const joiner = q.joiner ?? " ";
  const block = joiner === "\n";
  return (
    <>
      <Prompt text={q.prompt} tts="id" dir="ltr" />
      {q.frame && (
        <p className="exam-frame" lang={tts} dir={dir}>
          {q.frame}
        </p>
      )}
      <ol className={block ? "order-list block" : "order-list"}>
        {order.map((item, n) => {
          const right = checked && q.items[n] === item;
          return (
            <li key={item} className="order-item" data-state={checked ? (right ? "right" : "wrong") : undefined}>
              <span className="order-num">{n + 1}</span>
              <span className="order-text" lang={tts} dir={dir}>
                {item}
              </span>
              {!checked && (
                <span className="order-moves">
                  <button type="button" className="icon-btn" onClick={() => move(n, -1)} disabled={n === 0} aria-label={`Naikkan: ${item}`}>
                    <ArrowUp size={18} strokeWidth={1.75} />
                  </button>
                  <button type="button" className="icon-btn" onClick={() => move(n, 1)} disabled={n === order.length - 1} aria-label={`Turunkan: ${item}`}>
                    <ArrowDown size={18} strokeWidth={1.75} />
                  </button>
                </span>
              )}
            </li>
          );
        })}
      </ol>
      {cbt && !checked ? null : !checked ? (
        <button type="button" className="btn btn-primary mt-4" onClick={() => onResult({ score: scoreOrder(order, q.items), auto: true })}>
          Periksa urutan
        </button>
      ) : (
        <p className="exam-answer" lang={tts} dir={dir}>
          <span className="tiny muted">Urutan benar</span>
          <span style={{ whiteSpace: block ? "pre-line" : undefined }}>{q.items.join(joiner)}</span>
        </p>
      )}
    </>
  );
}

function Gap({ q, tts, dir, checked, onResult, cbt, bind }: TypeProps<Extract<Question, { type: "gap" }>>) {
  const [vals, setVals] = useState<(number | null)[]>(() => q.gaps.map(() => null));
  useBind(bind, () =>
    vals.every((v) => v === null) ? null : { score: vals.filter((v, n) => v === q.gaps[n].answer).length / q.gaps.length, auto: true },
  );
  const parts = q.text.split(/(\[\d+\])/g);
  return (
    <>
      <Prompt text={q.prompt} tts="id" dir="ltr" />
      <p className="exam-gaptext" lang={tts} dir={dir}>
        {parts.map((p, k) => {
          const m = p.match(/^\[(\d+)\]$/);
          if (!m) return <span key={k}>{p}</span>;
          const g = Number(m[1]);
          const gap = q.gaps[g];
          const v = vals[g];
          const state = checked ? (v === gap.answer ? "right" : "wrong") : undefined;
          return (
            <span key={k} className="gap-wrap" data-state={state}>
              <label className="sr-only" htmlFor={`gap-${g}`}>
                Rumpang {g + 1}
              </label>
              <select
                id={`gap-${g}`}
                className="select gap-select"
                value={v ?? ""}
                disabled={checked}
                onChange={(e) => setVals((vs) => vs.map((x, n) => (n === g ? Number(e.target.value) : x)))}
              >
                <option value="" disabled>
                  pilih…
                </option>
                {gap.options.map((o, n) => (
                  <option key={n} value={n}>
                    {o}
                  </option>
                ))}
              </select>
              {checked && v !== gap.answer && <span className="gap-fix">{gap.options[gap.answer]}</span>}
            </span>
          );
        })}
      </p>
      {!checked && !cbt && (
        <button
          type="button"
          className="btn btn-primary mt-4"
          disabled={vals.some((v) => v === null)}
          onClick={() => onResult({ score: vals.filter((v, n) => v === q.gaps[n].answer).length / q.gaps.length, auto: true })}
        >
          Periksa jawaban
        </button>
      )}
    </>
  );
}

function Typed({ q, tts, dir, checked, onResult, cbt, bind }: TypeProps<Extract<Question, { type: "type" }>>) {
  const [v, setV] = useState("");
  useBind(bind, () => (v.trim() ? { score: scoreTyped(v, q.answer, q.accept), auto: true } : null));
  const long = q.answer.split(/\s+/).length > 3;
  const submit = () => onResult({ score: scoreTyped(v, q.answer, q.accept), auto: true });
  return (
    <>
      <Prompt text={q.prompt} tts="id" dir="ltr" />
      {q.display && (
        <p className="exam-frame" lang={tts} dir={dir}>
          {q.display}
        </p>
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!checked && !cbt && v.trim()) submit();
        }}
      >
        <label className="sr-only" htmlFor="typed">
          Jawaban
        </label>
        {long ? (
          <textarea id="typed" className="exam-input" rows={3} lang={tts} dir={dir} value={v} disabled={checked} onChange={(e) => setV(e.target.value)} />
        ) : (
          <input id="typed" className="exam-input" lang={tts} dir={dir} autoComplete="off" value={v} disabled={checked} onChange={(e) => setV(e.target.value)} autoFocus />
        )}
        {!checked && !cbt && (
          <button type="submit" className="btn btn-primary mt-4" disabled={!v.trim()}>
            Periksa jawaban
          </button>
        )}
      </form>
      {checked && (
        <p className="exam-answer" lang={tts} dir={dir}>
          <span className="tiny muted">Jawaban</span>
          {q.answer}
        </p>
      )}
    </>
  );
}

/* ---------- Berbicara ---------- */

type Rec = { start: () => void; stop: () => void; abort: () => void } & Record<string, unknown>;

function getRecognizer(lang: string): Rec | null {
  if (typeof window === "undefined") return null;
  const W = window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec };
  const C = W.SpeechRecognition ?? W.webkitSpeechRecognition;
  if (!C) return null;
  const r = new C();
  r.lang = lang;
  r.interimResults = true;
  r.continuous = true;
  return r;
}

function Countdown({ seconds, label, onDone }: { seconds: number; label: string; onDone?: () => void }) {
  const [left, setLeft] = useState(seconds);
  const cb = useRef(onDone);
  cb.current = onDone;
  useEffect(() => {
    if (left <= 0) {
      cb.current?.();
      return;
    }
    const t = window.setTimeout(() => setLeft((x) => x - 1), 1000);
    return () => window.clearTimeout(t);
  }, [left]);
  const mm = Math.floor(left / 60);
  const ss = String(left % 60).padStart(2, "0");
  return (
    <span className="timer" data-low={left <= 10} role="timer" aria-live="off">
      <Timer size={16} strokeWidth={1.75} aria-hidden />
      {label} {mm}:{ss}
    </span>
  );
}

export function Checklist({ items, onDone }: { items: string[]; onDone: (score: number) => void }) {
  const [on, setOn] = useState<boolean[]>(() => items.map(() => false));
  return (
    <div className="panel mt-5">
      <h3>Nilai jawabanmu sendiri</h3>
      <p className="small muted" style={{ marginBottom: 12 }}>
        Centang kriteria yang sudah kamu penuhi. Daftarnya disusun dari aspek yang dinilai di ujian aslinya.
      </p>
      <ul className="checklist">
        {items.map((t, n) => (
          <li key={n}>
            <label>
              <input type="checkbox" checked={on[n]} onChange={() => setOn((o) => o.map((x, k) => (k === n ? !x : x)))} />
              <span>{t}</span>
            </label>
          </li>
        ))}
      </ul>
      <button type="button" className="btn btn-primary mt-4" onClick={() => onDone(on.filter(Boolean).length / items.length)}>
        Simpan penilaian
      </button>
    </div>
  );
}

function Speak({ q, tts, dir, checked, onResult, cbt, bind }: TypeProps<Extract<Question, { type: "speak" }>>) {
  const [phase, setPhase] = useState<"idle" | "prep" | "talk" | "after">("idle");
  const [transcript, setTranscript] = useState("");
  const rec = useRef<Rec | null>(null);
  const supported = useMemo(() => getRecognizer(tts) !== null, [tts]);
  const repeat = !!q.audio;

  const startTalk = () => {
    setPhase("talk");
    setTranscript("");
    const r = getRecognizer(tts);
    if (!r) return;
    rec.current = r;
    r.onresult = (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => {
      let t = "";
      for (let k = 0; k < e.results.length; k++) t += e.results[k][0].transcript + " ";
      setTranscript(t.trim());
    };
    r.onerror = () => undefined;
    try {
      r.start();
    } catch {
      /* mikrofon ditolak atau sedang dipakai */
    }
  };

  const stopTalk = () => {
    rec.current?.stop();
    rec.current = null;
    setPhase("after");
  };

  useEffect(() => () => rec.current?.abort(), []);

  const match = q.text && transcript ? Math.round(scoreWords(transcript, q.text) * 100) : null;
  useBind(bind, () =>
    phase === "after" ? { score: match !== null ? match / 100 : 0, auto: false, pending: true, text: transcript, match: match ?? undefined } : null,
  );

  return (
    <>
      <Prompt text={q.prompt} tts={tts} dir={dir} />
      {q.text && !repeat && (
        <div className="exam-passage" lang={tts} dir={dir}>
          {q.text}
        </div>
      )}
      <div className="row mt-4" style={{ gap: 12 }}>
        {phase === "idle" && (
          <>
            {q.prepSeconds ? (
              <button type="button" className="btn" onClick={() => setPhase("prep")}>
                Mulai persiapan ({q.prepSeconds} detik)
              </button>
            ) : null}
            <button type="button" className="btn btn-primary" onClick={startTalk}>
              <Mic size={18} strokeWidth={1.75} aria-hidden />
              Mulai berbicara
            </button>
          </>
        )}
        {phase === "prep" && (
          <>
            <Countdown seconds={q.prepSeconds ?? 0} label="Persiapan" onDone={startTalk} />
            <button type="button" className="btn btn-primary" onClick={startTalk}>
              <Mic size={18} strokeWidth={1.75} aria-hidden />
              Mulai sekarang
            </button>
          </>
        )}
        {phase === "talk" && (
          <>
            {q.speakSeconds ? <Countdown seconds={q.speakSeconds} label="Bicara" onDone={stopTalk} /> : null}
            <button type="button" className="btn btn-primary" onClick={stopTalk}>
              <Square size={16} strokeWidth={1.75} aria-hidden />
              Selesai
            </button>
          </>
        )}
      </div>
      {!supported && phase === "idle" && (
        <p className="tiny muted mt-3">Peramban ini tidak bisa menuliskan ucapanmu. Bicara saja dengan suara keras, lalu nilai sendiri.</p>
      )}
      {(phase === "talk" || phase === "after") && supported && (
        <div className="exam-answer mt-4">
          <span className="tiny muted">Yang tertangkap</span>
          <span lang={tts} dir={dir}>
            {transcript || "…"}
          </span>
          {match !== null && phase === "after" && !cbt && <span className="small">Kecocokan dengan teks: {match}%</span>}
        </div>
      )}
      {phase === "after" && cbt && <p className="small muted mt-3">Jawaban tersimpan. Tekan Berikutnya untuk lanjut.</p>}
      {phase === "after" && !cbt && (
        <>
          {repeat && q.text && (
            <p className="exam-answer mt-4" lang={tts} dir={dir}>
              <span className="tiny muted">Kalimat yang diperdengarkan</span>
              {q.text}
            </p>
          )}
          {q.model && (
            <p className="exam-answer mt-4" lang={tts} dir={dir}>
              <span className="tiny muted">Contoh jawaban</span>
              {q.model}
            </p>
          )}
          {!checked && <Checklist items={q.checklist} onDone={(s) => onResult({ score: match !== null ? (s + match / 100) / 2 : s, auto: false })} />}
        </>
      )}
    </>
  );
}

/* ---------- Menulis ---------- */

function Write({ q, tts, dir, checked, onResult, cbt, bind }: TypeProps<Extract<Question, { type: "write" }>>) {
  const [text, setText] = useState("");
  const [started, setStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const unit = q.unit ?? "kata";
  const words = unit === "karakter" ? [...text.replace(/\n/g, "")].length : countWords(text);
  const under = q.minWords ? words < q.minWords : false;
  const over = q.maxWords ? words > q.maxWords : false;
  useBind(bind, () => (text.trim() ? { score: 0, auto: false, pending: true, text } : null));

  return (
    <>
      <Prompt text={q.prompt} tts={tts} dir={dir} />
      {q.table && (
        <div style={{ overflowX: "auto" }}>
          <table className="progress-table exam-table">
            <thead>
              <tr>
                {q.table[0].map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {q.table.slice(1).map((row) => (
                <tr key={row[0]}>
                  {row.map((c, n) => (n === 0 ? <th key={n} scope="row">{c}</th> : <td key={n} className="num">{c}</td>))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div className="row between mt-4">
        <span className="small muted">
          {q.minWords ? `Minimal ${q.minWords} ${unit}` : ""}
          {q.maxWords ? `${q.minWords ? ", maksimal" : "Maksimal"} ${q.maxWords} ${unit}` : ""}
          {q.minutes ? `. Waktu ${q.minutes} menit.` : ""}
        </span>
        {started && q.minutes && !submitted && !cbt ? <Countdown seconds={q.minutes * 60} label="Sisa" /> : null}
      </div>
      <label className="sr-only" htmlFor="essay">
        Jawaban tulisan
      </label>
      <textarea
        id="essay"
        className="exam-input essay"
        rows={10}
        lang={tts}
        dir={dir}
        value={text}
        disabled={submitted}
        onFocus={() => setStarted(true)}
        onChange={(e) => setText(e.target.value)}
        placeholder={cbt ? "Ketik jawabanmu di sini." : "Mulai menulis di sini. Waktunya berjalan begitu kamu mengetik."}
      />
      <p className="small mt-2" style={{ color: under || over ? "var(--margin)" : "var(--ink-2)" }}>
        {words} {unit}{under ? `, kurang ${q.minWords! - words}` : ""}
        {over ? `, lebih ${words - q.maxWords!}` : ""}
      </p>
      {cbt ? null : !submitted ? (
        <button type="button" className="btn btn-primary mt-3" disabled={!text.trim()} onClick={() => setSubmitted(true)}>
          Selesai menulis
        </button>
      ) : (
        <>
          {q.model && (
            <p className="exam-answer mt-4" lang={tts} dir={dir}>
              <span className="tiny muted">Contoh jawaban (sebagian)</span>
              <span style={{ whiteSpace: "pre-line" }}>{q.model}</span>
            </p>
          )}
          {!checked && <Checklist items={q.checklist} onDone={(s) => onResult({ score: s, auto: false })} />}
        </>
      )}
    </>
  );
}

/* ---------- Papan ketik ---------- */

function useKeys(count: number, choose: (n: number) => void, active: boolean) {
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT") return;
      const k = Number(e.key);
      if (k >= 1 && k <= count) choose(k - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [count, choose, active]);
}

