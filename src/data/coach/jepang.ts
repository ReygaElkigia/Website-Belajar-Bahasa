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
    // A2–B1
    "Bentuk lampau ました dan かった": {
      analogy:
        "Anggap akhir kalimat Jepang seperti stempel tanggal di struk belanja. Begitu kejadiannya lewat, stempelnya diganti: ます jadi ました, い jadi かった, です jadi でした.",
      formula: "akar + ました / かったです / でした",
      steps: [
        "Ada 'kemarin' atau 'tadi'? Akhir kalimatnya harus diubah ke lampau.",
        "Kata kerja: ます jadi ました. Kata benda dan kata sifat-な: です jadi でした.",
        "Kata sifat-い: ganti い dengan かった, lalu tambah です: 楽しかったです.",
        "Jangan tulis 楽しいでした, karena です di belakangnya tidak ikut berubah.",
      ],
      parse: `昨日 ~ kinō : K / 映画を ~ eiga o : O / 見ました ~ mimashita : P : ます jadi ました => Kemarin : K / (saya) : S : tidak diucapkan / menonton : P / film : O
旅行は ~ ryokō wa : S / 楽しかったです ~ tanoshikatta desu : P : い jadi かった => Perjalanannya : S / menyenangkan : P`,
    },
    "Pernah: 〜たことがあります": {
      analogy:
        "Bayangkan こと sebagai kotak kenangan. Bentuk-た dimasukkan ke kotak itu, lalu kamu bilang kotaknya ada (あります) atau tidak ada (ありません). Ada kenangannya berarti pernah.",
      formula: "O + を + bentuk-た + ことがあります",
      steps: [
        "Ubah kata kerjanya ke bentuk-た biasa: 食べる jadi 食べた.",
        "Tempel ことがあります di belakangnya untuk 'pernah'.",
        "Belum pernah? Ganti jadi ことがありません.",
        "Jangan pakai bentuk ます: 食べましたことが itu salah.",
      ],
      parse: `日本に ~ Nihon ni : K / 行ったことがあります ~ itta koto ga arimasu : P : bentuk-た + ことがある => (Saya) : S : tidak diucapkan / pernah pergi : P / ke Jepang : K
納豆を ~ nattō o : O / 食べたことがありません ~ tabeta koto ga arimasen : P : ありません = belum pernah => (Saya) : S : tidak diucapkan / belum pernah makan : P / natto : O`,
    },
    "Masa depan dan rencana: つもり dan 予定": {
      analogy:
        "つもり itu seperti catatan niat di buku harian, sedangkan 予定 seperti jadwal di kalender kantor yang sudah pasti. Keduanya ditempel ke kata kerja bentuk kamus.",
      formula: "K + bentuk kamus + つもりです / 予定です",
      steps: [
        "Cuma bilang 'besok saya pergi'? Bentuk ます plus keterangan waktu sudah cukup.",
        "Niat pribadi? Bentuk kamus + つもりです: 働くつもりです.",
        "Jadwal yang sudah pasti? Bentuk kamus + 予定です.",
        "Jangan sambung bentuk ます: 行きますつもり itu salah.",
      ],
      parse: `来年 ~ rainen : K / 日本で ~ Nihon de : K / 働くつもりです ~ hataraku tsumori desu : P : bentuk kamus + つもり => Tahun depan : K / (saya) : S : tidak diucapkan / berniat bekerja : P / di Jepang : K
三時に ~ sanji ni : K / 出発する予定です ~ shuppatsu suru yotei desu : P : 予定 = jadwal pasti => (Kami) : S : tidak diucapkan / dijadwalkan berangkat : P / jam tiga : K`,
    },
    "Perbandingan: より dan いちばん": {
      analogy:
        "Anggap より seperti meteran yang ditempel ke pembandingnya. 電車はバスより速い artinya bus jadi patokan, dan kereta lebih cepat dari patokan itu.",
      formula: "S + は + B + より + P",
      steps: [
        "Taruh yang dibicarakan di depan dengan は.",
        "Tempel より pada pembandingnya, bukan pada yang lebih unggul.",
        "Tutup dengan kata sifat, tanpa kata 'lebih'.",
        "Mau bilang 'paling'? Pakai いちばん, bukan より.",
      ],
      parse: `電車は ~ densha wa : S / バスより ~ basu yori : K : より = daripada / 速いです ~ hayai desu : P => Kereta : S / lebih cepat : P / daripada bus : K
夏が ~ natsu ga : O : が untuk yang disukai / いちばん好きです ~ ichiban suki desu : P : いちばん = paling => (Saya) : S : tidak diucapkan / paling suka : P / musim panas : O`,
    },
    // B2
    "Pasif dan kausatif-pasif: 〜られる dan 〜させられる": {
      analogy:
        "Pasif Jepang itu seperti cerita dari sudut orang yang kena. 'Aku dimarahi guru' atau 'aku dipaksa latihan piano' terdengar seperti curhat, karena yang bicara adalah pihak yang menanggung akibatnya.",
      formula: "S + は + Pel + に + P-られる",
      steps: [
        "Subjeknya kena tindakan atau merasa dirugikan? Pakai pasif.",
        "Pelakunya diberi に: 先生に.",
        "Ubah kata kerjanya: 叱る jadi 叱られる, 食べる jadi 食べられる, する jadi される.",
        "Dipaksa melakukan sesuatu? Pakai 〜させられる.",
      ],
      parse: `弟は ~ otōto wa : S / 先生に ~ sensei ni : Pel : pelaku / 叱られました ~ shikararemashita : P : 叱る jadi 叱られる => Adik laki-laki saya : S / dimarahi : P / oleh guru : Pel
子どものころ ~ kodomo no koro : K / ピアノを ~ piano o : O / 練習させられた ~ renshū saserareta : P : させられる = dipaksa => Waktu kecil : K / (saya) : S : tidak diucapkan / dipaksa berlatih : P / piano : O`,
    },
    "Keigo: sonkeigo dan kenjōgo": {
      analogy:
        "Bayangkan sebuah tangga. Sonkeigo mengangkat orang yang kamu hormati ke anak tangga atas, kenjōgo menurunkan dirimu ke anak tangga bawah. Arahnya beda, tapi hasilnya sama-sama hormat.",
      formula: "お + batang ます + になる / する",
      steps: [
        "Tindakan atasan atau tamu? Naikkan dengan sonkeigo: いらっしゃる, 召し上がる.",
        "Tindakan dirimu sendiri? Turunkan dengan kenjōgo: 参る, 拝見する, お送りします.",
        "Di depan tamu dari perusahaan lain, atasanmu dihitung pihak sendiri, jadi jangan beri sonkeigo.",
      ],
      parse: `部長は ~ buchō wa : S / 明日 ~ ashita : K / 大阪に ~ Ōsaka ni : K / いらっしゃいます ~ irasshaimasu : P : sonkeigo, meninggikan => Pak kepala bagian : S / besok : K / pergi : P / ke Osaka : K
資料を ~ shiryō o : O / 拝見しました ~ haiken shimashita : P : kenjōgo, merendahkan diri => (Saya) : S : tidak diucapkan / sudah melihat : P / dokumennya : O`,
    },
    "〜わけだ dan 〜わけではない": {
      analogy:
        "わけだ itu seperti momen 'oh, pantesan!' waktu kamu tahu temanmu pernah tinggal di Jepang. わけではない kebalikannya, seperti meluruskan salah paham: 'bukan berarti begitu, ya'.",
      formula: "bentuk biasa + わけだ / わけではない",
      steps: [
        "Baru dapat info yang menjelaskan sesuatu? Tutup kesimpulanmu dengan わけだ.",
        "Mau meluruskan anggapan orang? Pakai わけではない.",
        "Kata sifat-な perlu な: 上手なわけだ, 嫌いなわけではない.",
        "Ingat, 嫌いなわけではない tidak berarti 'suka', cuma 'bukan berarti tidak suka'.",
      ],
      parse: `日本語が ~ Nihongo ga : S / 上手なわけだ ~ jōzu na wake da : P : わけだ = pantas saja => Bahasa Jepangnya : S / pantas saja bagus : P
肉が ~ niku ga : O / 嫌いなわけではありません ~ kirai na wake de wa arimasen : P : わけではない = bukan berarti => (Saya) : S : tidak diucapkan / bukan berarti tidak suka : P / daging : O`,
    },
    "〜ようにする dan 〜ことにする": {
      analogy:
        "ようにする itu seperti memasang alarm minum air tiap hari: usaha kecil yang terus dijaga. ことにする seperti mengetuk palu keputusan sendiri. Kalau palunya diketuk kantor, jadinya ことになる.",
      formula: "bentuk kamus + ようにしています / ことにしました",
      steps: [
        "Kebiasaan yang sedang kamu usahakan? Bentuk kamus + ようにしています.",
        "Keputusan sendiri? Bentuk kamus + ことにしました.",
        "Keputusan kantor atau hasil keadaan? Pakai ことになりました, bukan ことにしました.",
      ],
      parse: `毎日 ~ mainichi : K / 野菜を ~ yasai o : O / 食べるようにしています ~ taberu yō ni shite imasu : P : berusaha jadi kebiasaan => (Saya) : S : tidak diucapkan / berusaha makan : P / sayur : O / setiap hari : K
来年 ~ rainen : K / 留学することにしました ~ ryūgaku suru koto ni shimashita : P : keputusan sendiri => (Saya) : S : tidak diucapkan / memutuskan kuliah di luar negeri : P / tahun depan : K`,
    },
    // C1
    "Gaya tulis である": {
      analogy:
        "Bayangkan beda chat dengan teman dan artikel di koran. Isinya bisa sama, tapi koran memakai seragam resmi: です diganti である, dan ます diganti bentuk biasa.",
      formula: "S + は + kata benda + である",
      steps: [
        "Untuk esai, laporan, atau artikel, buang です dan ます.",
        "Kata benda + だ diganti kata benda + である.",
        "Kata kerja dan kata sifat-い cukup bentuk biasa: 与える, 大きい. Jangan tulis 大きいである.",
        "Jaga satu gaya dari awal sampai akhir tulisan.",
      ],
      parse: `この問題は ~ kono mondai wa : S / 社会全体の課題である ~ shakai zentai no kadai de aru : P : である = adalah (gaya tulis) => Masalah ini : S / adalah tantangan seluruh masyarakat : P
これは ~ kore wa : S / 一つの転換点と言えるだろう ~ hitotsu no tenkanten to ieru darō : P : と言える = bisa dikatakan => Ini : S / bisa dikatakan satu titik balik : P`,
    },
    "Partikel majemuk resmi: 〜において, 〜に対して, 〜に関して": {
      analogy:
        "Partikel majemuk itu seperti versi berjas dari partikel biasa. で jadi において, について jadi に関して. Fungsinya mirip, tapi cocok untuk rapat, surat, dan berita.",
      formula: "kata benda + に関する + kata benda",
      steps: [
        "Tulisan resmi? Ganti で dengan において, dan について dengan に関して.",
        "Sebelum kata kerja pakai bentuk 〜して: 〜に対して, 〜に関して.",
        "Sebelum kata benda ubah jadi 〜に対する, 〜に関する: 環境に関する法律.",
        "Hati-hati, において cuma untuk tempat kejadian, waktu, atau bidang, bukan letak benda.",
      ],
      parse: `会議は ~ kaigi wa : S / 東京において ~ Tōkyō ni oite : K : において = di (resmi) / 行われた ~ okonawareta : P => Rapat : S / diadakan : P / di Tokyo : K
環境に関する法律が ~ kankyō ni kansuru hōritsu ga : S : に関する + kata benda / 改正された ~ kaisei sareta : P => Undang-undang tentang lingkungan : S / telah direvisi : P`,
    },
    "〜ざるを得ない dan 〜を余儀なくされる": {
      analogy:
        "Seperti terjebak macet di jalan buntu, satu-satunya pilihan cuma putar balik. ざるを得ない berarti kamu tidak punya jalan lain, mau tidak mau harus melakukannya.",
      formula: "O + を + bentuk ない tanpa ない + ざるを得ない",
      steps: [
        "Ambil bentuk ない, lalu buang ない: 見直さない jadi 見直さ.",
        "Tempel ざるを得ない: 見直さざるを得ない.",
        "する jadi せざるを得ない, bukan しざるを得ない.",
        "Kata benda resmi seperti 中止? Pakai 〜を余儀なくされる.",
      ],
      parse: `計画を ~ keikaku o : O / 見直さざるを得ない ~ minaosazaru o enai : P : terpaksa, tak ada pilihan => (Kami) : S : tidak diucapkan / terpaksa meninjau ulang : P / rencananya : O
台風のため ~ taifū no tame : K : のため = karena / イベントは ~ ibento wa : S / 中止を余儀なくされた ~ chūshi o yoginaku sareta : P => Karena topan : K / acara itu : S / terpaksa dibatalkan : P`,
    },
    "Konsesi: 〜ものの dan 〜にもかかわらず": {
      analogy:
        "ものの itu seperti bilang 'sudah lulus sih, tapi…' sambil garuk kepala. Bagian pertama diakui benar, bagian kedua hasilnya meleset dari harapan. にもかかわらず adalah versi koran dan pidatonya.",
      formula: "K + にもかかわらず + S + が + P",
      steps: [
        "Hasilnya tidak sesuai harapan? Akui fakta pertama, lalu tempel ものの.",
        "Kata benda langsung disambung ke にもかかわらず: 悪天候にもかかわらず.",
        "Bagian kedua harus kenyataan. Jangan isi dengan perintah, ajakan, atau niat.",
      ],
      parse: `悪天候にもかかわらず ~ akutenkō ni mo kakawarazu : K : anak kalimat konsesi / 多くの人が ~ ōku no hito ga : S / 集まった ~ atsumatta : P => Meskipun cuaca buruk : K / banyak orang : S / berkumpul : P
大学は卒業したものの ~ daigaku wa sotsugyō shita mono no : K : ものの = walaupun / 仕事が ~ shigoto ga : S / 見つからない ~ mitsukaranai : P => Walaupun sudah lulus kuliah : K / pekerjaan : S / belum ditemukan : P`,
    },
    // C2
    "Surat bisnis: 拝啓, salam musim, dan 敬具": {
      analogy:
        "Surat bisnis Jepang seperti roti lapis: 拝啓 roti atas, salam musim dan isi di tengah, 敬具 roti bawah. Roti atas dan bawah harus sepasang, jadi 拝啓 selalu ditutup 敬具.",
      formula: "拝啓 + salam musim + isi + 敬具",
      steps: [
        "Buka dengan 拝啓, lalu salam musim yang cocok dengan bulan pengiriman.",
        "Sampaikan ucapan selamat untuk penerima, baru masuk ke isi.",
        "Tutup dengan 敬具. Kalau pembukanya 謹啓, penutupnya 謹白.",
        "Email bisnis cukup dibuka いつもお世話になっております.",
      ],
      parse: `いつも ~ itsumo : K / お世話になっております ~ o-sewa ni natte orimasu : P : おります bentuk merendah => (Kami) : S : tidak diucapkan / selalu : K / dibantu : P
今後とも ~ kongo tomo : K / よろしくお願い申し上げます ~ yoroshiku o-negai mōshiagemasu : P : bentuk sangat hormat => (Kami) : S : tidak diucapkan / mohon kerja samanya : P / ke depan : K`,
    },
    "Ungkapan tidak langsung: 〜かねる, 〜ではないだろうか": {
      analogy:
        "Seperti pegawai toko yang bilang 'wah, agak sulit ya, Kak' padahal maksudnya tidak bisa. かねる menolak dengan halus, dan ではないだろうか menyampaikan pendapat sambil tetap membuka pintu diskusi.",
      formula: "batang ます + かねます",
      steps: [
        "Mau menolak dengan sopan? Batang ます + かねます: 即答しかねます.",
        "Mau berpendapat tanpa memaksa? Tutup dengan のではないだろうか.",
        "Jangan tertukar dengan かねない, yang artinya 'bisa saja (hal buruk) terjadi'.",
      ],
      parse: `そのご要望には ~ sono go-yōbō ni wa : O : に = sasaran / お応えしかねます ~ o-kotae shikanemasu : P : かねる = penolakan halus => (Kami) : S : tidak diucapkan / tidak dapat memenuhi : P / permintaan itu : O
制度そのものに ~ seido sono mono ni : K / 問題が ~ mondai ga : S / あるのではないだろうか ~ aru no de wa nai darō ka : P : pendapat halus => Bukankah ada : P / masalah : S / pada sistem itu sendiri? : K`,
    },
    "Sisa bahasa klasik: 〜べく, 〜ずに, 〜ねばならない": {
      analogy:
        "Bentuk klasik itu seperti batik tulis di acara resmi: kuno, tapi bikin berwibawa. べく setara ために, ずに setara ないで, dan ねばならない setara なければならない.",
      formula: "bentuk kamus + べく + S + が + P",
      steps: [
        "Di tulisan resmi, ganti ために dengan べく: 解決するために jadi 解決すべく.",
        "Ganti ないで dengan ずに: 言わないで jadi 言わずに.",
        "Ganti なければならない dengan ねばならない.",
        "する punya bentuk sendiri: せずに dan せねばならない, bukan しずに.",
      ],
      parse: `彼は ~ kare wa : S / 何も言わずに ~ nani mo iwazu ni : K : ずに = tanpa / 去った ~ satta : P => Dia : S / pergi : P / tanpa berkata apa-apa : K
問題を解決すべく ~ mondai o kaiketsu subeku : K : べく = untuk / 委員会が ~ iinkai ga : S / 設置された ~ secchi sareta : P => Untuk menyelesaikan masalah itu : K / sebuah komite : S / dibentuk : P`,
    },
    "Kanyōku: ungkapan dengan bagian tubuh": {
      analogy:
        "Seperti 'panjang tangan' yang tidak ada urusannya dengan ukuran tangan, kanyōku harus dihafal sebagai satu paket. 顔が広い bukan wajah lebar, tapi kenalannya banyak.",
      formula: "S + は + bagian tubuh + が + P",
      steps: [
        "Hafalkan ungkapannya utuh, lengkap dengan partikel が.",
        "Jangan terjemahkan per kata. Pahami maknanya sebagai satu kesatuan.",
        "Jangan pindahkan ungkapan Indonesia begitu saja: 頭が大きい tidak berarti sombong.",
      ],
      parse: `彼は ~ kare wa : S / 顔が広い ~ kao ga hiroi : P : harfiah 'wajahnya lebar' => Dia : S / punya banyak kenalan : P
先生の話は ~ sensei no hanashi wa : S / 耳が痛かった ~ mimi ga itakatta : P : harfiah 'telinga sakit' => Kata-kata guru : S / terasa menyindir saya : P`,
    },
  },
};

export default data;
