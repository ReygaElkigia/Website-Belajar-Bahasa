"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, ClipboardCheck, RotateCcw, Volume2, X } from "lucide-react";
import { ScoreRing } from "@/components/exam/ScoreRing";
import { Bubble } from "@/components/lesson/DialogExercises";
import { burst, buzz, calm } from "@/components/lesson/lessonFx";
import { saveChapterScore, useBooks } from "@/lib/book";
import { tuu } from "@/lib/companion";
import { shuffle, type DialogPack, type Item } from "@/lib/lessons";
import { gainXp, noteMistake, noteSkill, PASS } from "@/lib/progress";
import { sfx } from "@/lib/sfx";
import { hasNativeAudio, speak, useVoiceStatus } from "@/lib/speech";
import { useBookNav } from "./bookNav";
import { sayItem } from "./BookTerms";

const XP_EACH = 2;
const TOTAL = 8;

interface Q {
  ask: "arti" | "kata" | "dengar" | "balas";
  item: Item;
  options: Item[];
  /** Untuk "balas": letak baris jawabannya di percakapan. */
  at?: number;
}

const flat = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const marksOf = (it: Item) => [`m:${flat(it.meaning)}`, ...it.word.split(" / ").map((w) => `w:${flat(w)}`)];

/** Pengecoh: arti dan tulisannya tidak boleh sama dengan jawaban atau satu sama lain. */
function withWrong(item: Item, pool: Item[], n: number) {
  const taken = new Set(marksOf(item));
  const out: Item[] = [];
  for (const x of shuffle(pool)) {
    if (out.length === n) break;
    const marks = marksOf(x);
    if (marks.some((m) => taken.has(m))) continue;
    marks.forEach((m) => taken.add(m));
    out.push(x);
  }
  return shuffle([item, ...out]);
}

function deal(words: Item[], phrases: Item[], dialog: DialogPack | undefined, audible: (it: Item) => boolean): Q[] {
  const mine = (dialog?.lines ?? []).map((l, i) => ({ l, i })).filter(({ l, i }) => l.who === "b" && i > 0);
  const replies: Q[] =
    mine.length < 3
      ? []
      : shuffle(mine)
          .slice(0, 2)
          .map(({ l, i }) => ({ ask: "balas", item: l, at: i, options: withWrong(l, mine.map((m) => m.l), 2) }));
  const nPhrase = Math.min(phrases.length, Math.floor((TOTAL - replies.length) / 2));
  const nWord = Math.min(words.length, TOTAL - replies.length - nPhrase);
  const kinds = ["arti", "dengar", "kata"] as const;
  const some = (list: Item[], n: number, from: number): Q[] =>
    shuffle(list)
      .slice(0, n)
      .map((item, i) => {
        const ask = kinds[(i + from) % 3];
        return { ask: ask === "dengar" && !audible(item) ? "arti" : ask, item, options: withWrong(item, list, 3) };
      });
  return [...some(words, nWord, 0), ...some(phrases, nPhrase, 1), ...replies].filter((q) => q.options.length > 1);
}

interface Props {
  unit: string;
  slug: string;
  tts: string;
  dir: "ltr" | "rtl";
  words: Item[];
  phrases: Item[];
  dialog?: DialogPack;
}

