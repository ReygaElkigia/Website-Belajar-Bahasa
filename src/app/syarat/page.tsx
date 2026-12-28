import type { Metadata } from "next";
import Link from "@/components/Link";
import { ContactLine, LegalPage } from "@/components/LegalPage";
import { LEGAL } from "@/lib/legal";
import { PLANS, rupiah } from "@/lib/billing";

export const metadata: Metadata = {
  title: "Syarat dan Ketentuan",
  description: "Syarat dan ketentuan memakai Tutur, termasuk akun, langganan Tutur Premium, pembayaran, dan penggunaan materi.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Syarat dan Ketentuan"
      crumb="Syarat dan Ketentuan"
      lead="Aturan memakai Tutur dan berlangganan Tutur Premium. Dengan memakai Tutur, Anda menyetujui ketentuan di halaman ini."
    >
      <h2>1. Tentang Tutur</h2>
      <p>
        Tutur adalah situs belajar bahasa asing dari bahasa Indonesia yang dikelola oleh {LEGAL.seller} (&ldquo;kami&rdquo;).
        Tutur menyediakan materi gratis dan langganan berbayar bernama Tutur Premium.
      </p>

      <h2>2. Akun</h2>
      <ul>
        <li>Anda bisa memakai Tutur sebagai tamu, mendaftar dengan email dan kata sandi, atau masuk dengan akun Google.</li>
        <li>
          Progres tamu disimpan di perangkat yang dipakai. Menghapus data browser akan menghapus progres tersebut, kecuali
          Anda sudah membuat cadangan di halaman <Link href="/progres/">Progres</Link>.
        </li>
        <li>
          Anda bertanggung jawab menjaga kata sandi, akses ke akun Google, dan perangkat yang Anda pakai. Pada mode demo, akun email
          hanya tersimpan di browser tempat Anda mendaftar dan kata sandi yang lupa belum bisa dipulihkan.
        </li>
        <li>Satu langganan Premium untuk satu orang. Akun tidak boleh dipakai bersama atau dijual kembali.</li>
      </ul>

      <h2>3. Materi gratis dan Tutur Premium</h2>
      <ul>
        <li>
          Gratis: unit dan bacaan tingkat A1 dan A2, kamus, latihan kartu hafalan, dan latihan ujian sampai
          setingkat A2 (misalnya JLPT N4, HSK 2, Goethe A2, DELF A2).
        </li>
        <li>Premium: semua unit dan bacaan B1 sampai C2, serta latihan ujian tingkat lanjut.</li>
        <li>
          Harga saat ini: {rupiah(PLANS.bulanan.price)} per bulan atau {rupiah(PLANS.tahunan.price)} per tahun. Harga yang berlaku adalah harga yang tampil saat Anda membayar.
        </li>
        <li>
          Kami boleh menambah, mengubah, atau memindahkan materi. Bila perubahan mengurangi isi Premium secara berarti,
          pelanggan aktif diberi tahu lebih dulu dan boleh meminta pengembalian dana untuk sisa masa aktif.
        </li>
      </ul>

      <h2>4. Pembayaran</h2>
      <ul>
        <li>
          Pembayaran diproses oleh Midtrans, penyedia layanan pembayaran di Indonesia. Tutur tidak menyimpan nomor
          kartu atau data rekening Anda.
        </li>
        <li>Premium aktif setelah pembayaran dikonfirmasi oleh penyedia pembayaran.</li>
        <li>
          Masa aktif dihitung sejak pembayaran dikonfirmasi: satu bulan untuk paket bulanan, dua belas bulan untuk paket
          tahunan. Bila Anda memperpanjang sebelum masa aktif habis, masa baru ditambahkan di belakang masa lama.
        </li>
        <li>
          Langganan tidak diperpanjang otomatis kecuali Anda sendiri memilih penagihan berulang di halaman pembayaran.
          Perubahan harga diberitahukan paling lambat 14 hari sebelum penagihan berulang berikutnya.
        </li>
      </ul>

      <h2>5. Berhenti berlangganan dan pengembalian dana</h2>
      <p>
        Anda bisa berhenti kapan saja di halaman <Link href="/langganan/">Langganan</Link>; Premium tetap aktif sampai
        akhir masa yang sudah dibayar. Pengembalian dana diatur di{" "}
        <Link href="/pengembalian-dana/">Kebijakan Pengembalian Dana</Link>, termasuk pengembalian penuh dalam{" "}
        {LEGAL.refundDays} hari sejak pembayaran pertama.
      </p>

      <h2>6. Penggunaan yang tidak diperbolehkan</h2>
      <ul>
        <li>menyalin, mengunduh massal, atau menjual kembali materi Premium;</li>
        <li>membagikan akses Premium kepada orang lain;</li>
        <li>mengakali penguncian materi, pembayaran, atau sistem Tutur;</li>
        <li>mengganggu atau membebani layanan secara sengaja.</li>
      </ul>
      <p>Pelanggaran bisa membuat akses Premium dihentikan tanpa pengembalian dana.</p>

      <h2>7. Hak cipta</h2>
      <p>
        Materi yang ditulis tim Tutur adalah milik kami. Rekaman suara, kalimat contoh, video, dan model Ikana berasal
        dari pihak lain dan berlaku sesuai lisensi masing-masing, yang dicantumkan di halaman{" "}
        <Link href="/kredit/">Kredit dan lisensi</Link>.
      </p>

      <h2>8. Latihan ujian</h2>
      <p>
        Soal latihan ujian ditulis tim Tutur mengikuti format resmi. Tutur tidak berafiliasi dengan penyelenggara ujian
        mana pun, dan latihan di Tutur tidak menjamin kelulusan atau nilai tertentu.
      </p>

      <h2>9. Ketersediaan dan batas tanggung jawab</h2>
      <p>
        Kami berusaha menjaga Tutur tetap bisa dipakai, tetapi layanan bisa terganggu sesekali, misalnya saat perawatan
        atau gangguan penyedia lain. Bila Premium tidak bisa dipakai karena kesalahan kami lebih dari 3 hari berturut-turut,
        masa aktif Anda diperpanjang sepanjang gangguan tersebut. Sejauh diizinkan hukum, tanggung jawab kami terbatas
        pada jumlah yang Anda bayar untuk masa langganan yang sedang berjalan.
      </p>

      <h2>10. Privasi</h2>
      <p>
        Cara kami memakai data dijelaskan di halaman <Link href="/privasi/">Privasi</Link>.
      </p>

      <h2>11. Perubahan ketentuan</h2>
      <p>
        Ketentuan ini bisa berubah. Perubahan penting diumumkan di situs paling lambat 14 hari sebelum berlaku. Riwayat
        perubahannya bisa dilihat di{" "}
        <a href="https://github.com/ReygaElkigia/Website-Belajar-Bahasa/commits/main/src/app/syarat/page.tsx" target="_blank" rel="noreferrer">
          repositori Tutur di GitHub
        </a>
        .
      </p>

      <h2>12. Hukum yang berlaku</h2>
      <p>
        Ketentuan ini tunduk pada hukum Republik Indonesia. Perselisihan diselesaikan lebih dulu secara musyawarah, lalu
        sesuai ketentuan perlindungan konsumen yang berlaku.
      </p>

      <h2>13. Kontak</h2>
      <p>
        Pertanyaan tentang ketentuan ini bisa disampaikan lewat <ContactLine />.
      </p>
    </LegalPage>
  );
}
