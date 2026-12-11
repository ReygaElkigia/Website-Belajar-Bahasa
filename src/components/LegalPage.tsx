import type { ReactNode } from "react";
import Link from "@/components/Link";
import { PageHero } from "@/components/anime/Themed";
import { LEGAL } from "@/lib/legal";
import { DEMO } from "@/lib/account";

/** Kerangka halaman hukum (Syarat, Pengembalian Dana, Kontak): judul, catatan mode demo, isi. */
export function LegalPage({ title, crumb, lead, children }: { title: string; crumb: string; lead: string; children: ReactNode }) {
  return (
    <>
      <PageHero height={240} overlap={72}>
        <div className="stack">
          <nav className="crumbs" aria-label="Lokasi">
            <Link href="/">Beranda</Link>
            <span aria-hidden>/</span>
            <span>{crumb}</span>
          </nav>
          <h1>{title}</h1>
          <p className="lead">{lead}</p>
        </div>
      </PageHero>
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap prose-block">
          {DEMO && (
            <p className="plans-demo" role="note">
              <strong>Catatan:</strong> pembayaran Tutur Premium saat ini masih mode demo. Belum ada transaksi sungguhan, jadi
              ketentuan tentang pembayaran dan pengembalian dana baru berlaku setelah pembayaran sungguhan diaktifkan.
            </p>
          )}
          {children}
          <p className="muted small">Terakhir diperbarui {LEGAL.updated}.</p>
        </div>
      </section>
    </>
  );
}

/** Cara menghubungi Tutur, dipakai di beberapa halaman. */
export function ContactLine() {
  return LEGAL.email ? (
    <>
      email <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a> atau <Link href="/kontak/">halaman Kontak</Link>
    </>
  ) : (
    <>
      <Link href="/kontak/">halaman Kontak</Link>
    </>
  );
}
