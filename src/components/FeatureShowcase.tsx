"use client";

import Link from "@/components/Link";
import { BookOpenText, Compass, Map, MessageSquareQuote, PenLine, Repeat } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useCurrentLang } from "@/lib/currentLang";

/** Bahasa yang punya latihan menulis huruf dengan urutan goresan. */
const STROKE_LANGS = new Set(["jepang", "korea", "mandarin", "arab", "rusia", "thai", "hindi"]);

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
        <b lang="ja">あ</b>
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
        <span>水</span>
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
  return (
    <ul className="feature-grid">
      {FEATURES.map((f) => {
        const Icon = f.icon;
        return (
          <li key={f.id}>
            <Link className="feature-card" href={f.href(slug)}>
              <span className="feature-sample">{f.sample}</span>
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
