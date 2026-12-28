"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { BookOpen, ChevronRight, FileText, GraduationCap, Layers, Search, X, type LucideIcon } from "lucide-react";
import Link from "@/components/Link";
import { Flag } from "@/components/Flag";
import { UnitIcon } from "@/components/UnitIcon";
import { chatHref } from "@/components/AppShell";
import { concepts, unitsFor } from "@/data/curriculum";
import { slugFromPath, useCurrentLang, type LangMeta } from "@/lib/currentLang";
import { fold } from "@/lib/fold";
import { loadLexicon, type Lexicon } from "@/lib/lexicon";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

interface Row {
  href: string;
  label: string;
  /** Keterangan di kanan: tingkat, bahasa, atau arti kata. */
  hint?: string;
  hintLang?: string;
  mark: React.ReactNode;
  /** Kata lain yang juga cocok, sudah dilipat (lihat fold). */
  keys: string[];
}

interface Group {
  title: string;
  rows: Row[];
}

interface ExamRef {
  id: string;
  name: string;
  lang: string;
  level: string;
}

let examCache: Promise<ExamRef[]> | null = null;
const loadExams = () => {
  examCache ??= fetch(`${BASE}/data/ujian.json`).then((r) => {
    if (!r.ok) throw new Error(String(r.status));
    return r.json() as Promise<ExamRef[]>;
  });
  examCache.catch(() => (examCache = null));
  return examCache;
};

const icon = (I: LucideIcon) => <I size={20} strokeWidth={2} aria-hidden />;

function pageRows(slug: string | null, name?: string): Row[] {
  const row = (href: string, label: string, words = "", hint?: string): Row => ({
    href,
    label,
    hint,
    mark: icon(FileText),
    keys: [label, ...words.split(" ")].map(fold).filter(Boolean),
  });
  const b = slug ? `/bahasa/${slug}` : "";
  return [
    ...(slug
      ? [
          row(`${b}/jalur/`, "Jalur belajar", "belajar pelajaran lanjut mulai", name),
          row(`${b}/harian/`, "Tugas harian", "daily misi hari ini", name),
          row(chatHref(slug), "Ngobrol dengan Ikana", "tanya jawab chat bicara", name),
          row(`${b}/huruf/`, "Huruf", "aksara alfabet menulis", name),
          row(`${b}/kosakata/`, "Kosakata", "kata daftar", name),
          row(`${b}/kalimat/`, "Kalimat nyata", "susun dengar", name),
          row(`${b}/tata-bahasa/`, "Tata bahasa", "grammar", name),
          row(`${b}/bacaan/`, "Bacaan dan dialog", "baca cerita percakapan", name),
          row(`${b}/penempatan/`, "Tes penempatan", "level tingkat", name),
          row(`${b}/game/`, "Mini game", "main permainan", name),
        ]
      : [row("/#bahasa", "Pilih bahasa", "mulai belajar"), row("/tanya-jawab/", "Ngobrol dengan Ikana", "tanya jawab chat")]),
    row("/latihan/", "Arena kartu hafalan", "latihan flashcard ulang"),
    row("/ujian/", "Semua ujian", "tes sertifikat"),
    row("/kamus/", "Kamus", "arti terjemah kata"),
    row("/progres/", "Progres", "statistik lencana runtunan xp"),
    row("/peringkat/", "Balapan mingguan", "papan peringkat leaderboard rekor xp"),
    row("/video/", "Video pilihan", "tonton"),
    row("/tuu/", "Kenalan dengan Ikana", "maskot"),
    row("/langganan/", "Langganan Premium", "akun profil bayar harga"),
    row("/", "Beranda", "home dashboard"),
  ];
}

function rank(keys: string[], q: string) {
  let best = 0;
  for (const k of keys) {
    if (k === q) return 4;
    if (k.startsWith(q)) best = Math.max(best, 3);
    else if (k.includes(` ${q}`)) best = Math.max(best, 2);
    else if (q.length > 2 && k.includes(q)) best = Math.max(best, 1);
  }
  return best;
}

