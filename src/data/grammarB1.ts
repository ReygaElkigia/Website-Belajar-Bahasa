import { examples } from "./define";
import type { Grammar } from "./types";

/**
 * Catatan tata bahasa tingkat A2–B1: bercerita tentang masa lalu, membuat
 * rencana, dan membandingkan. Melengkapi unit Hobi, Perjalanan, Perasaan, dan Cerita.
 * Format contoh sama dengan catatan dasar: `teks | romanisasi | arti` atau `teks | arti`.
 */

type Raw = { title: string; body: string; examples: string };

const RAW: Record<string, Raw[]> = {
  inggris: [
    {
      title: "Past simple: -ed dan kata kerja tak beraturan",
      body: "Kejadian yang sudah selesai memakai bentuk lampau. Kata kerja beraturan cukup ditambah -ed, tetapi banyak kata kerja umum tak beraturan dan perlu dihafal (go → went, see → saw). Kalimat negatif dan pertanyaan memakai did + bentuk dasar.",
      examples: `
I visited Bali last year. | Saya mengunjungi Bali tahun lalu.
We went to the beach. | Kami pergi ke pantai.
Did you see the movie? | Apakah kamu menonton film itu?`,
    },
    {
      title: "Present perfect untuk pernah dan sudah",
      body: "Untuk 'pernah' dan 'sudah', bahasa Inggris memakai have/has + bentuk ketiga: I have seen, she has finished. Pola ini dipakai untuk pengalaman tanpa waktu yang jelas (ever, never) dan hal yang baru selesai (already, yet). Bentuk ketiga kata kerja tak beraturan perlu dihafal: eat, eaten; lose, lost. Jebakannya: begitu ada waktu lampau yang jelas seperti yesterday atau last week, pakai past simple, bukan present perfect.",
      examples: `
I have never been to Japan. | Saya belum pernah ke Jepang.
Have you finished your homework? | Apakah kamu sudah menyelesaikan PR-mu?
She has already left. | Dia sudah pergi.`,
    },
    {
      title: "Masa depan: will dan going to",
      body: "Bahasa Indonesia cukup memakai 'akan', tetapi bahasa Inggris punya dua pilihan. will + bentuk dasar dipakai untuk keputusan spontan, janji, dan ramalan; will tidak pernah mendapat -s, dan negatifnya won't. am/is/are + going to + bentuk dasar dipakai untuk rencana yang sudah dibuat dan ramalan dari bukti yang terlihat, seperti awan gelap. Jebakannya: menulis will to help atau I going to, padahal will tanpa to dan going to butuh am/is/are.",
      examples: `
I'll help you. | Saya akan membantumu.
I'm going to study abroad next year. | Saya akan kuliah di luar negeri tahun depan.
It will rain tomorrow. | Besok akan hujan.`,
    },
    {
      title: "Perbandingan: -er than dan more … than",
      body: "'Lebih … daripada' adalah kata sifat + -er + than, dan 'paling' adalah the + -est. Kata sifat pendek cukup ditambah -er (tall, taller), dan konsonan akhir setelah satu vokal pendek digandakan (hot, hotter). Kata sifat panjang memakai more dan most: more expensive. Tak beraturan: good, better, best dan bad, worse, worst. Jebakannya: menerjemahkan 'daripada' menjadi from, atau memakai more untuk kata sifat pendek seperti more tall.",
      examples: `
Jakarta is bigger than Bandung. | Jakarta lebih besar daripada Bandung.
This book is more interesting than that one. | Buku ini lebih menarik daripada yang itu.
It was the best day of my life. | Itu hari terbaik dalam hidup saya.`,
    },
  ],

  jepang: [
    {
      title: "Bentuk lampau ました dan かった",
      body: "Bahasa Indonesia cukup menambah 'kemarin' atau 'sudah', tetapi bahasa Jepang mengubah akhir kalimat. Kata kerja sopan: ます menjadi ました, dan ません menjadi ませんでした. Kata sifat-い: い diganti かったです (楽しかったです), dan negatifnya くなかったです. Kata sifat-な dan kata benda: です menjadi でした (きれいでした). Jebakannya: menulis 楽しいでした, padahal kata sifat-い sendiri yang berubah menjadi かった, sedangkan です di belakangnya tetap です.",
      examples: `
昨日、映画を見ました。 | kinō, eiga o mimashita. | Kemarin saya menonton film.
旅行は楽しかったです。 | ryokō wa tanoshikatta desu. | Perjalanannya menyenangkan.
海はきれいでした。 | umi wa kirei deshita. | Lautnya indah.`,
    },
    {
      title: "Pernah: 〜たことがあります",
      body: "'Pernah' dibentuk dari kata kerja bentuk-た + ことがあります: 富士山に登ったことがあります. Artinya kira-kira 'ada pengalaman melakukan', jadi こと tidak bisa diganti もの atau の. 'Belum pernah' memakai ことがありません, dan 一度も (sekali pun) selalu diikuti bentuk negatif. Bentuk kamus + ことがある justru berarti 'kadang-kadang'. Jebakannya: memakai bentuk ます seperti 乗りましたことが, padahal yang benar bentuk-た biasa: 乗った, 書いた, 着た.",
      examples: `
富士山に登ったことがあります。 | Fujisan ni nobotta koto ga arimasu. | Saya pernah mendaki Gunung Fuji.
納豆を食べたことがありません。 | nattō o tabeta koto ga arimasen. | Saya belum pernah makan natto.`,
    },
    {
      title: "Masa depan dan rencana: つもり dan 予定",
      body: "Bahasa Jepang tidak punya kata seperti 'akan'; bentuk ます bisa berarti sekarang atau nanti, dan keterangan waktu yang menjelaskannya: 明日、京都に行きます. Untuk niat pribadi, pakai bentuk kamus + つもりです (berniat). Untuk jadwal yang sudah pasti, seperti rapat atau kereta, pakai bentuk kamus + 予定です (rencananya). Jebakannya: menyambung bentuk ます ke つもり (行きますつもり) atau menyelipkan の, padahal bentuk kamus langsung disambung: 行くつもりです.",
      examples: `
明日、京都に行きます。 | ashita, Kyōto ni ikimasu. | Besok saya akan pergi ke Kyoto.
来年、日本で働くつもりです。 | rainen, Nihon de hataraku tsumori desu. | Tahun depan saya berniat bekerja di Jepang.
三時に出発する予定です。 | sanji ni shuppatsu suru yotei desu. | Rencananya berangkat jam tiga.`,
    },
    {
      title: "Perbandingan: より dan いちばん",
      body: "Untuk 'A lebih … daripada B', polanya A は B より + sifat: 電車はバスより速いです. より sama dengan 'daripada' dan menempel pada pembanding, tetapi letaknya sebelum kata sifat. Untuk 'paling' di dalam suatu kelompok, pakai 〜の中で + いちばん. Pertanyaan memilih di antara dua hal memakai A と B と どちらが…, dan jawabannya memakai 〜のほうが. Jebakannya: memakai より untuk 'paling', padahal より hanya membandingkan dua hal.",
      examples: `
電車はバスより速いです。 | densha wa basu yori hayai desu. | Kereta lebih cepat daripada bus.
夏がいちばん好きです。 | natsu ga ichiban suki desu. | Saya paling suka musim panas.
犬と猫とどちらが好きですか。 | inu to neko to dochira ga suki desu ka. | Kamu lebih suka anjing atau kucing?`,
    },
  ],

  korea: [
    {
      title: "Bentuk lampau -았/었어요",
      body: "Bahasa Indonesia cukup menambah 'kemarin' atau 'sudah', tetapi kata kerja Korea wajib berubah. Lihat vokal terakhir batang kata: ㅏ atau ㅗ mendapat -았어요, vokal lainnya mendapat -었어요, dan 하다 menjadi 했어요. Vokalnya sering melebur: 만나 + 았 menjadi 만났어요, 오 + 았 menjadi 왔어요, 마시 + 었 menjadi 마셨어요. Jebakannya: menulis 찍았어요, padahal vokal ㅣ dalam 찍다 bukan ㅏ atau ㅗ, jadi yang benar 찍었어요.",
      examples: `
어제 영화를 봤어요. | eoje yeonghwareul bwasseoyo. | Kemarin saya menonton film.
친구를 만났어요. | chingureul mannasseoyo. | Saya bertemu teman.
숙제를 했어요. | sukjereul haesseoyo. | Saya mengerjakan PR.`,
    },
    {
      title: "Pernah: -(으)ㄴ 적이 있다",
      body: "'Pernah' dalam bahasa Korea adalah batang kata + -(으)ㄴ 적이 있어요, kira-kira 'ada saat ketika'. Batang berakhir vokal mendapat -ㄴ (탄 적), batang berakhir konsonan mendapat -은 (읽은 적). 'Belum pernah' cukup mengganti 있어요 dengan 없어요. Pola ini sering digabung dengan -아/어 보다 (mencoba): 가 본 적이 있어요. Jebakannya: menulis 적이 안 있어요 atau 적을 없어요, padahal 적 adalah subjek sehingga diberi 이, dan lawan 있어요 adalah 없어요.",
      examples: `
한국에 가 본 적이 있어요. | hanguge ga bon jeogi isseoyo. | Saya pernah ke Korea.
김치를 먹어 본 적이 없어요. | gimchireul meogeo bon jeogi eopseoyo. | Saya belum pernah makan kimchi.`,
    },
    {
      title: "Masa depan -(으)ㄹ 거예요",
      body: "Seperti 'akan', -(으)ㄹ 거예요 dipakai untuk rencana dan juga dugaan: 내일은 비가 올 거예요. Batang berakhir vokal mendapat ㄹ 거예요 (갈 거예요), batang berakhir konsonan mendapat 을 거예요 (먹을 거예요), dan 하다 menjadi 할 거예요. Untuk janji atau tawaran kepada lawan bicara, seperti 'biar saya saja', pakai -(으)ㄹ게요: 제가 도와줄게요. Jebakannya: menambah 을 setelah vokal, misalnya 배우을 거예요, padahal yang benar 배울 거예요.",
      examples: `
내일 부산에 갈 거예요. | naeil Busane gal geoyeyo. | Besok saya akan pergi ke Busan.
주말에 책을 읽을 거예요. | jumare chaegeul ilgeul geoyeyo. | Akhir pekan saya akan membaca buku.
제가 도와줄게요. | jega dowajulgeyo. | Saya akan membantu (berjanji).`,
    },
    {
      title: "Perbandingan: 보다 dan 제일",
      body: "보다 sama dengan 'daripada' dan menempel langsung pada pembanding: 기차가 버스보다 빨라요 (kereta lebih cepat daripada bus). 더 (lebih) boleh ditambahkan di depan kata sifat untuk menegaskan. Karena fungsi kata ditandai partikel, B보다 juga boleh diletakkan lebih dulu: 저는 사과보다 바나나를 더 좋아해요. Untuk 'paling', pakai 제일 atau 가장 tepat di depan kata sifat. Jebakannya: menempelkan 보다 pada hal yang lebih unggul, padahal 보다 menempel pada pembandingnya.",
      examples: `
기차가 버스보다 빨라요. | gichaga beoseuboda ppallayo. | Kereta lebih cepat daripada bus.
한국어가 영어보다 더 어려워요. | hangugeoga yeongeoboda deo eoryeowoyo. | Bahasa Korea lebih sulit daripada bahasa Inggris.
김치찌개를 제일 좋아해요. | gimchi jjigaereul jeil joahaeyo. | Saya paling suka kimchi jjigae.`,
    },
  ],

  mandarin: [
    {
      title: "Sudah terjadi: 了, dan pernah: 过",
      body: "Kata kerja Mandarin tidak berubah, jadi 'sudah' dan 'pernah' ditandai partikel. 了 setelah kata kerja menandai tindakan yang sudah terjadi, mirip 'sudah': 我喝了两杯咖啡. 过 setelah kata kerja menandai pengalaman, sama dengan 'pernah': 我去过北京. Negatif keduanya memakai 没, bukan 不: 'belum' adalah 还没 + kata kerja tanpa 了, sedangkan 'belum pernah' adalah 没 + kata kerja + 过. Jebakannya: tetap menambahkan 了 setelah 没, misalnya 我还没吃了.",
      examples: `
我昨天看了一部电影。 | wǒ zuótiān kàn le yí bù diànyǐng. | Kemarin saya menonton sebuah film.
我去过北京。 | wǒ qù guo Běijīng. | Saya pernah ke Beijing.
我还没吃早饭。 | wǒ hái méi chī zǎofàn. | Saya belum sarapan.`,
    },
    {
      title: "Pelengkap hasil: 完, 到, 懂, 好",
      body: "Bahasa Mandarin sering menempelkan kata kedua di belakang kata kerja untuk menunjukkan hasil tindakan: 看完 (selesai membaca atau menonton), 找到 (berhasil menemukan), 听懂 (mendengar sampai paham), 做好 (selesai dan siap). 了 diletakkan setelah pelengkap, dan bentuk negatifnya memakai 没 tanpa 了: 我没听懂.",
      examples: `
我看完了这本书。 | wǒ kànwán le zhè běn shū. | Saya sudah selesai membaca buku ini.
你找到钥匙了吗？ | nǐ zhǎodào yàoshi le ma? | Apakah kamu sudah menemukan kuncinya?
老师的话我没听懂。 | lǎoshī de huà wǒ méi tīngdǒng. | Saya tidak paham apa yang dikatakan guru.`,
    },
    {
      title: "Masa depan: 要, 会, dan 打算",
      body: "Kata kerja Mandarin tidak berubah untuk masa depan; cukup tambahkan keterangan waktu seperti 明天 atau 下个月, lalu kata bantu sebelum kata kerja. 要 berarti 'akan' atau 'mau' untuk rencana dan niat, 会 untuk ramalan dan kemungkinan (明天会下雨), dan 打算 berarti 'berencana'. Dugaan negatif memakai 不会, karena 不要 justru berarti 'jangan'. Jebakannya: menambahkan 了 atau 过 pada rencana (我打算去了), padahal 了 untuk hal yang sudah terjadi.",
      examples: `
明天我要去上海。 | míngtiān wǒ yào qù Shànghǎi. | Besok saya akan pergi ke Shanghai.
明天会下雨。 | míngtiān huì xià yǔ. | Besok akan hujan.
我打算明年去中国留学。 | wǒ dǎsuàn míngnián qù Zhōngguó liúxué. | Saya berencana kuliah di Tiongkok tahun depan.`,
    },
    {
      title: "Perbandingan: 比 dan 最",
      body: "'A lebih … daripada B' dalam bahasa Mandarin adalah A 比 B + sifat: 火车比汽车快. Tidak perlu kata untuk 'lebih', karena 比 sendiri sudah memberi makna itu. Selisihnya diletakkan di belakang kata sifat: 一点儿 (sedikit), 多了 (jauh), atau angka seperti 小两岁. Untuk 'paling', pakai 最 langsung di depan kata sifat. Jebakannya: menambahkan 很 atau 非常 setelah 比, misalnya 哥哥比我很高, padahal kata sifatnya harus berdiri sendiri.",
      examples: `
火车比汽车快。 | huǒchē bǐ qìchē kuài. | Kereta lebih cepat daripada mobil.
今天比昨天冷一点儿。 | jīntiān bǐ zuótiān lěng yìdiǎnr. | Hari ini sedikit lebih dingin daripada kemarin.
这是我最喜欢的菜。 | zhè shì wǒ zuì xǐhuan de cài. | Ini masakan yang paling saya sukai.`,
    },
  ],

  arab: [
    {
      title: "Kata kerja lampau (al-māḍī)",
      body: "Bahasa Indonesia cukup menambah 'kemarin', tetapi bahasa Arab punya bentuk lampau khusus. Bentuk dasarnya adalah 'dia (lk)': كتب, lalu diberi akhiran sesuai pelaku: ـتُ untuk saya (كتبتُ), ـنا untuk kami (كتبنا), ـتم untuk kalian, dan ـت untuk dia perempuan (كتبت), walaupun kata kerjanya di depan. Jebakannya: memakai bentuk dasar untuk semua pelaku, misalnya نحن شرب, padahal yang benar شربنا.",
      examples: `
ذهبت إلى السوق. | dhahabtu ilā as-sūq. | Saya pergi ke pasar.
زرنا المتحف أمس. | zurnā al-matḥaf ams. | Kami mengunjungi museum kemarin.
هل أكلت؟ | hal akalta? | Apakah kamu (lk) sudah makan?`,
    },
    {
      title: "Negasi: لا, لم, dan ليس",
      body: "Kata kerja kini disangkal dengan لا: لا أعرف. Untuk lampau, pakai لم + kata kerja kini bentuk majzūm: vokal akhirnya hilang, dan akhiran ـون atau ـين kehilangan nūn (لم أذهب, لم يكتبوا). ما + kata kerja lampau juga lazim. Kalimat tanpa kata kerja disangkal dengan ليس, yang menyesuaikan subjek: لست, ليست, لسنا.",
      examples: `
لا أعرف الجواب. | lā aʿrifu al-jawāb. | Saya tidak tahu jawabannya.
لم أذهب إلى العمل أمس. | lam adhhab ilā al-ʿamal ams. | Kemarin saya tidak pergi bekerja.
لست طالبا، أنا مدرس. | lastu ṭāliban, anā mudarris. | Saya bukan mahasiswa; saya guru.`,
    },
    {
      title: "Masa depan dengan سـ dan سوف",
      body: "Seperti 'akan', bahasa Arab memakai سـ (sa-) yang menempel di depan kata kerja bentuk kini (سأسافر), atau سوف (sawfa) sebagai kata terpisah (سوف ندرس). Keduanya hanya dipasang pada bentuk kini, yang awalannya mengikuti pelaku: أ untuk saya, ن untuk kami, ت untuk kamu. 'Tidak akan' memakai لن + bentuk kini, tanpa سـ: لن أذهب. Jebakannya: memasang سـ atau سوف pada kata kerja lampau, misalnya سوف ذهبت, atau menulis لن سنذهب.",
      examples: `
سأسافر غدا. | sa-usāfiru ghadan. | Saya akan bepergian besok.
سوف ندرس العربية. | sawfa nadrusu al-ʿarabiyya. | Kami akan belajar bahasa Arab.
لن أذهب. | lan adhhaba. | Saya tidak akan pergi.`,
    },
    {
      title: "Perbandingan pola أفعل",
      body: "Bahasa Arab tidak menambah kata 'lebih', tetapi mengubah kata sifatnya ke pola أفعل (afʿal): كبير menjadi أكبر. 'Daripada' selalu من: القطار أسرع من الحافلة. Bentuk ini tidak berubah walaupun bendanya feminin. Jika أفعل diletakkan di depan kata benda tak tentu tanpa ال, artinya 'paling': أجمل مكان (tempat paling indah). Jebakannya: menulis أكثر + kata sifat biasa (أكثر كبير), padahal kata sifat satu kata cukup diubah ke pola أفعل.",
      examples: `
القطار أسرع من الحافلة. | al-qiṭār asraʿ min al-ḥāfila. | Kereta lebih cepat daripada bus.
أخي أكبر مني. | akhī akbar minnī. | Saudara laki-laki saya lebih tua daripada saya.
هذا أجمل مكان. | hādhā ajmal makān. | Ini tempat paling indah.`,
    },
  ],

  jerman: [
    {
      title: "Perfekt untuk bercerita",
      body: "Bahasa Indonesia cukup menambah 'kemarin', tetapi cerita lisan bahasa Jerman memakai Perfekt: haben atau sein di posisi kedua, dan Partizip II di akhir. Bentuk beraturan: ge- + batang + -t (gearbeitet), yang tak beraturan sering berakhiran -en (gelesen), dan kata kerja terpisah menyisipkan ge- (aufgestanden). sein dipakai untuk gerak dan perubahan keadaan (fliegen, aufstehen). Jebakannya: selalu memakai haben, seperti ich habe aufgestanden.",
      examples: `
Ich habe einen Film gesehen. | Saya menonton film.
Wir sind nach Berlin gefahren. | Kami pergi ke Berlin (naik kendaraan).
Hast du schon gegessen? | Apakah kamu sudah makan?`,
    },
    {
      title: "Masa depan: Präsens atau werden",
      body: "Seperti 'besok saya pergi' dalam bahasa Indonesia, bahasa Jerman cukup memakai Präsens jika ada keterangan waktu: Morgen fahre ich nach München. werden + infinitif di akhir kalimat dipakai untuk menekankan rencana dan untuk dugaan, juga tentang saat ini: Er wird wohl im Büro sein. Konjugasinya: ich werde, du wirst, er/es wird, wir werden. Jebakannya: mengonjugasi kata kerja utama setelah werden, padahal ia tetap infinitif utuh di akhir kalimat.",
      examples: `
Morgen fahre ich nach München. | Besok saya pergi ke München.
Nächstes Jahr werde ich in Deutschland studieren. | Tahun depan saya akan kuliah di Jerman.
Es wird morgen regnen. | Besok akan hujan.`,
    },
    {
      title: "Perbandingan: -er als dan am -sten",
      body: "Bahasa Jerman tidak memakai kata 'lebih', melainkan akhiran -er, lalu als untuk 'daripada': schneller als. 'Paling' dibentuk dengan am …-sten: am schönsten. Banyak kata sifat pendek mendapat umlaut (alt, älter; kalt, am kältesten), dan beberapa tidak beraturan: gut, besser, am besten. Untuk 'sama …-nya' pakai so … wie dengan bentuk dasar. Jebakannya: memakai wie setelah -er atau menulis mehr gut, padahal yang benar besser als.",
      examples: `
Der Zug ist schneller als der Bus. | Kereta lebih cepat daripada bus.
Mein Bruder ist älter als ich. | Saudara laki-laki saya lebih tua daripada saya.
Im Sommer ist es hier am schönsten. | Di sini paling indah saat musim panas.`,
    },
    {
      title: "Anak kalimat: weil, dass, wenn",
      body: "Setelah kata penghubung weil (karena), dass (bahwa), dan wenn (kalau, setiap kali), kata kerja yang dikonjugasi pindah ke akhir anak kalimat, dan anak kalimat dipisahkan dengan koma. Jika anak kalimat diletakkan di depan, kalimat induk langsung dimulai dengan kata kerja: Wenn es regnet, bleibe ich zu Hause.",
      examples: `
Ich lerne Deutsch, weil ich in Berlin studieren möchte. | Saya belajar bahasa Jerman karena saya ingin kuliah di Berlin.
Ich glaube, dass er heute nicht kommt. | Saya rasa dia (laki-laki) hari ini tidak datang.
Wenn es regnet, bleibe ich zu Hause. | Kalau hujan, saya tinggal di rumah.`,
    },
  ],

  prancis: [
    {
      title: "Passé composé",
      body: "Kejadian yang sudah selesai, seperti 'sudah makan', memakai avoir atau être + participe passé: j'ai mangé. Participe kata kerja -er berakhiran -é, dan banyak yang tak beraturan: voir menjadi vu, finir menjadi fini. être dipakai untuk kata kerja gerak seperti aller, partir, dan arriver; dengan être, participe menyesuaikan gender dan jumlah subjek: elle est partie, nous sommes arrivés. Jebakannya: memakai avoir untuk aller, misalnya j'ai allé.",
      examples: `
J'ai visité le musée. | Saya mengunjungi museum.
Elle est allée à Lyon. | Dia (pr) pergi ke Lyon.
Nous avons mangé au restaurant. | Kami makan di restoran.`,
    },
    {
      title: "Imparfait: kebiasaan dan latar cerita",
      body: "Imparfait dibentuk dari batang kata bentuk nous (nous parlons → parl-) + -ais, -ais, -ait, -ions, -iez, -aient; être tidak beraturan: j'étais. Imparfait dipakai untuk kebiasaan, keadaan, dan latar di masa lalu, sedangkan passé composé untuk kejadian yang selesai atau yang menyela.",
      examples: `
Quand j'étais petit, je jouais au foot tous les jours. | Waktu kecil, saya (lk) bermain sepak bola setiap hari.
Il faisait beau et la plage était calme. | Cuacanya cerah dan pantainya tenang.
Je regardais la télé quand le téléphone a sonné. | Saya sedang menonton TV ketika telepon berbunyi.`,
    },
    {
      title: "Masa depan: futur proche dan futur simple",
      body: "Bahasa Indonesia cukup memakai 'akan', sedangkan bahasa Prancis punya dua bentuk. Futur proche adalah aller yang dikonjugasi + infinitif (je vais partir), untuk rencana dekat dan hal yang segera terjadi. Futur simple dibentuk dari infinitif + -ai, -as, -a, -ons, -ez, -ont: je téléphonerai, ils voyageront. Jebakannya: ikut mengonjugasi kata kerja kedua setelah aller (il va pleut), padahal yang dikonjugasi hanya aller.",
      examples: `
Je vais partir demain. | Saya akan berangkat besok.
L'année prochaine, j'étudierai en France. | Tahun depan saya akan kuliah di Prancis.
Il pleuvra ce soir. | Malam ini akan hujan.`,
    },
    {
      title: "Perbandingan: plus … que",
      body: "'Lebih … daripada' adalah plus + sifat + que, 'kurang … daripada' adalah moins + sifat + que, dan 'sama …-nya dengan' adalah aussi + sifat + que. Kata sifat tetap menyesuaikan gender: ma sœur est plus grande que moi. Untuk 'paling', pakai le/la/les plus + sifat, lalu de untuk kelompoknya (de + le menjadi du). bon tidak beraturan: meilleur, le meilleur. Jebakannya: menerjemahkan 'daripada' dengan de atau comme, padahal selalu que.",
      examples: `
Le train est plus rapide que le bus. | Kereta lebih cepat daripada bus.
Ce livre est moins cher que l'autre. | Buku ini lebih murah daripada yang lain.
C'est le meilleur restaurant de la ville. | Ini restoran terbaik di kota.`,
    },
  ],

  spanyol: [
    {
      title: "Pretérito indefinido dan imperfecto",
      body: "Bahasa Indonesia memakai satu bentuk untuk masa lalu, tetapi bahasa Spanyol membedakan dua. Indefinido dipakai untuk kejadian yang selesai pada waktu tertentu (ayer, el año pasado). Imperfecto dipakai untuk kebiasaan, keadaan, dan kegiatan yang sedang berlangsung: de niño jugaba al fútbol. Dalam cerita, imperfecto memberi latar, indefinido memberi kejadian yang menyela. Jebakannya: memakai imperfecto untuk kejadian sekali yang sudah selesai.",
      examples: `
Ayer visité a mi abuela. | Kemarin saya mengunjungi nenek.
Fuimos a la playa en agosto. | Kami pergi ke pantai pada bulan Agustus.
De niño, jugaba al fútbol todos los días. | Waktu kecil, saya bermain sepak bola setiap hari.`,
    },
    {
      title: "Pretérito perfecto: he comido, ya, todavía no",
      body: "haber (he, has, ha, hemos, habéis, han) + participio (-ado, -ido) dipakai untuk pengalaman (alguna vez, nunca) dan kejadian dalam rentang waktu yang belum berakhir (hoy, esta semana, ya, todavía no). Beberapa participio tak beraturan: hacer → hecho, ver → visto, escribir → escrito, decir → dicho. Di sebagian besar Amerika Latin, indefinido lebih sering dipakai untuk kejadian yang baru terjadi.",
      examples: `
¿Has estado alguna vez en México? | Apakah kamu pernah ke Meksiko?
Hoy he trabajado mucho. | Hari ini saya sudah bekerja keras.
Todavía no hemos visto esa película. | Kami belum menonton film itu.`,
    },
    {
      title: "Masa depan: ir a + infinitif dan futuro",
      body: "Untuk 'akan', bahasa Spanyol punya dua pilihan. ir a + infinitif dipakai untuk rencana dekat, dan ir dikonjugasi sesuai subjek: voy a estudiar, vamos a cenar. Futuro simple dibentuk dari infinitif utuh + -é, -ás, -á, -emos, -éis, -án: viajaré, lloverá. Beberapa kata kerja memakai akar khusus: hacer menjadi haré, tener menjadi tendré, venir menjadi vendré. Jebakannya: menghilangkan preposisi a (vamos cenar), atau menulis hacerá.",
      examples: `
Voy a estudiar esta noche. | Saya akan belajar malam ini.
El año que viene viajaré a México. | Tahun depan saya akan bepergian ke Meksiko.
Mañana lloverá. | Besok akan hujan.`,
    },
    {
      title: "Perbandingan: más … que",
      body: "'Lebih … daripada' adalah más + sifat + que, dan 'kurang … daripada' adalah menos + sifat + que. Untuk 'sama …-nya dengan', pakai tan + sifat + como. Kata sifat tetap mengikuti gender benda: mi casa es más pequeña. 'Paling' memakai el/la más + sifat, lalu de untuk kelompoknya. bueno tidak beraturan menjadi mejor, dan malo menjadi peor. Jebakannya: menerjemahkan 'daripada' dengan de, atau menulis más mejor.",
      examples: `
Madrid es más grande que Sevilla. | Madrid lebih besar daripada Sevilla.
Mi hermana es tan alta como yo. | Saudara perempuan saya sama tingginya dengan saya.
Es la mejor paella de la ciudad. | Ini paella terbaik di kota.`,
    },
  ],

  rusia: [
    {
      title: "Bentuk lampau mengikuti gender",
      body: "Bahasa Indonesia tidak membedakan gender, tetapi kata kerja lampau Rusia mengikutinya. Hapus -ть dari infinitif, lalu tambahkan -л (maskulin), -ла (feminin), -ло (netral), atau -ли (jamak): читал, читала, читало, читали. Bentuknya ditentukan gender dan jumlah subjek, bukan orang pertama atau kedua, jadi penutur perempuan berkata я забыла. Jebakannya: hanya melihat huruf akhir, padahal папа maskulin karena merujuk laki-laki: папа был.",
      examples: `
Я читал книгу. | ya chital knigu. | Saya (lk) membaca buku.
Она была в Москве. | ona byla v Moskve. | Dia (pr) pernah ke Moskwa.
Мы смотрели фильм. | my smotreli fil'm. | Kami menonton film.`,
    },
    {
      title: "Masa depan dan aspek",
      body: "Bahasa Indonesia cukup memakai 'akan', tetapi bahasa Rusia memilih menurut aspek. Kata kerja imperfektif memakai буду (будешь, будет, будем, будете, будут) + infinitif untuk kegiatan yang berlangsung lama: я буду отдыхать. Kata kerja perfektif dalam bentuk kini sudah bermakna masa depan, artinya tindakan itu akan tuntas: я прочитаю, она позвонит. Jebakannya: memakai буду dengan kata kerja perfektif, misalnya буду купить, padahal cukup куплю.",
      examples: `
Завтра я буду работать. | zavtra ya budu rabotat'. | Besok saya akan bekerja.
Я прочитаю эту книгу. | ya prochitayu etu knigu. | Saya akan membaca buku ini sampai selesai.
Мы поедем на море. | my poyedem na more. | Kami akan pergi ke laut.`,
    },
    {
      title: "Perbandingan: -ее dan чем",
      body: "Untuk 'lebih', bahasa Rusia mengganti akhiran kata sifat dengan -ее: интересный menjadi интереснее, холодный menjadi холоднее. 'Daripada' adalah чем, diawali koma, dan pembandingnya tetap bentuk dasar: выше, чем я. Ada bentuk tak beraturan, seperti высокий menjadi выше. Untuk 'paling', pakai самый + kata sifat biasa, keduanya mengikuti gender benda: самое высокое здание. Jebakannya: memakai как atau что untuk 'daripada'.",
      examples: `
Поезд быстрее, чем автобус. | poyezd bystreye, chem avtobus. | Kereta lebih cepat daripada bus.
Летом теплее, чем зимой. | letom tepleye, chem zimoy. | Musim panas lebih hangat daripada musim dingin.
Это самый красивый город. | eto samyy krasivyy gorod. | Ini kota paling indah.`,
    },
    {
      title: "Kasus instrumental: с другом, работать врачом",
      body: "Instrumental menjawab с кем? (dengan siapa?) dan чем? (dengan apa?). Akhirannya -ом/-ем untuk maskulin dan netral, -ой/-ей untuk feminin, dan -ами/-ями untuk jamak; kata ganti: со мной, с тобой, с ним, с ней. Selain setelah с (bersama), kasus ini dipakai untuk pekerjaan setelah работать dan стать, serta setelah заниматься dan интересоваться.",
      examples: `
Я пью чай с молоком. | ya p'yu chay s molokom. | Saya minum teh dengan susu.
Мой брат работает врачом. | moy brat rabotayet vrachom. | Saudara laki-laki saya bekerja sebagai dokter.
Она занимается спортом. | ona zanimayetsya sportom. | Dia (pr) berolahraga.`,
    },
  ],

  italia: [
    {
      title: "Passato prossimo",
      body: "Kejadian yang sudah selesai, seperti 'sudah makan', memakai avere atau essere + participio passato: ho mangiato. Participio beraturan berakhiran -ato, -uto, atau -ito, tetapi banyak yang tak beraturan: visto (vedere), scritto (scrivere). essere dipakai untuk kata kerja gerak dan perubahan seperti andare dan partire, dan participio-nya menyesuaikan gender dan jumlah subjek: Maria è andata. Jebakannya: memakai avere untuk partire (hanno partito).",
      examples: `
Ho mangiato una pizza. | Saya makan pizza.
Siamo andati a Firenze. | Kami pergi ke Firenze.
Hai visto il film? | Apakah kamu sudah menonton film itu?`,
    },
    {
      title: "Imperfetto: kebiasaan dan latar cerita",
      body: "Hapus -re dari infinitif lalu tambahkan -vo, -vi, -va, -vamo, -vate, -vano (parlare → parlavo); essere tidak beraturan (ero, eri, era), dan fare menjadi facevo. Imperfetto dipakai untuk kebiasaan, keadaan, dan latar di masa lalu, sedangkan passato prossimo untuk kejadian yang selesai atau yang menyela.",
      examples: `
Da bambino giocavo a calcio ogni giorno. | Waktu kecil, saya bermain sepak bola setiap hari.
Era una bella giornata e il mare era calmo. | Hari itu cerah dan lautnya tenang.
Mentre guardavo la TV, è arrivato Marco. | Saat saya sedang menonton TV, Marco datang.`,
    },
    {
      title: "Futuro semplice",
      body: "Bahasa Indonesia cukup memakai 'akan', sedangkan bahasa Italia mengubah akhiran kata kerja. Hapus -e di akhir infinitif lalu tambahkan -ò, -ai, -à, -emo, -ete, -anno: finire menjadi finirò. Kata kerja -are juga mengubah -ar- menjadi -er-: telefonare menjadi telefonerò. andare memakai akar pendek: andrò. Untuk rencana dekat, bentuk sekarang juga lazim. Jebakannya: mempertahankan -ar- (telefonarò) atau sisipan -isc- (finiscerò).",
      examples: `
Domani partirò per Roma. | Besok saya akan berangkat ke Roma.
L'anno prossimo studierò l'italiano. | Tahun depan saya akan belajar bahasa Italia.
Stasera mangiamo a casa. | Malam ini kami makan di rumah.`,
    },
    {
      title: "Perbandingan: più … di",
      body: "'Lebih' adalah più + sifat, dan 'kurang' adalah meno + sifat. 'Daripada' punya dua bentuk: di sebelum nama, kata benda, atau kata ganti (più alto di me), dan che saat membandingkan dua kata kerja atau dua kata sifat (più facile parlare che scrivere). di melebur dengan artikel: dell'autobus. Untuk 'paling', pakai il/la più + sifat, lalu di untuk kelompoknya. Jebakannya: memakai che sebelum kata benda, atau menulis più migliore.",
      examples: `
Roma è più grande di Firenze. | Roma lebih besar daripada Firenze.
È più facile parlare che scrivere. | Berbicara lebih mudah daripada menulis.
È il gelato migliore della città. | Ini gelato terbaik di kota.`,
    },
  ],

  thai: [
    {
      title: "Sudah dan pernah: แล้ว dan เคย",
      body: "Kata kerja Thai tidak berubah, jadi masa lalu ditunjukkan oleh keterangan waktu atau kata bantu. แล้ว di akhir kalimat sama dengan 'sudah': ฉันกินข้าวแล้ว. เคย di depan kata kerja sama dengan 'pernah': เขาเคยมาเมืองไทยสองครั้ง. 'Belum pernah' adalah ยังไม่เคย sebelum kata kerja, dan pertanyaan 'sudah … belum?' ditutup dengan หรือยัง. Jebakannya: menaruh แล้ว di depan kata kerja seperti 'sudah', atau memakai เคย untuk peristiwa yang baru selesai.",
      examples: `
ฉันกินข้าวแล้ว | chan kin khao laeo. | Saya sudah makan.
เมื่อวานฉันไปตลาด | muea wan chan pai talat. | Kemarin saya pergi ke pasar.
คุณเคยไปเชียงใหม่ไหม | khun khoei pai Chiang Mai mai? | Apakah kamu pernah ke Chiang Mai?`,
    },
    {
      title: "Masa depan dengan จะ",
      body: "Seperti 'akan', จะ diletakkan setelah subjek dan tepat di depan kata kerja: พรุ่งนี้ฉันจะไปทะเล. Kata kerjanya sendiri tidak berubah, dan keterangan waktu biasanya di awal kalimat. ตั้งใจจะ + kata kerja berarti berniat. 'Tidak akan' adalah จะไม่, dengan จะ lebih dulu: ฉันจะไม่ไปทำงาน. Jebakannya: menerjemahkan 'tidak akan' kata per kata menjadi ไม่จะ, atau menaruh จะ di belakang kata kerja seperti มาจะ.",
      examples: `
พรุ่งนี้ฉันจะไปทะเล | phrung ni chan cha pai thale. | Besok saya akan pergi ke laut.
ปีหน้าเขาจะเรียนภาษาไทย | pi na khao cha rian phasa thai. | Tahun depan dia akan belajar bahasa Thai.
ฉันตั้งใจจะออกกำลังกายทุกวัน | chan tang chai cha ok kamlang kai thuk wan. | Saya berniat berolahraga setiap hari.`,
    },
    {
      title: "Perbandingan: กว่า dan ที่สุด",
      body: "Dalam bahasa Indonesia 'lebih' datang sebelum kata sifat, tetapi dalam bahasa Thai กว่า datang sesudahnya: A + sifat + กว่า + B berarti A lebih … daripada B, misalnya รถไฟเร็วกว่ารถเมล์. Tidak perlu kata 'daripada' lagi, karena กว่า sudah mencakupnya. Untuk 'paling' di antara banyak hal, pakai sifat + ที่สุด: ร้านนี้อร่อยที่สุด. Jebakannya: menaruh กว่า di depan kata sifat seperti 'lebih', atau menggabungkan กว่า dengan ที่สุด.",
      examples: `
รถไฟเร็วกว่ารถเมล์ | rot fai reo kwa rot me. | Kereta lebih cepat daripada bus.
วันนี้ร้อนกว่าเมื่อวาน | wan ni ron kwa muea wan. | Hari ini lebih panas daripada kemarin.
ร้านนี้อร่อยที่สุด | ran ni aroi thi sut. | Warung ini paling enak.`,
    },
    {
      title: "Bisa: ได้, เป็น, dan ไหว",
      body: "Ketiganya diletakkan setelah kata kerja dan objeknya. ได้ berarti bisa secara umum atau boleh, เป็น berarti bisa karena sudah belajar caranya (berenang, menyetir), dan ไหว berarti sanggup secara tenaga, biasanya dalam bentuk ไม่ไหว. Negatifnya ไม่ได้, ไม่เป็น, ไม่ไหว. Hati-hati: ได้ di depan kata kerja bermakna lain (sempat atau sudah melakukan).",
      examples: `
ฉันพูดภาษาไทยได้นิดหน่อย | chan phut phasa thai dai nit noi. | Saya bisa berbicara bahasa Thai sedikit.
เขาว่ายน้ำไม่เป็น | khao wai nam mai pen. | Dia tidak bisa berenang.
ฉันเดินไม่ไหวแล้ว | chan doen mai wai laeo. | Saya sudah tidak sanggup berjalan lagi.`,
    },
  ],

  hindi: [
    {
      title: "Bentuk lampau mengikuti gender",
      body: "Kata kerja lampau Hindi berakhiran -ā untuk maskulin, -ī untuk feminin, dan -e untuk maskulin jamak: वह गया, सीता गई, दोस्त आए. Pada kata kerja intransitif seperti जाना dan आना, akhiran mengikuti subjek. Pada kata kerja transitif seperti खाना, पढ़ना, dan पीना, subjek diberi ने dan kata kerja justru mengikuti objek: मैंने चाय पी, karena चाय feminin. Jebakannya: menyesuaikan kata kerja dengan subjek setelah ने, misalnya लड़की ने पत्र लिखी.",
      examples: `
मैं बाज़ार गया। | maiṃ bāzār gayā. | Saya (lk) pergi ke pasar.
वह कल दिल्ली आई। | vah kal Dillī āī. | Dia (pr) datang ke Delhi kemarin.
मैंने खाना खाया। | maiṃne khānā khāyā. | Saya sudah makan.`,
    },
    {
      title: "Kebiasaan dan latar masa lalu: करता था, कर रहा था",
      body: "Kebiasaan di masa lalu memakai batang kata + -tā/-tī/-te lalu था/थी/थे: मैं खेलता था (dulu saya biasa bermain). Kegiatan yang sedang berlangsung di masa lalu memakai batang kata + रहा/रही/रहे lalu था/थी/थे. Keduanya mengikuti gender dan jumlah subjek (perempuan jamak atau hormat: थीं), dan subjeknya tidak diberi ने walaupun kata kerjanya transitif.",
      examples: `
बचपन में मैं रोज़ क्रिकेट खेलता था। | bachpan meṃ maiṃ roz krikeṭ kheltā thā. | Waktu kecil saya (lk) bermain kriket setiap hari.
वह पहले दिल्ली में रहती थी। | vah pahle Dillī meṃ rahtī thī. | Dulu dia (pr) tinggal di Delhi.
जब तुमने फ़ोन किया, मैं खाना खा रहा था। | jab tumne fon kiyā, maiṃ khānā khā rahā thā. | Ketika kamu menelepon, saya (lk) sedang makan.`,
    },
    {
      title: "Masa depan: -ūṃgā dan -egā",
      body: "Bahasa Indonesia cukup memakai 'akan', tetapi kata kerja Hindi mendapat akhiran yang mengikuti pelaku dan gendernya. Pada batang kata ditambahkan -ūṃgā untuk मैं (जाऊँगा), -egā untuk वह (जाएगा), dan -eṃge untuk हम, आप, dan वे (खेलेंगे). Untuk perempuan, akhiran -gā berubah menjadi -gī: वह करेगी. आप selalu memakai bentuk jamak. Jebakannya: penutur perempuan memakai -egī untuk मैं, padahal मैं tetap memakai -ūṃ-: मैं करूँगी.",
      examples: `
मैं कल जाऊँगा। | maiṃ kal jāūṃgā. | Saya (lk) akan pergi besok.
वह हिंदी सीखेगी। | vah hindī sīkhegī. | Dia (pr) akan belajar bahasa Hindi.
हम फ़िल्म देखेंगे। | ham film dekheṃge. | Kami akan menonton film.`,
    },
    {
      title: "Perbandingan: से ज़्यादा dan सबसे",
      body: "से sama dengan 'daripada', tetapi letaknya di belakang pembanding, lalu kata sifat menyusul: हाथी घोड़े से बड़ा है (gajah lebih besar daripada kuda). Kata benda maskulin berakhiran -ā berubah ke -e sebelum से (घोड़ा menjadi घोड़े से), dan kata ganti melebur: मुझसे, उससे. ज़्यादा (lebih) boleh ditambahkan atau dihilangkan. Untuk 'paling', pakai सबसे tepat di depan kata sifat: सबसे अच्छा. Jebakannya: menulis मैं से, padahal yang benar मुझसे.",
      examples: `
ट्रेन बस से तेज़ है। | ṭren bas se tez hai. | Kereta lebih cepat daripada bus.
यह किताब उससे ज़्यादा दिलचस्प है। | yah kitāb usse zyādā dilcasp hai. | Buku ini lebih menarik daripada buku itu.
यह सबसे अच्छा होटल है। | yah sabse achchhā hoṭal hai. | Ini hotel terbaik.`,
    },
  ],
};

export function grammarB1For(slug: string): Grammar[] {
  return (RAW[slug] ?? []).map((g) => ({ ...g, examples: examples(g.examples) }));
}
