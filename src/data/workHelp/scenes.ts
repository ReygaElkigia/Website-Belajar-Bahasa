/**
 * Kerangka latihan bahasa kerja dalam bahasa Indonesia: tiga percakapan, poin dua
 * presentasi, dan langkah dua email. Kalimat bahasa tujuannya ada di berkas tiap
 * bahasa, urutannya mengikuti berkas ini. `why` = kenapa pilihan itu kurang tepat.
 */

export interface SceneTurn {
  /** Ucapan lawan bicara. */
  them: string;
  /** Yang perlu kamu capai di giliran ini. */
  goal: string;
  good: string;
  bad: { text: string; why: string }[];
}

export interface Scene {
  id: "keluhan" | "wawancara" | "negosiasi";
  title: string;
  about: string;
  /** Situasi sebelum percakapan mulai. */
  setting: string;
  you: string;
  them: string;
  /** Suasana hati lawan bicara dari awal sampai akhir. */
  mood: [string, string, string];
  /** Kalimat penutup sesuai hasil: baik, cukup, kurang. */
  ends: [string, string, string];
  turns: SceneTurn[];
}

export const SCENES: Scene[] = [
  {
    id: "keluhan",
    title: "Tamu yang marah",
    about: "Tenangkan tamu hotel yang tidak bisa tidur karena renovasi.",
    setting: "Pukul tujuh pagi di meja resepsionis. Seorang tamu datang dengan wajah kesal.",
    you: "Resepsionis hotel",
    them: "Tamu hotel",
    mood: ["Marah", "Mulai tenang", "Puas"],
    ends: ["Tamunya pergi dengan senyum.", "Tamunya tenang, tapi sempat kesal lagi.", "Tamunya masih kesal. Coba sekali lagi."],
    turns: [
      {
        them: "Kamar saya bising sekali karena renovasi di lantai atas. Saya tidak bisa tidur semalaman. Saya mau pindah kamar sekarang juga.",
        goal: "Minta maaf, lalu tunjukkan bahwa kamu mengerti keadaannya.",
        good: "Saya mohon maaf sebesar-besarnya. Anda pasti lelah sekali setelah malam seperti itu.",
        bad: [
          { text: "Renovasinya bukan urusan saya.", why: "Ini menolak tanggung jawab. Tamu ingin didengar dulu sebelum mendengar alasan." },
          { text: "Tamu lain tidak ada yang mengeluh.", why: "Ini terdengar seolah kamu tidak percaya pada tamunya." },
        ],
      },
      {
        them: "Jadi, apa yang bisa Anda lakukan?",
        goal: "Tawarkan jalan keluar yang jelas.",
        good: "Saya akan segera memindahkan Anda ke kamar yang tenang di lantai lima, jauh dari kebisingan.",
        bad: [
          { text: "Coba pakai penyumbat telinga saja.", why: "Tamu jadi harus mengatasi masalahnya sendiri." },
          { text: "Nanti saya lihat kalau sempat.", why: "Tidak ada kepastian. Tamu butuh tahu apa yang terjadi sekarang." },
        ],
      },
      {
        them: "Berapa lama? Satu jam lagi saya ada rapat.",
        goal: "Beri waktu yang pasti dan bantu supaya cepat.",
        good: "Kamarnya siap dalam sepuluh menit, dan kami akan membawakan koper Anda.",
        bad: [
          { text: "Saya kurang tahu. Tunggu saja di sana.", why: "Tamu sedang buru-buru, tetapi tidak dapat jawaban." },
          { text: "Kalau begitu, pindahnya besok saja.", why: "Masalahnya ditunda, padahal tamu minta pindah sekarang." },
        ],
      },
      {
        them: "Apakah saya harus membayar lebih untuk kamar itu?",
        goal: "Jelaskan biayanya, lalu beri tawaran tambahan sebagai permintaan maaf.",
        good: "Tidak ada biaya tambahan. Sebagai permintaan maaf, Anda boleh check-out lebih siang.",
        bad: [
          { text: "Tentu saja, kamar itu lebih mahal.", why: "Tamu tidak seharusnya membayar untuk kesalahan hotel." },
          { text: "Baca saja aturannya di situs web kami.", why: "Pertanyaannya sederhana. Menyuruhnya membaca aturan terasa dingin." },
        ],
      },
      {
        them: "Baiklah. Terima kasih atas bantuannya.",
        goal: "Tutup dengan ramah dan tawarkan bantuan lagi.",
        good: "Sama-sama. Kalau perlu sesuatu lagi, silakan hubungi resepsionis kapan saja.",
        bad: [
          { text: "Oke, dadah.", why: "Terlalu santai untuk tamu yang baru saja mengeluh." },
          { text: "Lain kali jangan langsung marah.", why: "Menyalahkan tamu di akhir merusak semua yang sudah kamu perbaiki." },
        ],
      },
    ],
  },
  {
    id: "wawancara",
    title: "Wawancara kerja",
    about: "Lamar posisi staf pemasaran dan buat pewawancara tertarik.",
    setting: "Kamu melamar posisi staf pemasaran. Pewawancara mempersilakanmu masuk.",
    you: "Pelamar",
    them: "Pewawancara",
    mood: ["Belum yakin", "Mulai tertarik", "Terkesan"],
    ends: ["Pewawancaranya terkesan.", "Lumayan, tapi ada jawaban yang membuatnya ragu.", "Pewawancaranya belum yakin. Coba sekali lagi."],
    turns: [
      {
        them: "Selamat pagi. Silakan duduk. Bisa ceritakan sedikit tentang diri Anda?",
        goal: "Sebut pendidikan dan pengalaman yang cocok dengan posisinya.",
        good: "Selamat pagi. Saya lulusan ilmu komunikasi dan punya pengalaman tiga tahun di agensi digital.",
        bad: [
          { text: "Saya anak kedua dan suka tidur siang.", why: "Pewawancara ingin tahu pengalamanmu, bukan kehidupan pribadimu." },
          { text: "Semuanya sudah ada di CV saya.", why: "Ini menutup percakapan. Pakai kesempatan ini untuk menonjolkan yang terpenting." },
        ],
      },
      {
        them: "Pencapaian apa yang paling Anda banggakan?",
        goal: "Ceritakan satu hasil nyata, lebih baik lagi dengan angka.",
        good: "Saya memimpin kampanye yang menaikkan penjualan klien sebesar dua puluh persen.",
        bad: [
          { text: "Saya selalu datang tepat waktu.", why: "Datang tepat waktu itu kewajiban, bukan pencapaian." },
          { text: "Banyak sekali, saya sampai lupa.", why: "Terdengar sombong, dan tidak ada buktinya." },
        ],
      },
      {
        them: "Apa kelemahan terbesar Anda?",
        goal: "Jawab jujur, lalu sebut apa yang sudah kamu perbaiki.",
        good: "Dulu saya sulit membagi tugas. Sekarang saya membaginya sesuai kelebihan tiap orang.",
        bad: [
          { text: "Saya tidak punya kelemahan.", why: "Tidak ada yang percaya, dan kamu terlihat tidak mengenal diri sendiri." },
          { text: "Saya sering terlambat menyerahkan pekerjaan.", why: "Jujur, tapi ini masalah besar dan kamu tidak menyebut perbaikannya." },
        ],
      },
      {
        them: "Mengapa Anda ingin bekerja di perusahaan kami?",
        goal: "Hubungkan minatmu dengan perusahaan dan apa yang bisa kamu bantu.",
        good: "Saya menyukai produk ramah lingkungan perusahaan ini dan ingin membantu mengenalkannya ke pasar yang lebih luas.",
        bad: [
          { text: "Gajinya lebih tinggi daripada di tempat kerja saya sekarang.", why: "Mungkin benar, tapi ini hanya tentang keuntunganmu." },
          { text: "Kantornya dekat dengan rumah saya.", why: "Alasan ini berlaku untuk kantor mana pun di dekat rumahmu." },
        ],
      },
      {
        them: "Apakah ada yang ingin Anda tanyakan?",
        goal: "Tanyakan sesuatu tentang pekerjaannya.",
        good: "Ya. Seperti apa hari kerja biasanya di tim pemasaran?",
        bad: [
          { text: "Tidak ada.", why: "Kamu terlihat kurang tertarik. Siapkan setidaknya satu pertanyaan." },
          { text: "Kapan saya boleh ambil cuti?", why: "Boleh ditanyakan, tapi nanti, setelah kamu diterima." },
        ],
      },
    ],
  },
  {
    id: "negosiasi",
    title: "Tawar harga",
    about: "Beli 1.000 unit dari pemasok dan capai diskon 8%.",
    setting: "Kamu mau membeli 1.000 unit barang. Pemasok membuka dengan penawaran pertamanya.",
    you: "Pembeli",
    them: "Pemasok",
    mood: ["Kaku", "Mau mendengar", "Sepakat"],
    ends: ["Sepakat di 8%, dan hubungan kalian tetap baik.", "Sepakat, tapi suasananya sempat tegang.", "Sepakat dengan berat hati. Coba sekali lagi."],
    turns: [
      {
        them: "Untuk seribu unit, kami bisa memberi diskon lima persen.",
        goal: "Berterima kasih dulu, lalu tolak dengan alasan yang masuk akal.",
        good: "Terima kasih atas tawarannya, tetapi harga itu masih di atas anggaran kami.",
        bad: [
          { text: "Harga itu konyol.", why: "Ini menyerang tawarannya. Sebut anggaranmu, bukan kesalahan mereka." },
          { text: "Anda pasti bercanda.", why: "Terdengar mengejek dan membuat pemasok bertahan di harganya." },
        ],
      },
      {
        them: "Berapa diskon yang Anda harapkan?",
        goal: "Sebut angka yang jelas beserta alasannya.",
        good: "Kami berharap sepuluh persen, karena pesanan kami besar.",
        bad: [
          { text: "Pokoknya semurah mungkin.", why: "Tanpa angka, tidak ada yang bisa ditawar." },
          { text: "Terserah Anda saja.", why: "Kamu menyerahkan keputusan kepada pemasok." },
        ],
      },
      {
        them: "Sepuluh persen terlalu berat bagi kami.",
        goal: "Usulkan jalan tengah dan beri sesuatu sebagai gantinya.",
        good: "Bagaimana kalau kita ambil jalan tengah: delapan persen dengan pembayaran di muka?",
        bad: [
          { text: "Sepuluh persen, atau kami tidak jadi beli.", why: "Ancaman bisa mengakhiri pembicaraan. Masih ada ruang untuk jalan tengah." },
          { text: "Kalau begitu, lima persen saja.", why: "Kamu menyerah terlalu cepat." },
        ],
      },
      {
        them: "Delapan persen mungkin bisa, kalau kerja samanya jangka panjang.",
        goal: "Tunjukkan bahwa kamu serius dengan kerja sama ini.",
        good: "Kami siap menandatangani kontrak satu tahun.",
        bad: [
          { text: "Itu kita urus nanti saja.", why: "Pemasok baru saja menyebut syaratnya. Jawab sekarang selagi terbuka." },
          { text: "Kami tidak suka terikat kontrak.", why: "Ini menolak satu-satunya syarat untuk harga yang kamu mau." },
        ],
      },
      {
        them: "Baik, kita sepakat.",
        goal: "Pastikan kesepakatannya tertulis.",
        good: "Terima kasih. Saya akan mengirim ringkasan kesepakatan kita lewat email hari ini.",
        bad: [
          { text: "Akhirnya! Lama sekali.", why: "Merusak suasana baik tepat setelah sepakat." },
          { text: "Saya pikir-pikir lagi dulu.", why: "Ragu setelah sepakat membuatmu sulit dipercaya." },
        ],
      },
    ],
  },
];

