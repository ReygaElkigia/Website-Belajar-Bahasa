"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, History, PencilLine, Play, Square } from "lucide-react";
import { XP } from "@/data/gamify";
import { tuu } from "@/lib/companion";
import { gainXp } from "@/lib/progress";
import { sfx } from "@/lib/sfx";
import { usePlayList } from "@/lib/usePlayList";
import { saveDraft, saveVersion, type Draft } from "@/lib/writings";
import { ScoreRing } from "@/components/exam/ScoreRing";
import { calm } from "@/components/lesson/lessonFx";
import { bitsOf, isContent, sentencesOf, type WriteLang, type WriteTask } from "./text";

/** Naskah yang kalimatnya bisa diketuk untuk didengar; kata yang juga ada di naskah lain ditandai. */
export function Script({ title, text, other, lang }: { title: string; text: string; other: Set<string>; lang: WriteLang }) {
  const list = useMemo(() => sentencesOf(text, lang.tts), [text, lang.tts]);
  const said = useMemo(() => list.map((s) => s.trim()), [list]);
  const player = usePlayList(said, lang.tts);
  return (
    <section className="mn-script">
      <header>
        <h3>{title}</h3>
        <button type="button" className="btn btn-sm" onClick={() => (player.all ? player.halt() : player.play(0, true))} aria-label={player.all ? `Berhenti membacakan ${title.toLowerCase()}` : `Bacakan ${title.toLowerCase()}`}>
          {player.all ? <Square size={16} aria-hidden /> : <Play size={16} aria-hidden />} {player.all ? "Berhenti" : "Dengarkan"}
        </button>
      </header>
      <p lang={lang.tts} dir={lang.dir}>
        {list.map((s, i) => {
          const body = s.trimEnd();
          return (
            <span key={i}>
              <span
                role="button"
                tabIndex={0}
                className="mn-sent"
                data-on={player.on === i || undefined}
                onClick={() => player.play(i, false)}
                onKeyDown={(e) => {
                  if (e.key !== "Enter" && e.key !== " ") return;
                  e.preventDefault();
                  player.play(i, false);
                }}
              >
                {bitsOf(body, lang.tts).map((b, k) => (b.key && other.has(b.key) ? <mark key={k}>{b.text}</mark> : b.text))}
              </span>
              {s.slice(body.length)}
            </span>
          );
        })}
      </p>
    </section>
  );
}

export const keysOf = (text: string, tts: string) => new Set(bitsOf(text, tts).flatMap((b) => (b.key && isContent(b.key, tts) ? [b.key] : [])));
const day = (t: number) => new Date(t).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });

interface Props {
  id: string;
  /** Menyimpan nilai; true kalau tugas ini baru pertama kali dinilai. */
  onScore: (score: number) => boolean;
  task: WriteTask;
  lang: WriteLang;
  draft: Draft;
  onEdit: () => void;
  onAgain: () => void;
  /** Tautan ke tugas berikutnya. */
  next?: React.ReactNode;
}

