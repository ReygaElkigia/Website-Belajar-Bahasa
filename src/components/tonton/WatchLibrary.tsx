"use client";

import { Suspense, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Clapperboard, ListChecks, Mic, Play, Quote, Tv, type LucideIcon } from "lucide-react";
import { XP } from "@/data/gamify";
import type { MediaClip, MediaExpression, MediaScene } from "@/data/media";
import type { SceneLook } from "@/data/watchCast";
import { VoiceNotice } from "@/components/VoiceNotice";
import { MorphText } from "@/components/fx/Morph";
import { RoomLink, useRoom } from "@/components/fx/Room";
import type { WriteLang } from "@/components/menulis/text";
import { Fill } from "@/components/progress/Fill";
import { gainXp } from "@/lib/progress";
import { sfx } from "@/lib/sfx";
import { stopSpeaking } from "@/lib/speech";
import { saveWatch, useWatch } from "@/lib/watchPlay";
import { ClipRoom } from "./ClipRoom";
import { CLIP_STEPS } from "./ClipSteps";
import { Dubbing } from "./Dubbing";
import { PhraseCards } from "./PhraseCards";
import { phraseQuestions, sceneQuestions } from "./questions";
import { Picture } from "./Stage";
import { WatchQuiz } from "./WatchQuiz";
import { WatchScene } from "./WatchScene";

const PARAM = "putar";
const PHRASES = "ungkapan";

interface Tab {
  id: string;
  label: string;
  icon: LucideIcon;
}
const SCENE_TABS: Tab[] = [
  { id: "tonton", label: "Tonton", icon: Clapperboard },
  { id: "paham", label: "Uji paham", icon: ListChecks },
  { id: "suara", label: "Sulih suara", icon: Mic },
];
const PHRASE_TABS: Tab[] = [
  { id: "kartu", label: "Kartu", icon: Quote },
  { id: "kuis", label: "Kuis", icon: ListChecks },
];

type Scene = MediaScene & { look: SceneLook };

interface Props {
  lang: WriteLang;
  /** Kode bahasa untuk subtitle YouTube. */
  langCode: string;
  label: string;
  scenes: Scene[];
  expressions: MediaExpression[];
  clips: MediaClip[];
  hero: React.ReactNode;
}

interface RoomInfo {
  id: string;
  title: string;
  /** Tahap yang harus diselesaikan. */
  stages: string[];
  tag: string;
}

const clipRoom = (c: MediaClip) => `klip-${c.id}`;

function roomsOf({ scenes, expressions, clips }: Props): RoomInfo[] {
  return [
    ...scenes.map((s) => ({ id: s.id, title: s.title, stages: SCENE_TABS.map((t) => t.id), tag: s.genre })),
    { id: PHRASES, title: "Ungkapan khas", stages: PHRASE_TABS.map((t) => t.id), tag: `${expressions.length} ungkapan` },
    ...clips.map((c) => ({ id: clipRoom(c), title: c.show, stages: CLIP_STEPS.map((s) => s.id), tag: c.kind })),
  ];
}

/** Halaman Tonton satu bahasa: rak poster, dan ruang satu tontonan lewat ?putar=<id>. */
export function WatchLibrary(props: Props) {
  return (
    <Suspense
      fallback={
        <>
          {props.hero}
          <Shelf {...props} still />
          {/* Tanpa JavaScript adegannya tidak bisa diputar, jadi naskahnya ditampilkan langsung. */}
          <noscript>
            {props.scenes.map((s) => (
              <section key={s.id} className="wrap">
                <h2>{s.title}</h2>
                {s.lines.map((l, i) => (
                  <p key={i}>
                    {s.cast[l.who]}:{" "}
                    <span lang={props.lang.tts} dir={props.lang.dir}>
                      {l.text}
                    </span>{" "}
                    ({l.meaning})
                  </p>
                ))}
              </section>
            ))}
          </noscript>
        </>
      }
    >
      <Rooms {...props} />
    </Suspense>
  );
}

