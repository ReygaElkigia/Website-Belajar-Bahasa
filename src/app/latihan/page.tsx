import type { Metadata } from "next";
import { Suspense } from "react";
import { Flashcards } from "@/components/Flashcards";
import { PageHero } from "@/components/anime/Themed";
import { languages } from "@/data";

export const metadata: Metadata = {
  title: "Kartu hafalan",
  description: "Kartu hafalan berjadwal untuk 12 bahasa. Kata yang sudah hafal diulang dengan jeda makin panjang.",
};

export default function PracticePage() {
  return (
    <>
      <PageHero height={300} overlap={90}>
        <div className="stack">
          <h1>Kartu hafalan</h1>
          <p className="lead">
            Dua belas kartu per sesi. Kata yang belum hafal muncul lagi di sesi berikutnya, kata yang sudah hafal muncul lagi
            setelah jeda yang makin panjang.
          </p>
        </div>
      </PageHero>
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <Suspense fallback={<div style={{ minHeight: 400 }} />}>
            <Flashcards langs={languages.map(({ slug, name, tts, dir }) => ({ slug, name, tts, dir }))} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
