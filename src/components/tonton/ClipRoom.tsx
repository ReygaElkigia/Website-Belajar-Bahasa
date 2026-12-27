"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ExternalLink, FastForward, Pause, Play, Repeat, RotateCcw } from "lucide-react";
import type { MediaClip, MediaExpression } from "@/data/media";
import type { WriteLang } from "@/components/menulis/text";
import { burst } from "@/components/lesson/lessonFx";
import { sfx } from "@/lib/sfx";
import { Fill } from "@/components/progress/Fill";
import { ClipSteps } from "./ClipSteps";

/* ---------- Pemuat YouTube IFrame API (sekali per halaman) ---------- */

interface YTPlayer {
  playVideo(): void;
  pauseVideo(): void;
  seekTo(s: number, allowSeekAhead: boolean): void;
  getCurrentTime(): number;
  getPlayerState(): number;
  setPlaybackRate(r: number): void;
  destroy(): void;
}
interface YTNamespace {
  Player: new (
    el: HTMLElement,
    o: {
      videoId: string;
      host?: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: () => void;
        onStateChange?: (e: { data: number }) => void;
      };
    },
  ) => YTPlayer;
}
declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiPromise: Promise<YTNamespace> | null = null;
function loadYouTube(): Promise<YTNamespace> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  apiPromise ??= new Promise((resolve, reject) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      resolve(window.YT!);
    };
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.async = true;
    s.onerror = () => {
      apiPromise = null;
      reject(new Error("YouTube tidak dapat dimuat"));
    };
    document.head.appendChild(s);
  });
  return apiPromise;
}

const PLAYING = 1;
const RATES = [0.5, 0.75, 1];
const PAUSES = [0, 5, 8];

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** Ungkapan yang tertangkap di satu klip. Tersimpan sebagai "teks" atau "teks<tab>detik". */
function useCaught(key: string) {
  const [caught, setCaught] = useState<Map<string, number | null>>(new Map());
  useEffect(() => {
    try {
      const rows = JSON.parse(localStorage.getItem(key) || "[]") as string[];
      setCaught(new Map(rows.map((r) => [r.split("\t")[0], r.includes("\t") ? Number(r.split("\t")[1]) : null])));
    } catch {
      /* abaikan */
    }
  }, [key]);
  const toggle = (text: string, at: number | null) => {
    const next = new Map(caught);
    if (!next.delete(text)) next.set(text, at);
    setCaught(next);
    try {
      localStorage.setItem(key, JSON.stringify([...next].map(([t, a]) => (a === null ? t : `${t}\t${Math.round(a)}`))));
    } catch {
      /* abaikan */
    }
  };
  return [caught, toggle] as const;
}

interface Props {
  clip: MediaClip;
  lang: WriteLang;
  langCode: string;
  expressions: MediaExpression[];
  /** Langkah menonton yang sudah selesai. */
  done: Record<string, number>;
  onStep: (step: string) => number;
  next?: React.ReactNode;
}

/**
 * Ruang klip: pemutar YouTube resmi plus alat belajar, yaitu kecepatan,
 * mundur 5 detik, jeda otomatis untuk menirukan, dan ulang segmen.
 */
