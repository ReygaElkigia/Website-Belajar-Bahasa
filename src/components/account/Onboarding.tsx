"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "@/components/Link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Brain,
  Briefcase,
  Check,
  Clapperboard,
  FileCheck,
  GraduationCap,
  Headphones,
  Layers,
  Mic,
  PenLine,
  Plane,
  Puzzle,
  Type,
  Users,
} from "lucide-react";
import { Flag } from "@/components/Flag";
import { Mascot, type MascotMood } from "@/components/mascot/Mascot";
import { GOALS } from "@/data/gamify";
import { LEVELS, NON_LATIN, SKILLS, WHY, levelById, skillById, whyById, type Level, type Skill, type Why } from "@/data/onboarding";
import { unitsFor } from "@/data/curriculum";
import { setCurrentLang, useCurrentLang } from "@/lib/currentLang";
import { setGoal, setPlacement, getProgress } from "@/lib/progress";
import { getProfile, saveProfile } from "@/lib/profile";
import { useAccount } from "@/lib/account";
import { maoSay } from "@/lib/maoVoice";

export interface OnboardLang {
  slug: string;
  name: string;
  native: string;
}

export interface OnboardExam {
  id: string;
  name: string;
  lang: string;
}

type Step = "lang" | "why" | "level" | "skills" | "goal" | "exam" | "done";

const WHY_ICON: Record<Why, React.ComponentType<{ size?: number }>> = {
  jalan: Plane,
  kerja: Briefcase,
  studi: GraduationCap,
  ujian: FileCheck,
  budaya: Clapperboard,
  keluarga: Users,
  otak: Brain,
};

const SKILL_ICON: Record<Skill, React.ComponentType<{ size?: number }>> = {
  bicara: Mic,
  dengar: Headphones,
  baca: BookOpen,
  tulis: PenLine,
  huruf: Type,
  kosakata: Layers,
  tata: Puzzle,
};

const MAX_SKILLS = 3;

