"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AlarmClock, Check, ChevronDown, Mic, X } from "lucide-react";
import type { DailyPhrase } from "@/data/daily";
import {
  DAILY_BONUS,
  DAILY_TASKS,
  DAILY_XP,
  clearDailyMistake,
  dailyIndexes,
  dailyStreak,
  recordDaily,
  untilMidnight,
  useDaily,
  useDailyLang,
  useMinute,
} from "@/lib/daily";
import { mainForm, speechScore } from "@/lib/lessons";
import { sfx } from "@/lib/sfx";
import { speak, useVoiceStatus } from "@/lib/speech";
import { micSupported } from "@/lib/useMic";
import { Marked, PhraseRow, type DailyLangProps } from "./PhraseRow";
import { RoomEnd } from "./RoomEnd";
import { SpeakRoom } from "./SpeakRoom";
import { StreakCalendar } from "./StreakCalendar";

/** Banyaknya kalimat dalam satu sesi latihan ulang. */
const SESSION = 8;
const PARAM = "latih";

/** Panggung yang sedang terbuka: tugas hari ini, atau latihan ulang. Kalimatnya disimpan supaya tidak berganti saat lewat tengah malam. */
interface Room {
  today: boolean;
  list: DailyPhrase[];
  key: number;
}

export function DailyPractice({ phrases, ...lang }: DailyLangProps & { phrases: DailyPhrase[] }) {
  const { slug, tts, dir, langName } = lang;
  const store = useDaily();
  const st = useDailyLang(slug);
  const now = useMinute();
  const [room, setRoom] = useState<Room | null>(null);
  const [all, setAll] = useState(false);
  const pushed = useRef(false);
  const nonce = useRef(0);
  const opener = useRef<HTMLElement | null>(null);
  const byId = useMemo(() => new Map(phrases.map((p) => [p.id, p])), [phrases]);
  const voiceStatus = useVoiceStatus(tts);
  const voice = voiceStatus !== "missing" && voiceStatus !== "unsupported";

  const tasks = dailyIndexes(st.day, phrases.length).map((i) => phrases[i]);
  const results = new Map(st.results.map((r) => [r.id, r]));
  const done = tasks.filter((t) => results.has(t.id)).length;
  const right = tasks.filter((t) => results.get(t.id)?.ok).length;
  const over = done >= DAILY_TASKS;

  const close = useCallback(() => {
    setRoom(null);
    requestAnimationFrame(() => opener.current?.isConnected && opener.current.focus({ preventScroll: true }));
  }, []);
  const show = (list: DailyPhrase[], today = false) => {
    sfx.primary();
    if (!room) {
      opener.current = document.activeElement as HTMLElement | null;
      window.history.pushState(null, "", `?${PARAM}=1`);
      pushed.current = true;
    }
    setRoom({ list, today, key: ++nonce.current });
  };
  const exit = () => {
    sfx.tap();
    if (pushed.current) window.history.back();
    else close();
  };
  // Tombol Kembali menutup panggung. Halaman yang dimuat ulang saat berlatih kembali ke daftarnya.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).has(PARAM)) window.history.replaceState(null, "", window.location.pathname);
    const onPop = () => {
      pushed.current = false;
      if (new URLSearchParams(window.location.search).has(PARAM)) window.history.replaceState(null, "", window.location.pathname);
      close();
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [close]);

  if (!now) return <div className="dl-panel dl-loading" aria-busy="true" />;

  const run = dailyStreak(store[slug]);
  const themes = [...new Set(tasks.map((t) => t.theme))];
  const next = dailyIndexes(st.day + 1, phrases.length).map((i) => phrases[i]);
  const mistakes = [...st.mistakes].reverse().flatMap((m) => {
    const p = byId.get(m.id);
    return p ? [{ m, p }] : [];
  });
  const shown = all ? mistakes : mistakes.slice(0, 3);
  const practice = (list: DailyPhrase[]) => show(list.slice(0, SESSION));

  return (
    <div className="dl-hub">
      <section className="dl-panel dl-today" data-over={over || undefined} aria-labelledby="dl-today-title">
        <div className="dl-today-head">
          <p className="dl-kicker">
            Hari ke-{st.day + 1} · {themes.join(", ")}
          </p>
          <h2 id="dl-today-title">{over ? "Tugas hari ini tuntas!" : done ? `Tinggal ${DAILY_TASKS - done} kalimat lagi` : "Lima kalimat untuk hari ini"}</h2>
          <p className="dl-clock">
            <AlarmClock size={16} aria-hidden /> {over ? "Kalimat baru dalam" : "Hari berganti dalam"} {untilMidnight(now).text}
          </p>
        </div>
        <ol className="dl-stops">
          {tasks.map((t, i) => {
            const r = results.get(t.id);
            const state = r ? (r.ok ? "ok" : "bad") : undefined;
            const label = r ? `Kalimat ${i + 1}, ${r.ok ? "benar" : "perlu diulang"}. Dengarkan` : `Kalimat ${i + 1}`;
            return (
              <li key={t.id} data-state={state} data-next={(!r && i === tasks.findIndex((x) => !results.has(x.id))) || undefined}>
                <button type="button" aria-label={label} onClick={() => (r ? speak(mainForm(t.word), tts) : show(tasks, true))}>
                  {r ? r.ok ? <Check size={26} strokeWidth={3.2} aria-hidden /> : <X size={26} strokeWidth={3.2} aria-hidden /> : i + 1}
                </button>
              </li>
            );
          })}
        </ol>
        {over ? (
          <p className="dl-sum">
            {right} dari {DAILY_TASKS} kalimat benar. Besok: {[...new Set(next.map((p) => p.theme))].join(", ")}.
          </p>
        ) : (
          <>
            <button type="button" className="btn btn-primary btn-lg dl-start" onClick={() => show(tasks, true)}>
              <Mic size={22} aria-hidden /> {done ? "Lanjutkan" : "Mulai"}
            </button>
            <p className="dl-sum">
              {DAILY_XP} XP tiap kalimat yang benar, bonus {DAILY_BONUS} XP kalau kelimanya selesai.
            </p>
          </>
        )}
        {done > 0 && (
          <details className="dl-fold" open={over}>
            <summary>
              Kalimat hari ini <ChevronDown size={18} aria-hidden />
            </summary>
            <ul className="dl-rows">
              {tasks.flatMap((t) => {
                const r = results.get(t.id);
                return r ? [<PhraseRow key={t.id} phrase={t} lang={lang} state={r.ok ? "ok" : "bad"} note={r.quiet ? "Disusun, belum diucapkan" : r.skipped ? "Dilewati" : undefined} />] : [];
              })}
            </ul>
          </details>
        )}
      </section>

      <StreakCalendar st={st} run={run} phrases={phrases} lang={lang} onPractice={practice} />

      <section className="dl-panel" id="review" aria-labelledby="dl-review-title">
        <div className="dl-review-head">
          <h2 id="dl-review-title">Perlu diulang</h2>
          {mistakes.length > 0 && (
            <button type="button" className="btn btn-primary" onClick={() => practice(mistakes.map((x) => x.p))}>
              <Mic size={18} aria-hidden /> Latih {Math.min(SESSION, mistakes.length)} kalimat
            </button>
          )}
        </div>
        {!mistakes.length ? (
          <p className="small muted">{st.results.length || st.doneDates.length ? "Kosong. Semua kalimat sudah terucap dengan benar." : "Kalimat yang belum berhasil kamu ucapkan dikumpulkan di sini."}</p>
        ) : (
          <>
            <p className="small muted">Kalimat hilang dari sini setelah kamu ucapkan dengan benar.</p>
            <ul className="dl-rows">
              {shown.map(({ m, p }) => {
                const best = m.heard.reduce((b, h) => (speechScore(h, p.word) > speechScore(b, p.word) ? h : b), m.heard[0] ?? "");
                return (
                  <PhraseRow key={m.id} phrase={p} lang={lang} note={m.heard.length ? undefined : "Belum sempat diucapkan"}>
                    {best && (
                      <details className="dl-why">
                        <summary>Lihat yang belum terdengar</summary>
                        <Marked phrase={p} heard={best} lang={lang} />
                        <span className="small">
                          Yang terdengar: <span lang={tts} dir={dir}>“{best}”</span>
                        </span>
                      </details>
                    )}
                  </PhraseRow>
                );
              })}
            </ul>
            {mistakes.length > 3 && (
              <button type="button" className="btn btn-sm dl-more" aria-expanded={all} onClick={() => setAll(!all)}>
                {all ? "Tampilkan sedikit" : `Tampilkan semua (${mistakes.length})`}
              </button>
            )}
          </>
        )}
      </section>

      {room && (
        <SpeakRoom
          key={room.key}
          lang={lang}
          title={room.today ? `Tugas harian bahasa ${langName}` : "Latihan ulang"}
          phrases={room.list}
          pool={phrases.slice(0, 60)}
          before={room.today ? st.results : undefined}
          voice={voice}
          onExit={exit}
          onResult={(r) => {
            if (room.today) recordDaily(slug, r);
            // Disusun saja belum cukup, kecuali peramban ini memang tidak bisa mendengar.
            else if (r.ok && (!r.quiet || !micSupported())) clearDailyMistake(slug, r.id);
          }}
          end={(list) => (
            <RoomEnd
              lang={lang}
              phrases={room.list}
              results={list}
              streak={room.today ? { run, days: st.doneDates } : undefined}
              tomorrow={room.today ? [...new Set(next.map((p) => p.theme))].join(", ") : undefined}
              onAgain={(l) => show(l)}
              onExit={exit}
            />
          )}
        />
      )}
    </div>
  );
}
