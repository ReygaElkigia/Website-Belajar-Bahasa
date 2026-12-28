import type { Metadata } from "next";
import Link from "@/components/Link";
import { kanjiIndex } from "@/data/kanji";
import { groupsFor } from "@/data/kanji/groups";
import { KANJI_LEVELS, LEVEL_INFO } from "@/data/kanji/meta";
import { PageHero, Themed } from "@/components/anime/Themed";
import { KanjiCredit } from "@/components/kanji/KanjiCredit";
import { KanjiLevels, type KanjiLevelRow } from "@/components/kanji/KanjiLevels";

export const dynamicParams = false;
export const generateStaticParams = () => [{ slug: "jepang" }];

export const metadata: Metadata = {
  title: "Kanji JLPT N5 sampai N1",
  description: "2.211 kanji JLPT dari N5 sampai N1: arti dalam bahasa Indonesia, on'yomi, kun'yomi, urutan goresan, contoh kata, latihan menulis, dan kuis.",
};

export default function KanjiHome() {
  const total = KANJI_LEVELS.reduce((n, l) => n + kanjiIndex[l].length, 0);
  let sum = 0;
  const levels = KANJI_LEVELS.map((l): KanjiLevelRow => {
    const rows = kanjiIndex[l];
    const groups = groupsFor(l, rows);
    sum += rows.length;
    return {
      id: l,
      ...LEVEL_INFO[l],
      kanji: rows.map((r) => r[0]).join(""),
      order: groups.flatMap((g) => g.at.map((i) => rows[i][0])).join(""),
      groups: groups.length,
      total: sum,
    };
  });
  return (
    <Themed slug="jepang">
      <PageHero slug="jepang" height={340} overlap={96}>
        <div className="stack">
          <nav className="crumbs" aria-label="Lokasi">
            <Link href="/">Beranda</Link>
            <span aria-hidden>/</span>
            <Link href="/bahasa/jepang/">Jepang</Link>
            <span aria-hidden>/</span>
            <span>Kanji</span>
          </nav>
          <h1>Kanji JLPT N5 sampai N1</h1>
          <p className="lead">
            {total.toLocaleString("id-ID")} kanji, lengkap dengan arti, cara baca, urutan goresan, dan contoh kata. Mulai dari N5, lalu naik
            level.
          </p>
        </div>
      </PageHero>

      <section className="section">
        <div className="wrap">
          <KanjiLevels levels={levels} />

          <div className="panel mt-7 kj-note">
            <h2 style={{ fontSize: 20 }}>Tentang daftar ini</h2>
            <p className="small">
              Sejak format baru JLPT berlaku pada 2010, Japan Foundation dan JEES tidak lagi menerbitkan daftar kanji resmi per tingkat. Jadi
              semua daftar kanji N5 sampai N1 yang beredar itu hasil rekonstruksi. Tutur pakai daftar Jonathan Waller (tanos.co.uk), yang paling
              banyak dipakai buku dan aplikasi belajar. Ujian sungguhan bisa saja memuat kanji di luar daftar ini. Anggap saja daftar ini peta
              belajar, bukan bocoran soal.
            </p>
          </div>
          <KanjiCredit />
        </div>
      </section>
    </Themed>
  );
}
