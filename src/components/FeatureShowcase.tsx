"use client";

import Link from "@/components/Link";
import { useEffect, useRef, useState } from "react";
import { BookOpenText, Compass, Map, MessageSquareQuote, PenLine, Repeat } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useCurrentLang } from "@/lib/currentLang";

/** Bahasa yang punya latihan menulis huruf dengan urutan goresan. */
const STROKE_LANGS = new Set(["jepang", "korea", "mandarin", "arab", "rusia", "thai", "hindi"]);

/** Goresan huruf あ menurut urutan menulisnya (KanjiVG, lihat halaman Kredit). */
const A_STROKES = [
  "M31.01,33c0.88,0.88,2.75,1.82,5.25,1.75c8.62-0.25,20-2.12,29.5-4.25c1.51-0.34,4.62-0.88,6.62-0.5",
  "M49.76,17.62c0.88,1,1.82,3.26,1.38,5.25c-3.75,16.75-6.25,38.13-5.13,53.63c0.41,5.7,1.88,10.88,3.38,13.62",
  "M65.63,44.12c0.75,1.12,1.16,4.39,0.5,6.12c-4.62,12.26-11.24,23.76-25.37,35.76c-6.86,5.83-15.88,3.75-16.25-8.38c-0.34-10.87,13.38-23.12,32.38-26.74c12.42-2.37,27,1.38,30.5,12.75c4.05,13.18-3.76,26.37-20.88,30.49",
];

interface Feature {
  id: string;
  icon: LucideIcon;
  title: string;
  text: string;
  /** Contoh kecil yang membuat kartu tidak sekadar teks. */
  sample: React.ReactNode;
  href: (slug: string) => string;
}

const FEATURES: Feature[] = [
  {
    id: "jalur",
    icon: Map,
    title: "Jalur belajar",
    text: "Pelajaran 5 menit yang rasanya seperti main game. Dengar dan cocokkan dulu, lalu susun kalimatmu sendiri.",
    sample: (
      <span className="feat-path" aria-hidden>
        <i data-s="3" />
        <i data-s="2" />
        <i data-s="1" />
        <i />
      </span>
    ),
    href: (s) => `/bahasa/${s}/jalur/`,
  },
  {
    id: "kalimat",
    icon: MessageSquareQuote,
    title: "Kalimat nyata",
    text: "Ribuan kalimat asli dari penutur di Tatoeba, dipilih yang cocok dengan kosakata tiap unit. Kamu bisa menyusun kepingannya atau menebak artinya dari suara.",
    sample: (
      <span className="feat-chips" aria-hidden>
        <b lang="ja">お茶が</b>
        <b lang="ja">飲みたい</b>
        <b lang="ja" data-ghost="">です</b>
      </span>
    ),
    href: (s) => `/bahasa/${s}/kalimat/`,
  },
  {
    id: "tulis",
    icon: PenLine,
    title: "Menulis huruf",
    text: "Ikuti urutan goresan yang benar untuk kana, hangul, hanzi, hijaiyah, Kiril, Thai, dan Dewanagari.",
    sample: (
      <span className="feat-glyphs" aria-hidden>
        <b>
          <svg viewBox="0 0 109 109" width="44" height="44">
            {A_STROKES.map((d) => (
              <path key={d} d={d} pathLength={1} />
            ))}
          </svg>
        </b>
        <b lang="ko">한</b>
        <b lang="zh">字</b>
      </span>
    ),
    href: (s) => `/bahasa/${STROKE_LANGS.has(s) ? s : "jepang"}/huruf/tulis/`,
  },
  {
    id: "penempatan",
    icon: Compass,
    title: "Tes penempatan",
    text: "Sudah bisa sedikit? Jawab beberapa soal dan mulai dari unit yang pas untukmu.",
    sample: (
      <span className="feat-levels" aria-hidden>
        {["A1", "A2", "B1", "B2", "C1", "C2"].map((l, i) => (
          <b key={l} data-on={i === 2 ? "" : undefined}>
            {l}
          </b>
        ))}
      </span>
    ),
    href: (s) => `/bahasa/${s}/penempatan/`,
  },
  {
    id: "bacaan",
    icon: BookOpenText,
    title: "Bacaan dan dialog",
    text: "Cerita pendek dan percakapan di klinik, hotel, hingga rapat, lengkap dengan suara dan soal pemahaman.",
    sample: (
      <span className="feat-dialog" aria-hidden>
        <span>Ada kamar kosong?</span>
        <span>Ada, untuk berapa malam?</span>
      </span>
    ),
    href: (s) => `/bahasa/${s}/bacaan/`,
  },
  {
    id: "ulang",
    icon: Repeat,
    title: "Kartu hafalan dan ulangi kesalahan",
    text: "Kata yang sering keliru muncul lagi tepat sebelum kamu lupa. Jadwal ulangnya diatur otomatis.",
    sample: (
      <span className="feat-cards" aria-hidden>
        <span />
        <span />
        <span>
          <i lang="ja">水</i>
          <i>air</i>
        </span>
      </span>
    ),
    href: () => `/latihan/`,
  },
];

/**
 * Kartu fitur di beranda. Tautannya mengarah ke bahasa yang sedang dipelajari
 * (atau bahasa Jepang untuk pengunjung baru).
 */
export function FeatureShowcase({ names }: { names: Record<string, string> }) {
  const current = useCurrentLang();
  const slug = current && names[current] ? current : "jepang";
  const grid = useRef<HTMLUListElement>(null);
  // Contoh di tiap kartu diperagakan sekali saat terlihat, lalu diulang tiap kali disorot.
  const [plays, setPlays] = useState<Record<string, number>>({});
  const play = (id: string) => setPlays((p) => ({ ...p, [id]: (p[id] ?? 0) + 1 }));
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (!en.isIntersecting) continue;
          io.unobserve(en.target);
          play((en.target as HTMLElement).dataset.id!);
        }
      },
      { threshold: 0.7 },
    );
    grid.current?.querySelectorAll("li").forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);
  return (
    <ul className="feature-grid" ref={grid}>
      {FEATURES.map((f) => {
        const Icon = f.icon;
        return (
          <li key={f.id} data-id={f.id}>
            <Link className="feature-card" href={f.href(slug)} onMouseEnter={() => play(f.id)} onKeyUp={(e) => e.key === "Tab" && play(f.id)}>
              {/* Kunci baru memasang ulang contohnya, sehingga animasinya mulai dari awal. */}
              <span key={plays[f.id] ?? 0} className="feature-sample" data-play={plays[f.id] ? "" : undefined}>
                {f.sample}
              </span>
              <span className="feature-body">
                <span className="feature-title">
                  <Icon size={20} strokeWidth={2} aria-hidden />
                  {f.title}
                </span>
                <span className="small muted">{f.text}</span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
