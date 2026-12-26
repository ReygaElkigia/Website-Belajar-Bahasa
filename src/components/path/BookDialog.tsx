"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeftRight, ArrowRight, Check, Eye, Headphones, Mic, Pause, Play, RotateCcw, Volume2 } from "lucide-react";
import { Baca } from "@/components/Term";
import { Bubble } from "@/components/lesson/DialogExercises";
import { burst, buzz, calm } from "@/components/lesson/lessonFx";
import { speechScore, voiceOf, type DialogLine, type DialogPack } from "@/lib/lessons";
import { gainXp, noteSkill } from "@/lib/progress";
import { sfx } from "@/lib/sfx";
import { speak, stopSpeaking } from "@/lib/speech";
import { useMic } from "@/lib/useMic";
import { usePlayList } from "@/lib/usePlayList";

type Who = DialogLine["who"];
interface Props {
  dialog: DialogPack;
  slug: string;
  tts: string;
  dir: "ltr" | "rtl";
}

/** Nada berbeda supaya dua tokoh dengan suara perangkat yang sama tetap terbedakan. */
const PITCH: Record<Who, number> = { a: 0.9, b: 1.12 };
/** Kecocokan ucapan minimal (0..1), sama dengan pelajaran Percakapan. */
const SPEAK_PASS = 0.6;
const XP_ROLE = 5;

const nameOf = (d: DialogPack, who: Who) => (who === "a" ? d.partner : (d.you ?? "Kamu"));

/** Percakapan bab: didengarkan baris demi baris, atau dimainkan sebagai salah satu tokohnya. */
export function BookDialog(props: Props) {
  const { dialog } = props;
  const [role, setRole] = useState<Who | null>(null);
  const [round, setRound] = useState(0);
  const pick = (r: Who | null) => {
    stopSpeaking();
    setRole(r);
    setRound(round + 1);
  };
  const tabs: { id: Who | null; label: string }[] = [
    { id: null, label: "Dengarkan" },
    { id: "b", label: dialog.you ? `Jadi ${dialog.you}` : "Jadi dirimu" },
    { id: "a", label: `Jadi ${dialog.partner}` },
  ];
  return (
    <div className="bk-dialog">
      <p className="small muted">{dialog.scene}</p>
      <div className="seg bk-roles" role="radiogroup" aria-label="Cara memakai percakapan">
        {tabs.map((t) => (
          <button key={t.label} type="button" role="radio" aria-checked={role === t.id} onClick={() => role !== t.id && pick(t.id)}>
            {t.id === null ? <Headphones size={16} aria-hidden /> : <Mic size={16} aria-hidden />} {t.label}
          </button>
        ))}
      </div>
      {role === null ? <Listen {...props} /> : <RolePlay key={round} {...props} role={role} again={() => pick(role)} swap={() => pick(role === "a" ? "b" : "a")} />}
    </div>
  );
}

function Listen({ dialog, tts, dir }: Props) {
  const [meaning, setMeaning] = useState(true);
  const lines = dialog.lines;
  const { on, all, play, halt } = usePlayList(
    lines.map(voiceOf),
    tts,
    false,
    lines.map((l) => PITCH[l.who]),
  );
  const box = useRef<HTMLOListElement>(null);
  useEffect(() => {
    if (all && on !== null) box.current?.children[on]?.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" });
  }, [all, on]);
  return (
    <>
      <div className="dlg-tools">
        <button type="button" className="btn btn-sm" onClick={() => (all ? halt() : play(0, true))}>
          {all ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />} {all ? "Hentikan" : "Putar percakapan"}
        </button>
        <label className="dlg-toggle">
          <input type="checkbox" checked={meaning} onChange={(e) => setMeaning(e.target.checked)} /> Tampilkan arti
        </label>
      </div>
      <ol className="dlg-chat bk-chat" ref={box} data-live={all || undefined}>
        {lines.map((l, i) => (
          <Bubble key={l.id} line={l} who={nameOf(dialog, l.who)} tts={tts} dir={dir} meaning={meaning} active={on === i} onPlay={() => play(i, false)} />
        ))}
      </ol>
    </>
  );
}

