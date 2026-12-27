"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Blocks, Check, Eye, Languages, ListChecks, Mic, Pause, Play, RotateCcw, Target, Volume2, X } from "lucide-react";
import type { PlayScene, Say } from "@/data/workHelp";
import type { WriteLang } from "@/components/menulis/text";
import { Bubble } from "@/components/lesson/DialogExercises";
import { burst, buzz, calm } from "@/components/lesson/lessonFx";
import { SentenceBuild } from "@/components/kalimat/SentenceBuild";
import { ScoreRing } from "@/components/exam/ScoreRing";
import { tuu } from "@/lib/companion";
import { shuffle } from "@/lib/decks";
import { noteSkill } from "@/lib/progress";
import { sfx } from "@/lib/sfx";
import { speak, stopSpeaking, useVoiceStatus } from "@/lib/speech";
import { useMic } from "@/lib/useMic";
import { usePlayList } from "@/lib/usePlayList";
import { Face } from "./Face";

export const WAYS = [
  { id: "pilih", label: "Pilih", icon: ListChecks, about: "Pilih jawaban yang paling tepat dari tiga pilihan." },
  { id: "susun", label: "Susun", icon: Blocks, about: "Susun jawabannya dari potongan kalimat." },
  { id: "bicara", label: "Bicara", icon: Mic, about: "Jawab dengan kata-katamu sendiri, lalu nilai dirimu." },
] as const;
export type Way = (typeof WAYS)[number]["id"];

/** Nada berbeda supaya dua tokoh dengan suara perangkat yang sama tetap terbedakan. */
const PITCH = { them: 0.9, you: 1.12 };

interface Props {
  scene: PlayScene;
  lang: WriteLang;
  /** Nilai terbaik per cara berlatih. */
  best: Record<string, number>;
  /** Menyimpan nilai; hasilnya XP yang didapat. */
  onDone: (way: Way, score: number) => number;
  /** Tautan ke latihan berikutnya. */
  next?: React.ReactNode;
}

/** Percakapan kerja: lawan bicara bereaksi terhadap tiap jawaban. */
export function RolePlay(props: Props) {
  const { scene, best } = props;
  const [way, setWay] = useState<Way>(() => WAYS.find((w) => best[w.id] === undefined)?.id ?? "pilih");
  const [round, setRound] = useState(0);
  const start = (w: Way) => {
    stopSpeaking();
    setWay(w);
    setRound((r) => r + 1);
  };
  return (
    <>
      <div className="seg wt-tabs kr-ways" role="radiogroup" aria-label="Cara menjawab">
        {WAYS.map((w) => (
          <button key={w.id} type="button" role="radio" aria-checked={way === w.id} onClick={() => way !== w.id && (sfx.tap(), stopSpeaking(), setWay(w.id), setRound(0))}>
            {best[w.id] !== undefined ? <Check size={16} strokeWidth={3} aria-hidden /> : <w.icon size={16} aria-hidden />} {w.label}
            {best[w.id] !== undefined && <span className="sr-only">, nilai terbaik {best[w.id]}%</span>}
          </button>
        ))}
      </div>
      {round === 0 ? (
        <section className="kr-intro">
          <Face who={scene.id} level={0} />
          <div>
            <p className="kr-setting">{scene.setting}</p>
            <p className="small">
              Kamu: <strong>{scene.you}</strong> · Lawan bicara: <strong>{scene.them}</strong>
            </p>
            <p className="small">{WAYS.find((w) => w.id === way)!.about}</p>
            <button type="button" className="btn btn-primary" onClick={() => (sfx.tap(), start(way))}>
              <Play size={16} aria-hidden /> Mulai
            </button>
          </div>
        </section>
      ) : (
        <Talk key={round} {...props} way={way} start={start} />
      )}
    </>
  );
}

