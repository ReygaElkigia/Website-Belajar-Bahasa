"use client";

import Link from "@/components/Link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronRight, Mic, RotateCcw, Snail, SkipForward, Volume2, X } from "lucide-react";
import { speak, useVoiceStatus } from "@/lib/speech";
import { sfx } from "@/lib/sfx";
import { mainForm, norm, speechScore } from "@/lib/lessons";
import { Baca } from "@/components/Term";
import type { DailyPhrase } from "@/data/daily";
import {
  DAILY_BONUS,
  DAILY_TASKS,
  DAILY_TRIES,
  DAILY_XP,
  clearDailyMistake,
  dailyIndexes,
  dailyStreak,
  recordDaily,
  useDaily,
  useDailyLang,
  type DailyResult,
} from "@/lib/daily";

/** Batas kemiripan ucapan agar dianggap benar. Sedikit lebih ketat daripada latihan Ucapkan di pelajaran (0,6)
 * supaya mengucapkan separuh kalimat saja belum dianggap benar. */
const PASS_SCORE = 0.7;

interface Props {
  slug: string;
  tts: string;
  dir: "ltr" | "rtl";
  langName: string;
  phrases: DailyPhrase[];
}

/* ---------- Pengenal suara ---------- */

interface Rec {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
}

type RecCtor = new () => Rec;

function recognizer(): RecCtor | undefined {
  if (typeof window === "undefined") return undefined;
  const w = window as unknown as { SpeechRecognition?: RecCtor; webkitSpeechRecognition?: RecCtor };
  return w.SpeechRecognition || w.webkitSpeechRecognition;
}

/** Mikrofon sekali dengar: memanggil onHeard dengan semua kemungkinan teks yang tertangkap. */
function useMic(tts: string) {
  const [listening, setListening] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const rec = useRef<Rec | null>(null);
  useEffect(() => () => rec.current?.stop(), []);
  const listen = (onHeard: (alts: string[]) => void) => {
    const R = recognizer();
    if (!R) return;
    const r = new R();
    r.lang = tts;
    r.interimResults = false;
    r.maxAlternatives = 3;
    r.onresult = (e) => onHeard(Array.from(e.results[0] ?? []).map((a) => a.transcript));
    r.onerror = (e) =>
      setErr(e.error === "not-allowed" ? "Izin mikrofon ditolak. Izinkan mikrofon di pengaturan browser." : e.error === "no-speech" ? "Suaramu tidak terdengar. Coba lagi lebih dekat ke mikrofon." : "Suara tidak tertangkap. Coba lagi.");
    r.onend = () => setListening(false);
    rec.current = r;
    setErr(null);
    setListening(true);
    try {
      r.start();
    } catch {
      setListening(false);
    }
  };
  return { listening, err, listen };
}

/** Kemungkinan teks yang paling mirip dengan kalimat target. */
function bestOf(alts: string[], target: string) {
  let best = { text: alts[0] ?? "", score: 0 };
  for (const a of alts) {
    const s = speechScore(a, target);
    if (s > best.score) best = { text: a, score: s };
  }
  return best;
}

/* ---------- Penanda bagian yang meleset ---------- */

const NO_SPACE = /^(ja|zh|th)/;
const tokKey = (s: string) => norm(s).replace(/[\u064B-\u0652\u0670]/g, "").replace(/\s/g, "");

/**
 * Memotong kalimat target menjadi kata (atau huruf untuk bahasa tanpa spasi) dan menandai
 * yang tidak ada di ucapan yang tertangkap, memakai urutan sama terpanjang (LCS).
 */
function markMisses(target: string, heard: string, tts: string): { text: string; miss: boolean }[] {
  const noSpace = NO_SPACE.test(tts);
  const parts = noSpace ? Array.from(mainForm(target)) : mainForm(target).split(/(\s+)/);
  const keys = parts.map(tokKey);
  const said = noSpace ? Array.from(tokKey(heard)) : norm(heard).replace(/[\u064B-\u0652\u0670]/g, "").split(" ").filter(Boolean);
  const idx = keys.map((k, i) => (k ? i : -1)).filter((i) => i >= 0);
  const a = idx.map((i) => keys[i]);
  const m = a.length;
  const n = said.length;
  const d = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--)
    for (let j = n - 1; j >= 0; j--) d[i][j] = a[i] === said[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
  const hit = new Set<number>();
  for (let i = 0, j = 0; i < m && j < n; ) {
    if (a[i] === said[j]) {
      hit.add(idx[i]);
      i++;
      j++;
    } else if (d[i + 1][j] >= d[i][j + 1]) i++;
    else j++;
  }
  return parts.map((text, i) => ({ text, miss: !!keys[i] && !hit.has(i) }));
}

