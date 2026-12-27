"use client";

import { bestStore, type BestStore } from "./bestStore";

/** Nilai terbaik latihan bahasa kerja per ruang dan per cara berlatih. Disimpan di perangkat. */
export const { save: saveWork, useBest: useWork } = bestStore("tutur:kerja:v1");

/** Nilai terbaik sebuah ruang, atau undefined kalau belum pernah selesai. */
export function bestOf(store: BestStore, lang: string, room: string): number | undefined {
  const all = Object.values(store[`${lang}/${room}`] ?? {});
  return all.length ? Math.max(...all) : undefined;
}
