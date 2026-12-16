import type { CoachFile } from "./types";

/** Trik guru les bahasa Jepang. */
const data: CoachFile = {
  intro: {
    "Kata kerja selalu di akhir": {
      analogy:
        "Bayangkan kalimat Jepang seperti kereta: gerbongnya boleh banyak, tapi kata kerja selalu jadi gerbong paling belakang. Jadi kamu baru tahu orangnya ngapain setelah mendengar kata terakhir.",
      formula: "S + は + O + を + P",
      steps: [
        "Tulis dulu kalimat Indonesianya: Saya makan roti.",
        "Tandai bagiannya: saya (S), makan (P), roti (O).",
        "Pindahkan P ke paling belakang: saya roti makan.",
        "Tempel partikelnya: 私は パンを 食べます。",
      ],
      parse: `私は ~ watashi wa : S : は penanda topik / パンを ~ pan o : O : を penanda objek / 食べます ~ tabemasu : P => Saya : S / makan : P / roti : O`,
    },
    "Partikel: penanda fungsi kata": {
      analogy:
        "Partikel itu seperti stiker label di kardus pindahan. Tulisan 'dapur' atau 'kamar' bikin jelas tiap kardus mau ke mana, walaupun kardusnya ditumpuk acak.",
      formula: "kata + partikel",
      steps: [
        "Cari fungsi katanya dulu: topik, sasaran, tujuan, atau tempat kegiatan.",
        "Tempel labelnya: は topik, を objek, に tujuan atau waktu, で tempat kegiatan.",
        "Susun kalimatnya, dengan kata kerja tetap paling belakang.",
      ],
      parse: `私は ~ watashi wa : S : は penanda topik / 家で ~ ie de : K : で tempat kegiatan / 日本語を ~ nihongo o : O : を penanda objek / 勉強します ~ benkyō shimasu : P => Saya : S / belajar : P / bahasa Jepang : O / di rumah : K`,
    },
    "Kata kerja berubah karena waktu, bukan orang": {
      analogy:
        "Anggap akhiran kata kerja Jepang seperti saklar tiga posisi: ます untuk sekarang atau nanti, ました untuk sudah, ません untuk tidak. Siapa pun yang menekan saklarnya, posisinya sama.",
      formula: "akar + ます / ました / ません",
      steps: [
        "Ambil akar kata kerjanya: 食べ (tabe).",
        "Sekarang atau nanti? Tambah ます.",
        "Sudah terjadi? Tambah ました. Tidak? Tambah ません.",
        "Pelakunya saya, kamu, atau dia, akhirannya tetap sama.",
      ],
      parse: `昨日 ~ kinō : K / 彼は ~ kare wa : S / 魚を ~ sakana o : O / 食べました ~ tabemashita : P : ました = sudah => Kemarin : K / dia : S / makan : P / ikan : O`,
    },
    "Bentuk sopan です dan ます": {
      analogy:
        "です dan ます itu seperti kemeja rapi waktu ketemu orang baru. Isinya sama saja, cuma kesannya lebih sopan.",
      formula: "A + は + B + です",
      steps: [
        "Kalimat 'A adalah B' cukup ditulis A は B です.",
        "Kata 'adalah' tidak perlu dicari padanannya, sudah diwakili です.",
        "Panggil orang lain dengan nama + さん, tapi jangan untuk namamu sendiri.",
      ],
      parse: `田中さんは ~ Tanaka-san wa : S / 先生です ~ sensei desu : P : です bentuk sopan => Pak Tanaka : S / (adalah) guru : P`,
    },
  },
  topics: {
    "Kata kerja selalu di akhir": {
      analogy:
        "Kalimat Jepang itu seperti teka-teki yang jawabannya disimpan di akhir. Semua keterangan datang dulu, kata kerjanya menutup kalimat.",
      formula: "K + S + は + O + を + P",
      steps: [
        "Susun kalimat Indonesianya dulu.",
        "Kunci kata kerjanya di posisi paling akhir.",
        "Keterangan waktu seperti 毎朝 (setiap pagi) boleh ditaruh di depan.",
      ],
      parse: `毎朝 ~ maiasa : K / 私は ~ watashi wa : S / コーヒーを ~ kōhī o : O / 飲みます ~ nomimasu : P => Setiap pagi : K / saya : S / minum : P / kopi : O`,
    },
    "Partikel menandai fungsi kata": {
      analogy:
        "Partikel itu seperti tanda panah kecil yang menempel di belakang kata. は menunjuk 'ini yang dibicarakan', を menunjuk 'ini yang kena'.",
      formula: "topik + は + objek + を + P",
      steps: [
        "Tentukan siapa yang dibicarakan, lalu beri は.",
        "Tentukan apa yang dikenai perbuatan, lalu beri を.",
        "Akhiri dengan kata kerja.",
      ],
      parse: `弟は ~ otōto wa : S : は penanda topik / テレビを ~ terebi o : O : を penanda objek / 見ます ~ mimasu : P => Adik laki-laki saya : S / menonton : P / TV : O`,
    },
    "Bentuk sopan です dan ます": {
      analogy:
        "Mirip memilih 'saya' waktu bicara dengan guru dan 'aku' dengan teman. です dan ます adalah versi 'saya'-nya bahasa Jepang.",
      formula: "A + は + B + です",
      steps: [
        "Kalimat dengan kata benda ditutup です.",
        "Kalimat dengan kata kerja ditutup ます.",
        "Pakai bentuk ini dulu ke siapa saja, karena paling aman.",
      ],
      parse: `これは ~ kore wa : S / 本です ~ hon desu : P : です bentuk sopan => Ini : S / (adalah) buku : P`,
    },
    "Pertanyaan cukup ditambah か": {
      analogy:
        "か itu seperti tanda tanya yang diucapkan. Susunan kalimatnya tidak perlu dibolak-balik, cukup tempel か di ujungnya.",
      formula: "kalimat + か",
      steps: [
        "Buat kalimat pernyataan dulu: 学生です (adalah pelajar).",
        "Tempel か di akhir: 学生ですか.",
        "Naikkan nada di ujung, sama seperti bertanya dalam bahasa Indonesia.",
      ],
      parse: `田中さんは ~ Tanaka-san wa : S / 学生ですか ~ gakusei desu ka : P : か = tanda tanya => Apakah Tanaka-san : S / pelajar? : P`,
    },
    "Subjek sering dihilangkan": {
      analogy:
        "Seperti balas chat. Kalau temanmu tanya 'Udah makan?', kamu cukup jawab 'Udah', tanpa 'Saya sudah makan'. Bahasa Jepang juga begitu.",
      formula: "(S) + O + を + P",
      steps: [
        "Pelakunya sudah jelas dari obrolan? Buang saja 私は.",
        "Sisanya tetap: objek, partikel, lalu kata kerja di akhir.",
        "Kalau bisa salah paham, sebutkan subjeknya lagi.",
      ],
      parse: `ご飯を ~ gohan o : O / 食べました ~ tabemashita : P => (Saya) : S : tidak diucapkan / sudah makan : P / nasi : O`,
    },
    "Penggolong: 〜つ, 〜人, 〜枚, 〜本": {
      analogy:
        "Sama seperti kita bilang 'tiga ekor kucing' atau 'dua lembar kertas', bahasa Jepang juga pakai kata penggolong. Bedanya, jumlahnya ditaruh setelah bendanya.",
      formula: "benda + を + angka-penggolong + P",
      steps: [
        "Lihat bentuk bendanya: tipis 枚, panjang 本, orang 人, selain itu つ.",
        "Sebut bendanya dulu dengan を.",
        "Taruh angka + penggolong tepat sebelum kata kerja.",
      ],
      parse: `切手を ~ kitte o : O / 十枚 ~ jū-mai : K : 枚 untuk benda tipis / 買いました ~ kaimashita : P => (Saya) : S / membeli : P / perangko : O / sepuluh lembar : K`,
    },
    "Kepemilikan: 〜の": {
      analogy:
        "Bayangkan の sebagai kata 'punya' yang ditaruh di tengah: 私の母 dibaca 'saya punya ibu', artinya ibu saya.",
      formula: "pemilik + の + barang",
      steps: [
        "Balik urutan bahasa Indonesia: 'tas kakak' jadi 'kakak の tas'.",
        "Pemilik selalu di depan, barangnya di belakang.",
        "Jangan lupa の-nya, karena tanpa の artinya hilang.",
      ],
      parse: `これは ~ kore wa : S / 姉のかばんです ~ ane no kaban desu : P : 姉の = punya kakak => Ini : S / tas kakak saya : P`,
    },
    "Tempat kegiatan dan alat: で": {
      analogy:
        "Anggap で seperti panggung: tempat sebuah kegiatan dimainkan. Kalau cuma pergi ke sana atau berada di sana, pakai に.",
      formula: "tempat + で + O + を + P",
      steps: [
        "Ada kegiatan di tempat itu (makan, belajar)? Pakai で.",
        "Cuma tujuan pergi atau tempat benda berada? Pakai に.",
        "Alat seperti sumpit atau pensil juga pakai で.",
      ],
      parse: `家で ~ ie de : K : で tempat kegiatan / コーヒーを ~ kōhī o : O / 飲みました ~ nomimashita : P => (Saya) : S / minum : P / kopi : O / di rumah : K
箸で ~ hashi de : K : で = dengan (alat) / ラーメンを ~ rāmen o : O / 食べます ~ tabemasu : P => (Saya) : S / makan : P / ramen : O / dengan sumpit : K`,
    },
    "Jam dan hari: 〜時, 〜曜日, dan に": {
      analogy:
        "Anggap に seperti paku di kalender. Waktu yang pasti seperti jam tujuh atau hari Sabtu dipaku dengan に, sedangkan 'besok' atau 'setiap hari' tidak perlu dipaku.",
      formula: "waktu pasti + に + P",
      steps: [
        "Waktu pasti (angka jam, nama hari)? Tambah に.",
        "Waktu relatif (今日, 明日, 毎日)? Tanpa に.",
        "Setengah jam: 半 ditaruh setelah jam yang sudah lewat, jadi setengah empat = 三時半.",
      ],
      parse: `明日 ~ ashita : K : tanpa に / 七時に ~ shichi-ji ni : K : に untuk jam / 起きます ~ okimasu : P => Besok : K / (saya) : S / bangun : P / jam tujuh : K`,
    },
    "Keberadaan: あります dan います": {
      analogy:
        "Pakai patokan ini: います untuk yang bisa bergerak sendiri seperti orang dan hewan, あります untuk yang diam seperti benda dan tumbuhan.",
      formula: "tempat + に + benda + が + あります/います",
      steps: [
        "Sebut tempatnya dulu, lalu beri に.",
        "Sebut yang ada, lalu beri が.",
        "Bisa bergerak sendiri? います. Tidak? あります.",
      ],
      parse: `公園に ~ kōen ni : K : に tempat berada / 子供が ~ kodomo ga : S : が penanda subjek / います ~ imasu : P : untuk makhluk hidup => Di taman : K / ada : P / anak-anak : S`,
    },
    "Kata tunjuk: これ, この, ここ": {
      analogy:
        "Pikirkan jaraknya pakai tangan: こ- barang di tanganmu, そ- barang di tangan temanmu, あ- barang di seberang jalan.",
      formula: "この / その / あの + benda",
      steps: [
        "Menunjuk barang tanpa menyebut namanya? これ, それ, あれ.",
        "Menyebut nama bendanya? この, その, あの + benda.",
        "Menunjuk tempat? ここ, そこ, あそこ.",
      ],
      parse: `そのシャツを ~ sono shatsu o : O : その = itu (dekatmu) / 見せてください ~ misete kudasai : P => Tolong perlihatkan : P / kemeja itu : O`,
    },
    "Kata sifat-い dan kata sifat-な": {
      analogy:
        "Kata sifat Jepang punya dua keluarga. Keluarga い bisa langsung menempel ke benda, keluarga な butuh lem な dulu.",
      formula: "kata sifat-な + な + benda",
      steps: [
        "Cek akhirannya: yang berakhiran い biasanya keluarga い (暑い).",
        "Keluarga な (静か, きれい) diberi な sebelum benda.",
        "Negatif: い diganti くない, keluarga な pakai じゃない.",
      ],
      parse: `この町は ~ kono machi wa : S / 静かです ~ shizuka desu : P : kata sifat-な => Kota ini : S / sepi : P`,
    },
    "Suka dan ingin: 好き dan 〜たい": {
      analogy:
        "好き bukan kata kerja, tapi lebih mirip 'disukai'. Jadi yang kamu sukai diberi が, seperti 'musik itu disukai olehku'.",
      formula: "S + は + benda + が + 好きです",
      steps: [
        "Yang disukai diberi が, bukan を.",
        "Tutup dengan 好きです.",
        "Mau bilang 'ingin'? Ganti ます dengan たい: 行きます jadi 行きたいです.",
      ],
      parse: `私は ~ watashi wa : S / 音楽が ~ ongaku ga : O : が untuk yang disukai / 好きです ~ suki desu : P => Saya : S / suka : P / musik : O
日本に ~ Nihon ni : K / 行きたいです ~ ikitai desu : P : たい = ingin => (Saya) : S / ingin pergi : P / ke Jepang : K`,
    },
  },
};

export default data;