function Marked({ phrase, heard, tts, dir }: { phrase: DailyPhrase; heard: string; tts: string; dir: "ltr" | "rtl" }) {
  const parts = markMisses(phrase.word, heard, tts);
  return (
    <span className="daily-sentence" lang={tts} dir={dir}>
      {parts.map((p, i) =>
        p.miss ? (
          <mark key={i} className="daily-miss">
            {p.text}
          </mark>
        ) : (
          <span key={i}>{p.text}</span>
        ),
      )}
    </span>
  );
}

/* ---------- Kartu kalimat ---------- */

function Sentence({ phrase, tts, dir, heard, hidden = false }: { phrase: DailyPhrase; tts: string; dir: "ltr" | "rtl"; heard?: string; hidden?: boolean }) {
  return (
    <div className="daily-target" data-hidden={hidden || undefined}>
      <span className="daily-audio">
        <button type="button" className="ex-speak" onClick={() => speak(mainForm(phrase.word), tts)} aria-label="Dengarkan">
          <Volume2 size={22} strokeWidth={2} aria-hidden />
        </button>
        <button type="button" className="daily-slow" onClick={() => speak(mainForm(phrase.word), tts, { slow: true })} aria-label="Dengarkan pelan">
          <Snail size={18} strokeWidth={2} aria-hidden />
        </button>
      </span>
      {hidden ? (
        <span className="daily-target-text">
          <span className="daily-hidden-line" aria-hidden>
            {mainForm(phrase.word)
              .split(/\s+/)
              .slice(0, 8)
              .map((_, i) => (
                <i key={i} />
              ))}
          </span>
          <span className="small muted">Tulisannya disembunyikan. Dengarkan baik-baik, lalu tirukan suaranya. Putar ulang sesering yang kamu mau.</span>
        </span>
      ) : (
      <span className="daily-target-text">
        {heard !== undefined ? (
          <Marked phrase={phrase} heard={heard} tts={tts} dir={dir} />
        ) : (
          <span className="daily-sentence" lang={tts} dir={dir}>
            {phrase.word}
          </span>
        )}
        {phrase.roman && <span className="ex-roman">{phrase.roman}</span>}
        {phrase.baca && <Baca text={phrase.baca} className="ex-baca" />}
        <span className="daily-meaning">“{phrase.meaning}”</span>
      </span>
      )}
    </div>
  );
}

/* ---------- Satu tugas: 3 kesempatan ---------- */

interface Try {
  text: string;
  score: number;
}

