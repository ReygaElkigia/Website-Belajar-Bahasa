import type { Metadata } from "next";
import Link from "@/components/Link";
import { languages } from "@/data";
import { creditsFor, recordingCount } from "@/data/audioCredits";
import { PageHero } from "@/components/anime/Themed";
import { Flag } from "@/components/Flag";
import { KANJI_SOURCES } from "@/data/kanji";

export const metadata: Metadata = {
  title: "Kredit dan lisensi",
  description: "Atribusi rekaman penutur asli, video, font, dan ikon yang dipakai Tutur.",
};

/** Foto latar per bahasa (public/scenes/foto), dipakai di seluruh situs. */
const HOME_ART: [slug: string, judul: string, path: string][] = [
  ["jepang", "Pagoda Chureito dan Gunung Fuji", "fuji-mount-pagoda-japan-mountain-1897715"],
  ["korea", "Paviliun Hyangwonjeong, Gyeongbokgung, di musim gugur", "korea-tree-gyeongbokgung-seoul-7366036"],
  ["mandarin", "Tembok Besar Tiongkok", "landscape-wall-china-mountain-asia-4055549"],
  ["arab", "Masjid Agung Sheikh Zayed, Abu Dhabi", "sheikh-zayed-mosque-grand-mosque-2410868"],
  ["rusia", "Katedral Santo Basil, Moskwa", "moscow-basils-cathedral-red-place-4294230"],
  ["thai", "Wat Arun saat senja, Bangkok", "bangkok-thailand-wat-arun-sunset-5477405"],
  ["hindi", "Taj Mahal, Agra", "cultural-tourism-taj-mahal-garden-5264542"],
  ["inggris", "Big Ben dan Jembatan Westminster, London", "big-ben-bridge-city-sunrise-river-2393098"],
  ["prancis", "Atap kota Paris dan Menara Eiffel", "paris-eiffel-tower-roof-sky-france-4119828"],
  ["jerman", "Kastil Neuschwanstein, Bayern", "neuschwanstein-bavaria-germany-4662813"],
  ["spanyol", "Plaza de España, Sevilla", "plaza-espana-seville-spain-city-1751442"],
  ["italia", "Vernazza, Cinque Terre", "italy-sea-houses-cinque-terre-4087321"],
];

