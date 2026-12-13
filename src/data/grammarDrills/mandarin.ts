import type { DrillFile } from "./parse";

/** Topik tambahan A1–A2 dan latihan tata bahasa bahasa Mandarin. */
const data: DrillFile = {
  topics: [
    {
      unit: "angka",
      title: "Dua: 二 atau 两, dan bertanya dengan 几",
      body: "Saat berhitung, menyebut nomor, atau tanggal, dua adalah 二 (èr). Di depan kata penggolong, dua berubah menjadi 两 (liǎng): 两个人, bukan 二个人, tetapi dua belas tetap 十二个. Untuk menanyakan jumlah kecil, pakai 几 + penggolong; untuk jumlah besar, pakai 多少. Jebakan umum: 几 tetap butuh penggolong (几个), kecuali untuk umur dan satuan seperti 几岁, 几年.",
      examples: `
我有两个姐姐。 | wǒ yǒu liǎng ge jiějie. | Saya punya dua kakak perempuan.
你家有几口人？ | nǐ jiā yǒu jǐ kǒu rén? | Ada berapa orang di keluargamu?
今天是二月二号。 | jīntiān shì èr yuè èr hào. | Hari ini tanggal dua Februari.`,
    },
    {
      unit: "keluarga",
      title: "Kepemilikan dengan 的",
      body: "Urutan kepemilikan terbalik dari bahasa Indonesia: pemilik di depan, benda di belakang, dihubungkan 的 (de). 'Buku saya' menjadi 我的书. Untuk keluarga dan kelompok yang dekat, 的 boleh dihilangkan: 我妈妈, 我们学校. Jebakan umum: menaruh pemilik di belakang seperti bahasa Indonesia (书我).",
      examples: `
这是我的手机。 | zhè shì wǒ de shǒujī. | Ini ponsel saya.
我妈妈是医生。 | wǒ māma shì yīshēng. | Ibu saya dokter.
哥哥的房间很大。 | gēge de fángjiān hěn dà. | Kamar kakak laki-laki besar.`,
    },
    {
      unit: "waktu",
      title: "Jam dan letak keterangan waktu",
      body: "Jam disebut dengan 点 (diǎn), menit dengan 分 (fēn), dan setengah dengan 半: 三点半 adalah pukul 3.30, bukan 'setengah tiga'. Keterangan waktu diletakkan sebelum kata kerja, di awal kalimat atau setelah subjek, tidak di akhir seperti 'saya makan jam tujuh'. Urutannya dari besar ke kecil: 明天上午九点.",
      examples: `
现在几点？ | xiànzài jǐ diǎn? | Sekarang jam berapa?
我每天早上七点起床。 | wǒ měitiān zǎoshang qī diǎn qǐ chuáng. | Setiap pagi saya bangun jam tujuh.
星期六下午我们去看电影。 | xīngqīliù xiàwǔ wǒmen qù kàn diànyǐng. | Sabtu sore kami pergi menonton film.`,
    },
    {
      unit: "arah",
      title: "Letak benda: 在 + tempat + 上, 里, 旁边",
      body: "Untuk menyatakan letak, pakai benda + 在 + tempat + kata letak: 书在桌子上 (buku di atas meja). Kata letak diletakkan setelah tempatnya, kebalikan dari bahasa Indonesia yang menaruh 'atas' atau 'dalam' di depan. Bila 在 + tempat menerangkan kegiatan, ia diletakkan sebelum kata kerja: 我在家吃饭, bukan 我吃饭在家. Untuk 'di … ada …', pakai tempat + 有: 桌子上有一本书.",
      examples: `
手机在包里。 | shǒujī zài bāo li. | Ponselnya ada di dalam tas.
银行在超市旁边。 | yínháng zài chāoshì pángbiān. | Bank ada di sebelah supermarket.
我在图书馆看书。 | wǒ zài túshūguǎn kàn shū. | Saya membaca buku di perpustakaan.`,
    },
    {
      unit: "belanja",
      title: "Kata tunjuk 这, 那 dan 多少钱",
      body: "这 (ini), 那 (itu), dan 哪 (mana) diletakkan di depan benda dan biasanya diikuti penggolong: 这个苹果, 那件衣服. Untuk menanyakan harga, cukup tambahkan 多少钱 di akhir kalimat, tanpa 吗. Jebakan umum: menaruh 这 setelah benda seperti 'apel ini' (苹果这), padahal kata tunjuk selalu di depan.",
      examples: `
这个苹果多少钱？ | zhège píngguǒ duōshao qián? | Apel ini berapa harganya?
那件衣服很贵。 | nà jiàn yīfu hěn guì. | Baju itu mahal.
我要这两个。 | wǒ yào zhè liǎng ge. | Saya mau dua yang ini.`,
    },
    {
      unit: "kegiatan",
      title: "Sedang berlangsung: 在 dan 正在",
      body: "Untuk kegiatan yang sedang berlangsung, letakkan 在 atau 正在 (sedang) sebelum kata kerja, dan boleh tambahkan 呢 di akhir: 他在看书呢. Kata kerjanya tetap tidak berubah. Bentuk negatifnya 没在 + kata kerja. Jebakan umum: menambahkan 了, padahal 了 menandai tindakan yang sudah selesai.",
      examples: `
妈妈在做饭。 | māma zài zuò fàn. | Ibu sedang memasak.
你在做什么呢？ | nǐ zài zuò shénme ne? | Kamu sedang apa?
他们正在开会。 | tāmen zhèngzài kāi huì. | Mereka sedang rapat.`,
    },
    {
      unit: "cuaca",
      title: "Kata sifat dengan 很, tanpa 是",
      body: "Kata sifat langsung menjadi predikat tanpa 是: 今天很热 (hari ini panas), bukan 今天是热. Dalam pernyataan sederhana, kata sifat biasanya diberi 很 walaupun artinya tidak selalu 'sangat'; tanpa 很 kalimatnya terdengar seperti perbandingan. Negasinya cukup 不 (不冷), bukan 没 atau 不是.",
      examples: `
今天很冷。 | jīntiān hěn lěng. | Hari ini dingin.
北京的夏天很热。 | Běijīng de xiàtiān hěn rè. | Musim panas di Beijing panas.
外面不太冷。 | wàimian bú tài lěng. | Di luar tidak terlalu dingin.`,
    },
    {
      unit: "hobi",
      title: "Suka dan ingin: 喜欢 dan 想",
      body: "喜欢 (xǐhuan, suka) dan 想 (xiǎng, ingin) langsung diikuti kata kerja atau benda: 我喜欢游泳, 我想喝水. Untuk 'sangat suka' atau 'sangat ingin', 很 diletakkan di depannya (很喜欢), bukan di belakang seperti 'suka sekali'. Bentuk negatifnya 不喜欢 dan 不想; jangan pakai 没 untuk perasaan atau keinginan saat ini.",
      examples: `
我喜欢看书。 | wǒ xǐhuan kàn shū. | Saya suka membaca buku.
周末我想去游泳。 | zhōumò wǒ xiǎng qù yóuyǒng. | Akhir pekan ini saya ingin pergi berenang.
她很喜欢唱歌。 | tā hěn xǐhuan chàng gē. | Dia sangat suka menyanyi.`,
    },
  ],
  drills: {
    // ── A1 ─────────────────────────────────────────────
    "Urutan kata seperti bahasa Indonesia": `
我爸爸___。 | 开车 {kāi chē} | 车开 {chē kāi} / 开的车 {kāi de chē} | Ayah saya menyetir mobil. | Urutannya subjek, kata kerja, lalu objek; 开的车 berarti 'mobil yang dikendarai', bukan kalimat. | wǒ bàba kāi chē.
她___。 | 买水果 {mǎi shuǐguǒ} | 水果买 {shuǐguǒ mǎi} / 买的水果 {mǎi de shuǐguǒ} | Dia membeli buah. | Objek diletakkan setelah kata kerja, sama seperti bahasa Indonesia. | tā mǎi shuǐguǒ.
我们每天___。 | 去学校 {qù xuéxiào} | 学校去 {xuéxiào qù} / 去的学校 {qù de xuéxiào} | Kami pergi ke sekolah setiap hari. | Tempat tujuan langsung mengikuti 去, tanpa kata 'ke'. | wǒmen měitiān qù xuéxiào.
? | 我吃面条。 {wǒ chī miàntiáo.} | 面条吃我。 {miàntiáo chī wǒ.} / 我面条吃。 {wǒ miàntiáo chī.} | Saya makan mi. | Pelaku di depan, kata kerja di tengah, objek di belakang; urutan lain merusak arti. | wǒ chī miàntiáo.
? | 他喝牛奶。 {tā hē niúnǎi.} | 他牛奶喝。 {tā niúnǎi hē.} / 牛奶喝他。 {niúnǎi hē tā.} | Dia minum susu. | Objek tidak boleh mendahului kata kerja seperti dalam bahasa Jepang atau Korea. | tā hē niúnǎi.
? | 老师教我们中文。 {lǎoshī jiāo wǒmen Zhōngwén.} | 老师教中文我们。 {lǎoshī jiāo Zhōngwén wǒmen.} / 老师我们教中文。 {lǎoshī wǒmen jiāo Zhōngwén.} | Guru mengajari kami bahasa Mandarin. | Dengan 教, orangnya disebut dulu, lalu pelajarannya, seperti 'mengajari kami bahasa Mandarin'. | lǎoshī jiāo wǒmen Zhōngwén.`,

    "Kata kerja tidak berubah": `
他们每天都___咖啡。 | 喝 {hē} | 喝了 {hē le} / 喝过 {hē guo} | Mereka minum kopi setiap hari. | Untuk kebiasaan, kata kerja dipakai dalam bentuk dasar tanpa 了 atau 过. | tāmen měitiān dōu hē kāfēi.
我___去了超市。 | 昨天 {zuótiān} | 明天 {míngtiān} / 每天 {měitiān} | Kemarin saya pergi ke supermarket. | Waktu ditunjukkan keterangan seperti 昨天; 了 hanya cocok dengan kejadian yang sudah terjadi. | wǒ zuótiān qù le chāoshì.
下个星期她___北京。 | 去 {qù} | 去了 {qù le} / 去过 {qù guo} | Minggu depan dia pergi ke Beijing. | 下个星期 sudah menunjukkan masa depan; kata kerjanya tetap bentuk dasar. | xià ge xīngqī tā qù Běijīng.
我们___去看电影吧。 | 今天晚上 {jīntiān wǎnshang} | 昨天晚上 {zuótiān wǎnshang} / 上个星期 {shàng ge xīngqī} | Ayo kita menonton film malam ini. | Ajakan dengan 吧 merujuk ke waktu mendatang, jadi keterangan waktunya tidak boleh lampau. | wǒmen jīntiān wǎnshang qù kàn diànyǐng ba.
? | 她每个周末都去游泳。 {tā měi ge zhōumò dōu qù yóuyǒng.} | 她每个周末都去了游泳。 {tā měi ge zhōumò dōu qù le yóuyǒng.} / 她每个周末都去过游泳。 {tā měi ge zhōumò dōu qù guo yóuyǒng.} | Dia pergi berenang setiap akhir pekan. | 每个周末 menandai kebiasaan, jadi kata kerja tidak diberi 了 atau 过. | tā měi ge zhōumò dōu qù yóuyǒng.
? | 我昨天买了一件衣服。 {wǒ zuótiān mǎi le yí jiàn yīfu.} | 我明天买了一件衣服。 {wǒ míngtiān mǎi le yí jiàn yīfu.} / 我每天买了一件衣服。 {wǒ měitiān mǎi le yí jiàn yīfu.} | Kemarin saya membeli sebuah baju. | 了 menandai tindakan yang sudah terjadi, jadi keterangan waktunya harus lampau. | wǒ zuótiān mǎi le yí jiàn yīfu.`,

    "Pertanyaan ya/tidak dengan 吗": `
你是老师___？ | 吗 {ma} | 呢 {ne} / 什么 {shénme} | Apakah kamu guru? | Pertanyaan ya/tidak dibuat dengan menambah 吗 di akhir kalimat pernyataan. | nǐ shì lǎoshī ma?
明天你有时间___？ | 吗 {ma} | 呢 {ne} / 哪 {nǎ} | Besok kamu ada waktu? | Kalimat pernyataan menjadi pertanyaan ya/tidak cukup dengan 吗 di akhir; urutan kata tetap. | míngtiān nǐ yǒu shíjiān ma?
你是中国人吗？——___，我是印尼人。 | 不是 {bú shì} | 没是 {méi shì} / 不是吗 {bú shì ma} | Apakah kamu orang Tiongkok? Bukan, saya orang Indonesia. | Jawaban mengulang kata kerja pertanyaan; negasi 是 adalah 不是. | nǐ shì Zhōngguórén ma? bú shì, wǒ shì Yìnnírén.
你有姐姐吗？——___，我没有姐姐。 | 没有 {méiyǒu} | 不有 {bù yǒu} / 吗 {ma} | Apakah kamu punya kakak perempuan? Tidak, saya tidak punya kakak perempuan. | Jawaban mengulang kata kerja; negasi 有 selalu 没有, tidak pernah 不有. | nǐ yǒu jiějie ma? méiyǒu, wǒ méiyǒu jiějie.
? | 你会说中文吗？ {nǐ huì shuō Zhōngwén ma?} | 你会不会说中文吗？ {nǐ huì bu huì shuō Zhōngwén ma?} / 你吗会说中文？ {nǐ ma huì shuō Zhōngwén?} | Apakah kamu bisa berbahasa Mandarin? | 吗 hanya di akhir kalimat dan tidak dipakai bersama bentuk 会不会. | nǐ huì shuō Zhōngwén ma?
? | 他们是日本人吗？ {tāmen shì Rìběnrén ma?} | 吗他们是日本人？ {ma tāmen shì Rìběnrén?} / 他们吗是日本人？ {tāmen ma shì Rìběnrén?} | Apakah mereka orang Jepang? | 'Apakah' tidak diterjemahkan ke depan; 吗 cukup diletakkan di akhir kalimat. | tāmen shì Rìběnrén ma?`,

    "Kata penggolong": `
我有两___猫。 | 只 {zhī} | 本 {běn} / 张 {zhāng} | Saya punya dua ekor kucing. | Hewan kecil seperti kucing dan anjing memakai penggolong 只. | wǒ yǒu liǎng zhī māo.
桌子上有三___书。 | 本 {běn} | 张 {zhāng} / 杯 {bēi} | Di atas meja ada tiga buku. | Buku, majalah, dan kamus memakai penggolong 本. | zhuōzi shang yǒu sān běn shū.
请给我一___咖啡。 | 杯 {bēi} | 张 {zhāng} / 本 {běn} | Tolong beri saya secangkir kopi. | Minuman dalam gelas atau cangkir dihitung dengan 杯, seperti 'secangkir'. | qǐng gěi wǒ yì bēi kāfēi.
他们家有五___人。 | 口 {kǒu} | 本 {běn} / 只 {zhī} | Keluarga mereka ada lima orang. | Anggota keluarga dihitung dengan 口; 只 untuk hewan dan 本 untuk buku. | tāmen jiā yǒu wǔ kǒu rén.
? | 我有一个哥哥。 {wǒ yǒu yí ge gēge.} | 我有一哥哥。 {wǒ yǒu yì gēge.} / 我有哥哥一个。 {wǒ yǒu gēge yí ge.} | Saya punya seorang kakak laki-laki. | Angka tidak bisa langsung menempel pada benda; penggolong wajib ada, dan keduanya di depan benda. | wǒ yǒu yí ge gēge.
? | 我想买两张票。 {wǒ xiǎng mǎi liǎng zhāng piào.} | 我想买两票。 {wǒ xiǎng mǎi liǎng piào.} / 我想买票两张。 {wǒ xiǎng mǎi piào liǎng zhāng.} | Saya ingin membeli dua lembar tiket. | Benda tipis seperti tiket memakai 张, dan angka + penggolong diletakkan di depan benda. | wǒ xiǎng mǎi liǎng zhāng piào.`,

    // ── Topik baru A1–A2 ───────────────────────────────
    "Dua: 二 atau 两, dan bertanya dengan 几": `
我有___个弟弟。 | 两 {liǎng} | 二 {èr} / 双 {shuāng} | Saya punya dua adik laki-laki. | Di depan penggolong, dua memakai 两, bukan 二. | wǒ yǒu liǎng ge dìdi.
你有___个孩子？ | 几 {jǐ} | 什么 {shénme} / 哪 {nǎ} | Kamu punya berapa anak? | Jumlah kecil ditanyakan dengan 几 + penggolong; 几 sudah membuat kalimat menjadi pertanyaan. | nǐ yǒu jǐ ge háizi?
我们班有十___个学生。 | 二 {èr} | 两 {liǎng} / 俩 {liǎ} | Kelas kami punya dua belas murid. | Dua di dalam bilangan seperti 十二 tetap 二; 两 hanya untuk 'dua' tunggal di depan penggolong. | wǒmen bān yǒu shí'èr ge xuéshēng.
你们学校有___学生？ | 多少 {duōshao} | 几 {jǐ} / 两 {liǎng} | Sekolah kalian punya berapa murid? | Untuk jumlah besar dipakai 多少, yang boleh langsung diikuti benda tanpa penggolong. | nǐmen xuéxiào yǒu duōshao xuéshēng?
? | 我在北京住了两年。 {wǒ zài Běijīng zhù le liǎng nián.} | 我在北京住了二年。 {wǒ zài Běijīng zhù le èr nián.} / 我在北京住了两个年。 {wǒ zài Běijīng zhù le liǎng ge nián.} | Saya tinggal di Beijing selama dua tahun. | 年 adalah satuan sehingga tidak butuh penggolong, tetapi dua tetap 两. | wǒ zài Běijīng zhù le liǎng nián.
? | 你女儿几岁了？ {nǐ nǚ'ér jǐ suì le?} | 你女儿几个岁了？ {nǐ nǚ'ér jǐ ge suì le?} / 你女儿几岁了吗？ {nǐ nǚ'ér jǐ suì le ma?} | Putrimu umur berapa? | 岁 adalah satuan, jadi tanpa 个; kalimat dengan 几 sudah pertanyaan sehingga tidak perlu 吗. | nǐ nǚ'ér jǐ suì le?`,

    "Kepemilikan dengan 的": `
这是___书。 | 我的 {wǒ de} | 我 {wǒ} / 的我 {de wǒ} | Ini buku saya. | Pemilik diletakkan di depan benda dan dihubungkan dengan 的. | zhè shì wǒ de shū.
___很漂亮。 | 她的衣服 {tā de yīfu} | 衣服她的 {yīfu tā de} / 衣服的她 {yīfu de tā} | Baju dia cantik. | Urutannya pemilik + 的 + benda, kebalikan dari 'baju dia'. | tā de yīfu hěn piàoliang.
这是我朋友___车。 | 的 {de} | 是 {shì} / 了 {le} | Ini mobil teman saya. | Pemilik dan benda dihubungkan dengan 的, bukan 是. | zhè shì wǒ péngyou de chē.
这不是我的包，是___。 | 他的 {tā de} | 他 {tā} / 的他 {de tā} | Ini bukan tas saya, ini tas dia. | Pemilik + 的 bisa berdiri sendiri untuk menggantikan benda yang sudah disebut: 他的 berarti 'miliknya'. | zhè bú shì wǒ de bāo, shì tā de.
? | 我朋友的妈妈是老师。 {wǒ péngyou de māma shì lǎoshī.} | 妈妈的我朋友是老师。 {māma de wǒ péngyou shì lǎoshī.} / 我朋友妈妈的是老师。 {wǒ péngyou māma de shì lǎoshī.} | Ibu teman saya seorang guru. | Pemilik selalu di depan 的 dan benda yang dimiliki di belakangnya. | wǒ péngyou de māma shì lǎoshī.
? | 你的名字很好听。 {nǐ de míngzi hěn hǎotīng.} | 名字你的很好听。 {míngzi nǐ de hěn hǎotīng.} / 你名字的很好听。 {nǐ míngzi de hěn hǎotīng.} | Namamu enak didengar. | 'Namamu' menjadi 你的名字: pemilik dulu, lalu 的, lalu benda. | nǐ de míngzi hěn hǎotīng.`,

    "Jam dan letak keterangan waktu": `
现在是下午三___半。 | 点 {diǎn} | 个 {ge} / 小时 {xiǎoshí} | Sekarang pukul setengah empat sore. | Pukul memakai 点; 三点半 adalah 3.30, sedangkan 小时 berarti lamanya jam. | xiànzài shì xiàwǔ sān diǎn bàn.
我___。 | 八点上课 {bā diǎn shàng kè} | 上课八点 {shàng kè bā diǎn} / 上课在八点 {shàng kè zài bā diǎn} | Saya masuk kelas jam delapan. | Keterangan waktu diletakkan sebelum kata kerja, tidak di akhir kalimat. | wǒ bā diǎn shàng kè.
我们___见面吧。 | 明天下午 {míngtiān xiàwǔ} | 下午明天 {xiàwǔ míngtiān} / 下午的明天 {xiàwǔ de míngtiān} | Mari kita bertemu besok sore. | Keterangan waktu disusun dari satuan besar ke kecil: hari dulu, lalu bagian hari. | wǒmen míngtiān xiàwǔ jiàn miàn ba.
电影七点十___开始。 | 分 {fēn} | 分钟 {fēnzhōng} / 个 {ge} | Filmnya mulai pukul 7.10. | Menit pada jam memakai 分; 分钟 berarti lamanya menit. | diànyǐng qī diǎn shí fēn kāishǐ.
? | 我晚上十一点睡觉。 {wǒ wǎnshang shíyī diǎn shuì jiào.} | 我睡觉晚上十一点。 {wǒ shuì jiào wǎnshang shíyī diǎn.} / 我晚上睡觉十一点。 {wǒ wǎnshang shuì jiào shíyī diǎn.} | Saya tidur jam sebelas malam. | Semua keterangan waktu diletakkan sebelum kata kerja, bukan sesudahnya. | wǒ wǎnshang shíyī diǎn shuì jiào.
? | 他从星期一到星期五工作。 {tā cóng xīngqīyī dào xīngqīwǔ gōngzuò.} | 他工作从星期一到星期五。 {tā gōngzuò cóng xīngqīyī dào xīngqīwǔ.} / 他星期一工作到从星期五。 {tā xīngqīyī gōngzuò dào cóng xīngqīwǔ.} | Dia bekerja dari Senin sampai Jumat. | Rentang waktu 从……到…… juga diletakkan sebelum kata kerja. | tā cóng xīngqīyī dào xīngqīwǔ gōngzuò.`,

    "Letak benda: 在 + tempat + 上, 里, 旁边": `
猫在___。 | 椅子下面 {yǐzi xiàmiàn} | 下面椅子 {xiàmiàn yǐzi} / 下椅子 {xià yǐzi} | Kucingnya ada di bawah kursi. | Kata letak diletakkan setelah bendanya: 椅子下面, kebalikan dari 'bawah kursi'. | māo zài yǐzi xiàmiàn.
你的钥匙___桌子上。 | 在 {zài} | 是 {shì} / 有 {yǒu} | Kuncimu ada di atas meja. | Untuk 'ada di' suatu tempat dipakai 在, bukan 是 atau 有. | nǐ de yàoshi zài zhuōzi shang.
我们在公园___跑步。 | 里 {li} | 上 {shang} / 下 {xià} | Kami berlari di (dalam) taman. | Untuk ruang atau area seperti taman, kata letaknya 里 (dalam). | wǒmen zài gōngyuán li pǎo bù.
桌子上___一杯咖啡。 | 有 {yǒu} | 在 {zài} / 着 {zhe} | Di atas meja ada secangkir kopi. | Kalau tempat disebut di depan, 'ada' memakai 有: tempat + 有 + benda. | zhuōzi shang yǒu yì bēi kāfēi.
? | 我在学校吃午饭。 {wǒ zài xuéxiào chī wǔfàn.} | 我吃午饭在学校。 {wǒ chī wǔfàn zài xuéxiào.} / 我在吃午饭学校。 {wǒ zài chī wǔfàn xuéxiào.} | Saya makan siang di sekolah. | 在 + tempat untuk kegiatan diletakkan sebelum kata kerja, tidak di akhir kalimat. | wǒ zài xuéxiào chī wǔfàn.
? | 医院在银行对面。 {yīyuàn zài yínháng duìmiàn.} | 医院在对面银行。 {yīyuàn zài duìmiàn yínháng.} / 医院对面在银行。 {yīyuàn duìmiàn zài yínháng.} | Rumah sakit ada di seberang bank. | Patokan disebut dulu, lalu kata letaknya: 银行对面 berarti 'seberang bank'. | yīyuàn zài yínháng duìmiàn.`,

    "Kata tunjuk 这, 那 dan 多少钱": `
___多少钱？ | 这条裤子 {zhè tiáo kùzi} | 裤子这 {kùzi zhè} / 这裤子条 {zhè kùzi tiáo} | Celana ini berapa harganya? | Urutannya kata tunjuk + penggolong + benda; 这 tidak diletakkan setelah benda. | zhè tiáo kùzi duōshao qián?
那___衣服是谁的？ | 件 {jiàn} | 本 {běn} / 张 {zhāng} | Baju itu milik siapa? | Setelah 那 dipakai penggolong yang cocok; baju atasan memakai 件. | nà jiàn yīfu shì shéi de?
这双鞋___？ | 多少钱 {duōshao qián} | 几钱 {jǐ qián} / 钱多少 {qián duōshao} | Sepatu ini berapa harganya? | Harga ditanyakan dengan 多少钱; 几 butuh satuan seperti 块. | zhè shuāng xié duōshao qián?
你要哪___？——我要那个。 | 个 {ge} | 里 {lǐ} / 儿 {r} | Kamu mau yang mana? Saya mau yang itu. | 哪 (mana) juga butuh penggolong; 哪里 dan 哪儿 berarti 'di mana'. | nǐ yào nǎge? wǒ yào nàge.
? | 这杯咖啡多少钱？ {zhè bēi kāfēi duōshao qián?} | 咖啡这杯多少钱？ {kāfēi zhè bēi duōshao qián?} / 这杯咖啡多少钱吗？ {zhè bēi kāfēi duōshao qián ma?} | Kopi ini berapa harganya? | Kata tunjuk di depan benda, dan 多少 sudah kata tanya sehingga tidak perlu 吗. | zhè bēi kāfēi duōshao qián?
? | 我想买那本词典。 {wǒ xiǎng mǎi nà běn cídiǎn.} | 我想买词典那本。 {wǒ xiǎng mǎi cídiǎn nà běn.} / 我想买那词典本。 {wǒ xiǎng mǎi nà cídiǎn běn.} | Saya ingin membeli kamus itu. | 那 + penggolong selalu diletakkan di depan benda, bukan 'kamus itu'. | wǒ xiǎng mǎi nà běn cídiǎn.`,

    "Sedang berlangsung: 在 dan 正在": `
爸爸___看电视。 | 在 {zài} | 是 {shì} / 了 {le} | Ayah sedang menonton TV. | 'Sedang' dinyatakan dengan 在 sebelum kata kerja. | bàba zài kàn diànshì.
你给我打电话的时候，我___洗澡。 | 正在 {zhèngzài} | 了 {le} / 会 {huì} | Waktu kamu menelepon saya, saya sedang mandi. | Kegiatan yang sedang berlangsung pada saat tertentu memakai 正在 sebelum kata kerja. | nǐ gěi wǒ dǎ diànhuà de shíhou, wǒ zhèngzài xǐ zǎo.
孩子们在公园里玩___。 | 呢 {ne} | 吗 {ma} / 过 {guo} | Anak-anak sedang bermain di taman. | 呢 di akhir kalimat menegaskan keadaan yang sedang berlangsung. | háizimen zài gōngyuán li wán ne.
我没___看电视，我在写作业。 | 在 {zài} | 是 {shì} / 了 {le} | Saya tidak sedang menonton TV, saya sedang mengerjakan PR. | Bentuk negatif 'sedang' adalah 没在 + kata kerja. | wǒ méi zài kàn diànshì, wǒ zài xiě zuòyè.
? | 他们正在吃晚饭。 {tāmen zhèngzài chī wǎnfàn.} | 他们正在吃了晚饭。 {tāmen zhèngzài chī le wǎnfàn.} / 他们吃晚饭正在。 {tāmen chī wǎnfàn zhèngzài.} | Mereka sedang makan malam. | 正在 diletakkan sebelum kata kerja dan tidak digabung dengan 了. | tāmen zhèngzài chī wǎnfàn.
? | 你在听音乐吗？ {nǐ zài tīng yīnyuè ma?} | 你在听音乐了吗？ {nǐ zài tīng yīnyuè le ma?} / 你听在音乐吗？ {nǐ tīng zài yīnyuè ma?} | Apakah kamu sedang mendengarkan musik? | 在 berada tepat sebelum kata kerja, dan 了 tidak dipakai untuk kegiatan yang sedang berlangsung. | nǐ zài tīng yīnyuè ma?`,

    "Kata sifat dengan 很, tanpa 是": `
今天天气___好。 | 很 {hěn} | 是 {shì} / 有 {yǒu} | Cuaca hari ini bagus. | Kata sifat langsung menjadi predikat dengan 很, tanpa 是 atau 有. | jīntiān tiānqì hěn hǎo.
这里的冬天___冷，不用穿大衣。 | 不 {bù} | 没 {méi} / 没有 {méiyǒu} | Musim dingin di sini tidak dingin, tidak perlu memakai mantel. | Kata sifat untuk keadaan umum dinegasikan dengan 不, bukan 没. | zhèlǐ de dōngtiān bù lěng, bú yòng chuān dàyī.
外面下雨了，风___。 | 也很大 {yě hěn dà} | 很也大 {hěn yě dà} / 也是大 {yě shì dà} | Di luar hujan, anginnya juga kencang. | 也 diletakkan sebelum 很, dan kata sifat tidak memakai 是. | wàimian xià yǔ le, fēng yě hěn dà.
这个城市的空气___。 | 很好 {hěn hǎo} | 有好 {yǒu hǎo} / 好很 {hǎo hěn} | Udara di kota ini bagus. | 很 diletakkan sebelum kata sifat; 有 tidak dipakai di depan kata sifat. | zhège chéngshì de kōngqì hěn hǎo.
? | 北京的秋天很漂亮。 {Běijīng de qiūtiān hěn piàoliang.} | 北京的秋天有漂亮。 {Běijīng de qiūtiān yǒu piàoliang.} / 北京的秋天漂亮很。 {Běijīng de qiūtiān piàoliang hěn.} | Musim gugur di Beijing indah. | 很 selalu di depan kata sifat, dan kata sifat tidak memerlukan 有. | Běijīng de qiūtiān hěn piàoliang.
? | 昨天很热。 {zuótiān hěn rè.} | 昨天是热了。 {zuótiān shì rè le.} / 昨天热很。 {zuótiān rè hěn.} | Kemarin panas. | Untuk waktu lampau pun kata sifat tetap memakai 很, tanpa 是. | zuótiān hěn rè.`,

    "Suka dan ingin: 喜欢 dan 想": `
我弟弟___踢足球。 | 喜欢 {xǐhuan} | 想 {xiǎng} / 喜欢的 {xǐhuan de} | Adik laki-laki saya suka bermain sepak bola. | 'Suka' adalah 喜欢 dan langsung diikuti kata kerja; 想 berarti 'ingin'. | wǒ dìdi xǐhuan tī zúqiú.
我今天很累，___做饭。 | 不想 {bù xiǎng} | 没想 {méi xiǎng} / 想不 {xiǎng bù} | Hari ini saya capek, tidak ingin memasak. | Keinginan saat ini dinegasikan dengan 不想; 不 diletakkan di depan 想. | wǒ jīntiān hěn lèi, bù xiǎng zuò fàn.
我___吃辣的。 | 很喜欢 {hěn xǐhuan} | 喜欢很 {xǐhuan hěn} / 喜欢很多 {xǐhuan hěn duō} | Saya sangat suka makanan pedas. | 'Suka sekali' menjadi 很喜欢: 很 diletakkan di depan, bukan di belakang. | wǒ hěn xǐhuan chī là de.
你___喝什么？咖啡还是茶？ | 想 {xiǎng} | 喜欢 {xǐhuan} / 想的 {xiǎng de} | Kamu ingin minum apa? Kopi atau teh? | Keinginan saat ini memakai 想 + kata kerja; 喜欢 untuk kesukaan umum. | nǐ xiǎng hē shénme? kāfēi háishi chá?
? | 我不喜欢下雨天。 {wǒ bù xǐhuan xià yǔ tiān.} | 我没喜欢下雨天。 {wǒ méi xǐhuan xià yǔ tiān.} / 我喜欢不下雨天。 {wǒ xǐhuan bú xià yǔ tiān.} | Saya tidak suka hari hujan. | Perasaan dinegasikan dengan 不 yang diletakkan di depan 喜欢. | wǒ bù xǐhuan xià yǔ tiān.
? | 我很想去中国旅行。 {wǒ hěn xiǎng qù Zhōngguó lǚxíng.} | 我想很去中国旅行。 {wǒ xiǎng hěn qù Zhōngguó lǚxíng.} / 我想去中国旅行很。 {wǒ xiǎng qù Zhōngguó lǚxíng hěn.} | Saya sangat ingin berwisata ke Tiongkok. | 很 diletakkan di depan 想, bukan di belakangnya atau di akhir kalimat. | wǒ hěn xiǎng qù Zhōngguó lǚxíng.`,

    // ── A2–B1 ──────────────────────────────────────────
    "Sudah terjadi: 了, dan pernah: 过": `
你去___长城吗？ | 过 {guo} | 了 {le} / 着 {zhe} | Apakah kamu pernah ke Tembok Besar? | Pengalaman 'pernah' ditandai 过 tepat setelah kata kerja. | nǐ qù guo Chángchéng ma?
我还没___晚饭。 | 吃 {chī} | 吃了 {chī le} / 吃过了 {chī guo le} | Saya belum makan malam. | Bentuk negatif dengan 没 atau 还没 tidak memakai 了. | wǒ hái méi chī wǎnfàn.
我从来没吃___榴莲。 | 过 {guo} | 了 {le} / 着 {zhe} | Saya belum pernah makan durian sama sekali. | 'Belum pernah' adalah 没 + kata kerja + 过; 过 tetap dipakai dalam bentuk negatif. | wǒ cónglái méi chī guo liúlián.
我今天早上喝___两杯咖啡。 | 了 {le} | 着 {zhe} / 没 {méi} | Tadi pagi saya minum dua cangkir kopi. | Tindakan yang sudah selesai dengan jumlah tertentu ditandai 了 setelah kata kerja. | wǒ jīntiān zǎoshang hē le liǎng bēi kāfēi.
? | 我没看过这部电影。 {wǒ méi kàn guo zhè bù diànyǐng.} | 我不看过这部电影。 {wǒ bú kàn guo zhè bù diànyǐng.} / 我没看过了这部电影。 {wǒ méi kàn guo le zhè bù diànyǐng.} | Saya belum pernah menonton film ini. | Negatif dari 过 memakai 没, bukan 不, dan tidak ditambah 了. | wǒ méi kàn guo zhè bù diànyǐng.
? | 你吃过饺子吗？ {nǐ chī guo jiǎozi ma?} | 你吃了过饺子吗？ {nǐ chī le guo jiǎozi ma?} / 你过吃饺子吗？ {nǐ guo chī jiǎozi ma?} | Apakah kamu pernah makan jiaozi? | 过 langsung menempel setelah kata kerja dan tidak digabung dengan 了. | nǐ chī guo jiǎozi ma?`,

    "Pelengkap hasil: 完, 到, 懂, 好": `
我做___作业了，可以出去玩吗？ | 完 {wán} | 到 {dào} / 懂 {dǒng} | Saya sudah selesai mengerjakan PR, boleh keluar main? | 完 setelah kata kerja menandai tindakan sudah selesai seluruhnya. | wǒ zuòwán zuòyè le, kěyǐ chūqu wán ma?
我找了半天，终于找___了我的手机。 | 到 {dào} | 完 {wán} / 懂 {dǒng} | Saya mencari lama sekali, akhirnya menemukan HP saya. | 到 menunjukkan tujuan tercapai: 找到 berarti berhasil menemukan. | wǒ zhǎo le bàntiān, zhōngyú zhǎodào le wǒ de shǒujī.
他说得太快，我没听___。 | 懂 {dǒng} | 了 {le} / 过 {guo} | Dia bicara terlalu cepat, saya tidak paham. | 听懂 berarti mendengar sampai paham; dengan 没, 了 tidak dipakai. | tā shuō de tài kuài, wǒ méi tīngdǒng.
饭已经做___了，快来吃吧！ | 好 {hǎo} | 懂 {dǒng} / 到 {dào} | Makanannya sudah siap, ayo cepat makan! | 好 sebagai pelengkap berarti tindakan selesai dengan baik dan hasilnya siap. | fàn yǐjīng zuòhǎo le, kuài lái chī ba!
? | 我还没看完这部电影。 {wǒ hái méi kànwán zhè bù diànyǐng.} | 我还不看完这部电影。 {wǒ hái bú kànwán zhè bù diànyǐng.} / 我还没看完了这部电影。 {wǒ hái méi kànwán le zhè bù diànyǐng.} | Saya belum selesai menonton film ini. | Negatif pelengkap hasil memakai 没, bukan 不, dan tidak ditambah 了. | wǒ hái méi kànwán zhè bù diànyǐng.
? | 我听懂了老师的问题。 {wǒ tīngdǒng le lǎoshī de wèntí.} | 我听了懂老师的问题。 {wǒ tīng le dǒng lǎoshī de wèntí.} / 我懂听了老师的问题。 {wǒ dǒng tīng le lǎoshī de wèntí.} | Saya paham pertanyaan guru. | Pelengkap menempel langsung pada kata kerja (听懂), dan 了 diletakkan setelah pelengkap. | wǒ tīngdǒng le lǎoshī de wèntí.`,

    "Masa depan: 要, 会, dan 打算": `
今天晚上___下雪。 | 会 {huì} | 打算 {dǎsuàn} / 去 {qù} | Malam ini akan turun salju. | Ramalan atau kemungkinan memakai 会; 打算 hanya untuk rencana seseorang. | jīntiān wǎnshang huì xià xuě.
我打算暑假___云南旅行。 | 去 {qù} | 去了 {qù le} / 去过 {qù guo} | Saya berencana berwisata ke Yunnan saat liburan musim panas. | Rencana belum terjadi, jadi kata kerja setelah 打算 tidak diberi 了 atau 过. | wǒ dǎsuàn shǔjià qù Yúnnán lǚxíng.
你明天___做什么？ | 要 {yào} | 了 {le} / 过 {guo} | Besok kamu mau melakukan apa? | Rencana atau niat untuk masa depan memakai 要 sebelum kata kerja. | nǐ míngtiān yào zuò shénme?
我觉得他明天不___来。 | 会 {huì} | 要 {yào} / 没 {méi} | Saya rasa besok dia tidak akan datang. | Dugaan negatif tentang masa depan memakai 不会; 不要 berarti 'jangan'. | wǒ juéde tā míngtiān bú huì lái.
? | 下个月我要去上海。 {xià ge yuè wǒ yào qù Shànghǎi.} | 下个月我要去了上海。 {xià ge yuè wǒ yào qù le Shànghǎi.} / 下个月我去了上海。 {xià ge yuè wǒ qù le Shànghǎi.} | Bulan depan saya akan pergi ke Shanghai. | Masa depan ditandai keterangan waktu dan 要; 了 untuk kejadian yang sudah terjadi. | xià ge yuè wǒ yào qù Shànghǎi.
? | 明年我打算学开车。 {míngnián wǒ dǎsuàn xué kāi chē.} | 明年我打算学了开车。 {míngnián wǒ dǎsuàn xué le kāi chē.} / 明年我打算开车学。 {míngnián wǒ dǎsuàn kāi chē xué.} | Tahun depan saya berencana belajar menyetir. | 打算 langsung diikuti kata kerja bentuk dasar, dengan urutan kata kerja lalu objek. | míngnián wǒ dǎsuàn xué kāi chē.`,

    "Perbandingan: 比 dan 最": `
哥哥比我___。 | 高 {gāo} | 很高 {hěn gāo} / 非常高 {fēicháng gāo} | Kakak laki-laki lebih tinggi daripada saya. | Setelah 比, kata sifat berdiri tanpa 很 atau 非常. | gēge bǐ wǒ gāo.
今天比昨天热___。 | 一点儿 {yìdiǎnr} | 很 {hěn} / 有点儿 {yǒudiǎnr} | Hari ini sedikit lebih panas daripada kemarin. | 'Sedikit lebih' adalah kata sifat + 一点儿 di belakang; 有点儿 diletakkan di depan dan tidak dipakai dengan 比. | jīntiān bǐ zuótiān rè yìdiǎnr.
这家饭馆的菜___好吃。 | 最 {zuì} | 比 {bǐ} / 很多 {hěn duō} | Masakan restoran ini paling enak. | 'Paling' adalah 最 di depan kata sifat; 比 butuh pembanding. | zhè jiā fànguǎn de cài zuì hǎochī.
火车比飞机慢___。 | 多了 {duō le} | 很 {hěn} / 太 {tài} | Kereta jauh lebih lambat daripada pesawat. | 'Jauh lebih' dinyatakan dengan 多了 di belakang kata sifat, bukan 很 atau 太. | huǒchē bǐ fēijī màn duō le.
? | 我妹妹比我小两岁。 {wǒ mèimei bǐ wǒ xiǎo liǎng suì.} | 我妹妹比我两岁小。 {wǒ mèimei bǐ wǒ liǎng suì xiǎo.} / 我妹妹小比我两岁。 {wǒ mèimei xiǎo bǐ wǒ liǎng suì.} | Adik perempuan saya dua tahun lebih muda daripada saya. | Urutannya A 比 B + kata sifat + selisih; selisihnya di paling belakang. | wǒ mèimei bǐ wǒ xiǎo liǎng suì.
? | 他是我们班最高的学生。 {tā shì wǒmen bān zuì gāo de xuéshēng.} | 他是我们班高最的学生。 {tā shì wǒmen bān gāo zuì de xuéshēng.} / 他是我们班最很高的学生。 {tā shì wǒmen bān zuì hěn gāo de xuéshēng.} | Dia murid paling tinggi di kelas kami. | 最 diletakkan langsung di depan kata sifat dan tidak digabung dengan 很. | tā shì wǒmen bān zuì gāo de xuéshēng.`,

    // ── B2 ─────────────────────────────────────────────
    "Kalimat 被 (pasif)": `
我的手机___弟弟弄坏了。 | 被 {bèi} | 把 {bǎ} / 对 {duì} | Ponsel saya dirusak oleh adik laki-laki saya. | Penderita di depan, lalu 被 + pelaku + kata kerja; 把 justru menandai objek. | wǒ de shǒujī bèi dìdi nònghuài le.
窗户被风吹___了。 | 开 {kāi} | 着 {zhe} / 得 {de} | Jendela terbuka tertiup angin. | Kata kerja dalam kalimat 被 butuh unsur tambahan seperti hasil (开) dan 了. | chuānghu bèi fēng chuīkāi le.
我们的会议___取消了。 | 被 {bèi} | 把 {bǎ} / 是 {shì} | Rapat kami dibatalkan. | Pasif ditandai 被 sebelum kata kerja; pelakunya boleh tidak disebut. | wǒmen de huìyì bèi qǔxiāo le.
他___老板批评了一顿。 | 被 {bèi} | 把 {bǎ} / 向 {xiàng} | Dia dimarahi bosnya habis-habisan. | Hal yang merugikan subjek lazim dinyatakan dengan 被 + pelaku + kata kerja. | tā bèi lǎobǎn pīpíng le yí dùn.
? | 我的蛋糕被妹妹吃了。 {wǒ de dàngāo bèi mèimei chī le.} | 我的蛋糕被吃了妹妹。 {wǒ de dàngāo bèi chī le mèimei.} / 妹妹被我的蛋糕吃了。 {mèimei bèi wǒ de dàngāo chī le.} | Kue saya dimakan adik perempuan. | Pelaku langsung mengikuti 被, sebelum kata kerja, tidak di belakang seperti 'dimakan oleh adik'. | wǒ de dàngāo bèi mèimei chī le.
? | 我的护照没有被偷走。 {wǒ de hùzhào méiyǒu bèi tōuzǒu.} | 我的护照被没有偷走。 {wǒ de hùzhào bèi méiyǒu tōuzǒu.} / 我的护照不被偷走。 {wǒ de hùzhào bú bèi tōuzǒu.} | Paspor saya tidak dicuri. | Negasi diletakkan sebelum 被, dan kejadian lampau memakai 没有, bukan 不. | wǒ de hùzhào méiyǒu bèi tōuzǒu.`,

    "Penghubung berpasangan: 不但……而且, 既……又, 即使……也": `
她不但会唱歌，___会跳舞。 | 而且 {érqiě} | 但是 {dànshì} / 所以 {suǒyǐ} | Dia tidak hanya bisa menyanyi, tetapi juga bisa menari. | 不但 berpasangan dengan 而且 untuk menambah informasi, bukan mempertentangkan. | tā búdàn huì chàng gē, érqiě huì tiào wǔ.
即使明天下大雪，我___要去上班。 | 也 {yě} | 就 {jiù} / 才 {cái} | Sekalipun besok turun salju lebat, saya tetap harus berangkat kerja. | 即使 berpasangan dengan 也 sebelum kata kerja untuk menyatakan 'tetap'. | jíshǐ míngtiān xià dà xuě, wǒ yě yào qù shàngbān.
这家饭店的菜既便宜___好吃。 | 又 {yòu} | 但 {dàn} / 就 {jiù} | Masakan restoran ini murah sekaligus enak. | 既 berpasangan dengan 又 untuk dua sifat yang sejalan. | zhè jiā fàndiàn de cài jì piányi yòu hǎochī.
他___是我的老师，而且是我的好朋友。 | 不但 {búdàn} | 虽然 {suīrán} / 因为 {yīnwèi} | Dia bukan hanya guru saya, tetapi juga sahabat saya. | Pasangan 而且 di klausa kedua adalah 不但 di klausa pertama. | tā búdàn shì wǒ de lǎoshī, érqiě shì wǒ de hǎo péngyou.
? | 即使你不同意，我也要试一试。 {jíshǐ nǐ bù tóngyì, wǒ yě yào shì yi shì.} | 即使你不同意，我而且要试一试。 {jíshǐ nǐ bù tóngyì, wǒ érqiě yào shì yi shì.} / 即使你不同意，所以我要试一试。 {jíshǐ nǐ bù tóngyì, suǒyǐ wǒ yào shì yi shì.} | Sekalipun kamu tidak setuju, saya tetap mau mencoba. | 即使 hanya berpasangan dengan 也, yang diletakkan setelah subjek klausa kedua. | jíshǐ nǐ bù tóngyì, wǒ yě yào shì yi shì.
? | 这个房间既干净又安静。 {zhège fángjiān jì gānjìng yòu ānjìng.} | 这个房间既干净但安静。 {zhège fángjiān jì gānjìng dàn ānjìng.} / 这个房间又干净既安静。 {zhège fángjiān yòu gānjìng jì ānjìng.} | Kamar ini bersih sekaligus tenang. | Urutannya 既 dulu lalu 又, masing-masing tepat di depan kata sifat. | zhège fángjiān jì gānjìng yòu ānjìng.`,

    "Kalimat 把 dengan hasil dan arah": `
我已经把作业做___了。 | 完 {wán} | 过 {guo} / 着 {zhe} | Saya sudah menyelesaikan PR. | Kata kerja dalam kalimat 把 butuh unsur hasil seperti 完. | wǒ yǐjīng bǎ zuòyè zuòwán le.
请___窗户打开。 | 把 {bǎ} | 被 {bèi} / 对 {duì} | Tolong buka jendelanya. | 把 memindahkan objek ke depan kata kerja untuk menekankan apa yang dilakukan padanya. | qǐng bǎ chuānghu dǎkāi.
他把车停___楼下了。 | 在 {zài} | 从 {cóng} / 向 {xiàng} | Dia memarkir mobil di bawah gedung. | Tempat akhir benda dinyatakan dengan 在 setelah kata kerja. | tā bǎ chē tíng zài lóu xià le.
你把这些书带___吧。 | 回去 {huíqu} | 过 {guo} / 得 {de} | Bawalah pulang buku-buku ini. | Kalimat 把 butuh unsur arah seperti 回去 setelah kata kerja. | nǐ bǎ zhèxiē shū dài huíqu ba.
? | 我把手机忘在家里了。 {wǒ bǎ shǒujī wàng zài jiā li le.} | 我把手机忘了在家里。 {wǒ bǎ shǒujī wàng le zài jiā li.} / 我忘在家里把手机了。 {wǒ wàng zài jiā li bǎ shǒujī le.} | Ponsel saya tertinggal di rumah. | 在 + tempat langsung menempel pada kata kerja, dan 了 diletakkan di akhir. | wǒ bǎ shǒujī wàng zài jiā li le.
? | 请把这封信寄到北京。 {qǐng bǎ zhè fēng xìn jì dào Běijīng.} | 请把这封信寄。 {qǐng bǎ zhè fēng xìn jì.} / 请寄把这封信到北京。 {qǐng jì bǎ zhè fēng xìn dào Běijīng.} | Tolong kirimkan surat ini ke Beijing. | 把 + objek diletakkan sebelum kata kerja, dan kata kerjanya tidak boleh berdiri sendiri. | qǐng bǎ zhè fēng xìn jì dào Běijīng.`,

    "Kalimat pengandaian: 如果……就, 要不是……就": `
如果你累了，___休息一下吧。 | 就 {jiù} | 才 {cái} / 都 {dōu} | Kalau kamu lelah, istirahatlah sebentar. | Akibat dari syarat 如果 diawali 就. | rúguǒ nǐ lèi le, jiù xiūxi yíxià ba.
___你提醒我，我就忘了。 | 要不是 {yàobúshì} | 如果 {rúguǒ} / 因为 {yīnwèi} | Kalau bukan karena kamu mengingatkan, saya pasti sudah lupa. | 要不是 berarti 'kalau bukan karena' untuk hal yang benar-benar terjadi. | yàobúshì nǐ tíxǐng wǒ, wǒ jiù wàng le.
要是明天天气好，我们___去爬山。 | 就 {jiù} | 所以 {suǒyǐ} / 而且 {érqiě} | Kalau besok cuacanya bagus, kami akan mendaki gunung. | 要是 sama dengan 如果 dan berpasangan dengan 就 setelah subjek. | yàoshi míngtiān tiānqì hǎo, wǒmen jiù qù pá shān.
___你不想去，就告诉我。 | 如果 {rúguǒ} | 虽然 {suīrán} / 要不是 {yàobúshì} | Kalau kamu tidak mau pergi, beri tahu saya. | Syarat biasa yang belum pasti memakai 如果; 要不是 untuk kenyataan yang sudah terjadi. | rúguǒ nǐ bù xiǎng qù, jiù gàosu wǒ.
? | 要不是下雨，我们就去公园了。 {yàobúshì xià yǔ, wǒmen jiù qù gōngyuán le.} | 要不是下雨，我们才去公园了。 {yàobúshì xià yǔ, wǒmen cái qù gōngyuán le.} / 要不是下雨，我们去公园就了。 {yàobúshì xià yǔ, wǒmen qù gōngyuán jiù le.} | Kalau tidak hujan, kami pasti sudah pergi ke taman. | 要不是 berpasangan dengan 就 sebelum kata kerja untuk akibat yang tidak jadi terjadi. | yàobúshì xià yǔ, wǒmen jiù qù gōngyuán le.
? | 如果有时间，我就去看你。 {rúguǒ yǒu shíjiān, wǒ jiù qù kàn nǐ.} | 如果有时间，我去看你就。 {rúguǒ yǒu shíjiān, wǒ qù kàn nǐ jiù.} / 如果有时间，所以我去看你。 {rúguǒ yǒu shíjiān, suǒyǐ wǒ qù kàn nǐ.} | Kalau ada waktu, saya akan menjengukmu. | 就 diletakkan setelah subjek dan sebelum kata kerja; 如果 tidak berpasangan dengan 所以. | rúguǒ yǒu shíjiān, wǒ jiù qù kàn nǐ.`,

    // ── C1 ─────────────────────────────────────────────
    "Bahasa tulis: 之, 其, 于, 以": `
长城是世界七大奇迹___一。 | 之 {zhī} | 的 {de} / 于 {yú} | Tembok Besar adalah salah satu dari tujuh keajaiban dunia. | Pola tetap '… 之一' berarti 'salah satu dari …'; 的 tidak bisa menggantikannya di sini. | Chángchéng shì shìjiè qī dà qíjì zhī yī.
这座寺庙位___城市北部。 | 于 {yú} | 以 {yǐ} / 之 {zhī} | Kuil ini terletak di bagian utara kota. | 于 dalam bahasa tulis berarti 在 (di), lazim dalam pola 位于 (terletak di). | zhè zuò sìmiào wèiyú chéngshì běibù.
学校采取了新措施___提高教学质量。 | 以 {yǐ} | 于 {yú} / 其 {qí} | Sekolah mengambil langkah baru untuk meningkatkan mutu pengajaran. | 以 di depan kata kerja kedua berarti 'untuk' atau 'agar'. | xuéxiào cǎiqǔ le xīn cuòshī yǐ tígāo jiàoxué zhìliàng.
这本小说很有名，___作者是一位年轻女性。 | 其 {qí} | 之 {zhī} / 于 {yú} | Novel ini terkenal; pengarangnya seorang perempuan muda. | 其 berarti 'miliknya' (它的) dan merujuk ke benda yang baru disebut. | zhè běn xiǎoshuō hěn yǒumíng, qí zuòzhě shì yí wèi niánqīng nǚxìng.
? | 今年的收入高于去年。 {jīnnián de shōurù gāo yú qùnián.} | 今年的收入高以去年。 {jīnnián de shōurù gāo yǐ qùnián.} / 今年的收入于去年高。 {jīnnián de shōurù yú qùnián gāo.} | Pendapatan tahun ini lebih tinggi daripada tahun lalu. | Dalam bahasa tulis, kata sifat + 于 berarti 'lebih … daripada'; 于 diletakkan setelah kata sifat. | jīnnián de shōurù gāo yú qùnián.
? | 他以优异的成绩毕业。 {tā yǐ yōuyì de chéngjì bìyè.} | 他于优异的成绩毕业。 {tā yú yōuyì de chéngjì bìyè.} / 他之优异的成绩毕业。 {tā zhī yōuyì de chéngjì bìyè.} | Dia lulus dengan nilai yang sangat baik. | 以 bisa berarti 用 (dengan), menandai cara atau sarana. | tā yǐ yōuyì de chéngjì bìyè.`,

    "Penekanan: 是……的, 连……都/也": `
我是坐飞机来___。 | 的 {de} | 了 {le} / 过 {guo} | Saya datang naik pesawat. | Pola 是……的 menyorot cara kejadian lampau dan ditutup dengan 的, bukan 了. | wǒ shì zuò fēijī lái de.
她___昨天到上海的。 | 是 {shì} | 在 {zài} / 有 {yǒu} | Dia tiba di Shanghai kemarin (bukan hari lain). | Waktu yang ditekankan diletakkan setelah 是, dan kalimat ditutup dengan 的. | tā shì zuótiān dào Shànghǎi de.
这道题太难了，连老师___不会做。 | 都 {dōu} | 就 {jiù} / 才 {cái} | Soal ini terlalu sulit, bahkan guru pun tidak bisa mengerjakannya. | 连 berpasangan dengan 都 atau 也 untuk menyatakan 'bahkan … pun'. | zhè dào tí tài nán le, lián lǎoshī dōu bú huì zuò.
他太忙了，___周末也要加班。 | 连 {lián} | 才 {cái} / 对 {duì} | Dia terlalu sibuk, bahkan akhir pekan pun harus lembur. | Hal ekstrem yang ditekankan diawali 连 dan diikuti 也 atau 都. | tā tài máng le, lián zhōumò yě yào jiā bān.
? | 你是什么时候来的？ {nǐ shì shénme shíhou lái de?} | 你是什么时候来了？ {nǐ shì shénme shíhou lái le?} / 你什么时候是来的？ {nǐ shénme shíhou shì lái de?} | Kapan kamu datang? | Untuk menanyakan waktu kejadian lampau, 是 diletakkan sebelum kata tanya waktu dan 的 di akhir. | nǐ shì shénme shíhou lái de?
? | 他连一句中文都不会说。 {tā lián yí jù Zhōngwén dōu bú huì shuō.} | 他连一句中文不会说都。 {tā lián yí jù Zhōngwén bú huì shuō dōu.} / 他都一句中文连不会说。 {tā dōu yí jù Zhōngwén lián bú huì shuō.} | Dia bahkan tidak bisa mengucapkan satu kalimat Mandarin pun. | 连 + hal ekstrem, lalu 都 tepat sebelum bagian predikat. | tā lián yí jù Zhōngwén dōu bú huì shuō.`,

    "Kata kerja formal dalam berita: 进行, 加以, 予以": `
双方就合作问题___了讨论。 | 进行 {jìnxíng} | 加以 {jiāyǐ} / 予以 {yǔyǐ} | Kedua pihak mengadakan diskusi tentang masalah kerja sama. | 进行 boleh diikuti 了 dan kegiatan seperti 讨论; 加以 dan 予以 tidak diikuti 了. | shuāngfāng jiù hézuò wèntí jìnxíng le tǎolùn.
警方正在对事故原因进行___。 | 调查 {diàochá} | 查 {chá} / 调查了 {diàochá le} | Polisi sedang menyelidiki penyebab kecelakaan. | 进行 diikuti kata kerja dua suku kata tanpa 了; kata satu suku seperti 查 tidak bisa. | jǐngfāng zhèngzài duì shìgù yuányīn jìnxíng diàochá.
这个方案还有不少问题，需要___改进。 | 加以 {jiāyǐ} | 予以了 {yǔyǐ le} / 进行了 {jìnxíng le} | Rancangan ini masih punya banyak masalah dan perlu diperbaiki. | 加以 + kata kerja dua suku kata untuk menangani sesuatu (改进, 解决); 了 tidak dipakai untuk hal yang masih perlu dilakukan. | zhège fāng'àn hái yǒu bù shǎo wèntí, xūyào jiāyǐ gǎijìn.
政府对这项研究___大力支持。 | 予以 {yǔyǐ} | 加以了 {jiāyǐ le} / 于 {yú} | Pemerintah memberi dukungan besar pada penelitian ini. | 予以 berarti 'memberikan' dan lazim diikuti 支持, 表扬, atau 处罚. | zhèngfǔ duì zhè xiàng yánjiū yǔyǐ dàlì zhīchí.
? | 我们将对计划加以修改。 {wǒmen jiāng duì jìhuà jiāyǐ xiūgǎi.} | 我们将对计划加以改。 {wǒmen jiāng duì jìhuà jiāyǐ gǎi.} / 我们将加以对计划修改。 {wǒmen jiāng jiāyǐ duì jìhuà xiūgǎi.} | Kami akan merevisi rencana itu. | 对 + objek diletakkan sebelum 加以, dan 加以 diikuti kata kerja dua suku kata. | wǒmen jiāng duì jìhuà jiāyǐ xiūgǎi.
? | 学校对他的行为予以批评。 {xuéxiào duì tā de xíngwéi yǔyǐ pīpíng.} | 学校对他的行为予以批。 {xuéxiào duì tā de xíngwéi yǔyǐ pī.} / 学校予以对他的行为批评。 {xuéxiào yǔyǐ duì tā de xíngwéi pīpíng.} | Sekolah memberi teguran atas perilakunya. | Pola resminya 对 + sasaran + 予以 + kata kerja dua suku kata. | xuéxiào duì tā de xíngwéi yǔyǐ pīpíng.`,

    "Konsesi dan kontras: 尽管……但, 与其……不如": `
尽管天气很冷，___他还是去跑步了。 | 但是 {dànshì} | 所以 {suǒyǐ} / 因为 {yīnwèi} | Meskipun cuaca dingin, dia tetap pergi berlari. | 尽管 berpasangan dengan 但是 atau 但, bukan dengan 所以. | jǐnguǎn tiānqì hěn lěng, dànshì tā háishi qù pǎo bù le.
与其在家睡觉，___出去走走。 | 不如 {bùrú} | 而且 {érqiě} / 但是 {dànshì} | Daripada tidur di rumah, lebih baik keluar jalan-jalan. | 与其 berpasangan dengan 不如 untuk memilih pilihan kedua. | yǔqí zài jiā shuì jiào, bùrú chūqu zǒuzou.
___他很努力，但成绩还是不太好。 | 尽管 {jǐnguǎn} | 因为 {yīnwèi} / 与其 {yǔqí} | Meskipun dia rajin, nilainya masih kurang bagus. | Konsesi 'meskipun' memakai 尽管, berpasangan dengan 但 di klausa kedua. | jǐnguǎn tā hěn nǔlì, dàn chéngjì háishi bú tài hǎo.
___坐出租车，不如坐地铁，又快又便宜。 | 与其 {yǔqí} | 尽管 {jǐnguǎn} / 因为 {yīnwèi} | Daripada naik taksi, lebih baik naik kereta bawah tanah, cepat dan murah. | Pasangan 不如 di klausa kedua adalah 与其 di klausa pertama. | yǔqí zuò chūzūchē, bùrú zuò dìtiě, yòu kuài yòu piányi.
? | 与其后悔，不如现在就开始努力。 {yǔqí hòuhuǐ, bùrú xiànzài jiù kāishǐ nǔlì.} | 与其后悔，但是现在就开始努力。 {yǔqí hòuhuǐ, dànshì xiànzài jiù kāishǐ nǔlì.} / 不如后悔，与其现在就开始努力。 {bùrú hòuhuǐ, yǔqí xiànzài jiù kāishǐ nǔlì.} | Daripada menyesal, lebih baik mulai berusaha sekarang. | 与其 menandai pilihan yang ditolak di depan, 不如 pilihan yang lebih baik di belakang. | yǔqí hòuhuǐ, bùrú xiànzài jiù kāishǐ nǔlì.
? | 尽管很累，但他没有休息。 {jǐnguǎn hěn lèi, dàn tā méiyǒu xiūxi.} | 尽管很累，所以他没有休息。 {jǐnguǎn hěn lèi, suǒyǐ tā méiyǒu xiūxi.} / 尽管很累，他但没有休息。 {jǐnguǎn hěn lèi, tā dàn méiyǒu xiūxi.} | Meskipun lelah, dia tidak beristirahat. | 但 diletakkan di awal klausa kedua, sebelum subjek, dan tidak diganti 所以. | jǐnguǎn hěn lèi, dàn tā méiyǒu xiūxi.`,

    // ── C2 ─────────────────────────────────────────────
    "Chengyu (成语) dalam tulisan dan pidato": `
学钢琴不能___，要坚持下去。 | 半途而废 {bàntú ér fèi} | 一举两得 {yì jǔ liǎng dé} / 画蛇添足 {huà shé tiān zú} | Belajar piano tidak boleh berhenti di tengah jalan, harus terus bertahan. | 半途而废 berarti menyerah di tengah jalan, cocok dengan 'harus terus bertahan'. | xué gāngqín bù néng bàntú ér fèi, yào jiānchí xiàqu.
在网上学中文，既省钱又省时间，真是___。 | 一举两得 {yì jǔ liǎng dé} | 半途而废 {bàntú ér fèi} / 画蛇添足 {huà shé tiān zú} | Belajar bahasa Mandarin daring itu hemat uang sekaligus waktu, sungguh sekali dayung dua pulau. | 一举两得 berarti satu tindakan membawa dua keuntungan. | zài wǎng shang xué Zhōngwén, jì shěng qián yòu shěng shíjiān, zhēn shì yì jǔ liǎng dé.
这幅画已经很完美了，再加颜色就是___。 | 画蛇添足 {huà shé tiān zú} | 一举两得 {yì jǔ liǎng dé} / 入乡随俗 {rù xiāng suí sú} | Lukisan ini sudah sempurna; menambah warna lagi justru merusaknya. | 画蛇添足 berarti menambah hal yang tidak perlu sehingga hasilnya malah rusak. | zhè fú huà yǐjīng hěn wánměi le, zài jiā yánsè jiù shì huà shé tiān zú.
到了别的国家，就要___，尊重当地的习惯。 | 入乡随俗 {rù xiāng suí sú} | 对牛弹琴 {duì niú tán qín} / 半途而废 {bàntú ér fèi} | Di negara lain, kita harus mengikuti adat setempat dan menghormati kebiasaannya. | 入乡随俗 berarti menyesuaikan diri dengan adat tempat yang didatangi. | dào le bié de guójiā, jiù yào rù xiāng suí sú, zūnzhòng dāngdì de xíguàn.
? | 跟他讲道理简直是对牛弹琴。 {gēn tā jiǎng dàolǐ jiǎnzhí shì duì niú tán qín.} | 跟他讲道理简直是一举两得。 {gēn tā jiǎng dàolǐ jiǎnzhí shì yì jǔ liǎng dé.} / 跟他讲道理简直是入乡随俗。 {gēn tā jiǎng dàolǐ jiǎnzhí shì rù xiāng suí sú.} | Menasihatinya dengan akal sehat benar-benar seperti bicara dengan tembok. | 对牛弹琴 (main kecapi untuk sapi) berarti bicara kepada orang yang tidak mau atau tidak bisa mengerti. | gēn tā jiǎng dàolǐ jiǎnzhí shì duì niú tán qín.
? | 他做事总是三心二意，所以什么都没学好。 {tā zuò shì zǒngshì sān xīn èr yì, suǒyǐ shénme dōu méi xuéhǎo.} | 他做事总是一心一意，所以什么都没学好。 {tā zuò shì zǒngshì yì xīn yí yì, suǒyǐ shénme dōu méi xuéhǎo.} / 他做事总是入乡随俗，所以什么都没学好。 {tā zuò shì zǒngshì rù xiāng suí sú, suǒyǐ shénme dōu méi xuéhǎo.} | Dia selalu setengah hati dalam bekerja, jadi tidak ada yang dikuasainya dengan baik. | 三心二意 berarti tidak fokus; 一心一意 justru sepenuh hati sehingga bertentangan dengan akibatnya. | tā zuò shì zǒngshì sān xīn èr yì, suǒyǐ shénme dōu méi xuéhǎo.`,

    "Gaya surat dan dokumen resmi": `
___的王经理：您好！ | 尊敬 {zūnjìng} | 亲爱 {qīn'ài} / 好 {hǎo} | Yth. Bapak Manajer Wang, salam hormat. | Pembuka surat resmi memakai 尊敬的; 亲爱的 terlalu akrab untuk mitra kerja. | zūnjìng de Wáng jīnglǐ: nín hǎo!
现将有关事项通知___。 | 如下 {rúxià} | 下面 {xiàmiàn} / 下来 {xiàlai} | Berikut kami sampaikan hal-hal yang terkait. | Rumus resminya 现将……通知如下, dengan 如下 (sebagai berikut) di akhir. | xiàn jiāng yǒuguān shìxiàng tōngzhī rúxià.
我们非常重视与___公司的合作。 | 贵 {guì} | 我方 {wǒfāng} / 本 {běn} | Kami sangat menghargai kerja sama dengan perusahaan Anda. | 贵 adalah sebutan hormat untuk milik lawan bicara; 我方 dan 本 merujuk ke pihak sendiri. | wǒmen fēicháng zhòngshì yǔ guì gōngsī de hézuò.
会议定于下周一上午九点举行，特此___。 | 通知 {tōngzhī} | 告诉 {gàosu} / 知道 {zhīdào} | Rapat dijadwalkan Senin depan pukul sembilan pagi. Demikian pemberitahuan ini. | Penutup baku pengumuman adalah 特此通知; 告诉 terlalu lisan. | huìyì dìng yú xià zhōuyī shàngwǔ jiǔ diǎn jǔxíng, tècǐ tōngzhī.
? | 具体安排如下。 {jùtǐ ānpái rúxià.} | 具体安排下如。 {jùtǐ ānpái xià rú.} / 具体安排以如下。 {jùtǐ ānpái yǐ rúxià.} | Rincian susunannya sebagai berikut. | 如下 adalah satu kata tetap yang diletakkan di akhir kalimat pengantar daftar. | jùtǐ ānpái rúxià.
? | 以上是我方的意见，请贵方考虑。 {yǐshàng shì wǒfāng de yìjiàn, qǐng guìfāng kǎolǜ.} | 以上是贵方的意见，请我方考虑。 {yǐshàng shì guìfāng de yìjiàn, qǐng wǒfāng kǎolǜ.} / 以上是我方的意见，请我方考虑。 {yǐshàng shì wǒfāng de yìjiàn, qǐng wǒfāng kǎolǜ.} | Demikian pendapat pihak kami; mohon pihak Anda mempertimbangkannya. | 我方 merujuk pihak penulis, 贵方 merujuk pihak penerima dengan hormat. | yǐshàng shì wǒfāng de yìjiàn, qǐng guìfāng kǎolǜ.`,

    "Ungkapan halus dan menahan klaim": `
价格低的产品___质量差。 | 未必 {wèibì} | 不无 {bù wú} / 一定 {yídìng} | Produk yang murah belum tentu kualitasnya buruk. | 未必 berarti 'belum tentu' dan melunakkan klaim; 一定 justru memastikannya. | jiàgé dī de chǎnpǐn wèibì zhìliàng chà.
你的担心___道理。 | 不无 {bù wú} | 未必 {wèibì} / 或许 {huòxǔ} | Kekhawatiranmu bukan tanpa alasan. | 不无 + kata benda berarti 'bukan tanpa …'; 未必 dan 或许 tidak langsung diikuti benda. | nǐ de dānxīn bù wú dàolǐ.
这个方法___一定程度上解决了问题。 | 在 {zài} | 有 {yǒu} / 对 {duì} | Cara ini sampai batas tertentu menyelesaikan masalah. | Ungkapan tetapnya 在一定程度上 (sampai batas tertentu). | zhège fāngfǎ zài yídìng chéngdù shang jiějué le wèntí.
他___是太累了，所以没来开会。 | 或许 {huòxǔ} | 未必 {wèibì} / 不无 {bù wú} | Barangkali dia terlalu lelah, jadi tidak datang rapat. | 或许 (barangkali) menyatakan dugaan yang tidak dipastikan. | tā huòxǔ shì tài lèi le, suǒyǐ méi lái kāi huì.
? | 这种说法未必正确。 {zhè zhǒng shuōfǎ wèibì zhèngquè.} | 这种说法不无正确。 {zhè zhǒng shuōfǎ bù wú zhèngquè.} / 这种说法正确未必。 {zhè zhǒng shuōfǎ zhèngquè wèibì.} | Pendapat ini belum tentu benar. | 未必 diletakkan sebelum predikat; 不无 diikuti kata benda seperti 道理, bukan kata sifat. | zhè zhǒng shuōfǎ wèibì zhèngquè.
? | 他的建议在一定程度上是可行的。 {tā de jiànyì zài yídìng chéngdù shang shì kěxíng de.} | 他的建议在一定程度是可行的上。 {tā de jiànyì zài yídìng chéngdù shì kěxíng de shang.} / 他的建议一定程度在上是可行的。 {tā de jiànyì yídìng chéngdù zài shang shì kěxíng de.} | Usulnya sampai batas tertentu dapat dijalankan. | 在一定程度上 adalah satu kesatuan yang diletakkan sebelum predikat. | tā de jiànyì zài yídìng chéngdù shang shì kěxíng de.`,

    "Xiehouyu (歇后语): teka-teki berpasangan": `
他受了委屈也不敢说，真是哑巴吃黄连——___。 | 有苦说不出 {yǒu kǔ shuō bu chū} | 一场空 {yì chǎng kōng} / 节节高 {jiéjié gāo} | Dia diperlakukan tidak adil tetapi tidak berani bicara, ibarat orang bisu makan obat pahit: menderita tanpa bisa mengadu. | 哑巴吃黄连 dilanjutkan 有苦说不出: ada pahitnya tetapi tidak bisa diucapkan. | tā shòu le wěiqu yě bù gǎn shuō, zhēn shì yǎba chī huánglián, yǒu kǔ shuō bu chū.
这个问题我听了半天，还是丈二和尚——___。 | 摸不着头脑 {mō bu zháo tóunǎo} | 自身难保 {zìshēn nán bǎo} / 一清二白 {yì qīng èr bái} | Sudah lama saya mendengarkan masalah ini, tetap saja bingung tak mengerti. | 丈二和尚 (biksu setinggi dua meter lebih) dilanjutkan 摸不着头脑: tidak bisa memahami. | zhège wèntí wǒ tīng le bàntiān, háishi zhàng èr héshang, mō bu zháo tóunǎo.
我自己都没钱，是泥菩萨过河——___，怎么帮你？ | 自身难保 {zìshēn nán bǎo} | 有苦说不出 {yǒu kǔ shuō bu chū} / 摸不着头脑 {mō bu zháo tóunǎo} | Saya sendiri tidak punya uang; ibarat patung tanah liat menyeberang sungai, diri sendiri pun sulit selamat, bagaimana bisa membantumu? | 泥菩萨过河 dilanjutkan 自身难保: menyelamatkan diri sendiri saja sulit. | wǒ zìjǐ dōu méi qián, shì ní púsà guò hé, zìshēn nán bǎo, zěnme bāng nǐ?
他的生意越做越好，真是芝麻开花——___。 | 节节高 {jiéjié gāo} | 一场空 {yì chǎng kōng} / 自身难保 {zìshēn nán bǎo} | Usahanya makin lama makin maju, ibarat wijen berbunga: makin lama makin tinggi. | 芝麻开花 dilanjutkan 节节高: terus meningkat sedikit demi sedikit. | tā de shēngyi yuè zuò yuè hǎo, zhēn shì zhīma kāi huā, jiéjié gāo.
? | 骗子就像老鼠过街——人人喊打。 {piànzi jiù xiàng lǎoshǔ guò jiē, rénrén hǎn dǎ.} | 骗子就像老鼠过街——节节高。 {piànzi jiù xiàng lǎoshǔ guò jiē, jiéjié gāo.} / 骗子就像老鼠过街——一清二白。 {piànzi jiù xiàng lǎoshǔ guò jiē, yì qīng èr bái.} | Penipu itu seperti tikus menyeberang jalan: semua orang ingin memukulnya. | 老鼠过街 dilanjutkan 人人喊打: dibenci dan diusir semua orang. | piànzi jiù xiàng lǎoshǔ guò jiē, rénrén hǎn dǎ.
? | 这件事跟他没关系，他是小葱拌豆腐——一清二白。 {zhè jiàn shì gēn tā méi guānxi, tā shì xiǎocōng bàn dòufu, yì qīng èr bái.} | 这件事跟他没关系，他是小葱拌豆腐——一场空。 {zhè jiàn shì gēn tā méi guānxi, tā shì xiǎocōng bàn dòufu, yì chǎng kōng.} / 这件事跟他没关系，他是小葱拌豆腐——有苦说不出。 {zhè jiàn shì gēn tā méi guānxi, tā shì xiǎocōng bàn dòufu, yǒu kǔ shuō bu chū.} | Urusan ini tak ada hubungannya dengan dia; ibarat daun bawang dicampur tahu, dia bersih tanpa noda. | 小葱拌豆腐 (hijau dan putih) dilanjutkan 一清二白: jelas dan bersih dari kesalahan. | zhè jiàn shì gēn tā méi guānxi, tā shì xiǎocōng bàn dòufu, yì qīng èr bái.`,
  },
};

export default data;
