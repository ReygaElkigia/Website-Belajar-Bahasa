"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import Link from "@/components/Link";
import { Flag } from "@/components/Flag";
import { MorphText } from "@/components/fx/Morph";
import { useFlip } from "@/components/dictionary/useFlip";
import { useCurrentLang } from "@/lib/currentLang";
import { fold } from "@/lib/fold";
import { getProfile } from "@/lib/profile";
import { getProgress, useProgress } from "@/lib/progress";
import { ExamBest } from "./ExamBest";

export const TIERS = ["Dasar", "Menengah", "Mahir"] as const;
export type Tier = (typeof TIERS)[number];

export interface ExamItem {
  id: string;
  name: string;
  org: string;
  level: string;
  count: number;
  parts: string[];
  tiers: Tier[];
}

export interface ExamGroup {
  slug: string;
  name: string;
  /** Ringkasan nama ujian di kepala kelompok. */
  families: string;
  items: ExamItem[];
}

function Card({ e, flag }: { e: ExamItem; flag?: string }) {
  return (
    <Link href={`/ujian/${e.id}/`} className="exam-card">
      <h3>
        {flag && <Flag slug={flag} size={22} />}
        <MorphText name={`ujian-${e.id}`}>{e.name}</MorphText>
      </h3>
      <span className="small muted">{e.org}</span>
      <span className="row" style={{ gap: 8, marginTop: 4 }}>
        <span className="level">{e.level}</span>
        <span className="level">{e.count} soal latihan</span>
      </span>
      <ExamBest id={e.id} parts={e.parts} />
    </Link>
  );
}

/**
 * Daftar ujian: satu kelompok terlipat per bahasa, atau satu daftar kartu saat
 * dicari dan disaring. Bahasa yang sedang dipelajari (profil, progres, atau
 * ujian yang pernah dicoba) dibuka otomatis; tautan #ujian-slug tetap berlaku.
 */
export function ExamFinder({ groups }: { groups: ExamGroup[] }) {
  const [q, setQ] = useState("");
  const [tier, setTier] = useState<Tier | null>(null);
  const [tried, setTried] = useState(false);
  const [open, setOpen] = useState<Set<string>>(new Set());
  const { exams: done } = useProgress();
  const current = useCurrentLang();
  const hasTried = groups.some((g) => g.items.some((e) => done[e.id]));

  useEffect(() => {
    const mine = new Set<string>();
    const prof = getProfile();
    if (prof && !prof.skipped) mine.add(prof.lang);
    const p = getProgress();
    for (const slug of [...Object.keys(p.path), ...Object.keys(p.done), ...Object.keys(p.cards)]) mine.add(slug);
    for (const g of groups) if (g.items.some((e) => p.exams[e.id])) mine.add(g.slug);
    const hash = decodeURIComponent(location.hash.slice(1));
    const first = groups.filter((g) => mine.has(g.slug) || hash === `ujian-${g.slug}`).map((g) => g.slug);
    setOpen(new Set(first.length ? first : [groups[0].slug]));
    // Menunggu kelompoknya terbuka supaya letaknya sudah benar.
    if (hash) window.setTimeout(() => document.getElementById(hash)?.scrollIntoView({ block: "start" }), 0);
  }, [groups]);

  const filtering = !!q.trim() || !!tier || tried;
  const hits = useMemo(() => {
    const words = fold(q).split(/\s+/).filter(Boolean);
    // Bahasa yang sedang dipelajari tampil lebih dulu.
    const order = [...groups].sort((a, b) => Number(b.slug === current) - Number(a.slug === current));
    return order.flatMap((g) =>
      g.items
        .filter((e) => {
          const hay = fold(`${e.name} ${e.org} ${e.level} bahasa ${g.name}`);
          return words.every((w) => hay.includes(w)) && (!tier || e.tiers.includes(tier)) && (!tried || done[e.id]);
        })
        .map((e) => ({ e, slug: g.slug })),
    );
  }, [groups, q, tier, tried, done, current]);
  const grid = useRef<HTMLDivElement>(null);
  useFlip(grid, hits);

  return (
    <>
      <form role="search" className="exam-find" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="ujian-q" className="sr-only">
          Cari ujian
        </label>
        <div className="search">
          <Search size={20} strokeWidth={1.75} aria-hidden />
          <input id="ujian-q" type="search" autoComplete="off" placeholder="Cari ujian: JLPT, IELTS, bahasa Prancis" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <div className="exam-chips" role="group" aria-label="Saring ujian">
          {TIERS.map((t) => (
            <button key={t} type="button" className="chip" aria-pressed={tier === t} onClick={() => setTier(tier === t ? null : t)}>
              <span className="tier-bars" data-n={TIERS.indexOf(t) + 1} aria-hidden>
                <i />
                <i />
                <i />
              </span>
              {t}
            </button>
          ))}
          {hasTried && (
            <button type="button" className="chip" aria-pressed={tried} onClick={() => setTried(!tried)}>
              Pernah dicoba
            </button>
          )}
        </div>
      </form>

      <p className="small muted" role="status" hidden={!filtering}>
        {filtering && (hits.length ? `${hits.length} ujian cocok` : "")}
      </p>

      {filtering ? (
        hits.length ? (
          <div ref={grid} className="exam-card-grid">
            {hits.map(({ e, slug }) => (
              <div key={e.id} data-key={e.id} className="exam-hit">
                <Card e={e} flag={slug} />
              </div>
            ))}
          </div>
        ) : (
          <div className="empty">
            <h3>Tidak ada ujian yang cocok</h3>
            <p className="muted small">Coba nama ujian atau nama bahasanya, atau hapus saringannya.</p>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => {
                setQ("");
                setTier(null);
                setTried(false);
              }}
            >
              Tampilkan semua ujian
            </button>
          </div>
        )
      ) : (
        groups.map((g) => (
          <details
            key={g.slug}
            className="exam-lang"
            // Skrip di halaman ujian sudah membuka kelompok yang sesuai sebelum React siap.
            suppressHydrationWarning
            id={`ujian-${g.slug}`}
            open={open.has(g.slug)}
            onToggle={(ev) => {
              const on = ev.currentTarget.open;
              setOpen((s) => {
                if (s.has(g.slug) === on) return s;
                const next = new Set(s);
                if (on) next.add(g.slug);
                else next.delete(g.slug);
                return next;
              });
            }}
          >
            <summary>
              <Flag slug={g.slug} size={28} />
              <span className="exam-lang-name">
                <strong>Bahasa {g.name}</strong>
                <span className="small muted">
                  {g.items.length} ujian · {g.families}
                </span>
              </span>
              <ChevronDown size={20} className="exam-lang-chev" aria-hidden />
            </summary>
            <div className="exam-card-grid">
              {g.items.map((e) => (
                <Card key={e.id} e={e} />
              ))}
            </div>
          </details>
        ))
      )}
    </>
  );
}
