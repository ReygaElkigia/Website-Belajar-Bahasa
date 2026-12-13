"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { BookOpen, Flame, GraduationCap, Heart, Languages, Layers, Pause, Play, Sparkles, Type, WifiOff, type LucideIcon } from "lucide-react";

/** Angka yang dihitung dari data situs di server (lihat app/mulai/page.tsx). */
export interface SiteStats {
  languages: number;
  exams: number;
  words: number;
  units: number;
}

interface Feature {
  icon: LucideIcon;
  /** Warna aksen kartu (ubin ikon, bilah waktu). */
  tone: string;
  title: string;
  text: string;
  /** Contoh singkat; hanya tampil di layar lebar. */
  chips: string[];
}

function features(s: SiteStats): Feature[] {
  return [
    {
      icon: Languages,
      tone: "#3f7bff",
      title: `${s.languages} bahasa dunia, A1 sampai C2`,
      text: `Jalur belajar bertahap hingga ${s.units} unit: dari salam pertama sampai bahasa kerja dan sastra.`,
      chips: ["Inggris", "Jepang", "Korea", "Mandarin", "Arab", "Jerman"],
    },
    {
      icon: Sparkles,
      tone: "#ff8a3d",
      title: "Pelajaran lima menit ala game",
      text: "Kartu bergambar, susun kalimat, dengar lalu pilih, dan ucapkan. Ada hati, combo, dan bintang.",
      chips: ["Kartu bergambar", "Susun kalimat", "Ucapkan"],
    },
    {
      icon: Type,
      tone: "#9b5cff",
      title: "Huruf dan cara baca",
      text: "Hiragana, katakana, kanji, hangul, aksara Arab, Thai, Devanagari, dan Sirilik, lengkap dengan urutan goresan.",
      chips: ["あ", "한", "ع", "ก", "अ", "Ж"],
    },
    {
      icon: GraduationCap,
      tone: "#e8476c",
      title: `${s.exams} latihan ujian seperti aslinya`,
      text: "Tampilan tes berbasis komputer: waktu berjalan, tanpa umpan balik per soal, pembahasan di akhir.",
      chips: ["IELTS", "PTE", "TOEFL", "JLPT", "HSK", "TOPIK", "DELF"],
    },
    {
      icon: BookOpen,
      tone: "#16a39a",
      title: "Kamus dengan suara penutur asli",
      text: `${s.words.toLocaleString("id-ID")} kata dan frasa dalam ${s.languages} bahasa. Cari dalam bahasa Indonesia, aksara asli, atau romanisasi.`,
      chips: ["Cara baca", "Rekaman asli", "Contoh kalimat"],
    },
    {
      icon: Layers,
      tone: "#f5b301",
      title: "Arena kartu hafalan",
      text: "Lima mode main: Klasik, Kilat 60 detik, Pasangkan, Dengar dan pilih, serta Bertahan. Pecahkan rekormu.",
      chips: ["Klasik", "Kilat 60 detik", "Bertahan"],
    },
    {
      icon: Flame,
      tone: "#ff5a3d",
      title: "Runtunan, XP, dan target harian",
      text: "Lihat progres tiap bahasa, kumpulkan lencana, dan jaga runtunan belajarmu setiap hari.",
      chips: ["Runtunan", "Lencana", "Target harian"],
    },
    {
      icon: Heart,
      tone: "#ff6fa8",
      title: "Ditemani Ikana",
      text: "Pemandu yang bersorak saat kamu benar, menyemangati saat keliru, dan senang dielus pelan.",
      chips: ["Sorakan", "Semangat", "Elus pelan"],
    },
    {
      icon: WifiOff,
      tone: "#4b5a78",
      title: "Tetap jalan tanpa internet",
      text: "Pasang Tutur di layar utama ponsel. Pelajaran yang sudah dibuka bisa diulang saat luring.",
      chips: ["Pasang di ponsel", "Luring"],
    },
  ];
}

