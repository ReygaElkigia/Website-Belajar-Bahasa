import { examples } from "./define";
import type { Grammar } from "./types";

/**
 * Catatan tata bahasa B2, C1, dan C2 per bahasa. Diisi bertahap: bahasa yang
 * belum punya catatan untuk suatu level tidak menampilkan bagian itu.
 * Format contoh sama dengan catatan lain: `teks | romanisasi | arti` atau `teks | arti`.
 */

export type AdvancedLevel = "B2" | "C1" | "C2";
type Raw = { title: string; body: string; examples: string };

export const ADVANCED_FOCUS: Record<AdvancedLevel, string> = {
  B2: "Berargumen dengan runtut, mengandaikan, dan melaporkan ucapan orang lain.",
  C1: "Struktur kalimat yang padat dan resmi, penekanan, dan nuansa makna.",
  C2: "Gaya, register, dan pilihan kata yang membedakan penutur mahir dari penutur fasih.",
};

const RAW: Record<string, Partial<Record<AdvancedLevel, Raw[]>>> = {
  inggris: {
    B2: [
      {
        title: "Kalimat pengandaian tipe 2 dan 3",
        body: "Tipe 2 (if + past simple, would + bentuk dasar) untuk hal yang tidak nyata sekarang. Tipe 3 (if + past perfect, would have + bentuk ketiga) untuk masa lalu yang tidak terjadi, sering untuk penyesalan. Di tipe 2, were dipakai untuk semua subjek dalam gaya baku.",
        examples: `
If I had more time, I would learn Japanese. | Kalau saya punya lebih banyak waktu, saya akan belajar bahasa Jepang.
If I were you, I would accept the offer. | Kalau saya jadi kamu, saya akan menerima tawarannya.
If we had left earlier, we wouldn't have missed the train. | Kalau kita berangkat lebih awal, kita tidak akan ketinggalan kereta.`,
      },
      {
        title: "Kalimat pasif di berbagai kala",
        body: "Bentuk pasif = be + bentuk ketiga, dan be mengikuti kalanya. Pasif dipakai saat pelaku tidak penting atau tidak diketahui, terutama dalam berita dan tulisan resmi. Pelaku bisa disebut dengan by.",
        examples: `
The bridge is being repaired. | Jembatan itu sedang diperbaiki.
The results will be announced next week. | Hasilnya akan diumumkan minggu depan.
The law has been criticised by many experts. | Undang-undang itu telah dikritik oleh banyak ahli.`,
      },
      {
        title: "Kalimat tidak langsung (reported speech)",
        body: "Saat melaporkan ucapan, kala biasanya mundur satu langkah (is → was, will → would, has done → had done), dan kata ganti serta keterangan waktu ikut berubah (tomorrow → the next day). Pertanyaan berubah menjadi susunan kalimat biasa.",
        examples: `
She said that she was tired. | Dia bilang bahwa dia lelah.
He told me he would call the next day. | Dia bilang kepada saya dia akan menelepon keesokan harinya.
They asked where I lived. | Mereka bertanya di mana saya tinggal.`,
      },
      {
        title: "Klausa relatif: who, which, that, whose",
        body: "Klausa relatif menjelaskan kata benda. Klausa penentu (tanpa koma) membatasi makna dan boleh memakai that. Klausa tambahan (dengan koma) hanya memberi informasi lain dan tidak boleh memakai that.",
        examples: `
The colleague who helped me is from Surabaya. | Rekan kerja yang membantu saya berasal dari Surabaya.
My laptop, which I bought last year, has broken. | Laptop saya, yang saya beli tahun lalu, rusak.
That's the author whose book won the prize. | Itu penulis yang bukunya memenangkan penghargaan.`,
      },
    ],
    C1: [
      {
        title: "Inversi untuk penekanan",
        body: "Dalam gaya resmi, kata keterangan negatif atau terbatas di awal kalimat diikuti susunan seperti pertanyaan: kata kerja bantu lalu subjek. Contohnya never, rarely, not only, no sooner, only then.",
        examples: `
Never have I seen such a beautiful view. | Belum pernah saya melihat pemandangan seindah itu.
Not only did she finish the report, but she also presented it. | Dia tidak hanya menyelesaikan laporannya, tetapi juga mempresentasikannya.
No sooner had we arrived than it started to rain. | Begitu kami tiba, hujan langsung turun.`,
      },
      {
        title: "Kalimat cleft: It is … that dan What … is",
        body: "Kalimat cleft memecah satu kalimat menjadi dua bagian untuk menyorot satu unsur. It is/was … that menyorot pelaku atau keterangan; What … is/was menyorot tindakan atau gagasan.",
        examples: `
It was the price that surprised me, not the quality. | Yang mengejutkan saya adalah harganya, bukan kualitasnya.
What we need is a clear strategy. | Yang kita butuhkan adalah strategi yang jelas.
It is only recently that the problem has been recognised. | Baru belakangan inilah masalah itu diakui.`,
      },
      {
        title: "Nominalisasi dalam tulisan akademik",
        body: "Tulisan akademik dan resmi sering mengubah kata kerja menjadi kata benda agar padat dan objektif: decide → decision, analyse → analysis, grow → growth. Kalimatnya jadi berpusat pada gagasan, bukan pada orang.",
        examples: `
The government's decision to raise taxes caused protests. | Keputusan pemerintah menaikkan pajak memicu protes.
An analysis of the data revealed a clear trend. | Analisis data memperlihatkan tren yang jelas.
The rapid growth of cities poses new challenges. | Pertumbuhan kota yang pesat menimbulkan tantangan baru.`,
      },
      {
        title: "Modal untuk dugaan di masa lalu",
        body: "must have, might/may have, can't have + bentuk ketiga menyatakan seberapa yakin kita tentang kejadian lampau. should have menyatakan sesuatu yang seharusnya terjadi tetapi tidak.",
        examples: `
She must have left already; her coat is gone. | Dia pasti sudah pergi; mantelnya tidak ada.
They might have missed the announcement. | Mungkin mereka tidak mendengar pengumumannya.
You should have told me earlier. | Seharusnya kamu memberi tahu saya lebih awal.`,
      },
    ],
    C2: [
      {
        title: "Subjunctive dan bentuk resmi",
        body: "Setelah kata seperti insist, recommend, it is essential that, bahasa Inggris resmi memakai bentuk dasar kata kerja untuk semua subjek (subjunctive). Bentuk ini juga muncul dalam ungkapan baku seperti be that as it may.",
        examples: `
The committee recommended that the project be postponed. | Komite merekomendasikan agar proyek itu ditunda.
It is essential that every member attend the meeting. | Sangat penting setiap anggota menghadiri rapat.
Be that as it may, we must proceed. | Walau demikian, kita harus melanjutkan.`,
      },
      {
        title: "Hedging: menahan klaim dalam tulisan ilmiah",
        body: "Penulis mahir jarang membuat klaim mutlak. Mereka memakai kata kerja dan keterangan yang menahan klaim (suggest, appear, tend to, arguably, to some extent) agar argumen tetap jujur dan sulit dibantah.",
        examples: `
The findings suggest that the effect may be temporary. | Temuan ini menunjukkan bahwa efeknya mungkin hanya sementara.
This approach is arguably the most effective. | Pendekatan ini bisa dibilang yang paling efektif.
Prices tend to rise during the holiday season. | Harga cenderung naik selama musim liburan.`,
      },
      {
        title: "Register: formal, netral, dan santai",
        body: "Penutur C2 memilih kata sesuai situasi. Kata kerja frasal sering terdengar santai, sedangkan padanan Latin terdengar resmi: find out → ascertain, put off → postpone, get → obtain. Memakai register yang salah membuat tulisan terasa janggal walau tata bahasanya benar.",
        examples: `
We need to find out why sales dropped. | Kita perlu mencari tahu mengapa penjualan turun. (netral)
We must ascertain the cause of the decline. | Kita harus memastikan penyebab penurunan tersebut. (resmi)
The meeting has been postponed until further notice. | Rapat ditunda sampai pemberitahuan lebih lanjut.`,
      },
      {
        title: "Ellipsis dan substitusi",
        body: "Penutur mahir menghindari pengulangan dengan menghilangkan bagian kalimat (ellipsis) atau menggantinya dengan do so, one, so, not. Ini membuat tulisan dan ucapan lebih ringkas dan alami.",
        examples: `
She wanted to resign, but she didn't dare to. | Dia ingin mengundurkan diri, tetapi tidak berani.
Will the project succeed? I hope so. | Apakah proyek itu akan berhasil? Saya harap begitu.
If you haven't read the report, please do so before Monday. | Kalau Anda belum membaca laporannya, mohon lakukan sebelum Senin.`,
      },
    ],
  },
  jepang: {
    B2: [
      {
        title: "Pasif dan kausatif-pasif: 〜られる dan 〜させられる",
        body: "Pasif (〜られる) dipakai bila subjek terkena tindakan, sering dengan nuansa dirugikan (pasif penderitaan). Kausatif-pasif (〜させられる, santai 〜される) berarti dipaksa melakukan sesuatu.",
        examples: `
財布を盗まれました。 | saifu o nusumaremashita. | Dompet saya dicuri.
雨に降られて、びしょぬれになった。 | ame ni furarete, bishonure ni natta. | Saya kehujanan sampai basah kuyup.
子どものころ、毎日ピアノを練習させられた。 | kodomo no koro, mainichi piano o renshū saserareta. | Waktu kecil, saya dipaksa berlatih piano setiap hari.`,
      },
      {
        title: "Keigo: sonkeigo dan kenjōgo",
        body: "Sonkeigo meninggikan tindakan orang lain (いらっしゃる, 召し上がる, ご覧になる), kenjōgo merendahkan tindakan sendiri (参る, いただく, 拝見する). Di tempat kerja, keduanya dipakai bersama bentuk ます.",
        examples: `
部長は明日、大阪にいらっしゃいます。 | buchō wa ashita, Ōsaka ni irasshaimasu. | Pak kepala bagian besok pergi ke Osaka.
資料を拝見しました。 | shiryō o haiken shimashita. | Saya sudah melihat dokumennya.
私が駅までお送りします。 | watashi ga eki made o-okuri shimasu. | Saya akan mengantar Anda sampai stasiun.`,
      },
      {
        title: "〜わけだ dan 〜わけではない",
        body: "〜わけだ menyimpulkan sesuatu yang masuk akal dari informasi sebelumnya (pantas saja). 〜わけではない menyangkal sebagian: tidak berarti bahwa.",
        examples: `
十年も日本に住んでいたのか。日本語が上手なわけだ。 | jūnen mo Nihon ni sunde ita no ka. Nihongo ga jōzu na wake da. | Sepuluh tahun tinggal di Jepang? Pantas bahasa Jepangnya bagus.
肉が嫌いなわけではありません。 | niku ga kirai na wake de wa arimasen. | Bukan berarti saya tidak suka daging.
高ければいいというわけではない。 | takakereba ii to iu wake de wa nai. | Mahal belum tentu bagus.`,
      },
      {
        title: "〜ようにする dan 〜ことにする",
        body: "〜ようにする berarti berusaha membiasakan sesuatu. 〜ことにする menyatakan keputusan sendiri, sedangkan 〜ことになる menyatakan keputusan dari luar atau hasil keadaan.",
        examples: `
毎日野菜を食べるようにしています。 | mainichi yasai o taberu yō ni shite imasu. | Saya berusaha makan sayur setiap hari.
来年、留学することにしました。 | rainen, ryūgaku suru koto ni shimashita. | Saya memutuskan kuliah di luar negeri tahun depan.
来月から大阪に転勤することになりました。 | raigetsu kara Ōsaka ni tenkin suru koto ni narimashita. | Mulai bulan depan saya dipindahtugaskan ke Osaka.`,
      },
    ],
    C1: [
      {
        title: "Gaya tulis である",
        body: "Tulisan akademik, koran, dan esai memakai gaya である, bukan です/ます. だ menjadi である, dan kalimat sering ditutup dengan 〜と考えられる atau 〜と言える untuk menahan klaim.",
        examples: `
この問題は社会全体の課題である。 | kono mondai wa shakai zentai no kadai de aru. | Masalah ini adalah tantangan bagi seluruh masyarakat.
少子化は経済にも影響を与えると考えられる。 | shōshika wa keizai ni mo eikyō o ataeru to kangaerareru. | Penurunan angka kelahiran diperkirakan juga memengaruhi ekonomi.
これは一つの転換点と言えるだろう。 | kore wa hitotsu no tenkanten to ieru darō. | Ini bisa dikatakan sebagai satu titik balik.`,
      },
      {
        title: "Partikel majemuk resmi: 〜において, 〜に対して, 〜に関して",
        body: "Bahasa tulis memakai partikel majemuk: 〜において (di/dalam, setara で), 〜に対して (terhadap), 〜に関して (mengenai), 〜によって (oleh/tergantung). Bentuk sebelum kata benda: 〜における, 〜に対する, 〜に関する.",
        examples: `
会議は東京において行われた。 | kaigi wa Tōkyō ni oite okonawareta. | Rapat diadakan di Tokyo.
学生に対する支援が不足している。 | gakusei ni taisuru shien ga fusoku shite iru. | Dukungan terhadap mahasiswa masih kurang.
環境に関する法律が改正された。 | kankyō ni kansuru hōritsu ga kaisei sareta. | Undang-undang tentang lingkungan telah direvisi.`,
      },
      {
        title: "〜ざるを得ない dan 〜を余儀なくされる",
        body: "〜ざるを得ない berarti terpaksa (tidak bisa tidak). 〜を余儀なくされる adalah bentuk pasif yang sangat resmi: dipaksa keadaan untuk melakukan sesuatu.",
        examples: `
予算が足りないので、計画を見直さざるを得ない。 | yosan ga tarinai node, keikaku o minaosazaru o enai. | Karena anggaran kurang, rencananya terpaksa ditinjau ulang.
台風のため、イベントは中止を余儀なくされた。 | taifū no tame, ibento wa chūshi o yoginaku sareta. | Karena topan, acara itu terpaksa dibatalkan.
そう言われたら、認めざるを得ない。 | sō iwaretara, mitomezaru o enai. | Kalau dikatakan begitu, saya terpaksa mengakuinya.`,
      },
      {
        title: "Konsesi: 〜ものの dan 〜にもかかわらず",
        body: "〜ものの (walaupun …, tetapi) dan 〜にもかかわらず (meskipun, terlepas dari) menyatakan hasil yang berlawanan dengan harapan. Keduanya lebih resmi daripada のに.",
        examples: `
大学は卒業したものの、仕事が見つからない。 | daigaku wa sotsugyō shita mono no, shigoto ga mitsukaranai. | Walaupun sudah lulus kuliah, saya belum menemukan pekerjaan.
悪天候にもかかわらず、多くの人が集まった。 | akutenkō ni mo kakawarazu, ōku no hito ga atsumatta. | Meskipun cuaca buruk, banyak orang berkumpul.
努力したにもかかわらず、結果は出なかった。 | doryoku shita ni mo kakawarazu, kekka wa denakatta. | Meskipun sudah berusaha, hasilnya tidak muncul.`,
      },
    ],
    C2: [
      {
        title: "Surat bisnis: 拝啓, salam musim, dan 敬具",
        body: "Surat resmi Jepang punya kerangka tetap: pembuka 拝啓, salam musim (時候の挨拶), ucapan terima kasih atas hubungan baik, isi, lalu penutup 敬具. Email bisnis lebih ringkas, tetapi tetap memakai いつもお世話になっております.",
        examples: `
拝啓 晩秋の候、貴社ますますご清栄のこととお喜び申し上げます。 | haikei, banshū no kō, kisha masumasu go-seiei no koto to o-yorokobi mōshiagemasu. | Dengan hormat, di akhir musim gugur ini kami turut bergembira atas kemajuan perusahaan Anda.
いつもお世話になっております。 | itsumo o-sewa ni natte orimasu. | Terima kasih atas kerja samanya selama ini.
今後ともよろしくお願い申し上げます。敬具 | kongo tomo yoroshiku o-negai mōshiagemasu. keigu | Kami mohon kerja samanya ke depan. Hormat kami.`,
      },
      {
        title: "Ungkapan tidak langsung: 〜かねる, 〜ではないだろうか",
        body: "Penolakan dan pendapat dalam bahasa Jepang lanjut sering diperhalus. 〜かねる berarti sulit (tidak bisa) dilakukan dengan sopan; 〜ではないだろうか menyampaikan pendapat sebagai pertanyaan retoris.",
        examples: `
申し訳ございませんが、そのご要望にはお応えしかねます。 | mōshiwake gozaimasen ga, sono go-yōbō ni wa o-kotae shikanemasu. | Mohon maaf, kami tidak dapat memenuhi permintaan itu.
むしろ制度そのものに問題があるのではないだろうか。 | mushiro seido sono mono ni mondai ga aru no de wa nai darō ka. | Bukankah justru sistem itu sendiri yang bermasalah?
即答しかねますので、検討させてください。 | sokutō shikanemasu node, kentō sasete kudasai. | Saya belum bisa langsung menjawab, izinkan saya mempertimbangkannya.`,
      },
      {
        title: "Sisa bahasa klasik: 〜べく, 〜ずに, 〜ねばならない",
        body: "Tulisan resmi masih memakai bentuk klasik: 〜べく (agar, untuk), 〜ずに/〜ず (tanpa), 〜ねばならない (harus), 〜得る (mungkin). Bentuk ini memberi kesan padat dan berwibawa.",
        examples: `
問題を解決すべく、委員会が設置された。 | mondai o kaiketsu subeku, iinkai ga secchi sareta. | Untuk menyelesaikan masalah itu, sebuah komite dibentuk.
彼は何も言わずに去った。 | kare wa nani mo iwazu ni satta. | Dia pergi tanpa berkata apa-apa.
誰にでも起こり得ることだ。 | dare ni demo okoriuru koto da. | Itu bisa terjadi pada siapa saja.`,
      },
      {
        title: "Kanyōku: ungkapan dengan bagian tubuh",
        body: "Penutur mahir memakai banyak kanyōku (慣用句), ungkapan tetap yang maknanya tidak harfiah, terutama dengan bagian tubuh: 顔が広い, 耳が痛い, 腹が立つ, 頭が上がらない.",
        examples: `
彼は顔が広いから、誰でも知っている。 | kare wa kao ga hiroi kara, dare demo shitte iru. | Dia punya banyak kenalan, jadi kenal siapa saja.
先生の話は耳が痛かった。 | sensei no hanashi wa mimi ga itakatta. | Kata-kata guru itu menusuk (karena benar tentang saya).
母には頭が上がらない。 | haha ni wa atama ga agaranai. | Saya tidak bisa membantah ibu (karena berutang budi).`,
      },
    ],
  },
  korea: {
    B2: [
      {
        title: "Kalimat tidak langsung: -다고 하다, -냐고 하다",
        body: "Untuk melaporkan ucapan orang lain, kalimat pernyataan memakai -다고/-ㄴ다고 하다, pertanyaan -냐고 하다, ajakan -자고 하다, dan perintah -(으)라고 하다. Dalam percakapan sering disingkat: -대요, -냬요, -재요, -래요.",
        examples: `
친구가 내일 바쁘다고 했어요. | chinguga naeil bappeudago haesseoyo. | Teman saya bilang besok dia sibuk.
선생님이 언제 오냐고 물어보셨어요. | seonsaengnimi eonje onyago mureobosyeosseoyo. | Guru bertanya kapan saya datang.
엄마가 일찍 자라고 하셨어요. | eommaga iljjik jarago hasyeosseoyo. | Ibu menyuruh saya tidur lebih awal.`,
      },
      {
        title: "Pasif: -이/히/리/기- dan -아/어지다",
        body: "Banyak kata kerja punya bentuk pasif dengan sisipan -이/히/리/기- (보다 → 보이다, 잡다 → 잡히다, 열다 → 열리다, 안다 → 안기다). Kata kerja lain memakai -아/어지다. Pelaku ditandai -에게/-에 의해.",
        examples: `
창문이 바람에 열렸어요. | changmuni barame yeollyeosseoyo. | Jendela terbuka oleh angin.
도둑이 경찰에게 잡혔어요. | dodugi gyeongchalege japyeosseoyo. | Pencuri itu ditangkap polisi.
이 건물은 100년 전에 지어졌어요. | i geonmureun baengnyeon jeone jieojyeosseoyo. | Gedung ini dibangun 100 tahun lalu.`,
      },
      {
        title: "Pengandaian masa lalu: -았/었더라면",
        body: "-았/었더라면 … -았/었을 거예요 menyatakan pengandaian tentang masa lalu yang tidak terjadi, sering untuk penyesalan.",
        examples: `
일찍 출발했더라면 기차를 놓치지 않았을 거예요. | iljjik chulbalhaetdeoramyeon gichareul nochiji anasseul geoyeyo. | Kalau berangkat lebih awal, saya tidak akan ketinggalan kereta.
그때 열심히 공부했더라면 좋았을 텐데요. | geuttae yeolsimhi gongbuhaetdeoramyeon joasseul tendeyo. | Andai waktu itu saya belajar dengan giat.
네가 말해 줬더라면 도와줬을 거야. | nega malhae jwotdeoramyeon dowajwosseul geoya. | Kalau kamu bilang, aku pasti membantu.`,
      },
      {
        title: "Perbandingan: -(으)ㄴ/는 반면(에)",
        body: "-(으)ㄴ/는 반면(에) mempertentangkan dua sisi dari satu hal: sementara …, di sisi lain. Lebih resmi daripada -지만.",
        examples: `
이 동네는 교통이 편리한 반면에 집값이 비싸요. | i dongneneun gyotongi pyeollihan banmyeone jipgapsi bissayo. | Lingkungan ini transportasinya mudah, tetapi harga rumahnya mahal.
형은 활발한 반면 동생은 조용해요. | hyeongeun hwalbalhan banmyeon dongsaengeun joyonghaeyo. | Kakaknya lincah, sementara adiknya pendiam.
재택근무는 편한 반면에 외로울 수 있어요. | jaetaekgeunmuneun pyeonhan banmyeone oeroul su isseoyo. | Kerja dari rumah memang nyaman, tetapi bisa terasa sepi.`,
      },
    ],
    C1: [
      {
        title: "Gaya tulis -(ㄴ/는)다",
        body: "Koran, esai, dan tulisan akademik memakai bentuk -다/-ㄴ다/-는다, bukan -요 atau -습니다. Soal menulis TOPIK 53–54 juga wajib memakai gaya ini.",
        examples: `
저출산 문제는 사회 전체의 과제이다. | jeochulsan munjeneun sahoe jeonchaeui gwajeida. | Masalah rendahnya angka kelahiran adalah tantangan seluruh masyarakat.
많은 사람들이 재택근무를 선호한다. | maneun saramdeuri jaetaekgeunmureul seonhohanda. | Banyak orang lebih menyukai kerja dari rumah.
이 결과는 시사하는 바가 크다. | i gyeolgwaneun sisahaneun baga keuda. | Hasil ini sangat bermakna.`,
      },
      {
        title: "-(으)ㅁ에도 불구하고 dan -기는 하지만",
        body: "-(으)ㅁ에도 불구하고 (meskipun …) adalah konsesi resmi dengan kata benda bentuk -(으)ㅁ. -기는 하지만 mengakui satu hal lalu membantah sebagian.",
        examples: `
비가 왔음에도 불구하고 많은 사람이 모였다. | biga wasseumedo bulguhago maneun sarami moyeotda. | Meskipun hujan, banyak orang berkumpul.
노력했음에도 불구하고 결과가 좋지 않았다. | noryeokaesseumedo bulguhago gyeolgwaga jochi anatda. | Meskipun sudah berusaha, hasilnya tidak baik.
비싸기는 하지만 품질이 좋다. | bissagineun hajiman pumjiri jota. | Memang mahal, tetapi kualitasnya bagus.`,
      },
      {
        title: "Merujuk sumber: -에 따르면, -에 의하면",
        body: "Tulisan resmi menyebut sumber dengan -에 따르면/-에 의하면 (menurut) dan menutup kalimat dengan bentuk tidak langsung -다고 한다 atau -(으)ㄴ/는 것으로 나타났다 (diketahui bahwa).",
        examples: `
조사에 따르면 청년층의 독서량이 줄었다고 한다. | josae ttareumyeon cheongnyeoncheungui dokseoryangi jureotdago handa. | Menurut survei, jumlah bacaan anak muda menurun.
연구 결과 수면 시간이 짧을수록 집중력이 떨어지는 것으로 나타났다. | yeongu gyeolgwa sumyeon sigani jjalbeulsurok jipjungnyeogi tteoreojineun geoseuro natanatda. | Penelitian menunjukkan bahwa makin singkat tidur, makin turun konsentrasi.
보도에 의하면 회담이 연기되었다. | bodoe uihamyeon hoedami yeongidoeeotda. | Menurut laporan, perundingan itu ditunda.`,
      },
      {
        title: "-기 마련이다 dan -(으)ㄹ 수밖에 없다",
        body: "-기 마련이다 menyatakan sesuatu yang wajar atau pasti terjadi. -(으)ㄹ 수밖에 없다 berarti mau tidak mau, tidak ada pilihan lain.",
        examples: `
처음에는 누구나 실수하기 마련이다. | cheoeumeneun nuguna silsuhagi maryeonida. | Di awal, siapa pun wajar berbuat salah.
예산이 부족해서 계획을 바꿀 수밖에 없었다. | yesani bujokaeseo gyehoegeul bakkul subakke eopseotda. | Karena anggaran kurang, rencananya terpaksa diubah.
시간이 지나면 잊히기 마련이다. | sigani jinamyeon ichigi maryeonida. | Seiring waktu, semuanya pasti terlupakan.`,
      },
    ],
    C2: [
      {
        title: "Bahasa surat resmi: -하오니, -하시기 바랍니다",
        body: "Surat dan pengumuman resmi memakai ungkapan baku: -하오니 (karena …, maka), -하시기 바랍니다 (dimohon), -하여 주시기 바랍니다, dan penutup 감사합니다 atau 이상입니다.",
        examples: `
행사가 취소되었사오니 양해하여 주시기 바랍니다. | haengsaga chwisodoeeotsaoni yanghaehayeo jusigi baramnida. | Acara dibatalkan, mohon pengertiannya.
자세한 내용은 첨부 파일을 참고하시기 바랍니다. | jasehan naeyongeun cheombu paireul chamgohasigi baramnida. | Untuk rinciannya, mohon lihat berkas terlampir.
문의 사항이 있으시면 연락 주시기 바랍니다. | munui sahangi isseusimyeon yeollak jusigi baramnida. | Bila ada pertanyaan, mohon hubungi kami.`,
      },
      {
        title: "Ungkapan halus: -(으)ㄹ 듯하다, -지 않을까 싶다",
        body: "Penutur mahir memperhalus pendapat: -(으)ㄹ 듯하다 (tampaknya), -지 않을까 싶다 (saya kira jangan-jangan), -는 게 어떨까 싶다 (bagaimana kalau). Ini terdengar sopan dan berhati-hati.",
        examples: `
이번 계획은 다시 검토하는 게 어떨까 싶습니다. | ibeon gyehoegeun dasi geomtohaneun ge eotteolkka sipseumnida. | Mungkin sebaiknya rencana ini ditinjau ulang.
오히려 제도 자체에 문제가 있지 않을까 싶다. | ohiryeo jedo jachee munjega itji aneulkka sipda. | Jangan-jangan justru sistem itu sendiri yang bermasalah.
곧 비가 올 듯하다. | got biga ol deutada. | Tampaknya sebentar lagi akan hujan.`,
      },
      {
        title: "Kosakata Sino-Korea untuk register tinggi",
        body: "Banyak kata asli Korea punya padanan Sino-Korea (한자어) yang terdengar lebih resmi: 알아보다 → 조사하다, 바꾸다 → 변경하다, 늦추다 → 연기하다. Tulisan C2 memilih register yang tepat sesuai konteks.",
        examples: `
원인을 알아봐야 해요. | woinneul arabwaya haeyo. | Kita harus mencari tahu penyebabnya. (santai)
원인을 조사할 필요가 있다. | woinneul josahal piryoga itda. | Penyebabnya perlu diselidiki. (resmi)
회의가 다음 주로 연기되었습니다. | hoeuiga daeum juro yeongidoeeotseumnida. | Rapat ditunda ke minggu depan.`,
      },
      {
        title: "Sajaseong-eo (사자성어) dan peribahasa",
        body: "Ungkapan empat suku kata dari aksara Han (사자성어) sering muncul di tulisan dan pidato: 일석이조 (sekali dayung dua pulau), 유비무환 (sedia payung sebelum hujan), 동문서답 (jawaban yang tidak nyambung).",
        examples: `
자전거 출퇴근은 운동도 되고 돈도 아끼니 일석이조이다. | jajeongeo chultoegeuneun undongdo doego dondo akkini ilseogijoida. | Bersepeda ke kantor itu olahraga sekaligus hemat: sekali dayung dua pulau.
유비무환이라고, 미리 보험에 가입해 두었다. | yubimuhwanirago, miri boheome gaiphae dueotda. | Sedia payung sebelum hujan, jadi saya sudah ikut asuransi.
질문과 상관없는 동문서답을 했다. | jilmungwa sanggwaneomneun dongmunseodabeul haetda. | Dia memberi jawaban yang tidak nyambung dengan pertanyaannya.`,
      },
    ],
  },
};

export function grammarAdvancedFor(slug: string, level: AdvancedLevel): Grammar[] {
  return (RAW[slug]?.[level] ?? []).map((g) => ({ ...g, examples: examples(g.examples) }));
}

export function advancedGrammarLevels(slug: string): AdvancedLevel[] {
  return (["B2", "C1", "C2"] as AdvancedLevel[]).filter((lv) => (RAW[slug]?.[lv]?.length ?? 0) > 0);
}
