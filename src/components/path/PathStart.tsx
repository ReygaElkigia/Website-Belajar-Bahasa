"use client";

import Link from "@/components/Link";
import { useEffect, useMemo, useState } from "react";
import { Compass, GraduationCap, Mic, Play } from "lucide-react";
import { useProgress } from "@/lib/progress";
import { unitsOfStage, useActiveStage, type StageLite } from "@/lib/stageChoice";
import { buildPathSections, pathState, type PathExtras } from "@/lib/pathPlan";
import { TRACK_MODES, useTrack } from "@/lib/trackMode";

/**
 * Pilihan jalur (Akademik atau Cepat bicara) dan tombol tujuan utama di atas
 * jalur: langsung membuka pelajaran berikutnya, sehingga pengunjung selalu
 * tahu langkah selanjutnya.
 */
export function PathStart({
  slug,
  units,
  stages = [],
  extras,
}: {
  slug: string;
  units: { id: string; title: string; level: string }[];
  stages?: StageLite[];
  extras?: PathExtras;
}) {
  const p = useProgress();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const [mode, setMode] = useTrack(slug);
  const { stage } = useActiveStage(slug, units, stages, p, mounted, mode);
  const results = p.path[slug] ?? {};
  const firstStage = !stage || stages[0]?.id === stage.id;
  // Pelajaran di tingkat yang sedang dipilih saja, dengan urutan yang sama seperti peta Jalur.
  const flat = useMemo(
    () =>
      buildPathSections(slug, unitsOfStage(units, stage), stage, firstStage, extras, mode).flatMap((sec) =>
        sec.lessons.map((l) => ({ key: l.key, unit: sec.kind === "unit" ? sec.u.id : undefined, l, where: sec.kind === "unit" ? `Unit ${sec.ui + 1}: ${sec.u.title} · ` : sec.id.startsWith("huruf") ? `${sec.title} · ` : "" })),
      ),
    [slug, units, stage, firstStage, extras, mode],
  );
  const placed = p.placed?.[slug];
  const next = pathState(flat, results, placed).current;
  const done = flat.filter((f) => results[f.key]).length;
  const fresh = done === 0;
  const pct = Math.round((done / flat.length) * 100);

  // Sebelum progres dibaca, isinya sudah ada tetapi tersembunyi, supaya tempatnya tidak berubah.
  return (
    <div className="path-start" data-wait={!mounted || undefined} aria-hidden={!mounted || undefined}>
      <div className="path-mode" role="radiogroup" aria-label="Pilih jalur belajar">
        {TRACK_MODES.map((m) => (
          <button key={m.id} type="button" role="radio" aria-checked={mode === m.id} className="path-mode-opt" onClick={() => setMode(m.id)}>
            <span className="path-mode-icon" aria-hidden>
              {m.id === "bicara" ? <Mic size={20} /> : <GraduationCap size={20} />}
            </span>
            <strong>{m.name}</strong>
          </button>
        ))}
      </div>
      <p className="tiny path-mode-about">{TRACK_MODES.find((m) => m.id === mode)?.about}</p>
      {next ? (
        <Link className="btn btn-primary btn-lg path-start-go" href={next.l.href}>
          <Play size={20} aria-hidden />
          <span>
            <span className="path-start-label">{fresh ? (stage && stages[0]?.id !== stage.id ? `Mulai ${stage.label}` : "Mulai pelajaran pertama") : "Lanjutkan belajar"}</span>
            <span className="path-start-sub">
              {next.where}
              {next.l.title}
            </span>
          </span>
        </Link>
      ) : (
        <span className="btn btn-lg path-start-go" aria-disabled>
          Semua pelajaran selesai!
        </span>
      )}
      {fresh && !placed && firstStage ? (
        <p className="small path-start-place">
          Sudah bisa sedikit? <Link href={`/bahasa/${slug}/penempatan/`}>Ikuti tes penempatan</Link> supaya tidak mulai dari nol.
        </p>
      ) : fresh && (placed || !firstStage) ? (
        <p className="small path-start-place">
          <Compass size={16} aria-hidden style={{ verticalAlign: "-3px" }} /> Dimulai sesuai kemampuanmu.{" "}
          <Link href={`/bahasa/${slug}/penempatan/`}>Ulangi tes</Link>
        </p>
      ) : (
        <div className="path-start-progress" aria-label={`${done} dari ${flat.length} pelajaran selesai`}>
          <span className="path-goal-bar">
            <i style={{ width: `${pct}%` }} />
          </span>
          <span className="small">
            {done}/{flat.length} pelajaran
          </span>
        </div>
      )}
    </div>
  );
}
