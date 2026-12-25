"use client";

import Link from "@/components/Link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeftRight, EyeOff, Heart, Lightbulb, MessageCircle, MoreHorizontal, Volume2, VolumeX, X } from "lucide-react";
import { slugFromPath, useCurrentLang } from "@/lib/currentLang";
import { chatHref } from "@/components/AppShell";
import { onTuu, setTuuSettings, useTuuSettings, type Activity } from "@/lib/companion";
import { onGameEvent, streak, today, useProgress, getProgress } from "@/lib/progress";
import { speak } from "@/lib/speech";
import { maoSay } from "@/lib/maoVoice";
import { badgeById, levelInfo, PRAISE } from "@/data/gamify";
import { themeFor } from "@/data/themes";
import { unitById } from "@/data/curriculum";
import * as L from "@/data/tuuLines";
import { langName } from "@/data/langNames";
import { TuuSprite, type TuuMood } from "./TuuSprite";
import { MaoLive2D } from "../mao/MaoLive2D";
import { AngerMark, MaoRage } from "./MaoRage";
import { strokeDetector } from "@/lib/stroke";
import { MaoHearts, useHearts } from "../mao/MaoHearts";

/* ---------- Jenis data ---------- */

interface Action {
  label: string;
  href?: string;
  run?: () => void;
  speak?: { text: string; tts: string };
}

interface Msg {
  id: number;
  text: string;
  mood: TuuMood;
  /** 0 = obrolan, 1 = reaksi, 2 = penting (tetap tampil di mode tenang),
      3 = perisai runtunan, 4 = sertifikat (tampil lebih dulu, perayaan lain mengantre) */
  priority: Priority;
  ms: number;
  actions?: Action[];
  sticky?: boolean;
  /** Pesan otomatis: di layar sempit diringkas dulu agar tidak menutupi isi halaman. */
  peek?: boolean;
}

type Priority = 0 | 1 | 2 | 3 | 4;

interface SayOpts {
  mood?: TuuMood;
  priority?: Priority;
  ms?: number;
  actions?: Action[];
  /** Kunci jeda agar kalimat sejenis tidak diulang terlalu sering. */
  key?: string;
  cooldown?: number;
  sticky?: boolean;
  peek?: boolean;
}

interface Memory {
  visits: number;
  firstSeen: number;
  lastSeen: number;
  introDone: boolean;
  pets: number;
  shown: Record<string, string>; // kunci pengingat harian -> tanggal
}

interface Ctx {
  key: string;
  lines: string[];
  vars: Record<string, string | number>;
  base: TuuMood;
  slug?: string;
  quiet?: boolean;
  speakHello?: boolean;
}

const MEM_KEY = "tutur:tuu:memory";
const BORED_MS = 45_000;
const SLEEP_MS = 110_000;

function readMemory(): Memory {
  try {
    return { visits: 0, firstSeen: Date.now(), lastSeen: 0, introDone: false, pets: 0, shown: {}, ...JSON.parse(localStorage.getItem(MEM_KEY) || "{}") };
  } catch {
    return { visits: 0, firstSeen: Date.now(), lastSeen: 0, introDone: false, pets: 0, shown: {} };
  }
}

/** Penanda bahwa perkenalan sudah pernah tampil di perangkat ini (terpisah dari ingatan
    agar tidak tertimpa saat ingatan disimpan ulang di halaman yang sama). */
const INTRO_SEEN_KEY = "tutur:tuu:intro-seen";

