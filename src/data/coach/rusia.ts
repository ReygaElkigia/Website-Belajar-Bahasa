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
  },
};

export default data;
