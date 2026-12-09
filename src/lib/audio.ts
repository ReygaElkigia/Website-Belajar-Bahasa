"use client";

import { useSyncExternalStore } from "react";

/**
 * Mesin suara Tutur: SATU AudioContext untuk efek suara, suara Ikana, dan musik
 * latar. Semua bunyi disintesis langsung oleh peramban (tanpa berkas audio),
 * jadi tidak menambah unduhan dan bebas lisensi.
 *
 * Agar ringan dan sopan:
 * - AudioContext baru dibuat setelah gestur pertama pengunjung (aturan autoplay
 *   peramban); sebelum itu semua bunyi diam, bukan ditunda.
 * - Saat tab tersembunyi, AudioContext dihentikan sementara (musik ikut jeda,
 *   tidak memakan baterai), lalu dilanjutkan saat tab terlihat lagi.
 * - Kompresor di ujung rantai menjaga bunyi yang bertumpuk tidak pecah.
 */

/* ---------- Pengaturan ---------- */

export interface SoundSettings {
  /** Bunyi tombol, benar, salah, combo, fanfare. */
  sfx: boolean;
  /** Musik latar. */
  music: boolean;
  /** Suara Ikana (sorakan, semangat, tawa). */
  voice: boolean;
  /** Volume musik, 0..1. */
  musicVolume: number;
}

const KEY = "tutur:sound";
/** Kunci lama efek suara (sebelum ada musik); tetap dibaca dan ditulis agar sakelar lama tetap sejalan. */
const OLD_SFX_KEY = "tutur:sfx";
const DEFAULTS: SoundSettings = { sfx: true, music: true, voice: true, musicVolume: 0.6 };

let settings: SoundSettings = DEFAULTS;
let loaded = false;
const subs = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "{}") as Partial<SoundSettings>;
    const oldSfx = localStorage.getItem(OLD_SFX_KEY);
    settings = { ...DEFAULTS, ...(oldSfx ? { sfx: oldSfx !== "off" } : {}), ...saved };
  } catch {
    settings = DEFAULTS;
  }
}

export function getSound(): SoundSettings {
  load();
  return settings;
}

export function setSound(patch: Partial<SoundSettings>) {
  load();
  settings = { ...settings, ...patch };
  try {
    localStorage.setItem(KEY, JSON.stringify(settings));
    if ("sfx" in patch) localStorage.setItem(OLD_SFX_KEY, settings.sfx ? "on" : "off");
  } catch {
    /* abaikan */
  }
  applyLevels();
  subs.forEach((f) => f());
}

export function onSoundChange(cb: () => void) {
  subs.add(cb);
  return () => {
    subs.delete(cb);
  };
}

export function useSound(): SoundSettings {
  return useSyncExternalStore(onSoundChange, getSound, () => DEFAULTS);
}

/* ---------- Rantai audio ---------- */

export interface Bus {
  ctx: AudioContext;
  /** Efek suara. */
  sfx: GainNode;
  /** Suara Ikana. */
  voice: GainNode;
  /** Musik latar (lewat `duck` agar bisa dikecilkan saat pelafalan diputar). */
  music: GainNode;
  /** Kirim ke gema (reverb) bersama. */
  verb: AudioNode;
  /** Peredam musik sementara. */
  duck: GainNode;
}

let bus: Bus | null = null;
let unlocked = false;
let noise: AudioBuffer | null = null;

/** Tingkat dasar musik; volume pengunjung dikuadratkan agar slider terasa merata. */
const MUSIC_LEVEL = 0.9;
/** Penguat efek suara agar seimbang dengan suara Ikana dan musik (diukur di peramban). */
const SFX_LEVEL = 2.2;

function applyLevels() {
  if (!bus) return;
  const t = bus.ctx.currentTime;
  const s = settings;
  bus.sfx.gain.setTargetAtTime(s.sfx ? SFX_LEVEL : 0, t, 0.02);
  bus.voice.gain.setTargetAtTime(s.voice ? 1 : 0, t, 0.02);
  bus.music.gain.setTargetAtTime(s.music ? MUSIC_LEVEL * s.musicVolume * s.musicVolume : 0, t, 0.25);
}

