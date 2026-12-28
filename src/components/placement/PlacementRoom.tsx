"use client";

import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronRight, X } from "lucide-react";
import { SceneBackdrop } from "@/components/anime/SceneBackdrop";
import { TuuSprite, type TuuMood } from "@/components/companion/TuuSprite";
import { slideOut } from "@/components/lesson/lessonFx";
import { themeFor, themeVars } from "@/data/themes";
import { BASE, levelMarks, topPassed, type Kind, type PlacementLevel, type Run } from "@/lib/placement";
import { useRoom } from "@/lib/useRoom";
import { Climb } from "./Climb";
import { QuestionCard } from "./QuestionCard";

export interface PlacementLang {
  slug: string;
  name: string;
  tts: string;
  dir: "ltr" | "rtl";
}

const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const ask = (kind: Kind, name: string): { mood: TuuMood; text: string } =>
  ({
    arti: { mood: "think" as const, text: "Apa arti kata ini?" },
    balik: { mood: "think" as const, text: `Yang mana bahasa ${name}nya?` },
    dengar: { mood: "listen" as const, text: "Dengarkan, lalu pilih artinya." },
    baca: { mood: "read" as const, text: "Apa arti kalimat ini?" },
    susun: { mood: "focus" as const, text: `Susun jadi kalimat bahasa ${name}.` },
  })[kind];

/** Ruang tes layar penuh: soal, lalu istirahat di pos tiap selesai satu level, lalu hasil. */
export function PlacementRoom({
  lang,
  levels,
  run,
  onAnswer,
  onAdvance,
  onGo,
  onStop,
  onExit,
  result,
}: {
  lang: PlacementLang;
  levels: PlacementLevel[];
  run: Run;
  onAnswer: (ok: boolean, unsure: boolean) => void;
  onAdvance: () => void;
  onGo: () => void;
  onStop: () => void;
  onExit: () => void;
  result: React.ReactNode;
}) {
  const box = useRoom(onExit);
  const step = useRef<HTMLDivElement>(null);
  const [react, setReact] = useState<{ key: string; mood: TuuMood; text: string } | null>(null);
  const q = run.qs[run.qi];
  const marks = levelMarks(run);
  const name = levels[run.li].level;
  const key = `${run.li}-${run.qi}`;
  const scene = react?.key === key ? react : ask(q.kind, lang.name);
  const dots = run.qi >= BASE ? run.qs.length : BASE;
  const names = levels.map((l) => l.level);

  // Langsung di <body>: pembungkus halaman memakai transform yang mengunci position: fixed.
  return createPortal(
    <div className="dl-room pt-room themed" style={themeVars(themeFor(lang.slug))} ref={box} tabIndex={-1} role="dialog" aria-modal="true" aria-label={`Tes penempatan bahasa ${lang.name}`} data-end={run.phase !== "soal" || undefined}>
      <div className="dl-sky" aria-hidden>
        <SceneBackdrop theme={themeFor(lang.slug)} compact />
      </div>
      {run.phase !== "soal" && (
        <button type="button" className="dl-close pt-close" onClick={onExit} aria-label="Tutup">
          <X size={22} aria-hidden />
        </button>
      )}
      {run.phase === "soal" ? (
        <>
          <header className="dl-top">
            <button type="button" className="dl-close" onClick={onExit} aria-label="Tutup">
              <X size={22} aria-hidden />
            </button>
            <span className="dl-steps" role="img" aria-label={`Soal ${run.qi + 1} dari ${dots} di pos ${name}`}>
              {Array.from({ length: dots }, (_, i) => (
                <i key={i} data-state={marks[i] ? (marks[i].ok ? "ok" : "bad") : i === run.qi ? "now" : undefined} />
              ))}
            </span>
            <span className="pt-level">{name}</span>
          </header>
          <div className="dl-host">
            <TuuSprite mood={scene.mood} size={112} live />
            <h2 className="dl-bubble" key={scene.text}>
              {run.qi === BASE && scene !== react && <small>Hampir! Dua soal penentu.</small>}
              {scene.text}
            </h2>
          </div>
          <div className="dl-step" ref={step} key={key}>
            <QuestionCard
              q={q}
              lang={lang}
              onAnswer={(ok, unsure) => {
                setReact({ key, ...(ok ? { mood: "love" as const, text: pick(["Betul!", "Tepat!", "Mantap!"]) } : unsure ? { mood: "wink" as const, text: "Tidak apa-apa. Ini jawabannya." } : { mood: "sad" as const, text: "Belum tepat. Ini yang benar." }) });
                onAnswer(ok, unsure);
              }}
              onNext={() =>
                slideOut(step.current, () => {
                  onAdvance();
                  box.current?.scrollTo({ top: 0 });
                })
              }
            />
          </div>
        </>
      ) : run.phase === "pos" ? (
        <Camp key={`pos-${run.li}`} run={run} names={names} onGo={onGo} onStop={onStop} />
      ) : (
        result
      )}
    </div>,
    document.body,
  );
}

/** Istirahat di antara level: Ikana pindah ke pos berikutnya. */
function Camp({ run, names, onGo, onStop }: { run: Run; names: string[]; onGo: () => void; onStop: () => void }) {
  const up = run.climb[run.li] === "pass";
  const next = run.next ?? run.li;
  const marks = levelMarks(run);
  return (
    <div className="dl-end">
      <div className="dl-end-card">
        <Climb levels={names} climb={run.climb} at={up ? run.li : next} from={up ? run.li - 1 : run.li} top={Math.max(topPassed(run.climb), up ? run.from - 1 : -1)} mood={up ? "cheer" : "wink"} />
        <h2 tabIndex={-1} ref={(el) => el?.focus({ preventScroll: true })}>
          {up ? `Pos ${names[run.li]} terlewati!` : `Kita coba ${names[next]} dulu`}
        </h2>
        <p>
          {up
            ? `${marks.filter((m) => m.ok).length} dari ${marks.length} soal benar. Berikutnya ${names[next]}, sedikit lebih menanjak.`
            : `Soal ${names[run.li]} masih terlalu sulit. Wajar, kita cari titik mulai yang pas.`}
        </p>
        <div className="dl-end-actions">
          <button type="button" className="btn btn-primary btn-lg" onClick={onGo}>
            {up ? "Lanjut mendaki" : `Coba ${names[next]}`} <ChevronRight size={20} aria-hidden />
          </button>
          {up && (
            <button type="button" className="btn" onClick={onStop}>
              Cukup sampai sini
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
