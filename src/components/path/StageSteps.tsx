"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "@/components/Link";
import { BookOpenText, Brush, Check, ChevronDown, ClipboardCheck, Compass, Lightbulb, ListOrdered, Lock, Puzzle, Type } from "lucide-react";
import { PASS, useProgress, type ProgressState } from "@/lib/progress";
import { useBankScores } from "@/lib/examBank";
import { isPremium, isPremiumLevel, useAccount } from "@/lib/account";
import type { StageGuide } from "@/data/stageGuides/types";

export interface StageItem {
  id: string;
  title: string;
  level: string;
}

export interface StageExam {
  id: string;
  name: string;
  /** Jumlah soal di Bank soal ujian ini. */
  total: number;
  free: boolean;
}

export interface StageData {
  slug: string;
  huruf?: { href: string; title: string };
  units: StageItem[];
  kanji?: { href: string; label: string; count: number };
  grammar: StageItem[];
  readings: StageItem[];
  exams: StageExam[];
}

function useMounted() {
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return m;
}

/** Item yang sudah selesai di satu tahap: unit lulus, topik tata bahasa dilatih, bacaan dikerjakan. */
export function stageDone(p: ProgressState, d: Pick<StageData, "slug" | "units" | "grammar" | "readings">) {
  const units = d.units.filter((u) => (p.done[d.slug]?.[u.id] ?? 0) >= PASS).length;
  const grammar = d.grammar.filter((g) => p.grammar?.[d.slug]?.[g.id]).length;
  const readings = d.readings.filter((r) => p.reads?.[d.slug]?.[r.id] !== undefined).length;
  const total = d.units.length + d.grammar.length + d.readings.length;
  return { units, grammar, readings, pct: total ? Math.round(((units + grammar + readings) / total) * 100) : 0 };
}

function Meter({ value, max, label }: { value: number; max: number; label: string }) {
  const pct = max ? Math.round((value / max) * 100) : 0;
  return (
    <div className="stage-meter">
      <div className="bar" aria-hidden>
        <i style={{ width: `${pct}%` }} />
      </div>
      <span className="small muted">
        {value} dari {max} {label}
      </span>
    </div>
  );
}

function ItemRow({
  href,
  title,
  level,
  done,
  premium,
  detail,
}: {
  href: string;
  title: string;
  level: string;
  done: boolean;
  premium: boolean;
  /** Materi penjelasan; bila ada, baris bisa dibuka untuk membacanya. */
  detail?: ReactNode;
}) {
  if (detail)
    return (
      <li className="stage-item stage-item-more" data-done={done || undefined}>
        <details>
          <summary>
            <span className="stage-check" aria-hidden>
              {done ? <Check size={14} /> : null}
            </span>
            <span className="stage-item-title">{title}</span>
            <span className="level-chip">{level}</span>
            {premium ? <Lock size={14} aria-label="Premium" /> : null}
            {done ? <span className="sr-only">(selesai)</span> : null}
            <ChevronDown className="stage-chev" size={16} aria-hidden />
          </summary>
          <div className="stage-detail">{detail}</div>
        </details>
      </li>
    );
  return (
    <li className="stage-item" data-done={done || undefined}>
      <span className="stage-check" aria-hidden>
        {done ? <Check size={14} /> : null}
      </span>
      <Link href={href}>{title}</Link>
      <span className="level-chip">{level}</span>
      {premium ? <Lock size={14} aria-label="Premium" /> : null}
      {done ? <span className="sr-only">(selesai)</span> : null}
    </li>
  );
}

function ExamRow({ exam, locked, detail }: { exam: StageExam; locked: boolean; detail?: ReactNode }) {
  const scores = useBankScores(exam.id);
  const mounted = useMounted();
  const answered = mounted ? Object.keys(scores).length : 0;
  return (
    <li className="stage-exam">
      <Link href={`/ujian/${exam.id}/#bank-soal`} className="stage-exam-name">
        {exam.name}
        {locked ? <Lock size={14} aria-label="Premium" /> : null}
      </Link>
      <Meter value={Math.min(answered, exam.total)} max={exam.total} label="soal bank dijawab" />
      {detail ? (
        <details className="stage-more">
          <summary>
            Tentang ujian ini: format dan tips <ChevronDown className="stage-chev" size={16} aria-hidden />
          </summary>
          <div className="stage-detail">{detail}</div>
        </details>
      ) : null}
    </li>
  );
}