/** Gema ruangan sederhana: derau yang meluruh, dibuat sekali. */
function impulse(ctx: AudioContext, seconds: number, decay: number) {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
  }
  return buf;
}

function build(): Bus | null {
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  const ctx = new AC({ latencyHint: "interactive" });

  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -12;
  comp.knee.value = 12;
  comp.ratio.value = 4;
  comp.attack.value = 0.004;
  comp.release.value = 0.2;
  const master = ctx.createGain();
  master.gain.value = 0.9;
  master.connect(comp).connect(ctx.destination);

  const sfx = ctx.createGain();
  const voice = ctx.createGain();
  const music = ctx.createGain();
  const duck = ctx.createGain();
  sfx.connect(master);
  voice.connect(master);
  music.connect(duck).connect(master);

  const conv = ctx.createConvolver();
  conv.buffer = impulse(ctx, 1.6, 2.6);
  const verbIn = ctx.createGain();
  const verbOut = ctx.createGain();
  verbOut.gain.value = 0.55;
  verbIn.connect(conv).connect(verbOut).connect(master);
  // Musik dan suara Ikana mendapat gema setelah volumenya, jadi ikut senyap saat dimatikan.
  const musicVerb = ctx.createGain();
  musicVerb.gain.value = 0.4;
  duck.connect(musicVerb).connect(verbIn);
  const voiceVerb = ctx.createGain();
  voiceVerb.gain.value = 0.18;
  voice.connect(voiceVerb).connect(verbIn);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) void ctx.suspend();
    else void ctx.resume();
  });

  return { ctx, sfx, voice, music, duck, verb: verbIn };
}

/**
 * Rantai audio, atau null bila belum boleh berbunyi (belum ada gestur
 * pengunjung, peramban tanpa Web Audio, atau tab tersembunyi).
 */
export function audio(): Bus | null {
  if (typeof window === "undefined" || !unlocked || document.hidden) return null;
  if (!bus) {
    bus = build();
    applyLevels();
  }
  if (bus && bus.ctx.state === "suspended") void bus.ctx.resume();
  return bus;
}

/** Sudah ada gestur pengunjung, jadi bunyi boleh diputar. */
export function audioUnlocked() {
  return unlocked;
}

const unlockListeners = new Set<() => void>();

/** Dipanggil sekali setelah gestur pertama pengunjung (misalnya untuk memulai musik). */
export function onUnlock(cb: () => void) {
  if (unlocked) {
    cb();
    return () => {};
  }
  unlockListeners.add(cb);
  return () => {
    unlockListeners.delete(cb);
  };
}

if (typeof window !== "undefined") {
  const unlock = () => {
    if (unlocked) return;
    unlocked = true;
    audio();
    ["pointerdown", "keydown", "touchstart"].forEach((e) => window.removeEventListener(e, unlock, true));
    unlockListeners.forEach((f) => f());
    unlockListeners.clear();
  };
  ["pointerdown", "keydown", "touchstart"].forEach((e) => window.addEventListener(e, unlock, { capture: true, passive: true }));
}

/** Satu detik derau putih, dipakai ulang untuk desis, kibasan, dan konsonan. */
export function noiseBuffer(ctx: AudioContext) {
  if (noise && noise.sampleRate === ctx.sampleRate) return noise;
  const len = ctx.sampleRate;
  noise = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = noise.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  return noise;
}

/**
 * Kecilkan musik sementara (misalnya saat pelafalan diputar). `until` dicek
 * berkala; musik kembali pelan setelah `until` bernilai false dan waktu minimal lewat.
 */
let duckTimer = 0;
export function duckMusic(minMs = 1200, until?: () => boolean) {
  const b = bus;
  if (!b) return;
  const c = b.ctx;
  b.duck.gain.cancelScheduledValues(c.currentTime);
  b.duck.gain.setTargetAtTime(0.18, c.currentTime, 0.06);
  window.clearTimeout(duckTimer);
  const started = performance.now();
  const check = () => {
    if (performance.now() - started < minMs || until?.()) {
      duckTimer = window.setTimeout(check, 300);
      return;
    }
    b.duck.gain.setTargetAtTime(1, c.currentTime, 0.5);
  };
  duckTimer = window.setTimeout(check, 300);
}