function introSeen() {
  try {
    return localStorage.getItem(INTRO_SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

function writeMemory(m: Memory) {
  try {
    localStorage.setItem(MEM_KEY, JSON.stringify(m));
  } catch {
    /* abaikan */
  }
}

function sessionOnce(key: string) {
  try {
    if (sessionStorage.getItem(key)) return false;
    sessionStorage.setItem(key, "1");
    return true;
  } catch {
    return true;
  }
}

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Baca konteks halaman dari alamatnya. */
function contextFor(path: string, level: number, run: number): Ctx {
  const seg = path.split("/").filter(Boolean);
  const [a, b, c] = seg;
  if (!a) return { key: "home", lines: L.ROUTE.home, vars: {}, base: "idle" };
  if (a === "bahasa") {
    if (!b) return { key: "bahasa", lines: L.ROUTE.bahasaIndex, vars: {}, base: "idle" };
    const lang = L.LANG[b];
    const vars = { name: lang?.name ?? b, hello: lang?.hello ?? "", theme: themeFor(b).name };
    if (!c) return { key: `lang:${b}`, lines: L.ROUTE.lang, vars, base: "wave", slug: b, speakHello: true };
    if (c === "kanji") return { key: `kanji:${b}`, lines: L.ROUTE.kanji, vars, base: "think", slug: b };
    if (c === "huruf") return { key: `huruf:${b}`, lines: L.ROUTE.huruf, vars, base: "idle", slug: b };
    if (c === "bacaan") return { key: `bacaan:${b}`, lines: L.ROUTE.bacaan, vars, base: "read", slug: b };
    if (c === "tonton") return { key: `tonton:${b}`, lines: L.ROUTE.tonton, vars, base: "idle", slug: b };
    if (c === "jalur") return { key: `jalur:${b}`, lines: L.ROUTE.jalur, vars, base: "wave", slug: b, speakHello: true };
    if (c === "pelajaran") return { key: `pelajaran:${b}`, lines: [], vars, base: "focus", slug: b, quiet: true };
    if (c === "ujian") return { key: `ujianlang:${b}`, lines: L.ROUTE.ujianIndex, vars, base: "idle", slug: b };
    // Di Tanya jawab Ikana sudah ikut mengobrol di halaman, jadi pendamping diam.
    if (c === "tanya-jawab") return { key: `tanya:${b}`, lines: [], vars, base: "focus", slug: b, quiet: true };
    const unit = unitById[c];
    // Subhalaman lain (harian, kosakata, game, ...) bukan unit: jangan sapa dengan kalimat unit.
    if (!unit) return { key: `${c}:${b}`, lines: [], vars, base: "idle", slug: b };
    return { key: `unit:${b}:${c}`, lines: L.ROUTE.unit, vars: { ...vars, unit: unit?.title.toLowerCase() ?? c }, base: "idle", slug: b };
  }
  if (a === "ujian") return b ? { key: `ujian:${b}`, lines: L.ROUTE.ujian, vars: {}, base: "focus", quiet: true } : { key: "ujian", lines: L.ROUTE.ujianIndex, vars: {}, base: "idle" };
  if (a === "kamus") return b ? { key: "kamusword", lines: L.ROUTE.kamusWord, vars: {}, base: "idle" } : { key: "kamus", lines: L.ROUTE.kamus, vars: {}, base: "idle" };
  if (a === "latihan") return { key: "latihan", lines: L.ROUTE.latihan, vars: {}, base: "idle" };
  if (a === "video") return { key: "video", lines: L.ROUTE.video, vars: {}, base: "idle" };
  if (a === "progres") return { key: "progres", lines: L.ROUTE.progres, vars: { level, streak: run }, base: "proud" };
  if (a === "kredit") return { key: "kredit", lines: L.ROUTE.kredit, vars: {}, base: "love" };
  if (a === "offline") return { key: "offline", lines: L.ROUTE.offline, vars: {}, base: "sad" };
  return { key: path, lines: [], vars: {}, base: "idle" };
}

/**
 * Ikana, maskot pendamping. Duduk di pojok layar di setiap halaman dan bereaksi
 * pada apa yang dilakukan pengunjung: halaman yang dibuka, jawaban kuis,
 * kartu hafalan, suara yang diputar, waktu, kebiasaan, bahkan saat
 * pengunjung diam terlalu lama.
 */
export function Companion() {
  const settings = useTuuSettings();
  const pathname = usePathname() || "/";
  const progress = useProgress();
  const [mounted, setMounted] = useState(false);
  const [mood, setMood] = useState<TuuMood>("idle");
  const [msg, setMsg] = useState<Msg | null>(null);
  const [typed, setTyped] = useState(0);
  const [menu, setMenu] = useState(false);
  const storedLang = useCurrentLang();
  const [dragPos, setDragPos] = useState<{ x: number; y: number } | null>(null);
  /** Layar sempit dan pengunjung masih di bagian atas halaman (pembuka dan tombol utama terlihat). */
  const [nearTop, setNearTop] = useState(false);
  /** Layar sempit dan pengunjung sedang membaca (sudah scroll melewati pembuka). */
  const [reading, setReading] = useState(false);
  /** Layar lebar dan pengunjung sedang membaca: balon diringkas agar tidak menutupi isi halaman. */
  const [deskReading, setDeskReading] = useState(false);
  /** Posisi scroll saat Ikana dipanggil keluar dari tepi; null = Ikana boleh bersembunyi. */
  const [awakeAt, setAwakeAt] = useState<number | null>(null);
  const awakeRef = useRef<number | null>(null);
  awakeRef.current = awakeAt;
  const [opened, setOpened] = useState(0);
  /** Ikana sedang tampil bergerak di dalam halaman (hero, pelajaran, kuis, ...): dok pojok menyingkir. */
  const [away, setAway] = useState(false);
  /** Ikana mengintip di atas tombol atau tautan kecil: ia turun sepenuhnya agar tombolnya bisa diketuk. */
  const [duck, setDuck] = useState(false);
  /** Telur paskah: Ikana mengomel di layar penuh (lihat MaoRage). */
  const [rage, setRage] = useState(false);
  /** Kapan Ikana terakhir marah sekali; marah sekali lagi tak lama kemudian memicu omelan layar penuh. */
  const furyAt = useRef(0);

  const root = useRef<HTMLDivElement>(null);
  const spriteBox = useRef<HTMLButtonElement>(null);
  const queue = useRef<Msg[]>([]);
  const msgRef = useRef<Msg | null>(null);
  const seq = useRef(0);
  const hideTimer = useRef<number | undefined>(undefined);
  const moodTimer = useRef<number | undefined>(undefined);
  const lastFlash = useRef(0);
  const baseMood = useRef<TuuMood>("idle");
  const sleeping = useRef(false);
  const bored = useRef(false);
  const lastInput = useRef(Date.now());
  const activeMs = useRef(0);
  const watching = useRef(false);
  const lastSaid = useRef<Record<string, number>>({});
  const combo = useRef(0);
  const wrongRun = useRef(0);
  const cardsDone = useRef(0);
  const clicks = useRef<number[]>([]);
  const memory = useRef<Memory | null>(null);
  const ctxRef = useRef<Ctx>(contextFor("/", 1, 0));
  const settingsRef = useRef(settings);
  settingsRef.current = settings;
  const dragState = useRef<{ startX: number; startY: number; offX: number; offY: number; moved: boolean; stroking?: boolean; id: number } | null>(null);
  // Elusan pelan: arah dan kecepatan gerak di atas kepala Ikana.
  const [stroke] = useState(strokeDetector);
  const lastPetAt = useRef(0);
  const petStreak = useRef<number[]>([]);
  const [hearts, addHearts] = useHearts();
  /** Titik pegang saat diseret, agar Ikana tidak melompat ke bawah jari. */
  const grab = useRef({ x: 46, y: 46 });
  const tipIndex = useRef(Math.floor(Math.random() * L.TIPS.length));

  const lv = levelInfo(progress.xp);
  const run = streak(progress.days, progress.frozen);
  const ctx = useMemo(() => contextFor(pathname, lv.level, run), [pathname, lv.level, run]);
  ctxRef.current = ctx;
  const accent = ctx.slug ? themeFor(ctx.slug) : null;

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const narrow = window.matchMedia("(max-width: 859px)");
    const check = () => {
      const y = window.scrollY;
      setNearTop(narrow.matches && y < 240);
      setReading(narrow.matches && y >= 240);
      setDeskReading(!narrow.matches && y >= 240);
      // Setelah dipanggil, Ikana kembali ke tepi begitu pengunjung lanjut membaca.
      if (awakeRef.current !== null && Math.abs(y - awakeRef.current) > 160) setAwakeAt(null);
    };
    // Paling banyak sekali per frame, bukan di setiap event scroll.
    let raf = 0;
    const onScroll = () => {
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0;
          check();
        });
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    narrow.addEventListener("change", check);
    return () => {
      window.removeEventListener("scroll", onScroll);
      narrow.removeEventListener("change", check);
      cancelAnimationFrame(raf);
    };
  }, []);

  /* ---------- Ekspresi ---------- */

  const settle = useCallback(() => {
    setMood(sleeping.current ? "sleep" : baseMood.current);
  }, []);

  const flash = useCallback(
    (m: TuuMood, ms = 1600) => {
      window.clearTimeout(moodTimer.current);
      lastFlash.current = Date.now();
      setMood(m);
      moodTimer.current = window.setTimeout(settle, ms);
    },
    [settle],
  );

  /* ---------- Balon ucapan ---------- */

  const showNext = useCallback(() => {
    window.clearTimeout(hideTimer.current);
    const next = queue.current.shift() ?? null;
    msgRef.current = next;
    setMsg(next);
    setTyped(0);
    if (next) {
      flash(next.mood, Math.min(next.ms, 4200));
    }
  }, [flash]);

  const say = useCallback(
    (text: string, o: SayOpts = {}) => {
      const s = settingsRef.current;
      const priority = o.priority ?? 0;
      const mood = o.mood ?? "happy";
      if (s.hidden) return;
      const now = Date.now();
      if (o.key) {
        const last = lastSaid.current[o.key] ?? 0;
        if (now - last < (o.cooldown ?? 20_000)) return;
        lastSaid.current[o.key] = now;
      }
      // Mode tenang dan halaman ujian: cukup berekspresi, tanpa bicara.
      if ((s.quiet || ctxRef.current.quiet) && priority < 2) {
        flash(mood);
        return;
      }
      const ms = o.ms ?? Math.min(9000, 2600 + text.length * 45) + (o.actions?.length ? 4000 : 0);
      const m: Msg = { id: ++seq.current, text, mood, priority, ms, actions: o.actions, sticky: o.sticky, peek: o.peek };
      const cur = msgRef.current;
      if (cur && cur.priority > priority) {
        if (queue.current.length < 3) queue.current.push(m);
        return;
      }
      if (cur && cur.sticky && priority < 2) {
        if (queue.current.length < 3) queue.current.push(m);
        return;
      }
      queue.current.unshift(m);
      showNext();
    },
    [flash, showNext],
  );

  const dismiss = () => showNext();

  const collapsed = !!msg && ((!!msg.peek && nearTop) || deskReading) && opened !== msg.id;
  // Di layar sempit Ikana mengintip dari bawah (hanya bando dan wajahnya, tetap bergerak)
  // sampai dipanggil, agar tidak menutupi isi halaman maupun tombol dengar.
  // Posisi bebas (hasil diseret): Ikana tetap di tempat yang dipilih, tidak mengintip dari tepi.
  const free = settings.pos ?? null;
  const vpos = free && free.y < 0.5 ? "top" : "bottom";
  const tucked = (reading || nearTop) && awakeAt === null && !menu && !dragPos && !free;
  // Saat mengintip di layar sempit, Ikana turun sepenuhnya bila ada tombol atau
  // tautan kecil di belakang kepalanya (mis. tombol "Mulai" rata kanan di daftar
  // latihan ujian), lalu muncul lagi begitu tombol itu tergulir lewat. Kartu
  // yang lebar tidak dihitung: masih banyak tempat lain untuk mengetuknya.
  useEffect(() => {
    if (!tucked || away || settings.hidden) {
      setDuck(false);
      return;
    }
    let box: DOMRect | null = null;
    let ducked = false;
    const SEL = "a, button, input, select, textarea, label, summary, [role='button']";
    // Posisi intip diukur sekali saat Ikana diam terlihat (dok berposisi tetap),
    // bukan setiap kali: saat naik-turun ukurannya ikut bergeser.
    const locate = () => {
      if (!ducked && spriteBox.current) box = spriteBox.current.getBoundingClientRect();
    };
    const measure = () => {
      const dock = root.current;
      if (!dock || !box) return;
      const bar = document.querySelector(".tabbar")?.getBoundingClientRect().top ?? window.innerHeight;
      const top = Math.max(box.top, 0);
      const bottom = Math.min(box.bottom, bar) - 2;
      let hit = false;
      if (bottom - top > 8) {
        const wide = window.innerWidth * 0.7;
        outer: for (const fx of [0.25, 0.5, 0.75])
          for (const fy of [0.2, 0.55, 0.9]) {
            const x = box.left + box.width * fx;
            const y = top + (bottom - top) * fy;
            const under = document.elementsFromPoint(x, y).find((el) => !dock.contains(el));
            const target = under?.closest(SEL);
            if (target && !target.closest(".tabbar") && target.getBoundingClientRect().width < wide) {
              hit = true;
              break outer;
            }
          }
      }
      if (hit !== ducked) {
        ducked = hit;
        setDuck(hit);
      }
    };
    let raf = 0;
    const schedule = () => {
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0;
          measure();
        });
    };
    // Tunggu transisi intip selesai sebelum ukuran pertama.
    const first = window.setTimeout(() => {
      locate();
      measure();
    }, 400);
    let resized = 0;
    const onResize = () => {
      window.clearTimeout(resized);
      resized = window.setTimeout(() => {
        locate();
        measure();
      }, 400);
    };
    // Isi halaman bisa berubah tanpa digulir (daftar terbuka, soal berganti).
    const tick = window.setInterval(measure, 900);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.clearTimeout(first);
      window.clearTimeout(resized);
      window.clearInterval(tick);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, [tucked, away, settings.hidden]);

  /** Selama Ikana tampil di dalam halaman, hanya pesan penting yang muncul di pojok. */
  const awayHold = away && (!msg || msg.priority < 2);
  /** Pesan ditahan (tidak diketik, tidak dihitung waktunya) selama diringkas, Ikana mengintip, atau Ikana di dalam halaman. */
  const held = collapsed || tucked || awayHold;

  // Efek mesin ketik (menunggu sampai balon dibuka)
  useEffect(() => {
    if (!msg || held) return;
    if (reducedMotion()) {
      setTyped(msg.text.length);
      return;
    }
    const t = window.setInterval(() => {
      setTyped((n) => {
        if (n >= msg.text.length) {
          window.clearInterval(t);
          return n;
        }
        return n + 2;
      });
    }, 22);
    return () => window.clearInterval(t);
  }, [msg, held]);

  // Balon hilang sendiri setelah dibaca; selama masih ditahan, waktunya belum berjalan.
  useEffect(() => {
    if (!msg || msg.sticky || held) return;
    hideTimer.current = window.setTimeout(showNext, msg.ms);
    return () => window.clearTimeout(hideTimer.current);
  }, [msg, held, showNext]);

  /* ---------- Ingatan dan sapaan pertama ---------- */

  useEffect(() => {
    if (!mounted) return;
    const m = readMemory();
    const prevSeen = m.lastSeen;
    m.visits += 1;
    m.lastSeen = Date.now();
    memory.current = m;
    writeMemory(m);
    const save = () => {
      if (memory.current) {
        memory.current.lastSeen = Date.now();
        writeMemory(memory.current);
      }
    };
    window.addEventListener("pagehide", save);

    const t = window.setTimeout(() => {
      if (!m.introDone && !introSeen()) {
        const step = (i: number) => {
          say(L.INTRO[i], {
            mood: i === 0 ? "wave" : i === 1 ? "happy" : "wink",
            priority: 2,
            sticky: true,
            // Perkenalan langsung tampil sebagai balon: pengunjung baru perlu tahu siapa Ikana.
            actions: [
              i < L.INTRO.length - 1
                ? { label: "Lanjut", run: () => step(i + 1) }
                : {
                    label: "Siap!",
                    run: () => {
                      if (memory.current) {
                        memory.current.introDone = true;
                        writeMemory(memory.current);
                      }
                      flash("cheer", 1800);
                      showNext();
                      // Selesai berkenalan: di layar sempit Ikana kembali bersembunyi di tepi.
                      setAwakeAt(null);
                    },
                  },
            ],
          });
        };
        // Perkenalan hanya sekali per perangkat: bila balonnya ditutup atau pengunjung
        // pindah halaman, Ikana tidak memperkenalkan diri lagi di setiap halaman.
        // Hanya berlaku untuk kunjungan berikutnya; di halaman ini sapaan lain tetap
        // menunggu sampai perkenalan selesai.
        try {
          localStorage.setItem(INTRO_SEEN_KEY, "1");
        } catch {
          /* abaikan */
        }
        // Perkenalan pertama: Ikana keluar dari tepi agar pengunjung baru melihatnya.
        setAwakeAt(window.scrollY);
        step(0);
        return;
      }
      // Perkenalan pernah tampil tetapi tidak diselesaikan: anggap sudah kenal.
      if (!m.introDone) {
        m.introDone = true;
        writeMemory(m);
      }
      if (!sessionOnce("tuu:greeted")) return;
      const days = prevSeen ? Math.floor((Date.now() - prevSeen) / 86_400_000) : 0;
      if (days >= 2) say(L.fill(L.pick(L.WELCOME_BACK.days), { d: days }), { mood: "love", priority: 1, peek: true });
      else say(L.pick(L.TIME_GREET[L.timeSlot()]), { mood: L.timeSlot() === "larut" ? "sleep" : "wave", priority: 1, peek: true });
    }, 1200);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("pagehide", save);
    };
  }, [mounted, say, flash, showNext]);

  /* ---------- Konteks halaman ---------- */

  useEffect(() => {
    if (!mounted) return;
    baseMood.current = ctx.base === "wave" ? "idle" : ctx.base;
    flash(ctx.base === "wave" ? "wave" : ctx.base, ctx.base === "wave" ? 2200 : 900);
    combo.current = 0;
    wrongRun.current = 0;
    if (!ctx.lines.length) return;
    const t = window.setTimeout(() => {
      if (!memory.current?.introDone) return;
      if (!sessionOnce(`tuu:route:${ctx.key}`)) return;
      const lang = ctx.slug ? L.LANG[ctx.slug] : undefined;
      say(L.fill(L.pick(ctx.lines), ctx.vars), {
        mood: ctx.base === "focus" ? "focus" : ctx.base === "read" ? "read" : ctx.base === "proud" ? "proud" : ctx.base === "wave" ? "wave" : "happy",
        priority: 0,
        peek: true,
        actions: ctx.speakHello && lang ? [{ label: `Dengar ${lang.hello}`, speak: { text: lang.hello, tts: lang.tts } }] : undefined,
      });
    }, 1100);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted, ctx.key]);

  /* ---------- Reaksi terhadap aktivitas ---------- */

  useEffect(() => {
    if (!mounted) return;
    const praise = () => (ctxRef.current.slug ? PRAISE[ctxRef.current.slug]?.text : undefined) ?? "Hebat!";
    const handle = (a: Activity) => {
      lastInput.current = Date.now();
      if (sleeping.current) wake();
      switch (a.type) {
        case "answer": {
          if (a.correct) {
            combo.current += 1;
            wrongRun.current = 0;
            const lines = L.COMBO[combo.current];
            if (lines) {
              say(L.fill(L.pick(lines), { praise: praise() }), { mood: combo.current >= 10 ? "love" : "cheer", priority: 1 });
            } else flash(combo.current % 2 ? "happy" : "wink", 1300);
          } else {
            combo.current = 0;
            wrongRun.current += 1;
            if (wrongRun.current >= 3) {
              say(L.pick(L.WRONG), { mood: "nervous", priority: 1, key: "wrong", cooldown: 40_000 });
              wrongRun.current = 0;
            } else flash("sad", 1500);
          }
          break;
        }
        case "finish": {
          const v = { score: a.score, praise: praise() };
          if (a.score >= 100) say(L.fill(L.pick(L.FINISH.perfect), v), { mood: "love", priority: 1 });
          else if (a.score >= 70) say(L.fill(L.pick(L.FINISH.pass), v), { mood: "proud", priority: 1 });
          else say(L.fill(L.pick(L.FINISH.low), v), { mood: "think", priority: 1 });
          combo.current = 0;
          break;
        }
        case "flip":
          flash("surprised", 700);
          break;
        case "listen":
          // Jangan menimpa reaksi jawaban yang baru saja muncul.
          if (Date.now() - lastFlash.current > 1500) flash("listen", 1800);
          if (sessionOnce("tuu:listen")) say(L.pick(L.LISTEN_FIRST), { mood: "listen" });
          break;
        case "shadow":
          say(L.pick(L.SHADOW), { mood: "listen", key: "shadow", cooldown: 60_000 });
          break;
        case "typing":
          flash("think", 1400);
          if (sessionOnce("tuu:typing")) say(L.pick(L.TYPING), { mood: "think" });
          break;
        case "theme":
          say(L.pick(a.dark ? L.THEME.dark : L.THEME.light), { mood: a.dark ? "sleep" : "surprised", key: "theme", cooldown: 8000 });
          break;
        case "saved-offline":
          say(L.fill(L.pick(L.SAVED), { name: a.name }), { mood: "proud", priority: 1 });
          break;
        case "say":
          say(a.text, { mood: a.mood ?? "happy", ms: a.ms, priority: 1 });
          break;
      }
      if (a.type === "answer" && a.source === "card") {
        cardsDone.current += 1;
        if (cardsDone.current % 15 === 0) say(L.fill(L.pick(L.CARD_MILESTONE), { n: cardsDone.current }), { mood: "proud", priority: 1 });
      }
    };
    const offAct = onTuu(handle);
    const offGame = onGameEvent((e) => {
      if (e.type === "xp") {
        if (!msgRef.current && Date.now() - lastFlash.current > 1500) flash("happy", 900);
      } else if (e.type === "level") {
        say(L.fill(L.pick(L.GAME.level), { level: e.level, title: e.title }), {
          mood: "cheer",
          priority: 2,
          actions: [{ label: "Lihat progres", href: "/progres/" }],
        });
      } else if (e.type === "badge") {
        say(L.fill(L.pick(L.GAME.badge), { badge: badgeById[e.id]?.name ?? e.id }), {
          mood: "proud",
          priority: 2,
          actions: [{ label: "Lihat lencana", href: "/progres/#lencana" }],
        });
      } else if (e.type === "goal") {
        say(L.pick(L.GAME.goal), { mood: "cheer", priority: 2 });
      } else if (e.type === "shield") {
        say(L.fill(L.pick(L.GAME.shield), { streak: e.streak }), {
          mood: "proud",
          priority: 3,
          actions: [{ label: "Lihat perisai", href: "/progres/#perisai" }],
        });
      } else if (e.type === "shield-used") {
        say(L.fill(L.pick(L.GAME.shieldUsed), { streak: e.streak }), { mood: "happy", priority: 2 });
      } else if (e.type === "cert") {
        say(L.fill(L.pick(L.GAME.cert), { level: e.level, lang: langName(e.lang) }), {
          mood: "cheer",
          priority: 4,
          actions: [{ label: "Lihat sertifikat", href: `/sertifikat/?b=${e.lang}&l=${e.level}` }],
        });
      }
    });
    return () => {
      offAct();
      offGame();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted, say, flash]);

  /* ---------- Setengah target harian ---------- */

  const todayXp = progress.xpDays[today()] ?? 0;
  const prevXp = useRef(todayXp);
  useEffect(() => {
    const half = progress.goal / 2;
    if (prevXp.current < half && todayXp >= half && todayXp < progress.goal && mounted) {
      say(L.pick(L.GAME.half), { mood: "cheer", priority: 1, key: "half", cooldown: 3_600_000 });
    }
    prevXp.current = todayXp;
  }, [todayXp, progress.goal, mounted, say]);

  /* ---------- Diam, tertidur, bangun ---------- */

  const wake = useCallback(() => {
    if (!sleeping.current) return;
    sleeping.current = false;
    bored.current = false;
    flash("surprised", 1200);
    maoSay("fuwa");
    say(L.pick(L.IDLE.wake), { mood: "surprised", key: "wake", cooldown: 60_000 });
  }, [flash, say]);

  useEffect(() => {
    if (!mounted) return;
    const input = () => {
      lastInput.current = Date.now();
      bored.current = false;
      if (sleeping.current) wake();
    };
    const evs = ["pointerdown", "keydown", "scroll", "touchstart", "wheel"] as const;
    evs.forEach((e) => window.addEventListener(e, input, { passive: true }));
    let lastMove = 0;
    const move = () => {
      const n = Date.now();
      if (n - lastMove > 1000) {
        lastMove = n;
        input();
      }
    };
    window.addEventListener("pointermove", move, { passive: true });
    let lastTick = Date.now();
    const tick = window.setInterval(() => {
      const now = Date.now();
      const idle = now - lastInput.current;
      if (idle < 60_000 && document.visibilityState === "visible") activeMs.current += now - lastTick;
      lastTick = now;
      if (watching.current || document.visibilityState !== "visible") return;
      if (idle > SLEEP_MS && !sleeping.current) {
        sleeping.current = true;
        setMood("sleep");
      } else if (idle > BORED_MS && !bored.current && !sleeping.current) {
        bored.current = true;
        say(L.pick(L.IDLE.bored), { mood: "think", key: "bored", cooldown: 300_000 });
      }
      // Pengingat istirahat setelah sekitar 25 menit aktif
      if (activeMs.current > 25 * 60_000 && sessionOnce("tuu:longsession")) {
        say(L.fill(L.pick(L.NUDGE.long), { m: 25 }), { mood: "shy", priority: 1 });
      }
    }, 4000);
    return () => {
      evs.forEach((e) => window.removeEventListener(e, input));
      window.removeEventListener("pointermove", move);
      window.clearInterval(tick);
    };
  }, [mounted, wake, say]);

  // Video sedang diputar: jangan dianggap diam.
  useEffect(() => {
    const onWatch = (e: Event) => {
      watching.current = !!(e as CustomEvent<boolean>).detail;
      lastInput.current = Date.now();
    };
    window.addEventListener("tutur:watching", onWatch);
    return () => window.removeEventListener("tutur:watching", onWatch);
  }, []);

  /* ---------- Tab, jaringan, salin ---------- */

  useEffect(() => {
    if (!mounted) return;
    let hiddenAt = 0;
    const vis = () => {
      if (document.visibilityState === "hidden") hiddenAt = Date.now();
      else if (hiddenAt && Date.now() - hiddenAt > 3 * 60_000) {
        lastInput.current = Date.now();
        sleeping.current = false;
        say(L.pick(L.WELCOME_BACK.tab), { mood: "wave", priority: 1, key: "tabback", cooldown: 600_000 });
      }
    };
    const off = () => say(L.pick(L.NET.off), { mood: "sad", priority: 2 });
    const on = () => say(L.pick(L.NET.on), { mood: "cheer", priority: 1 });
    const copy = () => {
      if (sessionOnce("tuu:copy")) say(L.pick(L.COPY), { mood: "wink" });
    };
    document.addEventListener("visibilitychange", vis);
    window.addEventListener("offline", off);
    window.addEventListener("online", on);
    document.addEventListener("copy", copy);
    return () => {
      document.removeEventListener("visibilitychange", vis);
      window.removeEventListener("offline", off);
      window.removeEventListener("online", on);
      document.removeEventListener("copy", copy);
    };
  }, [mounted, say]);

  /* ---------- Pengingat harian: kartu jatuh tempo dan runtunan ---------- */

  useEffect(() => {
    if (!mounted || settings.hidden) return;
    const t = window.setTimeout(() => {
      const m = memory.current;
      if (!m?.introDone) return;
      const p = getProgress();
      const day = today();
      const studied = p.days.includes(day);
      const now = Date.now();
      const due = Object.values(p.cards).reduce((n, deck) => n + Object.values(deck).filter((c) => c.due <= now).length, 0);
      const mark = (k: string) => {
        m.shown[k] = day;
        writeMemory(m);
      };
      if (due > 0 && !pathname.startsWith("/latihan") && m.shown.due !== day && !studied) {
        mark("due");
        say(L.fill(L.pick(L.NUDGE.due), { n: due }), {
          mood: "wave",
          priority: 2,
          sticky: true,
          peek: true,
          actions: [
            { label: "Ulangi sekarang", href: "/latihan/" },
            { label: "Nanti saja", run: () => showNext() },
          ],
        });
        return;
      }
      const r = streak(p.days, p.frozen);
      if (r > 0 && !studied && new Date().getHours() >= 18 && m.shown.streak !== day) {
        mark("streak");
        say(L.fill(L.pick(L.NUDGE.streak), { n: r }), {
          mood: "nervous",
          priority: 2,
          actions: [{ label: "Kuis cepat", href: "/latihan/" }],
        });
      }
    }, 6000);
    return () => window.clearTimeout(t);
  }, [mounted, settings.hidden, pathname, say, showNext]);

  /* Mata, kedipan, napas, dan arah kepala kini digerakkan model Live2D Ikana sendiri (MaoLive2D). */

  // Tandai body agar lapisan notifikasi lain memberi ruang.
  useEffect(() => {
    if (!mounted) return;
    document.body.dataset.tuu = settings.hidden ? "off" : settings.side;
    return () => {
      delete document.body.dataset.tuu;
    };
  }, [mounted, settings.hidden, settings.side]);

  /* ---------- Sentuhan: elus, pusing, seret ---------- */

  const nextTip = () => {
    tipIndex.current = (tipIndex.current + 1) % L.TIPS.length;
    return L.TIPS[tipIndex.current];
  };

  const pet = () => {
    const now = Date.now();
    clicks.current = [...clicks.current.filter((t) => now - t < 2500), now];
    lastInput.current = now;
    if (sleeping.current) {
      wake();
      return;
    }
    if (memory.current) {
      memory.current.pets += 1;
      writeMemory(memory.current);
    }
    // Ikana tidak suka disentuh: kesal saat diketuk, marah sekali bila diketuk terus.
    // Tips dan fakta bahasa tetap ada: minta maaf dulu, atau lewat menu ⋯.
    const apology = [{ label: "Maaf, Ikana", run: () => forgive() }];
    if (clicks.current.length >= 4) {
      clicks.current = [];
      queue.current = [];
      // Masih dicolek terus setelah marah sekali: Ikana melompat ke layar penuh dan mengomel.
      // Tidak di mode tenang dan halaman ujian.
      const calm = settingsRef.current.quiet || ctxRef.current.quiet;
      if (!calm && now - furyAt.current < 12_000) {
        furyAt.current = 0;
        window.clearTimeout(hideTimer.current);
        msgRef.current = null;
        setMsg(null);
        setMenu(false);
        setRage(true);
        return;
      }
      furyAt.current = now;
      maoSay("furious");
      // Wajah langsung marah walau balasannya mengantre di belakang pesan lain.
      flash("furious", 2400);
      say(L.pick(L.FURIOUS), { mood: "furious", priority: 1, ms: 6500, actions: apology });
      return;
    }
    maoSay("angry");
    if (msgRef.current && clicks.current.length > 1) {
      flash("angry", 1400);
      return;
    }
    flash("angry", 1800);
    say(L.pick(L.ANGRY), { mood: "angry", priority: 1, ms: 5500, actions: apology });
  };

  /** Ikana dielus pelan: senang, dan langsung reda bila sedang marah. */
  const stroked = () => {
    const now = Date.now();
    lastPetAt.current = now;
    lastInput.current = now;
    clicks.current = [];
    furyAt.current = 0;
    addHearts(3);
    // Tidur: tersenyum dalam tidur, tanpa bangun dan tanpa suara.
    if (sleeping.current) {
      flash("petted", 2600);
      return;
    }
    const m = msgRef.current?.mood;
    if (m === "angry" || m === "furious" || m === "pout") {
      flash("petted", 1800);
      forgive();
      return;
    }
    petStreak.current = [...petStreak.current.filter((t) => now - t < 10_000), now];
    const love = petStreak.current.length >= 3;
    if (love) petStreak.current = [];
    maoSay(love ? "petlove" : "pet");
    flash("petted", 2800);
    if (love) addHearts(3);
    say(L.pick(love ? L.PETLOVE : L.PETTED), { mood: "petted", priority: 1, ms: 3600, key: love ? "petlove" : "petted", cooldown: love ? 12_000 : 8000 });
  };

  /** Gerak pointer di atas kepala Ikana; elusan pelan dikenali oleh lib/stroke. */
  const feelStroke = (e: React.PointerEvent<HTMLButtonElement>) => {
    const hit = stroke(e.clientX, e.clientY, e.timeStamp, e.currentTarget.getBoundingClientRect());
    if (hit && Date.now() - lastPetAt.current > 1800) stroked();
  };

  /** Omelan layar penuh selesai: dimaafkan, atau Ikana kembali ke pojok sambil cemberut. */
  const endRage = (apologized: boolean) => {
    setRage(false);
    clicks.current = [];
    if (apologized) forgive();
    else say(L.pick(L.SULK), { mood: "pout", priority: 1, ms: 5500, actions: [{ label: "Maaf, Ikana", run: () => forgive() }] });
  };

  /** Dimaafkan: Ikana kembali ramah dan memberi tips atau fakta bahasa. */
  const forgive = () => {
    maoSay("forgive");
    const slug = ctxRef.current.slug;
    const lang = slug ? L.LANG[slug] : undefined;
    const tip = lang && Math.random() < 0.5 ? `Tahukah kamu? ${L.pick(lang.facts)}` : nextTip();
    say(`${L.pick(L.FORGIVE)} ${tip}`, {
      mood: "shy",
      priority: 1,
      actions: [{ label: "Tips lain", run: () => say(nextTip(), { mood: "think", priority: 1, actions: [{ label: "Terima kasih", run: () => showNext() }] }) }],
    });
  };

  const onPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    // Titik pegang diukur dari kotak Ikana sendiri: saat diseret balon dan menu disembunyikan,
    // jadi dok hanya berisi Ikana dan ia tetap di bawah jari.
    const r = (spriteBox.current ?? root.current)?.getBoundingClientRect();
    dragState.current = { startX: e.clientX, startY: e.clientY, offX: r ? e.clientX - r.left : 46, offY: r ? e.clientY - r.top : 46, moved: false, id: e.pointerId };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = dragState.current;
    // Tetikus melayang di atas kepala tanpa ditekan: bisa jadi elusan.
    if (!d) {
      if (e.pointerType === "mouse" && !tucked) feelStroke(e);
      return;
    }
    if (d.id !== e.pointerId) return;
    const far = Math.hypot(e.clientX - d.startX, e.clientY - d.startY) > 8;
    // Jari yang mengelus di atas Ikana tidak menyeretnya; seret dimulai begitu jari keluar dari kotaknya.
    if (!d.moved && e.pointerType !== "mouse" && !tucked) {
      const r = e.currentTarget.getBoundingClientRect();
      if (e.clientX > r.left - 4 && e.clientX < r.right + 4 && e.clientY > r.top - 4 && e.clientY < r.bottom + 4) {
        if (far) d.stroking = true;
        feelStroke(e);
        return;
      }
    }
    if (!d.moved && far) {
      d.moved = true;
      grab.current = { x: d.offX, y: d.offY };
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* penunjuk sudah lepas: seret tetap jalan tanpa penangkapan */
      }
      setMenu(false);
      maoSay("eh");
      say(L.pick(L.DRAG.start), { mood: "surprised", priority: 1, ms: 1600, key: "drag", cooldown: 4000 });
    }
    if (d.moved) setDragPos({ x: e.clientX, y: e.clientY });
  };
  const onPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = dragState.current;
    dragState.current = null;
    if (!d) return;
    if (d.moved) {
      // Titik tengah Ikana saat dilepas, sebagai pecahan layar.
      const r = spriteBox.current?.getBoundingClientRect();
      const cx = r ? r.left + r.width / 2 : e.clientX;
      const cy = r ? r.top + r.height / 2 : e.clientY;
      const x = Math.min(1, Math.max(0, cx / window.innerWidth));
      const y = Math.min(1, Math.max(0, cy / window.innerHeight));
      const side = x < 0.5 ? "left" : "right";
      // Dilepas dekat pojok bawah: kembali duduk di pojok seperti semula.
      const corner = y > 0.82 && (x < 0.18 || x > 0.82);
      setDragPos(null);
      setTuuSettings({ side, pos: corner ? null : { x, y } });
      say(L.pick(L.DRAG.drop), { mood: "happy", priority: 1, ms: 2200 });
    } else if (!d.stroking) tap();
  };

  /** Ketukan pertama saat Ikana mengintip hanya memanggilnya keluar (dan membuka pesan yang menunggu). */
  const tap = () => {
    if (tucked) {
      setAwakeAt(window.scrollY);
      // Pesan yang menunggu langsung dibuka, bukan diringkas lagi.
      if (msgRef.current) setOpened(msgRef.current.id);
      return;
    }
    pet();
  };

  // Ikana pindah ke dalam halaman: menu pojok ikut ditutup.
  useEffect(() => {
    if (away) setMenu(false);
  }, [away]);

  // Tutup menu dengan Escape atau klik di luar
  useEffect(() => {
    if (!menu) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent && e.key !== "Escape") return;
      if (e instanceof PointerEvent && root.current?.contains(e.target as Node)) return;
      setMenu(false);
    };
    window.addEventListener("keydown", close);
    window.addEventListener("pointerdown", close);
    return () => {
      window.removeEventListener("keydown", close);
      window.removeEventListener("pointerdown", close);
    };
  }, [menu]);

  // Halaman awal punya Ikana besar sendiri.
  if (!mounted || pathname.startsWith("/mulai")) return null;

  if (settings.hidden) {
    return (
      <button
        type="button"
        className="tuu-peek"
        data-side={settings.side}
        onClick={() => {
          setTuuSettings({ hidden: false });
          window.setTimeout(() => say("Aku kembali! Terima kasih sudah memanggilku.", { mood: "wave", priority: 2 }), 300);
        }}
        aria-label="Panggil Ikana kembali"
        title="Panggil Ikana"
      >
        <TuuSprite mood="wink" size={40} />
      </button>
    );
  }

  const text = msg ? msg.text.slice(0, typed) : "";
  // Pintasan ngobrol: bahasa dari alamat halaman, atau pilihan terakhir.
  const chatLang = [slugFromPath(pathname), storedLang].find((s) => !!s && !!L.LANG[s]) ?? null;
  const onChat = /\/tanya-jawab(\/|$)/.test(pathname);
  const runAction = (a: Action) => {
    if (a.speak) {
      speak(a.speak.text, a.speak.tts);
      flash("listen", 1600);
      return;
    }
    a.run?.();
    if (a.href) showNext();
  };

  return (
    <div
      ref={root}
      className="tuu-dock"
      data-side={settings.side}
      data-free={free ? "" : undefined}
      data-vpos={free ? vpos : undefined}
      data-dragging={dragPos ? "" : undefined}
      data-tucked={tucked ? "" : undefined}
      data-duck={tucked && duck ? "" : undefined}
      data-unread={tucked && msg ? "" : undefined}
      data-away={away ? "" : undefined}
      style={
        {
          ...(accent ? { "--pen": accent.accent, "--pop": accent.pop } : {}),
          ...(free ? { "--fx": free.x, "--fy": free.y } : {}),
          ...(dragPos ? { left: dragPos.x - grab.current.x, top: dragPos.y - grab.current.y, right: "auto", bottom: "auto" } : {}),
        } as React.CSSProperties
      }
    >
      {msg && !dragPos && !menu && !tucked && !awayHold && collapsed && (
        <button type="button" className="tuu-nudge" key={`nudge-${msg.id}`} onClick={() => setOpened(msg.id)} aria-label="Buka pesan dari Ikana">
          <span className="tuu-nudge-dots" aria-hidden>
            <i />
            <i />
            <i />
          </span>
          <span className="tuu-nudge-label">Pesan dari Ikana</span>
        </button>
      )}
      {msg && !dragPos && !menu && !held && (
        <div className="tuu-bubble" role="status" aria-live="polite" key={msg.id}>
          <button type="button" className="tuu-bubble-x" onClick={dismiss} aria-label="Tutup pesan Ikana">
            <X size={14} />
          </button>
          <p>
            <span className="sr-only">Ikana: </span>
            {text}
            {typed < msg.text.length && <span className="tuu-caret" aria-hidden />}
          </p>
          {msg.actions && typed >= msg.text.length && (
            <div className="tuu-actions">
              {msg.actions.map((a) =>
                a.href ? (
                  <Link key={a.label} href={a.href} className="btn btn-primary btn-sm" onClick={() => runAction(a)}>
                    {a.label}
                  </Link>
                ) : (
                  <button key={a.label} type="button" className={`btn btn-sm${a.speak ? "" : " btn-primary"}`} onClick={() => runAction(a)}>
                    {a.speak && <Volume2 size={14} aria-hidden />}
                    {a.label}
                  </button>
                ),
              )}
            </div>
          )}
        </div>
      )}

      {menu && (
        <div className="tuu-menu" role="menu" aria-label="Menu Ikana">
          {!onChat && (
            <Link href={chatHref(chatLang)} role="menuitem" className="tuu-menu-link" onClick={() => setMenu(false)}>
              <MessageCircle size={16} aria-hidden /> Ngobrol dengan Ikana
            </Link>
          )}
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setMenu(false);
              const c = ctxRef.current;
              say(c.lines.length ? L.fill(L.pick(c.lines), c.vars) : nextTip(), { mood: "think", priority: 2 });
            }}
          >
            <Lightbulb size={16} aria-hidden /> Tips untuk halaman ini
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setMenu(false);
              stroked();
            }}
          >
            <Heart size={16} aria-hidden /> Elus Ikana
          </button>
          <button
            type="button"
            role="menuitemcheckbox"
            aria-checked={settings.quiet}
            onClick={() => {
              setMenu(false);
              setTuuSettings({ quiet: !settings.quiet });
              window.setTimeout(
                () =>
                  say(settings.quiet ? "Oke, aku boleh mengobrol lagi!" : "Siap, aku diam. Ekspresiku tetap jalan, tapi aku cuma bicara kalau ada hal penting.", {
                    mood: settings.quiet ? "cheer" : "shy",
                    priority: 2,
                  }),
                50,
              );
            }}
          >
            {settings.quiet ? <Volume2 size={16} aria-hidden /> : <VolumeX size={16} aria-hidden />}
            {settings.quiet ? "Boleh mengobrol lagi" : "Mode tenang"}
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setMenu(false);
              setTuuSettings(free ? { pos: null } : { side: settings.side === "right" ? "left" : "right" });
            }}
          >
            <ArrowLeftRight size={16} aria-hidden /> {free ? "Kembalikan ke pojok" : `Pindah ke ${settings.side === "right" ? "kiri" : "kanan"}`}
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setMenu(false);
              setMsg(null);
              msgRef.current = null;
              queue.current = [];
              setTuuSettings({ hidden: true });
            }}
          >
            <EyeOff size={16} aria-hidden /> Sembunyikan Ikana
          </button>
        </div>
      )}

      {rage && <MaoRage onDone={endRage} />}

      <div className="tuu-stage">
        <button
          ref={spriteBox}
          type="button"
          className="tuu-btn"
          data-sfx="off"
          aria-label={
            tucked
              ? msg
                ? "Ikana punya pesan. Ketuk untuk memanggil Ikana."
                : "Ikana sedang mengintip. Ketuk untuk memanggil Ikana."
              : "Ikana, maskot pendamping. Ia tidak suka dicolek, tapi senang dielus pelan. Seret untuk memindahkannya."
          }
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={() => {
            dragState.current = null;
            setDragPos(null);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              tap();
            }
          }}
        >
          {/* Tetap bergerak saat mengintip; kanvasnya berbagi dengan Ikana di dalam halaman (lib/maoStage). */}
          <MaoLive2D mood={mood} priority={0} onAway={setAway} />
          {(mood === "angry" || mood === "furious") && <AngerMark big={mood === "furious"} />}
          <MaoHearts hearts={hearts} />
        </button>
        <button
          type="button"
          className="tuu-more"
          onClick={() => setMenu((v) => !v)}
          aria-label="Menu Ikana"
          aria-expanded={menu}
          aria-haspopup="menu"
        >
          <MoreHorizontal size={16} />
        </button>
        {!onChat && !tucked && !dragPos && !menu && (
          <Link href={chatHref(chatLang)} className="tuu-chat" aria-label="Ngobrol dengan Ikana">
            <MessageCircle size={14} strokeWidth={2.25} aria-hidden />
            <span>Ngobrol dengan Ikana</span>
          </Link>
        )}
      </div>
    </div>
  );
}
