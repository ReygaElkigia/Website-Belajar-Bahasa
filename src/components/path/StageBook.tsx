"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import Link from "@/components/Link";
import { ArrowRight, BookOpen, Check, ChevronLeft, ChevronRight, ClipboardCheck, Languages, ListOrdered, PenTool, Route } from "lucide-react";
import { UnitIcon } from "@/components/UnitIcon";
import { usePremiumLocked } from "@/components/account/PremiumGate";
import { calm } from "@/components/lesson/lessonFx";
import { getBook, markRead, openChapter, saveSpot, useBooks } from "@/lib/book";
import { PASS, useProgress } from "@/lib/progress";
import { sfx } from "@/lib/sfx";
import { setStageChoice } from "@/lib/stageChoice";
import { BookNav } from "./bookNav";

export interface BookPage {
  id: string;
  kicker: string;
  title: string;
  unit?: string;
  /** Tingkat CEFR bab unit, untuk pagar Premium. */
  level?: string;
  /** Bagian di bab ini, untuk tombol lompat. */
  parts?: { id: string; label: string }[];
  body: ReactNode;
}

const HASH = "#bab-";

function PageIcon({ page }: { page: BookPage }) {
  if (page.unit) return <UnitIcon id={page.unit} size={22} />;
  if (page.id === "huruf") return <PenTool size={22} />;
  if (page.id === "kanji") return <Languages size={22} />;
  if (page.id === "ujian") return <ClipboardCheck size={22} />;
  return <BookOpen size={22} />;
}

/**
 * Buku pelajaran satu tingkat: semua bab ada di halaman ini dan dibuka satu
 * per satu, tanpa berpindah halaman. Bab, bagian terakhir, dan nilai uji
 * tiap bab diingat di perangkat.
 */