/** Bermain peran: baris lawan bicara dibacakan, baris sendiri diucapkan. */
function RolePlay({ dialog, slug, tts, dir, role, again, swap }: Props & { role: Who; again: () => void; swap: () => void }) {
  const { lines } = dialog;
  const [at, setAt] = useState(0);
  const [peek, setPeek] = useState(false);
  const [heard, setHeard] = useState<{ text: string; score: number } | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const now = useRef<HTMLLIElement>(null);
  const line = lines[at];
  const mine = line?.who === role;
  const total = lines.filter((l) => l.who === role).length;
  const said = lines.slice(0, at).filter((l) => l.who === role).length;

  const mic = useMic(tts, (guesses) => {
    if (!line) return;
    const score = Math.max(0, ...guesses.map((g) => speechScore(g, line.word)));
    const ok = score >= SPEAK_PASS;
    setHeard({ text: guesses[0] ?? "", score });
    setPeek(true);
    noteSkill(slug, "bicara", ok);
    buzz(ok);
    if (!ok) return sfx.wrong();
    sfx.right();
    burst(now.current);
  });

  // Lawan bicara berbicara, lalu giliran berikutnya.
  useEffect(() => {
    if (!line || mine) return;
    const since = Date.now();
    let done = false;
    let timer = 0;
    const next = () => {
      if (done) return;
      done = true;
      window.clearTimeout(timer);
      // Perangkat tanpa suara bahasa ini langsung "selesai": beri waktu membaca.
      timer = window.setTimeout(() => setAt(at + 1), Date.now() - since < 250 ? 1800 : 450);
    };
    timer = window.setTimeout(next, 5000 + line.word.length * 260);
    speak(voiceOf(line), tts, { pitch: PITCH[line.who], onEnd: next });
    return () => {
      done = true;
      window.clearTimeout(timer);
      stopSpeaking();
    };
  }, [at, line, mine, tts]);

  // Baris terbaru selalu terlihat.
  useEffect(() => {
    if (at) box.current?.lastElementChild?.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" });
  }, [at, peek, heard]);

  const go = () => {
    mic.stop();
    stopSpeaking();
    setPeek(false);
    setHeard(null);
    setAt(at + 1);
    sfx.tap();
  };

  const ended = at >= lines.length;
  const paid = useRef(false);
  useEffect(() => {
    if (!ended || paid.current) return;
    paid.current = true;
    sfx.done();
    gainXp(XP_ROLE, "Bermain peran", slug);
  }, [ended, slug]);

  return (
    <div className="bk-play" ref={box}>
      <p className="small bk-turn" role="status">
        {ended ? "Percakapan selesai" : mine ? "Giliranmu bicara" : `${nameOf(dialog, line.who)} sedang bicara`} · {said} dari {total} barismu
      </p>
      <ol className="dlg-chat bk-chat">
        {lines.slice(0, ended ? at : mine ? at : at + 1).map((l, i) => (
          <Bubble key={l.id} line={l} who={nameOf(dialog, l.who)} side={l.who === role ? "b" : "a"} tts={tts} dir={dir} active={i === at} />
        ))}
        {!ended && mine && (
          <li className="dlg-line dlg-yours" data-who="b" ref={now}>
            <span className="dlg-who">{nameOf(dialog, role)}</span>
            <div className="dlg-bubble dlg-say">
              <span className="dlg-meaning">Katakan: “{line.meaning}”</span>
              {peek ? (
                <div className="dlg-text">
                  <span lang={tts} dir={dir}>
                    {line.word}
                  </span>
                  {line.roman && <span className="dlg-roman">{line.roman}</span>}
                  {line.baca && <Baca text={line.baca} className="dlg-roman" />}
                </div>
              ) : (
                <button type="button" className="btn btn-quiet btn-sm dlg-peek" onClick={() => setPeek(true)}>
                  <Eye size={16} aria-hidden /> Lihat kalimatnya
                </button>
              )}
            </div>
          </li>
        )}
      </ol>
      {ended ? (
        <div className="bk-end">
          <p>
            <Check size={20} strokeWidth={3} aria-hidden />
            <span>
              <strong>{role === "b" && !dialog.you ? "Kamu ikut bicara sampai akhir percakapan." : `Kamu memerankan ${nameOf(dialog, role).toLowerCase()} sampai akhir percakapan.`}</strong>{" "}
              <span className="xp-chip">+{XP_ROLE} XP</span>
            </span>
          </p>
          <div className="btn-row">
            <button type="button" className="btn btn-primary btn-sm" onClick={swap}>
              <ArrowLeftRight size={16} aria-hidden /> Tukar peran
            </button>
            <button type="button" className="btn btn-sm" onClick={again}>
              <RotateCcw size={16} aria-hidden /> Ulangi
            </button>
          </div>
        </div>
      ) : mine ? (
        <div className="bk-say">
          {(heard || mic.err) && (
            <p className="small" role="status" data-ok={(heard && heard.score >= SPEAK_PASS) || undefined}>
              {mic.err ??
                (heard!.score >= SPEAK_PASS
                  ? `Pas! Terdengar: “${heard!.text}”`
                  : `Terdengar: “${heard!.text}”. Dengarkan contohnya, lalu coba lagi.`)}
            </p>
          )}
          <div className="btn-row">
            {mic.can && (
              <button type="button" className="btn btn-sm bk-mic" data-on={mic.on || undefined} onClick={mic.start} disabled={mic.on}>
                <Mic size={16} aria-hidden /> {mic.on ? "Mendengarkan..." : heard ? "Ucapkan lagi" : "Ucapkan"}
              </button>
            )}
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => {
                setPeek(true);
                speak(voiceOf(line), tts, { pitch: PITCH[role] });
              }}
            >
              <Volume2 size={16} aria-hidden /> Contoh
            </button>
            <button type="button" className="btn btn-primary btn-sm" onClick={go}>
              {heard && heard.score >= SPEAK_PASS ? "Lanjut" : "Sudah kuucapkan"} <ArrowRight size={16} aria-hidden />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
