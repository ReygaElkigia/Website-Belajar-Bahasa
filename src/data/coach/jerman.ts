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

    // A2–B1
    "Perfekt untuk bercerita": {
      analogy:
        "Perfekt itu seperti roti lapis: haben atau sein jadi roti atas di posisi kedua, Partizip II jadi roti bawah di akhir kalimat, dan isi ceritanya diapit di tengah.",
      formula: "S + haben/sein + O + Partizip II",
      steps: [
        "Pilih kata kerja bantunya: kebanyakan haben, gerak dan perubahan keadaan pakai sein.",
        "Taruh haben atau sein di posisi kedua dan konjugasikan.",
        "Bentuk Partizip II: ge- + batang + -t (gearbeitet), yang tak beraturan sering -en (gesehen).",
        "Taruh Partizip II di akhir kalimat.",
      ],
      parse: `Ich : S / habe : P : posisi 2 / einen Film : O / gesehen : P : Partizip II di akhir => Saya : S / menonton : P / film : O
Wir : S / sind : P : sein untuk gerak / nach Berlin : K / gefahren : P => Kami : S / pergi : P / ke Berlin : K`,
    },
    "Masa depan: Präsens atau werden": {
      analogy:
        "Mirip bahasa Indonesia: 'Besok saya ke Bandung' sudah jelas masa depan tanpa kata 'akan'. Bahasa Jerman juga cukup pakai Präsens + keterangan waktu. werden seperti stabilo untuk rencana yang ditekankan atau dugaan.",
      formula: "S + werden + K + infinitif",
      steps: [
        "Ada keterangan waktu seperti morgen? Präsens sudah cukup.",
        "Mau menekankan rencana atau menduga? Pakai werden di posisi kedua: ich werde, du wirst, er wird.",
        "Kata kerja utama tetap infinitif di akhir kalimat.",
        "Jangan konjugasi kata kerja utama setelah werden.",
      ],
      parse: `Morgen : K / fahre : P : Präsens sudah cukup / ich : S / nach München : K => Besok : K / saya : S / pergi : P / ke München : K
Nächstes Jahr : K / werde : P : werde untuk ich / ich : S / in Deutschland : K / studieren : P : infinitif di akhir => Tahun depan : K / saya : S / akan kuliah : P / di Jerman : K`,
    },
    "Perbandingan: -er als dan am -sten": {
      analogy:
        "Bahasa Jerman tidak menambah kata 'lebih', tapi memberi kata sifat ekor -er, seperti naik satu anak tangga. Puncak tangganya am …-sten, dan als jadi kata 'daripada'.",
      formula: "S + ist + sifat-er + als + K",
      steps: [
        "Lebih? Tambah -er ke kata sifat: schnell jadi schneller.",
        "Kata sifat pendek sering dapat umlaut: alt jadi älter.",
        "'Daripada' itu als, bukan wie. Wie dipakai untuk so … wie (sama …-nya).",
        "Paling? Pakai am …-sten: am schönsten. gut jadi besser, lalu am besten.",
      ],
      parse: `Der Zug : S / ist schneller : P : schnell + -er / als der Bus : K : als = daripada => Kereta : S / lebih cepat : P / daripada bus : K
Mein Bruder : S / ist älter : P : alt jadi älter / als ich : K => Saudara laki-laki saya : S / lebih tua : P / daripada saya : K`,
    },
    "Anak kalimat: weil, dass, wenn": {
      analogy:
        "Weil, dass, dan wenn itu seperti tukang parkir yang menyuruh kata kerja mundur sampai ujung barisan. Begitu kata penghubung ini muncul, kata kerjanya parkir di akhir anak kalimat.",
      formula: "weil + S + K + P",
      steps: [
        "Temukan kata penghubungnya: weil, dass, atau wenn.",
        "Pasang koma sebelum anak kalimat.",
        "Pindahkan kata kerja yang dikonjugasi ke akhir anak kalimat: weil ich … studieren möchte.",
        "Anak kalimat di depan? Kalimat induk langsung mulai dengan kata kerja: Wenn es regnet, bleibe ich.",
      ],
      parse: `Wenn es regnet : K : anak kalimat, regnet di akhir / bleibe : P : langsung kata kerja / ich : S / zu Hause : K => Kalau hujan : K / saya : S / tinggal : P / di rumah : K
Ich : S / glaube : P / dass er heute nicht kommt : O : anak kalimat sebagai objek => Saya : S / rasa : P / dia hari ini tidak datang : O`,
    },

    // B2
    "Passiv: werden, Zustandspassiv, dan Passiv dengan modal": {
      analogy:
        "Bayangkan dua foto sebuah toko. werden + Partizip II itu foto saat pintunya sedang ditutup, prosesnya. sein + Partizip II itu foto sesudahnya: tokonya sudah tutup, keadaannya.",
      formula: "S + wird + K + Partizip II",
      steps: [
        "Proses atau keadaan? Proses pakai werden, keadaan hasilnya pakai sein.",
        "Taruh wird atau ist di posisi kedua, Partizip II di akhir.",
        "Ada modal? Akhiri dengan Partizip II + werden: muss unterschrieben werden.",
        "Mau menyebut pelakunya? Pakai von + datif.",
      ],
      parse: `Die Brücke : S / wird : P : proses / gerade : K / repariert : P : Partizip II di akhir => Jembatan itu : S / sedang diperbaiki : P
Der Vertrag : S / muss : P / bis Freitag : K / unterschrieben werden : P : Partizip II + werden => Kontrak itu : S / harus ditandatangani : P / paling lambat Jumat : K`,
    },
    "Konjunktiv II untuk pengandaian dan kesopanan": {
      analogy:
        "Konjunktiv II itu seperti mode melamun: 'seandainya aku punya waktu…'. Kata kerjanya pakai kostum khusus, würde, hätte, wäre, tanda bahwa ini cuma andai-andai. Kostum yang sama juga membuat permintaan terdengar halus.",
      formula: "Wenn + S + O + hätte, würde + S + O + infinitif",
      steps: [
        "Hal yang tidak nyata atau permintaan sopan? Pakai Konjunktiv II.",
        "Kata kerja biasa: würde + infinitif di akhir.",
        "sein, haben, dan modal punya bentuk sendiri: wäre, hätte, könnte. Jangan tulis würde sein.",
        "Masa lalu yang tidak terjadi: hätte atau wäre + Partizip II.",
      ],
      parse: `Wenn ich mehr Zeit hätte : K : anak kalimat pengandaian / würde : P / ich : S / Japanisch : O / lernen : P : infinitif di akhir => Kalau saya punya lebih banyak waktu : K / saya : S / akan belajar : P / bahasa Jepang : O`,
    },
    "Relativsatz dengan preposisi": {
      analogy:
        "Preposisi di Relativsatz itu seperti lokomotif yang selalu di depan rangkaian: mit der, in der, aus dem. Ia tidak pernah ditinggal di ujung kalimat seperti gaya bahasa Inggris.",
      formula: "Kata Benda + preposisi + der/die/das + S + P",
      steps: [
        "Lihat kata benda yang diterangkan: die Stadt itu feminin tunggal.",
        "Kata kerjanya butuh preposisi? Taruh di depan kata ganti: in der.",
        "Preposisinya menentukan kasus: in + datif, jadi die berubah jadi der.",
        "Kata kerja yang dikonjugasi pindah ke akhir, dan anak kalimat diapit koma.",
      ],
      parse: `Die Stadt, in der ich aufgewachsen bin : S : in der + datif, bin di akhir / liegt : P / am Meer : K => Kota tempat saya dibesarkan : S / terletak : P / di tepi laut : K
Das : S / ist : P / die Kollegin, mit der ich das Projekt leite : Pel : mit der, leite di akhir => Itu : S / (adalah) : P / rekan kerja yang bersama saya memimpin proyek : Pel`,
    },
    "Kata penghubung dua bagian: zwar … aber, je … desto": {
      analogy:
        "Je … desto itu seperti jungkat-jungkit: kalau satu sisi bergerak, sisi lain ikut bergerak. Makin banyak membaca, makin paham. Zwar … aber seperti bilang 'memang sih, tapi…'.",
      formula: "Je + komparatif + S + P, desto + komparatif + P + S",
      steps: [
        "Pasangannya tetap: zwar … aber, nicht nur … sondern auch, je … desto.",
        "Bagian je adalah anak kalimat, jadi kata kerjanya di akhir.",
        "Setelah desto + komparatif, kata kerja langsung menyusul: desto besser verstehe ich.",
        "Jangan tulis desto besser ich verstehe.",
      ],
      parse: `Je mehr ich lese : K : anak kalimat, lese di akhir / desto besser : K / verstehe : P : langsung setelah desto / ich : S => Makin banyak saya membaca : K / makin baik : K / saya : S / mengerti : P
Die Wohnung : S / ist zwar klein, aber sehr zentral : P : zwar … aber = memang …, tapi => Apartemennya : S / memang kecil, tetapi sangat strategis : P`,
    },

    // C1
    "Nominalstil dalam bahasa resmi": {
      analogy:
        "Nominalstil itu seperti bahasa surat edaran kantor: 'untuk memperbaiki keadaan' dipadatkan jadi 'demi perbaikan keadaan'. Anak kalimat dikemas jadi satu frasa kata benda yang rapi.",
      formula: "wegen + des/der + Kata Benda + P + S",
      steps: [
        "Cari anak kalimat yang bisa dipadatkan: um die Lage zu verbessern.",
        "Ganti kata kerjanya dengan kata benda: verbessern jadi die Verbesserung, abschließen jadi der Abschluss.",
        "Sambungkan dengan preposisi seperti zur, nach, atau wegen, dan pelaku atau objeknya jadi genitif.",
        "Dalam gaya resmi, wegen menuntut genitif: wegen des Regens, bukan wegen dem Regen.",
      ],
      parse: `Wegen der steigenden Kosten : K : wegen + genitif / wurde : P / das Projekt : S / gestoppt : P => Karena biaya yang meningkat : K / proyek itu : S / dihentikan : P
Zur Verbesserung der Lage : K : verbessern jadi Verbesserung / sind : P / Maßnahmen : S / nötig : P => Untuk memperbaiki keadaan : K / diperlukan : P / langkah-langkah : S`,
    },
    "Konjunktiv I untuk kalimat tidak langsung": {
      analogy:
        "Konjunktiv I itu seperti tanda kutip tak terlihat yang dipakai penyiar berita: 'Menurut menteri, keadaan terkendali.' Penyiarnya menyampaikan, tapi tidak ikut menjamin benar. Makanya er sei, bukan er ist.",
      formula: "S + sagte + S + Pel + sei",
      steps: [
        "Melaporkan ucapan orang lain secara netral? Pakai Konjunktiv I.",
        "Bentuknya batang infinitif + -e: er habe, sie komme. sein jadi er sei.",
        "Kejadian lampau: habe atau sei + Partizip II.",
        "Bentuknya sama dengan indikatif, seperti sie haben? Ganti ke Konjunktiv II: sie hätten.",
      ],
      parse: `Der Minister : S / sagte : P / die Lage sei unter Kontrolle : O : anak kalimat sebagai objek, sei dari sein => Menteri : S / mengatakan : P / keadaan terkendali : O
Die Firma : S / erklärte : P / sie habe keine Fehler gemacht : O : habe + Partizip II untuk lampau => Perusahaan : S / menyatakan : P / tidak melakukan kesalahan : O`,
    },
    "Partizipialattribut: atribut partisip yang panjang": {
      analogy:
        "Partizipialattribut itu seperti rangkaian kereta: artikel di stasiun awal, kata benda di stasiun akhir, dan semua keterangan jadi gerbong di tengahnya. Untuk menerjemahkan, mulai dari kata bendanya lalu mundur.",
      formula: "Artikel + keterangan + Partizip-en + Kata Benda",
      steps: [
        "Cari artikelnya, lalu loncat ke kata benda pasangannya: die … Mieten.",
        "Lihat partisip tepat sebelum kata benda: steigend (sedang berlangsung) atau vorgelegt (sudah dikenai).",
        "Terjemahkan dengan 'yang …', dari kata benda ke belakang: sewa yang naik.",
        "Jangan lupa akhiran kata sifat pada partisip: steigenden, bukan steigend.",
      ],
      parse: `Der von der Regierung vorgelegte Plan : S : Partizip II = yang diajukan / wurde kritisiert : P => Rencana yang diajukan oleh pemerintah : S / dikritik : P
Die seit Jahren steigenden Mieten : S : Partizip I = yang terus naik / sind : P / ein Problem : Pel => Sewa yang sudah bertahun-tahun naik : S / (adalah) : P / masalah : Pel`,
    },
    "Modalpartikeln: doch, ja, eben, wohl": {
      analogy:
        "Modalpartikeln itu seperti 'kok', 'dong', dan 'sih' di chat: isi pesannya sama, tapi nadanya berubah. 'Ayo ikut' dan 'Ayo ikut dong' terasa beda, begitu juga Komm mit! dan Komm doch mit!",
      formula: "S + P + ja/doch/wohl + Pel",
      steps: [
        "Tentukan nadanya: heran atau sama-sama tahu (ja), membujuk (doch), memang begitu (eben), atau menduga (wohl).",
        "Taruh partikelnya di tengah kalimat, sesudah kata kerja.",
        "Ucapkan tanpa tekanan.",
        "Jangan taruh di awal kalimat: di sana ja berarti 'ya' dan doch berarti 'namun'.",
      ],
      parse: `Das : S / ist : P / ja : K : nada heran / interessant : P => Wah : K / itu : S / menarik : P
Er : S / ist : P / wohl : K : dugaan / schon : K / nach Hause gegangen : P => Barangkali : K / dia : S / sudah pulang : P`,
    },

    // C2
    "Funktionsverbgefüge": {
      analogy:
        "Funktionsverbgefüge itu seperti bilang 'memberikan dukungan' alih-alih 'mendukung'. Kata kerjanya cuma jadi kendaraan, muatan maknanya ada di kata benda. Pasangannya tetap, seperti in Betracht ziehen.",
      formula: "S + Funktionsverb + O + preposisi + Kata Benda",
      steps: [
        "Hafalkan pasangannya utuh: in Betracht ziehen, zur Verfügung stellen, in Kraft treten.",
        "Konjugasikan kata kerjanya di posisi kedua: wir ziehen.",
        "Bagian preposisi + kata benda pindah ke akhir kalimat.",
        "Jangan ganti kata kerjanya: in Betracht nehmen itu salah.",
      ],
      parse: `Wir : S / ziehen : P / alle Möglichkeiten : O / in Betracht : P : ziehen … in Betracht = mempertimbangkan => Kami : S / mempertimbangkan : P / semua kemungkinan : O
Das Gesetz : S / tritt : P / im Januar : K / in Kraft : P : in Kraft treten = mulai berlaku => Undang-undang itu : S / mulai berlaku : P / pada bulan Januari : K`,
    },
    "Surat resmi dan gaya kantor": {
      analogy:
        "Surat resmi Jerman itu seperti mengisi formulir di kantor kelurahan: kolomnya sudah tetap, kamu tinggal mengisi. Sapaan, kalimat pembuka, dan salam penutup punya rumus baku yang tidak perlu dikarang ulang.",
      formula: "Sehr geehrte Damen und Herren, + isi surat + Mit freundlichen Grüßen",
      steps: [
        "Buka dengan Sehr geehrte Damen und Herren, diakhiri koma.",
        "Mulai kalimat pertama dengan huruf kecil, kecuali kata benda atau Sie.",
        "Pakai ungkapan baku: Für Rückfragen stehen wir Ihnen gern zur Verfügung.",
        "Tutup dengan Mit freundlichen Grüßen tanpa koma, dan tulis Ihnen dengan huruf kapital.",
      ],
      parse: `Für Rückfragen : K / stehen : P / wir : S / Ihnen : O : kapital, sapaan hormat / gern zur Verfügung : P : zur Verfügung stehen = siap membantu => Bila ada pertanyaan : K / kami : S / siap membantu : P`,
    },
    "Hedging dan sikap hati-hati dalam tulisan akademik": {
      analogy:
        "Hedging itu seperti dokter yang bilang 'kemungkinan besar ini flu biasa', bukan 'pasti flu'. Penulis Jerman memakai dürfte atau vermutlich untuk menimbang bukti, tanpa terdengar ragu-ragu.",
      formula: "S + dürfte + K + infinitif",
      steps: [
        "Dugaan yang cukup kuat? Pakai dürfte + infinitif di akhir.",
        "Mau membuka dengan dugaan? Es ist anzunehmen, dass …, dengan kata kerja di akhir.",
        "Menyangkal dengan sopan tapi tegas? Pakai keineswegs.",
        "Jangan baca dürfte sebagai 'boleh'. Di sini artinya dugaan.",
      ],
      parse: `Die Zahl : S / dürfte : P : dugaan, bukan boleh / noch : K / steigen : P : infinitif di akhir => Angkanya : S / kemungkinan besar : K / masih : K / akan naik : P
Das : S / ist : P / keineswegs : K : sama sekali tidak / selbstverständlich : P => Itu : S / sama sekali tidak : K / bisa dianggap wajar : P`,
    },
    "Redewendungen sehari-hari": {
      analogy:
        "Redewendungen itu seperti 'makan hati' atau 'buah bibir': kalau diterjemahkan kata per kata jadi lucu. Simpan sebagai satu paket utuh, seperti nomor telepon yang kamu hafal sekaligus, bukan digit per digit.",
      formula: "S + drücken + Dativ + die Daumen",
      steps: [
        "Hafalkan idiomnya utuh: jemandem die Daumen drücken.",
        "Konjugasikan kata kerjanya seperti biasa: ich drücke dir die Daumen.",
        "Terjemahkan maknanya, bukan kata per kata: die Daumen drücken berarti mendoakan sukses.",
        "Jangan ubah kata atau preposisinya: ins Fettnäpfchen treten, bukan in das Fettnäpfchen gehen.",
      ],
      parse: `Ich : S / drücke : P / dir : O / die Daumen : P : idiom, harfiah 'menekan jempol' / für die Prüfung : K => Saya : S / mendoakan sukses : P / kamu : O / untuk ujiannya : K
Mit dieser Bemerkung : K / ist : P / er : S / ins Fettnäpfchen getreten : P : idiom, salah bicara => Dengan komentar itu : K / dia : S / salah bicara : P`,
    },
  },
};

export default data;
