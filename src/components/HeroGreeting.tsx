"use client";

import { calm } from "@/components/lesson/lessonFx";
import Link from "@/components/Link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Play, Volume2 } from "lucide-react";
import { speak } from "@/lib/speech";
import { useCurrentLang } from "@/lib/currentLang";
import { unitsDone, useProgress } from "@/lib/progress";
import { themeFor, themeVars } from "@/data/themes";
import { Particles } from "./anime/Particles";
import { Mascot } from "./mascot/Mascot";
import { Flag } from "@/components/Flag";
import { SceneBackdrop } from "./anime/SceneBackdrop";

export interface Greeting {
  slug: string;
  name: string;
  native: string;
  tts: string;
  dir: "ltr" | "rtl";
  word: string;
  roman?: string;
}

export interface HeroStat {
  value: string;
  label: string;
}

const INTERVAL = 4200;

/** Perkiraan lebar kata dalam satuan em: aksara CJK dan hangul selebar 1em, huruf lain sekitar 0,62em. */
function wordWidth(word: string) {
  let w = 0;
  for (const ch of word) w += /[　-鿿가-힯豈-﫿]/.test(ch) ? 1 : 0.62;
  return Math.max(2.4, w);
}

/**
 * Hero beranda: judul dan tombol mulai di satu sisi, sapaan dalam balon kata di
 * sisi lain, di atas pemandangan anime yang berganti mengikuti bahasanya.
 *
 * Tombol utama tidak ikut berganti bersama sapaan:
 * - pengunjung yang pernah belajar melihat "Lanjutkan bahasa X" beserta progresnya;
 * - pengunjung baru melihat "Pilih bahasa", yang menjadi "Mulai bahasa X" setelah
 *   ia mengetuk salah satu bahasa.
 */
