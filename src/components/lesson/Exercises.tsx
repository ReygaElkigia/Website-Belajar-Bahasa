"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Lightbulb, Mic, Snail, Volume2 } from "lucide-react";
import { speak } from "@/lib/speech";
import { sfx } from "@/lib/sfx";
import { mainForm, speechScore, voiceOf, type Exercise, type Item } from "@/lib/lessons";
import { GAP } from "@/data/grammarDrills/parse";
import { Baca } from "@/components/Term";
import { MaoPortrait } from "@/components/mao/MaoPortrait";
import { PicImage } from "./PicImage";
import { OptionMark } from "./LessonParts";
import { burst, flyFrom, useTileFlight } from "./lessonFx";

export interface Answer {
  ok: boolean;
  typo?: boolean;
  /** Jawaban benar yang ditampilkan di lembar umpan balik */
  solution: string;
  solutionRoman?: string;
  /** Teks bahasa target untuk tombol dengar di umpan balik */
  say?: string;
  /** Penjelasan aturan, ditampilkan baik saat benar maupun salah */
  note?: string;
  /** Nilai 0..100 untuk soal yang dinilai bertingkat (menulis huruf); dipakai sebagai akurasi pelajaran. */
  score?: number;
  /** Label jawaban di umpan balik; bila diisi, jawaban selalu ditampilkan (mis. "Contoh jawaban"). */
  solutionLabel?: string;
}

export interface ExProps<E extends Exercise> {
  ex: E;
  tts: string;
  dir: "ltr" | "rtl";
  locked: boolean;
  /** Kirim fungsi pemeriksa ke induk; null berarti belum bisa diperiksa. */
  setChecker: (fn: (() => Answer) | null) => void;
  /** Latihan yang menilai dirinya sendiri (pasangkan, ucapkan). */
  autoDone: (a: Answer | "skip") => void;
  /** Jumlah petunjuk yang sudah dibuka untuk soal ini (0 = belum ada). */
  hint?: number;
}

/** Berapa petunjuk yang bisa dibuka untuk satu soal. */
export function hintSteps(ex: Exercise): number {
  if (ex.type === "speak" || ex.type === "write" || ex.type === "dialog" || ex.type === "roleplay" || ex.type === "free") return 0;
  if (ex.type === "reply") return 1;
  if (ex.type === "match") return 1;
  if (ex.type === "build") return Math.min(2, Math.max(0, ex.answer.length - 1));
  if (ex.type === "type") return 2;
  return Math.min(2, ex.options.length - 2);
}

/** "makan malam" → langkah 1: "m____ m_____", langkah 2: separuh huruf terbuka. */
export function letterHint(answer: string, step: number) {
  const main = answer.split(/\s*[\/;(]\s*/)[0].trim();
  return main
    .split(" ")
    .map((w) => {
      const chars = [...w];
      const open = step >= 2 ? Math.ceil(chars.length / 2) : 1;
      return chars.map((c, i) => (i < open || !/\p{L}/u.test(c) ? c : "_")).join("");
    })
    .join("  ");
}

function HintNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="ex-hint-note" role="status">
      <Lightbulb size={16} aria-hidden /> {children}
    </p>
  );
}

const say = (text: string, tts: string, slow = false) => speak(mainForm(text), tts, { slow });

export function TargetText({ item, tts, dir, big = true, hint, mute = false }: { item: Item; tts: string; dir: "ltr" | "rtl"; big?: boolean; hint?: string; mute?: boolean }) {
  return (
    <div className="ex-target">
      {!mute && (
        <button type="button" className="ex-speak" onClick={() => say(voiceOf(item), tts)} aria-label="Dengarkan">
          <Volume2 size={24} strokeWidth={2} />
        </button>
      )}
      <div className="ex-target-text">
        <span className={big ? "ex-word" : "ex-phrase"} lang={tts} dir={dir}>
          {item.word}
        </span>
        {item.roman && <span className="ex-roman">{item.roman}</span>}
        {item.baca && <Baca text={item.baca} className="ex-baca" />}
        {hint && <span className="ex-hint">{hint}</span>}
      </div>
    </div>
  );
}

/* ---------- Pilihan ganda (kata baru, arti, kata, dengar) ---------- */

