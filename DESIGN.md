# Tutur — DESIGN.md

Tutur adalah situs belajar bahasa dunia untuk penutur bahasa Indonesia:
huruf, kosakata, frasa, kamus, video, latihan, dan latihan ujian resmi.

## Arah desain: malam biru

Antarmuka memakai bidang datar biru laut malam, sudut tajam, potongan miring,
dan huruf miring yang berat, terinspirasi menu gim RPG Jepang modern tetapi
digambar sendiri: tidak ada logo, karakter, tata letak, atau aset gim lain.
Aturannya ada di `src/app/malam.css`, yang dimuat paling akhir.

- Navigasi dan kartu judul selalu "malam" di kedua tema. Isi pelajaran memakai
  bidang terang, atau gelap bila pengguna memilihnya, supaya nyaman dibaca lama.
- Biru (`--pen`) dipakai untuk semua tombol dan tautan. Warna tiap bahasa
  (`--accent`, `--pop`) hanya pita kecil: tepi kartu judul dan irisan di
  belakang menu yang aktif.
- Setiap bahasa tetap punya "dunia" sendiri: foto, nama tema, dan partikelnya.
- Aksara yang dipelajari selalu tegak, tidak pernah dimiringkan.

## Tema per bahasa (`src/data/themes.ts`)

| Bahasa   | Tema                 | Pemandangan                          | Partikel        |
|----------|----------------------|--------------------------------------|-----------------|
| default  | Langit Tutur         | Bukit, kota kecil, tiang listrik     | (awan)          |
| Inggris  | Senja London         | Menara jam, jembatan, sungai         | gerimis         |
| Jepang   | Sakura Senja         | Gunung bersalju, pagoda, torii       | kelopak sakura  |
| Korea    | Malam Seoul          | Menara di bukit, jendela kota        | kunang-kunang   |
| Mandarin | Festival Lentera     | Pagoda bertingkat, atap melengkung   | lentera terbang |
| Arab     | Malam Gurun          | Masjid, menara, bulan sabit, bukit   | bintang         |
| Jerman   | Kastil Hutan         | Kastil, hutan pinus, pegunungan      | daun            |
| Prancis  | Pagi Paris           | Menara besi, atap mansard pastel     | gelembung       |
| Spanyol  | Sore Fiesta          | Kincir angin berputar di bukit       | konfeti         |
| Rusia    | Musim Dingin         | Kubah bawang warna-warni, pinus salju| salju           |
| Italia   | Musim Panas Venesia  | Menara lonceng, lengkungan, gondola  | kilau cahaya    |
| Thai     | Kuil Emas            | Prang kuil, pohon palem              | kelopak teratai |
| Hindi    | Festival Warna       | Kubah putih, menara, palem           | serbuk warna    |

Setiap tema menetapkan: 3 warna langit, matahari/bulan, warna lapisan jauh/
tengah/dekat, `accent` (terang) dan `accentDark` (mode gelap), serta `pop`.
## Warna dasar

| Token      | Terang    | Malam / gelap | Peran |
|------------|-----------|---------------|-------|
| `--paper`  | `#EAF4FF` | `#020A26`     | Latar halaman dengan pita cahaya miring |
| `--sheet`  | `#FFFFFF` | `#071B52`     | Panel dan kartu |
| `--ink`    | `#06194D` | `#F0F8FF`     | Teks utama |
| `--ink-2`  | `#3B5288` | `#A9C8F2`     | Teks sekunder |
| `--stroke` | `#0A2F8F` | `#2A63CF`     | Garis bidang |
| `--bayang` | `#A5D3FF` | `#0B3AA6`     | Bidang geser di belakang panel (`--hard`) |
| `--pen`    | `#0B50E0` | `#5AD7FF`     | Tombol, tautan, fokus |

Teks di atas `--pen` memakai `--on-pen`, bukan putih langsung, karena di tema
gelap `--pen` berwarna muda.

## Tipografi

- **Nunito** miring 900: judul halaman, menu, tombol, dan angka besar.
- **Nunito** tegak: teks dan antarmuka.
- Aksara lain memakai font sistem lewat `:lang()`.

## Bentuk

- Sudut: `--r-1`, `--r-2`, `--r-pill` (3 sampai 4px). Jangan menulis radius langsung.
- Tombol: jajar genjang lewat `clip-path`; warna menyapu dari kiri saat hover.
  Garis fokus digambar di dalam tombol karena bagian luarnya terpotong.
- Kemiringan semua bidang: `--miring` (-12 derajat).

## Gerak (fluid)

- Hero beranda: sapaan berganti tiap ~4 detik; pemandangan memudar silang
  ke dunia bahasa berikutnya.
- Parallax: lapisan pemandangan bergeser mengikuti kursor dan scroll.
- Partikel CSS per tema; kincir angin berputar; bintang berkelip; awan hanyut.
- Sapuan tiga bilah miring saat pindah halaman (`components/fx/Sapuan.tsx`).
- Transisi halaman (`app/template.tsx`) dan kemunculan saat scroll
  (`animation-timeline: view()`, hanya di peramban yang mendukung).
- Umpan balik: jawaban benar "pop", jawaban salah bergetar, tombol dengar berdenyut.
- Semua gerak dekoratif dimatikan saat `prefers-reduced-motion: reduce`.
