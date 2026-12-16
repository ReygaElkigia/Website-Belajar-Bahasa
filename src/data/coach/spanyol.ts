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
    // A2–B1
    "Pretérito indefinido dan imperfecto": {
      analogy:
        "Anggap cerita masa lalu seperti film. Imperfecto itu latarnya: hujan yang terus turun, kebiasaan waktu kecil. Indefinido itu adegan yang terjadi sekali lalu selesai, seperti pintu yang tiba-tiba dibanting.",
      formula: "K + (S) + P + O",
      steps: [
        "Ada kata waktu yang sudah selesai, seperti ayer atau el año pasado? Pakai indefinido: visité.",
        "Kebiasaan, keadaan, atau latar di masa lalu? Pakai imperfecto: jugaba, era.",
        "Jangan pakai imperfecto untuk kejadian sekali yang sudah selesai.",
      ],
      parse: `Ayer : K / visité : P : indefinido, sekali dan selesai / a mi abuela : O : a untuk orang => Kemarin : K / (saya) : S : tidak diucapkan / mengunjungi : P / nenek saya : O
De niño : K / jugaba : P : imperfecto, kebiasaan / al fútbol : O => Waktu kecil : K / (saya) : S : tidak diucapkan / bermain : P / sepak bola : O`,
    },
    "Pretérito perfecto: he comido, ya, todavía no": {
      analogy:
        "Pretérito perfecto itu seperti daftar centang hari ini yang belum ditutup. Harinya masih berjalan, jadi yang sudah kamu kerjakan masih terasa nyambung dengan sekarang: hoy he trabajado mucho.",
      formula: "(S) + haber + participio + O",
      steps: [
        "Cari penanda waktu yang belum selesai: hoy, esta semana, ya, todavía no, alguna vez.",
        "Pasang haber sesuai pelaku: he, has, ha, hemos, han.",
        "Tambahkan participio -ado atau -ido. Hafalkan yang tak beraturan: hecho, visto, dicho.",
      ],
      parse: `Hoy : K / he trabajado : P : haber + participio / mucho : K => Hari ini : K / (saya) : S : tidak diucapkan / sudah bekerja : P / keras : K
Todavía no hemos visto : P : todavía no = belum, visto tak beraturan / esa película : O => (Kami) : S : tidak diucapkan / belum menonton : P / film itu : O`,
    },
    "Masa depan: ir a + infinitif dan futuro": {
      analogy:
        "Ir a + infinitif itu seperti jadwal yang sudah kamu catat di kalender HP: voy a estudiar esta noche. Futuro lebih mirip ramalan cuaca atau rencana yang masih jauh: mañana lloverá.",
      formula: "(S) + ir + a + infinitif + K",
      steps: [
        "Rencana dekat yang sudah pasti? Pakai ir a + infinitif, dengan ir dikonjugasi: voy, vas, va, vamos.",
        "Untuk futuro, tempel -é, -ás, -á, -emos, -án pada infinitif utuh: viajaré.",
        "Hafalkan akar khusus: haré, tendré, vendré.",
        "Jangan lupa a: vamos a cenar, bukan vamos cenar.",
      ],
      parse: `Voy a estudiar : P : ir + a + infinitif / esta noche : K => (Saya) : S : tidak diucapkan / akan belajar : P / malam ini : K
Mañana : K / lloverá : P : futuro, -á => Besok : K / akan hujan : P`,
    },
    "Perbandingan: más … que": {
      analogy:
        "Bayangkan timbangan di pasar. Más berarti piring ini lebih berat, menos lebih ringan, tan … como berarti seimbang. Que adalah kata 'daripada' yang menunjuk piring satunya.",
      formula: "S + es + más + sifat + que + K",
      steps: [
        "Lebih: más + sifat + que. Kurang: menos + sifat + que.",
        "Sama: tan + sifat + como.",
        "Sifatnya tetap ikut gender: mi casa es más pequeña.",
        "Jangan tulis más mejor, cukup mejor. 'Daripada' juga bukan de, tapi que.",
      ],
      parse: `Madrid : S / es más grande : P : más = lebih / que Sevilla : K : que = daripada => Madrid : S / lebih besar : P / daripada Sevilla : K
Mi hermana : S / es tan alta : P : tan … como = sama / como yo : K => Saudara perempuan saya : S / sama tingginya : P / dengan saya : K`,
    },
    // B2
    "Subjuntivo dalam klausa keterangan": {
      analogy:
        "Subjuntivo itu seperti tiket konser untuk acara yang belum berlangsung: rencananya ada, tapi belum terjadi. Setelah para que, atau cuando untuk masa depan, kata kerjanya memakai bentuk 'belum terjadi' ini.",
      formula: "(S) + P + para que + subjuntivo",
      steps: [
        "Para que, antes de que, sin que: selalu subjuntivo.",
        "Cuando, hasta que, en cuanto: subjuntivo kalau kejadiannya belum terjadi.",
        "Kebiasaan atau masa lalu tetap indikatif: cuando termino, cuando terminé.",
        "Jangan pakai futuro setelah cuando: cuando termine, bukan cuando terminaré.",
      ],
      parse: `Te lo explico : P : te = kepadamu, lo = hal itu / para que lo entiendas : K : anak kalimat tujuan, subjuntivo => (Saya) : S : tidak diucapkan / menjelaskannya : P / supaya kamu mengerti : K
Cuando termine el proyecto : K : anak kalimat waktu, belum terjadi / me tomaré : P / unas vacaciones : O => Setelah proyeknya selesai : K / (saya) : S : tidak diucapkan / akan mengambil : P / liburan : O`,
    },
    "Kalimat pengandaian dengan imperfecto de subjuntivo": {
      analogy:
        "Si tuviera itu seperti mengkhayal sambil melihat katalog belanja online: 'kalau saya punya uang, saya beli'. Si hubiera seperti memandangi tiket kereta yang sudah hangus: kamu cuma bisa bilang 'kalau tadi...'.",
      formula: "Si + imperfecto de subjuntivo, + (S) + P + O",
      steps: [
        "Tidak nyata sekarang: si + tuviera atau fuera, lalu condicional -ía: aprendería.",
        "Masa lalu yang tidak terjadi: si + hubiera + participio, lalu habría + participio.",
        "Jangan pakai condicional setelah si: si tuviera, bukan si tendría.",
      ],
      parse: `Si tuviera más tiempo : K : anak kalimat pengandaian / aprendería : P : condicional / japonés : O => Kalau saya punya lebih banyak waktu : K / (saya) : S : tidak diucapkan / akan belajar : P / bahasa Jepang : O
Si yo fuera tú : K : anak kalimat pengandaian / aceptaría : P / la oferta : O => Kalau saya jadi kamu : K / (saya) : S : tidak diucapkan / akan menerima : P / tawarannya : O`,
    },
    "Voz pasiva dan pasiva refleja": {
      analogy:
        "Ingat tulisan 'Dijual' di kaca mobil bekas? Yang penting mobilnya, bukan siapa penjualnya. Se vende persis seperti tulisan itu, sedangkan fue inaugurado terdengar seperti pembaca berita di TV.",
      formula: "S + ser + participio + por + K",
      steps: [
        "Berita atau teks resmi: ser + participio, el puente fue inaugurado.",
        "Samakan participio dengan subjeknya: las calles fueron cerradas.",
        "Sehari-hari pakai se + kata kerja yang ikut jumlah benda: se vende un piso, se venden pisos.",
        "Jangan tambahkan por + pelaku pada bentuk se.",
      ],
      parse: `El puente : S : yang dikenai / fue inaugurado : P : ser + participio / por el alcalde : K : pelaku => Jembatan itu : S / diresmikan : P / oleh wali kota : K : pelaku
Se buscan : P : -n karena jamak / voluntarios : S => Dicari : P / sukarelawan : S`,
    },
    "Estilo indirecto": {
      analogy:
        "Estilo indirecto itu seperti meneruskan pesan suara ke grup keluarga. Kamu tidak memutar rekamannya, tapi menceritakan ulang: 'Kakak bilang dia capek'. Karena ceritanya sudah lewat, kalanya mundur satu langkah.",
      formula: "(S) + dijo + que + anak kalimat",
      steps: [
        "Kata pengantarnya lampau, misalnya dijo? Mundurkan kalanya.",
        "Presente jadi imperfecto: estoy jadi estaba. Futuro jadi condicional: llegaré jadi llegaría.",
        "Pertanyaan ya/tidak pakai si: me preguntó si había terminado.",
        "Perintah jadi que + imperfecto de subjuntivo: nos pidió que llegáramos.",
      ],
      parse: `Dijo : P / que estaba cansada : O : anak kalimat sebagai objek, estoy jadi estaba => (Dia) : S : tidak diucapkan / bilang : P / bahwa dia lelah : O
Me preguntó : P : me = kepada saya / si había terminado : O : anak kalimat sebagai objek, si = apakah => (Dia) : S : tidak diucapkan / bertanya kepada saya : P / apakah saya sudah selesai : O`,
    },
    // C1
    "Nominalización dan gaya tulis resmi": {
      analogy:
        "Nominalisasi itu seperti mengubah kalimat 'harga naik' jadi judul berita 'Kenaikan harga'. Kata kerjanya dimasukkan ke kardus kata benda supaya kalimat resmi terasa padat.",
      formula: "benda turunan + de + benda + P + O",
      steps: [
        "Cari kata kerjanya: aumentar, aplicar, crecer.",
        "Ubah jadi kata benda: el aumento, la aplicación, el crecimiento.",
        "Sambungkan pelaku atau objeknya dengan de: el aumento de los precios.",
        "Jangan menumpuk de terlalu banyak dalam satu frasa.",
      ],
      parse: `El aumento de los precios : S : aumentar jadi el aumento / preocupa : P / a los consumidores : O => Kenaikan harga : S / meresahkan : P / konsumen : O
La aplicación de la reforma : S : aplicar jadi la aplicación / llevará : P / tiempo : O => Penerapan reformasi itu : S / akan memakan : P / waktu : O`,
    },
    "Oraciones concesivas: por mucho que, por más que, si bien": {
      analogy:
        "Por mucho que itu seperti bilang 'mau kamu rayu sampai kapan pun': rayuannya belum tentu terjadi, jadi pakai subjuntivo. Si bien seperti 'memang benar …, tapi': kamu mengakui fakta, jadi pakai indikatif.",
      formula: "Por mucho que + subjuntivo, + (S) + P",
      steps: [
        "Maksudnya 'sekeras atau sebanyak apa pun'? Pakai por mucho que atau por más que + subjuntivo.",
        "Mengakui fakta dengan nada resmi? Pakai si bien + indikatif.",
        "Jangan tulis si bien sea. Yang benar si bien es.",
      ],
      parse: `Por mucho que insistas : K : anak kalimat pertentangan, subjuntivo / no cambiaré de opinión : P => Sekeras apa pun kamu memaksa : K / (saya) : S : tidak diucapkan / tidak akan berubah pikiran : P
Si bien el proyecto es costoso : K : si bien + indikatif / es necesario : P => Walaupun proyek ini mahal : K / (proyek ini) : S : tidak diucapkan / perlu : P`,
    },
    "Perífrasis verbales": {
      analogy:
        "Perífrasis itu seperti stiker keterangan di status WhatsApp: 'baru saja', 'masih', 'lagi-lagi'. Kata kerja utamanya tetap sama, stikernya yang memberi tahu waktunya.",
      formula: "(S) + llevar + K + gerundio",
      steps: [
        "Baru saja: acabar de + infinitif. Lagi: volver a + infinitif.",
        "Masih terus: seguir + gerundio. Hampir: estar a punto de + infinitif.",
        "Sudah berapa lama sampai sekarang: llevar + waktu + gerundio.",
        "Jangan tulis sigue a llover. Yang benar sigue lloviendo.",
      ],
      parse: `Llevo : P : llevar = sudah selama / cinco años : K / viviendo : P : gerundio / en Madrid : K => (Saya) : S : tidak diucapkan / sudah tinggal : P / di Madrid : K / selama lima tahun : K
Acaba de salir : P : acabar de = baru saja / el informe : S => Laporannya : S / baru saja terbit : P`,
    },
    "Conectores argumentativos": {
      analogy:
        "Penghubung itu seperti rambu lalu lintas di esai. No obstante menyuruh pembaca belok, de ahí que menunjuk akibat, en definitiva memberi tanda 'hampir sampai'. Tanpa rambu, pembaca gampang tersesat.",
      formula: "Dado que + anak kalimat, + S + P",
      steps: [
        "Sebab yang sudah diketahui: dado que. Kontras: no obstante atau en cambio.",
        "Akibat: de ahí que + subjuntivo, walaupun akibatnya nyata.",
        "Menutup argumen: en definitiva.",
        "Jangan tulis de ahí que fracasó. Yang baku de ahí que fracasara.",
      ],
      parse: `Dado que no hay presupuesto : K : anak kalimat sebab / el proyecto : S / se aplaza : P : se = di- => Mengingat tidak ada anggaran : K / proyek itu : S / ditunda : P
En definitiva : K : penutup argumen / la propuesta : S / merece : P / una segunda oportunidad : O => Pada akhirnya : K / usulan itu : S / layak mendapat : P / kesempatan kedua : O`,
    },
    // C2
    "Futuro de subjuntivo dan bahasa hukum": {
      analogy:
        "Futuro de subjuntivo itu seperti mesin ketik di kantor notaris: hampir tidak dipakai lagi, tapi masih ada di dokumen hukum dan peribahasa lama. Kamu cukup bisa mengenalinya.",
      formula: "El que + P (-re) + O, + P",
      steps: [
        "Kenali bentuknya: mirip -ra, tapi berakhiran -re: hubiere, fuere.",
        "Cari di teks hukum dan peribahasa: el que infringiere, sea lo que fuere.",
        "Dalam tulisanmu sendiri, pakai presente de subjuntivo: el que infrinja.",
        "Jangan anggap hubiere salah ketik dari hubiera. Bentuknya memang sah.",
      ],
      parse: `El que infringiere esta norma : S : -re, futuro de subjuntivo / será sancionado : P : pasif => Siapa pun yang melanggar aturan ini : S / akan dikenai sanksi : P
Sea lo que fuere : K : fuere dari ser / seguiremos adelante : P => Apa pun yang terjadi : K / (kita) : S : tidak diucapkan / akan terus maju : P`,
    },
    "Carta formal: rumus surat resmi": {
      analogy:
        "Surat resmi Spanyol itu seperti seragam upacara: potongannya sudah baku dari salam sampai penutup. Estimado señor: itu kerahnya, Atentamente itu sepatunya, dan usted dipakai rapi dari awal sampai akhir.",
      formula: "Estimado señor: + Por medio de la presente + isi + Atentamente",
      steps: [
        "Buka dengan Estimado señor: atau Estimada señora:, pakai titik dua.",
        "Masuk ke isi dengan Por medio de la presente.",
        "Menjelang akhir: Quedo a la espera de su respuesta, lalu Atentamente.",
        "Pakai usted dari awal sampai akhir, jangan pindah ke tú.",
      ],
      parse: `Por medio de la presente : K : = dengan surat ini / solicito : P : -o = saya / una cita : O => Dengan surat ini : K / (saya) : S : tidak diucapkan / memohon : P / sebuah pertemuan : O
Quedo a la espera : P : = saya menunggu / de su respuesta : O : su = Anda, sopan => (Saya) : S : tidak diucapkan / menunggu : P / balasan Anda : O`,
    },
    "Matices del subjuntivo: el hecho de que, que yo sepa": {
      analogy:
        "El hecho de que itu seperti memotret kejadian lalu memberinya komentar: faktanya sudah diketahui, yang penting reaksimu. Que yo sepa seperti bilang 'setahu saya, ya', selalu dengan sedikit ragu.",
      formula: "El hecho de que + subjuntivo + O + P",
      steps: [
        "Menilai fakta yang sudah diketahui? Pakai el hecho de que + subjuntivo.",
        "Sepengetahuan saya: que yo sepa, selalu subjuntivo.",
        "Menyangkal alasan yang dikira orang: no es que + subjuntivo, lalu es que + indikatif.",
        "Jangan tulis no es que no quiero. Yang benar no es que no quiera.",
      ],
      parse: `El hecho de que no haya venido : S : anak kalimat, subjuntivo / me : O / preocupa : P => Kenyataan bahwa dia tidak datang : S / mengkhawatirkan : P / saya : O
Que yo sepa : K : selalu subjuntivo / la reunión : S / sigue en pie : P : = tetap jadi => Sepengetahuan saya : K / rapatnya : S / tetap jadi : P`,
    },
    "Modismos y frases hechas": {
      analogy:
        "Modismo itu seperti ungkapan 'makan hati' atau 'buah bibir': kalau diterjemahkan kata per kata, orang asing malah bingung. Hafalkan sebagai satu paket, lalu ubah kata kerjanya saja.",
      formula: "S + cuesta + un ojo de la cara",
      steps: [
        "Hafalkan ungkapannya utuh: meter la pata, tomar el pelo.",
        "Konjugasikan kata kerjanya saja: metí la pata, me estás tomando el pelo.",
        "Jangan terjemahkan kata per kata.",
        "Hindari dalam tulisan resmi, karena nadanya santai.",
      ],
      parse: `Este coche : S / cuesta un ojo de la cara : P : harfiah, seharga satu mata => Mobil ini : S / mahal sekali : P
Metí la pata : P : harfiah, memasukkan kaki / en la reunión : K => (Saya) : S : tidak diucapkan / berbuat salah : P / di rapat tadi : K`,
    },
  },
};

export default data;