/** Langkah berurutan satu tahap, lengkap dengan progres yang tersimpan di perangkat. */
export function StageSteps({ data, guide, materials = {} }: { data: StageData; guide?: StageGuide; materials?: Record<string, ReactNode> }) {
  const p = useProgress();
  const account = useAccount();
  const mounted = useMounted();
  const premium = mounted && isPremium(account);
  const lock = (level: string) => !premium && isPremiumLevel(level);
  const done = stageDone(p, data);
  const base = `/bahasa/${data.slug}/`;
  const unitOk = (id: string) => mounted && (p.done[data.slug]?.[id] ?? 0) >= PASS;
  const nextUnit = data.units.find((u) => !unitOk(u.id)) ?? data.units[0];

  let n = 0;
  return (
    <div className="stage-steps-wrap">
      {guide ? (
        <section className="stage-guide" aria-labelledby="stage-guide-title">
          <h2 id="stage-guide-title" className="stage-title">
            <Compass size={18} aria-hidden /> Yang dipelajari di tahap ini
          </h2>
          <p>{guide.intro}</p>
          <ul className="stage-points">
            {guide.points.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <p className="stage-tip">
            <Lightbulb size={18} aria-hidden />
            <span>
              <strong>Saran belajar:</strong> {guide.tip}
            </span>
          </p>
        </section>
      ) : null}

      <div className="stage-summary">
        <div className="bar" aria-hidden>
          <i style={{ width: `${mounted ? done.pct : 0}%` }} />
        </div>
        <span className="small">
          <strong>{mounted ? done.pct : 0}%</strong> tahap ini selesai
        </span>
        {nextUnit ? (
          <Link className="btn btn-primary btn-sm" href={`${base}${nextUnit.id}/`}>
            {mounted && done.units ? "Lanjut" : "Mulai"}: {nextUnit.title}
          </Link>
        ) : null}
      </div>

      <ol className="stage-steps">
        {data.huruf ? (
          <li className="stage-step">
            <span className="stage-num" aria-hidden>{++n}</span>
            <div className="stage-body">
              <h2 className="stage-title">
                <Type size={18} aria-hidden /> Huruf dan bunyi
              </h2>
              <p className="small muted">Kenali aksara dan pelafalannya dulu: {data.huruf.title}.</p>
              <Link className="btn btn-sm" href={data.huruf.href}>
                Buka {data.huruf.title}
              </Link>
            </div>
          </li>
        ) : null}

        <li className="stage-step">
          <span className="stage-num" aria-hidden>{++n}</span>
          <div className="stage-body">
            <h2 className="stage-title">
              <ListOrdered size={18} aria-hidden /> Unit pelajaran
            </h2>
            <p className="small muted">Ketuk unit untuk membaca ringkasan, kata kunci, dan frasanya, lalu mulai pelajarannya. Unit lulus bila skornya minimal {PASS}%.</p>
            <Meter value={mounted ? done.units : 0} max={data.units.length} label="unit lulus" />
            <ul className="stage-items">
              {data.units.map((u) => (
                <ItemRow
                  key={u.id}
                  href={`${base}${u.id}/`}
                  title={u.title}
                  level={u.level}
                  done={unitOk(u.id)}
                  premium={lock(u.level)}
                  detail={materials[`unit:${u.id}`]}
                />
              ))}
            </ul>
          </div>
        </li>

        {data.kanji ? (
          <li className="stage-step">
            <span className="stage-num" aria-hidden>{++n}</span>
            <div className="stage-body">
              <h2 className="stage-title">
                <Brush size={18} aria-hidden /> Kanji {data.kanji.label}
              </h2>
              <p className="small muted">
                {data.kanji.count} kanji lengkap dengan bacaan on dan kun, contoh kata, dan urutan goresan.
              </p>
              {materials.kanji}
              <Link className="btn btn-sm" href={data.kanji.href}>
                Pelajari kanji {data.kanji.label}
              </Link>
            </div>
          </li>
        ) : null}

        {data.grammar.length ? (
          <li className="stage-step">
            <span className="stage-num" aria-hidden>{++n}</span>
            <div className="stage-body">
              <h2 className="stage-title">
                <Puzzle size={18} aria-hidden /> Tata bahasa
              </h2>
              <p className="small muted">Ketuk topik untuk membaca penjelasan dan contohnya, lalu kerjakan latihannya. Topik dihitung selesai setelah dilatih sekali.</p>
              <Meter value={mounted ? done.grammar : 0} max={data.grammar.length} label="topik dilatih" />
              <ul className="stage-items">
                {data.grammar.map((g) => (
                  <ItemRow
                    key={g.id}
                    href={`${base}tata-bahasa/latihan/?t=${g.id}`}
                    title={g.title}
                    level={g.level}
                    done={mounted && !!p.grammar?.[data.slug]?.[g.id]}
                    premium={false}
                    detail={materials[`grammar:${g.id}`]}
                  />
                ))}
              </ul>
            </div>
          </li>
        ) : null}

        {data.readings.length ? (
          <li className="stage-step">
            <span className="stage-num" aria-hidden>{++n}</span>
            <div className="stage-body">
              <h2 className="stage-title">
                <BookOpenText size={18} aria-hidden /> Bacaan bertingkat
              </h2>
              <p className="small muted">Teks pendek bersuara dengan soal pemahaman di akhirnya.</p>
              <Meter value={mounted ? done.readings : 0} max={data.readings.length} label="bacaan dikerjakan" />
              <ul className="stage-items">
                {data.readings.map((r) => (
                  <ItemRow
                    key={r.id}
                    href={`${base}bacaan/#${r.id}`}
                    title={r.title}
                    level={r.level}
                    done={mounted && p.reads?.[data.slug]?.[r.id] !== undefined}
                    premium={false}
                  />
                ))}
              </ul>
            </div>
          </li>
        ) : null}

        {data.exams.length ? (
          <li className="stage-step">
            <span className="stage-num" aria-hidden>{++n}</span>
            <div className="stage-body">
              <h2 className="stage-title">
                <ClipboardCheck size={18} aria-hidden /> Latihan ujian
              </h2>
              <p className="small muted">Uji hasil belajar tahap ini dengan soal yang meniru format ujian aslinya, dari tahap Dasar sampai Mahir.</p>
              <ul className="stage-items stage-exams">
                {data.exams.map((e) => (
                  <ExamRow key={e.id} exam={e} locked={!premium && !e.free} detail={materials[`exam:${e.id}`]} />
                ))}
              </ul>
            </div>
          </li>
        ) : null}
      </ol>
    </div>
  );
}
