import type { Exam, PracticePart } from "./exams/types";
import { mc } from "./exams/build";
import { workTexts } from "./workTexts";
import { workTexts2 } from "./workTexts2";
import { WORK_PART_IDS, workExamId } from "./progressMeta";

/** Panjang minimal email, disesuaikan dengan cara tiap aksara dihitung. */
const LENGTH: Record<string, { min: number; unit: "kata" | "karakter" }> = {
  jepang: { min: 150, unit: "karakter" },
  mandarin: { min: 120, unit: "karakter" },
  thai: { min: 200, unit: "karakter" },
  korea: { min: 45, unit: "kata" },
};

export type WorkPractice = Pick<Exam, "id" | "lang" | "parts">;

/** Latihan bahasa kerja tingkat B2–C1: email resmi, presentasi, keluhan, wawancara kerja, dan negosiasi. */
export function workPracticeFor(slug: string): WorkPractice | null {
  const t = workTexts[slug];
  const w = workTexts2[slug];
  if (!t || !w) return null;
  const len = LENGTH[slug] ?? { min: 60, unit: "kata" as const };

  const surel: PracticePart = {
    id: "surel",
    section: "Menulis",
    title: "Email resmi",
    instructions: "Tulis dua email kantor dengan bahasa yang sopan dan jelas. Setelah itu, bandingkan dengan contoh dan nilai sendiri tulisanmu.",
    minutes: 30,
    questions: [
      {
        type: "write",
        task: "Email kepada tim",
        prompt:
          "Rapat proyek hari Kamis harus ditunda karena klien meminta perubahan jadwal. Tulis email kepada tim: sampaikan penundaan dan alasannya, usulkan dua waktu pengganti, dan minta mereka mengonfirmasi hari ini.",
        unit: len.unit,
        minWords: len.min,
        minutes: 15,
        checklist: ["Subjek dan salam pembuka yang sesuai", "Penundaan dan alasannya", "Dua waktu pengganti", "Permintaan konfirmasi dengan batas waktu", "Penutup sopan dan nama"],
        model: t.mail1,
      },
      {
        type: "write",
        task: "Membalas keluhan pelanggan",
        prompt:
          "Pak Hartono mengeluh pesanannya terlambat seminggu. Tulis balasan resmi: minta maaf, jelaskan penyebabnya (masalah di gudang), sebutkan kapan barang tiba (Jumat), dan tawarkan kompensasi (voucer diskon 15%).",
        unit: len.unit,
        minWords: len.min,
        minutes: 15,
        checklist: ["Sapaan resmi kepada pelanggan", "Ucapan terima kasih dan permintaan maaf", "Penyebab keterlambatan", "Perkiraan waktu tiba", "Kompensasi", "Penutup resmi"],
        model: t.mail2,
      },
    ],
  };

  const presentasi: PracticePart = {
    id: "presentasi",
    section: "Berbicara",
    title: "Presentasi singkat",
    instructions: "Kamu punya 30 detik untuk bersiap, lalu bicara selama satu menit. Rekam suaramu atau ucapkan keras-keras, lalu nilai dirimu dengan daftar periksa.",
    minutes: 6,
    questions: [
      {
        type: "speak",
        task: "Melaporkan hasil penjualan",
        prompt:
          "Presentasikan hasil kuartal ini kepada rekan kerja: penjualan naik 12%, produk terlaris adalah paket keluarga, penjualan daring tumbuh paling cepat, dan target kuartal depan dinaikkan 15%.",
        prepSeconds: 30,
        speakSeconds: 60,
        checklist: ["Salam dan topik presentasi", "Kenaikan 12%", "Produk terlaris", "Pertumbuhan penjualan daring", "Target kuartal depan", "Penutup dan ajakan bertanya"],
        model: t.pres1,
      },
      {
        type: "speak",
        task: "Memperkenalkan produk",
        prompt:
          "Perkenalkan aplikasi pemesanan tiket buatan perusahaanmu kepada calon mitra: masalah yang diselesaikan, tiga fitur utama (pesan di bawah satu menit, banyak cara bayar, tiket langsung di ponsel), dan ajakan bekerja sama.",
        prepSeconds: 30,
        speakSeconds: 60,
        checklist: ["Masalah yang diselesaikan", "Fitur pertama", "Fitur kedua", "Fitur ketiga", "Ajakan bekerja sama atau rapat lanjutan"],
        model: t.pres2,
      },
    ],
  };

  const keluhan: PracticePart = {
    id: "keluhan",
    section: "Berbicara · Register",
    title: "Menangani keluhan",
    instructions: "Pilih kalimat yang paling sopan dan tepat untuk situasi kerja, lalu tanggapi keluhan tamu secara lisan.",
    minutes: 6,
    questions: [
      mc({ task: "Register", prompt: "Pelanggan marah karena barang yang dikirim salah. Tanggapan mana yang paling tepat?", opts: t.polite, explain: "Tanggapan yang baik meminta maaf, mengakui kesalahan, dan langsung menawarkan solusi tanpa menyalahkan pihak lain." }),
      mc({ task: "Register", prompt: "Kalimat mana yang paling tepat untuk menutup email resmi?", opts: t.closing, explain: "Email resmi ditutup dengan ungkapan baku, bukan salam santai atau desakan." }),
      mc({ task: "Register", prompt: "Anda ingin meminta atasan meninjau sebuah dokumen. Kalimat mana yang paling sopan?", opts: t.request, explain: "Permintaan kepada atasan memakai bentuk bertanya yang halus dan menghargai waktunya." }),
      {
        type: "speak",
        task: "Bermain peran",
        prompt: "Kamu resepsionis hotel. Baca keluhan tamu di atas, lalu tanggapi dengan sopan: minta maaf, tunjukkan empati, tawarkan solusi, dan pastikan tamu puas.",
        passage: t.complaint,
        prepSeconds: 20,
        speakSeconds: 45,
        checklist: ["Permintaan maaf resmi", "Empati terhadap keadaan tamu", "Solusi konkret: pindah kamar", "Tawaran tambahan sebagai permintaan maaf", "Menanyakan apakah ada yang bisa dibantu lagi"],
        model: t.reply,
      },
    ],
  };

  const wawancara: PracticePart = {
    id: "wawancara",
    section: "Berbicara",
    title: "Wawancara kerja",
    instructions: "Kamu melamar posisi staf pemasaran. Jawab pertanyaan pewawancara secara lisan, lalu bandingkan dengan contoh jawaban.",
    minutes: 6,
    questions: [
      {
        type: "speak",
        task: "Memperkenalkan diri",
        prompt:
          "Pewawancara berkata: \"Ceritakan sedikit tentang diri Anda.\" Sebutkan pendidikan (komunikasi), pengalaman (tiga tahun di agensi digital), satu pencapaian (kampanye yang menaikkan penjualan klien 20%), dan alasan kamu cocok.",
        prepSeconds: 30,
        speakSeconds: 60,
        checklist: ["Latar belakang pendidikan", "Pengalaman kerja", "Satu pencapaian dengan angka", "Kaitan dengan posisi yang dilamar", "Bahasa sopan dan percaya diri"],
        model: w.intro,
      },
      {
        type: "speak",
        task: "Pertanyaan sulit",
        prompt: "Pewawancara bertanya: \"Apa kelemahan terbesar Anda?\" Jawab dengan jujur, beri contoh, dan jelaskan apa yang sudah kamu lakukan untuk memperbaikinya.",
        prepSeconds: 30,
        speakSeconds: 60,
        checklist: ["Kelemahan yang nyata tetapi tidak fatal", "Contoh atau akibatnya", "Langkah perbaikan yang konkret", "Penutup positif"],
        model: w.weakness,
      },
      mc({ task: "Strategi", prompt: "Pewawancara bertanya mengapa Anda ingin bekerja di perusahaannya. Jawaban mana yang paling baik?", opts: w.why, explain: "Jawaban terbaik mengaitkan minatmu dengan perusahaan dan kontribusi yang bisa kamu berikan, bukan dengan keuntungan pribadi." }),
    ],
  };

  const negosiasi: PracticePart = {
    id: "negosiasi",
    section: "Berbicara · Register",
    title: "Negosiasi harga",
    instructions: "Kamu membeli 1.000 unit barang dari pemasok. Pilih ungkapan yang diplomatis, lalu tawar secara lisan.",
    minutes: 5,
    questions: [
      mc({ task: "Register", prompt: "Pemasok menawarkan harga yang terlalu tinggi. Cara paling diplomatis untuk menolaknya adalah:", opts: w.decline, explain: "Dalam negosiasi, ucapkan terima kasih dulu, baru sebut alasan yang objektif (anggaran). Cara ini menjaga hubungan tetap baik." }),
      mc({ task: "Register", prompt: "Kalimat mana yang mengusulkan jalan tengah?", opts: w.compromise, explain: "Usulan jalan tengah menawarkan sesuatu sebagai imbalan, misalnya pembayaran di muka." }),
      {
        type: "speak",
        task: "Menawar",
        prompt: "Kamu meminta diskon 10%, tapi pemasok cuma memberi 5%. Tanggapi dengan sopan dan usulkan jalan tengah: diskon 8% dengan pembayaran di muka dan kontrak satu tahun.",
        prepSeconds: 30,
        speakSeconds: 60,
        checklist: ["Berterima kasih atas tawaran", "Menyatakan tawaran belum sesuai, tanpa menyinggung", "Menyebut minat kerja sama jangka panjang", "Usulan 8% beserta imbalannya", "Manfaat bagi pemasok"],
        model: w.nego,
      },
    ],
  };

  const parts = [surel, presentasi, keluhan, wawancara, negosiasi];
  if (parts.map((x) => x.id).join() !== WORK_PART_IDS.join()) throw new Error("[kerja] WORK_PART_IDS di progressMeta.ts tidak sama");
  return { id: workExamId(slug), lang: slug, parts };
}
