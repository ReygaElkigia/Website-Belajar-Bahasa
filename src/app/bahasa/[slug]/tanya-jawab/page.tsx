import type { Metadata } from "next";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { getLanguage, languages } from "@/data";
import { chatTopics } from "@/data/speaking/chat";
import { VoiceNotice } from "@/components/VoiceNotice";
import { PageHero, Themed } from "@/components/anime/Themed";
import { IkanaChat } from "@/components/chat/IkanaChat";

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) return {};
  return {
    title: `Tanya jawab bahasa ${l.name} dengan Ikana`,
    description: `Latihan ngobrol bahasa ${l.name}: Ikana bertanya, kamu menjawab bebas lewat mikrofon atau mengetik, lalu mendapat tanggapan dan contoh jawaban. Tema A1 sampai C2.`,
  };
}

export default async function ChatPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) notFound();
  const topics = chatTopics(l);

  return (
    <Themed slug={l.slug}>
      <PageHero slug={l.slug} height={300} overlap={96}>
        <div className="stack">
          <nav className="crumbs" aria-label="Lokasi">
            <Link href="/">Beranda</Link>
            <span aria-hidden>/</span>
            <Link href={`/bahasa/${l.slug}/`}>{l.name}</Link>
            <span aria-hidden>/</span>
            <span>Tanya jawab</span>
          </nav>
          <h1>Tanya jawab dengan Ikana</h1>
          <p className="lead">
            Ngobrol bahasa {l.name} dalam {topics.length} tema, dari salam sampai diskusi. Ikana bertanya, kamu menjawab dengan kalimatmu sendiri.
          </p>
          <VoiceNotice tts={l.tts} name={l.name} />
        </div>
      </PageHero>

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <IkanaChat slug={l.slug} tts={l.tts} dir={l.dir} langName={l.name} topics={topics} />
          <p className="tiny muted mt-6">
            Penilaian dilakukan di perangkatmu tanpa AI: Ikana memeriksa bahasa yang dipakai, panjang jawaban, dan kemiripannya
            dengan contoh. Artinya belum diperiksa satu per satu, jadi selalu bandingkan dengan contoh jawaban.
          </p>
        </div>
      </section>
    </Themed>
  );
}
