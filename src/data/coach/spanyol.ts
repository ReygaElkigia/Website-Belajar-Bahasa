import type { CoachFile } from "./types";

/** Trik guru les bahasa Spanyol. */
const data: CoachFile = {
  intro: {
    "Kata benda maskulin dan feminin": {
      analogy:
        "Anggap kata benda Spanyol seperti murid yang dibagi ke dua barisan upacara: barisan el dan barisan la. Kata sifat yang menemaninya harus ikut berdiri di barisan yang sama.",
      formula: "el/la + benda + sifat",
      steps: [
        "Cek akhiran bendanya: -o biasanya el, -a biasanya la.",
        "Pasang artikelnya di depan: la casa.",
        "Taruh kata sifat di belakang, dengan akhiran yang cocok: la casa blanca.",
      ],
      parse: `La casa blanca : S : casa feminin, jadi la dan blanca / es grande : P => Rumah putih itu : S / besar : P`,
    },
    "Subjek sering dihilangkan": {
      analogy:
        "Seperti chat WhatsApp dari nomor yang sudah kamu simpan. Namanya sudah muncul di atas, jadi pengirimnya tidak perlu menulis 'ini saya'. Akhiran kata kerja Spanyol bekerja seperti nama kontak itu.",
      formula: "(S) + P + O",
      steps: [
        "Lihat akhiran kata kerjanya: -o berarti saya, -as berarti kamu.",
        "Pelakunya sudah jelas, jadi yo atau tú boleh dibuang.",
        "Pakai yo atau tú lagi kalau mau menegaskan.",
      ],
      parse: `Hablo : P : -o = saya / español : O => (Saya) : S : tidak diucapkan / berbicara : P / bahasa Spanyol : O
¿Hablas : P : -as = kamu / inglés? : O => (Kamu) : S : tidak diucapkan / berbicara : P / bahasa Inggris? : O`,
    },
    'Dua kata "adalah": ser dan estar': {
      analogy:
        "Bayangkan ser seperti data di KTP: pekerjaan, asal, sifat dasar. Estar seperti status WhatsApp: lagi capek, lagi di Bandung, besok sudah lain lagi.",
      formula: "(S) + ser/estar + Pel/K",
      steps: [
        "Tanya dulu: ini identitas atau keadaan sekarang?",
        "Identitas, pekerjaan, asal: pakai ser (soy, eres, es).",
        "Keadaan atau letak: pakai estar (estoy, estás, está).",
      ],
      parse: `Soy : P : ser = identitas / estudiante : Pel => (Saya) : S : tidak diucapkan / (adalah) : P / pelajar : Pel
Estoy : P : estar = keadaan, letak / en Madrid : K => (Saya) : S : tidak diucapkan / (sedang) berada : P / di Madrid : K`,
    },
    "Usted dan tú": {
      analogy:
        "Usted dan tú itu seperti memilih 'Bapak' atau 'kamu'. Ke dosen atau orang yang baru kamu kenal, pakai usted. Ke teman sekelas, tú saja.",
      formula: "usted + kata kerja bentuk dia",
      steps: [
        "Belum akrab atau lebih tua? Pilih usted.",
        "Kata kerjanya pakai bentuk dia: usted habla.",
        "Ke teman, pakai tú dengan akhiran -s: tú hablas.",
      ],
      parse: `¿Habla : P : bentuk usted, sama dengan dia / usted : S / español? : O => Anda : S / berbicara : P / bahasa Spanyol? : O
¿Hablas : P : -as untuk tú / español? : O => (Kamu) : S : tidak diucapkan / berbicara : P / bahasa Spanyol? : O`,
    },
  },
  topics: {
    "Dua gender: el dan la": {
      analogy:
        "Anggap el dan la seperti stiker biru dan merah muda di toples bumbu. Begitu stikernya tertempel, kamu tahu toples itu masuk rak yang mana. Jadi hafalkan kata benda bersama stikernya.",
      formula: "el/la + benda",
      steps: [
        "Hafalkan kata benda baru sekalian dengan artikelnya: el libro, la casa.",
        "Akhiran -dad dan -ción selalu la: la ciudad.",
        "Waspadai pengecualian: el día, el mapa, la mano.",
      ],
      parse: `El libro : S : -o, maskulin / está : P / en la mesa : K : mesa feminin => Buku itu : S / ada : P / di meja : K
La ciudad : S : -dad selalu feminin / es bonita : P => Kota itu : S / indah : P`,
    },
    "Subjek boleh dihilangkan": {
      analogy:
        "Seperti nomor punggung pemain bola: dari angkanya saja penonton tahu siapa pemainnya. Akhiran kata kerja Spanyol adalah nomor punggung itu, jadi nama pelakunya boleh tidak disebut.",
      formula: "(S) + P + K",
      steps: [
        "Pilih akhiran sesuai pelaku: vivo (saya), vives (kamu), vivimos (kami).",
        "Buang yo, tú, atau nosotros kalau tidak perlu ditegaskan.",
        "Akhirannya jangan ikut dibuang: tetap vivo, bukan vive.",
      ],
      parse: `Vivimos : P : -imos = kami / en Yakarta : K => (Kami) : S : tidak diucapkan / tinggal : P / di Jakarta : K
Yo : S : ditegaskan / vivo : P / aquí : K => Saya : S / tinggal : P / di sini : K`,
    },
    "Dua kata 'adalah': ser dan estar": {
      analogy:
        "Anggap ser itu tato dan estar itu stiker. Tato menempel lama, seperti pekerjaan atau asal. Stiker gampang dilepas, seperti rasa capek. Satu pengecualian: letak tempat selalu pakai estar.",
      formula: "S + ser/estar + Pel/K",
      steps: [
        "Identitas, kebangsaan, asal? Pakai ser: es de Chile.",
        "Keadaan saat ini? Pakai estar: estoy cansado.",
        "Letak tempat selalu estar, walaupun tempatnya tidak pernah pindah.",
      ],
      parse: `Mi padre : S / es : P : ser = pekerjaan / médico : Pel => Ayah saya : S / (adalah) : P / dokter : Pel
Barcelona : S / está : P : letak selalu estar / en Cataluña : K => Barcelona : S / terletak : P / di Katalonia : K`,
    },
    "Konjugasi kata kerja": {
      analogy:
        "Bayangkan kata kerja Spanyol seperti kaus tim yang dibordir nama pemakainya. Kausnya sama, habl-, tapi bordir di ujungnya berganti: hablo untuk saya, hablas untuk kamu.",
      formula: "akar + -o / -as / -a / -amos / -an",
      steps: [
        "Lepas akhiran infinitif: hablar jadi habl-, comer jadi com-.",
        "Pilih akhiran sesuai pelaku: -o saya, -as atau -es kamu, -a atau -e dia.",
        "Jangan pakai infinitif sebagai kata kerja utama: yo como, bukan yo comer.",
      ],
      parse: `Como : P : -o = saya / arroz : O / todos los días : K => (Saya) : S : tidak diucapkan / makan : P / nasi : O / setiap hari : K
Mis amigos : S / comen : P : -en = mereka / pan : O => Teman-teman saya : S / makan : P / roti : O`,
    },
    "Umur dan rasa dengan tener: tengo 20 años": {
      analogy:
        "Orang Spanyol tidak bilang 'saya dua puluh tahun', tapi 'saya punya dua puluh tahun'. Anggap umur dan rasa lapar seperti barang di tasmu: kamu membawanya, jadi pakai tener.",
      formula: "S + tener + O",
      steps: [
        "Ingat polanya: umur dan rasa pakai tener, bukan ser atau estar.",
        "Ubah tener sesuai pelaku: tengo, tienes, tiene, tenemos.",
        "Tambahkan bendanya: años, hambre, sed, frío.",
      ],
      parse: `Mi hijo : S / tiene : P : tener = punya / cinco años : O => Anak laki-laki saya : S / punya : P : harfiah, artinya berumur / lima tahun : O`,
    },
    "Kepemilikan: mi, tu, su dan de": {
      analogy:
        "Anggap de seperti kata 'punya' di label botol minum anak sekolah. La casa de Ana dibaca 'rumah punya Ana', urutannya sama dengan bahasa Indonesia, cuma ditambah de.",
      formula: "benda + de + pemilik",
      steps: [
        "Milik saya, kamu, dia: taruh mi, tu, su di depan benda.",
        "Bendanya jamak? Tambah -s: mis hermanos.",
        "Milik orang lain: benda + de + pemilik, misalnya el coche de mi tío.",
      ],
      parse: `El coche de mi tío : S : de = punya / es rojo : P => Mobil paman saya : S / merah : P
Mis padres : S : mis karena jamak / viven : P / en Bogotá : K => Orang tua saya : S / tinggal : P / di Bogotá : K`,
    },
    "Kata ganti objek: lo, la, los, las": {
      analogy:
        "Mirip akhiran -nya waktu kita bilang 'kopinya saya minum'. Bedanya, -nya versi Spanyol ikut jenis bendanya dan ditaruh di depan kata kerja: lo, la, los, las.",
      formula: "lo/la/los/las + P",
      steps: [
        "Cek benda yang diganti: el café jadi lo, la cuenta jadi la.",
        "Taruh kata gantinya tepat sebelum kata kerja: lo tomo.",
        "Ada infinitif? Tempel di belakangnya: probarlas.",
      ],
      parse: `Lo : O : lo = el café / tomo : P / sin azúcar : K => (Saya) : S : tidak diucapkan / minum : P / kopinya : O / tanpa gula : K
La : O : la = la cuenta / pago : P / yo : S : ditegaskan => Saya : S / bayar : P / tagihannya : O`,
    },
    "Jam dan hari: es la una, son las tres": {
      analogy:
        "Anggap jam satu sebagai satu-satunya jam yang datang sendirian, jadi pakai es la una. Jam lainnya datang beramai-ramai, jadi pakai son las dos, son las tres.",
      formula: "P + a las + jam",
      steps: [
        "Jam satu: es la una. Jam lain: son las + angka.",
        "Untuk 'pada jam', pakai a las: a las cinco.",
        "Hari cukup pakai el, tanpa en: el sábado.",
      ],
      parse: `La clase : S / empieza : P / a las diez : K : a las = pada jam => Kelasnya : S / mulai : P / jam sepuluh : K
El sábado : K : tanpa en / voy : P / al cine : K => Hari Sabtu : K / (saya) : S : tidak diucapkan / pergi : P / ke bioskop : K`,
    },
    "Hay dan está: ada dan letak": {
      analogy:
        "Pakai hay waktu kamu baru memberi tahu sesuatu itu ada, seperti 'ada warung di depan'. Pakai está waktu bendanya sudah dikenal dan kamu cuma menunjuk letaknya, seperti 'warung Bu Ani di depan'.",
      formula: "hay + un/una + benda",
      steps: [
        "Bendanya baru disebut, dengan un, una, atau angka? Pakai hay.",
        "Benda tertentu dengan el, la, atau nama? Pakai está.",
        "Hay tidak pernah berubah, walaupun bendanya banyak.",
      ],
      parse: `En esta calle : K / hay : P : tidak berubah / tres restaurantes : S => Di jalan ini : K / ada : P / tiga restoran : S
La estación : S : benda tertentu / está : P / a la derecha : K => Stasiunnya : S / ada : P / di sebelah kanan : K`,
    },
    "Kata tunjuk: este, ese, aquel dan ¿cuánto cuesta?": {
      analogy:
        "Seperti belanja di pasar: este untuk barang yang kamu pegang, ese untuk barang di dekat penjualnya, aquel untuk barang yang digantung jauh di ujung lapak.",
      formula: "este/esta + benda",
      steps: [
        "Ukur jaraknya: dekat saya este, dekat lawan bicara ese, jauh dari keduanya aquel.",
        "Sesuaikan bentuknya: esta camisa, estos zapatos.",
        "Tanya harga: cuesta untuk satu barang, cuestan untuk banyak.",
      ],
      parse: `Esta camiseta : S : esta untuk feminin / cuesta : P : satu barang / diez euros : K => Kaus ini : S / berharga : P / sepuluh euro : K
Quiero : P / aquel bolso negro : O : aquel = jauh => (Saya) : S : tidak diucapkan / mau : P / tas hitam yang di sana itu : O`,
    },
    "Kata kerja refleksif: me levanto, te duchas": {
      analogy:
        "Kata kerja refleksif itu seperti swafoto: pelakunya sekaligus jadi sasaran. Jadi kamu perlu me, te, atau se yang mengarah balik ke pelakunya sendiri.",
      formula: "S + me/te/se + P",
      steps: [
        "Lihat infinitifnya: levantarse berakhiran -se.",
        "Ganti se sesuai pelaku: me (saya), te (kamu), se (dia).",
        "Taruh di depan kata kerja: me levanto.",
      ],
      parse: `Me levanto : P : me untuk saya / a las seis : K => (Saya) : S : tidak diucapkan / bangun : P / jam enam : K
Mi padre : S / se afeita : P : se untuk dia / por la mañana : K => Ayah saya : S / bercukur : P / pada pagi hari : K`,
    },
    "Gustar: me gusta, me gustan": {
      analogy:
        "Bayangkan gustar seperti kata 'menyenangkan'. Me gusta el fútbol artinya 'sepak bola menyenangkan saya', jadi kata kerjanya ikut sepak bola, bukan ikut kamu.",
      formula: "me/te/le + gusta/gustan + S",
      steps: [
        "Cari yang disukai, itulah subjeknya.",
        "Satu benda atau kegiatan: gusta. Banyak benda: gustan.",
        "Taruh me, te, atau le di depan untuk orang yang suka.",
        "Terjemahkan dengan santai: saya suka sepak bola.",
      ],
      parse: `Me : O : = bagi saya / gusta : P : satu benda / el fútbol : S => Sepak bola : S / menyenangkan : P / saya : O
¿Te : O / gustan : P : -n karena jamak / las películas de terror? : S => Film horor : S / menyenangkan : P / kamu? : O`,
    },
  },
};

export default data;
