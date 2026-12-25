"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Play, Square, Star, X } from "lucide-react";
import Link from "@/components/Link";
import { Flag } from "@/components/Flag";
import { Baca, NoteText } from "@/components/Term";
import { PicImage } from "@/components/lesson/PicImage";
import { conceptPictures } from "@/data/conceptPictures";
import { concepts, phraseConcepts, unitById } from "@/data/curriculum";
import { useCurrentLang } from "@/lib/currentLang";
import type { LangInfo, Lexicon } from "@/lib/lexicon";
import { toggleSaved, useProgress } from "@/lib/progress";
import { sfx } from "@/lib/sfx";
import { calm } from "@/components/lesson/lessonFx";
import { useTour } from "./useTour";

export interface Entry {
  type: "word" | "phrase";
  id: string;
}

const wordById = new Map(concepts.map((c) => [c.id, c]));
const phraseById = new Map(phraseConcepts.map((p) => [p.id, p]));

/** Hanya bentuk pertama yang diucapkan: "a / b" dibaca "a". */
export const spoken = (word: string) => word.split(" / ")[0];

/**
 * Kartu satu kata atau frasa dalam semua bahasa: ketuk bahasa untuk mendengar,
 * atau putar semuanya berurutan. `list` = kata lain yang bisa dibolak-balik.
 */
