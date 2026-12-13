"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { onUnlock, duckMusic, useSound } from "@/lib/audio";
import { musicMood, musicStart, musicStop } from "@/lib/music";
import { sfx, sfxRecent } from "@/lib/sfx";
import { maoSay, type MaoLine } from "@/lib/maoVoice";
import { getTuuSettings, onTuu } from "@/lib/companion";
import { onGameEvent } from "@/lib/progress";
import { slugFromPath } from "@/lib/currentLang";
import { isSpeaking } from "@/lib/speech";

/**
 * Sutradara suara, dipasang sekali di layout. Komponen cukup memancarkan
 * peristiwa (`tuu(...)`, `onGameEvent`) dan sutradara ini yang memilih bunyi:
 * musik latar per dunia bahasa, efek suara anime, dan seruan Ikana.
 * Komponen yang sudah membunyikan efeknya sendiri (mis. pelajaran) tidak
 * dobel, karena efek di sini ditunda sebentar lalu dicek dengan `sfxRecent`.
 */

const CLICKABLE = 'button, a[href], [role="button"], [role="tab"], [role="radio"], summary, input[type="checkbox"], input[type="radio"]';
const PRIMARY = ".btn-primary, .hero-cta";
/** Halaman yang butuh fokus: musik versi tenang tanpa ketukan. */
const FOCUS = /\/(pelajaran|penempatan)(\/|$)|^\/ujian\/[^/]+/;

const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];

/** Seruan Ikana, kecuali bila Ikana sedang disembunyikan pengunjung. */
function say(line: MaoLine, delay = 0, important = false) {
  if (getTuuSettings().hidden) return 0;
  return maoSay(line, { delay, important });
}

/** Efek yang mungkin sudah dibunyikan komponennya sendiri. */
function soon(play: () => void) {
  window.setTimeout(() => {
    if (!sfxRecent(150)) play();
  }, 30);
}

export function SoundDirector() {
  const s = useSound();
  const path = usePathname();
  const [unlocked, setUnlocked] = useState(false);
  const [watching, setWatching] = useState(false);
  const combo = useRef(0);
  const wrongRun = useRef(0);

  useEffect(() => onUnlock(() => setUnlocked(true)), []);

  // Musik latar: mulai setelah gestur pertama, berhenti saat dimatikan atau video diputar.
  useEffect(() => {
    if (!unlocked) return;
    if (s.music && !watching) musicStart();
    else musicStop();
  }, [unlocked, s.music, watching]);

  useEffect(() => {
    const onWatch = (e: Event) => setWatching(!!(e as CustomEvent<boolean>).detail);
    window.addEventListener("tutur:watching", onWatch);
    return () => window.removeEventListener("tutur:watching", onWatch);
  }, []);

  // Suasana musik mengikuti dunia bahasa; versi tenang di pelajaran dan ujian.
  useEffect(() => {
    musicMood(slugFromPath(path) ?? "default", FOCUS.test(path ?? ""));
  }, [path, unlocked]);

  // "Yosh!" saat pelajaran dimulai.
  useEffect(() => {
    combo.current = 0;
    wrongRun.current = 0;
    if (!unlocked || !/\/pelajaran(\/|$)/.test(path ?? "")) return;
    const id = window.setTimeout(() => say("yosh"), 700);
    return () => window.clearTimeout(id);
  }, [path, unlocked]);

  // Peristiwa belajar: benar, salah, selesai, kartu dibalik, tema, pelafalan.
  useEffect(
    () =>
      onTuu((a) => {
        switch (a.type) {
          case "answer": {
            if (a.correct) {
              combo.current += 1;
              wrongRun.current = 0;
              const n = combo.current;
              const big = n > 0 && n % 5 === 0;
              soon(() => (big ? sfx.combo(n) : sfx.right()));
              say(a.source === "card" ? "yay" : big ? "sugoi" : pick<MaoLine>(["yatta", "yay", "yatta"]), 0.3);
            } else {
              combo.current = 0;
              wrongRun.current += 1;
              soon(() => sfx.wrong());
              say(a.source === "card" ? "daijoubu" : wrongRun.current >= 2 ? "ganbatte" : "aww", 0.45);
            }
            break;
          }
          case "finish": {
            const pct = a.total ? (a.score / a.total) * 100 : a.score;
            combo.current = 0;
            wrongRun.current = 0;
            if (pct >= 100) {
              soon(() => sfx.done());
              say(pick<MaoLine>(["yatta", "wah"]), 0.9, true);
            } else if (pct >= 70) {
              soon(() => sfx.done());
              say("yay", 0.9, true);
            } else {
              soon(() => sfx.soft());
              say(pct >= 40 ? "ganbatte" : "daijoubu", 0.6, true);
            }
            break;
          }
          case "flip":
            sfx.flip();
            break;
          case "theme":
            sfx.theme(a.dark);
            break;
          case "saved-offline":
            sfx.sparkle();
            break;
          case "listen":
          case "shadow":
            // Musik mengecil selama pelafalan agar suara penutur jelas.
            duckMusic(1500, isSpeaking);
            break;
        }
      }),
    [],
  );

  // Hadiah: XP, naik level, lencana, target harian.
  useEffect(
    () =>
      onGameEvent((e) => {
        if (e.type === "xp") {
          if (!sfxRecent(800)) sfx.coin();
        } else if (e.type === "level") {
          window.setTimeout(() => sfx.levelUp(), 500);
          say("yay", 1.4, true);
        } else if (e.type === "badge") {
          window.setTimeout(() => sfx.badge(), 900);
          say("wah", 1.5, true);
        } else if (e.type === "goal") {
          window.setTimeout(() => sfx.levelUp(), 700);
          say("yatta", 1.6, true);
        } else if (e.type === "shield") {
          window.setTimeout(() => sfx.badge(), 700);
        } else if (e.type === "shield-used") {
          window.setTimeout(() => sfx.magic(), 300);
        } else if (e.type === "cert") {
          window.setTimeout(() => sfx.levelUp(), 500);
          say("yatta", 1.6, true);
        }
      }),
    [],
  );

  // Bunyi tombol di seluruh situs.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.(CLICKABLE) as HTMLElement | null;
      if (!el || el.closest('[data-sfx="off"]')) return;
      if ((el as HTMLButtonElement).disabled || el.getAttribute("aria-disabled") === "true") return;
      // Ditunda agar efek milik komponen (mis. "pin-pon" saat Periksa) didahulukan.
      window.setTimeout(() => {
        if (sfxRecent(90)) return;
        if (el instanceof HTMLInputElement) sfx.toggle(el.checked);
        else if (el.getAttribute("role") === "radio" || el.getAttribute("role") === "tab") sfx.tap();
        else if (el.matches(PRIMARY)) sfx.primary();
        else sfx.pop();
      }, 0);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
