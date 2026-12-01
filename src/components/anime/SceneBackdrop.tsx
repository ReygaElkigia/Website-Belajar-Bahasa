import type { AnimeTheme } from "@/data/themes";
import { Scene } from "./Scene";

/**
 * Latar sebuah dunia: pemandangan SVG berlapis. Gambar vektor tetap tajam di
 * layar selebar apa pun (video dan poster lama hanya 960 px sehingga tampak
 * blur saat ditarik penuh layar) dan jauh lebih ringan untuk diunduh.
 *
 * `still` dipertahankan agar pemanggil lama tetap jalan; pemandangan SVG sudah
 * ringan sehingga tidak perlu versi gambar diam terpisah.
 */
export function SceneBackdrop({ theme, compact, id }: { theme: AnimeTheme; compact?: boolean; id?: string; still?: boolean }) {
  return <Scene theme={theme} className="scene" compact={compact} id={id} />;
}
