# Daftar kata untuk direkam

Tombol dengar Tutur memutar rekaman penutur asli dari Wikimedia Commons (terutama Lingua Libre) dan Tatoeba. Kata yang belum punya rekaman dibacakan suara perangkat. Rekaman bebas yang sudah ada di Commons dan Tatoeba sudah dicocokkan semua, jadi cara menambah rekaman adalah merekam kata yang masih kurang.

Berkas di folder ini dibuat ulang dengan `node scripts/audio/missing-words.mjs`. Kolom *Belum* menghitung kata unik: kata yang sama untuk beberapa arti cukup direkam sekali, dan potongan kata (misalnya اتصل بـ) tidak dimasukkan.

| Bahasa | Kata | Sudah direkam | Belum | Daftar |
|---|---:|---:|---:|---|
| Thai | 625 | 88 | 530 | [thai.md](thai.md) |
| Hindi | 625 | 265 | 357 | [hindi.md](hindi.md) |
| Korea | 625 | 267 | 352 | [korea.md](korea.md) |
| Arab | 625 | 393 | 228 | [arab.md](arab.md) |
| Jepang | 625 | 409 | 214 | [jepang.md](jepang.md) |
| Jerman | 625 | 426 | 197 | [jerman.md](jerman.md) |
| Italia | 625 | 438 | 187 | [italia.md](italia.md) |
| Mandarin | 625 | 443 | 180 | [mandarin.md](mandarin.md) |
| Spanyol | 625 | 488 | 136 | [spanyol.md](spanyol.md) |
| Inggris | 625 | 535 | 90 | [inggris.md](inggris.md) |
| Prancis | 625 | 537 | 87 | [prancis.md](prancis.md) |
| Rusia | 625 | 565 | 59 | [rusia.md](rusia.md) |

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
