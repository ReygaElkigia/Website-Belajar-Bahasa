import type { Metadata } from "next";
import Link from "@/components/Link";
import { PageHero } from "@/components/anime/Themed";

export const metadata: Metadata = {
  title: "Privasi",
  description: "Data apa yang disimpan Tutur, di mana, dan layanan luar apa saja yang dihubungi saat Anda belajar.",
};

/* Isi halaman ini harus mengikuti perilaku kode yang sebenarnya. Jika ada fitur
   baru yang menghubungi layanan luar atau menyimpan data, perbarui juga di sini. */
export default function PrivacyPage() {
  return (
    <>
      <PageHero height={240} overlap={72}>
        <div className="stack">
          <nav className="crumbs" aria-label="Lokasi">
            <Link href="/">Beranda</Link>
            <span aria-hidden>/</span>
            <span>Privasi</span>
          </nav>
          <h1>Privasi</h1>
          <p className="lead">
            Tutur tidak memasang iklan dan tidak memakai alat pelacak atau analitik. Akun dan progres Anda saat ini
            disimpan di perangkat Anda sendiri.
          </p>
        </div>
      </PageHero>

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap prose-block">
          <h2>Yang disimpan di perangkat Anda</h2>
          <p>
            Tutur memakai penyimpanan lokal browser (localStorage) dan cache aplikasi. Data ini tidak pernah dikirim ke
            server Tutur, karena Tutur memang tidak punya server sendiri. Isinya:
          </p>
          <ul>
            <li>progres belajar: unit yang selesai, hasil kuis dan ujian latihan, kartu hafalan, skor dan bintang Arena kartu, dan kanji yang dipelajari</li>
            <li>bahasa yang sedang dipelajari, pilihan tema terang atau gelap, dan pengaturan suara</li>
            <li>pengaturan dan ingatan Ikana, misalnya pesan yang sudah dibaca</li>
            <li>
              akun dan langganan versi demo: cara masuk (tamu, Google, atau email), nama panggilan yang Anda isi, dan status
              langganan Premium
            </li>
            <li>
              untuk akun email: alamat email dan <em>hash</em> kata sandi (PBKDF2-SHA-256 dengan garam acak). Kata sandi Anda
              sendiri tidak pernah disimpan dan tidak ikut fitur cadangan
            </li>
            <li>jadwal pengingat belajar, jika Anda menyalakannya</li>
            <li>halaman, gambar, dan rekaman yang diunduh untuk dipakai offline</li>
          </ul>
          <p>
            Masuk dengan Google, daftar dan masuk dengan email, dan pembayaran Premium masih berupa <strong>mode demo</strong>:
            Tutur belum menghubungi Google, server akun, atau penyedia pembayaran, tidak ada data yang dikirim ke mana pun, dan
            tidak ada uang yang ditarik. Akun email hanya berlaku di browser tempat Anda mendaftar. Bila nanti
            tersambung sungguhan, halaman ini akan diperbarui lebih dulu.
          </p>
          <p>
            Tutur tidak memasang cookie. Menghapus data situs di pengaturan browser akan menghapus semuanya, termasuk
            progres. Untuk memindahkan progres ke perangkat lain, pakai fitur cadangan di halaman{" "}
            <Link href="/progres/">Progres</Link>: berkasnya diunduh ke perangkat Anda, bukan diunggah ke mana pun.
          </p>

          <h2>Layanan luar yang dihubungi</h2>
          <p>Beberapa fitur mengambil data dari layanan lain. Saat itu terjadi, layanan tersebut bisa melihat alamat IP Anda.</p>
          <ul>
            <li>
              <strong>Kamus online.</strong> Kata yang tidak ada di kamus Tutur bisa diterjemahkan lewat{" "}
              <a href="https://mymemory.translated.net/doc/en/tos.php" target="_blank" rel="noreferrer">
                MyMemory
              </a>
              . Teks yang Anda cari dikirim ke layanan itu hanya saat Anda memintanya. Tautan &ldquo;Buka di Google
              Terjemahan&rdquo; membuka situs Google di tab baru.
            </li>
            <li>
              <strong>Rekaman penutur asli.</strong> Rekaman diputar dari Wikimedia Commons, dan Tutur kadang memeriksa ke
              Wikimedia apakah sebuah kata sudah punya rekaman.{" "}
              <a href="https://foundation.wikimedia.org/wiki/Policy:Privacy_policy" target="_blank" rel="noreferrer">
                Kebijakan privasi Wikimedia
              </a>
            </li>
            <li>
              <strong>Video.</strong> Gambar sampul video dimuat dari YouTube. Videonya baru dimuat setelah Anda menekan
              putar, lewat mode privasi YouTube (youtube-nocookie.com).{" "}
              <a href="https://policies.google.com/privacy?hl=id" target="_blank" rel="noreferrer">
                Kebijakan privasi Google
              </a>
            </li>
            <li>
              <strong>Latihan berbicara.</strong> Latihan yang mendengarkan ucapan Anda memakai fitur pengenalan suara
              bawaan browser. Mikrofon baru aktif setelah Anda menekan tombol dan memberi izin. Di beberapa browser,
              misalnya Chrome, suara Anda diproses oleh server pembuat browser tersebut, bukan oleh Tutur. Rekaman
              presentasi di latihan kerja dan sulih suara di Tonton hanya ada di halaman itu dan hilang begitu halamannya
              ditutup.
            </li>
            <li>
              <strong>Suara bawaan perangkat.</strong> Kata tanpa rekaman dibacakan oleh mesin suara perangkat Anda.
            </li>
            <li>
              <strong>Hosting.</strong> Situs ini disajikan oleh GitHub Pages, yang mencatat alamat IP pengunjung untuk
              keamanan.{" "}
              <a
                href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
                target="_blank"
                rel="noreferrer"
              >
                Pernyataan privasi GitHub
              </a>
            </li>
          </ul>

          <h2>Notifikasi</h2>
          <p>
            Pengingat belajar hanya muncul jika Anda menyalakannya dan memberi izin notifikasi. Pengingat dijadwalkan di
            perangkat Anda dan bisa dimatikan kapan saja.
          </p>

          <h2>Anak-anak</h2>
          <p>
            Tutur bisa dipakai tanpa memberikan data pribadi apa pun, jadi aman untuk pelajar segala usia. Kami tetap
            menyarankan pendampingan orang tua untuk anak di bawah 13 tahun saat menonton video YouTube.
          </p>

          <h2>Perubahan</h2>
          <p>
            Jika cara Tutur memakai data berubah, halaman ini diperbarui lebih dulu. Riwayat perubahannya bisa dilihat di{" "}
            <a href="https://github.com/ReygaElkigia/Website-Belajar-Bahasa/commits/main/src/app/privasi/page.tsx" target="_blank" rel="noreferrer">
              repositori Tutur di GitHub
            </a>
            .
          </p>
          <p className="muted small">Terakhir diperbarui 12 Desember 2026.</p>
        </div>
      </section>
    </>
  );
}