export function StageBook({
  slug,
  stageId,
  stageLabel,
  pages,
  next,
}: {
  slug: string;
  stageId: string;
  stageLabel: string;
  pages: BookPage[];
  next?: { id: string; label: string };
}) {
  const book = `${slug}/${stageId}`;
  const p = useProgress();
  const save = useBooks()[book];
  const [cur, setCur] = useState(0);
  const [turn, setTurn] = useState<"maju" | "mundur" | undefined>();
  const [mounted, setMounted] = useState(false);
  /** Bagian terakhir dari kunjungan sebelumnya, ditawarkan sekali. */
  const [resume, setResume] = useState<string | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const page = pages[cur];
  const locked = usePremiumLocked(page.level, page.level ? undefined : false);

  // Buka bab dari alamat (#bab-...) atau dari posisi baca terakhir; tingkat ini juga jadi pilihan di Jalur.
  useEffect(() => {
    setStageChoice(slug, stageId);
    const was = getBook(book);
    const fromHash = window.location.hash.startsWith(HASH) ? decodeURIComponent(window.location.hash.slice(HASH.length)) : undefined;
    const i = Math.max(
      0,
      pages.findIndex((x) => x.id === (fromHash ?? was.last)),
    );
    setCur(i);
    // Bab yang dibuka dari ingatan ikut ditulis di alamat, supaya tombol kembali pulang ke bab ini.
    if (i > 0 && !fromHash) window.history.replaceState(null, "", `${HASH}${pages[i].id}`);
    if (was.last === pages[i].id && was.at) setResume(was.at);
    openChapter(book, pages[i].id);
    setMounted(true);
  }, [book, pages, slug, stageId]);

  const show = useCallback(
    (i: number, from: number) => {
      if (i === from || !pages[i]) return;
      setTurn(i > from ? "maju" : "mundur");
      setCur(i);
      setResume(null);
      openChapter(book, pages[i].id);
    },
    [book, pages],
  );

  const go = useCallback(
    (i: number) => {
      if (i === cur || !pages[i]) return;
      // Bab tanpa uji dianggap selesai begitu dibaca sampai tombol berikutnya.
      if (i === cur + 1 && !pages[cur].unit) markRead(book, pages[cur].id);
      window.history.pushState(null, "", `${HASH}${pages[i].id}`);
      sfx.tap();
      show(i, cur);
    },
    [book, cur, pages, show],
  );

  // Tombol kembali peramban membuka bab sebelumnya.
  useEffect(() => {
    const back = () => {
      const id = window.location.hash.startsWith(HASH) ? decodeURIComponent(window.location.hash.slice(HASH.length)) : pages[0].id;
      const i = pages.findIndex((x) => x.id === id);
      if (i >= 0) show(i, cur);
    };
    window.addEventListener("popstate", back);
    return () => window.removeEventListener("popstate", back);
  }, [cur, pages, show]);

  // Bab baru selalu mulai dari kepalanya.
  useLayoutEffect(() => {
    if (!turn) return;
    top.current?.scrollIntoView({ block: "start", behavior: "instant" });
    document.getElementById(`judul-${pages[cur].id}`)?.focus({ preventScroll: true });
  }, [cur, turn, pages]);

  // Panah kiri dan kanan membalik halaman, kecuali sedang mengisi sesuatu.
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.defaultPrevented) return;
      if ((e.target as HTMLElement).closest?.("input, select, textarea, [role=radiogroup], [role=dialog], .sq")) return;
      if (document.querySelector("[role=dialog][aria-modal=true]")) return;
      if (e.key === "ArrowRight") go(cur + 1);
      if (e.key === "ArrowLeft") go(cur - 1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [cur, go]);

  // Catat bagian yang sedang dibaca: judul bagian terakhir yang sudah lewat sepertiga atas layar.
  useEffect(() => {
    if (!mounted || !pages[cur].parts) return;
    let wait = 0;
    const note = () => {
      window.clearTimeout(wait);
      wait = window.setTimeout(() => {
        const passed = [...(top.current?.querySelectorAll<HTMLElement>("[data-part]") ?? [])].filter((el) => el.getBoundingClientRect().top < window.innerHeight / 3);
        const at = passed.at(-1)?.dataset.part;
        if (at) saveSpot(book, at);
      }, 250);
    };
    window.addEventListener("scroll", note, { passive: true });
    return () => {
      window.clearTimeout(wait);
      window.removeEventListener("scroll", note);
    };
  }, [mounted, book, cur, pages]);

  const isDone = (x: BookPage) =>
    mounted && (x.unit ? (p.done[slug]?.[x.unit] ?? 0) >= PASS || (save?.score?.[x.id] ?? 0) >= PASS : !!save?.read?.includes(x.id));
  const parts = (page.parts ?? []).filter((x) => !locked || x.id === "bacaan");
  const jump = (id: string) => {
    const el = document.getElementById(`isi-${id}`);
    el?.scrollIntoView({ block: "start", behavior: calm() ? "auto" : "smooth" });
    el?.querySelector<HTMLElement>("h3")?.focus({ preventScroll: true });
  };
  const back = parts.findIndex((x) => x.id === resume);
  const prev = pages[cur - 1];
  const after = pages[cur + 1];
  const finished = pages.filter(isDone).length;
  const todo = pages.findIndex((x, i) => i > 0 && !isDone(x));
  const nav = useMemo(() => ({ book, next: after?.title, goNext: () => go(cur + 1) }), [book, after, go, cur]);

  return (
    <div className="book" ref={top}>
      <div className="book-bar">
        <label className="book-toc">
          <ListOrdered size={18} aria-hidden />
          <span className="sr-only">Daftar isi</span>
          <select value={cur} onChange={(e) => go(Number(e.target.value))}>
            {pages.map((x, i) => (
              <option key={x.id} value={i}>
                {isDone(x) ? "✓ " : ""}
                {x.kicker.replace(/ · .*/, "")}: {x.title}
              </option>
            ))}
          </select>
        </label>
        <span className="book-count small">
          {finished} dari {pages.length} selesai
        </span>
        <span className="bk-segs" aria-hidden>
          {pages.map((x, i) => (
            <i key={x.id} data-state={isDone(x) ? "done" : undefined} data-now={i === cur || undefined} />
          ))}
        </span>
      </div>

      {/* Hanya bab yang dibuka yang dirender: bab lain tak terlihat, dan merender
          semuanya membuat HTML buku tingkat atas sampai 1–2 MB di HP. */}
      <BookNav.Provider value={nav}>
        <article key={page.id} id={`bab-${page.id}`} className="book-page" data-turn={turn} aria-labelledby={`judul-${page.id}`}>
          <header className="book-head">
            <span className="wt-icon" data-full={isDone(page) || undefined} aria-hidden>
              {isDone(page) ? <Check size={26} strokeWidth={3} /> : <PageIcon page={page} />}
            </span>
            <div>
              <span className="book-kicker">{page.kicker}</span>
              <h2 id={`judul-${page.id}`} tabIndex={-1}>
                {page.title}
                {isDone(page) && page.unit ? <span className="sr-only"> (selesai)</span> : null}
              </h2>
            </div>
            {parts.length > 1 && (
              <nav className="bk-parts" aria-label="Isi bab">
                {parts.map((x) => (
                  <button key={x.id} type="button" className="chip" onClick={() => jump(x.id)}>
                    {x.label}
                  </button>
                ))}
              </nav>
            )}
          </header>
          {back > 0 && (
            <button
              type="button"
              className="cg-quick bk-resume"
              onClick={() => {
                // Tombol ini hilang dulu, baru digulir: kalau tidak, letak tujuannya bergeser.
                flushSync(() => setResume(null));
                jump(parts[back].id);
              }}
            >
              <span className="cg-quick-icon" aria-hidden>
                <BookOpen size={22} />
              </span>
              <span className="cg-quick-body">
                <strong>Lanjut dari {parts[back].label}</strong>
                <span className="small">Terakhir kamu membaca sampai sini</span>
              </span>
              <ArrowRight size={20} aria-hidden />
            </button>
          )}
          <div className="book-body">{page.body}</div>
          {cur === 0 && pages.length > 1 ? (
            <nav className="book-contents" aria-label="Isi buku">
              <h3>Isi buku</h3>
              {todo > 0 && (
                <button type="button" className="cg-quick" onClick={() => go(todo)}>
                  <span className="cg-quick-icon" aria-hidden>
                    <PageIcon page={pages[todo]} />
                  </span>
                  <span className="cg-quick-body">
                    <strong>{pages[todo].title}</strong>
                    <span className="small">
                      {todo === 1 ? "Mulai dari sini" : "Lanjutkan"} · {pages[todo].kicker.replace(/ · .*/, "")}
                    </span>
                  </span>
                  <ArrowRight size={20} aria-hidden />
                </button>
              )}
              <ol className="wt-list">
                {pages.slice(1).map((y, k) => {
                  const best = mounted ? save?.score?.[y.id] : undefined;
                  return (
                    <li key={y.id}>
                      <button type="button" className="wt-card bk-card" onClick={() => go(k + 1)}>
                        <span className="wt-icon" data-full={isDone(y) || undefined} aria-hidden>
                          {isDone(y) ? <Check size={22} strokeWidth={3} /> : <PageIcon page={y} />}
                        </span>
                        <span className="wt-body">
                          <span className="tiny muted">{y.kicker}</span>
                          <strong>{y.title}</strong>
                          {isDone(y) ? <span className="sr-only">(selesai)</span> : null}
                          {best !== undefined && <span className="tiny muted">Uji bab {best}%</span>}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </nav>
          ) : null}
        </article>
      </BookNav.Provider>

      <nav className="book-pager" aria-label="Pindah halaman buku">
        {prev ? (
          <button type="button" className="btn" onClick={() => go(cur - 1)}>
            <ChevronLeft size={18} aria-hidden />
            <span className="book-pager-text">
              <span className="tiny">Sebelumnya</span>
              <span>{prev.title}</span>
            </span>
          </button>
        ) : (
          <span />
        )}
        {after ? (
          <button type="button" className="btn btn-primary" onClick={() => go(cur + 1)}>
            <span className="book-pager-text">
              <span className="tiny">Halaman berikutnya</span>
              <span>{after.title}</span>
            </span>
            <ChevronRight size={18} aria-hidden />
          </button>
        ) : next ? (
          <Link className="btn btn-primary" href={`/bahasa/${slug}/tingkat/${next.id}/`} onClick={() => markRead(book, page.id)}>
            <span className="book-pager-text">
              <span className="tiny">Akhir buku {stageLabel}</span>
              <span>Lanjut ke {next.label}</span>
            </span>
            <ChevronRight size={18} aria-hidden />
          </Link>
        ) : (
          <Link className="btn btn-primary" href={`/bahasa/${slug}/jalur/`} onClick={() => markRead(book, page.id)}>
            <Route size={18} aria-hidden /> Kembali ke Jalur
          </Link>
        )}
      </nav>
    </div>
  );
}
