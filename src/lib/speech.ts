"use client";

import { tuu } from "@/lib/companion";
import { useEffect, useSyncExternalStore } from "react";
import { cachedNative } from "./nativeAudio";
import { audio, registerSpeechCheck, speechStarted, type Bus } from "./audio";

let cachedVoices: SpeechSynthesisVoice[] = [];

function loadVoices(): SpeechSynthesisVoice[] {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return [];
  const v = window.speechSynthesis.getVoices();
  if (v.length) cachedVoices = v;
  return cachedVoices;
}

function pickVoice(lang: string): SpeechSynthesisVoice | undefined {
  const voices = loadVoices();
  const norm = (s: string) => s.replace("_", "-").toLowerCase();
  const target = norm(lang);
  const base = target.split("-")[0];
  return (
    voices.find((v) => norm(v.lang) === target) ??
    voices.find((v) => norm(v.lang).split("-")[0] === base)
  );
}

export function canSpeak() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function hasVoiceFor(lang: string) {
  return !!pickVoice(lang);
}

/* ---------- Rekaman penutur asli ---------- */

const COMMONS = "https://upload.wikimedia.org/wikipedia/commons/";
type LangIndex = Record<string, string>;
const indexCache = new Map<string, LangIndex>();
const indexPromise = new Map<string, Promise<LangIndex>>();
/** Pelafalan yang sedang diputar atau sedang dimuat (rekaman Web Audio atau elemen audio). */
interface Playing {
  busy: () => boolean;
  stop: () => void;
}
let current: Playing | null = null;
/**
 * Naik setiap kali suara dihentikan atau diganti. Pelafalan yang masih menunggu
 * indeks rekaman dimuat hanya diputar bila angkanya belum berubah, agar suara
 * soal sebelumnya tidak menyusul ke soal berikutnya.
 */
let generation = 0;

/**
 * Indeks rekaman penutur asli per bahasa (public/audio/<kode>.json, dibuat oleh
 * scripts/audio/build-audio-index.mjs). Hanya bahasa yang dibuka yang diunduh.
 */
function loadIndex(lang: string) {
  let p = indexPromise.get(lang);
  if (!p) {
    p = fetch(`${BASE}/audio/${lang}.json`)
      .then((r) => (r.ok ? (r.json() as Promise<LangIndex>) : {}))
      .catch(() => ({}))
      .then((m) => {
        indexCache.set(lang, m);
        return m;
      });
    indexPromise.set(lang, p);
  }
  return p;
}

/**
 * Muat indeks lebih awal (dipanggil saat tombol dengar tampil), agar klik
 * pertama bisa langsung memutar audio. Safari memblokir play() yang terjadi
 * setelah jeda asinkron dari klik.
 */
export function preloadNativeAudio(lang?: string) {
  if (typeof window === "undefined" || !lang) return;
  void loadIndex(lang);
  preloadReadings(lang);
}

/** Ada rekaman asli untuk teks ini? (null bila indeks belum dimuat) */
export function hasNativeAudio(text: string, lang: string) {
  const idx = indexCache.get(lang);
  return idx ? !!idx[text] : null;
}

/**
 * URL yang dicoba berurutan untuk satu berkas Commons. Rekaman Lingua Libre
 * berformat WAV; Commons menyediakan salinan MP3 yang 4-5 kali lebih kecil.
 * Rekaman gaya Wiktionary (Ogg/Opus/FLAC) juga diputar lewat salinan MP3,
 * karena Safari di iPhone tidak bisa memutar Ogg.
 */
function sources(path: string) {
  if (path.startsWith("http")) return [path];
  const name = path.split("/").pop() ?? "";
  return /\.(wav|ogg|oga|opus|flac)$/i.test(path) ? [`${COMMONS}transcoded/${path}/${name}.mp3`, COMMONS + path] : [COMMONS + path];
}

/* ---------- Rekaman lewat Web Audio, dinormalkan ---------- */

/**
 * Rekaman Lingua Libre direkam di banyak mikrofon berbeda: diukur di peramban,
 * kerasnya (RMS bagian bersuara) -19 sampai -27 dB, sedangkan suara Ikana -10 dB.
 * Tiap rekaman dikuatkan ke target yang sama, dibatasi agar puncaknya tidak
 * pecah (pembatas di audio.ts menangkap sisanya).
 */
const TARGET_RMS_DB = -13;
const MAX_GAIN = 10;
const clips = new Map<string, Promise<{ buf: AudioBuffer; gain: number } | null>>();