export interface TalkPoint {
  title: string;
  /** Arti kalimat contoh untuk poin ini. */
  gloss: string;
}

/** Poin presentasi, urutannya sama dengan daftar periksa di workPractice.ts. */
export const TALKS: { id: string; title: string; about: string; points: TalkPoint[] }[] = [
  {
    id: "presentasi-hasil",
    title: "Hasil penjualan",
    about: "Laporkan hasil kuartal ini kepada rekan kerja dalam satu menit.",
    points: [
      { title: "Salam dan topik", gloss: "Selamat pagi semuanya. Hari ini saya akan menyampaikan hasil penjualan kuartal ini." },
      { title: "Penjualan naik 12%", gloss: "Secara keseluruhan, penjualan naik dua belas persen." },
      { title: "Paket keluarga paling laris", gloss: "Produk terlaris kami adalah paket keluarga." },
      { title: "Penjualan daring tumbuh tercepat", gloss: "Penjualan daring tumbuh paling cepat." },
      { title: "Target kuartal depan naik 15%", gloss: "Karena itu, target kuartal depan kami naikkan lima belas persen." },
      { title: "Penutup dan tanya jawab", gloss: "Terima kasih. Silakan kalau ada pertanyaan." },
    ],
  },
  {
    id: "presentasi-produk",
    title: "Kenalkan produk",
    about: "Kenalkan aplikasi tiket kepada calon mitra dalam satu menit.",
    points: [
      { title: "Masalahnya: pesan tiket itu ribet", gloss: "Memesan tiket sering memakan waktu lama dan banyak langkahnya." },
      { title: "Pesan di bawah satu menit", gloss: "Dengan aplikasi kami, tiket bisa dipesan dalam waktu kurang dari satu menit." },
      { title: "Banyak cara bayar", gloss: "Pembayarannya bisa dengan berbagai cara." },
      { title: "Tiket langsung di ponsel", gloss: "Tiketnya langsung muncul di ponsel Anda." },
      { title: "Ajak bekerja sama", gloss: "Kami ingin bekerja sama dengan perusahaan Anda. Bisakah kita mengatur pertemuan lanjutan?" },
    ],
  },
];

