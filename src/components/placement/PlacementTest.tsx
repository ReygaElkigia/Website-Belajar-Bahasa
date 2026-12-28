"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Mountain } from "lucide-react";
import { today, setPlacement, useProgress } from "@/lib/progress";
import { advance, lastPlacement, makeQuestions, savePlacement, startRun, topPassed, type PlacementLevel, type PlacementResult, type Run } from "@/lib/placement";
import { sfx } from "@/lib/sfx";
import { useVoiceStatus } from "@/lib/speech";
import { setStageChoice } from "@/lib/stageChoice";
import { Climb } from "./Climb";
import { PlacementRoom, type PlacementLang } from "./PlacementRoom";
import { ResultView } from "./ResultView";

const PARAM = "tes";

/** Titik awal tes. Salah pilih tidak masalah: tesnya turun sendiri bila terlalu sulit. */
const STARTS = [
  { level: "A1", title: "Baru kenal beberapa kata" },
  { level: "A2", title: "Bisa obrolan sederhana" },
  { level: "B2", title: "Sudah cukup lancar" },
];

/** Halaman tes penempatan: pilih titik awal, mendaki per level, lalu Jalur dimulai dari unit yang pas. */
export function PlacementTest({ lang, levels, stages }: { lang: PlacementLang; levels: PlacementLevel[]; stages: { id: string; cefr: string[] }[] }) {
  const { slug, tts } = lang;
  const router = useRouter();
  const p = useProgress();
  const voiceStatus = useVoiceStatus(tts);
  const voice = voiceStatus !== "missing" && voiceStatus !== "unsupported";
  const [run, setRun] = useState<Run | null>(null);
  const [open, setOpen] = useState(false);
  const [start, setStart] = useState(0);
  const [last, setLast] = useState<PlacementResult>();
  /** Hasil sebelum tes yang sedang berjalan, untuk dibandingkan di layar hasil. */
  const [before, setBefore] = useState<PlacementResult>();
  const pushed = useRef(false);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => setLast(lastPlacement(slug)), [slug]);

  const close = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => opener.current?.isConnected && opener.current.focus({ preventScroll: true }));
  }, []);
  // Tombol Kembali menutup ruang tes; tes yang belum selesai bisa dilanjutkan dari halaman ini.
  useEffect(() => {
    const clean = () => new URLSearchParams(window.location.search).has(PARAM) && window.history.replaceState(null, "", window.location.pathname);
    clean();
    const onPop = () => {
      pushed.current = false;
      clean();
      close();
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [close]);

  /** Pindah ke keadaan baru; hasil disimpan begitu tesnya selesai. */
  const move = (r: Run) => {
    setRun(r);
    if (r.phase !== "hasil") return;
    const top = topPassed(r.climb);
    const res = { date: today(), level: top >= 0 ? levels[top].level : null };
    savePlacement(slug, res);
    setBefore(last);
    setLast(res);
  };
  const begin = (from: number) => setRun(startRun(from, makeQuestions(levels[from], tts, voice)));
  const enter = () => {
    sfx.primary();
    opener.current = document.activeElement as HTMLElement | null;
    window.history.pushState(null, "", `?${PARAM}=1`);
    pushed.current = true;
    setOpen(true);
  };
  const exit = () => {
    sfx.tap();
    if (pushed.current) window.history.back();
    else close();
  };

  const from = Math.max(0, levels.findIndex((l) => l.level === STARTS[start].level));
  const going = run && run.phase !== "hasil" ? run : null;

  const apply = (level: PlacementLevel | null) => {
    setPlacement(slug, level ? level.unit.id : null);
    // Tingkat yang pernah dipilih sendiri kalah oleh hasil tes; kalau tidak, Jalur tetap di tingkat lama.
    const name = (level ?? levels[0]).level;
    const stage = stages.find((s) => s.cefr.includes(name));
    if (stage) setStageChoice(slug, stage.id);
    router.push(`/bahasa/${slug}/jalur/`);
  };

  const placed = levels.find((l) => l.unit.id === p.placed?.[slug]);

  return (
    <div className="pt-hub">
      <section className="dl-panel pt-map">
        <Climb
          levels={levels.map((l) => l.level)}
          climb={going?.climb ?? {}}
          at={going ? going.li : from}
          top={going ? Math.max(topPassed(going.climb), going.from - 1) : from - 1}
          mood="wave"
        />
      </section>
      <section className="dl-panel pt-start">
        {going ? (
          <>
            <h2>Tesmu belum selesai</h2>
            <p>Kamu berhenti di pos {levels[going.li].level}. Lanjutkan dari sana?</p>
            <button
              type="button"
              className="btn btn-primary btn-lg"
              onClick={() => {
                // Ditutup setelah menjawab: lanjut ke soal berikutnya, bukan mengulang soal yang sama.
                if (going.phase === "soal" && going.marks.filter((m) => m.level === going.li).length > going.qi) move(advance(going, levels.length));
                enter();
              }}
            >
              <Mountain size={22} aria-hidden /> Lanjutkan tes
            </button>
            <button type="button" className="btn" onClick={() => setRun(null)}>
              Mulai lagi dari awal
            </button>
          </>
        ) : (
          <>
            <h2>Seberapa jauh kemampuanmu?</h2>
            <div className="pt-starts" role="radiogroup" aria-label="Kemampuanmu sekarang">
              {STARTS.map((s, i) => (
                <button key={s.level} type="button" role="radio" aria-checked={i === start} onClick={() => (sfx.tap(), setStart(i))}>
                  <span className="pt-chip">{s.level}</span>
                  {s.title}
                </button>
              ))}
            </div>
            <p>
              Sekitar 3 sampai 8 menit, 5 sampai 7 soal per pos. Kalau terlalu sulit, kita turun ke pos sebelumnya. Belum tahu jawabannya? Bilang
              saja, tidak perlu menebak.
            </p>
            <button
              type="button"
              className="btn btn-primary btn-lg"
              onClick={() => {
                begin(from);
                enter();
              }}
            >
              <Mountain size={22} aria-hidden /> Mulai mendaki
            </button>
            <button type="button" className="btn" onClick={() => apply(null)}>
              Aku pemula, mulai dari awal
            </button>
            {!voice && <p className="pt-note">Perangkat ini belum punya suara bahasa {lang.name}, jadi soal mendengar diganti soal lain.</p>}
            {last && (
              <p className="pt-note">
                Hasil terakhir: <strong>{last.level ?? "belum lewat A1"}</strong>, {new Date(`${last.date}T00:00`).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}.
                {placed && ` Jalurmu dimulai dari Unit ${placed.unit.index + 1}: ${placed.unit.title}.`}
              </p>
            )}
          </>
        )}
      </section>
      {open && run && (
        <PlacementRoom
          lang={lang}
          levels={levels}
          run={run}
          onAnswer={(ok, unsure) => setRun({ ...run, marks: [...run.marks, { level: run.li, skill: run.qs[run.qi].skill, item: run.qs[run.qi].item, ok, ...(unsure ? { unsure } : {}) }] })}
          onAdvance={() => move(advance(run, levels.length))}
          onGo={() => {
            const li = run.next ?? run.li;
            sfx.primary();
            setRun({ ...run, li, qs: makeQuestions(levels[li], tts, voice), qi: 0, phase: "soal", next: null });
          }}
          onStop={() => move({ ...run, phase: "hasil", next: null })}
          onExit={exit}
          result={<ResultView lang={lang} levels={levels} run={run} before={before?.level} onApply={apply} onAgain={() => begin(from)} />}
        />
      )}
    </div>
  );
}
