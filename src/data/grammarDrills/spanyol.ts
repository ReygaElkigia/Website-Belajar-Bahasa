import type { DrillFile } from "./parse";

/** Topik tambahan A1–A2 dan latihan tata bahasa bahasa Spanyol. */
const data: DrillFile = {
  topics: [
    {
      unit: "angka",
      title: "Umur dan rasa dengan tener: tengo 20 años",
      body: "Umur dinyatakan dengan tener (punya): Tengo veinte años, bukan Soy veinte años. Rasa lapar, haus, dingin, panas, dan takut juga memakai tener + kata benda: tengo hambre, tengo sed, tengo frío. Jebakan umum: pelajar Indonesia memakai ser atau estar karena kalimat Indonesia seperti Saya lapar tidak memakai kata kerja.",
      examples: `
Mi hijo tiene cinco años. | Anak laki-laki saya berumur lima tahun.
¿Cuántos años tienes? | Kamu umur berapa?
Tenemos mucha hambre. | Kami lapar sekali.`,
    },
    {
      unit: "keluarga",
      title: "Kepemilikan: mi, tu, su dan de",
      body: "Kata milik diletakkan sebelum kata benda dan ikut jumlahnya: mi hermano, mis hermanos. Nuestro dan vuestro juga ikut gender: nuestra madre. Milik orang lain dinyatakan dengan de: la casa de Ana, bukan Ana casa. Jebakan umum: su bisa berarti miliknya, milik mereka, atau milik Anda, dan menjadi sus bila bendanya jamak.",
      examples: `
Mis padres viven en Bogotá. | Orang tua saya tinggal di Bogotá.
Nuestra abuela cocina muy bien. | Nenek kami pandai memasak.
El coche de mi tío es rojo. | Mobil paman saya berwarna merah.`,
    },
    {
      unit: "makan",
      title: "Kata ganti objek: lo, la, los, las",
      body: "Untuk menggantikan benda yang sudah disebut, Spanyol memakai lo, la, los, las sesuai gender dan jumlah benda itu, mirip -nya dalam bahasa Indonesia. Kata ganti ini diletakkan sebelum kata kerja yang dikonjugasi (Lo quiero), tetapi ditempel di belakang infinitif (Voy a pedirlo). Jebakan umum: memakai lo untuk semua benda, padahal la sopa diganti dengan la.",
      examples: `
¿El café? Lo tomo sin azúcar. | Kopinya? Saya minum tanpa gula.
Las patatas están muy ricas. ¿Quieres probarlas? | Kentangnya enak sekali. Kamu mau mencobanya?
¿Y la cuenta? La pago yo. | Tagihannya? Saya yang bayar.`,
    },
    {
      unit: "waktu",
      title: "Jam dan hari: es la una, son las tres",
      body: "Jam disebut dengan ser + artikel feminin: es la una (tunggal), tetapi son las dos, son las tres (jamak). Pada jam tertentu memakai a las: a las cinco. Hari memakai artikel el tanpa preposisi: el lunes berarti pada hari Senin, los lunes berarti setiap Senin. Jebakan umum: menerjemahkan pada menjadi en (en lunes) atau melupakan artikel.",
      examples: `
Son las ocho y media. | Sekarang jam setengah sembilan.
La clase empieza a las diez. | Kelasnya mulai jam sepuluh.
El sábado voy al cine. | Hari Sabtu saya pergi ke bioskop.`,
    },
    {
      unit: "arah",
      title: "Hay dan está: ada dan letak",
      body: "Hay (ada) menyatakan keberadaan sesuatu yang belum tentu, biasanya dengan un, una, atau angka: Hay un banco aquí. Untuk letak benda tertentu yang sudah diketahui, dengan el, la, atau nama tempat, pakai estar: El banco está aquí. Jebakan umum: hay tidak pernah berubah bentuk, juga untuk benda jamak (hay dos farmacias).",
      examples: `
¿Hay una farmacia cerca? | Apakah ada apotek di dekat sini?
La estación está a la derecha. | Stasiunnya ada di sebelah kanan.
En esta calle hay tres restaurantes. | Di jalan ini ada tiga restoran.`,
    },
    {
      unit: "belanja",
      title: "Kata tunjuk: este, ese, aquel dan ¿cuánto cuesta?",
      body: "Kata tunjuk ikut gender dan jumlah benda: este libro, esta camisa, estos zapatos, estas gafas. Spanyol punya tiga jarak: este (dekat saya), ese (dekat lawan bicara), dan aquel (jauh dari keduanya). Saat menanyakan harga, kata kerjanya ikut jumlah barang: ¿Cuánto cuesta? untuk satu, ¿Cuánto cuestan? untuk banyak. Jebakan umum: lupa mengubah kata tunjuk ke bentuk feminin atau jamak.",
      examples: `
¿Cuánto cuesta esta camiseta? | Berapa harga kaus ini?
Esos zapatos son muy bonitos. | Sepatu itu bagus sekali.
Quiero aquel bolso negro. | Saya mau tas hitam yang di sana itu.`,
    },
    {
      unit: "kegiatan",
      title: "Kata kerja refleksif: me levanto, te duchas",
      body: "Banyak kegiatan harian memakai kata kerja refleksif, ditandai -se pada infinitif: levantarse (bangun), ducharse (mandi), acostarse (tidur). Kata ganti me, te, se, nos, os, se diletakkan sebelum kata kerja dan harus sesuai subjek: me levanto, te duchas, se acuesta. Jebakan umum: kata ganti refleksif dilupakan karena bahasa Indonesia tidak memakainya, atau se dipakai untuk semua orang.",
      examples: `
Me levanto a las seis. | Saya bangun jam enam.
Mi padre se afeita por la mañana. | Ayah saya bercukur pada pagi hari.
¿A qué hora te acuestas? | Kamu tidur jam berapa?`,
    },
    {
      unit: "hobi",
      title: "Gustar: me gusta, me gustan",
      body: "Gustar bekerja terbalik: hal yang disukai menjadi subjek, dan orang yang menyukai ditandai dengan me, te, le, nos, os, les. Karena itu kata kerjanya ikut hal yang disukai: me gusta el fútbol, me gustan los libros. Untuk kegiatan, pakai gusta + infinitif: me gusta nadar. Jebakan umum: menerjemahkan saya suka menjadi yo gusto.",
      examples: `
Me gusta mucho bailar. | Saya sangat suka menari.
¿Te gustan las películas de terror? | Kamu suka film horor?
A mi padre le gusta pescar. | Ayah saya suka memancing.`,
    },
  ],
  drills: {
    // ---------- A1 ----------
    "Dua gender: el dan la": `
___ mesa es de madera. | La | El / Lo | Meja itu terbuat dari kayu. | Mesa berakhiran -a dan feminin, jadi artikelnya la.
___ libro está en la mochila. | El | La / Lo | Bukunya ada di dalam tas. | Libro berakhiran -o dan maskulin, jadi artikelnya el.
¿Dónde está ___ mapa? | el | la / lo | Di mana petanya? | Mapa berakhiran -a tetapi maskulin; pengecualian ini harus dihafal.
Me duele ___ mano. | la | el / lo | Tangan saya sakit. | Mano berakhiran -o tetapi feminin: la mano.
? | La ciudad es muy bonita. | El ciudad es muy bonita. / La ciudad es muy bonito. | Kota itu sangat indah. | Kata berakhiran -dad selalu feminin, dan kata sifatnya ikut feminin.
? | Los coches son nuevos. | Las coches son nuevos. / Los coches son nuevas. | Mobil-mobil itu baru. | Coche maskulin: artikel jamaknya los dan kata sifatnya ikut maskulin jamak.`,

    "Subjek boleh dihilangkan": `
¿___ de Indonesia? Sí, soy de Yakarta. | Eres | Es / Soy | Kamu dari Indonesia? Ya, saya dari Jakarta. | Tanpa tú pun, bentuk eres sudah menunjukkan subjek kamu.
Mañana ___ al cine con Ana. | vamos | va / van | Besok kami pergi ke bioskop bersama Ana. | Akhiran -mos sudah berarti kami, jadi nosotros tidak perlu diucapkan.
Mis padres no están en casa. ___ en el trabajo. | Están | Está / Son | Orang tua saya tidak di rumah. Mereka sedang di kantor. | Akhiran -n sudah menunjukkan mereka; ellos tidak perlu diulang, tetapi kata kerjanya harus jamak.
Hablo un poco de español, pero no lo ___ bien. | escribo | escribe / escribes | Saya bisa sedikit berbahasa Spanyol, tetapi belum bisa menulisnya dengan baik. | Subjek yo tidak diulang; akhiran -o sudah menunjukkan saya.
? | Vivo en Surabaya. | Mí vivo en Surabaya. / Yo vive en Surabaya. | Saya tinggal di Surabaya. | Cukup vivo; akhiran -o sudah berarti saya. Bila yo dipakai, kata kerjanya tetap vivo.
? | ¿Trabajas aquí? | ¿Tú trabaja aquí? / ¿Trabaja tú aquí? | Kamu bekerja di sini? | Subjek tú ditunjukkan oleh akhiran -s, jadi kata kerjanya harus trabajas.`,

    "Dua kata 'adalah': ser dan estar": `
Mi madre ___ médica. | es | está / esta | Ibu saya seorang dokter. | Profesi termasuk identitas, jadi memakai ser.
Hoy ___ muy cansado. | estoy | soy / es | Hari ini saya sangat lelah. | Keadaan sementara seperti lelah memakai estar.
Barcelona ___ en Cataluña. | está | es / hay | Barcelona terletak di Katalonia. | Letak tempat memakai estar, walaupun letaknya tidak pernah berubah.
Nosotros ___ indonesios. | somos | estamos / son | Kami orang Indonesia. | Kebangsaan termasuk identitas, jadi memakai ser.
? | La sopa está fría. | La sopa es fría. / La sopa hay fría. | Supnya sudah dingin. | Keadaan makanan saat ini memakai estar; es fría berarti jenis sup yang memang dingin.
? | Mi novia es de Chile. | Mi novia está de Chile. / Mi novia es en Chile. | Pacar saya berasal dari Chile. | Asal seseorang memakai ser de; estar en dipakai untuk letak saat ini.`,

    "Konjugasi kata kerja": `
Nosotros ___ en un restaurante. | trabajamos | trabajo / trabajan | Kami bekerja di sebuah restoran. | Untuk nosotros, kata kerja -ar berakhiran -amos.
Ellos ___ mucha agua. | beben | bebemos / bebe | Mereka minum banyak air. | Untuk ellos, kata kerja -er berakhiran -en.
¿Tú ___ en Madrid? | vives | vive / vivo | Kamu tinggal di Madrid? | Untuk tú, kata kerja -ir berakhiran -es.
Mi amiga ___ tres idiomas. | habla | hablas / hablan | Teman perempuan saya berbicara tiga bahasa. | Untuk él atau ella, kata kerja -ar berakhiran -a.
? | Yo como arroz todos los días. | Yo come arroz todos los días. / Yo comer arroz todos los días. | Saya makan nasi setiap hari. | Untuk yo akhirannya -o; infinitif comer tidak dipakai sebagai kata kerja utama.
? | Mis padres leen el periódico. | Mis padres lee el periódico. / Mis padres leer el periódico. | Orang tua saya membaca koran. | Subjek jamak (mis padres) memakai akhiran -en untuk kata kerja -er.`,

    // ---------- A1–A2 (baru) ----------
    "Umur dan rasa dengan tener: tengo 20 años": `
Mi abuela ___ ochenta años. | tiene | es / está | Nenek saya berumur delapan puluh tahun. | Umur dinyatakan dengan tener + angka + años, bukan ser atau estar.
¿Cuántos años ___ tu hermano? | tiene | es / tienes | Saudara laki-lakimu berumur berapa? | Pertanyaan umur memakai tener, dan kata kerjanya ikut subjek tu hermano (dia).
Nosotros ___ mucha sed. | tenemos | estamos / somos | Kami sangat haus. | Sed adalah kata benda, jadi haus diungkapkan dengan tener sed.
¿Abres la ventana? ___ mucho calor. | Tengo | Estoy / Soy | Bisa buka jendelanya? Saya kepanasan sekali. | Rasa panas pada tubuh diungkapkan dengan tener calor.
? | Tengo frío. ¿Cierras la puerta? | Estoy frío. ¿Cierras la puerta? / Soy frío. ¿Cierras la puerta? | Saya kedinginan. Bisa tutup pintunya? | Merasa kedinginan adalah tener frío; soy frío berarti saya orang yang dingin sifatnya.
? | Mi hermana tiene miedo de los perros. | Mi hermana está miedo de los perros. / Mi hermana es miedo de los perros. | Saudara perempuan saya takut pada anjing. | Miedo adalah kata benda, jadi takut diungkapkan dengan tener miedo de.`,

    "Kepemilikan: mi, tu, su dan de": `
___ hermanos son altos. | Mis | Mi / Los mis | Saudara-saudara saya tinggi. | Kata milik ikut jumlah benda: hermanos jamak, jadi mis. Kata milik tidak didahului artikel.
___ madre es profesora. | Nuestra | Nuestro / Nuestros | Ibu kami seorang guru. | Nuestro ikut gender benda yang dimiliki: madre feminin, jadi nuestra.
Ana y Luis viven con ___ hijos. | sus | su / suyos | Ana dan Luis tinggal bersama anak-anak mereka. | Su berarti milik mereka; karena hijos jamak, bentuknya sus.
Esta es la bicicleta ___ mi primo. | de | del / a | Ini sepeda sepupu saya. | Milik orang lain dinyatakan dengan benda + de + pemilik.
? | ¿Dónde está tu móvil? | ¿Dónde está tú móvil? / ¿Dónde está el tu móvil? | Di mana ponselmu? | Kata milik tu ditulis tanpa aksen (tú berarti kamu) dan tidak didahului artikel.
? | Es el perro de mi hermana. | Es mi hermana perro. / Es mi hermana su perro. | Itu anjing saudara perempuan saya. | Pemilik tidak ditempel seperti bahasa Indonesia; urutannya benda + de + pemilik.`,

    "Kata ganti objek: lo, la, los, las": `
¿La sopa? ___ quiero sin sal. | La | Lo / Le | Supnya? Saya mau tanpa garam. | Sopa feminin tunggal, jadi kata ganti objeknya la.
¿Y los tacos? ¿Quién ___ prepara? | los | lo / las | Lalu tacosnya? Siapa yang membuatnya? | Tacos maskulin jamak, jadi kata ganti objeknya los.
Las fresas están ricas. Mi hijo ___ come todos los días. | las | los / la | Stroberinya enak. Anak saya memakannya setiap hari. | Fresas feminin jamak, jadi kata ganti objeknya las.
El pan está aquí. Voy a cortar___. | lo | le / la | Rotinya di sini. Saya akan memotongnya. | Dengan infinitif, kata ganti objek ditempel di akhir; pan maskulin, jadi cortarlo.
? | ¿El vino? No lo bebo. | ¿El vino? No bebo lo. / ¿El vino? Lo no bebo. | Anggurnya? Saya tidak meminumnya. | Kata ganti objek berada tepat sebelum kata kerja, sesudah no.
? | ¿La ensalada? La pido ahora. | ¿La ensalada? Pido la ahora. / ¿La ensalada? Lo pido ahora. | Saladnya? Saya pesan sekarang. | Kata ganti objek sebelum kata kerja terkonjugasi dan ikut gender: ensalada feminin, jadi la.`,

    "Jam dan hari: es la una, son las tres": `
___ las cuatro y cuarto. | Son | Es / Están | Sekarang jam empat lewat seperempat. | Jam dua ke atas berbentuk jamak (las cuatro), jadi kata kerjanya son.
Ya ___ la una. Vamos a comer. | es | son / está | Sudah jam satu. Ayo makan. | La una tunggal, jadi kata kerjanya es, bukan son.
El tren sale ___ las siete. | a | en / de | Keretanya berangkat jam tujuh. | Pada jam tertentu dinyatakan dengan a las + angka.
Te veo ___ viernes. | el | en / en el | Kita bertemu hari Jumat, ya. | Hari memakai artikel el tanpa preposisi: el viernes berarti pada hari Jumat.
? | Los domingos como con mi familia. | En domingos como con mi familia. / El domingos como con mi familia. | Setiap hari Minggu saya makan bersama keluarga. | Kebiasaan pada hari tertentu memakai artikel jamak los + nama hari, tanpa en.
? | ¿Qué hora es? Son las doce. | ¿Qué hora es? Es las doce. / ¿Qué hora es? Son doce. | Jam berapa sekarang? Jam dua belas. | Jam memakai artikel las dan kata kerja jamak son untuk jam dua ke atas.`,

    "Hay dan está: ada dan letak": `
Perdone, ¿___ un supermercado por aquí? | hay | está / es | Permisi, apakah ada supermarket di sekitar sini? | Keberadaan sesuatu yang belum tentu (un, una) dinyatakan dengan hay.
¿Dónde ___ el museo? | está | hay / están | Museumnya di mana? | Letak benda tertentu (el museo) memakai estar dalam bentuk tunggal.
En la plaza ___ dos fuentes. | hay | están / hayan | Di alun-alun ada dua air mancur. | Hay tidak berubah untuk benda jamak.
La parada de autobús ___ enfrente del hotel. | está | hay / están | Halte busnya ada di depan hotel. | Benda tertentu (la parada) yang dicari letaknya memakai estar, bukan hay.
? | Hay un cajero al final de la calle. | Está un cajero al final de la calle. / Hay el cajero al final de la calle. | Ada ATM di ujung jalan. | Hay dipakai dengan un atau una; artikel el, la dipakai dengan estar.
? | Los servicios están al fondo, a la izquierda. | Hay los servicios al fondo, a la izquierda. / Los servicios hay al fondo, a la izquierda. | Toiletnya ada di bagian belakang, sebelah kiri. | Benda tertentu dengan artikel los memakai estar, dan kata kerjanya jamak: están.`,

    "Kata tunjuk: este, ese, aquel dan ¿cuánto cuesta?": `
¿Cuánto cuesta ___ chaqueta? | esta | este / estos | Berapa harga jaket ini? | Chaqueta feminin tunggal, jadi kata tunjuknya esta.
¿Cuánto ___ estas naranjas? | cuestan | cuesta / cuestas | Berapa harga jeruk-jeruk ini? | Naranjas jamak, jadi kata kerjanya cuestan.
Me llevo ___ pantalones. | estos | este / estas | Saya ambil celana panjang ini. | Pantalones maskulin jamak, jadi kata tunjuknya estos.
Mire, ___ tienda de allí vende fruta barata. | aquella | aquel / esta | Lihat, toko yang jauh di sana itu menjual buah murah. | Benda jauh dari kedua pembicara memakai aquel; tienda feminin, jadi aquella.
? | ¿Cuánto cuestan esos tomates? | ¿Cuánto cuesta esos tomates? / ¿Cuánto cuestan esas tomates? | Berapa harga tomat-tomat itu? | Kata kerja ikut jumlah barang (cuestan), dan tomate maskulin sehingga esos.
? | Esta falda es demasiado cara. | Este falda es demasiado cara. / Esta falda es demasiado caro. | Rok ini terlalu mahal. | Falda feminin, jadi kata tunjuk dan kata sifatnya juga feminin: esta, cara.`,

    "Kata kerja refleksif: me levanto, te duchas": `
Yo ___ ducho después del trabajo. | me | se / mi | Saya mandi sepulang kerja. | Dengan subjek yo, kata ganti refleksifnya me.
Mis hijos ___ levantan a las siete. | se | su / sus | Anak-anak saya bangun jam tujuh. | Untuk subjek orang ketiga jamak, kata ganti refleksifnya se.
Nosotros nos ___ muy tarde los sábados. | acostamos | acuestamos / acuesta | Kami tidur larut sekali setiap hari Sabtu. | Acostarse berubah o menjadi ue, kecuali untuk nosotros: nos acostamos.
¿Tú ___ vistes antes o después de desayunar? | te | se / tú | Kamu berpakaian sebelum atau sesudah sarapan? | Kata ganti refleksif untuk tú adalah te.
? | Mi hermana se lava el pelo cada mañana. | Mi hermana se lava su pelo cada mañana. / Mi hermana se lavan el pelo cada mañana. | Saudara perempuan saya keramas setiap pagi. | Bagian tubuh sendiri memakai se + kata kerja + artikel el, bukan su; subjek tunggal, jadi lava.
? | Los lunes me levanto a las cinco y media. | Los lunes levanto a las cinco y media. / Los lunes se levanto a las cinco y media. | Setiap Senin saya bangun jam setengah enam. | Levantarse refleksif: kata ganti me wajib untuk yo.`,

    "Gustar: me gusta, me gustan": `
Me ___ los videojuegos. | gustan | gusta / gusto | Saya suka video game. | Kata kerja ikut hal yang disukai: videojuegos jamak, jadi gustan.
A mi hermana ___ gusta el tenis. | le | se / la | Saudara perempuan saya suka tenis. | Orang ketiga yang menyukai ditandai dengan le, bukan la atau se.
Nos ___ ir a la playa en verano. | gusta | gustan / gustamos | Kami suka pergi ke pantai pada musim panas. | Dengan infinitif (ir), gustar selalu tunggal: gusta.
¿A ustedes ___ gusta cocinar? | les | le / se | Apakah Anda semua suka memasak? | Ustedes (Anda semua) ditandai dengan les.
? | Me gusta leer novelas. | Yo gusto leer novelas. / Me gusto leer novelas. | Saya suka membaca novel. | Yang menyukai ditandai me; kata kerjanya ikut hal yang disukai (leer), jadi gusta.
? | ¿Te gustan los perros? | ¿Te gusta los perros? / ¿Tú gustas los perros? | Kamu suka anjing? | Los perros jamak, jadi gustan; yang menyukai ditandai te, bukan tú.`,

    // ---------- A2–B1 ----------
    "Pretérito indefinido dan imperfecto": `
Ayer ___ una película muy buena. | vi | veía / veo | Kemarin saya menonton film yang sangat bagus. | Kejadian selesai pada waktu tertentu (ayer) memakai indefinido.
Cuando tenía diez años, ___ al parque todos los domingos. | iba | fui / voy | Waktu berumur sepuluh tahun, saya pergi ke taman setiap hari Minggu. | Kebiasaan di masa lalu (todos los domingos) memakai imperfecto.
El año pasado mis padres ___ a Japón. | viajaron | viajaban / viajan | Tahun lalu orang tua saya pergi ke Jepang. | Perjalanan sekali yang sudah selesai (el año pasado) memakai indefinido.
Mientras yo ___ la cena, sonó el teléfono. | preparaba | preparé / preparo | Saat saya sedang menyiapkan makan malam, telepon berbunyi. | Kegiatan yang sedang berlangsung saat kejadian lain terjadi memakai imperfecto.
? | Terminé la universidad hace dos años. | Terminaba la universidad hace dos años. / Termino la universidad hace dos años. | Saya lulus kuliah dua tahun yang lalu. | Kejadian sekali yang selesai (hace dos años) memakai indefinido.
? | Cuando llegué, la casa estaba vacía. | Cuando llegué, la casa estuvo vacía. / Cuando llegaba, la casa estuvo vacía. | Ketika saya tiba, rumah itu kosong. | Keadaan latar memakai imperfecto (estaba); kejadian yang menyela memakai indefinido (llegué).`,

    "Pretérito perfecto: he comido, ya, todavía no": `
¿___ comido paella alguna vez? | Has | Eres / Tienes | Apakah kamu pernah makan paella? | Pretérito perfecto selalu memakai haber (has), bukan ser atau tener.
Esta mañana he ___ mi habitación. | limpiado | limpiada / limpio | Tadi pagi saya membersihkan kamar saya. | Setelah haber, participio tidak berubah menurut gender atau jumlah: selalu -o.
Todavía no hemos ___ los deberes. | hecho | hacido / haciendo | Kami belum mengerjakan PR. | hacer punya participio tak beraturan: hecho.
Mis padres nunca ___ en avión. | han viajado | ha viajado / han viajando | Orang tua saya belum pernah naik pesawat. | Untuk ellos/ellas, haber berbentuk han, lalu participio berakhiran -ado.
? | Esta semana he ido dos veces al gimnasio. | Esta semana he iendo dos veces al gimnasio. / Esta semana soy ido dos veces al gimnasio. | Minggu ini saya sudah dua kali pergi ke pusat kebugaran. | Participio ir adalah ido, dan kata bantunya selalu haber.
? | ¿Ya has escrito el correo? | ¿Ya has escribido el correo? / ¿Ya has el correo escrito? | Apakah kamu sudah menulis emailnya? | escribir punya participio tak beraturan escrito, dan haber tidak dipisahkan dari participio.`,

    "Masa depan: ir a + infinitif dan futuro": `
Esta tarde ___ a jugar al fútbol. | voy | vaya / ir | Sore ini saya akan bermain sepak bola. | Rencana dekat: ir dikonjugasi (voy) + a + infinitif.
¿Qué ___ a hacer el fin de semana? | vas | vamos / ir | Kamu mau melakukan apa akhir pekan ini? | Ir dikonjugasi mengikuti subjek: tú vas a + infinitif.
Mañana ___ sol en todo el país. | hará | hacerá / hacía | Besok akan cerah di seluruh negeri. | Hacer tidak beraturan dalam futuro: hará, bukan hacerá.
El próximo año mis primos ___ a Indonesia. | vendrán | venirán / vinieron | Tahun depan sepupu-sepupu saya akan datang ke Indonesia. | Venir tidak beraturan dalam futuro: akarnya vendr- + -án.
? | Vamos a cenar en casa esta noche. | Vamos cenar en casa esta noche. / Vamos a cenamos en casa esta noche. | Malam ini kita akan makan malam di rumah. | Ir a selalu diikuti infinitif, dan preposisi a tidak boleh hilang.
? | Algún día tendremos una casa grande. | Algún día teneremos una casa grande. / Algún día tendramos una casa grande. | Suatu hari kita akan punya rumah yang besar. | Tener tidak beraturan dalam futuro: tendr- + -emos.`,

    "Perbandingan: más … que": `
Mi hermano es más alto ___ yo. | que | de / como | Saudara laki-laki saya lebih tinggi daripada saya. | Lebih … daripada dibentuk dengan más + sifat + que.
Este hotel es ___ que el otro. | mejor | más mejor / bueno | Hotel ini lebih bagus daripada hotel yang lain. | Bueno tidak beraturan: lebih baik adalah mejor, tanpa más.
Ana es tan simpática ___ su madre. | como | que / de | Ana sama ramahnya dengan ibunya. | Kesetaraan dibentuk dengan tan + sifat + como.
Es el restaurante ___ caro de la ciudad. | más | muy / mucho | Ini restoran paling mahal di kota. | Paling dibentuk dengan el atau la + más + sifat + de.
? | El tren es más rápido que el autobús. | El tren es más rápido de el autobús. / El tren es rápido más que el autobús. | Kereta lebih cepat daripada bus. | Urutannya más + sifat + que; daripada diterjemahkan que, bukan de.
? | Mi casa es más pequeña que la tuya. | Mi casa es más pequeño que la tuya. / Mi casa es más pequeña como la tuya. | Rumah saya lebih kecil daripada rumahmu. | Sifat ikut gender benda (casa, pequeña), dan lebih … daripada memakai que.`,

    // ---------- B2 ----------
    "Subjuntivo dalam klausa keterangan": `
Te presto el libro para que lo ___. | leas | lees / leer | Saya pinjamkan bukunya supaya kamu membacanya. | Para que selalu diikuti subjuntivo.
Cuando ___ a casa, te llamaré. | llegue | llego / llegaré | Nanti setelah sampai di rumah, saya akan meneleponmu. | Cuando yang merujuk ke masa depan diikuti subjuntivo, bukan futuro.
Siempre me llama cuando ___ a casa. | llega | llegue / llegará | Dia selalu menelepon saya setiap kali tiba di rumah. | Untuk kebiasaan, cuando diikuti indikatif.
Vámonos antes de que ___ a llover. | empiece | empieza / empezará | Ayo pergi sebelum mulai hujan. | Antes de que selalu diikuti subjuntivo.
? | Salieron de casa sin que los niños se despertaran. | Salieron de casa sin que los niños se despertaron. / Salieron de casa sin que los niños se despierten. | Mereka keluar rumah tanpa membuat anak-anak terbangun. | Sin que selalu diikuti subjuntivo; karena kalimatnya lampau, pakai imperfecto de subjuntivo.
? | En cuanto termines, avísame. | En cuanto terminas, avísame. / En cuanto terminarás, avísame. | Begitu kamu selesai, kabari saya. | En cuanto yang merujuk ke masa depan diikuti subjuntivo.`,

    "Kalimat pengandaian dengan imperfecto de subjuntivo": `
Si ___ dinero, compraría una casa en la playa. | tuviera | tendría / tengo | Kalau saya punya uang, saya akan membeli rumah di pantai. | Hal tidak nyata sekarang: si + imperfecto de subjuntivo; condicional tidak dipakai setelah si.
Si hablaras más despacio, te ___ mejor. | entendería | entiendo / entenderé | Kalau kamu bicara lebih pelan, saya akan lebih memahamimu. | Klausa hasil dari pengandaian tidak nyata memakai condicional.
Si ___ estudiado más, habrías aprobado. | hubieras | habías / habrías | Seandainya kamu dulu belajar lebih giat, kamu pasti sudah lulus. | Pengandaian masa lalu: si + pluscuamperfecto de subjuntivo (hubieras + participio).
Si yo ___ presidente, bajaría los impuestos. | fuera | sería / soy | Kalau saya jadi presiden, saya akan menurunkan pajak. | Si untuk hal tidak nyata memakai imperfecto de subjuntivo: fuera.
? | Si no hubiera llovido, habríamos ido a la playa. | Si no habría llovido, habríamos ido a la playa. / Si no llovió, habríamos ido a la playa. | Seandainya waktu itu tidak hujan, kami pasti sudah pergi ke pantai. | Pengandaian masa lalu memakai si + hubiera + participio, bukan condicional.
? | ¿Qué harías si ganaras la lotería? | ¿Qué harías si ganarías la lotería? / ¿Qué hicieras si ganas la lotería? | Apa yang akan kamu lakukan kalau menang lotre? | Setelah si dipakai imperfecto de subjuntivo; klausa hasil memakai condicional.`,

    "Voz pasiva dan pasiva refleja": `
En esta tienda se ___ ordenadores usados. | venden | vende / vendido | Di toko ini dijual komputer bekas. | Dalam pasiva refleja kata kerja ikut jumlah benda: ordenadores jamak, jadi venden.
La catedral ___ construida en el siglo XIII. | fue | ha / se | Katedral itu dibangun pada abad ke-13. | Pasif kejadian selesai: ser dalam indefinido + participio (fue construida).
Los ladrones fueron detenidos ___ la policía. | por | de / con | Para pencuri itu ditangkap oleh polisi. | Pelaku dalam kalimat pasif diperkenalkan dengan por.
Las nuevas normas fueron ___ por el Gobierno. | aprobadas | aprobados / aprobado | Aturan-aturan baru itu disetujui oleh pemerintah. | Participio dalam pasif ikut gender dan jumlah subjek: normas feminin jamak.
? | Se necesitan camareros con experiencia. | Se necesita camareros con experiencia. / Se necesitados camareros con experiencia. | Dicari pelayan yang berpengalaman. | Dalam pasiva refleja kata kerja setuju dengan benda jamak (camareros), jadi necesitan.
? | El museo fue inaugurado en 1990. | El museo fue inaugurada en 1990. / El museo se fue inaugurado en 1990. | Museum itu diresmikan pada tahun 1990. | Participio ikut gender subjek (museo maskulin), dan pasif dengan ser tidak memakai se.`,

    "Estilo indirecto": `
Juan dijo que ___ al día siguiente. | vendría | vendrá / viene | Juan bilang dia akan datang keesokan harinya. | Futuro dalam ucapan langsung menjadi condicional bila dilaporkan dengan kata kerja lampau.
Me preguntó ___ tenía hermanos. | si | que / qué | Dia bertanya apakah saya punya saudara. | Pertanyaan ya atau tidak dilaporkan dengan si (apakah).
La profesora nos pidió que ___ silencio. | hiciéramos | hacemos / haríamos | Guru itu meminta kami diam. | Perintah yang dilaporkan dengan kata kerja lampau menjadi que + imperfecto de subjuntivo.
Pedro me contó que ya ___ la película el sábado anterior. | había visto | ha visto / vería | Pedro bercerita bahwa dia sudah menonton film itu pada Sabtu sebelumnya. | Kejadian sebelum saat bercerita di masa lalu memakai pluscuamperfecto.
? | Ana me dijo que no podía venir a la fiesta. | Ana me dijo que no puedo venir a la fiesta. / Ana me dijo que no pudiera venir a la fiesta. | Ana bilang kepada saya bahwa dia tidak bisa datang ke pesta. | Presente dalam ucapan Ana mundur menjadi imperfecto, dan pelakunya tetap orang ketiga.
? | Mi jefe me dijo que llegara temprano. | Mi jefe me dijo que llegaría temprano. / Mi jefe me dijo que llegaba temprano. | Atasan saya menyuruh saya datang lebih awal. | Perintah yang dilaporkan memakai que + subjuntivo; llegaría berarti dia sendiri akan datang.`,

    // ---------- C1 ----------
    "Nominalización dan gaya tulis resmi": `
La ___ de la nueva línea de metro se retrasó dos años. | construcción | construir / construida | Pembangunan jalur metro baru itu tertunda dua tahun. | Gaya resmi memakai kata benda: construir menjadi la construcción.
El ___ del desempleo preocupa al Gobierno. | aumento | aumentación / aumenta | Kenaikan angka pengangguran meresahkan pemerintah. | Kata benda dari aumentar adalah el aumento; aumentación tidak ada.
Se anunció el ___ temporal del aeropuerto por la niebla. | cierre | cerradura / cerrar | Penutupan sementara bandara karena kabut telah diumumkan. | Kata benda dari cerrar adalah el cierre; la cerradura berarti kunci pintu.
Los vecinos exigen la ___ del parque. | reapertura | reabrir / reabierta | Warga menuntut pembukaan kembali taman itu. | Setelah artikel la dibutuhkan kata benda: reabrir menjadi la reapertura.
? | Detención de dos sospechosos en Valencia | Detienen de dos sospechosos en Valencia / Detenido de dos sospechosos en Valencia | Dua tersangka ditangkap di Valencia (judul berita). | Judul berita bergaya nominal: kata benda (detención) + de + orang yang terkena tindakan.
? | La falta de lluvia provocó la pérdida de las cosechas. | La falta de lluvia provocó el perder de las cosechas. / La falta de lluvia provocó la perdida de las cosechas. | Kurangnya hujan menyebabkan hilangnya hasil panen. | Kata benda dari perder adalah la pérdida (beraksen); perdida tanpa aksen adalah participio.`,

    "Oraciones concesivas: por mucho que, por más que, si bien": `
Por mucho que ___, no vas a convencerme. | insistas | insistirás / insistir | Sekeras apa pun kamu memaksa, kamu tidak akan meyakinkan saya. | Por mucho que yang hipotetis diikuti subjuntivo, tidak pernah futuro atau infinitif.
Por más que ___ mañana, no llegarás a tiempo. | madrugues | madrugas / madrugarás | Sepagi apa pun kamu bangun besok, kamu tidak akan tiba tepat waktu. | Por más que yang merujuk ke masa depan wajib diikuti subjuntivo.
___ muy cansado que esté, siempre ayuda a los demás. | Por | Aunque / Si bien | Secapek apa pun dia, dia selalu membantu orang lain. | Struktur por muy + sifat + que + subjuntivo berarti sesuatu tetap terjadi seberapa pun kuat sifat itu.
Si bien ___ cierto que hubo errores, el balance es positivo. | es | sea / será | Walaupun memang benar ada kesalahan, hasil akhirnya positif. | Si bien selalu diikuti indikatif, tidak pernah subjuntivo.
? | Por mucho que trabaje, nunca tiene dinero. | Por mucho trabaje, nunca tiene dinero. / Por mucho que trabajar, nunca tiene dinero. | Sekeras apa pun dia bekerja, dia tidak pernah punya uang. | Por mucho que harus utuh dengan que dan diikuti kata kerja terkonjugasi.
? | Aun cuando me lo pidiera de rodillas, no aceptaría. | Aun cuando me lo pidiera de rodillas, no acepto. / Aun cuando me lo pediría de rodillas, no aceptaría. | Bahkan kalau dia memohon sambil berlutut, saya tidak akan menerimanya. | Aun cuando yang hipotetis memakai imperfecto de subjuntivo dengan condicional di klausa utama.`,

    "Perífrasis verbales": `
___ tres años estudiando chino. | Llevo | Hago / Estoy | Saya sudah tiga tahun belajar bahasa Mandarin. | Llevar + lama waktu + gerundio berarti sudah selama sekian waktu.
El tren acaba ___ salir; tendremos que esperar el siguiente. | de | a / que | Keretanya baru saja berangkat; kita harus menunggu yang berikutnya. | Acabar de + infinitivo berarti baru saja.
Después de la operación, mi padre volvió ___ jugar al tenis. | a | de / en | Setelah operasi, ayah saya kembali bermain tenis. | Volver a + infinitivo berarti melakukan lagi.
A pesar de la crisis, la empresa sigue ___ empleados. | contratando | contratar / contratado | Meskipun ada krisis, perusahaan itu masih terus merekrut karyawan. | Seguir diikuti gerundio, bukan infinitivo, untuk arti masih terus.
? | El concierto está a punto de empezar. | El concierto está a punto a empezar. / El concierto está punto de empezar. | Konsernya hampir mulai. | Bentuk tetapnya estar a punto de + infinitivo.
? | Dejé de fumar hace un año. | Dejé fumar hace un año. / Dejé a fumar hace un año. | Saya berhenti merokok setahun yang lalu. | Dejar de + infinitivo berarti berhenti melakukan sesuatu.`,

    "Conectores argumentativos": `
El proyecto es interesante; ___, resulta demasiado caro. | no obstante | dado que / de ahí que | Proyek itu menarik; namun, biayanya terlalu mahal. | No obstante memperkenalkan pertentangan, setara dengan sin embargo.
___ no hay consenso, la votación se aplaza. | Dado que | No obstante / En definitiva | Mengingat tidak ada kesepakatan, pemungutan suara ditunda. | Dado que menyatakan sebab dan diikuti indikatif.
La empresa no invirtió en innovación; de ahí que ___ cuota de mercado. | perdiera | perder / perdería | Perusahaan itu tidak berinvestasi dalam inovasi; karena itulah pangsa pasarnya berkurang. | De ahí que diikuti subjuntivo; karena konteksnya lampau, pakai imperfecto de subjuntivo.
El primer candidato tiene experiencia; el segundo, ___, es muy joven. | en cambio | de ahí que / dado que | Kandidat pertama berpengalaman; kandidat kedua, sebaliknya, masih sangat muda. | En cambio mempertentangkan dua hal yang dibandingkan.
? | En definitiva, la propuesta no es viable. | En definitivo, la propuesta no es viable. / En la definitiva, la propuesta no es viable. | Pada akhirnya, usulan itu tidak layak dijalankan. | Ungkapan tetapnya en definitiva, berbentuk feminin dan tanpa artikel.
? | Dado que el plazo ha vencido, no se aceptan más solicitudes. | Dado que el plazo haya vencido, no se aceptan más solicitudes. / Dado el plazo ha vencido, no se aceptan más solicitudes. | Mengingat batas waktunya sudah lewat, permohonan tidak diterima lagi. | Dado que menyatakan sebab yang nyata: diikuti indikatif, dan que tidak boleh hilang.`,

    // ---------- C2 ----------
    "Futuro de subjuntivo dan bahasa hukum": `
Quien no ___ la tasa en el plazo previsto perderá su plaza. | abonare | abonará / abonaría | Siapa pun yang tidak membayar biaya dalam batas waktu akan kehilangan tempatnya. | Teks hukum menulis syarat masa depan dengan futuro de subjuntivo (-re); futuro indikatif salah di sini.
En caso de que el arrendatario no ___ el pago, el contrato quedará rescindido. | efectuare | efectuará / efectuaría | Apabila penyewa tidak melakukan pembayaran, kontrak dinyatakan batal. | En caso de que tidak pernah diikuti futuro atau condicional; teks hukum memakai futuro de subjuntivo.
Las sanciones serán las que la ley ___. | determinare | determinara / determinaría | Sanksinya adalah yang ditetapkan oleh undang-undang. | Klausa relatif yang merujuk ke masa depan dalam teks hukum memakai futuro de subjuntivo.
Cuando a Roma ___, haz como vieres. | fueres | fueras / irás | Di mana bumi dipijak, di situ langit dijunjung. | Peribahasa lama mempertahankan futuro de subjuntivo: fueres dari ir.
? | El que hubiere cometido la infracción deberá indemnizar al afectado. | El que habrá cometido la infracción deberá indemnizar al afectado. / El que hubiere cometiendo la infracción deberá indemnizar al afectado. | Pihak yang telah melakukan pelanggaran wajib memberi ganti rugi kepada pihak yang dirugikan. | Hubiere + participio adalah futuro perfecto de subjuntivo, khas teks hukum.
? | Si alguna de las partes incumpliere el contrato, la otra podrá rescindirlo. | Si alguna de las partes incumplirá el contrato, la otra podrá rescindirlo. / Si alguna de las partes incumpliría el contrato, la otra podrá rescindirlo. | Jika salah satu pihak melanggar kontrak, pihak lainnya dapat membatalkannya. | Dalam kontrak, si dapat diikuti futuro de subjuntivo, tetapi tidak pernah futuro atau condicional.`,

    "Carta formal: rumus surat resmi": `
Estimada señora López___ | : | , / ; | Ibu López yang terhormat, | Dalam surat resmi Spanyol, salam pembuka diikuti titik dua, bukan koma.
Por medio de la ___, le comunico mi renuncia. | presente | presenta / actual | Dengan surat ini, saya memberitahukan pengunduran diri saya. | Rumus tetapnya por medio de la presente (dengan surat ini).
Quedamos a la ___ de sus noticias. | espera | esperanza / esperando | Kami menunggu kabar dari Anda. | Rumusnya quedar a la espera de (menunggu); esperanza berarti harapan.
___ un cordial saludo. | Reciba | Recibe / Recibir | Mohon Bapak terima salam hangat saya. | Surat resmi memakai usted, jadi bentuk perintahnya reciba, bukan recibe (tú).
? | Le agradecería que me enviara la documentación. | Le agradecería que me enviaría la documentación. / Te agradecería que me enviara la documentación. | Saya akan sangat berterima kasih bila Anda mengirimkan dokumennya kepada saya. | Agradecería que diikuti imperfecto de subjuntivo, dengan sapaan usted (le), bukan tú.
? | Sin otro particular, le saluda atentamente, | Sin otro particular, te saluda atentamente, / Sin ningún particular, le saluda atentamente, | Demikian surat ini. Hormat saya, | Rumus penutup tetap: Sin otro particular, le saluda atentamente; sapaan usted memakai le.`,

    "Matices del subjuntivo: el hecho de que, que yo sepa": `
Que yo ___, el museo abre los lunes. | sepa | sé / sabía | Sepengetahuan saya, museum itu buka hari Senin. | Que yo sepa adalah ungkapan tetap yang selalu memakai subjuntivo.
Que yo ___, nunca hemos discutido. | recuerde | recuerdo / recordaré | Seingat saya, kami tidak pernah bertengkar. | Seperti que yo sepa, ungkapan que yo recuerde selalu memakai subjuntivo.
El hecho de que ___ tan joven no significa que no tenga experiencia. | sea | ser / siendo | Kenyataan bahwa dia masih sangat muda tidak berarti dia tidak berpengalaman. | El hecho de que diikuti kata kerja terkonjugasi, biasanya dalam subjuntivo.
No es que el piso ___ caro, es que está lejos. | sea | es / está | Bukannya apartemen itu mahal, tetapi letaknya jauh. | No es que menyangkal sebuah alasan dan selalu diikuti subjuntivo.
? | El hecho de que nadie se quejara nos sorprendió. | El hecho que nadie se quejara nos sorprendió. / El hecho de nadie se quejara nos sorprendió. | Kenyataan bahwa tidak ada yang mengeluh membuat kami terkejut. | Rumus lengkapnya el hecho de que; de dan que tidak boleh hilang.
? | No es que esté enfadado, es que estoy cansado. | No es que estoy enfadado, es que estoy cansado. / No es que esté enfadado, es que esté cansado. | Bukannya saya marah, hanya saja saya lelah. | Bagian yang disangkal memakai subjuntivo; alasan sebenarnya setelah es que memakai indikatif.`,

    "Modismos y frases hechas": `
Deja de tomarme el ___; sé que no es verdad. | pelo | cabello / brazo | Berhentilah mengerjai saya; saya tahu itu tidak benar. | Ungkapan tetapnya tomar el pelo; sinonim seperti cabello tidak bisa menggantikannya.
Perdona, no te escuchaba; estaba en las ___. | nubes | estrellas / cielo | Maaf, saya tidak mendengarkanmu; tadi saya melamun. | Estar en las nubes berarti melamun; kata dalam ungkapan tetap tidak boleh diganti.
Ese viaje nos costó un ojo de la ___. | cara | nariz / mano | Perjalanan itu menghabiskan biaya yang sangat mahal. | Ungkapannya costar un ojo de la cara (sangat mahal).
Le pregunté por su ex delante de su novia. ¡Metí la ___! | pata | pierna / pie | Saya menanyakan mantannya di depan pacarnya. Saya benar-benar salah bicara! | Meter la pata berarti berbuat salah atau salah bicara.
? | Este examen es pan comido. | Este examen es pan comiendo. / Este examen es comida de pan. | Ujian ini gampang sekali. | Ser pan comido berarti sangat mudah; bentuk ungkapan tetap tidak boleh diubah.
? | No te preocupes, lo haré en un abrir y cerrar de ojos. | No te preocupes, lo haré en un abrir y cerrar los ojos. / No te preocupes, lo haré en una abierta y cerrada de ojos. | Jangan khawatir, saya akan mengerjakannya dalam sekejap mata. | Ungkapan tetapnya en un abrir y cerrar de ojos (dalam sekejap).`,
  },
};

export default data;
