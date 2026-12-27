"use client";

import { Suspense } from "react";
import { ArrowLeft, ArrowRight, CalendarClock, ChartNoAxesColumnIncreasing, Check, ConciergeBell, Handshake, MailWarning, ThumbsUp, Ticket, UserRoundCheck, type LucideIcon } from "lucide-react";
import { XP } from "@/data/gamify";
import type { PlayScene, ToneSet, WorkTalk } from "@/data/workHelp";
import { VoiceNotice } from "@/components/VoiceNotice";
import { MorphText } from "@/components/fx/Morph";
import { RoomLink, useRoom } from "@/components/fx/Room";
import { TaskRoom } from "@/components/menulis/WritingLibrary";
import type { WriteLang, WriteTask } from "@/components/menulis/text";
import { Fill } from "@/components/progress/Fill";
import { gainXp, getProgress, saveExamPart, useProgress } from "@/lib/progress";
import { bestOf, saveWork, useWork } from "@/lib/workPlay";
import { RolePlay } from "./RolePlay";
import { TalkRoom } from "./TalkRoom";
import { ToneQuiz } from "./ToneQuiz";

const PARAM = "latihan";
/** XP untuk latihan ulang; pertama kali memakai XP.examPart. */
const XP_AGAIN = 5;
const TONE = "nada";

interface Props {
  lang: WriteLang;
  /** Kunci nilai di progres, sama dengan sebelum halaman ini interaktif. */
  exam: string;
  scenes: PlayScene[];
  talks: WorkTalk[];
  mails: (WriteTask & { about: string })[];
  tone: ToneSet[];
  /** Bahasa beraksara lain: tampilkan cara memasang papan ketik. */
  script: boolean;
  /** Contoh memakai bentuk kata untuk penutur perempuan. */
  note?: { text: string; rooms?: string[] };
  hero: React.ReactNode;
}

interface RoomInfo {
  id: string;
  title: string;
  about: string;
  /** Bagian di progres; dua email dan dua presentasi berbagi satu bagian. */
  part?: string;
  tag: string;
}

const ICON: Record<string, LucideIcon> = {
  keluhan: ConciergeBell,
  wawancara: UserRoundCheck,
  negosiasi: Handshake,
  [TONE]: ThumbsUp,
  "surel-tim": CalendarClock,
  "surel-keluhan": MailWarning,
  "presentasi-hasil": ChartNoAxesColumnIncreasing,
  "presentasi-produk": Ticket,
};

function groupsOf({ scenes, talks, mails }: Props): { title: string; rooms: RoomInfo[] }[] {
  return [
    {
      title: "Percakapan",
      rooms: [
        ...scenes.map((s) => ({ id: s.id, title: s.title, about: s.about, part: s.id, tag: `${s.turns.length} giliran` })),
        { id: TONE, title: "Cocok di kantor?", about: "Tebak kalimat mana yang sopan untuk urusan kerja.", tag: "kuis 12 kalimat" },
      ],
    },
    { title: "Email resmi", rooms: mails.map((m) => ({ id: m.id, title: m.title, about: m.about, part: "surel", tag: `${m.steps.length} langkah` })) },
    { title: "Presentasi", rooms: talks.map((t) => ({ id: t.id, title: t.title, about: t.about, part: "presentasi", tag: "1 menit" })) },
  ];
}

