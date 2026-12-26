"use client";

import { Suspense, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Dumbbell, Puzzle, Shuffle } from "lucide-react";
import Link from "@/components/Link";
import type { TeachSlide } from "@/data/languageIntro";
import type { Drill } from "@/data/grammarDrills/parse";
import type { Example } from "@/data/types";
import { useProgress } from "@/lib/progress";
import { VoiceNotice } from "@/components/VoiceNotice";
import { MorphText } from "@/components/fx/Morph";
import { RoomLink, useRoom } from "@/components/fx/Room";
import { calm } from "@/components/lesson/lessonFx";
import { CoachBoard } from "@/components/lesson/CoachBoard";
import { Fill } from "@/components/progress/Fill";
import { GrammarStatus } from "./GrammarProgress";
import { Arrange, Dissect, Examples } from "./TopicPlay";
import { TopicQuiz } from "./TopicQuiz";

export interface Topic {
  id: string;
  title: string;
  body: string;
  unit?: { id: string; title: string };
  examples: Example[];
  drills: Drill[];
  coach?: TeachSlide;
}

export interface TopicGroup {
  key: string;
  chip: string;
  title: string;
  about: string;
  topics: Topic[];
}

interface Props {
  slug: string;
  name: string;
  tts: string;
  dir: "ltr" | "rtl";
  groups: TopicGroup[];
  /** Kepala halaman, hanya di peta. */
  hero: React.ReactNode;
}

/** Peta topik dan ruang belajar dalam satu halaman: ?topik=<id> membuka satu topik. */
export function GrammarLibrary(props: Props) {
  return (
    <Suspense
      fallback={
        <>
          {props.hero}
          <TopicMap {...props} still />
          {/* Tanpa JavaScript topik tidak bisa dibuka satu per satu, jadi catatannya ditampilkan semua. */}
          <noscript>
            {props.groups.flatMap((g) =>
              g.topics.map((t) => (
                <section key={t.id} className="wrap">
                  <h2>{t.title}</h2>
                  <p>{t.body}</p>
                  <ul>
                    {t.examples.map((e) => (
                      <li key={e.text}>
                        <span lang={props.tts} dir={props.dir}>
                          {e.text}
                        </span>{" "}
                        ({e.meaning})
                      </li>
                    ))}
                  </ul>
                </section>
              )),
            )}
          </noscript>
        </>
      }
    >
      <Room {...props} />
    </Suspense>
  );
}

/** Dikuasai = nilai latihan 80% ke atas (dua bintang). */
const MASTER_STARS = 2;

function TopicMap({ slug, tts, dir, groups, still }: Props & { still?: boolean }) {
  const p = useProgress();
  const node = (t: Topic) => p.grammar?.[slug]?.[t.id];
  const mastered = (t: Topic) => (node(t)?.stars ?? 0) >= MASTER_STARS;
  const all = groups.flatMap((g) => g.topics);
  const done = all.filter(mastered).length;
  const next = all.find((t) => !mastered(t));
  const started = all.some(node);
  return (
    <section className="section" aria-label="Topik tata bahasa">
      <div className="wrap shelf">
        <div className="hb-top">
          <div className="hb-sum">
            <p>
              <strong>{done}</strong> dari {all.length} topik dikuasai
            </p>
            <Fill value={done} max={all.length} />
          </div>
          {next && (
            <RoomLink param="topik" id={next.id} className="cg-quick shelf-go">
              <span className="cg-quick-icon" aria-hidden>
                <Puzzle size={22} />
              </span>
              <span className="cg-quick-body">
                <strong>{next.title}</strong>
                <span className="small">{started ? "Lanjut belajar" : "Mulai dari sini"} · dikuasai kalau nilai latihannya 80% ke atas</span>
              </span>
              <ArrowRight size={20} aria-hidden />
            </RoomLink>
          )}
          <nav className="hb-nav" aria-label="Lompat ke tingkat">
            {groups.map((g) => (
              <a key={g.key} className="chip" href={`#${g.key.toLowerCase()}`}>
                {g.key}
              </a>
            ))}
          </nav>
        </div>
        {groups.map((g) => {
          const n = g.topics.filter(mastered).length;
          return (
            <section key={g.key} id={g.key.toLowerCase()} className="shelf-level">
              <div className="gm-head">
                <div>
                  <h2>
                    <span className="level-chip">{g.chip}</span> {g.title}
                    <span className="hb-count" data-full={n === g.topics.length || undefined}>
                      {n}/{g.topics.length} dikuasai
                    </span>
                  </h2>
                  <p className="small muted">{g.about}</p>
                </div>
                <Link className="btn btn-sm" href={`/bahasa/${slug}/tata-bahasa/latihan/?lv=${g.key}`}>
                  <Shuffle size={16} aria-hidden /> Latihan campuran {g.chip}
                </Link>
              </div>
              <ol className="gm-list">
                {g.topics.map((t) => (
                  <li key={t.id}>
                    <RoomLink param="topik" id={t.id} className="gm-card">
                      <span className="gm-num" data-state={mastered(t) ? "done" : t === next ? "now" : undefined} aria-hidden>
                        {mastered(t) ? <Check size={18} strokeWidth={3.5} /> : all.indexOf(t) + 1}
                      </span>
                      <span className="gm-card-body">
                        <strong>{still ? t.title : <MorphText name={`topik-${t.id}`}>{t.title}</MorphText>}</strong>
                        <span className="gm-peek" lang={tts} dir={dir}>
                          {t.examples[0]?.text}
                        </span>
                        {node(t) && <GrammarStatus slug={slug} id={t.id} />}
                      </span>
                    </RoomLink>
                  </li>
                ))}
              </ol>
            </section>
          );
        })}
      </div>
    </section>
  );
}

