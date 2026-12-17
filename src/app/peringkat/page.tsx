import type { Metadata } from "next";
import { PageHero } from "@/components/anime/Themed";
import { Leaderboard } from "@/components/Leaderboard";

export const metadata: Metadata = {
  title: "Papan peringkat",
  description: "Bandingkan XP belajarmu minggu ini dengan pelajar Tutur lain.",
  robots: { index: false, follow: true },
};

export default function LeaderboardPage() {
  return (
    <>
      <PageHero height={300} overlap={90}>
        <div className="stack">
          <h1>Papan peringkat</h1>
          <p className="lead">Kumpulkan XP dari pelajaran, latihan, dan ujian untuk naik peringkat.</p>
        </div>
      </PageHero>
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <Leaderboard />
        </div>
      </section>
    </>
  );
}