export function ClipRoom({ clip, lang, langCode, expressions, done, onStep, next }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const player = useRef<YTPlayer | null>(null);
  const segStart = useRef(0);
  const chips = useRef<HTMLUListElement>(null);
  const [on, setOn] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState(1);
  const [pauseEvery, setPauseEvery] = useState(0);
  const pauseRef = useRef(0);
  useEffect(() => {
    pauseRef.current = pauseEvery;
  }, [pauseEvery]);
  const [turn, setTurn] = useState(false);
  const [caught, toggleCaught] = useCaught(`tutur:clip:${clip.id}`);

  useEffect(() => {
    if (!on || !host.current) return;
    let alive = true;
    const el = document.createElement("div");
    host.current.appendChild(el);
    loadYouTube()
      .then((YT) => {
        if (!alive) return;
        player.current = new YT.Player(el, {
          videoId: clip.id,
          host: "https://www.youtube-nocookie.com",
          playerVars: {
            autoplay: 1,
            rel: 0,
            playsinline: 1,
            cc_lang_pref: langCode,
            hl: "id",
          },
          events: {
            onReady: () => setReady(true),
            onStateChange: (e) => {
              setPlaying(e.data === PLAYING);
              // Beri tahu Ikana bahwa video sedang ditonton, agar tidak dianggap diam.
              window.dispatchEvent(new CustomEvent("tutur:watching", { detail: e.data === PLAYING }));
              if (e.data === PLAYING) {
                setTurn(false);
                // Dilanjutkan dari tombol YouTube sendiri: mulai segmen baru.
                const now = player.current?.getCurrentTime() ?? 0;
                if (
                  pauseRef.current &&
                  now - segStart.current >= pauseRef.current - 0.3
                )
                  segStart.current = now;
              }
            },
          },
        });
      })
      .catch(() => setFailed(true));
    return () => {
      alive = false;
      player.current?.destroy();
      player.current = null;
      el.remove();
    };
  }, [on, clip.id, langCode]);

  // Jeda otomatis: hentikan setiap N detik agar penonton menirukan.
  useEffect(() => {
    if (!pauseEvery || !ready) return;
    segStart.current = player.current?.getCurrentTime() ?? 0;
    const t = window.setInterval(() => {
      const p = player.current;
      if (!p || p.getPlayerState() !== PLAYING) return;
      if (p.getCurrentTime() - segStart.current >= pauseEvery) {
        p.pauseVideo();
        setTurn(true);
      }
    }, 200);
    return () => window.clearInterval(t);
  }, [pauseEvery, ready]);

  const p = () => player.current;
  const toggle = () => (playing ? p()?.pauseVideo() : resume());
  const resume = () => {
    segStart.current = p()?.getCurrentTime() ?? 0;
    p()?.playVideo();
  };
  const back = (s: number) => {
    const now = p()?.getCurrentTime() ?? 0;
    p()?.seekTo(Math.max(0, now - s), true);
    segStart.current = Math.max(0, now - s);
    p()?.playVideo();
  };
  const replaySegment = () => {
    const start = pauseEvery
      ? Math.max(0, segStart.current)
      : Math.max(0, (p()?.getCurrentTime() ?? 0) - 5);
    p()?.seekTo(start, true);
    segStart.current = start;
    p()?.playVideo();
  };
  const changeRate = (r: number) => {
    setRate(r);
    p()?.setPlaybackRate(r);
  };

  const seek = (s: number) => {
    p()?.seekTo(Math.max(0, s), true);
    segStart.current = Math.max(0, s);
    p()?.playVideo();
  };

  return (
    <div className="mn-stage">
      <div className="video-frame" data-on={on || undefined}>
        {on ? (
          <div ref={host} className="clip-host" />
        ) : (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://i.ytimg.com/vi/${clip.id}/hqdefault.jpg`} alt="" />
            <button type="button" className="video-play" onClick={() => setOn(true)} aria-label={`Putar klip: ${clip.show}`}>
              <span>
                <Play size={28} fill="currentColor" strokeWidth={0} aria-hidden />
              </span>
            </button>
          </>
        )}
      </div>

      {on && (
        <div className="clip-tools" role="group" aria-label="Alat belajar">
          {failed ? (
            <p className="small">Pemutar YouTube tidak bisa dimuat. Buka saja klipnya langsung di YouTube.</p>
          ) : (
            <>
              <div className="clip-row">
                <button type="button" className="btn btn-primary btn-sm" onClick={toggle} disabled={!ready}>
                  {playing ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />}
                  {playing ? "Jeda" : turn ? "Lanjut" : "Putar"}
                </button>
                <button type="button" className="btn btn-sm" onClick={() => back(5)} disabled={!ready}>
                  <RotateCcw size={16} aria-hidden /> 5 dtk
                </button>
                <button type="button" className="btn btn-sm" onClick={replaySegment} disabled={!ready}>
                  <Repeat size={16} aria-hidden /> Ulangi bagian ini
                </button>
              </div>
              <div className="clip-row">
                <span className="small clip-label">
                  <FastForward size={14} aria-hidden /> Kecepatan
                </span>
                <div className="seg" role="radiogroup" aria-label="Kecepatan">
                  {RATES.map((r) => (
                    <button key={r} type="button" role="radio" aria-checked={rate === r} onClick={() => changeRate(r)} disabled={!ready}>
                      {String(r).replace(".", ",")}×
                    </button>
                  ))}
                </div>
              </div>
              <div className="clip-row">
                <span className="small clip-label">Jeda otomatis</span>
                <div className="seg" role="radiogroup" aria-label="Jeda otomatis">
                  {PAUSES.map((s) => (
                    <button key={s} type="button" role="radio" aria-checked={pauseEvery === s} onClick={() => setPauseEvery(s)} disabled={!ready}>
                      {s ? `${s} dtk` : "Mati"}
                    </button>
                  ))}
                </div>
              </div>
              {turn && (
                <p className="tn-turn" aria-live="polite">
                  Giliranmu: tirukan bagian yang baru kamu dengar, lalu tekan Lanjut. Kalau belum tertangkap, tekan Ulangi.
                </p>
              )}
            </>
          )}
        </div>
      )}
      <p>{clip.tip}</p>

      <ClipSteps done={done} onStep={onStep} next={next} />

      <section className="tn-catch">
        <h2>Tangkap ungkapannya</h2>
        <p className="small">Ketuk ungkapan begitu kamu mendengarnya. Tidak semuanya muncul di klip ini.</p>
        <div className="mn-count">
          <Fill value={caught.size} max={expressions.length} />
          <span className="small">
            {caught.size}/{expressions.length} tertangkap
          </span>
        </div>
        <ul ref={chips}>
          {expressions.map((e, i) => {
            const got = caught.has(e.text);
            const at = caught.get(e.text) ?? null;
            return (
              <li key={e.text} data-on={got || undefined}>
                <button
                  type="button"
                  aria-pressed={got}
                  onClick={() => {
                    if (got) sfx.tap();
                    else {
                      sfx.star(caught.size);
                      burst(chips.current?.children[i]);
                    }
                    toggleCaught(e.text, ready ? (p()?.getCurrentTime() ?? null) : null);
                  }}
                >
                  {got && <Check size={18} strokeWidth={3} aria-hidden />}
                  <span>
                    <span className="tn-say" lang={lang.tts} dir={lang.dir}>
                      {e.text}
                    </span>
                    <small>{e.meaning}</small>
                  </span>
                </button>
                {at !== null && ready && (
                  <button type="button" className="tn-jump" onClick={() => seek(at - 3)} aria-label={`Putar lagi di menit ${clock(at)}`}>
                    {clock(at)}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <p className="small tn-source">
        <a href={`https://www.youtube.com/watch?v=${clip.id}`} target="_blank" rel="noreferrer">
          Buka di YouTube <ExternalLink size={13} strokeWidth={1.75} aria-hidden />
        </a>
      </p>
      <p className="small muted">Diputar dari kanal resmi {clip.channel}. Tutur tidak menyimpan atau menyalin videonya. Ketersediaan subtitle tergantung pengunggah.</p>
    </div>
  );
}
