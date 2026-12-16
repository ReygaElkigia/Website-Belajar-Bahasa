import { LEGEND } from "@/data/pelafalan/legend";

/** Penjelasan singkat cara membaca panduan ucapan untuk satu bahasa. */
export function BacaLegend({ slug, open = false, className }: { slug: string; open?: boolean; className?: string }) {
  const l = LEGEND[slug];
  if (!l) return null;
  return (
    <details className={`baca-legend${className ? ` ${className}` : ""}`} open={open}>
      <summary>Cara membaca panduan ucapan</summary>
      <p className="tiny muted" style={{ margin: 0 }}>
        Panduan &ldquo;baca&rdquo; ditulis pakai ejaan Indonesia supaya gampang diucapkan. {l.accent} Untuk bunyi yang tidak ada
        di bahasa Indonesia, tetap dengarkan suaranya.
      </p>
      <dl>
        {l.rules.map(([k, v]) => (
          <div key={k} style={{ display: "contents" }}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}
