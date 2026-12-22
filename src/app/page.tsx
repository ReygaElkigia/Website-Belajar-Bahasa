import fs from "node:fs";
import path from "node:path";
import Link from "@/components/Link";
import { conceptById, languages, onlineLanguages } from "@/data";
import { unitsInEveryLanguage } from "@/data/curriculum";
import { HeroGreeting, type Greeting } from "@/components/HeroGreeting";
import { LanguageIndex } from "@/components/LanguageIndex";
import { LanguageGlobe } from "@/components/globe/LanguageGlobe";
import { FeatureShowcase } from "@/components/FeatureShowcase";
import { SpeakButton } from "@/components/Speak";
import { TermView } from "@/components/Term";
import { VideoCard } from "@/components/VideoCard";
import { Flag } from "@/components/Flag";
import { WelcomeRedirect } from "@/components/account/WelcomeRedirect";
import { ForYou } from "@/components/ForYou";
import { HomeDashboard } from "@/components/HomeDashboard";
import { dailyThemes } from "@/data/daily";
import { workPracticeFor } from "@/data/workPractice";
import { writingPracticeFor } from "@/data/writingPractice";
import { mediaFor } from "@/data/media";
import { languageSummaries } from "@/lib/summaries";
import { baseExams, exams, questionCount } from "@/data/exams";

const SAMPLE_WORD = "terimakasih";

/** Sama dengan aturan WelcomeRedirect, tetapi berjalan saat HTML dibaca (sebelum React). */
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
const EARLY_REDIRECT = `try{if(!/bot|crawl|spider|slurp|lighthouse|headless/i.test(navigator.userAgent)){var a=JSON.parse(localStorage.getItem("tutur-akun")||"null");if(!(a&&a.account))location.replace(${JSON.stringify(`${BASE}/mulai/`)});else if(!localStorage.getItem("tutur:profil:v1"))location.replace(${JSON.stringify(`${BASE}/mulai/kenalan/`)})}}catch(e){}`;

/** Jumlah kalimat Tatoeba di public/kalimat, dihitung saat build. */
function sentenceCount(slugs: string[]) {
  let n = 0;
  for (const slug of slugs) {
    try {
      const data = JSON.parse(fs.readFileSync(path.join(process.cwd(), "public", "kalimat", `${slug}.json`), "utf8")) as { unit: Record<string, unknown[]> };
      n += Object.values(data.unit).reduce((a, list) => a + list.length, 0);
    } catch {
      /* berkas belum dibuat: lewati */
    }
  }
  return n;
}

/** Ujian yang ditampilkan sebagai kartu di beranda; sisanya lewat halaman Ujian. */
const FEATURED_EXAMS = ["ielts", "toefl", "jlpt-n5", "topik-1", "hsk-1", "toafl", "goethe-a1", "delf-a1", "dele-a1"];

