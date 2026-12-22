"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, Volume2 } from "lucide-react";
import Link from "@/components/Link";
import { Flag } from "@/components/Flag";
import { ChallengeMeter, formatSpeakers } from "@/components/LangMeta";
import type { LangSummary } from "@/components/LanguageIndex";
import { JAKARTA, PLACES } from "@/data/landShapes";
import { themeFor, themeVars } from "@/data/themes";
import { useCurrentLang } from "@/lib/currentLang";
import { distanceKm, landDots, projector, slerp, toLonLat, toVec, type Vec, type View } from "@/lib/globe";
import { unitsDone, useProgress } from "@/lib/progress";
import { sfx } from "@/lib/sfx";
import { speak, stopSpeaking } from "@/lib/speech";

export interface GlobeLang extends LangSummary {
  dir: "ltr" | "rtl";
  /** Kata "halo" dalam bahasa ini. */
  hello: string;
  roman?: string;
}

/** Ruang di luar bola untuk lengkungan garis terbang (kali jari-jari). */
const PAD = 1.16;
const ARC_STEPS = 72;
/** Jarak terdekat antarpusat bendera, dalam piksel. */
const PIN_GAP = 26;
const FLY_MS = 1100;
const ARC_MS = 1250;
const HOME = toVec(JAKARTA);

const pinOf = (slug: string) => toVec(PLACES[slug].pin ?? PLACES[slug].at);
/**
 * Sudut pandang yang memperlihatkan Indonesia dan negara tujuan sekaligus.
 * Dilihat sedikit dari selatan, agar garis terbangnya tampak melengkung.
 */
const viewFor = (slug: string): View => {
  const [lon, lat] = toLonLat(slerp(HOME, pinOf(slug), 0.6));
  return { lon, lat: Math.max(-35, Math.min(42, lat - 20)) };
};
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp = (max: number, v: number) => Math.max(-max, Math.min(max, v));
/** Selisih bujur terpendek, agar bola tidak berputar jauh lewat sisi belakang. */
const turn = (from: number, to: number) => ((((to - from) % 360) + 540) % 360) - 180;

/**
 * Bola dunia yang bisa diputar. Mengetuk bendera menerbangkan garis dari
 * Indonesia ke negaranya, memperdengarkan sapaannya, dan membuka pintu ke
 * jalur belajarnya. Bola hanya digambar ulang selama ada yang bergerak.
 */