/** Tahap 4: naskah sendiri di samping contoh, lalu daftar periksa. */
export function CompareStage({ id, onScore, task, lang, draft, onEdit, onAgain, next }: Props) {
  const text = draft.text ?? "";
  const [view, setView] = useState<"saya" | "contoh">("contoh");
  const [on, setOn] = useState<boolean[]>(() => task.checklist.map(() => false));
  const [result, setResult] = useState<{ score: number; xp: number } | null>(null);
  const [old, setOld] = useState<number | null>(null);
  const end = useRef<HTMLDivElement>(null);
  const shown = old === null ? text : (draft.done?.[old]?.text ?? text);
  const mine = useMemo(() => keysOf(shown, lang.tts), [shown, lang.tts]);
  const model = useMemo(() => keysOf(task.model, lang.tts), [task.model, lang.tts]);
  // Versi terbaru yang sama dengan naskah sekarang bukan versi lama.
  const past = (draft.done ?? []).map((d, i) => ({ ...d, i })).filter((d) => d.text !== text);

  useEffect(() => {
    if (result) end.current?.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" });
  }, [result]);

  const save = () => {
    const score = Math.round((on.filter(Boolean).length / on.length) * 100);
    const fresh = saveVersion(id, text, score);
    const first = onScore(score);
    // Menilai ulang naskah yang sama persis tidak menambah XP.
    if (fresh) gainXp(XP.selfCheck, "Penilaian diri", lang.slug);
    tuu({ type: "finish", source: "exam", score });
    sfx.done();
    if (score >= 70) window.dispatchEvent(new CustomEvent("tutur:confetti", { detail: { power: score === 100 ? 1.4 : 0.9 } }));
    setOld(null);
    setResult({ score, xp: (first ? XP.examPart : 0) + (fresh ? XP.selfCheck : 0) });
  };

  return (
    <div className="mn-stage">
      <p className="mn-lead">
        Kata isi yang ada di kedua tulisan <mark>ditandai</mark>. Ketuk satu kalimat untuk mendengarnya. Tulisanmu tidak harus sama dengan contoh.
      </p>
      <div className="mn-pair-box">
        <div className="seg wt-tabs ks-tabs mn-view" role="radiogroup" aria-label="Naskah yang ditampilkan">
          <button type="button" role="radio" aria-checked={view === "saya"} onClick={() => setView("saya")}>
            Tulisanmu
          </button>
          <button type="button" role="radio" aria-checked={view === "contoh"} onClick={() => setView("contoh")}>
            Contoh
          </button>
        </div>
        <div className="mn-pair" data-view={view}>
          <Script key={shown} title={old === null ? "Tulisanmu" : `Versi ${day(draft.done![old].t)}`} text={shown} other={model} lang={lang} />
          <Script title="Contoh" text={task.model} other={mine} lang={lang} />
        </div>
      </div>
      <details className="mn-more">
        <summary>Isi contoh dalam bahasa Indonesia</summary>
        <p>{task.gist}</p>
      </details>
      {past.length > 0 && (
        <details className="mn-more">
          <summary>
            <History size={16} aria-hidden /> Versi lamamu ({past.length})
          </summary>
          <div className="chips" role="group" aria-label="Versi tulisan">
            <button
              type="button"
              className="chip"
              aria-pressed={old === null}
              onClick={() => {
                setOld(null);
                setView("saya");
              }}
            >
              Sekarang
            </button>
            {past.map((d) => (
              <button
                key={d.t}
                type="button"
                className="chip"
                aria-pressed={old === d.i}
                onClick={() => {
                  setOld(d.i);
                  setView("saya");
                }}
              >
                {day(d.t)} · {d.score}%
              </button>
            ))}
          </div>
        </details>
      )}

      {result ? (
        <div className="mn-result" ref={end} role="status">
          <ScoreRing value={result.score} label="Hasil daftar periksa" />
          <div>
            <strong>{result.score === 100 ? "Semua poin tugasnya ada." : result.score >= 70 ? "Hampir semua poin ada." : "Tulisanmu tersimpan."}</strong>{" "}
            {result.xp > 0 && <span className="xp-chip">+{result.xp} XP</span>}
            <p className="small">{result.score === 100 ? "Simpan tulisan ini, lalu baca lagi beberapa hari lagi." : `Yang belum ada: ${task.checklist.filter((_, i) => !on[i]).join("; ")}.`}</p>
          </div>
          <div className="btn-row">
            {next}
            <button type="button" className="btn" onClick={onEdit}>
              <PencilLine size={16} aria-hidden /> Perbaiki tulisan
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => {
                saveDraft(id, { ideas: undefined, parts: undefined, text: undefined, joined: undefined });
                onAgain();
              }}
            >
              Tulis versi baru
            </button>
          </div>
        </div>
      ) : (
        <section className="mn-list">
          <h2>Apa saja yang sudah ada di tulisanmu?</h2>
          <ul className="checklist">
            {task.checklist.map((t, i) => (
              <li key={t}>
                <label>
                  <input type="checkbox" checked={on[i]} onChange={() => setOn(on.map((x, k) => (k === i ? !x : x)))} />
                  <span>{t}</span>
                </label>
              </li>
            ))}
          </ul>
          <div className="btn-row">
            <button type="button" className="btn btn-primary" onClick={save} disabled={!on.some(Boolean)}>
              <Check size={16} aria-hidden /> Simpan penilaian
            </button>
            <button type="button" className="btn" onClick={onEdit}>
              <PencilLine size={16} aria-hidden /> Perbaiki dulu
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
