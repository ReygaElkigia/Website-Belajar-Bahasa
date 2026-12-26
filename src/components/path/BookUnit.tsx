"use client";

import type { ReactNode } from "react";
import { NotebookPen, Play } from "lucide-react";
import Link from "@/components/Link";
import { PremiumGate, usePremiumLocked } from "@/components/account/PremiumGate";
import { VoiceNotice } from "@/components/VoiceNotice";
import type { DialogPack, FreePack, Item } from "@/lib/lessons";
import { BookDialog } from "./BookDialog";
import { BookFree } from "./BookFree";
import { BookGrammar, type BookTopic } from "./BookGrammar";
import { BookQuiz } from "./BookQuiz";
import { BookTerms } from "./BookTerms";

export interface UnitChapter {
  id: string;
  level: string;
  summary: string;
  words: Item[];
  phrases: Item[];
  dialog?: DialogPack;
  free?: FreePack[];
  topics: BookTopic[];
}

interface Props {
  slug: string;
  name: string;
  tts: string;
  dir: "ltr" | "rtl";
  unit: UnitChapter;
  /** Bacaan bab ini, sudah berpagar Premium sendiri. */
  reads?: ReactNode;
}

function Part({ id, title, note, children }: { id: string; title: string; note?: string; children: ReactNode }) {
  return (
    <section id={`isi-${id}`} data-part={id} className="bk-part" aria-labelledby={`isi-${id}-h`}>
      <h3 id={`isi-${id}-h`} tabIndex={-1}>
        {title}
      </h3>
      {note && <p className="small muted">{note}</p>}
      {children}
    </section>
  );
}

/** Isi satu bab unit: kosakata, frasa, percakapan, tata bahasa, bacaan, lalu uji penutup. */
export function BookUnit({ slug, name, tts, dir, unit: u, reads }: Props) {
  const base = `/bahasa/${slug}/`;
  const locked = usePremiumLocked(u.level);
  return (
    <>
      <p className="book-lead">{u.summary}</p>
      <VoiceNotice tts={tts} name={name} />
      <PremiumGate level={u.level} what="bab ini">
        {u.words.length > 0 && (
          <Part id="kosakata" title="Kosakata">
            <BookTerms items={u.words} tts={tts} dir={dir} />
          </Part>
        )}
        {u.phrases.length > 0 && (
          <Part id="frasa" title="Frasa">
            <BookTerms items={u.phrases} tts={tts} dir={dir} wide />
          </Part>
        )}
        {u.dialog && (
          <Part id="percakapan" title={`Percakapan: ${u.dialog.title}`}>
            <BookDialog dialog={u.dialog} slug={slug} tts={tts} dir={dir} />
          </Part>
        )}
        {u.free && (
          <Part id="bebas" title="Bicara bebas" note="Jawab dengan kalimatmu sendiri dulu, baru lihat contohnya.">
            <BookFree prompts={u.free} tts={tts} dir={dir} />
          </Part>
        )}
        {u.topics.length > 0 && (
          <Part id="tata" title="Tata bahasa">
            <BookGrammar topics={u.topics} slug={slug} tts={tts} dir={dir} />
          </Part>
        )}
      </PremiumGate>
      {reads && (
        <Part id="bacaan" title="Bacaan">
          {reads}
        </Part>
      )}
      {!locked && (
        <Part id="uji" title="Uji bab ini">
          <BookQuiz unit={u.id} slug={slug} tts={tts} dir={dir} words={u.words} phrases={u.phrases} dialog={u.dialog} />
        </Part>
      )}
      <aside className="book-practice">
        <NotebookPen size={20} aria-hidden />
        <div>
          <strong>Mau lebih melekat?</strong>
          <p className="small muted">Pelajaran lima menit di Jalur: dengar, susun kalimat, dan ucapkan. Tidak wajib untuk melanjutkan buku.</p>
          <div className="btn-row">
            <Link className="btn btn-sm" href={`${base}pelajaran/?u=${u.id}&l=1`}>
              <Play size={16} aria-hidden /> Buka pelajaran
            </Link>
            <Link className="btn btn-sm btn-quiet" href={`${base}${u.id}/#kuis`}>
              Kuis unit
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
