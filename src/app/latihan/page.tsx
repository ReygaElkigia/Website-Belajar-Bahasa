import type { Metadata } from "next";
import { Suspense } from "react";
import { CardArena } from "@/components/cards/CardArena";
import { PageHero } from "@/components/anime/Themed";
import { languages } from "@/data";

export const metadata: Metadata = {
  title: "Arena kartu hafalan",
  description:
    "Kartu hafalan ala game untuk 12 bahasa: dek huruf, kosakata per unit, frasa, dan kanji JLPT, dengan lima mode main, combo, bintang, dan rekor.",
};

export default function PracticePage() {
  return (
    <>
      <PageHero height={300} overlap={90}>
        <div className="stack">
          <h1>Arena kartu hafalan</h1>
          <p className="lead">
            Hafalkan huruf, kosakata, frasa, dan kanji dari 12 bahasa sambil main. Ada lima mode, dari yang santai sampai adu
            cepat 60 detik. Cari yang paling cocok, lalu coba kalahkan rekormu sendiri.
          </p>
        </div>
      </PageHero>
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <Suspense fallback={<div style={{ minHeight: 400 }} />}>
            <CardArena langs={languages.map(({ slug, name, tts, dir }) => ({ slug, name, tts, dir }))} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