function Shelf(props: Props & { still?: boolean }) {
  const { lang, scenes, expressions, clips, still } = props;
  const store = useWatch();
  const rooms = roomsOf(props);
  const countOf = (r: RoomInfo) => r.stages.filter((s) => store[`${lang.slug}/${r.id}`]?.[s] !== undefined).length;
  const done = rooms.reduce((n, r) => n + countOf(r), 0);
  const total = rooms.reduce((n, r) => n + r.stages.length, 0);
  const go = rooms.find((r) => countOf(r) < r.stages.length);

  const poster = (id: string, picture: React.ReactNode, about: string, level?: string) => {
    const r = rooms.find((x) => x.id === id)!;
    const n = countOf(r);
    const full = n === r.stages.length;
    return (
      <li key={id}>
        <RoomLink param={PARAM} id={id} className="tn-poster">
          <span className="tn-thumb">
            {picture}
            <span className="tn-badge" data-full={full || undefined} aria-hidden>
              {full ? <Check size={20} strokeWidth={3} /> : <Play size={18} fill="currentColor" strokeWidth={0} />}
            </span>
          </span>
          <span className="tn-info">
            <strong>{still ? r.title : <MorphText name={`tonton-${id}`}>{r.title}</MorphText>}</strong>
            <span className="small tn-about">{about}</span>
            <span className="small tn-meta">
              <span>
                {r.tag}
                {level && ` · ${level}`}
              </span>
              <span className="tn-pips" data-full={full || undefined}>
                {r.stages.map((s, i) => (
                  <i key={s} data-on={i < n || undefined} aria-hidden />
                ))}
                <span className="sr-only">
                  {n} dari {r.stages.length} tahap selesai
                </span>
              </span>
            </span>
          </span>
        </RoomLink>
      </li>
    );
  };

  return (
    <section className="section" aria-label="Daftar tontonan">
      <div className="wrap shelf">
        <div className="hb-top">
          <div className="hb-sum">
            <p>
              <strong>{done}</strong> dari {total} tahap sudah selesai
            </p>
            <Fill value={done} max={total} />
          </div>
          {go && (
            <RoomLink param={PARAM} id={go.id} className="cg-quick shelf-go">
              <span className="cg-quick-icon" aria-hidden>
                <Play size={22} />
              </span>
              <span className="cg-quick-body">
                <strong>{go.title}</strong>
                <span className="small">
                  {countOf(go) ? "Lanjutkan" : done ? "Tontonan berikutnya" : "Mulai dari sini"} · {go.tag}
                </span>
              </span>
              <ArrowRight size={20} aria-hidden />
            </RoomLink>
          )}
        </div>
        <section className="shelf-level" id="adegan">
          <h2>Adegan</h2>
          <ul className="tn-shelf">
            {scenes.map((s) => poster(s.id, <Picture scene={s} look={s.look} at={0} />, s.setting))}
            {poster(
              PHRASES,
              <span className="tn-words" lang={lang.tts} dir={lang.dir} aria-hidden>
                {expressions.slice(0, 3).map((e) => (
                  <span key={e.text}>{e.text.split(" / ")[0]}</span>
                ))}
              </span>,
              "Yang paling sering terdengar di tontonan, dan kapan tidak dipakai.",
            )}
          </ul>
        </section>
        <section className="shelf-level" id="klip">
          <h2>Klip resmi</h2>
          <ul className="tn-shelf">
            {clips.map((c) =>
              poster(
                clipRoom(c),
                // eslint-disable-next-line @next/next/no-img-element
                <img src={`https://i.ytimg.com/vi/${c.id}/mqdefault.jpg`} alt="" loading="lazy" />,
                c.title,
                `${c.level} · ${c.length}`,
              ),
            )}
          </ul>
        </section>
      </div>
    </section>
  );
}

function Rooms(props: Props) {
  const { lang, label, hero } = props;
  const rooms = roomsOf(props);
  const { open, title } = useRoom(
    PARAM,
    rooms.map((r) => r.id),
    (id) => `${rooms.find((r) => r.id === id)?.title} (${label}, bahasa ${lang.name}) | Tutur`,
  );
  const at = rooms.findIndex((r) => r.id === open);
  if (at < 0)
    return (
      <>
        {hero}
        <Shelf {...props} />
      </>
    );
  return <Room key={open} {...props} room={rooms[at]} after={rooms[at + 1]} titleRef={title} />;
}

