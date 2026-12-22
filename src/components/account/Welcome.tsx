"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "@/components/Link";
import { ArrowRight, ChevronLeft, ChevronRight, Eye, EyeOff, LogOut, UserRound, Volume2 } from "lucide-react";
import { MaoLive2D } from "@/components/mao/MaoLive2D";
import { MaoHearts, useHearts } from "@/components/mao/MaoHearts";
import { AngerMark } from "@/components/companion/MaoRage";
import { maoSay } from "@/lib/maoVoice";
import { FeatureSlides, type SiteStats } from "./FeatureSlides";
import { Globe } from "@/components/globe/Globe";
import type { GlobeLang } from "@/components/globe/LanguageGlobe";
import { PLACES } from "@/data/landShapes";
import { setCurrentLang } from "@/lib/currentLang";
import { kmFromJakarta } from "@/lib/globe";
import { useSay } from "@/lib/useSay";
import { strokeDetector } from "@/lib/stroke";
import { getProfile } from "@/lib/profile";
import {
  DEMO,
  MIN_PASSWORD,
  accountLabel,
  isPremium,
  registerEmail,
  signInEmail,
  signInGoogleDemo,
  signInGuest,
  signOut,
  useAccount,
} from "@/lib/account";

type Mood = "idle" | "happy" | "cheer" | "shy" | "think" | "surprised" | "angry" | "furious" | "petted" | "wave";

const INTRO: { text: string; mood: Mood }[] = [
  { text: "Halo! Aku Ikana. Ketuk satu bendera, nanti kamu dengar sapaannya.", mood: "wave" },
  { text: "Bola dunianya bisa diputar, lho. Ada 12 bahasa yang bisa kita pelajari bersama.", mood: "happy" },
  { text: "Elus kepalaku pelan-pelan, deh. Tapi jangan dicolek, ya!", mood: "shy" },
  { text: "Sudah ketemu bahasanya? Kita bisa mulai sekarang juga, tanpa daftar!", mood: "cheer" },
];

const ANGRY = ["Hei! Jangan colek-colek!", "Hmph! Aku bukan tombol, tahu!", "Eh! Tangannya dijaga, ya!"];
const FURIOUS = ["Sudah kubilang jangan sentuh!", "Cukup! Nanti aku ngambek, lho!"];
const PETTED = ["Ehehe... kalau pelan begini, aku suka.", "Hmm~ tanganmu hangat.", "Fuwa... jadi mengantuk."];
const PETLOVE = ["Aku senang sekali! Terus, terus~", "Hehe... kamu pasti jadi murid kesayanganku."];
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

/**
 * Halaman awal: Ikana dan bola dunia yang bisa dimainkan. Pengunjung memilih
 * bahasa dari bendera dan bisa langsung mulai sebagai tamu, atau masuk dulu.
 */
