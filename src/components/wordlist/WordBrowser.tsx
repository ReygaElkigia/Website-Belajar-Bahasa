"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { Check, Play, Search, X } from "lucide-react";
import { themeFor, themeVars } from "@/data/themes";
import { POS_LABEL, type ListWord } from "@/data/wordlists/meta";
import { SpeakButton } from "@/components/Speak";
import { sfx } from "@/lib/sfx";
import { tuu } from "@/lib/companion";
import { isWordKnown, recordWord, setWordKnown, useWordScores, wordKey } from "@/lib/wordScores";
import { usePathname } from "next/navigation";
import { ReportButton } from "@/components/ReportButton";

type Filter = "semua" | "belum" | "hafal";

interface Props {
  slug: string;
  /** Kode bahasa untuk suara dan atribut lang, mis. "ja-JP". */
  tts: string;
  label: string;
  words: ListWord[];
}

/** Bacaan di bawah kata: kana dan romaji (Jepang), pinyin (Mandarin), atau jenis kata (Inggris). */
function readingOf(w: ListWord) {
  if (w.p) return POS_LABEL[w.p] ?? w.p;
  return [w.k, w.r].filter(Boolean).join(" · ");
}

/** Teks yang dibacakan: kana untuk kata berkanji supaya suara perangkat tidak salah baca. */
const spoken = (w: ListWord) => w.k ?? w.w;
const first = (m: string) => m.split(";")[0].trim();