export function QuickSearch({ langs, path, onClose }: { langs: LangMeta[]; path: string; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [exams, setExams] = useState<ExamRef[]>([]);
  const [lex, setLex] = useState<Lexicon | null>(null);
  const stored = useCurrentLang();
  const lang = langs.find((l) => l.slug === slugFromPath(path)) ?? langs.find((l) => l.slug === stored) ?? null;

  useEffect(() => {
    const d = dialog.current;
    if (d && !d.open) d.showModal();
  }, []);

  // Tanpa jaringan, halaman dan unit tetap bisa dicari; ujian dan arti kata menyusul bila ada.
  useEffect(() => {
    let on = true;
    loadExams().then((x) => on && setExams(x), () => {});
    if (lang) loadLexicon(lang.slug).then((x) => on && setLex(x), () => {});
    return () => {
      on = false;
    };
  }, [lang]);

  const index = useMemo<Group[]>(() => {
    const nameOf = (s: string) => langs.find((l) => l.slug === s)?.name ?? "";
    return [
      { title: "Halaman", rows: pageRows(lang?.slug ?? null, lang?.name) },
      {
        title: "Kamus",
        rows: concepts.map((c) => {
          const t = lex?.vocab[c.id];
          return {
            href: `/kamus/${c.id}/`,
            label: c.word,
            hint: t?.word,
            hintLang: lang?.tts,
            mark: icon(BookOpen),
            keys: [c.word, t?.word, t?.roman].filter((s) => s !== undefined).map(fold),
          };
        }),
      },
      {
        title: lang ? `Unit bahasa ${lang.name}` : "Unit",
        rows: lang
          ? unitsFor(lang.slug).map((u) => ({
              href: `/bahasa/${lang.slug}/${u.id}/`,
              label: u.title,
              hint: u.level,
              mark: <UnitIcon id={u.id} size={20} />,
              keys: [fold(u.title), fold(u.summary), fold(u.level)],
            }))
          : [],
      },
      {
        title: "Bahasa",
        rows: langs.map((l) => ({
          href: `/bahasa/${l.slug}/`,
          label: `Bahasa ${l.name}`,
          hint: l.native,
          hintLang: l.tts,
          mark: <Flag slug={l.slug} size={24} />,
          keys: [fold(l.name), fold(l.native), fold(`bahasa ${l.name}`)],
        })),
      },
      {
        title: "Ujian",
        rows: exams.map((e) => ({
          href: `/ujian/${e.id}/`,
          label: e.name,
          hint: nameOf(e.lang),
          mark: icon(GraduationCap),
          keys: [fold(e.name), fold(nameOf(e.lang))],
        })),
      },
    ];
  }, [langs, lang, lex, exams]);

  const q = fold(query);
  const groups = useMemo<Group[]>(() => {
    if (!q) return [{ title: lang ? `Bahasa ${lang.name}` : "Halaman", rows: index[0].rows.slice(0, 7).map((r) => ({ ...r, hint: undefined })) }];
    return index
      .map((g) => {
        const hits = g.rows
          .map((r) => ({ r, s: rank(r.keys, q) }))
          .filter((x) => x.s)
          .sort((a, b) => b.s - a.s || a.r.label.length - b.r.label.length);
        return { title: g.title, rows: hits.slice(0, 5).map((x) => x.r), top: hits[0]?.s ?? 0 };
      })
      .filter((g) => g.rows.length)
      .sort((a, b) => b.top - a.top);
  }, [q, index, lang]);

  const flat = groups.flatMap((g) => g.rows);
  const at = Math.min(active, Math.max(0, flat.length - 1));

  useEffect(() => {
    list.current?.querySelector(`#cari-${at}`)?.scrollIntoView({ block: "nearest" });
  }, [at, q]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (flat.length) setActive((at + (e.key === "ArrowDown" ? 1 : -1) + flat.length) % flat.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      // Tanpa hasil, Enter meneruskan kata itu ke kamus.
      list.current?.querySelector<HTMLAnchorElement>(flat.length ? `#cari-${at}` : "a")?.click();
    }
  };

  let n = -1;
  return (
    <dialog
      ref={dialog}
      className="qs"
      aria-label="Cari di Tutur"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) dialog.current?.close();
      }}
    >
      <div className="qs-box">
        <div className="qs-field">
          <Search size={22} aria-hidden />
          <input
            autoFocus
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="cari-hasil"
            aria-activedescendant={flat.length ? `cari-${at}` : undefined}
            aria-label="Cari halaman, kata, unit, atau ujian"
            placeholder="Cari halaman, kata, unit, ujian"
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="go"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onKey}
          />
          <button type="button" className="icon-btn" onClick={() => dialog.current?.close()} aria-label="Tutup pencarian">
            <X size={20} aria-hidden />
          </button>
        </div>

        <div ref={list} className="qs-list" id="cari-hasil" role="listbox" aria-label="Hasil pencarian">
          {groups.map((g) => (
            <div key={g.title} role="group" aria-label={g.title}>
              <p className="qs-title" aria-hidden>
                {g.title}
              </p>
              {g.rows.map((r) => {
                n += 1;
                const i = n;
                return (
                  <Link
                    key={r.href}
                    id={`cari-${i}`}
                    href={r.href}
                    role="option"
                    aria-selected={i === at}
                    tabIndex={-1}
                    className="qs-row"
                    onPointerMove={() => i !== at && setActive(i)}
                    onClick={() => dialog.current?.close()}
                  >
                    <span className="qs-mark">{r.mark}</span>
                    <span className="qs-label">{r.label}</span>
                    {r.hint && (
                      <span className="qs-hint" lang={r.hintLang}>
                        {r.hint}
                      </span>
                    )}
                    <ChevronRight size={18} className="qs-go" aria-hidden />
                  </Link>
                );
              })}
            </div>
          ))}
          {!flat.length && (
            <div className="qs-empty">
              <Layers size={24} aria-hidden />
              <p>
                Tidak ada yang cocok dengan “{query.trim()}”. Kamus bisa menerjemahkannya secara online.
              </p>
              <Link className="btn" href={`/kamus/?q=${encodeURIComponent(query.trim())}`} onClick={() => dialog.current?.close()}>
                Cari di kamus
              </Link>
            </div>
          )}
        </div>

        <p className="qs-keys" aria-hidden>
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> pilih
          </span>
          <span>
            <kbd>Enter</kbd> buka
          </span>
          <span>
            <kbd>Esc</kbd> tutup
          </span>
        </p>
      </div>
    </dialog>
  );
}
