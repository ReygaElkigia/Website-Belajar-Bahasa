import type { WriteTask } from "@/components/menulis/text";
import { workExamId } from "./progressMeta";
import { workMailSteps, workScenes, workTalkPoints, workTone, type PlayScene, type ToneSet, type WorkTalk } from "./workHelp";
import { workTexts } from "./workTexts";
import { workTexts2 } from "./workTexts2";

/** Panjang minimal email, disesuaikan dengan cara tiap aksara dihitung. */
const LENGTH: Record<string, { min: number; unit: "kata" | "karakter" }> = {
  jepang: { min: 150, unit: "karakter" },
  mandarin: { min: 120, unit: "karakter" },
  thai: { min: 200, unit: "karakter" },
  korea: { min: 45, unit: "kata" },
};

const MAIL: Record<string, Pick<WriteTask, "prompt" | "checklist">> = {
  "surel-tim": {
    prompt:
      "Rapat proyek hari Kamis harus ditunda karena klien meminta perubahan jadwal. Tulis email kepada tim: sampaikan penundaan dan alasannya, usulkan dua waktu pengganti, dan minta mereka mengonfirmasi hari ini.",
    checklist: ["Subjek dan salam pembuka yang sesuai", "Penundaan dan alasannya", "Dua waktu pengganti", "Permintaan konfirmasi dengan batas waktu", "Penutup sopan dan nama"],
  },
  "surel-keluhan": {
    prompt:
      "Pak Hartono mengeluh pesanannya terlambat seminggu. Tulis balasan resmi: minta maaf, jelaskan penyebabnya (masalah di gudang), sebutkan kapan barang tiba (Jumat), dan tawarkan kompensasi (voucer diskon 15%).",
    checklist: ["Sapaan resmi kepada pelanggan", "Ucapan terima kasih dan permintaan maaf", "Penyebab keterlambatan", "Perkiraan waktu tiba", "Kompensasi", "Penutup resmi"],
  },
};

const TALK: Record<string, string> = {
  "presentasi-hasil":
    "Presentasikan hasil kuartal ini kepada rekan kerja: penjualan naik 12%, produk terlaris adalah paket keluarga, penjualan daring tumbuh paling cepat, dan target kuartal depan dinaikkan 15%.",
  "presentasi-produk":
    "Perkenalkan aplikasi pemesanan tiket buatan perusahaanmu kepada calon mitra: masalah yang diselesaikan, tiga fitur utama (pesan di bawah satu menit, banyak cara bayar, tiket langsung di ponsel), dan ajakan bekerja sama.",
};

export interface WorkPractice {
  /** Kunci nilai di progres. */
  id: string;
  scenes: PlayScene[];
  talks: WorkTalk[];
  mails: (WriteTask & { about: string })[];
  tone: ToneSet[];
}

export const hasWorkPractice = (slug: string) => !!workTexts[slug] && !!workTexts2[slug];

/** Latihan bahasa kerja tingkat B2–C1: percakapan, email resmi, presentasi, dan nada bicara. */
export function workPracticeFor(slug: string): WorkPractice | null {
  if (!hasWorkPractice(slug)) return null;
  const t = workTexts[slug];
  const len = LENGTH[slug] ?? { min: 60, unit: "kata" as const };
  const model: Record<string, string> = { "surel-tim": t.mail1, "surel-keluhan": t.mail2, "presentasi-hasil": t.pres1, "presentasi-produk": t.pres2 };
  return {
    id: workExamId(slug),
    scenes: workScenes(slug),
    talks: workTalkPoints(slug).map((x) => ({ ...x, prompt: TALK[x.id], model: model[x.id], seconds: 60 })),
    mails: workMailSteps(slug).map((m) => ({ ...m, ...MAIL[m.id], level: "B2", minutes: 15, ...len, model: model[m.id] })),
    tone: workTone(slug),
  };
}