export function WordBrowser({ slug, tts, label, words }: Props) {
  const scores = useWordScores();
  const path = usePathname();
  const [filter, setFilter] = useState<Filter>("semua");
  const [query, setQuery] = useState("");
  const [quiz, setQuiz] = useState(false);

  const key = (w: ListWord) => wordKey(slug, w.w);
  const known = words.filter((w) => isWordKnown(scores, key(w))).length;
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return words
      .filter((w) => (filter === "semua" ? true : (filter === "hafal") === isWordKnown(scores, wordKey(slug, w.w))))
      .filter((w) => !q || w.w.toLowerCase().includes(q) || w.m.toLowerCase().includes(q) || (w.r ?? "").toLowerCase().includes(q) || (w.k ?? "").includes(q));
  }, [words, filter, query, scores, slug]);

  return (
    <div className="kj wl">
      <div className="kj-bar">
        <div className="kj-count">
          <span>
            <strong>{known}</strong> dari {words.length} kata hafal
          </span>
          <span className="kj-meter" aria-hidden>
            <i style={{ width: `${(known / Math.max(1, words.length)) * 100}%` }} />
          </span>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setQuiz(true)} disabled={words.length < 4}>
          <Play size={16} aria-hidden /> Kuis 10 soal
        </button>
      </div>

      <div className="kj-tools">
        <div className="seg" role="radiogroup" aria-label="Saring kata">
          {(["semua", "belum", "hafal"] as Filter[]).map((f) => (
            <button key={f} type="button" role="radio" aria-checked={filter === f} onClick={() => setFilter(f)}>
              {f === "semua" ? "Semua" : f === "belum" ? "Belum hafal" : "Sudah hafal"}
            </button>
          ))}
        </div>
        <label className="kj-search">
          <Search size={16} aria-hidden />
          <span className="sr-only">Cari kata atau arti</span>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari kata atau arti" />
        </label>
      </div>

      {shown.length ? (
        <ul className="wl-list">
          {shown.map((w) => {
            const k = key(w);
            const ok = isWordKnown(scores, k);
            return (
              <li key={k} className="wl-row" data-known={ok}>
                <span className="wl-word">
                  <span className="wl-w" lang={tts}>
                    {w.w}
                  </span>
                  <span className="wl-r">{readingOf(w)}</span>
                </span>
                <span className="wl-m">{w.m}</span>
                <span className="wl-act">
                  <SpeakButton text={spoken(w)} lang={tts} label={`Dengarkan: ${w.w}`} />
                  <button
                    type="button"
                    className="wl-known"
                    aria-pressed={ok}
                    aria-label={ok ? `Batalkan tanda hafal: ${w.w}` : `Tandai hafal: ${w.w}`}
                    title={ok ? "Sudah hafal" : "Tandai hafal"}
                    onClick={() => setWordKnown(k, !ok)}
                  >
                    <Check size={18} aria-hidden />
                  </button>
                  <ReportButton
                    variant="icon"
                    target={{
                      kind: "kata",
                      lang: slug,
                      ref: `kosakata/${k}`,
                      where: `Kosakata ${label}`,
                      href: path,
                      text: [w.w, readingOf(w), w.m].filter(Boolean).join(" · "),
                    }}
                  />
                </span>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="kj-empty muted">
          {filter === "hafal" ? "Belum ada kata yang ditandai hafal. Coba kuisnya, atau ketuk tanda centang di samping kata." : "Tidak ada kata yang cocok."}
        </p>
      )}

      {quiz && <WordQuiz slug={slug} tts={tts} label={label} words={words} onClose={() => setQuiz(false)} />}
    </div>
  );
}

/* ---------- Kuis ---------- */

interface Q {
  kind: "arti" | "kata";
  word: ListWord;
  options: string[];
  answer: number;
}

function shuffle<T>(a: T[]) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

function buildQuiz(slug: string, words: ListWord[], scores: Record<string, number>): Q[] {
  const fresh = shuffle(words.filter((w) => !isWordKnown(scores, wordKey(slug, w.w))));
  const picked = [...fresh, ...shuffle(words.filter((w) => isWordKnown(scores, wordKey(slug, w.w))))].slice(0, 10);
  return picked.map((word, n) => {
    const kind: Q["kind"] = n % 2 ? "kata" : "arti";
    const others = shuffle(words.filter((x) => x.w !== word.w && first(x.m) !== first(word.m))).slice(0, 3);
    const right = kind === "arti" ? first(word.m) : word.w;
    const options = shuffle([right, ...others.map((x) => (kind === "arti" ? first(x.m) : x.w))]);
    return { kind, word, options, answer: options.indexOf(right) };
  });
}

function WordQuiz({ slug, tts, label, words, onClose }: Props & { onClose: () => void }) {
  const scores = useWordScores();
  const [round, setRound] = useState(0);
  // Soal disusun sekali per putaran; skor terbaru dibaca saat itu saja.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const qs = useMemo(() => buildQuiz(slug, words, scores), [slug, words, round]);
  const [n, setN] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [right, setRight] = useState(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const q = qs[n];
  const done = n >= qs.length;

  const answer = (i: number) => {
    if (!q || pick !== null) return;
    setPick(i);
    const ok = i === q.answer;
    if (ok) setRight((x) => x + 1);
    recordWord(wordKey(slug, q.word.w), ok);
    (ok ? sfx.right : sfx.wrong)();
    tuu({ type: "answer", correct: ok, source: "quiz" });
  };

  const next = () => {
    setPick(null);
    setN((x) => x + 1);
    if (n + 1 >= qs.length) tuu({ type: "finish", source: "quiz", score: right, total: qs.length });
  };

  const restart = () => {
    setN(0);
    setPick(null);
    setRight(0);
    setRound((r) => r + 1);
  };

  return createPortal(
    <div className="themed kj-overlay" style={themeVars(themeFor(slug))} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="kj-sheet" role="dialog" aria-modal="true" aria-label={`Kuis kosakata ${label}`}>
        <button type="button" className="kj-close" onClick={onClose} aria-label="Tutup">
          <X size={20} aria-hidden />
        </button>
        <div className="kj-quiz">
          {!done && q && (
            <>
              <div className="kj-quiz-top">
                <span className="tiny muted">
                  Soal {n + 1} dari {qs.length}
                </span>
                <span className="kj-meter" aria-hidden>
                  <i style={{ width: `${(n / qs.length) * 100}%` }} />
                </span>
              </div>
              <p className="kj-quiz-sub">{q.kind === "arti" ? "Apa arti kata ini?" : "Kata mana yang artinya ini?"}</p>
              {q.kind === "arti" ? (
                <div className="wl-prompt">
                  <span lang={tts}>{q.word.w}</span>
                  <SpeakButton text={spoken(q.word)} lang={tts} size="lg" />
                </div>
              ) : (
                <p className="kj-quiz-prompt is-text">{first(q.word.m)}</p>
              )}
              <div className="kj-quiz-opts" role="group" aria-label="Pilihan jawaban">
                {q.options.map((o, i) => (
                  <button
                    key={o + i}
                    type="button"
                    className="kj-opt"
                    lang={q.kind === "kata" ? tts : undefined}
                    data-state={pick === null ? undefined : i === q.answer ? "right" : i === pick ? "wrong" : "dim"}
                    onClick={() => answer(i)}
                    disabled={pick !== null}
                  >
                    {o}
                  </button>
                ))}
              </div>
              {pick !== null && (
                <div className="kj-quiz-feedback" data-ok={pick === q.answer}>
                  <p>
                    <strong>{pick === q.answer ? "Benar!" : "Belum tepat."}</strong>{" "}
                    <span lang={tts}>{q.word.w}</span>
                    {readingOf(q.word) && !q.word.p ? ` (${readingOf(q.word)})` : ""} artinya {q.word.m.replaceAll(";", ",")}.
                  </p>
                  <button type="button" className="btn btn-primary" onClick={next} autoFocus>
                    {n + 1 >= qs.length ? "Lihat hasil" : "Lanjut"}
                  </button>
                </div>
              )}
            </>
          )}
          {done && (
            <div className="kj-quiz-done">
              <p className="kj-quiz-score">
                {right}/{qs.length}
              </p>
              <p>{right === qs.length ? "Sempurna! Kata yang benar dua kali otomatis ditandai hafal." : "Kata yang kamu jawab benar dua kali langsung ditandai hafal. Yang salah nanti muncul lagi."}</p>
              <div className="row">
                <button type="button" className="btn btn-primary" onClick={restart}>
                  Kuis lagi
                </button>
                <button type="button" className="btn" onClick={onClose}>
                  Selesai
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