/** Lama satu slide (ms). Bilah waktu di titik aktif berjalan selama ini. */
const INTERVAL = 5200;

/**
 * Slide fitur di halaman masuk: berganti sendiri dengan halus, berhenti saat
 * disorot atau difokus, bisa digeser di layar sentuh, dan ada tombol jeda.
 * Pergantian mengikuti akhir animasi bilah waktu, jadi jeda cukup menahan
 * animasinya. Pengguna yang memilih kurangi gerakan tidak diganti otomatis.
 */
export function FeatureSlides({ stats }: { stats: SiteStats }) {
  const [list] = useState(() => features(stats));
  const [i, setI] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [hold, setHold] = useState(false);
  const [paused, setPaused] = useState(false);
  const [calm, setCalm] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const n = list.length;

  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setCalm(m.matches);
    update();
    m.addEventListener("change", update);
    return () => m.removeEventListener("change", update);
  }, []);

  const go = useCallback(
    (to: number, d: 1 | -1) => {
      setDir(d);
      setI(((to % n) + n) % n);
    },
    [n],
  );
  const next = useCallback(() => go(i + 1, 1), [go, i]);
  const prev = useCallback(() => go(i - 1, -1), [go, i]);

  const running = !calm && !paused && !hold;

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  };
  const onDown = (e: PointerEvent) => {
    if (e.pointerType === "mouse") return;
    touch.current = { x: e.clientX, y: e.clientY };
  };
  const onUp = (e: PointerEvent) => {
    const t = touch.current;
    touch.current = null;
    if (!t) return;
    const dx = e.clientX - t.x;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - t.y)) (dx < 0 ? next : prev)();
  };

  return (
    <section
      className="feat"
      aria-roledescription="carousel"
      aria-label="Fitur Tutur"
      tabIndex={0}
      onKeyDown={onKey}
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setHold(false);
      }}
      onPointerDown={onDown}
      onPointerUp={onUp}
      onPointerCancel={() => (touch.current = null)}
      data-dir={dir === 1 ? "next" : "prev"}
    >
      <div className="feat-track" aria-live={running ? "off" : "polite"}>
        {list.map((f, k) => {
          const Icon = f.icon;
          const pos = k === i ? "on" : k === (i - dir + n) % n ? "out" : "off";
          return (
            <article
              key={f.title}
              className="feat-slide"
              data-pos={pos}
              aria-roledescription="slide"
              aria-label={`${k + 1} dari ${n}: ${f.title}`}
              aria-hidden={k !== i}
              style={{ "--tone": f.tone } as CSSProperties}
            >
              <span className="feat-icon" aria-hidden>
                <Icon size={26} strokeWidth={2.2} />
              </span>
              <div className="feat-body">
                <h2 className="feat-title">{f.title}</h2>
                <p className="feat-text">{f.text}</p>
                <ul className="feat-chips" aria-label="Contoh">
                  {f.chips.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>

      <div className="feat-nav">
        <div className="feat-dots" role="group" aria-label="Pilih fitur">
          {list.map((f, k) => (
            <button
              key={f.title}
              type="button"
              className="feat-dot"
              aria-label={`Fitur ${k + 1}: ${f.title}`}
              aria-current={k === i ? "true" : undefined}
              onClick={() => go(k, k >= i ? 1 : -1)}
              style={{ "--tone": f.tone, "--dur": `${INTERVAL}ms` } as CSSProperties}
            >
              {k === i && (
                <i
                  key={`${i}-${calm}`}
                  data-run={running || undefined}
                  data-still={calm || undefined}
                  onAnimationEnd={() => !calm && next()}
                />
              )}
            </button>
          ))}
        </div>
        {!calm && (
          <button
            type="button"
            className="feat-pause"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Putar slide fitur" : "Jeda slide fitur"}
          >
            {paused ? <Play size={14} aria-hidden /> : <Pause size={14} aria-hidden />}
          </button>
        )}
      </div>
    </section>
  );
}
