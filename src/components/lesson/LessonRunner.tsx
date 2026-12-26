"use client";

import Link from "@/components/Link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { themeFor, themeVars } from "@/data/themes";
import { BookOpen, Flame, Heart, HeartCrack, Infinity as InfinityIcon, Lightbulb, Medal, Volume2, VolumeX, X, Zap, Target, Timer } from "lucide-react";
import { Baca, NoteText } from "@/components/Term";
import { buildGrammar, buildLesson, buildPractice, buildReview, buildTrackLesson, buildWriteLesson, anyDefs, checkBuild, checkTyped, gapExercises, LESSON_INTRO, voiceOf, type Exercise, type GrammarPack, type Item, type LessonDef, type UnitPack } from "@/lib/lessons";
import { kanjiTrack, type Track } from "@/lib/pathTracks";
import type { UnitDetail } from "@/lib/unitPacks";
import { KANJI_LEVELS, LEVEL_INFO } from "@/data/kanji/meta";
import { fullSentence, type Drill } from "@/data/grammarDrills/parse";
import type { TeachSlide } from "@/data/languageIntro";
import { skillOf } from "@/lib/skills";
import { clearMistake, completeGrammar, completeLesson, fmtDuration, gainHeart, gainXp, getProgress, heartsNow, loseHeart, MAX_HEARTS, mistakeIds, noteMistake, noteSkill, PASS, setRelaxed, today, useProgress } from "@/lib/progress";
import { tuu } from "@/lib/companion";
import { sfx, sfxOn, setSfx } from "@/lib/sfx";
import { speak, stopSpeaking } from "@/lib/speech";
import { voiceBusyMs } from "@/lib/maoVoice";
import { PRAISE } from "@/data/gamify";
import { type TuuMood } from "../companion/TuuSprite";
import { MaoLive2D } from "../mao/MaoLive2D";
import { PremiumLock, usePremiumLocked } from "../account/PremiumGate";
import { Build, Choice, Gap, Match, Speak, TypeIn, hintSteps, speechSupported, type Answer } from "./Exercises";
import { PicImage } from "./PicImage";
import { WriteExercise } from "./WriteExercise";
import { DialogReply, DialogRoleplay, DialogView } from "./DialogExercises";
import { FreeSpeak } from "./FreeSpeak";
import { TeachScreen } from "./TeachScreen";
import { CountUp } from "@/components/fx/CountUp";
import { ComboBanner, DoneStars, GoalMeter, MissedList, ResultMark, type Missed } from "./LessonParts";
import { burst, buzz, flyToBar, slideOut } from "./lessonFx";

/** Jatah petunjuk per pelajaran; satu soal paling banyak dua petunjuk. */
export const HINTS_PER_LESSON = 3;

interface Props {
  lang: { slug: string; name: string; tts: string; dir: "ltr" | "rtl" };
  units: UnitPack[];
  /** Mode latihan tata bahasa: ?t=<id topik> atau ?lv=<kelompok level> untuk latihan campuran. */
  grammar?: { topics: GrammarPack[]; groups: { key: string; chip: string; ids: string[] }[] };
  /** Pelajaran huruf dan kanji di Jalur: ?u=<id jalur>&l=<nomor>. */
  tracks?: Track[];
  /** Pelajaran Mengenal bahasa (?u=kenal): penjelasan Ikana lalu tiga soal. */
  intro?: { slides: TeachSlide[]; drills: Drill[] };
  /** Pelajaran Cara membaca (?u=kenal&l=2), khusus bahasa beraksara Latin. */
  pron?: { slides: TeachSlide[]; drills: Drill[] };
}

/** ?u= untuk pelajaran Mengenal bahasa. */
const KENAL = "kenal";
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** Jawaban benar untuk tombol Lewati. */
function skipAnswer(ex: Exercise) {
  if (ex.type === "gap") {
    const full = fullSentence(ex.drill);
    return { ok: false, solution: full, solutionRoman: ex.drill.roman, say: ex.drill.native ? undefined : full, note: ex.drill.why };
  }
  if (ex.type === "reply" || ex.type === "roleplay") {
    const l = ex.dialog.lines[ex.at];
    return { ok: false, solution: l.word, solutionRoman: l.roman ?? l.baca, say: voiceOf(l), note: `Artinya: “${l.meaning}”` };
  }
  if (ex.type === "free") {
    const a = ex.prompt.answer;
    return { ok: false, score: 0, solution: a.word, solutionRoman: a.roman ?? a.baca, say: voiceOf(a), solutionLabel: "Contoh jawaban", note: `Artinya: “${a.meaning}”` };
  }
  if (!("item" in ex)) return { ok: false, solution: "" };
  // Soal menulis yang dilewati bernilai 0 agar ikut menurunkan akurasi menulis.
  if (ex.type === "write") return { ok: false, solution: ex.item.word, solutionRoman: ex.item.meaning, say: voiceOf(ex.item), score: 0 };
  const target = ex.type === "word" || ("pics" in ex && !!ex.pics) || (ex.type === "build" && ex.dir === "to-target") || (ex.type === "listen" && ex.item.glyph === "huruf");
  return { ok: false, solution: target ? ex.item.word : ex.item.meaning, solutionRoman: target ? ex.item.roman : undefined, say: voiceOf(ex.item) };
}

/** Isi soal untuk daftar "Perlu diulang" di layar selesai. */
function missedOf(ex: Exercise): Missed | null {
  if (ex.type === "gap") {
    const full = fullSentence(ex.drill);
    // Soal cek pemahaman berbahasa Indonesia bukan kata yang perlu diulang.
    return ex.drill.native ? null : { id: full, word: full, roman: ex.drill.roman, meaning: ex.drill.meaning, say: full };
  }
  if (ex.type === "reply") {
    const l = ex.dialog.lines[ex.at];
    return { id: l.word, word: l.word, roman: l.roman ?? l.baca, meaning: l.meaning, say: voiceOf(l) };
  }
  if (!("item" in ex)) return null;
  return { id: ex.item.id, word: ex.item.word, roman: ex.item.roman, meaning: ex.item.meaning, say: voiceOf(ex.item) };
}

