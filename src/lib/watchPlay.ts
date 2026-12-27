"use client";

import { bestStore } from "./bestStore";

/** Tahap yang sudah selesai di halaman Tonton, per adegan, kumpulan ungkapan, dan klip. */
export const { save: saveWatch, useBest: useWatch } = bestStore("tutur:tonton:v1");
