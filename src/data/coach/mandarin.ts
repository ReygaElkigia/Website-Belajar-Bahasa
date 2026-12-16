import type { CoachFile } from "./types";

/** Trik guru les bahasa Mandarin. */
const data: CoachFile = {
  intro: {
    "Nada mengubah arti": {
      analogy:
        "Seperti nada dering HP: lagunya bisa mirip, tapi nada yang berbeda menandakan siapa yang menelepon. Di Mandarin, suku kata yang sama dengan nada berbeda berarti kata yang berbeda.",
      formula: "suku kata + nada",
      steps: [
        "Lihat tanda di atas pinyin: ā datar tinggi, á naik, ǎ turun lalu naik, à turun.",
        "Tiru naik-turun suaranya, jangan dibaca datar.",
        "Hafalkan kata baru lengkap dengan nadanya, bukan hurufnya saja.",
      ],
      parse: `妈妈 ~ māma : S : mā nada datar tinggi / 骂 ~ mà : P : nada turun / 马 ~ mǎ : O : nada turun lalu naik => Ibu : S / memarahi : P / kuda : O`,
    },
    "Susunan kalimat mirip bahasa Indonesia": {
      analogy:
        "Mandarin itu seperti rute yang hampir sama dengan jalan pulangmu, cuma ada satu belokan beda: keterangan tempat dan waktu harus mampir dulu sebelum kata kerja.",
      formula: "S + K + P + O",
      steps: [
        "Tulis dulu kalimat Indonesianya: Saya makan di rumah.",
        "Tandai bagiannya: saya (S), makan (P), di rumah (K).",
        "Pindahkan K ke depan P: saya di rumah makan.",
        "Tulis hanzinya: 我在家吃饭。",
      ],
      parse: `我 ~ wǒ : S / 在家 ~ zài jiā : K : 在 = di / 吃饭 ~ chī fàn : P => Saya : S / makan : P / di rumah : K`,
    },
    "Kata kerja tidak pernah berubah": {
      analogy:
        "Anggap kata kerja Mandarin seperti batu bata: bentuknya tidak pernah berubah. Yang kamu ganti cuma tempelannya, seperti 昨天 untuk kemarin atau 了 untuk sudah.",
      formula: "S + K + P + O + 了",
      steps: [
        "Pakai kata kerja apa adanya, siapa pun pelakunya.",
        "Tambah keterangan waktu sebelum kata kerja: 昨天, 明天.",
        "Sudah selesai? Tambah 了. Tidak? Taruh 不 di depan kata kerja.",
      ],
      parse: `我 ~ wǒ : S / 昨天 ~ zuótiān : K / 吃饭了 ~ chī fàn le : P : 了 = sudah => Kemarin : K / saya : S / sudah makan : P
我 ~ wǒ : S / 不喝 ~ bù hē : P : 不 = tidak / 咖啡 ~ kāfēi : O => Saya : S / tidak minum : P / kopi : O`,
    },
    "Bertanya cukup dengan 吗": {
      analogy:
        "吗 itu seperti stiker tanda tanya yang kamu tempel di ujung pesan. Kalimatnya tidak perlu dibongkar, cukup tempel lalu kirim.",
      formula: "S + P + O + 吗",
      steps: [
        "Buat kalimat pernyataannya dulu: 你是学生.",
        "Tempel 吗 di akhir: 你是学生吗？",
        "Menyebut jumlah? Ingat penggolong: angka + 个 + benda.",
      ],
      parse: `你 ~ nǐ : S / 是 ~ shì : P / 学生吗 ~ xuésheng ma : Pel : 吗 = penanda tanya => Apakah kamu : S / (adalah) : P / pelajar? : Pel`,
    },
  },
  topics: {
    "Urutan kata seperti bahasa Indonesia": {
      analogy:
        "Urutan kalimat Mandarin hampir seperti fotokopi bahasa Indonesia. 'Saya makan nasi' tinggal diganti kata per kata jadi 我吃米饭.",
      formula: "S + P + O",
      steps: [
        "Tulis dulu kalimat Indonesianya: Saya makan nasi.",
        "Ganti kata per kata: 我 (saya), 吃 (makan), 米饭 (nasi).",
        "Jangan pindahkan objek ke depan kata kerja.",
      ],
      parse: `我 ~ wǒ : S / 吃 ~ chī : P / 米饭 ~ mǐfàn : O => Saya : S / makan : P / nasi : O
老师 ~ lǎoshī : S / 教 ~ jiāo : P / 我们 ~ wǒmen : O : orangnya dulu / 中文 ~ Zhōngwén : Pel : lalu pelajarannya => Guru : S / mengajari : P / kami : O / bahasa Mandarin : Pel`,
    },
    "Kata kerja tidak berubah": {
      analogy:
        "Seperti jam dinding yang tidak perlu diganti tiap hari, kata kerja Mandarin tetap sama. Yang berganti cuma penanda waktunya: 昨天, 明天, atau 了 untuk yang sudah selesai.",
      formula: "S + K + P + 了 + O",
      steps: [
        "Pakai kata kerja apa adanya.",
        "Taruh keterangan waktu sebelum kata kerja.",
        "Sudah selesai? Tambah 了. Kebiasaan atau rencana? Tanpa 了.",
      ],
      parse: `我 ~ wǒ : S / 昨天 ~ zuótiān : K / 吃了 ~ chī le : P : 了 = sudah selesai / 米饭 ~ mǐfàn : O => Kemarin : K / saya : S / makan : P / nasi : O
我 ~ wǒ : S / 每天 ~ měitiān : K / 喝 ~ hē : P : kebiasaan, tanpa 了 / 咖啡 ~ kāfēi : O => Saya : S / minum : P / kopi : O / setiap hari : K`,
    },
    "Pertanyaan ya/tidak dengan 吗": {
      analogy:
        "Bayangkan kamu mengubah pesan jadi pertanyaan cukup dengan menambah tanda tanya di akhir. 吗 bekerja persis seperti itu, urutan katanya tidak disentuh sama sekali.",
      formula: "kalimat + 吗",
      steps: [
        "Tulis pernyataannya: 你是学生.",
        "Tempel 吗 di akhir, bukan di depan seperti 'apakah'.",
        "Jawab dengan mengulang kata kerjanya: 是 atau 不是.",
        "Sudah ada 什么 atau 几? Jangan tambah 吗.",
      ],
      parse: `你 ~ nǐ : S / 是 ~ shì : P / 学生吗 ~ xuésheng ma : Pel : 吗 di akhir => Apakah kamu : S / (adalah) : P / pelajar? : Pel
你 ~ nǐ : S / 有 ~ yǒu : P / 手机吗 ~ shǒujī ma : O => Apakah kamu : S / punya : P / ponsel? : O`,
    },
    "Kata penggolong": {
      analogy:
        "Mirip 'seorang' atau 'segelas', penggolong Mandarin adalah wadah kecil untuk benda. Bedanya, di Mandarin wadah ini wajib. Tanpa wadah, bendanya seperti tumpah.",
      formula: "angka + penggolong + benda",
      steps: [
        "Sebut angkanya: 一.",
        "Pilih penggolongnya: 个 umum, 本 buku, 杯 minuman, 张 benda tipis.",
        "Taruh bendanya di belakang: 一本书.",
      ],
      parse: `我 ~ wǒ : S / 有 ~ yǒu : P / 一个哥哥 ~ yí ge gēge : O : 个 penggolong umum => Saya : S / punya : P / seorang kakak laki-laki : O
我 ~ wǒ : S / 要 ~ yào : P / 一杯水 ~ yì bēi shuǐ : O : 杯 untuk minuman => Saya : S / mau : P / segelas air : O`,
    },
    "Dua: 二 atau 两, dan bertanya dengan 几": {
      analogy:
        "Anggap 二 itu 'dua' di kalkulator dan kalender, sedangkan 两 itu 'dua' di keranjang belanja, yang muncul tepat sebelum penggolong.",
      formula: "两/几 + penggolong + benda",
      steps: [
        "Berhitung, nomor, atau tanggal? Pakai 二.",
        "Di depan penggolong? Pakai 两: 两个人.",
        "Tanya jumlah kecil? 几 + penggolong. Jumlah besar? 多少.",
      ],
      parse: `我 ~ wǒ : S / 有 ~ yǒu : P / 两个姐姐 ~ liǎng ge jiějie : O : 两 di depan penggolong => Saya : S / punya : P / dua kakak perempuan : O
今天 ~ jīntiān : S / 是 ~ shì : P / 二月二号 ~ èr yuè èr hào : Pel : 二 untuk tanggal => Hari ini : S / (adalah) : P / tanggal dua Februari : Pel`,
    },
    "Kepemilikan dengan 的": {
      analogy:
        "Pikirkan label nama di botol minum anak sekolah: nama pemiliknya ditulis dulu, baru barangnya. 我的书 dibaca 'saya punya buku', maksudnya buku saya.",
      formula: "pemilik + 的 + benda",
      steps: [
        "Balik urutan bahasa Indonesia: 'buku saya' jadi 'saya 的 buku'.",
        "Pemilik di depan, benda di belakang.",
        "Keluarga atau kelompok dekat? 的 boleh dibuang: 我妈妈.",
      ],
      parse: `这 ~ zhè : S / 是 ~ shì : P / 我的手机 ~ wǒ de shǒujī : Pel : 的 = punya => Ini : S / (adalah) : P / ponsel saya : Pel
我妈妈 ~ wǒ māma : S : keluarga dekat, tanpa 的 / 是 ~ shì : P / 医生 ~ yīshēng : Pel => Ibu saya : S / (adalah) : P / dokter : Pel`,
    },
    "Jam dan letak keterangan waktu": {
      analogy:
        "Keterangan waktu Mandarin seperti alamat surat: ditulis dari yang besar ke kecil, hari dulu, lalu pagi atau sore, baru jamnya. Semuanya datang sebelum kata kerja.",
      formula: "S + K + P",
      steps: [
        "Susun waktunya dari besar ke kecil: 明天上午九点.",
        "Taruh di awal kalimat atau tepat setelah subjek.",
        "Jangan taruh di akhir seperti 'saya bangun jam tujuh'.",
      ],
      parse: `我 ~ wǒ : S / 每天早上七点 ~ měitiān zǎoshang qī diǎn : K : dari besar ke kecil / 起床 ~ qǐ chuáng : P => Saya : S / bangun : P / setiap pagi jam tujuh : K`,
    },
    "Letak benda: 在 + tempat + 上, 里, 旁边": {
      analogy:
        "Kata letak Mandarin seperti stiker penunjuk yang ditempel di belakang tempatnya, jadi 'tas-dalam' atau 'meja-atas'. Kebalikan dari kita yang bilang 'dalam tas'.",
      formula: "S + 在 + tempat + 上/里/旁边",
      steps: [
        "Sebut bendanya dulu: 手机.",
        "Tambah 在 dan tempatnya: 在包.",
        "Tutup dengan kata letak: 里 (dalam).",
        "Untuk kegiatan, 在 + tempat ditaruh sebelum kata kerja.",
      ],
      parse: `手机 ~ shǒujī : S / 在 ~ zài : P : 在 = ada di / 包里 ~ bāo li : K : 里 = dalam => Ponselnya : S / ada : P / di dalam tas : K
我 ~ wǒ : S / 在图书馆 ~ zài túshūguǎn : K / 看书 ~ kàn shū : P => Saya : S / membaca buku : P / di perpustakaan : K`,
    },
    "Kata tunjuk 这, 那 dan 多少钱": {
      analogy:
        "Seperti menunjuk barang di pasar: tunjuk dulu dengan 这 atau 那, sebut penggolongnya, baru bendanya. Mau tahu harganya, tinggal tambah 多少钱 di belakang.",
      formula: "这/那 + penggolong + benda",
      steps: [
        "Pilih jaraknya: 这 dekat, 那 jauh.",
        "Tambah penggolong, lalu benda: 这个苹果.",
        "Tanya harga? Tambah 多少钱 di akhir, tanpa 吗.",
      ],
      parse: `这个苹果 ~ zhège píngguǒ : S / 多少钱 ~ duōshao qián : P : tanpa 吗 => Apel ini : S / berapa harganya? : P
那件衣服 ~ nà jiàn yīfu : S : 件 penggolong baju / 很贵 ~ hěn guì : P => Baju itu : S / mahal : P`,
    },
    "Sedang berlangsung: 在 dan 正在": {
      analogy:
        "在 sebelum kata kerja itu seperti lampu 'ON AIR' di studio radio. Selama lampunya menyala, kegiatannya sedang berlangsung.",
      formula: "S + 在/正在 + P",
      steps: [
        "Tulis subjeknya: 妈妈.",
        "Taruh 在 atau 正在 sebelum kata kerja: 在做饭.",
        "Boleh tambah 呢 di akhir, tapi jangan pakai 了.",
      ],
      parse: `妈妈 ~ māma : S / 在做饭 ~ zài zuò fàn : P : 在 = sedang => Ibu : S / sedang memasak : P
他 ~ tā : S / 在看 ~ zài kàn : P : 在 = sedang / 书呢 ~ shū ne : O : 呢 boleh di akhir => Dia : S / sedang membaca : P / buku : O`,
    },
    "Kata sifat dengan 很, tanpa 是": {
      analogy:
        "Anggap 很 sebagai jembatan kecil antara benda dan kata sifat. 是 tidak boleh lewat jembatan ini, jadi 今天很热, bukan 今天是热.",
      formula: "S + 很 + P",
      steps: [
        "Sebut subjeknya: 今天.",
        "Tambah 很, walaupun artinya tidak selalu 'sangat'.",
        "Tutup dengan kata sifat: 冷. Negatif? Ganti 很 dengan 不.",
      ],
      parse: `今天 ~ jīntiān : S / 很冷 ~ hěn lěng : P : tanpa 是 => Hari ini : S / dingin : P
北京的夏天 ~ Běijīng de xiàtiān : S / 很热 ~ hěn rè : P : 很 tidak selalu 'sangat' => Musim panas di Beijing : S / panas : P`,
    },
    "Suka dan ingin: 喜欢 dan 想": {
      analogy:
        "喜欢 dan 想 itu seperti lokomotif yang langsung menggandeng gerbong di belakangnya, entah kata kerja atau benda. Mau bilang 'sangat', 很 naik ke depan lokomotif.",
      formula: "S + 很 + 喜欢/想 + kata kerja + O",
      steps: [
        "Suka? 喜欢 + kata kerja atau benda.",
        "Ingin? 想 + kata kerja.",
        "Sangat suka? 很喜欢, dengan 很 di depan.",
        "Tidak? 不喜欢 atau 不想.",
      ],
      parse: `我 ~ wǒ : S / 喜欢看 ~ xǐhuan kàn : P : 喜欢 = suka / 书 ~ shū : O => Saya : S / suka membaca : P / buku : O
周末 ~ zhōumò : K / 我 ~ wǒ : S / 想去游泳 ~ xiǎng qù yóuyǒng : P : 想 = ingin => Akhir pekan ini : K / saya : S / ingin pergi berenang : P`,
    },
  },
};

export default data;
