import type { CoachFile } from "./types";

/** Trik guru les bahasa Thai. */
const data: CoachFile = {
  intro: {
    "Nada mengubah arti": {
      analogy:
        "Seperti nada dering HP: bunyinya bisa mirip, tapi nada yang berbeda menandakan siapa yang menelepon. Di bahasa Thai, nada yang berbeda menandakan kata yang berbeda.",
      formula: "suku kata + nada",
      steps: [
        "Dengarkan contohnya sambil melihat tanda nadanya.",
        "Tiru naik-turun suaranya, jangan dibaca datar.",
        "Hafalkan kata baru lengkap dengan nadanya.",
      ],
      parse: `ฉัน ~ chan : S / ไม่กิน ~ mai kin : P : ไม่ nada turun = tidak / ข้าว ~ khao : O => Saya : S / tidak makan : P / nasi : O
ตลาด ~ talat : S / อยู่ไกล ~ yu klai : P : ไกล nada tengah = jauh => Pasarnya : S / jauh : P`,
    },
    "Susunan kalimat mirip bahasa Indonesia": {
      analogy:
        "Kabar enak: kalimat Thai seperti terjemahan kata per kata dari bahasa Indonesia. 'Saya makan nasi' jadi ฉันกินข้าว, dan kata sifat tetap di belakang benda, seperti บ้านใหญ่.",
      formula: "S + P + O",
      steps: [
        "Tulis dulu kalimat Indonesianya: Saya makan nasi.",
        "Ganti kata per kata: ฉัน (saya), กิน (makan), ข้าว (nasi).",
        "Gabungkan tanpa spasi: ฉันกินข้าว.",
      ],
      parse: `ฉัน ~ chan : S / กิน ~ kin : P / ข้าว ~ khao : O => Saya : S / makan : P / nasi : O
เขา ~ khao : S / มี ~ mi : P / บ้านใหญ่ ~ ban yai : O : kata sifat di belakang => Dia : S / punya : P / rumah besar : O`,
    },
    "Kata kerja tidak berubah": {
      analogy:
        "Kata kerja Thai seperti stempel: capnya selalu sama. Untuk menandai waktu, cukup tambah tempelan kecil: แล้ว di akhir untuk sudah, จะ sebelum kata kerja untuk akan.",
      formula: "S + จะ + P + K",
      steps: [
        "Pakai kata kerja apa adanya: กิน.",
        "Sudah? Tambah แล้ว di akhir kalimat.",
        "Akan? Taruh จะ sebelum kata kerja.",
      ],
      parse: `ฉัน ~ chan : S / กินข้าวแล้ว ~ kin khao laeo : P : แล้ว = sudah => Saya : S / sudah makan : P
ฉัน ~ chan : S / จะไป ~ cha pai : P : จะ = akan / ตลาด ~ talat : K => Saya : S / akan pergi : P / ke pasar : K`,
    },
    "Partikel sopan ครับ dan ค่ะ": {
      analogy:
        "Bayangkan ครับ dan ค่ะ seperti tanda tangan di ujung pesan. Laki-laki menandatangani dengan ครับ, perempuan dengan ค่ะ, siapa pun lawan bicaranya.",
      formula: "kalimat + ครับ/ค่ะ",
      steps: [
        "Buat kalimatnya dulu: สวัสดี.",
        "Kamu laki-laki? Tutup dengan ครับ, dan sebut dirimu ผม.",
        "Kamu perempuan? Tutup dengan ค่ะ, dan sebut dirimu ฉัน.",
      ],
      parse: `ผม ~ phom : S : saya (laki-laki) / กินข้าวแล้วครับ ~ kin khao laeo khrap : P : ครับ partikel sopan => Saya : S / sudah makan : P
ฉัน ~ chan : S : saya (perempuan) / ไป ~ pai : P / ตลาดค่ะ ~ talat kha : K : ค่ะ partikel sopan => Saya : S / pergi : P / ke pasar : K`,
    },
  },
  topics: {
    "Urutan kata seperti bahasa Indonesia": {
      analogy:
        "Pikirkan bahasa Thai sebagai kembaran bahasa Indonesia yang beda baju. Urutannya sama: saya makan nasi, rumah besar, teman baru saya.",
      formula: "S + P + O",
      steps: [
        "Susun seperti bahasa Indonesia: subjek, kata kerja, objek.",
        "Kata sifat di belakang benda: บ้านใหญ่.",
        "Pemilik paling akhir dengan ของ: เพื่อนใหม่ของฉัน.",
      ],
      parse: `ฉัน ~ chan : S / กิน ~ kin : P / ข้าว ~ khao : O => Saya : S / makan : P / nasi : O
เขา ~ khao : S / เป็น ~ pen : P / เพื่อนใหม่ของฉัน ~ phuean mai khong chan : Pel : ของ = milik => Dia : S / (adalah) : P / teman baru saya : Pel`,
    },
    "Partikel sopan ครับ dan ค่ะ": {
      analogy:
        "Anggap partikel ini seperti salam penutup yang dipilih sesuai siapa yang bicara, bukan siapa yang diajak bicara: laki-laki ครับ, perempuan ค่ะ, dan คะ kalau perempuan bertanya.",
      formula: "kalimat + ครับ/ค่ะ/คะ",
      steps: [
        "Laki-laki? Pakai ครับ untuk pernyataan dan pertanyaan.",
        "Perempuan membuat pernyataan? Pakai ค่ะ (nada turun).",
        "Perempuan bertanya? Pakai คะ (nada tinggi).",
      ],
      parse: `คุณ ~ khun : S / หิวไหมคะ ~ hiu mai kha : P : คะ perempuan bertanya => Apakah kamu : S / lapar? : P
ผม ~ phom : S / หิวครับ ~ hiu khrap : P : ครับ penutur laki-laki => Saya : S / lapar : P`,
    },
    "Pertanyaan dengan ไหม": {
      analogy:
        "ไหม itu seperti tombol kirim yang mengubah pesanmu jadi pertanyaan. Tombol ini selalu ditekan paling akhir, bahkan setelah ได้.",
      formula: "kalimat + ไหม",
      steps: [
        "Buat pernyataannya dulu: คุณหิว.",
        "Tambah ไหม di akhir: คุณหิวไหม.",
        "Jawab dengan kata kerjanya: หิว atau ไม่หิว.",
      ],
      parse: `คุณ ~ khun : S / หิวไหม ~ hiu mai : P : ไหม nada naik = penanda tanya => Kamu : S / lapar? : P
คุณ ~ khun : S / พูด ~ phut : P / ภาษาไทย ~ phasa thai : O / ได้ไหม ~ dai mai : P : ได้ = bisa, ไหม paling akhir => Apakah kamu : S / bisa berbicara : P / bahasa Thai? : O`,
    },
    "Nada mengubah arti": {
      analogy:
        "Bayangkan nada sebagai huruf yang tidak kelihatan. Salah nada sama seperti salah ketik di chat: 'dekat' bisa terbaca 'jauh'.",
      formula: "suku kata + nada",
      steps: [
        "Lihat tanda nadanya: ใกล้ punya tanda nada, ไกล tidak.",
        "Ucapkan ใกล้ dengan nada turun, ไกล datar di tengah.",
        "Latih keduanya berpasangan supaya telingamu terbiasa membedakan.",
      ],
      parse: `โรงแรม ~ rong raem : S / อยู่ใกล้ ~ yu klai : P : ใกล้ nada turun = dekat => Hotelnya : S / dekat : P
ตลาด ~ talat : S / อยู่ไกล ~ yu klai : P : ไกล nada tengah = jauh => Pasarnya : S / jauh : P`,
    },
    "Adalah: เป็น dan คือ": {
      analogy:
        "Anggap เป็น seperti kartu identitas untuk pekerjaan, kebangsaan, atau peran. คือ seperti tanda sama dengan, untuk menjelaskan 'yaitu'. Kata sifat tidak butuh keduanya.",
      formula: "S + เป็น + Pel",
      steps: [
        "Pekerjaan atau kebangsaan? Pakai เป็น: ผมเป็นครู.",
        "Menjelaskan atau menyamakan? Pakai คือ.",
        "Kata sifat? Langsung saja: ฉันหิว.",
        "Bukan? Pakai ไม่ใช่.",
      ],
      parse: `ฉัน ~ chan : S / เป็น ~ pen : P / คนอินโดนีเซีย ~ khon Indonisia : Pel => Saya : S / (adalah) : P / orang Indonesia : Pel
เขา ~ khao : S / ไม่ใช่ ~ mai chai : P : ไม่ใช่ = bukan / หมอ ~ mo : Pel => Dia : S / bukan : P / dokter : Pel`,
    },
    "Penggolong: คน, ตัว, ใบ, เล่ม": {
      analogy:
        "Seperti menulis daftar belanja: barangnya dulu, lalu jumlah dan satuannya. Kucing dua ekor, buku lima buah, persis begitu urutan bahasa Thai.",
      formula: "benda + angka + penggolong",
      steps: [
        "Sebut bendanya: แมว.",
        "Tambah angkanya: สอง.",
        "Tutup dengan penggolong: ตัว hewan, คน orang, ใบ tas, เล่ม buku.",
      ],
      parse: `ฉัน ~ chan : S / มี ~ mi : P / แมวสองตัว ~ maeo song tua : O : ตัว untuk hewan => Saya : S / punya : P / dua ekor kucing : O
เขา ~ khao : S / ซื้อ ~ sue : P / หนังสือห้าเล่ม ~ nangsue ha lem : O : เล่ม untuk buku => Dia : S / membeli : P / lima buku : O`,
    },
    "Meminta dengan sopan: ขอ dan ช่วย … หน่อย": {
      analogy:
        "ขอ itu seperti mengulurkan tangan untuk minta barang, sedangkan ช่วย … หน่อย seperti menepuk pundak teman untuk minta tolong. หน่อย di akhir bikin permintaannya terdengar lembut.",
      formula: "ช่วย + P + หน่อย",
      steps: [
        "Minta barang? ขอ + benda: ขอน้ำเปล่า.",
        "Minta orang berbuat sesuatu? ช่วย + kata kerja.",
        "Tambah หน่อย di akhir supaya lebih lembut.",
      ],
      parse: `ขอ ~ kho : P : ขอ = minta barang / น้ำเปล่า ~ nam plao : O => Minta : P / air putih : O
ช่วยพูด ~ chuai phut : P : ช่วย = tolong / ช้าๆ หน่อย ~ cha cha noi : K : หน่อย melunakkan => Tolong bicara : P / pelan-pelan : K`,
    },
    "Jam sehari-hari: โมง, บ่าย, ทุ่ม, ตี": {
      analogy:
        "Jam Thai seperti hari yang dibagi jadi beberapa babak: pagi, siang, sore, malam, dan dini hari. Tiap babak punya hitungan sendiri, jadi jam 8 malam adalah 'jam kedua malam', สองทุ่ม.",
      formula: "S + P + K",
      steps: [
        "Tentukan babaknya: pagi โมงเช้า, siang บ่าย … โมง, sore โมงเย็น, malam ทุ่ม.",
        "Hitung jamnya di babak itu: jam 8 malam = jam kedua malam.",
        "Taruh keterangan jamnya di akhir: ฉันนอนสี่ทุ่ม.",
      ],
      parse: `ฉัน ~ chan : S / นอน ~ non : P / สี่ทุ่ม ~ si thum : K : jam keempat malam => Saya : S / tidur : P / jam sepuluh malam : K
เจอกัน ~ choe kan : P / บ่ายสามโมง ~ bai sam mong : K : บ่าย untuk siang dan sore => Sampai jumpa : P / jam tiga sore : K`,
    },
    "Letak: อยู่ dan kata tempat": {
      analogy:
        "อยู่ itu seperti pin lokasi di peta: sebut bendanya, pasang อยู่, lalu tunjuk posisinya. Urutannya sama dengan 'kucing ada di bawah meja'.",
      formula: "S + อยู่ + K",
      steps: [
        "Sebut bendanya: แมว.",
        "Tambah อยู่ (ada di).",
        "Tutup dengan kata tempat dan acuannya: ใต้โต๊ะ.",
      ],
      parse: `แมว ~ maeo : S / อยู่ ~ yu : P : อยู่ = ada di / ใต้โต๊ะ ~ tai to : K => Kucing : S / ada : P / di bawah meja : K
ห้องน้ำ ~ hong nam : S / อยู่ ~ yu : P / ข้างหลังร้าน ~ khang lang ran : K => Toilet : S / ada : P / di belakang toko : K`,
    },
    "Kata tunjuk: นี่, นี้, นั่น, นั้น": {
      analogy:
        "Ada dua jenis tunjuk. นี่ dan นั่น berdiri sendiri seperti jari telunjuk, sedangkan นี้ dan นั้น menempel di belakang benda seperti label harga.",
      formula: "benda + penggolong + นี้/นั้น",
      steps: [
        "Tanpa nama benda? Pakai นี่ atau นั่น: นี่อะไร.",
        "Dengan nama benda? Benda + penggolong + นี้/นั้น: เสื้อตัวนี้.",
        "Tanya harga? Tambah เท่าไร di akhir.",
      ],
      parse: `เสื้อตัวนี้ ~ suea tua ni : S : นี้ di belakang benda / สวย ~ suai : P => Baju ini : S / bagus : P
นี่ ~ ni : S : นี่ berdiri sendiri / ราคาเท่าไร ~ rakha thao rai : P => Ini : S / harganya berapa? : P`,
    },
    "Sedang: กำลัง … อยู่": {
      analogy:
        "กำลัง … อยู่ seperti tulisan 'sedang mengetik…' di WhatsApp. Tulisan itu menandakan kegiatannya masih berjalan saat ini.",
      formula: "S + กำลัง + P + อยู่",
      steps: [
        "Tulis subjeknya: เขา.",
        "Taruh กำลัง sebelum kata kerja.",
        "Boleh tambah อยู่ di akhir. Kebiasaan? Tanpa กำลัง.",
      ],
      parse: `เขา ~ khao : S / กำลังอาบน้ำอยู่ ~ kamlang ap nam yu : P : กำลัง … อยู่ = sedang => Dia : S / sedang mandi : P
แม่ ~ mae : S / กำลังทำอาหาร ~ kamlang tham ahan : P => Ibu : S / sedang memasak : P`,
    },
    "Suka dan ingin: ชอบ dan อยาก": {
      analogy:
        "ชอบ dan อยาก seperti dua pintu. Pintu ชอบ boleh dimasuki benda atau kegiatan, pintu อยาก cuma untuk kegiatan. Mau benda? Pakai pintu khusus อยากได้.",
      formula: "S + อยาก + P + O",
      steps: [
        "Suka? ชอบ + benda atau kata kerja.",
        "Ingin melakukan? อยาก + kata kerja.",
        "Ingin punya benda? อยากได้ + benda.",
        "Sangat suka? Taruh มาก di akhir kalimat.",
      ],
      parse: `ผม ~ phom : S / ชอบเล่น ~ chop len : P : ชอบ = suka / ฟุตบอล ~ futbon : O => Saya : S / suka bermain : P / sepak bola : O
ฉัน ~ chan : S / อยากได้ ~ yak dai : P : อยากได้ = ingin punya / กล้องใหม่ ~ klong mai : O => Saya : S / ingin punya : P / kamera baru : O`,
    },
    // A2–B1
    "Sudah dan pernah: แล้ว dan เคย": {
      analogy:
        "แล้ว itu seperti centang dua di WhatsApp, ditaruh di ujung sebagai tanda sudah beres. เคย seperti cap di paspor, ditaruh di depan kata kerja sebagai tanda kamu pernah ke sana.",
      formula: "S + เคย + P + K",
      steps: [
        "Sudah? Tambah แล้ว di akhir kalimat: ฉันกินข้าวแล้ว.",
        "Pernah? Taruh เคย tepat di depan kata kerja: เคยไป.",
        "Belum pernah pakai ยังไม่เคย. Tanya 'sudah … belum?' tutup dengan หรือยัง.",
        "Jangan taruh แล้ว di depan kata kerja seperti 'sudah' dalam bahasa Indonesia.",
      ],
      parse: `ฉัน ~ chan : S / กินข้าวแล้ว ~ kin khao laeo : P : แล้ว di akhir = sudah => Saya : S / sudah makan : P
คุณ ~ khun : S / เคยไป ~ khoei pai : P : เคย = pernah / เชียงใหม่ไหม ~ Chiang Mai mai : K : ไหม = penanda tanya => Apakah kamu : S / pernah ke : P / Chiang Mai? : K`,
    },
    "Masa depan dengan จะ": {
      analogy:
        "จะ seperti lampu sein sebelum belok: dinyalakan tepat sebelum kata kerja, tanda tindakannya baru akan terjadi. Kata kerjanya sendiri tidak berubah sama sekali.",
      formula: "K + S + จะ + P",
      steps: [
        "Taruh keterangan waktu di awal: พรุ่งนี้, ปีหน้า.",
        "Sebut subjek, lalu จะ tepat sebelum kata kerja.",
        "Tidak akan: จะไม่, จะ dulu baru ไม่. Bukan ไม่จะ.",
      ],
      parse: `พรุ่งนี้ ~ phrung ni : K / ฉัน ~ chan : S / จะไป ~ cha pai : P : จะ = akan / ทะเล ~ thale : K => Besok : K / saya : S / akan pergi : P / ke laut : K
ฉัน ~ chan : S / จะไม่ไป ~ cha mai pai : P : จะ dulu, baru ไม่ / ทำงาน ~ tham ngan : K => Saya : S / tidak akan pergi : P / bekerja : K`,
    },
    "Perbandingan: กว่า dan ที่สุด": {
      analogy:
        "Anggap กว่า seperti tanda '>' di soal matematika: kereta cepat > bus. Kata sifatnya ditulis dulu, baru กว่า, dan kata 'daripada' sudah termasuk di dalam tandanya.",
      formula: "S + P + กว่า + pembanding",
      steps: [
        "Sebut yang dibandingkan, lalu kata sifatnya: รถไฟเร็ว.",
        "Tambah กว่า dan pembandingnya: รถไฟเร็วกว่ารถเมล์.",
        "Paling? Kata sifat + ที่สุด: อร่อยที่สุด.",
        "Jangan taruh กว่า di depan kata sifat, dan jangan gabung dengan ที่สุด.",
      ],
      parse: `รถไฟ ~ rot fai : S / เร็วกว่า ~ reo kwa : P : กว่า sesudah kata sifat / รถเมล์ ~ rot me : K => Kereta : S / lebih cepat : P / daripada bus : K
ร้านนี้ ~ ran ni : S / อร่อยที่สุด ~ aroi thi sut : P : ที่สุด = paling => Warung ini : S / paling enak : P`,
    },
    "Bisa: ได้, เป็น, dan ไหว": {
      analogy:
        "Tiga 'bisa' ini seperti tiga jenis kartu. ได้ kartu izin umum, เป็น seperti SIM karena kamu sudah belajar caranya, ไหว seperti baterai tenaga yang masih tersisa. Ketiganya ditaruh di belakang.",
      formula: "S + P + O + ได้ / เป็น / ไหว",
      steps: [
        "Tentukan jenisnya: bisa umum atau boleh (ได้), keterampilan yang dipelajari (เป็น), atau sanggup secara tenaga (ไหว).",
        "Taruh di akhir, setelah kata kerja dan objeknya: ว่ายน้ำเป็น.",
        "Tidak bisa: ไม่ได้, ไม่เป็น, ไม่ไหว. Hati-hati, ได้ di depan kata kerja artinya lain.",
      ],
      parse: `ฉัน ~ chan : S / พูด ~ phut : P / ภาษาไทย ~ phasa thai : O / ได้ ~ dai : P : ได้ = bisa, di belakang / นิดหน่อย ~ nit noi : K => Saya : S / bisa berbicara : P / bahasa Thai : O / sedikit : K
เขา ~ khao : S / ว่ายน้ำ ~ wai nam : P / ไม่เป็น ~ mai pen : P : เป็น = bisa karena belajar => Dia : S / tidak bisa berenang : P`,
    },
    // B2
    "Pasif dengan ถูก dan ได้รับ": {
      analogy:
        "Pilih pasif Thai seperti memilih stiker sedih atau senang. ถูก untuk kejadian sial, seperti dompet dicuri. ได้รับ untuk kabar baik atau netral, seperti diundang ke pesta.",
      formula: "S + ถูก + P",
      steps: [
        "Kejadiannya merugikan? Pakai ถูก + kata kerja: ถูกขโมย.",
        "Mau sebut pelakunya? Sisipkan di antara ถูก dan kata kerja: ถูกแม่ดุ.",
        "Menguntungkan atau netral? Pakai ได้รับ: ได้รับเชิญ.",
        "Tidak semua 'di-' perlu ถูก. Obrolan sehari-hari sering tanpa penanda pasif.",
      ],
      parse: `กระเป๋าสตางค์ของฉัน ~ krapao satang khong chan : S / ถูกขโมย ~ thuk khamoi : P : ถูก = di- (sial) => Dompet saya : S / dicuri : P
เขา ~ khao : S / ได้รับเชิญ ~ dai rap choen : P : ได้รับ = di- (baik) / ไปงานแต่งงาน ~ pai ngan taengngan : K => Dia : S / diundang : P / ke pesta pernikahan : K`,
    },
    "Kalimat pengandaian: ถ้า…ก็, ถ้า…คง…แล้ว": {
      analogy:
        "ถ้า dan ก็ seperti saklar dan lampu: tekan ถ้า (kalau), lalu ก็ menyalakan akibatnya. Untuk 'kalau saja tadi…', pakai คง yang terdengar seperti tebakan, lalu tutup dengan แล้ว.",
      formula: "ถ้า + S + P, + S + ก็ + จะ + P",
      steps: [
        "Buka syarat dengan ถ้า: ถ้าฝนตก.",
        "Induk kalimat: subjek dulu, lalu ก็ dan kata kerjanya: เราก็จะไม่ไป.",
        "Pengandaian yang tidak terjadi? Pakai คง di induk kalimat, dan แล้ว di akhir untuk masa lalu.",
        "Jangan taruh ก็ di depan subjek. Yang benar เราก็, bukan ก็เรา.",
      ],
      parse: `ถ้าฝนตก ~ tha fon tok : K : anak kalimat pengandaian / เรา ~ rao : S / ก็จะไม่ไป ~ ko cha mai pai : P : ก็ sesudah subjek => Kalau hujan : K / kita : S / tidak akan pergi : P
ถ้าออกเร็วกว่านี้ ~ tha ok reo kwa ni : K : pengandaian tidak nyata / คงไม่พลาด ~ khong mai phlat : P : คง = pasti, nada dugaan / รถไฟแล้ว ~ rot fai laeo : O : แล้ว untuk masa lalu => Kalau berangkat lebih awal : K / (saya) : S : tidak diucapkan / pasti tidak ketinggalan : P / kereta : O`,
    },
    "Kata penghubung relatif: ที่ dan ซึ่ง": {
      analogy:
        "ที่ itu 'yang' versi kaos, cocok dipakai di mana saja. ซึ่ง itu 'yang' versi jas, cocok untuk tulisan dan berita. Keduanya ditaruh langsung setelah kata benda, persis seperti 'yang'.",
      formula: "S + ที่ + anak kalimat + P",
      steps: [
        "Taruh ที่ langsung setelah kata benda: เพื่อนที่ช่วยฉัน.",
        "Susun anak kalimatnya seperti biasa, lalu lanjutkan induk kalimatnya.",
        "Tulisan resmi dengan keterangan tambahan? Pakai ซึ่ง dan pisahkan dengan spasi.",
        "Jangan pakai ซึ่ง waktu ngobrol santai, kedengarannya seperti membaca berita.",
      ],
      parse: `เพื่อนที่ช่วยฉัน ~ phuean thi chuai chan : S : ที่ = yang / มา ~ ma : P / จากเชียงใหม่ ~ chak Chiang Mai : K => Teman yang membantu saya : S / berasal : P / dari Chiang Mai : K
หนังสือที่คุณแนะนำ ~ nangsue thi khun naenam : S : ที่ langsung setelah benda / สนุกมาก ~ sanuk mak : P => Buku yang kamu sarankan : S / seru sekali : P`,
    },
    "Kalimat tidak langsung: บอกว่า, ถามว่า": {
      analogy:
        "ว่า seperti tombol 'teruskan' di WhatsApp: ucapan orang diteruskan apa adanya, kata kerjanya tidak diubah. Kalau isinya suruhan, tombolnya ganti jadi ให้.",
      formula: "S + บอก + ว่า + anak kalimat",
      steps: [
        "Melaporkan informasi? บอกว่า atau พูดว่า + isi ucapannya.",
        "Melaporkan pertanyaan? ถามว่า, dan penanda tanya aslinya tetap: หรือยัง, ไหม.",
        "Melaporkan suruhan? บอกให้ + kata kerja. Jangan tertukar dengan บอกว่า.",
      ],
      parse: `เขา ~ khao : S / บอก ~ bok : P / ว่าเหนื่อย ~ wa nueai : O : anak kalimat sebagai objek => Dia : S / bilang : P / (bahwa) dia lelah : O
แม่ ~ mae : S / ถาม ~ tham : P / ว่ากินข้าวหรือยัง ~ wa kin khao rue yang : O : หรือยัง tetap dipakai => Ibu : S / bertanya : P / apakah saya sudah makan : O`,
    },
    // C1
    "Bahasa tulis: การ dan ความ": {
      analogy:
        "การ dan ความ seperti dua cetakan. การ mencetak kegiatan jadi kata benda, mirip pe-an: การพัฒนา, pembangunan. ความ mencetak sifat dan perasaan, mirip ke-an: ความสุข, kebahagiaan.",
      formula: "การ / ความ + kata dasar + P",
      steps: [
        "Kata dasarnya tindakan? Tambah การ: การตัดสินใจ, keputusan.",
        "Kata dasarnya sifat atau perasaan? Tambah ความ: ความปลอดภัย, keselamatan.",
        "Pakai hasilnya seperti kata benda biasa, sering sebagai S.",
        "Jangan pasang การ pada kata sifat. Bukan การสุข, tapi ความสุข.",
      ],
      parse: `การพัฒนาเศรษฐกิจ ~ kan phatthana setthakit : S : การ + kata kerja / ต้องใช้ ~ tong chai : P / เวลา ~ wela : O => Pembangunan ekonomi : S / membutuhkan : P / waktu : O
ความปลอดภัยของประชาชน ~ khwam plot phai khong prachachon : S : ความ + kata sifat / สำคัญที่สุด ~ samkhan thi sut : P => Keselamatan rakyat : S / paling penting : P`,
    },
    "Penghubung argumen resmi": {
      analogy:
        "Penghubung resmi Thai itu seperti rambu penunjuk arah di esai: เนื่องจาก memberi alasan, อย่างไรก็ตาม belok ke arah sebaliknya. Pasangan เนื่องจาก … จึง mirip 'karena … maka' di surat resmi.",
      formula: "เนื่องจาก + anak kalimat, + S + จึง + P",
      steps: [
        "Tentukan hubungannya: alasan (เนื่องจาก), lawan (อย่างไรก็ตาม, ในขณะที่), atau penjelasan (กล่าวคือ).",
        "Alasan? Buka dengan เนื่องจาก, lalu pasang จึง di induk kalimat.",
        "Taruh จึง setelah subjek, tepat sebelum kata kerja. Jangan di awal kalimat seperti 'maka'.",
      ],
      parse: `เนื่องจากฝนตกหนัก ~ nueang chak fon tok nak : K : anak kalimat sebab / การแข่งขัน ~ kan khaeng khan : S / จึงถูกยกเลิก ~ chueng thuk yok loek : P : จึง sesudah subjek => Karena hujan lebat : K / pertandingan : S / dibatalkan : P
ภาคเหนือ ~ phak nuea : S / มีฝนมาก ~ mi fon mak : P / ในขณะที่ภาคอีสานแห้งแล้ง ~ nai khana thi phak isan haeng laeng : K : ในขณะที่ = sementara => Utara : S / banyak hujan : P / sementara timur laut kering : K`,
    },
    "Kata kerja seri dan arah": {
      analogy:
        "Kata kerja arah seperti tombol lift. ขึ้น naik, untuk yang bertambah atau membaik. ลง turun, untuk yang berkurang atau memburuk. Tombolnya ditempel di belakang kata sifat: ดีขึ้น, membaik.",
      formula: "S + P + ขึ้น / ลง / ไป",
      steps: [
        "Rangkai kata kerja berurutan tanpa kata sambung: เดินไปซื้อ.",
        "Ada perubahan? Tempel kata arah di belakang: ขึ้น bertambah atau membaik, ลง berkurang atau memburuk.",
        "Berubah dari keadaan semula? Pakai ไป: เปลี่ยนไป.",
        "Pikirkan arahnya, bukan kata Indonesianya: 'makin kurus' itu ผอมลง, karena beratnya turun.",
      ],
      parse: `สถานการณ์ ~ sathanakan : S / ดีขึ้น ~ di khuen : P : ขึ้น = membaik / มาก ~ mak : K => Keadaan : S / jauh : K / membaik : P
ราคาสินค้า ~ rakha sinkha : S / แพงขึ้นเรื่อยๆ ~ phaeng khuen rueai rueai : P : ขึ้น = bertambah => Harga barang : S / terus naik : P`,
    },
    "Partikel penahan dan penekanan: ก็, เลย, จึง": {
      analogy:
        "เลย dan จึง itu kembar beda gaya. เลย si santai yang muncul di obrolan, จึง si rapi yang muncul di surat dan berita. ก็ si serba bisa: bisa berarti juga, maka, atau pelunak jawaban.",
      formula: "S + เลย / จึง + P",
      steps: [
        "Ngobrol? Pakai เลย untuk 'jadi': ไม่มีเวลา เลยไม่ได้ไป.",
        "Menulis resmi? Pakai จึง: เขาป่วย จึงไม่ได้มาประชุม.",
        "Taruh keduanya setelah subjek, di depan kata kerja.",
        "Hati-hati, เลย di akhir kalimat negatif artinya 'sama sekali': ไม่เข้าใจเลย.",
      ],
      parse: `ไม่มีเวลา ~ mai mi wela : K : sebab / เลยไม่ได้ไป ~ loei mai dai pai : P : เลย = jadi (lisan) => Tidak ada waktu : K / (saya) : S : tidak diucapkan / jadi tidak pergi : P
เขา ~ khao : S / ป่วย ~ puai : P / จึงไม่ได้มาประชุม ~ chueng mai dai ma prachum : P : จึง = maka (tulisan) => Dia : S / sakit : P / maka tidak datang ke rapat : P`,
    },
    // C2
    "Bahasa kerajaan dan bahasa resmi (ราชาศัพท์)": {
      analogy:
        "ราชาศัพท์ itu seperti krama inggil di keraton: untuk raja, 'pergi' bukan ไป tapi เสด็จ. Kata kerja lain cukup diberi awalan ทรง, seperti memasang mahkota kecil di depannya.",
      formula: "S + ทรง + P + K",
      steps: [
        "Subjeknya raja atau keluarga kerajaan? Ganti kosakatanya.",
        "Kata kerja yang punya kata khusus, pakai kata itu: เสด็จ (pergi, datang), ตรัส (berbicara).",
        "Yang tidak punya, beri awalan ทรง: ทรงงาน.",
        "Jangan tumpuk ทรง di depan kata kerajaan. ทรงเสด็จ itu berlebihan.",
      ],
      parse: `พระมหากษัตริย์ ~ phra maha kasat : S / เสด็จไป ~ sadet pai : P : เสด็จ = pergi (kerajaan) / เชียงใหม่ ~ Chiang Mai : K => Raja : S / berkunjung : P / ke Chiang Mai : K
พระองค์ ~ phra ong : S : = beliau / ทรงงานหนัก ~ song ngan nak : P : ทรง + kata kerja / เพื่อประชาชน ~ phuea prachachon : K => Beliau : S / bekerja keras : P / untuk rakyat : K`,
    },
    "Surat resmi: เรียน … ขอแสดงความนับถือ": {
      analogy:
        "Surat resmi Thai seperti undangan pernikahan cetakan: pembuka, isi, dan penutupnya hampir selalu sama. เรียน di awal sama dengan 'Kepada Yth.', ขอแสดงความนับถือ di akhir sama dengan 'Hormat kami'.",
      formula: "จึง + เรียนมา + เพื่อโปรด + P",
      steps: [
        "Buka dengan เรียน + jabatan penerima: เรียน ผู้อำนวยการ. Pejabat yang sangat tinggi: กราบเรียน.",
        "Mulai paragraf pertama dengan ตามที่ (sehubungan dengan).",
        "Tutup isinya dengan จึงเรียนมาเพื่อโปรดทราบ atau เพื่อโปรดพิจารณา, lalu ขอแสดงความนับถือ.",
        "Jangan buka surat resmi dengan สวัสดี. Itu cocok untuk email biasa.",
      ],
      parse: `จึง ~ chueng : K : = demikian / เรียนมา ~ rian ma : P : เรียน = menyampaikan (sopan) / เพื่อโปรดทราบ ~ phuea prot sap : K : = untuk diketahui => Demikian : K / (kami) : S : tidak diucapkan / sampaikan : P / untuk diketahui : K
จึง ~ chueng : K / เรียนมา ~ rian ma : P / เพื่อโปรดพิจารณา ~ phuea prot phicharana : K : = untuk dipertimbangkan => Demikian : K / (kami) : S : tidak diucapkan / sampaikan : P / untuk dipertimbangkan : K`,
    },
    "Kata majemuk berima dan berpasangan": {
      analogy:
        "คำซ้อน seperti pasangan 'hiruk-pikuk' atau 'sanak saudara': dua kata yang mirip digandeng supaya maknanya lebih luas dan bunyinya berirama. Pasangannya sudah paten, jadi jangan dibalik.",
      formula: "kata + kata bermakna mirip",
      steps: [
        "Kenali pasangannya: dua kata yang maknanya mirip atau saling melengkapi, seperti บ้าน dan เรือน.",
        "Pakai gabungannya sebagai satu kata: บ้านเรือน, rumah-rumah.",
        "Hafalkan urutannya apa adanya. Jangan dibalik, dan jangan ganti salah satunya dengan sinonim.",
      ],
      parse: `หมู่บ้านนี้ ~ mu ban ni : S / เงียบเหงา ~ ngiap ngao : P : เงียบ + เหงา = sepi sunyi / มาก ~ mak : K => Desa ini : S / sangat : K / sepi : P
บ้านเรือน ~ ban ruean : S : บ้าน + เรือน = rumah-rumah / เสียหาย ~ sia hai : P / จากน้ำท่วม ~ chak nam thuam : K => Rumah-rumah : S / rusak : P / akibat banjir : K`,
    },
    "Samnuan (สำนวน) sehari-hari": {
      analogy:
        "สำนวน itu seperti 'panjang tangan' atau 'buah bibir': gambarnya sehari-hari, maknanya kiasan. ขี่ช้างจับตั๊กแตน, naik gajah untuk menangkap belalang, artinya usaha besar untuk hasil kecil.",
      formula: "situasi + เหมือน + สำนวน",
      steps: [
        "Hafalkan สำนวน bersama maknanya, jangan diartikan per kata.",
        "Ceritakan situasinya dulu, lalu tutup dengan สำนวน yang cocok, sering diawali เหมือน.",
        "Pakai di obrolan atau tulisan santai. Hindari di tulisan yang sangat resmi.",
      ],
      parse: `ลงทุนขนาดนี้เพื่อกำไรนิดเดียว ~ long thun khanat ni phuea kamrai nit diao : S : situasinya / ขี่ช้างจับตั๊กแตน ~ khi chang chap takkataen : P : harfiah naik gajah tangkap belalang / ชัดๆ ~ chat chat : K => Modal sebesar ini untuk untung sedikit : S / jelas : K / usaha besar hasil kecil : P
ได้คอมพิวเตอร์ทั้งที่ใช้ไม่เป็น ~ dai khomphiotoe thang thi chai mai pen : K : situasinya / เหมือน ~ muean : P : = seperti / หัวล้านได้หวี ~ hua lan dai wi : Pel : si botak dapat sisir => Dapat komputer padahal tidak bisa memakainya : K / seperti : P / si botak dapat sisir : Pel`,
    },
  },
};

export default data;
