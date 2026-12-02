import { MaoPortrait } from "../mao/MaoPortrait";

/**
 * Maskot di hero, halaman 404, offline, dan hasil kuis. Dulu menggambar Tuu
 * (SVG); kini potret Mao, karakter sampel resmi Live2D (C) Live2D Inc.
 */

export type MascotMood = "idle" | "happy" | "cheer" | "sad" | "think";

export function Mascot({ mood = "idle", size = 96, className, title }: { mood?: MascotMood; size?: number; className?: string; title?: string }) {
  return <MaoPortrait mood={mood} size={size} className={`mascot mascot-${mood}${className ? ` ${className}` : ""}`} title={title} />;
}

/** Maskot dengan balon ucapan di sampingnya. */
export function MascotSays({
  mood,
  children,
  size = 84,
}: {
  mood: MascotMood;
  children: React.ReactNode;
  size?: number;
}) {
  return (
    <div className="mascot-says" data-mood={mood}>
      <Mascot mood={mood} size={size} />
      <div className="mascot-line">{children}</div>
    </div>
  );
}
