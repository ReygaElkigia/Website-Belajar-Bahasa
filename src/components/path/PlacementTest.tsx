"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Volume2, X } from "lucide-react";
import { speak } from "@/lib/speech";
import { setPlacement, useProgress } from "@/lib/progress";
import { Mascot } from "@/components/mascot/Mascot";

interface PItem {
  id: string;
  word: string;
  roman?: string;
  meaning: string;
}

export interface PlacementLevel {
  level: string;
  unit: { id: string; index: number; title: string };
  words: PItem[];
  phrases: PItem[];
}

interface Q {
  level: number;
  item: PItem;
  options: string[];
  answer: number;
}

/** Tiga soal per level: dua kata dan satu frasa. Lulus level bila minimal dua benar. */
const PER_LEVEL = 3;
const NEED = 2;

function shuffle<T>(a: T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

function makeQuestions(levels: PlacementLevel[], li: number): Q[] {
  const lv = levels[li];
  const picks = [...shuffle(lv.words).slice(0, PER_LEVEL - 1), ...shuffle(lv.phrases.length ? lv.phrases : lv.words).slice(0, 1)];
  return picks.map((item) => {
    const pool = (lv.phrases.some((p) => p.id === item.id) ? lv.phrases : lv.words).filter((x) => x.meaning !== item.meaning);
    const wrong = shuffle([...new Set(pool.map((x) => x.meaning))]).slice(0, 3);
    const options = shuffle([item.meaning, ...wrong]);
    return { level: li, item, options, answer: options.indexOf(item.meaning) };
  });
}

export function PlacementTest({ lang, levels }: { lang: { slug: string; name: string; tts: string; dir: "ltr" | "rtl" }; levels: PlacementLevel[] }) {
  const router = useRouter();
  const p = useProgress();
  const [li, setLi] = useState(0);
  const [qs, setQs] = useState<Q[]>([]);
  const [qi, setQi] = useState(0);
  const [right, setRight] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [passed, setPassed] = useState(-1);
  const [done, setDone] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => setQs(makeQuestions(levels, 0)), [levels]);

  const q = qs[qi];
  const total = levels.length;
  const prevPlaced = p.placed?.[lang.slug];

  const choose = (k: number) => {
    if (picked !== null || !q) return;
    setPicked(k);
    if (k === q.answer) setRight((r) => r + 1);
  };

  const next = () => {
    if (!q) return;
    const r = right;
    if (qi + 1 < qs.length) {
      setQi(qi + 1);
      setPicked(null);
      return;
    }
    // Selesai satu level
    if (r >= NEED && li + 1 < total) {
      setPassed(li);
      setLi(li + 1);
      setQs(makeQuestions(levels, li + 1));
      setQi(0);
      setRight(0);
      setPicked(null);
      return;
    }
    setPassed(r >= NEED ? li : li - 1);
    setDone(true);
  };

  /** Unit awal: level pertama yang belum dikuasai. Bila semua lulus, mulai dari level tertinggi. */
  const target = useMemo(() => {
    const k = Math.min(passed + 1, total - 1);
    return passed < 0 ? null : levels[k];
  }, [passed, total, levels]);

  const apply = (unit: string | null) => {
    setPlacement(lang.slug, unit);
    router.push(`/bahasa/${lang.slug}/jalur/`);
  };

  if (!started) {
    return (
      <div className="panel placement">
        <div className="row" style={{ gap: 16, flexWrap: "nowrap", alignItems: "center" }}>
          <Mascot mood="happy" size={110} live />
          <div>
            <h2 style={{ marginBottom: 6 }}>Sekitar 3 sampai 5 menit</h2>
            <p className="small muted">
              Tiga soal untuk tiap level ({levels.map((l) => l.level).join(", ")}). Pilih arti yang paling tepat. Kalau belum tahu, tebak
              saja. Hasilnya cuma dipakai untuk menentukan titik mulai jalurmu.
            </p>
          </div>
        </div>
        {prevPlaced && (
          <p className="small mt-4">
            Kamu pernah ikut tes ini. Jalurmu sekarang dimulai dari unit{" "}
            <strong>{levels.find((l) => l.unit.id === prevPlaced)?.unit.title ?? prevPlaced}</strong>.
          </p>
        )}
        <div className="btn-row mt-5">
          <button type="button" className="btn btn-primary" onClick={() => setStarted(true)}>
            Mulai tes
          </button>
          <button type="button" className="btn btn-quiet" onClick={() => apply(null)}>
            Aku pemula, mulai dari awal
          </button>
        </div>
      </div>
    );
  }

  if (done) {
    const reached = passed >= 0 ? levels[passed].level : null;
    return (
      <div className="panel placement" aria-live="polite">
        <div className="row" style={{ gap: 16, flexWrap: "nowrap", alignItems: "center" }}>
          <Mascot mood={reached ? "cheer" : "think"} size={110} live />
          <div>
            <h2 style={{ marginBottom: 6 }}>{reached ? `Perkiraan levelmu: ${reached}` : "Mulai dari dasar saja"}</h2>
            <p className="small muted">
              {target
                ? `Jalurmu dimulai dari Unit ${target.unit.index + 1}: ${target.unit.title} (${target.level}). Unit sebelumnya tetap terbuka kalau kamu mau mengulang.`
                : "Soal A1 masih terasa sulit, jadi jalur paling pas dimulai dari unit pertama. Tidak apa-apa, semua orang mulai dari sini."}
            </p>
          </div>
        </div>
        <p className="tiny muted mt-4">
          Tes ini cuma mengecek kosakata dan frasa, jadi hasilnya sekadar perkiraan, bukan sertifikat. Mau latihan dengan format resmi? Buka bagian Ujian.
        </p>
        <div className="btn-row mt-5">
          {target ? (
            <button type="button" className="btn btn-primary" onClick={() => apply(target.unit.id)}>
              Mulai dari Unit {target.unit.index + 1}
            </button>
          ) : null}
          <button type="button" className={target ? "btn" : "btn btn-primary"} onClick={() => apply(null)}>
            Mulai dari unit pertama
          </button>
        </div>
      </div>
    );
  }

  if (!q) return null;
  const lv = levels[li];
  const step = li * PER_LEVEL + qi + 1;
  return (
    <div className="placement">
      <div className="row between" style={{ marginBottom: 10 }}>
        <p className="small muted">
          Level <span className="level-chip">{lv.level}</span> · soal {qi + 1} dari {PER_LEVEL}
        </p>
        <button type="button" className="btn btn-quiet btn-sm" onClick={() => setDone(true)}>
          Cukup sampai sini
        </button>
      </div>
      <div className="quiz-progress" aria-hidden>
        <i style={{ width: `${(step / (total * PER_LEVEL)) * 100}%` }} />
      </div>
      <div className="panel mt-4">
        <p className="small muted">Apa artinya?</p>
        <div className="row" style={{ gap: 12, alignItems: "center", marginTop: 6 }}>
          <p className="placement-word" lang={lang.tts} dir={lang.dir}>
            {q.item.word}
          </p>
          <button type="button" className="speak" onClick={() => speak(q.item.word, lang.tts)} aria-label="Dengarkan">
            <Volume2 size={18} strokeWidth={1.75} />
          </button>
        </div>
        {q.item.roman && <p className="term-roman">{q.item.roman}</p>}
        <ul className="options mt-4">
          {q.options.map((o, k) => {
            const state = picked === null ? undefined : k === q.answer ? "right" : k === picked ? "wrong" : undefined;
            return (
              <li key={o}>
                <button type="button" className="option" data-state={state} disabled={picked !== null} onClick={() => choose(k)}>
                  <span>{o}</span>
                  {state === "right" && <Check size={18} className="opt-icon ok" aria-label="Benar" />}
                  {state === "wrong" && <X size={18} className="opt-icon bad" aria-label="Salah" />}
                </button>
              </li>
            );
          })}
        </ul>
        {picked !== null && (
          <div className="btn-row mt-4">
            <button type="button" className="btn btn-primary" onClick={next} autoFocus>
              Lanjut
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
