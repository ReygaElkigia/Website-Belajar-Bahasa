import type { Metadata } from "next";
import Link from "@/components/Link";
import { ContactLine, LegalPage } from "@/components/LegalPage";
import { LEGAL } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Kebijakan Pengembalian Dana",
  description: `Kapan dan bagaimana pembayaran Tutur Premium bisa dikembalikan: pengembalian penuh dalam ${LEGAL.refundDays} hari, tagihan ganda, dan gangguan layanan.`,
};

export default function RefundPage() {
  return (
    <LegalPage
      title="Kebijakan Pengembalian Dana"
      crumb="Pengembalian Dana"
      lead={`Tidak cocok dengan Premium? Minta pengembalian penuh dalam ${LEGAL.refundDays} hari sejak pembayaran pertama.`}
    >
      <h2>Kapan dana dikembalikan</h2>
      <ul>
        <li>
          <strong>Dalam {LEGAL.refundDays} hari sejak pembayaran pertama.</strong> Untuk paket bulanan maupun tahunan,
          dana dikembalikan penuh tanpa perlu alasan. Berlaku satu kali per akun.
        </li>
        <li>
          <strong>Tagihan ganda atau keliru.</strong> Bila Anda tertagih lebih dari sekali untuk pesanan yang sama, atau
          tertagih padahal pembayaran gagal, kelebihannya dikembalikan penuh kapan pun dilaporkan.
        </li>
        <li>
          <strong>Premium tidak aktif setelah membayar.</strong> Bila Premium belum aktif 1 &times; 24 jam setelah
          pembayaran berhasil dan kami tidak bisa memperbaikinya, Anda boleh memilih pengembalian penuh.
        </li>
        <li>
          <strong>Isi Premium berkurang banyak.</strong> Bila kami mengurangi isi Premium secara berarti, pelanggan aktif
          boleh meminta pengembalian untuk sisa bulan penuh yang belum terpakai.
        </li>
      </ul>

      <h2>Kapan dana tidak dikembalikan</h2>
      <ul>
        <li>
          Lewat {LEGAL.refundDays} hari sejak pembayaran, untuk alasan selain di atas. Anda tetap bisa berhenti
          berlangganan, dan Premium tetap aktif sampai akhir masa yang sudah dibayar.
        </li>
        <li>Perpanjangan berikutnya setelah pembayaran pertama, kecuali tagihan ganda atau keliru.</li>
        <li>
          Akses yang dihentikan karena pelanggaran <Link href="/syarat/">Syarat dan Ketentuan</Link>, misalnya berbagi
          akun.
        </li>
      </ul>

      <h2>Cara meminta pengembalian dana</h2>
      <ol>
        <li>
          Hubungi kami lewat <ContactLine />.
        </li>
        <li>
          Sertakan nomor pesanan (diawali <code>TTR-</code>, terlihat di halaman <Link href="/langganan/">Langganan</Link>
          ), tanggal pembayaran, dan cara bayar yang dipakai.
        </li>
        <li>
          Untuk pembayaran lewat virtual account atau transfer, sertakan juga nama bank, nomor rekening, dan nama pemilik
          rekening tujuan pengembalian. Jangan pernah mengirim PIN, kata sandi, atau kode OTP.
        </li>
      </ol>

      <h2>Waktu dan cara pengembalian</h2>
      <ul>
        <li>Permintaan dijawab paling lambat 3 hari kerja.</li>
        <li>
          Setelah disetujui, dana dikembalikan paling lambat {LEGAL.refundWorkdays} hari kerja. Kartu kredit dan debit
          kembali ke kartu yang sama; dompet digital (GoPay, ShopeePay) kembali ke saldo dompet bila didukung penyedianya;
          QRIS dan virtual account dikembalikan lewat transfer ke rekening yang Anda berikan.
        </li>
        <li>Jumlah yang dikembalikan sama dengan yang Anda bayar, tanpa potongan biaya dari kami.</li>
        <li>Premium berakhir saat pengembalian dana diproses.</li>
      </ul>
    </LegalPage>
  );
}
