/**
 * Isi Buku pelajaran satu tingkat, dirakit di server dari data yang sudah
 * ada: aksara, kanji, kosakata dan frasa unit, catatan tata bahasa, bacaan
 * lengkap dengan soalnya, dan gambaran ujian. Semua bab ada di satu halaman;
 * StageBook menampilkannya satu per satu seperti membalik halaman buku.
 */
import type { ReactNode } from "react";
import Link from "@/components/Link";
import { ClipboardCheck, Dumbbell, Lightbulb, NotebookPen, Play } from "lucide-react";
import type { Language } from "@/data/types";
import { unitVocab } from "@/data";
import { dialogFor, freeFor, unitPhrasesAll } from "@/data/speaking";
import { LESSON_DIALOG, LESSON_FREE } from "@/data/speaking/units";
import { unitsFor } from "@/data/curriculum";
import type { GrammarTopic } from "@/data/grammarPractice";
import { grammarByUnit } from "@/data/stagePlan";
import { readingsFor, type Reading } from "@/data/readings";
import { examById, questionCount } from "@/data/exams";
import { kanjiIndex } from "@/data/kanji";
import { LEVEL_INFO } from "@/data/kanji/meta";
import { stagesFor, type LevelStage } from "@/data/levelPaths";
import { stageGuide } from "@/data/stageGuides";
import { SpeakButton } from "@/components/Speak";
import { NoteText, TermView } from "@/components/Term";
import { GlyphGrid } from "@/components/GlyphGrid";
import { Reader } from "@/components/Reader";
import { storyWords } from "@/lib/storyWords";
import { PremiumGate } from "@/components/account/PremiumGate";

export interface BookChapter {
  id: string;
  /** Baris kecil di atas judul, mis. "Bab 2 · Unit 3 · A1". */
  kicker: string;
  title: string;
  /** Unit yang dibahas bab ini, untuk tanda lulus di daftar isi. */
  unit?: string;
  body: ReactNode;
}

function GrammarNote({ l, t }: { l: Language; t: GrammarTopic }) {
  return (
    <article className="grammar-item book-grammar">
      <h4>{t.title}</h4>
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
        <Link className="btn btn-sm" href={`/bahasa/${l.slug}/tata-bahasa/latihan/?t=${t.id}`}>
          <Dumbbell size={16} aria-hidden /> Latih · {t.drills.length} soal
        </Link>
      ) : null}
    </article>
  );
}

function ReadingBlock({ l, r }: { l: Language; r: Reading }) {
  const words = storyWords(l, [r]);
  return (
    <section className="book-reading" aria-label={`Bacaan: ${r.title}`}>
      <h4>
        {r.dialog ? "Dialog" : "Cerita"}: {r.title}
      </h4>
      <p className="small muted">{r.summary}</p>
      <PremiumGate level={r.level} what="bacaan ini">
        <Reader reading={r} hits={words.hits[r.id]} gloss={words.gloss} langSlug={l.slug} tts={l.tts} dir={l.dir} />
      </PremiumGate>
    </section>
  );
}

