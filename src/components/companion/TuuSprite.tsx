import { MaoPortrait } from "../mao/MaoPortrait";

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

export function TuuSprite({ mood, size = 96 }: { mood: TuuMood; size?: number }) {
  return <MaoPortrait mood={mood} size={size} className="tuu-sprite" />;
}