function Task({
  phrase,
  no,
  tts,
  dir,
  canSpeak,
  voice,
  onResult,
  onNext,
  nextLabel,
}: {
  phrase: DailyPhrase;
  no: number;
  tts: string;
  dir: "ltr" | "rtl";
  canSpeak: boolean;
  /** Perangkat bisa membacakan kalimat. Tanpa suara, tulisannya terpaksa ditampilkan sejak awal. */
  voice: boolean;
  onResult: (r: DailyResult) => void;
  onNext: () => void;
  nextLabel: string;
}) {
  const [tries, setTries] = useState<Try[]>([]);
  const [skipped, setSkipped] = useState(false);
  const mic = useMic(tts);
  useEffect(() => {
    speak(mainForm(phrase.word), tts);
  }, [phrase, tts]);

  const passed = tries.some((t) => t.score >= PASS_SCORE);
  const failed = !passed && tries.length >= DAILY_TRIES;
  const over = passed || failed || skipped;
  const left = DAILY_TRIES - tries.length;
  const last = tries[tries.length - 1];
  const best = tries.reduce<Try | undefined>((b, t) => (!b || t.score > b.score ? t : b), undefined);

  const listen = () =>
    mic.listen((alts) => {
      const b = bestOf(alts, phrase.word);
      const next = [...tries, b];
      setTries(next);
      const ok = b.score >= PASS_SCORE;
      if (ok || next.length >= DAILY_TRIES) {
        (ok ? sfx.right : sfx.wrong)();
        onResult({ id: phrase.id, ok, heard: next.map((t) => t.text) });
      } else sfx.wrong();
    });

  const skip = () => {
    setSkipped(true);
    onResult({ id: phrase.id, ok: false, heard: tries.map((t) => t.text), skipped: true });
  };

  return (
    <div className="daily-task" data-state={passed ? "ok" : failed || skipped ? "bad" : undefined}>
      <div className="daily-task-head">
        <span className="tiny muted">
          Tugas {no} dari {DAILY_TASKS} · {phrase.theme}
        </span>
        <span className="daily-tries" aria-label={`Sisa ${left} kesempatan`}>
          {Array.from({ length: DAILY_TRIES }, (_, i) => (
            <i key={i} data-used={i < tries.length ? (tries[i].score >= PASS_SCORE ? "ok" : "bad") : undefined} />
          ))}
        </span>
      </div>
      <h2 className="daily-task-title">{over ? (passed ? "Bagus, ucapanmu benar!" : skipped ? "Dilewati" : "Belum tepat. Begini seharusnya:") : voice ? "Dengarkan, lalu tirukan suaranya" : "Ucapkan kalimat ini"}</h2>

      <Sentence phrase={phrase} tts={tts} dir={dir} heard={failed && best ? best.text : undefined} hidden={voice && !over} />
      {!voice && !over && <p className="daily-note small">Perangkat ini belum punya suara bahasa ini, jadi tulisannya ditampilkan. Tambahkan suaranya di pengaturan bahasa perangkat supaya bisa berlatih menirukan.</p>}

      {!over && (
        <>
          {canSpeak ? (
            <button type="button" className="ex-mic daily-mic" data-on={mic.listening || undefined} onClick={listen} disabled={mic.listening}>
              <Mic size={28} strokeWidth={2} aria-hidden />
              {mic.listening ? "Mendengarkan..." : tries.length ? `Coba lagi (sisa ${left} kesempatan)` : "Ketuk lalu bicara"}
            </button>
          ) : (
            <p className="daily-note small">
              Browser ini belum bisa mendengar suara. Buka Tutur di Chrome atau Edge (komputer atau Android), atau Safari di iPhone, untuk mengerjakan tugas
              bicara.
            </p>
          )}
          {last && (
            <p className="daily-heard small" role="status">
              <X size={15} aria-hidden /> Terdengar: “{last.text || "(tidak ada kata)"}” · kemiripan {Math.round(last.score * 100)}%. Dengarkan lagi, lalu ulangi.
            </p>
          )}
          {mic.err && <p className="small muted">{mic.err}</p>}
          <button type="button" className="btn btn-quiet btn-sm" onClick={skip}>
            <SkipForward size={15} aria-hidden /> Tidak bisa bicara sekarang
          </button>
        </>
      )}

      {over && (
        <div className="daily-after">
          {passed && last && (
            <p className="daily-heard small" data-ok>
              <Check size={15} aria-hidden /> Terdengar: “{last.text}” · kemiripan {Math.round(last.score * 100)}%. +{DAILY_XP} XP
            </p>
          )}
          {failed && (
            <div className="daily-said">
              <p className="small">
                Bagian yang <mark className="daily-miss">ditandai</mark> belum terdengar di ucapanmu. Yang kamu ucapkan:
              </p>
              <ol className="daily-said-list small">
                {tries.map((t, i) => (
                  <li key={i}>
                    “{t.text || "(tidak ada kata)"}” <span className="muted">· {Math.round(t.score * 100)}%</span>
                  </li>
                ))}
              </ol>
              <p className="tiny muted">Kalimat ini masuk ke review kesalahan supaya bisa kamu latih lagi.</p>
            </div>
          )}
          {skipped && <p className="small muted">Kalimat ini masuk ke review supaya bisa kamu latih lain waktu.</p>}
          <button type="button" className="btn btn-primary" onClick={onNext} autoFocus>
            {nextLabel} <ChevronRight size={18} aria-hidden />
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------- Latih lagi dari review ---------- */

function Retry({ phrase, slug, tts, dir, canSpeak }: { phrase: DailyPhrase; slug: string; tts: string; dir: "ltr" | "rtl"; canSpeak: boolean }) {
  const mic = useMic(tts);
  const [last, setLast] = useState<Try | null>(null);
  if (!canSpeak) return null;
  return (
    <div className="daily-retry">
      <button
        type="button"
        className="btn btn-sm"
        data-on={mic.listening || undefined}
        disabled={mic.listening}
        onClick={() =>
          mic.listen((alts) => {
            const b = bestOf(alts, phrase.word);
            setLast(b);
            if (b.score >= PASS_SCORE) {
              sfx.right();
              window.setTimeout(() => clearDailyMistake(slug, phrase.id), 1200);
            } else sfx.wrong();
          })
        }
      >
        <Mic size={15} aria-hidden /> {mic.listening ? "Mendengarkan..." : "Latih lagi"}
      </button>
      {last && (
        <span className="small" data-ok={last.score >= PASS_SCORE || undefined}>
          {last.score >= PASS_SCORE ? (
            <>
              <Check size={14} aria-hidden /> Benar! Dihapus dari review.
            </>
          ) : (
            <>
              Terdengar “{last.text || "(tidak ada kata)"}” · {Math.round(last.score * 100)}%
            </>
          )}
        </span>
      )}
      {mic.err && <span className="small muted">{mic.err}</span>}
      {last && last.score < PASS_SCORE && (
        <span className="daily-retry-mark">
          <Marked phrase={phrase} heard={last.text} tts={tts} dir={dir} />
        </span>
      )}
    </div>
  );
}

/* ---------- Halaman ---------- */

export function DailyPractice({ slug, tts, dir, langName, phrases }: Props) {
  const store = useDaily();
  const st = useDailyLang(slug);
  const [mounted, setMounted] = useState(false);
  const [canSpeak, setCanSpeak] = useState(true);
  useEffect(() => {
    setMounted(true);
    setCanSpeak(!!recognizer());
  }, []);
  const byId = useMemo(() => new Map(phrases.map((p) => [p.id, p])), [phrases]);
  const tasks = dailyIndexes(st.day, phrases.length).map((i) => phrases[i]);
  const results = new Map(st.results.map((r) => [r.id, r]));
  const [current, setCurrent] = useState<string | null>(null);
  const voiceStatus = useVoiceStatus(tts);
  const voice = voiceStatus !== "missing" && voiceStatus !== "unsupported";
  const reviewRef = useRef<HTMLDivElement>(null);
  const taskRef = useRef<HTMLDivElement>(null);
  // Tiap ganti tugas, bawa kartunya ke atas layar.
  useEffect(() => {
    if (current) taskRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [current]);

  if (!mounted) return <div className="daily-card daily-loading" aria-busy="true" />;

  const doneCount = tasks.filter((t) => results.has(t.id)).length;
  const rightCount = tasks.filter((t) => results.get(t.id)?.ok).length;
  const firstOpen = tasks.find((t) => !results.has(t.id));
  const allDone = doneCount >= DAILY_TASKS;
  const run = dailyStreak(store[slug]);
  const themes = [...new Set(tasks.map((t) => t.theme))];

  const mistakes = [...st.mistakes]
    .reverse()
    .map((m) => ({ m, p: byId.get(m.id) }))
    .filter((x): x is { m: (typeof st.mistakes)[number]; p: DailyPhrase } => !!x.p);
  const todayMistakes = mistakes.filter((x) => x.m.date === st.date && tasks.some((t) => t.id === x.m.id));
  const olderMistakes = mistakes.filter((x) => !todayMistakes.includes(x));

  if (current) {
    const k = tasks.findIndex((t) => t.id === current);
    const phrase = tasks[k];
    if (phrase) {
      const nextOpen = tasks.find((t, i) => i > k && !results.has(t.id)) ?? tasks.find((t) => t.id !== current && !results.has(t.id));
      return (
        <div className="daily-card" ref={taskRef}>
          <div className="daily-top">
            <button type="button" className="btn btn-quiet btn-sm" onClick={() => setCurrent(null)}>
              <X size={16} aria-hidden /> Tutup
            </button>
            <span className="daily-dots" aria-label={`${doneCount} dari ${DAILY_TASKS} tugas selesai`}>
              {tasks.map((t) => (
                <i key={t.id} data-state={results.has(t.id) ? (results.get(t.id)!.ok ? "ok" : "bad") : t.id === current ? "now" : undefined} />
              ))}
            </span>
          </div>
          <Task
            key={phrase.id}
            phrase={phrase}
            no={k + 1}
            tts={tts}
            dir={dir}
            canSpeak={canSpeak}
            voice={voice}
            onResult={(r) => recordDaily(slug, r)}
            nextLabel={nextOpen ? "Lanjut" : "Lihat hasil"}
            onNext={() => {
              if (nextOpen) setCurrent(nextOpen.id);
              else {
                setCurrent(null);
                window.setTimeout(() => reviewRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
              }
            }}
          />
        </div>
      );
    }
  }

  return (
    <div className="stack">
      <div className="daily-card">
        <div className="daily-head">
          <div>
            <p className="tiny muted">
              Hari ke-{st.day + 1} · {themes.join(", ")}
            </p>
            <h2 className="daily-title">{allDone ? "Tugas hari ini tuntas!" : `Tugas bicara hari ini: ${doneCount}/${DAILY_TASKS}`}</h2>
            <p className="small muted">
              {allDone
                ? `${rightCount} dari ${DAILY_TASKS} kalimat benar. Lima kalimat baru menunggu besok.`
                : `Dengarkan ${DAILY_TASKS} kalimat bahasa ${langName}, lalu tirukan suaranya. Tulisannya baru muncul setelah kamu mencoba. Tiap kalimat punya ${DAILY_TRIES} kesempatan. +${DAILY_XP} XP per kalimat benar, +${DAILY_BONUS} XP kalau kelimanya selesai.`}
            </p>
          </div>
          {run > 0 && (
            <span className="daily-run" title="Hari berturut-turut tugas harian tuntas">
              {run} hari
            </span>
          )}
        </div>

        <ol className="daily-list">
          {tasks.map((t, i) => {
            const r = results.get(t.id);
            return (
              <li key={t.id} data-state={r ? (r.ok ? "ok" : "bad") : undefined}>
                <button type="button" className="daily-item" onClick={() => setCurrent(t.id)} disabled={!!r}>
                  <span className="daily-item-no" aria-hidden>
                    {r ? r.ok ? <Check size={16} /> : <X size={16} /> : i + 1}
                  </span>
                  <span className="daily-item-body">
                    {r ? (
                      <span lang={tts} dir={dir} className="daily-item-word">
                        {t.word}
                      </span>
                    ) : (
                      <span className="daily-item-word">Kalimat {i + 1}</span>
                    )}
                    <span className="tiny muted">
                      {r ? t.meaning : `${t.theme} · tulisannya muncul setelah dikerjakan`}
                      {r && ` · ${r.ok ? `benar di percobaan ke-${r.heard.length}` : r.skipped ? "dilewati" : "salah 3 kali"}`}
                    </span>
                  </span>
                  {!r && <ChevronRight size={18} aria-hidden className="daily-item-go" />}
                </button>
              </li>
            );
          })}
        </ol>

        {!allDone && firstOpen && (
          <button type="button" className="btn btn-primary btn-lg daily-go" onClick={() => setCurrent(firstOpen.id)}>
            <Mic size={20} aria-hidden /> {doneCount ? "Lanjutkan tugas" : "Mulai tugas harian"}
          </button>
        )}
        {allDone && (
          <Link href="/" className="btn daily-go">
            Kembali ke beranda
          </Link>
        )}
      </div>

      <div className="daily-card" ref={reviewRef} id="review">
        <h2 className="daily-title">Review kesalahan</h2>
        {!mistakes.length ? (
          <p className="small muted">
            {st.results.length ? "Belum ada kesalahan. Semua kalimat terucap dengan benar." : "Kalimat yang salah tiga kali atau dilewati akan muncul di sini, lengkap dengan bagian yang perlu diperbaiki."}
          </p>
        ) : (
          <>
            <p className="small muted">
              Bagian yang <mark className="daily-miss">ditandai</mark> belum terdengar di ucapanmu. Dengarkan pelan, lalu ketuk “Latih lagi”. Kalimat yang berhasil
              diucapkan akan hilang dari daftar ini.
            </p>
            {[
              { title: "Hari ini", list: todayMistakes },
              { title: "Sebelumnya", list: olderMistakes },
            ]
              .filter((g) => g.list.length)
              .map((g) => (
                <section key={g.title} className="daily-review-group">
                  <h3 className="small">{g.title}</h3>
                  <ul className="daily-review">
                    {g.list.map(({ m, p }) => {
                      const best = m.heard.reduce((b, h) => (speechScore(h, p.word) > speechScore(b, p.word) ? h : b), m.heard[0] ?? "");
                      return (
                        <li key={m.id} className="daily-review-item">
                          <Sentence phrase={p} tts={tts} dir={dir} heard={m.heard.length ? best : undefined} />
                          <p className="tiny muted">
                            {m.heard.length ? (
                              <>
                                Kamu mengucapkan:{" "}
                                {m.heard.map((h, i) => (
                                  <span key={i}>
                                    {i > 0 && " · "}“{h || "(tidak ada kata)"}”
                                  </span>
                                ))}
                              </>
                            ) : (
                              "Dilewati, belum dicoba."
                            )}
                          </p>
                          <Retry phrase={p} slug={slug} tts={tts} dir={dir} canSpeak={canSpeak} />
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ))}
          </>
        )}
        {mistakes.length > 0 && (
          <p className="tiny muted mt-4">
            <RotateCcw size={12} aria-hidden /> Daftar ini menyimpan {mistakes.length} kalimat terakhir yang belum berhasil.
          </p>
        )}
      </div>
    </div>
  );
}
