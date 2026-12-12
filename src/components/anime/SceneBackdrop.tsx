import type { AnimeTheme } from "@/data/themes";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Bahasa yang punya latar ilustrasi anime di public/scenes/anime (lihat halaman Kredit). */
const ANIME_ART = new Set([
  "jepang", "korea", "mandarin", "arab", "rusia", "thai",
  "hindi", "inggris", "prancis", "jerman", "spanyol", "italia",
]);

/**
 * Latar sebuah dunia bahasa bergaya pixel art: satu PNG kecil (±2 KB, 192x80,
 * 16 warna) yang ditampilkan dengan piksel tajam. Gambar dibuat dari
 * pemandangan SVG oleh scripts/pixel/build-scenes.mjs.
 *
 * Diam (tanpa parallax atau animasi) dan tanpa SVG di HTML, sehingga halaman
 * ringan saat dimuat maupun digulir.
 *
 * `compact` memusatkan gambar (kartu dan kepala halaman); tanpa itu gambar
 * menempel ke bawah (hero beranda). `id` dan `still` dipertahankan agar
 * pemanggil lama tetap jalan.
 */
export function SceneBackdrop({
  theme,
  compact,
  art,
}: {
  theme: AnimeTheme;
  compact?: boolean;
  /** Pakai ilustrasi bergaya anime (public/scenes/anime, dari Pixabay) bila ada. */
  art?: boolean;
  id?: string;
  still?: boolean;
}) {
  if (art && ANIME_ART.has(theme.id)) {
    return (
      <img
        className="scene art-scene"
        src={`${BASE}/scenes/anime/${theme.id}.webp`}
        alt=""
        aria-hidden
        decoding="async"
        width={1280}
        height={720}
      />
    );
  }
  return (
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
    />
  );
}
