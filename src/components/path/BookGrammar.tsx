"use client";

import { useState } from "react";
import { ArrowRight, Dumbbell, Volume2, X } from "lucide-react";
import Link from "@/components/Link";
import type { Drill } from "@/data/grammarDrills/parse";
import type { Example } from "@/data/types";
import { GrammarStatus } from "@/components/grammar/GrammarProgress";
import { TopicQuiz } from "@/components/grammar/TopicQuiz";
import { sayOf } from "@/components/grammar/TopicPlay";
import { usePlayList } from "@/lib/usePlayList";

export interface BookTopic {
  id: string;
  title: string;
  body: string;
  examples: Example[];
  drills: Drill[];
}

interface Props {
  topics: BookTopic[];
  slug: string;
  tts: string;
  dir: "ltr" | "rtl";
}

/** Catatan tata bahasa bab, dengan latihannya langsung di bawahnya. */
export function BookGrammar(props: Props) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="book-grammar-list">
      {props.topics.map((t) => (
        <Topic key={t.id} {...props} t={t} open={open === t.id} toggle={() => setOpen(open === t.id ? null : t.id)} />
      ))}
    </div>
  );
}

function Topic({ t, slug, tts, dir, open, toggle }: Omit<Props, "topics"> & { t: BookTopic; open: boolean; toggle: () => void }) {
  const { on, play } = usePlayList(
    t.examples.map((e) => sayOf(e.text)),
    tts,
  );
  return (
    <article className="grammar-item book-grammar">
      <div className="bk-topic-head">
        <h4>{t.title}</h4>
        {t.drills.length > 0 && <GrammarStatus slug={slug} id={t.id} />}
      </div>
      <p>{t.body}</p>
      {t.examples.length > 0 && (
        <ul className="gt-examples bk-examples">
          {t.examples.map((e, i) => (
            <li key={e.text} data-on={on === i || undefined}>
              <button type="button" className="speak" onClick={() => play(i, false)} aria-label={`Dengarkan: ${e.text}`}>
                <Volume2 size={20} strokeWidth={1.75} />
              </button>
              <div>
                <span className="gt-target" lang={tts} dir={dir}>
                  {e.text}
                </span>
                {e.roman && <span className="term-roman">{e.roman}</span>}
                <span>{e.meaning}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
      <div className="btn-row">
        {t.drills.length > 0 && (
          <button type="button" className={open ? "btn btn-sm" : "btn btn-primary btn-sm"} aria-expanded={open} onClick={toggle}>
            {open ? <X size={16} aria-hidden /> : <Dumbbell size={16} aria-hidden />} {open ? "Tutup latihan" : `Latih di sini · ${t.drills.length} soal`}
          </button>
        )}
        <Link className="btn btn-sm btn-quiet" href={`/bahasa/${slug}/tata-bahasa/?topik=${t.id}`}>
          Pelajari lebih dalam <ArrowRight size={16} aria-hidden />
        </Link>
      </div>
      {open && <TopicQuiz topic={t.id} drills={t.drills} slug={slug} tts={tts} dir={dir} />}
    </article>
  );
}
