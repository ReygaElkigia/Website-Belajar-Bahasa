"use client";

import Link from "@/components/Link";
import { useEffect, useState } from "react";
import {
  BookOpen,
  Brain,
  Briefcase,
  Clapperboard,
  FileCheck,
  Headphones,
  Layers,
  Mic,
  PenLine,
  Pencil,
  Plane,
  Play,
  Puzzle,
  Type,
  Users,
} from "lucide-react";
import { Flag } from "@/components/Flag";
import { useProfile } from "@/lib/profile";
import { useAccount } from "@/lib/account";
import { PASS, today, useProgress } from "@/lib/progress";
import { unitsFor } from "@/data/curriculum";
import { pathDefs } from "@/lib/lessons";
import { trackOf } from "@/lib/trackMode";
import { levelById, skillById, whyById, type Skill, type Why } from "@/data/onboarding";

export interface ForYouLang {
  slug: string;
  name: string;
  kerja: boolean;
  menulis: boolean;
  tonton: boolean;
}

interface Rec {
  href: string;
  title: string;
  reason: string;
  icon: React.ComponentType<{ size?: number }>;
}

const TRAVEL_UNITS = ["makan", "arah", "transportasi", "belanja"];

/** Rekomendasi dari tujuan dan fokus belajar, paling banyak empat, tanpa tautan ganda. */
function recommend(
  l: ForYouLang,
  why: Why[],
  skills: Skill[],
  exam: { id: string; name: string } | null,
  done: Record<string, number>,
  /** Unit yang sudah ditawarkan lewat tombol utama, agar tidak muncul dua kali. */
  current?: string,
): Rec[] {
  const b = `/bahasa/${l.slug}`;
  const out: Rec[] = [];
  const add = (r: Rec | null) => {
    if (r && !out.some((x) => x.href === r.href)) out.push(r);
  };
  const units = unitsFor(l.slug);
  for (const w of why) {
    const reason = `Untuk ${whyById[w].short}`;
    if (w === "jalan") {
      const u = units.find((x) => TRAVEL_UNITS.includes(x.id) && x.id !== current && (done[x.id] ?? 0) < PASS);
      if (u) add({ href: `${b}/${u.id}/`, title: `Unit ${u.title}`, reason, icon: Plane });
    } else if (w === "kerja") {
      add(l.kerja ? { href: `${b}/kerja/`, title: "Latihan bahasa kerja", reason, icon: Briefcase } : { href: `${b}/kegiatan/`, title: "Unit Pekerjaan dan kegiatan", reason, icon: Briefcase });
    } else if (w === "studi") {
      add({ href: `${b}/bacaan/`, title: "Bacaan bertingkat", reason, icon: BookOpen });
    } else if (w === "ujian") {
      add(exam ? { href: `/ujian/${exam.id}/`, title: `Latihan ${exam.name}`, reason, icon: FileCheck } : { href: `${b}/ujian/`, title: "Latihan ujian resmi", reason, icon: FileCheck });
    } else if (w === "budaya") {
      add(l.tonton ? { href: `${b}/tonton/`, title: "Tonton dan pahami", reason, icon: Clapperboard } : { href: "/video/", title: "Video penutur asli", reason, icon: Clapperboard });
    } else if (w === "keluarga") {
      add({ href: `${b}/kalimat/`, title: "Kalimat sehari-hari", reason, icon: Users });
    } else if (w === "otak") {
      add({ href: `/latihan/?bahasa=${l.slug}`, title: "Arena kartu hafalan", reason, icon: Brain });
    }
  }
  for (const s of skills) {
    const reason = `Fokus ${skillById[s].label.toLowerCase()}`;
    if (s === "bicara") add({ href: `${b}/kalimat/`, title: "Latihan kalimat bersuara", reason, icon: Mic });
    else if (s === "dengar") add(l.tonton ? { href: `${b}/tonton/`, title: "Tonton dan pahami", reason, icon: Headphones } : { href: "/video/", title: "Video penutur asli", reason, icon: Headphones });
    else if (s === "baca") add({ href: `${b}/bacaan/`, title: "Bacaan bertingkat", reason, icon: BookOpen });
    else if (s === "tulis") add(l.menulis ? { href: `${b}/menulis/`, title: "Latihan menulis", reason, icon: PenLine } : { href: `${b}/huruf/`, title: "Latihan menulis huruf", reason, icon: PenLine });
    else if (s === "huruf") add({ href: `${b}/huruf/`, title: "Kenali hurufnya", reason, icon: Type });
    else if (s === "kosakata") add({ href: `/latihan/?bahasa=${l.slug}`, title: "Arena kartu hafalan", reason, icon: Layers });
    else if (s === "tata") add({ href: `${b}/tata-bahasa/`, title: "Tata bahasa", reason, icon: Puzzle });
  }
  return out.slice(0, 4);
}

