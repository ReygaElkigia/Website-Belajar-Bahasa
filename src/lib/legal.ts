/**
 * Identitas penjual dan kontak, dipakai halaman Kontak, Syarat & Ketentuan,
 * dan Kebijakan Pengembalian Dana.
 *
 * Sebelum mendaftar Midtrans dan mengaktifkan pembayaran sungguhan, isi:
 * - seller: nama penjual sesuai identitas (perorangan atau badan usaha);
 * - email: alamat email dukungan resmi;
 * - address (opsional untuk perorangan): kota atau alamat usaha.
 */
export const LEGAL = {
  seller: "Pengelola Tutur",
  email: null as string | null,
  address: null as string | null,
  issues: "https://github.com/ReygaElkigia/Website-Belajar-Bahasa/issues",
  newIssue: "https://github.com/ReygaElkigia/Website-Belajar-Bahasa/issues/new",
  /** Batas pengajuan pengembalian dana penuh sejak pembayaran pertama. */
  refundDays: 7,
  /** Lama pemrosesan pengembalian dana setelah disetujui. */
  refundWorkdays: 14,
  updated: "11 Desember 2026",
};
