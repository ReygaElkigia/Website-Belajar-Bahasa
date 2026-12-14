import { MaoPortrait } from "../mao/MaoPortrait";
import { liveBox, MaoLive2D } from "../mao/MaoLive2D";

/**
 * Maskot di hero, halaman 404, offline, dan hasil kuis. Dulu menggambar Tuu
 * (SVG); kini potret Ikana (model Live2D karya animouto studio).
 */

export type MascotMood = "idle" | "happy" | "cheer" | "sad" | "think";

export function Mascot({
  mood = "idle",
  size = 96,
  className,
  title,
  live = false,
  lazy = false,
}: {
  mood?: MascotMood;
  size?: number;
  className?: string;
  title?: string;
  /** Ikana bergerak (Live2D); kotaknya diperbesar MAO_SCALE dan setinggi 1,25x lebarnya. */
  live?: boolean;
  /** Potret dimuat saat terlihat saja (lihat MaoPortrait). */
  lazy?: boolean;
}) {
  if (live)
    return (
      <MaoLive2D
        mood={mood}
        className={`mascot mao-slot mascot-${mood}${className ? ` ${className}` : ""}`}
        style={liveBox(size)}
      />
    );
  return <MaoPortrait mood={mood} size={size} className={`mascot mascot-${mood}${className ? ` ${className}` : ""}`} title={title} lazy={lazy} />;
}

/** Maskot dengan balon ucapan di sampingnya. */
export function MascotSays({
  mood,
  children,
  size = 84,
  live = false,
}: {
  mood: MascotMood;
  children: React.ReactNode;
  size?: number;
  live?: boolean;
}) {
  return (
    <div className="mascot-says" data-mood={mood} data-live={live || undefined}>
      <Mascot mood={mood} size={size} live={live} />
      <div className="mascot-line">{children}</div>
    </div>
  );
}