export function Welcome({ stats, langs }: { stats: SiteStats; langs: GlobeLang[] }) {
  const router = useRouter();
  const s = useAccount();
  const [mood, setMood] = useState<Mood>("wave");
  /** Ucapan Ikana; null berarti gelembungnya menampilkan sapaan bahasa terpilih. */
  const [line, setLine] = useState<string | null>(INTRO[0].text);
  const [slug, setSlug] = useState("jepang");
  const [speaking, say] = useSay();
  const picked = useRef(false);
  const [googleOpen, setGoogleOpen] = useState(false);
  const [name, setName] = useState("");
  const [leaving, setLeaving] = useState(false);
  const [hearts, addHearts] = useHearts();
  const [stroke] = useState(strokeDetector);
  const intro = useRef(0);
  const busyUntil = useRef(0);
  const moodTimer = useRef(0);
  const taps = useRef<number[]>([]);
  const pets = useRef<number[]>([]);
  const lastPet = useRef(0);
  const press = useRef<{ x: number; y: number; id: number; moved: boolean } | null>(null);
  const nameInput = useRef<HTMLInputElement>(null);

  /** Ucapkan satu kalimat dengan ekspresi; setelah `ms` kembali tenang. */
  const react = useCallback((text: string, m: Mood, ms = 3600) => {
    window.clearTimeout(moodTimer.current);
    busyUntil.current = Date.now() + ms;
    setLine(text);
    setMood(m);
    moodTimer.current = window.setTimeout(() => {
      setMood("idle");
      if (picked.current) setLine(null);
    }, ms);
  }, []);

  // Perkenalan bergiliran selama tidak ada interaksi. Di ponsel balon tetap
  // diam (kecuali saat Ikana disentuh), karena slide fitur di bawahnya sudah
  // berganti sendiri; dua hal bergerak bersamaan di layar kecil bikin pusing.
  useEffect(() => {
    const phone = window.matchMedia("(max-width: 860px)");
    const t = window.setInterval(() => {
      if (Date.now() < busyUntil.current || leaving || picked.current || phone.matches) return;
      intro.current = (intro.current + 1) % INTRO.length;
      const next = INTRO[intro.current];
      react(next.text, next.mood, 3000);
    }, 6500);
    return () => window.clearInterval(t);
  }, [react, leaving]);

  useEffect(() => () => window.clearTimeout(moodTimer.current), []);

  useEffect(() => {
    if (googleOpen) nameInput.current?.focus();
  }, [googleOpen]);

  const tapped = () => {
    const now = Date.now();
    taps.current = [...taps.current.filter((t) => now - t < 2500), now];
    if (taps.current.length >= 4) {
      taps.current = [];
      maoSay("furious");
      react(pick(FURIOUS), "furious", 3200);
      return;
    }
    maoSay("angry");
    react(pick(ANGRY), "angry", 2400);
  };

  const petted = () => {
    const now = Date.now();
    if (now - lastPet.current < 1800) return;
    lastPet.current = now;
    taps.current = [];
    pets.current = [...pets.current.filter((t) => now - t < 10_000), now];
    const love = pets.current.length >= 3;
    if (love) pets.current = [];
    addHearts(love ? 6 : 3);
    maoSay(love ? "petlove" : "pet");
    react(pick(love ? PETLOVE : PETTED), "petted", 3200);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    press.current = { x: e.clientX, y: e.clientY, id: e.pointerId, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = press.current;
    if (p && p.id === e.pointerId && Math.hypot(e.clientX - p.x, e.clientY - p.y) > 8) p.moved = true;
    // Tetikus cukup melayang; jari harus menyentuh layar.
    if (e.pointerType !== "mouse" && !p) return;
    if (stroke(e.clientX, e.clientY, e.timeStamp, e.currentTarget.getBoundingClientRect(), 0.45)) petted();
  };
  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = press.current;
    press.current = null;
    if (p && p.id === e.pointerId && !p.moved) tapped();
  };

  const finish = (text: string) => {
    setLeaving(true);
    setGoogleOpen(false);
    maoSay("yay");
    react(text, "cheer", 4000);
    // Pengguna yang belum menjawab pertanyaan perkenalan ditanya dulu.
    // Bahasa yang sudah dipilih di bola dunia tidak ditanyakan lagi.
    window.setTimeout(() => router.push(getProfile() ? "/" : `/mulai/kenalan/${picked.current ? `?bahasa=${slug}` : ""}`), 1300);
  };

  const at = Math.max(0, langs.findIndex((l) => l.slug === slug));
  const L = langs[at];

  const choose = (l: GlobeLang) => {
    if (leaving) return;
    picked.current = true;
    window.clearTimeout(moodTimer.current);
    setSlug(l.slug);
    setLine(null);
    setMood("happy");
    moodTimer.current = window.setTimeout(() => setMood("idle"), 2600);
    say(l.hello, l.tts);
  };
  const step = (d: number) => choose(langs[(at + d + langs.length) % langs.length]);

  /** Mulai bahasa yang terpilih; pengunjung baru langsung masuk sebagai tamu. */
  const start = () => {
    picked.current = true;
    setCurrentLang(L.slug);
    if (!s.account) signInGuest();
    if (getProfile()) router.push(`/bahasa/${L.slug}/jalur/`);
    else finish(`Yatta! Ayo belajar bahasa ${L.name} bersama.`);
  };

  const guest = () => {
    signInGuest();
    finish("Yatta! Ayo mulai belajar. Progresmu tersimpan di perangkat ini.");
  };

  const google = (e: React.FormEvent) => {
    e.preventDefault();
    signInGoogleDemo(name);
    finish(`Selamat datang, ${name.trim() || "Pelajar Tutur"}! Ayo mulai belajar.`);
  };

  const signedIn = s.ready && s.account && !leaving;

  return (
    <div className="welcome">
      <p className="welcome-top">
        <span className="welcome-brand">
          Tutur
          <span className="brand-dot" aria-hidden />
        </span>
        <a href="#masuk">{signedIn ? "Akunmu" : "Masuk"}</a>
      </p>
      <div className="welcome-hero">
        <h1 className="welcome-ask">Mau belajar bahasa apa?</h1>
        <div className="welcome-stage">
          <div className="welcome-bubble" aria-live="polite">
            <span className="welcome-bubble-name">Ikana</span>
            {line ?? (
              <span key={L.slug} className="welcome-hello">
                <span className="welcome-hello-word">
                  <strong lang={L.tts} dir={L.dir}>
                    {L.hello}
                  </strong>
                  <button type="button" className="speak" data-playing={speaking} onClick={() => say(L.hello, L.tts)} aria-label={`Dengarkan ${L.hello}`}>
                    <Volume2 size={18} strokeWidth={2} aria-hidden />
                  </button>
                </span>
                <span>
                  Bahasa {L.name}
                  {L.roman && (
                    <>
                      , <i>{L.roman}</i>
                    </>
                  )}
                </span>
                <span className="welcome-hello-place muted">
                  {PLACES[L.slug].city}, {kmFromJakarta(PLACES[L.slug].at)} km dari Jakarta
                </span>
              </span>
            )}
          </div>
          <div
            className="welcome-ikana"
            role="img"
            aria-label="Ikana, maskot Tutur. Elus kepalanya pelan-pelan; ia tidak suka dicolek."
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={() => (press.current = null)}
          >
            <MaoLive2D mood={mood} priority={2} className="welcome-model" />
            {(mood === "angry" || mood === "furious") && <AngerMark big={mood === "furious"} />}
            <MaoHearts hearts={hearts} />
          </div>
        </div>

        <div className="welcome-globe">
          <Globe items={langs} slug={L.slug} onPick={(id) => choose(langs.find((l) => l.slug === id)!)} />
        </div>

        <div className="welcome-start">
          <button type="button" className="icon-btn" onClick={() => step(-1)} disabled={leaving} aria-label="Bahasa sebelumnya">
            <ChevronLeft size={24} aria-hidden />
          </button>
          <button type="button" className="btn btn-primary btn-lg" onClick={start} disabled={leaving}>
            Mulai bahasa {L.name}
            <ArrowRight size={18} aria-hidden />
          </button>
          <button type="button" className="icon-btn" onClick={() => step(1)} disabled={leaving} aria-label="Bahasa berikutnya">
            <ChevronRight size={24} aria-hidden />
          </button>
        </div>
        {!signedIn && <p className="small muted welcome-free">Langsung sebagai tamu, tanpa daftar.</p>}
      </div>

      <div className="welcome-panel" id="masuk">
        <p className="welcome-brand">
          Tutur<span className="brand-dot" aria-hidden />
        </p>

        {signedIn ? (
          <div className="welcome-card">
            <h2 className="welcome-title">Halo lagi!</h2>
            <p className="welcome-who">
              <span className="acct-avatar" aria-hidden>
                {s.account!.name.charAt(0).toUpperCase()}
              </span>
              <span>
                <strong>{s.account!.name}</strong>
                <span className="small muted">
                  {accountLabel(s.account!)}
                  {isPremium(s) ? " · Premium" : ""}
                </span>
              </span>
            </p>
            <Link href="/" className="btn btn-primary welcome-go">
              Lanjut belajar <ArrowRight size={18} aria-hidden />
            </Link>
            <Link href="/mulai/kenalan/" className="btn btn-quiet">
              Ubah tujuan belajar
            </Link>
            <button type="button" className="btn btn-quiet" onClick={() => signOut()}>
              <LogOut size={16} aria-hidden /> Keluar dan ganti akun
            </button>
          </div>
        ) : (
          <div className="welcome-card">
            <EmailAuth
              disabled={leaving}
              onHint={(text, m) => !leaving && react(text, m, 3200)}
              onDone={(text) => finish(text)}
            />
            <p className="welcome-or" aria-hidden>
              <span>atau</span>
            </p>
            {!googleOpen ? (
              <div className="welcome-alt">
              <button
                type="button"
                className="btn welcome-google"
                disabled={leaving}
                onClick={() => setGoogleOpen(true)}
                onPointerEnter={() => !leaving && react("Masuk dengan Google, supaya nanti progresmu bisa ikut ke perangkat lain.", "happy", 3200)}
              >
                <GoogleMark /> Google
              </button>
              <button
                type="button"
                className="btn welcome-guest"
                disabled={leaving}
                onClick={guest}
                onPointerEnter={() => !leaving && react("Mau coba dulu? Masuk sebagai tamu saja. Progresmu tersimpan di perangkat ini.", "think", 3200)}
              >
                <UserRound size={18} aria-hidden /> Tamu
              </button>
              </div>
            ) : (
              <form className="welcome-google-form" onSubmit={google}>
                {DEMO && (
                  <p className="small welcome-demo">
                    <strong>Mode demo.</strong> Login Google belum tersambung ke server, jadi tidak ada data yang dikirim ke Google. Isi
                    nama panggilan saja untuk mencobanya.
                  </p>
                )}
                <label htmlFor="welcome-name">Nama panggilan</label>
                <input
                  id="welcome-name"
                  ref={nameInput}
                  className="welcome-input"
                  value={name}
                  maxLength={40}
                  autoComplete="nickname"
                  placeholder="Mis. Rara"
                  onChange={(e) => setName(e.target.value)}
                />
                <div className="row" style={{ gap: 8 }}>
                  <button type="submit" className="btn btn-primary" disabled={leaving}>
                    Masuk (demo)
                  </button>
                  <button type="button" className="btn btn-quiet" onClick={() => setGoogleOpen(false)}>
                    Batal
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        <p className="small muted welcome-note">
          A1 dan A2 gratis. B1 ke atas termasuk{" "}
          <Link
            href="/langganan/"
            onPointerEnter={() => !leaving && react("Premium membuka semua level sampai C2, bacaan lanjutan, dan ujian tingkat atas!", "cheer", 3200)}
          >
            Premium
          </Link>
          .
        </p>
      </div>

      <FeatureSlides stats={stats} />
    </div>
  );
}

type Tab = "masuk" | "daftar";

/** Formulir masuk dan daftar dengan email dan kata sandi (demo, akun disimpan di perangkat ini). */
function EmailAuth({
  disabled,
  onHint,
  onDone,
}: {
  disabled: boolean;
  onHint: (text: string, mood: Mood) => void;
  onDone: (text: string) => void;
}) {
  const [tab, setTab] = useState<Tab>("masuk");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const switchTo = (t: Tab) => {
    setTab(t);
    setError("");
    onHint(
      t === "daftar" ? "Asyik, teman baru! Isi nama, email, dan kata sandi, ya." : "Selamat datang kembali! Masukkan email dan kata sandimu.",
      t === "daftar" ? "cheer" : "happy",
    );
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    const err = tab === "daftar" ? await registerEmail(name, email, password) : await signInEmail(email, password);
    setBusy(false);
    if (err) {
      setError(err);
      onHint(err, "surprised");
      return;
    }
    setPassword("");
    onDone(tab === "daftar" ? `Akunmu sudah jadi, ${name.trim()}! Ayo mulai belajar.` : "Yatta, kamu kembali! Ayo lanjut belajar.");
  };

  return (
    <div className="welcome-auth">
      <h2 className="welcome-title">{tab === "daftar" ? "Buat profil" : "Masuk"}</h2>
      <form id="auth-panel" aria-label={tab === "daftar" ? "Buat profil" : "Masuk"} className="welcome-google-form" onSubmit={submit} noValidate>
        {tab === "daftar" && (
          <>
            <label htmlFor="auth-name">Nama panggilan</label>
            <input
              id="auth-name"
              className="welcome-input"
              value={name}
              maxLength={40}
              autoComplete="nickname"
              placeholder="Mis. Rara"
              onChange={(e) => setName(e.target.value)}
            />
          </>
        )}
        <label htmlFor="auth-email">Email</label>
        <input
          id="auth-email"
          className="welcome-input"
          type="email"
          inputMode="email"
          value={email}
          maxLength={120}
          autoComplete="email"
          placeholder="nama@contoh.com"
          onChange={(e) => setEmail(e.target.value)}
        />
        <label htmlFor="auth-password">Kata sandi</label>
        <div className="welcome-password">
          <input
            id="auth-password"
            className="welcome-input"
            type={show ? "text" : "password"}
            value={password}
            maxLength={128}
            autoComplete={tab === "daftar" ? "new-password" : "current-password"}
            placeholder={tab === "daftar" ? `Minimal ${MIN_PASSWORD} karakter` : ""}
            aria-describedby={tab === "daftar" ? "auth-password-hint" : undefined}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="button"
            className="welcome-eye"
            onClick={() => setShow((v) => !v)}
            aria-label={show ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
            aria-pressed={show}
          >
            {show ? <EyeOff size={18} aria-hidden /> : <Eye size={18} aria-hidden />}
          </button>
        </div>
        {tab === "daftar" && (
          <p id="auth-password-hint" className="small muted welcome-hint">
            Minimal {MIN_PASSWORD} karakter. Kata sandimu tidak disimpan mentah-mentah, cuma sidik acaknya (hash).
          </p>
        )}
        {error && (
          <p className="welcome-error small" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="btn btn-primary welcome-go" disabled={disabled || busy}>
          {busy ? "Memeriksa…" : tab === "daftar" ? "Buat akun" : "Masuk"}
        </button>
        <p className="small welcome-switch">
          {tab === "daftar" ? "Sudah punya akun?" : "Belum punya akun?"}{" "}
          <button type="button" onClick={() => switchTo(tab === "daftar" ? "masuk" : "daftar")}>
            {tab === "daftar" ? "Masuk" : "Daftar"}
          </button>
        </p>
        {DEMO && (
          <p className="small welcome-demo">
            <strong>Mode demo.</strong> Akunmu cuma disimpan di browser ini dan tidak dikirim ke server mana pun.
          </p>
        )}
      </form>
    </div>
  );
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" width="20" height="20" aria-hidden>
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}
