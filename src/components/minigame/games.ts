import type { MiniGameId } from "@/lib/miniGame";

export interface GameLang {
  slug: string;
  name: string;
  tts: string;
  dir: "ltr" | "rtl";
}

/** Nama, kalimat singkat untuk poster, dan cara main untuk layar hitung mundur. */
export const GAMES: Record<MiniGameId, { title: string; blurb: string; how: string }> = {
  hujan: { title: "Hujan Kata", blurb: "Tangkap kata sebelum jatuh", how: "Ketuk kata yang artinya cocok sebelum menyentuh tanah. Nyawamu tiga." },
  kolam: { title: "Kolam Kata", blurb: "Tangkap ikan pesanan Ikana", how: "Ikana menyebut tiga arti. Tangkap ikan yang membawa katanya. Waktumu 60 detik." },
  cocok: { title: "Cocok atau Tidak", blurb: "Putuskan secepat kilat", how: "Artinya cocok atau tidak? Geser kartunya atau tekan tombol. Waktumu 45 detik." },
  memori: { title: "Kartu Memori", blurb: "Cari pasangan kata dan arti", how: "Buka dua kartu sekaligus. Makin sedikit langkah, makin tinggi skornya." },
  susun: { title: "Susun Kata", blurb: "Rangkai huruf jadi kata", how: "Dengarkan katanya, lalu susun keping hurufnya. Ada delapan kata." },
  dengar: { title: "Dengar & Tebak", blurb: "Tebak kata dari suaranya", how: "Dengarkan katanya, lalu pilih artinya. Ada sepuluh soal." },
};
