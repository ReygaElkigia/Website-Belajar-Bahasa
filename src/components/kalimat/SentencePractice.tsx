"use client";

import Link from "@/components/Link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Check, Eye, RotateCcw, Shuffle, Volume2, X } from "lucide-react";
import { loadKalimat, sameTokens, tatoebaUrl, tokenize, type Kalimat, type KalimatData } from "@/lib/kalimat";
import { speak } from "@/lib/speech";
import { gainXp, noteSkill } from "@/lib/progress";
import { tuu } from "@/lib/companion";
import { CHEER_RIGHT, CHEER_WRONG, PRAISE, XP } from "@/data/gamify";
import { MascotSays } from "@/components/mascot/Mascot";
import { SentenceText } from "./SentenceText";

export interface PracticeUnit {
  id: string;
  title: string;
  level: string;
}

type Question =
  | { kind: "susun"; s: Kalimat; tokens: string[]; bank: { w: string; key: number }[] }
  | { kind: "arti"; s: Kalimat; options: string[] };

const ROUND = 10;

function shuffle<T>(a: T[]): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

function buildRound(pool: Kalimat[], all: Kalimat[], tts: string): Question[] {
  const picked = shuffle(pool).slice(0, ROUND);
  return picked.map((s, i) => {
    const tokens = tokenize(s.t, tts);
    // Susun kalimat untuk kalimat 3-9 keping; selain itu (dan berselang-seling) dengar lalu pilih arti.
    if (i % 2 === 0 && tokens.length >= 3 && tokens.length <= 9) {
      let bank = shuffle(tokens.map((w, key) => ({ w, key })));
      if (bank.every((b, k) => b.key === k)) bank = [...bank.slice(1), bank[0]];
      return { kind: "susun", s, tokens, bank };
    }
    const others = shuffle([...new Set(all.filter((x) => x.ind !== s.ind).map((x) => x.ind))]).slice(0, 3);
    return { kind: "arti", s, options: shuffle([s.ind, ...others]) };
  });
}

/**
 * Latihan dengan kalimat nyata Tatoeba: menyusun kepingan kata menjadi kalimat
 * dan mendengarkan kalimat lalu memilih artinya.
 */
