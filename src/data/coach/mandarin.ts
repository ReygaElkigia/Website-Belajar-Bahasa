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
    // A2–B1
    "Sudah terjadi: 了, dan pernah: 过": {
      analogy:
        "Anggap 了 seperti centang di daftar belanja: barangnya sudah dibeli. 过 seperti cap di paspor: bukti kamu pernah ke sana. Dua-duanya menempel tepat di belakang kata kerja.",
      formula: "S + P + 了/过 + O",
      steps: [
        "Sudah terjadi? Tempel 了 setelah kata kerja: 看了.",
        "Pengalaman 'pernah'? Tempel 过: 去过.",
        "Belum? 还没 + kata kerja, tanpa 了. Belum pernah? 没 + kata kerja + 过.",
      ],
      parse: `我 ~ wǒ : S / 昨天 ~ zuótiān : K / 看了 ~ kàn le : P : 了 = sudah terjadi / 一部电影 ~ yí bù diànyǐng : O => Kemarin : K / saya : S / menonton : P / sebuah film : O
我 ~ wǒ : S / 吃过 ~ chī guo : P : 过 = pernah / 北京烤鸭 ~ Běijīng kǎoyā : O => Saya : S / pernah makan : P / bebek panggang Beijing : O`,
    },
    "Pelengkap hasil: 完, 到, 懂, 好": {
      analogy:
        "Pelengkap hasil itu seperti status pesanan ojek online: bukan cuma 'diantar', tapi 'sudah sampai'. 看 cuma melihat, 看完 berarti selesai melihat, 找到 berarti berhasil ketemu.",
      formula: "S + P + 完/到/懂/好 + 了 + O",
      steps: [
        "Mau menunjukkan hasilnya? Tempel 完, 到, 懂, atau 好 tepat setelah kata kerja.",
        "了 ditaruh setelah pelengkap: 看完了.",
        "Negatif pakai 没, tanpa 了: 我没听懂.",
      ],
      parse: `我 ~ wǒ : S / 看完了 ~ kànwán le : P : 完 = selesai / 这本书 ~ zhè běn shū : O => Saya : S / sudah selesai membaca : P / buku ini : O
我 ~ wǒ : S / 没听懂 ~ méi tīngdǒng : P : 没 tanpa 了 / 老师的话 ~ lǎoshī de huà : O => Saya : S / tidak paham : P / perkataan guru : O`,
    },
    "Masa depan: 要, 会, dan 打算": {
      analogy:
        "Kata kerja Mandarin tidak berubah, jadi masa depan cukup diberi rambu di depannya: 要 untuk rencana, 会 untuk ramalan seperti prakiraan cuaca, dan 打算 untuk rencana yang sedang disusun.",
      formula: "K + S + 要/会/打算 + P",
      steps: [
        "Tambah keterangan waktu: 明天, 下个月.",
        "Pilih rambunya: 要 rencana, 会 ramalan, 打算 berencana.",
        "Taruh tepat sebelum kata kerja, tanpa 了.",
        "Dugaan negatif pakai 不会, bukan 不要, karena 不要 artinya 'jangan'.",
      ],
      parse: `明天 ~ míngtiān : K / 会下雨 ~ huì xià yǔ : P : 会 = ramalan => Besok : K / akan hujan : P
明天 ~ míngtiān : K / 我 ~ wǒ : S / 要去 ~ yào qù : P : 要 = akan / 上海 ~ Shànghǎi : K : tempat tujuan => Besok : K / saya : S / akan pergi : P / ke Shanghai : K`,
    },
    "Perbandingan: 比 dan 最": {
      analogy:
        "比 itu seperti timbangan di pasar: A di satu sisi, B di sisi lain, lalu kata sifatnya jadi hasil timbangan. Kata 'lebih' tidak perlu, karena 比 sudah membawanya.",
      formula: "S + 比 + B + P",
      steps: [
        "Sebut yang dibicarakan, lalu 比 dan pembandingnya.",
        "Tutup dengan kata sifat polos, tanpa 很 atau 非常.",
        "Selisihnya di belakang: 冷一点儿, 小两岁.",
        "Mau bilang 'paling'? Taruh 最 di depan kata sifat.",
      ],
      parse: `火车 ~ huǒchē : S / 比汽车 ~ bǐ qìchē : K : 比 = daripada / 快 ~ kuài : P : tanpa 很 => Kereta : S / lebih cepat : P / daripada mobil : K
今天 ~ jīntiān : S / 比昨天 ~ bǐ zuótiān : K / 冷一点儿 ~ lěng yìdiǎnr : P : selisih di belakang => Hari ini : S / sedikit lebih dingin : P / daripada kemarin : K`,
    },
    // B2
    "Kalimat 被 (pasif)": {
      analogy:
        "被 itu seperti kata 'kena' waktu main kejar-kejaran. Siapa yang berdiri di depan 被, dialah yang kena. Pelakunya boleh disebut setelah 被, boleh juga dirahasiakan.",
      formula: "S + 被 + Pel + P + 了",
      steps: [
        "Yang kena tindakan jadi subjek di depan.",
        "Taruh 被, lalu pelakunya kalau mau disebut.",
        "Kata kerjanya jangan berdiri sendiri: tambah 了, hasil, atau arah.",
        "Negatif ditaruh sebelum 被: 没被发现.",
      ],
      parse: `我的自行车 ~ wǒ de zìxíngchē : S / 被偷了 ~ bèi tōu le : P : pelaku tidak disebut => Sepeda saya : S / dicuri : P
他 ~ tā : S / 被公司 ~ bèi gōngsī : Pel : pelaku / 派 ~ pài : P / 到上海 ~ dào Shànghǎi : K => Dia : S / ditugaskan : P / (oleh) perusahaan : Pel / ke Shanghai : K`,
    },
    "Penghubung berpasangan: 不但……而且, 既……又, 即使……也": {
      analogy:
        "Penghubung berpasangan itu seperti sepasang sandal: 不但 jalan bersama 而且, 既 bersama 又, dan 即使 bersama 也. Kalau cuma satu yang dipakai, kalimatnya terasa pincang.",
      formula: "S + 不但 + P + 而且 + P",
      steps: [
        "Tidak hanya … tapi juga? 不但……而且. Subjeknya sama? 不但 setelah subjek.",
        "Dua sifat atau tindakan sejajar? 既……又: 既省钱又省时间.",
        "Sekalipun? 即使……也, dan 也 harus setelah subjek bagian kedua.",
      ],
      parse: `他 ~ tā : S / 不但会说汉语 ~ búdàn huì shuō Hànyǔ : P : 不但 = tidak hanya / 而且会写汉字 ~ érqiě huì xiě Hànzì : P : 而且 = tetapi juga => Dia : S / tidak hanya bisa berbahasa Mandarin : P / tetapi juga bisa menulis hanzi : P
即使下雨 ~ jíshǐ xià yǔ : K : anak kalimat pengandaian / 比赛 ~ bǐsài : S / 也照常进行 ~ yě zhàocháng jìnxíng : P : 也 setelah subjek => Sekalipun hujan : K / pertandingan : S / tetap berlangsung : P`,
    },
    "Kalimat 把 dengan hasil dan arah": {
      analogy:
        "Bayangkan 把 sebagai tangan yang mengangkat barang lebih dulu: 'dokumennya, taruh di meja'. Objeknya dipegang dulu, baru diceritakan nasibnya: dipindah, diselesaikan, atau dibawa pulang.",
      formula: "S + 把 + O + P + hasil/arah",
      steps: [
        "Mau menekankan apa yang terjadi pada benda tertentu? Pakai 把.",
        "Taruh 把 + objek sebelum kata kerja.",
        "Tambah hasil, arah, atau tempat: 写完, 带回家, 放在桌子上.",
        "Negatif sebelum 把: 我没把书带来. Jangan pakai 把 dengan 喜欢 atau 知道.",
      ],
      parse: `我 ~ wǒ : S / 把报告 ~ bǎ bàogào : O : 把 + objek / 写完了 ~ xiěwán le : P : 完 = hasil => Saya : S / sudah menyelesaikan : P / laporannya : O
他 ~ tā : S / 把书 ~ bǎ shū : O / 带回家了 ~ dài huí jiā le : P : 回家 = arah => Dia : S / membawa pulang : P / bukunya : O`,
    },
    "Kalimat pengandaian: 如果……就, 要不是……就": {
      analogy:
        "如果……就 itu seperti rumus 'kalau hujan, ya bawa payung'. 如果 membuka syaratnya, 就 menunjuk akibatnya. 就 selalu duduk setelah subjek bagian kedua, seperti penumpang yang tahu nomor kursinya.",
      formula: "如果 + syarat + S + 就 + P",
      steps: [
        "Buka syaratnya dengan 如果 atau 要是.",
        "Bagian kedua: subjek dulu, baru 就, lalu kata kerja.",
        "Kalau bukan karena …? Pakai 要不是……就.",
        "Jangan taruh 就 sebelum subjek: 就我们 itu salah.",
      ],
      parse: `如果明天下雨 ~ rúguǒ míngtiān xià yǔ : K : anak kalimat pengandaian / 我们 ~ wǒmen : S / 就改天去 ~ jiù gǎitiān qù : P : 就 setelah subjek => Kalau besok hujan : K / kita : S / pergi lain hari : P
要不是你帮忙 ~ yàobúshì nǐ bāngmáng : K : 要不是 = kalau bukan karena / 我 ~ wǒ : S / 就完不成了 ~ jiù wán bù chéng le : P => Kalau bukan karena bantuanmu : K / saya : S / tidak akan selesai : P`,
    },
    // C1
    "Bahasa tulis: 之, 其, 于, 以": {
      analogy:
        "Kata fungsi klasik itu seperti singkatan resmi di surat dinas, misalnya 'tsb' atau 'ybs': pendek, padat, dan terasa resmi. 之 menggantikan 的, 其 berarti '-nya', dan 于 menggantikan 在.",
      formula: "S + P + 于 + K",
      steps: [
        "Tulisan resmi? Ganti 在 dengan 于 setelah kata kerja: 成立于1998年.",
        "Pakai 之 dalam ungkapan baku: 之一 (salah satu).",
        "以 menghubungkan tindakan dengan tujuannya: 采取措施以减少污染.",
        "Dalam percakapan, tetap pakai 的, 他的, dan 在.",
      ],
      parse: `该公司 ~ gāi gōngsī : S : 该 = tersebut / 成立 ~ chénglì : P / 于1998年 ~ yú yī jiǔ jiǔ bā nián : K : 于 = pada => Perusahaan itu : S / didirikan : P / pada tahun 1998 : K
政府 ~ zhèngfǔ : S / 采取 ~ cǎiqǔ : P / 措施 ~ cuòshī : O / 以减少污染 ~ yǐ jiǎnshǎo wūrǎn : K : 以 = untuk => Pemerintah : S / mengambil : P / langkah : O / untuk mengurangi polusi : K`,
    },
    "Penekanan: 是……的, 连……都/也": {
      analogy:
        "是……的 itu seperti stabilo kuning: kejadiannya sudah diketahui, kamu cuma menyorot kapan, di mana, atau bagaimana. 连……都 seperti bilang 'bahkan anak kecil pun tahu'.",
      formula: "S + 是 + K + P + 的",
      steps: [
        "Kejadiannya sudah terjadi dan kamu mau menyorot detailnya? Pakai 是……的.",
        "Taruh 是 tepat sebelum bagian yang disorot, dan 的 di akhir.",
        "Mau bilang 'bahkan'? 连 + hal ekstrem + 都 atau 也.",
        "Jangan pakai 是……的 untuk rencana.",
      ],
      parse: `我 ~ wǒ : S / 是去年 ~ shì qùnián : K : bagian yang disorot / 来北京的 ~ lái Běijīng de : P : 的 menutup => Saya : S / datang ke Beijing : P / tahun lalu : K
连孩子 ~ lián háizi : S : 连 = bahkan / 都知道 ~ dōu zhīdào : P : 都 pasangan 连 => Bahkan anak kecil : S / pun tahu : P`,
    },
    "Kata kerja formal dalam berita: 进行, 加以, 予以": {
      analogy:
        "Seperti bahasa berita kita yang bilang 'melakukan penyelidikan', bukan 'menyelidiki'. 进行, 加以, dan 予以 adalah kata kerja pembuka yang membuat kalimat terdengar resmi.",
      formula: "S + 对 + O + 进行 + P",
      steps: [
        "Kegiatan yang berlangsung? 进行 + kata kerja dua suku kata: 进行调查.",
        "Sasarannya ditaruh di depan dengan 对: 对此事进行调查.",
        "Menangani hal yang sudah disebut? 加以. Memberikan sesuatu? 予以.",
        "Yang menyusul harus dua suku kata. 进行看 tidak bisa.",
      ],
      parse: `有关部门 ~ yǒuguān bùmén : S / 对此事 ~ duì cǐ shì : O : 对 = terhadap / 进行调查 ~ jìnxíng diàochá : P : 进行 + kata kerja => Instansi terkait : S / melakukan penyelidikan : P / terhadap hal ini : O
政府 ~ zhèngfǔ : S / 对创新企业 ~ duì chuàngxīn qǐyè : O / 予以支持 ~ yǔyǐ zhīchí : P : 予以 = memberikan => Pemerintah : S / memberi dukungan : P / kepada perusahaan inovatif : O`,
    },
    "Konsesi dan kontras: 尽管……但, 与其……不如": {
      analogy:
        "与其……不如 itu seperti memilih di persimpangan: jalan yang ditolak ditaruh setelah 与其, jalan yang dipilih setelah 不如. Persis seperti 'daripada mengeluh, lebih baik cari solusi'.",
      formula: "与其 + pilihan ditolak + 不如 + pilihan dianjurkan",
      steps: [
        "Meskipun … namun? Buka dengan 尽管, sambung dengan 但 atau 但是.",
        "Bagian kedua boleh ditambah 还是, 仍然, atau 却.",
        "Membandingkan dua pilihan? Yang ditolak setelah 与其, yang dianjurkan setelah 不如.",
        "Jangan dibalik mengikuti urutan 'lebih baik … daripada'.",
      ],
      parse: `尽管困难很多 ~ jǐnguǎn kùnnan hěn duō : K : anak kalimat konsesi / 但我们 ~ dàn wǒmen : S / 还是完成了 ~ háishi wánchéng le : P / 任务 ~ rènwu : O => Meskipun banyak kesulitan : K / namun kami : S / tetap menyelesaikan : P / tugas : O
与其抱怨 ~ yǔqí bàoyuàn : K : pilihan yang ditolak / 不如想办法解决 ~ bùrú xiǎng bànfǎ jiějué : P : pilihan yang dianjurkan => Daripada mengeluh : K / lebih baik mencari solusi : P`,
    },
    // C2
    "Chengyu (成语) dalam tulisan dan pidato": {
      analogy:
        "Chengyu itu seperti peribahasa 'sekali mendayung, dua tiga pulau terlampaui': empat aksara yang menyimpan satu cerita. Pakai satu di tempat yang pas, tulisanmu langsung terdengar matang.",
      formula: "S + 是 + chengyu",
      steps: [
        "Hafalkan maknanya, karena tidak selalu bisa ditebak dari aksaranya.",
        "Chengyu bisa jadi predikat, objek, atau keterangan.",
        "Cukup satu atau dua dalam satu paragraf. Terlalu banyak malah terdengar dibuat-buat.",
      ],
      parse: `骑车上班 ~ qí chē shàngbān : S / 真是 ~ zhēn shì : P / 一举两得 ~ yì jǔ liǎng dé : Pel : harfiah 'sekali gerak dua hasil' => Bersepeda ke kantor : S / benar-benar : P / sekali mendayung, dua tiga pulau terlampaui : Pel
学习 ~ xuéxí : S / 不能半途而废 ~ bù néng bàntú ér fèi : P : chengyu jadi predikat => Belajar : S / tidak boleh berhenti di tengah jalan : P`,
    },
    "Gaya surat dan dokumen resmi": {
      analogy:
        "Surat resmi Tiongkok seperti formulir yang kolomnya sudah tetap: pembuka 尊敬的, isi 现将……如下, penutup 此致 dan 敬礼. Kamu tinggal mengisi bagian tengahnya.",
      formula: "尊敬的 + nama + isi + 此致 + 敬礼",
      steps: [
        "Buka dengan 尊敬的 + nama atau jabatan.",
        "Sebut penerima dengan 贵: 贵公司. Pihakmu sendiri 我方 atau 本公司.",
        "Tutup dengan 此致 di satu baris dan 敬礼 di baris berikutnya.",
        "Jangan pakai 贵 untuk pihakmu sendiri.",
      ],
      parse: `现 ~ xiàn : K / 将会议安排 ~ jiāng huìyì ānpái : O : 将 = 把 versi resmi / 通知如下 ~ tōngzhī rúxià : P => Berikut : K / (kami) : S : tidak diucapkan / sampaikan : P / susunan rapat : O
感谢 ~ gǎnxiè : P / 贵公司的支持 ~ guì gōngsī de zhīchí : O : 贵 untuk pihak penerima => (Kami) : S : tidak diucapkan / berterima kasih atas : P / dukungan perusahaan Bapak/Ibu : O`,
    },
    "Ungkapan halus dan menahan klaim": {
      analogy:
        "Seperti dokter yang bilang 'kemungkinan besar cuma flu', bukan 'pasti flu'. 未必, 或许, dan 在一定程度上 menahan klaimmu supaya sesuai bukti dan sulit dibantah.",
      formula: "S + 在一定程度上 + P",
      steps: [
        "Buktinya belum kuat? Ganti 'pasti' dengan 或许 atau 未必.",
        "Cuma benar sebagian? Tambah 在一定程度上.",
        "Mengakui pendapat orang lain ada benarnya? Pakai 不无道理.",
        "Ingat, 不无道理 artinya 'ada benarnya', bukan 'tidak beralasan'.",
      ],
      parse: `贵的东西 ~ guì de dōngxi : S / 未必就好 ~ wèibì jiù hǎo : P : 未必 = belum tentu => Barang mahal : S / belum tentu bagus : P
他的批评 ~ tā de pīpíng : S / 不无道理 ~ bù wú dàolǐ : P : dua negatif = ada benarnya => Kritiknya : S / bukan tanpa alasan : P`,
    },
    "Xiehouyu (歇后语): teka-teki berpasangan": {
      analogy:
        "Xiehouyu itu seperti pantun kilat: bagian pertama sampiran yang bikin penasaran, bagian kedua isinya. Sering cuma sampirannya yang diucapkan, dan pendengar melengkapi sendiri.",
      formula: "S + 是 + gambaran + makna",
      steps: [
        "Hafalkan pasangannya: 竹篮打水 selalu diikuti 一场空.",
        "Kalau lawan bicara sudah paham, cukup ucapkan bagian pertama.",
        "Simpan untuk obrolan, bukan tulisan resmi.",
      ],
      parse: `他的计划 ~ tā de jìhuà : S / 是 ~ shì : P / 竹篮打水，一场空 ~ zhúlán dǎ shuǐ, yì chǎng kōng : Pel : gambaran, lalu makna => Rencananya : S / (adalah) : P / menimba air dengan keranjang, sia-sia : Pel`,
    },
  },
};

export default data;
