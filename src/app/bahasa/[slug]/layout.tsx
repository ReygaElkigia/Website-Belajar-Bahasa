import type { Metadata } from "next";
import { getLanguage } from "@/data";
import { siteUrl } from "@/lib/site";
import { themeFor } from "@/data/themes";
import { LangSubnav } from "@/components/LangSubnav";

/** Gambar pratinjau tautan khusus bahasa ini, dipakai semua halaman di bawahnya. */
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) return {};
  return {
    openGraph: {
      type: "website",
      siteName: "Tutur",
      locale: "id_ID",
      images: [{ url: siteUrl(`og/${l.slug}.jpg`), width: 1200, height: 630, alt: `Belajar bahasa ${l.name} di Tutur` }],
    },
    twitter: { card: "summary_large_image" },
  };
}

/** Semua halaman dalam satu bahasa berbagi bilah navigasi bahasa di bagian atas. */
export default async function LanguageLayout({ children, params }: { children: React.ReactNode; params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) return children;
  const t = themeFor(l.slug);
  return (
    <>
      <LangSubnav lang={{ slug: l.slug, name: l.name, native: l.native, glyph: l.glyph, tts: l.tts }} accent={t.accent} pop={t.pop} />
      {children}
    </>
  );
}