/** Bagian pembuka beranda yang disusun dari jawaban pertanyaan perkenalan. */
export function ForYou({ languages, examNames }: { languages: ForYouLang[]; examNames: Record<string, string> }) {
  const profile = useProfile();
  const acct = useAccount();
  const p = useProgress();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted || !profile || profile.skipped) return null;
  const l = languages.find((x) => x.slug === profile.lang);
  if (!l) return null;

  const units = unitsFor(l.slug);
  const results = p.path[l.slug] ?? {};
  // Pelajaran menurut jalur yang dipilih di halaman Jalur (Akademik atau Cepat bicara).
  const flat = units.flatMap((u, ui) => pathDefs(u.id, trackOf(l.slug)).map((d) => ({ u, ui, d })));
  const placed = p.placed?.[l.slug];
  const startIdx = Math.max(0, placed ? flat.findIndex((f) => f.u.id === placed) : 0);
  // Lanjutkan dari pelajaran terjauh yang sudah dikerjakan, seperti Jalur: pelajaran yang terlewat (mis. Pengantar unit lama) tidak menarik mundur.
  const furthest = flat.reduce((m, f, k) => (results[f.d.key] ? k : m), -1);
  const from = Math.max(startIdx, furthest + 1);
  const next = flat.find((f, k) => k >= from && !results[f.d.key]) ?? flat.find((f) => !results[f.d.key]);
  const fresh = !Object.keys(results).length;
  const todayXp = p.xpDays[today()] ?? 0;
  const pct = Math.min(100, Math.round((todayXp / p.goal) * 100));
  const exam = profile.exam && examNames[profile.exam] ? { id: profile.exam, name: examNames[profile.exam] } : null;
  const recs = recommend(l, profile.why, profile.skills, exam, p.done[l.slug] ?? {}, next?.u.id);
  const name = acct.account && acct.account.kind !== "guest" ? acct.account.name : "";

  return (
    <section className="foryou" aria-labelledby="foryou-title">
      <div className="wrap">
        <div className="foryou-card">
          <div className="foryou-head">
            <Flag slug={l.slug} size={44} />
            <div className="foryou-hello">
              <p className="small muted">Rencana belajarmu</p>
              <h2 id="foryou-title">
                {name ? `Halo, ${name}! ` : ""}
                {fresh ? `Ayo mulai bahasa ${l.name}.` : `Lanjut bahasa ${l.name}?`}
              </h2>
            </div>
            <Link href="/mulai/kenalan/" className="foryou-edit small">
              <Pencil size={14} aria-hidden /> Ubah
            </Link>
          </div>
          <ul className="foryou-chips" aria-label="Ringkasan rencana">
            {profile.why.slice(0, 2).map((w) => (
              <li key={w}>Untuk {whyById[w].short}</li>
            ))}
            <li>Mulai {levelById[profile.level].start}</li>
            <li>Target {p.goal} XP/hari</li>
          </ul>

          <div className="foryou-main">
            {next ? (
              <Link className="btn btn-primary btn-lg foryou-go" href={`/bahasa/${l.slug}/pelajaran/?u=${next.u.id}&l=${next.d.n}`}>
                <Play size={20} aria-hidden />
                <span>
                  <span className="foryou-go-label">{fresh ? "Mulai pelajaran pertama" : "Lanjutkan pelajaran"}</span>
                  <span className="foryou-go-sub">
                    Unit {next.ui + 1}: {next.u.title} · {next.d.title}
                  </span>
                </span>
              </Link>
            ) : (
              <Link className="btn btn-lg foryou-go" href={`/bahasa/${l.slug}/jalur/`}>
                Semua pelajaran selesai. Lihat jalur
              </Link>
            )}
            <div className="foryou-goal" aria-label={`Hari ini ${todayXp} dari ${p.goal} XP`}>
              <span className="small">
                Hari ini <b>{todayXp}</b>/{p.goal} XP
              </span>
              <span className="foryou-goal-bar" aria-hidden>
                <i style={{ width: `${pct}%` }} />
              </span>
            </div>
          </div>

          {recs.length > 0 && (
            <ul className="foryou-recs" aria-label="Disarankan untukmu">
              {recs.map((r) => {
                const Icon = r.icon;
                return (
                  <li key={r.href}>
                    <Link href={r.href} className="foryou-rec">
                      <span className="foryou-rec-icon" aria-hidden>
                        <Icon size={20} />
                      </span>
                      <span className="foryou-rec-text">
                        <strong>{r.title}</strong>
                        <span className="tiny muted">{r.reason}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
