import type { Metadata } from "next";
import Link from "@/components/Link";
import { RedirectToLanguages } from "@/components/RedirectToLanguages";

/**
 * Halaman Bahasa sudah digabung ke Beranda (bagian #bahasa). Alamat lama ini
 * tetap ada agar tautan dan bookmark lama tidak rusak: pengunjung langsung
 * dialihkan, dan mesin pencari diarahkan ke Beranda.
 */
export const metadata: Metadata = {
  title: "Pilih bahasa",
  robots: { index: false, follow: true },
  alternates: { canonical: "/" },
};

export default function LanguagesRedirectPage() {
  return (
    <section className="section">
      <div className="wrap stack">
        <RedirectToLanguages />
        <h1>Pilih bahasa</h1>
        <p className="muted">Daftar bahasa sekarang ada di Beranda.</p>
        <p>
          <Link className="btn btn-primary" href="/#bahasa">
            Buka daftar bahasa
          </Link>
        </p>
      </div>
    </section>
  );
}
