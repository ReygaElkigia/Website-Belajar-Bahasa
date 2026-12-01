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
import { grammarB1For } from "@/data/grammarB1";
import { OpenDetailsOnHash } from "@/components/OpenDetailsOnHash";
import { ADVANCED_FOCUS, advancedGrammarLevels, grammarAdvancedFor } from "@/data/grammarAdvanced";
import { mediaFor } from "@/data/media";
import type { Grammar, Language } from "@/data/types";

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
  const grammarB1 = grammarB1For(l.slug);
  const media = mediaFor(l.slug);

  return (
    <Themed slug={l.slug}>
      <PageHero slug={l.slug} height={460} overlap={130}>
        <div>
          <nav className="crumbs" aria-label="Lokasi">
            <Link href="/">Beranda</Link>
            <span aria-hidden>/</span>
            <Link href="/bahasa/">Bahasa</Link>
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
                Kerjakan berurutan. Setiap unit berisi sepuluh kata, beberapa
                frasa, dan kuis penutup.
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
                <ul
                  style={{
                    listStyle: "none",
                    margin: "12px 0 0",
                    padding: 0,
                    display: "grid",
                    gap: 8,
                  }}
                >
                  {readings.map((r) => (
                    <li key={r.id}>
                      <Link
                        href={`/bahasa/${l.slug}/bacaan/#${r.id}`}
                        style={{ fontWeight: 600 }}
                      >
                        <span className="level-chip">{r.level}</span> {r.title}
                      </Link>
                    </li>
                  ))}
                </ul>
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
            <h2>Catatan tata bahasa</h2>
            <p className="muted">
              Hal-hal yang paling berbeda dari bahasa Indonesia, dijelaskan dengan contoh. Buka level yang sedang Anda pelajari.
            </p>
          </div>
          <OpenDetailsOnHash />
          <div className="grammar-levels">
            <details className="grammar-level" id="tata-bahasa-a1" open>
              <summary>
                <span className="level-chip">A1</span>
                <span className="grammar-level-text">
                  <strong>Dasar</strong>
                  <span className="small muted">Susunan kalimat, kata ganti, dan pola yang pertama kali ditemui.</span>
                </span>
              </summary>
              <GrammarGrid items={l.grammar} lang={l} />
            </details>
            {grammarB1.length > 0 && (
              <details className="grammar-level" id="tata-bahasa-lanjut">
                <summary>
                  <span className="level-chip">A2–B1</span>
                  <span className="grammar-level-text">
                    <strong>Bercerita dan membandingkan</strong>
                    <span className="small muted">Masa lalu, rencana, dan perbandingan. Dipakai di unit Hobi sampai Cerita dan di bacaan bertingkat.</span>
                  </span>
                </summary>
                <GrammarGrid items={grammarB1} lang={l} />
              </details>
            )}
            {advancedGrammarLevels(l.slug).map((lv) => (
              <details key={lv} className="grammar-level" id={`tata-bahasa-${lv.toLowerCase()}`}>
                <summary>
                  <span className="level-chip">{lv}</span>
                  <span className="grammar-level-text">
                    <strong>Tata bahasa {lv}</strong>
                    <span className="small muted">{ADVANCED_FOCUS[lv]}</span>
                  </span>
                </summary>
                <GrammarGrid items={grammarAdvancedFor(l.slug, lv)} lang={l} />
              </details>
            ))}
          </div>
        </div>
      </section>

      {l.videos.length > 0 && (
        <section className="section" id="video">
          <div className="wrap">
            <div className="section-head">
              <h2>Video bahasa {l.name}</h2>
              <p className="muted">
                Tonton setelah unit pertama atau kapan saja sebagai latihan
                mendengar.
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

function GrammarGrid({ items, lang: l }: { items: Grammar[]; lang: Language }) {
  return (
    <div className="grammar grid-2" style={{ alignItems: "start" }}>
      {items.map((g) => (
        <article key={g.title} className="grammar-item">
          <h3>{g.title}</h3>
          <p className="muted">{g.body}</p>
          <ul className="example-list">
            {g.examples.map((e) => (
              <li key={e.text} className="example">
                <span className="term">
                  <span className="term-word" lang={l.tts} dir={l.dir}>
                    {e.text}
                  </span>
                  {e.roman && <span className="term-roman">{e.roman}</span>}
                  <span className="small">{e.meaning}</span>
                </span>
                <SpeakButton
                  text={e.text.split("→").pop()!.split("/")[0].trim()}
                  lang={l.tts}
                />
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
