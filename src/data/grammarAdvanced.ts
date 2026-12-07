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
  mandarin: {
    B2: [
      {
        title: "Kalimat 被 (pasif)",
        body: "被 menandai pasif: subjek + 被 (+ pelaku) + kata kerja + unsur lain (了, hasil, arah). Secara tradisional dipakai untuk hal yang merugikan, tetapi kini juga netral dalam berita. Dalam lisan, 被 sering diganti 叫 atau 让.",
        examples: `
我的自行车被偷了。 | wǒ de zìxíngchē bèi tōu le. | Sepeda saya dicuri.
这个问题已经被解决了。 | zhège wèntí yǐjīng bèi jiějué le. | Masalah ini sudah diselesaikan.
他被公司派到上海工作。 | tā bèi gōngsī pài dào Shànghǎi gōngzuò. | Dia ditugaskan perusahaan bekerja di Shanghai.`,
      },
      {
        title: "Penghubung berpasangan: 不但……而且, 既……又, 即使……也",
        body: "Bahasa Mandarin lanjut banyak memakai penghubung berpasangan untuk menyusun argumen: 不但……而且 (tidak hanya … tetapi juga), 既……又 (baik … maupun), 即使……也 (sekalipun … tetap).",
        examples: `
他不但会说汉语，而且会写汉字。 | tā búdàn huì shuō Hànyǔ, érqiě huì xiě Hànzì. | Dia tidak hanya bisa berbahasa Mandarin, tetapi juga bisa menulis hanzi.
这个办法既省钱又省时间。 | zhège bànfǎ jì shěng qián yòu shěng shíjiān. | Cara ini hemat uang sekaligus hemat waktu.
即使下雨，比赛也照常进行。 | jíshǐ xià yǔ, bǐsài yě zhàocháng jìnxíng. | Sekalipun hujan, pertandingan tetap berlangsung.`,
      },
      {
        title: "Kalimat 把 dengan hasil dan arah",
        body: "把 memindahkan objek ke depan kata kerja untuk menekankan apa yang terjadi pada objek. Kata kerja wajib diikuti unsur lain: hasil (完, 好), arah (进去, 回来), atau tempat (在, 到).",
        examples: `
请把文件放在桌子上。 | qǐng bǎ wénjiàn fàng zài zhuōzi shang. | Tolong letakkan dokumen di atas meja.
我已经把报告写完了。 | wǒ yǐjīng bǎ bàogào xiěwán le. | Saya sudah menyelesaikan laporannya.
他把书带回家了。 | tā bǎ shū dài huí jiā le. | Dia membawa pulang bukunya.`,
      },
      {
        title: "Kalimat pengandaian: 如果……就, 要不是……就",
        body: "如果/要是……就 untuk syarat biasa. 要不是……就 (kalau bukan karena …) untuk kenyataan yang sudah terjadi, sering bermakna pengandaian terbalik tentang masa lalu.",
        examples: `
如果明天下雨，我们就改天去。 | rúguǒ míngtiān xià yǔ, wǒmen jiù gǎitiān qù. | Kalau besok hujan, kita pergi lain hari.
要不是你帮忙，我就完不成了。 | yàobúshì nǐ bāngmáng, wǒ jiù wán bù chéng le. | Kalau bukan karena bantuanmu, saya tidak akan selesai.
要是早知道，我就不来了。 | yàoshi zǎo zhīdào, wǒ jiù bù lái le. | Kalau tahu dari awal, saya tidak akan datang.`,
      },
    ],
    C1: [
      {
        title: "Bahasa tulis: 之, 其, 于, 以",
        body: "Tulisan resmi meminjam kata klasik: 之 (的), 其 (他的/它的), 于 (在/对/比), 以 (用/为了). Bentuk ini membuat kalimat padat dan resmi.",
        examples: `
这是解决问题的关键之一。 | zhè shì jiějué wèntí de guānjiàn zhī yī. | Ini salah satu kunci penyelesaian masalah.
该公司成立于1998年。 | gāi gōngsī chénglì yú yī jiǔ jiǔ bā nián. | Perusahaan itu didirikan pada tahun 1998.
政府采取措施以减少污染。 | zhèngfǔ cǎiqǔ cuòshī yǐ jiǎnshǎo wūrǎn. | Pemerintah mengambil langkah untuk mengurangi polusi.`,
      },
      {
        title: "Penekanan: 是……的, 连……都/也",
        body: "是……的 menyorot waktu, tempat, atau cara dari kejadian lampau. 连……都/也 (bahkan …) menekankan hal yang ekstrem.",
        examples: `
我是去年来北京的。 | wǒ shì qùnián lái Běijīng de. | Saya datang ke Beijing tahun lalu.
这个问题连专家都回答不了。 | zhège wèntí lián zhuānjiā dōu huídá bù liǎo. | Pertanyaan ini bahkan tidak bisa dijawab ahli.
他忙得连饭都没时间吃。 | tā máng de lián fàn dōu méi shíjiān chī. | Dia sibuk sampai tidak sempat makan.`,
      },
      {
        title: "Kata kerja formal dalam berita: 进行, 加以, 予以",
        body: "Berita dan dokumen resmi memakai kata kerja 'kosong' yang diikuti kata kerja-benda dua suku kata: 进行调查 (melakukan penyelidikan), 加以改进 (mengadakan perbaikan), 予以支持 (memberikan dukungan).",
        examples: `
有关部门正在对此事进行调查。 | yǒuguān bùmén zhèngzài duì cǐ shì jìnxíng diàochá. | Instansi terkait sedang menyelidiki hal ini.
这些问题需要加以解决。 | zhèxiē wèntí xūyào jiāyǐ jiějué. | Masalah-masalah ini perlu diselesaikan.
政府对创新企业予以支持。 | zhèngfǔ duì chuàngxīn qǐyè yǔyǐ zhīchí. | Pemerintah memberi dukungan kepada perusahaan inovatif.`,
      },
      {
        title: "Konsesi dan kontras: 尽管……但, 与其……不如",
        body: "尽管……但(是) (meskipun … namun) adalah konsesi resmi. 与其……不如 (daripada … lebih baik) membandingkan dua pilihan dan memilih yang kedua.",
        examples: `
尽管困难很多，但我们还是完成了任务。 | jǐnguǎn kùnnan hěn duō, dàn wǒmen háishi wánchéng le rènwu. | Meskipun banyak kesulitan, kami tetap menyelesaikan tugas.
与其抱怨，不如想办法解决。 | yǔqí bàoyuàn, bùrú xiǎng bànfǎ jiějué. | Daripada mengeluh, lebih baik mencari solusi.
与其等待，不如主动出击。 | yǔqí děngdài, bùrú zhǔdòng chūjī. | Daripada menunggu, lebih baik bertindak lebih dulu.`,
      },
    ],
    C2: [
      {
        title: "Chengyu (成语) dalam tulisan dan pidato",
        body: "Chengyu adalah ungkapan empat aksara dengan sejarah atau cerita di baliknya. Penutur mahir memakainya secara tepat dan hemat: 一举两得 (sekali dayung dua pulau), 半途而废 (berhenti di tengah jalan), 画蛇添足 (menambah yang tak perlu sampai merusak).",
        examples: `
骑车上班既锻炼身体又省钱，真是一举两得。 | qí chē shàngbān jì duànliàn shēntǐ yòu shěng qián, zhēn shì yì jǔ liǎng dé. | Bersepeda ke kantor itu olahraga sekaligus hemat: sekali dayung dua pulau.
学外语最怕半途而废。 | xué wàiyǔ zuì pà bàntú ér fèi. | Yang paling ditakutkan dalam belajar bahasa asing adalah berhenti di tengah jalan.
这句话已经很清楚了，再解释就是画蛇添足。 | zhè jù huà yǐjīng hěn qīngchu le, zài jiěshì jiù shì huà shé tiān zú. | Kalimat ini sudah jelas; menjelaskan lagi justru berlebihan.`,
      },
      {
        title: "Gaya surat dan dokumen resmi",
        body: "Surat resmi Tiongkok punya rumus: 尊敬的…… di pembuka, 现将……如下 (berikut kami sampaikan), 特此通知 (demikian pemberitahuan ini), 此致敬礼 di penutup. Kata ganti 贵 (milik Anda yang terhormat) dan 我方/贵方 sering dipakai.",
        examples: `
现将会议安排通知如下。 | xiàn jiāng huìyì ānpái tōngzhī rúxià. | Berikut kami sampaikan susunan rapat.
感谢贵公司长期以来的支持。 | gǎnxiè guì gōngsī chángqī yǐlái de zhīchí. | Terima kasih atas dukungan perusahaan Anda selama ini.
特此通知。 | tècǐ tōngzhī. | Demikian pemberitahuan ini.`,
      },
      {
        title: "Ungkapan halus dan menahan klaim",
        body: "Penulis mahir menghindari klaim mutlak: 在一定程度上 (sampai batas tertentu), 未必 (belum tentu), 不无道理 (bukan tanpa alasan), 或许 (barangkali).",
        examples: `
这种看法在一定程度上是正确的。 | zhè zhǒng kànfǎ zài yídìng chéngdù shang shì zhèngquè de. | Pandangan ini sampai batas tertentu benar.
贵的东西未必就好。 | guì de dōngxi wèibì jiù hǎo. | Barang mahal belum tentu bagus.
他的批评不无道理。 | tā de pīpíng bù wú dàolǐ. | Kritiknya bukan tanpa alasan.`,
      },
      {
        title: "Xiehouyu (歇后语): teka-teki berpasangan",
        body: "Xiehouyu adalah ungkapan dua bagian: bagian pertama gambaran, bagian kedua maknanya, dan sering hanya bagian pertama yang diucapkan. Contoh: 竹篮打水——一场空 (menimba air dengan keranjang bambu: sia-sia).",
        examples: `
他的计划是竹篮打水——一场空。 | tā de jìhuà shì zhúlán dǎ shuǐ, yì chǎng kōng. | Rencananya seperti menimba air dengan keranjang: sia-sia.
这件事是芝麻开花——节节高。 | zhè jiàn shì shì zhīma kāi huā, jiéjié gāo. | Urusan ini seperti wijen berbunga: makin lama makin naik.
你这是外甥打灯笼——照舅（照旧）。 | nǐ zhè shì wàisheng dǎ dēnglong, zhào jiù. | Kamu ini keponakan membawa lentera: menerangi paman (permainan kata: sama seperti dulu).`,
      },
    ],
  },
  arab: {
    B2: [
      {
        title: "Pasif: الفعل المبني للمجهول",
        body: "Pasif dibentuk dengan mengubah vokal kata kerja: lampau فُعِلَ (kutiba), kini يُفْعَلُ (yuktabu). Pelaku biasanya tidak disebut. Berita sering memilih pasif atau تمّ + masdar (tamma iftitāḥ = telah dibuka).",
        examples: `
كُتِبَ التقرير أمس. | kutiba at-taqrīr ams. | Laporan itu ditulis kemarin.
يُعقَد الاجتماع كل أسبوع. | yuʿqadu al-ijtimāʿ kull usbūʿ. | Rapat diadakan setiap minggu.
تمّ افتتاح المعرض رسميا. | tamma iftitāḥ al-maʿraḍ rasmiyyan. | Pameran itu telah dibuka secara resmi.`,
      },
      {
        title: "Kalimat pengandaian: إذا, إن, لو",
        body: "إذا untuk syarat yang mungkin terjadi, إن lebih resmi dan diikuti bentuk jussive, sedangkan لو untuk pengandaian yang tidak nyata, dengan jawaban yang diawali لَـ.",
        examples: `
إذا درستَ جيدا نجحتَ. | idhā darasta jayyidan najaḥta. | Kalau kamu belajar dengan baik, kamu akan lulus.
إن تجتهدْ تنجحْ. | in tajtahid tanjaḥ. | Jika engkau bersungguh-sungguh, engkau berhasil.
لو كان عندي وقت لسافرتُ معك. | law kāna ʿindī waqt la-sāfartu maʿak. | Seandainya saya punya waktu, saya pasti pergi bersamamu.`,
      },
      {
        title: "Kata sambung relatif: الذي, التي, الذين",
        body: "Kata ganti relatif menyesuaikan jenis dan jumlah kata benda: الذي (lk), التي (pr), اللذان/اللتان (dual), الذين (jamak lk), اللواتي (jamak pr). Hanya dipakai bila kata bendanya definit; jika tidak definit, kata sambung dihilangkan.",
        examples: `
الزميل الذي ساعدني من القاهرة. | az-zamīl alladhī sāʿadanī min al-qāhira. | Rekan kerja yang membantu saya berasal dari Kairo.
قرأت الرواية التي نصحتني بها. | qaraʾtu ar-riwāya allatī naṣaḥtanī bihā. | Saya membaca novel yang kamu sarankan.
رأيت رجلا يقرأ كتابا. | raʾaytu rajulan yaqraʾu kitāban. | Saya melihat seorang laki-laki yang sedang membaca buku.`,
      },
      {
        title: "Kalimat tidak langsung: قال إنّ dan سأل عن/إذا",
        body: "Setelah قال dipakai إنّ (dengan kasra), setelah kata kerja lain seperti ذكر, أكد, أعلن dipakai أنّ. Pertanyaan tidak langsung memakai سأل + هل/إذا atau kata tanya.",
        examples: `
قال إنه متعب. | qāla innahu mutʿab. | Dia bilang bahwa dia lelah.
أعلنت الوزارة أنّ المدارس ستُغلق. | aʿlanat al-wizāra anna al-madāris sa-tughlaq. | Kementerian mengumumkan bahwa sekolah akan ditutup.
سألني أين أسكن. | saʾalanī ayna askun. | Dia bertanya di mana saya tinggal.`,
      },
    ],
    C1: [
      {
        title: "Masdar dalam gaya resmi",
        body: "Bahasa Arab resmi (fuṣḥā media) sangat bergantung pada masdar (kata benda verbal) untuk membuat kalimat padat: من أجل تحسين (demi perbaikan), بهدف تعزيز (dengan tujuan memperkuat).",
        examples: `
اتخذت الحكومة إجراءات من أجل تحسين التعليم. | ittakhadhat al-ḥukūma ijrāʾāt min ajl taḥsīn at-taʿlīm. | Pemerintah mengambil langkah demi perbaikan pendidikan.
عُقد المؤتمر بهدف تعزيز التعاون. | ʿuqida al-muʾtamar bi-hadaf taʿzīz at-taʿāwun. | Konferensi diadakan dengan tujuan memperkuat kerja sama.
يجب العمل على حماية البيئة. | yajib al-ʿamal ʿalā ḥimāyat al-bīʾa. | Harus diupayakan perlindungan lingkungan.`,
      },
      {
        title: "Penghubung argumen: إذ, حيث, بينما, غير أنّ",
        body: "Tulisan argumentatif memakai إذ dan حيث (karena, sebab), بينما (sementara), غير أنّ dan إلا أنّ (namun), ومن ثَمّ (oleh karena itu).",
        examples: `
لم يحضر الاجتماع، إذ كان مريضا. | lam yaḥḍur al-ijtimāʿ, idh kāna marīḍan. | Dia tidak menghadiri rapat, sebab sedang sakit.
تحسن الاقتصاد، غير أنّ البطالة ما زالت مرتفعة. | taḥassana al-iqtiṣād, ghayra anna al-baṭāla mā zālat murtafiʿa. | Ekonomi membaik, namun pengangguran masih tinggi.
ارتفعت الأسعار، ومن ثَمّ انخفض الاستهلاك. | irtafaʿat al-asʿār, wa-min thamma inkhafaḍa al-istihlāk. | Harga naik, oleh karena itu konsumsi menurun.`,
      },
      {
        title: "Kata kerja kāna dan saudara-saudaranya",
        body: "كان dan saudaranya (أصبح, ما زال, ليس, صار) membuat predikat menjadi akusatif (manṣūb). Dipakai untuk menyatakan perubahan keadaan, kelanjutan, dan penyangkalan.",
        examples: `
أصبح الوضع أكثر تعقيدا. | aṣbaḥa al-waḍʿ akthar taʿqīdan. | Keadaannya menjadi lebih rumit.
ما زال الطريق طويلا. | mā zāla aṭ-ṭarīq ṭawīlan. | Jalannya masih panjang.
ليس الحل سهلا. | laysa al-ḥall sahlan. | Solusinya tidak mudah.`,
      },
      {
        title: "Inna dan saudara-saudaranya untuk penekanan",
        body: "إنّ, أنّ, لكنّ, لعلّ, كأنّ membuat subjek menjadi akusatif. إنّ di awal kalimat memberi penekanan, sering dipakai dalam pidato dan tulisan resmi.",
        examples: `
إنّ التعليم أساس التقدم. | inna at-taʿlīma asās at-taqaddum. | Sesungguhnya pendidikan adalah dasar kemajuan.
لعلّ الحل قريب. | laʿalla al-ḥalla qarīb. | Semoga (barangkali) solusinya dekat.
كأنّ الزمن توقف. | kaʾanna az-zamana tawaqqaf. | Seakan-akan waktu berhenti.`,
      },
    ],
    C2: [
      {
        title: "Surat resmi dan bahasa diplomasi",
        body: "Surat resmi Arab punya rumus tetap: تحية طيبة وبعد di pembuka, يسرّنا أن (dengan senang hati kami), نودّ إحاطتكم علما (kami ingin memberitahukan), dan وتفضلوا بقبول فائق الاحترام di penutup.",
        examples: `
يسرّنا أن ندعوكم لحضور حفل الافتتاح. | yasurrunā an nadʿūkum li-ḥuḍūr ḥafl al-iftitāḥ. | Dengan senang hati kami mengundang Anda menghadiri upacara pembukaan.
نودّ إحاطتكم علما بأن الموعد قد تغيّر. | nawaddu iḥāṭatakum ʿilman bi-anna al-mawʿid qad taghayyar. | Kami ingin memberitahukan bahwa jadwalnya telah berubah.
وتفضلوا بقبول فائق الاحترام والتقدير. | wa-tafaḍḍalū bi-qabūl fāʾiq al-iḥtirām wa-t-taqdīr. | Terimalah hormat dan penghargaan kami yang setinggi-tingginya.`,
      },
      {
        title: "Balāgha: tasybih, istiʿārah, dan kināyah",
        body: "Ilmu balāgha membedakan tasybih (perumpamaan dengan alat seperti كـ), istiʿārah (metafora tanpa alat perbandingan), dan kināyah (sindiran halus tentang sifat). Ini kunci membaca sastra dan pidato Arab.",
        examples: `
العلم كالنور. | al-ʿilmu ka-n-nūr. | Ilmu bagaikan cahaya. (tasybih)
رأيت أسدا يخطب في الناس. | raʾaytu asadan yakhṭubu fī an-nās. | Saya melihat seekor singa berpidato di depan orang banyak. (istiʿārah: orang pemberani)
فلان كثير الرماد. | fulān kathīr ar-ramād. | Si fulan banyak abunya. (kināyah: sangat dermawan, sering memasak untuk tamu)`,
      },
      {
        title: "Kalimat penekanan: ما … إلا dan إنما",
        body: "Pola ما … إلا (tidak lain hanyalah) dan إنما (sesungguhnya hanya) membatasi makna (qaṣr), sangat khas dalam bahasa Arab resmi dan Al-Qur'an.",
        examples: `
ما النجاح إلا ثمرة الجهد. | mā an-najāḥ illā thamarat al-juhd. | Keberhasilan tidak lain adalah buah dari usaha.
إنما الأعمال بالنيات. | innamā al-aʿmāl bi-n-niyyāt. | Sesungguhnya amal itu tergantung niatnya.
لا يفهم هذا إلا المتخصصون. | lā yafham hādhā illā al-mutakhaṣṣiṣūn. | Hanya para spesialis yang memahami ini.`,
      },
      {
        title: "Fuṣḥā dan ʿāmmiyya: memilih register",
        body: "Penutur mahir berpindah antara fuṣḥā (bahasa baku) dan ʿāmmiyya (dialek) sesuai situasi. Contohnya ingin: أريد (fuṣḥā), عايز (Mesir), بدّي (Syam). Tulisan resmi selalu fuṣḥā.",
        examples: `
أريد أن أذهب إلى السوق. | urīdu an adhhaba ilā as-sūq. | Saya ingin pergi ke pasar. (fuṣḥā)
عايز أروح السوق. | ʿāyiz arūḥ is-sūʾ. | Saya mau ke pasar. (dialek Mesir)
بدّي روح عالسوق. | biddī rūḥ ʿa-s-sūʾ. | Saya mau ke pasar. (dialek Syam)`,
      },
    ],
  },
  jerman: {
    B2: [
      {
        title: "Passiv: werden, Zustandspassiv, dan Passiv dengan modal",
        body: "Vorgangspassiv = werden + Partizip II (proses). Zustandspassiv = sein + Partizip II (keadaan hasil). Dengan kata kerja modal: modal + Partizip II + werden di akhir kalimat.",
        examples: `
Die Brücke wird gerade repariert. | Jembatan itu sedang diperbaiki.
Das Geschäft ist heute geschlossen. | Tokonya hari ini tutup.
Der Vertrag muss bis Freitag unterschrieben werden. | Kontrak itu harus ditandatangani paling lambat Jumat.`,
      },
      {
        title: "Konjunktiv II untuk pengandaian dan kesopanan",
        body: "Konjunktiv II menyatakan hal yang tidak nyata: würde + infinitif, atau bentuk khusus wäre, hätte, könnte. Untuk masa lalu: hätte/wäre + Partizip II. Juga dipakai untuk permintaan sopan.",
        examples: `
Wenn ich mehr Zeit hätte, würde ich Japanisch lernen. | Kalau saya punya lebih banyak waktu, saya akan belajar bahasa Jepang.
Wenn wir früher losgefahren wären, hätten wir den Zug erreicht. | Kalau kita berangkat lebih awal, kita akan sempat naik kereta.
Könnten Sie mir bitte helfen? | Bisakah Anda membantu saya?`,
      },
      {
        title: "Relativsatz dengan preposisi",
        body: "Kata ganti relatif mengikuti jenis dan jumlah kata benda, tetapi kasusnya ditentukan fungsi di anak kalimat. Preposisi diletakkan di depan kata ganti relatif, dan kata kerja ke akhir.",
        examples: `
Das ist die Kollegin, mit der ich das Projekt leite. | Itu rekan kerja yang bersama saya memimpin proyek.
Der Grund, aus dem er gekündigt hat, ist unklar. | Alasan dia mengundurkan diri tidak jelas.
Die Stadt, in der ich aufgewachsen bin, liegt am Meer. | Kota tempat saya dibesarkan terletak di tepi laut.`,
      },
      {
        title: "Kata penghubung dua bagian: zwar … aber, je … desto",
        body: "Penghubung dua bagian menyusun argumen: zwar … aber (memang …, tetapi), entweder … oder, nicht nur … sondern auch, je + komparatif … desto + komparatif.",
        examples: `
Die Wohnung ist zwar klein, aber sehr zentral. | Apartemennya memang kecil, tetapi sangat strategis.
Je mehr ich lese, desto besser verstehe ich. | Makin banyak saya membaca, makin baik saya mengerti.
Sie spricht nicht nur Deutsch, sondern auch Arabisch. | Dia tidak hanya berbahasa Jerman, tetapi juga Arab.`,
      },
    ],
    C1: [
      {
        title: "Nominalstil dalam bahasa resmi",
        body: "Bahasa Jerman akademik dan administratif mengubah kata kerja menjadi kata benda dengan preposisi: nachdem sie entschieden hatte → nach ihrer Entscheidung; weil es regnete → wegen des Regens.",
        examples: `
Nach Abschluss der Verhandlungen wurde ein Vertrag unterzeichnet. | Setelah perundingan selesai, sebuah kontrak ditandatangani.
Wegen der steigenden Kosten wurde das Projekt gestoppt. | Karena biaya yang meningkat, proyek itu dihentikan.
Zur Verbesserung der Lage sind Maßnahmen nötig. | Untuk memperbaiki keadaan, diperlukan langkah-langkah.`,
      },
      {
        title: "Konjunktiv I untuk kalimat tidak langsung",
        body: "Berita dan laporan memakai Konjunktiv I untuk menyampaikan ucapan orang lain secara netral: er sagt, er sei krank; sie erklärt, sie habe keine Zeit. Bila bentuknya sama dengan indikatif, dipakai Konjunktiv II.",
        examples: `
Der Minister sagte, die Lage sei unter Kontrolle. | Menteri mengatakan keadaan terkendali.
Die Firma erklärte, sie habe keine Fehler gemacht. | Perusahaan menyatakan tidak melakukan kesalahan.
Die Zeugen behaupten, sie hätten nichts gesehen. | Para saksi mengaku tidak melihat apa pun.`,
      },
      {
        title: "Partizipialattribut: atribut partisip yang panjang",
        body: "Bahasa tulis menaruh keterangan panjang di depan kata benda dengan partisip: die seit Jahren steigenden Mieten (sewa yang sudah bertahun-tahun naik). Bacalah dari kata benda, lalu mundur.",
        examples: `
die seit Jahren steigenden Mieten | sewa yang sudah bertahun-tahun naik
der von der Regierung vorgelegte Plan | rencana yang diajukan oleh pemerintah
die im Bericht genannten Zahlen | angka-angka yang disebut dalam laporan`,
      },
      {
        title: "Modalpartikeln: doch, ja, eben, wohl",
        body: "Partikel modal tidak mengubah isi kalimat, tetapi mengubah nada: ja (sudah diketahui bersama), doch (penekanan atau keberatan halus), eben (memang begitu adanya), wohl (barangkali).",
        examples: `
Das ist ja interessant! | Wah, itu menarik!
Komm doch mit! | Ayo ikut saja!
Er ist wohl schon nach Hause gegangen. | Barangkali dia sudah pulang.`,
      },
    ],
    C2: [
      {
        title: "Funktionsverbgefüge",
        body: "Bahasa resmi memakai gabungan kata benda + kata kerja yang hampir tak bermakna: in Betracht ziehen (mempertimbangkan), zur Verfügung stellen (menyediakan), in Kraft treten (mulai berlaku), Kritik üben (melontarkan kritik).",
        examples: `
Wir ziehen alle Möglichkeiten in Betracht. | Kami mempertimbangkan semua kemungkinan.
Das Gesetz tritt im Januar in Kraft. | Undang-undang itu mulai berlaku pada bulan Januari.
Die Firma stellt den Mitarbeitern Laptops zur Verfügung. | Perusahaan menyediakan laptop bagi karyawan.`,
      },
      {
        title: "Surat resmi dan gaya kantor",
        body: "Surat resmi Jerman punya rumus tetap: Sehr geehrte Damen und Herren, Bezug nehmend auf …, Für Rückfragen stehen wir Ihnen gern zur Verfügung, Mit freundlichen Grüßen. Kalimat pembuka tidak diawali huruf kapital setelah koma sapaan.",
        examples: `
Bezug nehmend auf Ihr Schreiben vom 3. März teilen wir Ihnen mit, dass … | Sehubungan dengan surat Anda tanggal 3 Maret, kami memberitahukan bahwa …
Für Rückfragen stehen wir Ihnen gern zur Verfügung. | Bila ada pertanyaan, kami siap membantu.
Wir bitten um Ihr Verständnis. | Kami mohon pengertian Anda.`,
      },
      {
        title: "Hedging dan sikap hati-hati dalam tulisan akademik",
        body: "Penulis mahir menahan klaim: es ist anzunehmen, dass (dapat diduga), dürfte (kemungkinan besar), gewissermaßen (dalam arti tertentu), keineswegs (sama sekali tidak).",
        examples: `
Es ist anzunehmen, dass die Effekte nur vorübergehend sind. | Dapat diduga bahwa dampaknya hanya sementara.
Die Zahl dürfte noch steigen. | Angkanya kemungkinan besar masih akan naik.
Das ist keineswegs selbstverständlich. | Itu sama sekali tidak bisa dianggap wajar.`,
      },
      {
        title: "Redewendungen sehari-hari",
        body: "Penutur mahir memahami dan memakai idiom: ins Fettnäpfchen treten (salah bicara), die Daumen drücken (mendoakan semoga sukses), Tomaten auf den Augen haben (tidak melihat yang jelas).",
        examples: `
Mit dieser Bemerkung ist er ins Fettnäpfchen getreten. | Dengan komentar itu dia salah bicara.
Ich drücke dir die Daumen für die Prüfung! | Semoga sukses ujiannya!
Hast du Tomaten auf den Augen? | Kamu tidak lihat, ya? (padahal jelas sekali)`,
      },
    ],
  },
  prancis: {
    B2: [
      {
        title: "Subjonctif: setelah ungkapan keinginan, perasaan, dan keharusan",
        body: "Subjonctif dipakai setelah il faut que, vouloir que, bien que, avant que, pour que, dan ungkapan perasaan (je suis content que). Bila subjeknya sama, pakai infinitif.",
        examples: `
Il faut que tu finisses ce rapport aujourd'hui. | Kamu harus menyelesaikan laporan ini hari ini.
Bien qu'il soit fatigué, il continue à travailler. | Meskipun lelah, dia terus bekerja.
Je suis content que vous puissiez venir. | Saya senang Anda bisa datang.`,
      },
      {
        title: "Kalimat pengandaian: si + imparfait / plus-que-parfait",
        body: "Si + imparfait, conditionnel présent untuk hal tidak nyata sekarang. Si + plus-que-parfait, conditionnel passé untuk masa lalu yang tidak terjadi. Setelah si tidak pernah dipakai conditionnel.",
        examples: `
Si j'avais plus de temps, j'apprendrais le japonais. | Kalau saya punya lebih banyak waktu, saya akan belajar bahasa Jepang.
Si nous étions partis plus tôt, nous n'aurions pas raté le train. | Kalau kita berangkat lebih awal, kita tidak akan ketinggalan kereta.
Si j'étais toi, j'accepterais. | Kalau saya jadi kamu, saya akan menerima.`,
      },
      {
        title: "Pronoms relatifs composés: dont, lequel, auquel",
        body: "dont menggantikan de + kata benda. Setelah preposisi lain dipakai lequel/laquelle/lesquels, yang bergabung dengan à dan de: auquel, duquel.",
        examples: `
C'est le livre dont je t'ai parlé. | Itu buku yang saya ceritakan kepadamu.
La raison pour laquelle il est parti reste floue. | Alasan dia pergi masih belum jelas.
Le projet auquel je participe est passionnant. | Proyek yang saya ikuti sangat menarik.`,
      },
      {
        title: "Discours indirect dan concordance des temps",
        body: "Bila kata kerja pengantar dalam bentuk lampau, kala mundur: présent → imparfait, passé composé → plus-que-parfait, futur → conditionnel. Pertanyaan ya/tidak memakai si.",
        examples: `
Elle a dit qu'elle était fatiguée. | Dia bilang dia lelah.
Il m'a demandé si j'avais fini. | Dia bertanya apakah saya sudah selesai.
Ils ont annoncé qu'ils viendraient le lendemain. | Mereka mengumumkan akan datang keesokan harinya.`,
      },
    ],
    C1: [
      {
        title: "Nominalisation dalam tulisan resmi",
        body: "Tulisan resmi Prancis mengubah kata kerja menjadi kata benda: augmenter → l'augmentation, décider → la décision. Judul berita dan laporan hampir selalu bergaya nominal.",
        examples: `
L'augmentation des prix inquiète les consommateurs. | Kenaikan harga meresahkan konsumen.
La mise en place de cette réforme prendra du temps. | Penerapan reformasi ini akan memakan waktu.
Fermeture exceptionnelle de la bibliothèque lundi. | Perpustakaan tutup khusus pada hari Senin.`,
      },
      {
        title: "Mise en relief: c'est … qui/que, ce qui … c'est",
        body: "Untuk menyorot satu unsur, bahasa Prancis memakai c'est … qui/que atau ce qui/ce que … c'est. Struktur ini sangat umum dalam lisan maupun tulisan.",
        examples: `
C'est le prix qui m'a surpris, pas la qualité. | Yang mengejutkan saya adalah harganya, bukan kualitasnya.
Ce qui compte, c'est la persévérance. | Yang penting adalah ketekunan.
Ce que je regrette, c'est de ne pas avoir essayé. | Yang saya sesali adalah tidak pernah mencoba.`,
      },
      {
        title: "Participe présent dan gérondif",
        body: "Gérondif (en + -ant) menyatakan cara atau waktu bersamaan: en travaillant. Participe présent tanpa en dipakai dalam tulisan untuk menggantikan klausa relatif atau sebab: les étudiants souhaitant s'inscrire.",
        examples: `
On apprend en se trompant. | Kita belajar dengan berbuat salah.
Les candidats souhaitant postuler doivent envoyer un CV. | Pelamar yang ingin melamar harus mengirim CV.
Ayant terminé son travail, elle est rentrée. | Setelah menyelesaikan pekerjaannya, dia pulang.`,
      },
      {
        title: "Connecteurs logiques untuk argumentasi",
        body: "Esai resmi bergantung pada penghubung: certes … mais (memang … tetapi), en revanche (sebaliknya), dans la mesure où (sejauh), or (padahal), ainsi (dengan demikian).",
        examples: `
Certes, ce projet est coûteux, mais il est nécessaire. | Memang proyek ini mahal, tetapi perlu.
Le nord est pluvieux ; le sud, en revanche, est sec. | Utara banyak hujan; selatan, sebaliknya, kering.
Il prétend être innocent. Or, les preuves disent le contraire. | Dia mengaku tidak bersalah. Padahal, bukti mengatakan sebaliknya.`,
      },
    ],
    C2: [
      {
        title: "Passé simple dan register sastra",
        body: "Passé simple dipakai dalam sastra, sejarah, dan cerita tertulis, bukan dalam percakapan. Penutur C2 harus mengenalinya dengan lancar: il fut, elle prit, ils vinrent.",
        examples: `
Il ouvrit la porte et sortit sans un mot. | Dia membuka pintu dan keluar tanpa sepatah kata.
Victor Hugo naquit en 1802. | Victor Hugo lahir pada tahun 1802.
Ils vinrent nombreux à la cérémonie. | Mereka datang berbondong-bondong ke upacara itu.`,
      },
      {
        title: "Lettre administrative: rumus surat resmi",
        body: "Surat resmi Prancis memakai rumus tetap: Madame, Monsieur, J'ai l'honneur de …, Je vous saurais gré de … (saya akan berterima kasih bila …), dan penutup panjang seperti Veuillez agréer, Madame, Monsieur, l'expression de mes salutations distinguées.",
        examples: `
J'ai l'honneur de solliciter un rendez-vous. | Dengan hormat, saya memohon sebuah pertemuan.
Je vous saurais gré de bien vouloir me répondre rapidement. | Saya akan sangat berterima kasih bila Anda berkenan segera membalas.
Dans l'attente de votre réponse, je vous prie d'agréer mes salutations distinguées. | Sambil menunggu balasan Anda, terimalah salam hormat saya.`,
      },
      {
        title: "Ne explétif dan nuansa gaya tinggi",
        body: "Dalam gaya resmi, ne tanpa makna negatif muncul setelah avant que, à moins que, craindre que, dan perbandingan: plus … que je ne pensais. Ini tanda register tinggi, bukan penyangkalan.",
        examples: `
Partons avant qu'il ne pleuve. | Ayo berangkat sebelum hujan.
Je crains qu'il ne soit trop tard. | Saya khawatir sudah terlambat.
C'est plus difficile que je ne le pensais. | Ini lebih sulit daripada yang saya kira.`,
      },
      {
        title: "Expressions idiomatiques",
        body: "Penutur mahir memakai idiom secara wajar: poser un lapin (tidak datang ke janji), avoir le cafard (sedang murung), coûter les yeux de la tête (sangat mahal), mettre son grain de sel (ikut campur memberi komentar).",
        examples: `
Il m'a posé un lapin hier soir. | Semalam dia tidak datang ke janji kami.
Cette voiture coûte les yeux de la tête. | Mobil ini mahal sekali.
Il faut toujours qu'elle mette son grain de sel. | Dia selalu saja ikut berkomentar.`,
      },
    ],
  },
  spanyol: {
    B2: [
      {
        title: "Subjuntivo dalam klausa keterangan",
        body: "Subjuntivo wajib setelah para que, antes de que, sin que, dan dipakai setelah cuando, hasta que, en cuanto bila merujuk ke masa depan. Untuk kebiasaan atau masa lalu, pakai indikatif.",
        examples: `
Te lo explico para que lo entiendas. | Saya jelaskan supaya kamu mengerti.
Cuando termine el proyecto, me tomaré unas vacaciones. | Setelah proyeknya selesai, saya akan berlibur.
Salió sin que nadie lo viera. | Dia keluar tanpa ada yang melihat.`,
      },
      {
        title: "Kalimat pengandaian dengan imperfecto de subjuntivo",
        body: "Si + imperfecto de subjuntivo, condicional untuk hal tidak nyata sekarang. Si + pluscuamperfecto de subjuntivo, condicional compuesto untuk masa lalu yang tidak terjadi.",
        examples: `
Si tuviera más tiempo, aprendería japonés. | Kalau saya punya lebih banyak waktu, saya akan belajar bahasa Jepang.
Si hubiéramos salido antes, no habríamos perdido el tren. | Kalau kita berangkat lebih awal, kita tidak akan ketinggalan kereta.
Si yo fuera tú, aceptaría la oferta. | Kalau saya jadi kamu, saya akan menerima tawarannya.`,
      },
      {
        title: "Voz pasiva dan pasiva refleja",
        body: "Pasif dengan ser + participio dipakai dalam berita resmi. Bahasa sehari-hari lebih sering memakai pasiva refleja: se + kata kerja orang ketiga (se venden pisos).",
        examples: `
El puente fue inaugurado por el alcalde. | Jembatan itu diresmikan oleh wali kota.
Se publicaron los resultados ayer. | Hasilnya diumumkan kemarin.
Se buscan voluntarios. | Dicari sukarelawan.`,
      },
      {
        title: "Estilo indirecto",
        body: "Saat melaporkan dengan kata kerja lampau, kala mundur: presente → imperfecto, pretérito → pluscuamperfecto, futuro → condicional. Perintah menjadi que + subjuntivo.",
        examples: `
Dijo que estaba cansada. | Dia bilang dia lelah.
Me preguntó si había terminado. | Dia bertanya apakah saya sudah selesai.
Nos pidió que llegáramos temprano. | Dia meminta kami datang lebih awal.`,
      },
    ],
    C1: [
      {
        title: "Nominalización dan gaya tulis resmi",
        body: "Tulisan resmi Spanyol memadatkan kalimat dengan kata benda: aumentar → el aumento, aplicar → la aplicación. Judul berita hampir selalu bergaya nominal.",
        examples: `
El aumento de los precios preocupa a los consumidores. | Kenaikan harga meresahkan konsumen.
La aplicación de la reforma llevará tiempo. | Penerapan reformasi itu akan memakan waktu.
Cierre temporal de la biblioteca por obras. | Perpustakaan tutup sementara karena renovasi.`,
      },
      {
        title: "Oraciones concesivas: por mucho que, por más que, si bien",
        body: "Untuk konsesi yang kuat dipakai por mucho/más que + subjuntivo (sekeras apa pun), si bien (walaupun, resmi), aun cuando (bahkan bila).",
        examples: `
Por mucho que insistas, no cambiaré de opinión. | Sekeras apa pun kamu memaksa, saya tidak akan berubah pikiran.
Si bien el proyecto es costoso, es necesario. | Walaupun proyek ini mahal, ini perlu.
Aun cuando lo supiera, no te lo diría. | Bahkan kalau saya tahu, saya tidak akan memberitahumu.`,
      },
      {
        title: "Perífrasis verbales",
        body: "Perifrasis memberi nuansa aspek: llevar + gerundio (sudah selama), acabar de + infinitivo (baru saja), volver a + infinitivo (lagi), seguir + gerundio (masih terus), estar a punto de (hampir).",
        examples: `
Llevo cinco años viviendo en Madrid. | Saya sudah lima tahun tinggal di Madrid.
Acaba de salir el informe. | Laporannya baru saja terbit.
Sigue lloviendo y el partido está a punto de cancelarse. | Hujan masih turun dan pertandingan hampir dibatalkan.`,
      },
      {
        title: "Conectores argumentativos",
        body: "Esai memakai penghubung: no obstante (namun), en cambio (sebaliknya), dado que (mengingat bahwa), de ahí que + subjuntivo (oleh karena itu), en definitiva (pada akhirnya).",
        examples: `
Dado que no hay presupuesto, el proyecto se aplaza. | Mengingat tidak ada anggaran, proyek itu ditunda.
Faltó planificación; de ahí que fracasara. | Perencanaannya kurang; karena itulah gagal.
En definitiva, la propuesta merece una segunda oportunidad. | Pada akhirnya, usulan itu layak mendapat kesempatan kedua.`,
      },
    ],
    C2: [
      {
        title: "Futuro de subjuntivo dan bahasa hukum",
        body: "Futuro de subjuntivo (hubiere, fuere) hampir hilang dari bahasa sehari-hari, tetapi masih muncul dalam teks hukum dan peribahasa. Penutur C2 perlu mengenalinya.",
        examples: `
El que infringiere esta norma será sancionado. | Siapa pun yang melanggar aturan ini akan dikenai sanksi.
Sea lo que fuere, seguiremos adelante. | Apa pun yang terjadi, kita akan terus maju.
Adonde fueres, haz lo que vieres. | Di mana bumi dipijak, di situ langit dijunjung.`,
      },
      {
        title: "Carta formal: rumus surat resmi",
        body: "Surat resmi Spanyol memakai Estimado/a señor/a: (dengan titik dua), Por medio de la presente (dengan surat ini), Quedo a la espera de su respuesta, dan Atentamente atau Reciba un cordial saludo.",
        examples: `
Por medio de la presente, solicito una cita. | Dengan surat ini, saya memohon sebuah pertemuan.
Quedo a la espera de su respuesta. | Saya menunggu balasan Anda.
Sin otro particular, reciba un cordial saludo. | Tanpa hal lain, terimalah salam hangat saya.`,
      },
      {
        title: "Matices del subjuntivo: el hecho de que, que yo sepa",
        body: "Nuansa C2: el hecho de que dapat diikuti subjuntivo walau faktual (menekankan penilaian), que yo sepa (sepengetahuan saya), no es que + subjuntivo (bukannya …).",
        examples: `
El hecho de que no haya venido me preocupa. | Kenyataan bahwa dia tidak datang membuat saya khawatir.
Que yo sepa, la reunión sigue en pie. | Sepengetahuan saya, rapatnya tetap jadi.
No es que no quiera, es que no puedo. | Bukannya saya tidak mau, tetapi saya tidak bisa.`,
      },
      {
        title: "Modismos y frases hechas",
        body: "Penutur mahir memakai ungkapan tetap: tomar el pelo (mengolok-olok), estar en las nubes (melamun), costar un ojo de la cara (sangat mahal), meter la pata (berbuat salah).",
        examples: `
¿Me estás tomando el pelo? | Kamu sedang mengerjai saya, ya?
Este coche cuesta un ojo de la cara. | Mobil ini mahal sekali.
Metí la pata en la reunión. | Saya berbuat salah di rapat tadi.`,
      },
    ],
  },
  rusia: {
    B2: [
      {
        title: "Aspek kata kerja dalam narasi",
        body: "Aspek perfektif untuk tindakan tuntas dan berurutan, imperfektif untuk proses, kebiasaan, dan latar. Dalam narasi, latar memakai imperfektif dan peristiwa utama perfektif.",
        examples: `
Когда я читал книгу, позвонил друг. | kogda ya chital knigu, pozvonil drug. | Ketika saya sedang membaca buku, teman saya menelepon.
Он открыл дверь и вошёл. | on otkryl dver' i voshyol. | Dia membuka pintu lalu masuk.
Раньше я часто ездил к бабушке. | ran'she ya chasto yezdil k babushke. | Dulu saya sering pergi ke rumah nenek.`,
      },
      {
        title: "Kalimat pengandaian dengan бы",
        body: "Если бы + bentuk lampau, … бы + bentuk lampau menyatakan pengandaian yang tidak nyata, baik sekarang maupun masa lalu. Konteks yang menentukan waktunya.",
        examples: `
Если бы у меня было время, я бы выучил японский. | yesli by u menya bylo vremya, ya by vyuchil yaponskiy. | Kalau saya punya waktu, saya akan belajar bahasa Jepang.
Если бы мы вышли раньше, мы бы не опоздали. | yesli by my vyshli ran'she, my by ne opozdali. | Kalau kita berangkat lebih awal, kita tidak akan terlambat.
Я бы на твоём месте согласился. | ya by na tvoyom meste soglasilsya. | Kalau saya di posisimu, saya akan setuju.`,
      },
      {
        title: "Partisip: читающий, прочитанный",
        body: "Partisip aktif (-ущ/-ющ, -вш) dan pasif (-ем, -нн/-т) dipakai sebagai kata sifat, terutama dalam tulisan, untuk menggantikan klausa который.",
        examples: `
Студент, читающий книгу, — мой брат. | student, chitayushchiy knigu, — moy brat. | Mahasiswa yang sedang membaca buku itu adalah adik saya.
Это прочитанная книга. | eto prochitannaya kniga. | Ini buku yang sudah dibaca.
Принятый закон вызвал споры. | prinyatyy zakon vyzval spory. | Undang-undang yang disahkan itu memicu perdebatan.`,
      },
      {
        title: "Kalimat tidak langsung: что, ли, чтобы",
        body: "Bahasa Rusia tidak menggeser kala dalam kalimat tidak langsung. Pernyataan memakai что, pertanyaan ya/tidak memakai ли, dan permintaan memakai чтобы + lampau.",
        examples: `
Она сказала, что устала. | ona skazala, chto ustala. | Dia bilang dia lelah.
Он спросил, приду ли я завтра. | on sprosil, pridu li ya zavtra. | Dia bertanya apakah saya akan datang besok.
Мама попросила, чтобы я позвонил. | mama poprosila, chtoby ya pozvonil. | Ibu meminta saya menelepon.`,
      },
    ],
    C1: [
      {
        title: "Gerund (деепричастие) dalam bahasa tulis",
        body: "Gerund menyatakan tindakan sampingan dengan subjek yang sama: imperfektif (-я/-а: читая) untuk bersamaan, perfektif (-в/-вши: прочитав) untuk yang lebih dulu.",
        examples: `
Читая статью, я делал заметки. | chitaya stat'yu, ya delal zametki. | Sambil membaca artikel, saya membuat catatan.
Закончив работу, она ушла домой. | zakonchiv rabotu, ona ushla domoy. | Setelah menyelesaikan pekerjaan, dia pulang.
Не зная ответа, он промолчал. | ne znaya otveta, on promolchal. | Karena tidak tahu jawabannya, dia diam.`,
      },
      {
        title: "Gaya resmi: konstruksi pasif dan bentuk -ся",
        body: "Teks resmi memakai pasif dengan -ся (решение принимается) dan partisip pendek (закон принят). Pelaku dalam bentuk instrumental.",
        examples: `
Решение принимается комиссией. | resheniye prinimayetsya komissiyey. | Keputusan diambil oleh komisi.
Закон был принят в прошлом году. | zakon byl prinyat v proshlom godu. | Undang-undang itu disahkan tahun lalu.
Здесь строится новая школа. | zdes' stroitsya novaya shkola. | Di sini sedang dibangun sekolah baru.`,
      },
      {
        title: "Penghubung argumen",
        body: "Esai resmi memakai: несмотря на то что (meskipun), в то время как (sementara), благодаря тому что (berkat), тем не менее (meskipun demikian), таким образом (dengan demikian).",
        examples: `
Несмотря на то что шёл дождь, матч состоялся. | nesmotrya na to chto shyol dozhd', match sostoyalsya. | Meskipun hujan, pertandingan tetap berlangsung.
Тем не менее проблема остаётся. | tem ne meneye problema ostayotsya. | Meskipun demikian, masalahnya tetap ada.
Таким образом, гипотеза подтвердилась. | takim obrazom, gipoteza podtverdilas'. | Dengan demikian, hipotesis itu terbukti.`,
      },
      {
        title: "Urutan kata untuk penekanan",
        body: "Urutan kata Rusia bebas tetapi bermakna: informasi baru diletakkan di akhir kalimat. Mengubah urutan berarti mengubah apa yang ditekankan.",
        examples: `
Книгу написал Толстой. | knigu napisal Tolstoy. | Yang menulis buku itu adalah Tolstoy.
Толстой написал книгу. | Tolstoy napisal knigu. | Tolstoy menulis sebuah buku.
В комнату вошла незнакомая женщина. | v komnatu voshla neznakomaya zhenshchina. | Masuklah ke ruangan itu seorang perempuan asing.`,
      },
    ],
    C2: [
      {
        title: "Surat resmi dan gaya kantor (официально-деловой стиль)",
        body: "Dokumen resmi Rusia memakai ungkapan tetap: Настоящим сообщаем (dengan ini kami sampaikan), Просим Вас рассмотреть (mohon Anda pertimbangkan), В связи с вышеизложенным (sehubungan dengan hal di atas), С уважением.",
        examples: `
Настоящим сообщаем, что заседание переносится. | nastoyashchim soobshchayem, chto zasedaniye perenositsya. | Dengan ini kami sampaikan bahwa rapat ditunda.
Просим Вас рассмотреть наше предложение. | prosim Vas rassmotret' nashe predlozheniye. | Mohon Anda mempertimbangkan usulan kami.
В связи с вышеизложенным предлагаем изменить сроки. | v svyazi s vysheizlozhennym predlagayem izmenit' sroki. | Sehubungan dengan hal di atas, kami mengusulkan perubahan tenggat.`,
      },
      {
        title: "Nuansa partikel: же, ведь, -то, разве",
        body: "Partikel memberi nada: же (penekanan, kan sudah), ведь (kan, karena memang), -то (soal itu sih), разве (masa sih?). Penutur mahir memakainya secara alami.",
        examples: `
Я же тебе говорил! | ya zhe tebe govoril! | Kan sudah kubilang!
Ведь мы договорились. | ved' my dogovorilis'. | Kan kita sudah sepakat.
Разве это возможно? | razve eto vozmozhno? | Masa sih itu mungkin?`,
      },
      {
        title: "Bahasa sastra dan gaya tinggi",
        body: "Sastra dan pidato memakai kosakata Slavonik Gereja dan susunan khusus: бытие (keberadaan), отнюдь не (sama sekali bukan), дабы (agar, kuno), коль скоро (sejauh, karena).",
        examples: `
Это отнюдь не простой вопрос. | eto otnyud' ne prostoy vopros. | Ini sama sekali bukan pertanyaan sederhana.
Коль скоро мы начали, надо закончить. | kol' skoro my nachali, nado zakonchit'. | Karena kita sudah mulai, harus diselesaikan.
Он говорил тихо, дабы никого не разбудить. | on govoril tikho, daby nikogo ne razbudit'. | Dia berbicara pelan agar tidak membangunkan siapa pun.`,
      },
      {
        title: "Frazeologisme sehari-hari",
        body: "Penutur mahir memakai frazeologisme: вешать лапшу на уши (membohongi), бить баклуши (bermalas-malasan), как с гуся вода (tidak terpengaruh apa pun), медвежья услуга (bantuan yang justru merugikan).",
        examples: `
Не вешай мне лапшу на уши! | ne veshay mne lapshu na ushi! | Jangan bohongi saya!
Он весь день бьёт баклуши. | on ves' den' byot baklushi. | Dia bermalas-malasan sepanjang hari.
Ты оказал мне медвежью услугу. | ty okazal mne medvezh'yu uslugu. | Bantuanmu justru merugikan saya.`,
      },
    ],
  },
  italia: {
    B2: [
      {
        title: "Congiuntivo presente dan passato",
        body: "Congiuntivo dipakai setelah kata kerja pendapat, keinginan, dan perasaan (penso che, voglio che, sono felice che) serta penghubung seperti benché, affinché, prima che. Congiuntivo passato untuk hal yang sudah terjadi.",
        examples: `
Penso che sia una buona idea. | Saya kira itu ide yang bagus.
Benché sia stanco, continua a lavorare. | Walaupun lelah, dia terus bekerja.
Sono contento che tu sia venuto. | Saya senang kamu datang.`,
      },
      {
        title: "Periodo ipotetico tipe 2 dan 3",
        body: "Se + congiuntivo imperfetto, condizionale presente untuk hal tidak nyata sekarang. Se + congiuntivo trapassato, condizionale passato untuk masa lalu yang tidak terjadi.",
        examples: `
Se avessi più tempo, imparerei il giapponese. | Kalau saya punya lebih banyak waktu, saya akan belajar bahasa Jepang.
Se fossimo partiti prima, non avremmo perso il treno. | Kalau kita berangkat lebih awal, kita tidak akan ketinggalan kereta.
Se fossi in te, accetterei. | Kalau saya jadi kamu, saya akan menerima.`,
      },
      {
        title: "Forma passiva dan si passivante",
        body: "Pasif dibentuk dengan essere atau venire + participio. Bahasa sehari-hari sering memakai si passivante: si vendono case (rumah dijual).",
        examples: `
Il ponte è stato inaugurato dal sindaco. | Jembatan itu diresmikan oleh wali kota.
La lettera viene spedita domani. | Surat itu dikirim besok.
In Italia si mangia molta pasta. | Di Italia orang makan banyak pasta.`,
      },
      {
        title: "Discorso indiretto",
        body: "Bila kata kerja pengantar lampau, kala mundur: presente → imperfetto, passato prossimo → trapassato prossimo, futuro → condizionale passato.",
        examples: `
Ha detto che era stanca. | Dia bilang dia lelah.
Mi ha chiesto se avevo finito. | Dia bertanya apakah saya sudah selesai.
Hanno detto che sarebbero venuti. | Mereka bilang akan datang.`,
      },
    ],
    C1: [
      {
        title: "Nominalizzazione dan gaya resmi",
        body: "Bahasa resmi Italia memadatkan kalimat: aumentare → l'aumento, chiudere → la chiusura. Judul berita hampir selalu nominal.",
        examples: `
L'aumento dei prezzi preoccupa i consumatori. | Kenaikan harga meresahkan konsumen.
L'attuazione della riforma richiederà tempo. | Penerapan reformasi itu akan memakan waktu.
Chiusura straordinaria della biblioteca lunedì. | Perpustakaan tutup khusus pada hari Senin.`,
      },
      {
        title: "Gerundio dan participio passato assoluto",
        body: "Gerundio menyatakan cara, sebab, atau waktu bersamaan. Participio passato tanpa kata kerja bantu (finito il lavoro) menyatakan tindakan yang selesai lebih dulu, khas bahasa tulis.",
        examples: `
Studiando ogni giorno, ha superato l'esame. | Dengan belajar setiap hari, dia lulus ujian.
Finito il lavoro, siamo usciti. | Setelah pekerjaan selesai, kami keluar.
Arrivati a Roma, abbiamo cercato l'albergo. | Setibanya di Roma, kami mencari hotel.`,
      },
      {
        title: "Connettivi argomentativi",
        body: "Esai memakai: sebbene (walaupun), dal momento che (mengingat), purché (asalkan), ciononostante (meskipun demikian), in definitiva (pada akhirnya).",
        examples: `
Dal momento che manca il budget, il progetto è rinviato. | Mengingat anggaran tidak ada, proyek itu ditunda.
Puoi uscire, purché torni entro mezzanotte. | Kamu boleh keluar, asalkan pulang sebelum tengah malam.
In definitiva, la proposta merita una seconda possibilità. | Pada akhirnya, usulan itu layak mendapat kesempatan kedua.`,
      },
      {
        title: "Frase scissa: è … che",
        body: "Untuk menyorot satu unsur, bahasa Italia memakai frase scissa: è stato Marco a vincere; è qui che ci siamo conosciuti.",
        examples: `
È stato il prezzo a sorprendermi, non la qualità. | Yang mengejutkan saya adalah harganya, bukan kualitasnya.
È qui che ci siamo conosciuti. | Di sinilah kita berkenalan.
È per questo che ho deciso di partire. | Karena itulah saya memutuskan untuk pergi.`,
      },
    ],
    C2: [
      {
        title: "Passato remoto dan register sastra",
        body: "Passato remoto dipakai dalam sastra, sejarah, dan di Italia selatan juga dalam lisan. Penutur C2 harus mengenali bentuk tak beraturannya: fu, ebbe, nacque, disse.",
        examples: `
Dante nacque a Firenze nel 1265. | Dante lahir di Firenze pada tahun 1265.
Aprì la porta e uscì senza dire una parola. | Dia membuka pintu dan keluar tanpa sepatah kata.
Fu un periodo difficile. | Itu masa yang sulit.`,
      },
      {
        title: "Lettera formale: rumus surat resmi",
        body: "Surat resmi Italia memakai Spettabile (untuk perusahaan), Gentile Signora, con la presente (dengan surat ini), resto in attesa di un Suo cortese riscontro, dan Distinti saluti. Kata ganti hormat Lei/Suo ditulis dengan huruf kapital.",
        examples: `
Con la presente La informiamo che la riunione è rinviata. | Dengan surat ini kami memberitahukan bahwa rapat ditunda.
Resto in attesa di un Suo cortese riscontro. | Saya menantikan tanggapan Anda.
La ringrazio anticipatamente per la Sua disponibilità. | Terima kasih sebelumnya atas kesediaan Anda.`,
      },
      {
        title: "Congiuntivo dalam nuansa tinggi",
        body: "Penutur mahir memakai congiuntivo dalam pola halus: che io sappia (sepengetahuan saya), qualora (seandainya), comunque sia (apa pun yang terjadi), magari + congiuntivo imperfetto (andai saja).",
        examples: `
Che io sappia, la riunione è confermata. | Sepengetahuan saya, rapatnya tetap jadi.
Qualora ci fossero problemi, ci contatti. | Seandainya ada masalah, hubungi kami.
Magari fosse vero! | Andai saja itu benar!`,
      },
      {
        title: "Modi di dire",
        body: "Penutur mahir memakai idiom: in bocca al lupo (semoga sukses), avere le mani bucate (boros), essere al verde (tidak punya uang), prendere lucciole per lanterne (salah paham besar).",
        examples: `
In bocca al lupo per l'esame! — Crepi! | Semoga sukses ujiannya! — Terima kasih!
Sono al verde fino a fine mese. | Saya bokek sampai akhir bulan.
Hai preso lucciole per lanterne. | Kamu salah paham besar.`,
      },
    ],
  },
  thai: {
    B2: [
      {
        title: "Pasif dengan ถูก dan ได้รับ",
        body: "ถูก menandai pasif yang biasanya tidak menyenangkan (dimarahi, dicuri). ได้รับ dipakai untuk hal positif atau netral (mendapat undangan). Gaya baku modern kadang memakai ถูก secara netral karena pengaruh bahasa Inggris.",
        examples: `
กระเป๋าสตางค์ของฉันถูกขโมย | krapao satang khong chan thuk khamoi. | Dompet saya dicuri.
เขาได้รับเชิญไปงานแต่งงาน | khao dai rap choen pai ngan taengngan. | Dia diundang ke pesta pernikahan.
โครงการนี้ได้รับการสนับสนุนจากรัฐบาล | khrongkan ni dai rap kan sanapsanun chak ratthaban. | Proyek ini mendapat dukungan pemerintah.`,
      },
      {
        title: "Kalimat pengandaian: ถ้า…ก็, ถ้า…คง…แล้ว",
        body: "ถ้า … ก็ untuk syarat biasa. Untuk pengandaian tidak nyata di masa lalu dipakai ถ้า … คง … แล้ว atau ถ้าหาก … ก็คง.",
        examples: `
ถ้าฝนตก เราก็จะไม่ไป | tha fon tok, rao ko cha mai pai. | Kalau hujan, kita tidak akan pergi.
ถ้าออกเร็วกว่านี้ คงไม่พลาดรถไฟแล้ว | tha ok reo kwa ni, khong mai phlat rot fai laeo. | Kalau berangkat lebih awal, pasti tidak ketinggalan kereta.
ถ้าฉันเป็นคุณ ฉันคงรับข้อเสนอนั้น | tha chan pen khun, chan khong rap kho sanoe nan. | Kalau saya jadi kamu, saya akan menerima tawaran itu.`,
      },
      {
        title: "Kata penghubung relatif: ที่ dan ซึ่ง",
        body: "ที่ adalah penghubung relatif umum (yang). ซึ่ง lebih resmi dan sering dipakai untuk keterangan tambahan dalam tulisan.",
        examples: `
เพื่อนที่ช่วยฉันมาจากเชียงใหม่ | phuean thi chuai chan ma chak Chiang Mai. | Teman yang membantu saya berasal dari Chiang Mai.
หนังสือที่คุณแนะนำสนุกมาก | nangsue thi khun naenam sanuk mak. | Buku yang kamu sarankan seru sekali.
โครงการนี้ ซึ่งเริ่มเมื่อปีที่แล้ว ประสบความสำเร็จ | khrongkan ni, sueng roem muea pi thi laeo, prasop khwam samret. | Proyek ini, yang dimulai tahun lalu, berhasil.`,
      },
      {
        title: "Kalimat tidak langsung: บอกว่า, ถามว่า",
        body: "Ucapan orang lain dilaporkan dengan ว่า setelah kata kerja seperti บอก, พูด, ถาม. Kala tidak berubah karena bahasa Thai tidak punya infleksi waktu.",
        examples: `
เขาบอกว่าเหนื่อย | khao bok wa nueai. | Dia bilang dia lelah.
แม่ถามว่ากินข้าวหรือยัง | mae tham wa kin khao rue yang. | Ibu bertanya apakah saya sudah makan.
หัวหน้าบอกให้ส่งรายงานพรุ่งนี้ | hua na bok hai song rai ngan phrung ni. | Atasan menyuruh menyerahkan laporan besok.`,
      },
    ],
    C1: [
      {
        title: "Bahasa tulis: การ dan ความ",
        body: "Tulisan resmi mengubah kata kerja menjadi kata benda dengan การ (untuk tindakan: การศึกษา, pendidikan) dan ความ (untuk keadaan atau perasaan: ความสุข, kebahagiaan).",
        examples: `
การพัฒนาเศรษฐกิจต้องใช้เวลา | kan phatthana setthakit tong chai wela. | Pembangunan ekonomi membutuhkan waktu.
ความปลอดภัยของประชาชนสำคัญที่สุด | khwam plot phai khong prachachon samkhan thi sut. | Keselamatan rakyat adalah yang terpenting.
การตัดสินใจครั้งนี้มีผลต่ออนาคต | kan tatsin chai khrang ni mi phon to anakhot. | Keputusan kali ini berpengaruh pada masa depan.`,
      },
      {
        title: "Penghubung argumen resmi",
        body: "Esai dan berita memakai: อย่างไรก็ตาม (namun), เนื่องจาก (karena), ดังนั้น (oleh karena itu), ในขณะที่ (sementara), กล่าวคือ (yaitu).",
        examples: `
เนื่องจากฝนตกหนัก การแข่งขันจึงถูกยกเลิก | nueang chak fon tok nak, kan khaeng khan chueng thuk yok loek. | Karena hujan lebat, pertandingan dibatalkan.
ภาคเหนือมีฝนมาก ในขณะที่ภาคอีสานแห้งแล้ง | phak nuea mi fon mak, nai khana thi phak isan haeng laeng. | Utara banyak hujan, sementara timur laut kering.
ปัญหานี้ซับซ้อน กล่าวคือมีหลายฝ่ายเกี่ยวข้อง | panha ni sap son, klao khue mi lai fai kiao khong. | Masalah ini rumit, yaitu melibatkan banyak pihak.`,
      },
      {
        title: "Kata kerja seri dan arah",
        body: "Bahasa Thai merangkai kata kerja tanpa penghubung, dan kata kerja arah (ไป, มา, ขึ้น, ลง) menambah nuansa: ดีขึ้น (membaik), แย่ลง (memburuk), เปลี่ยนไป (berubah).",
        examples: `
สถานการณ์ดีขึ้นมาก | sathanakan di khuen mak. | Keadaan jauh membaik.
ราคาสินค้าแพงขึ้นเรื่อยๆ | rakha sinkha phaeng khuen rueai rueai. | Harga barang terus naik.
เมืองนี้เปลี่ยนไปเยอะ | mueang ni plian pai yoe. | Kota ini sudah banyak berubah.`,
      },
      {
        title: "Partikel penahan dan penekanan: ก็, เลย, จึง",
        body: "ก็ (juga, maka, ya sudah), เลย (jadi, sama sekali), dan จึง (maka, resmi) mengatur hubungan sebab akibat dan nada kalimat.",
        examples: `
ไม่มีเวลา เลยไม่ได้ไป | mai mi wela, loei mai dai pai. | Tidak ada waktu, jadi tidak pergi.
เขาป่วย จึงไม่ได้มาประชุม | khao puai, chueng mai dai ma prachum. | Dia sakit, maka tidak datang ke rapat.
ไม่เข้าใจเลย | mai khao chai loei. | Sama sekali tidak mengerti.`,
      },
    ],
    C2: [
      {
        title: "Bahasa kerajaan dan bahasa resmi (ราชาศัพท์)",
        body: "Bahasa Thai punya kosakata khusus untuk keluarga kerajaan (ราชาศัพท์) dan register resmi untuk pejabat. Penutur mahir mengenali kata seperti เสด็จ (pergi, untuk raja), ทรง (awalan kata kerja kerajaan), dan พระราชดำรัส (sabda raja).",
        examples: `
พระมหากษัตริย์เสด็จไปเชียงใหม่ | phra maha kasat sadet pai Chiang Mai. | Raja berkunjung ke Chiang Mai.
พระองค์ทรงงานหนักเพื่อประชาชน | phra ong song ngan nak phuea prachachon. | Beliau bekerja keras untuk rakyat.
นายกรัฐมนตรีกล่าวเปิดงาน | nayok ratthamontri klao poet ngan. | Perdana menteri menyampaikan sambutan pembukaan.`,
      },
      {
        title: "Surat resmi: เรียน … ขอแสดงความนับถือ",
        body: "Surat resmi Thai dibuka dengan เรียน + jabatan, memakai ungkapan ตามที่ (sehubungan dengan), จึงเรียนมาเพื่อโปรดทราบ (demikian kami sampaikan untuk diketahui), dan ditutup ขอแสดงความนับถือ.",
        examples: `
เรียน ผู้อำนวยการ | rian phu amnuai kan. | Kepada Yth. Bapak/Ibu Direktur
จึงเรียนมาเพื่อโปรดทราบ | chueng rian ma phuea prot sap. | Demikian kami sampaikan untuk diketahui.
จึงเรียนมาเพื่อโปรดพิจารณา | chueng rian ma phuea prot phicharana. | Demikian kami sampaikan untuk dipertimbangkan.`,
      },
      {
        title: "Kata majemuk berima dan berpasangan",
        body: "Bahasa Thai lanjut kaya kata berpasangan dan berima (คำซ้อน): บ้านเรือน (rumah tangga), ข้าวของ (barang-barang), เงียบเหงา (sepi sunyi). Ini memberi irama dan kesan sastra.",
        examples: `
หมู่บ้านนี้เงียบเหงามาก | mu ban ni ngiap ngao mak. | Desa ini sangat sepi.
เขาเก็บข้าวของเตรียมย้ายบ้าน | khao kep khao khong triam yai ban. | Dia mengemas barang-barang bersiap pindah rumah.
บ้านเรือนเสียหายจากน้ำท่วม | ban ruean sia hai chak nam thuam. | Rumah-rumah rusak akibat banjir.`,
      },
      {
        title: "Samnuan (สำนวน) sehari-hari",
        body: "Penutur mahir memakai ungkapan kiasan: ขี่ช้างจับตั๊กแตน (menunggang gajah untuk menangkap belalang: usaha besar untuk hasil kecil), น้ำขึ้นให้รีบตัก (selagi air pasang, cepat timba), หัวล้านได้หวี (si botak dapat sisir).",
        examples: `
ลงทุนขนาดนี้เพื่อกำไรนิดเดียว ขี่ช้างจับตั๊กแตนชัดๆ | long thun khanat ni phuea kamrai nit diao, khi chang chap takkataen chat chat. | Modal sebesar ini untuk untung sedikit, jelas usaha besar hasil kecil.
มีโอกาสก็ต้องรีบคว้า น้ำขึ้นให้รีบตัก | mi okat ko tong rip khwa, nam khuen hai rip tak. | Ada kesempatan harus segera diambil, selagi air pasang cepat timba.
ได้คอมพิวเตอร์ทั้งที่ใช้ไม่เป็น เหมือนหัวล้านได้หวี | dai khomphiotoe thang thi chai mai pen, muean hua lan dai wi. | Dapat komputer padahal tidak bisa memakainya, seperti si botak dapat sisir.`,
      },
    ],
  },
  hindi: {
    B2: [
      {
        title: "Kalimat pasif: जाना",
        body: "Pasif dibentuk dengan bentuk lampau kata kerja + जाना: किया जाता है (dilakukan), लिखा गया (ditulis). Pelaku ditandai द्वारा (dalam bahasa resmi) atau से.",
        examples: `
यह पुल 1990 में बनाया गया था। | yah pul 1990 meṃ banāyā gayā thā. | Jembatan ini dibangun pada tahun 1990.
नतीजे कल घोषित किए जाएँगे। | natīje kal ghoṣit kie jāeṃge. | Hasilnya akan diumumkan besok.
यह फ़ैसला समिति द्वारा लिया गया। | yah faislā samiti dvārā liyā gayā. | Keputusan ini diambil oleh komite.`,
      },
      {
        title: "Pengandaian: अगर … तो",
        body: "अगर/यदि … तो untuk syarat. Untuk pengandaian tidak nyata di masa lalu dipakai bentuk habitual lampau: अगर मैं जल्दी निकलता, तो ट्रेन नहीं छूटती.",
        examples: `
अगर बारिश हुई, तो हम नहीं जाएँगे। | agar bāriś huī, to ham nahīṃ jāeṃge. | Kalau hujan, kita tidak akan pergi.
अगर मैं जल्दी निकलता, तो ट्रेन नहीं छूटती। | agar maiṃ jaldī nikaltā, to ṭren nahīṃ chūṭtī. | Kalau saya berangkat lebih awal, saya tidak akan ketinggalan kereta.
अगर मैं तुम्हारी जगह होता, तो मान जाता। | agar maiṃ tumhārī jagah hotā, to mān jātā. | Kalau saya di posisimu, saya akan setuju.`,
      },
      {
        title: "Kalimat relatif: जो … वह",
        body: "Bahasa Hindi memakai pasangan korelatif: जो … वह (yang … itu), जहाँ … वहाँ (di mana … di situ), जब … तब (ketika … maka).",
        examples: `
जो सहकर्मी मेरी मदद करता है, वह दिल्ली से है। | jo sahkarmī merī madad kartā hai, vah dillī se hai. | Rekan kerja yang membantu saya berasal dari Delhi.
जहाँ चाह, वहाँ राह। | jahāṃ cāh, vahāṃ rāh. | Di mana ada kemauan, di situ ada jalan.
जब मैं पहुँचा, तब बैठक शुरू हो चुकी थी। | jab maiṃ pahuṃcā, tab baiṭhak śurū ho cukī thī. | Ketika saya tiba, rapat sudah dimulai.`,
      },
      {
        title: "Kalimat tidak langsung: कहा कि",
        body: "Ucapan dilaporkan dengan कि setelah kata kerja seperti कहना, बताना, पूछना. Bahasa Hindi sering mempertahankan bentuk asli ucapan, termasuk kata gantinya.",
        examples: `
उसने कहा कि वह थकी हुई है। | usne kahā ki vah thakī huī hai. | Dia bilang dia lelah.
माँ ने पूछा कि क्या मैंने खाना खाया। | māṃ ne pūchā ki kyā maiṃne khānā khāyā. | Ibu bertanya apakah saya sudah makan.
बॉस ने कहा कि रिपोर्ट कल तक भेज दो। | bŏs ne kahā ki riporṭ kal tak bhej do. | Bos bilang kirim laporannya paling lambat besok.`,
      },
    ],
    C1: [
      {
        title: "Kosakata Sanskerta (tatsama) untuk register resmi",
        body: "Hindi resmi (शुद्ध हिंदी) memakai kata Sanskerta, sedangkan bahasa sehari-hari memakai kata Urdu-Persia atau Inggris: ज़रूरत → आवश्यकता, मदद → सहायता, इस्तेमाल → प्रयोग.",
        examples: `
हमें आपकी सहायता की आवश्यकता है। | hameṃ āpkī sahāyatā kī āvaśyaktā hai. | Kami memerlukan bantuan Anda. (resmi)
हमें तुम्हारी मदद की ज़रूरत है। | hameṃ tumhārī madad kī zarūrat hai. | Kami butuh bantuanmu. (santai)
इस उपकरण का प्रयोग सावधानी से करें। | is upkaraṇ kā prayog sāvdhānī se kareṃ. | Gunakan alat ini dengan hati-hati.`,
      },
      {
        title: "Kata kerja majemuk (संयुक्त क्रिया)",
        body: "Kata kerja bantu seperti जाना, देना, लेना, डालना memberi nuansa: selesai tuntas, untuk orang lain, untuk diri sendiri, atau tiba-tiba. Penutur mahir memilihnya dengan tepat.",
        examples: `
वह सारा खाना खा गया। | vah sārā khānā khā gayā. | Dia menghabiskan semua makanan.
मैंने उसे किताब दे दी। | maiṃne use kitāb de dī. | Saya memberikan buku itu kepadanya.
उसने चिट्ठी फाड़ डाली। | usne ciṭṭhī phāṛ ḍālī. | Dia merobek surat itu (begitu saja).`,
      },
      {
        title: "Penghubung argumen resmi",
        body: "Esai memakai: यद्यपि … तथापि (meskipun … namun), अतः (oleh karena itu), इसके विपरीत (sebaliknya), जबकि (sedangkan), अर्थात् (yaitu).",
        examples: `
यद्यपि योजना महँगी है, तथापि आवश्यक है। | yadyapi yojnā mahaṃgī hai, tathāpi āvaśyak hai. | Meskipun rencana ini mahal, namun perlu.
अतः हमें और प्रमाण चाहिए। | ataḥ hameṃ aur pramāṇ cāhie. | Oleh karena itu, kita memerlukan lebih banyak bukti.
उत्तर में बारिश अधिक होती है, जबकि पश्चिम सूखा है। | uttar meṃ bāriś adhik hotī hai, jabki paścim sūkhā hai. | Utara banyak hujan, sedangkan barat kering.`,
      },
      {
        title: "Bentuk partisip: करते हुए, किया हुआ",
        body: "Partisip menyatakan tindakan bersamaan (पढ़ते हुए, sambil membaca) atau keadaan hasil (लिखा हुआ, yang tertulis), dan sering dipakai dalam tulisan sebagai kata sifat.",
        examples: `
वह गाना गाते हुए काम करती है। | vah gānā gāte hue kām kartī hai. | Dia bekerja sambil bernyanyi.
यह लिखा हुआ नियम है। | yah likhā huā niyam hai. | Ini aturan yang tertulis.
थका हुआ आदमी सो गया। | thakā huā ādmī so gayā. | Laki-laki yang kelelahan itu tertidur.`,
      },
    ],
    C2: [
      {
        title: "Surat resmi (औपचारिक पत्र)",
        body: "Surat resmi Hindi memakai rumus: सेवा में (kepada), महोदय/महोदया, विषय (perihal), सविनय निवेदन है कि (dengan hormat kami sampaikan), dan penutup भवदीय/भवदीया + nama.",
        examples: `
सेवा में, प्रधानाचार्य जी | sevā meṃ, pradhānācārya jī | Kepada Yth. Bapak/Ibu Kepala Sekolah
सविनय निवेदन है कि मुझे दो दिन का अवकाश दिया जाए। | savinay nivedan hai ki mujhe do din kā avkāś diyā jāe. | Dengan hormat, saya mohon diberi cuti dua hari.
धन्यवाद सहित, भवदीय | dhanyavād sahit, bhavdīya | Dengan terima kasih, hormat saya`,
      },
      {
        title: "Muhavare (मुहावरे) sehari-hari",
        body: "Penutur mahir memakai muhavare: नाक में दम करना (membuat jengkel sekali), आँखों का तारा (kesayangan), हाथ पर हाथ धरे बैठना (berpangku tangan), ईद का चाँद होना (jarang sekali kelihatan).",
        examples: `
बच्चों ने नाक में दम कर दिया है। | baccoṃ ne nāk meṃ dam kar diyā hai. | Anak-anak membuat saya sangat jengkel.
वह अपनी माँ की आँखों का तारा है। | vah apnī māṃ kī āṃkhoṃ kā tārā hai. | Dia anak kesayangan ibunya.
आजकल तुम ईद का चाँद हो गए हो। | ājkal tum īd kā cāṃd ho gae ho. | Akhir-akhir ini kamu jarang sekali kelihatan.`,
      },
      {
        title: "Register: Hindi, Urdu, dan Hinglish",
        body: "Penutur C2 berpindah register sesuai situasi: Hindi baku bernuansa Sanskerta (शासन), bahasa sehari-hari bernuansa Urdu (हुकूमत), dan Hinglish di kota besar (गवर्नमेंट).",
        examples: `
शासन ने नई नीति लागू की। | śāsan ne naī nīti lāgū kī. | Pemerintah menerapkan kebijakan baru. (resmi)
हुकूमत ने नया क़ानून बनाया। | hukūmat ne nayā qānūn banāyā. | Pemerintah membuat undang-undang baru. (bernuansa Urdu)
गवर्नमेंट ने नई पॉलिसी लॉन्च की। | gavarnmeṃṭ ne naī pŏlisī lŏnc kī. | Pemerintah meluncurkan kebijakan baru. (Hinglish)`,
      },
      {
        title: "Alaṅkār dalam sastra dan pidato",
        body: "Sastra Hindi kaya alaṅkār (majas): उपमा (perumpamaan dengan जैसा/सा), रूपक (metafora), dan अनुप्रास (aliterasi). Mengenalinya penting untuk membaca puisi dan pidato.",
        examples: `
उसका मुख चाँद-सा सुंदर है। | uskā mukh cāṃd-sā sundar hai. | Wajahnya indah bagai bulan. (उपमा)
जीवन एक संघर्ष है। | jīvan ek saṅgharṣ hai. | Hidup adalah perjuangan. (रूपक)
चारु चंद्र की चंचल किरणें | cāru candra kī cañcal kiraṇeṃ | Sinar bulan yang indah dan berkilau (अनुप्रास)`,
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
