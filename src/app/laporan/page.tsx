import type { Metadata } from "next";
import { PageHero } from "@/components/anime/Themed";
import { ReportList } from "@/components/ReportList";

export const metadata: Metadata = {
  title: "Laporan kesalahan",
  description: "Daftar soal dan kata yang kamu laporkan keliru, siap disalin atau diunduh untuk tim Tutur.",
  robots: { index: false, follow: true },
};

export default function ReportsPage() {
  return (
    <>
      <PageHero height={300} overlap={90}>
        <div className="stack">
          <h1>Laporan kesalahan</h1>
          <p className="lead">Soal dan kata yang kamu tandai keliru. Laporan disimpan di perangkat ini.</p>
        </div>
      </PageHero>
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <ReportList />
        </div>
      </section>
    </>
  );
}
