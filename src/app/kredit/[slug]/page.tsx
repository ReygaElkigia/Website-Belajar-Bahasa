import type { Metadata } from "next";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { conceptById, getLanguage, languages } from "@/data";
import { creditsFor } from "@/data/audioCredits";
import { PageHero } from "@/components/anime/Themed";
import { Flag } from "@/components/Flag";

/**
 * Daftar perekam per bahasa. Dulu semua 1.800-an rekaman ada di satu halaman
 * /kredit/ (1,8 MB HTML); kini tiap bahasa punya halamannya sendiri.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return languages.filter((l) => Object.keys(creditsFor(l.slug)).length > 0).map((l) => ({ slug: l.slug }));
}

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) return {};
  return {
    title: `Kredit rekaman bahasa ${l.name}`,
    description: `Perekam dan lisensi rekaman penutur asli bahasa ${l.name} yang dipakai Tutur.`,
  };
}

export default async function LanguageCreditsPage({ params }: { params: Params }) {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) notFound();
  const rows = Object.entries(creditsFor(l.slug));
  if (!rows.length) notFound();
  const tatoeba = rows.filter(([, c]) => c.page.startsWith("https://tatoeba.org/")).length;

  return (
    <>
      <PageHero slug={l.slug} height={240} overlap={72}>
        <div className="stack">
          <nav className="crumbs" aria-label="Lokasi">
            <Link href="/">Beranda</Link>
            <span aria-hidden>/</span>
            <Link href="/kredit/">Kredit dan lisensi</Link>
            <span aria-hidden>/</span>
            <span>{l.name}</span>
          </nav>
          <h1 className="flag-label">
            <Flag slug={l.slug} size={28} /> Rekaman bahasa {l.name}
          </h1>
          <p className="lead">
            {tatoeba
              ? `${rows.length} rekaman: ${rows.length - tatoeba} dari Wikimedia Commons (proyek Lingua Libre dan berkas pelafalan Wiktionary) dan ${tatoeba} dari kalimat beraudio Tatoeba.`
              : `${rows.length} rekaman dari Wikimedia Commons: proyek Lingua Libre dan berkas pelafalan Wiktionary.`}{" "}
            Setiap rekaman tetap milik perekamnya dan dipakai sesuai lisensi yang tertulis di bawah.
          </p>
        </div>
      </PageHero>

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <div style={{ overflowX: "auto" }}>
            <table className="progress-table">
              <thead>
                <tr>
                  <th scope="col">Kata</th>
                  <th scope="col">Arti</th>
                  <th scope="col">Perekam</th>
                  <th scope="col">Lisensi</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([id, c]) => (
                  <tr key={id}>
                    <td lang={l.tts} dir={l.dir}>
                      <a href={c.page} target="_blank" rel="noreferrer">
                        {c.word}
                      </a>
                    </td>
                    <td>{conceptById[id]?.word}</td>
                    <td>{c.artist}</td>
                    <td>
                      {c.licenseUrl ? (
                        <a href={c.licenseUrl} target="_blank" rel="noreferrer">
                          {c.license}
                        </a>
                      ) : (
                        c.license
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6">
            <Link href="/kredit/">Kembali ke kredit dan lisensi</Link>
          </p>
        </div>
      </section>
    </>
  );
}
