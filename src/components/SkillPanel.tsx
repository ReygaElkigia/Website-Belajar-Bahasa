"use client";

import Link from "@/components/Link";
import { useState } from "react";
import { ChevronRight } from "lucide-react";
import type { ProgressState } from "@/lib/progress";
import { FoldPanel } from "@/components/FoldPanel";
import { SKILLS, skillProfile, type SkillId, type SkillStat } from "@/lib/skills";

export interface SkillLang {
  slug: string;
  name: string;
  menulis?: boolean;
}

const SIZE = 340;
const C = SIZE / 2;
const R = 100;

/** Titik di sumbu ke-i (dimulai dari atas, searah jarum jam) pada nilai v (0..100). */
function pt(i: number, v: number, n = SKILLS.length) {
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
  return [C + Math.cos(a) * R * (v / 100), C + Math.sin(a) * R * (v / 100)] as const;
}

const poly = (vals: number[]) => vals.map((v, i) => pt(i, v).map((x) => x.toFixed(1)).join(",")).join(" ");

/** Saran latihan untuk keterampilan yang paling perlu ditingkatkan. */
function practiceFor(skill: SkillId, l: SkillLang): { href: string; label: string } {
  const b = `/bahasa/${l.slug}`;
  switch (skill) {
    case "kosakata":
      return { href: `/latihan/?bahasa=${l.slug}`, label: "Arena kartu hafalan" };
    case "tata":
      return { href: `${b}/tata-bahasa/`, label: "Latihan tata bahasa" };
    case "dengar":
      return { href: `${b}/kalimat/`, label: "Dengarkan kalimat penutur asli" };
    case "bicara":
      return { href: `${b}/kalimat/`, label: "Latihan kalimat bersuara" };
    case "baca":
      return { href: `${b}/bacaan/`, label: "Bacaan bertingkat" };
    case "tulis":
      return l.menulis ? { href: `${b}/menulis/`, label: "Latihan menulis" } : { href: `${b}/huruf/`, label: "Latihan menulis huruf" };
  }
}

function Radar({ stats }: { stats: SkillStat[] }) {
  const maxShare = Math.max(1, ...stats.map((s) => s.share));
  const shares = stats.map((s) => (s.share / maxShare) * 100);
  const scores = stats.map((s) => s.score);
  const top = [...stats].sort((a, b) => b.score - a.score)[0];
  return (
    <svg
      className="skill-radar"
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      role="img"
      aria-label={`Grafik radar keterampilan. ${stats.map((s) => `${s.label} ${s.score}`).join(", ")}.`}
    >
      {[25, 50, 75, 100].map((r) => (
        <polygon key={r} className="skill-ring" points={poly(stats.map(() => r))} />
      ))}
      {stats.map((s, i) => {
        const [x, y] = pt(i, 100);
        return <line key={s.id} className="skill-axis" x1={C} y1={C} x2={x} y2={y} />;
      })}
      <polygon className="skill-share" points={poly(shares)} />
      <polygon className="skill-score" points={poly(scores)} />
      {scores.map((v, i) => {
        const [x, y] = pt(i, v);
        return <circle key={stats[i].id} className="skill-dot" data-top={stats[i].id === top.id && v > 0} cx={x} cy={y} r={stats[i].id === top.id && v > 0 ? 5 : 3.5} />;
      })}
      {stats.map((s, i) => {
        const [x, y] = pt(i, 124);
        const anchor = Math.abs(x - C) < 4 ? "middle" : x > C ? "start" : "end";
        return (
          <text key={s.id} className="skill-label" x={x} y={y} textAnchor={anchor} dominantBaseline="middle">
            <tspan x={x} dy="-0.45em">
              {s.label}
            </tspan>
            <tspan x={x} dy="1.15em" className="skill-label-val">
              {s.score}
            </tspan>
          </text>
        );
      })}
    </svg>
  );
}

