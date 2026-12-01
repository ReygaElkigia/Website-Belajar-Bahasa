import type { Metadata } from "next";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import { getLanguage } from "@/data";
import { PageHero, Themed } from "@/components/anime/Themed";
import { StrokePractice, type PracticeSet } from "@/components/writing/StrokePractice";
import mandarinSets from "@/data/strokeSetsMandarin.json";

export const dynamicParams = false;

/** Bahasa beraksara non-Latin (yang memakai romanisasi) mendapat latihan menulis huruf. */
const SLUGS = ["jepang", "korea", "mandarin", "rusia", "arab", "thai", "hindi"] as const;

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

/** Aturan menulis per aksara, seperti di halaman depan buku latihan. */
const RULES: Record<(typeof SLUGS)[number], { title: string; rules: string[]; source: string }> = {
  jepang: {
    title: "Aturan menulis kana",
    rules: ["Dari atas ke bawah, dari kiri ke kanan.", "Goresan mendatar biasanya sebelum goresan tegak yang memotongnya.", "Perhatikan ujung goresan: ada yang berhenti (tome), ada yang menyapu (harai), ada yang berkait (hane)."],
    source: "Urutan goresan dari KanjiVG (Ulrich Apel, CC BY-SA 3.0).",
  },
  korea: {
    title: "Aturan menulis Hangul",
    rules: ["Dari atas ke bawah, dari kiri ke kanan.", "Garis mendatar ditulis dari kiri ke kanan, garis tegak dari atas ke bawah.", "ㅇ ditulis berlawanan arah jarum jam, mulai dari atas.", "Dalam satu suku kata, tulis konsonan awal, vokal, lalu konsonan akhir."],
    source: "Urutan goresan dari Hangul Writer (mirodn, lisensi MIT).",
  },
  mandarin: {
    title: "Aturan menulis Hanzi",
    rules: ["Mendatar sebelum tegak (十).", "Sapuan kiri sebelum sapuan kanan (人).", "Dari atas ke bawah, dari kiri ke kanan.", "Dari luar ke dalam, lalu tutup (国).", "Bagian tengah sebelum sisi kiri dan kanan (小)."],
    source: "Data goresan dari Make Me a Hanzi melalui hanzi-writer-data (Arphic Public License).",
  },
  rusia: {
    title: "Aturan menulis huruf Kiril cetak",
    rules: ["Garis tegak dari atas ke bawah, garis mendatar dari kiri ke kanan.", "Lengkungan seperti О dan С ditulis berlawanan arah jarum jam, mulai dari atas.", "Huruf kecil duduk di antara garis tengah dan garis dasar; р, у, ф, д, ц, щ turun ke bawah garis dasar.", "Di sekolah Rusia orang menulis huruf sambung; mulailah dari huruf cetak ini."],
    source: "Urutan goresan disusun oleh Tutur mengikuti cara menulis huruf cetak yang lazim.",
  },
  arab: {
    title: "Aturan menulis huruf Arab",
    rules: ["Tulis dari kanan ke kiri.", "Badan huruf ditulis lebih dulu dalam satu tarikan, titik dan tanda ditambahkan paling akhir.", "Huruf duduk di garis dasar (garis tegas); sebagian huruf seperti ج ر و ي turun ke bawahnya.", "Latihan ini memakai bentuk tunggal; bentuk awal, tengah, dan akhir ada di halaman Huruf."],
    source: "Belum ada data urutan goresan terbuka untuk huruf Arab: latihan berupa jiplakan dengan aturan di atas.",
  },
  thai: {
    title: "Aturan menulis huruf Thai",
    rules: ["Hampir semua huruf dimulai dari 'kepala', yaitu lingkaran kecil, lalu ditulis dalam satu tarikan tanpa mengangkat pena.", "Huruf ditulis dari kiri ke kanan dan duduk di garis dasar.", "Tanda vokal dan nada ditulis setelah konsonannya, di atas, di bawah, atau di sampingnya."],
    source: "Belum ada data urutan goresan terbuka untuk huruf Thai: latihan berupa jiplakan dengan aturan di atas.",
  },
  hindi: {
    title: "Aturan menulis Devanagari",
    rules: ["Tulis bentuk huruf dulu, dari kiri ke kanan.", "Garis atas (शिरोरेखा) ditulis paling akhir dan menyambung antarhuruf dalam satu kata.", "Huruf 'menggantung' dari garis atas (garis tegas paling atas)."],
    source: "Belum ada data urutan goresan terbuka untuk Devanagari: latihan berupa jiplakan dengan aturan di atas.",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l) return {};
  return {
    title: `Latihan menulis huruf ${l.name}`,
    description: `Latihan menulis ${l.alphabet.title.toLowerCase()} dengan urutan goresan, kotak jiplak, dan lembar latihan yang bisa dicetak.`,
  };
}

