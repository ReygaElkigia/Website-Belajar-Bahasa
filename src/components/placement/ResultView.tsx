"use client";

import { useEffect, useRef } from "react";
import { Check, CircleHelp, Compass, RotateCcw, Volume2, X } from "lucide-react";
import { usePremiumLocked } from "@/components/account/PremiumGate";
import { calm } from "@/components/lesson/lessonFx";
import { mainForm } from "@/lib/lessons";
import { SKILLS, topPassed, type Mark, type PlacementLevel, type Run } from "@/lib/placement";
import { sfx } from "@/lib/sfx";
import { speak } from "@/lib/speech";
import { Climb } from "./Climb";
import type { PlacementLang } from "./PlacementRoom";

const rate = (l: Mark[]) => l.filter((m) => m.ok).length / l.length;

/** Kekuatan dan yang perlu dilatih, hanya bila bedanya jelas. */
function contrast(marks: Mark[]) {
  const s = SKILLS.map((k) => ({ ...k, l: marks.filter((m) => m.skill === k.id) }))
    .filter((k) => k.l.length > 1)
    .sort((a, b) => rate(b.l) - rate(a.l));
  if (s.length < 2 || rate(s[0].l) - rate(s[s.length - 1].l) < 0.3) return null;
  return { best: s[0].name.toLowerCase(), weak: s[s.length - 1].name.toLowerCase() };
}

/** Hasil tes: puncak yang dicapai, titik mulai di Jalur, rincian per keterampilan, dan yang meleset. */
export function ResultView({
  lang,
  levels,
  run,
  before,
  onApply,
  onAgain,
}: {
  lang: PlacementLang;
  levels: PlacementLevel[];
  run: Run;
  /** Level di tes sebelumnya, bila ada. */
  before?: string | null;
  onApply: (level: PlacementLevel | null) => void;
  onAgain: () => void;
}) {
  const top = topPassed(run.climb);
  const reached = top >= 0 ? levels[top] : null;
  const target = reached ? levels[Math.min(top + 1, levels.length - 1)] : null;
  const locked = usePremiumLocked(target?.level);
  const missed = run.marks.filter((m) => !m.ok);
  const tested = levels.flatMap((l, i) => (run.marks.some((m) => m.level === i) ? [{ i, name: l.level }] : []));
  const diff = contrast(run.marks);
  const was = before ? levels.findIndex((l) => l.level === before) : -1;
  // Berhenti sendiri di pos, padahal level berikutnya belum dicoba.
  const early = top >= 0 && top + 1 < levels.length && !run.climb[top + 1];
  const title = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    title.current?.focus({ preventScroll: true });
    const t = window.setTimeout(
      () => {
        if (!reached) return sfx.done();
        sfx.levelUp();
        window.dispatchEvent(new CustomEvent("tutur:confetti", { detail: { power: 1.3 } }));
      },
      calm() ? 0 : 500,
    );
    return () => window.clearTimeout(t);
    // Sekali saja saat hasilnya tampil.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="dl-end pt-result">
      <div className="dl-end-card">
        <Climb levels={levels.map((l) => l.level)} climb={run.climb} at={top} from={Math.max(-1, top - 1)} top={top} mood={reached ? "cheer" : "happy"} />
        <h2 ref={title} tabIndex={-1}>
          {reached ? `Perkiraan tingkatmu: ${reached.level}` : "Mulai dari dasar saja"}
        </h2>
        <p>{reached ? reached.goal : "Soal A1 masih terasa sulit, jadi paling pas mulai dari unit pertama. Semua orang mulai dari sini."}</p>
        {was >= 0 && top > was && <p className="pt-up">Naik dari {before} sejak tes sebelumnya!</p>}
        {early && <p className="pt-note">Kamu berhenti sebelum mencoba {levels[top + 1].level}, jadi kemampuanmu bisa saja lebih tinggi.</p>}
        <div className="dl-end-actions">
          <button type="button" className="btn btn-primary btn-lg" onClick={() => onApply(target)}>
            <Compass size={20} aria-hidden /> Mulai dari Unit {target ? target.unit.index + 1 : 1}
          </button>
          {target && (
            <button type="button" className="btn" onClick={() => onApply(null)}>
              Mulai dari unit pertama
            </button>
          )}
        </div>
        <p className="pt-note">
          Unit {(target ?? levels[0]).unit.index + 1}: {(target ?? levels[0]).unit.title}.{target && " Unit sebelumnya tetap terbuka kalau mau diulang."}
        </p>
        {locked && target && <p className="pt-note">Level {target.level} termasuk Premium. Semua unit A1 dan A2 gratis.</p>}
      </div>

      {tested.length > 0 && (
        <div className="dl-end-card dl-end-list">
          <h3>Hasil per keterampilan</h3>
          <table className="pt-grid">
            <thead>
              <tr>
                <td />
                {tested.map((t) => (
                  <th key={t.i} scope="col">
                    {t.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SKILLS.filter((s) => run.marks.some((m) => m.skill === s.id)).map((s) => (
                <tr key={s.id}>
                  <th scope="row">{s.name}</th>
                  {tested.map((t) => (
                    <td key={t.i}>
                      <span>
                        {run.marks
                          .filter((m) => m.level === t.i && m.skill === s.id)
                          .map((m, k) => (
                            <i key={k} data-state={m.ok ? "ok" : m.unsure ? "unsure" : "bad"}>
                              {m.ok ? <Check size={15} strokeWidth={4} aria-label="benar" /> : m.unsure ? <CircleHelp size={15} strokeWidth={3} aria-label="belum tahu" /> : <X size={15} strokeWidth={4} aria-label="salah" />}
                            </i>
                          ))}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {diff && (
            <p>
              Paling kuat: <strong>{diff.best}</strong>. Perlu lebih banyak latihan: <strong>{diff.weak}</strong>.
            </p>
          )}
          <p className="pt-note">Tes ini singkat, jadi hasilnya perkiraan, bukan sertifikat. Untuk latihan berformat ujian resmi, buka bagian Ujian.</p>
        </div>
      )}

      {missed.length > 0 && (
        <div className="dl-end-card dl-end-list">
          <h3>Yang belum kamu kuasai</h3>
          <ul className="dl-rows">
            {missed.map((m) => (
              <li key={m.item.id} className="dl-row">
                <button type="button" className="dl-play" onClick={() => speak(mainForm(m.item.word), lang.tts)} aria-label={`Dengarkan ${mainForm(m.item.word)}`}>
                  <Volume2 size={20} aria-hidden />
                </button>
                <span className="dl-row-text">
                  <strong lang={lang.tts} dir={lang.dir}>
                    {mainForm(m.item.word)}
                  </strong>
                  {m.item.roman && <span className="dl-roman">{m.item.roman}</span>}
                  <span className="dl-mean">{m.item.meaning}</span>
                </span>
                <span className="pt-chip">{levels[m.level].level}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      <button type="button" className="btn pt-retry" onClick={onAgain}>
        <RotateCcw size={18} aria-hidden /> Ulangi tes
      </button>
    </div>
  );
}
