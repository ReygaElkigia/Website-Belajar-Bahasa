/**
 * Langkah menulis untuk keenam tugas di writingPractice.ts. Tiap langkah punya
 * pertanyaan pemandu dan dua frasa siap pakai. Artinya ditulis sekali di sini;
 * frasanya per bahasa ada di berkas <bahasa>.ts dengan urutan yang sama.
 * "…" menandai bagian yang diisi sendiri.
 */
export interface StepText {
  title: string;
  /** Pertanyaan pemandu untuk mengumpulkan ide. */
  ask: string;
  gloss: [string, string];
}

export const STEPS: StepText[][] = [
  // A1 · Perkenalan diri
  [
    { title: "Salam pembuka", ask: "Bagaimana kamu menyapa teman sekelas?", gloss: ["Halo semuanya!", "Selamat pagi!"] },
    { title: "Nama dan asal", ask: "Siapa namamu, dan dari mana asalmu?", gloss: ["Nama saya ….", "Saya berasal dari Indonesia."] },
    { title: "Tempat tinggal", ask: "Kamu tinggal di kota apa?", gloss: ["Saya tinggal di ….", "… adalah kota di Indonesia."] },
    { title: "Pekerjaan", ask: "Kamu bekerja atau belajar di mana?", gloss: ["Saya bekerja sebagai ….", "Saya belajar di universitas."] },
    { title: "Hobi", ask: "Apa yang kamu suka lakukan di waktu luang?", gloss: ["Saya suka ….", "Di waktu luang, saya suka …."] },
    { title: "Salam penutup", ask: "Bagaimana kamu menutup perkenalanmu?", gloss: ["Senang berkenalan dengan kalian.", "Terima kasih!"] },
  ],
  // A2 · Pesan liburan
  [
    { title: "Sapaan", ask: "Untuk siapa pesannya? Sapa dia dulu.", gloss: ["Halo, …!", "Apa kabar?"] },
    { title: "Tempat dan teman", ask: "Kamu pergi ke mana, dan dengan siapa?", gloss: ["Minggu lalu saya pergi ke Bali.", "Saya pergi bersama …."] },
    { title: "Cuaca", ask: "Bagaimana cuacanya selama liburan?", gloss: ["Cuacanya cerah dan panas.", "Suatu hari turun hujan."] },
    { title: "Kegiatan", ask: "Sebutkan dua hal yang kamu lakukan.", gloss: ["Kami berenang di laut.", "Malamnya, kami makan …."] },
    { title: "Pendapat", ask: "Bagaimana liburannya? Apa yang paling kamu sukai?", gloss: ["Liburannya sangat menyenangkan!", "Yang paling saya sukai adalah …."] },
    { title: "Penutup", ask: "Tutup pesannya, lalu tulis namamu.", gloss: ["Sampai jumpa!", "Lain kali, ayo pergi bersama!"] },
  ],
  // B1 · Email kepada teman
  [
    { title: "Sapaan", ask: "Siapa temanmu? Sapa dia dan tanyakan kabarnya.", gloss: ["Hai …, sudah lama tidak bertemu!", "Saya punya kabar baru."] },
    { title: "Pekerjaan baru", ask: "Kapan kamu mulai, dan di mana kamu bekerja?", gloss: ["Dua minggu lalu saya mulai bekerja di ….", "Saya bekerja di bagian …."] },
    { title: "Yang kamu sukai", ask: "Apa yang kamu sukai, dan mengapa?", gloss: ["Saya suka pekerjaan ini karena ….", "Rekan-rekan kerja saya ramah."] },
    { title: "Yang kurang kamu sukai", ask: "Apa satu hal yang kurang enak?", gloss: ["Satu-satunya masalah adalah ….", "Saya butuh hampir satu jam untuk sampai ke kantor."] },
    { title: "Ajakan bertemu", ask: "Kapan dan di mana kamu ingin bertemu?", gloss: ["Kamu ada waktu akhir pekan ini?", "Bagaimana kalau kita makan siang bersama hari Sabtu?"] },
    { title: "Penutup", ask: "Tutup dengan akrab, lalu tulis namamu.", gloss: ["Saya tunggu kabarmu.", "Salam hangat,"] },
  ],
  // B2 · Teks opini
  [
    { title: "Judul dan pembuka", ask: "Apa judulnya? Mengapa topik ini penting sekarang?", gloss: ["Belanja daring: untung atau rugi?", "Belanja daring sudah menjadi bagian dari kehidupan sehari-hari."] },
    { title: "Argumen pro", ask: "Sebutkan minimal dua keuntungannya.", gloss: ["Di satu sisi, belanja daring menghemat waktu.", "Selain itu, …."] },
    { title: "Argumen kontra", ask: "Sebutkan minimal dua kerugiannya.", gloss: ["Di sisi lain, ….", "Masalah lainnya adalah …."] },
    { title: "Menimbang", ask: "Mana yang lebih berat, dan apa akibatnya?", gloss: ["Walaupun …, ….", "Akibatnya, …."] },
    { title: "Kesimpulan", ask: "Apa pendapatmu sendiri?", gloss: ["Menurut saya, ….", "Kesimpulannya, keuntungannya lebih besar daripada kerugiannya."] },
  ],
  // C1 · Laporan resmi
  [
    { title: "Judul dan tujuan", ask: "Laporan ini tentang apa, dan untuk apa dibuat?", gloss: ["Laporan: Kebiasaan Membaca Karyawan", "Laporan ini menyajikan hasil survei tentang …."] },
    { title: "Data utama", ask: "Angka mana yang paling penting?", gloss: ["Sebanyak 60% responden membaca kurang dari satu buku per bulan.", "Hasil survei menunjukkan bahwa …."] },
    { title: "Alasan", ask: "Apa dua alasannya, mulai dari yang utama?", gloss: ["Alasan utamanya adalah kurangnya waktu.", "Alasan kedua adalah …."] },
    { title: "Usulan", ask: "Apa dua usulanmu?", gloss: ["Disarankan untuk menyediakan pojok baca.", "Disarankan pula untuk …."] },
    { title: "Manfaat", ask: "Apa hasil yang diharapkan dari usulan itu?", gloss: ["Langkah ini akan ….", "Dengan demikian, …."] },
  ],
  // C2 · Esai reflektif
  [
    { title: "Judul dan pembuka", ask: "Pertanyaan apa yang ingin kamu jawab?", gloss: ["Masih perlukah kita menghafal?", "Di era mesin pencari, …."] },
    { title: "Pandangan lawan", ask: "Apa alasan terkuat orang yang tidak sependapat?", gloss: ["Memang benar bahwa ….", "Orang bisa saja berpendapat bahwa …."] },
    { title: "Bedakan konsep", ask: "Dua hal apa yang sering disamakan orang?", gloss: ["Namun, informasi tidak sama dengan pengetahuan.", "Perlu dibedakan antara … dan …."] },
    { title: "Contoh", ask: "Kejadian nyata apa yang menjelaskan maksudmu?", gloss: ["Sebagai contoh, ….", "Bayangkan …."] },
    { title: "Sudut pandang baru", ask: "Setelah semua ini, bagaimana pertanyaannya berubah?", gloss: ["Mungkin pertanyaannya bukan …, melainkan ….", "Pada akhirnya, …."] },
  ],
];