/** Paling banyak kata di daftar "Perlu diulang". */
const MISSED_MAX = 6;

type Phase = "teach" | "learn" | "play" | "done" | "nohearts" | "quit";

/** Paling banyak kartu di layar "kenali dulu" sebelum soal pertama. */
const LEARN_MAX = 12;

/** Kata dan frasa yang muncul di soal, sesuai urutan, tanpa kembar. */
function itemsToLearn(ex: Exercise[]): Item[] {
  const seen = new Set<string>();
  const list: Item[] = [];
  const add = (it: Item) => {
    if (seen.has(it.id)) return;
    seen.add(it.id);
    list.push(it);
  };
  for (const e of ex) {
    if (e.type === "match") e.items.forEach(add);
    else if ("item" in e) add(e.item);
  }
  return list.slice(0, LEARN_MAX);
}

interface Slot {
  ex: Exercise;
  key: number;
  retry?: boolean;
}

const RIGHT = ["Benar!", "Hebat!", "Tepat sekali!", "Mantap!", "Sempurna!", "Keren!"];
const WRONG = ["Belum tepat.", "Hampir!", "Ups, kurang pas."];

const fmtTime = fmtDuration;

/** Rekor waktu pelajaran; null untuk latihan bebas yang tidak punya rekor. */
type Rec = { record: boolean; best?: number; prevMs?: number } | null;

/** Selisih waktu yang mudah dibaca: "8 detik" atau "1:05". */
function fmtGap(ms: number) {
  const s = Math.max(1, Math.round(Math.abs(ms) / 1000));
  return s < 60 ? `${s} detik` : fmtDuration(s * 1000);
}

function recordText(rec: NonNullable<Rec>, ms: number, acc: number) {
  if (rec.record) {
    return rec.prevMs !== undefined
      ? `Rekor baru, ${fmtGap(rec.prevMs - ms)} lebih cepat dari ${fmtDuration(rec.prevMs)}`
      : "Rekor pertama untuk pelajaran ini";
  }
  if (acc < PASS) {
    return rec.best !== undefined
      ? `Rekor ${fmtDuration(rec.best)}. Waktu baru dihitung jika akurasi minimal ${PASS}%`
      : `Waktu dihitung sebagai rekor jika akurasi minimal ${PASS}%`;
  }
  return `Rekor ${fmtDuration(rec.best ?? ms)}, kurang ${fmtGap(ms - (rec.best ?? ms))} lagi`;
}

/**
 * Pelajaran fokus layar penuh: bilah progres, hati, combo, latihan
 * berganti-ganti, lembar umpan balik di bawah, dan layar selesai.
 */
export function LessonRunner(props: Props) {
  // Dirender di body agar benar-benar layar penuh (induknya memakai animasi transform),
  // dengan variabel warna tema bahasa yang dibawa serta.
  const [host, setHost] = useState<HTMLElement | null>(null);
  useEffect(() => setHost(document.body), []);
  if (!host) return null;
  return createPortal(
    <div className="themed lesson-root" style={themeVars(themeFor(props.lang.slug))}>
      <LessonAccess {...props} />
    </div>,
    host,
  );
}

/**
 * Layar ponsel (sampai 640px). Ikana pindah dari bilah bawah ke pojok kanan
 * atas soal: bilah bawah hanya berisi tombol, dan tidak ada yang tertutup.
 */
function useNarrow() {
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(max-width: 640px)");
    const update = () => setNarrow(m.matches);
    update();
    m.addEventListener("change", update);
    return () => m.removeEventListener("change", update);
  }, []);
  return narrow;
}

/** Unit B1 ke atas khusus Premium; latihan tata bahasa tidak dikunci. */
function LessonAccess(props: Props) {
  const params = useSearchParams();
  const uid = params.get("u") ?? "";
  const unit = props.units.find((u) => u.id === uid) ?? props.units[0];
  // Daftar kanji (2.211 kanji) baru diunduh saat pelajaran kanji dibuka, agar halaman pelajaran lain tetap ringan.
  const needKanji = !props.grammar && uid.startsWith("kanji-");
  const [kanji, setKanji] = useState<Track[] | null>(null);
  useEffect(() => {
    if (!needKanji || kanji) return;
    let live = true;
    import("@/data/kanji").then(({ kanjiIndex }) => {
      if (live) setKanji(KANJI_LEVELS.map((lv) => kanjiTrack(lv, LEVEL_INFO[lv].label, kanjiIndex[lv])));
    });
    return () => {
      live = false;
    };
  }, [needKanji, kanji]);
  const tracks = useMemo(() => [...(props.tracks ?? []), ...(kanji ?? [])], [props.tracks, kanji]);
  // Huruf dan kanji terbuka untuk semua, seperti halaman Huruf dan Kanji.
  const track = needKanji || tracks.some((t) => t.id === uid);
  // Isi berat unit (dialog, soal tata bahasa, slide Pengantar) diunduh hanya untuk
  // unit yang dibuka; halaman pelajaran cukup membawa kosakata semua unit.
  const mode = params.get("mode");
  const detailId = !props.grammar && !track && uid !== KENAL && mode !== "latihan" && mode !== "kesalahan" && !unit.teach ? unit.id : null;
  const [detail, setDetail] = useState<{ id: string; data: UnitDetail } | null>(null);
  useEffect(() => {
    if (!detailId) return;
    let live = true;
    fetch(`${BASE}/data/pelajaran/${props.lang.slug}/${detailId}.json`)
      .then((r) => (r.ok ? (r.json() as Promise<UnitDetail>) : {}))
      // Gagal diunduh (mis. luring tanpa simpanan): pelajaran tetap jalan dengan kosakata unit.
      .catch(() => ({}))
      .then((data) => {
        if (live) setDetail({ id: detailId, data });
      });
    return () => {
      live = false;
    };
  }, [props.lang.slug, detailId]);
  const units = useMemo(
    () => (detail ? props.units.map((u) => (u.id === detail.id ? { ...u, ...detail.data } : u)) : props.units),
    [props.units, detail],
  );
  const locked = usePremiumLocked(unit.level, props.grammar || track ? false : undefined);
  if (needKanji && !kanji) return <div className="lesson" aria-busy="true" />;
  if (detailId && detail?.id !== detailId) return <div className="lesson" aria-busy="true" />;
  if (!locked) return <LessonScreen {...props} units={units} tracks={tracks} />;
  return (
    <div className="lesson lesson-locked">
      <Link href={`/bahasa/${props.lang.slug}/jalur/`} className="lesson-locked-back" aria-label="Kembali ke jalur belajar">
        <X size={22} aria-hidden />
      </Link>
      <MaoLive2D mood="shy" className="lesson-locked-mao" />
      <PremiumLock level={unit.level} what={`unit "${unit.title}"`} />
    </div>
  );
}