/** Uji penutup bab: 8 soal campuran dari isi bab. Nilai 70% ke atas menandai babnya selesai. */
export function BookQuiz({ unit, slug, tts, dir, words, phrases, dialog }: Props) {
  const nav = useBookNav();
  const best = useBooks()[nav.book]?.score?.[unit];
  const voice = useVoiceStatus(tts);
  const [set, setSet] = useState<Q[] | null>(null);
  const [k, setK] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [marks, setMarks] = useState<boolean[]>([]);
  const card = useRef<HTMLDivElement>(null);
  const opts = useRef<HTMLUListElement>(null);
  const go = useRef<HTMLButtonElement>(null);

  const total = set?.length ?? 0;
  const q = set?.[k];
  const right = marks.filter(Boolean).length;
  const score = total ? Math.round((right / total) * 100) : 0;
  const good = !!q && picked !== null && q.options[picked] === q.item;

  const start = () => {
    setSet(deal(words, phrases, dialog, (it) => voice === "ok" || !!hasNativeAudio(sayItem(it), tts)));
    setMarks([]);
    setPicked(null);
    setK(0);
    sfx.tap();
    window.setTimeout(() => card.current?.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" }), 50);
  };

  useEffect(() => {
    if (!q || (q.ask !== "dengar" && q.ask !== "balas")) return;
    const it = q.ask === "balas" ? dialog!.lines[q.at! - 1] : q.item;
    const t = window.setTimeout(() => speak(sayItem(it), tts), 300);
    return () => window.clearTimeout(t);
  }, [q, dialog, tts]);

  useEffect(() => {
    if (picked === null) return;
    go.current?.focus({ preventScroll: true });
    go.current?.parentElement?.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" });
  }, [picked]);

  if (!set)
    return (
      <div className="bk-start" data-done={(best ?? 0) >= PASS || undefined}>
        <span className="bk-start-icon" aria-hidden>
          {(best ?? 0) >= PASS ? <Check size={26} strokeWidth={3} /> : <ClipboardCheck size={26} />}
        </span>
        <div>
          <strong>{best === undefined ? "Seberapa banyak yang menempel?" : best >= PASS ? "Bab ini selesai" : "Sedikit lagi"}</strong>
          <p className="small">
            {best === undefined ? `${TOTAL} soal singkat dari isi bab ini.` : `Nilai terbaikmu ${best}%.`} {(best ?? 0) < PASS && `Bab ditandai selesai kalau nilainya ${PASS}% ke atas.`}
          </p>
        </div>
        <button type="button" className={(best ?? 0) >= PASS ? "btn btn-sm" : "btn btn-primary btn-sm"} onClick={start}>
          {best === undefined ? "Mulai uji" : "Uji lagi"} <ArrowRight size={16} aria-hidden />
        </button>
      </div>
    );

  const answer = (i: number) => {
    if (!q || picked !== null) return;
    const ok = q.options[i] === q.item;
    setPicked(i);
    setMarks([...marks, ok]);
    buzz(ok);
    tuu({ type: "answer", correct: ok, source: "quiz" });
    if (q.ask === "dengar") noteSkill(slug, "dengar", ok);
    if (!ok && q.ask !== "balas") noteMistake(slug, q.item.id);
    if (ok) {
      sfx.right();
      burst(opts.current?.children[i]);
    } else sfx.wrong();
    if (q.ask !== "dengar") speak(sayItem(q.item), tts);
  };

  const next = () => {
    setPicked(null);
    setK(k + 1);
    if (k + 1 < total) return;
    saveChapterScore(nav.book, unit, score);
    if (right) gainXp(right * XP_EACH, "Uji bab", slug);
    tuu({ type: "finish", source: "quiz", score: right, total });
    sfx.done();
    if (score >= PASS) window.dispatchEvent(new CustomEvent("tutur:confetti", { detail: { power: score === 100 ? 1.4 : 0.9 } }));
    window.setTimeout(() => card.current?.scrollIntoView({ block: "start", behavior: calm() ? "auto" : "smooth" }), 50);
  };

  const target = (it: Item) => (
    <span lang={tts} dir={dir}>
      {it.word}
    </span>
  );
  const missed = set.filter((_, i) => marks[i] === false).map((x) => x.item);
  const ASK = { arti: "Apa artinya?", kata: "Mana yang artinya ini?", dengar: "Apa arti yang kamu dengar?", balas: "Apa balasanmu?" };

  return (
    <div className="lq sq wq bk-quiz" ref={card}>
      {q ? (
        <>
          <div className="lq-dots" role="img" aria-label={`Soal ${k + 1} dari ${total}, ${right} benar`}>
            {set.map((_, i) => (
              <i key={i} data-state={i < marks.length ? (marks[i] ? "right" : "wrong") : i === k ? "now" : undefined} />
            ))}
          </div>
          <div className="sq-body" key={k}>
            <div className="wq-ask">
              <p className="small muted">{ASK[q.ask]}</p>
              {q.ask === "balas" ? (
                <ol className="dlg-chat bk-chat">
                  {dialog!.lines.slice(Math.max(0, q.at! - 2), q.at!).map((l) => (
                    <Bubble key={l.id} line={l} who={l.who === "a" ? dialog!.partner : (dialog!.you ?? "Kamu")} tts={tts} dir={dir} />
                  ))}
                </ol>
              ) : q.ask === "dengar" ? (
                <button type="button" className="cg-listen" onClick={() => speak(sayItem(q.item), tts)} aria-label="Putar lagi">
                  <Volume2 size={40} aria-hidden />
                  <span className="small">Ketuk untuk mendengar lagi</span>
                </button>
              ) : q.ask === "arti" ? (
                <>
                  <p className="wq-word" data-long={q.item.kind === "phrase" || undefined}>
                    {target(q.item)}
                    <button type="button" className="speak" onClick={() => speak(sayItem(q.item), tts)} aria-label={`Dengarkan: ${q.item.word}`}>
                      <Volume2 size={20} strokeWidth={1.75} />
                    </button>
                  </p>
                  {(q.item.roman ?? q.item.baca) && <p className="wq-sound">{q.item.roman ?? q.item.baca}</p>}
                </>
              ) : (
                <p className="wq-word" data-long={q.item.kind === "phrase" || undefined}>
                  {q.item.meaning}
                </p>
              )}
            </div>
            <ul className="sq-options" ref={opts}>
              {q.options.map((o, i) => {
                const state = picked === null ? undefined : o === q.item ? "right" : i === picked ? "wrong" : "dim";
                const inTarget = q.ask === "kata" || q.ask === "balas";
                return (
                  <li key={o.id}>
                    <button type="button" className="cg-option" data-state={state} disabled={picked !== null} onClick={() => answer(i)}>
                      <span className="cg-key" aria-hidden>
                        {String.fromCharCode(65 + i)}
                      </span>
                      <span className="gq-text">
                        {inTarget ? target(o) : <span>{o.meaning}</span>}
                        {inTarget && (o.roman ?? o.baca) && <small>{o.roman ?? o.baca}</small>}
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
                  <strong>{good ? "Benar!" : "Belum tepat."}</strong> <b>{target(q.item)}</b> artinya “{q.item.meaning}”
                </p>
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
          <ScoreRing value={score} label="Nilai uji bab" big />
          <h3>{score >= PASS ? "Bab selesai!" : "Hampir! Coba sekali lagi"}</h3>
          <p>
            {right} dari {total} benar. {score < PASS && `Bab ditandai selesai kalau nilainya ${PASS}% ke atas.`}
            {right > 0 && <span className="xp-chip">+{right * XP_EACH} XP</span>}
          </p>
          {missed.length > 0 && (
            <div className="lq-row">
              <p className="small muted">Baca lagi yang ini (ketuk untuk mendengar)</p>
              <ul>
                {missed.map((it, i) => (
                  <li key={it.id} style={{ animationDelay: `${300 + i * 90}ms` }}>
                    <button type="button" className="lq-mini wq-mini" onClick={() => speak(sayItem(it), tts)} aria-label={`Dengarkan ${it.word}, artinya ${it.meaning}`}>
                      {target(it)}
                      <small>{it.meaning}</small>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="btn-row lq-actions">
            {score >= PASS && nav.next && (
              <button type="button" className="btn btn-primary" onClick={nav.goNext}>
                Bab berikutnya <ArrowRight size={16} aria-hidden />
              </button>
            )}
            <button type="button" className={score >= PASS && nav.next ? "btn" : "btn btn-primary"} onClick={start}>
              <RotateCcw size={16} aria-hidden /> Uji lagi
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