export function LanguageGlobe({ items: all }: { items: GlobeLang[] }) {
  const items = useMemo(() => all.filter((l) => PLACES[l.slug]), [all]);
  const stored = useCurrentLang();
  const progress = useProgress();
  const [slug, setSlug] = useState("jepang");
  const [speaking, setSpeaking] = useState(false);
  const picked = useRef(false);

  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const pins = useRef(new Map<string, HTMLButtonElement>());
  const engine = useRef<{ fly: (slug: string, arc: boolean) => void; face: (slug: string) => void } | null>(null);

  // Pengguna lama melihat bahasanya sendiri lebih dulu.
  useEffect(() => {
    if (!picked.current && stored && items.some((l) => l.slug === stored)) setSlug(stored);
  }, [stored, items]);
  const first = useRef(slug);
  if (!picked.current) first.current = slug;

  useEffect(() => {
    const box = stage.current;
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!box || !cv || !ctx) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const view: View = { lon: -40, lat: 12 };
    let dots: ReturnType<typeof landDots> | null = null;
    let colors = { land: "", home: "", arc: "", ink: "" };
    let size = 0;
    let raf = 0;
    let fly: { from: View; to: View; t0: number } | null = null;
    let arc: { pts: Vec[]; t0: number; done: boolean } | null = null;
    let drag: { id: number; x: number; y: number; moved: boolean; t: number } | null = null;
    let spin = { x: 0, y: 0 };

    const paint = () => {
      const s = getComputedStyle(box);
      const v = (n: string) => s.getPropertyValue(n).trim();
      colors = { land: v("--globe-land"), home: v("--globe-home"), arc: v("--globe-arc"), ink: v("--stroke") };
    };

    const draw = (now: number) => {
      const R = size / 2;
      const c = R * PAD;
      const project = projector(view);
      ctx.clearRect(0, 0, c * 2, c * 2);
      dots ??= landDots();
      const r = Math.max(1.15, R / 105);

      const plot = (list: Vec[], color: string, k: number) => {
        // Titik di dekat tepi memipih dan memudar: dua lapis sudah cukup.
        const near = new Path2D();
        const far = new Path2D();
        for (const d of list) {
          const [x, y, z] = project(d);
          if (z <= 0.04) continue;
          const path = z > 0.4 ? near : far;
          const q = r * k * (0.55 + 0.45 * z);
          path.moveTo(c + x * R + q, c - y * R);
          path.arc(c + x * R, c - y * R, q, 0, 6.2832);
        }
        ctx.fillStyle = color;
        ctx.globalAlpha = 1;
        ctx.fill(near);
        ctx.globalAlpha = 0.5;
        ctx.fill(far);
        ctx.globalAlpha = 1;
      };
      plot(dots.land, colors.land, 1);
      plot(dots.home, colors.home, 1.35);

      if (arc) {
        const k = arc.done ? 1 : ease(Math.max(0, Math.min(1, (now - arc.t0) / ARC_MS)));
        if (k >= 1) arc.done = true;
        const upto = k * ARC_STEPS;
        const line = new Path2D();
        let pen = false;
        let head: Vec | null = null;
        for (let i = 0; i <= Math.min(ARC_STEPS, Math.ceil(upto)); i++) {
          const p = project(arc.pts[i]);
          const hidden = p[2] < 0 && Math.hypot(p[0], p[1]) < 1;
          if (hidden) pen = false;
          else {
            const x = c + p[0] * R;
            const y = c - p[1] * R;
            if (pen) line.lineTo(x, y);
            else line.moveTo(x, y);
            pen = true;
          }
          head = hidden ? null : p;
        }
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.strokeStyle = colors.ink;
        ctx.lineWidth = 6;
        ctx.stroke(line);
        ctx.strokeStyle = colors.arc;
        ctx.lineWidth = 3;
        ctx.stroke(line);
        if (head && k < 1) {
          ctx.beginPath();
          ctx.arc(c + head[0] * R, c - head[1] * R, 6, 0, 6.2832);
          ctx.fillStyle = colors.arc;
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.strokeStyle = colors.ink;
          ctx.stroke();
        }
      }

      const flags = [...pins.current].map(([id, el]) => {
        const [x, y, z] = project(pinOf(id));
        return { el, x: x * R, y: -y * R, z, fixed: el.getAttribute("aria-pressed") === "true" };
      });
      // Bendera yang berdekatan (Eropa) saling mendorong sampai semuanya bisa diketuk;
      // yang terpilih tetap di ujung garis terbangnya.
      const front = flags.filter((f) => f.z >= 0.12);
      for (let pass = 0; pass < 6; pass++) {
        for (let i = 0; i < front.length; i++) {
          for (let j = i + 1; j < front.length; j++) {
            const a = front[i];
            const b = front[j];
            const gap = PIN_GAP + (a.fixed || b.fixed ? 5 : 0);
            const d = Math.hypot(b.x - a.x, b.y - a.y) || 0.01;
            if (d >= gap) continue;
            const push = (gap - d) / d / (a.fixed || b.fixed ? 1 : 2);
            const dx = (b.x - a.x) * push;
            const dy = (b.y - a.y) * push;
            if (!a.fixed) {
              a.x -= dx;
              a.y -= dy;
            }
            if (!b.fixed) {
              b.x += dx;
              b.y += dy;
            }
          }
        }
      }
      for (const { el, x, y, z } of flags) {
        el.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${(0.72 + 0.28 * Math.max(0, z)).toFixed(3)})`;
        el.style.zIndex = String(Math.round(10 + z * 10));
        const back = z < 0.12;
        if (back !== el.hasAttribute("data-back")) el.toggleAttribute("data-back", back);
      }
    };

    const tick = (now: number) => {
      raf = 0;
      let busy = false;
      if (fly) {
        const t = Math.min(1, (now - fly.t0) / FLY_MS);
        const k = ease(Math.max(0, t));
        view.lon = fly.from.lon + turn(fly.from.lon, fly.to.lon) * k;
        view.lat = fly.from.lat + (fly.to.lat - fly.from.lat) * k;
        if (t < 1) busy = true;
        else fly = null;
      } else if (!drag && (Math.abs(spin.x) > 0.02 || Math.abs(spin.y) > 0.02)) {
        view.lon += spin.x;
        view.lat = clamp(50, view.lat + spin.y);
        spin = { x: spin.x * 0.94, y: spin.y * 0.9 };
        busy = true;
      }
      if (arc && !arc.done) busy = true;
      draw(now);
      if (busy) wake();
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const goTo = (to: View) => {
      spin = { x: 0, y: 0 };
      if (calm.matches) {
        fly = null;
        view.lon = to.lon;
        view.lat = to.lat;
      } else fly = { from: { ...view }, to, t0: performance.now() };
      wake();
    };

    engine.current = {
      fly(id, withArc) {
        const to = pinOf(id);
        if (withArc) {
          const far = Math.min(1, distanceKm(JAKARTA, PLACES[id].at) / 12000);
          const lift = 0.05 + 0.22 * far;
          const pts = Array.from({ length: ARC_STEPS + 1 }, (_, i): Vec => {
            const t = i / ARC_STEPS;
            const h = 1 + Math.sin(Math.PI * t) * lift;
            const [x, y, z] = slerp(HOME, to, t);
            return [x * h, y * h, z * h];
          });
          arc = { pts, t0: performance.now() + 180, done: calm.matches };
        }
        goTo(viewFor(id));
      },
      face(id) {
        const [lon, lat] = toLonLat(pinOf(id));
        goTo({ lon, lat: Math.max(-35, Math.min(42, lat)) });
      },
    };

    const resize = () => {
      size = box.clientWidth;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const px = Math.round(size * PAD * dpr);
      if (cv.width !== px) {
        cv.width = px;
        cv.height = px;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      wake();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(box);

    paint();
    const themeWatch = new MutationObserver(() => {
      paint();
      wake();
    });
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    // Pertama kali terlihat, bola berputar dari Atlantik ke bahasa pengguna.
    const io = new IntersectionObserver(
      ([en]) => {
        if (!en.isIntersecting) return;
        io.disconnect();
        if (!picked.current) engine.current?.fly(first.current, true);
      },
      { threshold: 0.45 },
    );
    io.observe(box);

    /* Memutar dengan jari atau tetikus. Usapan tegak di HP tetap menggulir halaman (touch-action). */
    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false, t: e.timeStamp };
      spin = { x: 0, y: 0 };
    };
    const move = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      if (!drag.moved) {
        if (Math.hypot(dx, dy) < 5) return;
        drag.moved = true;
        fly = null;
        box.setPointerCapture(e.pointerId);
        box.dataset.drag = "";
      }
      const deg = 180 / Math.PI / (size / 2);
      view.lon -= dx * deg;
      view.lat = clamp(50, view.lat + dy * deg);
      const dt = Math.max(1, e.timeStamp - drag.t);
      spin = calm.matches ? { x: 0, y: 0 } : { x: clamp(4, (-dx * deg * 16) / dt), y: clamp(1, (dy * deg * 16) / dt) };
      drag.x = e.clientX;
      drag.y = e.clientY;
      drag.t = e.timeStamp;
      wake();
    };
    const up = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      // Jari sempat berhenti sebelum diangkat: bola tidak ikut meluncur.
      if (e.timeStamp - drag.t > 90) spin = { x: 0, y: 0 };
      drag = null;
      delete box.dataset.drag;
      wake();
    };
    box.addEventListener("pointerdown", down);
    box.addEventListener("pointermove", move);
    box.addEventListener("pointerup", up);
    box.addEventListener("pointercancel", up);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      themeWatch.disconnect();
      box.removeEventListener("pointerdown", down);
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerup", up);
      box.removeEventListener("pointercancel", up);
      engine.current = null;
    };
  }, []);

  const say = useCallback((l: GlobeLang) => {
    stopSpeaking();
    setSpeaking(speak(l.hello, l.tts, { onEnd: () => setSpeaking(false) }));
  }, []);

  const pick = (l: GlobeLang) => {
    picked.current = true;
    if (l.slug !== slug) sfx.flip();
    setSlug(l.slug);
    engine.current?.fly(l.slug, true);
    say(l);
  };

  const idx = Math.max(0, items.findIndex((l) => l.slug === slug));
  const l = items[idx];
  const place = PLACES[l.slug];
  const km = Math.round(distanceKm(JAKARTA, place.at) / 10) * 10;
  const started = unitsDone(progress, l.slug).length > 0;
  const step = (d: number) => pick(items[(idx + d + items.length) % items.length]);

  return (
    <div className="globe" style={themeVars(themeFor(l.slug))}>
      <div ref={stage} className="globe-stage" role="group" aria-label="Bola dunia dengan 12 bahasa. Geser untuk memutar, ketuk bendera untuk mendengar sapaannya.">
        <span className="globe-ball" aria-hidden />
        <canvas ref={canvas} className="globe-canvas" aria-hidden />
        {items.map((it) => (
          <button
            key={it.slug}
            ref={(el) => {
              if (el) pins.current.set(it.slug, el);
              else pins.current.delete(it.slug);
            }}
            type="button"
            className="globe-pin"
            data-back=""
            aria-pressed={it.slug === l.slug}
            aria-label={`Bahasa ${it.name}`}
            title={it.name}
            onClick={() => pick(it)}
            onFocus={(e) => {
              if (e.currentTarget.hasAttribute("data-back")) engine.current?.face(it.slug);
            }}
          >
            <Flag slug={it.slug} size={26} />
          </button>
        ))}
      </div>

      <div className="globe-info">
        <div key={l.slug} className="globe-card" aria-live="polite">
          <p className="globe-place">
            <MapPin size={16} aria-hidden /> {place.city}, {km.toLocaleString("id-ID")} km dari Jakarta
          </p>
          <div className="globe-hello">
            <strong lang={l.tts} dir={l.dir}>
              {l.hello}
            </strong>
            <button type="button" className="speak speak-lg" data-playing={speaking} onClick={() => say(l)} aria-label={`Dengarkan ${l.hello}`}>
              <Volume2 size={24} strokeWidth={2} aria-hidden />
            </button>
          </div>
          <p className="globe-name">
            {l.roman && <i>{l.roman}. </i>}
            Halo dalam bahasa {l.name}.
          </p>
          <p className="globe-facts small muted">
            <span>{l.script}</span>
            <span>{formatSpeakers(l.speakers)} penutur</span>
            <ChallengeMeter level={l.challenge} label={l.challengeLabel} />
          </p>
        </div>
        <div className="globe-actions">
          <Link className="btn btn-primary" href={`/bahasa/${l.slug}/jalur/`}>
            {started ? "Lanjutkan" : "Mulai"} bahasa {l.name}
            <ArrowRight size={18} aria-hidden />
          </Link>
          <span className="globe-step">
            <button type="button" className="icon-btn" onClick={() => step(-1)} aria-label="Bahasa sebelumnya">
              <ChevronLeft size={22} aria-hidden />
            </button>
            <button type="button" className="icon-btn" onClick={() => step(1)} aria-label="Bahasa berikutnya">
              <ChevronRight size={22} aria-hidden />
            </button>
          </span>
        </div>
      </div>
    </div>
  );
}
