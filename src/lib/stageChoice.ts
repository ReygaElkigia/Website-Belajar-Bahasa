"use client";

import { useCallback, useSyncExternalStore } from "react";
import { PASS, type ProgressState } from "@/lib/progress";
import { pathDefs } from "@/lib/lessons";
import type { TrackMode } from "@/lib/trackMode";

/**
 * Tingkat kemampuan yang dipilih pengguna per bahasa, mis. JLPT N3 untuk
 * bahasa Jepang. Jalur dan Buku pelajaran memakai tingkat ini; disimpan di
 * perangkat saja.
 */

const KEY = "tutur:tingkat:v1";
const EVENT = "tutur:tingkat";

export interface StageLite {
  id: string;
  label: string;
  cefr: string[];
  goal: string;
}

function read(): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "{}") ?? {};
  } catch {
    return {};
  }
}

let cache: { raw: string | null; value: Record<string, string> } = { raw: null, value: {} };
function snapshot(): Record<string, string> {
  const raw = typeof localStorage === "undefined" ? null : localStorage.getItem(KEY);
  if (raw !== cache.raw) cache = { raw, value: raw ? read() : {} };
  return cache.value;
}

const EMPTY: Record<string, string> = {};

function subscribe(cb: () => void) {
  const on = (e: Event) => {
    if (e instanceof StorageEvent && e.key !== KEY) return;
    cb();
  };
  window.addEventListener("storage", on);
  window.addEventListener(EVENT, on);
  return () => {
    window.removeEventListener("storage", on);
    window.removeEventListener(EVENT, on);
  };
}

export function setStageChoice(slug: string, id: string) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...read(), [slug]: id }));
  } catch {
    /* penyimpanan penuh atau diblokir: pilihan berlaku sampai halaman ditutup */
  }
  window.dispatchEvent(new Event(EVENT));
}

/** Tingkat yang dipilih untuk satu bahasa, atau undefined bila belum pernah memilih. */
export function useStageChoice(slug: string): [string | undefined, (id: string) => void] {
  const all = useSyncExternalStore(subscribe, snapshot, () => EMPTY);
  const set = useCallback((id: string) => setStageChoice(slug, id), [slug]);
  return [all[slug], set];
}

/** Unit yang termasuk satu tahap, dengan nomor urut aslinya di jalur lengkap. */
export function unitsOfStage<U extends { level: string }>(units: U[], stage: StageLite | undefined) {
  return units.map((u, index) => ({ u, index })).filter(({ u }) => !stage || stage.cefr.includes(u.level));
}

/**
 * Tahap bawaan bila pengguna belum memilih: tahap dari hasil tes penempatan,
 * atau tahap tempat pelajaran berikutnya berada.
 */
export function defaultStageId(slug: string, units: { id: string; level: string }[], stages: StageLite[], p: ProgressState, mode: TrackMode = "akademik"): string | undefined {
  if (!stages.length) return undefined;
  const placed = p.placed?.[slug];
  const placedLevel = placed ? units.find((u) => u.id === placed)?.level : undefined;
  if (placedLevel) {
    const s = stages.find((x) => x.cefr.includes(placedLevel));
    if (s) return s.id;
  }
  const results = p.path[slug] ?? {};
  // Jalur Cepat bicara tidak menamatkan unit lewat Tantangan, jadi cukup cari pelajaran yang belum dikerjakan.
  const next = units.find((u) => (mode === "bicara" || (p.done[slug]?.[u.id] ?? 0) < PASS) && pathDefs(u.id, mode).some((d) => !results[d.key]));
  return (next && stages.find((x) => x.cefr.includes(next.level))?.id) ?? stages[0].id;
}

/** Tahap aktif: pilihan pengguna bila ada, kalau tidak tahap bawaan. */
export function useActiveStage(slug: string, units: { id: string; level: string }[], stages: StageLite[], p: ProgressState, mounted: boolean, mode: TrackMode = "akademik") {
  const [choice, setChoice] = useStageChoice(slug);
  const id = (mounted && choice && stages.some((s) => s.id === choice) ? choice : undefined) ?? (mounted ? defaultStageId(slug, units, stages, p, mode) : stages[0]?.id);
  const stage = stages.find((s) => s.id === id);
  return { stage, setStage: setChoice, chosen: mounted && !!choice };
}
