"use client";

import Link from "@/components/Link";
import { useDeferredValue, useEffect, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, ChevronRight, ExternalLink, Globe, Search, Star } from "lucide-react";
import { tuu } from "@/lib/companion";
// Hanya modul ringan: kosakata 12 bahasa diunduh terpisah (loadLexicon) saat dibutuhkan.
import { concepts, phraseConcepts, unitById } from "@/data/curriculum";
import { conceptPictures } from "@/data/conceptPictures";
import { onlineLanguages } from "@/data/onlineLanguages";
import { fold } from "@/lib/fold";
import { loadLexicon, type LangInfo, type Lexicon } from "@/lib/lexicon";
import { useProgress } from "@/lib/progress";
import { PicImage } from "./lesson/PicImage";
import { useFlip } from "./dictionary/useFlip";
import { WordCard, type Entry } from "./dictionary/WordCard";
import { WordOfDay } from "./dictionary/WordOfDay";
import { SpeakButton } from "./Speak";
import { Flag } from "@/components/Flag";

interface Hit {
  type: "word" | "phrase";
  id: string;
  label: string;
  unit: string;
  pos?: string;
  matchedIn?: string; // slug bahasa tempat kata cocok
  score: number;
}

type LangData = LangInfo & Lexicon;

const EXAMPLES = ["makan", "arigatō", "谢谢", "merci"];
const unitWords = (unit: string): Entry[] => concepts.filter((c) => c.unit === unit).map((c) => ({ type: "word", id: c.id }));
const wordById = new Map(concepts.map((c) => [c.id, c]));

/** Kata kamus dilipat sekali saja: pencarian diulang di setiap ketikan. */
const folded = new Map<string, string>();
function foldOnce(s: string) {
  let f = folded.get(s);
  if (f === undefined) folded.set(s, (f = fold(s)));
  return f;
}

/** Klik biasa membuka kartu di tempat; klik dengan Ctrl atau tombol tengah tetap membuka halamannya. */
const plain = (e: MouseEvent) => !(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button);

function searchAll(query: string, only: string, languages: LangData[]): Hit[] {
  const q = fold(query);
  if (!q) return [];
  const langs = only === "semua" ? languages : languages.filter((l) => l.slug === only);
  const hits: Hit[] = [];

  const rank = (hay: string) => {
    const h = foldOnce(hay);
    if (h === q) return 3;
    if (h.startsWith(q)) return 2;
    if (q.length >= 2 && h.includes(q)) return 1;
    return 0;
  };

  for (const c of concepts) {
    let best = rank(c.word);
    let where: string | undefined;
    for (const l of langs) {
      const t = l.vocab[c.id];
      if (!t) continue;
      const r = Math.max(rank(t.word), t.roman ? rank(t.roman) : 0);
      if (r > best) {
        best = r;
        where = l.slug;
      }
    }
    if (best) hits.push({ type: "word", id: c.id, label: c.word, unit: c.unit, pos: c.pos, matchedIn: where, score: best + 1 });
  }

  for (const p of phraseConcepts) {
    let best = rank(p.text) ? 1 : 0;
    let where: string | undefined;
    for (const l of langs) {
      const t = l.phrases[p.id];
      if (!t) continue;
      const r = foldOnce(t.word).includes(q) || (t.roman && foldOnce(t.roman).includes(q)) ? 1 : 0;
      if (r > best) {
        best = r;
        where = l.slug;
      }
    }
    if (best) hits.push({ type: "phrase", id: p.id, label: p.text, unit: p.unit, matchedIn: where, score: best });
  }

  // Skor sama: yang cocok di kata Indonesianya lebih dulu.
  return hits.sort((a, b) => b.score - a.score || Number(!!a.matchedIn) - Number(!!b.matchedIn)).slice(0, 40);
}