export function Choice({ ex, tts, dir, locked, setChecker, hint = 0 }: ExProps<Extract<Exercise, { type: "intro" | "meaning" | "word" | "listen" }>>) {
  const [picked, setPicked] = useState<string | null>(null);
  const item = ex.item;
  // Kartu bergambar di awal latihan (seperti Duolingo): "Mana yang artinya …?"
  // dengan pilihan gambar + kata dalam bahasa tujuan, dibacakan saat diketuk.
  const pics = "pics" in ex && !!ex.pics;
  // Soal huruf (bukan pengenalan): tanpa suara sebelum dijawab, karena bunyinya adalah jawabannya.
  // Soal dengar huruf memutar bunyi lalu meminta memilih hurufnya, bukan romajinya.
  const glyphQuiz = item.glyph === "huruf" && ex.type !== "intro";
  const showWord = ex.type === "word" || pics || (glyphQuiz && ex.type === "listen");
  const optionVoice = showWord && !glyphQuiz;
  // Urutan pilihan salah yang dicoret oleh petunjuk, ditentukan sekali per soal.
  const wrongOrder = useMemo(() => ex.options.filter((o) => o.id !== item.id).sort(() => Math.random() - 0.5), [ex, item.id]);
  const struck = new Set(wrongOrder.slice(0, hint).map((o) => o.id));

  useEffect(() => {
    if (ex.type === "listen" || (!showWord && !glyphQuiz)) say(voiceOf(item), tts);
  }, [ex, item, tts, showWord, glyphQuiz]);

  useEffect(() => {
    setChecker(
      picked
        ? () => ({
            ok: picked === item.id,
            solution: showWord ? item.word : item.meaning,
            solutionRoman: showWord ? item.roman : undefined,
            say: voiceOf(item),
          })
        : null,
    );
  }, [picked, item, showWord, setChecker]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (locked || (e.target as HTMLElement)?.tagName === "INPUT") return;
      const n = Number(e.key);
      if (n >= 1 && n <= ex.options.length && !struck.has(ex.options[n - 1].id)) {
        setPicked(ex.options[n - 1].id);
        sfx.tap();
        if (optionVoice) say(voiceOf(ex.options[n - 1]), tts);
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ex.options, locked, optionVoice, tts, hint]);

  return (
    <div className="ex">
      {ex.type === "intro" && <span className="ex-badge">{item.glyph === "huruf" ? "Huruf baru" : item.glyph === "kanji" ? "Kanji baru" : "Kata baru"}</span>}
      <h2 className="ex-title">
        {item.glyph === "huruf"
          ? ex.type === "word"
            ? `Huruf mana yang dibaca “${item.meaning}”?`
            : ex.type === "listen"
              ? "Dengarkan, lalu pilih hurufnya"
              : "Bagaimana bunyinya?"
          : pics
            ? `Mana yang artinya “${item.meaning}”?`
            : ex.type === "word"
              ? `${item.glyph === "kanji" ? "Kanji mana" : "Mana"} yang berarti “${item.meaning}”?`
              : ex.type === "listen"
                ? "Dengarkan, lalu pilih artinya"
                : "Apa artinya?"}
      </h2>
      {ex.type === "listen" ? (
        <div className="ex-listen">
          <button type="button" className="ex-listen-btn" onClick={() => say(voiceOf(item), tts)} aria-label="Putar lagi">
            <Volume2 size={40} strokeWidth={2} />
          </button>
          <button type="button" className="ex-listen-btn ex-listen-slow" onClick={() => say(voiceOf(item), tts, true)} aria-label="Putar pelan">
            <Snail size={26} strokeWidth={2} />
          </button>
        </div>
      ) : !showWord ? (
        <TargetText item={item} tts={tts} dir={dir} big={item.kind === "word"} mute={glyphQuiz} />
      ) : null}
      {hint > 0 && <HintNote>{hint === 1 ? "Satu pilihan yang salah sudah dicoret." : "Dua pilihan yang salah sudah dicoret."}</HintNote>}
      <ul className={`ex-options${showWord ? " ex-options-target" : ""}${pics ? " ex-options-pics" : ""}`}>
        {ex.options.map((o, i) => (
          <li key={o.id}>
            <button
              type="button"
              className="ex-option"
              aria-pressed={picked === o.id}
              data-state={locked ? (o.id === item.id ? "right" : picked === o.id ? "wrong" : undefined) : undefined}
              data-struck={struck.has(o.id) || undefined}
              disabled={locked || struck.has(o.id)}
              onClick={() => {
                setPicked(o.id);
                sfx.tap();
                if (optionVoice) say(voiceOf(o), tts);
              }}
            >
              <kbd aria-hidden>{i + 1}</kbd>
              {pics ? (
                <>
                  <span className="ex-pic" aria-hidden>
                    {o.pic && <PicImage pic={o.pic} />}
                  </span>
                  <span className="ex-pic-word">
                    {o.roman && <span className="ex-pic-roman">{o.roman}</span>}
                    <span lang={tts} dir={dir}>
                      {o.word}
                    </span>
                  </span>
                </>
              ) : showWord ? (
                <span className="ex-option-text">
                  <span lang={tts} dir={dir}>
                    {o.word}
                  </span>
                  {o.roman && <span className="ex-roman">{o.roman}</span>}
                </span>
              ) : (
                <span className="ex-option-text">{o.meaning}</span>
              )}
              {locked && <OptionMark state={o.id === item.id ? "right" : picked === o.id ? "wrong" : undefined} />}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Tata bahasa: isian dan pilih kalimat benar ---------- */

export function Gap({ ex, tts, dir, locked, setChecker, hint = 0 }: ExProps<Extract<Exercise, { type: "gap" }>>) {
  const [picked, setPicked] = useState<number | null>(null);
  const d = ex.drill;
  const pick = d.kind === "pick";
  const full = pick ? d.answer.text : d.prompt.replace(GAP, d.answer.text);
  const wrongOrder = useMemo(
    () =>
      ex.options
        .map((o, i) => ({ o, i }))
        .filter(({ o }) => o.text !== d.answer.text)
        .sort(() => Math.random() - 0.5)
        .map(({ i }) => i),
    [ex, d.answer],
  );
  const struck = new Set(wrongOrder.slice(0, hint));
  const [before, after] = pick ? ["", ""] : d.prompt.split(GAP);
  const chosen = picked === null ? null : ex.options[picked];
  // Kata yang dipilih meluncur dari tombolnya ke celah kalimat.
  const box = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (picked === null) return;
    const from = box.current?.querySelectorAll(".ex-option-text")[picked];
    const word = box.current?.querySelector<HTMLElement>(".ex-gap-word");
    if (from && word) flyFrom(word, from.getBoundingClientRect(), 320);
  }, [picked]);

  useEffect(() => {
    setChecker(
      chosen
        ? () => ({ ok: chosen.text === d.answer.text, solution: full, solutionRoman: d.roman, say: d.native ? undefined : full, note: d.why })
        : null,
    );
  }, [chosen, d, full, setChecker]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (locked || (e.target as HTMLElement)?.tagName === "INPUT") return;
      const n = Number(e.key);
      if (n >= 1 && n <= ex.options.length && !struck.has(n - 1)) {
        setPicked(n - 1);
        sfx.tap();
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ex.options, locked, hint]);

  return (
    <div className="ex" ref={box}>
      <span className="ex-badge">{ex.badge ?? (d.native ? "Cek pemahaman" : "Tata bahasa")}</span>
      <h2 className="ex-title">{pick ? "Pilih kalimat yang benar" : d.native ? "Lengkapi pernyataannya" : "Lengkapi kalimatnya"}</h2>
      <div className="ex-target ex-gap-target">
        {!pick && (
          <p className={`ex-gap-sentence${d.native ? " ex-gap-native" : ""}`} lang={d.native ? "id" : tts} dir={d.native ? "ltr" : dir}>
            {before}
            <span className="ex-gap-slot" data-filled={chosen ? true : undefined}>
              {chosen ? <span className="ex-gap-word">{chosen.text}</span> : " "}
            </span>
            {after}
          </p>
        )}
        <span className={`ex-gap-meaning${d.native ? " ex-gap-hint" : ""}`}>{d.meaning}</span>
      </div>
      {hint > 0 && <HintNote>{hint === 1 ? "Satu pilihan yang salah sudah dicoret." : "Dua pilihan yang salah sudah dicoret."}</HintNote>}
      <ul className={`ex-options ex-options-target${pick ? " ex-options-wide" : ""}`}>
        {ex.options.map((o, i) => (
          <li key={o.text}>
            <button
              type="button"
              className="ex-option"
              aria-pressed={picked === i}
              data-state={locked ? (o.text === d.answer.text ? "right" : picked === i ? "wrong" : undefined) : undefined}
              data-struck={struck.has(i) || undefined}
              disabled={locked || struck.has(i)}
              onClick={() => {
                setPicked(i);
                sfx.tap();
              }}
            >
              <kbd aria-hidden>{i + 1}</kbd>
              <span className="ex-option-text">
                <span lang={tts} dir={dir}>
                  {o.text}
                </span>
                {o.roman && <span className="ex-roman">{o.roman}</span>}
              </span>
              {locked && <OptionMark state={o.text === d.answer.text ? "right" : picked === i ? "wrong" : undefined} />}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Pasangkan ---------- */

export function Match({ ex, tts, dir, autoDone, hint = 0 }: ExProps<Extract<Exercise, { type: "match" }>>) {
  const left = useMemo(() => [...ex.items].sort(() => Math.random() - 0.5), [ex]);
  const right = useMemo(() => [...ex.items].sort(() => Math.random() - 0.5), [ex]);
  const [sel, setSel] = useState<{ side: "l" | "r"; id: string } | null>(null);
  const [done, setDone] = useState<string[]>([]);
  const [bad, setBad] = useState<string[]>([]);
  const [okFlash, setOkFlash] = useState<string | null>(null);
  const finished = useRef(false);
  const [glow, setGlow] = useState<string | null>(null);
  useEffect(() => {
    if (!hint) return;
    const target = ex.items.find((it) => !done.includes(it.id));
    if (!target) return;
    setGlow(target.id);
    const t = window.setTimeout(() => setGlow(null), 1800);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hint]);

  const pick = (side: "l" | "r", id: string, item: Item, el: HTMLElement) => {
    if (done.includes(id)) return;
    // Huruf tidak dibacakan saat dipasangkan: bunyinya sama dengan pasangannya (あ = a).
    if (side === "l" && item.glyph !== "huruf") say(voiceOf(item), tts);
    if (!sel || sel.side === side) {
      setSel({ side, id });
      sfx.tap();
      return;
    }
    if (sel.id === id) {
      sfx.right();
      burst(el, "#2fb36b", 10);
      setOkFlash(id);
      window.setTimeout(() => setOkFlash(null), 450);
      const next = [...done, id];
      setDone(next);
      setSel(null);
      if (next.length === ex.items.length && !finished.current) {
        finished.current = true;
        window.setTimeout(() => autoDone({ ok: true, solution: "Semua pasangan cocok!" }), 350);
      }
    } else {
      sfx.wrong();
      const pair = [sel.id + sel.side, id + side];
      setBad(pair);
      window.setTimeout(() => setBad([]), 500);
      setSel(null);
    }
  };

  const state = (id: string, side: "l" | "r") =>
    glow === id && !done.includes(id)
      ? "hint"
      : done.includes(id) ? (okFlash === id ? "ok" : "done") : bad.includes(id + side) ? "bad" : sel?.id === id && sel.side === side ? "sel" : undefined;

  return (
    <div className="ex">
      <h2 className="ex-title">Ketuk pasangan yang cocok</h2>
      <div className="ex-match">
        <ul>
          {left.map((it) => (
            <li key={it.id}>
              <button type="button" className="ex-tile ex-match-tile" data-state={state(it.id, "l")} disabled={done.includes(it.id)} onClick={(e) => pick("l", it.id, it, e.currentTarget)}>
                <span className="ex-match-word">
                  <span lang={tts} dir={dir}>
                    {it.word}
                  </span>
                  {/* Romanisasi di bawah huruf non-Latin (hiragana, kanji, hangul, ...). */}
                  {it.roman && <span className="ex-match-roman">{it.roman}</span>}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <ul>
          {right.map((it) => (
            <li key={it.id}>
              <button type="button" className="ex-tile ex-match-tile" data-state={state(it.id, "r")} disabled={done.includes(it.id)} onClick={(e) => pick("r", it.id, it, e.currentTarget)}>
                {it.meaning}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------- Ketik artinya ---------- */

export function TypeIn({ ex, tts, dir, locked, setChecker, check, hint = 0 }: ExProps<Extract<Exercise, { type: "type" }>> & { check: (v: string) => "right" | "typo" | "wrong" }) {
  const [v, setV] = useState("");
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    say(voiceOf(ex.item), tts);
    input.current?.focus();
  }, [ex, tts]);
  useEffect(() => {
    setChecker(
      v.trim()
        ? () => {
            const r = check(v);
            return { ok: r !== "wrong", typo: r === "typo", solution: ex.item.meaning, say: voiceOf(ex.item) };
          }
        : null,
    );
  }, [v, ex.item, check, setChecker]);
  return (
    <div className="ex">
      <h2 className="ex-title">Tulis artinya dalam bahasa Indonesia</h2>
      <TargetText item={ex.item} tts={tts} dir={dir} big={ex.item.kind === "word"} />
      {hint > 0 && (
        <HintNote>
          <span className="ex-hint-letters">{letterHint(ex.item.meaning, hint)}</span>
        </HintNote>
      )}
      <input
        ref={input}
        className="ex-input"
        value={v}
        onChange={(e) => setV(e.target.value)}
        disabled={locked}
        placeholder="Ketik di sini"
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        aria-label="Jawabanmu"
      />
    </div>
  );
}

/* ---------- Susun kalimat dari ubin ---------- */

export function Build({ ex, tts, dir, locked, setChecker, check, hint = 0 }: ExProps<Extract<Exercise, { type: "build" }>> & { check: (p: string[], a: string[]) => boolean }) {
  const tiles = useMemo(() => ex.tiles.map((t, i) => ({ t, k: `${i}` })), [ex]);
  const [chosen, setChosen] = useState<string[]>([]);
  const box = useRef<HTMLDivElement>(null);
  const snap = useTileFlight(box, chosen);
  const toTarget = ex.dir === "to-target";
  // Dengar dan susun: tulisan disembunyikan; arti bisa dibuka bila suara tidak terdengar.
  const listen = toTarget && !!ex.listen;
  const [showMeaning, setShowMeaning] = useState(false);

  useEffect(() => {
    if (!toTarget || listen) say(voiceOf(ex.item), tts);
  }, [ex, toTarget, listen, tts]);

  useEffect(() => {
    setChecker(
      chosen.length
        ? () => ({
            ok: check(
              chosen.map((k) => tiles[Number(k)].t),
              ex.answer,
            ),
            solution: toTarget ? ex.item.word : ex.item.meaning,
            solutionRoman: toTarget ? ex.item.roman : undefined,
            say: voiceOf(ex.item),
          })
        : null,
    );
  }, [chosen, tiles, ex, toTarget, check, setChecker]);

  const tap = (k: string) => {
    if (locked) return;
    sfx.tap();
    snap();
    setChosen((c) => (c.includes(k) ? c.filter((x) => x !== k) : [...c, k]));
    const t = tiles[Number(k)].t;
    if (toTarget && !listen && !chosen.includes(k)) speak(t, tts);
  };

  return (
    <div className="ex" ref={box}>
      {listen && <span className="ex-badge">Dengar dan susun</span>}
      <h2 className="ex-title">{listen ? "Susun kalimat yang kamu dengar" : toTarget ? "Susun dalam bahasa yang dipelajari" : "Tuliskan dalam bahasa Indonesia"}</h2>
      {listen ? (
        <div className="ex-speaker">
          <MaoPortrait mood="happy" size={92} className="ex-speaker-mao" />
          <div className="ex-listen-box">
            <button type="button" className="ex-bubble ex-bubble-listen" onClick={() => say(voiceOf(ex.item), tts)} aria-label="Dengarkan kalimatnya lagi">
              <Volume2 size={26} aria-hidden />
              <span className="ex-bubble-text">Putar lagi</span>
            </button>
            {showMeaning || locked ? (
              <span className="ex-listen-meaning">{ex.item.meaning}</span>
            ) : (
              <button type="button" className="btn btn-sm btn-quiet" onClick={() => setShowMeaning(true)}>
                Lihat artinya
              </button>
            )}
          </div>
        </div>
      ) : toTarget ? (
        <div className="ex-target ex-target-id">
          <span className="ex-phrase">{ex.item.meaning}</span>
        </div>
      ) : (
        // Ikana mengucapkan kalimatnya dalam gelembung bicara.
        <div className="ex-speaker">
          <MaoPortrait mood="happy" size={92} className="ex-speaker-mao" />
          <button type="button" className="ex-bubble" onClick={() => say(voiceOf(ex.item), tts)} aria-label={`Dengarkan: ${ex.item.word}`}>
            <Volume2 size={22} aria-hidden />
            <span className="ex-bubble-text">
              {ex.item.roman && <span className="ex-bubble-roman">{ex.item.roman}</span>}
              <span lang={tts} dir={dir}>
                {ex.item.word}
              </span>
              {ex.item.baca && <Baca text={ex.item.baca} className="ex-baca" />}
            </span>
          </button>
        </div>
      )}
      {hint > 0 && (
        <HintNote>
          {hint === 1 ? "Kata pertama: " : "Dua kata pertama: "}
          <strong lang={toTarget ? tts : "id"} dir={toTarget ? dir : "ltr"}>
            {ex.answer.slice(0, hint).join(" ")}
          </strong>
        </HintNote>
      )}
      <div className="ex-answer-line" data-empty={!chosen.length || undefined} dir={toTarget ? dir : "ltr"}>
        {chosen.map((k, i) => (
          <button key={k} type="button" className="ex-tile" data-tile={k} style={{ "--i": i } as React.CSSProperties} onClick={() => tap(k)} disabled={locked} lang={toTarget ? tts : "id"}>
            {tiles[Number(k)].t}
          </button>
        ))}
      </div>
      <div className="ex-bank" dir={toTarget ? dir : "ltr"}>
        {tiles.map(({ t, k }) => (
          <button key={k} type="button" className="ex-tile" data-tile={k} data-used={chosen.includes(k) || undefined} onClick={() => tap(k)} disabled={locked || chosen.includes(k)} lang={toTarget ? tts : "id"}>
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- Ucapkan ---------- */

interface Rec {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
}

export function speechSupported() {
  if (typeof window === "undefined") return false;
  const w = window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown };
  return !!(w.SpeechRecognition || w.webkitSpeechRecognition);
}

export function Speak({ ex, tts, dir, locked, autoDone }: ExProps<Extract<Exercise, { type: "speak" }>>) {
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const rec = useRef<Rec | null>(null);
  useEffect(() => {
    say(voiceOf(ex.item), tts);
    return () => rec.current?.stop();
  }, [ex, tts]);

  const start = () => {
    const w = window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec };
    const R = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!R) return;
    const r = new R();
    r.lang = tts;
    r.interimResults = false;
    r.maxAlternatives = 3;
    r.onresult = (e) => {
      const alts = Array.from(e.results[0] ?? []).map((a) => a.transcript);
      const best = Math.max(...alts.map((a) => speechScore(a, ex.item.word)), 0);
      setHeard(alts[0] ?? "");
      autoDone({ ok: best >= 0.6, solution: ex.item.word, solutionRoman: ex.item.roman, say: voiceOf(ex.item) });
    };
    r.onerror = (e) => setErr(e.error === "not-allowed" ? "Izin mikrofon ditolak." : "Suara tidak tertangkap. Coba lagi.");
    r.onend = () => setListening(false);
    rec.current = r;
    setErr(null);
    setListening(true);
    r.start();
  };

  return (
    <div className="ex">
      <h2 className="ex-title">{ex.item.kind === "phrase" ? "Ucapkan kalimat ini" : "Ucapkan kata ini"}</h2>
      <TargetText item={ex.item} tts={tts} dir={dir} />
      <button type="button" className="ex-mic" data-on={listening || undefined} onClick={start} disabled={locked || listening}>
        <Mic size={28} strokeWidth={2} aria-hidden />
        {listening ? "Mendengarkan..." : "Ketuk lalu bicara"}
      </button>
      {heard !== null && <p className="small muted">Terdengar: “{heard}”</p>}
      {err && <p className="small muted">{err}</p>}
      <button type="button" className="btn btn-quiet btn-sm" onClick={() => autoDone("skip")} disabled={locked}>
        Tidak bisa bicara sekarang
      </button>
    </div>
  );
}
