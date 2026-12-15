/**
 * Naskah latihan "Bicara bebas" unit B2–C2 (bahasa Indonesia, dipakai semua bahasa).
 * Pengguna menjawab pertanyaan terbuka dengan kalimatnya sendiri; jawabannya
 * dinilai dari panjang dan kata kunci unit yang dipakai, lalu dibandingkan
 * dengan contoh jawaban. Terjemahan per bahasa ada di ./bebas/<slug>.ts dengan id:
 *   bb-<unit>-<n>-t  pertanyaan
 *   bb-<unit>-<n>-c  contoh jawaban
 *   bb-<unit>-<n>-k  kata kunci, dipisah " / "
 */

import type { UnitId } from "../types";

export interface FreePromptScript {
  unit: UnitId;
  n: number;
  question: string;
  answer: string;
  keywords: string[];
}

const f = (unit: UnitId, list: [string, string, string][]): FreePromptScript[] =>
  list.map(([question, answer, keywords], i) => ({ unit, n: i + 1, question, answer, keywords: keywords.split(" / ") }));

export const freePrompts: FreePromptScript[] = [
  ...f("karier", [
    ["Ceritakan pekerjaan impianmu. Mengapa kamu tertarik dengan pekerjaan itu?", "Saya ingin bekerja di perusahaan internasional sebagai manajer proyek. Saya suka tanggung jawab yang besar dan ingin mengembangkan keterampilan memimpin.", "perusahaan / tanggung jawab / keterampilan / pekerjaan / gaji"],
    ["Apa yang biasanya kamu lakukan kalau tenggat waktu sudah sangat dekat?", "Saya membuat daftar prioritas dan mendelegasikan sebagian tugas kepada rekan kerja. Kalau perlu, saya lembur supaya proyeknya selesai tepat waktu.", "tenggat waktu / prioritas / rekan kerja / lembur / tugas"],
    ["Menurutmu, atasan seperti apa yang disukai karyawannya?", "Atasan yang baik mau mendengarkan karyawannya dan memberi masukan dengan jelas. Ia juga menghargai kinerja timnya.", "atasan / karyawan / mendengarkan / kinerja / tim"],
  ]),
  ...f("media", [
    ["Dari mana biasanya kamu mendapat berita? Mengapa?", "Saya biasanya membaca berita di situs web surat kabar karena sumbernya lebih jelas. Saya jarang percaya pada berita di media sosial.", "berita / situs web / sumber / media sosial / surat kabar"],
    ["Bagaimana caramu memeriksa apakah sebuah berita itu hoaks?", "Saya memeriksa sumbernya dan membandingkannya dengan berita di media lain. Kalau judulnya terlalu mengejutkan, biasanya saya curiga.", "sumber / hoaks / judul / memeriksa / berita"],
    ["Apa pendapatmu tentang kecerdasan buatan dalam kehidupan sehari-hari?", "Kecerdasan buatan sangat membantu, misalnya untuk menerjemahkan. Namun, kita harus berhati-hati dengan privasi data kita.", "kecerdasan buatan / data / privasi / membantu / aplikasi"],
  ]),
  ...f("lingkungan", [
    ["Apa yang kamu lakukan di rumah untuk menjaga lingkungan?", "Saya memilah sampah dan mendaur ulang botol plastik. Saya juga menghemat listrik dengan mematikan lampu.", "sampah / mendaur ulang / plastik / menghemat / listrik"],
    ["Menurutmu, apa masalah lingkungan terbesar di kotamu?", "Masalah terbesar adalah polusi udara karena terlalu banyak kendaraan. Pemerintah perlu memperbaiki transportasi umum.", "polusi / kendaraan / pemerintah / udara / transportasi umum"],
    ["Apakah energi terbarukan bisa menggantikan bahan bakar fosil? Jelaskan.", "Saya kira bisa, tetapi butuh waktu. Panel surya makin murah, jadi makin banyak rumah bisa memakainya.", "energi terbarukan / bahan bakar fosil / panel surya / murah / waktu"],
  ]),
  ...f("diskusi", [
    ["Setuju atau tidak: siswa sebaiknya tidak diberi pekerjaan rumah. Berikan alasanmu.", "Saya kurang setuju. Pekerjaan rumah membantu siswa berlatih. Namun, jumlahnya sebaiknya tidak terlalu banyak.", "setuju / alasan / namun / membantu / siswa"],
    ["Apa kelebihan dan kekurangan tinggal di kota besar?", "Di satu sisi, kota besar punya banyak kesempatan kerja. Di sisi lain, biaya hidupnya mahal dan jalannya macet.", "kelebihan / kekurangan / di sisi lain / kesempatan / mahal"],
    ["Bagaimana caramu meyakinkan teman yang tidak setuju denganmu?", "Pertama, saya mendengarkan alasannya. Lalu saya memberikan fakta dan contoh supaya argumen saya lebih kuat.", "alasan / fakta / contoh / argumen / mendengarkan"],
  ]),
  ...f("ekonomi", [
    ["Bagaimana inflasi memengaruhi kehidupanmu sehari-hari?", "Karena inflasi, harga makanan dan transportasi naik. Akibatnya, saya harus lebih hemat dan menabung lebih banyak.", "inflasi / harga / naik / menabung / akibatnya"],
    ["Kalau punya modal, usaha apa yang ingin kamu buka? Mengapa?", "Saya ingin membuka kedai kopi kecil. Permintaannya tinggi, dan modal yang dibutuhkan tidak terlalu besar.", "modal / usaha / permintaan / keuntungan / pelanggan"],
    ["Lebih baik menabung atau berinvestasi? Jelaskan pendapatmu.", "Menurut saya keduanya penting. Tabungan untuk keadaan darurat, sedangkan investasi untuk jangka panjang.", "menabung / investasi / tabungan / jangka panjang / risiko"],
  ]),
  ...f("ilmu", [
    ["Ceritakan penelitian atau percobaan yang pernah kamu lakukan.", "Waktu kuliah, saya meneliti kebiasaan membaca mahasiswa. Saya membagikan kuesioner kepada seratus responden.", "penelitian / kuesioner / responden / hasil / data"],
    ["Mengapa kita perlu memeriksa sumber dan bukti sebelum percaya pada sebuah klaim?", "Karena banyak klaim tidak didukung bukti. Kita perlu melihat metode penelitiannya dan siapa yang mendanainya.", "bukti / sumber / klaim / metode / penelitian"],
    ["Bidang ilmu apa yang menurutmu paling penting untuk masa depan? Mengapa?", "Menurut saya ilmu kesehatan, karena penduduk makin tua. Penemuan baru bisa membantu banyak orang.", "ilmu / masa depan / penemuan / kesehatan / penting"],
  ]),
  ...f("hukum", [
    ["Mengapa warga negara perlu ikut pemilu?", "Karena pemilu menentukan siapa yang memimpin negara. Setiap suara ikut menentukan kebijakan pemerintah.", "pemilu / suara / pemerintah / warga negara / kebijakan"],
    ["Menurutmu, bagaimana cara mengurangi korupsi?", "Pemerintah harus lebih transparan, dan hakim harus bebas dari tekanan. Pelaku korupsi juga perlu dihukum berat.", "korupsi / pemerintah / transparan / hakim / hukum"],
    ["Seberapa penting kebebasan pers dalam demokrasi?", "Sangat penting. Wartawan membantu warga mengawasi pemerintah, dan tanpa itu kekuasaan mudah disalahgunakan.", "kebebasan / pers / demokrasi / wartawan / pemerintah"],
  ]),
  ...f("budaya", [
    ["Ceritakan sebuah tradisi dari daerahmu.", "Di daerah saya ada tradisi makan bersama setelah panen. Semua warga membawa makanan dan saling berbagi.", "tradisi / daerah / warga / upacara / bersama"],
    ["Film atau karya seni apa yang paling berkesan bagimu? Mengapa?", "Film tentang seorang guru di desa terpencil sangat berkesan bagi saya. Ceritanya sederhana, tetapi pesannya kuat.", "film / cerita / pesan / sutradara / berkesan"],
    ["Bagaimana anak muda bisa ikut melestarikan budaya tradisional?", "Anak muda bisa belajar tarian atau kerajinan tangan, lalu membagikannya di media sosial. Dengan begitu, tradisi tetap hidup.", "melestarikan / tradisi / anak muda / kerajinan / media sosial"],
  ]),
  ...f("medis", [
    ["Jelaskan kepada dokter gejala yang kamu rasakan saat terkena flu.", "Sejak dua hari lalu saya demam dan batuk. Kepala saya juga pusing, dan saya cepat lelah.", "gejala / demam / batuk / pusing / sejak"],
    ["Apa yang kamu lakukan untuk menjaga kesehatan mentalmu?", "Saya tidur cukup dan berolahraga secara teratur. Kalau sedang stres, saya bercerita kepada teman dekat.", "kesehatan mental / tidur / berolahraga / stres / teman"],
    ["Mengapa pencegahan lebih baik daripada pengobatan?", "Pencegahan lebih murah dan lebih aman. Misalnya, vaksin dan pemeriksaan rutin bisa mencegah penyakit serius.", "pencegahan / vaksin / pemeriksaan / penyakit / murah"],
  ]),
  ...f("teknologi", [
    ["Bagaimana kamu menjaga keamanan akun-akunmu di internet?", "Saya memakai kata sandi yang kuat dan berbeda untuk setiap akun. Saya juga mengaktifkan verifikasi dua langkah.", "kata sandi / akun / keamanan / verifikasi / kuat"],
    ["Ceritakan masalah teknologi yang pernah kamu alami dan cara mengatasinya.", "Laptop saya pernah tidak bisa terhubung ke internet. Saya memulai ulang laptopnya dan memperbarui pengaturan jaringannya.", "masalah / laptop / internet / memulai ulang / pengaturan"],
    ["Aplikasi apa yang paling sering kamu pakai, dan fitur apa yang paling berguna?", "Saya paling sering memakai aplikasi peta. Fiturnya yang paling berguna adalah petunjuk arah saat jalanan macet.", "aplikasi / fitur / berguna / sering / memakai"],
  ]),
  ...f("pariwisata", [
    ["Ceritakan tempat wisata favoritmu di Indonesia.", "Tempat favorit saya adalah Danau Toba. Pemandangannya indah, dan kulinernya sangat enak.", "tempat wisata / pemandangan / kuliner / indah / danau"],
    ["Kamu bekerja di hotel. Bagaimana kamu menanggapi tamu yang mengeluh?", "Saya meminta maaf dengan sopan dan mendengarkan keluhannya. Lalu saya segera mencari solusi, misalnya memindahkan tamu ke kamar lain.", "tamu / keluhan / maaf / solusi / kamar"],
    ["Apa yang biasanya kamu persiapkan sebelum bepergian ke luar negeri?", "Saya memeriksa paspor dan visa, lalu memesan akomodasi. Saya juga membuat rencana perjalanan.", "paspor / visa / akomodasi / rencana perjalanan / memesan"],
  ]),
  ...f("pemasaran", [
    ["Bagaimana kamu akan mempromosikan produk baru kepada anak muda?", "Saya akan bekerja sama dengan kreator konten di media sosial. Saya juga akan memberikan diskon untuk pembeli pertama.", "mempromosikan / produk / media sosial / diskon / anak muda"],
    ["Mengapa ulasan pelanggan penting bagi sebuah merek?", "Karena calon pembeli percaya pada pengalaman orang lain. Ulasan yang baik membangun citra merek.", "ulasan / pelanggan / merek / percaya / citra"],
    ["Ceritakan sebuah iklan yang menurutmu berhasil. Mengapa?", "Ada iklan minuman yang ceritanya lucu dan mudah diingat. Setelah iklan itu tayang, penjualan produknya naik.", "iklan / penjualan / produk / diingat / cerita"],
  ]),
  ...f("abstrak", [
    ["Menurutmu, apa arti kebahagiaan?", "Bagi saya, kebahagiaan adalah merasa cukup dan dekat dengan orang yang saya sayangi. Kebahagiaan tidak selalu datang dari harta.", "kebahagiaan / cukup / harta / orang / makna"],
    ["Apakah kejujuran selalu merupakan pilihan terbaik? Jelaskan.", "Hampir selalu. Kejujuran membangun kepercayaan, tetapi kita juga perlu menyampaikannya dengan empati.", "kejujuran / kepercayaan / empati / pilihan / selalu"],
    ["Pengorbanan apa yang pernah kamu lakukan untuk orang lain?", "Saya pernah menunda kuliah untuk merawat ibu saya yang sakit. Itu berat, tetapi saya tidak menyesal.", "pengorbanan / merawat / menyesal / keluarga / berat"],
  ]),
  ...f("formal", [
    ["Kamu membuka sebuah acara resmi. Sampaikan kata sambutan singkat.", "Yang terhormat para tamu undangan. Terima kasih atas kehadiran Bapak dan Ibu. Dengan ini, acara kami buka secara resmi.", "terhormat / terima kasih / kehadiran / dengan ini / acara"],
    ["Sampaikan secara formal bahwa rapat harus ditunda.", "Dengan hormat, kami memberitahukan bahwa rapat hari Kamis ditunda. Jadwal yang baru akan kami sampaikan secepatnya.", "dengan hormat / rapat / ditunda / jadwal / menyampaikan"],
    ["Tanggapi dengan sopan sebuah usulan yang tidak bisa kamu terima.", "Terima kasih atas usulan Anda. Setelah mempertimbangkannya, kami belum dapat menyetujuinya saat ini.", "usulan / mempertimbangkan / menyetujui / terima kasih / saat ini"],
  ]),
  ...f("wacana", [
    ["Pilih satu pidato atau iklan, lalu jelaskan teknik retorika yang dipakainya.", "Pidato itu memakai cerita pribadi untuk menyentuh perasaan pendengar. Pembicara juga mengulang kalimat penting supaya mudah diingat.", "retorika / pidato / perasaan / mengulang / pendengar"],
    ["Bagaimana cara mengenali bias dalam sebuah artikel?", "Perhatikan apakah artikel itu hanya menampilkan satu sudut pandang. Pilihan kata dan nadanya juga bisa menunjukkan bias.", "bias / artikel / sudut pandang / nada / kata"],
    ["Apa bedanya pendapat yang subjektif dengan pernyataan yang objektif? Beri contoh.", "Pernyataan objektif bisa dibuktikan dengan data, misalnya jumlah penduduk. Pendapat subjektif bergantung pada perasaan, misalnya bahwa sebuah film membosankan.", "subjektif / objektif / data / pendapat / contoh"],
  ]),
  // Contoh jawaban unit kiasan memakai peribahasa bahasa sasaran sendiri.
  ...f("kiasan", [
    ["Jelaskan arti sebuah peribahasa dan kapan orang memakainya.", "Peribahasa sedikit demi sedikit, lama-lama menjadi bukit berarti usaha kecil yang rutin akan membuahkan hasil. Kita memakainya untuk menyemangati orang.", "peribahasa / arti / usaha / hasil / menyemangati"],
    ["Mengapa orang suka memakai kiasan saat berbicara?", "Kiasan membuat pesan terdengar lebih halus dan menarik. Dengan perumpamaan, hal yang rumit jadi lebih mudah dipahami.", "kiasan / pesan / perumpamaan / menarik / dipahami"],
    ["Ceritakan sebuah dongeng atau fabel yang kamu ingat, beserta pesan moralnya.", "Saya ingat fabel tentang kancil dan buaya. Kancil yang cerdik berhasil menipu buaya. Pesan moralnya, kecerdasan bisa mengalahkan kekuatan.", "fabel / dongeng / pesan moral / cerdik / cerita"],
  ]),
];

export const freeIds = (unit: string, n: number) => ({ q: `bb-${unit}-${n}-t`, a: `bb-${unit}-${n}-c`, k: `bb-${unit}-${n}-k` });
