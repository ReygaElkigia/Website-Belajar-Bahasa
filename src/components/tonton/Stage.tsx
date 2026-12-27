import type { MediaScene } from "@/data/media";
import type { Mood, SceneLook } from "@/data/watchCast";
import { Actor } from "./Actor";
import { Backdrop } from "./Backdrop";

/** Ekspresi tokoh `who` pada baris `at`: dari ucapannya yang terakhir. */
function moodAt(scene: MediaScene, look: SceneLook, who: 0 | 1, at: number): Mood {
  for (let i = at; i >= 0; i--) if (scene.lines[i].who === who) return look.moods[i];
  return "n";
}

/** Gambar adegan: latar dan dua tokoh. `at` = baris yang sedang berjalan, null = belum mulai. */
export function Picture({ scene, look, at = null, talking, children }: { scene: MediaScene; look: SceneLook; at?: number | null; talking?: boolean; children?: React.ReactNode }) {
  const who = at === null ? null : scene.lines[at].who;
  return (
    <div className="tn-picture">
      <Backdrop place={look.place} time={look.time} />
      {([0, 1] as const).map((w) => (
        <div key={w} className="tn-actor" data-who={w} data-small={look.cast[w].small || undefined} data-on={who === w || undefined}>
          <Actor look={look.cast[w]} mood={moodAt(scene, look, w, at ?? -1)} talking={talking && who === w} />
        </div>
      ))}
      {children}
    </div>
  );
}

/** Teks di bawah gambar, seperti subtitle. */
export function Subtitle({ who, side, tts, dir, text, roman, meaning, children }: { who?: string; side?: 0 | 1; tts: string; dir: "ltr" | "rtl"; text?: string; roman?: string; meaning?: string; children?: React.ReactNode }) {
  return (
    <div className="tn-sub" data-who={side}>
      {who && <span className="tn-name">{who}</span>}
      {text && (
        <p className="tn-text" lang={tts} dir={dir}>
          {text}
        </p>
      )}
      {roman && <p className="tn-roman">{roman}</p>}
      {meaning && <p className="tn-meaning">{meaning}</p>}
      {children}
    </div>
  );
}

/** Nada berbeda untuk tiap tokoh agar dialog suara perangkat lebih mudah diikuti. */
export const PITCH = [1.12, 0.88];
