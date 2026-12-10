import { MaoPortrait } from "../mao/MaoPortrait";
import { liveBox, MaoLive2D } from "../mao/MaoLive2D";

/**
 * Wajah pendamping di layar pelajaran, jalur, dan kuis. Dulu menggambar Tuu
 * (SVG); kini menampilkan potret Ikana, karakter Live2D yang juga bergerak di
 * pojok layar. Nama komponen dan daftar suasana hati dipertahankan agar
 * pemakainya tidak perlu diubah.
 */

export type TuuMood =
  | "idle"
  | "wave"
  | "happy"
  | "cheer"
  | "proud"
  | "love"
  | "shy"
  | "wink"
  | "sad"
  | "nervous"
  | "think"
  | "focus"
  | "surprised"
  | "sleep"
  | "dizzy"
  | "pout"
  | "angry"
  | "furious"
  | "petted"
  | "listen"
  | "read";

/** `live`: Ikana bergerak (Live2D), kotaknya diperbesar MAO_SCALE; tanpanya, potret statis. */
export function TuuSprite({ mood, size = 96, live = false }: { mood: TuuMood; size?: number; live?: boolean }) {
  if (live) return <MaoLive2D mood={mood} className="tuu-sprite mao-slot" style={liveBox(size)} />;
  return <MaoPortrait mood={mood} size={size} className="tuu-sprite" />;
}
