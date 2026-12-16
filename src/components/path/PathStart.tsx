"use client";

import Link from "@/components/Link";
import { useEffect, useMemo, useState } from "react";
import { Compass, Play } from "lucide-react";
import { useProgress } from "@/lib/progress";
import { unitsOfStage, useActiveStage, type StageLite } from "@/lib/stageChoice";
import { buildPathSections, pathState, type PathExtras } from "@/lib/pathPlan";

/**
 * Tombol tujuan utama di atas jalur: langsung membuka pelajaran berikutnya,
 * sehingga pengunjung selalu tahu langkah selanjutnya.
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

  const { stage } = useActiveStage(slug, units, stages, p, mounted);
  const results = p.path[slug] ?? {};
  const firstStage = !stage || stages[0]?.id === stage.id;
  // Pelajaran di tingkat yang sedang dipilih saja, dengan urutan yang sama seperti peta Jalur.
  const flat = useMemo(
    () =>
      buildPathSections(slug, unitsOfStage(units, stage), stage, firstStage, extras).flatMap((sec) =>
        sec.lessons.map((l) => ({ key: l.key, unit: sec.kind === "unit" ? sec.u.id : undefined, l, where: sec.kind === "unit" ? `Unit ${sec.ui + 1}: ${sec.u.title} · ` : sec.id.startsWith("huruf") ? `${sec.title} · ` : "" })),
      ),
    [slug, units, stage, firstStage, extras],
  );
  const placed = p.placed?.[slug];
  const next = pathState(flat, results, placed).current;
  const done = flat.filter((f) => results[f.key]).length;
  const fresh = done === 0;
  const pct = Math.round((done / flat.length) * 100);

  if (!mounted) return <div className="path-start" aria-hidden />;

  return (
    <div className="path-start">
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
