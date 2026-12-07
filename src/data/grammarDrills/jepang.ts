import type { DrillFile } from "./parse";

/** Topik tambahan A1–A2 dan latihan tata bahasa bahasa Jepang. */
const data: DrillFile = {
  topics: [
    {
      unit: "angka",
      title: "Penggolong: 〜つ, 〜人, 〜枚, 〜本",
      body: "Bahasa Jepang memakai penggolong setelah angka, mirip 'buah', 'orang', 'lembar', dan 'batang' dalam bahasa Indonesia. 〜つ untuk benda umum, 〜人 untuk orang, 〜枚 untuk benda tipis, dan 〜本 untuk benda panjang. Jumlah biasanya ditaruh setelah benda dan partikelnya: りんごを二つ, bukan 二つりんご. Jebakannya, satu dan dua orang dibaca khusus: 一人 (hitori) dan 二人 (futari).",
      examples: `
みかんを三つください。 | mikan o mittsu kudasai. | Tolong jeruknya tiga buah.
兄弟は二人います。 | kyōdai wa futari imasu. | Saya punya dua saudara.
切手を十枚買いました。 | kitte o jū-mai kaimashita. | Saya membeli sepuluh lembar perangko.`,
    },
    {
      unit: "keluarga",
      title: "Kepemilikan: 〜の",
      body: "Partikel の menghubungkan dua kata benda: pemilik di depan, yang dimiliki di belakang. Urutannya kebalikan dari bahasa Indonesia: 私の母 berarti 'ibu saya'. の juga dipakai untuk keterangan, misalnya 日本語の先生 (guru bahasa Jepang). Jebakannya, の tidak boleh dihilangkan seperti 私母, dan urutannya tidak boleh dibalik.",
      examples: `
これは姉のかばんです。 | kore wa ane no kaban desu. | Ini tas kakak perempuan saya.
私の父は医者です。 | watashi no chichi wa isha desu. | Ayah saya dokter.
田中さんのお母さんは日本語の先生です。 | Tanaka-san no okāsan wa nihongo no sensei desu. | Ibu Tanaka-san adalah guru bahasa Jepang.`,
    },
    {
      unit: "makan",
      title: "Tempat kegiatan dan alat: で",
      body: "Bahasa Indonesia memakai 'di' untuk semua tempat, tetapi bahasa Jepang membedakannya. Tempat terjadinya kegiatan seperti makan dan belajar ditandai で, sedangkan に dipakai untuk tujuan dan tempat benda berada. で juga berarti 'dengan' untuk alat: 箸で食べます. Jebakan yang umum adalah menulis レストランに食べます karena terpengaruh kata 'di'.",
      examples: `
食堂で昼ご飯を食べます。 | shokudō de hirugohan o tabemasu. | Saya makan siang di kantin.
箸でラーメンを食べます。 | hashi de rāmen o tabemasu. | Saya makan ramen dengan sumpit.
家でコーヒーを飲みました。 | ie de kōhī o nomimashita. | Saya minum kopi di rumah.`,
    },
    {
      unit: "waktu",
      title: "Jam dan hari: 〜時, 〜曜日, dan に",
      body: "Jam disebut dengan angka + 時 (ji), setengah dengan 半 (han), dan hari dengan 〜曜日 (yōbi). 半 ditaruh setelah jam yang sudah lewat, jadi 'setengah empat' adalah 三時半, bukan 四時半. Waktu yang jelas seperti jam dan hari diberi に, tetapi kata relatif seperti 今日, 明日, dan 毎日 tidak. Perhatikan juga bacaan khusus 四時 (yo-ji), 七時 (shichi-ji), dan 九時 (ku-ji).",
      examples: `
今、九時半です。 | ima, ku-ji han desu. | Sekarang jam setengah sepuluh.
土曜日に友達に会います。 | doyōbi ni tomodachi ni aimasu. | Hari Sabtu saya bertemu teman.
明日、七時に起きます。 | ashita, shichi-ji ni okimasu. | Besok saya bangun jam tujuh.`,
    },
    {
      unit: "arah",
      title: "Keberadaan: あります dan います",
      body: "'Ada' punya dua kata kerja: あります untuk benda dan tumbuhan, います untuk manusia dan hewan. Tempatnya ditandai に, dengan pola tempat に benda が あります. Letak yang lebih rinci memakai kata benda + の + 上, 下, 前, 後ろ, atau 中, misalnya 机の上 (di atas meja). Jebakannya, pelajar sering memakai あります untuk orang, atau で untuk tempat karena terpengaruh kata 'di'.",
      examples: `
駅の前に銀行があります。 | eki no mae ni ginkō ga arimasu. | Di depan stasiun ada bank.
公園に子供がいます。 | kōen ni kodomo ga imasu. | Ada anak-anak di taman.
トイレは二階にあります。 | toire wa ni-kai ni arimasu. | Toiletnya ada di lantai dua.`,
    },
    {
      unit: "belanja",
      title: "Kata tunjuk: これ, この, ここ",
      body: "Kata tunjuk punya tiga jarak: こ- dekat pembicara, そ- dekat lawan bicara, あ- jauh dari keduanya, dan ど- untuk bertanya. これ/それ/あれ berdiri sendiri, この/その/あの harus diikuti kata benda, dan ここ/そこ/あそこ menunjuk tempat. Jebakannya, bahasa Indonesia memakai 'ini' untuk semuanya, sehingga pelajar sering menulis これ本 atau このをください.",
      examples: `
これはいくらですか？ | kore wa ikura desu ka? | Yang ini berapa harganya?
そのシャツを見せてください。 | sono shatsu o misete kudasai. | Tolong perlihatkan kemeja itu.
レジはあそこです。 | reji wa asoko desu. | Kasirnya di sana.`,
    },
    {
      unit: "cuaca",
      title: "Kata sifat-い dan kata sifat-な",
      body: "Ada dua jenis kata sifat. Kata sifat-い (暑い, 寒い) langsung menempel pada kata benda, dan negatifnya mengganti い dengan くない: 暑くないです. Kata sifat-な (静か, 元気) memakai な sebelum kata benda, dan negatifnya じゃないです. Jebakannya, きれい adalah kata sifat-な walaupun berakhiran い, dan いい punya negatif tidak beraturan よくない.",
      examples: `
今日はとても暑いです。 | kyō wa totemo atsui desu. | Hari ini sangat panas.
ここは静かな町です。 | koko wa shizuka na machi desu. | Ini kota yang tenang.
今日は寒くないです。 | kyō wa samukunai desu. | Hari ini tidak dingin.`,
    },
    {
      unit: "hobi",
      title: "Suka dan ingin: 好き dan 〜たい",
      body: "好き (suka) adalah kata sifat-な, bukan kata kerja, jadi yang disukai ditandai が dan kalimatnya ditutup です: 音楽が好きです. Untuk kegiatan, kata kerjanya dijadikan benda dulu dengan bentuk kamus + の: 泳ぐのが好きです. 'Ingin melakukan' dibuat dengan mengganti ます menjadi たい (行きたいです), dan bentuk ini berubah seperti kata sifat-い: 行きたくないです. Jebakan yang umum adalah 好きます karena 'suka' terasa seperti kata kerja.",
      examples: `
私はサッカーが好きです。 | watashi wa sakkā ga suki desu. | Saya suka sepak bola.
週末は海に行きたいです。 | shūmatsu wa umi ni ikitai desu. | Akhir pekan ini saya ingin pergi ke laut.
今日は何もしたくないです。 | kyō wa nani mo shitakunai desu. | Hari ini saya tidak ingin melakukan apa-apa.`,
    },
  ],
  drills: {
    "Kata kerja selalu di akhir": `
? | 私はパンを食べます。 {watashi wa pan o tabemasu.} | 私は食べますパンを。 {watashi wa tabemasu pan o.} / 食べます私はパンを。 {tabemasu watashi wa pan o.} | Saya makan roti. | Kata kerja selalu di akhir kalimat; objek dengan を datang sebelumnya. | watashi wa pan o tabemasu.
? | 妹は学校に行きます。 {imōto wa gakkō ni ikimasu.} | 妹は行きます学校に。 {imōto wa ikimasu gakkō ni.} / 妹は学校行きますに。 {imōto wa gakkō ikimasu ni.} | Adik perempuan saya pergi ke sekolah. | Tujuan dengan に datang sebelum kata kerja, dan partikel selalu menempel di belakang katanya. | imōto wa gakkō ni ikimasu.
父は毎朝___。 | 新聞を読みます {shinbun o yomimasu} | 読みます新聞を {yomimasu shinbun o} / 読みます新聞 {yomimasu shinbun} | Ayah saya membaca koran setiap pagi. | Urutannya objek + を lalu kata kerja, kebalikan dari 'membaca koran'. | chichi wa maiasa shinbun o yomimasu.
私は友達と___。 | 映画を見ます {eiga o mimasu} | 見ます映画を {mimasu eiga o} / 映画見ますを {eiga mimasu o} | Saya menonton film dengan teman. | Kata kerja ditaruh paling akhir, dan を menempel langsung setelah objeknya. | watashi wa tomodachi to eiga o mimasu.
兄は___。 | 部屋で寝ます {heya de nemasu} | 寝ます部屋で {nemasu heya de} / 部屋寝ますで {heya nemasu de} | Kakak laki-laki saya tidur di kamar. | Keterangan tempat dengan で datang sebelum kata kerja, bukan sesudahnya. | ani wa heya de nemasu.
? | 母は台所で料理を作ります。 {haha wa daidokoro de ryōri o tsukurimasu.} | 母は作ります料理を台所で。 {haha wa tsukurimasu ryōri o daidokoro de.} / 母は台所で作ります料理を。 {haha wa daidokoro de tsukurimasu ryōri o.} | Ibu saya memasak di dapur. | Semua keterangan dan objek datang lebih dulu; kata kerja menutup kalimat. | haha wa daidokoro de ryōri o tsukurimasu.`,

    "Partikel menandai fungsi kata": `
毎朝、コーヒー___飲みます。 | を {o} | に {ni} / が {ga} | Setiap pagi saya minum kopi. | Objek langsung dari kata kerja seperti 飲む ditandai を. | maiasa, kōhī o nomimasu.
来週、大阪___行きます。 | に {ni} | を {o} / と {to} | Minggu depan saya pergi ke Osaka. | Tujuan gerak ('ke') ditandai に; と berarti 'bersama'. | raishū, Ōsaka ni ikimasu.
週末、姉___買い物をします。 | と {to} | を {o} / で {de} | Akhir pekan ini saya berbelanja bersama kakak perempuan. | Orang yang ikut melakukan kegiatan ditandai と, bukan で walaupun artinya 'dengan'. | shūmatsu, ane to kaimono o shimasu.
私___インドネシア人です。 | は {wa} | を {o} / と {to} | Saya orang Indonesia. | Topik kalimat ditandai は, yang dalam fungsi ini dibaca wa. | watashi wa Indoneshiajin desu.
? | 友達に手紙を書きます。 {tomodachi ni tegami o kakimasu.} | 友達を手紙に書きます。 {tomodachi o tegami ni kakimasu.} / 友達に手紙に書きます。 {tomodachi ni tegami ni kakimasu.} | Saya menulis surat kepada teman. | Penerima ditandai に, sedangkan benda yang ditulis ditandai を. | tomodachi ni tegami o kakimasu.
? | 毎晩、本を読みます。 {maiban, hon o yomimasu.} | 毎晩、本に読みます。 {maiban, hon ni yomimasu.} / 毎晩、本が読みます。 {maiban, hon ga yomimasu.} | Setiap malam saya membaca buku. | Benda yang dibaca adalah objek, jadi ditandai を. | maiban, hon o yomimasu.`,

    "Bentuk sopan です dan ます": `
私は毎日日本語を勉強___。 | します {shimasu} | です {desu} / しますです {shimasu desu} | Saya belajar bahasa Jepang setiap hari. | Kata kerja sopan berakhiran ます; です tidak ditambahkan lagi setelah ます. | watashi wa mainichi nihongo o benkyō shimasu.
山田さんは先生___。 | です {desu} | ます {masu} / します {shimasu} | Yamada-san seorang guru. | Kata benda sebagai predikat diakhiri です; ます hanya untuk kata kerja. | Yamada-san wa sensei desu.
明日、図書館に行き___。 | ます {masu} | です {desu} / る {ru} | Besok saya akan pergi ke perpustakaan. | Bentuk sopan kata kerja adalah batang kata kerja + ます: 行き + ます. | ashita, toshokan ni ikimasu.
私は肉を食べ___。 | ません {masen} | ますない {masu nai} / なくます {nakumasu} | Saya tidak makan daging. | Negatif sopan dibuat dengan mengganti ます menjadi ません. | watashi wa niku o tabemasen.
? | これはりんごです。 {kore wa ringo desu.} | これはりんごます。 {kore wa ringo masu.} / これはりんごだです。 {kore wa ringo da desu.} | Ini apel. | Kata benda cukup diikuti です; だ dan です tidak dipakai bersamaan. | kore wa ringo desu.
? | 夜、テレビを見ます。 {yoru, terebi o mimasu.} | 夜、テレビを見るです。 {yoru, terebi o miru desu.} / 夜、テレビを見ますです。 {yoru, terebi o mimasu desu.} | Malam hari saya menonton TV. | Bentuk sopan kata kerja adalah ます, bukan bentuk kamus + です. | yoru, terebi o mimasu.`,

    "Pertanyaan cukup ditambah か": `
? | 田中さんは学生ですか？ {Tanaka-san wa gakusei desu ka?} | か田中さんは学生です？ {ka Tanaka-san wa gakusei desu?} / 田中さんはか学生です？ {Tanaka-san wa ka gakusei desu?} | Apakah Tanaka-san seorang pelajar? | か selalu di akhir kalimat, tidak di awal seperti kata 'apakah'. | Tanaka-san wa gakusei desu ka?
日本語を話します___？ | か {ka} | を {o} / が {ga} | Apakah Anda berbicara bahasa Jepang? | Kalimat tanya sopan cukup ditutup か setelah ます. | nihongo o hanashimasu ka?
駅は___ですか？ | どこ {doko} | どこか {dokoka} / どこに {doko ni} | Di mana stasiunnya? | Kata tanya tetap di posisi jawabannya; どこか berarti 'suatu tempat'. | eki wa doko desu ka?
? | 何を食べますか？ {nani o tabemasu ka?} | 何か食べますか？ {nanika tabemasu ka?} / か何を食べます？ {ka nani o tabemasu?} | Anda makan apa? | 何か berarti 'sesuatu'; penanda tanya か ditaruh di akhir kalimat. | nani o tabemasu ka?
毎日、運動します___？ | か {ka} | ですか {desu ka} / かです {ka desu} | Apakah Anda berolahraga setiap hari? | Setelah bentuk ます langsung tambahkan か, tanpa です. | mainichi, undō shimasu ka?
この本はいくら___？ | ですか {desu ka} | か {ka} / ますか {masu ka} | Berapa harga buku ini? | Kata tanya いくら perlu です sebelum か; いくらか berarti 'sedikit'. | kono hon wa ikura desu ka?`,

    "Subjek sering dihilangkan": `
? | 学生がたくさんいます。 {gakusei ga takusan imasu.} | 学生学生がたくさんいます。 {gakusei gakusei ga takusan imasu.} / たくさん学生学生がいます。 {takusan gakusei gakusei ga imasu.} | Ada banyak pelajar. | Kata benda tidak diulang untuk jamak; banyaknya cukup ditunjukkan たくさん. | gakusei ga takusan imasu.
? | 昨日、本を買いました。 {kinō, hon o kaimashita.} | 昨日、一の本を買いました。 {kinō, ichi no hon o kaimashita.} / 昨日、本本を買いました。 {kinō, honhon o kaimashita.} | Kemarin saya membeli sebuah buku. | Tidak ada kata sandang 'sebuah', dan jamak tidak dibuat dengan mengulang kata. | kinō, hon o kaimashita.
「コーヒーを飲みますか？」「はい、___。」 | 飲みます {nomimasu} | 飲みますか {nomimasu ka} / 飲みません {nomimasen} | "Apakah Anda minum kopi?" "Ya, saya minum." | Jawaban cukup mengulang kata kerja; 'saya' dan 'kopi' tidak perlu disebut lagi. | "kōhī o nomimasu ka?" "hai, nomimasu."
机の上に___があります。 | 本 {hon} | 本たち {hontachi} / 本ら {honra} | Di atas meja ada buku-buku. | Kata benda tidak berubah untuk jamak; akhiran たち hanya untuk orang. | tsukue no ue ni hon ga arimasu.
? | 先生は明日学校に来ますか？ {sensei wa ashita gakkō ni kimasu ka?} | あなたは明日学校に来ますか？ {anata wa ashita gakkō ni kimasu ka?} / あなた先生は明日学校に来ますか？ {anata sensei wa ashita gakkō ni kimasu ka?} | (Kepada guru) Apakah Bapak besok datang ke sekolah? | Lawan bicara dipanggil dengan jabatan atau nama; あなた terdengar kurang sopan. | sensei wa ashita gakkō ni kimasu ka?
これは___です。 | ペン {pen} | 一つペン {hitotsu pen} / ペンペン {pen pen} | Ini sebuah pena. | Bahasa Jepang tidak punya kata sandang, jadi 'sebuah' tidak diterjemahkan. | kore wa pen desu.`,

    "Penggolong: 〜つ, 〜人, 〜枚, 〜本": `
りんごを___ください。 | 二つ {futatsu} | 二人 {futari} / 二枚 {ni-mai} | Tolong apelnya dua buah. | Benda umum seperti buah dihitung dengan 〜つ. | ringo o futatsu kudasai.
教室に学生が___います。 | 三人 {san-nin} | 三つ {mittsu} / 三本 {san-bon} | Ada tiga pelajar di kelas. | Orang dihitung dengan 〜人. | kyōshitsu ni gakusei ga san-nin imasu.
写真を___撮りました。 | 五枚 {go-mai} | 五本 {go-hon} / 五人 {go-nin} | Saya mengambil lima foto. | Benda tipis dan datar seperti foto, kertas, dan tiket dihitung dengan 〜枚. | shashin o go-mai torimashita.
ビールを___お願いします。 | 二本 {ni-hon} | 二枚 {ni-mai} / 二人 {futari} | Tolong birnya dua botol. | Benda panjang seperti botol, pena, dan payung dihitung dengan 〜本. | bīru o ni-hon o-negai shimasu.
? | 家族は四人です。 {kazoku wa yo-nin desu.} | 家族は四つです。 {kazoku wa yottsu desu.} / 家族は四枚です。 {kazoku wa yon-mai desu.} | Keluarga saya ada empat orang. | Anggota keluarga adalah orang, jadi dihitung dengan 〜人; 四人 dibaca yo-nin. | kazoku wa yo-nin desu.
? | 友達が一人来ました。 {tomodachi ga hitori kimashita.} | 友達が一人の来ました。 {tomodachi ga hitori no kimashita.} / 一人が友達来ました。 {hitori ga tomodachi kimashita.} | Seorang teman datang. | Jumlah biasanya ditaruh setelah benda dan partikelnya, langsung sebelum kata kerja. | tomodachi ga hitori kimashita.`,

    "Kepemilikan: 〜の": `
これは兄___車です。 | の {no} | は {wa} / を {o} | Ini mobil kakak laki-laki saya. | の menghubungkan pemilik dengan benda miliknya. | kore wa ani no kuruma desu.
ここは祖母___家です。 | の {no} | に {ni} / と {to} | Ini rumah nenek saya. | Pola pemilik + の + benda: 'nenek' ditaruh di depan, kebalikan dari bahasa Indonesia. | koko wa sobo no ie desu.
? | 私の母は料理が上手です。 {watashi no haha wa ryōri ga jōzu desu.} | 母の私は料理が上手です。 {haha no watashi wa ryōri ga jōzu desu.} / 私母は料理が上手です。 {watashi haha wa ryōri ga jōzu desu.} | Ibu saya pandai memasak. | Pemilik (私) di depan の dan yang dimiliki di belakang; の tidak boleh hilang. | watashi no haha wa ryōri ga jōzu desu.
? | これは私の姉の子供です。 {kore wa watashi no ane no kodomo desu.} | これは私姉の子供です。 {kore wa watashi ane no kodomo desu.} / これは私の子供の姉です。 {kore wa watashi no kodomo no ane desu.} | Ini anak kakak perempuan saya. | の bisa berantai dan dibaca dari depan: 私の姉 lalu 姉の子供. | kore wa watashi no ane no kodomo desu.
あれは誰___かばんですか？ | の {no} | は {wa} / が {ga} | Itu tas siapa? | 'Milik siapa' adalah 誰の, lalu kata bendanya menyusul. | are wa dare no kaban desu ka?
父は英語___先生です。 | の {no} | を {o} / と {to} | Ayah saya guru bahasa Inggris. | の juga menghubungkan keterangan dengan kata benda: 英語の先生 berarti guru bahasa Inggris. | chichi wa eigo no sensei desu.`,

    "Tempat kegiatan dan alat: で": `
駅の前のカフェ___ケーキを食べました。 | で {de} | に {ni} / を {o} | Saya makan kue di kafe depan stasiun. | Tempat terjadinya kegiatan ditandai で, bukan に walaupun artinya 'di'. | eki no mae no kafe de kēki o tabemashita.
スプーン___カレーを食べます。 | で {de} | と {to} / に {ni} | Saya makan kari dengan sendok. | Alat yang dipakai ditandai で; と berarti 'bersama' orang. | supūn de karē o tabemasu.
父はいつも家___朝ご飯を食べます。 | で {de} | に {ni} / へ {e} | Ayah selalu sarapan di rumah. | Makan adalah kegiatan, jadi tempatnya ditandai で. | chichi wa itsumo ie de asagohan o tabemasu.
昼休みにレストラン___行きます。 | に {ni} | で {de} / を {o} | Saat istirahat siang saya pergi ke restoran. | Tujuan gerak memakai に; で hanya untuk tempat kegiatan. | hiruyasumi ni resutoran ni ikimasu.
? | 私たちはホテルで夕ご飯を食べました。 {watashitachi wa hoteru de yūgohan o tabemashita.} | 私たちはホテルに夕ご飯を食べました。 {watashitachi wa hoteru ni yūgohan o tabemashita.} / 私たちはホテルを夕ご飯を食べました。 {watashitachi wa hoteru o yūgohan o tabemashita.} | Kami makan malam di hotel. | 'Di' untuk tempat kegiatan seperti makan menjadi で. | watashitachi wa hoteru de yūgohan o tabemashita.
? | 日本では箸でご飯を食べます。 {Nihon de wa hashi de gohan o tabemasu.} | 日本では箸にご飯を食べます。 {Nihon de wa hashi ni gohan o tabemasu.} / 日本では箸をご飯を食べます。 {Nihon de wa hashi o gohan o tabemasu.} | Di Jepang orang makan nasi dengan sumpit. | Alat untuk melakukan sesuatu ditandai で. | Nihon de wa hashi de gohan o tabemasu.`,

    "Jam dan hari: 〜時, 〜曜日, dan に": `
毎朝六時___起きます。 | に {ni} | で {de} / を {o} | Setiap pagi saya bangun jam enam. | Jam yang jelas ditandai に. | maiasa roku-ji ni okimasu.
? | 明日、銀行に行きます。 {ashita, ginkō ni ikimasu.} | 明日に、銀行に行きます。 {ashita ni, ginkō ni ikimasu.} / 明日で、銀行に行きます。 {ashita de, ginkō ni ikimasu.} | Besok saya pergi ke bank. | Kata waktu relatif seperti 明日, 今日, dan 毎日 tidak diberi に. | ashita, ginkō ni ikimasu.
授業は___に始まります。 | 三時半 {san-ji han} | 半三時 {han san-ji} / 四時半 {yo-ji han} | Pelajarannya mulai jam setengah empat. | 半 ditaruh setelah jam yang sudah lewat: setengah empat (3.30) adalah 三時半. | jugyō wa san-ji han ni hajimarimasu.
今、___です。 | よじ {yo-ji} | よんじ {yon-ji} / しじ {shi-ji} | Sekarang jam empat. | 四時 dibaca よじ (yo-ji), bukan よんじ atau しじ. | ima, yo-ji desu.
? | 毎日、八時に家を出ます。 {mainichi, hachi-ji ni ie o demasu.} | 毎日に、八時に家を出ます。 {mainichi ni, hachi-ji ni ie o demasu.} / 毎日、八時で家を出ます。 {mainichi, hachi-ji de ie o demasu.} | Setiap hari saya berangkat dari rumah jam delapan. | 毎日 tidak diberi に, tetapi jam yang jelas seperti 八時 diberi に. | mainichi, hachi-ji ni ie o demasu.
毎週金曜日___テニスをします。 | に {ni} | で {de} / を {o} | Setiap hari Jumat saya bermain tenis. | Nama hari (〜曜日) termasuk waktu yang jelas, jadi ditandai に. | maishū kin'yōbi ni tenisu o shimasu.`,

    "Keberadaan: あります dan います": `
公園に犬が___。 | います {imasu} | あります {arimasu} / です {desu} | Ada anjing di taman. | Manusia dan hewan memakai います; あります untuk benda. | kōen ni inu ga imasu.
棚の上に辞書が___。 | あります {arimasu} | います {imasu} / です {desu} | Ada kamus di atas rak. | Benda mati memakai あります. | tana no ue ni jisho ga arimasu.
郵便局は銀行の隣___あります。 | に {ni} | で {de} / を {o} | Kantor pos ada di sebelah bank. | Tempat keberadaan ditandai に, bukan で. | yūbinkyoku wa ginkō no tonari ni arimasu.
? | 椅子の下にかばんがあります。 {isu no shita ni kaban ga arimasu.} | 下の椅子にかばんがあります。 {shita no isu ni kaban ga arimasu.} / 椅子の下でかばんがあります。 {isu no shita de kaban ga arimasu.} | Ada tas di bawah kursi. | Letak ditulis benda + の + 下, kebalikan dari 'bawah kursi', dan ditandai に. | isu no shita ni kaban ga arimasu.
? | 家に父がいます。 {ie ni chichi ga imasu.} | 家に父があります。 {ie ni chichi ga arimasu.} / 家で父がいます。 {ie de chichi ga imasu.} | Ayah ada di rumah. | Orang memakai います, dan tempat keberadaannya ditandai に. | ie ni chichi ga imasu.
田中さんは今どこに___か？ | います {imasu} | あります {arimasu} / です {desu} | Tanaka-san sekarang ada di mana? | Menanyakan keberadaan orang memakai どこにいますか. | Tanaka-san wa ima doko ni imasu ka?`,

    "Kata tunjuk: これ, この, ここ": `
___かばんはいくらですか？ | この {kono} | これ {kore} / ここ {koko} | Tas ini berapa harganya? | Sebelum kata benda pakai この; これ berdiri sendiri. | kono kaban wa ikura desu ka?
すみません、___は何ですか？ | それ {sore} | その {sono} / そこ {soko} | Permisi, benda yang Anda pegang itu apa? | それ berdiri sendiri dan menunjuk benda di dekat lawan bicara. | sumimasen, sore wa nan desu ka?
「トイレはどこですか？」「___です。」 | あそこ {asoko} | あの {ano} / どこ {doko} | "Toiletnya di mana?" "Di sana." | Tempat ditunjuk dengan ここ, そこ, atau あそこ; あの harus diikuti kata benda. | "toire wa doko desu ka?" "asoko desu."
___本を買いますか？ | どの {dono} | どれ {dore} / どこ {doko} | Buku yang mana yang akan Anda beli? | Kata tanya sebelum kata benda adalah どの; どれ berdiri sendiri. | dono hon o kaimasu ka?
? | あの店は安いです。 {ano mise wa yasui desu.} | あれ店は安いです。 {are mise wa yasui desu.} / あそこ店は安いです。 {asoko mise wa yasui desu.} | Toko yang di sana itu murah. | あの langsung diikuti kata benda; あれ dan あそこ tidak bisa. | ano mise wa yasui desu.
? | これをください。 {kore o kudasai.} | このをください。 {kono o kudasai.} / ここをください。 {koko o kudasai.} | Saya minta yang ini. | Tanpa kata benda, pakai これ; この selalu butuh kata benda sesudahnya. | kore o kudasai.`,

    "Kata sifat-い dan kata sifat-な": `
今日は___日ですね。 | 暑い {atsui} | 暑いな {atsui na} / 暑の {atsu no} | Hari ini hari yang panas, ya. | Kata sifat-い langsung menempel pada kata benda tanpa な. | kyō wa atsui hi desu ne.
この公園はとても___です。 | きれい {kirei} | きれいな {kirei na} / きれいの {kirei no} | Taman ini sangat indah. | Sebelum です, kata sifat-な dipakai tanpa な. | kono kōen wa totemo kirei desu.
今日は風が___ないです。 | 強く {tsuyoku} | 強い {tsuyoi} / 強くて {tsuyokute} | Hari ini anginnya tidak kencang. | Negatif kata sifat-い: い diganti く, lalu ditambah ないです. | kyō wa kaze ga tsuyokunai desu.
この町は___じゃないです。 | にぎやか {nigiyaka} | にぎやかく {nigiyakaku} / にぎやかな {nigiyaka na} | Kota ini tidak ramai. | Kata sifat-な langsung diikuti じゃないです, tanpa な dan tanpa く. | kono machi wa nigiyaka ja nai desu.
? | 今日は天気がよくないです。 {kyō wa tenki ga yokunai desu.} | 今日は天気がいくないです。 {kyō wa tenki ga ikunai desu.} / 今日は天気がいいじゃないです。 {kyō wa tenki ga ii ja nai desu.} | Hari ini cuacanya tidak bagus. | いい tidak beraturan: bentuk negatifnya よくない. | kyō wa tenki ga yokunai desu.
? | きれいな花ですね。 {kirei na hana desu ne.} | きれい花ですね。 {kirei hana desu ne.} / きれいの花ですね。 {kirei no hana desu ne.} | Bunga yang cantik, ya. | きれい adalah kata sifat-な walau berakhiran い, jadi perlu な sebelum kata benda. | kirei na hana desu ne.`,

    "Suka dan ingin: 好き dan 〜たい": `
? | 私は日本の歌が好きです。 {watashi wa Nihon no uta ga suki desu.} | 私は日本の歌を好きます。 {watashi wa Nihon no uta o sukimasu.} / 私は日本の歌が好きます。 {watashi wa Nihon no uta ga sukimasu.} | Saya suka lagu Jepang. | 好き adalah kata sifat, bukan kata kerja: pakai が dan です, bukan 好きます. | watashi wa Nihon no uta ga suki desu.
私はコーヒーがあまり好き___ないです。 | じゃ {ja} | く {ku} / たく {taku} | Saya kurang suka kopi. | 好き adalah kata sifat-な, jadi negatifnya じゃない, bukan くない. | watashi wa kōhī ga amari suki ja nai desu.
夏休みに日本へ行き___です。 | たい {tai} | たく {taku} / ます {masu} | Saya ingin pergi ke Jepang saat libur musim panas. | 'Ingin' dibuat dengan mengganti ます menjadi たい, lalu ditambah です. | natsuyasumi ni Nihon e ikitai desu.
雨ですから、今日は出かけ___ないです。 | たく {taku} | たい {tai} / ます {masu} | Karena hujan, hari ini saya tidak ingin keluar. | たい berubah seperti kata sifat-い, jadi negatifnya たくない. | ame desu kara, kyō wa dekaketakunai desu.
何が___ですか？ | 食べたい {tabetai} | 食べますたい {tabemasu tai} / 食べるたい {taberu tai} | Anda ingin makan apa? | たい menempel pada batang kata kerja (bentuk ます tanpa ます): 食べ + たい. | nani ga tabetai desu ka?
? | 私は踊るのが好きです。 {watashi wa odoru no ga suki desu.} | 私は踊るが好きです。 {watashi wa odoru ga suki desu.} / 私は踊りますが好きです。 {watashi wa odorimasu ga suki desu.} | Saya suka menari. | Kegiatan yang disukai dijadikan kata benda dulu: bentuk kamus + の. | watashi wa odoru no ga suki desu.`,

    "Bentuk lampau ました dan かった": `
先週、京都でお寺を見___。 | ました {mashita} | ます {masu} / まして {mashite} | Minggu lalu saya melihat kuil di Kyoto. | Kejadian lampau dalam bentuk sopan: ます menjadi ました. | senshū, Kyōto de o-tera o mimashita.
昨日のテストは___。 | 難しかったです {muzukashikatta desu} | 難しいでした {muzukashii deshita} / 難しかったでした {muzukashikatta deshita} | Ujian kemarin sulit. | Kata sifat-い lampau: い diganti かった lalu ditambah です; 〜いでした salah. | kinō no tesuto wa muzukashikatta desu.
昨日は雨___。 | でした {deshita} | かったです {katta desu} / ました {mashita} | Kemarin hujan. | Kata benda lampau: です menjadi でした. | kinō wa ame deshita.
朝ご飯を食べ___でした。 | ません {masen} | ました {mashita} / ない {nai} | Tadi pagi saya tidak sarapan. | Negatif lampau sopan dibuat dari ません + でした. | asagohan o tabemasen deshita.
? | 部屋は静かでした。 {heya wa shizuka deshita.} | 部屋は静かかったです。 {heya wa shizukakatta desu.} / 部屋は静かったです。 {heya wa shizukatta desu.} | Kamarnya (waktu itu) tenang. | 静か adalah kata sifat-な, jadi lampaunya でした seperti kata benda. | heya wa shizuka deshita.
? | パーティーは楽しくなかったです。 {pātī wa tanoshikunakatta desu.} | パーティーは楽しいじゃなかったです。 {pātī wa tanoshii ja nakatta desu.} / パーティーは楽しかったじゃないです。 {pātī wa tanoshikatta ja nai desu.} | Pestanya tidak menyenangkan. | Negatif lampau kata sifat-い: い diganti くなかった. | pātī wa tanoshikunakatta desu.`,

    "Pernah: 〜たことがあります": `
沖縄に行った___があります。 | こと {koto} | もの {mono} / の {no} | Saya pernah pergi ke Okinawa. | Pola 'pernah' selalu memakai こと: bentuk-た + ことがあります. | Okinawa ni itta koto ga arimasu.
日本の映画を___ことがあります。 | 見た {mita} | 見る {miru} / 見ます {mimasu} | Saya pernah menonton film Jepang. | 'Pernah' memakai bentuk-た; bentuk kamus + ことがある berarti 'kadang-kadang'. | Nihon no eiga o mita koto ga arimasu.
すしを作ったことが___。 | ありません {arimasen} | いません {imasen} / しません {shimasen} | Saya belum pernah membuat sushi. | Negatifnya ことがありません, karena こと adalah benda, bukan makhluk hidup. | sushi o tsukutta koto ga arimasen.
着物を___ことがありますか？ | 着た {kita} | 着った {kitta} / 着ます {kimasu} | Apakah Anda pernah memakai kimono? | 着る adalah kata kerja-る, jadi bentuk-たnya cukup 着た. | kimono o kita koto ga arimasu ka?
? | 日本語で手紙を書いたことがあります。 {nihongo de tegami o kaita koto ga arimasu.} | 日本語で手紙を書きたことがあります。 {nihongo de tegami o kakita koto ga arimasu.} / 日本語で手紙を書いてことがあります。 {nihongo de tegami o kaite koto ga arimasu.} | Saya pernah menulis surat dalam bahasa Jepang. | Bentuk-た dari 書く adalah 書いた (く menjadi いた). | nihongo de tegami o kaita koto ga arimasu.
? | 一度も飛行機に乗ったことがありません。 {ichido mo hikōki ni notta koto ga arimasen.} | 一度も飛行機に乗ったことがあります。 {ichido mo hikōki ni notta koto ga arimasu.} / 一度も飛行機に乗りましたことがありません。 {ichido mo hikōki ni norimashita koto ga arimasen.} | Saya belum pernah sekali pun naik pesawat. | 一度も selalu diikuti bentuk negatif, dan こと didahului bentuk-た biasa. | ichido mo hikōki ni notta koto ga arimasen.`,

    "Masa depan dan rencana: つもり dan 予定": `
来年、日本語の試験を受ける___です。 | つもり {tsumori} | たい {tai} / ます {masu} | Tahun depan saya berniat ikut ujian bahasa Jepang. | Niat pribadi dinyatakan dengan bentuk kamus + つもりです. | rainen, nihongo no shiken o ukeru tsumori desu.
週末は家でゆっくり___つもりです。 | 休む {yasumu} | 休みます {yasumimasu} / 休んで {yasunde} | Akhir pekan saya berniat beristirahat santai di rumah. | つもり didahului bentuk kamus, bukan bentuk ます. | shūmatsu wa ie de yukkuri yasumu tsumori desu.
会議は午後二時に始まる___です。 | 予定 {yotei} | つもり {tsumori} / たい {tai} | Rapatnya dijadwalkan mulai jam dua siang. | Jadwal yang sudah pasti memakai 予定; つもり hanya untuk niat orang. | kaigi wa gogo ni-ji ni hajimaru yotei desu.
明日、友達に___。 | 会います {aimasu} | 会いました {aimashita} / 会った {atta} | Besok saya akan bertemu teman. | Tidak ada bentuk khusus masa depan; bentuk ます sudah berarti 'akan'. | ashita, tomodachi ni aimasu.
? | 来月、引っ越すつもりです。 {raigetsu, hikkosu tsumori desu.} | 来月、引っ越しますつもりです。 {raigetsu, hikkoshimasu tsumori desu.} / 来月、引っ越すのつもりです。 {raigetsu, hikkosu no tsumori desu.} | Bulan depan saya berniat pindah rumah. | Kata kerja bentuk kamus langsung disambung ke つもり, tanpa の. | raigetsu, hikkosu tsumori desu.
? | 電車は八時に到着する予定です。 {densha wa hachi-ji ni tōchaku suru yotei desu.} | 電車は八時に到着する予定ます。 {densha wa hachi-ji ni tōchaku suru yotei masu.} / 電車は八時に到着するの予定です。 {densha wa hachi-ji ni tōchaku suru no yotei desu.} | Keretanya dijadwalkan tiba jam delapan. | 予定 adalah kata benda: bentuk kamus + 予定です, tanpa の. | densha wa hachi-ji ni tōchaku suru yotei desu.`,

    "Perbandingan: より dan いちばん": `
東京は大阪___大きいです。 | より {yori} | から {kara} / ほど {hodo} | Tokyo lebih besar daripada Osaka. | 'Daripada' adalah より setelah pembanding; ほど hanya dipakai dalam kalimat negatif. | Tōkyō wa Ōsaka yori ōkii desu.
家族の中で、父が___背が高いです。 | いちばん {ichiban} | より {yori} / もっと {motto} | Di keluarga saya, ayah yang paling tinggi. | 'Paling' di dalam suatu kelompok (〜の中で) memakai いちばん. | kazoku no naka de, chichi ga ichiban se ga takai desu.
コーヒーと紅茶と___が好きですか？ | どちら {dochira} | どれ {dore} / 何 {nani} | Anda lebih suka kopi atau teh? | Untuk memilih di antara dua hal, kata tanyanya どちら. | kōhī to kōcha to dochira ga suki desu ka?
? | 果物の中でりんごがいちばん好きです。 {kudamono no naka de ringo ga ichiban suki desu.} | 果物の中でりんごがより好きです。 {kudamono no naka de ringo ga yori suki desu.} / 果物の中でりんごよりいちばん好きです。 {kudamono no naka de ringo yori ichiban suki desu.} | Di antara buah-buahan, saya paling suka apel. | Pola 'paling' adalah 〜の中で + いちばん; より hanya untuk dua hal. | kudamono no naka de ringo ga ichiban suki desu.
? | 私の部屋は姉の部屋より広いです。 {watashi no heya wa ane no heya yori hiroi desu.} | 私の部屋より姉の部屋は広いです。 {watashi no heya yori ane no heya wa hiroi desu.} / 私の部屋は広いです姉の部屋より。 {watashi no heya wa hiroi desu ane no heya yori.} | Kamar saya lebih luas daripada kamar kakak perempuan saya. | Pola A は B より + sifat: pembanding dengan より datang sebelum kata sifat. | watashi no heya wa ane no heya yori hiroi desu.
「夏と冬と、どちらが好きですか？」「冬___好きです。」 | のほうが {no hō ga} | より {yori} / いちばん {ichiban} | "Anda lebih suka musim panas atau musim dingin?" "Saya lebih suka musim dingin." | Jawaban untuk pertanyaan どちら memakai 〜のほうが. | "natsu to fuyu to, dochira ga suki desu ka?" "fuyu no hō ga suki desu."`,

    "Pasif dan kausatif-pasif: 〜られる dan 〜させられる": `
電車の中で足を踏ま___。 | れました {remashita} | せました {semashita} / られました {raremashita} | Kaki saya diinjak orang di dalam kereta. | Pasif kata kerja-u: akhiran -u menjadi -areru (踏む menjadi 踏まれる). | densha no naka de ashi o fumaremashita.
弟にケーキを食べ___。 | られた {rareta} | させた {saseta} / れた {reta} | Kue saya dimakan adik (dan saya kesal). | Pasif penderitaan: pelaku ditandai に, dan kata kerja-る menjadi 〜られる. | otōto ni kēki o taberareta.
子供のころ、母に野菜を食べ___。 | させられた {saserareta} | られた {rareta} / させた {saseta} | Waktu kecil, saya dipaksa ibu makan sayur. | 'Dipaksa' memakai kausatif-pasif: 食べる menjadi 食べさせられる. | kodomo no koro, haha ni yasai o tabesaserareta.
上司に遅くまで残業さ___。 | せられた {serareta} | れた {reta} / せた {seta} | Saya dipaksa atasan lembur sampai malam. | Kausatif-pasif dari する adalah させられる. | jōshi ni osoku made zangyō saserareta.
? | 先生にほめられました。 {sensei ni homeraremashita.} | 先生にほめれました。 {sensei ni homeremashita.} / 先生でほめられました。 {sensei de homeraremashita.} | Saya dipuji oleh guru. | Pelaku dalam kalimat pasif ditandai に, dan ほめる menjadi ほめられる. | sensei ni homeraremashita.
? | 隣の人にたばこを吸われて、困りました。 {tonari no hito ni tabako o suwarete, komarimashita.} | 隣の人がたばこを吸わせて、困りました。 {tonari no hito ga tabako o suwasete, komarimashita.} / 隣の人にたばこを吸わられて、困りました。 {tonari no hito ni tabako o suwararete, komarimashita.} | Orang di sebelah merokok, dan saya jadi terganggu. | Pasif penderitaan: 吸う menjadi 吸われる, dengan pelaku ditandai に. | tonari no hito ni tabako o suwarete, komarimashita.`,

    "Keigo: sonkeigo dan kenjōgo": `
先生は何時に___か？ | いらっしゃいます {irasshaimasu} | 参ります {mairimasu} / おります {orimasu} | Jam berapa Bapak Guru datang? | Tindakan orang yang dihormati memakai sonkeigo いらっしゃる; 参る dan おる untuk diri sendiri. | sensei wa nan-ji ni irasshaimasu ka?
では、明日の午後に御社へ___。 | 伺います {ukagaimasu} | いらっしゃいます {irasshaimasu} / 来られます {koraremasu} | Kalau begitu, besok siang saya akan berkunjung ke kantor Anda. | Tindakan sendiri terhadap pihak yang dihormati memakai kenjōgo 伺う. | de wa, ashita no gogo ni onsha e ukagaimasu.
お客様、こちらのケーキを___ください。 | 召し上がって {meshiagatte} | いただいて {itadaite} / 召し上がりて {meshiagarite} | Silakan Bapak/Ibu mencicipi kue ini. | Mempersilakan tamu makan memakai sonkeigo 召し上がる; いただく adalah kenjōgo. | okyakusama, kochira no kēki o meshiagatte kudasai.
先生のお宅でお茶を___。 | いただきました {itadakimashita} | 召し上がりました {meshiagarimashita} / くださいました {kudasaimashita} | Saya minum teh di rumah guru. | Tindakan sendiri (minum) memakai kenjōgo いただく. | sensei no otaku de o-cha o itadakimashita.
? | 部長はもうお帰りになりました。 {buchō wa mō o-kaeri ni narimashita.} | 部長はもうお帰りしました。 {buchō wa mō o-kaeri shimashita.} / 部長はもう帰りいたしました。 {buchō wa mō kaeri itashimashita.} | (Kepada rekan sekantor) Pak kepala bagian sudah pulang. | Sonkeigo memakai お + batang kata kerja + になる; お〜する dan いたす adalah kenjōgo. | buchō wa mō o-kaeri ni narimashita.
? | 私は田中と申します。 {watashi wa Tanaka to mōshimasu.} | 私は田中とおっしゃいます。 {watashi wa Tanaka to osshaimasu.} / 私は田中と申されます。 {watashi wa Tanaka to mōsaremasu.} | Nama saya Tanaka. | Untuk diri sendiri pakai kenjōgo 申す; おっしゃる hanya untuk orang lain. | watashi wa Tanaka to mōshimasu.`,

    "〜わけだ dan 〜わけではない": `
窓が開いている。寒い___だ。 | わけ {wake} | わけでは {wake de wa} / ところ {tokoro} | Jendelanya terbuka. Pantas saja dingin. | わけだ menyimpulkan hal yang masuk akal dari informasi sebelumnya. | mado ga aite iru. samui wake da.
お金があれば幸せという___。 | わけではない {wake de wa nai} | わけだ {wake da} / わけがある {wake ga aru} | Punya uang bukan berarti pasti bahagia. | わけではない menyangkal kesimpulan yang tampak wajar: 'bukan berarti'. | o-kane ga areba shiawase to iu wake de wa nai.
魚が嫌い___わけではありません。 | な {na} | だ {da} / の {no} | Bukan berarti saya tidak suka ikan. | Kata sifat-な memakai な sebelum わけ. | sakana ga kirai na wake de wa arimasen.
会社まで歩いて五分か。家賃が高い___だ。 | わけ {wake} | わけではない {wake de wa nai} / わけがない {wake ga nai} | Lima menit jalan kaki ke kantor? Pantas saja sewanya mahal. | Lokasi yang dekat menjelaskan sewa yang mahal, jadi pakai わけだ. | kaisha made aruite go-fun ka. yachin ga takai wake da.
? | 忙しいわけではありませんが、今日は行きません。 {isogashii wake de wa arimasen ga, kyō wa ikimasen.} | 忙しいなわけではありませんが、今日は行きません。 {isogashii na wake de wa arimasen ga, kyō wa ikimasen.} / 忙しいのわけではありませんが、今日は行きません。 {isogashii no wake de wa arimasen ga, kyō wa ikimasen.} | Bukannya saya sibuk, tetapi hari ini saya tidak pergi. | Kata sifat-い langsung disambung ke わけ, tanpa な atau の. | isogashii wake de wa arimasen ga, kyō wa ikimasen.
? | 安いからといって、品質が悪いわけではない。 {yasui kara to itte, hinshitsu ga warui wake de wa nai.} | 安いからといって、品質が悪いなわけではない。 {yasui kara to itte, hinshitsu ga warui na wake de wa nai.} / 安いからといって、品質が悪いわけだ。 {yasui kara to itte, hinshitsu ga warui wake da.} | Murah bukan berarti kualitasnya jelek. | からといって dipasangkan dengan わけではない untuk menolak kesimpulan yang terlalu cepat. | yasui kara to itte, hinshitsu ga warui wake de wa nai.`,

    "〜ようにする dan 〜ことにする": `
寝る前にスマホを見ない___しています。 | ように {yō ni} | ために {tame ni} / ようで {yō de} | Saya berusaha tidak melihat ponsel sebelum tidur. | Usaha membiasakan sesuatu: bentuk kamus atau ない + ようにしている. | neru mae ni sumaho o minai yō ni shite imasu.
会議は来週の月曜日に行われる___なりました。 | ことに {koto ni} | ように {yō ni} / ことが {koto ga} | Rapatnya diputuskan akan diadakan Senin depan. | Keputusan dari pihak lain atau keadaan memakai ことになる. | kaigi wa raishū no getsuyōbi ni okonawareru koto ni narimashita.
? | なるべく階段を使うようにしています。 {narubeku kaidan o tsukau yō ni shite imasu.} | なるべく階段を使いますようにしています。 {narubeku kaidan o tsukaimasu yō ni shite imasu.} / なるべく階段を使うのようにしています。 {narubeku kaidan o tsukau no yō ni shite imasu.} | Sebisa mungkin saya berusaha naik tangga. | ように didahului bentuk kamus, tanpa ます dan tanpa の. | narubeku kaidan o tsukau yō ni shite imasu.
明日から、甘いものを食べ___ようにします。 | ない {nai} | ません {masen} / なくて {nakute} | Mulai besok saya akan berusaha tidak makan makanan manis. | ように didahului bentuk biasa; negatifnya bentuk ない, bukan ません. | ashita kara, amai mono o tabenai yō ni shimasu.
? | 今年の夏休みは、北海道に行くことにしました。 {kotoshi no natsuyasumi wa, Hokkaidō ni iku koto ni shimashita.} | 今年の夏休みは、北海道に行きますことにしました。 {kotoshi no natsuyasumi wa, Hokkaidō ni ikimasu koto ni shimashita.} / 今年の夏休みは、北海道に行くのことにしました。 {kotoshi no natsuyasumi wa, Hokkaidō ni iku no koto ni shimashita.} | Saya memutuskan pergi ke Hokkaido saat libur musim panas tahun ini. | Keputusan sendiri: bentuk kamus + ことにする, tanpa ます dan tanpa の. | kotoshi no natsuyasumi wa, Hokkaidō ni iku koto ni shimashita.
父と相談して、大学院に進む___。 | ことにしました {koto ni shimashita} | ようにしました {yō ni shimashita} / ようになりました {yō ni narimashita} | Setelah berdiskusi dengan ayah, saya memutuskan melanjutkan ke S2. | Keputusan sendiri yang dibuat sekali memakai ことにする; ように untuk usaha atau perubahan kebiasaan. | chichi to sōdan shite, daigakuin ni susumu koto ni shimashita.`,

    "Gaya tulis である": `
日本は島国___。 | である {de aru} | のである {no de aru} / だである {da de aru} | (Gaya tulis) Jepang adalah negara kepulauan. | Dalam gaya tulis, kata benda langsung diikuti である sebagai pengganti です atau だ. | Nihon wa shimaguni de aru.
東京の物価は非常に___。 | 高い {takai} | 高いである {takai de aru} / 高いだ {takai da} | (Gaya tulis) Harga barang di Tokyo sangat mahal. | Kata sifat-い tidak diberi である atau だ; bentuk biasanya sudah cukup. | Tōkyō no bukka wa hijō ni takai.
経済の回復には時間が必要___。 | である {de aru} | なである {na de aru} / いである {i de aru} | (Gaya tulis) Pemulihan ekonomi membutuhkan waktu. | Kata sifat-な seperti 必要 langsung diikuti である, tanpa な. | keizai no kaifuku ni wa jikan ga hitsuyō de aru.
? | この結果は重要であると言える。 {kono kekka wa jūyō de aru to ieru.} | この結果は重要なであると言える。 {kono kekka wa jūyō na de aru to ieru.} / この結果は重要ですと言える。 {kono kekka wa jūyō desu to ieru.} | (Gaya tulis) Hasil ini dapat dikatakan penting. | Di dalam kutipan sebelum と言える dipakai bentuk biasa (である), bukan です. | kono kekka wa jūyō de aru to ieru.
? | 原因はまだ明らかではない。 {gen'in wa mada akiraka de wa nai.} | 原因はまだ明らかくない。 {gen'in wa mada akirakakunai.} / 原因はまだ明らかでありません。 {gen'in wa mada akiraka de arimasen.} | (Gaya tulis) Penyebabnya belum jelas. | Negatif gaya tulis untuk kata sifat-な adalah ではない. | gen'in wa mada akiraka de wa nai.
この現象は経済だけでなく社会にも影響を与えると考え___。 | られる {rareru} | れる {reru} / させる {saseru} | (Gaya tulis) Fenomena ini diperkirakan memengaruhi tidak hanya ekonomi, tetapi juga masyarakat. | 〜と考えられる (diperkirakan) menahan klaim secara objektif; 考えれる tidak baku. | kono genshō wa keizai dake de naku shakai ni mo eikyō o ataeru to kangaerareru.`,

    "Partikel majemuk resmi: 〜において, 〜に対して, 〜に関して": `
国際会議は京都___開催された。 | において {ni oite} | に対して {ni taishite} / における {ni okeru} | Konferensi internasional itu diadakan di Kyoto. | 〜において adalah 'di' versi resmi; における hanya dipakai sebelum kata benda. | kokusai kaigi wa Kyōto ni oite kaisai sareta.
この問題___、政府は何も説明していない。 | に関して {ni kanshite} | に関する {ni kansuru} / における {ni okeru} | Mengenai masalah ini, pemerintah belum menjelaskan apa pun. | Sebelum koma atau kata kerja dipakai bentuk 〜して; bentuk 〜する hanya sebelum kata benda. | kono mondai ni kanshite, seifu wa nani mo setsumei shite inai.
これは日本の歴史___本です。 | に関する {ni kansuru} | に関して {ni kanshite} / において {ni oite} | Ini buku tentang sejarah Jepang. | Sebelum kata benda (本) dipakai bentuk 〜に関する. | kore wa Nihon no rekishi ni kansuru hon desu.
結果は人___異なる。 | によって {ni yotte} | に対して {ni taishite} / に関して {ni kanshite} | Hasilnya berbeda-beda tergantung orangnya. | 〜によって berarti 'tergantung' bila diikuti kata seperti 異なる atau 違う. | kekka wa hito ni yotte kotonaru.
? | 消費者に対する説明が不十分だった。 {shōhisha ni taisuru setsumei ga fujūbun datta.} | 消費者に対するの説明が不十分だった。 {shōhisha ni taisuru no setsumei ga fujūbun datta.} / 消費者を対する説明が不十分だった。 {shōhisha o taisuru setsumei ga fujūbun datta.} | Penjelasan kepada konsumen kurang memadai. | 〜に対する langsung diikuti kata benda, dan partikelnya selalu に. | shōhisha ni taisuru setsumei ga fujūbun datta.
? | 現代社会における課題について話し合った。 {gendai shakai ni okeru kadai ni tsuite hanashiatta.} | 現代社会におけるの課題について話し合った。 {gendai shakai ni okeru no kadai ni tsuite hanashiatta.} / 現代社会においる課題について話し合った。 {gendai shakai ni oiru kadai ni tsuite hanashiatta.} | Kami membahas tantangan dalam masyarakat modern. | Bentuk sebelum kata benda dari において adalah における, tanpa の. | gendai shakai ni okeru kadai ni tsuite hanashiatta.`,

    "〜ざるを得ない dan 〜を余儀なくされる": `
電車が止まったので、タクシーで行か___を得なかった。 | ざる {zaru} | ない {nai} / ず {zu} | Karena kereta berhenti, saya terpaksa naik taksi. | Pola tetapnya bentuk ない tanpa ない + ざるを得ない. | densha ga tomatta node, takushī de ikazaru o enakatta.
この計画は中止___を得ない。 | せざる {sezaru} | しざる {shizaru} / さざる {sazaru} | Rencana ini terpaksa dihentikan. | する berubah tidak beraturan menjadi せざるを得ない. | kono keikaku wa chūshi sezaru o enai.
大雨のため、試合は延期を余儀なく___。 | された {sareta} | した {shita} / させた {saseta} | Karena hujan deras, pertandingan terpaksa ditunda. | Pihak yang terpaksa menjadi subjek, jadi bentuknya pasif 余儀なくされる. | ōame no tame, shiai wa enki o yoginaku sareta.
工場は閉鎖___余儀なくされた。 | を {o} | に {ni} / が {ga} | Pabrik itu terpaksa ditutup. | Tindakan yang dipaksakan ditandai を sebelum 余儀なくされる. | kōjō wa heisa o yoginaku sareta.
? | これだけ証拠があれば、信じざるを得ない。 {kore dake shōko ga areba, shinjizaru o enai.} | これだけ証拠があれば、信じるざるを得ない。 {kore dake shōko ga areba, shinjiruzaru o enai.} / これだけ証拠があれば、信じざるを得る。 {kore dake shōko ga areba, shinjizaru o eru.} | Dengan bukti sebanyak ini, saya terpaksa memercayainya. | Kata kerja-る: buang る lalu tambah ざるを得ない; bagian akhirnya selalu negatif. | kore dake shōko ga areba, shinjizaru o enai.
? | 景気の悪化で、多くの店が閉店を余儀なくされた。 {keiki no akka de, ōku no mise ga heiten o yoginaku sareta.} | 景気の悪化で、多くの店が閉店に余儀なくされた。 {keiki no akka de, ōku no mise ga heiten ni yoginaku sareta.} / 景気の悪化で、多くの店が閉店を余儀なくした。 {keiki no akka de, ōku no mise ga heiten o yoginaku shita.} | Karena ekonomi memburuk, banyak toko terpaksa tutup. | Bila toko yang terpaksa, pakai bentuk pasif dengan を: 閉店を余儀なくされる. | keiki no akka de, ōku no mise ga heiten o yoginaku sareta.`,

    "Konsesi: 〜ものの dan 〜にもかかわらず": `
薬を飲んだ___、熱が下がらない。 | ものの {mono no} | ので {node} / から {kara} | Walaupun sudah minum obat, demamnya tidak turun. | ものの menghubungkan dua hal yang berlawanan; ので dan から menyatakan sebab. | kusuri o nonda mono no, netsu ga sagaranai.
平日___、店は客でいっぱいだった。 | にもかかわらず {ni mo kakawarazu} | ものの {mono no} / だから {dakara} | Meskipun hari kerja, toko itu penuh pelanggan. | Kata benda bisa langsung disambung ke にもかかわらず; ものの butuh である sesudah kata benda. | heijitsu ni mo kakawarazu, mise wa kyaku de ippai datta.
? | 給料は安いものの、仕事は楽しい。 {kyūryō wa yasui mono no, shigoto wa tanoshii.} | 給料は安いのものの、仕事は楽しい。 {kyūryō wa yasui no mono no, shigoto wa tanoshii.} / 給料は安いだものの、仕事は楽しい。 {kyūryō wa yasui da mono no, shigoto wa tanoshii.} | Walaupun gajinya kecil, pekerjaannya menyenangkan. | Kata sifat-い langsung disambung ke ものの, tanpa の atau だ. | kyūryō wa yasui mono no, shigoto wa tanoshii.
? | 雨にもかかわらず、試合は行われた。 {ame ni mo kakawarazu, shiai wa okonawareta.} | 雨のにもかかわらず、試合は行われた。 {ame no ni mo kakawarazu, shiai wa okonawareta.} / 雨だにもかかわらず、試合は行われた。 {ame da ni mo kakawarazu, shiai wa okonawareta.} | Meskipun hujan, pertandingan tetap diadakan. | Kata benda langsung diikuti にもかかわらず (atau である + にもかかわらず). | ame ni mo kakawarazu, shiai wa okonawareta.
準備は十分にした___、本番で失敗してしまった。 | ものの {mono no} | ので {node} / ため {tame} | Walaupun persiapannya sudah cukup, saya tetap gagal saat hari-H. | Hasil yang berlawanan dengan harapan memakai ものの; ので dan ため menyatakan sebab. | junbi wa jūbun ni shita mono no, honban de shippai shite shimatta.
彼は熱がある___、会社に来た。 | にもかかわらず {ni mo kakawarazu} | ために {tame ni} / からには {kara ni wa} | Meskipun demam, dia tetap datang ke kantor. | にもかかわらず menandai keadaan yang seharusnya menghalangi, tetapi tidak menghalangi. | kare wa netsu ga aru ni mo kakawarazu, kaisha ni kita.`,

    "Surat bisnis: 拝啓, salam musim, dan 敬具": `
拝啓で始めた手紙は、___で結ぶ。 | 敬具 {keigu} | 草々 {sōsō} / 前略 {zenryaku} | Surat yang dibuka dengan 拝啓 ditutup dengan 敬具. | 拝啓 berpasangan dengan 敬具, sedangkan 前略 berpasangan dengan 草々. | haikei de hajimeta tegami wa, keigu de musubu.
平素より大変お世話に___おります。 | なって {natte} | して {shite} / なりて {narite} | Terima kasih atas bantuan Anda selama ini. | Ungkapan tetapnya お世話になっております: menerima bantuan memakai なる. | heiso yori taihen o-sewa ni natte orimasu.
引き続き、ご指導のほどよろしくお願い___。 | 申し上げます {mōshiagemasu} | おっしゃいます {osshaimasu} / なさいます {nasaimasu} | Kami mohon bimbingan Anda selanjutnya. | Permohonan dari pihak sendiri memakai kenjōgo お願い申し上げます. | hikitsuzuki, go-shidō no hodo yoroshiku o-negai mōshiagemasu.
貴社ますますご清栄の___とお喜び申し上げます。 | こと {koto} | もの {mono} / ため {tame} | Kami turut bergembira atas kemajuan perusahaan Anda. | Salam pembuka bakunya ご清栄のこととお喜び申し上げます. | kisha masumasu go-seiei no koto to o-yorokobi mōshiagemasu.
? | 拝啓 新緑の候、ますますご健勝のこととお喜び申し上げます。 {haikei, shinryoku no kō, masumasu go-kenshō no koto to o-yorokobi mōshiagemasu.} | 拝啓 新緑の候、ますますご健勝のこととお喜びになります。 {haikei, shinryoku no kō, masumasu go-kenshō no koto to o-yorokobi ni narimasu.} / 拝啓 新緑の候、ますますご健勝のこととお喜びいたされます。 {haikei, shinryoku no kō, masumasu go-kenshō no koto to o-yorokobi itasaremasu.} | Dengan hormat, di musim daun hijau ini kami turut bergembira atas kesehatan Anda. | Kegembiraan penulis sendiri memakai kenjōgo お喜び申し上げます. | haikei, shinryoku no kō, masumasu go-kenshō no koto to o-yorokobi mōshiagemasu.
? | 早速ですが、下記の通りご案内申し上げます。 {sassoku desu ga, kaki no tōri go-annai mōshiagemasu.} | 早速ですが、下記の通りご案内なさいます。 {sassoku desu ga, kaki no tōri go-annai nasaimasu.} / 早速ですが、下記の通りご案内してさしあげます。 {sassoku desu ga, kaki no tōri go-annai shite sashiagemasu.} | Langsung saja, kami sampaikan informasinya sebagai berikut. | Tindakan penulis memakai ご〜申し上げる; なさる untuk orang lain, dan してさしあげる terdengar menggurui. | sassoku desu ga, kaki no tōri go-annai mōshiagemasu.`,

    "Ungkapan tidak langsung: 〜かねる, 〜ではないだろうか": `
その件につきましては、私ではお答えし___。 | かねます {kanemasu} | かねません {kanemasen} / かねられます {kaneraremasu} | Mengenai hal itu, saya tidak dapat menjawabnya. | 〜かねます berarti 'tidak dapat' dengan sopan; 〜かねません justru berarti 'bisa saja terjadi'. | sono ken ni tsukimashite wa, watashi de wa o-kotae shikanemasu.
そんな無理な運転をしたら、事故を起こし___よ。 | かねない {kanenai} | かねる {kaneru} / かねます {kanemasu} | Kalau menyetir sembarangan begitu, bisa-bisa terjadi kecelakaan. | 〜かねない berarti 'bisa saja (hal buruk) terjadi', kebalikan dari 〜かねる. | sonna muri na unten o shitara, jiko o okoshikanenai yo.
この問題の原因は、教育制度にあるのでは___だろうか。 | ない {nai} | ある {aru} / なく {naku} | Bukankah penyebab masalah ini ada pada sistem pendidikan? | Pola tetapnya 〜のではないだろうか: pendapat disampaikan sebagai pertanyaan retoris. | kono mondai no gen'in wa, kyōiku seido ni aru no de wa nai darō ka.
もう少し時間をかけて議論すべきではない___。 | だろうか {darō ka} | だろう {darō} / かだろう {ka darō} | Bukankah sebaiknya kita berdiskusi lebih lama lagi? | Tanpa か, ではないだろう berarti 'mungkin tidak'; か mengubahnya menjadi usulan halus. | mō sukoshi jikan o kakete giron subeki de wa nai darō ka.
? | 申し訳ございませんが、ご返品には応じかねます。 {mōshiwake gozaimasen ga, go-henpin ni wa ōjikanemasu.} | 申し訳ございませんが、ご返品には応じかねません。 {mōshiwake gozaimasen ga, go-henpin ni wa ōjikanemasen.} / 申し訳ございませんが、ご返品には応じるかねます。 {mōshiwake gozaimasen ga, go-henpin ni wa ōjirukanemasu.} | Mohon maaf, kami tidak dapat menerima pengembalian barang. | 〜かねる menempel pada batang kata kerja (応じ), dan bentuk positifnya yang berarti 'tidak dapat'. | mōshiwake gozaimasen ga, go-henpin ni wa ōjikanemasu.
? | 彼の意見にも一理あるのではないでしょうか。 {kare no iken ni mo ichiri aru no de wa nai deshō ka.} | 彼の意見にも一理あるのではないですでしょうか。 {kare no iken ni mo ichiri aru no de wa nai desu deshō ka.} / 彼の意見にも一理あるのではありでしょうか。 {kare no iken ni mo ichiri aru no de wa ari deshō ka.} | Bukankah pendapatnya juga ada benarnya? | Versi sopan 〜ではないだろうか adalah 〜ではないでしょうか, tanpa です tambahan. | kare no iken ni mo ichiri aru no de wa nai deshō ka.`,

    "Sisa bahasa klasik: 〜べく, 〜ずに, 〜ねばならない": `
夢を実現す___、毎日努力している。 | べく {beku} | べき {beki} / べし {beshi} | Demi mewujudkan mimpinya, ia berusaha setiap hari. | 〜べく berarti 'untuk' dan menyambung ke klausa berikutnya; べき harus diikuti kata benda. | yume o jitsugen subeku, mainichi doryoku shite iru.
朝ご飯を食べ___会社に行った。 | ずに {zu ni} | ないに {nai ni} / ずで {zu de} | Dia pergi ke kantor tanpa sarapan. | 'Tanpa melakukan' dibuat dari bentuk ない tanpa ない + ずに. | asagohan o tabezu ni kaisha ni itta.
何もせ___、ただ待っていた。 | ず {zu} | さず {sazu} / しず {shizu} | Tanpa melakukan apa pun, ia hanya menunggu. | Bentuk ず dari する adalah せず. | nani mo sezu, tada matte ita.
約束は守ら___ならない。 | ねば {neba} | ずに {zu ni} / ないば {naiba} | Janji harus ditepati. | 〜ねばならない adalah versi tulis dari 〜なければならない. | yakusoku wa mamoraneba naranai.
? | 地震はいつでも起こり得る。 {jishin wa itsu demo okoriuru.} | 地震はいつでも起こる得る。 {jishin wa itsu demo okoru uru.} / 地震はいつでも起こりられる。 {jishin wa itsu demo okorirareru.} | Gempa bisa terjadi kapan saja. | 得る menempel pada batang kata kerja (起こり) dan dibaca uru. | jishin wa itsu demo okoriuru.
? | 被害を防ぐべく、新しい対策が取られた。 {higai o fusegu beku, atarashii taisaku ga torareta.} | 被害を防ぎべく、新しい対策が取られた。 {higai o fusegi beku, atarashii taisaku ga torareta.} / 被害を防ぐべき、新しい対策が取られた。 {higai o fusegu beki, atarashii taisaku ga torareta.} | Untuk mencegah kerugian, langkah baru telah diambil. | べく didahului bentuk kamus; べき tidak bisa menyambung ke klausa berikutnya. | higai o fusegu beku, atarashii taisaku ga torareta.`,

    "Kanyōku: ungkapan dengan bagian tubuh": `
上司の失礼な言い方に___が立った。 | 腹 {hara} | 頭 {atama} / 顔 {kao} | Saya kesal dengan cara bicara atasan yang kasar. | 腹が立つ (perut berdiri) berarti marah atau kesal. | jōshi no shitsurei na iikata ni hara ga tatta.
山田さんは___が広いので、いろいろな業界に知り合いがいる。 | 顔 {kao} | 耳 {mimi} / 口 {kuchi} | Yamada-san bergaul luas, jadi ia punya kenalan di berbagai bidang. | 顔が広い (wajah lebar) berarti pergaulannya luas. | Yamada-san wa kao ga hiroi node, iroiro na gyōkai ni shiriai ga iru.
彼女は口が___から、秘密を話しても大丈夫だ。 | 堅い {katai} | 軽い {karui} / 高い {takai} | Dia pandai menjaga rahasia, jadi aman bercerita rahasia kepadanya. | 口が堅い berarti bisa menjaga rahasia; 口が軽い justru suka membocorkan. | kanojo wa kuchi ga katai kara, himitsu o hanashite mo daijōbu da.
この店の料理が好きで、毎週___を運んでいる。 | 足 {ashi} | 手 {te} / 目 {me} | Saya suka masakan toko ini, jadi setiap minggu saya datang ke sana. | 足を運ぶ (membawa kaki) berarti sengaja datang berkunjung. | kono mise no ryōri ga suki de, maishū ashi o hakonde iru.
? | 忙しくて、猫の手も借りたいほどだ。 {isogashikute, neko no te mo karitai hodo da.} | 忙しくて、猫の足も借りたいほどだ。 {isogashikute, neko no ashi mo karitai hodo da.} / 忙しくて、犬の手も借りたいほどだ。 {isogashikute, inu no te mo karitai hodo da.} | Saya sangat sibuk sampai butuh bantuan siapa saja. | Ungkapan tetapnya 猫の手も借りたい (ingin meminjam tangan kucing pun). | isogashikute, neko no te mo karitai hodo da.
? | その話は耳にたこができるほど聞いた。 {sono hanashi wa mimi ni tako ga dekiru hodo kiita.} | その話は目にたこができるほど聞いた。 {sono hanashi wa me ni tako ga dekiru hodo kiita.} / その話は口にたこができるほど聞いた。 {sono hanashi wa kuchi ni tako ga dekiru hodo kiita.} | Cerita itu sudah saya dengar berkali-kali sampai bosan. | 耳にたこができる (telinga sampai kapalan) berarti sudah terlalu sering mendengar. | sono hanashi wa mimi ni tako ga dekiru hodo kiita.`,
  },
};

export default data;
