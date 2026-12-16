import type { CoachFile } from "./types";

/** Trik guru les bahasa Jerman. */
const data: CoachFile = {
  intro: {
    "Tiga jenis kelamin: der, die, das": {
      analogy:
        "Bayangkan tiap kata benda Jerman memakai seragam warna: der biru, die merah, das hijau. Warnanya tidak bisa ditebak dari arti, jadi hafalkan kata bendanya sekalian dengan seragamnya.",
      formula: "der/die/das + Kata Benda",
      steps: [
        "Hafalkan kata baru lengkap dengan artikelnya: der Tisch, bukan Tisch.",
        "Beri warna di catatanmu: der biru, die merah, das hijau.",
        "Ulang dalam kalimat: Das Buch ist neu.",
      ],
      parse: `Das Buch : S : das untuk netral / ist neu : P => Buku itu : S / baru : P
Die Lampe : S : die untuk feminin / ist alt : P => Lampu itu : S / tua : P`,
    },
    "Kata kerja di posisi kedua": {
      analogy:
        "Anggap kalimat Jerman seperti deretan kursi, dan kursi nomor dua selalu dipesan kata kerja. Siapa pun yang duduk di kursi pertama, subjeknya harus mengalah dan geser ke belakang.",
      formula: "K + P + S + O",
      steps: [
        "Susun dulu: Ich trinke Kaffee.",
        "Mau mulai dengan Heute? Taruh di kursi pertama.",
        "Kata kerja tetap di kursi kedua: Heute trinke.",
        "Subjeknya geser ke belakang kata kerja: Heute trinke ich Kaffee.",
      ],
      parse: `Heute : K : posisi 1 / trinke : P : selalu posisi 2 / ich : S / Kaffee : O => Hari ini : K / saya : S / minum : P / kopi : O`,
    },
    "Kata kerja berubah menurut pelaku": {
      analogy:
        "Akhiran kata kerja Jerman mirip nada dering yang beda untuk tiap kontak: -e untuk ich, -st untuk du, -t untuk er, sie, es. Dengar akhirannya, kamu langsung tahu siapa pelakunya.",
      formula: "batang + -e/-st/-t",
      steps: [
        "Ambil kata kerjanya: trinken.",
        "Buang -en, tersisa batangnya: trink.",
        "Tempel akhiran sesuai pelaku: ich trinke, du trinkst, er trinkt.",
      ],
      parse: `Du : S / trinkst : P : -st untuk du / Wasser : O => Kamu : S / minum : P / air : O
Er : S / trinkt : P : -t untuk er / Kaffee : O => Dia : S / minum : P / kopi : O`,
    },
    "Sie dan du": {
      analogy:
        "Seperti memilih 'Anda' untuk petugas di loket bank dan 'kamu' untuk teman sekelas. Sie selalu ditulis kapital, karena sie kecil artinya dia atau mereka.",
      formula: "Sie + kata kerja-en",
      steps: [
        "Belum akrab atau situasi resmi? Pakai Sie, selalu kapital.",
        "Teman, keluarga, anak-anak? Pakai du.",
        "Sesuaikan kata kerjanya: Sie kommen, du kommst.",
      ],
      parse: `Sie : S : Anda, selalu kapital / kommen : P : -en untuk Sie / aus Indonesien : K => Anda : S / berasal : P / dari Indonesia : K
Du : S / kommst : P : -st untuk du / aus Indonesien : K => Kamu : S / berasal : P / dari Indonesia : K`,
    },
  },
  topics: {
    "Tiga gender kata benda": {
      analogy:
        "Anggap der, die, das seperti tiga rak di lemari, dan tiap kata benda punya rak tetapnya sendiri. Akhiran kata bisa jadi petunjuk: -ung masuk rak die, -chen masuk rak das.",
      formula: "der/die/das + Kata Benda",
      steps: [
        "Hafalkan artikelnya bersama katanya: die Lampe.",
        "Lihat akhirannya: -ung selalu die, -chen selalu das.",
        "Jangan tebak dari arti: das Mädchen itu netral.",
      ],
      parse: `Das Mädchen : S : netral karena -chen / liest : P / ein Buch : O => Anak perempuan itu : S / membaca : P / buku : O`,
    },
    "Kata benda selalu berhuruf kapital": {
      analogy:
        "Huruf kapital di bahasa Jerman itu seperti stabilo kuning di buku catatan. Semua kata benda ditandai, jadi sekali lirik kamu langsung tahu mana bendanya.",
      formula: "ein + großes + Haus",
      steps: [
        "Cari semua kata benda di kalimat, termasuk nama hari seperti Sonntag.",
        "Beri huruf kapital di awalnya, di mana pun letaknya.",
        "Kata sifat dan kata kerja tetap huruf kecil: ein großes Haus.",
      ],
      parse: `Ich : S / trinke : P / Kaffee : O : kata benda, jadi kapital / im Haus : K : Haus juga kapital => Saya : S / minum : P / kopi : O / di rumah : K`,
    },
    "Kata kerja di posisi kedua": {
      analogy:
        "Seperti nomor punggung pemain bola, kata kerja Jerman selalu memakai nomor 2. Frasa panjang seperti Nach dem Essen tetap dihitung satu pemain.",
      formula: "K + P + S + O",
      steps: [
        "Hitung unsurnya, bukan katanya: Nach dem Essen itu satu unsur.",
        "Unsur kedua selalu kata kerja.",
        "Unsur pertama bukan subjek? Subjeknya pindah ke belakang kata kerja.",
      ],
      parse: `Ich : S / lerne : P / heute : K / Deutsch : O => Saya : S / belajar : P / bahasa Jerman : O / hari ini : K
Heute : K / lerne : P : tetap posisi 2 / ich : S / Deutsch : O => Hari ini : K / saya : S / belajar : P / bahasa Jerman : O`,
    },
    "Konjugasi menurut subjek": {
      analogy:
        "Kata kerja Jerman seperti kunci duplikat: batangnya sama, tapi ujungnya dikikir beda untuk tiap pintu. Batang lern- tetap, ujungnya bisa -e, -st, -t, atau -en.",
      formula: "batang + akhiran",
      steps: [
        "Ambil infinitifnya: lernen. Buang -en, jadi lern.",
        "Tempel akhiran: ich -e, du -st, er/sie/es -t, wir -en, ihr -t, sie/Sie -en.",
        "Batangnya berakhir -t atau -d? Sisipkan -e-: er arbeitet.",
      ],
      parse: `Wir : S / lernen : P : -en untuk wir / Deutsch : O => Kami : S / belajar : P / bahasa Jerman : O
Er : S / arbeitet : P : -e- disisipkan sebelum -t / heute : K => Dia : S / bekerja : P / hari ini : K`,
    },
    "du dan Sie": {
      analogy:
        "Mirip memilih gaya bicara di grup WhatsApp: di grup keluarga kamu santai, di grup kantor kamu sopan. Du untuk yang akrab, Sie untuk Herr Schmidt dan Frau Müller.",
      formula: "P + Sie/du + K",
      steps: [
        "Orang asing, atasan, situasi resmi? Pakai Sie.",
        "Teman dan keluarga? Pakai du.",
        "Sie memakai kata kerja -en (Kommen Sie?), du memakai -st (Kommst du?).",
        "Tulis Sie dengan kapital, karena sie kecil artinya dia atau mereka.",
      ],
      parse: `Kommen : P : -en untuk Sie / Sie : S / aus Berlin? : K => Apakah Anda : S / berasal : P / dari Berlin? : K
Kommst : P : -st untuk du / du : S / aus Berlin? : K => Apakah kamu : S / berasal : P / dari Berlin? : K`,
    },
    "Kata ganti milik: mein, dein, sein, ihr": {
      analogy:
        "Anggap sein dan ihr seperti stiker nama pemilik: sein untuk milik laki-laki, ihr untuk milik perempuan. Stikernya dapat tambahan -e kalau bendanya feminin atau jamak.",
      formula: "mein/meine + Kata Benda",
      steps: [
        "Tentukan pemiliknya: saya mein, kamu dein, dia laki-laki sein, dia perempuan ihr.",
        "Bendanya feminin atau jamak? Tambah -e: meine Mutter.",
        "Taruh di depan kata benda, bukan di belakang seperti 'ibu saya'.",
      ],
      parse: `Das : S / ist : P / meine Schwester : Pel : -e karena Schwester feminin => Ini : S / (adalah) : P / saudara perempuan saya : Pel
Lisa und ihr Mann : S : ihr karena milik Lisa / wohnen : P / in Köln : K => Lisa dan suaminya : S / tinggal : P / di Köln : K`,
    },
    "Akusatif: einen dan den untuk objek": {
      analogy:
        "Artikel maskulin itu seperti pemain yang ganti kostum saat jadi objek: der jadi den, ein jadi einen. Artikel feminin, netral, dan jamak tetap pakai kostum yang sama.",
      formula: "S + P + einen/den + Kata Benda",
      steps: [
        "Cari objeknya: apa yang diminta atau dipesan?",
        "Objeknya maskulin? Ganti der jadi den, ein jadi einen.",
        "Feminin, netral, atau jamak? Biarkan saja: die Suppe tetap die.",
      ],
      parse: `Ich : S / möchte : P / einen Tee : O : der Tee jadi einen Tee => Saya : S / mau : P / teh : O
Wir : S / nehmen : P / den Fisch und die Suppe : O : den maskulin, die tetap => Kami : S / pesan : P / ikan dan supnya : O`,
    },
    "Keterangan waktu: um, am, im": {
      analogy:
        "Pakai patokan ukuran: um untuk titik jam yang kecil, am untuk satu hari, im untuk bulan atau musim yang panjang. Mirip at, on, in di bahasa Inggris, tapi pasangannya beda.",
      formula: "um/am/im + waktu",
      steps: [
        "Jam? Pakai um: um neun Uhr.",
        "Hari atau bagian hari? Pakai am: am Samstag, am Abend.",
        "Bulan atau musim? Pakai im: im Juli, im Sommer.",
        "Kalimat diawali waktu? Kata kerja tetap di posisi kedua.",
      ],
      parse: `Der Kurs : S / beginnt : P / um neun Uhr : K : um untuk jam => Kursusnya : S / mulai : P / pukul sembilan : K
Im Juli : K : im untuk bulan / fahren : P / wir : S / nach Bali : K => Pada bulan Juli : K / kami : S / pergi : P / ke Bali : K`,
    },
    "Imperatif untuk Sie dan du": {
      analogy:
        "Perintah dengan Sie itu seperti petunjuk sopan dari petugas stasiun: kata kerja dulu, lalu Sie. Ke teman cukup batang katanya saja, seperti bilang 'Jalan!' tanpa basa-basi.",
      formula: "P + Sie + K",
      steps: [
        "Sopan: kata kerja infinitif di depan, lalu Sie: Gehen Sie.",
        "Ke teman: ambil batangnya tanpa du dan tanpa -st: Geh!",
        "Kata kerja yang berubah e jadi i ikut berubah: nehmen jadi nimm.",
        "Jangan buang Sie: Gehen geradeaus! itu salah.",
      ],
      parse: `Gehen : P / Sie : S : Sie wajib ada / geradeaus : K => (Anda) : S : tidak diucapkan / jalan : P / lurus : K
Nimm : P : nehmen jadi nimm / die zweite Straße : O => (Kamu) : S : tidak diucapkan / ambil : P / jalan kedua : O`,
    },
    "Datif setelah mit, zu, nach, bei": {
      analogy:
        "Anggap mit, zu, nach, dan bei seperti gerbang tol yang menukar tiket: setelah lewat, der dan das jadi dem, die jadi der. Bahkan zu dem dipadatkan jadi zum.",
      formula: "mit/zu + dem/der + Kata Benda",
      steps: [
        "Ada mit, zu, nach, bei, von, atau aus? Pakai datif.",
        "der dan das jadi dem, die jadi der.",
        "Singkat: zu dem jadi zum, zu der jadi zur.",
        "Kota dan negara pakai nach, tempat lain pakai zu.",
      ],
      parse: `Ich : S / fahre : P / mit dem Zug : K : der Zug jadi dem Zug / nach Hamburg : K => Saya : S / pergi : P / naik kereta : K / ke Hamburg : K
Sie : S / fährt : P / mit der U-Bahn : K : die jadi der / zur Arbeit : K : zu der jadi zur => Dia : S / pergi : P / naik kereta bawah tanah : K / ke tempat kerja : K`,
    },
    "Negasi: nicht dan kein": {
      analogy:
        "Bayangkan kamu punya dua penghapus. Kein menghapus benda tanpa artikel atau yang pakai ein, nicht menghapus sisanya: kata kerja, kata sifat, atau benda dengan der, die, das.",
      formula: "kein + Kata Benda",
      steps: [
        "Bendanya tanpa artikel atau pakai ein? Pakai kein.",
        "Akhiran kein ikut ein: keine Milch, keinen Hund.",
        "Menyangkal kata sifat atau kata kerja? Pakai nicht: nicht teuer.",
      ],
      parse: `Das : S / ist nicht teuer : P : nicht untuk kata sifat => Itu : S / tidak mahal : P
Wir : S / haben : P / keine Tomaten : O : kein untuk benda / mehr : K => Kami : S / tidak punya : P / tomat : O / lagi : K`,
    },
    "Kata kerja terpisah: aufstehen, einkaufen": {
      analogy:
        "Kata kerja terpisah itu seperti pulpen bertutup: waktu dipakai, tutupnya dilepas dan ditaruh di ujung meja. Stehe tetap di posisi kedua, auf menunggu di akhir kalimat.",
      formula: "S + P + K + awalan",
      steps: [
        "Pisahkan awalannya: auf|stehen.",
        "Bagian stehen dikonjugasi di posisi kedua: ich stehe.",
        "Awalan auf pindah ke akhir kalimat.",
        "Ada kata kerja modal? Kata kerjanya utuh di akhir: Ich muss früh aufstehen.",
      ],
      parse: `Ich : S / stehe : P / jeden Tag : K / um sechs Uhr : K / auf : P : awalan dari aufstehen => Saya : S / bangun : P / setiap hari : K / pukul enam : K`,
    },
    "Kata kerja modal: können, wollen, möchten": {
      analogy:
        "Kata kerja modal itu seperti sopir yang duduk di depan dan ikut menyesuaikan penumpang. Kata kerja utama jadi penumpang yang duduk diam di bangku paling belakang, tetap dalam bentuk infinitif.",
      formula: "S + modal + O + infinitif",
      steps: [
        "Taruh kata kerja modal di posisi kedua dan konjugasikan: ich kann.",
        "Ingat, bentuk ich dan er sama: ich kann, er kann.",
        "Kata kerja utama tetap infinitif di akhir: spielen.",
      ],
      parse: `Ich : S / kann : P : modal di posisi 2 / ein bisschen : K / Gitarre : O / spielen : P : infinitif di akhir => Saya : S / bisa : P / sedikit : K / bermain : P / gitar : O`,
    },
  },
};

export default data;
