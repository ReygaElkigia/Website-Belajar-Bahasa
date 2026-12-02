import { MaoPortrait } from "../mao/MaoPortrait";
import { MaoLive2D } from "../mao/MaoLive2D";

/**
 * Maskot di hero, halaman 404, offline, dan hasil kuis. Dulu menggambar Tuu
 * (SVG); kini potret Mao, karakter sampel resmi Live2D (C) Live2D Inc.
 */

export type MascotMood = "idle" | "happy" | "cheer" | "sad" | "think";

export function Mascot({
  mood = "idle",
  size = 96,
  className,
  title,
  live = false,
}: {
  mood?: MascotMood;
  size?: number;
  className?: string;
  title?: string;
  /** Mao bergerak (Live2D) di kotak setinggi 1,25x ukuran. */
  live?: boolean;
}) {
  if (live)
    return (
      <MaoLive2D
        mood={mood}
        className={`mascot mao-slot mascot-${mood}${className ? ` ${className}` : ""}`}
        style={{ width: size, height: Math.round(size * 1.25) }}
      />
    );
  return <MaoPortrait mood={mood} size={size} className={`mascot mascot-${mood}${className ? ` ${className}` : ""}`} title={title} />;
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