export function HeroGreeting({
  items,
  title,
  lead,
  stats = [],
  totalUnits = 32,
}: {
  items: Greeting[];
  title: string;
  lead: string;
  stats?: HeroStat[];
  totalUnits?: number;
}) {
  // Indeks bahasa saat ini dan sebelumnya, agar pemandangan bisa memudar silang.
  const [{ i, prev }, setPos] = useState({ i: 1, prev: 1 });
  const [auto, setAuto] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const tabs = useRef<HTMLUListElement>(null);
  const current = useCurrentLang();
  const progress = useProgress();

  // Di layar sempit deretan bahasa bisa digeser; jaga bahasa aktif tetap terlihat tanpa menggulir halaman.
  useEffect(() => {
    const box = tabs.current;
    const el = box?.children[i] as HTMLElement | undefined;
    if (box && el && box.scrollWidth > box.clientWidth) {
      box.scrollTo({ left: el.offsetLeft - box.clientWidth / 2 + el.clientWidth / 2, behavior: calm() ? "auto" : "smooth" });
    }
  }, [i]);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    setAuto(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  // Pengunjung lama: sapaan pertama memakai bahasa yang sedang ia pelajari.
  useEffect(() => {
    if (!current) return;
    const idx = items.findIndex((x) => x.slug === current);
    if (idx >= 0) setPos({ i: idx, prev: idx });
  }, [current, items]);

  const go = (next: number) => setPos((p) => ({ i: next, prev: p.i }));

  useEffect(() => {
    if (!auto) return;
    timer.current = window.setInterval(() => {
      setPos((p) => ({ i: (p.i + 1) % items.length, prev: p.i }));
    }, INTERVAL);
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [auto, items.length]);

  const g = items[i];
  const t = themeFor(g.slug);
  const pt = themeFor(items[prev].slug);

  // Pemandangan sebelumnya dibuang begitu pudar silang (1,1 detik) selesai.
  const [fading, setFading] = useState(false);
  useEffect(() => {
    if (prev === i) return;
    setFading(true);
    const t = window.setTimeout(() => setFading(false), 1200);
    return () => window.clearTimeout(t);
  }, [i, prev]);

  const say = (idx: number) => {
    const item = items[idx];
    if (idx !== i) go(idx);
    setAuto(false);
    const ok = speak(item.word, item.tts, { onEnd: () => setSpeaking(false) });
    if (ok) setSpeaking(true);
  };

  // Tombol selalu memakai bahasa yang sedang tampil di sapaan, termasuk saat
  // sapaan berganti sendiri. Pengunjung lama mulai dari bahasa yang sedang
  // ia pelajari (lihat efek di atas), lalu tombolnya mengikuti pergantian.
  const target: Greeting | undefined = g;
  const done = target ? unitsDone(progress, target.slug).length : 0;
  const started = !!target && (target.slug === current || done > 0);

  // "bahasa" disembunyikan di layar sempit agar tombol tetap satu baris.
  let primary: { href: string; label: React.ReactNode; slug?: string };
  let secondary: { href: string; label: string };
  if (target) {
    primary = {
      href: `/bahasa/${target.slug}/jalur/`,
      label: (
        <>
          {started ? "Lanjutkan" : "Mulai"} <span className="hide-narrow">bahasa&nbsp;</span>
          {target.name}
        </>
      ),
      slug: target.slug,
    };
    secondary = started
      ? { href: "/#bahasa", label: "Ganti bahasa" }
      : { href: `/bahasa/${target.slug}/penempatan/`, label: "Sudah bisa? Tes penempatan" };
  } else {
    primary = { href: "/#bahasa", label: "Pilih bahasa dan mulai" };
    secondary = { href: "/kamus/", label: "Cari di kamus" };
  }

  return (
    <section className="anime-hero home-hero themed" style={themeVars(t)} aria-label="Beranda Tutur">
      {/* Pemandangan beranda berganti tiap beberapa detik, jadi cukup satu SVG
          diam (tanpa lapisan 3D). Pemandangan lama hanya ada selama pudar silang. */}
      <div style={{ position: "absolute", inset: 0 }}>
        <div className="scene-stack">
          {fading && pt.id !== t.id && (
            <div key={`p-${pt.id}`}>
              <SceneBackdrop theme={pt} id={`home-prev-${pt.id}`} still art />
            </div>
          )}
          <div key={`c-${t.id}`} className="scene-fade">
            <SceneBackdrop theme={t} id={`home-${t.id}`} still art />
          </div>
        </div>
        <Particles key={t.id} kind={t.particle} seed={i + 5} density={0.6} />
      </div>

      <div className="wrap home-hero-inner">
        <div className="home-hero-copy">
          <h1>{title}</h1>
          <p className="lead">{lead}</p>
          <div className="btn-row mt-4">
            <Link className="btn btn-primary btn-lg hero-cta" href={primary.href}>
              {primary.slug && <Flag slug={primary.slug} size={20} />}
              <span>{primary.label}</span>
              <ArrowRight size={18} strokeWidth={2.25} aria-hidden />
            </Link>
            <Link className="btn btn-lg" href={secondary.href}>
              {secondary.label}
            </Link>
          </div>
          {started && (
            <p className="hero-progress small">
              <span className="hero-progress-bar" aria-hidden>
                <span style={{ width: `${Math.min(100, (done / Math.max(1, totalUnits)) * 100)}%` }} />
              </span>
              {done > 0 ? `${done} dari ${totalUnits} unit selesai` : `Unit pertama menunggumu`}
            </p>
          )}
          <dl className="hero-stats">
            {stats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-greet">
          <div className="hero-speaker">
            <Mascot mood={speaking ? "cheer" : "happy"} size={120} live className="hero-mascot" title="Ikana, maskot Tutur, sedang menyapa" />
            <div className="bubble">
              <button
                key={g.slug}
                type="button"
                className="hero-say word-in"
                lang={g.tts}
                dir={g.dir}
                style={{ "--w": wordWidth(g.word) } as React.CSSProperties}
                onClick={() => say(i)}
                aria-label={`${g.word}. Ketuk untuk mendengar pelafalannya`}
              >
                {g.word}
              </button>
              <button type="button" className="speak speak-lg" data-playing={speaking} onClick={() => say(i)} aria-label={`Dengarkan ${g.word}`}>
                <Volume2 size={24} strokeWidth={2} aria-hidden />
              </button>
            </div>
          </div>
          <div className="hero-meta" aria-live="polite">
            <span className="hero-chip">
              <span className="hide-narrow">Halo dalam bahasa </span>
              {g.name}
            </span>
            {g.roman && (
              <span className="hero-chip" style={{ fontStyle: "italic" }}>
                {g.roman}
              </span>
            )}
            <button
              type="button"
              className="speak"
              onClick={() => setAuto((a) => !a)}
              aria-label={auto ? "Jeda pergantian bahasa" : "Lanjutkan pergantian bahasa"}
              title={auto ? "Jeda" : "Putar"}
            >
              {auto ? <Pause size={16} strokeWidth={2} /> : <Play size={16} strokeWidth={2} />}
            </button>
          </div>
        </div>

        <ul ref={tabs} className="hero-tabs anime" aria-label="Pilih bahasa">
          {items.map((it, idx) => (
            <li key={it.slug}>
              <button type="button" lang={it.tts} aria-pressed={idx === i} onClick={() => say(idx)}>
                <Flag slug={it.slug} size={18} />
                {it.native}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