export default function Home() {
  const greetings: Greeting[] = languages.map((l) => ({
    slug: l.slug,
    name: l.name,
    native: l.native,
    tts: l.tts,
    dir: l.dir,
    word: l.vocab.halo.word,
    roman: l.vocab.halo.roman,
  }));

  const totalUnits = unitsInEveryLanguage(languages.map((l) => l.slug)).length;
  const sample = conceptById[SAMPLE_WORD];
  const featured = ["jepang", "korea", "spanyol"].map((s) => {
    const l = languages.find((x) => x.slug === s)!;
    return { v: l.videos[l.videos.length > 1 ? 1 : 0], l };
  });
  const langName = Object.fromEntries(languages.map((l) => [l.slug, l.name]));
  const examCards = FEATURED_EXAMS.map((id) => baseExams.find((e) => e.id === id)).filter((e) => e !== undefined);
  const shownExams = examCards.length >= 4 ? examCards : baseExams.slice(0, 6);

  return (
    <>
      {/* Pengunjung baru langsung diarahkan ke halaman awal sebelum beranda
          sempat memuat foto dan skripnya. WelcomeRedirect tetap menjadi cadangan. */}
      <script dangerouslySetInnerHTML={{ __html: EARLY_REDIRECT }} />
      <WelcomeRedirect />
      <ForYou
        languages={languages.map((l) => ({
          slug: l.slug,
          name: l.name,
          kerja: !!workPracticeFor(l.slug),
          menulis: !!writingPracticeFor(l.slug),
          tonton: !!mediaFor(l.slug),
        }))}
        examNames={Object.fromEntries(exams.map((e) => [e.id, e.name]))}
      />
      <HomeDashboard languages={languages.map((l) => ({ slug: l.slug, name: l.name, menulis: !!writingPracticeFor(l.slug), daily: dailyThemes(l) }))}
        exams={exams.map((e) => ({ id: e.id, name: e.name, lang: e.lang, level: e.level, parts: e.parts.length }))}
      />
      <HeroGreeting
        items={greetings}
        totalUnits={totalUnits}
        title="Belajar bahasa dunia, langsung dari bahasa Indonesia."
        lead="Dari pelajaran pendek bersuara dan latihan menulis huruf sampai bacaan dan latihan ujian resmi, semuanya ada di sini. Gratis, tanpa daftar, dan progresmu tersimpan di perangkat ini."
        stats={[
          { value: String(languages.length), label: "bahasa" },
          { value: "A1–C2", label: "level" },
          { value: sentenceCount(languages.map((l) => l.slug)).toLocaleString("id-ID"), label: "kalimat nyata" },
          { value: String(exams.length), label: "latihan ujian" },
        ]}
      />

      {/* Satu-satunya tempat memilih bahasa (dulu ada halaman /bahasa/ terpisah). */}
      <section className="section home-langs" id="bahasa">
        <div className="wrap">
          <div className="section-head">
            <h2>Mau belajar bahasa apa?</h2>
            <p className="muted">
              Tingkat kesulitannya kami ukur dari kacamata penutur bahasa Indonesia: hurufnya, bunyinya, dan seberapa jauh tata bahasanya
              dari bahasa kita.
            </p>
          </div>
          <LanguageGlobe
            items={languageSummaries().map((s) => {
              const l = languages.find((x) => x.slug === s.slug)!;
              return { ...s, dir: l.dir, hello: l.vocab.halo.word, roman: l.vocab.halo.roman };
            })}
          />
          <LanguageIndex items={languageSummaries()} totalUnits={totalUnits} withFilter />
          <p className="small muted mt-6">
            Cari bahasa lain, misalnya Belanda, Turki, atau Vietnam? Sambil kurikulumnya kami tambah, kamus Tutur sudah bisa
            menerjemahkan online ke {onlineLanguages.length} bahasa.
          </p>
        </div>
      </section>

      <section className="section section-lazy home-extra">
        <div className="wrap">
          <div className="section-head">
            <h2>Lebih dari hafalan kata</h2>
            <p className="muted">Tiap bahasa punya {totalUnits} unit dengan urutan yang sama. Selain itu, ada latihan-latihan ini.</p>
          </div>
          <FeatureShowcase names={langName} />
        </div>
      </section>

      <section className="section section-lazy home-extra">
        <div className="wrap">
          <div className="section-head split">
            <div className="stack">
              <h2>Siap untuk ujian resmi</h2>
              <p className="muted">
                Jenis soalnya dibuat seperti ujian aslinya, dari True/False/Not Given di IELTS, soal ★ di JLPT, sampai i&apos;rab di
                TOAFL. Formatnya kami ambil dari situs resmi penyelenggara.
              </p>
            </div>
            <Link className="btn" href="/ujian/">
              Semua {exams.length} ujian
            </Link>
          </div>
          <ul className="home-exams">
            {shownExams.map((e) => (
              <li key={e.id}>
                <Link className="home-exam" href={`/ujian/${e.id}/`}>
                  <Flag slug={e.lang} size={30} />
                  <span className="home-exam-body">
                    <strong>{e.name}</strong>
                    <span className="small muted">{e.org}</span>
                  </span>
                  <span className="home-exam-count small">{questionCount(e)} soal</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-lazy home-extra">
        <div className="wrap grid-2">
          <div className="stack">
            <h2>Kamus yang menjawab dalam dua belas bahasa sekaligus</h2>
            <p className="muted">
              Ketik dalam bahasa Indonesia atau bahasa apa pun yang kamu kenal. Tiap entri menunjukkan padanan, cara baca, dan suaranya
              di semua bahasa Tutur. Kata yang belum ada di kamus bisa diterjemahkan online ke {onlineLanguages.length} bahasa.
            </p>
            <div className="btn-row">
              <Link className="btn btn-primary" href="/kamus/">
                Cari kata
              </Link>
              <Link className="btn" href={`/kamus/${SAMPLE_WORD}/`}>
                Lihat entri &ldquo;{sample.word}&rdquo;
              </Link>
            </div>
          </div>
          <div className="entry">
            <div className="headword">
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: 30, fontWeight: 600 }}>{sample.word}</h3>
              <span className="pos">{sample.pos}</span>
            </div>
            <ul className="translations">
              {languages.slice(0, 6).map((l) => (
                <li key={l.slug} className="translation">
                  <span className="lang-label">{l.name}</span>
                  <TermView term={l.vocab[SAMPLE_WORD]} lang={l} showNote={false} />
                  <SpeakButton text={l.vocab[SAMPLE_WORD].word} lang={l.tts} />
                </li>
              ))}
            </ul>
            <Link className="small" href={`/kamus/${SAMPLE_WORD}/`}>
              Enam bahasa lainnya
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-lazy home-extra">
        <div className="wrap">
          <div className="section-head split">
            <div className="stack">
              <h2>Dengar penutur aslinya</h2>
              <p className="muted">Video pilihan dari pengajar dan kanal belajar bahasa, dipilah menurut huruf, frasa, dan percakapan.</p>
            </div>
            <Link className="btn" href="/video/">
              Semua video
            </Link>
          </div>
          <div className="video-grid home-videos">
            {featured.map(({ v, l }) => (
              <VideoCard key={v.id} video={v} langName={l.name} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
