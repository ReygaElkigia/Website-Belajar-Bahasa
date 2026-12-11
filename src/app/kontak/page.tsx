import type { Metadata } from "next";
import Link from "@/components/Link";
import { LegalPage } from "@/components/LegalPage";
import { LEGAL } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Kontak",
  description: "Cara menghubungi pengelola Tutur untuk pertanyaan, laporan kesalahan materi, langganan, dan pengembalian dana.",
};

export default function ContactPage() {
  return (
    <LegalPage
      title="Kontak"
      crumb="Kontak"
      lead="Ada pertanyaan, menemukan kesalahan materi, atau butuh bantuan soal langganan? Hubungi kami di sini."
    >
      <h2>Pengelola</h2>
      <p>
        Tutur dikelola oleh {LEGAL.seller}
        {LEGAL.address ? `, ${LEGAL.address}` : ""}.
      </p>

      <h2>Cara menghubungi</h2>
      <ul>
        {LEGAL.email && (
          <li>
            <strong>Email:</strong> <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a>. Cocok untuk urusan langganan,
            pembayaran, dan hal pribadi.
          </li>
        )}
        <li>
          <strong>GitHub Issues:</strong>{" "}
          <a href={LEGAL.newIssue} target="_blank" rel="noreferrer">
            buat laporan baru
          </a>{" "}
          atau{" "}
          <a href={LEGAL.issues} target="_blank" rel="noreferrer">
            lihat laporan yang sudah ada
          </a>
          . Cocok untuk kesalahan materi, saran fitur, dan masalah teknis. Perlu akun GitHub, dan isi laporan bisa dilihat
          publik, jadi jangan tulis data pribadi atau data pembayaran di sana.
        </li>
      </ul>
      <p>Kami usahakan menjawab dalam 3 hari kerja.</p>

      <h2>Supaya cepat terbantu</h2>
      <ul>
        <li>
          <strong>Kesalahan materi:</strong> sertakan alamat halaman, bahasa, dan kata atau kalimat yang keliru.
        </li>
        <li>
          <strong>Langganan dan pembayaran:</strong> sertakan nomor pesanan (diawali <code>TTR-</code>, terlihat di halaman{" "}
          <Link href="/langganan/">Langganan</Link>), tanggal, dan cara bayar. Jangan pernah mengirim PIN, kata sandi, atau
          kode OTP.
        </li>
        <li>
          <strong>Pengembalian dana:</strong> baca dulu <Link href="/pengembalian-dana/">Kebijakan Pengembalian Dana</Link>.
        </li>
      </ul>

      <h2>Halaman terkait</h2>
      <ul>
        <li>
          <Link href="/syarat/">Syarat dan Ketentuan</Link>
        </li>
        <li>
          <Link href="/privasi/">Privasi</Link>
        </li>
        <li>
          <Link href="/kredit/">Kredit dan lisensi</Link>
        </li>
      </ul>
    </LegalPage>
  );
}
