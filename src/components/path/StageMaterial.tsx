/**
 * Materi penjelasan di halaman tahap: dirakit di server dari data yang sudah
 * ada (ringkasan unit, kosakata, catatan tata bahasa, kanji, format ujian),
 * lalu diteruskan ke StageSteps sebagai isi yang bisa dibuka per item.
 */
import type { ReactNode } from "react";
import Link from "@/components/Link";
import { BookOpen, Dumbbell, Play } from "lucide-react";
import type { Language } from "@/data/types";
import { unitPhrases, unitVocab } from "@/data";
import { unitsFor } from "@/data/curriculum";
import { grammarGroups } from "@/data/grammarPractice";
import { examById } from "@/data/exams";
import { kanjiIndex } from "@/data/kanji";
import type { LevelStage } from "@/data/levelPaths";
import { SpeakButton } from "@/components/Speak";
import { TermView } from "@/components/Term";
import { PremiumGate } from "@/components/account/PremiumGate";

const VOCAB_PREVIEW = 8;
const PHRASE_PREVIEW = 3;
const KANJI_PREVIEW = 24;
const TIPS_PREVIEW = 3;

/** Isi materi per item, dengan kunci `unit:<id>`, `grammar:<id>`, `exam:<id>`, dan `kanji`. */
export type StageMaterials = Record<string, ReactNode>;

export function stageMaterials(l: Language, stage: LevelStage): StageMaterials {
  const lv = new Set<string>(stage.cefr);
  const base = `/bahasa/${l.slug}/`;
  const out: StageMaterials = {};

  for (const u of unitsFor(l.slug).filter((x) => lv.has(x.level))) {
    const vocab = unitVocab(l, u.id).slice(0, VOCAB_PREVIEW);
    const phrases = unitPhrases(l, u.id).slice(0, PHRASE_PREVIEW);
    out[`unit:${u.id}`] = (
      <>
        <p>{u.summary}</p>
        <PremiumGate level={u.level} what="materi unit ini">
          {vocab.length ? (
            <>
              <h4 className="stage-sub">Kata kunci</h4>
              <ul className="stage-vocab">
                {vocab.map((v) => (
                  <li key={v.id}>
                    <TermView term={{ word: v.term.word, roman: v.term.roman }} lang={l} showNote={false} />
                    <span className="small">{v.meaning}</span>
                    <SpeakButton text={v.term.word.split(" / ")[0]} lang={l.tts} />
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          {phrases.length ? (
            <>
              <h4 className="stage-sub">Frasa</h4>
              <ul className="stage-vocab stage-phrases">
                {phrases.map((p) => (
                  <li key={p.id}>
                    <TermView term={{ word: p.term.word, roman: p.term.roman }} lang={l} showNote={false} />
                    <span className="small">{p.meaning}</span>
                    <SpeakButton text={p.term.word} lang={l.tts} />
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </PremiumGate>
        <div className="btn-row">
          <Link className="btn btn-primary btn-sm" href={`${base}pelajaran/?u=${u.id}&l=1`}>
            <Play size={16} aria-hidden /> Mulai pelajaran
          </Link>
          <Link className="btn btn-sm" href={`${base}${u.id}/`}>
            <BookOpen size={16} aria-hidden /> Catatan lengkap dan kuis
          </Link>
        </div>
      </>
    );
  }

  for (const g of grammarGroups(l.slug).filter((x) => lv.has(x.key))) {
    for (const t of g.topics) {
      out[`grammar:${t.id}`] = (
        <>
          <p>{t.body}</p>
          {t.examples.length ? (
            <ul className="example-list">
              {t.examples.map((e) => (
                <li key={e.text} className="example">
                  <span className="term">
                    <span className="term-word" lang={l.tts} dir={l.dir}>
                      {e.text}
                    </span>
                    {e.roman && <span className="term-roman">{e.roman}</span>}
                    <span className="small">{e.meaning}</span>
                  </span>
                  <SpeakButton text={e.text.split("→").pop()!.split("/")[0].trim()} lang={l.tts} />
                </li>
              ))}
            </ul>
          ) : null}
          {t.drills.length ? (
            <div className="btn-row">
              <Link className="btn btn-primary btn-sm" href={`${base}tata-bahasa/latihan/?t=${t.id}`}>
                <Dumbbell size={16} aria-hidden /> Latih · {t.drills.length} soal
              </Link>
            </div>
          ) : null}
        </>
      );
    }
  }

  if (stage.kanji) {
    const rows = kanjiIndex[stage.kanji];
    out.kanji = (
      <>
        <h4 className="stage-sub">Contoh kanji di tahap ini</h4>
        <ul className="stage-kanji" lang="ja">
          {rows.slice(0, KANJI_PREVIEW).map(([k, meaning]) => (
            <li key={k}>
              <span className="stage-kanji-char">{k}</span>
              <span className="tiny">{meaning}</span>
            </li>
          ))}
        </ul>
        {rows.length > KANJI_PREVIEW ? (
          <p className="small muted">
            Dan {rows.length - KANJI_PREVIEW} kanji lainnya di halaman kanji.
          </p>
        ) : null}
      </>
    );
  }

  for (const id of stage.exams) {
    const e = examById[id];
    if (!e) continue;
    out[`exam:${id}`] = (
      <>
        <p>{e.about}</p>
        {e.format.length ? (
          <div className="stage-table-wrap">
            <table className="stage-table">
              <caption className="sr-only">Format {e.name}</caption>
              <thead>
                <tr>
                  <th scope="col">Bagian</th>
                  <th scope="col">Waktu</th>
                  <th scope="col">Soal</th>
                </tr>
              </thead>
              <tbody>
                {e.format.map((f) => (
                  <tr key={f.name}>
                    <th scope="row">{f.name}</th>
                    <td>{f.time}</td>
                    <td>{f.items}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
        {e.tips.length ? (
          <>
            <h4 className="stage-sub">Tips</h4>
            <ul className="stage-tips">
              {e.tips.slice(0, TIPS_PREVIEW).map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </>
        ) : null}
        <div className="btn-row">
          <Link className="btn btn-sm" href={`/ujian/${e.id}/`}>
            Halaman lengkap {e.name}
          </Link>
        </div>
      </>
    );
  }

  return out;
}