function loudness(buf: AudioBuffer) {
  const d = buf.getChannelData(0);
  let peak = 0;
  for (let i = 0; i < d.length; i++) peak = Math.max(peak, Math.abs(d[i]));
  if (!peak) return 1;
  // RMS hanya dari bagian bersuara, agar hening di awal/akhir tidak menipu.
  let s = 0;
  let n = 0;
  const floor = peak * 0.1;
  for (let i = 0; i < d.length; i++) {
    const v = d[i];
    if (Math.abs(v) > floor) {
      s += v * v;
      n++;
    }
  }
  const rmsDb = 10 * Math.log10(s / Math.max(1, n));
  const byRms = Math.pow(10, (TARGET_RMS_DB - rmsDb) / 20);
  // Puncak boleh sedikit melewati 0 dB: pembatas meredamnya tanpa terdengar pecah.
  const byPeak = 1.4 / peak;
  return Math.max(1, Math.min(byRms, byPeak, MAX_GAIN));
}

function loadClip(ctx: AudioContext, path: string) {
  let p = clips.get(path);
  if (!p) {
    const urls = sources(path);
    p = (async () => {
      for (const u of urls) {
        try {
          const r = await fetch(u);
          if (!r.ok) continue;
          const buf = await ctx.decodeAudioData(await r.arrayBuffer());
          return { buf, gain: loudness(buf) };
        } catch {
          /* coba sumber berikutnya */
        }
      }
      return null;
    })();
    p.then((c) => {
      if (!c) clips.delete(path);
    });
    clips.set(path, p);
    // Simpan paling banyak 120 rekaman di memori.
    if (clips.size > 120) clips.delete(clips.keys().next().value!);
  }
  return p;
}

function playBuffer(b: Bus, path: string, text: string, lang: string, opts: { slow?: boolean; onEnd?: () => void }) {
  const mine = generation;
  // Selama dimuat sudah dihitung "berbunyi", agar seruan Ikana tidak menyela.
  let stopped = false;
  const pending: Playing = { busy: () => !stopped, stop: () => (stopped = true) };
  current = pending;
  speechStarted();
  void loadClip(b.ctx, path).then((clip) => {
    if (stopped || mine !== generation) return;
    if (!clip) {
      current = null;
      speakTts(text, lang, opts);
      return;
    }
    const src = b.ctx.createBufferSource();
    src.buffer = clip.buf;
    const g = b.ctx.createGain();
    g.gain.value = clip.gain;
    src.connect(g).connect(b.speech);
    let ended = false;
    const playing: Playing = {
      busy: () => !ended,
      stop: () => {
        if (ended) return;
        ended = true;
        g.gain.setTargetAtTime(0, b.ctx.currentTime, 0.01);
        try {
          src.stop(b.ctx.currentTime + 0.05);
        } catch {
          /* sudah berhenti */
        }
      },
    };
    src.onended = () => {
      const natural = !ended;
      ended = true;
      g.disconnect();
      if (current === playing) current = null;
      if (natural) opts.onEnd?.();
    };
    current = playing;
    src.start();
    speechStarted();
  });
}

function playPath(path: string, text: string, lang: string, opts: { slow?: boolean; onEnd?: () => void }) {
  const b = audio();
  if (b) return playBuffer(b, path, text, lang, opts);
  playElement(path, text, lang, opts);
}

/** Cadangan tanpa Web Audio: elemen audio biasa. */
function playElement(path: string, text: string, lang: string, opts: { slow?: boolean; onEnd?: () => void }) {
  const urls = sources(path);
  const audio = new Audio(urls[0]);
  audio.volume = 1;
  current = { busy: () => !audio.paused && !audio.ended, stop: () => audio.pause() };
  const mine = current;
  let attempt = 0;
  let fellBack = false;
  // MP3 gagal: coba berkas asli; semuanya gagal: suara perangkat.
  const fallback = () => {
    if (fellBack || current !== mine) return;
    attempt++;
    if (attempt < urls.length) {
      audio.src = urls[attempt];
      audio.play().catch(fallback);
      return;
    }
    fellBack = true;
    speakTts(text, lang, opts);
  };
  audio.onended = () => opts.onEnd?.();
  audio.onerror = fallback;
  audio.play().catch(fallback);
}

export interface SpeakOpts {
  slow?: boolean;
  /** Nada suara perangkat (0..2), untuk membedakan tokoh dalam dialog. */
  pitch?: number;
  onEnd?: () => void;
}

/* ---------- Bacaan kana untuk bahasa Jepang ---------- */

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
let jaPromise: Promise<Record<string, string>> | null = null;
let jaCache: Record<string, string> | null = null;
const isJa = (lang: string) => lang.toLowerCase().startsWith("ja");

/**
 * Suara perangkat sering salah menebak bacaan kanji tanpa konteks (一 dibaca
 * "hito", 十分 dibaca "jūbun"). Peta ini memberi bacaan hiragana yang pasti,
 * dibuat saat build dari romaji yang sama dengan yang tampil di layar.
 */
function loadJa() {
  jaPromise ??= fetch(`${BASE}/speech/ja.json`)
    .then((r) => (r.ok ? (r.json() as Promise<Record<string, string>>) : {}))
    .catch(() => ({}))
    .then((m) => (jaCache = m));
  return jaPromise;
}