/** Semua bab Buku pelajaran untuk satu tingkat. */
export function stageBook(l: Language, stage: LevelStage): BookChapter[] {
  const lv = new Set<string>(stage.cefr);
  const all = unitsFor(l.slug);
  const units = all.filter((u) => lv.has(u.level));
  const unitIds = new Set<string>(units.map((u) => u.id));
  const first = stagesFor(l.slug)[0]?.id === stage.id;
  const guide = stageGuide(l.slug, stage.id);
  const base = `/bahasa/${l.slug}/`;
  const chapters: BookChapter[] = [];
  let n = 0;

  // Tata bahasa: topik yang terikat ke unit masuk bab unit itu; sisanya dibagi rata ke bab unit secara berurutan.
  const byUnit = grammarByUnit(l.slug, all, stage.cefr);

  // Bacaan: setelah unit yang ditentukan, atau setelah unit terakhir di levelnya (aturan yang sama dengan Jalur).
  const readings = readingsFor(l.slug, l.name).filter((r) => lv.has(r.level));
  const readAfter = new Map<string, Reading[]>(units.map((u) => [u.id, []]));
  for (const r of readings) {
    const idx = r.afterUnit ? all.findIndex((u) => u.id === r.afterUnit) : r.level === "A2" ? 11 : all.map((u) => u.level as string).lastIndexOf(r.level);
    const target = all[idx] && unitIds.has(all[idx].id) ? all[idx].id : units[units.length - 1].id;
    readAfter.get(target)!.push(r);
  }

  chapters.push({
    id: "pengantar",
    kicker: "Pengantar",
    title: `Menuju ${stage.label}`,
    body: (
      <>
        {guide ? (
          <>
            <p className="book-lead">{guide.intro}</p>
            <h3>Yang dipelajari di tingkat ini</h3>
            <ul className="stage-points">
              {guide.points.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <p className="stage-tip">
              <Lightbulb size={18} aria-hidden />
              <span>
                <strong>Saran belajar:</strong> {guide.tip}
              </span>
            </p>
          </>
        ) : null}
        <h3>Setelah tingkat ini kamu bisa</h3>
        <p>{stage.goal}</p>
        <h3>Cara memakai buku ini</h3>
        <p>
          Baca bab demi bab dari atas ke bawah, lalu tekan <strong>Halaman berikutnya</strong>. Tiap bab unit berisi kosakata, frasa, catatan tata
          bahasa, dan bacaan yang bisa langsung kamu kerjakan di sini. Tombol latihan di akhir bab tidak wajib. Pakai kalau kamu ingin hafalannya
          lebih melekat.
        </p>
      </>
    ),
  });

  if (first) {
    chapters.push({
      id: "huruf",
      kicker: `Bab ${++n} · Aksara`,
      title: l.alphabet.title,
      body: (
        <>
          <p className="book-lead">{l.alphabet.intro}</p>
          {l.alphabet.sections.map((s) => (
            <section key={s.title} className="book-glyphs">
              <h3>{s.title}</h3>
              {s.note ? <p className="small muted">{s.note}</p> : null}
              <GlyphGrid section={s} tts={l.tts} dir={l.dir} />
            </section>
          ))}
        </>
      ),
    });
  }

  if (stage.kanji) {
    const rows = kanjiIndex[stage.kanji];
    const info = LEVEL_INFO[stage.kanji];
    chapters.push({
      id: "kanji",
      kicker: `Bab ${++n} · Kanji`,
      title: `${rows.length} kanji ${info.label}`,
      body: (
        <>
          <p className="book-lead">{info.blurb}</p>
          <ul className="stage-kanji" lang="ja">
            {rows.map(([k, meaning]) => (
              <li key={k}>
                <span className="stage-kanji-char">{k}</span>
                <span className="tiny">{meaning}</span>
              </li>
            ))}
          </ul>
          <Link className="btn btn-sm" href={`${base}kanji/${stage.kanji}/`}>
            Bacaan on-kun, contoh kata, dan urutan goresan
          </Link>
        </>
      ),
    });
  }

  for (const u of units) {
    const ui = all.findIndex((x) => x.id === u.id);
    const vocab = unitVocab(l, u.id);
    const phrases = unitPhrasesAll(l, u.id);
    const dialog = dialogFor(l, u.id);
    const free = freeFor(l, u.id);
    const grammar = byUnit.get(u.id) ?? [];
    const reads = readAfter.get(u.id) ?? [];
    chapters.push({
      id: u.id,
      kicker: `Bab ${++n} · Unit ${ui + 1} · ${u.level}`,
      title: u.title,
      unit: u.id,
      body: (
        <>
          <p className="book-lead">{u.summary}</p>
          <PremiumGate level={u.level} what="bab ini">
            {vocab.length ? (
              <>
                <h3>Kosakata</h3>
                <ul className="vocab">
                  {vocab.map((v) => (
                    <li key={v.id} className="vocab-row">
                      <TermView term={{ word: v.term.word, roman: v.term.roman, baca: v.term.baca }} lang={l} showNote={false} />
                      <span className="vocab-meaning">
                        <span style={{ fontWeight: 600 }}>{v.meaning}</span>
                        <span className="pos">{v.pos}</span>
                        {v.term.note && <NoteText note={v.term.note} />}
                      </span>
                      <SpeakButton text={v.term.word.split(" / ")[0]} lang={l.tts} />
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
            {phrases.length ? (
              <>
                <h3>Frasa</h3>
                <ul className="vocab phrases">
                  {phrases.map((p) => (
                    <li key={p.id} className="vocab-row">
                      <TermView term={{ word: p.term.word, roman: p.term.roman, baca: p.term.baca }} lang={l} showNote={false} />
                      <span className="vocab-meaning">
                        <span style={{ fontWeight: 600 }}>{p.meaning}</span>
                        {p.term.note && <NoteText note={p.term.note} />}
                      </span>
                      <SpeakButton text={p.term.word} lang={l.tts} />
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
            {dialog ? (
              <>
                <h3>Percakapan: {dialog.title}</h3>
                <p className="small muted">{dialog.scene}</p>
                <ul className="vocab book-dialog">
                  {dialog.lines.map((d) => (
                    <li key={d.id} className="vocab-row" data-who={d.who}>
                      <span className="book-dialog-who">{d.who === "a" ? dialog.partner : (dialog.you ?? "Kamu")}</span>
                      <TermView term={{ word: d.word, roman: d.roman, baca: d.baca }} lang={l} showNote={false} />
                      <span className="vocab-meaning">{d.meaning}</span>
                      <SpeakButton text={d.word} lang={l.tts} />
                    </li>
                  ))}
                </ul>
                <p className="small">
                  <Link href={`/bahasa/${l.slug}/pelajaran/?u=${u.id}&l=${LESSON_DIALOG}`}>Latih percakapan ini dengan bermain peran</Link>
                </p>
              </>
            ) : null}
            {free ? (
              <>
                <h3>Bicara bebas</h3>
                <p className="small muted">Jawab pertanyaan ini dengan kalimatmu sendiri. Contoh jawaban ada di pelajaran.</p>
                <ul className="vocab book-dialog">
                  {free.map((f) => (
                    <li key={f.id} className="vocab-row" data-who="a">
                      <TermView term={{ word: f.question.word, roman: f.question.roman, baca: f.question.baca }} lang={l} showNote={false} />
                      <span className="vocab-meaning">{f.question.meaning}</span>
                      <SpeakButton text={f.question.word} lang={l.tts} />
                    </li>
                  ))}
                </ul>
                <p className="small">
                  <Link href={`/bahasa/${l.slug}/pelajaran/?u=${u.id}&l=${LESSON_FREE}`}>Latih bicara bebas</Link>
                </p>
              </>
            ) : null}
            {grammar.length ? (
              <>
                <h3>Tata bahasa</h3>
                <div className="book-grammar-list">
                  {grammar.map((t) => (
                    <GrammarNote key={t.id} l={l} t={t} />
                  ))}
                </div>
              </>
            ) : null}
          </PremiumGate>
          {reads.length ? (
            <>
              <h3>Bacaan</h3>
              {reads.map((r) => (
                <ReadingBlock key={r.id} l={l} r={r} />
              ))}
            </>
          ) : null}
          <aside className="book-practice">
            <NotebookPen size={20} aria-hidden />
            <div>
              <strong>Latihan bab ini</strong>
              <p className="small muted">Pelajaran interaktif lima menit: dengar, susun kalimat, dan ucapkan. Unit dianggap lulus kalau skornya minimal 70%.</p>
              <div className="btn-row">
                <Link className="btn btn-primary btn-sm" href={`${base}pelajaran/?u=${u.id}&l=1`}>
                  <Play size={16} aria-hidden /> Mulai latihan
                </Link>
                <Link className="btn btn-sm" href={`${base}${u.id}/#kuis`}>
                  Kuis unit
                </Link>
              </div>
            </div>
          </aside>
        </>
      ),
    });
  }

  const exams = stage.exams.map((id) => examById[id]).filter(Boolean);
  if (exams.length) {
    chapters.push({
      id: "ujian",
      kicker: `Bab ${++n} · Penutup`,
      title: exams.length === 1 ? `Bersiap untuk ${exams[0].name}` : "Bersiap untuk ujian",
      body: (
        <>
          <p className="book-lead">Uji hasil belajar tingkat ini dengan soal yang meniru format ujian aslinya, dari tahap Dasar sampai Mahir.</p>
          {exams.map((e) => (
            <section key={e.id} className="book-exam">
              <h3>
                <ClipboardCheck size={18} aria-hidden /> {e.name}
              </h3>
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
                  <h4>Tips</h4>
                  <ul className="stage-tips">
                    {e.tips.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </>
              ) : null}
              <div className="btn-row">
                <Link className="btn btn-primary btn-sm" href={`/ujian/${e.id}/#bank-soal`}>
                  Latihan bank soal · {questionCount(e) + (e.bank?.length ?? 0)} soal
                </Link>
                <Link className="btn btn-sm" href={`/ujian/${e.id}/`}>
                  Halaman {e.name}
                </Link>
              </div>
            </section>
          ))}
        </>
      ),
    });
  }

  return chapters;
}
