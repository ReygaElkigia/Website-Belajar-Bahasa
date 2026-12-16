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
  },
};

export default data;