function Room({ lang, langCode, scenes, expressions, clips, room, after, titleRef }: Props & { room: RoomInfo; after?: RoomInfo; titleRef: React.RefObject<HTMLHeadingElement | null> }) {
  const done = useWatch()[`${lang.slug}/${room.id}`] ?? {};
  const scene = scenes.find((s) => s.id === room.id);
  const clip = clips.find((c) => clipRoom(c) === room.id);
  const tabs = scene ? SCENE_TABS : clip ? [] : PHRASE_TABS;
  const [tab, setTab] = useState(() => tabs.find((t) => done[t.id] === undefined)?.id ?? tabs[0]?.id);
  const go = (id: string) => {
    sfx.tap();
    stopSpeaking();
    setTab(id);
  };

  /** Menandai satu tahap; XP hanya untuk pertama kali. */
  const save = (stage: string, score = 100) => {
    const first = done[stage] === undefined;
    saveWatch(lang.slug, room.id, stage, score);
    if (!first) return 0;
    gainXp(XP.selfCheck, "Tonton", lang.slug);
    return XP.selfCheck;
  };

  const next = (main = true) =>
    after && (
      <RoomLink param={PARAM} id={after.id} className={main ? "btn btn-primary" : "btn"}>
        {after.title} <ArrowRight size={16} aria-hidden />
      </RoomLink>
    );
  const toTab = (id: string, text: string, main = true) => (
    <button type="button" className={main ? "btn btn-primary" : "btn"} onClick={() => go(id)}>
      {text} <ArrowRight size={16} aria-hidden />
    </button>
  );
  const Icon = scene ? Clapperboard : clip ? Tv : Quote;
  return (
    <article className="wrap reading-wrap story gt mn kr tn">
      <RoomLink param={PARAM} id={null} className="story-back">
        <ArrowLeft size={18} aria-hidden /> Semua tontonan
      </RoomLink>
      <header className="wt-head">
        <span className="wt-icon" aria-hidden>
          <Icon size={26} />
        </span>
        <div>
          <h1 ref={titleRef} tabIndex={-1}>
            <MorphText name={`tonton-${room.id}`}>{room.title}</MorphText>
          </h1>
          <p className="small">{scene ? `${scene.genre} · ${scene.cast.join(" dan ")}` : clip ? `${clip.title} · ${clip.level} · ${clip.length}` : "Sering terdengar di tontonan. Perhatikan juga kapan sebaiknya tidak dipakai."}</p>
        </div>
      </header>
      {!clip && <VoiceNotice tts={lang.tts} name={lang.name} />}
      {tabs.length > 0 && (
        <div className="seg wt-tabs" data-n={tabs.length} role="radiogroup" aria-label="Tahap">
          {tabs.map((t) => (
            <button key={t.id} type="button" role="radio" aria-checked={tab === t.id} onClick={() => tab !== t.id && go(t.id)}>
              {done[t.id] !== undefined ? <Check size={16} strokeWidth={3} aria-hidden /> : <t.icon size={16} aria-hidden />} {t.label}
              {done[t.id] !== undefined && <span className="sr-only">, selesai</span>}
            </button>
          ))}
        </div>
      )}
      <div className="mn-enter" key={tab}>
        {scene && tab === "tonton" && <WatchScene scene={scene} look={scene.look} lang={lang} onDone={() => save("tonton")} next={toTab("paham", "Uji pahammu")} />}
        {scene && tab === "paham" && <WatchQuiz lang={lang} deal={() => sceneQuestions(scene)} onDone={(score) => save("paham", score)} next={(main) => toTab("suara", "Sulih suara", main)} />}
        {scene && tab === "suara" && <Dubbing scene={scene} look={scene.look} lang={lang} onDone={() => save("suara")} next={next()} />}
        {tab === "kartu" && <PhraseCards list={expressions} lang={lang} onDone={() => save("kartu")} next={toTab("kuis", "Mulai kuis")} />}
        {tab === "kuis" && <WatchQuiz lang={lang} deal={() => phraseQuestions(expressions)} onDone={(score) => save("kuis", score)} next={next} />}
        {clip && <ClipRoom clip={clip} lang={lang} langCode={langCode} expressions={expressions} done={done} onStep={(s) => save(s)} next={next()} />}
      </div>
    </article>
  );
}