function LessonScreen({ lang, units, grammar, tracks, intro, pron }: Props) {
  const params = useSearchParams();
  const router = useRouter();
  const progress = useProgress();
  const unitId = params.get("u") ?? units[0].id;
  const n = Number(params.get("l") ?? "1");
  const review = params.get("mode") === "kesalahan";
  const topicId = params.get("t");
  const groupKey = params.get("lv");
  const gGroup = grammar && !topicId ? (grammar.groups.find((g) => g.key === groupKey) ?? null) : null;
  const gTopics = useMemo(() => {
    if (!grammar) return [];
    if (gGroup) return grammar.topics.filter((t) => gGroup.ids.includes(t.id) && t.drills.length);
    return [grammar.topics.find((t) => t.id === topicId && t.drills.length) ?? grammar.topics.find((t) => t.drills.length)!].filter(Boolean);
  }, [grammar, gGroup, topicId]);
  const gTopic = grammar && !gGroup ? (gTopics[0] ?? null) : null;
  const gNext = gTopic && grammar ? grammar.topics.slice(grammar.topics.findIndex((t) => t.id === gTopic.id) + 1).find((t) => t.drills.length) : undefined;
  // Sesi ulangan kesalahan dan latihan tata bahasa diperlakukan seperti latihan: tanpa hati dan tanpa mengubah jalur.
  const practice = params.get("mode") === "latihan" || review || !!grammar;
  const unit = units.find((u) => u.id === unitId) ?? units[0];
  const track = grammar ? undefined : tracks?.find((t) => t.id === unitId);
  const tLesson = track ? (track.lessons.find((l) => l.n === n) ?? track.lessons[0]) : undefined;
  // Pelajaran pembuka jalur: Mengenal bahasa ini.
  // ?u=kenal&l=2: Cara membaca (bahasa beraksara Latin).
  const kenalN = unitId === KENAL && n === 2 && pron ? 2 : 1;
  const kenal = !grammar && !practice && unitId === KENAL ? (kenalN === 2 ? pron : intro) : undefined;
  const def: LessonDef = kenal
    ? { n: kenalN, key: `${KENAL}:${kenalN}`, title: kenalN === 2 ? `Cara membaca bahasa ${lang.name}` : `Mengenal bahasa ${lang.name}`, about: "", icon: "teach" }
    : tLesson
      ? { n: tLesson.n, key: tLesson.key, title: tLesson.title, about: tLesson.about, icon: "book" }
      : (anyDefs(unit.id).find((d) => d.n === n) ?? anyDefs(unit.id)[0]);
  const fromPath = params.get("dari") === "jalur";
  // Penjelasan Ikana sebelum soal: Mengenal bahasa, dasar huruf, Pengantar unit, atau topik tata bahasa yang dibuka dari Jalur.
  const teach = useMemo<TeachSlide[] | null>(() => {
    if (kenal) return kenal.slides;
    if (tLesson?.teach?.length && !practice) return tLesson.teach;
    if (grammar) {
      if (!fromPath || !gTopic?.body) return null;
      const slide: TeachSlide = { kicker: `Tata bahasa ${gTopic.level}`, title: gTopic.title, say: gTopic.body, examples: gTopic.examples.slice(0, 3), mood: "think" };
      return gTopic.coach ? [slide, gTopic.coach] : [slide];
    }
    if (!track && def.n === LESSON_INTRO) return unit.teach?.length ? unit.teach : null;
    return null;
  }, [kenal, tLesson, practice, grammar, fromPath, gTopic, track, def.n, unit.teach]);
  // Pelajaran penjelasan (Mengenal bahasa, Pengantar unit): soal ceknya tidak memakai hati, seperti latihan.
  const gentle = practice || !!kenal || (!track && !grammar && def.n === LESSON_INTRO);
  const allItems = useMemo<Item[]>(() => units.flatMap((u) => [...u.words, ...u.phrases]), [units]);
  const grammarBase = `/bahasa/${lang.slug}/tata-bahasa/`;
  const pathBack = grammar && !fromPath
    ? `${grammarBase}${gTopic ? `?topik=${gTopic.id}` : `#${(gGroup?.key ?? "").toLowerCase()}`}`
    : `/bahasa/${lang.slug}/jalur/`;

  const [slots, setSlots] = useState<Slot[]>([]);
  const [learn, setLearn] = useState<Item[]>([]);
  const [idx, setIdx] = useState(0);
  const [total, setTotal] = useState(1);
  const [solved, setSolved] = useState(0);
  const [result, setResult] = useState<Answer | null>(null);
  const [ready, setReady] = useState(false);
  const [hintsLeft, setHintsLeft] = useState(HINTS_PER_LESSON);
  const [hint, setHint] = useState(0);
  const [phase, setPhase] = useState<Phase>("play");
  const [combo, setCombo] = useState(0);
  const [stats, setStats] = useState({ right: 0, wrong: 0, best: 0 });
  const [summary, setSummary] = useState<{ xp: number; acc: number; ms: number; stars: number; passed: boolean; rec: Rec; missed: Missed[]; day: { before: number; after: number; goal: number } } | null>(null);
  /** Hati yang baru saja hilang; kuncinya memutar ulang animasinya. */
  const [lost, setLost] = useState(0);
  const [sound, setSound] = useState(true);
  const [mounted, setMounted] = useState(false);
  const narrow = useNarrow();
  const checker = useRef<(() => Answer) | null>(null);
  const started = useRef(Date.now());
  const seq = useRef(0);
  const stage = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const missed = useRef<Missed[]>([]);
  /** Soal lama sedang bergeser keluar: ketukan dan Enter diabaikan. */
  const leaving = useRef(false);
  const swap = useCallback((then: () => void) => {
    if (leaving.current) return;
    leaving.current = true;
    slideOut(stage.current, () => {
      leaving.current = false;
      then();
    });
  }, []);
  /** Nilai soal menulis (0..100) di percobaan pertama; rata-ratanya menjadi akurasi pelajaran menulis. */
  const scores = useRef<number[]>([]);
  // Pelafalan jawaban yang dijadwalkan setelah seruan Ikana; dibatalkan saat soal berganti.
  const sayTimer = useRef<number | undefined>(undefined);
  const hushAnswer = useCallback(() => {
    window.clearTimeout(sayTimer.current);
    sayTimer.current = undefined;
    stopSpeaking();
  }, []);
  useEffect(() => hushAnswer, [hushAnswer]);

  const hearts = heartsNow(progress);
  const relaxed = progress.relaxed;

  /* Susun pelajaran sekali saat dibuka */
  useEffect(() => {
    setMounted(true);
    setSound(sfxOn());
    const canSpeak = speechSupported();
    let ex: Exercise[];
    if (grammar) {
      ex = buildGrammar(gTopics, lang.tts);
    } else if (review) {
      const ids = new Set(mistakeIds(getProgress(), lang.slug));
      const picked = allItems.filter((i) => ids.has(i.id));
      ex = picked.length ? buildReview(picked, allItems, lang.tts) : buildPractice(allItems.slice(0, 20), lang.tts, canSpeak);
    } else if (practice) {
      const opened = units.filter((u) => Object.keys(getProgress().path[lang.slug] ?? {}).some((k) => k.startsWith(`${u.id}:`)));
      const src = (opened.length ? opened : units.slice(0, 2)).flatMap((u) => [...u.words, ...u.phrases]);
      ex = buildPractice(src, lang.tts, canSpeak);
    } else if (kenal) {
      ex = gapExercises(kenal.drills.map((drill, i) => ({ id: kenalN === 2 ? `${KENAL}-baca:${i}` : `${KENAL}:${i}`, drill })));
    } else if (track && tLesson?.write && track.write) {
      // Huruf: semua huruf paket ditulis lagi dari ingatan; kanji (10 per pelajaran) cukup sebagian.
      ex = buildWriteLesson(tLesson.items, track.write, track.listen ? tLesson.items.length : 2);
    } else if (track && tLesson) {
      const pool = track.lessons.filter((l) => l.part === tLesson.part).flatMap((l) => l.items);
      ex = buildTrackLesson(tLesson.items, [...new Map(pool.map((i) => [i.id, i])).values()], track.listen, tLesson.review);
    } else ex = buildLesson(unit, def.n, allItems.filter((i) => i.kind === "word"), lang.tts, canSpeak);
    setSlots(ex.map((e) => ({ ex: e, key: ++seq.current })));
    // Latihan tata bahasa sudah punya penjelasan di halaman topiknya; sisanya dikenalkan dulu.
    // Sesudah dasar huruf, kartu huruf tetap dikenalkan sebelum soal.
    const toLearn = grammar || tLesson?.write || (teach && !track) ? [] : itemsToLearn(ex);
    setLearn(toLearn);
    setTotal(ex.length);
    setIdx(0);
    setSolved(0);
    setResult(null);
    setHintsLeft(HINTS_PER_LESSON);
    setHint(0);
    setCombo(0);
    setStats({ right: 0, wrong: 0, best: 0 });
    scores.current = [];
    missed.current = [];
    setLost(0);
    setSummary(null);
    started.current = Date.now();
    const p = getProgress();
    setPhase(!gentle && !p.relaxed && heartsNow(p).n <= 0 ? "nohearts" : teach ? "teach" : toLearn.length ? "learn" : "play");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unitId, unit.id, def.n, practice, review, topicId, groupKey]);

  // Kunci scroll halaman di belakang pelajaran
  useEffect(() => {
    document.body.dataset.lesson = "on";
    return () => {
      delete document.body.dataset.lesson;
    };
  }, []);

  const setChecker = useCallback((fn: (() => Answer) | null) => {
    checker.current = fn;
    setReady(!!fn);
  }, []);

  const slot = slots[idx];

  const finish = useCallback(
    (right: number, wrong: number, best: number) => {
      const answered = right + wrong;
      const acc = scores.current.length
        ? Math.round(scores.current.reduce((a, b) => a + b, 0) / scores.current.length)
        : answered
          ? Math.round((right / answered) * 100)
          : 100;
      const ms = Date.now() - started.current;
      let xp: number;
      let stars = acc >= 95 ? 3 : acc >= 80 ? 2 : 1;
      let passed = true;
      let rec: Rec = null;
      if (grammar) {
        xp = 10 + (wrong === 0 ? 5 : 0) + Math.min(6, Math.floor(best / 5) * 2);
        const r = completeGrammar(lang.slug, gTopic ? gTopic.id : `campuran-${gGroup?.key ?? ""}`, acc, xp, ms);
        rec = { record: r.record, best: r.node.ms, prevMs: r.prevMs };
      } else if (practice) {
        xp = 8;
        gainHeart(1);
        gainXp(xp, review ? "Ulangan kesalahan" : "Latihan", lang.slug);
        stars = 0;
      } else {
        const tantangan = !track && def.n === 4;
        passed = !tantangan || acc >= PASS;
        xp = (tantangan ? 15 : 10) + (wrong === 0 ? 5 : 0) + Math.min(6, Math.floor(best / 5) * 2);
        const r = completeLesson(lang.slug, def.key, acc, xp, tantangan ? { unit: unit.id, score: acc } : undefined, ms);
        rec = { record: r.record, best: r.node.ms, prevMs: r.prevMs };
      }
      tuu({ type: "finish", source: "quiz", score: acc });
      sfx.done();
      const p = getProgress();
      const after = p.xpDays[today()] ?? 0;
      setSummary({ xp, acc, ms, stars, passed, rec, missed: missed.current.slice(0, MISSED_MAX), day: { before: Math.max(0, after - xp), after, goal: p.goal } });
      setPhase("done");
    },
    [practice, review, def, lang.slug, unit.id, grammar, gTopic, gGroup, track],
  );

  const applyAnswer = useCallback(
    (a: Answer) => {
      if (!slot || leaving.current) return;
      setResult(a);
      buzz(a.ok);
      if (a.score !== undefined && !slot.retry) scores.current.push(a.score);
      tuu({ type: "answer", correct: a.ok, source: "quiz" });
      // Profil keterampilan di dashboard: hanya percobaan pertama tiap soal.
      if (!slot.retry) {
        const sk = skillOf(slot.ex, { grammar: !!grammar, track: !!track });
        if (sk) noteSkill(lang.slug, sk, a.ok);
      }
      // Catat kata yang salah; di sesi ulangan, jawaban benar menghapusnya dari daftar.
      const it = "item" in slot.ex ? slot.ex.item : null;
      if (it && !grammar && !track && slot.ex.type !== "intro" && slot.ex.type !== "speak") {
        if (!a.ok) noteMistake(lang.slug, it.id);
        else if (review && !slot.retry) clearMistake(lang.slug, it.id);
      }
      if (a.ok) {
        const c = hint ? combo : combo + 1;
        setCombo(c);
        if (c > 0 && c % 5 === 0) sfx.combo(c);
        else sfx.right();
        setSolved((s) => s + 1);
        setStats((s) => ({ ...s, right: s.right + (slot.retry ? 0 : 1), best: Math.max(s.best, c) }));
        // Sesudah tanda hasil tergambar: percikan di jawaban, lalu bintangnya terbang ke bilah progres.
        window.setTimeout(() => {
          const s = stage.current;
          const from = s?.querySelector('.ex-option[data-state="right"], .ex-answer-line .ex-tile:last-child, .ex-input') ?? s;
          burst(from);
          flyToBar(from, bar.current);
        }, 60);
      } else {
        setCombo(0);
        sfx.wrong();
        setStats((s) => ({ ...s, wrong: s.wrong + (slot.retry ? 0 : 1) }));
        const m = missedOf(slot.ex);
        if (m && !missed.current.some((x) => x.id === m.id)) missed.current.push(m);
        // Menulis, bermain peran, dan bicara bebas tidak mengurangi hati: tulisan atau ucapan yang kurang pas cukup diulang.
        if (!gentle && slot.ex.type !== "write" && slot.ex.type !== "roleplay" && slot.ex.type !== "free") {
          loseHeart();
          if (!getProgress().relaxed) setLost((n) => n + 1);
          window.setTimeout(() => sfx.heart(), 250);
        }
        // Soal yang salah diulang di akhir pelajaran.
        // Pengenalan huruf yang diulang menjadi soal biasa tanpa suara, agar bunyinya tidak membocorkan jawaban.
        const again: Exercise = slot.ex.type === "intro" && slot.ex.item.glyph === "huruf" ? { ...slot.ex, type: "meaning" } : slot.ex;
        setSlots((ss) => [...ss, { ex: again, key: ++seq.current, retry: true }]);
      }
      // Pelafalan menunggu seruan Ikana ("Yatta!") selesai agar tidak bertumpuk.
      window.clearTimeout(sayTimer.current);
      if (a.say) {
        const text = a.say.split(" / ")[0];
        sayTimer.current = window.setTimeout(() => {
          sayTimer.current = undefined;
          speak(text, lang.tts);
        }, Math.max(a.ok ? 150 : 350, voiceBusyMs() + 80));
      }
    },
    [slot, combo, practice, gentle, review, lang.slug, lang.tts, hint, grammar, track],
  );

  const check = useCallback(() => {
    if (!checker.current || result) return;
    applyAnswer(checker.current());
  }, [applyAnswer, result]);

  const next = useCallback(() => {
    const ni = idx + 1;
    hushAnswer();
    swap(() => {
      setResult(null);
      setHint(0);
      setReady(false);
      checker.current = null;
      const p = getProgress();
      if (!gentle && !p.relaxed && heartsNow(p).n <= 0 && ni < slots.length) {
        setPhase("nohearts");
        return;
      }
      if (ni >= slots.length) {
        finish(stats.right, stats.wrong, stats.best);
        return;
      }
      setIdx(ni);
    });
  }, [idx, slots.length, gentle, finish, stats, hushAnswer, swap]);

  const autoDone = useCallback(
    (a: Answer | "skip") => {
      if (a === "skip") {
        hushAnswer();
        swap(() => {
          setSolved((s) => s + 1);
          setResult(null);
          setHint(0);
          const ni = idx + 1;
          if (ni >= slots.length) finish(stats.right, stats.wrong, stats.best);
          else setIdx(ni);
        });
        return;
      }
      applyAnswer(a);
    },
    [applyAnswer, idx, slots.length, finish, stats, hushAnswer, swap],
  );

  /** Dari layar "kenali dulu" ke soal pertama. Waktu rekor baru dihitung dari sini. */
  const begin = useCallback(() => {
    hushAnswer();
    swap(() => {
      started.current = Date.now();
      setPhase("play");
    });
  }, [hushAnswer, swap]);

  // Enter: mulai, periksa, atau lanjut
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Enter" && phase === "learn") {
        if ((e.target as HTMLElement)?.tagName === "BUTTON" && (e.target as HTMLElement).classList.contains("learn-card")) return;
        e.preventDefault();
        begin();
        return;
      }
      if (e.key !== "Enter" || phase !== "play") return;
      e.preventDefault();
      if (result) next();
      else check();
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [result, next, check, phase, begin]);

  // Sesudah penjelasan Ikana (35% pertama bilah), soal mengisi sisanya.
  const taught = teach ? 35 : 0;
  const pct = Math.min(100, Math.round(taught + (solved / Math.max(1, total)) * (100 - taught)));
  const praise = PRAISE[lang.slug];
  // Ekspresi Ikana mengikuti keadaan: benar, salah, combo, memakai petunjuk, dan hati yang menipis.
  const lowHearts = !relaxed && !gentle && hearts.n <= 1;
  const mood: TuuMood = result
    ? result.ok
      ? combo >= 5
        ? "cheer"
        : result.typo
          ? "surprised"
          : "happy"
      : lowHearts
        ? "nervous"
        : "sad"
    : hint > 0
      ? "think"
      : lowHearts
        ? "nervous"
        : combo >= 3
          ? "wink"
          : "idle";

  const leave = () => {
    if (phase === "play" && idx > 0) setPhase("quit");
    else router.push(pathBack);
  };

  if (!mounted || (!slots.length && phase !== "teach" && phase !== "done")) return <div className="lesson" aria-busy="true" />;

  /* ---------- Penjelasan Ikana sebelum soal ---------- */
  if (phase === "teach" && teach) {
    return (
      <TeachScreen
        slides={teach}
        tts={lang.tts}
        dir={lang.dir}
        narrow={narrow}
        share={slots.length ? 0.35 : 1}
        doneLabel={learn.length ? "Kenali hurufnya" : slots.length ? "Mulai latihan" : "Selesai"}
        onDone={learn.length ? () => setPhase("learn") : slots.length ? begin : () => finish(0, 0, 0)}
        onLeave={leave}
      />
    );
  }

  /* ---------- Layar selesai ---------- */
  if (phase === "done" && summary) {
    const title = grammar ? (summary.acc === 100 ? "Sempurna!" : "Latihan selesai!") : review ? "Ulangan selesai!" : practice ? "Latihan selesai!" : !summary.passed ? "Hampir lulus!" : summary.acc === 100 ? "Sempurna!" : "Pelajaran selesai!";
    return (
      <div className="lesson lesson-done">
        <div className="lesson-done-inner">
          <MaoLive2D mood={summary.passed ? (summary.acc === 100 ? "love" : "cheer") : "sad"} className="lesson-done-mao" />
          <h1>{title}</h1>
          <p className="muted">
            {grammar
              ? gTopic
                ? gTopic.title
                : `Latihan campuran ${gGroup?.chip ?? ""}`
              : practice
              ? "Satu hati terisi kembali. Terus latih kata-kata yang sudah kamu pelajari."
              : !summary.passed
                ? "Tantangan unit baru lulus kalau akurasimu minimal 70%. Coba sekali lagi, ya."
                : track || kenal ? `${def.title}.` : `${def.title}, ${unit.title.toLowerCase()}.`}
          </p>
          {(!practice || grammar) && summary.stars > 0 && (
            <DoneStars stars={summary.stars} />
          )}
          <div className="lesson-cards">
            <div className="lesson-card" data-tone="xp">
              <span>Total XP</span>
              <strong>
                <Zap size={18} aria-hidden /> <CountUp value={summary.xp} duration={900} />
              </strong>
            </div>
            <div className="lesson-card" data-tone="acc">
              <span>Akurasi</span>
              <strong>
                <Target size={18} aria-hidden />
                <span>
                  <CountUp value={summary.acc} duration={1100} />%
                </span>
              </strong>
            </div>
            <div className="lesson-card" data-tone="time" data-record={summary.rec?.record || undefined}>
              <span>{summary.rec?.record ? "Waktu rekor" : "Waktu"}</span>
              <strong>
                <Timer size={18} aria-hidden /> {fmtTime(summary.ms)}
              </strong>
            </div>
            <div className="lesson-card" data-tone="combo">
              <span>Combo terbaik</span>
              <strong>
                <Flame size={18} aria-hidden /> <CountUp value={stats.best} duration={900} />
              </strong>
            </div>
          </div>
          {summary.rec && (
            <p className="lesson-record" data-new={summary.rec.record || undefined} role="status">
              <Medal size={18} aria-hidden />
              {recordText(summary.rec, summary.ms, summary.acc)}
            </p>
          )}
          <GoalMeter {...summary.day} />
          <MissedList items={summary.missed} tts={lang.tts} dir={lang.dir} />
          <div className="lesson-done-actions">
            {(!summary.passed || grammar) && (
              <button type="button" className="btn btn-lg" onClick={() => window.location.reload()}>
                Ulangi
              </button>
            )}
            {grammar && gNext && !fromPath ? (
              <>
                <Link className="btn btn-quiet btn-lg" href={pathBack}>
                  Kembali
                </Link>
                <Link className="btn btn-primary btn-lg" href={`${grammarBase}latihan/?t=${gNext.id}`}>
                  Topik berikutnya
                </Link>
              </>
            ) : (
              <Link className="btn btn-primary btn-lg" href={practice ? pathBack : `${pathBack}?selesai=${encodeURIComponent(def.key)}`}>
                Lanjut
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }

  /* ---------- Hati habis ---------- */
  if (phase === "nohearts") {
    return (
      <div className="lesson lesson-done">
        <div className="lesson-done-inner">
          <MaoLive2D mood="sad" className="lesson-done-mao" />
          <h1>Hatimu habis</h1>
          <p className="muted">
            Satu hati terisi lagi tiap 30 menit{hearts.next ? `, berikutnya dalam ${fmtTime(hearts.next - Date.now())}` : ""}. Sambil menunggu, kamu
            bisa mengerjakan latihan untuk mengisi satu hati, atau pakai mode santai yang hatinya tidak terbatas.
          </p>
          <div className="lesson-done-actions">
            <Link className="btn btn-primary btn-lg" href={`/bahasa/${lang.slug}/pelajaran/?mode=latihan`}>
              <Heart size={18} aria-hidden /> Latihan isi hati
            </Link>
            <button
              type="button"
              className="btn btn-lg"
              onClick={() => {
                setRelaxed(true);
                setPhase(learn.length ? "learn" : "play");
              }}
            >
              <InfinityIcon size={18} aria-hidden /> Mode santai
            </button>
            <Link className="btn btn-quiet btn-lg" href={pathBack}>
              Kembali ke jalur
            </Link>
          </div>
        </div>
      </div>
    );
  }

  /* ---------- Kenali dulu: arti kata sebelum soal pertama ---------- */
  if (phase === "learn") {
    const heading = review ? "Kata yang pernah salah" : practice ? "Kata yang akan dilatih" : !track && def.n === 4 ? "Ulas dulu sebelum tantangan" : track?.listen ? "Kenali dulu bunyinya" : "Kenali dulu artinya";
    const where = review ? "Ulangan kesalahan" : practice ? "Latihan isi hati" : track ? def.title : `${def.title}, ${unit.title.toLowerCase()}`;
    const words = learn.filter((i) => i.kind === "word").length;
    const phrases = learn.length - words;
    const unitWord = learn[0]?.glyph ?? "kata";
    const count = [words && `${words} ${unitWord}`, phrases && `${phrases} frasa`].filter(Boolean).join(" dan ");
    return (
      <div className="lesson lesson-learn">
        <header className="lesson-top">
          <button type="button" className="icon-btn" onClick={leave} aria-label="Keluar dari pelajaran">
            <X size={24} />
          </button>
          <div className="lesson-bar" role="progressbar" aria-valuenow={0} aria-valuemin={0} aria-valuemax={100} aria-label="Progres pelajaran">
            <i style={{ width: "4%" }} />
          </div>
        </header>

        <main className="lesson-body">
          {narrow && <MaoLive2D mood="happy" className="lesson-buddy" />}
          <div className="lesson-stage" ref={stage}>
            <div className="ex">
              <span className="ex-badge">
                <BookOpen size={12} aria-hidden /> Materi
              </span>
              <div>
                <h2 className="ex-title">{heading}</h2>
                <p className="muted learn-sub">
                  {where}. Ketuk kartu untuk mendengar pelafalannya, lalu mulai latihan kalau sudah siap.
                </p>
              </div>
              <ul className="learn-list">
                {learn.map((it) => (
                  <li key={it.id}>
                    <button type="button" className="learn-card" onClick={() => speak(voiceOf(it).split(" / ")[0], lang.tts)}>
                      {it.pic ? (
                        <span className="learn-speak learn-pic" aria-hidden>
                          <PicImage pic={it.pic} />
                          <i>
                            <Volume2 size={12} />
                          </i>
                        </span>
                      ) : (
                        <span className="learn-speak" aria-hidden>
                          <Volume2 size={20} />
                        </span>
                      )}
                      <span className="learn-text">
                        <span className={it.kind === "word" ? "learn-word" : "learn-phrase"} lang={lang.tts} dir={lang.dir}>
                          {it.word}
                        </span>
                        {it.roman && <span className="ex-roman">{it.roman}</span>}
                        {it.baca && <Baca text={it.baca} className="ex-baca" />}
                      </span>
                      <span className="learn-meaning">
                        {it.meaning}
                        {it.note && <NoteText note={it.note} className="learn-note" />}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </main>

        <footer className="lesson-foot">
          {!narrow && <MaoLive2D mood="happy" className="lesson-mao" />}
          <div className="lesson-foot-inner">
            <span className="learn-count">{count}</span>
            <button type="button" className="btn btn-primary btn-lg lesson-go" onClick={begin} autoFocus>
              Mulai latihan
            </button>
          </div>
        </footer>
      </div>
    );
  }

  const ex = slot.ex;
  const common = { tts: lang.tts, dir: lang.dir, locked: !!result, setChecker, autoDone, hint };
  const steps = hintSteps(ex);
  const canHint = !result && steps > 0 && hint < steps && hintsLeft > 0;
  const takeHint = () => {
    if (!canHint) return;
    sfx.tap();
    setHint((h) => h + 1);
    setHintsLeft((n) => n - 1);
  };
  const selfChecking = ex.type === "match" || ex.type === "speak" || ex.type === "dialog" || ex.type === "roleplay" || ex.type === "free";

  return (
    <div className="lesson" data-result={result ? (result.ok ? "right" : "wrong") : undefined}>
      <header className="lesson-top">
        <button type="button" className="icon-btn" onClick={leave} aria-label="Keluar dari pelajaran">
          <X size={24} />
        </button>
        <div className="lesson-bar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Progres pelajaran" ref={bar} data-hot={combo >= 5 || undefined}>
          <i style={{ width: `${Math.max(4, pct)}%` }} />
          {combo >= 3 && (
            <span className="lesson-combo" key={combo}>
              <Flame size={14} aria-hidden /> {combo} beruntun
            </span>
          )}
        </div>
        <button
          type="button"
          className="icon-btn"
          onClick={() => {
            setSfx(!sound);
            setSound(!sound);
          }}
          aria-label={sound ? "Matikan efek suara" : "Nyalakan efek suara"}
        >
          {sound ? <Volume2 size={20} /> : <VolumeX size={20} />}
        </button>
        <span className="lesson-hearts" data-low={!relaxed && !gentle && hearts.n <= 1 || undefined} title={relaxed ? "Mode santai: hati tak terbatas" : `${hearts.n} dari ${MAX_HEARTS} hati`}>
          <Heart size={22} fill="currentColor" aria-hidden />
          {lost > 0 && <HeartCrack key={`pecah-${lost}`} className="heart-broken" size={26} aria-hidden />}
          {relaxed || practice ? <InfinityIcon size={18} aria-label="Tak terbatas" /> : <span key={hearts.n}>{hearts.n}</span>}
        </span>
      </header>

      <main className="lesson-body">
        {narrow && <MaoLive2D mood={mood} className="lesson-buddy" paused={phase === "quit"} />}
        <div className="lesson-stage" key={slot.key} ref={stage}>
          <div className="lesson-stage-top">
            {slot.retry ? <span className="ex-badge ex-badge-retry">Kesalahan sebelumnya</span> : <span />}
            {steps > 0 && !result && (
              <button
                type="button"
                className="lesson-hint-btn"
                onClick={takeHint}
                disabled={!canHint}
                title={hintsLeft <= 0 ? "Petunjuk untuk pelajaran ini sudah habis" : hint >= steps ? "Petunjuk untuk soal ini sudah maksimal" : "Buka petunjuk"}
              >
                <Lightbulb size={18} aria-hidden />
                Petunjuk
                <span className="lesson-hint-left" aria-label={`sisa ${hintsLeft} dari ${HINTS_PER_LESSON}`}>
                  {hintsLeft}
                </span>
              </button>
            )}
          </div>
          {ex.type === "intro" || ex.type === "meaning" || ex.type === "word" || ex.type === "listen" ? (
            <Choice ex={ex} {...common} />
          ) : ex.type === "match" ? (
            <Match ex={ex} {...common} />
          ) : ex.type === "type" ? (
            <TypeIn ex={ex} {...common} check={(v) => checkTyped(v, ex.item)} />
          ) : ex.type === "build" ? (
            <Build ex={ex} {...common} check={checkBuild} />
          ) : ex.type === "gap" ? (
            <Gap ex={ex} {...common} />
          ) : ex.type === "write" ? (
            <WriteExercise ex={ex} {...common} />
          ) : ex.type === "dialog" ? (
            <DialogView ex={ex} {...common} />
          ) : ex.type === "reply" ? (
            <DialogReply ex={ex} {...common} />
          ) : ex.type === "roleplay" ? (
            <DialogRoleplay ex={ex} {...common} />
          ) : ex.type === "free" ? (
            <FreeSpeak ex={ex} {...common} />
          ) : (
            <Speak ex={ex} {...common} />
          )}
        </div>
      </main>

      {result?.ok && combo > 0 && combo % 5 === 0 && <ComboBanner n={combo} />}

      <footer className="lesson-foot" data-result={result ? (result.ok ? "right" : "wrong") : undefined}>
        {/* Ikana berdiri di atas bilah bawah dan bereaksi pada setiap jawaban. */}
        {!narrow && <MaoLive2D mood={mood} className="lesson-mao" paused={phase === "quit"} />}
        <div className="lesson-foot-inner">
          {result ? (
            <div className="lesson-feedback" role="status" aria-live="assertive">
              <ResultMark ok={result.ok} />
              <div>
                <strong className="lesson-feedback-title">
                  {result.ok ? (result.typo ? "Benar, perhatikan ejaannya" : RIGHT[(solved + combo) % RIGHT.length]) : WRONG[idx % WRONG.length]}
                  {result.ok && praise && combo >= 2 && (
                    <span lang={praise.tts} className="lesson-praise">
                      {" "}
                      {praise.text}
                    </span>
                  )}
                </strong>
                {(!result.ok || result.typo || result.solutionLabel) && (
                  <p className="lesson-solution">
                    <span className="tiny">{result.solutionLabel ?? "Jawaban benar"}:</span> <span>{result.solution}</span>
                    {result.solutionRoman && <span className="ex-roman"> {result.solutionRoman}</span>}
                    {result.say && (
                      <button type="button" className="speak" onClick={() => speak(result.say!.split(" / ")[0], lang.tts)} aria-label="Dengarkan jawaban">
                        <Volume2 size={16} />
                      </button>
                    )}
                  </p>
                )}
                {result.note && <p className="lesson-why">{result.note}</p>}
              </div>
              <button type="button" className="btn btn-lg lesson-go" onClick={next} autoFocus>
                Lanjut
              </button>
            </div>
          ) : (
            <>
              {!selfChecking && (
                <button
                  type="button"
                  className="btn btn-quiet btn-lg"
                  onClick={() => {
                    if (!slot) return;
                    applyAnswer(skipAnswer(ex));
                  }}
                >
                  Lewati
                </button>
              )}
              {!selfChecking && (
                <button type="button" className="btn btn-primary btn-lg lesson-go" disabled={!ready} onClick={check}>
                  Periksa
                </button>
              )}
            </>
          )}
        </div>
      </footer>

      {phase === "quit" && (
        <div className="lesson-modal" role="dialog" aria-modal="true" aria-labelledby="quit-title">
          <div className="lesson-modal-card">
            <MaoLive2D mood="nervous" className="lesson-modal-mao" />
            <h2 id="quit-title">Tunggu, jangan pergi dulu!</h2>
            <p className="muted">Kalau keluar sekarang, progres pelajaran ini akan hilang.</p>
            <button type="button" className="btn btn-primary btn-lg" onClick={() => setPhase("play")} autoFocus>
              Lanjut belajar
            </button>
            <Link className="btn btn-quiet" href={pathBack}>
              Keluar
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