/** Garis besar isi contoh jawaban tiap tugas; isinya sama di semua bahasa, kata-katanya bisa sedikit berbeda. */
export const MODEL_GIST: string[] = [
  "Rina dari Indonesia menyapa kelasnya. Dia tinggal di Bandung dan bekerja di kantor. Hobinya memasak dan berenang. Dia menutup dengan salam perkenalan.",
  "Rina bercerita kepada Tom: minggu lalu dia ke Bali bersama kakak atau adik perempuannya. Tiap hari cerah dan panas. Mereka berenang di laut, mengunjungi pura yang indah, dan malamnya makan ikan segar di pantai. Liburannya menyenangkan.",
  "Rina memberi tahu Anna bahwa dua minggu lalu dia mulai bekerja di bagian pemasaran perusahaan perjalanan. Rekan kerjanya ramah dan suka membantu. Masalahnya hanya perjalanan ke kantor yang hampir satu jam. Dia mengajak Anna makan siang hari Sabtu.",
  "Belanja daring sudah jadi bagian hidup sehari-hari. Untungnya: hemat waktu, dan toko kecil bisa menjangkau seluruh negeri. Ruginya: mendorong belanja tanpa pikir panjang, sampah kemasan, dan toko setempat makin sulit bersaing. Kesimpulannya, untungnya lebih besar asalkan kita belanja dengan sadar dan tetap mendukung toko setempat.",
  "Laporan ini menyajikan hasil survei kebiasaan membaca karyawan. Sebanyak 60% membaca kurang dari satu buku per bulan, terutama karena kurang waktu, lalu karena sulit memilih buku. Usulannya: pojok baca di ruang istirahat dan klub buku bulanan, supaya membaca lebih mudah dan antarbagian lebih sering bertukar pikiran.",
  "Menghafal tampak ketinggalan zaman karena jawaban ada di ujung jari. Tetapi itu mencampuradukkan informasi dengan pengetahuan: mesin pencari memberi tanggal, bukan jaringan makna di baliknya. Memahami bergantung pada apa yang sudah ada di kepala. Jadi pertanyaannya bukan perlu menghafal atau tidak, melainkan apa yang perlu dihafal.",
];
