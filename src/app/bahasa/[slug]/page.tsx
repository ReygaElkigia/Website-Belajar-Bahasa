import type { Metadata } from "next";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import {
  challengeLabel,
  getLanguage,
  languages,
  unitVocab,
} from "@/data";
import { ContinueButton, UnitList } from "@/components/UnitList";
import { ChallengeMeter, formatSpeakers } from "@/components/LangMeta";
import { SpeakButton } from "@/components/Speak";
import { VideoCard } from "@/components/VideoCard";
import { VoiceNotice } from "@/components/VoiceNotice";
import { examsForLang } from "@/data/exams";
import { unitsFor } from "@/data/curriculum";
import { OfflineSave } from "@/components/pwa/OfflineSave";
import { PageHero, Themed } from "@/components/anime/Themed";
import { readingsFor } from "@/data/readings";
import { grammarGroups } from "@/data/grammarPractice";
import { mediaFor } from "@/data/media";

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) return {};
  return {
    title: `Belajar bahasa ${l.name}`,
    description: `Belajar bahasa ${l.name} dari bahasa Indonesia: ${l.alphabet.title.toLowerCase()}, ${unitsFor(l.slug).length} unit kosakata dan frasa bersuara, tata bahasa, dan video.`,
  };
}

export default async function LanguagePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) notFound();
  const units = unitsFor(l.slug);

  const unitItems = units.map((u) => ({
    ...u,
    count: unitVocab(l, u.id).length,
  }));
  const readings = readingsFor(l.slug, l.name);
  const grammar = grammarGroups(l.slug);
  const grammarTopicCount = grammar.reduce((n, g) => n + g.topics.length, 0);
  const media = mediaFor(l.slug);

  return (
    <Themed slug={l.slug}>
      <PageHero slug={l.slug} height={460} overlap={130}>
        <div>
          <nav className="crumbs" aria-label="Lokasi">
            <Link href="/">Beranda</Link>
            <span aria-hidden>/</span>
            <span>{l.name}</span>
          </nav>
          <div className="lang-hero">
            <div className="stack">
              <div className="lang-title">
                <h1>Bahasa {l.name}</h1>
                <span className="native" lang={l.tts} dir={l.dir}>
                  {l.native}
                </span>
                <SpeakButton text={l.native} lang={l.tts} />
              </div>
              <p className="lead">{l.about}</p>
              <div className="btn-row">
                <Link className="btn btn-primary" href={`/bahasa/${l.slug}/jalur/`}>
                  Mulai jalur belajar
                </Link>
                <ContinueButton
                  secondary
                  slug={l.slug}
                  firstUnit={units[0].id}
                  units={units.map((u) => u.id)}
                />
                <Link className="btn" href={`/bahasa/${l.slug}/huruf/`}>
                  {l.alphabet.title}
                </Link>
                {media && (
                  <Link className="btn" href={`/bahasa/${l.slug}/tonton/`}>
                    {media.label}
                  </Link>
                )}
                <Link className="btn" href={`/bahasa/${l.slug}/bacaan/`}>
                  Bacaan A2–C2
                </Link>
                <Link className="btn btn-quiet" href={`/bahasa/${l.slug}/penempatan/`}>
                  Tes penempatan
                </Link>
                <Link
                  className="btn btn-quiet"
                  href={`/latihan/?bahasa=${l.slug}`}
                >
                  Kartu hafalan
                </Link>
              </div>
            </div>
            <dl className="facts panel">
              <dt>Aksara</dt>
              <dd>{l.script}</dd>
              <dt>Penutur</dt>
              <dd>{formatSpeakers(l.speakers)}</dd>
              <dt>Dipakai di</dt>
              <dd style={{ fontWeight: 400 }}>{l.regions}</dd>
              <dt>Tantangan</dt>
              <dd>
                <ChallengeMeter
                  level={l.challenge}
                  label={challengeLabel[l.challenge]}
                />
                <span
                  className="small muted"
                  style={{ display: "block", fontWeight: 400, marginTop: 4 }}
                >
                  {l.challengeNote}
                </span>
              </dd>
            </dl>
          </div>
          <VoiceNotice tts={l.tts} name={l.name} />
        </div>
      </PageHero>

      <section className="section">
        <div className="wrap two-col">
          <div>
            <div className="section-head">
              <h2>{units.length} unit</h2>
              <p className="muted">
                Kerjakan urut dari atas. Tiap unit berisi sepuluh kata, beberapa
                frasa, dan kuis di akhir.
              </p>
            </div>
            <UnitList slug={l.slug} items={unitItems} />
          </div>
          <aside className="aside-sticky">
            {examsForLang(l.slug).length > 0 && (
              <div className="panel">
                <h3>Persiapan ujian resmi</h3>
                <p className="small muted">
                  Latihan dengan format seperti ujian aslinya.
                </p>
                <ul
                  style={{
                    listStyle: "none",
                    margin: "12px 0 0",
                    padding: 0,
                    display: "grid",
                    gap: 8,
                  }}
                >
                  {examsForLang(l.slug).map((e) => (
                    <li key={e.id}>
                      <Link
                        href={`/ujian/${e.id}/`}
                        style={{ fontWeight: 600 }}
                      >
                        {e.name}
                      </Link>
                      <span className="tiny muted" style={{ display: "block" }}>
                        {e.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {media && (
              <div className="panel">
                <h3>{media.label}</h3>
                <p className="small muted">
                  {media.scenes.length} adegan bersuara,{" "}
                  {media.expressions.length} ungkapan khas, dan{" "}
                  {media.clips.length} klip resmi dengan alat shadowing.
                </p>
                <Link
                  className="btn btn-sm mt-4"
                  href={`/bahasa/${l.slug}/tonton/`}
                >
                  Mulai menonton
                </Link>
              </div>
            )}
            {readings.length > 0 && (
              <div className="panel">
                <h3>Bacaan bertingkat</h3>
                <p className="small muted">
                  Cerita pendek bersuara dengan terjemahan per kalimat dan soal
                  pemahaman.
                </p>
                <div className="reading-index" style={{ marginTop: 12 }}>
                  {[...new Set(readings.map((r) => r.level))].map((lv) => (
                    <div key={lv} className="reading-index-row">
                      <span className="level-chip">{lv}</span>
                      <span className="reading-index-links">
                        {readings
                          .filter((r) => r.level === lv)
                          .map((r) => (
                            <Link key={r.id} href={`/bahasa/${l.slug}/bacaan/#${r.id}`}>
                              {r.title}
                            </Link>
                          ))}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <OfflineSave slug={l.slug} name={l.name} />
            <div className="panel">
              <h3>Sebelum mulai</h3>
              <p className="small muted">{l.alphabet.intro}</p>
              <Link
                className="btn btn-sm mt-4"
                href={`/bahasa/${l.slug}/huruf/`}
              >
                Pelajari {l.alphabet.title.toLowerCase()}
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="section" id="tata-bahasa">
        <div className="wrap">
          <div className="section-head">
            <h2>Tata bahasa</h2>
            <p className="muted">
              {grammarTopicCount} topik dari A1 sampai C2, dijelaskan dengan contoh bersuara. Tiap topik punya latihan isian dan susun kalimat.
            </p>
          </div>
          <ul className="grammar-overview">
            {grammar.map((g) => (
              <li key={g.key}>
                <Link className="grammar-overview-card" href={`/bahasa/${l.slug}/tata-bahasa/#${g.key.toLowerCase()}`}>
                  <span className="level-chip">{g.chip}</span>
                  <span className="grammar-level-text">
                    <strong>{g.title}</strong>
                    <span className="small muted">{g.topics.length} topik</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p style={{ marginTop: 16 }}>
            <Link className="btn btn-primary" href={`/bahasa/${l.slug}/tata-bahasa/`}>
              Buka tata bahasa dan latihan
            </Link>
          </p>
        </div>
      </section>

      {l.videos.length > 0 && (
        <section className="section" id="video">
          <div className="wrap">
            <div className="section-head">
              <h2>Video bahasa {l.name}</h2>
              <p className="muted">
                Cocok ditonton setelah unit pertama, atau kapan saja untuk
                melatih pendengaran.
              </p>
            </div>
            <div className="video-grid">
              {l.videos.map((v) => (
                <VideoCard key={v.id} video={v} />
              ))}
            </div>
          </div>
        </section>
      )}
    </Themed>
  );
}
