import { MaoPortrait } from "../mao/MaoPortrait";
import { MaoLive2D } from "../mao/MaoLive2D";

/**
 * Wajah pendamping di layar pelajaran, jalur, dan kuis. Dulu menggambar Tuu
 * (SVG); kini menampilkan potret Mao, karakter Live2D yang juga bergerak di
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
  | "listen"
  | "read";

/** `live`: Mao bergerak (Live2D) di kotak setinggi 1,25x ukuran; tanpanya, potret statis. */
export function TuuSprite({ mood, size = 96, live = false }: { mood: TuuMood; size?: number; live?: boolean }) {
  if (live) return <MaoLive2D mood={mood} className="tuu-sprite mao-slot" style={{ width: size, height: Math.round(size * 1.25) }} />;
  return <MaoPortrait mood={mood} size={size} className="tuu-sprite" />;
}
