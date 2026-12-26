/**
 * Isi Buku pelajaran satu tingkat, dirakit di server dari data yang sudah
 * ada: aksara, kanji, kosakata dan frasa unit, catatan tata bahasa, bacaan
 * lengkap dengan soalnya, dan gambaran ujian. Semua bab ada di satu halaman;
 * StageBook menampilkannya satu per satu seperti membalik halaman buku.
 */
import type { ReactNode } from "react";
import Link from "@/components/Link";
import { ClipboardCheck, Lightbulb, PenTool } from "lucide-react";
import type { Language } from "@/data/types";
import { unitsFor } from "@/data/curriculum";
import { grammarByUnit } from "@/data/stagePlan";
import { readingsFor, type Reading } from "@/data/readings";
import { examById, questionCount } from "@/data/exams";
import { kanjiIndex } from "@/data/kanji";
import { LEVEL_INFO } from "@/data/kanji/meta";
import { stagesFor, type LevelStage } from "@/data/levelPaths";
import { stageGuide } from "@/data/stageGuides";
import { GlyphGrid } from "@/components/GlyphGrid";
import { Reader } from "@/components/Reader";
import { storyWords } from "@/lib/storyWords";
import { unitPacks } from "@/lib/unitPacks";
import { PremiumGate } from "@/components/account/PremiumGate";
import { BookUnit, type UnitChapter } from "./BookUnit";
import type { BookPage } from "./StageBook";

/** Bagian-bagian yang ada di satu bab unit, untuk tombol lompat dan "lanjut dari". */
const partsOf = (u: UnitChapter, reads: boolean) =>
  [
    u.words.length > 0 && { id: "kosakata", label: "Kosakata" },
    u.phrases.length > 0 && { id: "frasa", label: "Frasa" },
    u.dialog && { id: "percakapan", label: "Percakapan" },
    u.free && { id: "bebas", label: "Bicara bebas" },
    u.topics.length > 0 && { id: "tata", label: "Tata bahasa" },
    reads && { id: "bacaan", label: "Bacaan" },
    { id: "uji", label: "Uji bab" },
  ].filter((x): x is { id: string; label: string } => !!x);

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
export function stageBook(l: Language, stage: LevelStage): BookPage[] {
  const lv = new Set<string>(stage.cefr);
  const all = unitsFor(l.slug);
  const units = all.filter((u) => lv.has(u.level));
  const unitIds = new Set<string>(units.map((u) => u.id));
  const first = stagesFor(l.slug)[0]?.id === stage.id;
  const guide = stageGuide(l.slug, stage.id);
  const base = `/bahasa/${l.slug}/`;
  const chapters: BookPage[] = [];
  let n = 0;

  // Tata bahasa: topik yang terikat ke unit masuk bab unit itu; sisanya dibagi rata ke bab unit secara berurutan.
  const byUnit = grammarByUnit(l.slug, all, stage.cefr);
  const packs = unitPacks(l);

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
          Buka bab satu per satu. Ketuk kata, frasa, atau kalimat untuk mendengarnya, lalu mainkan percakapannya sebagai salah satu tokoh. Di akhir bab ada
          uji singkat: kalau nilainya 70% ke atas, babnya ditandai selesai.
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
          <div className="btn-row">
            <Link className="btn btn-sm" href={`${base}huruf/`}>
              <PenTool size={16} aria-hidden /> Latih huruf dan kuisnya
            </Link>
          </div>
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
          <p className="book-lead">{info.blurb} Ketuk satu kanji untuk melihat bacaan, contoh kata, dan goresannya.</p>
          <ul className="stage-kanji" lang="ja">
            {rows.map(([k, meaning]) => (
              <li key={k}>
                <Link href={`${base}kanji/${stage.kanji}/?kelompok=${encodeURIComponent(k)}`}>
                  <span className="stage-kanji-char">{k}</span>
                  <span className="tiny" lang="id">
                    {meaning}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link className="btn btn-sm" href={`${base}kanji/${stage.kanji}/`}>
            Buka semua kanji {info.label}, kartu, dan kuisnya
          </Link>
        </>
      ),
    });
  }

  for (const u of units) {
    const ui = all.findIndex((x) => x.id === u.id);
    const pack = packs.find((x) => x.id === u.id)!;
    const grammar = byUnit.get(u.id) ?? [];
    const reads = readAfter.get(u.id) ?? [];
    const chapter: UnitChapter = {
      id: u.id,
      level: u.level,
      summary: u.summary,
      words: pack.words,
      phrases: pack.phrases,
      dialog: pack.dialog,
      free: pack.free,
      topics: grammar.map(({ id, title, body, examples, drills }) => ({ id, title, body, examples, drills })),
    };
    chapters.push({
      id: u.id,
      kicker: `Bab ${++n} · Unit ${ui + 1} · ${u.level}`,
      title: u.title,
      unit: u.id,
      level: u.level,
      parts: partsOf(chapter, reads.length > 0),
      body: (
        <BookUnit
          slug={l.slug}
          name={l.name}
          tts={l.tts}
          dir={l.dir}
          unit={chapter}
          reads={reads.length ? reads.map((r) => <ReadingBlock key={r.id} l={l} r={r} />) : undefined}
        />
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
