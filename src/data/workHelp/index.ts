import { workTexts } from "../workTexts";
import { workTexts2 } from "../workTexts2";
import type { MailStep, Scene, TalkPoint } from "./scenes";
import { MAILS, SCENES, TALKS } from "./scenes";
import arab from "./arab";
import hindi from "./hindi";
import inggris from "./inggris";
import italia from "./italia";
import jepang from "./jepang";
import jerman from "./jerman";
import korea from "./korea";
import mandarin from "./mandarin";
import prancis from "./prancis";
import rusia from "./rusia";
import spanyol from "./spanyol";
import thai from "./thai";

/**
 * Isi latihan bahasa kerja: kerangka di scenes.ts digabung dengan kalimat tiap
 * bahasa. Dipakai di server; halaman hanya menerima bahasa yang dibuka.
 */
const LINES: Record<string, string> = { arab, hindi, inggris, italia, jepang, jerman, korea, mandarin, prancis, rusia, spanyol, thai };

/** Bahasa tanpa spasi antarkata: keping disambung langsung. */
const TIGHT = new Set(["jepang", "mandarin", "thai"]);

export interface Say {
  text: string;
  meaning: string;
}

export interface PlayTurn {
  them: Say;
  goal: string;
  good: Say;
  /** Keping jawaban tepat untuk disusun. */
  tiles: string[];
  bad: (Say & { why: string })[];
}

export interface PlayScene extends Omit<Scene, "turns"> {
  turns: PlayTurn[];
  /** Contoh jawaban yang lebih panjang untuk situasi yang sama. */
  long: { title: string; text: string }[];
}

export interface WorkTalk {
  id: string;
  title: string;
  about: string;
  points: (TalkPoint & { text: string })[];
  prompt: string;
  model: string;
  seconds: number;
}

export interface ToneSet {
  ask: string;
  why: string;
  /** Kalimat pertama yang cocok untuk urusan kantor. */
  lines: { text: string; meaning?: string }[];
}

/** Catatan untuk bahasa yang bentuk katanya berubah menurut jenis kelamin penutur; tanpa `rooms` berlaku di semua percakapan dan presentasi. */
const SPEAKER: Record<string, { text: string; rooms?: string[] }> = {
  arab: { text: "Pelamar di contoh adalah perempuan (خريجة). Laki-laki memakai خريج.", rooms: ["wawancara"] },
  hindi: { text: "Contoh jawaban ditulis untuk penutur perempuan (चाहती हूँ). Laki-laki memakai चाहता हूँ." },
  italia: { text: "Pelamar di contoh adalah perempuan (laureata). Laki-laki memakai laureato.", rooms: ["wawancara"] },
  prancis: { text: "Resepsionis di contoh adalah perempuan (désolée). Laki-laki menulis désolé; bunyinya sama.", rooms: ["keluhan"] },
  rusia: { text: "Pelamar di contoh adalah perempuan (окончила, руководила). Laki-laki memakai окончил, руководил.", rooms: ["wawancara"] },
  spanyol: { text: "Pelamar di contoh adalah perempuan (licenciada). Laki-laki memakai licenciado.", rooms: ["wawancara"] },
  thai: { text: "Contoh jawaban memakai ดิฉัน dan ค่ะ/คะ untuk penutur perempuan. Laki-laki memakai ผม dan ครับ." },
};
export const speakerNote = (slug: string) => SPEAKER[slug];

function blocks(slug: string): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  let now: string[] = [];
  for (const line of (LINES[slug] ?? "").trim().split("\n")) {
    const l = line.trim();
    if (l.startsWith("#")) out[l.slice(1)] = now = [];
    else now.push(l);
  }
  return out;
}

export function workScenes(slug: string): PlayScene[] {
  const b = blocks(slug);
  const t = workTexts[slug];
  const w = workTexts2[slug];
  const long: Record<Scene["id"], PlayScene["long"]> = {
    keluhan: [{ title: "Tanggapan lengkap untuk tamu", text: t.reply }],
    wawancara: [
      { title: "Memperkenalkan diri", text: w.intro },
      { title: "Menjawab soal kelemahan", text: w.weakness },
    ],
    negosiasi: [{ title: "Menawar jalan tengah", text: w.nego }],
  };
  return SCENES.map((s) => ({
    ...s,
    long: long[s.id],
    turns: s.turns.map((turn, i): PlayTurn => {
      const [them, good, ...bad] = b[s.id].slice(i * 4, i * 4 + 4);
      const tiles = good.split("/").map((x) => x.trim());
      return {
        them: { text: them === "@" ? t.complaint : them, meaning: turn.them },
        goal: turn.goal,
        good: { text: TIGHT.has(slug) ? good.replaceAll("/", "") : tiles.join(" "), meaning: turn.good },
        tiles,
        bad: turn.bad.map((x, k) => ({ text: bad[k], meaning: x.text, why: x.why })),
      };
    }),
  }));
}

