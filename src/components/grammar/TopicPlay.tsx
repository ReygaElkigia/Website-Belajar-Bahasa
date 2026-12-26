"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, Check, Eye, EyeOff, Lightbulb, Pause, Play, Volume2 } from "lucide-react";
import { ROLES, type Parsed, type Seg } from "@/data/coach/types";
import type { Example } from "@/data/types";
import { tuu } from "@/lib/companion";
import { sfx } from "@/lib/sfx";
import { speak, stopSpeaking } from "@/lib/speech";
import { burst, buzz, calm } from "@/components/lesson/lessonFx";

/** Bahasa tanpa spasi antarkata: potongan kalimat disambung langsung. */
const NO_SPACE = /^(ja|zh|th)/;
const joined = (segs: Seg[], tts: string) => segs.map((s) => s.text).join(NO_SPACE.test(tts) ? "" : " ");
/** Bagian contoh yang dibacakan: bentuk sesudah panah, tanpa bentuk pilihan sesudah garis miring. */
const sayOf = (text: string) => text.split("→").pop()!.split("/")[0].trim();

type Dir = "ltr" | "rtl";

/** Contoh kalimat: dibacakan satu per satu, artinya bisa ditutup untuk menguji diri. */
export function Examples({ examples, tts, dir }: { examples: Example[]; tts: string; dir: Dir }) {
  const [on, setOn] = useState<number | null>(null);
  const [all, setAll] = useState(false);
  const [quiz, setQuiz] = useState(false);
  const [seen, setSeen] = useState<Set<number>>(new Set());
  // Naik setiap ada suara baru: kabar "selesai" dari suara lama diabaikan.
  const turn = useRef(0);
  const timer = useRef(0);

  const halt = () => {
    turn.current++;
    window.clearTimeout(timer.current);
    stopSpeaking();
    setOn(null);
    setAll(false);
  };
  useEffect(
    () => () => {
      if (!turn.current) return;
      turn.current++;
      window.clearTimeout(timer.current);
      stopSpeaking();
    },
    [],
  );

  const play = (from: number, rest: boolean) => {
    const mine = ++turn.current;
    window.clearTimeout(timer.current);
    setAll(rest);
    const step = (i: number) => {
      if (mine !== turn.current) return;
      if (i >= examples.length || (!rest && i > from)) {
        setOn(null);
        setAll(false);
        return;
      }
      setOn(i);
      const since = Date.now();
      let done = false;
      const after = () => {
        if (done || mine !== turn.current) return;
        done = true;
        window.clearTimeout(timer.current);
        // Perangkat tanpa suara bahasa ini langsung "selesai": beri waktu membaca.
        timer.current = window.setTimeout(() => step(i + 1), rest ? (Date.now() - since < 250 ? 1800 : 450) : 0);
      };
      const text = sayOf(examples[i].text);
      timer.current = window.setTimeout(after, 5000 + text.length * 260);
      speak(text, tts, { onEnd: after });
    };
    step(from);
  };

  return (
    <section id="gt-contoh" className="gt-part" aria-labelledby="gt-contoh-h">
      <div className="gt-bar">
        <h2 id="gt-contoh-h">Contoh</h2>
        <button type="button" className="btn btn-sm" onClick={() => (all ? halt() : play(0, true))}>
          {all ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />} {all ? "Hentikan" : "Dengarkan semua"}
        </button>
        <button
          type="button"
          className="btn btn-sm btn-quiet"
          aria-pressed={quiz}
          onClick={() => {
            setQuiz(!quiz);
            setSeen(new Set());
          }}
        >
          {quiz ? <Eye size={16} aria-hidden /> : <EyeOff size={16} aria-hidden />} {quiz ? "Tampilkan arti" : "Tebak artinya"}
        </button>
      </div>
      <ul className="gt-examples">
        {examples.map((e, i) => (
          <li key={e.text} data-on={on === i || undefined}>
            <button type="button" className="speak" onClick={() => play(i, false)} aria-label={`Dengarkan: ${e.text}`}>
              <Volume2 size={20} strokeWidth={1.75} />
            </button>
            <div>
              <span className="gt-target" lang={tts} dir={dir}>
                {e.text}
              </span>
              {e.roman && <span className="term-roman">{e.roman}</span>}
              {quiz && !seen.has(i) ? (
                <button type="button" className="gt-veil" onClick={() => setSeen(new Set(seen).add(i))}>
                  Lihat arti
                </button>
              ) : (
                <span className="gt-meaning">{e.meaning}</span>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Potongan Indonesia yang sepadan: peran sama, urutan ke-n yang sama; kalau jumlahnya beda, semua yang berperan sama. */
function pairs(s: Parsed, i: number): number[] {
  const role = s.target[i].role;
  const mine = s.target.flatMap((x, k) => (x.role === role ? [k] : []));
  const theirs = s.native.flatMap((x, k) => (x.role === role ? [k] : []));
  return mine.length === theirs.length ? [theirs[mine.indexOf(i)]] : theirs;
}

/** Bedah kalimat: ketuk satu potongan untuk melihat tugasnya dan padanan Indonesianya. */
export function Dissect({ sentences, tts, dir }: { sentences: Parsed[]; tts: string; dir: Dir }) {
  return (
    <section id="gt-bedah" className="gt-part" aria-labelledby="gt-bedah-h">
      <h2 id="gt-bedah-h">Bedah kalimat</h2>
      <p className="small muted">Ketuk satu potongan untuk melihat tugasnya di kalimat.</p>
      {sentences.map((s, k) => (
        <DissectOne key={k} s={s} tts={tts} dir={dir} />
      ))}
    </section>
  );
}

function DissectOne({ s, tts, dir }: { s: Parsed; tts: string; dir: Dir }) {
  const [at, setAt] = useState<number | null>(null);
  const seg = at === null ? null : s.target[at];
  const twins = at === null ? [] : pairs(s, at);
  const pick = (i: number) => {
    if (i === at) {
      setAt(null);
      return;
    }
    setAt(i);
    speak(s.target[i].text, tts);
  };
  return (
    <div className="gd" data-picked={seg ? true : undefined}>
      <div className="gd-line">
        <button type="button" className="speak" onClick={() => speak(joined(s.target, tts), tts)} aria-label={`Dengarkan: ${joined(s.target, tts)}`}>
          <Volume2 size={20} strokeWidth={1.75} />
        </button>
        <div className="gd-segs" lang={tts} dir={dir}>
          {s.target.map((x, i) => (
            <button key={i} type="button" className="gd-seg" data-role={x.role} aria-pressed={i === at} onClick={() => pick(i)}>
              <b>{x.text}</b>
              {x.roman && (
                <small lang="id" dir="ltr">
                  {x.roman}
                </small>
              )}
            </button>
          ))}
        </div>
      </div>
      <div className="gd-line">
        <span className="gd-flag" aria-label="Bahasa Indonesia">
          ID
        </span>
        <div className="gd-segs">
          {s.native.map((x, i) => (
            <span key={i} className="gd-seg" data-role={x.role} data-on={twins.includes(i) || undefined}>
              <b>{x.text}</b>
              {x.note && <small>{x.note}</small>}
            </span>
          ))}
        </div>
      </div>
      <p className="gd-info" role="status" data-role={seg?.role}>
        {seg ? (
          <>
            <b>{ROLES[seg.role].name}</b>
            <span>
              {ROLES[seg.role].ask}
              {seg.note && (
                <>
                  . <strong>{seg.note}</strong>
                </>
              )}
            </span>
          </>
        ) : (
          <span className="muted">Warna yang sama berarti tugasnya sama.</span>
        )}
      </p>
    </div>
  );
}

/** Acak urutan 0..n-1, tidak pernah sama dengan urutan yang benar. */
function scramble(n: number) {
  const a = Array.from({ length: n }, (_, i) => i);
  do {
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
  } while (a.every((x, i) => x === i));
  return a;
}

/** Susun kalimat dari potongan bedah kalimat. */
export function Arrange({ sentences, tts, dir }: { sentences: Parsed[]; tts: string; dir: Dir }) {
  const [k, setK] = useState(0);
  const [round, setRound] = useState(0);
  return (
    <section id="gt-susun" className="gt-part" aria-labelledby="gt-susun-h">
      <div className="gt-bar">
        <h2 id="gt-susun-h">Susun kalimat</h2>
        {sentences.length > 1 && (
          <span className="small muted">
            {k + 1} dari {sentences.length}
          </span>
        )}
      </div>
      <ArrangeOne
        key={`${k}-${round}`}
        s={sentences[k]}
        tts={tts}
        dir={dir}
        more={k + 1 < sentences.length}
        onNext={() => {
          setK((k + 1) % sentences.length);
          setRound(round + 1);
        }}
      />
    </section>
  );
}

function ArrangeOne({ s, tts, dir, more, onNext }: { s: Parsed; tts: string; dir: Dir; more: boolean; onNext: () => void }) {
  const [order, setOrder] = useState(() => scramble(s.target.length));
  const [state, setState] = useState<"idle" | "wrong" | "right" | "shown">("idle");
  const [held, setHeld] = useState<number | null>(null);
  const [dragging, setDragging] = useState<number | null>(null);
  const row = useRef<HTMLDivElement>(null);
  const chips = useRef<(HTMLButtonElement | null)[]>([]);
  const spots = useRef<Map<number, { x: number; y: number }>>(new Map());
  const drag = useRef<{ id: number; dx: number; dy: number; x: number; y: number; moved: boolean } | null>(null);
  const skipClick = useRef(false);
  const over = state === "right" || state === "shown";

  /** Kartu yang dipegang menempel di jari, di mana pun letak aslinya sekarang. */
  const follow = () => {
    const d = drag.current;
    const el = d && chips.current[d.id];
    if (d && el) el.style.transform = `translate(${d.x - d.dx - el.offsetLeft}px, ${d.y - d.dy - el.offsetTop}px) rotate(-2deg) scale(1.05)`;
  };

  // Kartu lain meluncur dari letak lamanya. Letak diukur tanpa transform supaya gerak yang belum selesai tidak ikut terhitung.
  useLayoutEffect(() => {
    order.forEach((id) => {
      const el = chips.current[id];
      if (!el) return;
      const now = { x: el.offsetLeft, y: el.offsetTop };
      const old = spots.current.get(id);
      spots.current.set(id, now);
      if (!old || drag.current?.id === id || calm()) return;
      if (old.x !== now.x || old.y !== now.y) el.animate([{ transform: `translate(${old.x - now.x}px, ${old.y - now.y}px)` }, { transform: "none" }], { duration: 200, easing: "ease-out" });
    });
    follow();
  }, [order]);

  const move = (id: number, to: number) => {
    setState("idle");
    setOrder((o) => {
      const rest = o.filter((x) => x !== id);
      rest.splice(to, 0, id);
      return rest.every((x, i) => x === o[i]) ? o : rest;
    });
  };

  const point = (e: React.PointerEvent) => {
    const r = row.current!.getBoundingClientRect();
    return { x: e.clientX - r.left - row.current!.clientLeft, y: e.clientY - r.top - row.current!.clientTop };
  };

  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const p = point(e);
    if (!d.moved && Math.hypot(p.x - d.x, p.y - d.y) < 6) return;
    if (!d.moved) {
      d.moved = true;
      setDragging(d.id);
      setHeld(null);
    }
    d.x = p.x;
    d.y = p.y;
    follow();
    const from = order.indexOf(d.id);
    const me = chips.current[d.id]!;
    for (let i = 0; i < order.length; i++) {
      const el = chips.current[order[i]];
      if (i === from || !el) continue;
      if (p.x < el.offsetLeft || p.x > el.offsetLeft + el.offsetWidth || p.y < el.offsetTop || p.y > el.offsetTop + el.offsetHeight) continue;
      // Di baris yang sama tunggu sampai melewati tengahnya; tanpa ini kartu yang lebarnya beda bertukar bolak-balik.
      const past = p.x > el.offsetLeft + el.offsetWidth / 2;
      const forward = i > from;
      if (el.offsetTop === me.offsetTop && past !== (dir === "rtl" ? !forward : forward)) continue;
      move(d.id, i);
      return;
    }
    // Dilepas di ruang kosong sesudah kartu terakhir di barisnya = taruh di ujung.
    const end = chips.current[order[order.length - 1]];
    if (end && end !== me && p.y > end.offsetTop && (dir === "rtl" ? p.x < end.offsetLeft : p.x > end.offsetLeft + end.offsetWidth)) move(d.id, order.length - 1);
  };

  const onUp = () => {
    const d = drag.current;
    drag.current = null;
    if (!d?.moved) return;
    skipClick.current = true;
    window.setTimeout(() => (skipClick.current = false), 0);
    const el = chips.current[d.id];
    if (el) {
      const from = el.style.transform;
      el.style.transform = "";
      if (!calm()) el.animate([{ transform: from }, { transform: "none" }], { duration: 180, easing: "ease-out" });
    }
    setDragging(null);
    sfx.tap();
  };

  const tap = (id: number) => {
    if (skipClick.current || over) return;
    if (held === null) {
      setHeld(id);
      speak(s.target[id].text, tts);
    } else {
      if (held !== id) {
        move(held, order.indexOf(id));
        sfx.tap();
      }
      setHeld(null);
    }
  };

  const check = () => {
    setHeld(null);
    const ok = order.every((x, i) => x === i);
    setState(ok ? "right" : "wrong");
    buzz(ok);
    tuu({ type: "answer", correct: ok, source: "quiz" });
    if (ok) {
      sfx.right();
      burst(row.current);
      speak(joined(s.target, tts), tts);
    } else sfx.wrong();
  };

  return (
    <div className="ga" data-state={state}>
      <p className="ga-goal">{s.native.map((x) => x.text).join(" ")}</p>
      <div className="ga-row" ref={row} lang={tts} dir={dir}>
        {order.map((id, i) => {
          const x = s.target[id];
          return (
            <button
              key={id}
              ref={(el) => {
                chips.current[id] = el;
              }}
              type="button"
              className="ga-chip"
              data-role={over ? x.role : undefined}
              data-ok={state === "wrong" && id === i ? true : undefined}
              data-drag={dragging === id || undefined}
              aria-pressed={held === id}
              aria-label={`${x.text}, urutan ${i + 1} dari ${order.length}`}
              onClick={() => tap(id)}
              onPointerDown={(e) => {
                if (over || e.button) return;
                const p = point(e);
                const el = e.currentTarget;
                el.setPointerCapture(e.pointerId);
                drag.current = { id, dx: p.x - el.offsetLeft, dy: p.y - el.offsetTop, x: p.x, y: p.y, moved: false };
              }}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              onKeyDown={(e) => {
                const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
                if (!step || over) return;
                e.preventDefault();
                const to = i + (dir === "rtl" ? -step : step);
                if (to >= 0 && to < order.length) move(id, to);
              }}
            >
              <b>{x.text}</b>
              {x.roman && (
                <small lang="id" dir="ltr">
                  {x.roman}
                </small>
              )}
              {over && (
                <i lang="id" dir="ltr">
                  {ROLES[x.role].name}
                </i>
              )}
            </button>
          );
        })}
      </div>
      <p className="small ga-note" role="status">
        {state === "idle" && "Geser potongan ke urutan yang benar, atau ketuk satu lalu ketuk tempat tujuannya."}
        {state === "wrong" && "Belum sama dengan contohnya. Potongan bergaris hijau sudah di tempatnya. Urutan lain kadang juga dipakai, tapi di sini ikuti rumusnya."}
        {state === "right" && "Benar! Begitulah urutannya."}
        {state === "shown" && "Ini urutan di contohnya. Coba susun lagi nanti."}
      </p>
      <div className="btn-row">
        {over ? (
          <button type="button" className="btn btn-primary btn-sm" onClick={onNext}>
            {more ? "Kalimat berikutnya" : "Susun lagi"} <ArrowRight size={16} aria-hidden />
          </button>
        ) : (
          <>
            <button type="button" className="btn btn-primary btn-sm" onClick={check}>
              <Check size={16} aria-hidden /> Periksa
            </button>
            {state === "wrong" && (
              <button
                type="button"
                className="btn btn-sm btn-quiet"
                onClick={() => {
                  setOrder(s.target.map((_, i) => i));
                  setState("shown");
                  speak(joined(s.target, tts), tts);
                }}
              >
                <Lightbulb size={16} aria-hidden /> Lihat jawaban
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