export default function CreditsPage() {
  const total = recordingCount();
  return (
    <>
      <PageHero height={300} overlap={90}>
        <div className="stack">
          <h1>Kredit dan lisensi</h1>
          <p className="lead">
            Tutur dibangun di atas karya banyak orang. Terima kasih kepada para perekam sukarela, kreator video, dan
            perancang font berikut.
          </p>
        </div>
      </PageHero>

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="wrap stack" style={{ display: "grid", gap: 48 }}>
          <section>
            <h2 style={{ marginBottom: 8 }}>Rekaman penutur asli</h2>
            <p className="muted" style={{ marginBottom: 20 }}>
              {total > 0
                ? `${total} rekaman kata berasal dari Wikimedia Commons, terutama proyek Lingua Libre dan berkas pelafalan Wiktionary, ditambah sebagian kecil rekaman kalimat dari Tatoeba (CC BY 4.0). Setiap rekaman tetap milik perekamnya dan dipakai sesuai lisensinya (umumnya CC BY-SA 4.0). Kata tanpa rekaman dibacakan oleh suara perangkat Anda.`
                : "Rekaman penutur asli sedang dikumpulkan dari proyek Lingua Libre. Untuk sementara, semua kata dibacakan oleh suara perangkat Anda."}
            </p>
            {/* Tabel lengkap per bahasa ada di /kredit/<bahasa>/ agar halaman ini tetap ringan. */}
            <ul className="credit-langs">
              {languages.map((l) => {
                const n = Object.keys(creditsFor(l.slug)).length;
                return (
                  <li key={l.slug}>
                    {n > 0 ? (
                      <Link href={`/kredit/${l.slug}/`} className="flag-label">
                        <Flag slug={l.slug} size={18} /> {l.name}
                      </Link>
                    ) : (
                      <span className="flag-label">
                        <Flag slug={l.slug} size={18} /> {l.name}
                      </span>
                    )}
                    <span className="muted small">{n > 0 ? `${n} rekaman` : "belum ada rekaman"}</span>
                  </li>
                );
              })}
            </ul>
          </section>

          <section>
            <h2 style={{ marginBottom: 8 }}>Lisensi Tutur</h2>
            <p className="muted">
              Kode sumber Tutur memakai lisensi MIT. Materi pelajaran yang ditulis Tutur (penjelasan, kosakata, frasa, dan
              contoh kalimat Tutur) dibagikan dengan lisensi{" "}
              <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.id" target="_blank" rel="noreferrer">
                CC BY-SA 4.0
              </a>
              . Materi dari pihak lain di halaman ini tetap memakai lisensi aslinya. Rincian lengkapnya ada di berkas{" "}
              <a href="https://github.com/ReygaElkigia/Website-Belajar-Bahasa/blob/main/LICENSE" target="_blank" rel="noreferrer">
                LICENSE
              </a>
              .
            </p>
          </section>

          <section>
            <h2 style={{ marginBottom: 8 }}>Kosakata</h2>
            <p className="muted">
              Terjemahan kosakata tambahan unit A1–B1 diambil dari tabel terjemahan{" "}
              <a href="https://www.wiktionary.org" target="_blank" rel="noreferrer">
                Wiktionary
              </a>{" "}
              (lisensi{" "}
              <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.id" target="_blank" rel="noreferrer">
                CC BY-SA 4.0
              </a>
              ) melalui ekstraksi{" "}
              <a href="https://kaikki.org" target="_blank" rel="noreferrer">
                kaikki.org
              </a>{" "}
              (Wiktextract oleh Tatu Ylönen), termasuk romanisasi Thai versi Royal Institute. Tutur memilih arti yang tepat untuk setiap kata,
              lalu memeriksa dan menyesuaikan hasilnya ke bentuk yang lazim diajarkan. Daftar kata dalam bahasa Indonesia disusun oleh Tutur.
            </p>
          </section>

          <section>
            <h2 style={{ marginBottom: 8 }}>Kalimat nyata</h2>
            <p className="muted">
              Contoh kalimat di halaman unit dan latihan kalimat berasal dari{" "}
              <a href="https://tatoeba.org" target="_blank" rel="noreferrer">
                Tatoeba
              </a>
              , kumpulan kalimat dan terjemahan yang ditulis sukarelawan, dipakai sesuai lisensi{" "}
              <a href="https://creativecommons.org/licenses/by/2.0/fr/" target="_blank" rel="noreferrer">
                CC BY 2.0 FR
              </a>
              . Furigana bahasa Jepang dan pinyin bahasa Mandarin juga dari transkripsi Tatoeba; romanisasi bahasa Korea dan Rusia dibuat
              otomatis oleh Tutur. Kalimat dipilih dan dicocokkan dengan kosakata tiap unit oleh skrip <code>scripts/tatoeba</code>; sebagian
              terjemahan disambungkan lewat kalimat bahasa Inggris. Setiap kalimat menautkan ke halamannya di Tatoeba, tempat nama penulis dan
              riwayatnya tercantum. Untuk unit yang belum punya cukup kalimat di Tatoeba (kebanyakan topik lanjut dalam bahasa Korea, Thai,
              dan Hindi), Tutur menulis contoh sendiri; kalimat ini diberi label &ldquo;Contoh Tutur&rdquo; karena belum diperiksa penutur
              asli.
            </p>
          </section>

          <section>
            <h2 style={{ marginBottom: 8 }}>Kanji JLPT</h2>
            <p className="muted" style={{ marginBottom: 12 }}>
              Data kanji N5 sampai N1 disusun dari sumber terbuka berikut. Arti dalam bahasa Indonesia diterjemahkan oleh Tutur, dan berkas data
              turunannya dibagikan dengan lisensi CC BY-SA yang sama. KANJIDIC2 dan JMdict adalah milik Electronic Dictionary Research and
              Development Group, dipakai sesuai{" "}
              <a href="https://www.edrdg.org/edrdg/licence.html" target="_blank" rel="noreferrer">
                lisensinya
              </a>
              .
            </p>
            <ul style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 6 }}>
              {KANJI_SOURCES.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noreferrer">
                    {s.label}
                  </a>{" "}
                  <span className="muted small">({s.license})</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 style={{ marginBottom: 8 }}>Urutan goresan huruf</h2>
            <p className="muted" style={{ marginBottom: 12 }}>
              Data urutan goresan di halaman latihan menulis huruf. Berkas data turunannya ada di folder <code>/strokes/</code> situs ini, beserta
              teks lisensinya.
            </p>
            <ul style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 6 }}>
              <li>
                Hiragana dan katakana:{" "}
                <a href="https://kanjivg.tagaini.net" target="_blank" rel="noreferrer">
                  KanjiVG
                </a>{" "}
                oleh Ulrich Apel <span className="muted small">(CC BY-SA 3.0; data turunan dibagikan dengan lisensi yang sama)</span>
              </li>
              <li>
                Hangul:{" "}
                <a href="https://github.com/mirodn/hangul-writer" target="_blank" rel="noreferrer">
                  Hangul Writer
                </a>{" "}
                oleh Miro, berdasarkan Hanzi Writer oleh David Chanin <span className="muted small">(MIT;{" "}
                <a href={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/strokes/LICENSE-hangul-writer.txt`}>teks lisensi</a>)</span>
              </li>
              <li>
                Hanzi:{" "}
                <a href="https://github.com/skishore/makemeahanzi" target="_blank" rel="noreferrer">
                  Make Me a Hanzi
                </a>{" "}
                melalui{" "}
                <a href="https://github.com/chanind/hanzi-writer-data" target="_blank" rel="noreferrer">
                  hanzi-writer-data
                </a>
                , berasal dari fon Arphic <span className="muted small">(Arphic Public License;{" "}
                <a href={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/strokes/LICENSE-hanzi-arphic.txt`}>teks lisensi</a>)</span>
              </li>
              <li>Huruf Kiril cetak: disusun oleh Tutur.</li>
            </ul>
          </section>

          <section>
            <h2 style={{ marginBottom: 8 }}>Video</h2>
            <p className="muted" style={{ marginBottom: 12 }}>
              Video diputar langsung dari YouTube dan tetap milik kanalnya masing-masing.
            </p>
            <ul style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 6 }}>
              {languages.flatMap((l) =>
                l.videos.map((v) => (
                  <li key={v.id}>
                    <a href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noreferrer" lang="en">
                      {v.title}
                    </a>{" "}
                    <span className="muted small">(bahasa {l.name})</span>
                  </li>
                )),
              )}
            </ul>
          </section>

          <section>
            <h2 style={{ marginBottom: 8 }}>Ikana, pemandu Tutur</h2>
            <p className="muted" style={{ marginBottom: 12 }}>
              Ikana memakai model Live2D &ldquo;CuteMaidFishGirl&rdquo; karya animouto studio, dibeli dengan lisensi yang membolehkan
              pemakaiannya di situs ini. Karakter ini bukan karakter orisinal Tutur.
            </p>
            <ul style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 6 }}>
              <li>
                Desain karakter dan model Live2D oleh animouto studio, tanpa perubahan desain. Teksturnya hanya diperkecil agar cepat
                dimuat, dan potret ekspresi di situs ini diambil dari model yang sama.
              </li>
              <li>
                Suara Ikana: rekaman suara asli berbahasa Jepang dari{" "}
                <a href="https://amitaro.net/" target="_blank" rel="noreferrer">
                  あみたろの声素材工房
                </a>{" "}
                (音声素材：あみたろの声素材工房), dipakai sesuai{" "}
                <a href="https://amitaro.net/voice/voice_rule/" target="_blank" rel="noreferrer">
                  ketentuan pemakaiannya
                </a>
                . Rekaman hanya dipotong heningnya, diseimbangkan kerasnya, dan dikompres.
              </li>
              <li>
                Live2D Cubism Core, (C) Live2D Inc.,{" "}
                <a href="https://www.live2d.com/eula/live2d-proprietary-software-license-agreement_en.html" target="_blank" rel="noreferrer">
                  Live2D Proprietary Software License
                </a>
                .
              </li>
              <li>
                Ditampilkan dengan{" "}
                <a href="https://github.com/guansss/pixi-live2d-display" target="_blank" rel="noreferrer">
                  pixi-live2d-display
                </a>{" "}
                dan PixiJS, keduanya lisensi MIT.
              </li>
            </ul>
          </section>

          <section>
            <h2 style={{ marginBottom: 8 }}>Font, ikon, dan ilustrasi</h2>
            <ul style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 6 }}>
              <li>M PLUS Rounded 1c oleh M+ Fonts Project, SIL Open Font License.</li>
              <li>Nunito oleh Vernon Adams, Cyreal, dan Jacques Le Bailly, SIL Open Font License.</li>
              <li>Contoh huruf latihan menulis: Klee One oleh Fontworks (dipotong untuk kana dan kanji N5–N4), Sarabun oleh Cadson Demak, dan Noto Naskh Arabic oleh Google, semuanya SIL Open Font License.</li>
              <li>Ikon Lucide, lisensi ISC.</li>
              <li>
                Gambar kata bergambar di pelajaran:{" "}
                <a href="https://github.com/microsoft/fluentui-emoji" target="_blank" rel="noreferrer">
                  Fluent Emoji
                </a>{" "}
                oleh Microsoft, lisensi MIT (Copyright (c) Microsoft Corporation). Gambar 3D hanya diperkecil ke 160 px agar
                cepat dimuat.
              </li>
              <li>
                Langit pixel art di halaman umum, yang tampil sebelum pengunjung memilih bahasa, dibuat khusus untuk Tutur.
              </li>
              <li>
                Foto latar tiap bahasa (beranda, halaman bahasa, arena kartu, menu Ganti bahasa, dan slide fitur di halaman masuk) berasal dari{" "}
                <a href="https://pixabay.com/" target="_blank" rel="noreferrer">
                  Pixabay
                </a>
                , dipakai sesuai{" "}
                <a href="https://pixabay.com/service/license-summary/" target="_blank" rel="noreferrer">
                  Pixabay Content License
                </a>{" "}
                (bebas dipakai tanpa atribusi; kami tetap mencantumkannya). Semuanya foto asli, bukan gambar buatan AI. Foto hanya
                diperkecil dan dipotong agar cepat dimuat.
                <ul style={{ margin: "6px 0 0", paddingLeft: 20, display: "grid", gap: 4 }}>
                  {HOME_ART.map(([slug, judul, path]) => (
                    <li key={slug}>
                      <a href={`https://pixabay.com/photos/${path}/`} target="_blank" rel="noreferrer">
                        {judul}
                      </a>{" "}
                      <span className="muted small">(latar bahasa {languages.find((l) => l.slug === slug)?.name ?? slug})</span>
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </section>
        </div>
      </section>
    </>
  );
}