function Room(props: Props) {
  const { slug, name, tts, dir, groups, hero } = props;
  const all = groups.flatMap((g) => g.topics);
  const { open, title } = useRoom(
    "topik",
    all.map((t) => t.id),
    (id) => `${all.find((t) => t.id === id)?.title} (tata bahasa ${name}) | Tutur`,
  );
  const topic = all.find((t) => t.id === open);
  // Bagian yang diacak baru digambar di peramban: hasil acak server pasti berbeda.
  const [live, setLive] = useState(false);
  useEffect(() => setLive(true), []);
  if (!topic)
    return (
      <>
        {hero}
        <TopicMap {...props} />
      </>
    );

  const group = groups.find((g) => g.topics.includes(topic))!;
  const next = all[all.indexOf(topic) + 1];
  const { coach } = topic;
  const long = coach?.parse?.filter((s) => s.target.length >= 3) ?? [];
  const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ block: "start", behavior: calm() ? "auto" : "smooth" });
  const steps = [
    { id: "gt-contoh", label: "Contoh" },
    ...(coach ? [{ id: "gt-rumus", label: "Rumus" }] : []),
    ...(coach?.parse ? [{ id: "gt-bedah", label: "Bedah" }] : []),
    ...(long.length ? [{ id: "gt-susun", label: "Susun" }] : []),
  ];
  return (
    <article className="wrap reading-wrap story gt" key={topic.id}>
      <RoomLink param="topik" id={null} className="story-back">
        <ArrowLeft size={18} aria-hidden /> Semua topik
      </RoomLink>
      <header className="gt-head">
        <div className="gt-meta">
          <span className="level-chip">{group.chip}</span>
          {topic.unit && (
            <Link className="grammar-unit tiny" href={`/bahasa/${slug}/${topic.unit.id}/`}>
              Unit {topic.unit.title}
            </Link>
          )}
          <GrammarStatus slug={slug} id={topic.id} />
        </div>
        <h1 ref={title} tabIndex={-1}>
          <MorphText name={`topik-${topic.id}`}>{topic.title}</MorphText>
        </h1>
        <p className="gt-body">{topic.body}</p>
        <nav className="gt-steps" aria-label="Isi topik">
          {steps.map((s) => (
            <button key={s.id} type="button" className="chip" onClick={() => jump(s.id)}>
              {s.label}
            </button>
          ))}
          {topic.drills.length > 0 && (
            <button type="button" className="btn btn-primary btn-sm" onClick={() => jump("gt-latihan")}>
              <Dumbbell size={16} aria-hidden /> Langsung latihan
            </button>
          )}
        </nav>
      </header>

      <VoiceNotice tts={tts} name={name} />

      <Examples examples={topic.examples} tts={tts} dir={dir} />

      {coach && (
        <section id="gt-rumus" className="gt-part" aria-labelledby="gt-rumus-h">
          <h2 id="gt-rumus-h">Trik guru les</h2>
          <p className="gt-say">{coach.say}</p>
          <CoachBoard slide={{ ...coach, parse: undefined }} tts={tts} dir={dir} />
        </section>
      )}
      {coach?.parse && <Dissect sentences={coach.parse} tts={tts} dir={dir} />}
      {live && long.length > 0 && <Arrange sentences={long} tts={tts} dir={dir} />}

      {live && topic.drills.length > 0 && (
        <TopicQuiz
          topic={topic.id}
          drills={topic.drills}
          slug={slug}
          tts={tts}
          dir={dir}
          next={
            next && (
              <RoomLink param="topik" id={next.id} className="btn btn-primary">
                Topik berikutnya <ArrowRight size={16} aria-hidden />
              </RoomLink>
            )
          }
        />
      )}

      {next && (
        <RoomLink param="topik" id={next.id} className="story-next">
          <span>
            <span className="small">Topik berikutnya</span>
            <strong>{next.title}</strong>
          </span>
          <ArrowRight size={22} aria-hidden />
        </RoomLink>
      )}
    </article>
  );
}