/** Muat bacaan Jepang lebih awal agar klik pertama langsung bersuara dengan benar. */
export function preloadReadings(lang: string) {
  if (typeof window !== "undefined" && isJa(lang)) void loadJa();
}

/** Teks yang dikirim ke suara perangkat: bacaan kana bila tersedia. */
function ttsText(text: string, lang: string) {
  return isJa(lang) ? (jaCache?.[text] ?? jaCache?.[text.trim()] ?? text) : text;
}

/** Apakah pelafalan (rekaman atau suara perangkat) sedang diputar. */
export function isSpeaking() {
  if (typeof window === "undefined") return false;
  if (current?.busy()) return true;
  return canSpeak() && window.speechSynthesis.speaking;
}

/** Hentikan rekaman atau suara perangkat yang sedang diputar. */
export function stopSpeaking() {
  if (typeof window !== "undefined") stopAll();
}

function stopAll() {
  generation++;
  if (current) {
    current.stop();
    current = null;
  }
  if (canSpeak()) window.speechSynthesis.cancel();
}

/**
 * Putar rekaman asli bila ada (Lingua Libre via Wikimedia Commons),
 * jika tidak ada atau gagal, bacakan dengan suara perangkat.
 */
export function speak(text: string, lang: string, opts: SpeakOpts = {}) {
  if (typeof window === "undefined") return false;
  stopAll();
  const mine = generation;
  tuu({ type: "listen" });
  if (opts.slow) return speakTts(text, lang, opts);
  const run = (idx: LangIndex) => {
    if (mine !== generation) return;
    // Urutan: indeks bawaan situs, lalu temuan peramban (Lingua Libre), lalu suara perangkat.
    const path = idx[text] ?? cachedNative(lang, text)?.url;
    if (path) playPath(path, text, lang, opts);
    else speakTts(text, lang, opts);
  };
  // Jalur sinkron bila indeks sudah ada: tetap di dalam gestur klik pengguna.
  const idx = indexCache.get(lang);
  const ready = idx && (!isJa(lang) || jaCache);
  if (ready) run(idx);
  else Promise.all([loadIndex(lang), isJa(lang) ? loadJa() : null]).then(([i]) => run(i));
  return true;
}

function speakTts(text: string, lang: string, opts: SpeakOpts = {}) {
  if (!canSpeak()) {
    opts.onEnd?.();
    return false;
  }
  const synth = window.speechSynthesis;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(ttsText(text, lang));
  u.lang = lang;
  const voice = pickVoice(lang);
  if (voice) u.voice = voice;
  u.rate = opts.slow ? 0.6 : 0.9;
  u.volume = 1;
  if (opts.pitch) u.pitch = opts.pitch;
  if (opts.onEnd) {
    u.onend = opts.onEnd;
    u.onerror = opts.onEnd;
  }
  synth.speak(u);
  // Suara perangkat tidak bisa dikuatkan; yang lain mengalah selama ia berbunyi.
  speechStarted(900);
  return true;
}

if (typeof window !== "undefined") registerSpeechCheck(isSpeaking);

type VoiceStatus = "ok" | "missing" | "unsupported";
/** Hasil cek terakhir per bahasa, supaya pemberitahuannya langsung ada saat halaman dibuka lagi. */
const voiceStatus = new Map<string, VoiceStatus>();
const voiceWatchers = new Set<() => void>();
const watchVoice = (fn: () => void) => {
  voiceWatchers.add(fn);
  return () => void voiceWatchers.delete(fn);
};

/** Status suara untuk sebuah bahasa: null selama belum diketahui. */
export function useVoiceStatus(lang: string) {
  const status = useSyncExternalStore(
    watchVoice,
    () => voiceStatus.get(lang) ?? null,
    () => null,
  );
  useEffect(() => {
    const setStatus = (s: VoiceStatus) => {
      if (voiceStatus.get(lang) === s) return;
      voiceStatus.set(lang, s);
      voiceWatchers.forEach((fn) => fn());
    };
    preloadReadings(lang);
    if (!canSpeak()) {
      setStatus("unsupported");
      return;
    }
    // Chrome mengisi daftar suara belakangan. Selama masih kosong, statusnya belum diketahui, supaya
    // peringatan "belum punya suara" tidak berkedip di perangkat yang sebenarnya punya.
    const check = (sure = false) => {
      if (hasVoiceFor(lang)) setStatus("ok");
      else if (sure || window.speechSynthesis.getVoices().length) setStatus("missing");
    };
    const onChange = () => check();
    check();
    window.speechSynthesis.addEventListener("voiceschanged", onChange);
    const t = window.setTimeout(() => check(true), 2000);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", onChange);
      window.clearTimeout(t);
    };
  }, [lang]);
  return status;
}