/** Suasana hati 0..100 dari poin tiap giliran dan jawaban yang meleset. */
const moodOf = (pts: number[], miss: number) => Math.max(6, Math.min(100, 20 + pts.reduce((a, b) => a + b, 0) * 16 - miss * 7));
const levelOf = (mood: number) => (mood < 50 ? 0 : mood < 84 ? 1 : 2);

function Talk({ scene, lang, way, onDone, start, next }: Props & { way: Way; start: (w: Way) => void }) {
  const total = scene.turns.length;
  const [k, setK] = useState(0);
  const [pts, setPts] = useState<number[]>([]);
  const [miss, setMiss] = useState(0);
  /** Jawaban giliran ini sudah selesai. */
  const [done, setDone] = useState(false);
  const [xp, setXp] = useState<number | null>(null);
  const [talking, setTalking] = useState(false);
  const [quiet, setQuiet] = useState(false);
  const [peek, setPeek] = useState(false);
  const [arti, setArti] = useState(false);
  const mounted = useRef(true);
  const stage = useRef<HTMLDivElement>(null);
  const go = useRef<HTMLButtonElement>(null);
  const reply = useRef<HTMLDivElement>(null);
  const voice = useVoiceStatus(lang.tts);
  const turn = scene.turns[k];
  const mood = moodOf(pts, miss);
  const level = levelOf(mood);

  const sayThem = (text: string) => {
    stopSpeaking();
    // Sebagian peramban tidak pernah memberi kabar "selesai": mulutnya tetap berhenti.
    const off = window.setTimeout(() => mounted.current && setTalking(false), 3000 + text.length * 160);
    const end = () => {
      window.clearTimeout(off);
      if (mounted.current) setTalking(false);
    };
    setTalking(speak(text, lang.tts, { pitch: PITCH.them, onEnd: end }));
  };

  // Lawan bicara mulai begitu gilirannya tampil.
  useEffect(() => {
    if (turn) sayThem(turn.them.text);
    // Panggungnya selalu di atas layar, supaya wajah, ucapan, dan jawabannya terlihat bersama.
    const top = stage.current?.getBoundingClientRect().top ?? 0;
    // Menggulir ke atas memunculkan kepala situs, jadi perlu ruang lebih.
    if (top < 70) window.scrollTo({ top: window.scrollY + top - 140, behavior: "instant" });
    else if (top > 150) window.scrollTo({ top: window.scrollY + top - (window.innerWidth < 720 ? 78 : 140), behavior: k || calm() ? "instant" : "smooth" });
    stage.current?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [k]);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      stopSpeaking();
    };
  }, []);

  useEffect(() => {
    if (!done) return;
    go.current?.focus({ preventScroll: true });
    go.current?.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" });
  }, [done]);

  const finish = (point: number, say = true) => {
    setPts([...pts, point]);
    setDone(true);
    setTalking(false);
    noteSkill(lang.slug, "bicara", point > 0);
    if (point > 0) {
      sfx.right();
      window.requestAnimationFrame(() => burst(reply.current));
    }
    buzz(point > 0);
    if (say) speak(turn.good.text, lang.tts, { pitch: PITCH.you });
  };
  const wrong = () => {
    setMiss(miss + 1);
    sfx.wrong();
    buzz(false);
  };

  const advance = () => {
    stopSpeaking();
    setDone(false);
    setPeek(false);
    setArti(false);
    setK(k + 1);
    if (k + 1 < total) return sfx.tap();
    const score = Math.round((pts.reduce((a, b) => a + b, 0) / total) * 100);
    setXp(onDone(way, score));
    tuu({ type: "finish", source: "exam", score });
    sfx.done();
    if (score >= 70) window.dispatchEvent(new CustomEvent("tutur:confetti", { detail: { power: score === 100 ? 1.4 : 0.9 } }));
  };

  if (!turn) return <End scene={scene} lang={lang} way={way} score={Math.round((pts.reduce((a, b) => a + b, 0) / total) * 100)} xp={xp ?? 0} start={start} next={next} />;

  const hidden = quiet && !peek && !done;
  return (
    <div className="kr-stage" ref={stage} tabIndex={-1} role="group" aria-label={`Giliran ${k + 1} dari ${total}`}>
      <div className="kr-top">
        <span className="kr-count">
          {k + 1}/{total}
        </span>
        <div className="kr-mood" data-level={level}>
          <span aria-live="polite">{scene.mood[level]}</span>
          <i aria-hidden>
            <b style={{ width: `${mood}%` }} />
          </i>
        </div>
        {voice === "ok" && (
          <label className="dlg-toggle kr-quiet">
            <input type="checkbox" checked={quiet} onChange={(e) => setQuiet(e.target.checked)} /> Dengar saja
          </label>
        )}
      </div>

      <div className="kr-them" key={`ucap-${k}`}>
        <Face who={scene.id} level={level} talking={talking} />
        <div className="kr-bubble">
          <span className="dlg-who">{scene.them}</span>
          {hidden ? (
            <button type="button" className="btn btn-quiet btn-sm" onClick={() => setPeek(true)}>
              <Eye size={16} aria-hidden /> Lihat teksnya
            </button>
          ) : (
            <p className="kr-line" lang={lang.tts} dir={lang.dir}>
              {turn.them.text}
            </p>
          )}
          {arti && <p className="small kr-arti">{turn.them.meaning}</p>}
          <div className="kr-tools">
            <button type="button" className="speak" onClick={() => sayThem(turn.them.text)} aria-label="Dengarkan lagi">
              <Volume2 size={20} strokeWidth={1.75} />
            </button>
            <button type="button" className="btn btn-quiet btn-sm" aria-expanded={arti} onClick={() => setArti(!arti)}>
              <Languages size={16} aria-hidden /> {arti ? "Tutup arti" : "Arti"}
            </button>
          </div>
        </div>
      </div>

      <p className="kr-goal">
        <Target size={20} aria-hidden />
        <span>{turn.goal}</span>
      </p>

      {!done && way === "pilih" && <Pick key={k} turn={turn} lang={lang} onWrong={wrong} onRight={finish} />}
      {!done && way === "susun" && <Build key={k} turn={turn} lang={lang} onWrong={wrong} onRight={finish} />}
      {!done && way === "bicara" && <Free key={k} turn={turn} lang={lang} onRight={finish} onMic={() => setTalking(false)} />}

      {done && (
        <div className="kr-done" ref={reply}>
          <ol className="dlg-chat">
            <Bubble line={{ id: `aku-${k}`, kind: "phrase", who: "b", word: turn.good.text, meaning: turn.good.meaning }} who={scene.you} tts={lang.tts} dir={lang.dir} />
          </ol>
          <div className="btn-row">
            <button type="button" className="btn btn-primary" ref={go} onClick={advance}>
              {k + 1 < total ? "Lanjut" : "Lihat hasil"} <ArrowRight size={16} aria-hidden />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

type Turn = PlayScene["turns"][number];

/** Tiga pilihan. Yang meleset menunjukkan alasannya, lalu boleh memilih lagi. */
function Pick({ turn, lang, onWrong, onRight }: { turn: Turn; lang: WriteLang; onWrong: () => void; onRight: (point: number) => void }) {
  const opts = useMemo(() => shuffle<Say & { why?: string }>([turn.good, ...turn.bad]), [turn]);
  const [out, setOut] = useState<string[]>([]);
  const pick = (o: Say & { why?: string }) => {
    if (out.includes(o.text)) return;
    if (!o.why) return onRight(out.length === 0 ? 1 : out.length === 1 ? 0.5 : 0);
    setOut([...out, o.text]);
    onWrong();
  };
  return (
    <div className="kr-answer">
      <ul className="kr-options">
        {opts.map((o) => (
          <li key={o.text}>
            <button type="button" className="cg-option" data-state={out.includes(o.text) ? "wrong" : undefined} disabled={out.includes(o.text)} onClick={() => pick(o)}>
              <span lang={lang.tts} dir={lang.dir}>
                {o.text}
              </span>
              {out.includes(o.text) && <X size={20} strokeWidth={3} aria-hidden />}
            </button>
            {out.includes(o.text) && (
              <p className="kr-why" role="status">
                <strong>“{o.meaning}”</strong> {o.why}
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Menyusun jawaban dari kepingan; dua kali kesempatan. */
function Build({ turn, lang, onWrong, onRight }: { turn: Turn; lang: WriteLang; onWrong: () => void; onRight: (point: number) => void }) {
  const [tries, setTries] = useState(0);
  const [bad, setBad] = useState(false);
  const tip = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (bad) tip.current?.scrollIntoView({ block: "nearest", behavior: calm() ? "auto" : "smooth" });
  }, [bad]);
  const order = useMemo(() => {
    const at = turn.tiles.map((_, i) => i);
    // Urutan acak yang kebetulan sudah benar bukan latihan.
    const mixed = shuffle(at);
    return mixed.every((x, i) => x === i) ? [...at.slice(1), 0] : mixed;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [turn, tries]);
  return (
    <div className="kr-answer">
      <p className="kr-gloss">
        Katakan: <strong>“{turn.good.meaning}”</strong>
      </p>
      <SentenceBuild
        key={tries}
        tokens={turn.tiles}
        order={order}
        tts={lang.tts}
        dir={lang.dir}
        onDone={(ok) => {
          if (ok) return onRight(tries === 0 ? 1 : 0.5);
          setBad(true);
          onWrong();
        }}
      />
      {bad && (
        <div className="kr-why" role="status" ref={tip}>
          <p>{tries === 0 ? "Urutannya belum sama dengan contoh. Keping yang merah belum di tempatnya." : "Masih belum sama. Kadang urutan lain juga bisa, tapi lihat dulu contohnya."}</p>
          <div className="btn-row">
            {tries === 0 ? (
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => {
                  setBad(false);
                  setTries(1);
                }}
              >
                <RotateCcw size={16} aria-hidden /> Coba sekali lagi
              </button>
            ) : (
              <button type="button" className="btn btn-sm" onClick={() => onRight(0)}>
                <Eye size={16} aria-hidden /> Lihat contoh
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

const RATE = [
  { point: 1, label: "Isinya sama" },
  { point: 0.5, label: "Sebagian" },
  { point: 0, label: "Belum bisa" },
];

/** Menjawab bebas: diucapkan sendiri, dibandingkan dengan contoh, lalu dinilai sendiri. */
function Free({ turn, lang, onRight, onMic }: { turn: Turn; lang: WriteLang; onRight: (point: number, say?: boolean) => void; onMic: () => void }) {
  const [heard, setHeard] = useState("");
  const [open, setOpen] = useState(false);
  const mic = useMic(lang.tts, (g) => setHeard(g[0] ?? ""));
  return (
    <div className="kr-answer">
      <p className="small">Jawab dengan suara keras. Kalimatmu tidak harus sama dengan contoh, yang penting tujuannya tercapai.</p>
      {(heard || mic.err) && (
        <p className="kr-heard" role="status">
          {mic.err ?? (
            <>
              Terdengar:{" "}
              <strong lang={lang.tts} dir={lang.dir}>
                {heard}
              </strong>
            </>
          )}
        </p>
      )}
      {open ? (
        <>
          <div className="kr-model">
            <p className="kr-line" lang={lang.tts} dir={lang.dir}>
              {turn.good.text}
            </p>
            <p className="small kr-arti">{turn.good.meaning}</p>
          </div>
          <div className="kr-rate" role="group" aria-label="Bandingkan jawabanmu dengan contoh">
            <span>Jawabanmu dibanding contoh?</span>
            <div className="btn-row">
              {RATE.map((r) => (
                <button key={r.label} type="button" className="btn btn-sm" onClick={() => onRight(r.point, false)}>
                  {r.label}
                </button>
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className="btn-row">
          {mic.can && (
            <button
              type="button"
              className="btn bk-mic"
              data-on={mic.on || undefined}
              disabled={mic.on}
              onClick={() => {
                onMic();
                mic.start();
              }}
            >
              <Mic size={16} aria-hidden /> {mic.on ? "Mendengarkan..." : heard ? "Ucapkan lagi" : "Ucapkan"}
            </button>
          )}
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              mic.stop();
              onMic();
              setOpen(true);
              speak(turn.good.text, lang.tts, { pitch: PITCH.you });
            }}
          >
            <Eye size={16} aria-hidden /> Sudah, lihat contoh
          </button>
        </div>
      )}
    </div>
  );
}

function End({ scene, lang, way, score, xp, start, next }: { scene: PlayScene; lang: WriteLang; way: Way; score: number; xp: number; start: (w: Way) => void; next?: React.ReactNode }) {
  const tier = score >= 80 ? 2 : score >= 50 ? 1 : 0;
  const lines = useMemo(() => scene.turns.flatMap((t) => [{ who: "a" as const, ...t.them }, { who: "b" as const, ...t.good }]), [scene]);
  const player = usePlayList(
    lines.map((l) => l.text),
    lang.tts,
    false,
    lines.map((l) => (l.who === "a" ? PITCH.them : PITCH.you)),
  );
  const box = useRef<HTMLElement>(null);
  const after = WAYS[WAYS.findIndex((w) => w.id === way) + 1];
  useEffect(() => {
    box.current?.focus({ preventScroll: true });
    const top = box.current?.getBoundingClientRect().top ?? 0;
    if (top < 130) window.scrollTo({ top: window.scrollY + top - 140, behavior: "instant" });
  }, []);
  return (
    <section className="kr-end" ref={box} tabIndex={-1} aria-label="Hasil percakapan">
      <div className="kr-end-top">
        <Face who={scene.id} level={tier} />
        <div>
          <h2>{scene.ends[2 - tier]}</h2>
          <p>
            <ScoreRing value={score} label="Nilai percakapan" /> {xp > 0 && <span className="xp-chip">+{xp} XP</span>}
          </p>
        </div>
      </div>
      <div className="btn-row">
        {tier > 0 && after && (
          <button type="button" className="btn btn-primary" onClick={() => start(after.id)}>
            <after.icon size={16} aria-hidden /> {after.id === "susun" ? "Sekarang susun sendiri" : "Sekarang bicara sendiri"}
          </button>
        )}
        {tier > 0 && !after && next}
        <button type="button" className={`btn${tier === 0 ? " btn-primary" : ""}`} onClick={() => start(way)}>
          <RotateCcw size={16} aria-hidden /> Ulangi
        </button>
      </div>
      <details className="mn-more" onToggle={(e) => !e.currentTarget.open && player.on !== null && player.halt()}>
        <summary>Percakapan lengkap dengan jawaban terbaik</summary>
        <button type="button" className="btn btn-sm" onClick={() => (player.all ? player.halt() : player.play(0, true))}>
          {player.all ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />} {player.all ? "Hentikan" : "Putar percakapan"}
        </button>
        <ol className="dlg-chat" data-live={player.all || undefined}>
          {lines.map((l, i) => (
            <Bubble key={i} line={{ id: String(i), kind: "phrase", who: l.who, word: l.text, meaning: l.meaning }} who={l.who === "a" ? scene.them : scene.you} tts={lang.tts} dir={lang.dir} active={player.on === i} onPlay={() => player.play(i, false)} />
          ))}
        </ol>
      </details>
      {scene.long.map((x) => (
        <details key={x.title} className="mn-more">
          <summary>{x.title}: contoh yang lebih panjang</summary>
          <button type="button" className="btn btn-sm" onClick={() => speak(x.text, lang.tts)}>
            <Volume2 size={16} aria-hidden /> Dengarkan
          </button>
          <p className="kr-long" lang={lang.tts} dir={lang.dir}>
            {x.text}
          </p>
        </details>
      ))}
    </section>
  );
}
