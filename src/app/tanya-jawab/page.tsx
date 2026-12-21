import type { Metadata } from "next";
import Link from "@/components/Link";
import { ChevronRight } from "lucide-react";
import { languages } from "@/data";
import { Flag } from "@/components/Flag";
import { PageHero } from "@/components/anime/Themed";

export const metadata: Metadata = {
  title: "Ngobrol dengan Ikana",
  description: "Latihan tanya jawab dengan Ikana dalam 12 bahasa: Ikana bertanya, kamu menjawab bebas lewat mikrofon atau mengetik.",
};

/** Pemilih bahasa untuk pintasan "Ngobrol dengan Ikana" saat belum ada bahasa yang dipilih. */
export default function ChatHubPage() {
  return (
    <>
      <PageHero height={280} overlap={90}>
        <div className="stack">
          <h1>Ngobrol dengan Ikana</h1>
          <p className="lead">Pilih bahasanya. Ikana bertanya dalam bahasa itu, dan kamu menjawab bebas dengan kalimatmu sendiri.</p>
        </div>
      </PageHero>
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap" style={{ maxWidth: 760 }}>
          <ul className="chat-topics">
            {languages.map((l) => (
              <li key={l.slug}>
                <Link href={`/bahasa/${l.slug}/tanya-jawab/`} className="chat-topic">
                  <Flag slug={l.slug} size={30} />
                  <span className="chat-topic-main">
                    <strong>Bahasa {l.name}</strong>
                  </span>
                  <ChevronRight size={18} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
