"use client";

import { Suspense, useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, Check, Columns2, Lightbulb, ListChecks, PencilLine } from "lucide-react";
import { VoiceNotice } from "@/components/VoiceNotice";
import { MorphText } from "@/components/fx/Morph";
import { RoomLink, useRoom } from "@/components/fx/Room";
import { Fill } from "@/components/progress/Fill";
import { getProgress, saveExamPart, useProgress } from "@/lib/progress";
import { sfx } from "@/lib/sfx";
import { saveDraft, useDrafts, type Draft } from "@/lib/writings";
import { CompareStage } from "./WriteCompare";
import { IdeaStage, StepStage } from "./WriteSteps";
import { TidyStage } from "./WriteTidy";
import { joinParts, type WriteLang, type WriteTask } from "./text";

const PARAM = "tugas";

interface Props {
  lang: WriteLang;
  /** Kunci nilai di progres, sama dengan sebelum halaman ini interaktif. */
  exam: string;
  tasks: WriteTask[];
  /** Bahasa beraksara lain: tampilkan cara memasang papan ketik. */
  script: boolean;
  /** Kepala halaman, hanya di daftar tugas. */
  hero: React.ReactNode;
}

const idOf = (lang: WriteLang, t: WriteTask) => `${lang.slug}/${t.id}`;
const started = (d?: Draft) => !!(d?.text?.trim() || d?.parts?.some((p) => p.trim()) || d?.ideas?.some((p) => p.trim()));

