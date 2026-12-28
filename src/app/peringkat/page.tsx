import type { Metadata } from "next";
import { PageHero } from "@/components/anime/Themed";
import { RacePage } from "@/components/balapan/RacePage";

export const metadata: Metadata = {
  title: "Balapan mingguan",
  description: "Kalahkan XP minggu lalumu dan pecahkan rekor belajarmu sendiri.",
  robots: { index: false, follow: true },
};

export default function LeaderboardPage() {
  return (
    <>
      <PageHero height={300} overlap={90}>
        <div className="stack">
          <h1>Balapan mingguan</h1>
          <p className="lead">Lawanmu dirimu sendiri: salip XP minggu lalu, lalu pecahkan rekormu.</p>
        </div>
      </PageHero>
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap dl-wrap" style={{ maxWidth: 980 }}>
          <RacePage />
        </div>
      </section>
    </>
  );
}
