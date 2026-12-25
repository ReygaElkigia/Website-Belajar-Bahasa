"use client";

import { Suspense, useEffect, useLayoutEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, BedDouble, BookOpenText, Briefcase, Building2, Cake, CalendarDays, Check, Clock3, Coffee, Crown, Hand, Landmark, Languages, Mail, MapPin, Mic, Plane, Presentation, Route, Scale, Server, ShoppingBasket, Smartphone, Sofa, Stethoscope, ThermometerSun, Ticket, TrendingUp, Users, Waves, type LucideIcon } from "lucide-react";
import type { Reading } from "@/data/readings";
import type { StoryWords } from "@/lib/storyWords";
import { isPremium, isPremiumLevel, useAccount } from "@/lib/account";
import { PASS, useProgress } from "@/lib/progress";
import { sfx } from "@/lib/sfx";
import { MorphText } from "@/components/fx/Morph";
import { PremiumGate } from "@/components/account/PremiumGate";
import { Fill } from "@/components/progress/Fill";
import { ScoreRing } from "@/components/exam/ScoreRing";
import { Reader } from "@/components/Reader";

interface Props {
  slug: string;
  name: string;
  tts: string;
  dir: "ltr" | "rtl";
  readings: Reading[];
  words: StoryWords;
  /** Kepala halaman, hanya di rak. */
  hero: React.ReactNode;
}

const ICONS: Partial<Record<Reading["id"], LucideIcon>> = {
  budi: Hand,
  lina: Cake,
  ani: Users,
  dimas: Waves,
  kafe: Coffee,
  jalan: MapPin,
  pasar: ShoppingBasket,
  rina: Plane,
  festival: Ticket,
  surat: Mail,
  nenek: Sofa,
  sari: Briefcase,
  medsos: Smartphone,
  iklim: ThermometerSun,
  kerja: CalendarDays,
  kota: Building2,
  klinik: Stethoscope,
  hotel: BedDouble,
  server: Server,
  rapat: TrendingUp,
  panel: Mic,
  bahasa: Languages,
  jam: Clock3,
  algoritma: Route,
  pidato: Presentation,
  seminar: Landmark,
};
const iconOf = (id: Reading["id"]) => ICONS[id] ?? Scale;