export function WordCard({ entry, list, langs, lex, failed, onMove, onClose }: { entry: Entry | null; list: Entry[]; langs: LangInfo[]; lex: Record<string, Lexicon>; failed: boolean; onMove: (e: Entry) => void; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const open = !!entry;

  useEffect(() => {
    const d = dialog.current;
    if (d && open && !d.open) d.showModal();
  }, [open]);

  if (!entry) return null;
  const shut = () => {
    // Ditutup dulu lewat peramban supaya fokus kembali ke kata yang tadi dibuka.
    dialog.current?.close();
    onClose();
  };
  return (
    <dialog
      ref={dialog}
      className="word-dialog"
      aria-labelledby="word-card-title"
      onCancel={(e) => {
        e.preventDefault();
        shut();
      }}
      onClick={(e) => e.target === e.currentTarget && shut()}
    >
      <Sheet entry={entry} list={list} langs={langs} lex={lex} failed={failed} onMove={onMove} onClose={shut} />
    </dialog>
  );
}

function Sheet({ entry, list, langs, lex, failed, onMove, onClose }: { entry: Entry; list: Entry[]; langs: LangInfo[]; lex: Record<string, Lexicon>; failed: boolean; onMove: (e: Entry) => void; onClose: () => void }) {
  const p = useProgress();
  const current = useCurrentLang();
  const tour = useTour();
  const [dir, setDir] = useState(1);
  const touch = useRef<{ x: number; y: number } | null>(null);

  // Selama keliling, bahasa yang berbunyi selalu terlihat.
  const tiles = useRef<HTMLUListElement>(null);
  useEffect(() => {
    if (tour.at) tiles.current?.querySelector("[data-on]")?.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" });
  }, [tour.at]);

  const word = entry.type === "word" ? wordById.get(entry.id) : undefined;
  const label = word?.word ?? phraseById.get(entry.id)?.text ?? "";
  const unit = word?.unit ?? phraseById.get(entry.id)?.unit ?? "";
  const pic = word && conceptPictures[word.id];
  const mine = langs.find((l) => l.slug === current);
  // Bahasa yang sedang dipelajari tampil pertama.
  const order = mine ? [mine, ...langs.filter((l) => l !== mine)] : langs;
  const term = (slug: string) => (entry.type === "word" ? lex[slug]?.vocab[entry.id] : lex[slug]?.phrases[entry.id]);
  const stops = order.flatMap((l) => {
    const t = term(l.slug);
    return t ? [{ slug: l.slug, text: spoken(t.word), tts: l.tts }] : [];
  });

  const i = list.findIndex((e) => e.id === entry.id && e.type === entry.type);
  const move = (d: number) => {
    const to = list[i + d];
    if (i < 0 || !to) return;
    tour.stop();
    setDir(d);
    onMove(to);
  };
  const saved = !!mine && !!word && (p.saved[mine.slug] ?? []).includes(word.id);

  return (
    <div
      className="word-sheet"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") move(-1);
        else if (e.key === "ArrowRight") move(1);
      }}
      onTouchStart={(e) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY })}
      onTouchEnd={(e) => {
        const a = touch.current;
        touch.current = null;
        if (!a) return;
        const dx = e.changedTouches[0].clientX - a.x;
        if (Math.abs(dx) > 70 && Math.abs(dx) > 2 * Math.abs(e.changedTouches[0].clientY - a.y)) move(dx < 0 ? 1 : -1);
      }}
    >
      <header className="word-top">
        <div key={entry.id} className="word-title" style={{ "--from": `${dir * 28}px` } as React.CSSProperties}>
          {pic && (
            <span className="word-pic" aria-hidden>
              <PicImage pic={pic} />
            </span>
          )}
          <div>
            <h2 id="word-card-title">{label}</h2>
            <p className="small muted">
              {word ? word.pos : "frasa"} · {unitById[unit]?.title}
            </p>
          </div>
        </div>
        <button type="button" className="word-x" aria-label="Tutup" onClick={onClose}>
          <X size={22} aria-hidden />
        </button>
      </header>

      <div className="word-body">
        <div className="word-tools">
          <button type="button" className="btn btn-primary btn-sm" disabled={stops.length < 2} onClick={() => (tour.on ? tour.stop() : tour.run(stops))}>
            {tour.on ? <Square size={16} fill="currentColor" aria-hidden /> : <Play size={16} fill="currentColor" aria-hidden />}
            {tour.on ? "Berhenti" : `Putar ${stops.length || langs.length} bahasa`}
          </button>
          {mine && word && (
            <button
              type="button"
              className="btn btn-sm word-save"
              aria-pressed={saved}
              onClick={() => {
                toggleSaved(mine.slug, word.id);
                if (!saved) sfx.sparkle();
              }}
            >
              <Star size={16} fill={saved ? "currentColor" : "none"} aria-hidden /> {saved ? "Ditandai" : "Tandai"}
            </button>
          )}
        </div>
        <ul key={entry.id} ref={tiles} className="word-tiles">
          {order.map((l, k) => {
            const t = term(l.slug);
            return (
              <li key={l.slug} style={{ animationDelay: `${k * 28}ms` }}>
                {t ? (
                  <button type="button" className="word-tile" data-mine={l === mine || undefined} data-on={tour.at === l.slug || undefined} aria-label={`Dengarkan ${t.word} dalam bahasa ${l.name}`} onClick={() => tour.run([{ slug: l.slug, text: spoken(t.word), tts: l.tts }])}>
                    <span className="word-lang">
                      <Flag slug={l.slug} size={18} /> {l.name}
                      <span className="word-wave" aria-hidden>
                        <i />
                        <i />
                        <i />
                      </span>
                    </span>
                    <span className="word-term" lang={l.tts} dir={l.dir}>
                      {t.word}
                    </span>
                    {t.roman && <span className="term-roman">{t.roman}</span>}
                    {t.baca && <Baca text={t.baca} />}
                    {t.note && <NoteText note={t.note} />}
                  </button>
                ) : (
                  <span className="word-tile word-tile-wait" data-failed={failed || undefined}>
                    <span className="word-lang">
                      <Flag slug={l.slug} size={18} /> {l.name}
                    </span>
                    <span className="small muted">{lex[l.slug] ? "Belum ada" : failed ? "Gagal dimuat" : "Memuat…"}</span>
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <footer className="word-foot">
        {list.length > 1 && i >= 0 && (
          <span className="word-step">
            <button type="button" className="icon-btn" aria-label="Kata sebelumnya" disabled={i === 0} onClick={() => move(-1)}>
              <ChevronLeft size={22} aria-hidden />
            </button>
            <span className="small muted">
              {i + 1} dari {list.length}
            </span>
            <button type="button" className="icon-btn" aria-label="Kata berikutnya" disabled={i === list.length - 1} onClick={() => move(1)}>
              <ChevronRight size={22} aria-hidden />
            </button>
          </span>
        )}
        <Link className="btn btn-quiet btn-sm" href={word ? `/kamus/${word.id}/` : `/bahasa/${current ?? langs[0].slug}/${unit}/`} onClick={onClose}>
          {word ? "Halaman kata" : "Buka unitnya"} <ArrowRight size={16} aria-hidden />
        </Link>
      </footer>
    </div>
  );
}
