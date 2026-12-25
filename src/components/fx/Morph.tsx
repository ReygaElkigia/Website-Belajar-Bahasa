import { ViewTransition, type ReactNode } from "react";

/**
 * Satu benda yang sama di dua halaman: dengan `name` yang sama, benda di
 * halaman lama bergerak dan membesar menjadi benda di halaman baru. Dalam satu
 * halaman, tiap `name` hanya boleh dipakai sekali. Tanpa dukungan browser,
 * halaman berganti seperti biasa. Gayanya ada di transisi.css.
 */

/** Foto pemandangan sebuah bahasa: kartu bahasa dan kepala halamannya. */
export function MorphScene({ slug = "umum", children }: { slug?: string; children: ReactNode }) {
  return (
    <ViewTransition name={`dunia-${slug}`} share="morph-foto" default="none">
      {children}
    </ViewTransition>
  );
}

/** Judul yang sama di kartu dan di halamannya. */
export function MorphText({ name, children }: { name: string; children: ReactNode }) {
  return (
    <ViewTransition name={name} share="morph-teks" default="none">
      <span className="morph-text">{children}</span>
    </ViewTransition>
  );
}

/** Lencana ikon yang sama di daftar dan di halamannya. */
export function MorphBadge({ name, children }: { name: string; children: ReactNode }) {
  return (
    <ViewTransition name={name} share="morph-ikon" default="none">
      {children}
    </ViewTransition>
  );
}