export function Dictionary({ langs }: { langs: LangInfo[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [only, setOnly] = useState(params.get("bahasa") ?? "semua");
  // Menu atau pemilih bahasa bisa mengganti ?bahasa= tanpa memuat ulang halaman.
  const paramLang = params.get("bahasa");
  useEffect(() => {
    if (paramLang && langs.some((l) => l.slug === paramLang)) setOnly(paramLang);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paramLang]);

  // Kosakata per bahasa, diunduh saat pengunjung mulai mencari (fokus, mengetik, atau memilih bahasa).
  const [lex, setLex] = useState<Record<string, Lexicon>>({});
  const [wanted, setWanted] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [all, setAll] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const want = () => setWanted(true);
  useEffect(() => {
    if (!wanted && !all && !q && only === "semua") return;
    const slugs = only === "semua" || all ? langs.map((l) => l.slug) : [only];
    let alive = true;
    for (const s of slugs) {
      if (lex[s]) continue;
      loadLexicon(s)
        .then((d) => alive && setLex((m) => (m[s] ? m : { ...m, [s]: d })))
        .catch(() => alive && setLoadError(true));
    }
    return () => {
      alive = false;
    };
  }, [wanted, all, q, only, langs, lex]);
  const languages: LangData[] = useMemo(() => langs.filter((l) => lex[l.slug]).map((l) => ({ ...l, ...lex[l.slug] })), [langs, lex]);
  const loading = (only === "semua" ? languages.length < langs.length : !lex[only]) && !loadError;

  // Kata hari ini tampil tanpa menunggu pencarian.
  useEffect(() => setWanted(true), []);

  // Sinkronkan kueri ke URL agar hasil pencarian bisa dibagikan.
  useEffect(() => {
    const t = window.setTimeout(() => {
      const next = new URLSearchParams();
      if (q) next.set("q", q);
      if (only !== "semua") next.set("bahasa", only);
      const s = next.toString();
      router.replace(s ? `/kamus/?${s}` : "/kamus/", { scroll: false });
    }, 300);
    return () => window.clearTimeout(t);
  }, [q, only, router]);

  // Ketikan selalu didahulukan; daftar hasil menyusul.
  const dq = useDeferredValue(q);
  const hits = useMemo(() => searchAll(dq, only, languages), [dq, only, languages]);
  const list = useRef<HTMLUListElement>(null);
  useFlip(list, hits);

  const [card, setCard] = useState<{ entry: Entry; list: Entry[] } | null>(null);
  const openCard = (entry: Entry, from: Entry[]) => {
    // Kartunya menampilkan semua bahasa, walau pencariannya disaring.
    setAll(true);
    setCard({ entry, list: from });
  };
  const openWord = (id: string) => openCard({ type: "word", id }, unitWords(wordById.get(id)!.unit));
  const openHit = (h: Hit) => openCard({ type: h.type, id: h.id }, hits.map(({ type, id }) => ({ type, id })));

  /** Panah atas dan bawah berpindah antara kotak cari dan hasilnya. */
  const onArrow = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const links = [...(list.current?.querySelectorAll<HTMLElement>(".result > a") ?? [])];
    if (!links.length) return;
    const to = links.indexOf(document.activeElement as HTMLElement) + (e.key === "ArrowDown" ? 1 : -1);
    if (to >= links.length || to < -1) return;
    e.preventDefault();
    if (to === -1) input.current?.focus();
    else links[to].focus();
  };
  const preview = only === "semua" ? languages.slice(0, 4) : languages.filter((l) => l.slug === only);

  return (
    <div className="two-col dict">
      <div>
        <form
          role="search"
          onKeyDown={onArrow}
          onSubmit={(e) => {
            e.preventDefault();
            if (hits[0]) openHit(hits[0]);
          }}
        >
          <label htmlFor="kamus-q" className="sr-only">
            Cari kata
          </label>
          <div className="search">
            <Search size={20} strokeWidth={1.75} aria-hidden />
            <input
              id="kamus-q"
              ref={input}
              type="search"
              autoComplete="off"
              placeholder="Cari dalam bahasa apa pun: makan, arigatō, 谢谢, merci"
              value={q}
              onFocus={want}
              onPointerEnter={want}
              onChange={(e) => {
                setQ(e.target.value);
                tuu({ type: "typing" });
              }}
              autoFocus
            />
          </div>
          <div className="dict-langs" role="group" aria-label="Bahasa yang ditampilkan">
            <button type="button" className="chip" aria-pressed={only === "semua"} onClick={() => setOnly("semua")}>
              Semua bahasa
            </button>
            {langs.map((l) => (
              <button key={l.slug} type="button" className="chip" aria-pressed={only === l.slug} onClick={() => setOnly(l.slug)}>
                <Flag slug={l.slug} size={18} /> {l.name}
              </button>
            ))}
          </div>
        </form>

        <div className="mt-6">
          {!q && (
            <div className="stack">
              <p className="dict-try small">
                <span className="muted">Coba:</span>
                {EXAMPLES.map((w) => (
                  <button key={w} type="button" onClick={() => setQ(w)}>
                    {w}
                  </button>
                ))}
              </p>
              <WordOfDay langs={langs} lex={lex} onOpen={openWord} />
              <Saved langs={langs} onOpen={openCard} />
              <Browse onOpen={openWord} />
            </div>
          )}
          {q && loading && (
            <p className="small muted" style={{ marginBottom: 12 }} aria-live="polite">
              Memuat kosakata {only === "semua" ? `${langs.length} bahasa` : `bahasa ${langs.find((l) => l.slug === only)?.name ?? ""}`}…
            </p>
          )}
          {q && loadError && (
            <p className="small muted" style={{ marginBottom: 12 }} aria-live="polite">
              Sebagian kosakata belum bisa dimuat, jadi hasil di bawah mungkin belum lengkap. Cek koneksimu lalu coba lagi.
            </p>
          )}
          {q && hits.length > 0 && (
            <>
              <p className="small muted" style={{ marginBottom: 12 }} aria-live="polite">
                {hits.length} hasil di kamus Tutur. Ketuk untuk melihat dan mendengar semua bahasa.
              </p>
              <ul ref={list} className="results dict-results" onKeyDown={onArrow}>
                {hits.map((h) => {
                  const href = h.type === "word" ? `/kamus/${h.id}/` : `/bahasa/${h.matchedIn ?? preview[0]?.slug ?? langs[0].slug}/${h.unit}/`;
                  return (
                    <li key={`${h.type}-${h.id}`} data-key={`${h.type}-${h.id}`} className="result">
                      <Link
                        href={href}
                        aria-haspopup="dialog"
                        onClick={(e) => {
                          if (!plain(e)) return;
                          e.preventDefault();
                          openHit(h);
                        }}
                      >
                        <span className="dict-pic" aria-hidden>
                          {conceptPictures[h.id] && h.type === "word" ? <PicImage pic={conceptPictures[h.id]} lazy /> : h.label[0].toUpperCase()}
                        </span>
                        <span>
                          <span className="result-head">
                            <strong>
                              <Hot text={h.label} q={dq} />
                            </strong>
                            <span className="pos small">{h.type === "word" ? h.pos : "frasa"}</span>
                            <span className="tiny muted">{unitById[h.unit].title}</span>
                          </span>
                          <span className="result-preview mt-2">
                            {(h.matchedIn ? [languages.find((l) => l.slug === h.matchedIn)!, ...preview.filter((l) => l.slug !== h.matchedIn)].slice(0, Math.max(preview.length, 1)) : preview).map((l) => {
                              const t = h.type === "word" ? l.vocab[h.id] : l.phrases[h.id];
                              if (!t) return null;
                              return (
                                <span key={l.slug}>
                                  <span className="tiny flag-label">
                                    <Flag slug={l.slug} size={14} /> {l.name}
                                  </span>{" "}
                                  <span lang={l.tts} dir={l.dir} style={{ color: "var(--ink)", fontWeight: 600 }}>
                                    {l.slug === h.matchedIn ? <mark>{t.word}</mark> : t.word}
                                  </span>
                                </span>
                              );
                            })}
                          </span>
                        </span>
                        <ChevronRight size={20} strokeWidth={1.75} aria-hidden className="muted" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
          {q && q === dq && !loading && hits.length === 0 && (
            <div className="empty">
              <h3>&ldquo;{q}&rdquo; belum ada di kamus Tutur</h3>
              <p className="muted small">
                Kamus Tutur berisi {concepts.length} kata inti dan {phraseConcepts.length} frasa untuk {langs.length} bahasa. Untuk kata
                lain, pakai terjemahan online.
              </p>
              <a className="btn btn-sm" href="#terjemahan">
                Ke terjemahan online
              </a>
            </div>
          )}
        </div>
      </div>

      <aside className="aside-sticky" id="terjemahan">
        <OnlineLookup initial={q} />
      </aside>

      <WordCard entry={card?.entry ?? null} list={card?.list ?? []} langs={langs} lex={lex} failed={loadError} onMove={(entry) => setCard((c) => c && { ...c, entry })} onClose={() => setCard(null)} />
    </div>
  );
}

/** Bagian kata yang cocok dengan ketikan ditandai. */
function Hot({ text, q }: { text: string; q: string }) {
  const f = foldOnce(text);
  const k = fold(q);
  const at = k ? f.indexOf(k) : -1;
  // Bila lipatannya mengubah panjang kata, letak hurufnya tidak lagi sama.
  if (at < 0 || f.length !== text.length) return text;
  return (
    <>
      {text.slice(0, at)}
      <mark>{text.slice(at, at + k.length)}</mark>
      {text.slice(at + k.length)}
    </>
  );
}

/** Kata yang ditandai pengguna lewat kartu kata, per bahasa yang dipelajari. */
function Saved({ langs, onOpen }: { langs: LangInfo[]; onOpen: (e: Entry, list: Entry[]) => void }) {
  const { saved } = useProgress();
  const rows = langs.map((l) => ({ l, ids: (saved[l.slug] ?? []).filter((id) => wordById.has(id)) })).filter((r) => r.ids.length);
  if (!rows.length) return null;
  return (
    <section>
      <h2 style={{ fontSize: 22 }}>
        <Star size={20} fill="currentColor" className="dict-star" aria-hidden /> Kata yang kamu tandai
      </h2>
      {rows.map(({ l, ids }) => {
        const list = ids.map((id): Entry => ({ type: "word", id }));
        return (
          <p key={l.slug} className="row mt-3" style={{ gap: "6px 8px" }}>
            <Flag slug={l.slug} size={22} />
            <span className="sr-only">Bahasa {l.name}:</span>
            {list.map((e) => (
              <button key={e.id} type="button" className="chip" aria-haspopup="dialog" onClick={() => onOpen(e, list)}>
                {wordById.get(e.id)!.word}
              </button>
            ))}
          </p>
        );
      })}
    </section>
  );
}

/** Daftar kata per topik. Tiap topik terlipat: kepalanya menampilkan jumlah kata dan beberapa contoh. */
function Browse({ onOpen }: { onOpen: (id: string) => void }) {
  return (
    <div className="stack">
      <h2 style={{ fontSize: 22 }}>Jelajahi menurut topik</h2>
      <div className="dict-topics">
        {Object.values(unitById).map((u) => (
          <Topic key={u.id} id={u.id} title={u.title} onOpen={onOpen} />
        ))}
      </div>
    </div>
  );
}

function Topic({ id, title, onOpen }: { id: string; title: string; onOpen: (id: string) => void }) {
  // Gambar tiap kata baru diunduh saat topiknya dibuka.
  const [seen, setSeen] = useState(false);
  const words = useMemo(() => concepts.filter((c) => c.unit === id), [id]);
  const cover = words.find((c) => conceptPictures[c.id]);
  if (!words.length) return null;
  return (
    <details className="dict-topic" onToggle={(e) => e.currentTarget.open && setSeen(true)}>
      <summary>
        <span className="dict-pic" aria-hidden>
          {cover ? <PicImage pic={conceptPictures[cover.id]} lazy /> : title[0]}
        </span>
        <span className="dict-topic-name">
          <strong>{title}</strong>
          <span className="tiny muted">
            {words.length} kata · {words
              .slice(0, 4)
              .map((c) => c.word)
              .join(", ")}
            …
          </span>
        </span>
        <ChevronDown size={18} className="dict-topic-chev" aria-hidden />
      </summary>
      <p className="row" style={{ gap: "6px 8px" }}>
        {words.map((c) => (
          <Link
            key={c.id}
            href={`/kamus/${c.id}/`}
            className="chip"
            aria-haspopup="dialog"
            onClick={(e) => {
              if (!plain(e)) return;
              e.preventDefault();
              onOpen(c.id);
            }}
          >
            {seen && conceptPictures[c.id] && <PicImage pic={conceptPictures[c.id]} lazy />}
            {c.word}
          </Link>
        ))}
      </p>
    </details>
  );
}

interface OnlineResult {
  text: string;
  from: string;
  to: string;
}

function OnlineLookup({ initial }: { initial: string }) {
  const [text, setText] = useState(initial);
  const [to, setTo] = useState("ja");
  const [reverse, setReverse] = useState(false);
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
  const [result, setResult] = useState<OnlineResult | null>(null);

  useEffect(() => setText(initial), [initial]);

  const from = reverse ? to : "id";
  const target = reverse ? "id" : to;
  const toName = (code: string) => (code === "id" ? "Indonesia" : (onlineLanguages.find((l) => l.code === code)?.name ?? code));

  const run = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    setState("loading");
    setResult(null);
    try {
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text.trim())}&langpair=${from}|${target}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as { responseData?: { translatedText?: string } };
      const out = data.responseData?.translatedText;
      if (!out) throw new Error("kosong");
      setResult({ text: out, from, to: target });
      setState("idle");
    } catch {
      setState("error");
    }
  };

  const gt = `https://translate.google.com/?sl=${from}&tl=${target}&text=${encodeURIComponent(text)}&op=translate`;
  const wikt = `https://id.wiktionary.org/wiki/${encodeURIComponent(text.trim())}`;

  return (
    <div className="panel">
      <h3 className="row" style={{ gap: 8 }}>
        <Globe size={18} strokeWidth={1.75} aria-hidden />
        Terjemahan online
      </h3>
      <p className="small muted">Untuk kata di luar kamus Tutur, dalam {onlineLanguages.length} bahasa.</p>
      <form onSubmit={run} className="mt-4" style={{ display: "grid", gap: 12 }}>
        <label className="sr-only" htmlFor="ol-text">
          Teks
        </label>
        <input
          id="ol-text"
          className="select"
          style={{ background: "var(--sheet)", paddingRight: 12 }}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Ketik kata atau kalimat"
        />
        <div className="row" style={{ gap: 8 }}>
          <span className="small">{reverse ? "" : "Indonesia ke"}</span>
          <label className="sr-only" htmlFor="ol-lang">
            Bahasa
          </label>
          <select id="ol-lang" className="select" value={to} onChange={(e) => setTo(e.target.value)} style={{ flex: 1 }}>
            {onlineLanguages.map((l) => (
              <option key={l.code} value={l.code}>
                {l.name}
              </option>
            ))}
          </select>
          <span className="small">{reverse ? "ke Indonesia" : ""}</span>
        </div>
        <button type="button" className="btn btn-quiet btn-sm" style={{ justifySelf: "start" }} onClick={() => setReverse((r) => !r)}>
          Tukar arah terjemahan
        </button>
        <button type="submit" className="btn btn-primary" disabled={state === "loading" || !text.trim()}>
          {state === "loading" ? "Menerjemahkan…" : "Terjemahkan"}
        </button>
      </form>

      {result && (
        <div className="mt-5" aria-live="polite">
          <p className="tiny muted">Bahasa {toName(result.to)}</p>
          <div className="row mt-2" style={{ flexWrap: "nowrap", alignItems: "flex-start" }}>
            <span className="term-word" lang={result.to} style={{ flex: 1 }}>
              {result.text}
            </span>
            <SpeakButton text={result.text} lang={result.to} />
          </div>
          <p className="tiny muted mt-3">
            Ini hasil mesin dari MyMemory, belum dicek manusia. Cek lagi sebelum kamu pakai untuk hal penting.
          </p>
        </div>
      )}
      {state === "error" && (
        <p className="notice mt-4" role="alert">
          Terjemahan online sedang tidak bisa dihubungi. Cek koneksi internetmu, atau buka Google Terjemahan di bawah.
        </p>
      )}

      <div className="mt-5 dict-out" style={{ display: "grid" }}>
        <a className="small row" style={{ gap: 6 }} href={gt} target="_blank" rel="noreferrer">
          Buka di Google Terjemahan <ExternalLink size={13} aria-hidden />
        </a>
        <a className="small row" style={{ gap: 6 }} href={wikt} target="_blank" rel="noreferrer">
          Cari di Wikikamus <ExternalLink size={13} aria-hidden />
        </a>
      </div>
    </div>
  );
}
