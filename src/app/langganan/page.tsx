import type { Metadata } from "next";
import Link from "@/components/Link";
import { PageHero } from "@/components/anime/Themed";
import { Plans } from "@/components/account/Plans";

export const metadata: Metadata = {
  title: "Langganan Premium",
  description: "Tutur Premium membuka semua level B1 sampai C2, bacaan lanjutan, dan latihan ujian tingkat atas. Rp29.000 per bulan atau Rp249.000 per tahun.",
};

export default function SubscriptionPage() {
  return (
    <>
      <PageHero height={240} overlap={72}>
        <div className="stack">
          <nav className="crumbs" aria-label="Lokasi">
            <Link href="/">Beranda</Link>
            <span aria-hidden>/</span>
            <span>Langganan</span>
          </nav>
          <h1>Tutur Premium</h1>
          <p className="lead">A1 dan A2 tetap gratis untuk semua. Premium membuka semua level sampai C2, bacaan lanjutan, dan ujian tingkat atas.</p>
        </div>
      </PageHero>
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <Plans />
        </div>
      </section>
    </>
  );
}
