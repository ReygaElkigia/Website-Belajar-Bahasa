"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Flame, Heart, Timer, Volume2 } from "lucide-react";
import { shuffle, type GameCard } from "@/lib/decks";
import { multiplier, starsFor, type GameMode } from "@/lib/cardGame";
import { clearMistake, noteMistake } from "@/lib/progress";
import { sfx } from "@/lib/sfx";
import { speak } from "@/lib/speech";
import { tuu } from "@/lib/companion";
import { burst, buzz } from "@/components/lesson/lessonFx";
import { TargetText, distractors, type GameProps } from "./ui";

type ChoiceMode = Extract<GameMode, "kilat" | "dengar" | "bertahan">;

const KILAT_MS = 60_000;
const DENGAR_N = 10;
const LIVES = 3;

interface Question {
  /** Nomor soal, agar kotak soal hanya beranimasi saat soalnya berganti. */
  n: number;
  card: GameCard;
  options: GameCard[];
}

/**
 * Pilihan ganda dengan tiga aturan main:
 * - kilat: 60 detik, salah memotong 3 detik;
 * - bertahan: tiga nyawa, tanpa batas waktu;
 * - dengar: 10 soal, soal berupa suara.
 */
export function ChoiceGame({ mode, lang, cards, pool, reverse, track, backLabel, onFinish, onMood }: GameProps & { mode: ChoiceMode }) {
  const listen = mode === "dengar";
  // Soal dengar selalu menjawab arti; selain itu mengikuti arah yang dipilih.
  const answerSide: "front" | "back" = listen ? "back" : reverse ? "front" : "back";
  const queue = useRef<GameCard[]>([]);
  const count = useRef(0);
  const nextCard = useCallback(() => {
    if (!queue.current.length) queue.current = shuffle(cards);
    return queue.current.shift()!;
  }, [cards]);
  const makeQuestion = useCallback((): Question => {
    const card = nextCard();
    const opts = [card, ...distractors(card, cards, pool, 3, answerSide)];
    return { n: ++count.current, card, options: shuffle(opts) };
  }, [nextCard, cards, pool, answerSide]);

  const [q, setQ] = useState<Question>(() => makeQuestion());
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [asked, setAsked] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [lives, setLives] = useState(LIVES);
  const [missed, setMissed] = useState<GameCard[]>([]);
  const [gain, setGain] = useState<{ id: number; text: string; bad?: boolean } | null>(null);
  const deadline = useRef(Date.now() + KILAT_MS);
  const [left, setLeft] = useState(KILAT_MS);
  const shownAt = useRef(Date.now());
  const over = useRef(false);
  const opts = useRef<HTMLDivElement>(null);
  const stats = useRef({ score, correct, asked, maxCombo, missed });
  stats.current = { score, correct, asked, maxCombo, missed };

  const finish = useCallback(() => {
    if (over.current) return;
    over.current = true;
    const s = stats.current;
    const stars =
      mode === "kilat" ? starsFor(s.correct, [10, 18, 26]) : mode === "bertahan" ? starsFor(s.correct, [10, 20, 35]) : starsFor(Math.round((s.correct / DENGAR_N) * 100), [60, 80, 100]);
    onFinish({
      mode,
      correct: s.correct,
      total: s.asked,
      score: s.score,
      stars,
      maxCombo: s.maxCombo,
      missed: dedupe(s.missed),
      detail:
        mode === "kilat"
          ? `${s.correct} benar dalam 60 detik`
          : mode === "bertahan"
            ? `Bertahan sampai ${s.correct} jawaban benar`
            : `${s.correct} dari ${DENGAR_N} benar`,
    });
  }, [mode, onFinish]);

  // Waktu mode kilat. Hanya bergantung pada mode: render ulang induk (mis. ekspresi
  // Ikana berganti) tidak boleh memulai ulang hitungan mundur.
  const finishRef = useRef(finish);
  useEffect(() => {
    finishRef.current = finish;
  });
  useEffect(() => {
    if (mode !== "kilat") return;
    deadline.current = Date.now() + KILAT_MS;
    const t = window.setInterval(() => {
      const ms = Math.max(0, deadline.current - Date.now());
      setLeft(ms);
      if (ms <= 0) {
        window.clearInterval(t);
        sfx.done();
        finishRef.current();
      }
    }, 100);
    return () => window.clearInterval(t);
  }, [mode]);

  // Soal dengar dibacakan otomatis.
  useEffect(() => {
    shownAt.current = Date.now();
    if (listen && q.card.say) {
      const t = window.setTimeout(() => speak(q.card.say!, lang.tts), 250);
      return () => window.clearTimeout(t);
    }
  }, [q, listen, lang.tts]);

  const answer = useCallback(
    (opt: GameCard) => {
      if (picked || over.current) return;
      const ok = opt.id === q.card.id || opt[answerSide] === q.card[answerSide];
      setPicked(opt.id);
      buzz(ok);
      setAsked((n) => n + 1);
      tuu({ type: "answer", correct: ok, source: "card" });
      let endNow = false;
      if (ok) {
        const c = combo + 1;
        const fast = mode === "kilat" && Date.now() - shownAt.current < 2500 ? 50 : 0;
        const pts = 100 * multiplier(c) + fast;
        burst(opts.current?.children[q.options.indexOf(opt)], "#2fb36b", 8 + 4 * multiplier(c));
        setCombo(c);
        setMaxCombo((m) => Math.max(m, c));
        setScore((s) => s + pts);
        setCorrect((n) => n + 1);
        setGain({ id: Date.now(), text: `+${pts}${multiplier(c) > 1 ? ` x${multiplier(c)}` : ""}` });
        if (c >= 3 && c % 3 === 0) sfx.combo(c);
        else sfx.right();
        onMood(c >= 5 ? "cheer" : "happy");
        if (track) clearMistake(lang.slug, q.card.id);
        if (mode === "dengar" && asked + 1 >= DENGAR_N) endNow = true;
      } else {
        sfx.wrong();
        onMood(lives <= 2 && mode === "bertahan" ? "think" : "sad");
        setCombo(0);
        setMissed((m) => [...m, q.card]);
        if (track) noteMistake(lang.slug, q.card.id);
        if (mode === "kilat") {
          deadline.current -= 3000;
          setGain({ id: Date.now(), text: "−3 dtk", bad: true });
        } else setGain(null);
        if (mode === "bertahan") {
          setLives((l) => l - 1);
          if (lives - 1 <= 0) endNow = true;
        }
        if (mode === "dengar" && asked + 1 >= DENGAR_N) endNow = true;
      }
      window.setTimeout(
        () => {
          if (endNow) {
            sfx.done();
            finish();
            return;
          }
          setPicked(null);
          setQ(makeQuestion());
        },
        ok ? 450 : 1100,
      );
    },
    [picked, q, answerSide, combo, mode, asked, lives, lang.slug, track, makeQuestion, finish, onMood],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof Element && e.target.closest("input, textarea, select")) return;
      if ((e.key === " " || e.key === "Enter") && e.target instanceof Element && e.target.closest("button, a")) return;
      const n = Number(e.key);
      if (n >= 1 && n <= q.options.length) answer(q.options[n - 1]);
      else if (listen && (e.key === " " || e.key === "r") && q.card.say) {
        e.preventDefault();
        speak(q.card.say, lang.tts);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [answer, q, listen, lang.tts]);

  const mult = multiplier(combo);
  const promptTarget = !listen && !reverse;

  return (
    <div className="cg-choice">
      <div className="cg-hud">
        <span className="cg-score" aria-label={`Skor ${score}`}>
          {score.toLocaleString("id-ID")}
        </span>
        {combo >= 2 && (
          <span className="cg-combo" data-mult={mult} key={combo}>
            <Flame size={16} aria-hidden /> {combo} combo{mult > 1 ? ` · x${mult}` : ""}
          </span>
        )}
        <span className="cg-hud-end">
          {mode === "kilat" && (
            <span className="cg-timer" data-low={left < 10_000 || undefined}>
              <Timer size={16} aria-hidden /> {Math.ceil(left / 1000)} dtk
            </span>
          )}
          {mode === "bertahan" && (
            <span className="cg-lives" aria-label={`${lives} nyawa`}>
              {Array.from({ length: LIVES }, (_, i) => (
                <Heart key={i} size={18} className={i < lives ? "on" : "off"} aria-hidden />
              ))}
            </span>
          )}
          {mode === "dengar" && (
            <span className="cg-count">
              {Math.min(asked + 1, DENGAR_N)}/{DENGAR_N}
            </span>
          )}
        </span>
      </div>
      {mode === "kilat" && (
        <div className="cg-progress cg-time" aria-hidden>
          <span style={{ width: `${(left / KILAT_MS) * 100}%` }} />
        </div>
      )}

      <div className="cg-prompt-box">
      {gain && (
        <span className="cg-gain" key={gain.id} data-bad={gain.bad || undefined} aria-hidden>
          {gain.text}
        </span>
      )}
      <div className="cg-prompt" key={q.n}>
        {listen ? (
          <button type="button" className="cg-listen" onClick={() => q.card.say && speak(q.card.say, lang.tts)} aria-label="Putar lagi">
            <Volume2 size={44} aria-hidden />
            <span className="small">Ketuk untuk mendengar lagi</span>
          </button>
        ) : promptTarget ? (
          <TargetText card={q.card} lang={lang} big />
        ) : (
          <span className="cg-id">{q.card.back}</span>
        )}
        <span className="cg-hint">{listen ? `Apa ${backLabel}nya?` : promptTarget ? `Pilih ${backLabel}nya` : `Pilih dalam bahasa ${lang.name}`}</span>
      </div>
      </div>

      <div className="cg-options" ref={opts} role="group" aria-label="Pilihan jawaban">
        {q.options.map((o, idx) => {
          const isRight = o.id === q.card.id;
          const state = picked ? (isRight ? "right" : o.id === picked ? "wrong" : "dim") : undefined;
          return (
            <button key={o.id} type="button" className="cg-option" data-state={state} disabled={!!picked} onClick={() => answer(o)}>
              <span className="cg-key" aria-hidden>
                {idx + 1}
              </span>
              {answerSide === "front" ? <TargetText card={o} lang={lang} /> : <span>{o.back}</span>}
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="assertive">
        {picked ? (picked === q.card.id ? "Benar" : `Salah. Jawabannya ${answerSide === "front" ? q.card.front : q.card.back}`) : ""}
      </p>
    </div>
  );
}

function dedupe(list: GameCard[]) {
  const seen = new Set<string>();
  return list.filter((c) => (seen.has(c.id) ? false : (seen.add(c.id), true)));
}