export default async function WritingScriptPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const l = getLanguage(slug);
  if (!l || !(SLUGS as readonly string[]).includes(slug)) notFound();
  const s = slug as (typeof SLUGS)[number];

  // Romanisasi huruf dari halaman Huruf, untuk label kotak huruf.
  const glyphs = l.alphabet.sections.flatMap((sec) => sec.items.filter((g): g is NonNullable<typeof g> => !!g)).map((g) => ({ char: g.char, roman: g.roman }));
  const sectionGlyphs = (i: number) => (l.alphabet.sections[i]?.items ?? []).filter((g): g is NonNullable<typeof g> => !!g).map((g) => ({ char: g.char, roman: g.roman }));

  const sets: PracticeSet[] =
    s === "jepang"
      ? [
          { id: "hiragana", title: "Hiragana", file: "jepang-hiragana", glyphs, guides: "cjk" },
          { id: "katakana", title: "Katakana", file: "jepang-katakana", glyphs, guides: "cjk" },
        ]
      : s === "korea"
        ? [
            { id: "konsonan", title: "Konsonan dasar", file: "korea-jamo", only: [..."ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ"], glyphs, guides: "cjk" },
            { id: "vokal", title: "Vokal dasar", file: "korea-jamo", only: [..."ㅏㅑㅓㅕㅗㅛㅜㅠㅡㅣ"], glyphs, guides: "cjk" },
            { id: "ganda", title: "Konsonan ganda", file: "korea-jamo", only: [..."ㄲㄸㅃㅆㅉ"], glyphs, guides: "cjk" },
            { id: "gabungan", title: "Vokal gabungan", file: "korea-jamo", only: [..."ㅐㅒㅔㅖㅘㅙㅚㅝㅞㅟㅢ"], glyphs, guides: "cjk" },
          ]
        : s === "mandarin"
          ? (mandarinSets as [string, string, string[]][]).map(([id, title], i) => ({
              id,
              title: `Unit ${i + 1}: ${title}`,
              file: `mandarin-${id}`,
              note: "Hanzi baru dari kosakata dan frasa unit ini. Hanzi yang sudah muncul di unit sebelumnya tidak diulang.",
              guides: "cjk" as const,
            }))
          : s === "rusia"
            ? [
                { id: "besar", title: "Huruf besar", file: "rusia-besar", glyphs, guides: "latin" },
                { id: "kecil", title: "Huruf kecil", file: "rusia-kecil", glyphs, guides: "latin" },
              ]
            : l.alphabet.sections
                .map((sec, i) => ({ id: `s${i}`, title: sec.title, glyphs: sectionGlyphs(i), guides: (s === "arab" ? "arab" : s === "thai" ? "thai" : "deva") as PracticeSet["guides"] }))
                .filter((x) => x.glyphs.length > 0 && x.glyphs.every((g) => [...g.char].length <= 3))
                .slice(0, 3);
  const r = RULES[s];

  return (
    <Themed slug={l.slug}>
      <PageHero slug={l.slug} height={320} overlap={96}>
        <div className="stack">
          <nav className="crumbs" aria-label="Lokasi">
            <Link href="/">Beranda</Link>
            <span aria-hidden>/</span>
            <Link href="/bahasa/">Bahasa</Link>
            <span aria-hidden>/</span>
            <Link href={`/bahasa/${l.slug}/`}>{l.name}</Link>
            <span aria-hidden>/</span>
            <Link href={`/bahasa/${l.slug}/huruf/`}>{l.alphabet.title}</Link>
            <span aria-hidden>/</span>
            <span>Latihan menulis</span>
          </nav>
          <h1>Latihan menulis huruf</h1>
          <p className="lead">
            Seperti buku latihan menulis: lihat urutan goresannya, jiplak huruf samar, lalu tulis sendiri dengan jari atau mouse. Lembar latihannya bisa
            dicetak untuk ditulis dengan pensil.
          </p>
        </div>
      </PageHero>

      <section className="section">
        <div className="wrap stack">
          <div className="panel">
            <h2 style={{ fontSize: 20, marginBottom: 8 }}>{r.title}</h2>
            <ol className="sp-rules">
              {r.rules.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ol>
            <p className="tiny muted mt-3">{r.source}</p>
            {s === "jepang" && (
              <p className="small mt-3">
                Urutan goresan kanji N5 sampai N1 ada di <Link href="/bahasa/jepang/kanji/">halaman Kanji</Link>.
              </p>
            )}
          </div>
          <StrokePractice sets={sets} tts={l.tts} dir={l.dir} langName={l.name} speakable={s !== "korea"} />
        </div>
      </section>
    </Themed>
  );
}
