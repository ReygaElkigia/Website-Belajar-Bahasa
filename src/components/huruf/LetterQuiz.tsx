"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, Check, Flame, RotateCcw, Volume2 } from "lucide-react";
import type { Glyph as Letter, GlyphSection } from "@/data/types";
import { MASTER, noteLetter, useLetterScores } from "@/lib/letterScores";
import { gainXp } from "@/lib/progress";
import { sfx } from "@/lib/sfx";
import { hasNativeAudio, speak, useVoiceStatus } from "@/lib/speech";
import { tuu } from "@/lib/companion";
import { burst, buzz } from "@/components/lesson/lessonFx";
import { ScoreRing } from "@/components/exam/ScoreRing";
import { ROUND, makeRound, sayOf, uniq, type Question } from "./letters";

const XP_EACH = 2;

interface Props {
  slug: string;
  tts: string;
  dir: "ltr" | "rtl";
  section: GlyphSection;
  sections: GlyphSection[];
  onExit: () => void;
  /** Putaran berikutnya: papan yang memilih bagiannya. */
  onAgain: () => void;
}

/** Tebak huruf: sepuluh soal pendek, langsung mulai. */
export function LetterQuiz({ slug, tts, dir, section, sections, onExit, onAgain }: Props) {
  const scores = useLetterScores(slug);
  const voice = useVoiceStatus(tts);
  const [round] = useState<Question[]>(() => {
    const audible = (g: Letter) => {
      // Contoh kata sudah menyebut jawabannya, dan jamo lepas dibaca suara perangkat dengan namanya.
      if (g.say || g.char.length > 3) return false;
      return !!hasNativeAudio(g.char, tts) || (voice === "ok" && !/[\u3131-\u318e]/.test(g.char));
    };
    return makeRound(uniq(section.items), uniq(sections.flatMap((s) => s.items)), (c) => scores[c] ?? 0, MASTER, audible);
  });
  const [k, setK] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [marks, setMarks] = useState<boolean[]>([]);
  const [combo, setCombo] = useState(0);
  const [fresh, setFresh] = useState<Letter[]>([]);
  const [missed, setMissed] = useState<Letter[]>([]);
  const opts = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  const q = round[k];
  const done = !q;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (q?.ask !== "dengar") return;
    const t = window.setTimeout(() => speak(sayOf(q.letter), tts), 250);
    return () => window.clearTimeout(t);
  }, [q, tts]);

  const answer = useCallback(
    (o: Letter) => {
      if (!q || picked) return;
      const ok = o.char === q.letter.char;
      setPicked(o.char);
      setMarks((m) => [...m, ok]);
      buzz(ok);
      tuu({ type: "answer", correct: ok, source: "card" });
      const now = noteLetter(slug, q.letter.char, ok);
      if (ok) {
        const c = combo + 1;
        setCombo(c);
        if (c >= 3 && c % 3 === 0) sfx.combo(c);
        else sfx.right();
        burst(opts.current?.children[q.options.indexOf(o)], "#2fb36b", 12);
        if (now) setFresh((l) => [...l, q.letter]);
      } else {
        setCombo(0);
        sfx.wrong();
        setMissed((l) => (l.some((x) => x.char === q.letter.char) ? l : [...l, q.letter]));
      }
      if (q.ask !== "dengar") speak(sayOf(q.letter), tts);
      timer.current = window.setTimeout(
        () => {
          setPicked(null);
          setK(k + 1);
        },
        ok ? 900 : 2000,
      );
    },
    [q, picked, combo, k, slug, tts],
  );

  useEffect(() => {
    if (!q) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || (e.target instanceof Element && e.target.closest("input, textarea, select"))) return;
      const o = q.options[Number(e.key) - 1];
      if (o) answer(o);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [q, answer]);

  const right = marks.filter(Boolean).length;
  const pct = Math.round((right / ROUND) * 100);
  // Sekali per putaran, juga saat React menjalankan efek dua kali di pengembangan.
  const closed = useRef(false);
  useEffect(() => {
    if (!done || closed.current) return;
    closed.current = true;
    sfx.done();
    if (right) gainXp(right * XP_EACH, "Tebak huruf", slug);
    tuu({ type: "finish", source: "card", score: pct, total: ROUND });
    if (pct >= 80) window.dispatchEvent(new CustomEvent("tutur:confetti", { detail: { power: pct === 100 ? 1.4 : 0.9 } }));
  }, [done, right, pct, slug]);

  const total = useMemo(() => uniq(section.items), [section]);
  const mastered = total.filter((g) => (scores[g.char] ?? 0) >= MASTER).length;

  if (done)
    return (
      <div className="lq lq-end">
        <ScoreRing value={pct} label="Skor tebak huruf" big />
        <h2>{pct === 100 ? "Sempurna!" : pct >= 80 ? "Hebat!" : pct >= 50 ? "Lumayan!" : "Pelan-pelan saja"}</h2>
        <p>
          {right} dari {ROUND} benar{right > 0 && `, +${right * XP_EACH} XP`}. {section.title}: {mastered} dari {total.length} huruf dikuasai.
        </p>
        {!fresh.length && mastered < total.length && <p className="small muted">Sebuah huruf dikuasai setelah {MASTER} kali kamu jawab benar.</p>}
        {fresh.length > 0 && <Row title="Baru dikuasai" letters={fresh} tts={tts} dir={dir} good />}
        {missed.length > 0 && <Row title="Masih perlu dilatih (ketuk untuk mendengar)" letters={missed} tts={tts} dir={dir} />}
        <div className="btn-row lq-actions">
          <button type="button" className="btn btn-primary" onClick={onAgain}>
            <RotateCcw size={18} aria-hidden /> Main lagi
          </button>
          <button type="button" className="btn" onClick={onExit}>
            Kembali ke tabel
          </button>
        </div>
      </div>
    );

  const char = (g: Letter) => (
    <span className="lq-char" data-long={[...g.char].length > 3 || undefined} lang={tts} dir={dir}>
      {g.char}
    </span>
  );
  return (
    <div className="lq">
      <div className="cg-play-top">
        <button type="button" className="cg-back" onClick={onExit}>
          <ArrowLeft size={18} aria-hidden /> Keluar
        </button>
        <span className="cg-play-title">Tebak huruf · {section.title}</span>
        {combo >= 2 && (
          <span className="cg-combo lq-combo" key={combo}>
            <Flame size={16} aria-hidden /> {combo} beruntun
          </span>
        )}
      </div>
      <div className="lq-dots" role="img" aria-label={`Soal ${k + 1} dari ${ROUND}, ${right} benar`}>
        {round.map((r) => (
          <i key={r.n} data-state={r.n < marks.length ? (marks[r.n] ? "right" : "wrong") : r.n === k ? "now" : undefined} />
        ))}
      </div>
      <div className="cg-prompt lq-prompt" key={q.n}>
        {q.ask === "lihat" ? (
          char(q.letter)
        ) : q.ask === "cari" ? (
          <span className="lq-sound">{q.letter.roman}</span>
        ) : (
          <button type="button" className="cg-listen" onClick={() => speak(sayOf(q.letter), tts)} aria-label="Putar lagi">
            <Volume2 size={44} aria-hidden />
            <span className="small">Ketuk untuk mendengar lagi</span>
          </button>
        )}
        <span className="cg-hint">{q.ask === "lihat" ? "Bagaimana bunyinya?" : q.ask === "cari" ? "Yang mana hurufnya?" : "Huruf mana yang kamu dengar?"}</span>
      </div>
      <div className="cg-options" ref={opts} role="group" aria-label="Pilihan jawaban">
        {q.options.map((o, i) => (
          <button key={o.char} type="button" className="cg-option" data-state={picked ? (o.char === q.letter.char ? "right" : o.char === picked ? "wrong" : "dim") : undefined} disabled={!!picked} onClick={() => answer(o)}>
            <span className="cg-key" aria-hidden>
              {i + 1}
            </span>
            {q.ask === "lihat" ? <span>{o.roman}</span> : char(o)}
            {/* Sesudah dijawab, huruf dan bunyinya tampil berdampingan. */}
            {picked && (o.char === q.letter.char || o.char === picked) && <span className="lq-pair">{q.ask === "lihat" ? char(o) : o.roman}</span>}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="assertive">
        {picked ? (picked === q.letter.char ? "Benar" : `Salah. ${q.letter.char} dibaca ${q.letter.roman}`) : ""}
      </p>
    </div>
  );
}

function Row({ title, letters, tts, dir, good }: { title: string; letters: Letter[]; tts: string; dir: "ltr" | "rtl"; good?: boolean }) {
  return (
    <div className="lq-row">
      <p className="small muted">{title}</p>
      <ul>
        {letters.map((g, i) => (
          <li key={g.char} style={{ animationDelay: `${300 + i * 90}ms` }}>
            <button type="button" className="lq-mini" data-good={good || undefined} onClick={() => speak(sayOf(g), tts)} aria-label={`Dengarkan ${g.char}, dibaca ${g.roman}`}>
              <span lang={tts} dir={dir}>
                {g.char}
              </span>
              <small>{g.roman}</small>
              {good && <Check size={14} strokeWidth={3.5} aria-hidden />}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
