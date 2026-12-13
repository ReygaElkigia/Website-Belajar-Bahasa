# Daftar kata untuk direkam

Tombol dengar Tutur memutar rekaman penutur asli dari Wikimedia Commons (terutama Lingua Libre) dan Tatoeba. Kata yang belum punya rekaman dibacakan suara perangkat. Rekaman bebas yang sudah ada di Commons dan Tatoeba sudah dicocokkan semua, jadi cara menambah rekaman adalah merekam kata yang masih kurang.

Berkas di folder ini dibuat ulang dengan `node scripts/audio/missing-words.mjs`. Kolom *Belum* menghitung kata unik: kata yang sama untuk beberapa arti cukup direkam sekali, dan potongan kata (misalnya اتصل بـ) tidak dimasukkan.

| Bahasa | Kata | Sudah direkam | Belum | Daftar |
|---|---:|---:|---:|---|
| Thai | 785 | 74 | 703 | [thai.md](thai.md) |
| Hindi | 785 | 273 | 508 | [hindi.md](hindi.md) |
| Korea | 785 | 275 | 503 | [korea.md](korea.md) |
| Arab | 785 | 393 | 387 | [arab.md](arab.md) |
| Jepang | 785 | 407 | 375 | [jepang.md](jepang.md) |
| Mandarin | 785 | 424 | 356 | [mandarin.md](mandarin.md) |
| Italia | 785 | 495 | 289 | [italia.md](italia.md) |
| Spanyol | 785 | 545 | 240 | [spanyol.md](spanyol.md) |
| Rusia | 785 | 561 | 223 | [rusia.md](rusia.md) |
| Prancis | 785 | 602 | 183 | [prancis.md](prancis.md) |
| Jerman | 785 | 610 | 174 | [jerman.md](jerman.md) |
| Inggris | 785 | 614 | 171 | [inggris.md](inggris.md) |

## Cara merekam lewat Lingua Libre

1. Perekam sebaiknya penutur asli bahasa tersebut. Rekaman diunggah ke Wikimedia Commons atas nama perekam, jadi perlu akun Wikimedia.
2. Buat halaman daftar di Commons dengan nama yang tertulis di berkas bahasa (misalnya `Commons:Lingua Libre/List/ara/Tutur`), lalu tempel blok `wikitext` dari berkas itu. Formatnya mengikuti daftar Lingua Libre lain: templat `{{Lingua Libre list}}`, satu kata per baris berawalan `#`, dikelompokkan per 100 kata.
3. Buka [lingualibre.org](https://lingualibre.org), pilih **Record**, masuk dengan akun Wikimedia, pilih bahasa dan profil penutur, lalu muat daftar tadi dan rekam kata demi kata.
4. Pilih lisensi bebas. Tutur hanya memakai rekaman CC0, CC BY, atau CC BY-SA (bawaan Lingua Libre: CC BY-SA 4.0).
5. Rekam kata persis seperti tertulis. Untuk bahasa Arab, harakat yang ada di daftar ikut dibaca; rekaman berharakat hanya dipakai bila vokalnya sesuai romanisasi Tutur.

## Setelah rekaman muncul di Commons

Hapus cache kategori bahasa itu supaya didata ulang, lalu jalankan skrip rekaman seperti biasa (lihat bagian audio di README utama):

```bash
rm .tmp/commons-arab.json
node scripts/audio/fetch-commons-catalog.mjs .tmp/audio-raw.json arab
node scripts/audio/build-audio-index.mjs .tmp/audio-raw.json
node scripts/audio/missing-words.mjs
```
