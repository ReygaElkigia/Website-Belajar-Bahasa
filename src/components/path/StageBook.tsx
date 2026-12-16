"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Link from "@/components/Link";
import { Check, ChevronLeft, ChevronRight, ListOrdered, Route } from "lucide-react";
import { PASS, useProgress } from "@/lib/progress";
import { setStageChoice } from "@/lib/stageChoice";

export interface BookPage {
  id: string;
  kicker: string;
  title: string;
  unit?: string;
  body: ReactNode;
}

const KEY = "tutur:buku:v1";

type Saved = Record<string, { last?: string; read?: string[] }>;

function load(): Saved {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "{}") ?? {};
  } catch {
    return {};
  }
}

function save(book: string, last: string) {
  try {
    const all = load();
    const read = new Set(all[book]?.read ?? []);
    read.add(last);
    all[book] = { last, read: [...read] };
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {
    /* penyimpanan diblokir: posisi baca tidak diingat */
  }
}

/**
 * Buku pelajaran satu tingkat: semua bab ada di halaman ini dan dibaca satu
 * per satu, tanpa berpindah halaman. Posisi baca diingat di perangkat.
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
  const [cur, setCur] = useState(0);
  const [read, setRead] = useState<Set<string>>(new Set());
  const [mounted, setMounted] = useState(false);
  const top = useRef<HTMLDivElement>(null);

  // Buka bab dari alamat (#bab-...) atau dari posisi baca terakhir; tingkat ini juga jadi pilihan di Jalur.
  useEffect(() => {
    setMounted(true);
    setStageChoice(slug, stageId);
    const saved = load()[book];
    setRead(new Set(saved?.read ?? []));
    const fromHash = window.location.hash.startsWith("#bab-") ? window.location.hash.slice(5) : undefined;
    const want = fromHash ?? saved?.last;
    const i = want ? pages.findIndex((x) => x.id === want) : -1;
    if (i > 0) setCur(i);
  }, [book, pages, slug, stageId]);

  const go = useCallback(
    (i: number) => {
      const target = Math.max(0, Math.min(pages.length - 1, i));
      setCur(target);
      const id = pages[target].id;
      save(book, id);
      setRead((r) => new Set(r).add(id));
      window.history.replaceState(null, "", `#bab-${id}`);
      top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [book, pages],
  );

  useEffect(() => {
    if (mounted) save(book, pages[cur].id);
  }, [mounted, book, pages, cur]);

  const passed = (u?: string) => !!u && (p.done[slug]?.[u] ?? 0) >= PASS;
  const isDone = (x: BookPage) => (mounted && (x.unit ? passed(x.unit) : read.has(x.id))) || false;
  const page = pages[cur];
  const prev = pages[cur - 1];
  const after = pages[cur + 1];
  const pct = Math.round(((cur + 1) / pages.length) * 100);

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
          Halaman {cur + 1} dari {pages.length}
        </span>
        <span className="bar book-progress" aria-hidden>
          <i style={{ width: `${pct}%` }} />
        </span>
      </div>

      {/* Hanya bab yang dibuka yang dirender: bab lain tak terlihat, dan merender
          semuanya membuat HTML buku tingkat atas sampai 1–2 MB di HP. */}
      {pages.map((x, i) =>
        i !== cur ? null : (
        <article key={x.id} id={`bab-${x.id}`} className="book-page" aria-labelledby={`judul-${x.id}`}>
          <header className="book-head">
            <span className="book-kicker">{x.kicker}</span>
            <h2 id={`judul-${x.id}`}>
              {x.title}
              {isDone(x) && x.unit ? (
                <span className="book-done">
                  <Check size={14} aria-hidden /> lulus
                </span>
              ) : null}
            </h2>
          </header>
          <div className="book-body">{x.body}</div>
          {i === 0 && pages.length > 1 ? (
            <nav className="book-contents" aria-label="Isi buku">
              <h3>Isi buku</h3>
              <ol>
                {pages.slice(1).map((y, k) => (
                  <li key={y.id}>
                    <button type="button" onClick={() => go(k + 1)} data-done={isDone(y) || undefined}>
                      <span className="book-contents-check" aria-hidden>
                        {isDone(y) ? <Check size={14} /> : null}
                      </span>
                      <span>
                        <span className="tiny muted">{y.kicker}</span>
                        <strong>{y.title}</strong>
                      </span>
                      {isDone(y) ? <span className="sr-only">(selesai)</span> : null}
                    </button>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}
        </article>
      ))}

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
          <Link className="btn btn-primary" href={`/bahasa/${slug}/tingkat/${next.id}/`}>
            <span className="book-pager-text">
              <span className="tiny">Buku {stageLabel} selesai</span>
              <span>Lanjut ke {next.label}</span>
            </span>
            <ChevronRight size={18} aria-hidden />
          </Link>
        ) : (
          <Link className="btn btn-primary" href={`/bahasa/${slug}/jalur/`}>
            <Route size={18} aria-hidden /> Kembali ke Jalur
          </Link>
        )}
      </nav>
      <span className="sr-only" aria-live="polite">
        {mounted ? `${page.kicker}: ${page.title}` : ""}
      </span>
    </div>
  );
}
