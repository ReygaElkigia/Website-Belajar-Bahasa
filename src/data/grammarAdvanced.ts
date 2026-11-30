import { examples } from "./define";
import type { Grammar } from "./types";

/**
 * Catatan tata bahasa B2, C1, dan C2 per bahasa. Diisi bertahap: bahasa yang
 * belum punya catatan untuk suatu level tidak menampilkan bagian itu.
 * Format contoh sama dengan catatan lain: `teks | romanisasi | arti` atau `teks | arti`.
 */

export type AdvancedLevel = "B2" | "C1" | "C2";
type Raw = { title: string; body: string; examples: string };

export const ADVANCED_FOCUS: Record<AdvancedLevel, string> = {
  B2: "Berargumen dengan runtut, mengandaikan, dan melaporkan ucapan orang lain.",
  C1: "Struktur kalimat yang padat dan resmi, penekanan, dan nuansa makna.",
  C2: "Gaya, register, dan pilihan kata yang membedakan penutur mahir dari penutur fasih.",
};

const RAW: Record<string, Partial<Record<AdvancedLevel, Raw[]>>> = {
  inggris: {
    B2: [
      {
        title: "Kalimat pengandaian tipe 2 dan 3",
        body: "Tipe 2 (if + past simple, would + bentuk dasar) untuk hal yang tidak nyata sekarang. Tipe 3 (if + past perfect, would have + bentuk ketiga) untuk masa lalu yang tidak terjadi, sering untuk penyesalan. Di tipe 2, were dipakai untuk semua subjek dalam gaya baku.",
        examples: `
If I had more time, I would learn Japanese. | Kalau saya punya lebih banyak waktu, saya akan belajar bahasa Jepang.
If I were you, I would accept the offer. | Kalau saya jadi kamu, saya akan menerima tawarannya.
If we had left earlier, we wouldn't have missed the train. | Kalau kita berangkat lebih awal, kita tidak akan ketinggalan kereta.`,
      },
      {
        title: "Kalimat pasif di berbagai kala",
        body: "Bentuk pasif = be + bentuk ketiga, dan be mengikuti kalanya. Pasif dipakai saat pelaku tidak penting atau tidak diketahui, terutama dalam berita dan tulisan resmi. Pelaku bisa disebut dengan by.",
        examples: `
The bridge is being repaired. | Jembatan itu sedang diperbaiki.
The results will be announced next week. | Hasilnya akan diumumkan minggu depan.
The law has been criticised by many experts. | Undang-undang itu telah dikritik oleh banyak ahli.`,
      },
      {
        title: "Kalimat tidak langsung (reported speech)",
        body: "Saat melaporkan ucapan, kala biasanya mundur satu langkah (is → was, will → would, has done → had done), dan kata ganti serta keterangan waktu ikut berubah (tomorrow → the next day). Pertanyaan berubah menjadi susunan kalimat biasa.",
        examples: `
She said that she was tired. | Dia bilang bahwa dia lelah.
He told me he would call the next day. | Dia bilang kepada saya dia akan menelepon keesokan harinya.
They asked where I lived. | Mereka bertanya di mana saya tinggal.`,
      },
      {
        title: "Klausa relatif: who, which, that, whose",
        body: "Klausa relatif menjelaskan kata benda. Klausa penentu (tanpa koma) membatasi makna dan boleh memakai that. Klausa tambahan (dengan koma) hanya memberi informasi lain dan tidak boleh memakai that.",
        examples: `
The colleague who helped me is from Surabaya. | Rekan kerja yang membantu saya berasal dari Surabaya.
My laptop, which I bought last year, has broken. | Laptop saya, yang saya beli tahun lalu, rusak.
That's the author whose book won the prize. | Itu penulis yang bukunya memenangkan penghargaan.`,
      },
    ],
    C1: [
      {
        title: "Inversi untuk penekanan",
        body: "Dalam gaya resmi, kata keterangan negatif atau terbatas di awal kalimat diikuti susunan seperti pertanyaan: kata kerja bantu lalu subjek. Contohnya never, rarely, not only, no sooner, only then.",
        examples: `
Never have I seen such a beautiful view. | Belum pernah saya melihat pemandangan seindah itu.
Not only did she finish the report, but she also presented it. | Dia tidak hanya menyelesaikan laporannya, tetapi juga mempresentasikannya.
No sooner had we arrived than it started to rain. | Begitu kami tiba, hujan langsung turun.`,
      },
      {
        title: "Kalimat cleft: It is … that dan What … is",
        body: "Kalimat cleft memecah satu kalimat menjadi dua bagian untuk menyorot satu unsur. It is/was … that menyorot pelaku atau keterangan; What … is/was menyorot tindakan atau gagasan.",
        examples: `
It was the price that surprised me, not the quality. | Yang mengejutkan saya adalah harganya, bukan kualitasnya.
What we need is a clear strategy. | Yang kita butuhkan adalah strategi yang jelas.
It is only recently that the problem has been recognised. | Baru belakangan inilah masalah itu diakui.`,
      },
      {
        title: "Nominalisasi dalam tulisan akademik",
        body: "Tulisan akademik dan resmi sering mengubah kata kerja menjadi kata benda agar padat dan objektif: decide → decision, analyse → analysis, grow → growth. Kalimatnya jadi berpusat pada gagasan, bukan pada orang.",
        examples: `
The government's decision to raise taxes caused protests. | Keputusan pemerintah menaikkan pajak memicu protes.
An analysis of the data revealed a clear trend. | Analisis data memperlihatkan tren yang jelas.
The rapid growth of cities poses new challenges. | Pertumbuhan kota yang pesat menimbulkan tantangan baru.`,
      },
      {
        title: "Modal untuk dugaan di masa lalu",
        body: "must have, might/may have, can't have + bentuk ketiga menyatakan seberapa yakin kita tentang kejadian lampau. should have menyatakan sesuatu yang seharusnya terjadi tetapi tidak.",
        examples: `
She must have left already; her coat is gone. | Dia pasti sudah pergi; mantelnya tidak ada.
They might have missed the announcement. | Mungkin mereka tidak mendengar pengumumannya.
You should have told me earlier. | Seharusnya kamu memberi tahu saya lebih awal.`,
      },
    ],
    C2: [
      {
        title: "Subjunctive dan bentuk resmi",
        body: "Setelah kata seperti insist, recommend, it is essential that, bahasa Inggris resmi memakai bentuk dasar kata kerja untuk semua subjek (subjunctive). Bentuk ini juga muncul dalam ungkapan baku seperti be that as it may.",
        examples: `
The committee recommended that the project be postponed. | Komite merekomendasikan agar proyek itu ditunda.
It is essential that every member attend the meeting. | Sangat penting setiap anggota menghadiri rapat.
Be that as it may, we must proceed. | Walau demikian, kita harus melanjutkan.`,
      },
      {
        title: "Hedging: menahan klaim dalam tulisan ilmiah",
        body: "Penulis mahir jarang membuat klaim mutlak. Mereka memakai kata kerja dan keterangan yang menahan klaim (suggest, appear, tend to, arguably, to some extent) agar argumen tetap jujur dan sulit dibantah.",
        examples: `
The findings suggest that the effect may be temporary. | Temuan ini menunjukkan bahwa efeknya mungkin hanya sementara.
This approach is arguably the most effective. | Pendekatan ini bisa dibilang yang paling efektif.
Prices tend to rise during the holiday season. | Harga cenderung naik selama musim liburan.`,
      },
      {
        title: "Register: formal, netral, dan santai",
        body: "Penutur C2 memilih kata sesuai situasi. Kata kerja frasal sering terdengar santai, sedangkan padanan Latin terdengar resmi: find out → ascertain, put off → postpone, get → obtain. Memakai register yang salah membuat tulisan terasa janggal walau tata bahasanya benar.",
        examples: `
We need to find out why sales dropped. | Kita perlu mencari tahu mengapa penjualan turun. (netral)
We must ascertain the cause of the decline. | Kita harus memastikan penyebab penurunan tersebut. (resmi)
The meeting has been postponed until further notice. | Rapat ditunda sampai pemberitahuan lebih lanjut.`,
      },
      {
        title: "Ellipsis dan substitusi",
        body: "Penutur mahir menghindari pengulangan dengan menghilangkan bagian kalimat (ellipsis) atau menggantinya dengan do so, one, so, not. Ini membuat tulisan dan ucapan lebih ringkas dan alami.",
        examples: `
She wanted to resign, but she didn't dare to. | Dia ingin mengundurkan diri, tetapi tidak berani.
Will the project succeed? I hope so. | Apakah proyek itu akan berhasil? Saya harap begitu.
If you haven't read the report, please do so before Monday. | Kalau Anda belum membaca laporannya, mohon lakukan sebelum Senin.`,
      },
    ],
  },
};

export function grammarAdvancedFor(slug: string, level: AdvancedLevel): Grammar[] {
  return (RAW[slug]?.[level] ?? []).map((g) => ({ ...g, examples: examples(g.examples) }));
}

export function advancedGrammarLevels(slug: string): AdvancedLevel[] {
  return (["B2", "C1", "C2"] as AdvancedLevel[]).filter((lv) => (RAW[slug]?.[lv]?.length ?? 0) > 0);
}
