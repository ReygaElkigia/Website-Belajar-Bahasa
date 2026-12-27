"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Mic, Play, RotateCcw, Square, Volume2 } from "lucide-react";
import type { MediaScene } from "@/data/media";
import type { SceneLook } from "@/data/watchCast";
import type { WriteLang } from "@/components/menulis/text";
import { burst } from "@/components/lesson/lessonFx";
import { tuu } from "@/lib/companion";
import { noteSkill } from "@/lib/progress";
import { sfx } from "@/lib/sfx";
import { speak, stopSpeaking } from "@/lib/speech";
import { usePlayList } from "@/lib/usePlayList";
import { Actor } from "./Actor";
import { PITCH, Picture, Subtitle } from "./Stage";

/** Rekaman satu baris berhenti sendiri kalau lupa ditekan. */
const MAX_MS = 12000;

interface Props {
  scene: MediaScene;
  look: SceneLook;
  lang: WriteLang;
  onDone: () => number;
  next?: React.ReactNode;
}

/** Sulih suara: pilih tokoh, rekam ucapannya baris demi baris, lalu tonton adegan dengan suaramu. */
export function Dubbing(props: Props) {
  const { scene, look } = props;
  const [role, setRole] = useState<0 | 1>(0);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [round, setRound] = useState(0);
  const [canRec, setCanRec] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const live = useRef(true);
  const open = useRef<MediaStream | null>(null);

  const release = () => {
    open.current?.getTracks().forEach((t) => t.stop());
    open.current = null;
    setStream(null);
  };
  useEffect(() => {
    live.current = true;
    setCanRec(typeof MediaRecorder !== "undefined" && !!navigator.mediaDevices?.getUserMedia);
    return () => {
      live.current = false;
      open.current?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  const begin = async (record: boolean) => {
    if (waiting) return;
    stopSpeaking();
    setErr(null);
    if (record) {
      setWaiting(true);
      try {
        const s = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (!live.current) return s.getTracks().forEach((t) => t.stop());
        open.current = s;
        setStream(s);
      } catch {
        if (live.current) setErr("Mikrofon tidak bisa dipakai. Izinkan di pengaturan peramban, atau pilih Tanpa rekaman.");
        return;
      } finally {
        if (live.current) setWaiting(false);
      }
    }
    sfx.tap();
    setRound((r) => r + 1);
  };

  if (round > 0)
    return (
      <Takes
        key={round}
        {...props}
        role={role}
        stream={stream}
        release={release}
        again={(r) => {
          release();
          setRole(r);
          setRound(0);
        }}
      />
    );

  return (
    <div className="mn-stage">
      <p className="mn-lead">Pilih tokohmu. Lawan mainmu dibacakan perangkat, barismu kamu ucapkan sendiri.</p>
      <div className="tn-cast" role="radiogroup" aria-label="Tokoh yang kamu perankan">
        {([0, 1] as const).map((w) => (
          <button key={w} type="button" role="radio" aria-checked={role === w} className="tn-role" onClick={() => (sfx.tap(), setRole(w))}>
            <Actor look={look.cast[w]} mood={role === w ? "s" : "n"} />
            <span>
              <strong>{scene.cast[w]}</strong>
              <span className="small">{scene.lines.filter((l) => l.who === w).length} baris</span>
            </span>
            {role === w && <Check size={20} strokeWidth={3} aria-hidden />}
          </button>
        ))}
      </div>
      {err && (
        <p className="kr-why" role="alert">
          {err}
        </p>
      )}
      <div className="btn-row">
        {canRec && (
          <button type="button" className="btn btn-primary" onClick={() => begin(true)} disabled={waiting}>
            <Mic size={16} aria-hidden /> {waiting ? "Menunggu izin..." : "Mulai rekam"}
          </button>
        )}
        <button type="button" className={canRec ? "btn" : "btn btn-primary"} onClick={() => begin(false)} disabled={waiting}>
          Tanpa rekaman
        </button>
      </div>
      {canRec && <p className="small muted">Rekamannya hanya ada di halaman ini dan tidak dikirim ke mana pun. Hilang saat kamu keluar.</p>}
    </div>
  );
}

function Takes({ scene, look, lang, onDone, next, role, stream, release, again }: Props & { role: 0 | 1; stream: MediaStream | null; release: () => void; again: (role: 0 | 1) => void }) {
  const { tts, dir, slug } = lang;
  const total = scene.lines.length;
  const [k, setK] = useState(0);
  const [takes, setTakes] = useState<(string | null)[]>(() => scene.lines.map(() => null));
  const [rec, setRec] = useState<MediaRecorder | null>(null);
  const [talking, setTalking] = useState(false);
  const [xp, setXp] = useState<number | null>(null);
  const live = useRef(true);
  const urls = useRef<string[]>([]);
  const own = useRef<HTMLAudioElement | null>(null);
  const act = useRef<HTMLDivElement>(null);
  const line = scene.lines[k];
  const mine = line?.who === role;

  useEffect(() => {
    live.current = true;
    const made = urls.current;
    return () => {
      live.current = false;
      own.current?.pause();
      stopSpeaking();
      made.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  /** Dibacakan perangkat; `then` tetap dipanggil walau perangkatnya diam. */
  const say = (i: number, then?: () => void) => {
    const l = scene.lines[i];
    const since = Date.now();
    let done = false;
    const end = () => {
      if (done) return;
      done = true;
      window.clearTimeout(off);
      if (!live.current) return;
      // Tanpa suara bahasa ini, beri waktu membaca.
      window.setTimeout(
        () => {
          if (!live.current) return;
          setTalking(false);
          then?.();
        },
        Date.now() - since < 250 ? 1600 : 350,
      );
    };
    const off = window.setTimeout(end, 4000 + l.text.length * 220);
    own.current?.pause();
    setTalking(true);
    speak(l.text, tts, { pitch: PITCH[l.who], onEnd: end });
  };

  // Baris lawan main berjalan sendiri, lalu giliranmu.
  useEffect(() => {
    if (!line || mine) return;
    let on = true;
    const t = window.setTimeout(() => say(k, () => on && setK((x) => (x === k ? k + 1 : x))), 250);
    return () => {
      on = false;
      window.clearTimeout(t);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [k]);

  // Adegan habis: mikrofon dilepas supaya penanda rekam di peramban ikut hilang.
  useEffect(() => {
    if (k < total || xp !== null) return;
    release();
    setXp(onDone());
    tuu({ type: "finish", source: "expr", score: 100 });
    sfx.done();
    window.dispatchEvent(new CustomEvent("tutur:confetti", { detail: { power: 1 } }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [k]);

  const record = () => {
    if (!stream || rec) return;
    stopSpeaking();
    own.current?.pause();
    setTalking(false);
    const r = new MediaRecorder(stream);
    r.ondataavailable = (e) => {
      if (!live.current || !e.data.size) return;
      const url = URL.createObjectURL(e.data);
      urls.current.push(url);
      setTakes((t) => t.map((x, i) => (i === k ? url : x)));
    };
    r.onstop = () => live.current && setRec(null);
    r.start();
    setRec(r);
  };
  useEffect(() => {
    if (!rec) return;
    const t = window.setTimeout(() => rec.state !== "inactive" && rec.stop(), MAX_MS);
    return () => window.clearTimeout(t);
  }, [rec]);
  const hear = (url: string) => {
    stopSpeaking();
    setTalking(false);
    own.current?.pause();
    own.current = new Audio(url);
    void own.current.play().catch(() => {});
  };
  const pass = () => {
    stopSpeaking();
    own.current?.pause();
    setTalking(false);
    sfx.right();
    burst(act.current);
    noteSkill(slug, "bicara", true);
    setK(k + 1);
  };

  if (!line) return <Premiere scene={scene} look={look} lang={lang} role={role} takes={takes} xp={xp} next={next} again={again} />;

  const take = takes[k];
  return (
    <div className="mn-stage">
      <div className="tn-screen" data-rec={rec ? "" : undefined}>
        <Picture scene={scene} look={look} at={k} talking={talking || !!rec}>
          {rec && (
            <span className="tn-rec" role="status">
              <i aria-hidden /> Merekam
            </span>
          )}
        </Picture>
        <Subtitle who={mine ? `${scene.cast[role]} (kamu)` : scene.cast[line.who]} side={line.who} tts={tts} dir={dir} text={line.text} roman={line.roman} meaning={line.meaning} />
        <div className="tn-controls">
          <div className="tn-track" aria-hidden>
            {scene.lines.map((l, i) => (
              <span key={i} data-who={l.who} data-state={i < k ? "past" : i === k ? "now" : undefined} />
            ))}
          </div>
        </div>
      </div>
      <div className="tn-act" ref={act}>
        {!mine ? (
          <p className="tn-wait" aria-live="polite">
            Dengarkan {scene.cast[line.who]} dulu...
          </p>
        ) : (
          <>
            <p aria-live="polite">
              <strong>{rec ? "Ucapkan barismu, lalu tekan Selesai." : take ? "Sudah terekam. Pakai yang ini?" : stream ? "Giliranmu. Rekam barismu." : "Giliranmu. Ucapkan dengan keras."}</strong>
            </p>
            <div className="btn-row">
              {rec ? (
                <button type="button" className="btn btn-primary" onClick={() => rec.stop()}>
                  <Square size={16} fill="currentColor" aria-hidden /> Selesai
                </button>
              ) : take ? (
                <>
                  <button type="button" className="btn btn-primary" onClick={pass}>
                    Pakai <ArrowRight size={16} aria-hidden />
                  </button>
                  <button type="button" className="btn" onClick={() => hear(take)}>
                    <Play size={16} aria-hidden /> Dengar suaraku
                  </button>
                  <button type="button" className="btn" onClick={record}>
                    <RotateCcw size={16} aria-hidden /> Rekam ulang
                  </button>
                </>
              ) : stream ? (
                <button type="button" className="btn btn-primary" onClick={record}>
                  <Mic size={16} aria-hidden /> Rekam
                </button>
              ) : (
                <button type="button" className="btn btn-primary" onClick={pass}>
                  <Check size={16} aria-hidden /> Sudah kuucapkan
                </button>
              )}
              {!rec && (
                <button type="button" className="btn btn-quiet" onClick={() => say(k)}>
                  <Volume2 size={16} aria-hidden /> Dengar contoh
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/** Adegan diputar utuh dengan suara pengguna di baris tokohnya. */
function Premiere({ scene, look, lang, role, takes, xp, next, again }: { scene: MediaScene; look: SceneLook; lang: WriteLang; role: 0 | 1; takes: (string | null)[]; xp: number | null; next?: React.ReactNode; again: (role: 0 | 1) => void }) {
  const [at, setAt] = useState<number | null>(null);
  const { on, all, play, halt } = usePlayList(
    scene.lines.map((l) => l.text),
    lang.tts,
    false,
    scene.lines.map((l) => PITCH[l.who]),
    takes,
  );
  useEffect(() => {
    if (on !== null) setAt(on);
  }, [on]);
  const line = at === null ? null : scene.lines[at];
  const taped = takes.some(Boolean);
  const other = role ? 0 : 1;
  return (
    <div className="mn-stage">
      <div className="tn-screen">
        <Picture scene={scene} look={look} at={at} talking={on !== null}>
          {!all && (
            <button type="button" className="tn-start" onClick={() => play(0, true)}>
              <span>
                <Play size={30} fill="currentColor" strokeWidth={0} aria-hidden />
              </span>
              <strong>{taped ? "Tonton dengan suaramu" : "Putar adegan utuh"}</strong>
            </button>
          )}
        </Picture>
        {line ? (
          <Subtitle who={line.who === role ? `${scene.cast[role]} (kamu)` : scene.cast[line.who]} side={line.who} tts={lang.tts} dir={lang.dir} text={line.text} meaning={line.meaning} />
        ) : (
          <Subtitle tts={lang.tts} dir={lang.dir} meaning={taped ? `Pengisi suara ${scene.cast[role]}: kamu.` : scene.setting} />
        )}
      </div>
      <section className="mn-result tn-result" role="status">
        <div>
          <strong>Semua barismu selesai.</strong> {xp ? <span className="xp-chip">+{xp} XP</span> : null}
          <p className="small">{taped ? "Putar hasilnya, lalu bandingkan nadamu dengan contoh di tahap Tonton." : "Kalau ada mikrofon, coba rekam supaya kamu bisa mendengar hasilnya."}</p>
        </div>
        <div className="btn-row">
          {next}
          <button type="button" className="btn" onClick={() => (halt(), again(other))}>
            Jadi {scene.cast[other]}
          </button>
          <button type="button" className="btn btn-quiet" onClick={() => (halt(), again(role))}>
            <RotateCcw size={16} aria-hidden /> Ulangi
          </button>
        </div>
      </section>
    </div>
  );
}
