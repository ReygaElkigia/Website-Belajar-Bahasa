# Tutur

Situs belajar bahasa dunia dari bahasa Indonesia: huruf, kosakata bersuara, frasa, kamus multibahasa, video, kuis, dan kartu hafalan berjadwal.

## Isi

- **12 bahasa**: Inggris, Jepang, Korea, Mandarin, Arab, Jerman, Prancis, Spanyol, Rusia, Italia, Thai, Hindi.
- **Huruf**: tabel hiragana/katakana, hangul, pinyin dan nada, hijaiyah, Kiril, aksara Thai, Dewanagari, dan pola bunyi untuk bahasa berhuruf Latin. Setiap huruf bisa diketuk untuk didengar.
- **16 unit per bahasa, A1 sampai B1**: 160 kosakata inti dan 59 frasa, dengan romanisasi, catatan pemakaian, suara, dan kuis penutup (pilih arti, pilih kata, tebak dari suara). Empat unit terakhir (Hobi, Perjalanan, Perasaan, Cerita) memakai kalimat yang lebih panjang: bentuk lampau, pengalaman, rencana, dan perbandingan.
- **Bacaan bertingkat** (`/bahasa/<slug>/bacaan/`): 22 cerita dan dialog dari A1 sampai C2 (tiga sampai empat per level untuk A1–B2) yang sama di semua bahasa, masing-masing ditaruh di jalur setelah unit yang cocok, ditulis ulang dalam tiap bahasa, dengan suara per kalimat, putar semua, terjemahan yang bisa dibuka per kalimat, dan soal pemahaman yang menunjuk kalimat jawabannya.
- **Belajar dari tontonan** (`/bahasa/<slug>/tonton/`): anime untuk Jepang, drakor untuk Korea, donghua untuk Mandarin, anime dubbing Spacetoon untuk Arab, multfilm untuk Rusia, lakorn untuk Thai, Bollywood untuk Hindi, dan kartun atau animasi untuk bahasa lain. Isinya adegan dialog orisinal bersuara dengan mode bayangan (shadowing), ungkapan khas beserta kuisnya, dan klip dari kanal YouTube resmi (dicek embeddable lewat oEmbed). Klip diputar dengan alat belajar: kecepatan 0,5×/0,75×, mundur 5 detik, ulangi bagian, dan jeda otomatis.
- **Tata bahasa dan latihannya**: 27–29 topik per bahasa dari A1 sampai C2 (331 topik), masing-masing dengan catatan, contoh bersuara, dan 6 soal latihan (isian, pilih kalimat yang benar, susun kalimat). Total 1.986 soal.
- **Kamus**: cari dalam bahasa apa pun (aksara asli atau romanisasi); setiap entri menampilkan 12 bahasa sekaligus. Kata di luar kamus diterjemahkan online (MyMemory) ke 40 bahasa.
- **Video**: video YouTube pilihan per bahasa, dimuat hanya saat diputar.
- **Latihan ujian resmi**: 59 ujian untuk 12 bahasa, dari level dasar sampai mahir: IELTS, PTE, TOEFL iBT 2026, JLPT N5–N1, TOPIK I–II, HSK 1 sampai 7-9, TOAFL dan CIMA A2–C1 (Arab), Goethe A1–C2, DELF/DALF A1–C2, DELE A1–C2, ТРКИ, CILS, CU-TFL Novice–Superior (Thai), dan latihan Hindi A1–C1 yang merujuk program Kendriya Hindi Sansthan. Info format bersumber dari situs penyelenggara resmi (tautan di tiap halaman); soal latihan ditulis sendiri meniru jenis tugas aslinya (True/False/Not Given, Re-order Paragraphs, Write from Dictation, soal ★ JLPT, i'rab TOAFL, pilihan ganda 3 opsi CIMA, dan lainnya). Data ada di `src/data/exams/`.
- **Kartu hafalan**: sistem Leitner 5 kotak; progres, runtunan hari, dan skor tersimpan di `localStorage`, tanpa akun.
- **Kalimat nyata**: sekitar 3.000 kalimat asli dari [Tatoeba](https://tatoeba.org) beserta terjemahan bahasa Indonesia, dipilih per unit sesuai kosakatanya. Tampil di setiap halaman unit dan punya halaman latihan sendiri (`/bahasa/<slug>/kalimat/`: susun kalimat dan dengar lalu pilih arti). Lihat [Kalimat nyata dari Tatoeba](#kalimat-nyata-dari-tatoeba).

## Kalimat nyata dari Tatoeba

Data ada di `public/kalimat/<slug>.json` (16–63 KB per bahasa) dan baru diunduh saat halaman unit atau latihan kalimat dibuka. Lisensi Tatoeba adalah CC BY 2.0 FR; setiap kalimat menautkan ke halamannya di Tatoeba, dan atribusinya ada di `/kredit/`.

Membangun ulang data (butuh Node, `bunzip2`, dan `tsc` dari `npm install`):

```bash
# 1. Ekspor kosakata dari src/data ke JSON
npx tsc src/data/index.ts --outDir .tmp/datajs --module commonjs --target es2022 --skipLibCheck --esModuleInterop --resolveJsonModule --rootDir src/data --ignoreConfig
node -e "const d=require('./.tmp/datajs/index.js');require('fs').writeFileSync('.tmp/vocab.json',JSON.stringify({units:d.units,concepts:d.concepts,phraseConcepts:d.phraseConcepts,languages:d.languages.map(l=>({slug:l.slug,tts:l.tts,code:l.code,vocab:l.vocab,phrases:l.phrases}))}))"
# 2. Unduh ekspor Tatoeba (±100 MB), lalu ekstrak
node scripts/tatoeba/fetch-tatoeba.mjs .tmp/tatoeba
(cd .tmp/tatoeba && bunzip2 -k *.bz2)
# Transkripsi untuk furigana dan pinyin
#   https://downloads.tatoeba.org/exports/per_language/{jpn,cmn}/{jpn,cmn}_transcriptions.tsv.bz2
# 3. Pilih kalimat per unit
node scripts/tatoeba/build-kalimat.mjs .tmp/tatoeba .tmp/vocab.json public/kalimat
# 4. Lengkapi unit yang kalimatnya kurang dari 3 dengan contoh tulisan Tutur
node scripts/tatoeba/tambah-kalimat.mjs
```

Contoh tulisan Tutur ada di `scripts/tatoeba/tambahan/<slug>.tsv` (`unit | kalimat | romanisasi | terjemahan`). Kalimat ini ditandai `src: "tutur"` dan tampil dengan label "Contoh Tutur · belum diperiksa penutur asli". Penutur asli yang ingin memeriksa cukup menyunting berkas TSV itu lalu menjalankan langkah 4 lagi.

Cara memilih: pasangan langsung Indonesia–bahasa sasaran diutamakan, lalu pasangan lewat kalimat bahasa Inggris. Kalimat disaring agar pendek (maks. 10 kata, atau 24 huruf untuk bahasa tanpa spasi), lalu dicocokkan dengan kosakata unit di kedua sisi (bahasa sasaran dan Indonesia). Bahasa Jepang memakai furigana dan bahasa Mandarin memakai pinyin dari transkripsi Tatoeba; romanisasi Korea (Revised Romanization) dan Rusia dibuat oleh `scripts/tatoeba/romanize.mjs`.

## Latar pixel art

Setiap dunia bahasa punya latar bergaya pixel art di `public/scenes/<id>.png` (192x80 piksel, 16 warna, sekitar 2 KB). Situs menampilkannya dengan `image-rendering: pixelated`, diam di semua halaman (tanpa parallax), sehingga tidak ada SVG pemandangan di HTML dan tidak ada kode yang berjalan saat digulir.

Gambar dibuat dari pemandangan SVG di `src/components/anime/Scene.tsx`. Setelah mengubah pemandangan atau tema:

```bash
npx tsc src/components/anime/Scene.tsx src/data/themes.ts --outDir .tmp/pixel --rootDir src --module commonjs --target es2022 --jsx react-jsx --skipLibCheck --esModuleInterop --ignoreConfig
node scripts/pixel/build-scenes.mjs        # PIXEL_W=240 PIXEL_COLORS=24 untuk lebih detail
```

## Suara

Tombol dengar mencoba tiga sumber berurutan:

1. **Indeks rekaman bawaan** (`public/audio/<kode-tts>.json`, satu berkas per bahasa yang baru diunduh saat bahasa itu dibuka): rekaman penutur asli dari Wikimedia Commons, terutama [Lingua Libre](https://lingualibre.org) dan berkas pelafalan gaya Wiktionary (`Ru-слово.ogg`, termasuk koleksi Shtooka). Diputar sebagai salinan MP3 dari Commons (4–5 kali lebih kecil dari WAV aslinya), dengan WAV sebagai cadangan. Jumlah rekaman per bahasa tercantum di halaman `/kredit/`.

   Membangun ulang (±30 menit, sopan terhadap batas laju API Commons; bisa dilanjutkan bila terputus):

   ```bash
   node scripts/audio/fetch-native-audio.mjs .tmp/audio-raw.json        # semua bahasa, atau tambahkan slug: ... jepang korea
   node scripts/audio/fetch-commons-catalog.mjs .tmp/audio-raw.json rusia arab korea thai hindi   # lengkapi dari seluruh kategori pelafalan
   node scripts/audio/fetch-tatoeba-audio.mjs .tmp/audio-raw.json thai  # kalimat beraudio Tatoeba yang sama persis dengan kosakata
   node scripts/audio/build-audio-index.mjs .tmp/audio-raw.json         # menulis public/audio/*.json dan src/data/audio-credits.json
   ```

   `fetch-native-audio.mjs` hanya mengecek 8 perekam Lingua Libre teratas. `fetch-commons-catalog.mjs` mendata seluruh kategori pelafalan suatu bahasa (puluhan ribu berkas untuk Rusia dan Arab), lalu mencocokkan kata dengan aturan ketat: ё harus sama, vokal dan syaddah rekaman Arab berharakat harus sesuai romanisasi, potongan akhiran ditolak, dan berkas Thai bernama Latin dicocokkan lewat deskripsinya. Untuk Korea dan Mandarin, berkas `Ko-kata.ogg` dan `Zh-kata.ogg` yang tidak masuk kategori mana pun ikut didata lewat awalan namanya; berkas Mandarin yang dinamai pinyin bernada (`Zh-fēijī.ogg`, koleksi Shtooka) dicocokkan dengan romanisasi kosakata. `build-audio-index.mjs` hanya menimpa bahasa yang ada di hasil-fetch; bahasa lain dibiarkan.

   `fetch-tatoeba-audio.mjs` mengambil kalimat Tatoeba beraudio berlisensi bebas (CC BY / CC0) yang isinya persis satu kosakata, misalnya "ไป" atau "ยินดีต้อนรับ"; URL-nya langsung ke `audio.tatoeba.org` (MP3).

   Cakupan saat ini dari 625 kata: Inggris 614, Jerman 610, Prancis 602, Rusia 565, Spanyol 545, Italia 495, Mandarin 443, Jepang 409, Arab 393, Korea 267, Hindi 265, Thai 88. Rekaman bebas di Commons sudah habis dicocokkan untuk semua bahasa kecuali Rusia, begitu pula Tatoeba kecuali untuk Inggris dan Rusia. Perekam Lingua Libre hanya dipakai untuk bahasa yang paling banyak mereka rekam, agar yang terdengar penutur asli; kata sisanya dibacakan suara perangkat. Daftar kata yang belum terekam, siap direkam lewat Lingua Libre, ada di [`docs/rekaman/`](docs/rekaman/README.md) (`node scripts/audio/missing-words.mjs` untuk membuat ulang).
2. **Pencarian dari peramban** (`src/lib/nativeAudio.ts`): untuk kata yang belum ada di indeks, peramban pengunjung mencari perekam Lingua Libre teratas dan nama file persisnya lewat API Commons, lalu menyimpan hasilnya di `localStorage`.
3. **Suara perangkat** (Web Speech API) bila rekaman tidak ada atau gagal dimuat.

Kata yang diputar dari rekaman asli diberi penanda "Penutur asli" yang menautkan ke berkas dan perekamnya. Atribusi lengkap ada di halaman `/kredit/` (lisensi CC BY-SA 4.0 atau CC BY 4.0 sesuai berkas).

## Aplikasi (PWA) dan offline

- `public/manifest.webmanifest` dan ikon di `public/icons/` (maskot Tuu) membuat Tutur bisa dipasang di layar utama.
- `public/sw.js`: kerangka aplikasi disimpan saat dipasang; halaman memakai jaringan dulu lalu cache; aset `_next` dan rekaman Wikimedia memakai cache dulu.
- `scripts/postbuild.mjs` (dijalankan oleh `npm run build`) memberi versi pada service worker dan menulis `out/offline-manifest.json`, daftar berkas per bahasa untuk tombol **Simpan untuk offline** di halaman bahasa.
- Pengingat: Tuu mengingatkan di dalam aplikasi bila ada kartu jatuh tempo; notifikasi harian otomatis memakai Periodic Background Sync (Chrome Android, aplikasi terpasang).

## Gamifikasi

XP, level, target harian, runtunan hari, dan 12 lencana (`src/data/gamify.ts`), disimpan di `localStorage`. Maskot **Tuu** (`src/components/mascot/`) adalah karakter orisinal yang bereaksi di kuis, latihan ujian, kartu hafalan, dan beranda.

## Jalur belajar (pelajaran singkat bergamifikasi)

- **Peta jalur** (`/bahasa/<slug>/jalur/`): setiap unit dipecah menjadi empat pelajaran (Kata baru I, Kata baru II, Frasa, Tantangan unit) yang terbuka berurutan di jalur berkelok. Node aktif bergoyang dan ditemani Tuu, node selesai diberi 1–3 bintang sesuai akurasi, dan cerita bacaan disisipkan setelah unit 12 dan 16.
- **Layar pelajaran** (`/bahasa/<slug>/pelajaran/?u=<unit>&l=<n>`): layar penuh dengan bilah progres, combo, dan hati. Ada tujuh jenis latihan: kata baru, pilih arti, pilih kata, dengar lalu pilih (dengan tombol pelan), pasangkan, ketik artinya (toleran salah ketik kecil), susun kalimat dari ubin dua arah (Intl.Segmenter untuk Jepang, Mandarin, Thai), dan ucapkan (pengenalan suara peramban, bisa dilewati). Soal yang salah diulang di akhir. Lembar umpan balik hijau/merah memutar jawaban benar.
- **Hati**: lima hati, berkurang saat salah, terisi satu per 30 menit atau lewat *Latihan isi hati*. Ada *Mode santai* tanpa batas hati.
- **Hadiah**: XP per pelajaran (bonus sempurna dan combo), bintang, efek suara sintetis (Web Audio, bisa dimatikan), konfeti, dan layar selesai berisi XP, akurasi, waktu, dan combo terbaik. Tantangan unit dengan akurasi minimal 70% menamatkan unit.

## Navigasi bahasa dan efek interaktif

- **Penanda bahasa aktif** di header: aksara, nama bahasa, dan cincin progres unit. Menunya berisi tombol lanjut ke unit berikutnya dan daftar 12 bahasa untuk berpindah. Di setiap halaman bahasa ada subnav yang menempel (Ringkasan, Huruf, Unit, Bacaan, Tonton) dengan nomor unit dan titik progres.
- **Transisi masuk dunia**: berpindah ke bahasa lain membuka lingkaran bertema dari titik klik, berisi pemandangan, partikel, aksara, dan nama bahasanya (`src/components/fx/WorldTransition.tsx`).
- **Lapisan efek** (`src/components/fx/FxLayer.tsx`): bilah progres scroll, kartu yang miring 3D dengan kilap, percikan saat tombol ditekan, ledakan bintang saat jawaban benar, jejak partikel bertema di atas pemandangan, konfeti untuk combo, skor bagus, naik level, lencana, dan target harian, serta angka statistik yang menghitung naik.
- Semua efek mati bila perangkat memakai pengaturan gerak minimal.

## Tuu, maskot pendamping

Tuu duduk di pojok layar di setiap halaman (`src/components/companion/`). Fitur lain cukup memanggil `tuu({...})` dari `src/lib/companion.ts`; Companion yang memutuskan reaksinya.

- **17 ekspresi** dengan gerakan sendiri: menyapa, senang, bersorak, terharu, bangga, malu, sedih, gugup, berpikir, fokus (ikat kepala saat ujian), kaget, mendengarkan, membaca, tertidur, pusing, dan lain-lain. Mata mengikuti kursor dan berkedip acak. Syalnya berganti warna mengikuti dunia bahasa.
- **Bereaksi pada**: halaman yang dibuka, jawaban kuis/bacaan/ujian/kartu (combo 3, 5, 10, 20 dan semangat setelah 3 salah), skor akhir, suara yang diputar, mode bayangan, mengetik di kamus, ganti tema, simpan offline, salin teks, koneksi putus/tersambung, naik level, lencana, setengah dan penuh target harian.
- **Waktu dan kebiasaan**: perkenalan saat kunjungan pertama, sapaan pagi sampai larut malam, sambutan setelah beberapa hari absen atau kembali ke tab, bosan setelah 45 detik diam lalu tertidur, pengingat istirahat setelah 25 menit, pengingat kartu jatuh tempo dan runtunan sore hari.
- **Interaksi**: ketuk untuk tips atau fakta unik bahasa, ketuk cepat lima kali membuatnya pusing, seret ke kiri/kanan, menu untuk mode tenang dan menyembunyikan. Pengaturan juga ada di halaman Progres dan `/tuu/`.
- Menghormati `prefers-reduced-motion`, punya `aria-live`, bisa dipakai dengan papan ketik.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # hasil statis di folder out/
```

Hasil `out/` adalah HTML statis yang bisa diunggah ke GitHub Pages, Netlify, Vercel, atau hosting apa pun.

## Struktur

- `DESIGN.md`: arah desain, token warna, tipografi, dan aturan komponen.
- `src/data/curriculum.ts`: unit, konsep kosakata, dan frasa (dipakai bersama semua bahasa).
- `src/data/readings.ts` dan `readingTexts.ts`: cerita bertingkat (kalimat Indonesia dan soal di file pertama, teks tiap bahasa di file kedua). Cerita A1–B2 tambahan ada di `readingsBasic.ts` dan `readingTextsBasic/<bahasa>.ts`; periksa dengan `node scripts/check-readings.mjs`.
- `src/data/grammarB1.ts`: catatan tata bahasa A2–B1.
- `src/data/grammarDrills/<bahasa>.ts`: topik tambahan A1–A2 dan soal latihan tata bahasa, satu baris per soal (format di `parse.ts`). Periksa dengan `node scripts/check-grammar.mjs`.
- `src/data/exams/`: ujian per keluarga (level lanjutan didaftarkan di peta `after` pada `index.ts`). Periksa kunci jawaban, opsi kembar, dan batas kata model jawaban dengan:

  ```bash
  npx tsc src/data/exams/index.ts --outDir .tmp/exams --rootDir src --module commonjs --target es2022 --skipLibCheck --esModuleInterop --ignoreConfig
  node scripts/check-exams.mjs            # atau awalan id: cima cu-tfl hindi
  ```
- `src/data/media.ts`: adegan, ungkapan, dan klip resmi untuk halaman Tonton.
- `src/data/languages/*.ts`: satu berkas per bahasa, dalam format baris `kunci | kata | romanisasi | catatan` agar mudah diperiksa penutur asli.
- `src/app/`: halaman (Next.js App Router, ekspor statis).
- `src/components/`: komponen antarmuka; `src/lib/`: suara dan penyimpanan progres.

## Menambah bahasa

1. Salin salah satu berkas di `src/data/languages/`, isi semua kunci kosakata dan frasa.
2. Daftarkan di `src/data/index.ts`.
3. Jalankan `npm run dev`; konsol memperingatkan bila ada kunci yang belum diterjemahkan.

## Deploy ke GitHub Pages

Workflow `.github/workflows/deploy.yml` membangun dan menerbitkan situs setiap ada push ke `main`.

1. Di GitHub, buka **Settings → Pages**, lalu pada **Build and deployment → Source** pilih **GitHub Actions**.
2. Gabungkan perubahan ke `main`. Situs akan tersedia di `https://<pengguna>.github.io/<nama-repo>/`.

Untuk Vercel atau Netlify, cukup impor repo; tidak perlu mengisi `NEXT_PUBLIC_BASE_PATH`.
