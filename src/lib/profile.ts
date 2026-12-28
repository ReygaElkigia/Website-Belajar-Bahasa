"use client";

import { useSyncExternalStore } from "react";
import { levelById, skillById, whyById, type Level, type Skill, type Why } from "@/data/onboarding";

/** Jawaban pertanyaan perkenalan, disimpan di perangkat ini. */
export interface LearnProfile {
  lang: string;
  why: Why[];
  level: Level;
  skills: Skill[];
  goal: number;
  exam?: string;
  /** Pengguna melewati pertanyaan; beranda tidak dipersonalisasi. */
  skipped?: boolean;
  at: string;
}

export const PROFILE_KEY = "tutur:profil:v1";
const EVENT = "tutur-profil";
let cache: { raw: string | null; value: LearnProfile | null } | null = null;

const known = <T extends string>(list: unknown, by: Record<T, unknown>) => (Array.isArray(list) ? (list as T[]).filter((x) => x in by) : []);

function read(): LearnProfile | null {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(PROFILE_KEY);
  } catch {
    /* diblokir */
  }
  if (cache && cache.raw === raw) return cache.value;
  let value: LearnProfile | null = null;
  try {
    const p = raw ? (JSON.parse(raw) as LearnProfile) : null;
    // Data dari versi lama atau cadangan yang tidak lengkap tidak boleh menjatuhkan beranda.
    value =
      p && typeof p.lang === "string"
        ? { ...p, why: known(p.why, whyById), skills: known(p.skills, skillById), level: p.level in levelById ? p.level : "nol", goal: Number(p.goal) || 50 }
        : null;
  } catch {
    value = null;
  }
  cache = { raw, value };
  return value;
}

function subscribe(cb: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === PROFILE_KEY) cb();
  };
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", onStorage);
  };
}

/** undefined selama render di server; null bila belum pernah menjawab. */
export function useProfile(): LearnProfile | null | undefined {
  return useSyncExternalStore(subscribe, read, () => undefined);
}

export function getProfile(): LearnProfile | null {
  return read();
}

export function saveProfile(p: LearnProfile) {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
  } catch {
    /* tidak tersimpan */
  }
  window.dispatchEvent(new Event(EVENT));
}
