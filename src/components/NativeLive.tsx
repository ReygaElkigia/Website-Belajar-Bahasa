"use client";

import { useEffect, useState } from "react";
import { cachedNative, onNativeUpdate } from "@/lib/nativeAudio";
import { NativeBadge } from "./NativeBadge";

/**
 * Dulu mencari rekaman Lingua Libre dari peramban pengunjung untuk kata yang
 * belum ada di indeks. Sekarang indeks build (scripts/audio/) sudah memeriksa
 * perekam yang sama untuk ke-12 bahasa, jadi pencarian di peramban hanya
 * menambah panggilan API di perangkat pengunjung. Dibiarkan sebagai komponen
 * kosong agar pemanggil lama tetap jalan; rekaman yang pernah ditemukan tetap
 * dipakai dari cache (cachedNative).
 */
export function NativePrefetch(_props: { tts: string; items: { word: string; note?: string }[] }) {
  return null;
}

/** Penanda "Penutur asli" untuk rekaman yang ditemukan oleh peramban. */
export function LiveNativeBadge({ tts, word }: { tts: string; word: string }) {
  const [, force] = useState(0);
  useEffect(() => onNativeUpdate(() => force((n) => n + 1)), []);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  const rec = cachedNative(tts, word);
  if (!rec) return null;
  return <NativeBadge credit={{ word, file: "", page: rec.page, artist: rec.artist, license: rec.license, licenseUrl: "" }} />;
}