/** Pertanyaan perkenalan setelah masuk. Jawaban dipakai untuk menyesuaikan beranda. */
export function Onboarding({ languages, exams }: { languages: OnboardLang[]; exams: OnboardExam[] }) {
  const router = useRouter();
  const acct = useAccount();
  const current = useCurrentLang();
  const [step, setStep] = useState<Step>("lang");
  const [lang, setLang] = useState<string>("");
  const [why, setWhy] = useState<Why[]>([]);
  const [level, setLevel] = useState<Level | null>(null);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [goal, setGoalXp] = useState<number>(50);
  const [exam, setExam] = useState<string>("");
  const [mood, setMood] = useState<MascotMood>("happy");
  const [leaving, setLeaving] = useState(false);

  // Isi ulang jawaban lama bila pengguna mengubah rencananya.
  useEffect(() => {
    const old = getProfile();
    if (old && !old.skipped) {
      setLang(old.lang);
      setWhy(old.why);
      setLevel(old.level);
      setSkills(old.skills);
      setGoalXp(old.goal);
      setExam(old.exam ?? "");
    } else {
      setGoalXp(getProgress().goal || 50);
    }
    // Bahasa sudah dipilih di bola dunia halaman awal: langsung ke pertanyaan berikutnya.
    const chosen = new URLSearchParams(window.location.search).get("bahasa");
    if (chosen && languages.some((l) => l.slug === chosen)) {
      setLang(chosen);
      setStep("why");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (!lang && current && languages.some((l) => l.slug === current)) setLang(current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current]);

  const L = languages.find((l) => l.slug === lang);
  const langExams = useMemo(() => exams.filter((e) => e.lang === lang), [exams, lang]);
  const steps: Step[] = ["lang", "why", "level", "skills", "goal", ...(why.includes("ujian") && langExams.length ? (["exam"] as Step[]) : []), "done"];
  const idx = steps.indexOf(step);
  const name = acct.account && acct.account.kind !== "guest" ? acct.account.name : "";

  const skillList = SKILLS.filter((s) => s.id !== "huruf" || NON_LATIN.has(lang));

  const line: Record<Step, string> = {
    lang: `Halo${name ? `, ${name}` : ""}! Sebelum mulai, aku ingin kenal kamu dulu. Bahasa apa yang ingin kamu pelajari?`,
    why: `Bahasa ${L?.name ?? ""}, pilihan bagus! Untuk apa kamu belajar? Boleh pilih lebih dari satu.`,
    level: `Seberapa jauh kemampuan bahasa ${L?.name ?? ""}-mu sekarang? Jawab jujur saja, ya.`,
    skills: `Kemampuan apa yang paling ingin kamu kuasai? Pilih sampai ${MAX_SKILLS}.`,
    goal: "Berapa lama mau belajar setiap hari? Sedikit tapi rutin itu kuncinya!",
    exam: "Ujian apa yang sedang kamu incar? Nanti latihannya kutaruh di beranda.",
    done: "Rencana belajarmu sudah siap! Berandamu akan kusesuaikan dengan jawaban ini.",
  };

  const ok =
    step === "lang" ? !!lang : step === "why" ? why.length > 0 : step === "level" ? !!level : step === "skills" ? skills.length > 0 : true;

  const go = (d: 1 | -1) => {
    const next = steps[Math.min(steps.length - 1, Math.max(0, idx + d))];
    setStep(next);
    setMood(next === "done" ? "cheer" : "happy");
    window.scrollTo({ top: 0 });
  };

  const toggle = <T,>(list: T[], v: T, max = 99) => (list.includes(v) ? list.filter((x) => x !== v) : list.length >= max ? list : [...list, v]);

  const finish = (skip = false) => {
    if (leaving) return;
    setLeaving(true);
    const chosen = lang || current || "";
    if (skip || !level) {
      saveProfile({ lang: chosen, why: [], level: "nol", skills: [], goal: getProgress().goal || 50, skipped: true, at: new Date().toISOString() });
    } else {
      saveProfile({
        lang: chosen,
        why,
        level,
        skills: skills.filter((s) => s !== "huruf" || NON_LATIN.has(chosen)),
        goal,
        ...(why.includes("ujian") && exam ? { exam } : {}),
        at: new Date().toISOString(),
      });
      setGoal(goal);
      // Kemampuan awal: jalur dimulai dari level yang sesuai, kecuali sudah ada progres atau hasil tes penempatan.
      const p = getProgress();
      const fresh = !Object.keys(p.path[chosen] ?? {}).length && !p.placed?.[chosen];
      const start = levelById[level].start;
      if (fresh && start !== "A1") {
        const unit = unitsFor(chosen).find((u) => u.level === start);
        if (unit) setPlacement(chosen, unit.id);
      }
      maoSay("yay");
    }
    if (chosen) setCurrentLang(chosen);
    router.push("/");
  };

  return (
    <div className="onb">
      <div className="onb-top">
        <button type="button" className="onb-back" onClick={() => go(-1)} disabled={idx === 0} aria-label="Kembali ke pertanyaan sebelumnya">
          <ArrowLeft size={22} aria-hidden />
        </button>
        <div
          className="onb-bar"
          role="progressbar"
          aria-label="Pertanyaan perkenalan"
          aria-valuemin={1}
          aria-valuemax={steps.length}
          aria-valuenow={idx + 1}
        >
          <i style={{ width: `${((idx + 1) / steps.length) * 100}%` }} />
        </div>
        {step !== "done" && (
          <button type="button" className="onb-skip" onClick={() => finish(true)}>
            Lewati
          </button>
        )}
      </div>

      <div className="onb-talk">
        <Mascot mood={mood} size={112} live />
        <p className="onb-bubble" aria-live="polite">
          <span className="onb-bubble-name">Ikana</span>
          {line[step]}
        </p>
      </div>

      <div className="onb-body">
        {step === "lang" && (
          <ul className="onb-grid onb-langs" role="radiogroup" aria-label="Bahasa yang ingin dipelajari">
            {languages.map((l) => (
              <li key={l.slug}>
                <button
                  type="button"
                  role="radio"
                  aria-checked={lang === l.slug}
                  className="onb-opt"
                  onClick={() => {
                    setLang(l.slug);
                    setMood("cheer");
                  }}
                >
                  <Flag slug={l.slug} size={36} />
                  <span className="onb-opt-text">
                    <strong>{l.name}</strong>
                    <span className="small muted">{l.native}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}

        {step === "why" && (
          <ul className="onb-grid" aria-label="Tujuan belajar">
            {WHY.map((w) => {
              const Icon = WHY_ICON[w.id];
              return (
                <li key={w.id}>
                  <button type="button" aria-pressed={why.includes(w.id)} className="onb-opt" onClick={() => setWhy((v) => toggle(v, w.id))}>
                    <span className="onb-icon" aria-hidden>
                      <Icon size={22} />
                    </span>
                    <span className="onb-opt-text">
                      <strong>{w.label}</strong>
                      <span className="small muted">{w.note}</span>
                    </span>
                    <Tick on={why.includes(w.id)} />
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        {step === "level" && (
          <ul className="onb-list" role="radiogroup" aria-label="Kemampuan saat ini">
            {LEVELS.map((lv, k) => (
              <li key={lv.id}>
                <button type="button" role="radio" aria-checked={level === lv.id} className="onb-opt" onClick={() => setLevel(lv.id)}>
                  <span className="onb-meter" aria-hidden>
                    {LEVELS.map((_, j) => (
                      <i key={j} data-on={j <= k || undefined} />
                    ))}
                  </span>
                  <span className="onb-opt-text">
                    <strong>{lv.label(L?.name ?? "ini")}</strong>
                    <span className="small muted">
                      {lv.note} · mulai dari {lv.start}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}

        {step === "skills" && (
          <ul className="onb-grid" aria-label="Kemampuan yang ingin dikuasai">
            {skillList.map((s) => {
              const Icon = SKILL_ICON[s.id];
              const on = skills.includes(s.id);
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    aria-pressed={on}
                    className="onb-opt"
                    disabled={!on && skills.length >= MAX_SKILLS}
                    onClick={() => setSkills((v) => toggle(v, s.id, MAX_SKILLS))}
                  >
                    <span className="onb-icon" aria-hidden>
                      <Icon size={22} />
                    </span>
                    <span className="onb-opt-text">
                      <strong>{s.label}</strong>
                      <span className="small muted">{s.note}</span>
                    </span>
                    <Tick on={on} />
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        {step === "goal" && (
          <ul className="onb-list" role="radiogroup" aria-label="Target belajar harian">
            {GOALS.map((g) => (
              <li key={g.xp}>
                <button type="button" role="radio" aria-checked={goal === g.xp} className="onb-opt" onClick={() => setGoalXp(g.xp)}>
                  <span className="onb-opt-text">
                    <strong>{g.label}</strong>
                    <span className="small muted">
                      {g.note} · {g.xp} XP per hari
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}

        {step === "exam" && (
          <ul className="onb-list" role="radiogroup" aria-label="Ujian yang diincar">
            {langExams.map((e) => (
              <li key={e.id}>
                <button type="button" role="radio" aria-checked={exam === e.id} className="onb-opt" onClick={() => setExam(e.id)}>
                  <span className="onb-icon" aria-hidden>
                    <FileCheck size={22} />
                  </span>
                  <span className="onb-opt-text">
                    <strong>{e.name}</strong>
                  </span>
                </button>
              </li>
            ))}
            <li>
              <button type="button" role="radio" aria-checked={exam === ""} className="onb-opt" onClick={() => setExam("")}>
                <span className="onb-opt-text">
                  <strong>Belum tahu</strong>
                  <span className="small muted">Lihat semua ujian nanti</span>
                </span>
              </button>
            </li>
          </ul>
        )}

        {step === "done" && L && level && (
          <div className="onb-plan">
            <h1 className="onb-plan-title">Rencana belajarmu</h1>
            <dl>
              <div>
                <dt>Bahasa</dt>
                <dd>
                  <Flag slug={L.slug} size={22} /> {L.name}
                </dd>
              </div>
              <div>
                <dt>Tujuan</dt>
                <dd>{why.map((w) => whyById[w].label).join(", ")}</dd>
              </div>
              <div>
                <dt>Mulai dari</dt>
                <dd>
                  Tingkat {levelById[level].start}
                  {levelById[level].start !== "A1" && " (unit sebelumnya tetap bisa dibuka)"}
                </dd>
              </div>
              <div>
                <dt>Fokus</dt>
                <dd>{skills.map((s) => skillById[s].label).join(", ")}</dd>
              </div>
              <div>
                <dt>Target harian</dt>
                <dd>
                  {GOALS.find((g) => g.xp === goal)?.label} · {goal} XP ({GOALS.find((g) => g.xp === goal)?.note})
                </dd>
              </div>
              {exam && (
                <div>
                  <dt>Ujian</dt>
                  <dd>{langExams.find((e) => e.id === exam)?.name}</dd>
                </div>
              )}
            </dl>
            {level !== "nol" && level !== "sedikit" && (
              <p className="small muted">
                Ingin lebih tepat? Setelah ini kamu bisa ikut{" "}
                <Link href={`/bahasa/${L.slug}/penempatan/`} onClick={() => finish()}>
                  tes penempatan
                </Link>{" "}
                singkat.
              </p>
            )}
          </div>
        )}
      </div>

      <div className="onb-foot">
        {step === "done" ? (
          <button type="button" className="btn btn-primary btn-lg onb-next" onClick={() => finish()} disabled={leaving}>
            Mulai belajar <ArrowRight size={20} aria-hidden />
          </button>
        ) : (
          <button type="button" className="btn btn-primary btn-lg onb-next" onClick={() => go(1)} disabled={!ok}>
            Lanjut <ArrowRight size={20} aria-hidden />
          </button>
        )}
      </div>
    </div>
  );
}

function Tick({ on }: { on: boolean }) {
  return (
    <span className="onb-tick" data-on={on || undefined} aria-hidden>
      {on && <Check size={14} strokeWidth={3} />}
    </span>
  );
}
