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

    // A2–B1
    "Past simple: -ed dan kata kerja tak beraturan": {
      analogy:
        "Past simple itu seperti foto yang sudah dicetak: kejadiannya selesai dan tidak berubah lagi. Kata kerjanya ikut 'dicetak' jadi bentuk lampau, seperti visited atau went.",
      formula: "S + V2 + O + K",
      steps: [
        "Ada kata waktu lampau seperti yesterday atau last year? Pakai past simple.",
        "Kata kerja beraturan tambah -ed: visit jadi visited. Yang tak beraturan dihafal: go jadi went.",
        "Negatif dan tanya pakai did, lalu kata kerjanya kembali ke bentuk dasar: Did you see?",
        "Jangan tulis Did you saw. Bentuk lampaunya sudah dibawa did.",
      ],
      parse: `I : S / visited : P : visit + -ed / Bali : O / last year : K => Saya : S / mengunjungi : P / Bali : O / tahun lalu : K
We : S / went : P : go jadi went / to the beach : K => Kami : S / pergi : P / ke pantai : K`,
    },
    "Present perfect untuk pernah dan sudah": {
      analogy:
        "Present perfect itu seperti stempel di paspor: yang penting kamu sudah pernah ke sana, bukan tanggal persisnya. Begitu tanggalnya disebut, pakai past simple saja.",
      formula: "S + have/has + V3 + O",
      steps: [
        "Artinya 'pernah' atau 'sudah', tanpa waktu yang jelas? Pakai pola ini.",
        "I, you, we, they pakai have. He, she, it pakai has.",
        "Ambil bentuk ketiga: see jadi seen, finish jadi finished.",
        "Ada yesterday atau last week? Kembali ke past simple: I saw it yesterday.",
      ],
      parse: `I : S / have never been : P : never = belum pernah / to Japan : K => Saya : S / belum pernah : P / ke Jepang : K
She : S / has already left : P : has untuk she => Dia : S / sudah pergi : P`,
    },
    "Masa depan: will dan going to": {
      analogy:
        "Going to itu seperti tiket kereta yang sudah dipesan dari minggu lalu. Will seperti memutuskan naik ojek saat itu juga karena hujan turun. Dua-duanya 'akan', tapi asal keputusannya beda.",
      formula: "S + am/is/are going to + P + K",
      steps: [
        "Rencana yang sudah dibuat? Pakai am/is/are going to.",
        "Keputusan spontan, janji, atau tebakan? Pakai will.",
        "Kata kerja sesudahnya selalu bentuk dasar, tanpa -s dan tanpa to setelah will.",
        "Jangan buang am/is/are: I going to itu salah.",
      ],
      parse: `I : S / am going to study : P : rencana yang sudah dibuat / abroad : K / next year : K => Saya : S / akan kuliah : P / di luar negeri : K / tahun depan : K
I : S / will help : P : keputusan spontan / you : O => Saya : S / akan membantu : P / kamu : O`,
    },
    "Perbandingan: -er than dan more … than": {
      analogy:
        "Membandingkan itu seperti menimbang di pasar: satu barang di kiri, satu di kanan. Kata sifat pendek cukup ditempel -er, kata sifat panjang pakai more, dan than jadi tiang timbangannya.",
      formula: "S + is + sifat-er + than + K",
      steps: [
        "Kata sifat pendek? Tambah -er: tall jadi taller, hot jadi hotter.",
        "Kata sifat panjang? Pakai more: more expensive.",
        "'Daripada' selalu than, bukan from.",
        "Paling? Pakai the + -est atau the most. good jadi better, lalu best.",
      ],
      parse: `Jakarta : S / is bigger : P : big jadi bigger / than Bandung : K : than = daripada => Jakarta : S / lebih besar : P / daripada Bandung : K
This book : S / is more interesting : P : more untuk sifat panjang / than that one : K => Buku ini : S / lebih menarik : P / daripada yang itu : K`,
    },

    // B2
    "Kalimat pengandaian tipe 2 dan 3": {
      analogy:
        "Tipe 2 itu seperti melamun di tengah macet: 'kalau aku punya helikopter…', padahal tidak punya. Tipe 3 seperti nonton ulang rekaman pertandingan yang sudah kalah: kamu cuma bisa bilang 'kalau tadi…'.",
      formula: "If + S + had + V3, S + would have + V3",
      steps: [
        "Tidak nyata sekarang? Tipe 2: if + bentuk lampau, lalu would + bentuk dasar.",
        "Masa lalu yang tidak terjadi? Tipe 3: if + had + V3, lalu would have + V3.",
        "Di tipe 2, gaya baku pakai were untuk semua subjek: If I were you.",
        "Jangan taruh would di bagian if: If I would have known itu salah.",
      ],
      parse: `If I had more time : K : anak kalimat pengandaian, tipe 2 / I : S / would learn : P / Japanese : O => Kalau saya punya lebih banyak waktu : K / saya : S / akan belajar : P / bahasa Jepang : O
If we had left earlier : K : tipe 3, had + V3 / we : S / wouldn't have missed : P / the train : O => Kalau kita berangkat lebih awal : K / kita : S / tidak akan ketinggalan : P / kereta : O`,
    },
    "Kalimat pasif di berbagai kala": {
      analogy:
        "Kalimat pasif itu seperti judul berita 'Jembatan diperbaiki': yang disorot bendanya, bukan tukangnya. Be di dalamnya seperti bunglon yang berganti warna mengikuti kala, sedangkan V3 tetap sama.",
      formula: "S + be + V3 + by + pelaku",
      steps: [
        "Pelakunya tidak penting atau tidak diketahui? Pakai pasif.",
        "Jadikan benda yang dikenai sebagai subjek, lalu pasang be + V3.",
        "Ubah be saja mengikuti kala: is, is being, has been, will be.",
        "Jangan lupa been: has criticised tanpa been malah jadi kalimat aktif.",
      ],
      parse: `The bridge : S / is being repaired : P : being = sedang => Jembatan itu : S / sedang diperbaiki : P
The law : S / has been criticised : P : been = telah / by many experts : Pel : pelaku => Undang-undang itu : S / telah dikritik : P / oleh banyak ahli : Pel : pelaku`,
    },
    "Kalimat tidak langsung (reported speech)": {
      analogy:
        "Reported speech itu seperti meneruskan pesan suara teman di grup WhatsApp: kamu tidak memutar rekamannya, tapi bilang 'Tadi dia bilang dia capek'. Karena ceritanya sudah lewat, kalanya ikut mundur satu langkah.",
      formula: "S + said + that + S + P",
      steps: [
        "Sesuaikan kata ganti dengan sudut pandangmu: I jadi she atau he.",
        "Mundurkan kala satu langkah: is jadi was, will jadi would.",
        "Pertanyaan jadi susunan biasa tanpa do atau did: asked where I lived.",
        "Told butuh orang (told me), said tidak (said that).",
      ],
      parse: `She : S / said : P / that she was tired : O : anak kalimat sebagai objek, is jadi was => Dia : S / bilang : P / bahwa dia lelah : O
They : S / asked : P / where I lived : O : tanpa did => Mereka : S / bertanya : P / di mana saya tinggal : O`,
    },
    "Klausa relatif: who, which, that, whose": {
      analogy:
        "Klausa relatif itu seperti stiker keterangan yang ditempel di belakang kata benda, persis 'yang' dalam bahasa Indonesia. Bedanya, stikernya ganti warna: who untuk orang, which untuk benda, whose untuk 'yang …-nya'.",
      formula: "kata benda + who/which + P + O",
      steps: [
        "Orang pakai who, benda pakai which, kepemilikan pakai whose.",
        "Taruh klausanya tepat di belakang kata benda yang diterangkan.",
        "Tanpa koma boleh pakai that. Dengan koma (informasi tambahan), that tidak boleh.",
        "Jangan tulis who's untuk kepemilikan. Yang benar whose.",
      ],
      parse: `The colleague who helped me : S : who untuk orang / is : P / from Surabaya : K => Rekan kerja yang membantu saya : S / berasal : P / dari Surabaya : K
That : S / is : P / the author whose book won the prize : Pel : whose = yang …-nya => Itu : S / (adalah) : P / penulis yang bukunya memenangkan penghargaan : Pel`,
    },

    // C1
    "Inversi untuk penekanan": {
      analogy:
        "Inversi itu seperti pembawa acara yang berseru 'Belum pernah sebelumnya…!' sebelum menyebut juaranya. Kata negatif maju ke depan, lalu kata kerja bantu ikut menyerobot ke depan subjek, persis susunan pertanyaan.",
      formula: "Never + have + S + V3 + O",
      steps: [
        "Kalimat dibuka dengan never, rarely, not only, atau no sooner? Balik susunannya.",
        "Taruh kata kerja bantu sebelum subjek: have I, had we.",
        "Tidak ada kata kerja bantu? Munculkan do, does, atau did: Not only did she finish.",
        "Jangan tulis Never I have seen. Susunannya harus dibalik.",
      ],
      parse: `Never : K : keterangan negatif di depan / have : P : bantu sebelum subjek / I : S / seen : P / such a beautiful view : O => Belum pernah : K / saya : S / melihat : P / pemandangan seindah itu : O`,
    },
    "Kalimat cleft: It is … that dan What … is": {
      analogy:
        "Kalimat cleft itu seperti lampu sorot di panggung: satu bagian kalimat ditarik ke tengah supaya semua mata tertuju ke situ. Mirip pola 'Yang … adalah …' atau akhiran -lah dalam bahasa Indonesia.",
      formula: "What + S + P + is + Pel",
      steps: [
        "Pilih bagian yang mau disorot: pelaku, objek, waktu, atau tindakan.",
        "Pelaku, objek, atau waktu? Bingkai dengan It is/was … that.",
        "Tindakan atau gagasan? Mulai dengan What + klausa, lalu is.",
        "Jangan terjemahkan 'yang' jadi which: What we need, bukan Which we need.",
      ],
      parse: `What we need : S : klausa what sebagai subjek / is : P / a clear strategy : Pel => Yang kita butuhkan : S / adalah : P / strategi yang jelas : Pel
It was the price : S : bagian yang disorot / that surprised me : P => Harganyalah : S : -lah = sorotan / yang mengejutkan saya : P`,
    },
    "Nominalisasi dalam tulisan akademik": {
      analogy:
        "Nominalisasi itu seperti mengemas baju ke kantong vakum: 'pemerintah memutuskan menaikkan pajak' dipadatkan jadi satu bungkusan rapi, the government's decision, yang mudah ditaruh di mana saja dalam kalimat.",
      formula: "kata benda + of + pelaku + P + O",
      steps: [
        "Cari kata kerja yang bisa jadi kata benda: decide jadi decision, grow jadi growth.",
        "Masukkan pelakunya lewat 's atau of: the government's decision, the growth of cities.",
        "Pasang kata kerja utama yang kuat: caused, revealed, poses.",
        "Jangan menumpuk nominalisasi, nanti kalimatnya kabur.",
      ],
      parse: `The government's decision to raise taxes : S : decide jadi decision / caused : P / protests : O => Keputusan pemerintah menaikkan pajak : S / memicu : P / protes : O
The rapid growth of cities : S : grow jadi growth / poses : P / new challenges : O => Pertumbuhan kota yang pesat : S / menimbulkan : P / tantangan baru : O`,
    },
    "Modal untuk dugaan di masa lalu": {
      analogy:
        "Bayangkan kamu detektif yang datang setelah kejadian. Mantel temanmu sudah tidak ada, jadi kamu bilang 'dia pasti sudah pergi': she must have left. Makin kuat buktinya, makin yakin modal yang kamu pilih.",
      formula: "S + must/might/can't + have + V3",
      steps: [
        "Menebak kejadian lampau? Pakai modal + have + V3.",
        "Yakin karena bukti: must have. Mungkin: might, may, atau could have. Tidak mungkin: can't have.",
        "Seharusnya terjadi tapi tidak? Pakai should have.",
        "Lawan must have adalah can't have, bukan mustn't have.",
      ],
      parse: `She : S / must have left : P : must have = pasti sudah / already : K => Dia : S / pasti sudah pergi : P
You : S / should have told : P : seharusnya, tapi tidak / me : O / earlier : K => Kamu : S / seharusnya memberi tahu : P / saya : O / lebih awal : K`,
    },

    // C2
    "Subjunctive dan bentuk resmi": {
      analogy:
        "Subjunctive itu seperti pengumuman di stasiun: 'Penumpang diharap berdiri di belakang garis kuning'. Isinya tuntutan, bukan fakta, jadi kata kerjanya tetap polos untuk semua orang: that every member attend.",
      formula: "S + recommend + that + S + P",
      steps: [
        "Ada kata tuntutan seperti insist, recommend, demand, atau it is essential that? Siapkan subjunctive.",
        "Pakai bentuk dasar untuk semua subjek: that he attend, that it be postponed.",
        "Negatif cukup not di depannya: that he not be told.",
        "Jangan 'betulkan' jadi attends atau is postponed karena subjeknya tunggal.",
      ],
      parse: `The committee : S / recommended : P / that the project be postponed : O : anak kalimat sebagai objek, be tanpa is => Komite : S / merekomendasikan : P / agar proyek itu ditunda : O`,
    },
    "Hedging: menahan klaim dalam tulisan ilmiah": {
      analogy:
        "Hedging itu seperti ramalan cuaca yang bilang 'kemungkinan hujan 70 persen', bukan 'pasti hujan'. Kamu tetap memberi informasi, tapi sesuai kekuatan bukti, jadi klaimmu sulit dibantah.",
      formula: "S + suggest + that + S + may + P",
      steps: [
        "Cek kekuatan buktimu: kuat, sedang, atau masih dugaan?",
        "Pilih penahan yang pas: suggest, appear, tend to, may, atau arguably.",
        "Satu penahan per klaim sudah cukup.",
        "Jangan menumpuk: might possibly perhaps suggest malah membuat klaimnya kosong.",
      ],
      parse: `The findings : S / suggest : P : bukan prove / that the effect may be temporary : O : anak kalimat sebagai objek, may = mungkin => Temuan ini : S / menunjukkan : P / bahwa efeknya mungkin hanya sementara : O
Prices : S / tend to rise : P : tend to = cenderung / during the holiday season : K => Harga : S / cenderung naik : P / selama musim liburan : K`,
    },
    "Register: formal, netral, dan santai": {
      analogy:
        "Register itu seperti memilih baju: kaus untuk nongkrong, batik untuk kondangan. Find out cocok untuk obrolan, ascertain cocok untuk laporan resmi. Dua-duanya benar, tapi salah kostum tetap terasa janggal.",
      formula: "S + must + ascertain + O",
      steps: [
        "Tentukan dulu situasinya: obrolan, email kerja, atau laporan resmi?",
        "Santai atau netral? Kata kerja frasal wajar: find out, put off, get.",
        "Resmi? Ganti dengan padanan satu kata: ascertain, postpone, obtain.",
        "Jangan pakai kata resmi di obrolan santai, nanti terdengar kaku.",
      ],
      parse: `We : S / need to find out : P : netral / why sales dropped : O : anak kalimat sebagai objek => Kita : S / perlu mencari tahu : P / mengapa penjualan turun : O
We : S / must ascertain : P : resmi / the cause of the decline : O => Kita : S / harus memastikan : P / penyebab penurunan tersebut : O`,
    },
    "Ellipsis dan substitusi": {
      analogy:
        "Ellipsis itu seperti membalas chat dengan 'Aku juga' tanpa mengetik ulang kalimat temanmu. Bahasa Inggris punya penggantinya sendiri: so, not, do so, dan one, supaya kalimat tidak berulang-ulang.",
      formula: "S + hope/think + so/not",
      steps: [
        "Bagian kalimat sudah jelas dari sebelumnya? Buang atau ganti.",
        "Ganti klausa setelah hope atau think dengan so atau not: I hope so.",
        "Ganti frasa kata kerja dengan do so, dan kata benda dengan one.",
        "Jangan tulis I hope it atau I think yes.",
      ],
      parse: `I : S / hope : P / so : O : so mewakili 'proyek itu berhasil' => Saya : S / harap : P / begitu : O
She : S / didn't dare to : P : to mewakili resign => Dia : S / tidak berani : P`,
    },
  },
};

export default data;
