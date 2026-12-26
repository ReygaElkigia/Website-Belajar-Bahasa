"use client";

import { useState } from "react";
import { MessageCircleQuestion, Volume2 } from "lucide-react";
import { Baca } from "@/components/Term";
import { voiceOf, type FreePack, type Item } from "@/lib/lessons";
import { speak } from "@/lib/speech";

type Dir = "ltr" | "rtl";

function Line({ it, tts, dir }: { it: Item; tts: string; dir: Dir }) {
  return (
    <div className="bk-ask-line">
      <button type="button" className="speak" onClick={() => speak(voiceOf(it), tts)} aria-label={`Dengarkan: ${it.word}`}>
        <Volume2 size={20} strokeWidth={1.75} />
      </button>
      <div>
        <span className="gt-target" lang={tts} dir={dir}>
          {it.word}
        </span>
        {it.roman && <span className="term-roman">{it.roman}</span>}
        {it.baca && <Baca text={it.baca} />}
        <span>{it.meaning}</span>
      </div>
    </div>
  );
}

/** Pertanyaan terbuka: dijawab sendiri dulu, baru melihat kata bantu dan contoh jawabannya. */
export function BookFree({ prompts, tts, dir }: { prompts: FreePack[]; tts: string; dir: Dir }) {
  return (
    <ul className="bk-asks">
      {prompts.map((p) => (
        <Ask key={p.id} p={p} tts={tts} dir={dir} />
      ))}
    </ul>
  );
}

function Ask({ p, tts, dir }: { p: FreePack; tts: string; dir: Dir }) {
  const [open, setOpen] = useState(false);
  return (
    <li className="bk-ask">
      <Line it={p.question} tts={tts} dir={dir} />
      <p className="small bk-keys">
        <span className="muted">Kata bantu:</span>
        {p.keywords.map((k) => (
          <button key={k.word} type="button" className="chip" onClick={() => speak(k.word, tts)} aria-label={`Dengarkan ${k.word}, artinya ${k.meaning}`}>
            <b lang={tts} dir={dir}>
              {k.word}
            </b>{" "}
            {k.meaning}
          </button>
        ))}
      </p>
      {open ? (
        <div className="bk-answer">
          <span className="small muted">Contoh jawaban</span>
          <Line it={p.answer} tts={tts} dir={dir} />
        </div>
      ) : (
        <button type="button" className="btn btn-sm" onClick={() => setOpen(true)}>
          <MessageCircleQuestion size={16} aria-hidden /> Lihat contoh jawaban
        </button>
      )}
    </li>
  );
}
