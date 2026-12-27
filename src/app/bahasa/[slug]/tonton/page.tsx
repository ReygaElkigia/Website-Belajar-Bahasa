import type { Metadata } from "next";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { getLanguage, languages } from "@/data";
import { mediaFor } from "@/data/media";
import { sceneLook } from "@/data/watchCast";
import { WatchLibrary } from "@/components/tonton/WatchLibrary";
import { PageHero, Themed } from "@/components/anime/Themed";

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.filter((l) => mediaFor(l.slug)).map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = getLanguage(slug);
  const m = mediaFor(slug);
  if (!l || !m) return {};
  return {
    title: `${m.label}: bahasa ${l.name}`,
    description: `Belajar bahasa ${l.name} dari ${m.media}: adegan pendek yang bisa kamu sulih suara, ungkapan khas, dan klip resmi dengan alat belajar.`,
  };
}

export default async function WatchPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = getLanguage(slug);
  const m = mediaFor(slug);
  if (!l || !m) notFound();

  return (
    <Themed slug={l.slug}>
      <WatchLibrary
        lang={{ slug: l.slug, name: l.name, tts: l.tts, dir: l.dir }}
        langCode={l.code.split("-")[0]}
        label={m.label}
        scenes={m.scenes.map((s) => ({ ...s, look: sceneLook(l.slug, s.id) }))}
        expressions={m.expressions}
        clips={m.clips}
        hero={
          <PageHero slug={l.slug} height={340} overlap={96}>
            <div className="stack">
              <nav className="crumbs" aria-label="Lokasi">
                <Link href="/">Beranda</Link>
                <span aria-hidden>/</span>
                <Link href={`/bahasa/${l.slug}/`}>{l.name}</Link>
                <span aria-hidden>/</span>
                <span>Tonton</span>
              </nav>
              <h1>{m.label}</h1>
              <p className="lead">{m.intro}</p>
            </div>
          </PageHero>
        }
      />
    </Themed>
  );
}
