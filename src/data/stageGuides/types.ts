/** Penjelasan satu tahap jalur per tingkat: gambaran, materi inti, dan saran belajar. */
export interface StageGuide {
  /** Gambaran tahap ini untuk bahasa tersebut. */
  intro: string;
  /** Materi inti yang dipelajari di tahap ini. */
  points: string[];
  /** Saran belajar khusus bahasa dan tahap ini. */
  tip: string;
}
