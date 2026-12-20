import type { Metadata } from "next";
import { VideoLibrary } from "@/components/VideoLibrary";
import { PageHero } from "@/components/anime/Themed";
import { languages } from "@/data";

export const metadata: Metadata = {
  title: "Video belajar bahasa",
  description: "Video pilihan untuk belajar huruf, frasa, dan percakapan dalam 12 bahasa.",
};

export default function VideoPage() {
  return (
    <>
      <PageHero height={300} overlap={90}>
        <div className="stack">
          <h1>Video</h1>
          <p className="lead">
            Video pilihan dari YouTube untuk mengenal huruf, menghafal frasa, dan melatih telinga lewat percakapan.
          </p>
        </div>
      </PageHero>
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <VideoLibrary languages={languages.map(({ slug, name, videos }) => ({ slug, name, videos }))} />
        </div>
      </section>
    </>
  );
}