/** Rak cerita dan mode baca dalam satu halaman: ?cerita=<id> membuka satu cerita. */
export function StoryLibrary(props: Props) {
  return (
    <Suspense
      fallback={
        <>
          {props.hero}
          <Shelf {...props} still />
          {/* Tanpa JavaScript cerita tidak bisa dibuka satu per satu, jadi teksnya ditampilkan semua. */}
          <noscript>
            {props.readings.map((r) => (
              <section key={r.id} className="wrap">
                <h2>{r.title}</h2>
                <ol>
                  {r.sentences.map((s, i) => (
                    <li key={i}>
                      <span lang={props.tts} dir={props.dir}>
                        {s.text}
                      </span>{" "}
                      ({s.meaning})
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </noscript>
        </>
      }
    >
      <Room {...props} />
    </Suspense>
  );
}

const urlOf = (id: string | null) => (id ? `?cerita=${id}` : window.location.pathname);

/** Alamat berganti tanpa mengunduh ulang halaman; Next.js memperbarui useSearchParams. */
function goTo(id: string | null) {
  sfx.tap();
  window.history.pushState(null, "", urlOf(id));
}

function Room(props: Props) {
  const { readings, hero, name } = props;
  const id = useSearchParams().get("cerita");
  const story = readings.find((r) => r.id === id);
  const shelfAt = useRef(0);
  const shown = story?.id ?? null;
  const last = useRef(shown);

  // Tautan lama memakai #id.
  useEffect(() => {
    const old = window.location.hash.slice(1);
    if (readings.some((r) => r.id === old)) window.history.replaceState(null, "", urlOf(old));
  }, [readings]);

  // Ingat letak rak: kembali dari cerita mendarat di kartu yang sama.
  useEffect(() => {
    if (shown) return;
    const save = () => (shelfAt.current = window.scrollY);
    window.addEventListener("scroll", save, { passive: true });
    return () => window.removeEventListener("scroll", save);
  }, [shown]);

  const title = useRef<HTMLHeadingElement>(null);
  useLayoutEffect(() => {
    if (last.current === shown) return;
    last.current = shown;
    window.scrollTo({ top: shown ? 0 : shelfAt.current, behavior: "instant" });
    if (shown) title.current?.focus({ preventScroll: true });
  }, [shown]);

  useEffect(() => {
    if (!story) return;
    const old = document.title;
    document.title = `${story.title} (bacaan bahasa ${name}) | Tutur`;
    return () => {
      document.title = old;
    };
  }, [story, name]);

  if (!story)
    return (
      <>
        {hero}
        <Shelf {...props} />
      </>
    );

  const { slug, tts, dir, words } = props;
  const next = readings[readings.indexOf(story) + 1];
  const Icon = iconOf(story.id);
  const link = (r: Reading, className: string, body: React.ReactNode) => (
    <StoryLink id={r.id} className={className}>
      {body}
    </StoryLink>
  );
  return (
    <article className="wrap reading-wrap story">
      <StoryLink id={null} className="story-back">
        <ArrowLeft size={18} aria-hidden /> Semua bacaan
      </StoryLink>
      <header className="story-head">
        <span className="story-icon" data-level={story.level[0]} aria-hidden>
          <Icon size={34} />
        </span>
        <div>
          <span className="level-chip">{story.level}</span>
          <h1 ref={title} tabIndex={-1}>
            <MorphText name={`cerita-${story.id}`}>{story.title}</MorphText>
          </h1>
          <p className="muted">{story.summary}</p>
        </div>
      </header>
      <ul className="focus-list" aria-label="Yang dilatih">
        {story.focus.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <PremiumGate level={story.level} what="bacaan ini">
        <Reader
          key={story.id}
          reading={story}
          hits={words.hits[story.id]}
          gloss={words.gloss}
          langSlug={slug}
          tts={tts}
          dir={dir}
          next={
            next &&
            link(
              next,
              "btn btn-primary",
              <>
                Cerita berikutnya <ArrowRight size={16} aria-hidden />
              </>,
            )
          }
        />
      </PremiumGate>
      {next &&
        link(
          next,
          "story-next",
          <>
            <span>
              <span className="small">Cerita berikutnya · {next.level}</span>
              <strong>{next.title}</strong>
            </span>
            <ArrowRight size={22} aria-hidden />
          </>,
        )}
    </article>
  );
}

function StoryLink({ id, className, children }: { id: string | null; className: string; children: React.ReactNode }) {
  return (
    <a
      href={id ? `?cerita=${id}` : "?"}
      className={className}
      onClick={(e) => {
        // Ctrl/Shift/klik tengah tetap membuka tab baru.
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button) return;
        e.preventDefault();
        goTo(id);
      }}
    >
      {children}
    </a>
  );
}

/** `still` = tampilan sementara sebelum halaman hidup: tanpa nama transisi, supaya tidak kembar dengan rak aslinya. */
function Shelf({ slug, readings, still }: Props & { still?: boolean }) {
  const p = useProgress();
  const account = useAccount();
  const locked = (r: Reading) => account.ready && isPremiumLevel(r.level) && !isPremium(account);
  const score = (r: Reading) => p.reads[slug]?.[r.id];
  const passed = (r: Reading) => (score(r) ?? 0) >= PASS;
  const levels = [...new Set(readings.map((r) => r.level))];
  const done = readings.filter(passed).length;
  const next = readings.find((r) => !passed(r) && !locked(r)) ?? readings.find((r) => !passed(r));
  return (
    <section className="section">
      <div className="wrap shelf">
        <div className="hb-top">
          <div className="hb-sum">
            <p>
              <strong>{done}</strong> dari {readings.length} cerita selesai
            </p>
            <Fill value={done} max={readings.length} />
          </div>
          {next && (
            <StoryLink id={next.id} className="cg-quick shelf-go">
              <span className="cg-quick-icon" aria-hidden>
                <BookOpenText size={22} />
              </span>
              <span className="cg-quick-body">
                <strong>{next.title}</strong>
                <span className="small">
                  {done ? "Lanjut baca" : "Mulai dari sini"} · {next.level}, {next.sentences.length} kalimat
                </span>
              </span>
              <ArrowRight size={20} aria-hidden />
            </StoryLink>
          )}
          <nav className="hb-nav" aria-label="Lompat ke tingkat">
            {levels.map((lv) => (
              <a key={lv} className="chip" href={`#rak-${lv}`}>
                {lv}
              </a>
            ))}
          </nav>
        </div>
        {levels.map((lv) => {
          const list = readings.filter((r) => r.level === lv);
          const n = list.filter(passed).length;
          return (
            <section key={lv} id={`rak-${lv}`} className="shelf-level">
              <h2>
                Tingkat {lv}
                <span className="hb-count" data-full={n === list.length || undefined}>
                  {n}/{list.length} selesai
                </span>
                {locked(list[0]) && (
                  <span className="shelf-lock">
                    <Crown size={14} aria-hidden /> Premium
                  </span>
                )}
              </h2>
              <ul className="shelf-list">
                {list.map((r) => {
                  const Icon = iconOf(r.id);
                  const s = score(r);
                  return (
                    <li key={r.id}>
                      <StoryLink id={r.id} className="story-card">
                        <span className="story-icon" data-level={r.level[0]} aria-hidden>
                          <Icon size={26} />
                        </span>
                        <span className="story-card-body">
                          <strong>
                            {still ? r.title : <MorphText name={`cerita-${r.id}`}>{r.title}</MorphText>}
                          </strong>
                          <span className="small muted story-card-sum">{r.summary}</span>
                          <span className="tiny muted">
                            {r.dialog ? "Dialog" : "Cerita"} · {r.sentences.length} kalimat
                          </span>
                        </span>
                        {passed(r) ? (
                          <span className="story-ok">
                            <Check size={15} strokeWidth={4} aria-hidden />
                            <span className="sr-only">Selesai, skor {s}</span>
                          </span>
                        ) : (
                          s !== undefined && <ScoreRing value={s} label="Skor terbaik" />
                        )}
                      </StoryLink>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </section>
  );
}
