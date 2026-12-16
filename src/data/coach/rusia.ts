import type { CoachFile } from "./types";

/** Trik guru les bahasa Rusia. */
const data: CoachFile = {
  intro: {
    'Tanpa "adalah" dan tanpa artikel': {
      analogy:
        "Seperti bahasa Indonesia sehari-hari, kalimat Rusia cukup 'Saya pelajar' atau 'Ini rumah'. Anggap saja kata 'adalah' sedang cuti di masa kini, dan the atau a memang tidak pernah ada.",
      formula: "S + P",
      steps: [
        "Tulis kalimat Indonesianya tanpa 'adalah': Saya pelajar.",
        "Ganti kata per kata: я = saya, студент = pelajar.",
        "Selesai. Tidak perlu artikel atau 'adalah'.",
      ],
      parse: `Я ~ ya : S / студент ~ student : P : tanpa 'adalah' => Saya : S / pelajar : P
Это ~ eto : S / дом ~ dom : P : tanpa artikel => Ini : S / rumah : P`,
    },
    "Tiga jenis kelamin kata benda": {
      analogy:
        "Bayangkan tiga laci lemari: laci konsonan untuk maskulin, laci -а dan -я untuk feminin, laci -о dan -е untuk netral. Kata seperti мой ikut ganti baju sesuai laci bendanya.",
      formula: "мой/моя/моё + benda",
      steps: [
        "Lihat huruf terakhir bendanya.",
        "Konsonan: мой. -а atau -я: моя. -о atau -е: моё.",
        "Kata sifat juga ikut, misalnya новая untuk feminin.",
      ],
      parse: `Моя книга ~ moya kniga : S : моя karena -а / новая ~ novaya : P : sifat ikut feminin => Buku saya : S / baru : P
Моё окно ~ moyo okno : S : моё karena -о / большое ~ bol'shoye : P => Jendela saya : S / besar : P`,
    },
    "Akhiran berubah menurut fungsi (kasus)": {
      analogy:
        "Bayangkan kata benda Rusia memakai topi yang berbeda sesuai tugasnya. Книга memakai topi -а waktu jadi subjek, lalu ganti topi -у waktu jadi objek: книгу.",
      formula: "S + P + O",
      steps: [
        "Tentukan fungsi bendanya: subjek atau objek.",
        "Subjek pakai bentuk dasar: книга.",
        "Objek feminin -а berubah jadi -у: книгу.",
        "Urutan kata boleh bergeser, karena akhirannya sudah memberi tahu fungsinya.",
      ],
      parse: `Я ~ ya : S / читаю ~ chitayu : P / книгу ~ knigu : O : книга jadi книгу => Saya : S / membaca : P / buku : O
Книгу ~ knigu : O : tetap objek walau di depan / читает ~ chitayet : P / мама ~ mama : S => Ibu : S / membaca : P / buku : O`,
    },
    "Kata kerja berubah menurut pelaku": {
      analogy:
        "Anggap kata kerja Rusia seperti stopkontak dengan colokan berbeda untuk tiap pelaku: я pakai -ю, ты pakai -ешь, он pakai -ет. Salah colokan, kalimatnya tidak nyambung.",
      formula: "akar + -ю / -ешь / -ет",
      steps: [
        "Ambil akar kata kerjanya: читать jadi чита-.",
        "Tempel akhiran pelaku: я читаю, ты читаешь, он читает.",
        "Ke orang yang belum akrab, pakai Вы dengan akhiran -ете.",
      ],
      parse: `Ты ~ ty : S / читаешь ~ chitayesh' : P : -ешь untuk ты / книгу ~ knigu : O => Kamu : S / membaca : P / buku : O
Вы ~ vy : S : sopan / читаете ~ chitayete : P : -ете untuk Вы / книгу ~ knigu : O => Anda : S / membaca : P / buku : O`,
    },
  },
  topics: {
    "Tanpa 'adalah' dan tanpa artikel": {
      analogy:
        "Mirip cara kita bicara sehari-hari: 'Dia bukan pelajar', tanpa 'adalah'. Untuk menyangkal, cukup selipkan не di depan predikat, persis seperti kata 'bukan'.",
      formula: "S + не + P",
      steps: [
        "Susun S dan P seperti bahasa Indonesia.",
        "Jangan tambahkan есть atau один.",
        "Untuk 'bukan', taruh не sebelum predikat.",
      ],
      parse: `Он ~ on : S / не студент ~ ne student : P : не = bukan => Dia : S / bukan pelajar : P
Это ~ eto : S / дом ~ dom : P : tanpa artikel => Ini : S / rumah : P`,
    },
    "Tiga gender dari akhiran kata": {
      analogy:
        "Seperti menebak jenis kelamin dari nama panggilan: biasanya gampang, tapi ada yang menipu. Папа berakhiran -а, tapi tetap laki-laki, jadi мой папа.",
      formula: "мой/моя/моё + benda",
      steps: [
        "Konsonan di akhir: maskulin, мой дом.",
        "-а atau -я: feminin, моя мама.",
        "-о atau -е: netral, моё окно.",
        "Kata untuk laki-laki tetap maskulin: мой папа.",
      ],
      parse: `Мой дом ~ moy dom : S : konsonan, maskulin / большой ~ bol'shoy : P => Rumah saya : S / besar : P
Мой папа ~ moy papa : S : -а, tapi tetap maskulin / врач ~ vrach : P => Ayah saya : S / dokter : P`,
    },
    "Kasus: akhiran berubah menurut fungsi": {
      analogy:
        "Anggap в dan на seperti pintu yang mengubah ujung kata. Begitu Москва lewat pintu в, akhirannya berubah jadi в Москве, artinya di Moskwa.",
      formula: "в/на + tempat",
      steps: [
        "Mau bilang 'di'? Pakai в atau на.",
        "Ganti akhiran tempatnya jadi -е: Москва jadi в Москве.",
        "Berakhiran -ия? Jadi -ии: в Индонезии.",
      ],
      parse: `Я ~ ya : S / живу ~ zhivu : P / в Москве ~ v Moskve : K : Москва jadi Москве => Saya : S / tinggal : P / di Moskwa : K
Мы ~ my : S / живём ~ zhivyom : P / в Индонезии ~ v Indonezii : K : -ия jadi -ии => Kami : S / tinggal : P / di Indonesia : K`,
    },
    "Tekanan suku kata mengubah bunyi": {
      analogy:
        "Bayangkan setiap kata Rusia punya satu suku kata yang memegang mikrofon. Suku itu terdengar paling jelas, sedangkan о lain yang tidak memegang mikrofon terdengar seperti a.",
      steps: [
        "Cari suku kata bertekanan di kamus, karena teks biasa tidak menandainya.",
        "Ucapkan suku itu lebih kuat dan lebih panjang.",
        "О yang tidak ditekan dibaca seperti a: молоко jadi malakó.",
      ],
      parse: `Бабушка ~ babushka : S : dibaca bábushka / пьёт ~ p'yot : P / молоко ~ moloko : O : dibaca malakó => Nenek : S / minum : P / susu : O`,
    },
    "Angka dan kasus: 2 часа, 5 часов": {
      analogy:
        "Anggap angka terakhir seperti petugas loket yang menentukan bentuk bendanya: 1 memberi bentuk dasar, 2 sampai 4 memberi genitif tunggal, 5 ke atas memberi genitif jamak.",
      formula: "angka + benda",
      steps: [
        "Lihat angka terakhirnya.",
        "1: bentuk dasar, один билет. 2–4: genitif tunggal, три билета.",
        "5 ke atas, juga 11–14: genitif jamak, пять билетов.",
      ],
      parse: `Мы ~ my : S / покупаем ~ pokupayem : P / три билета ~ tri bileta : O : 2–4, genitif tunggal => Kami : S / membeli : P / tiga tiket : O
Мы ~ my : S / покупаем ~ pokupayem : P / пять билетов ~ pyat' biletov : O : 5 ke atas, genitif jamak => Kami : S / membeli : P / lima tiket : O`,
    },
    "Punya: у меня есть": {
      analogy:
        "Orang Rusia tidak bilang 'saya punya adik', tapi 'pada saya ada adik'. Bayangkan barangnya sedang ada di dekatmu, jadi kamu cukup bilang 'di saya ada'.",
      formula: "у + pemilik + есть + S",
      steps: [
        "Ganti 'saya punya' jadi 'pada saya ada': у меня есть.",
        "Sebut bendanya dalam bentuk dasar: сестра.",
        "Tidak punya? Ganti есть dengan нет, dan bendanya jadi genitif: у нас нет машины.",
      ],
      parse: `У меня ~ u menya : K : = pada saya / есть ~ yest' : P : = ada / сестра ~ sestra : S => Pada saya : K : artinya saya punya / ada : P / saudara perempuan : S`,
    },
    "Objek langsung: akusatif -у/-ю": {
      analogy:
        "Seperti memberi centang pada barang yang kamu ambil dari daftar belanja. Benda feminin yang jadi objek diberi tanda di ujungnya: вода jadi воду, курица jadi курицу.",
      formula: "S + P + O",
      steps: [
        "Cari objeknya: benda yang diminum, dimakan, atau dipesan.",
        "Feminin -а jadi -у, -я jadi -ю: вода jadi воду.",
        "Maskulin benda mati tidak berubah: рис tetap рис.",
      ],
      parse: `Я ~ ya : S / пью ~ p'yu : P / воду ~ vodu : O : вода jadi воду => Saya : S / minum : P / air : O
Мы ~ my : S / едим ~ yedim : P / рыбу и рис ~ rybu i ris : O : рис tidak berubah => Kami : S / makan : P / ikan dan nasi : O`,
    },
    "Ke mana dan di mana: в школу, в школе": {
      analogy:
        "Bayangkan peta di ponselmu: titik berarti kamu sedang di sana, panah berarti kamu sedang menuju ke sana. Titik pakai akhiran lokatif -е, panah pakai akusatif seperti -у.",
      formula: "в/на + tempat",
      steps: [
        "Tanya dulu: где (di mana) atau куда (ke mana)?",
        "Di mana: в atau на + lokatif, в школе.",
        "Ke mana: в atau на + akusatif, в школу.",
      ],
      parse: `Я ~ ya : S / иду ~ idu : P / в школу ~ v shkolu : K : ke, akusatif -у => Saya : S / pergi : P / ke sekolah : K
Я ~ ya : S / работаю ~ rabotayu : P / в школе ~ v shkole : K : di, lokatif -е => Saya : S / bekerja : P / di sekolah : K`,
    },
    "Pergi: идти dan ехать": {
      analogy:
        "Anggap идти itu sandal jepit dan ехать itu kunci motor. Kalau jalan kaki pakai идти, kalau naik kendaraan apa pun pakai ехать.",
      formula: "ехать + на + kendaraan",
      steps: [
        "Jalan kaki? Pakai идти: я иду.",
        "Naik kendaraan? Pakai ехать: я еду.",
        "Sebut kendaraannya dengan на + lokatif: на поезде.",
      ],
      parse: `Я ~ ya : S / иду ~ idu : P : jalan kaki / в парк ~ v park : K => Saya : S / pergi : P / ke taman : K
Мы ~ my : S / едем ~ yedem : P : naik kendaraan / в Москву ~ v Moskvu : K / на поезде ~ na poyezde : K => Kami : S / pergi : P / ke Moskwa : K / naik kereta : K`,
    },
    "Kata kerja kala kini: читаю, говорю": {
      analogy:
        "Kata kerja Rusia punya dua keluarga, seperti dua merek kunci. Keluarga читать memakai -ешь dan -ет, keluarga говорить memakai -ишь dan -ит. Cocokkan kuncinya dengan pelakunya.",
      formula: "akar + akhiran pelaku",
      steps: [
        "Kenali keluarganya: читать kelompok 1, говорить kelompok 2.",
        "Tempel akhiran sesuai pelaku: ты читаешь, ты говоришь.",
        "Jangan pakai infinitif: я читаю, bukan я читать.",
      ],
      parse: `Они ~ oni : S / работают ~ rabotayut : P : -ют untuk они / каждый день ~ kazhdyy den' : K => Mereka : S / bekerja : P / setiap hari : K
Ты ~ ty : S / говоришь ~ govorish' : P : -ишь, kelompok 2 / по-русски? ~ po-russki? : K => Kamu : S / berbicara : P / dalam bahasa Rusia? : K`,
    },
    "Suka: мне нравится dan я люблю": {
      analogy:
        "Coba pikirkan нравится seperti kata 'menyenangkan'. Мне нравится этот город artinya 'kota ini menyenangkan saya', jadi kata kerjanya ikut kota itu.",
      formula: "мне + нравится + S",
      steps: [
        "Yang disukai jadi subjek: этот город.",
        "Satu benda: нравится. Banyak benda: нравятся.",
        "Orang yang suka pakai мне, тебе, ей.",
        "Untuk hobi, pakai я люблю + infinitif.",
      ],
      parse: `Мне ~ mne : O : = bagi saya / нравится ~ nravitsya : P / этот город ~ etot gorod : S => Kota ini : S / menyenangkan : P / saya : O
Я ~ ya : S / люблю ~ lyublyu : P / играть в футбол ~ igrat' v futbol : O => Saya : S / suka : P / bermain sepak bola : O`,
    },
    "Kata tunjuk: этот, эта, это, эти": {
      analogy:
        "Anggap это punya dua pekerjaan. Kalau berdiri sendiri, artinya 'ini (adalah)'. Kalau menempel di depan benda, ia ganti seragam sesuai benda itu: этот, эта, это, эти.",
      formula: "этот/эта/это/эти + benda",
      steps: [
        "Menunjuk tanpa menyebut nama benda? Pakai это: Это сумка.",
        "Menempel ke benda? Sesuaikan: эта сумка, этот хлеб.",
        "Benda jamak pakai эти: эти яблоки.",
      ],
      parse: `Эта сумка ~ eta sumka : S : эта untuk feminin / дорогая ~ dorogaya : P => Tas ini : S / mahal : P
Это ~ eto : S : berdiri sendiri / сумка ~ sumka : P => Ini : S / tas : P`,
    },
    // A2–B1
    "Bentuk lampau mengikuti gender": {
      analogy:
        "Kata kerja lampau Rusia itu seperti seragam yang dijahit sesuai pemakainya: -л untuk laki-laki, -ла untuk perempuan, -ли untuk rombongan. Dari kata kerjanya saja, orang tahu siapa yang bercerita.",
      formula: "S + akar + -л/-ла/-ло/-ли + O",
      steps: [
        "Hapus -ть dari infinitif: читать jadi чита-.",
        "Tempel akhiran sesuai gender dan jumlah subjek: читал, читала, читали.",
        "Perempuan yang bercerita tentang dirinya: я забыла.",
        "Lihat orangnya, bukan huruf akhirnya: папа был.",
      ],
      parse: `Я ~ ya : S / читал ~ chital : P : -л, penutur laki-laki / книгу ~ knigu : O => Saya : S / membaca : P / buku : O
Она ~ ona : S / была ~ byla : P : -ла untuk perempuan / в Москве ~ v Moskve : K => Dia : S / pernah berada : P / di Moskwa : K`,
    },
    "Masa depan dan aspek": {
      analogy:
        "Буду + infinitif itu seperti bilang 'besok saya akan kerja seharian', fokus ke prosesnya. Perfektif seperti 'besok saya selesaikan', fokus ke hasil, dan sudah membawa 'akan' sendiri tanpa буду.",
      formula: "S + буду + infinitif + K",
      steps: [
        "Kegiatan yang berlangsung lama? Pakai буду + infinitif imperfektif: буду работать.",
        "Ubah буду sesuai pelaku: будешь, будет, будем, будут.",
        "Mau menekankan tuntas? Pakai perfektif bentuk kini: прочитаю.",
        "Jangan gabung буду dengan perfektif: куплю, bukan буду купить.",
      ],
      parse: `Завтра ~ zavtra : K / я ~ ya : S / буду работать ~ budu rabotat' : P : буду + imperfektif => Besok : K / saya : S / akan bekerja : P
Я ~ ya : S / прочитаю ~ prochitayu : P : perfektif, sampai selesai / эту книгу ~ etu knigu : O => Saya : S / akan membaca sampai selesai : P / buku ini : O`,
    },
    "Perbandingan: -ее dan чем": {
      analogy:
        "Bayangkan lomba lari tujuh belasan. Akhiran -ее itu bendera 'lebih cepat' yang dikibarkan, чем menunjuk peserta yang disalip, dan самый itu podium juara satu.",
      formula: "S + sifat -ее + чем + K",
      steps: [
        "Ganti akhiran kata sifat jadi -ее: холодный jadi холоднее.",
        "Tambahkan koma dan чем untuk 'daripada': быстрее, чем автобус.",
        "Pembandingnya tetap bentuk dasar. Jangan ganti чем dengan как atau что.",
        "Paling: самый + kata sifat, keduanya ikut gender benda.",
      ],
      parse: `Поезд ~ poyezd : S / быстрее ~ bystreye : P : -ее = lebih / чем автобус ~ chem avtobus : K : чем = daripada => Kereta : S / lebih cepat : P / daripada bus : K
Это ~ eto : S / самый красивый город ~ samyy krasivyy gorod : P : самый = paling => Ini : S / kota paling indah : P`,
    },
    "Kasus instrumental: с другом, работать врачом": {
      analogy:
        "Anggap instrumental seperti kata 'pakai' atau 'bareng': minum teh pakai susu, pergi bareng teman, kerja sebagai dokter. Setiap kali makna itu muncul, ujung kata bendanya berganti jadi -ом atau -ой.",
      formula: "S + P + O + с + benda -ом/-ой",
      steps: [
        "Tanya: с кем? (dengan siapa) atau чем? (dengan apa). Itu tanda instrumental.",
        "Maskulin dan netral -ом/-ем, feminin -ой/-ей, jamak -ами/-ями.",
        "Pekerjaan setelah работать dan стать juga instrumental: работает врачом.",
        "Kata ganti punya bentuk khusus: со мной, с тобой, с ним.",
      ],
      parse: `Я ~ ya : S / пью ~ p'yu : P / чай ~ chay : O / с молоком ~ s molokom : K : молоко jadi молоком => Saya : S / minum : P / teh : O / dengan susu : K
Мой брат ~ moy brat : S / работает ~ rabotayet : P / врачом ~ vrachom : Pel : врач jadi врачом => Saudara laki-laki saya : S / bekerja : P / sebagai dokter : Pel`,
    },
    // B2
    "Aspek kata kerja dalam narasi": {
      analogy:
        "Bayangkan ceritamu sebagai video. Imperfektif itu adegan yang diputar pelan, 'saya sedang membaca'. Perfektif itu bunyi jepret kamera: satu kejadian tuntas yang menggerakkan cerita, 'teman menelepon'.",
      formula: "Когда + imperfektif, + P perfektif + S",
      steps: [
        "Latar, proses, atau kebiasaan? Pakai imperfektif: читал, ездил.",
        "Kejadian tuntas yang menggerakkan cerita? Pakai perfektif: позвонил, открыл.",
        "Kebiasaan dengan раньше atau часто tetap imperfektif.",
        "Pola khasnya: latar imperfektif disela kejadian perfektif.",
      ],
      parse: `Когда я читал книгу ~ kogda ya chital knigu : K : anak kalimat waktu, imperfektif / позвонил ~ pozvonil : P : perfektif, menyela / друг ~ drug : S => Ketika saya sedang membaca buku : K / teman saya : S / menelepon : P
Он ~ on : S / открыл ~ otkryl : P : perfektif, tuntas / дверь ~ dver' : O => Dia : S / membuka : P / pintu : O`,
    },
    "Kalimat pengandaian dengan бы": {
      analogy:
        "Бы itu seperti tanda kutip yang kamu buat dengan jari waktu bilang 'seandainya'. Pasang satu di anak kalimat bersama если, satu lagi di induk kalimat, lalu pakai kata kerja lampau di keduanya.",
      formula: "Если бы + P lampau, + S + бы + P lampau",
      steps: [
        "Mulai dengan если бы + kata kerja lampau: если бы было время.",
        "Induk kalimat: бы + kata kerja lampau: я бы выучил.",
        "Sekarang atau masa lalu, polanya sama. Konteks yang menentukan waktunya.",
        "Kata kerja ikut gender: она бы согласилась. Jangan pakai kala kini atau futur.",
      ],
      parse: `Если бы у меня было время ~ yesli by u menya bylo vremya : K : anak kalimat pengandaian / я ~ ya : S / бы выучил ~ by vyuchil : P : бы + lampau / японский ~ yaponskiy : O => Kalau saya punya waktu : K / saya : S / akan belajar : P / bahasa Jepang : O
Если бы мы вышли раньше ~ yesli by my vyshli ran'she : K : anak kalimat pengandaian / мы ~ my : S / бы не опоздали ~ by ne opozdali : P : бы + lampau => Kalau kita berangkat lebih awal : K / kita : S / tidak akan terlambat : P`,
    },
    "Partisip: читающий, прочитанный": {
      analogy:
        "Partisip itu seperti label di kotak bekal: 'yang sedang dibaca', 'yang sudah dibaca'. Satu kata kerja dipadatkan jadi kata sifat yang menempel di benda, menggantikan anak kalimat который.",
      formula: "partisip + benda + P + O",
      steps: [
        "Cari anak kalimat который yang bisa dipadatkan.",
        "Aktif sekarang: -ющий/-ащий. Aktif lampau: -вший. Pasif lampau: -нный atau -тый.",
        "Samakan gender, jumlah, dan kasus dengan bendanya: прочитанная книга.",
        "Frasa partisip di belakang benda harus diapit koma.",
      ],
      parse: `Принятый закон ~ prinyatyy zakon : S : принятый = yang disahkan / вызвал ~ vyzval : P / споры ~ spory : O => Undang-undang yang disahkan itu : S / memicu : P / perdebatan : O
Это ~ eto : S / прочитанная книга ~ prochitannaya kniga : P : -нная ikut книга, feminin => Ini : S / buku yang sudah dibaca : P`,
    },
    "Kalimat tidak langsung: что, ли, чтобы": {
      analogy:
        "Meneruskan omongan orang dalam bahasa Rusia mirip meneruskan pesan WhatsApp tanpa mengedit isinya. Kalanya tidak bergeser, kamu cukup menambah что, ли, atau чтобы sebagai pengantar.",
      formula: "S + P + что + O",
      steps: [
        "Pernyataan: что, kalanya tetap: она сказала, что устала.",
        "Pertanyaan ya/tidak: ли tepat setelah kata yang ditanyakan: приду ли я.",
        "Permintaan: чтобы + kata kerja lampau: чтобы я позвонил.",
        "Jangan pakai если untuk 'apakah'. Если cuma berarti 'kalau'.",
      ],
      parse: `Она ~ ona : S / сказала ~ skazala : P / что устала ~ chto ustala : O : anak kalimat sebagai objek, kala tetap => Dia : S / bilang : P / bahwa dia lelah : O
Он ~ on : S / спросил ~ sprosil : P / приду ли я завтра ~ pridu li ya zavtra : O : ли = apakah => Dia : S / bertanya : P / apakah saya akan datang besok : O`,
    },
    // C1
    "Gerund (деепричастие) dalam bahasa tulis": {
      analogy:
        "Деепричастие itu seperti kata 'sambil' di kalimat 'makan sambil nonton': pelaku keduanya harus orang yang sama. Kalau subjeknya beda, kalimatnya jadi lucu, seolah hujan yang berjalan ke rumah.",
      formula: "деепричастие + O, + S + P + O",
      steps: [
        "Bersamaan: imperfektif -я atau -а, читая.",
        "Selesai lebih dulu: perfektif -в, закончив.",
        "Bentuknya tidak berubah dan diapit koma.",
        "Pastikan subjeknya sama dengan subjek kata kerja utama.",
      ],
      parse: `Читая статью ~ chitaya stat'yu : K : sambil, imperfektif / я ~ ya : S / делал ~ delal : P / заметки ~ zametki : O => Sambil membaca artikel : K / saya : S / membuat : P / catatan : O
Закончив работу ~ zakonchiv rabotu : K : setelah, perfektif / она ~ ona : S / ушла домой ~ ushla domoy : P => Setelah menyelesaikan pekerjaan : K / dia : S / pulang : P`,
    },
    "Gaya resmi: konstruksi pasif dan bentuk -ся": {
      analogy:
        "Surat edaran kantor jarang bilang 'Pak Budi memutuskan'. Biasanya 'keputusan diambil oleh komisi'. Bentuk -ся dan partisip pendek adalah cara bahasa Rusia memakai awalan di- ala surat edaran itu.",
      formula: "S + P -ся + pelaku -ом/-ей",
      steps: [
        "Proses atau kebiasaan: imperfektif + -ся, принимается.",
        "Hasil tuntas: partisip pendek dari perfektif, был принят.",
        "Pelaku pakai instrumental tanpa preposisi: комиссией.",
        "Partisip pendek ikut gender: принят, принята, принято. Jangan beri -ся pada perfektif.",
      ],
      parse: `Решение ~ resheniye : S : yang dikenai / принимается ~ prinimayetsya : P : -ся, proses / комиссией ~ komissiyey : K : pelaku, instrumental => Keputusan : S / diambil : P / oleh komisi : K : pelaku
Закон ~ zakon : S / был принят ~ byl prinyat : P : partisip pendek, tuntas / в прошлом году ~ v proshlom godu : K => Undang-undang itu : S / disahkan : P / tahun lalu : K`,
    },
    "Penghubung argumen": {
      analogy:
        "Penghubung itu seperti lampu sein motor. Несмотря на то что memberi tanda 'belok, ada pertentangan', таким образом memberi tanda 'mau berhenti, ini kesimpulannya'. Tanpa sein, pembaca kaget.",
      formula: "Несмотря на то что + anak kalimat, + S + P",
      steps: [
        "Meskipun: несмотря на то что. Dalam lisan cukup хотя.",
        "Meskipun demikian: тем не менее. Kesimpulan: таким образом.",
        "Berkat sesuatu yang baik: благодаря тому что.",
        "Sebab yang buruk pakai из-за того что, bukan благодаря.",
      ],
      parse: `Несмотря на то что шёл дождь ~ nesmotrya na to chto shyol dozhd' : K : anak kalimat pertentangan / матч ~ match : S / состоялся ~ sostoyalsya : P => Meskipun hujan : K / pertandingan : S / tetap berlangsung : P
Таким образом ~ takim obrazom : K : kesimpulan / гипотеза ~ gipoteza : S / подтвердилась ~ podtverdilas' : P => Dengan demikian : K / hipotesis itu : S / terbukti : P`,
    },
    "Urutan kata untuk penekanan": {
      analogy:
        "Kalimat Rusia itu seperti barisan foto wisuda: yang sudah dikenal berdiri di depan, bintang utamanya ditaruh paling akhir supaya paling diingat. Akhiran kasus menjaga siapa pelaku dan siapa objek.",
      formula: "O + P + S",
      steps: [
        "Tentukan yang sudah diketahui, lalu taruh di depan.",
        "Informasi baru atau yang ditekankan taruh di akhir.",
        "Akhiran kasus tetap menunjukkan fungsinya: книгу tetap objek.",
        "Jangan selalu memakai urutan S, P, O, karena penekanannya bisa meleset.",
      ],
      parse: `Книгу ~ knigu : O : sudah diketahui, di depan / написал ~ napisal : P / Толстой ~ Tolstoy : S : informasi baru, di akhir => Buku itu : O / Tolstoylah : S : -lah = ditekankan / yang menulis : P
В комнату ~ v komnatu : K / вошла ~ voshla : P / незнакомая женщина ~ neznakomaya zhenshchina : S : orang baru, di akhir => Ke ruangan itu : K / masuklah : P / seorang perempuan asing : S`,
    },
    // C2
    "Surat resmi dan gaya kantor (официально-деловой стиль)": {
      analogy:
        "Gaya kantor Rusia itu seperti formulir di loket kelurahan: kolomnya sudah dicetak, kamu tinggal mengisi. Настоящим сообщаем, Просим Вас, dan С уважением adalah kolom-kolom baku itu.",
      formula: "Настоящим + сообщаем + что + O",
      steps: [
        "Buka dengan rumus: Настоящим сообщаем atau Просим Вас.",
        "Pakai kata benda dan bentuk impersonal, bukan gaya ngobrol.",
        "Tulis Вы dan Ваш dengan huruf kapital untuk satu orang.",
        "Tutup dengan С уважением, lalu nama dan jabatan.",
      ],
      parse: `Настоящим ~ nastoyashchim : K : = dengan ini / сообщаем ~ soobshchayem : P : -ем = kami / что заседание переносится ~ chto zasedaniye perenositsya : O : anak kalimat sebagai objek => Dengan ini : K / (kami) : S : tidak diucapkan / menyampaikan : P / bahwa rapat ditunda : O
Просим ~ prosim : P : -им = kami / Вас ~ Vas : O : kapital, sopan / рассмотреть наше предложение ~ rassmotret' nashe predlozheniye : Pel => (Kami) : S : tidak diucapkan / mohon : P / Anda : O / mempertimbangkan usulan kami : Pel`,
    },
    "Nuansa partikel: же, ведь, -то, разве": {
      analogy:
        "Partikel Rusia itu seperti 'kan', 'sih', dan 'masa' di chat kita. Isi pesannya sama, tapi nadanya berubah: 'sudah kubilang' jadi 'kan sudah kubilang!'. Salah pilih, kamu bisa terdengar ketus.",
      formula: "S + же + O + P",
      steps: [
        "Menegaskan hal yang sudah jelas, seperti 'kan': же setelah kata yang ditekankan.",
        "Mengingatkan fakta bersama: ведь. Heran, seperti 'masa sih': разве.",
        "Menyorot topik dengan nada kontras: -то, я-то знаю.",
        "Hati-hati memakai же kepada atasan atau orang asing, bisa terdengar menggurui.",
      ],
      parse: `Я же ~ ya zhe : S : же = kan / тебе ~ tebe : O / говорил ~ govoril : P => Kan aku : S / sudah bilang : P / padamu : O
Разве ~ razve : K : = masa sih / это ~ eto : S / возможно? ~ vozmozhno? : P => Masa sih : K / itu : S / mungkin? : P`,
    },
    "Bahasa sastra dan gaya tinggi": {
      analogy:
        "Kata seperti дабы dan отнюдь itu seperti beskap dan blangkon: pas untuk upacara, pidato, atau sastra klasik. Dipakai ke warung, orang malah senyum-senyum melihatnya.",
      formula: "S + отнюдь не + P",
      steps: [
        "Kenali kata gaya tinggi: отнюдь не, дабы, коль скоро, бытие.",
        "Cari padanan biasanya: дабы = чтобы, отнюдь не = совсем не.",
        "Pakai dalam esai, pidato, atau kutipan sastra.",
        "Jangan taburkan di obrolan biasa, hasilnya terdengar sok.",
      ],
      parse: `Это ~ eto : S / отнюдь не простой вопрос ~ otnyud' ne prostoy vopros : P : отнюдь не = sama sekali bukan => Ini : S / sama sekali bukan pertanyaan sederhana : P
Он ~ on : S / говорил ~ govoril : P / тихо ~ tikho : K / дабы никого не разбудить ~ daby nikogo ne razbudit' : K : дабы = agar, kuno => Dia : S / berbicara : P / pelan : K / agar tidak membangunkan siapa pun : K`,
    },
    "Frazeologisme sehari-hari": {
      analogy:
        "Frazeologisme Rusia itu seperti 'buaya darat' atau 'meja hijau': tidak ada buaya atau meja sungguhan. Вешать лапшу на уши juga bukan menggantung mi di telinga, tapi membohongi orang.",
      formula: "S + P + ungkapan tetap",
      steps: [
        "Hafalkan ungkapannya utuh: вешать лапшу на уши, бить баклуши.",
        "Konjugasikan kata kerjanya dan ubah kasus bendanya: оказать медвежью услугу.",
        "Jangan ganti satu kata pun dengan sinonim.",
        "Jangan terjemahkan kata per kata.",
      ],
      parse: `Он ~ on : S / весь день ~ ves' den' : K / бьёт баклуши ~ byot baklushi : P : harfiah, memukul bilah kayu => Dia : S / bermalas-malasan : P / sepanjang hari : K
Ты ~ ty : S / оказал ~ okazal : P / мне ~ mne : O / медвежью услугу ~ medvezh'yu uslugu : Pel : harfiah, jasa beruang => Kamu : S / memberi : P / saya : O / bantuan yang justru merugikan : Pel`,
    },
  },
};

export default data;
