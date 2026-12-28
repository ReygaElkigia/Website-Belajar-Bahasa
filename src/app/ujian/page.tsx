import type { Metadata } from "next";
import { languages } from "@/data";
import { exams, questionCount } from "@/data/exams";
import { PageHero } from "@/components/anime/Themed";
import { ExamFinder, type ExamGroup, type Tier } from "@/components/exam/ExamFinder";

export const metadata: Metadata = {
  title: "Latihan ujian bahasa",
  description:
    "Simulasi IELTS, TOEFL iBT, TOEFL ITP, TOEIC, PTE, Cambridge A2 Key sampai C2 Proficiency, Duolingo English Test, JLPT, TOPIK, HSK, TOAFL, CIMA, Goethe, DELF, DELE, TORFL, CILS, dan CU-TFL dengan format sesuai ujian aslinya.",
};

/** Nama keluarga ujian untuk ringkasan kelompok: "Goethe-Zertifikat A1" → "Goethe-Zertifikat", "ТРКИ-2" → "ТРКИ". */
function examFamily(name: string) {
  const first = name.split(" ")[0].replace(/-\d$/, "");
  return first === "Latihan" ? name.replace(/\s+[ABC][12]$/, "") : first;
}

/** Tingkat untuk saringan. Ujian dengan satu skala untuk semua kemampuan (mis. IELTS) masuk ke ketiganya. */
function tiersOf(id: string, level: string): Tier[] {
  const cefr = (/-([abc])[12]$/.exec(id)?.[1] ?? /(?:^|\(|CEFR |kira-kira )([ABC])[12]\b/.exec(level)?.[1])?.toUpperCase();
  if (cefr) return [cefr === "A" ? "Dasar" : cefr === "B" ? "Menengah" : "Mahir"];
  const n = Number(/^(?:jlpt-n|hsk-)(\d)/.exec(id)?.[1]);
  if (id.startsWith("jlpt")) return [n >= 4 ? "Dasar" : n >= 2 ? "Menengah" : "Mahir"];
  if (id.startsWith("hsk")) return [n <= 3 ? "Dasar" : n <= 5 ? "Menengah" : "Mahir"];
  if (id === "topik-1") return ["Dasar"];
  if (id === "topik-2") return ["Menengah", "Mahir"];
  return ["Dasar", "Menengah", "Mahir"];
}

const GROUPS: ExamGroup[] = languages
  .map((l) => {
    const list = exams.filter((e) => e.lang === l.slug);
    return {
      slug: l.slug,
      name: l.name,
      families: [...new Set(list.map((e) => examFamily(e.name)))].join(", "),
      items: list.map((e) => ({ id: e.id, name: e.name, org: e.org, level: e.level, count: questionCount(e), parts: e.parts.map((p) => p.id), tiers: tiersOf(e.id, e.level) })),
    };
  })
  .filter((g) => g.items.length);

/**
 * Membuka kelompok bahasa yang sedang dipelajari sebelum halaman digambar, supaya daftarnya tidak
 * melompat saat React siap. Pilihannya sama dengan di ExamFinder.
 */
const OPEN_MINE = `try{var g=[].slice.call(document.querySelectorAll("details.exam-lang")),m={},r=function(k){return JSON.parse(localStorage.getItem(k)||"{}")||{}},o=r("tutur:profil:v1"),p=r("tutur:progress:v1");if(o.lang&&!o.skipped)m[o.lang]=1;["path","done","cards"].forEach(function(k){Object.keys(p[k]||{}).forEach(function(x){m[x]=1})});var h=decodeURIComponent(location.hash.slice(1)),e=p.exams||{},w=g.filter(function(d){return m[d.id.slice(6)]||d.id===h||[].some.call(d.querySelectorAll("a.exam-card"),function(a){return e[a.pathname.split("/").filter(Boolean).pop()]})});(w.length?w:g.slice(0,1)).forEach(function(d){d.open=true})}catch(e){}`;

export default function ExamsPage() {
  return (
    <>
      <PageHero height={300} overlap={90}>
        <div className="stack">
          <h1>Latihan ujian</h1>
          <p className="lead">
            {exams.length} ujian kemahiran bahasa, dari IELTS sampai JLPT dan HSK, dengan jenis soal seperti ujian aslinya.
          </p>
        </div>
      </PageHero>
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap exam-langs">
          <ExamFinder groups={GROUPS} />
          <script dangerouslySetInnerHTML={{ __html: OPEN_MINE }} />
          <p className="small muted">
            Tutur tidak berafiliasi dengan penyelenggara ujian mana pun. Nama ujian adalah merek milik penyelenggaranya.
            Untuk pendaftaran, jadwal, dan biaya, selalu cek situs resminya.
          </p>
        </div>
      </section>
    </>
  );
}