/** Latihan menulis satu bahasa: daftar tugas, dan ruang satu tugas lewat ?tugas=<id>. */
export function WritingLibrary(props: Props) {
  return (
    <Suspense
      fallback={
        <>
          {props.hero}
          <Shelf {...props} still />
          {/* Tanpa JavaScript tugas tidak bisa dibuka satu per satu, jadi isinya ditampilkan langsung. */}
          <noscript>
            {props.tasks.map((t) => (
              <section key={t.id} className="wrap">
                <h2>{t.title}</h2>
                <p>{t.prompt}</p>
                <p lang={props.lang.tts} dir={props.lang.dir} style={{ whiteSpace: "pre-line" }}>
                  {t.model}
                </p>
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

function Shelf({ lang, exam, tasks, still }: Props & { still?: boolean }) {
  const drafts = useDrafts();
  const best = useProgress().exams[exam] ?? {};
  const done = tasks.filter((t) => best[t.id] !== undefined).length;
  // Draf terakhir yang belum dinilai; kalau tidak ada, tugas pertama yang belum pernah selesai.
  const open = tasks.filter((t) => started(drafts[idOf(lang, t)]) && best[t.id] === undefined).sort((a, b) => (drafts[idOf(lang, b)]?.t ?? 0) - (drafts[idOf(lang, a)]?.t ?? 0))[0];
  const go = open ?? tasks.find((t) => best[t.id] === undefined);
  return (
    <section className="section" aria-label="Tugas menulis">
      <div className="wrap shelf">
        <div className="hb-top">
          <div className="hb-sum">
            <p>
              <strong>{done}</strong> dari {tasks.length} tugas sudah kamu tulis
            </p>
            <Fill value={done} max={tasks.length} />
          </div>
          {go && (
            <RoomLink param={PARAM} id={go.id} className="cg-quick shelf-go">
              <span className="cg-quick-icon" aria-hidden>
                <PencilLine size={22} />
              </span>
              <span className="cg-quick-body">
                <strong>{go.title}</strong>
                <span className="small">
                  {open ? "Lanjutkan drafmu" : done ? "Tugas berikutnya" : "Mulai dari sini"} · {go.level}
                </span>
              </span>
              <ArrowRight size={20} aria-hidden />
            </RoomLink>
          )}
        </div>
        <ul className="wt-list">
          {tasks.map((t) => {
            const d = drafts[idOf(lang, t)];
            const score = best[t.id];
            const n = d?.parts?.filter((p) => p.trim()).length ?? 0;
            return (
              <li key={t.id}>
                <RoomLink param={PARAM} id={t.id} className="wt-card">
                  <span className="wt-icon mn-level" data-full={score !== undefined || undefined} aria-hidden>
                    {score !== undefined ? <Check size={22} strokeWidth={3} /> : t.level}
                  </span>
                  <span className="wt-body">
                    <strong>{still ? t.title : <MorphText name={`tulis-${t.id}`}>{t.title}</MorphText>}</strong>
                    <span className="small mn-peek">{t.prompt}</span>
                    <span className="small mn-meta">
                      {t.level} · {t.minutes} menit ·{" "}
                      {score !== undefined ? <b>nilai terbaik {score}%</b> : started(d) ? <b>{n ? `draf ${n}/${t.steps.length} langkah` : "ada draf"}</b> : `${t.steps.length} langkah`}
                    </span>
                  </span>
                </RoomLink>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Room(props: Props) {
  const { lang, exam, tasks, script, hero } = props;
  const { open, title } = useRoom(
    PARAM,
    tasks.map((t) => t.id),
    (id) => `${tasks.find((t) => t.id === id)?.title} (menulis bahasa ${lang.name}) | Tutur`,
  );
  const task = tasks.find((t) => t.id === open);
  if (!task)
    return (
      <>
        {hero}
        <Shelf {...props} />
      </>
    );
  const next = tasks[tasks.indexOf(task) + 1];
  return (
    <TaskRoom
      key={task.id}
      lang={lang}
      task={task}
      script={script}
      titleRef={title}
      param={PARAM}
      back="Semua tugas"
      onScore={(score) => {
        const first = getProgress().exams[exam]?.[task.id] === undefined;
        saveExamPart(exam, task.id, score, lang.slug);
        return first;
      }}
      next={
        next && (
          <RoomLink param={PARAM} id={next.id} className="btn btn-primary">
            Tugas berikutnya <ArrowRight size={16} aria-hidden />
          </RoomLink>
        )
      }
    />
  );
}

const STAGES = [
  { id: "ide", label: "Ide", icon: Lightbulb },
  { id: "tulis", label: "Tulis", icon: PencilLine },
  { id: "rapikan", label: "Rapikan", icon: ListChecks },
  { id: "banding", label: "Bandingkan", icon: Columns2 },
] as const;
type Stage = (typeof STAGES)[number]["id"];

interface RoomProps {
  lang: WriteLang;
  task: WriteTask;
  script: boolean;
  titleRef: React.RefObject<HTMLHeadingElement | null>;
  /** Parameter alamat dan tulisan tautan kembali ke daftarnya. */
  param: string;
  back: string;
  /** Nama judul yang sama di daftarnya. */
  morph?: string;
  /** Menyimpan nilai daftar periksa; true kalau tugas ini baru pertama kali dinilai. */
  onScore: (score: number) => boolean;
  /** Tautan ke latihan berikutnya. */
  next?: React.ReactNode;
}

/** Satu tugas menulis dari ide sampai dibandingkan. Dipakai juga oleh latihan bahasa kerja. */
export function TaskRoom({ lang, task, script, titleRef, param, back, morph = `tulis-${task.id}`, onScore, next }: RoomProps) {
  const id = idOf(lang, task);
  const draft = useDrafts()[id] ?? {};
  const tabs = useRef<HTMLDivElement>(null);
  const jump = useRef(false);
  const hasText = !!draft.text?.trim();
  const hasParts = !!draft.parts?.some((p) => p.trim());
  const saved = STAGES.find((s) => s.id === draft.stage)?.id ?? "ide";
  const stage: Stage = saved === "banding" && !hasText ? "rapikan" : saved;

  const open = (to: Stage) => {
    jump.current = true;
    sfx.tap();
    if (to === "rapikan" || to === "banding") {
      // Naskah yang belum diubah sendiri mengikuti tulisan per langkah.
      const joined = joinParts(draft.parts ?? [], task.level, lang.tts);
      if (joined && (!hasText || draft.text === draft.joined)) {
        saveDraft(id, { stage: to, text: joined, joined });
        return;
      }
    }
    saveDraft(id, { stage: to });
  };

  // Berganti tahap: mulai lagi dari bilah tahap, bukan dari tengah halaman.
  useEffect(() => {
    if (!jump.current) return;
    jump.current = false;
    const top = tabs.current?.getBoundingClientRect().top ?? 0;
    if (top < 130) window.scrollTo({ top: window.scrollY + top - 140, behavior: "instant" });
  }, [stage]);

  const common = { id, task, lang, draft };
  return (
    <article className="wrap reading-wrap story gt mn">
      <RoomLink param={param} id={null} className="story-back">
        <ArrowLeft size={18} aria-hidden /> {back}
      </RoomLink>
      <header className="wt-head">
        <span className="wt-icon mn-level" aria-hidden>
          {task.level}
        </span>
        <div>
          <h1 ref={titleRef} tabIndex={-1}>
            <MorphText name={morph}>{task.title}</MorphText>
          </h1>
          <p className="small">
            {task.level} · sekitar {task.minutes} menit · minimal {task.min} {task.unit}
          </p>
        </div>
      </header>
      <p className="mn-task">{task.prompt}</p>

      <div className="seg wt-tabs mn-tabs" role="radiogroup" aria-label="Tahap menulis" ref={tabs}>
        {STAGES.map((s) => (
          <button key={s.id} type="button" role="radio" aria-checked={stage === s.id} disabled={s.id === "banding" && !hasText && !hasParts} onClick={() => stage !== s.id && open(s.id)}>
            <s.icon size={16} aria-hidden /> {s.label}
          </button>
        ))}
      </div>

      {stage !== "ide" && <VoiceNotice tts={lang.tts} name={lang.name} />}
      {script && (stage === "tulis" || stage === "rapikan") && (
        <details className="mn-more">
          <summary>Belum punya papan ketik {lang.name}?</summary>
          <ul>
            <li>
              <strong>Android:</strong> buka setelan Gboard, pilih Bahasa, lalu tambahkan {lang.name}.
            </li>
            <li>
              <strong>iPhone:</strong> Pengaturan, Umum, Papan Ketik, lalu tambahkan {lang.name}.
            </li>
            <li>
              <strong>Windows:</strong> Setelan, Waktu &amp; bahasa, Bahasa, lalu tambahkan {lang.name}. Pindah papan ketik dengan tombol Windows dan Spasi.
            </li>
          </ul>
          <p>Sambil menunggu, frasa di tahap Tulis bisa dimasukkan dengan sekali ketuk.</p>
        </details>
      )}

      <div key={stage} className="mn-enter">
        {stage === "ide" && <IdeaStage {...common} onNext={() => open("tulis")} onFree={() => open("rapikan")} />}
        {stage === "tulis" && <StepStage {...common} onNext={() => open("rapikan")} />}
        {stage === "rapikan" && <TidyStage {...common} onNext={() => open("banding")} />}
        {stage === "banding" && (
          <CompareStage
            {...common}
            onScore={onScore}
            onEdit={() => open("rapikan")}
            onAgain={() => open("ide")}
            next={next}
          />
        )}
      </div>
    </article>
  );
}