/** Latihan bahasa kerja satu bahasa: daftar latihan, dan ruang satu latihan lewat ?latihan=<id>. */
export function WorkLibrary(props: Props) {
  return (
    <Suspense
      fallback={
        <>
          {props.hero}
          <Shelf {...props} still />
          {/* Tanpa JavaScript latihannya tidak bisa dimainkan, jadi percakapannya ditampilkan langsung. */}
          <noscript>
            {props.scenes.map((s) => (
              <section key={s.id} className="wrap">
                <h2>{s.title}</h2>
                <p>{s.setting}</p>
                {s.turns.map((t) => (
                  <p key={t.goal} lang={props.lang.tts} dir={props.lang.dir}>
                    {t.them.text}
                    <br />
                    {t.good.text}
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

/** Nilai terbaik per latihan. Nilai lama per bagian dipakai selama latihannya belum pernah dikerjakan di halaman baru. */
function useScores({ lang, exam }: Props, rooms: RoomInfo[]) {
  const work = useWork();
  const old = useProgress().exams[exam] ?? {};
  return (r: RoomInfo) => {
    const own = bestOf(work, lang.slug, r.id);
    if (own !== undefined || !r.part) return own;
    return rooms.some((x) => x.part === r.part && bestOf(work, lang.slug, x.id) !== undefined) ? undefined : old[r.part];
  };
}

function Shelf(props: Props & { still?: boolean }) {
  const groups = groupsOf(props);
  const rooms = groups.flatMap((g) => g.rooms);
  const scoreOf = useScores(props, rooms);
  const done = rooms.filter((r) => scoreOf(r) !== undefined).length;
  const go = rooms.find((r) => scoreOf(r) === undefined);
  const GoIcon = go && ICON[go.id];
  return (
    <section className="section" aria-label="Latihan bahasa kerja">
      <div className="wrap shelf">
        <div className="hb-top">
          <div className="hb-sum">
            <p>
              <strong>{done}</strong> dari {rooms.length} latihan sudah kamu coba
            </p>
            <Fill value={done} max={rooms.length} />
          </div>
          {go && GoIcon && (
            <RoomLink param={PARAM} id={go.id} className="cg-quick shelf-go">
              <span className="cg-quick-icon" aria-hidden>
                <GoIcon size={22} />
              </span>
              <span className="cg-quick-body">
                <strong>{go.title}</strong>
                <span className="small">
                  {done ? "Latihan berikutnya" : "Mulai dari sini"} · {go.tag}
                </span>
              </span>
              <ArrowRight size={20} aria-hidden />
            </RoomLink>
          )}
        </div>
        <div className="kr-groups">
          {groups.map((g) => (
            <section key={g.title} className="shelf-level">
              <h2>{g.title}</h2>
              <ul className="wt-list">
                {g.rooms.map((r) => {
                  const Icon = ICON[r.id];
                  const score = scoreOf(r);
                  return (
                    <li key={r.id}>
                      <RoomLink param={PARAM} id={r.id} className="wt-card">
                        <span className="wt-icon" data-full={score !== undefined || undefined} aria-hidden>
                          {score !== undefined ? <Check size={22} strokeWidth={3} /> : <Icon size={22} />}
                        </span>
                        <span className="wt-body">
                          <strong>{props.still ? r.title : <MorphText name={`kerja-${r.id}`}>{r.title}</MorphText>}</strong>
                          <span className="small mn-peek">{r.about}</span>
                          <span className="small mn-meta">
                            {r.tag}
                            {score !== undefined && (
                              <>
                                {" "}
                                · <b>nilai terbaik {score}%</b>
                              </>
                            )}
                          </span>
                        </span>
                      </RoomLink>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}

function Rooms(props: Props) {
  const { lang, exam, scenes, talks, mails, tone, script, note, hero } = props;
  const rooms = groupsOf(props).flatMap((g) => g.rooms);
  const { open, title } = useRoom(
    PARAM,
    rooms.map((r) => r.id),
    (id) => `${rooms.find((r) => r.id === id)?.title} (bahasa ${lang.name} untuk kerja) | Tutur`,
  );
  const work = useWork();
  const at = rooms.findIndex((r) => r.id === open);
  const room = rooms[at];
  if (!room)
    return (
      <>
        {hero}
        <Shelf {...props} />
      </>
    );

  /** Menyimpan nilai ruang dan bagiannya; true kalau bagian ini baru pertama kali selesai. */
  const save = (way: string, score: number) => {
    const all = saveWork(lang.slug, room.id, way, score);
    if (!room.part) return false;
    const first = getProgress().exams[exam]?.[room.part] === undefined;
    const mates = rooms.filter((r) => r.part === room.part);
    saveExamPart(exam, room.part, Math.round(mates.reduce((n, r) => n + (bestOf(all, lang.slug, r.id) ?? 0), 0) / mates.length), lang.slug);
    return first;
  };
  const saveXp = (way: string, score: number) => {
    const first = save(way, score);
    gainXp(XP_AGAIN, "Latihan bahasa kerja", lang.slug);
    return XP_AGAIN + (first ? XP.examPart : 0);
  };

  const after = rooms[at + 1];
  const next = after && (
    <RoomLink param={PARAM} id={after.id} className="btn btn-primary">
      {after.title} <ArrowRight size={16} aria-hidden />
    </RoomLink>
  );
  const mail = mails.find((m) => m.id === room.id);
  if (mail) return <TaskRoom key={mail.id} lang={lang} task={mail} script={script} titleRef={title} param={PARAM} back="Semua latihan kerja" morph={`kerja-${mail.id}`} onScore={(score) => save("tulis", score)} next={next} />;

  const Icon = ICON[room.id];
  const scene = scenes.find((s) => s.id === room.id);
  const talk = talks.find((t) => t.id === room.id);
  return (
    <article className="wrap reading-wrap story gt mn kr" key={room.id}>
      <RoomLink param={PARAM} id={null} className="story-back">
        <ArrowLeft size={18} aria-hidden /> Semua latihan kerja
      </RoomLink>
      <header className="wt-head">
        <span className="wt-icon" aria-hidden>
          <Icon size={26} />
        </span>
        <div>
          <h1 ref={title} tabIndex={-1}>
            <MorphText name={`kerja-${room.id}`}>{room.title}</MorphText>
          </h1>
          <p className="small">{room.about}</p>
        </div>
      </header>
      <VoiceNotice tts={lang.tts} name={lang.name} />
      {scene && <RolePlay scene={scene} lang={lang} best={work[`${lang.slug}/${scene.id}`] ?? {}} onDone={saveXp} next={next} />}
      {talk && <TalkRoom talk={talk} lang={lang} onDone={(score) => saveXp("bicara", score)} next={next} />}
      {room.id === TONE && <ToneQuiz sets={tone} lang={lang} onDone={(score) => saveXp("kuis", score)} next={next} />}
      {note && (note.rooms ? note.rooms.includes(room.id) : scene || talk) && <p className="small muted">{note.text}</p>}
    </article>
  );
}