export interface MailStep {
  title: string;
  ask: string;
  gloss: string[];
}

export const MAILS: { id: string; title: string; about: string; gist: string; steps: MailStep[] }[] = [
  {
    id: "surel-tim",
    title: "Menunda rapat",
    about: "Kabari tim bahwa rapat hari Kamis ditunda dan usulkan waktu lain.",
    gist: "Rapat proyek hari Kamis ditunda karena klien meminta perubahan jadwal. Rina mengusulkan Jumat pukul 10.00 atau Senin pukul 14.00, meminta jawaban paling lambat hari ini, dan meminta maaf atas ketidaknyamanannya.",
    steps: [
      { title: "Subjek", ask: "Apa inti emailnya dalam satu baris?", gloss: ["Subjek: Penundaan rapat proyek hari Kamis"] },
      { title: "Salam pembuka", ask: "Kepada siapa email ini?", gloss: ["Rekan-rekan yang terhormat,"] },
      { title: "Penundaan dan alasan", ask: "Rapat mana yang ditunda, dan kenapa?", gloss: ["Rapat proyek hari Kamis terpaksa ditunda.", "Klien meminta …."] },
      { title: "Dua waktu pengganti", ask: "Kapan rapatnya bisa diadakan?", gloss: ["Saya mengusulkan dua waktu: … atau …."] },
      { title: "Minta konfirmasi", ask: "Apa yang harus mereka lakukan, dan sampai kapan?", gloss: ["Mohon beri tahu saya hari ini waktu mana yang cocok.", "Mohon maaf atas ketidaknyamanannya."] },
      { title: "Penutup", ask: "Tutup dengan sopan, lalu tulis namamu.", gloss: ["Hormat saya,"] },
    ],
  },
  {
    id: "surel-keluhan",
    title: "Membalas keluhan",
    about: "Jawab Pak Hartono yang pesanannya terlambat seminggu.",
    gist: "Layanan pelanggan berterima kasih, meminta maaf atas keterlambatan, dan menjelaskan ada masalah di gudang sehingga kiriman mundur seminggu. Barang tiba paling lambat Jumat, dan Pak Hartono mendapat voucer diskon 15%.",
    steps: [
      { title: "Sapaan", ask: "Bagaimana menyapa Pak Hartono secara resmi?", gloss: ["Yth. Bapak Hartono,"] },
      { title: "Terima kasih dan maaf", ask: "Berterima kasih karena sudah menghubungi, lalu minta maaf.", gloss: ["Terima kasih telah menghubungi kami.", "Kami mohon maaf atas keterlambatan pesanan Anda."] },
      { title: "Penyebab", ask: "Kenapa pesanannya terlambat?", gloss: ["Keterlambatan ini terjadi karena …."] },
      { title: "Kapan tiba", ask: "Kapan barangnya sampai?", gloss: ["Pesanan Anda akan tiba …."] },
      { title: "Kompensasi", ask: "Apa yang kamu berikan sebagai permintaan maaf?", gloss: ["Sebagai permintaan maaf, kami memberikan …."] },
      { title: "Penutup", ask: "Tawarkan bantuan, lalu tutup dengan resmi.", gloss: ["Jika ada pertanyaan, silakan hubungi kami.", "Hormat kami,"] },
    ],
  },
];
