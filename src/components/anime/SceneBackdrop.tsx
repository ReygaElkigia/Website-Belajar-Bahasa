import type { AnimeTheme } from "@/data/themes";
import { Scene } from "./Scene";

/**
 * Latar sebuah dunia: pemandangan SVG berlapis. Gambar vektor tetap tajam di
 * layar selebar apa pun dan jauh lebih ringan daripada video.
 *
 * Latar besar memakai mode `depth`: setiap lapisan SVG terpisah dan digeser
 * GPU dalam ruang 3D (lihat Parallax). `still` dipakai untuk latar sekilas
 * (transisi antardunia) sehingga cukup satu SVG tanpa gerak 3D.
 */
export function SceneBackdrop({ theme, compact, id, still }: { theme: AnimeTheme; compact?: boolean; id?: string; still?: boolean }) {
  return <Scene theme={theme} className="scene" compact={compact} id={id} depth={!still} />;
}
