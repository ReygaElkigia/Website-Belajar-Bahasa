import type { CoachFile } from "./types";

/** Trik guru les bahasa Inggris. */
const data: CoachFile = {
  intro: {
    "Kata sifat di depan kata benda": {
      analogy:
        "Anggap kata sifat Inggris seperti label harga yang ditempel di depan barang. Kamu baca 'merah' dulu, baru tahu barangnya mobil. Jadi 'mobil merah' dibalik jadi red car.",
      formula: "kata sifat + kata benda",
      steps: [
        "Tulis frasa Indonesianya: mobil merah.",
        "Tukar posisinya: merah dulu, baru mobil.",
        "Terjemahkan, lalu tambah a di depan: a red car.",
      ],
      parse: `I : S / have : P / a red car : O : red di depan car => Saya : S / punya : P / mobil merah : O`,
    },
    "Kalimat wajib punya kata kerja": {
      analogy:
        "Kalimat Inggris itu seperti motor yang wajib punya mesin. Kalau tidak ada kata kerja biasa, am, is, atau are yang jadi mesinnya, walaupun di bahasa Indonesia kata itu tidak diucapkan.",
      formula: "S + am/is/are + Pel",
      steps: [
        "Tulis kalimat Indonesianya: Saya pelajar.",
        "Cek ada kata kerjanya atau tidak. Tidak ada? Sisipkan to be.",
        "Pilih yang cocok: I am, he/she/it is, you/we/they are.",
      ],
      parse: `I : S / am : P : am untuk I / a student : Pel => Saya : S / (adalah) : P : biasanya tidak diucapkan / pelajar : Pel
She : S / is happy : P : is tidak boleh hilang => Dia : S / senang : P`,
    },
    "Kata kerja berubah karena waktu": {
      analogy:
        "Kata kerja Inggris itu mirip seragam sekolah: Senin putih abu-abu, Jumat batik. Orangnya sama, bajunya ikut hari. Begitu juga eat untuk sekarang dan ate untuk kemarin.",
      formula: "S + P + O + K",
      steps: [
        "Cari kata waktunya dulu: every day, yesterday, atau tomorrow.",
        "Sekarang atau kebiasaan? Pakai bentuk dasar, tambah -s untuk he, she, it.",
        "Sudah lewat? Pakai bentuk lampau: eat jadi ate.",
        "Nanti? Taruh will di depan kata kerja.",
      ],
      parse: `I : S / ate : P : bentuk lampau dari eat / rice : O / yesterday : K => Kemarin : K / saya : S / makan : P / nasi : O
She : S / eats : P : akhiran -s untuk dia / rice : O => Dia : S / makan : P / nasi : O`,
    },
    "Artikel a, an, dan the": {
      analogy:
        "A itu seperti bilang 'ada sebuah' waktu baru mulai cerita. The seperti bilang 'yang itu' waktu temanmu sudah tahu barangnya, mirip bedanya 'aku beli tas' dan 'tasnya sudah datang'.",
      formula: "a/an/the + kata benda",
      steps: [
        "Benda tunggal dan bisa dihitung? Wajib pakai artikel.",
        "Baru disebut pertama kali? Pakai a, atau an kalau bunyi awalnya vokal.",
        "Sudah jelas yang mana? Pakai the.",
      ],
      parse: `I : S / eat : P / an apple : O : an karena bunyi vokal => Saya : S / makan : P / sebuah apel : O`,
    },
  },
  topics: {
    "Urutan kata sama: subjek, predikat, objek": {
      analogy:
        "Kalimat Inggris itu seperti antrean kasir yang tertib, urutannya sama dengan bahasa Indonesia: siapa, ngapain, lalu apa. Kamu tinggal ganti katanya satu per satu.",
      formula: "S + P + O + K",
      steps: [
        "Tulis kalimat Indonesianya: Kami menonton TV pada malam hari.",
        "Terjemahkan sesuai urutan: We watch TV.",
        "Taruh keterangan waktu di akhir: in the evening.",
        "Jangan tambah is di depan kata kerja biasa.",
      ],
      parse: `We : S / watch : P / TV : O / in the evening : K => Kami : S / menonton : P / TV : O / pada malam hari : K`,
    },
    "Kata kerja berubah menurut waktu": {
      analogy:
        "Bayangkan kata kerja Inggris punya tiga kantong: hari ini, kemarin, dan besok. Kata yesterday saja belum cukup, kata kerjanya juga harus diambil dari kantong kemarin: ate, bukan eat.",
      formula: "kata kerja + -ed",
      steps: [
        "Lihat kata waktunya: yesterday, last week, atau tomorrow.",
        "Masa lalu? Kata kerja beraturan ditambah -ed: watch jadi watched.",
        "Kata kerja tak beraturan dihafal: eat jadi ate, go jadi went.",
        "Masa depan? Taruh will di depannya: will eat.",
      ],
      parse: `I : S / watched : P : watch + -ed / a film : O / yesterday : K => Kemarin : K / saya : S / menonton : P / film : O
I : S / will eat : P : will = akan / rice : O / tomorrow : K => Besok : K / saya : S / akan makan : P / nasi : O`,
    },
    "'To be' wajib ada": {
      analogy:
        "To be itu seperti lem di antara dua kertas. Bahasa Indonesia bisa langsung tempel 'Saya pelajar', tapi bahasa Inggris butuh lemnya: am, is, atau are.",
      formula: "S + am/is/are + Pel",
      steps: [
        "Tulis kalimatnya: Mereka teman saya.",
        "Tidak ada kata kerja? Sisipkan to be.",
        "I pakai am, he/she/it pakai is, you/we/they pakai are.",
        "Mau bertanya? Pindahkan to be ke depan: Are they your friends?",
      ],
      parse: `They : S / are : P : are untuk they / my friends : Pel => Mereka : S / (adalah) : P : biasanya tidak diucapkan / teman saya : Pel
The food : S / is delicious : P : is tidak boleh hilang => Makanannya : S / enak : P`,
    },
    "Artikel a, an, dan the": {
      analogy:
        "Pilih a atau an pakai telinga, bukan mata. Seperti memanggil nama di daftar absen, yang penting bunyi pertamanya: an hour karena h-nya tidak dibaca, a university karena bunyinya 'yu'.",
      formula: "a/an + kata benda tunggal",
      steps: [
        "Benda tunggal yang bisa dihitung? Wajib pakai artikel.",
        "Ucapkan katanya. Bunyi awalnya vokal? Pakai an, selain itu a.",
        "Bendanya sudah jelas yang mana? Ganti dengan the.",
      ],
      parse: `She : S / is : P / a teacher : Pel : profesi juga pakai a => Dia : S / (adalah) : P / seorang guru : Pel
I : S / need : P / an hour : O : h tidak dibaca => Saya : S / butuh : P / satu jam : O`,
    },
    "Akhiran -s untuk dia": {
      analogy:
        "Anggap -s itu pin nama khusus untuk he, she, dan it. Kalau kalimatnya masa kini dan pelakunya satu orang lain, kata kerjanya wajib pakai pin itu: she works.",
      formula: "he/she/it + kata kerja + -s",
      steps: [
        "Cek pelakunya: he, she, it, atau satu orang seperti my father?",
        "Kalau ya, tambah -s: work jadi works.",
        "Berakhiran -ch, -sh, -s, -x, atau -o? Tambah -es: watches.",
        "Konsonan + y jadi -ies (studies), dan have jadi has.",
      ],
      parse: `My brother : S / studies : P : study jadi studies / English : O => Kakak laki-laki saya : S / belajar : P / bahasa Inggris : O`,
    },
    "Kalimat tanya dan negatif dengan do/does": {
      analogy:
        "Do dan does itu seperti asisten yang maju ke depan membawa tanda tanya atau kata 'tidak'. Karena -s sudah dibawa does, kata kerja di belakangnya kembali polos.",
      formula: "Do/Does + S + P + O",
      steps: [
        "Bertanya? Taruh do atau does di depan subjek.",
        "Menyangkal? Taruh don't atau doesn't sebelum kata kerja.",
        "Pelakunya he, she, it? Pakai does atau doesn't.",
        "Kata kerja sesudahnya kembali ke bentuk dasar: likes jadi like.",
      ],
      parse: `He : S / doesn't eat : P : eat tanpa -s / meat : O => Dia : S / tidak makan : P / daging : O
Do : P : penanda tanya / you : S / like : P / tea? : O => Apakah kamu : S / suka : P / teh? : O`,
    },
    "Bentuk jamak: -s, -es, dan tak beraturan": {
      analogy:
        "Dalam bahasa Indonesia, angka sudah cukup: dua buku. Bahasa Inggris seperti kasir yang teliti, angkanya disebut dan bendanya juga diberi tanda jamak: two books.",
      formula: "angka + kata benda + -s",
      steps: [
        "Jumlahnya lebih dari satu? Tambah -s: book jadi books.",
        "Berakhiran -s, -x, -ch, atau -sh? Tambah -es: boxes.",
        "Hafalkan yang tak beraturan: child jadi children, person jadi people.",
      ],
      parse: `She : S / bought : P / three boxes : O : box jadi boxes => Dia : S / membeli : P / tiga kotak : O
They : S / have : P / four children : O : child jadi children => Mereka : S / punya : P / empat anak : O`,
    },
    "Kepemilikan: my, his, her, dan 's": {
      analogy:
        "Bayangkan label nama di kotak bekal yang ditempel di bagian depan. Bahasa Inggris juga menaruh pemiliknya di depan: my book, Rina's mother.",
      formula: "pemilik + 's + benda",
      steps: [
        "Balik urutan Indonesia: 'buku saya' jadi my book.",
        "Pemiliknya nama orang? Tambah 's: Andi's wife.",
        "Pemiliknya laki-laki pakai his, perempuan pakai her.",
      ],
      parse: `Andi's wife : S : 's = milik Andi / is : P / a doctor : Pel => Istri Andi : S / (adalah) : P / seorang dokter : Pel
She : S / loves : P / her father : O : her untuk pemilik perempuan => Dia : S / menyayangi : P / ayahnya : O`,
    },
    "Benda tak terhitung: some, any, much, many": {
      analogy:
        "Coba ingat cara belanja di warung: telur dihitung per butir, tapi air dan beras diukur pakai gelas atau kilo. Yang bisa dihitung pakai many, yang diukur pakai much.",
      formula: "some/any + benda",
      steps: [
        "Cek bendanya: bisa dihitung (egg) atau tidak (water, rice)?",
        "Tak terhitung? Jangan pakai a/an dan jangan beri -s.",
        "Many untuk yang terhitung, much untuk yang tak terhitung.",
        "Kalimat positif pakai some, negatif dan pertanyaan pakai any.",
      ],
      parse: `We : S / don't have : P / any milk : O : any untuk negatif => Kami : S / tidak punya : P / susu : O`,
    },
    "Preposisi waktu: at, on, in": {
      analogy:
        "Pikirkan seperti zoom di peta. At untuk titik kecil seperti jam, on untuk satu kotak di kalender, in untuk wadah besar seperti bulan dan tahun.",
      formula: "S + P + at/on/in + waktu",
      steps: [
        "Jam? Pakai at: at nine o'clock.",
        "Hari atau tanggal? Pakai on: on Sunday.",
        "Bulan, tahun, bagian hari? Pakai in: in May, in the morning.",
        "Ingat pengecualiannya: at night.",
      ],
      parse: `The class : S / starts : P / at nine o'clock : K : at untuk jam => Kelasnya : S / mulai : P / jam sembilan : K
I : S / don't work : P / on Sunday : K : on untuk hari => Saya : S / tidak bekerja : P / pada hari Minggu : K`,
    },
    "There is dan there are": {
      analogy:
        "There is itu seperti papan 'Ada…' di depan toko. Bahasa Inggris tidak pakai have untuk 'ada', tapi membuka kalimat dengan there is atau there are.",
      formula: "There is/are + S + K",
      steps: [
        "Mau bilang ada benda di suatu tempat? Mulai dengan there.",
        "Bendanya satu? There is. Lebih dari satu? There are.",
        "Tempatnya taruh di akhir: near the station.",
        "Bertanya? Tukar urutannya: Is there …?",
      ],
      parse: `There is : P : is karena satu / a bank : S / near the station : K => Ada : P / bank : S / di dekat stasiun : K
There are : P : are karena jamak / two hotels : S / on this street : K => Ada : P / dua hotel : S / di jalan ini : K`,
    },
    "Present continuous: am/is/are + -ing": {
      analogy:
        "Anggap am/is/are + -ing seperti tulisan LIVE di pojok layar TV. Dipakai untuk yang sedang terjadi, bukan untuk kebiasaan sehari-hari.",
      formula: "S + am/is/are + kata kerja-ing + O",
      steps: [
        "Sedang terjadi sekarang? Pakai pola ini.",
        "Pilih to be sesuai subjek: I am, she is, they are.",
        "Tambah -ing pada kata kerjanya: cook jadi cooking.",
        "Jangan buang to be-nya: I cooking itu salah.",
      ],
      parse: `I : S / am cooking : P : am + -ing = sedang / dinner : O / now : K => Saya : S / sedang memasak : P / makan malam : O / sekarang : K`,
    },
    "Suka dan ingin: like -ing, want to, would like": {
      analogy:
        "Dua kata kerja Inggris tidak bisa langsung nempel, seperti colokan yang butuh adaptor. Setelah like, adaptornya -ing. Setelah want, adaptornya to.",
      formula: "S + like + kata kerja-ing",
      steps: [
        "Setelah like, love, enjoy: tambah -ing. I like swimming.",
        "Setelah want dan would like: pakai to + bentuk dasar. I want to swim.",
        "Jangan tempel dua kata kerja langsung: I want go itu salah.",
      ],
      parse: `I : S / like : P / cooking : O : cook + -ing => Saya : S / suka : P / memasak : O
We : S / want to visit : P : want + to / Lombok : O => Kami : S / ingin mengunjungi : P / Lombok : O`,
    },
  },
};

export default data;