/** Panel profil keterampilan: radar kemampuan dan porsi latihan, ringkasan arah belajar, serta rincian per keterampilan. */
export function SkillPanel({ p, langs, main }: { p: ProgressState; langs: SkillLang[]; main?: string }) {
  const [pick, setPick] = useState<string>("semua");
  const scope = langs.find((l) => l.slug === pick);
  const { stats, total } = skillProfile(p, scope ? [scope.slug] : langs.map((l) => l.slug));
  const target = scope ?? langs.find((l) => l.slug === main) ?? langs[0];

  const byShare = [...stats].sort((a, b) => b.share - a.share);
  const byScore = [...stats].sort((a, b) => b.score - a.score);
  const lean = byShare[0];
  const second = byShare[1];
  const strong = byScore[0];
  // Yang paling perlu: jarang dilatih atau akurasinya rendah.
  const weak = [...stats].sort((a, b) => a.score - b.score || a.n - b.n)[0];
  const tip = target ? practiceFor(weak.id, target) : null;
  const balanced = lean.share - byShare[byShare.length - 1].share <= 12;

  return (
    <FoldPanel
      id="keterampilan"
      title="Profil keterampilan"
      summary={total ? `Paling kuat: ${strong.label} · perlu dilatih: ${weak.label}` : "Belum ada jawaban yang tercatat"}
      className="dash-skills"
    >
      <div className="dash-panel-head dash-skills-head">
        <span className="small muted">Kemampuan dan arah latihanmu dari {total} jawaban</span>
        {langs.length > 1 && (
          <div className="chips dash-skill-chips" role="group" aria-label="Pilih bahasa untuk profil keterampilan">
            <button type="button" className="chip" aria-pressed={pick === "semua"} onClick={() => setPick("semua")}>
              Semua
            </button>
            {langs.map((l) => (
              <button key={l.slug} type="button" className="chip" aria-pressed={pick === l.slug} onClick={() => setPick(l.slug)}>
                {l.name}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="dash-skills-body">
        <figure className="skill-figure">
          <Radar stats={stats} />
          <figcaption className="skill-legend tiny">
            <span>
              <i className="skill-key-score" aria-hidden /> Kemampuan
            </span>
            <span>
              <i className="skill-key-share" aria-hidden /> Porsi latihan
            </span>
          </figcaption>
        </figure>

        <div className="skill-side">
          {total ? (
            <ul className="skill-insights">
              <li>
                <span className="skill-tag">Condong ke</span>
                {balanced ? (
                  <b>Seimbang di semua keterampilan</b>
                ) : (
                  <b>
                    {lean.label}
                    {second.share >= lean.share - 8 ? ` dan ${second.label.toLowerCase()}` : ""}
                  </b>
                )}
                <span className="small muted">{balanced ? "Porsi latihanmu merata." : `${lean.share}% dari semua latihanmu.`}</span>
              </li>
              <li>
                <span className="skill-tag" data-tone="ok">
                  Paling kuat
                </span>
                <b>{strong.label}</b>
                <span className="small muted">
                  Skor {strong.score}
                  {strong.acc !== null ? `, akurasi ${strong.acc}%` : ""}
                </span>
              </li>
              <li>
                <span className="skill-tag" data-tone="warn">
                  Perlu dilatih
                </span>
                <b>{weak.label}</b>
                <span className="small muted">{weak.n ? `Skor ${weak.score}, baru ${weak.n} jawaban` : "Belum pernah dilatih"}</span>
                {tip && (
                  <Link className="skill-tip" href={tip.href}>
                    {tip.label} <ChevronRight size={14} aria-hidden />
                  </Link>
                )}
              </li>
            </ul>
          ) : (
            <p className="small muted">Coba jawab beberapa soal di Jalur, kartu hafalan, atau bacaan dulu. Nanti grafik ini memperlihatkan keterampilan yang paling sering kamu latih dan mana yang paling kuat.</p>
          )}

          <table className="skill-table">
            <caption className="sr-only">Rincian keterampilan</caption>
            <thead>
              <tr>
                <th scope="col">Keterampilan</th>
                <th scope="col">Skor</th>
                <th scope="col">Akurasi</th>
                <th scope="col">Porsi</th>
              </tr>
            </thead>
            <tbody>
              {stats.map((s) => (
                <tr key={s.id} data-weak={total > 0 && s.id === weak.id}>
                  <th scope="row">{s.label}</th>
                  <td>
                    <span className="skill-cell">
                      <span className="skill-meter" aria-hidden>
                        <i style={{ width: `${s.score}%` }} />
                      </span>
                      <span className="skill-num">{s.score}</span>
                    </span>
                  </td>
                  <td className="skill-num">{s.acc === null ? "–" : `${s.acc}%`}</td>
                  <td className="skill-num">{s.share}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </FoldPanel>
  );
}