/** Poin presentasi beserta kalimat contohnya. */
export function workTalkPoints(slug: string): { id: string; title: string; about: string; points: WorkTalk["points"] }[] {
  const lines = blocks(slug).presentasi;
  let k = 0;
  return TALKS.map((t) => ({ ...t, points: t.points.map((p) => ({ ...p, text: lines[k++] })) }));
}

/** Langkah dua email, dalam bentuk yang dipakai latihan menulis. */
export function workMailSteps(slug: string) {
  const lines = blocks(slug).surel;
  let k = 0;
  return MAILS.map((m) => ({
    ...m,
    steps: m.steps.map((s: MailStep) => ({ title: s.title, ask: s.ask, phrases: s.gloss.map((meaning) => ({ text: lines[k++], meaning })) })),
  }));
}

/** Kalimat untuk ditebak cocok tidaknya di kantor. */
export function workTone(slug: string): ToneSet[] {
  const t = workTexts[slug];
  const w = workTexts2[slug];
  const set = (ask: string, why: string, lines: string[], meaning: (string | undefined)[]): ToneSet => ({ ask, why, lines: lines.map((text, i) => ({ text, meaning: meaning[i] })) });
  return [
    set(
      "Pelanggan marah karena barang yang dikirim salah.",
      "Minta maaf, akui kesalahannya, lalu langsung tawarkan jalan keluar tanpa menyalahkan pihak lain.",
      t.polite,
      ["Kami mohon maaf atas kesalahan kami. Barang yang benar segera kami kirim tanpa biaya tambahan.", "Itu bukan salah kami. Kurirnya yang keliru.", "Ya sudah, pesan lagi saja.", "Baca saja syarat dan ketentuan kami."],
    ),
    set("Kamu menutup email resmi.", "Email resmi ditutup dengan ungkapan baku, bukan salam santai atau desakan.", t.closing, ["Ini penutup resmi yang baku.", "Oke, sampai nanti!", "Cepat balas!!!", undefined]),
    set(
      "Kamu meminta atasan memeriksa dokumen.",
      "Permintaan kepada atasan memakai bentuk bertanya yang halus dan menghargai waktunya.",
      t.request,
      ["Apakah Bapak/Ibu punya waktu untuk memeriksa dokumen ini?", "Cek dokumen ini.", "Kamu harus baca ini sekarang.", "Dokumen. Baca."],
    ),
    set(
      "Pewawancara bertanya kenapa kamu ingin bekerja di sini.",
      "Hubungkan minatmu dengan perusahaan dan apa yang bisa kamu bantu, bukan dengan keuntungan pribadi.",
      w.why,
      ["Saya menyukai produk ramah lingkungan perusahaan ini dan ingin membantu mengenalkannya ke pasar yang lebih luas.", "Gajinya lebih tinggi daripada di tempat kerja saya sekarang.", "Kantornya dekat dengan rumah saya.", "Belum tahu, saya melamar ke banyak tempat."],
    ),
    set("Harga dari pemasok terlalu tinggi.", "Ucapkan terima kasih dulu, lalu sebut alasan yang masuk akal seperti anggaran.", w.decline, ["Terima kasih atas tawarannya, tetapi harga itu masih di atas anggaran kami.", "Harga itu konyol.", "Tidak. Titik.", "Anda bercanda, ya?"]),
    set(
      "Kamu mengusulkan jalan tengah soal harga.",
      "Jalan tengah menawarkan sesuatu sebagai gantinya, misalnya pembayaran di muka.",
      w.compromise,
      ["Bagaimana kalau kita ambil jalan tengah: delapan persen dengan pembayaran di muka?", "Sepuluh persen, atau kami mundur.", "Terserah Anda.", "Kami tidak mau membahas harga."],
    ),
  ];
}
