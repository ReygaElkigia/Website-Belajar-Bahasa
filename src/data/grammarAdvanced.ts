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
};

export function grammarAdvancedFor(slug: string, level: AdvancedLevel): Grammar[] {
  return (RAW[slug]?.[level] ?? []).map((g) => ({ ...g, examples: examples(g.examples) }));
}

export function advancedGrammarLevels(slug: string): AdvancedLevel[] {
  return (["B2", "C1", "C2"] as AdvancedLevel[]).filter((lv) => (RAW[slug]?.[lv]?.length ?? 0) > 0);
}