export function SentencePractice({
  slug,
  tts,
  dir,
  langName,
  units,
}: {
  slug: string;
  tts: string;
  dir: "ltr" | "rtl";
  langName: string;
  units: PracticeUnit[];
}) {
  const [data, setData] = useState<KalimatData | null>(null);
  const [error, setError] = useState(false);
  const [unit, setUnit] = useState<string>("semua");
  const [round, setRound] = useState<Question[] | null>(null);
  const [n, setN] = useState(0);
  const [right, setRight] = useState(0);
  // Susun: urutan kunci keping yang sudah dipilih. Arti: pilihan.
  const [chosen, setChosen] = useState<number[]>([]);
  const [picked, setPicked] = useState<string | null>(null);
  const [checked, setChecked] = useState<boolean | null>(null);
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    loadKalimat(slug)
      .then(setData)
      .catch(() => setError(true));
    const u = new URLSearchParams(window.location.search).get("unit");
    if (u) setUnit(u);
  }, [slug]);

  const available = useMemo(() => units.filter((u) => (data?.unit[u.id]?.length ?? 0) > 0), [units, data]);
  const all = useMemo(() => (data ? Object.values(data.unit).flat() : []), [data]);
  const pool = useMemo(() => (unit === "semua" ? all : (data?.unit[unit] ?? [])), [unit, all, data]);

  const start = useCallback(() => {
    if (!pool.length) return;
    setRound(buildRound(pool, all, tts));
    setN(0);
    setRight(0);
    setChosen([]);
    setPicked(null);
    setChecked(null);
    setShowText(false);
  }, [pool, all, tts]);

  const q = round?.[n];
  const finished = !!round && n >= round.length;

  // Soal dengar diputar otomatis saat muncul.
  useEffect(() => {
    if (q?.kind === "arti" && checked === null) speak(q.s.t, tts);
  }, [q, checked, tts]);

  const answer = (ok: boolean) => {
    setChecked(ok);
    tuu({ type: "answer", correct: ok, source: "quiz" });
    if (q) noteSkill(slug, q.kind === "arti" ? "dengar" : "tulis", ok);
    if (ok) {
      setRight((r) => r + 1);
      gainXp(XP.correct, "Kalimat benar", slug);
    }
    if (q) speak(q.s.t, tts);
  };

  const next = () => {
    setN((x) => x + 1);
    setChosen([]);
    setPicked(null);
    setChecked(null);
    setShowText(false);
  };

  useEffect(() => {
    if (finished && round?.length) tuu({ type: "finish", source: "quiz", score: Math.round((right / round.length) * 100) });
  }, [finished, round, right]);

  if (error) return <p className="muted">Kalimat belum bisa dimuat. Cek koneksimu, lalu muat ulang halaman.</p>;
  if (!data) return <p className="muted" aria-live="polite">Memuat kalimat…</p>;

  const total = all.length;
  const unitPicker = (
    <div className="stack">
      <label className="small" htmlFor="kalimat-unit" style={{ fontWeight: 600 }}>
        Pilih unit
      </label>
      <select id="kalimat-unit" className="select" value={unit} onChange={(e) => setUnit(e.target.value)}>
        <option value="semua">Semua unit ({total} kalimat)</option>
        {available.map((u, i) => (
          <option key={u.id} value={u.id}>
            {i + 1}. {u.title} ({u.level}) · {data.unit[u.id].length} kalimat
          </option>
        ))}
      </select>
    </div>
  );

  if (!round) {
    return (
      <div className="quiz panel kalimat-start">
        {unitPicker}
        <ul className="kalimat-modes">
          <li>
            <Shuffle size={20} aria-hidden />
            <span>
              <strong>Susun kalimat.</strong> Lihat artinya dalam bahasa Indonesia, lalu ketuk kepingan kata bahasa {langName} sesuai urutan.
            </span>
          </li>
          <li>
            <Volume2 size={20} aria-hidden />
            <span>
              <strong>Dengar dan pilih arti.</strong> Kalimatnya diputar tanpa teks, lalu kamu pilih terjemahan yang tepat.
            </span>
          </li>
        </ul>
        <button type="button" className="btn btn-primary" onClick={start} disabled={!pool.length}>
          Mulai {Math.min(ROUND, pool.length)} soal
        </button>
      </div>
    );
  }

  if (finished) {
    const score = Math.round((right / round.length) * 100);
    return (
      <div className="quiz panel" aria-live="polite">
        <MascotSays mood={score >= 70 ? "cheer" : "happy"} size={110} live>
          {score >= 70 ? "Kalimat-kalimatnya sudah mulai terasa akrab!" : "Bagus untuk permulaan. Ulangi sekali lagi supaya makin lancar."}
        </MascotSays>
        <p className="mt-4" style={{ fontSize: 22, fontWeight: 600 }}>
          {right} dari {round.length} benar ({score})
        </p>
        <div className="btn-row mt-4">
          <button type="button" className="btn btn-primary" onClick={start}>
            <RotateCcw size={16} aria-hidden /> Ulangi dengan kalimat lain
          </button>
          <button type="button" className="btn" onClick={() => setRound(null)}>
            Ganti unit
          </button>
          {unit !== "semua" && (
            <Link className="btn btn-quiet" href={`/bahasa/${slug}/${unit}/#kalimat`}>
              Baca semua kalimat unit ini
            </Link>
          )}
        </div>
      </div>
    );
  }

  if (!q) return null;
  const isRight = checked === true;

  return (
    <div className="quiz kalimat-quiz">
      <div className="quiz-progress" aria-hidden>
        <i style={{ width: `${(n / round.length) * 100}%` }} />
      </div>
      <p className="muted small">
        Soal {n + 1} dari {round.length}. {q.kind === "susun" ? "Susun kalimat yang berarti:" : "Dengarkan, lalu pilih artinya."}
      </p>

      {q.kind === "susun" ? (
        <>
          <div className="quiz-prompt kalimat-prompt">
            <span className="big">{q.s.ind}</span>
            <button type="button" className="speak speak-lg" onClick={() => speak(q.s.t, tts)} aria-label="Dengarkan kalimatnya">
              <Volume2 size={24} aria-hidden />
            </button>
          </div>
          <div className="kalimat-answer" lang={tts} dir={dir} aria-label="Susunanmu" data-state={checked === null ? undefined : isRight ? "right" : "wrong"}>
            {chosen.length === 0 && <span className="muted small">Ketuk kepingan di bawah sesuai urutan.</span>}
            {chosen.map((key) => {
              const b = q.bank.find((x) => x.key === key)!;
              return (
                <button key={key} type="button" className="kalimat-chip" disabled={checked !== null} onClick={() => setChosen((c) => c.filter((k) => k !== key))}>
                  {b.w}
                </button>
              );
            })}
          </div>
          <div className="kalimat-bank" lang={tts} dir={dir}>
            {q.bank.map((b) => (
              <button
                key={b.key}
                type="button"
                className="kalimat-chip"
                data-used={chosen.includes(b.key) || undefined}
                disabled={chosen.includes(b.key) || checked !== null}
                onClick={() => setChosen((c) => [...c, b.key])}
              >
                {b.w}
              </button>
            ))}
          </div>
          {checked === null && (
            <div className="btn-row mt-4">
              <button
                type="button"
                className="btn btn-primary"
                disabled={chosen.length !== q.tokens.length}
                onClick={() =>
                  answer(
                    sameTokens(
                      chosen.map((k) => q.bank.find((b) => b.key === k)!.w),
                      q.tokens,
                    ),
                  )
                }
              >
                Periksa
              </button>
              <button type="button" className="btn btn-quiet" onClick={() => setChosen([])} disabled={!chosen.length}>
                Kosongkan
              </button>
            </div>
          )}
        </>
      ) : (
        <>
          <div className="quiz-prompt kalimat-prompt">
            <button type="button" className="speak speak-lg" onClick={() => speak(q.s.t, tts)} aria-label="Putar ulang kalimat">
              <Volume2 size={24} aria-hidden />
            </button>
            {showText || checked !== null ? (
              <SentenceText s={q.s} tts={tts} dir={dir} />
            ) : (
              <button type="button" className="btn btn-quiet btn-sm" onClick={() => setShowText(true)}>
                <Eye size={16} aria-hidden /> Tampilkan tulisan
              </button>
            )}
          </div>
          <ul className="options">
            {q.options.map((o, idx) => {
              const state = picked ? (o === q.s.ind ? "right" : o === picked ? "wrong" : undefined) : undefined;
              return (
                <li key={o}>
                  <button
                    type="button"
                    className="option"
                    data-state={state}
                    disabled={!!picked}
                    onClick={() => {
                      setPicked(o);
                      answer(o === q.s.ind);
                    }}
                  >
                    <kbd aria-hidden>{idx + 1}</kbd>
                    <span>{o}</span>
                    {state === "right" && <Check size={18} style={{ marginLeft: "auto", color: "var(--ok)" }} aria-label="Benar" />}
                    {state === "wrong" && <X size={18} style={{ marginLeft: "auto", color: "var(--margin)" }} aria-label="Salah" />}
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      )}

      {checked !== null && (
        <div className="feedback" data-ok={isRight} aria-live="polite">
          <MascotSays mood={isRight ? "happy" : "sad"} size={88} live>
            {isRight ? (
              <>
                <b lang={PRAISE[slug]?.tts}>{PRAISE[slug]?.text}</b> {CHEER_RIGHT[n % CHEER_RIGHT.length]}{" "}
                <span className="xp-chip">+{XP.correct} XP</span>
              </>
            ) : (
              CHEER_WRONG[n % CHEER_WRONG.length]
            )}
          </MascotSays>
          <span className="stack" style={{ gap: 4 }}>
            <SentenceText s={q.s} tts={tts} dir={dir} />
            <span className="small">&ldquo;{q.s.ind}&rdquo;</span>
            {q.s.src === "tutur" ? (
              <span className="tiny muted">Contoh Tutur · belum diperiksa penutur asli</span>
            ) : (
              <a className="tiny muted" href={tatoebaUrl(q.s.id)} target="_blank" rel="noreferrer">
                Tatoeba #{q.s.id}
              </a>
            )}
          </span>
          <button type="button" className="btn btn-primary btn-sm" onClick={next} autoFocus>
            {n + 1 === round.length ? "Lihat hasil" : "Soal berikutnya"}
          </button>
        </div>
      )}
    </div>
  );
}
