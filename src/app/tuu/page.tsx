import type { Metadata } from "next";
import Link from "@/components/Link";
import { PageHero } from "@/components/anime/Themed";
import { MaoPortrait, type MaoFace } from "@/components/mao/MaoPortrait";
import { TuuSettingsPanel } from "@/components/companion/TuuSettingsPanel";

/* Alamat /tuu/ dipertahankan agar tautan lama tetap jalan; pendampingnya kini Ikana. */
export const metadata: Metadata = {
  title: "Kenalan dengan Ikana",
  description: "Ikana, pemandu Tutur: ekspresi, reaksi terhadap aktivitas belajar, dan cara mengaturnya.",
};

const FACES: { face: MaoFace; name: string; when: string }[] = [
  { face: "happy", name: "Senang", when: "Saat kamu datang, setiap jawaban benar, dan setiap XP yang kamu dapat." },
  { face: "idle", name: "Santai", when: "Menemanimu membaca dan mendengarkan. Kepala dan matanya mengikuti kursor atau jarimu." },
  { face: "cheer", name: "Berbinar", when: "Combo jawaban benar, nilai sempurna, naik level, lencana baru, dan target harian tercapai." },
  { face: "shy", name: "Malu-malu", when: "Saat kamu mengetuknya, dan saat mengingatkanmu beristirahat." },
  { face: "sad", name: "Sedih", when: "Jawaban salah (sebentar saja), tiga salah berturut-turut, dan saat internet terputus." },
  { face: "think", name: "Berpikir", when: "Saat kamu mengetik di kamus, membaca cerita, atau kuis selesai dengan skor rendah." },
  { face: "surprised", name: "Kaget", when: "Saat kartu hafalan dibalik, saat diseret, atau saat dibangunkan." },
  { face: "sleep", name: "Tertidur", when: "Kalau kamu tidak melakukan apa-apa hampir dua menit. Gerakkan apa saja untuk membangunkannya." },
  { face: "pout", name: "Cemberut", when: "Kalau diketuk berkali-kali dengan cepat." },
];

export default function MaoPage() {
  return (
    <>
      <PageHero height={300} overlap={90}>
        <div className="tuu-hero">
          <div className="stack">
            <h1>Kenalan dengan Ikana</h1>
            <p className="lead">
              Ikana adalah pelayan kecil dari laut, bertelinga sirip dan berekor ikan, yang menemanimu di setiap halaman. Ia memperhatikan apa yang kamu lakukan, ikut senang saat
              jawabanmu benar, menyemangati saat salah, dan mengingatkan kartu yang perlu diulang. Di pojok layar ia bergerak sungguhan:
              bernapas, berkedip, rambut dan telinga siripnya bergoyang, dan kepalanya menoleh mengikuti kursormu.
            </p>
          </div>
          <MaoPortrait mood="happy" size={150} />
        </div>
      </PageHero>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>{FACES.length} ekspresi Ikana</h2>
            <p className="muted">Ekspresi berganti perlahan sesuai yang sedang terjadi. Ini kapan masing-masing muncul.</p>
          </div>
          <ul className="mood-grid">
            {FACES.map((m) => (
              <li key={m.face} className="mood-card">
                <MaoPortrait mood={m.face} size={110} />
                <div>
                  <h3>{m.name}</h3>
                  <p className="small muted">{m.when}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap two-col">
          <div>
            <div className="section-head">
              <h2>Apa saja yang Ikana perhatikan</h2>
            </div>
            <ul className="tuu-list">
              <li>
                <strong>Halaman yang kamu buka.</strong> Setiap halaman punya sapaan dan tips sendiri, misalnya salam dalam bahasa yang
                sedang dipelajari, lengkap dengan tombol dengar.
              </li>
              <li>
                <strong>Jawabanmu.</strong> Kuis unit, kuis ungkapan, bacaan, kartu hafalan, dan latihan ujian. Ikana menghitung jawaban benar
                beruntun dan menyemangati setelah beberapa kali salah.
              </li>
              <li>
                <strong>Waktu dan kebiasaan.</strong> Sapaan pagi sampai larut malam, sambutan setelah beberapa hari tidak datang, pengingat
                istirahat setelah 25 menit belajar, dan pengingat runtunan di sore hari.
              </li>
              <li>
                <strong>Progresmu.</strong> Naik level, lencana baru, setengah target harian, target tercapai, dan kartu yang jatuh tempo.
              </li>
              <li>
                <strong>Hal kecil lainnya.</strong> Mengganti tema, menyimpan bahasa untuk offline, menyalin teks, koneksi putus dan tersambung,
                serta saat kamu diam terlalu lama.
              </li>
            </ul>
            <h3 className="mt-6">Cara berinteraksi</h3>
            <ul className="tuu-list">
              <li>
                <strong>Jangan colek Ikana!</strong> Ia tidak suka disentuh dan akan marah, apalagi kalau diketuk terus. Minta maaf, maka ia
                memberi tips belajar atau fakta unik tentang bahasa yang sedang dibuka.
              </li>
              <li>
                <strong>Elus pelan-pelan.</strong> Gerakkan kursor atau jari maju-mundur dengan pelan di atas kepala Ikana (atau pilih
                &ldquo;Elus Ikana&rdquo; di menu ⋯). Ia akan tersipu senang, dan langsung reda kalau sedang marah.
              </li>
              <li>
                <strong>Seret Ikana</strong> ke sisi kiri atau kanan layar.
              </li>
              <li>
                <strong>Tombol ⋯</strong> di samping Ikana membuka menu: tips halaman, mode tenang, pindah sisi, dan sembunyikan.
              </li>
              <li>
                <strong>Hemat baterai.</strong> Jika perangkatmu memakai &ldquo;kurangi gerakan&rdquo; atau mode hemat data, Ikana tampil sebagai
                gambar diam.
              </li>
            </ul>
            <h3 className="mt-6">Tentang karakter ini</h3>
            <p className="small muted">
              Ikana memakai model Live2D &ldquo;CuteMaidFishGirl&rdquo; karya animouto studio. Suaranya rekaman asli berbahasa
              Jepang dari <a href="https://amitaro.net/" target="_blank" rel="noreferrer">あみたろの声素材工房</a>.
              Rinciannya ada di halaman <Link href="/kredit/">kredit dan lisensi</Link>.
            </p>
          </div>
          <aside className="aside-sticky">
            <TuuSettingsPanel />
          </aside>
        </div>
      </section>
    </>
  );
}
