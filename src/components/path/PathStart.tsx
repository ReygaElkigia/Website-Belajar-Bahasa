"use client";

import Link from "@/components/Link";
import { useEffect, useState } from "react";
import { Compass, Play, Type } from "lucide-react";
import { useProgress } from "@/lib/progress";
import { lessonDefs } from "@/lib/lessons";
import { unitsOfStage, useActiveStage, type StageLite } from "@/lib/stageChoice";

/**
 * Tombol tujuan utama di atas jalur: langsung membuka pelajaran berikutnya,
 * sehingga pengunjung selalu tahu langkah selanjutnya.
 */
export function PathStart({
  slug,
  units,
  alphabetTitle,
  stages = [],
}: {
  slug: string;
  units: { id: string; title: string; level: string }[];
  alphabetTitle: string;
  stages?: StageLite[];
}) {
  const p = useProgress();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const { stage } = useActiveStage(slug, units, stages, p, mounted);
  const results = p.path[slug] ?? {};
  // Pelajaran di tingkat yang sedang dipilih saja.
  const flat = unitsOfStage(units, stage).flatMap(({ u, index: ui }) => lessonDefs(u.id).map((d) => ({ u, ui, d })));
  const placed = p.placed?.[slug];
  const startIdx = Math.max(0, placed ? flat.findIndex((f) => f.u.id === placed) : 0);
  const next = flat.find((f, k) => k >= startIdx && !results[f.d.key]) ?? flat.find((f) => !results[f.d.key]);
  const done = flat.length - flat.filter((f) => !results[f.d.key]).length;
  const fresh = done === 0;
  const firstStage = !stage || stages[0]?.id === stage.id;
  const pct = Math.round((done / flat.length) * 100);

  if (!mounted) return <div className="path-start" aria-hidden />;

  return (
    <div className="path-start">
      {next ? (
        <Link className="btn btn-primary btn-lg path-start-go" href={`/bahasa/${slug}/pelajaran/?u=${next.u.id}&l=${next.d.n}`}>
          <Play size={20} aria-hidden />
          <span>
            <span className="path-start-label">{fresh ? (stage && stages[0]?.id !== stage.id ? `Mulai ${stage.label}` : "Mulai pelajaran pertama") : "Lanjutkan belajar"}</span>
            <span className="path-start-sub">
              Unit {next.ui + 1}: {next.u.title} · {next.d.title}
            </span>
          </span>
        </Link>
      ) : (
        <span className="btn btn-lg path-start-go" aria-disabled>
          Semua pelajaran selesai!
        </span>
      )}
      {fresh && !placed && firstStage ? (
        <>
          <Link className="btn btn-lg" href={`/bahasa/${slug}/huruf/`}>
            <Type size={18} aria-hidden /> Kenali {alphabetTitle.toLowerCase()} dulu
          </Link>
          <p className="small path-start-place">
            Sudah bisa sedikit? <Link href={`/bahasa/${slug}/penempatan/`}>Ikuti tes penempatan</Link> agar tidak mulai dari nol.
          </p>
        </>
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
