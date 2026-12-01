import type { AnimeTheme } from "@/data/themes";
import { heroVideos } from "@/data/heroVideos";
import { Scene } from "./Scene";
import { BgStill, BgVideo } from "./BgVideo";

/**
 * Latar sebuah dunia: video loop bila tersedia, selain itu pemandangan SVG.
 * `still` memakai gambar poster saja, untuk latar yang sering berganti.
 */
export function SceneBackdrop({ theme, compact, id, still }: { theme: AnimeTheme; compact?: boolean; id?: string; still?: boolean }) {
  const v = heroVideos[theme.id];
  if (v && still) return <BgStill poster={v.poster} focus={v.focus} className="scene" />;
  if (v) return <BgVideo src={v.src} poster={v.poster} focus={v.focus} className="scene" />;
  return <Scene theme={theme} className="scene" compact={compact} id={id} />;
}

export const hasVideo = (theme: AnimeTheme) => !!heroVideos[theme.id];
