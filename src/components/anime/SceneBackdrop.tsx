import type { AnimeTheme } from "@/data/themes";
import { CurrentScene } from "./CurrentScene";
import { PHOTO_ART, ScenePhoto } from "./ScenePhoto";

export { PHOTO_ART, ScenePhoto, photoSrc, photoSrcSet } from "./ScenePhoto";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

/**
 * Latar sebuah dunia bahasa: foto pemandangan asli negaranya (Pixabay, bukan
 * gambar AI). Bahasa tanpa foto memakai pixel art lama (192x80, ±2 KB).
 *
 * Tema bawaan (halaman umum seperti Latihan dan Ujian) memakai foto bahasa
 * yang sedang dipelajari; pengunjung yang belum memilih bahasa melihat langit
 * pixel art.
 *
 * `compact` memusatkan pixel art (kartu dan kepala halaman); `sizes` memberi
 * tahu browser selebar apa foto tampil agar HP dan kartu mengunduh versi kecil.
 * `art`, `id`, dan `still` dipertahankan agar pemanggil lama tetap jalan.
 */
export function SceneBackdrop({
  theme,
  compact,
  sizes,
  lazy,
}: {
  theme: AnimeTheme;
  compact?: boolean;
  sizes?: string;
  /** Muat foto saat hampir terlihat (kartu di bawah layar). */
  lazy?: boolean;
  art?: boolean;
  id?: string;
  still?: boolean;
}) {
  if (PHOTO_ART.has(theme.id)) return <ScenePhoto slug={theme.id} sizes={sizes} lazy={lazy} />;
  const pixel = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className="scene pixel-scene"
      src={`${BASE}/scenes/${theme.id}.png`}
      alt=""
      aria-hidden
      decoding="async"
      width={192}
      height={80}
      style={{ objectPosition: compact ? "50% 50%" : "50% 100%" }}
      data-current={theme.id === "default" || undefined}
    />
  );
  if (theme.id === "default") return <CurrentScene sizes={sizes}>{pixel}</CurrentScene>;
  return pixel;
}
