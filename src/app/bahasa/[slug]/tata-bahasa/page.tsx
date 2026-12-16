import type { Metadata } from "next";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { Dumbbell, Lightbulb, Shuffle } from "lucide-react";
import { getLanguage, languages } from "@/data";
import { drillCount, grammarGroups } from "@/data/grammarPractice";
import { coachSlide } from "@/data/coach";
import { CoachBoard } from "@/components/lesson/CoachBoard";
import { SpeakButton } from "@/components/Speak";
import { OpenDetailsOnHash } from "@/components/OpenDetailsOnHash";
import { GrammarStatus, GroupProgress } from "@/components/grammar/GrammarProgress";
import { PageHero, Themed } from "@/components/anime/Themed";

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) return {};
  const topics = grammarGroups(l.slug).reduce((n, g) => n + g.topics.length, 0);
  return {
    title: `Tata bahasa ${l.name} dan latihannya`,
    description: `${topics} topik tata bahasa ${l.name} dari A1 sampai C2, dijelaskan dalam bahasa Indonesia dengan contoh bersuara dan ${drillCount(l.slug)} soal latihan.`,
  };
}

export default async function GrammarPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) notFound();
  const groups = grammarGroups(l.slug);
  const topics = groups.reduce((n, g) => n + g.topics.length, 0);
  const base = `/bahasa/${l.slug}/tata-bahasa/`;

  return (
    <Themed slug={l.slug}>
      <PageHero slug={l.slug} height={320} overlap={96}>
        <div className="stack">
          <nav className="crumbs" aria-label="Lokasi">
            <Link href="/">Beranda</Link>
            <span aria-hidden>/</span>
            <Link href={`/bahasa/${l.slug}/`}>{l.name}</Link>
            <span aria-hidden>/</span>
            <span>Tata bahasa</span>
          </nav>
          <h1>Tata bahasa {l.name}</h1>
          <p className="lead">
            {topics} topik dari A1 sampai C2. Baca catatannya dan dengarkan contohnya dulu, baru coba latihannya. Tiap jawaban
            dilengkapi alasan singkat, jadi kamu tahu kenapa benar atau salah.
          </p>
          <nav className="btn-row" aria-label="Pilih level">
            {groups.map((g) => (
              <a key={g.key} className="btn btn-sm" href={`#${g.key.toLowerCase()}`}>
                <span className="level-chip">{g.chip}</span>
                {g.title}
              </a>
            ))}
          </nav>
        </div>
      </PageHero>

      <section className="section" aria-label="Topik tata bahasa">
        <div className="wrap">
          <OpenDetailsOnHash />
          <div className="grammar-levels">
            {groups.map((g, gi) => {
              const ids = g.topics.filter((t) => t.drills.length).map((t) => t.id);
              return (
                <details key={g.key} className="grammar-level" id={g.key.toLowerCase()} open={gi === 0}>
                  <summary>
                    <span className="level-chip">{g.chip}</span>
                    <span className="grammar-level-text">
                      <strong>{g.title}</strong>
                      <span className="small muted">
                        {g.topics.length} topik. {g.about}
                      </span>
                    </span>
                    <GroupProgress slug={l.slug} ids={ids} />
                  </summary>
                  {ids.length > 1 && (
                    <div className="grammar-mix">
                      <p className="small muted">Sudah baca semuanya? Coba 10 soal acak dari level ini.</p>
                      <Link className="btn btn-sm" href={`${base}latihan/?lv=${g.key}`}>
                        <Shuffle size={16} aria-hidden /> Latihan campuran {g.chip}
                      </Link>
                    </div>
                  )}
                  <div className="grammar grid-2" style={{ alignItems: "start" }}>
                    {g.topics.map((t) => {
                      const coach = t.coach ? coachSlide(t.title, t.coach, `${l.slug}/tata-bahasa`) : null;
                      return (
                        <article key={t.id} id={t.id} className="grammar-item">
                          {t.unit && (
                            <Link className="grammar-unit tiny" href={`/bahasa/${l.slug}/${t.unit.id}/`}>
                              Unit {t.unit.title}
                            </Link>
                          )}
                          <h3>{t.title}</h3>
                          <p className="muted">{t.body}</p>
                          <ul className="example-list">
                            {t.examples.map((e) => (
                              <li key={e.text} className="example">
                                <span className="term">
                                  <span className="term-word" lang={l.tts} dir={l.dir}>
                                    {e.text}
                                  </span>
                                  {e.roman && <span className="term-roman">{e.roman}</span>}
                                  <span className="small">{e.meaning}</span>
                                </span>
                                <SpeakButton text={e.text.split("→").pop()!.split("/")[0].trim()} lang={l.tts} />
                              </li>
                            ))}
                          </ul>
                          {coach && (
                            <details className="grammar-coach">
                              <summary>
                                <Lightbulb size={18} aria-hidden />
                                <span>
                                  <strong>Trik guru les</strong>
                                  <span className="small muted">Pengandaian, rumus, dan bedah kalimat S-P-O-K</span>
                                </span>
                              </summary>
                              <p className="grammar-coach-say">{coach.say}</p>
                              <CoachBoard slide={coach} tts={l.tts} dir={l.dir} />
                            </details>
                          )}
                          {t.drills.length > 0 && (
                            <div className="grammar-practice">
                              <Link className="btn btn-primary btn-sm" href={`${base}latihan/?t=${t.id}`}>
                                <Dumbbell size={16} aria-hidden /> Latih · {t.drills.length} soal
                              </Link>
                              <GrammarStatus slug={l.slug} id={t.id} />
                            </div>
                          )}
                        </article>
                      );
                    })}
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      </section>
    </Themed>
  );
}
