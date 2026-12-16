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
        body: "Bahasa Indonesia memakai 'kalau' untuk semua pengandaian, tetapi bahasa Inggris membedakannya lewat kala. Tipe 2 untuk hal yang tidak nyata sekarang: if + past simple, lalu would + bentuk dasar. Tipe 3 untuk masa lalu yang tidak terjadi, sering berisi penyesalan: if + past perfect, lalu would have + bentuk ketiga. Gaya baku memakai were untuk semua subjek di tipe 2: If I were you. Jebakannya: menaruh would di anak kalimat if (if I would have known).",
        examples: `
If I had more time, I would learn Japanese. | Kalau saya punya lebih banyak waktu, saya akan belajar bahasa Jepang.
If I were you, I would accept the offer. | Kalau saya jadi kamu, saya akan menerima tawarannya.
If we had left earlier, we wouldn't have missed the train. | Kalau kita berangkat lebih awal, kita tidak akan ketinggalan kereta.`,
      },
      {
        title: "Kalimat pasif di berbagai kala",
        body: "Pasif dipakai saat pelaku tidak penting atau tidak diketahui, sehingga sering muncul di berita dan tulisan resmi. Rumusnya be + bentuk ketiga, dan hanya be yang berubah mengikuti kala: is repaired, is being repaired, has been repaired, will be announced. Pelaku boleh ditambahkan dengan by, seperti 'oleh'. Jebakannya: melupakan being untuk makna 'sedang' atau been untuk 'telah'; tanpa been, has criticised justru menjadi kalimat aktif.",
        examples: `
The bridge is being repaired. | Jembatan itu sedang diperbaiki.
The results will be announced next week. | Hasilnya akan diumumkan minggu depan.
The law has been criticised by many experts. | Undang-undang itu telah dikritik oleh banyak ahli.`,
      },
      {
        title: "Kalimat tidak langsung (reported speech)",
        body: "Saat melaporkan ucapan dengan said atau told, kala biasanya mundur satu langkah: is → was, will → would, has done → had done. Kata ganti dan keterangan waktu ikut menyesuaikan: tomorrow → the next day. Pertanyaan berubah menjadi susunan pernyataan tanpa do atau did: They asked where I lived. Bila isinya masih benar, kala boleh tidak dimundurkan. Jebakannya: mempertahankan susunan tanya (asked where did I live), atau menulis said me, bukan told me.",
        examples: `
She said that she was tired. | Dia bilang bahwa dia lelah.
He told me he would call the next day. | Dia bilang kepada saya dia akan menelepon keesokan harinya.
They asked where I lived. | Mereka bertanya di mana saya tinggal.`,
      },
      {
        title: "Klausa relatif: who, which, that, whose",
        body: "Klausa relatif bekerja seperti 'yang': who untuk orang, which untuk benda, dan whose untuk kepemilikan (yang …-nya). Klausa penentu tanpa koma membatasi kata benda yang dimaksud dan boleh memakai that. Klausa tambahan diapit koma dan hanya memberi informasi ekstra: My laptop, which I bought last year, has broken. Kata ganti objek di klausa penentu boleh dihilangkan: the book I read. Jebakannya: memakai that setelah koma, atau who's untuk kepemilikan.",
        examples: `
The colleague who helped me is from Surabaya. | Rekan kerja yang membantu saya berasal dari Surabaya.
My laptop, which I bought last year, has broken. | Laptop saya, yang saya beli tahun lalu, rusak.
That's the author whose book won the prize. | Itu penulis yang bukunya memenangkan penghargaan.`,
      },
    ],
    C1: [
      {
        title: "Inversi untuk penekanan",
        body: "Dalam gaya resmi, keterangan negatif atau pembatas di awal kalimat memicu susunan seperti pertanyaan: kata kerja bantu dulu, baru subjek. Pemicunya antara lain never, rarely, not only, no sooner, dan only then: Never have I seen such a view. Bila tidak ada kata kerja bantu, munculkan do, does, atau did: Not only did she finish. Pasangan tetapnya no sooner … than. Jebakannya: memasang keterangan di depan tanpa membalik susunan, misalnya Never I have seen.",
        examples: `
Never have I seen such a beautiful view. | Belum pernah saya melihat pemandangan seindah itu.
Not only did she finish the report, but she also presented it. | Dia tidak hanya menyelesaikan laporannya, tetapi juga mempresentasikannya.
No sooner had we arrived than it started to rain. | Begitu kami tiba, hujan langsung turun.`,
      },
      {
        title: "Kalimat cleft: It is … that dan What … is",
        body: "Kalimat cleft mirip pola 'yang … adalah …': satu kalimat dipecah dua agar satu unsur tersorot. It is/was + unsur yang ditekankan + that/who + sisa kalimat menyorot pelaku, objek, atau keterangan: It was the price that surprised me. What + klausa + is/was menyorot tindakan atau gagasan: What we need is a clear strategy. Jebakannya: menerjemahkan 'yang' secara harfiah menjadi Which we need is…, padahal pembukanya What, atau lupa It di depan is/was.",
        examples: `
It was the price that surprised me, not the quality. | Yang mengejutkan saya adalah harganya, bukan kualitasnya.
What we need is a clear strategy. | Yang kita butuhkan adalah strategi yang jelas.
It is only recently that the problem has been recognised. | Baru belakangan inilah masalah itu diakui.`,
      },
      {
        title: "Nominalisasi dalam tulisan akademik",
        body: "Tulisan akademik sering mengubah kata kerja menjadi kata benda agar kalimat padat dan berpusat pada gagasan, bukan pada orang: decide → decision, analyse → analysis, grow → growth. Bandingkan the government decided to raise taxes, so people protested dengan The government's decision to raise taxes caused protests. Pelaku tetap bisa muncul lewat 's atau of. Jebakannya: menumpuk nominalisasi sampai kalimat kabur dan kehilangan kata kerja yang hidup.",
        examples: `
The government's decision to raise taxes caused protests. | Keputusan pemerintah menaikkan pajak memicu protes.
An analysis of the data revealed a clear trend. | Analisis data memperlihatkan tren yang jelas.
The rapid growth of cities poses new challenges. | Pertumbuhan kota yang pesat menimbulkan tantangan baru.`,
      },
      {
        title: "Modal untuk dugaan di masa lalu",
        body: "Untuk menebak kejadian lampau, pakai modal + have + bentuk ketiga; modalnya menunjukkan tingkat keyakinan. must have berarti 'pasti sudah' berdasarkan bukti, might/may/could have berarti 'mungkin', dan can't have berarti 'tidak mungkin'. should have berbeda: hal yang seharusnya terjadi tetapi tidak, sering sebagai kritik atau penyesalan. Jebakannya: memakai mustn't have untuk 'tidak mungkin', padahal lawan must have yang lazim adalah can't have.",
        examples: `
She must have left already; her coat is gone. | Dia pasti sudah pergi; mantelnya tidak ada.
They might have missed the announcement. | Mungkin mereka tidak mendengar pengumumannya.
You should have told me earlier. | Seharusnya kamu memberi tahu saya lebih awal.`,
      },
    ],
    C2: [
      {
        title: "Subjunctive dan bentuk resmi",
        body: "Setelah kata berisi tuntutan atau keharusan, seperti insist, recommend, demand, dan it is essential that, bahasa Inggris resmi memakai bentuk dasar untuk semua subjek: that every member attend, that the project be postponed. Negatifnya cukup not di depan: that he not be told. Bentuk ini juga membeku dalam be that as it may. Bahasa Inggris Britania sering memakai should. Jebakannya: 'membetulkan' menjadi attends atau is postponed karena subjeknya tunggal.",
        examples: `
The committee recommended that the project be postponed. | Komite merekomendasikan agar proyek itu ditunda.
It is essential that every member attend the meeting. | Sangat penting setiap anggota menghadiri rapat.
Be that as it may, we must proceed. | Walau demikian, kita harus melanjutkan.`,
      },
      {
        title: "Hedging: menahan klaim dalam tulisan ilmiah",
        body: "Penulis ilmiah yang mahir jarang berkata 'pasti' atau 'selalu'. Mereka menahan klaim sesuai kekuatan bukti dengan kata kerja seperti suggest, appear, dan tend to, modal may dan might, serta keterangan seperti arguably dan to some extent. Hedging bukan tanda ragu, melainkan kejujuran ilmiah yang membuat argumen sulit dibantah. Jebakannya: menumpuk penahan dalam satu kalimat (might possibly perhaps suggest), sehingga klaimnya kehilangan isi.",
        examples: `
The findings suggest that the effect may be temporary. | Temuan ini menunjukkan bahwa efeknya mungkin hanya sementara.
This approach is arguably the most effective. | Pendekatan ini bisa dibilang yang paling efektif.
Prices tend to rise during the holiday season. | Harga cenderung naik selama musim liburan.`,
      },
      {
        title: "Register: formal, netral, dan santai",
        body: "Penutur C2 memilih kata sesuai situasi, seperti bedanya 'cari tahu' dan 'memastikan'. Kata kerja frasal umumnya terdengar santai atau netral, sedangkan padanan satu kata asal Latin terdengar resmi: find out → ascertain, put off → postpone, get → obtain. Kalimat yang benar secara tata bahasa tetap terasa janggal bila registernya salah. Jebakannya: mengganti semua kata kerja frasal dengan kata Latin dalam obrolan santai, sehingga terdengar kaku.",
        examples: `
We need to find out why sales dropped. | Kita perlu mencari tahu mengapa penjualan turun. (netral)
We must ascertain the cause of the decline. | Kita harus memastikan penyebab penurunan tersebut. (resmi)
The meeting has been postponed until further notice. | Rapat ditunda sampai pemberitahuan lebih lanjut.`,
      },
      {
        title: "Ellipsis dan substitusi",
        body: "Penutur mahir menghindari pengulangan dengan membuang bagian yang sudah jelas (ellipsis) atau menggantinya (substitusi). Kata kerja bantu atau to bisa berdiri sendiri: but she didn't dare to. do so menggantikan frasa kata kerja, one menggantikan kata benda, dan so atau not menggantikan klausa setelah hope atau think: I hope so, I'm afraid not. Jebakannya: meniru bahasa Indonesia dengan I hope it atau I think yes, padahal yang alami I hope so.",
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
        body: "Pasif 〜られる dipakai saat subjek terkena tindakan, dan pelakunya ditandai に. Golongan 1 mengubah -u menjadi -areru (盗む → 盗まれる), golongan 2 memakai 〜られる, dan する menjadi される. Kata kerja intransitif pun bisa dipasifkan untuk menyatakan dirugikan: 雨に降られた (kehujanan). Kausatif-pasif 〜させられる berarti dipaksa melakukan sesuatu. Jebakannya: menerjemahkan setiap kalimat di- dengan pasif, padahal pasif dengan subjek orang sering terdengar mengeluh.",
        examples: `
財布を盗まれました。 | saifu o nusumaremashita. | Dompet saya dicuri.
雨に降られて、びしょぬれになった。 | ame ni furarete, bishonure ni natta. | Saya kehujanan sampai basah kuyup.
子どものころ、毎日ピアノを練習させられた。 | kodomo no koro, mainichi piano o renshū saserareta. | Waktu kecil, saya dipaksa berlatih piano setiap hari.`,
      },
      {
        title: "Keigo: sonkeigo dan kenjōgo",
        body: "Keigo punya dua arah. Sonkeigo meninggikan tindakan orang yang dihormati: いらっしゃる (datang, pergi, ada), 召し上がる (makan), ご覧になる (melihat), atau pola お + batang ます + になる. Kenjōgo merendahkan tindakan diri sendiri di hadapan orang itu: 参る, いただく, 拝見する, atau お + batang ます + する (お送りします). Keduanya biasanya digabung dengan ます. Jebakannya: memakai sonkeigo untuk atasan sendiri saat berbicara dengan tamu dari perusahaan lain, padahal pihak sendiri harus direndahkan.",
        examples: `
部長は明日、大阪にいらっしゃいます。 | buchō wa ashita, Ōsaka ni irasshaimasu. | Pak kepala bagian besok pergi ke Osaka.
資料を拝見しました。 | shiryō o haiken shimashita. | Saya sudah melihat dokumennya.
私が駅までお送りします。 | watashi ga eki made o-okuri shimasu. | Saya akan mengantar Anda sampai stasiun.`,
      },
      {
        title: "〜わけだ dan 〜わけではない",
        body: "〜わけだ menarik kesimpulan wajar dari informasi sebelumnya, seperti 'pantas saja': 十年も住んでいたのか。上手なわけだ. 〜わけではない menyangkal anggapan yang mungkin muncul, artinya 'bukan berarti'. Sambungannya seperti ke kata benda: kata kerja dan kata sifat-い bentuk biasa langsung disambung, sedangkan kata sifat-な memakai な. Jebakannya: mengira 嫌いなわけではない berarti 'suka', padahal maknanya hanya 'bukan berarti tidak suka'.",
        examples: `
十年も日本に住んでいたのか。日本語が上手なわけだ。 | jūnen mo Nihon ni sunde ita no ka. Nihongo ga jōzu na wake da. | Sepuluh tahun tinggal di Jepang? Pantas bahasa Jepangnya bagus.
肉が嫌いなわけではありません。 | niku ga kirai na wake de wa arimasen. | Bukan berarti saya tidak suka daging.
高ければいいというわけではない。 | takakereba ii to iu wake de wa nai. | Mahal belum tentu bagus.`,
      },
      {
        title: "〜ようにする dan 〜ことにする",
        body: "〜ようにする berarti berusaha agar sesuatu terjadi atau menjadi kebiasaan, dan 〜ようにしています menekankan usaha yang terus dijalani: 毎日野菜を食べるようにしています. 〜ことにする menyatakan keputusan yang dibuat sendiri, sedangkan 〜ことになる menyatakan keputusan pihak lain atau hasil keadaan, misalnya dipindahtugaskan. Ketiganya disambung ke bentuk kamus atau bentuk ない. Jebakannya: memakai ことにしました untuk keputusan perusahaan, padahal keputusan dari luar diri sendiri yang alami adalah ことになりました.",
        examples: `
毎日野菜を食べるようにしています。 | mainichi yasai o taberu yō ni shite imasu. | Saya berusaha makan sayur setiap hari.
来年、留学することにしました。 | rainen, ryūgaku suru koto ni shimashita. | Saya memutuskan kuliah di luar negeri tahun depan.
来月から大阪に転勤することになりました。 | raigetsu kara Ōsaka ni tenkin suru koto ni narimashita. | Mulai bulan depan saya dipindahtugaskan ke Osaka.`,
      },
    ],
    C1: [
      {
        title: "Gaya tulis である",
        body: "Tulisan akademik, koran, dan esai memakai gaya biasa, bukan です/ます, dan だ diganti である agar terdengar baku: 社会全体の課題である. Kata kerja dan kata sifat-い cukup bentuk biasa (与える, 大きい). Untuk menahan klaim, kalimat sering ditutup 〜と考えられる (diperkirakan), 〜と言える (dapat dikatakan), atau 〜だろう. Gaya harus konsisten dalam satu tulisan. Jebakannya: mencampur ます dengan である, atau menempelkan である langsung ke kata sifat-い (大きいである), padahal cukup 大きい.",
        examples: `
この問題は社会全体の課題である。 | kono mondai wa shakai zentai no kadai de aru. | Masalah ini adalah tantangan bagi seluruh masyarakat.
少子化は経済にも影響を与えると考えられる。 | shōshika wa keizai ni mo eikyō o ataeru to kangaerareru. | Penurunan angka kelahiran diperkirakan juga memengaruhi ekonomi.
これは一つの転換点と言えるだろう。 | kore wa hitotsu no tenkanten to ieru darō. | Ini bisa dikatakan sebagai satu titik balik.`,
      },
      {
        title: "Partikel majemuk resmi: 〜において, 〜に対して, 〜に関して",
        body: "Bahasa tulis mengganti partikel sederhana dengan partikel majemuk yang lebih resmi: 〜において (di, dalam, setara で), 〜に対して (terhadap), 〜に関して (mengenai), dan 〜によって (oleh, karena, tergantung). Di depan kata benda bentuknya berubah menjadi 〜における, 〜に対する, 〜に関する, 〜による: 環境に関する法律. Jebakannya: memakai において untuk letak benda (本は机においてある), padahal において hanya untuk tempat kejadian, waktu, atau bidang, sedangkan letak benda tetap memakai に.",
        examples: `
会議は東京において行われた。 | kaigi wa Tōkyō ni oite okonawareta. | Rapat diadakan di Tokyo.
学生に対する支援が不足している。 | gakusei ni taisuru shien ga fusoku shite iru. | Dukungan terhadap mahasiswa masih kurang.
環境に関する法律が改正された。 | kankyō ni kansuru hōritsu ga kaisei sareta. | Undang-undang tentang lingkungan telah direvisi.`,
      },
      {
        title: "〜ざるを得ない dan 〜を余儀なくされる",
        body: "〜ざるを得ない berarti 'tidak bisa tidak', yaitu terpaksa melakukan sesuatu karena keadaan atau logika. Bentuknya dari negatif ない: buang ない lalu tambahkan ざる (見直さない → 見直さざるを得ない), dengan pengecualian する → せざるを得ない dan 来る → 来(こ)ざるを得ない. 〜を余儀なくされる melekat pada kata benda dan sangat resmi: 中止を余儀なくされた, dipaksa keadaan sampai harus membatalkan. Jebakannya: menulis しざるを得ない, padahal bentuk untuk する adalah せざるを得ない.",
        examples: `
予算が足りないので、計画を見直さざるを得ない。 | yosan ga tarinai node, keikaku o minaosazaru o enai. | Karena anggaran kurang, rencananya terpaksa ditinjau ulang.
台風のため、イベントは中止を余儀なくされた。 | taifū no tame, ibento wa chūshi o yoginaku sareta. | Karena topan, acara itu terpaksa dibatalkan.
そう言われたら、認めざるを得ない。 | sō iwaretara, mitomezaru o enai. | Kalau dikatakan begitu, saya terpaksa mengakuinya.`,
      },
      {
        title: "Konsesi: 〜ものの dan 〜にもかかわらず",
        body: "Untuk 'walaupun … tetapi' yang lebih resmi daripada のに, bahasa Jepang memakai 〜ものの dan 〜にもかかわらず. 〜ものの mengakui fakta pertama lalu menyatakan hasil yang tidak sesuai harapan, sering dengan bentuk lampau: 卒業したものの、仕事が見つからない. 〜にもかかわらず menempel pada bentuk biasa atau langsung pada kata benda: 悪天候にもかかわらず. Jebakannya: menaruh perintah, ajakan, atau niat setelah 〜ものの, padahal bagian kedua harus berupa kenyataan, bukan keinginan.",
        examples: `
大学は卒業したものの、仕事が見つからない。 | daigaku wa sotsugyō shita mono no, shigoto ga mitsukaranai. | Walaupun sudah lulus kuliah, saya belum menemukan pekerjaan.
悪天候にもかかわらず、多くの人が集まった。 | akutenkō ni mo kakawarazu, ōku no hito ga atsumatta. | Meskipun cuaca buruk, banyak orang berkumpul.
努力したにもかかわらず、結果は出なかった。 | doryoku shita ni mo kakawarazu, kekka wa denakatta. | Meskipun sudah berusaha, hasilnya tidak muncul.`,
      },
    ],
    C2: [
      {
        title: "Surat bisnis: 拝啓, salam musim, dan 敬具",
        body: "Surat resmi Jepang mengikuti kerangka tetap, mirip 'Dengan hormat … Hormat kami' tetapi lebih panjang: pembuka 拝啓, salam musim (時候の挨拶) seperti 晩秋の候, ucapan selamat untuk penerima, isi, lalu penutup 敬具. Pembuka dan penutup berpasangan: 拝啓 dengan 敬具, sedangkan 謹啓 yang lebih hormat dengan 謹白. Email bisnis melewatkan semua itu dan langsung dibuka いつもお世話になっております. Jebakannya: salam musim yang tidak sesuai bulan pengiriman, atau 拝啓 tanpa 敬具.",
        examples: `
拝啓 晩秋の候、貴社ますますご清栄のこととお喜び申し上げます。 | haikei, banshū no kō, kisha masumasu go-seiei no koto to o-yorokobi mōshiagemasu. | Dengan hormat, di akhir musim gugur ini kami turut bergembira atas kemajuan perusahaan Anda.
いつもお世話になっております。 | itsumo o-sewa ni natte orimasu. | Terima kasih atas kerja samanya selama ini.
今後ともよろしくお願い申し上げます。敬具 | kongo tomo yoroshiku o-negai mōshiagemasu. keigu | Kami mohon kerja samanya ke depan. Hormat kami.`,
      },
      {
        title: "Ungkapan tidak langsung: 〜かねる, 〜ではないだろうか",
        body: "Bahasa Jepang lanjut jarang menolak atau berpendapat secara terang. 〜かねる menempel pada batang ます (お応えしかねます, 即答しかねます) dan berarti 'sulit, tidak dapat' dengan nada sopan, sehingga sebenarnya sebuah penolakan halus. 〜ではないだろうか menyampaikan pendapat sendiri dalam bentuk pertanyaan, mirip 'bukankah …?', sehingga terdengar tidak memaksa. Jebakannya: mengira 〜かねない adalah negatif dari かねる, padahal artinya 'bisa saja (hal buruk) terjadi', maknanya sama sekali lain.",
        examples: `
申し訳ございませんが、そのご要望にはお応えしかねます。 | mōshiwake gozaimasen ga, sono go-yōbō ni wa o-kotae shikanemasu. | Mohon maaf, kami tidak dapat memenuhi permintaan itu.
むしろ制度そのものに問題があるのではないだろうか。 | mushiro seido sono mono ni mondai ga aru no de wa nai darō ka. | Bukankah justru sistem itu sendiri yang bermasalah?
即答しかねますので、検討させてください。 | sokutō shikanemasu node, kentō sasete kudasai. | Saya belum bisa langsung menjawab, izinkan saya mempertimbangkannya.`,
      },
      {
        title: "Sisa bahasa klasik: 〜べく, 〜ずに, 〜ねばならない",
        body: "Tulisan resmi masih menyimpan bentuk klasik yang terdengar padat dan berwibawa. 〜べく (agar, untuk) menempel pada bentuk kamus, dan する boleh menjadi す: 解決すべく. 〜ず atau 〜ずに berarti 'tanpa' atau 'tidak', dibentuk dari negatif tanpa ない (言わずに). 〜ねばならない sama dengan 〜なければならない, dan 〜得る (うる) berarti 'mungkin terjadi, dapat': 起こり得る. Jebakannya: menulis しずに atau しねばならない, padahal する menjadi せずに dan せねばならない.",
        examples: `
問題を解決すべく、委員会が設置された。 | mondai o kaiketsu subeku, iinkai ga secchi sareta. | Untuk menyelesaikan masalah itu, sebuah komite dibentuk.
彼は何も言わずに去った。 | kare wa nani mo iwazu ni satta. | Dia pergi tanpa berkata apa-apa.
誰にでも起こり得ることだ。 | dare ni demo okoriuru koto da. | Itu bisa terjadi pada siapa saja.`,
      },
      {
        title: "Kanyōku: ungkapan dengan bagian tubuh",
        body: "Kanyōku (慣用句) adalah ungkapan tetap yang maknanya tidak bisa ditebak kata per kata, mirip 'panjang tangan'. Banyak yang memakai bagian tubuh: 顔が広い (banyak kenalan), 耳が痛い (tersindir karena kritiknya benar), 腹が立つ (marah), 頭が上がらない (tak berani membantah karena berutang budi). Partikelnya tetap, biasanya が. Jebakannya: menerjemahkan ungkapan Indonesia secara harfiah, misalnya 頭が大きい untuk 'besar kepala', yang tidak bermakna sombong dalam bahasa Jepang.",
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
        body: "Untuk melaporkan ucapan, akhiran kalimat diubah sesuai jenisnya lalu ditambah 하다. Pernyataan: kata sifat -다고 (바쁘다고), kata kerja -ㄴ/는다고 (간다고, 먹는다고), dan kata benda -(이)라고. Pertanyaan memakai -냐고, ajakan -자고, dan perintah -(으)라고: 일찍 자라고 하셨어요. Dalam percakapan bentuknya disingkat menjadi -대요, -냬요, -재요, -래요. Jebakannya: memakai -다고 untuk kata kerja masa kini (먹다고), padahal kata kerja wajib -ㄴ/는다고: 먹는다고.",
        examples: `
친구가 내일 바쁘다고 했어요. | chinguga naeil bappeudago haesseoyo. | Teman saya bilang besok dia sibuk.
선생님이 언제 오냐고 물어보셨어요. | seonsaengnimi eonje onyago mureobosyeosseoyo. | Guru bertanya kapan saya datang.
엄마가 일찍 자라고 하셨어요. | eommaga iljjik jarago hasyeosseoyo. | Ibu menyuruh saya tidur lebih awal.`,
      },
      {
        title: "Pasif: -이/히/리/기- dan -아/어지다",
        body: "Bahasa Korea tidak punya satu imbuhan seperti di-. Sebagian kata kerja transitif punya bentuk pasif dengan sisipan -이/히/리/기-: 보다 → 보이다, 잡다 → 잡히다, 열다 → 열리다, 안다 → 안기다, dan sisipannya harus dihafal per kata. Kata kerja lain memakai -아/어지다 (짓다 → 지어지다), sedangkan banyak kata kerja -하다 diganti -되다. Pelaku ditandai -에게 untuk orang atau -에 untuk benda. Jebakannya: menumpuk dua penanda pasif (열려지다), padahal satu sudah cukup.",
        examples: `
창문이 바람에 열렸어요. | changmuni barame yeollyeosseoyo. | Jendela terbuka oleh angin.
도둑이 경찰에게 잡혔어요. | dodugi gyeongchalege japyeosseoyo. | Pencuri itu ditangkap polisi.
이 건물은 100년 전에 지어졌어요. | i geonmureun baengnyeon jeone jieojyeosseoyo. | Gedung ini dibangun 100 tahun lalu.`,
      },
      {
        title: "Pengandaian masa lalu: -았/었더라면",
        body: "-았/었더라면 setara dengan 'seandainya waktu itu …' untuk masa lalu yang tidak terjadi, dan terdengar lebih menyesal daripada -았/었으면. Bagian kedua biasanya -았/었을 거예요 (pasti sudah …) atau -았/었을 텐데(요): 일찍 출발했더라면 기차를 놓치지 않았을 거예요. Untuk 'andai saja', kalimat sering ditutup -았/었더라면 좋았을 텐데요. Jebakannya: memakai bentuk kini di bagian kedua (안 놓쳐요), padahal hasil yang juga tidak terjadi harus memakai -았/었을.",
        examples: `
일찍 출발했더라면 기차를 놓치지 않았을 거예요. | iljjik chulbalhaetdeoramyeon gichareul nochiji anasseul geoyeyo. | Kalau berangkat lebih awal, saya tidak akan ketinggalan kereta.
그때 열심히 공부했더라면 좋았을 텐데요. | geuttae yeolsimhi gongbuhaetdeoramyeon joasseul tendeyo. | Andai waktu itu saya belajar dengan giat.
네가 말해 줬더라면 도와줬을 거야. | nega malhae jwotdeoramyeon dowajwosseul geoya. | Kalau kamu bilang, aku pasti membantu.`,
      },
      {
        title: "Perbandingan: -(으)ㄴ/는 반면(에)",
        body: "-(으)ㄴ/는 반면(에) mempertentangkan dua sisi dari satu hal, atau dua hal yang berlawanan, seperti 'sementara itu' atau 'di sisi lain'. Kata sifat memakai -(으)ㄴ (편리한 반면에), kata kerja masa kini memakai -는 (잘하는 반면), dan kata benda memakai 인 (학생인 반면). Pola ini lebih resmi dan lebih seimbang daripada -지만, sehingga cocok untuk esai dan diskusi pro dan kontra. Jebakannya: menulis 편리하는 반면, padahal kata sifat memakai -(으)ㄴ, bukan -는.",
        examples: `
이 동네는 교통이 편리한 반면에 집값이 비싸요. | i dongneneun gyotongi pyeollihan banmyeone jipgapsi bissayo. | Lingkungan ini transportasinya mudah, tetapi harga rumahnya mahal.
형은 활발한 반면 동생은 조용해요. | hyeongeun hwalbalhan banmyeon dongsaengeun joyonghaeyo. | Kakaknya lincah, sementara adiknya pendiam.
재택근무는 편한 반면에 외로울 수 있어요. | jaetaekgeunmuneun pyeonhan banmyeone oeroul su isseoyo. | Kerja dari rumah memang nyaman, tetapi bisa terasa sepi.`,
      },
    ],
    C1: [
      {
        title: "Gaya tulis -(ㄴ/는)다",
        body: "Koran, esai, dan tulisan akademik memakai gaya -다, bukan -요 atau -습니다. Kata sifat cukup bentuk kamus (크다), kata kerja masa kini memakai -ㄴ다 setelah vokal (선호한다) dan -는다 setelah konsonan (읽는다), dan kata benda memakai 이다 (과제이다). Lampau memakai -았/었다, dan masa depan atau dugaan memakai -(으)ㄹ 것이다. Soal menulis TOPIK nomor 53 dan 54 juga wajib memakai gaya ini. Jebakannya: menulis kata kerja masa kini dalam bentuk kamus (선호하다), padahal yang benar 선호한다.",
        examples: `
저출산 문제는 사회 전체의 과제이다. | jeochulsan munjeneun sahoe jeonchaeui gwajeida. | Masalah rendahnya angka kelahiran adalah tantangan seluruh masyarakat.
많은 사람들이 재택근무를 선호한다. | maneun saramdeuri jaetaekgeunmureul seonhohanda. | Banyak orang lebih menyukai kerja dari rumah.
이 결과는 시사하는 바가 크다. | i gyeolgwaneun sisahaneun baga keuda. | Hasil ini sangat bermakna.`,
      },
      {
        title: "-(으)ㅁ에도 불구하고 dan -기는 하지만",
        body: "-(으)ㅁ에도 불구하고 adalah konsesi resmi, setara 'meskipun': kata kerja atau kata sifat diubah menjadi kata benda -(으)ㅁ, sering dalam bentuk lampau -았/었음: 비가 왔음에도 불구하고. Untuk kata benda cukup -에도 불구하고 (노력에도 불구하고). -기는 하지만 mengakui satu hal lalu membantah atau melengkapinya, seperti 'memang …, tetapi': 비싸기는 하지만 품질이 좋다. Jebakannya: menempelkan 에도 불구하고 langsung ke batang kata kerja (왔에도), padahal batangnya harus dibendakan dulu dengan -(으)ㅁ.",
        examples: `
비가 왔음에도 불구하고 많은 사람이 모였다. | biga wasseumedo bulguhago maneun sarami moyeotda. | Meskipun hujan, banyak orang berkumpul.
노력했음에도 불구하고 결과가 좋지 않았다. | noryeokaesseumedo bulguhago gyeolgwaga jochi anatda. | Meskipun sudah berusaha, hasilnya tidak baik.
비싸기는 하지만 품질이 좋다. | bissagineun hajiman pumjiri jota. | Memang mahal, tetapi kualitasnya bagus.`,
      },
      {
        title: "Merujuk sumber: -에 따르면, -에 의하면",
        body: "Tulisan resmi dan berita menyebut sumber dengan -에 따르면 atau -에 의하면 (menurut) yang menempel pada kata benda: 조사에 따르면. Kalimatnya sering ditutup dengan bentuk tidak langsung -다고 한다 agar jelas bahwa itu informasi dari sumber, bukan pendapat penulis. Untuk hasil survei atau penelitian, penutup yang lazim adalah -(으)ㄴ/는 것으로 나타났다 (diketahui bahwa). Jebakannya: memakai -에 따라 (sesuai, tergantung) untuk menyebut sumber, padahal yang benar -에 따르면.",
        examples: `
조사에 따르면 청년층의 독서량이 줄었다고 한다. | josae ttareumyeon cheongnyeoncheungui dokseoryangi jureotdago handa. | Menurut survei, jumlah bacaan anak muda menurun.
연구 결과 수면 시간이 짧을수록 집중력이 떨어지는 것으로 나타났다. | yeongu gyeolgwa sumyeon sigani jjalbeulsurok jipjungnyeogi tteoreojineun geoseuro natanatda. | Penelitian menunjukkan bahwa makin singkat tidur, makin turun konsentrasi.
보도에 의하면 회담이 연기되었다. | bodoe uihamyeon hoedami yeongidoeeotda. | Menurut laporan, perundingan itu ditunda.`,
      },
      {
        title: "-기 마련이다 dan -(으)ㄹ 수밖에 없다",
        body: "-기 마련이다 menyatakan sesuatu yang memang wajar atau pasti terjadi menurut sifat dunia, seperti 'sudah sewajarnya': 누구나 실수하기 마련이다. Pola ini dipakai untuk kebenaran umum, bukan kejadian khusus. -(으)ㄹ 수밖에 없다 berarti 'mau tidak mau' atau 'tidak ada pilihan selain': 바꿀 수밖에 없었다. Kata 밖에 di sini selalu diikuti bentuk negatif 없다. Jebakannya: memakai -기 마련이다 untuk satu kejadian tertentu (내일 비가 오기 마련이다), padahal pola ini hanya untuk hal yang berlaku umum.",
        examples: `
처음에는 누구나 실수하기 마련이다. | cheoeumeneun nuguna silsuhagi maryeonida. | Di awal, siapa pun wajar berbuat salah.
예산이 부족해서 계획을 바꿀 수밖에 없었다. | yesani bujokaeseo gyehoegeul bakkul subakke eopseotda. | Karena anggaran kurang, rencananya terpaksa diubah.
시간이 지나면 잊히기 마련이다. | sigani jinamyeon ichigi maryeonida. | Seiring waktu, semuanya pasti terlupakan.`,
      },
    ],
    C2: [
      {
        title: "Bahasa surat resmi: -하오니, -하시기 바랍니다",
        body: "Surat dan pengumuman resmi Korea memakai ungkapan baku yang sangat hormat. -(사)오니 adalah bentuk kuno dan merendah dari -(으)니 (karena … maka), dipakai untuk memberi alasan sebelum permohonan: 취소되었사오니. -(으)시기 바랍니다 berarti 'dimohon' dengan nada resmi, dan -아/어 주시기 바랍니다 menambah nuansa meminta kebaikan pembaca. Jebakannya: mencampur gaya ini dengan akhiran santai -요 dalam satu surat resmi, atau memakainya dalam pesan kepada teman.",
        examples: `
행사가 취소되었사오니 양해하여 주시기 바랍니다. | haengsaga chwisodoeeotsaoni yanghaehayeo jusigi baramnida. | Acara dibatalkan, mohon pengertiannya.
자세한 내용은 첨부 파일을 참고하시기 바랍니다. | jasehan naeyongeun cheombu paireul chamgohasigi baramnida. | Untuk rinciannya, mohon lihat berkas terlampir.
문의 사항이 있으시면 연락 주시기 바랍니다. | munui sahangi isseusimyeon yeollak jusigi baramnida. | Bila ada pertanyaan, mohon hubungi kami.`,
      },
      {
        title: "Ungkapan halus: -(으)ㄹ 듯하다, -지 않을까 싶다",
        body: "Penutur mahir jarang menyatakan pendapat secara mutlak. -(으)ㄹ 듯하다 berarti 'tampaknya' dan terdengar lebih tertulis daripada -(으)ㄹ 것 같다: 곧 비가 올 듯하다. -지 않을까 싶다 menyampaikan dugaan sendiri seperti 'saya kira jangan-jangan …', dan -는 게 어떨까 싶다 mengusulkan sesuatu dengan halus, 'mungkin sebaiknya …'. Ketiganya membuat lawan bicara tidak merasa digurui. Jebakannya: mengartikan -지 않을까 sebagai penyangkalan, padahal maknanya justru 'mungkin memang begitu'.",
        examples: `
이번 계획은 다시 검토하는 게 어떨까 싶습니다. | ibeon gyehoegeun dasi geomtohaneun ge eotteolkka sipseumnida. | Mungkin sebaiknya rencana ini ditinjau ulang.
오히려 제도 자체에 문제가 있지 않을까 싶다. | ohiryeo jedo jachee munjega itji aneulkka sipda. | Jangan-jangan justru sistem itu sendiri yang bermasalah.
곧 비가 올 듯하다. | got biga ol deutada. | Tampaknya sebentar lagi akan hujan.`,
      },
      {
        title: "Kosakata Sino-Korea untuk register tinggi",
        body: "Seperti 'cari tahu' dan 'menyelidiki', banyak kata asli Korea punya padanan Sino-Korea (한자어) yang terdengar lebih resmi: 알아보다 → 조사하다, 바꾸다 → 변경하다, 늦추다 → 연기하다. Kata asli cocok untuk percakapan, sedangkan kata Sino-Korea mendominasi berita, laporan, dan dokumen. Banyak kata Sino-Korea berbentuk kata benda + 하다, dengan pasif + 되다: 연기되었습니다. Jebakannya: memakai kata Sino-Korea yang kaku dalam obrolan santai, atau sebaliknya memakai kata asli dalam laporan resmi.",
        examples: `
원인을 알아봐야 해요. | woinneul arabwaya haeyo. | Kita harus mencari tahu penyebabnya. (santai)
원인을 조사할 필요가 있다. | woinneul josahal piryoga itda. | Penyebabnya perlu diselidiki. (resmi)
회의가 다음 주로 연기되었습니다. | hoeuiga daeum juro yeongidoeeotseumnida. | Rapat ditunda ke minggu depan.`,
      },
      {
        title: "Sajaseong-eo (사자성어) dan peribahasa",
        body: "사자성어 adalah ungkapan empat suku kata dari aksara Han, banyak yang berasal dari kisah klasik Tiongkok. Fungsinya mirip peribahasa: meringkas gagasan dengan padat dan berwibawa dalam tulisan, pidato, atau berita. Contohnya 일석이조 (satu batu dua burung), 유비무환 (bersiap maka tak ada kesusahan), dan 동문서답 (ditanya timur, dijawab barat). Biasanya dipakai dengan 이다 atau -(이)라고. Jebakannya: memakainya terlalu sering atau dalam obrolan santai.",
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
        body: "Kalimat 被 menandai pasif: subjek + 被 (+ pelaku) + kata kerja + unsur lain seperti 了, hasil, atau arah: 我的自行车被偷了. Pelaku boleh dihilangkan setelah 被, tetapi tidak setelah 叫 atau 让 yang menggantikannya dalam bahasa lisan. Dulu 被 terutama untuk hal merugikan, kini juga netral dalam berita. Negatif diletakkan sebelum 被: 没被发现. Jebakannya: berhenti pada kata kerja satu suku kata (门被开), padahal biasanya perlu unsur tambahan: 门被打开了.",
        examples: `
我的自行车被偷了。 | wǒ de zìxíngchē bèi tōu le. | Sepeda saya dicuri.
这个问题已经被解决了。 | zhège wèntí yǐjīng bèi jiějué le. | Masalah ini sudah diselesaikan.
他被公司派到上海工作。 | tā bèi gōngsī pài dào Shànghǎi gōngzuò. | Dia ditugaskan perusahaan bekerja di Shanghai.`,
      },
      {
        title: "Penghubung berpasangan: 不但……而且, 既……又, 即使……也",
        body: "Bahasa Mandarin lanjut menyusun argumen dengan penghubung berpasangan. 不但……而且 berarti 'tidak hanya … tetapi juga'; bila subjeknya sama, 不但 diletakkan setelah subjek. 既……又 berarti 'baik … maupun' untuk dua sifat atau tindakan sejajar: 既省钱又省时间. 即使……也 berarti 'sekalipun … tetap' untuk syarat yang dibayangkan atau ekstrem. Jebakannya: meletakkan 也 di depan subjek (即使下雨，也比赛进行), padahal 也 harus setelah subjek dan sebelum kata kerja.",
        examples: `
他不但会说汉语，而且会写汉字。 | tā búdàn huì shuō Hànyǔ, érqiě huì xiě Hànzì. | Dia tidak hanya bisa berbahasa Mandarin, tetapi juga bisa menulis hanzi.
这个办法既省钱又省时间。 | zhège bànfǎ jì shěng qián yòu shěng shíjiān. | Cara ini hemat uang sekaligus hemat waktu.
即使下雨，比赛也照常进行。 | jíshǐ xià yǔ, bǐsài yě zhàocháng jìnxíng. | Sekalipun hujan, pertandingan tetap berlangsung.`,
      },
      {
        title: "Kalimat 把 dengan hasil dan arah",
        body: "Kalimat 把 memindahkan objek tertentu ke depan kata kerja untuk menekankan apa yang terjadi padanya, mirip 'bukunya dia bawa pulang'. Susunannya subjek + 把 + objek + kata kerja + unsur lain. Kata kerja tidak boleh berdiri sendiri; ia perlu diikuti hasil (写完), arah (带回家), tempat (放在桌子上), atau minimal 了. Negatif dan kata bantu diletakkan sebelum 把: 我没把书带来. Jebakannya: memakai 把 dengan kata kerja yang tidak mengubah objeknya, seperti 喜欢, 知道, atau 有.",
        examples: `
请把文件放在桌子上。 | qǐng bǎ wénjiàn fàng zài zhuōzi shang. | Tolong letakkan dokumen di atas meja.
我已经把报告写完了。 | wǒ yǐjīng bǎ bàogào xiěwán le. | Saya sudah menyelesaikan laporannya.
他把书带回家了。 | tā bǎ shū dài huí jiā le. | Dia membawa pulang bukunya.`,
      },
      {
        title: "Kalimat pengandaian: 如果……就, 要不是……就",
        body: "如果 atau 要是……就 dipakai untuk syarat biasa, baik nyata maupun dibayangkan, dan 就 diletakkan setelah subjek bagian kedua. Bahasa Mandarin tidak punya bentuk kala khusus untuk pengandaian masa lalu, jadi konteks dan 了 yang menunjukkannya: 要是早知道，我就不来了. 要不是……就 berarti 'kalau bukan karena …', mengacu pada kenyataan yang sudah terjadi lalu membayangkan hasil sebaliknya. Jebakannya: menaruh 就 sebelum subjek (就我们改天去), padahal 就 selalu setelah subjek.",
        examples: `
如果明天下雨，我们就改天去。 | rúguǒ míngtiān xià yǔ, wǒmen jiù gǎitiān qù. | Kalau besok hujan, kita pergi lain hari.
要不是你帮忙，我就完不成了。 | yàobúshì nǐ bāngmáng, wǒ jiù wán bù chéng le. | Kalau bukan karena bantuanmu, saya tidak akan selesai.
要是早知道，我就不来了。 | yàoshi zǎo zhīdào, wǒ jiù bù lái le. | Kalau tahu dari awal, saya tidak akan datang.`,
      },
    ],
    C1: [
      {
        title: "Bahasa tulis: 之, 其, 于, 以",
        body: "Tulisan resmi meminjam kata fungsi bahasa Tionghoa klasik agar kalimat padat. 之 menggantikan 的 dalam ungkapan baku seperti 之一 (salah satu). 其 berarti '-nya' (他的, 它的, 他们的). 于 menggantikan 在, 对, atau 比, misalnya 成立于1998年. 以 berarti 'dengan' atau 'untuk', dan sering menghubungkan tindakan dengan tujuannya: 采取措施以减少污染. Jebakannya: memakai kata-kata ini dalam percakapan atau di luar ungkapan baku, padahal di situ penutur tetap memakai 的, 他的, dan 在.",
        examples: `
这是解决问题的关键之一。 | zhè shì jiějué wèntí de guānjiàn zhī yī. | Ini salah satu kunci penyelesaian masalah.
该公司成立于1998年。 | gāi gōngsī chénglì yú yī jiǔ jiǔ bā nián. | Perusahaan itu didirikan pada tahun 1998.
政府采取措施以减少污染。 | zhèngfǔ cǎiqǔ cuòshī yǐ jiǎnshǎo wūrǎn. | Pemerintah mengambil langkah untuk mengurangi polusi.`,
      },
      {
        title: "Penekanan: 是……的, 连……都/也",
        body: "是……的 dipakai untuk kejadian yang sudah diketahui terjadi, lalu menyorot kapan, di mana, bagaimana, atau oleh siapa: 我是去年来北京的 (yang ditekankan 'tahun lalu'). 是 diletakkan tepat sebelum unsur yang disorot dan boleh hilang dalam lisan, tetapi 的 tidak. 连……都/也 berarti 'bahkan', menyorot hal ekstrem sehingga hal lain tersirat: 连专家都回答不了. Jebakannya: memakai 是……的 untuk rencana atau hal yang belum terjadi, padahal pola ini hanya untuk kejadian lampau.",
        examples: `
我是去年来北京的。 | wǒ shì qùnián lái Běijīng de. | Saya datang ke Beijing tahun lalu.
这个问题连专家都回答不了。 | zhège wèntí lián zhuānjiā dōu huídá bù liǎo. | Pertanyaan ini bahkan tidak bisa dijawab ahli.
他忙得连饭都没时间吃。 | tā máng de lián fàn dōu méi shíjiān chī. | Dia sibuk sampai tidak sempat makan.`,
      },
      {
        title: "Kata kerja formal dalam berita: 进行, 加以, 予以",
        body: "Berita dan dokumen resmi memakai kata kerja 'kosong' yang diikuti kata kerja dua suku kata berfungsi seperti kata benda, mirip 'melakukan penyelidikan' dibanding 'menyelidiki'. 进行 untuk kegiatan yang berlangsung (进行调查), 加以 untuk tindakan terhadap hal yang sudah disebut (加以解决), dan 予以 untuk memberikan sesuatu (予以支持). Sasarannya ditaruh di depan dengan 对. Jebakannya: memasang kata kerja satu suku kata setelahnya (进行看), padahal harus dua suku kata.",
        examples: `
有关部门正在对此事进行调查。 | yǒuguān bùmén zhèngzài duì cǐ shì jìnxíng diàochá. | Instansi terkait sedang menyelidiki hal ini.
这些问题需要加以解决。 | zhèxiē wèntí xūyào jiāyǐ jiějué. | Masalah-masalah ini perlu diselesaikan.
政府对创新企业予以支持。 | zhèngfǔ duì chuàngxīn qǐyè yǔyǐ zhīchí. | Pemerintah memberi dukungan kepada perusahaan inovatif.`,
      },
      {
        title: "Konsesi dan kontras: 尽管……但, 与其……不如",
        body: "尽管……但(是) adalah konsesi resmi, setara 'meskipun … namun': 尽管困难很多，但我们还是完成了任务. Bagian kedua sering ditambah 还是, 仍然, atau 却. 与其……不如 membandingkan dua pilihan dan memilih yang kedua, seperti 'daripada … lebih baik': 与其抱怨，不如想办法. Pilihan yang ditolak selalu di belakang 与其, dan yang dianjurkan di belakang 不如. Jebakannya: menaruh pilihan yang disukai setelah 与其 karena terbawa urutan 'lebih baik … daripada'.",
        examples: `
尽管困难很多，但我们还是完成了任务。 | jǐnguǎn kùnnan hěn duō, dàn wǒmen háishi wánchéng le rènwu. | Meskipun banyak kesulitan, kami tetap menyelesaikan tugas.
与其抱怨，不如想办法解决。 | yǔqí bàoyuàn, bùrú xiǎng bànfǎ jiějué. | Daripada mengeluh, lebih baik mencari solusi.
与其等待，不如主动出击。 | yǔqí děngdài, bùrú zhǔdòng chūjī. | Daripada menunggu, lebih baik bertindak lebih dulu.`,
      },
    ],
    C2: [
      {
        title: "Chengyu (成语) dalam tulisan dan pidato",
        body: "Chengyu (成语) adalah ungkapan empat aksara yang sering berasal dari kisah atau teks klasik, sehingga maknanya tidak selalu bisa ditebak dari aksaranya. Fungsinya mirip peribahasa: 一举两得 (sekali dayung dua pulau), 半途而废 (berhenti di tengah jalan), 画蛇添足 (menambah kaki pada ular, merusak dengan hal yang tak perlu). Chengyu bisa menjadi predikat, objek, atau keterangan. Jebakannya: menumpuk chengyu dalam satu kalimat, sehingga terdengar dibuat-buat.",
        examples: `
骑车上班既锻炼身体又省钱，真是一举两得。 | qí chē shàngbān jì duànliàn shēntǐ yòu shěng qián, zhēn shì yì jǔ liǎng dé. | Bersepeda ke kantor itu olahraga sekaligus hemat: sekali dayung dua pulau.
学外语最怕半途而废。 | xué wàiyǔ zuì pà bàntú ér fèi. | Yang paling ditakutkan dalam belajar bahasa asing adalah berhenti di tengah jalan.
这句话已经很清楚了，再解释就是画蛇添足。 | zhè jù huà yǐjīng hěn qīngchu le, zài jiěshì jiù shì huà shé tiān zú. | Kalimat ini sudah jelas; menjelaskan lagi justru berlebihan.`,
      },
      {
        title: "Gaya surat dan dokumen resmi",
        body: "Surat dan dokumen resmi Tiongkok mengikuti rumus tetap. Pembukanya 尊敬的 + nama atau jabatan, isi sering diawali 现将……如下 (berikut kami sampaikan), dan pemberitahuan ditutup 特此通知 (demikian pemberitahuan ini). Surat diakhiri 此致 di satu baris dan 敬礼 di baris berikutnya. Pihak penerima disebut dengan 贵 (贵公司, 贵方), pihak sendiri 我方 atau 本公司. Jebakannya: memakai 贵 untuk pihak sendiri, padahal 贵 adalah bentuk hormat untuk orang lain.",
        examples: `
现将会议安排通知如下。 | xiàn jiāng huìyì ānpái tōngzhī rúxià. | Berikut kami sampaikan susunan rapat.
感谢贵公司长期以来的支持。 | gǎnxiè guì gōngsī chángqī yǐlái de zhīchí. | Terima kasih atas dukungan perusahaan Anda selama ini.
特此通知。 | tècǐ tōngzhī. | Demikian pemberitahuan ini.`,
      },
      {
        title: "Ungkapan halus dan menahan klaim",
        body: "Penulis mahir menyesuaikan klaim dengan kekuatan bukti. 在一定程度上 berarti 'sampai batas tertentu', 未必 berarti 'belum tentu' dan lebih halus daripada 不, 不无道理 (bukan tanpa alasan) adalah negatif ganda yang mengakui sebagian kebenaran, dan 或许 berarti 'barangkali'. Ungkapan ini membuat argumen terdengar adil dan sulit dibantah. Jebakannya: mengartikan 不无道理 sebagai 'tidak beralasan', padahal dua negatifnya saling meniadakan sehingga maknanya 'ada benarnya'.",
        examples: `
这种看法在一定程度上是正确的。 | zhè zhǒng kànfǎ zài yídìng chéngdù shang shì zhèngquè de. | Pandangan ini sampai batas tertentu benar.
贵的东西未必就好。 | guì de dōngxi wèibì jiù hǎo. | Barang mahal belum tentu bagus.
他的批评不无道理。 | tā de pīpíng bù wú dàolǐ. | Kritiknya bukan tanpa alasan.`,
      },
      {
        title: "Xiehouyu (歇后语): teka-teki berpasangan",
        body: "Xiehouyu (歇后语) adalah ungkapan dua bagian: bagian pertama berupa gambaran mirip teka-teki, bagian kedua maknanya, misalnya 竹篮打水，一场空 (menimba air dengan keranjang bambu, hasilnya sia-sia). Penutur sering hanya mengucapkan bagian pertama dan membiarkan pendengar melengkapinya. Banyak yang memakai permainan bunyi: 照舅 (menerangi paman) berbunyi sama dengan 照旧 (seperti dulu). Jebakannya: memakainya dalam tulisan resmi, padahal xiehouyu bernuansa lisan.",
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
        body: "Bahasa Arab membentuk pasif dengan mengubah vokal kata kerja, bukan dengan imbuhan seperti di-. Lampau berpola fuʿila (كَتَبَ → كُتِبَ, kutiba), dan kini berpola yufʿalu (يَكْتُبُ → يُكْتَبُ, yuktabu). Pelaku biasanya tidak disebut sama sekali. Berita juga sering memakai تمّ + masdar: تمّ افتتاح المعرض. Jebakannya: selalu menambahkan pelaku dengan من قبل; bentuk ini lazim di media modern, tetapi fuṣḥā yang baik biasanya tidak menyebut pelaku dalam pasif.",
        examples: `
كُتِبَ التقرير أمس. | kutiba at-taqrīr ams. | Laporan itu ditulis kemarin.
يُعقَد الاجتماع كل أسبوع. | yuʿqadu al-ijtimāʿ kull usbūʿ. | Rapat diadakan setiap minggu.
تمّ افتتاح المعرض رسميا. | tamma iftitāḥ al-maʿraḍ rasmiyyan. | Pameran itu telah dibuka secara resmi.`,
      },
      {
        title: "Kalimat pengandaian: إذا, إن, لو",
        body: "Bahasa Arab membedakan tiga 'kalau'. إذا untuk syarat yang mungkin atau diharapkan terjadi, biasanya diikuti kata kerja lampau walaupun maknanya masa depan: إذا درستَ جيدا نجحتَ. إن lebih resmi dan dapat diikuti kata kerja kini bentuk majzūm di kedua bagian: إن تجتهدْ تنجحْ. لو untuk pengandaian yang tidak nyata, dan jawabannya sering diawali لـ: لسافرتُ. Jebakannya: memakai لو untuk syarat yang masih mungkin terjadi, padahal itu tugas إذا atau إن.",
        examples: `
إذا درستَ جيدا نجحتَ. | idhā darasta jayyidan najaḥta. | Kalau kamu belajar dengan baik, kamu akan lulus.
إن تجتهدْ تنجحْ. | in tajtahid tanjaḥ. | Jika engkau bersungguh-sungguh, engkau berhasil.
لو كان عندي وقت لسافرتُ معك. | law kāna ʿindī waqt la-sāfartu maʿak. | Seandainya saya punya waktu, saya pasti pergi bersamamu.`,
      },
      {
        title: "Kata sambung relatif: الذي, التي, الذين",
        body: "Kata ganti relatif menyesuaikan jenis dan jumlah kata benda: الذي (laki-laki), التي (perempuan, juga jamak benda), اللذان/اللتان (dual), الذين (jamak laki-laki), dan اللواتي (jamak perempuan). Ia hanya dipakai bila kata bendanya definit; bila tidak, klausanya langsung menyusul: رأيت رجلا يقرأ كتابا. Klausa sering membawa kata ganti kembali (ʿāʾid), seperti ها dalam نصحتني بها. Jebakannya: memasang الذي setelah kata benda tak tentu (رجلا الذي).",
        examples: `
الزميل الذي ساعدني من القاهرة. | az-zamīl alladhī sāʿadanī min al-qāhira. | Rekan kerja yang membantu saya berasal dari Kairo.
قرأت الرواية التي نصحتني بها. | qaraʾtu ar-riwāya allatī naṣaḥtanī bihā. | Saya membaca novel yang kamu sarankan.
رأيت رجلا يقرأ كتابا. | raʾaytu rajulan yaqraʾu kitāban. | Saya melihat seorang laki-laki yang sedang membaca buku.`,
      },
      {
        title: "Kalimat tidak langsung: قال إنّ dan سأل عن/إذا",
        body: "Bahasa Arab punya dua bentuk 'bahwa' untuk melaporkan ucapan. Setelah قال dipakai إنّ dengan kasra, sedangkan setelah ذكر, أكد, أعلن, dan kata kerja lain dipakai أنّ dengan fatḥa. Keduanya diikuti kata benda atau kata ganti melekat, bukan kata kerja. Pertanyaan tidak langsung memakai سأل + هل atau إذا untuk ya-tidak, dan kata tanya untuk pertanyaan terbuka. Jebakannya: menempelkan إنّ langsung ke kata kerja (قال إنّ ذهب), padahal yang benar قال إنه ذهب.",
        examples: `
قال إنه متعب. | qāla innahu mutʿab. | Dia bilang bahwa dia lelah.
أعلنت الوزارة أنّ المدارس ستُغلق. | aʿlanat al-wizāra anna al-madāris sa-tughlaq. | Kementerian mengumumkan bahwa sekolah akan ditutup.
سألني أين أسكن. | saʾalanī ayna askun. | Dia bertanya di mana saya tinggal.`,
      },
    ],
    C1: [
      {
        title: "Masdar dalam gaya resmi",
        body: "Bahasa Arab resmi, terutama media dan dokumen, banyak memakai masdar (kata benda verbal) agar kalimat padat, mirip 'demi perbaikan pendidikan' dibanding 'agar pendidikan membaik'. Masdar sering muncul setelah من أجل dan بهدف, atau setelah يجب. Ia biasanya membentuk iḍāfa dengan kata benda sesudahnya: تحسين التعليم. Jebakannya: memasang ال pada masdar yang diikuti kata benda iḍāfa (التحسين التعليم), padahal unsur pertama iḍāfa tidak memakai ال.",
        examples: `
اتخذت الحكومة إجراءات من أجل تحسين التعليم. | ittakhadhat al-ḥukūma ijrāʾāt min ajl taḥsīn at-taʿlīm. | Pemerintah mengambil langkah demi perbaikan pendidikan.
عُقد المؤتمر بهدف تعزيز التعاون. | ʿuqida al-muʾtamar bi-hadaf taʿzīz at-taʿāwun. | Konferensi diadakan dengan tujuan memperkuat kerja sama.
يجب العمل على حماية البيئة. | yajib al-ʿamal ʿalā ḥimāyat al-bīʾa. | Harus diupayakan perlindungan lingkungan.`,
      },
      {
        title: "Penghubung argumen: إذ, حيث, بينما, غير أنّ",
        body: "Tulisan argumentatif dirangkai dengan penghubung yang lebih resmi daripada لأن dan لكن. إذ dan حيث berarti 'sebab', sering menjelaskan alasan setelah koma. بينما berarti 'sementara' untuk dua hal yang berlawanan. غير أنّ dan إلا أنّ berarti 'namun' dan, seperti أنّ, diikuti kata benda atau kata ganti melekat. ومن ثَمّ berarti 'oleh karena itu'. Jebakannya: langsung menaruh kata kerja setelah غير أنّ, padahal harus ada subjek dulu: غير أنّ البطالة ما زالت.",
        examples: `
لم يحضر الاجتماع، إذ كان مريضا. | lam yaḥḍur al-ijtimāʿ, idh kāna marīḍan. | Dia tidak menghadiri rapat, sebab sedang sakit.
تحسن الاقتصاد، غير أنّ البطالة ما زالت مرتفعة. | taḥassana al-iqtiṣād, ghayra anna al-baṭāla mā zālat murtafiʿa. | Ekonomi membaik, namun pengangguran masih tinggi.
ارتفعت الأسعار، ومن ثَمّ انخفض الاستهلاك. | irtafaʿat al-asʿār, wa-min thamma inkhafaḍa al-istihlāk. | Harga naik, oleh karena itu konsumsi menurun.`,
      },
      {
        title: "Kata kerja kāna dan saudara-saudaranya",
        body: "كان dan saudara-saudaranya, seperti أصبح (menjadi), صار (berubah menjadi), ما زال (masih), dan ليس (bukan), masuk ke kalimat nominal dan membuat predikat menjadi akusatif (manṣūb), sedangkan subjek tetap nominatif: ما زال الطريقُ طويلاً. Kata kerja ini menyatakan waktu, perubahan, kelanjutan, dan penyangkalan. Jebakannya: membiarkan predikat nominatif (أصبح الوضعُ معقدٌ), padahal setelah أصبح predikatnya harus manṣūb: معقداً.",
        examples: `
أصبح الوضع أكثر تعقيدا. | aṣbaḥa al-waḍʿ akthar taʿqīdan. | Keadaannya menjadi lebih rumit.
ما زال الطريق طويلا. | mā zāla aṭ-ṭarīq ṭawīlan. | Jalannya masih panjang.
ليس الحل سهلا. | laysa al-ḥall sahlan. | Solusinya tidak mudah.`,
      },
      {
        title: "Inna dan saudara-saudaranya untuk penekanan",
        body: "إنّ dan saudara-saudaranya (أنّ, لكنّ, لعلّ, كأنّ) juga masuk ke kalimat nominal, tetapi kebalikan dari كان: subjeknya menjadi akusatif (manṣūb), predikatnya tetap nominatif: إنّ التعليمَ أساسُ التقدم. إنّ di awal kalimat memberi penekanan seperti 'sesungguhnya', لعلّ menyatakan harapan atau kemungkinan, dan كأنّ berarti 'seakan-akan'. Jebakannya: tertukar dengan pola كان lalu menjadikan predikatnya manṣūb (إنّ الحلَّ قريباً).",
        examples: `
إنّ التعليم أساس التقدم. | inna at-taʿlīma asās at-taqaddum. | Sesungguhnya pendidikan adalah dasar kemajuan.
لعلّ الحل قريب. | laʿalla al-ḥalla qarīb. | Semoga (barangkali) solusinya dekat.
كأنّ الزمن توقف. | kaʾanna az-zamana tawaqqaf. | Seakan-akan waktu berhenti.`,
      },
    ],
    C2: [
      {
        title: "Surat resmi dan bahasa diplomasi",
        body: "Surat resmi dan bahasa diplomasi Arab mengikuti rumus tetap. Setelah sapaan, surat dibuka dengan تحية طيبة وبعد, isinya diantar ungkapan seperti يسرّنا أن (dengan senang hati kami) atau نودّ إحاطتكم علما (kami ingin memberitahukan), dan penutupnya وتفضلوا بقبول فائق الاحترام. Penerima disapa dengan kata ganti jamak ـكم sebagai tanda hormat, walaupun hanya satu orang. Jebakannya: memakai ـك kepada pejabat, yang terdengar kurang sopan.",
        examples: `
يسرّنا أن ندعوكم لحضور حفل الافتتاح. | yasurrunā an nadʿūkum li-ḥuḍūr ḥafl al-iftitāḥ. | Dengan senang hati kami mengundang Anda menghadiri upacara pembukaan.
نودّ إحاطتكم علما بأن الموعد قد تغيّر. | nawaddu iḥāṭatakum ʿilman bi-anna al-mawʿid qad taghayyar. | Kami ingin memberitahukan bahwa jadwalnya telah berubah.
وتفضلوا بقبول فائق الاحترام والتقدير. | wa-tafaḍḍalū bi-qabūl fāʾiq al-iḥtirām wa-t-taqdīr. | Terimalah hormat dan penghargaan kami yang setinggi-tingginya.`,
      },
      {
        title: "Balāgha: tasybih, istiʿārah, dan kināyah",
        body: "Ilmu balāgha membedakan tiga jenis kiasan. Tasybih adalah perumpamaan dengan alat pembanding seperti كـ: العلم كالنور. Istiʿārah adalah metafora tanpa alat pembanding, ketika salah satu pihak tidak disebut: أسدا يخطب, singa untuk orang pemberani. Kināyah menyebut tanda untuk menyiratkan sifat, dan makna harfiahnya tetap mungkin: كثير الرماد untuk orang dermawan. Jebakannya: menganggap semua kiasan istiʿārah, padahal bila ada alat pembanding, itu tasybih.",
        examples: `
العلم كالنور. | al-ʿilmu ka-n-nūr. | Ilmu bagaikan cahaya. (tasybih)
رأيت أسدا يخطب في الناس. | raʾaytu asadan yakhṭubu fī an-nās. | Saya melihat seekor singa berpidato di depan orang banyak. (istiʿārah: orang pemberani)
فلان كثير الرماد. | fulān kathīr ar-ramād. | Si fulan banyak abunya. (kināyah: sangat dermawan, sering memasak untuk tamu)`,
      },
      {
        title: "Kalimat penekanan: ما … إلا dan إنما",
        body: "Pola qaṣr membatasi makna menjadi 'hanya' atau 'tidak lain'. ما … إلا menyangkal semua kemungkinan lalu mengecualikan satu: ما النجاح إلا ثمرة الجهد. Pola yang sama berlaku dengan لا pada kata kerja kini: لا يفهم هذا إلا المتخصصون. إنما memberi makna serupa secara lebih ringkas, dan yang dibatasi biasanya unsur di akhir kalimat: إنما الأعمال بالنيات. Jebakannya: menerjemahkan ما … إلا sebagai negatif biasa, padahal maknanya justru penegasan.",
        examples: `
ما النجاح إلا ثمرة الجهد. | mā an-najāḥ illā thamarat al-juhd. | Keberhasilan tidak lain adalah buah dari usaha.
إنما الأعمال بالنيات. | innamā al-aʿmāl bi-n-niyyāt. | Sesungguhnya amal itu tergantung niatnya.
لا يفهم هذا إلا المتخصصون. | lā yafham hādhā illā al-mutakhaṣṣiṣūn. | Hanya para spesialis yang memahami ini.`,
      },
      {
        title: "Fuṣḥā dan ʿāmmiyya: memilih register",
        body: "Bahasa Arab hidup dalam diglosia: fuṣḥā untuk tulisan, berita, khutbah, dan pidato resmi, sedangkan ʿāmmiyya (dialek) untuk percakapan dan berbeda tiap wilayah. Kata 'ingin' misalnya أريد dalam fuṣḥā, عايز di Mesir, dan بدّي di Syam. Dialek juga mengubah tata bahasa: أن أذهب menjadi أروح tanpa أن. Penutur mahir berpindah register sesuai situasi. Jebakannya: memakai kosakata dialek dalam tulisan resmi, atau fuṣḥā yang sangat baku dalam obrolan santai.",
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
        body: "Bahasa Jerman membedakan dua pasif. Vorgangspassiv, werden + Partizip II, menggambarkan proses: Die Brücke wird repariert. Zustandspassiv, sein + Partizip II, menggambarkan keadaan hasilnya: Das Geschäft ist geschlossen. Dengan modal, akhir kalimatnya Partizip II + werden: muss unterschrieben werden. Pelaku disebut dengan von + datif. Jebakannya: memakai sein untuk proses, padahal Die Brücke ist repariert berarti jembatannya sudah selesai diperbaiki.",
        examples: `
Die Brücke wird gerade repariert. | Jembatan itu sedang diperbaiki.
Das Geschäft ist heute geschlossen. | Tokonya hari ini tutup.
Der Vertrag muss bis Freitag unterschrieben werden. | Kontrak itu harus ditandatangani paling lambat Jumat.`,
      },
      {
        title: "Konjunktiv II untuk pengandaian dan kesopanan",
        body: "Konjunktiv II menyatakan hal yang tidak nyata, seperti 'seandainya'. Bentuk umumnya würde + infinitif, tetapi sein, haben, dan modal memakai bentuk sendiri: wäre, hätte, könnte. Untuk masa lalu yang tidak terjadi, pakai hätte atau wäre + Partizip II: Wenn wir früher losgefahren wären, hätten wir den Zug erreicht. Bentuk ini juga memperhalus permintaan: Könnten Sie mir helfen? Jebakannya: menulis würde sein atau würde haben, bukan wäre dan hätte.",
        examples: `
Wenn ich mehr Zeit hätte, würde ich Japanisch lernen. | Kalau saya punya lebih banyak waktu, saya akan belajar bahasa Jepang.
Wenn wir früher losgefahren wären, hätten wir den Zug erreicht. | Kalau kita berangkat lebih awal, kita akan sempat naik kereta.
Könnten Sie mir bitte helfen? | Bisakah Anda membantu saya?`,
      },
      {
        title: "Relativsatz dengan preposisi",
        body: "Kata ganti relatif (der, die, das) mengikuti jenis dan jumlah kata benda yang diterangkan, tetapi kasusnya ditentukan fungsinya di anak kalimat. Bila kata kerjanya butuh preposisi, preposisi itu diletakkan di depan kata ganti relatif dan menentukan kasusnya: mit der (datif), in der, aus dem. Kata kerja yang dikonjugasi pindah ke akhir, dan anak kalimat diapit koma. Jebakannya: menaruh preposisi di akhir seperti bahasa Inggris (der ich mit arbeite).",
        examples: `
Das ist die Kollegin, mit der ich das Projekt leite. | Itu rekan kerja yang bersama saya memimpin proyek.
Der Grund, aus dem er gekündigt hat, ist unklar. | Alasan dia mengundurkan diri tidak jelas.
Die Stadt, in der ich aufgewachsen bin, liegt am Meer. | Kota tempat saya dibesarkan terletak di tepi laut.`,
      },
      {
        title: "Kata penghubung dua bagian: zwar … aber, je … desto",
        body: "Penghubung dua bagian membantu menyusun argumen yang seimbang: zwar … aber (memang …, tetapi), nicht nur … sondern auch (tidak hanya … tetapi juga), dan entweder … oder (entah … atau). Pola je … desto memakai komparatif di kedua bagian: bagian je adalah anak kalimat dengan kata kerja di akhir, sedangkan setelah desto + komparatif kata kerja langsung menyusul: Je mehr ich lese, desto besser verstehe ich. Jebakannya: menulis desto besser ich verstehe.",
        examples: `
Die Wohnung ist zwar klein, aber sehr zentral. | Apartemennya memang kecil, tetapi sangat strategis.
Je mehr ich lese, desto besser verstehe ich. | Makin banyak saya membaca, makin baik saya mengerti.
Sie spricht nicht nur Deutsch, sondern auch Arabisch. | Dia tidak hanya berbahasa Jerman, tetapi juga Arab.`,
      },
    ],
    C1: [
      {
        title: "Nominalstil dalam bahasa resmi",
        body: "Bahasa Jerman akademik dan administratif mengubah anak kalimat menjadi frasa kata benda dengan preposisi, mirip 'setelah selesainya perundingan' dibanding 'setelah perundingan selesai'. Contohnya weil es regnete → wegen des Regens, um die Lage zu verbessern → zur Verbesserung der Lage. Pelaku atau objek berubah menjadi atribut genitif. Jebakannya: lupa bahwa wegen, trotz, dan während menuntut genitif dalam gaya resmi, lalu menulis wegen dem Regen.",
        examples: `
Nach Abschluss der Verhandlungen wurde ein Vertrag unterzeichnet. | Setelah perundingan selesai, sebuah kontrak ditandatangani.
Wegen der steigenden Kosten wurde das Projekt gestoppt. | Karena biaya yang meningkat, proyek itu dihentikan.
Zur Verbesserung der Lage sind Maßnahmen nötig. | Untuk memperbaiki keadaan, diperlukan langkah-langkah.`,
      },
      {
        title: "Konjunktiv I untuk kalimat tidak langsung",
        body: "Berita memakai Konjunktiv I untuk menyampaikan ucapan orang lain secara netral, tanpa ikut menyatakan benar. Bentuknya dari batang infinitif + -e: er habe, sie komme; sein tidak beraturan: er sei. Kejadian lampau memakai habe atau sei + Partizip II. Bila Konjunktiv I sama dengan indikatif, seperti sie haben, pakai Konjunktiv II: sie hätten. Jebakannya: memakai sie haben untuk ucapan orang lain, padahal bentuk itu tidak tampak sebagai kutipan.",
        examples: `
Der Minister sagte, die Lage sei unter Kontrolle. | Menteri mengatakan keadaan terkendali.
Die Firma erklärte, sie habe keine Fehler gemacht. | Perusahaan menyatakan tidak melakukan kesalahan.
Die Zeugen behaupten, sie hätten nichts gesehen. | Para saksi mengaku tidak melihat apa pun.`,
      },
      {
        title: "Partizipialattribut: atribut partisip yang panjang",
        body: "Bahasa tulis Jerman bisa menaruh keterangan panjang di antara artikel dan kata benda, dengan partisip sebagai kata sifat. Partizip I (steigend) bermakna aktif dan berlangsung, Partizip II (vorgelegt) bermakna pasif atau selesai, dan keduanya mendapat akhiran kata sifat: die seit Jahren steigenden Mieten. Cara membacanya: temukan artikel dan kata bendanya, lalu baca keterangan dari belakang. Jebakannya: lupa akhiran pada partisip (die steigend Mieten).",
        examples: `
die seit Jahren steigenden Mieten | sewa yang sudah bertahun-tahun naik
der von der Regierung vorgelegte Plan | rencana yang diajukan oleh pemerintah
die im Bericht genannten Zahlen | angka-angka yang disebut dalam laporan`,
      },
      {
        title: "Modalpartikeln: doch, ja, eben, wohl",
        body: "Partikel modal tidak mengubah isi kalimat, tetapi mengubah nadanya, seperti 'kok', 'dong', atau 'sih'. ja menandai hal yang sudah diketahui bersama atau rasa heran, doch melembutkan ajakan atau menyatakan keberatan halus, eben berarti 'memang begitu adanya', dan wohl menandai dugaan. Partikel ini biasanya tidak diberi tekanan dan berada di tengah kalimat. Jebakannya: meletakkannya di awal kalimat, padahal di sana ja berarti 'ya' dan doch berarti 'namun'.",
        examples: `
Das ist ja interessant! | Wah, itu menarik!
Komm doch mit! | Ayo ikut saja!
Er ist wohl schon nach Hause gegangen. | Barangkali dia sudah pulang.`,
      },
    ],
    C2: [
      {
        title: "Funktionsverbgefüge",
        body: "Funktionsverbgefüge adalah gabungan kata benda dan kata kerja yang maknanya melemah, mirip 'memberikan dukungan' untuk 'mendukung'. Makna utamanya ada pada kata benda: in Betracht ziehen (mempertimbangkan), zur Verfügung stellen (menyediakan), in Kraft treten (mulai berlaku), Kritik üben (mengkritik). Gabungan ini terdengar resmi, dan sebagian tak punya padanan satu kata. Jebakannya: mengganti kata kerjanya (in Betracht nehmen), padahal pasangannya tetap.",
        examples: `
Wir ziehen alle Möglichkeiten in Betracht. | Kami mempertimbangkan semua kemungkinan.
Das Gesetz tritt im Januar in Kraft. | Undang-undang itu mulai berlaku pada bulan Januari.
Die Firma stellt den Mitarbeitern Laptops zur Verfügung. | Perusahaan menyediakan laptop bagi karyawan.`,
      },
      {
        title: "Surat resmi dan gaya kantor",
        body: "Surat resmi Jerman mengikuti rumus tetap. Sapaan umumnya Sehr geehrte Damen und Herren, atau Sehr geehrter Herr …, diakhiri koma. Kalimat pertama lalu dimulai dengan huruf kecil, kecuali kata benda atau Sie. Ungkapan baku antara lain Bezug nehmend auf … (sehubungan dengan) dan Für Rückfragen stehen wir Ihnen gern zur Verfügung, dengan penutup Mit freundlichen Grüßen tanpa koma. Jebakannya: huruf kapital setelah koma sapaan, atau menulis ihnen.",
        examples: `
Bezug nehmend auf Ihr Schreiben vom 3. März teilen wir Ihnen mit, dass … | Sehubungan dengan surat Anda tanggal 3 Maret, kami memberitahukan bahwa …
Für Rückfragen stehen wir Ihnen gern zur Verfügung. | Bila ada pertanyaan, kami siap membantu.
Wir bitten um Ihr Verständnis. | Kami mohon pengertian Anda.`,
      },
      {
        title: "Hedging dan sikap hati-hati dalam tulisan akademik",
        body: "Penulis akademik Jerman menahan klaim sesuai bukti. es ist anzunehmen, dass berarti 'dapat diduga bahwa', dürfte (Konjunktiv II dari dürfen) menyatakan dugaan yang cukup kuat, gewissermaßen berarti 'dalam arti tertentu', dan vermutlich berarti 'barangkali'. keineswegs (sama sekali tidak) menegaskan penyangkalan dengan sopan tetapi tegas. Jebakannya: mengartikan dürfte sebagai 'boleh', padahal dalam Die Zahl dürfte noch steigen maknanya dugaan.",
        examples: `
Es ist anzunehmen, dass die Effekte nur vorübergehend sind. | Dapat diduga bahwa dampaknya hanya sementara.
Die Zahl dürfte noch steigen. | Angkanya kemungkinan besar masih akan naik.
Das ist keineswegs selbstverständlich. | Itu sama sekali tidak bisa dianggap wajar.`,
      },
      {
        title: "Redewendungen sehari-hari",
        body: "Redewendungen adalah idiom yang maknanya tidak bisa diterjemahkan kata per kata, mirip 'makan hati'. Contohnya ins Fettnäpfchen treten (salah bicara sampai suasana canggung), jemandem die Daumen drücken (mendoakan sukses), dan Tomaten auf den Augen haben (tidak melihat hal yang jelas). Kata kerjanya tetap dikonjugasi seperti biasa: ist er ins Fettnäpfchen getreten. Jebakannya: mengubah kata atau preposisinya (in das Fettnäpfchen gehen).",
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
        body: "Subjonctif adalah bentuk kata kerja untuk hal yang diinginkan atau dinilai, bukan fakta. Ia muncul setelah il faut que, vouloir que, je suis content que, serta bien que, avant que, pour que. Bentuknya dari akar ils pada présent ditambah -e, -es, -e, -ions, -iez, -ent: ils finissent menjadi que tu finisses; être dan pouvoir tak beraturan (soit, puisse). Jebakannya: bila subjeknya sama, pakai infinitif: je veux partir, bukan je veux que je parte.",
        examples: `
Il faut que tu finisses ce rapport aujourd'hui. | Kamu harus menyelesaikan laporan ini hari ini.
Bien qu'il soit fatigué, il continue à travailler. | Meskipun lelah, dia terus bekerja.
Je suis content que vous puissiez venir. | Saya senang Anda bisa datang.`,
      },
      {
        title: "Kalimat pengandaian: si + imparfait / plus-que-parfait",
        body: "Pengandaian tidak nyata memakai dua pasangan kala yang tetap. Untuk sekarang yang mustahil: si + imparfait, lalu conditionnel présent (si j'avais plus de temps, j'apprendrais). Untuk masa lalu yang tidak terjadi: si + plus-que-parfait, lalu conditionnel passé (si nous étions partis plus tôt, nous n'aurions pas raté le train). Urutan klausa boleh dibalik. Jebakannya: memakai conditionnel setelah si, misalnya si j'aurais, padahal yang benar si j'avais.",
        examples: `
Si j'avais plus de temps, j'apprendrais le japonais. | Kalau saya punya lebih banyak waktu, saya akan belajar bahasa Jepang.
Si nous étions partis plus tôt, nous n'aurions pas raté le train. | Kalau kita berangkat lebih awal, kita tidak akan ketinggalan kereta.
Si j'étais toi, j'accepterais. | Kalau saya jadi kamu, saya akan menerima.`,
      },
      {
        title: "Pronoms relatifs composés: dont, lequel, auquel",
        body: "Bahasa Indonesia cukup memakai 'yang', tetapi bahasa Prancis memilih kata ganti relatif menurut preposisi kata kerjanya. dont menggantikan de + kata benda: parler de ce livre menjadi le livre dont je t'ai parlé. Setelah preposisi lain, pakai lequel, laquelle, lesquels, lesquelles: la raison pour laquelle. Dengan à dan de, bentuknya melebur: auquel, auxquels, duquel. Jebakannya: menulis le livre que je t'ai parlé, padahal parler de menuntut dont.",
        examples: `
C'est le livre dont je t'ai parlé. | Itu buku yang saya ceritakan kepadamu.
La raison pour laquelle il est parti reste floue. | Alasan dia pergi masih belum jelas.
Le projet auquel je participe est passionnant. | Proyek yang saya ikuti sangat menarik.`,
      },
      {
        title: "Discours indirect dan concordance des temps",
        body: "Bila kata kerja pengantarnya lampau seperti il a dit, kala di anak kalimat mundur satu langkah. Présent menjadi imparfait, passé composé menjadi plus-que-parfait, dan futur menjadi conditionnel: je viendrai menjadi il a dit qu'il viendrait. Bila pengantarnya présent, kala tidak berubah. Pertanyaan ya/tidak dilaporkan dengan si. Jebakannya: mempertahankan est-ce que atau inversi, padahal susunannya kembali biasa: il m'a demandé si j'avais fini.",
        examples: `
Elle a dit qu'elle était fatiguée. | Dia bilang dia lelah.
Il m'a demandé si j'avais fini. | Dia bertanya apakah saya sudah selesai.
Ils ont annoncé qu'ils viendraient le lendemain. | Mereka mengumumkan akan datang keesokan harinya.`,
      },
    ],
    C1: [
      {
        title: "Nominalisation dalam tulisan resmi",
        body: "Tulisan resmi Prancis memadatkan gagasan dengan mengubah kata kerja menjadi kata benda, mirip 'kenaikan' atau 'penerapan' dalam bahasa Indonesia. Akhiran yang umum: -tion (augmenter, l'augmentation), -ment (lancer, le lancement), dan -ure (fermer, la fermeture). Pelaku atau objeknya menyusul dengan de: l'augmentation des prix. Jebakannya: menebak akhiran, padahal tiap kata punya bentuk tetap: décider menjadi la décision.",
        examples: `
L'augmentation des prix inquiète les consommateurs. | Kenaikan harga meresahkan konsumen.
La mise en place de cette réforme prendra du temps. | Penerapan reformasi ini akan memakan waktu.
Fermeture exceptionnelle de la bibliothèque lundi. | Perpustakaan tutup khusus pada hari Senin.`,
      },
      {
        title: "Mise en relief: c'est … qui/que, ce qui … c'est",
        body: "Bahasa Indonesia menyorot dengan 'yang … adalah' atau -lah; bahasa Prancis memakai bingkai c'est … qui/que. Pakai qui bila yang disorot adalah subjek (c'est le prix qui m'a surpris) dan que untuk unsur lain (c'est demain que je pars). Untuk menaruh sorotan di akhir, pakai ce qui/ce que …, c'est …: ce qui compte, c'est la persévérance. Jebakannya: menulis c'est moi qui a raison, padahal kata kerja mengikuti kata gantinya: c'est moi qui ai raison.",
        examples: `
C'est le prix qui m'a surpris, pas la qualité. | Yang mengejutkan saya adalah harganya, bukan kualitasnya.
Ce qui compte, c'est la persévérance. | Yang penting adalah ketekunan.
Ce que je regrette, c'est de ne pas avoir essayé. | Yang saya sesali adalah tidak pernah mencoba.`,
      },
      {
        title: "Participe présent dan gérondif",
        body: "Keduanya berakhiran -ant (nous faisons, faisant), tetapi fungsinya berbeda. Gérondif (en + -ant) menyatakan cara atau waktu bersamaan, dan pelakunya seharusnya sama dengan subjek: on apprend en se trompant. Participe présent tanpa en menerangkan kata benda dan menggantikan klausa qui: les candidats souhaitant postuler. Ayant + participe passé berarti 'setelah'. Jebakannya: participe présent tidak berubah, jadi bukan les candidates souhaitantes.",
        examples: `
On apprend en se trompant. | Kita belajar dengan berbuat salah.
Les candidats souhaitant postuler doivent envoyer un CV. | Pelamar yang ingin melamar harus mengirim CV.
Ayant terminé son travail, elle est rentrée. | Setelah menyelesaikan pekerjaannya, dia pulang.`,
      },
      {
        title: "Connecteurs logiques untuk argumentasi",
        body: "Esai Prancis dinilai dari kerapian alurnya, dan penghubunglah yang menandai tiap langkah argumen. Certes … mais mengakui lalu membantah, en revanche mengontraskan, dans la mesure où berarti sejauh atau karena, ainsi menarik kesimpulan, dan or memperkenalkan fakta yang membalik argumen. Penghubung bisa disisipkan di tengah dengan koma: le sud, en revanche, est sec. Jebakannya: mengira or berarti 'atau' (itu ou), padahal or berarti 'padahal' atau 'nah'.",
        examples: `
Certes, ce projet est coûteux, mais il est nécessaire. | Memang proyek ini mahal, tetapi perlu.
Le nord est pluvieux ; le sud, en revanche, est sec. | Utara banyak hujan; selatan, sebaliknya, kering.
Il prétend être innocent. Or, les preuves disent le contraire. | Dia mengaku tidak bersalah. Padahal, bukti mengatakan sebaliknya.`,
      },
    ],
    C2: [
      {
        title: "Passé simple dan register sastra",
        body: "Passé simple adalah kala lampau khas tulisan: ia menggantikan passé composé dalam novel dan buku sejarah, tetapi hampir tidak muncul dalam percakapan. Kata kerja -er memakai -a dan -èrent (il parla, ils parlèrent), banyak kata kerja lain memakai -it atau -ut (il sortit, il put), dan sebagian tak beraturan: il fut, il naquit, ils vinrent. Jebakannya: mengira imparfait ikut hilang, padahal passé simple untuk peristiwa dan imparfait tetap untuk latar.",
        examples: `
Il ouvrit la porte et sortit sans un mot. | Dia membuka pintu dan keluar tanpa sepatah kata.
Victor Hugo naquit en 1802. | Victor Hugo lahir pada tahun 1802.
Ils vinrent nombreux à la cérémonie. | Mereka datang berbondong-bondong ke upacara itu.`,
      },
      {
        title: "Lettre administrative: rumus surat resmi",
        body: "Surat resmi Prancis tersusun dari rumus baku. Salam pembuka yang aman: Madame, Monsieur, tanpa cher. Isi dibuka dengan J'ai l'honneur de + infinitif, permintaan dihaluskan dengan Je vous saurais gré de bien vouloir + infinitif, dan penutupnya panjang: Veuillez agréer, Madame, Monsieur, l'expression de mes salutations distinguées. Jebakannya: menutup dengan Cordialement, yang wajar di email kerja tetapi terlalu santai untuk surat administratif.",
        examples: `
J'ai l'honneur de solliciter un rendez-vous. | Dengan hormat, saya memohon sebuah pertemuan.
Je vous saurais gré de bien vouloir me répondre rapidement. | Saya akan sangat berterima kasih bila Anda berkenan segera membalas.
Dans l'attente de votre réponse, je vous prie d'agréer mes salutations distinguées. | Sambil menunggu balasan Anda, terimalah salam hormat saya.`,
      },
      {
        title: "Ne explétif dan nuansa gaya tinggi",
        body: "Ne explétif adalah ne yang tidak menyangkal: ia muncul tanpa pas dan hanya menandai gaya tinggi. Tempatnya terbatas: setelah avant que, à moins que, de peur que, craindre que, dan dalam perbandingan (plus difficile que je ne le pensais). Kalimatnya tetap positif: avant qu'il ne pleuve berarti sebelum hujan, dan ne ini boleh dihilangkan. Jebakannya: menerjemahkannya sebagai 'tidak', atau memakainya setelah sans que, yang dianggap keliru dalam bahasa baku.",
        examples: `
Partons avant qu'il ne pleuve. | Ayo berangkat sebelum hujan.
Je crains qu'il ne soit trop tard. | Saya khawatir sudah terlambat.
C'est plus difficile que je ne le pensais. | Ini lebih sulit daripada yang saya kira.`,
      },
      {
        title: "Expressions idiomatiques",
        body: "Idiom Prancis tidak bisa diterjemahkan kata per kata, jadi hafalkan sebagai satu kesatuan. Poser un lapin à quelqu'un berarti tidak datang ke janji, avoir le cafard berarti sedang murung, coûter les yeux de la tête berarti mahal sekali, dan mettre son grain de sel berarti ikut berkomentar tanpa diminta. Kata kerjanya dikonjugasi biasa: il m'a posé un lapin. Jebakannya: memakainya dalam tulisan resmi, karena hampir semuanya bernada santai.",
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
        body: "Para que, antes de que, dan sin que selalu diikuti subjuntivo: salió sin que nadie lo viera. Cuando, hasta que, dan en cuanto memakai subjuntivo bila kejadiannya masih di masa depan (cuando termine), tetapi indikatif untuk kebiasaan atau masa lalu (cuando termino, cuando terminé). Jebakannya: memakai futuro setelah cuando, misalnya cuando terminaré, padahal yang benar cuando termine.",
        examples: `
Te lo explico para que lo entiendas. | Saya jelaskan supaya kamu mengerti.
Cuando termine el proyecto, me tomaré unas vacaciones. | Setelah proyeknya selesai, saya akan berlibur.
Salió sin que nadie lo viera. | Dia keluar tanpa ada yang melihat.`,
      },
      {
        title: "Kalimat pengandaian dengan imperfecto de subjuntivo",
        body: "Bahasa Spanyol membedakan dua tingkat ketidaknyataan. Untuk sekarang: si + imperfecto de subjuntivo, lalu condicional (si tuviera más tiempo, aprendería). Untuk masa lalu yang tidak terjadi: si + pluscuamperfecto de subjuntivo, lalu condicional compuesto (si hubiéramos salido antes, no habríamos perdido el tren). Imperfecto de subjuntivo punya dua bentuk setara: tuviera atau tuviese. Jebakannya: memakai condicional setelah si, misalnya si tendría.",
        examples: `
Si tuviera más tiempo, aprendería japonés. | Kalau saya punya lebih banyak waktu, saya akan belajar bahasa Jepang.
Si hubiéramos salido antes, no habríamos perdido el tren. | Kalau kita berangkat lebih awal, kita tidak akan ketinggalan kereta.
Si yo fuera tú, aceptaría la oferta. | Kalau saya jadi kamu, saya akan menerima tawarannya.`,
      },
      {
        title: "Voz pasiva dan pasiva refleja",
        body: "Bahasa Spanyol punya dua cara pasif. Ser + participio dipakai dalam berita dan teks resmi, dan participio-nya mengikuti gender dan jumlah subjek: el puente fue inaugurado, las calles fueron cerradas. Bahasa sehari-hari lebih suka pasiva refleja: se + kata kerja orang ketiga yang mengikuti jumlah bendanya (se vende un piso, se venden pisos). Jebakannya: menambahkan pelaku dengan por pada pasiva refleja, padahal pelaku hanya lazim pada pasif dengan ser.",
        examples: `
El puente fue inaugurado por el alcalde. | Jembatan itu diresmikan oleh wali kota.
Se publicaron los resultados ayer. | Hasilnya diumumkan kemarin.
Se buscan voluntarios. | Dicari sukarelawan.`,
      },
      {
        title: "Estilo indirecto",
        body: "Bila kata kerja pengantarnya lampau, kala di anak kalimat ikut mundur: presente menjadi imperfecto, pretérito menjadi pluscuamperfecto, dan futuro menjadi condicional (llegaré menjadi dijo que llegaría). Pertanyaan ya/tidak memakai si, dan kata tanya tetap beraksen: me preguntó dónde vivía. Perintah menjadi que + subjuntivo: nos pidió que llegáramos temprano. Jebakannya: memakai presente de subjuntivo (que lleguemos) untuk permintaan yang sudah lewat.",
        examples: `
Dijo que estaba cansada. | Dia bilang dia lelah.
Me preguntó si había terminado. | Dia bertanya apakah saya sudah selesai.
Nos pidió que llegáramos temprano. | Dia meminta kami datang lebih awal.`,
      },
    ],
    C1: [
      {
        title: "Nominalización dan gaya tulis resmi",
        body: "Gaya tulis resmi Spanyol memadatkan kalimat dengan kata benda turunan, seperti 'kenaikan' dan 'penerapan' dalam bahasa Indonesia. Akhiran yang umum: -ción (aplicar, la aplicación), -miento (crecer, el crecimiento), serta -o atau -e (aumentar, el aumento; cerrar, el cierre). Pelaku atau objeknya disambung dengan de: el aumento de los precios. Jebakannya: menumpuk terlalu banyak de dalam satu frasa sampai kalimatnya berat dan sulit dipahami.",
        examples: `
El aumento de los precios preocupa a los consumidores. | Kenaikan harga meresahkan konsumen.
La aplicación de la reforma llevará tiempo. | Penerapan reformasi itu akan memakan waktu.
Cierre temporal de la biblioteca por obras. | Perpustakaan tutup sementara karena renovasi.`,
      },
      {
        title: "Oraciones concesivas: por mucho que, por más que, si bien",
        body: "Por mucho que dan por más que + subjuntivo berarti sekeras atau sebanyak apa pun: por mucho que insistas, no cambiaré. Si bien bernada resmi dan diikuti indikatif karena mengakui fakta: si bien el proyecto es costoso. Aun cuando berarti bahkan bila, dan subjuntivo membuatnya hipotetis: aun cuando lo supiera. Jebakannya: memakai subjuntivo setelah si bien (si bien sea), padahal si bien memakai indikatif.",
        examples: `
Por mucho que insistas, no cambiaré de opinión. | Sekeras apa pun kamu memaksa, saya tidak akan berubah pikiran.
Si bien el proyecto es costoso, es necesario. | Walaupun proyek ini mahal, ini perlu.
Aun cuando lo supiera, no te lo diría. | Bahkan kalau saya tahu, saya tidak akan memberitahumu.`,
      },
      {
        title: "Perífrasis verbales",
        body: "Perífrasis memberi nuansa waktu, mirip 'sudah', 'baru saja', atau 'masih'. Llevar + waktu + gerundio menyatakan lamanya sampai kini (llevo cinco años viviendo en Madrid), acabar de + infinitivo berarti baru saja, volver a + infinitivo berarti lagi, seguir + gerundio berarti masih terus, dan estar a punto de berarti hampir. Jebakannya: menulis sigue a llover, padahal seguir diikuti gerundio: sigue lloviendo.",
        examples: `
Llevo cinco años viviendo en Madrid. | Saya sudah lima tahun tinggal di Madrid.
Acaba de salir el informe. | Laporannya baru saja terbit.
Sigue lloviendo y el partido está a punto de cancelarse. | Hujan masih turun dan pertandingan hampir dibatalkan.`,
      },
      {
        title: "Conectores argumentativos",
        body: "Penghubung menunjukkan hubungan logis antarkalimat. No obstante berarti namun, en cambio mengontraskan dua hal, dado que berarti mengingat bahwa untuk sebab yang sudah diketahui, de ahí que berarti karena itulah, dan en definitiva menutup argumen. De ahí que diikuti subjuntivo walaupun akibatnya nyata: faltó planificación; de ahí que fracasara. Jebakannya: memakai indikatif setelah de ahí que, misalnya de ahí que fracasó, padahal bentuk bakunya subjuntivo.",
        examples: `
Dado que no hay presupuesto, el proyecto se aplaza. | Mengingat tidak ada anggaran, proyek itu ditunda.
Faltó planificación; de ahí que fracasara. | Perencanaannya kurang; karena itulah gagal.
En definitiva, la propuesta merece una segunda oportunidad. | Pada akhirnya, usulan itu layak mendapat kesempatan kedua.`,
      },
    ],
    C2: [
      {
        title: "Futuro de subjuntivo dan bahasa hukum",
        body: "Futuro de subjuntivo hampir punah: dalam bahasa modern tempatnya sudah diambil presente de subjuntivo. Bentuknya mirip imperfecto -ra, tetapi berakhiran -re: hubiere, fuere, infringiere, vieres. Ia masih bertahan dalam teks hukum, dalam peribahasa seperti adonde fueres, haz lo que vieres, dan ungkapan tetap seperti sea lo que fuere. Jebakannya: mengira hubiere salah ketik dari hubiera, padahal itu bentuk yang sah.",
        examples: `
El que infringiere esta norma será sancionado. | Siapa pun yang melanggar aturan ini akan dikenai sanksi.
Sea lo que fuere, seguiremos adelante. | Apa pun yang terjadi, kita akan terus maju.
Adonde fueres, haz lo que vieres. | Di mana bumi dipijak, di situ langit dijunjung.`,
      },
      {
        title: "Carta formal: rumus surat resmi",
        body: "Surat resmi Spanyol punya urutan baku. Salam pembuka Estimado señor: atau Estimada señora: diikuti titik dua, bukan koma. Isi sering dibuka dengan Por medio de la presente (dengan surat ini) dan menjelang akhir memakai Quedo a la espera de su respuesta serta Sin otro particular. Penutup yang aman adalah Atentamente atau Reciba un cordial saludo. Jebakannya: berpindah dari usted ke tú di tengah surat, yang langsung terasa terlalu akrab.",
        examples: `
Por medio de la presente, solicito una cita. | Dengan surat ini, saya memohon sebuah pertemuan.
Quedo a la espera de su respuesta. | Saya menunggu balasan Anda.
Sin otro particular, reciba un cordial saludo. | Tanpa hal lain, terimalah salam hangat saya.`,
      },
      {
        title: "Matices del subjuntivo: el hecho de que, que yo sepa",
        body: "Di tingkat C2, subjuntivo menunjukkan sikap penutur, bukan sekadar aturan. El hecho de que + subjuntivo menyajikan fakta yang sudah diketahui sebagai bahan penilaian: el hecho de que no haya venido me preocupa. Que yo sepa berarti sepengetahuan saya, selalu dengan subjuntivo. No es que + subjuntivo menyangkal alasan yang mungkin dikira orang, lalu biasanya disusul es que + indikatif. Jebakannya: menulis no es que no quiero, padahal yang benar no quiera.",
        examples: `
El hecho de que no haya venido me preocupa. | Kenyataan bahwa dia tidak datang membuat saya khawatir.
Que yo sepa, la reunión sigue en pie. | Sepengetahuan saya, rapatnya tetap jadi.
No es que no quiera, es que no puedo. | Bukannya saya tidak mau, tetapi saya tidak bisa.`,
      },
      {
        title: "Modismos y frases hechas",
        body: "Modismos adalah ungkapan tetap yang maknanya tidak bisa ditebak dari kata per kata. Tomar el pelo berarti mengerjai, estar en las nubes berarti melamun, costar un ojo de la cara berarti mahal sekali, dan meter la pata berarti berbuat salah yang memalukan. Kata kerjanya dikonjugasi biasa (metí la pata) dan kata gantinya disesuaikan: me estás tomando el pelo. Jebakannya: memakainya dalam tulisan resmi, karena hampir semuanya bernada santai.",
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
        body: "Hampir setiap kata kerja Rusia punya pasangan imperfektif dan perfektif. Imperfektif (читал, ездил) menggambarkan proses, latar, atau kebiasaan, mirip 'sedang' atau 'sering'. Perfektif (позвонил, открыл, вошёл) menyatakan peristiwa tuntas yang menggerakkan cerita. Pola khasnya: latar imperfektif disela peristiwa perfektif. Jebakannya: memakai perfektif bersama раньше atau часто, padahal kebiasaan berulang memakai imperfektif.",
        examples: `
Когда я читал книгу, позвонил друг. | kogda ya chital knigu, pozvonil drug. | Ketika saya sedang membaca buku, teman saya menelepon.
Он открыл дверь и вошёл. | on otkryl dver' i voshyol. | Dia membuka pintu lalu masuk.
Раньше я часто ездил к бабушке. | ran'she ya chasto yezdil k babushke. | Dulu saya sering pergi ke rumah nenek.`,
      },
      {
        title: "Kalimat pengandaian dengan бы",
        body: "Bahasa Rusia hanya punya satu pola pengandaian tidak nyata: если бы + kata kerja lampau, lalu бы + kata kerja lampau di induk kalimat: если бы у меня было время, я бы выучил японский (yesli by u menya bylo vremya). Pola yang sama dipakai untuk sekarang maupun masa lalu; konteks menentukan waktunya. Kata kerjanya mengikuti gender subjek: я бы согласился, она бы согласилась. Jebakannya: memakai kala sekarang atau futur setelah если бы.",
        examples: `
Если бы у меня было время, я бы выучил японский. | yesli by u menya bylo vremya, ya by vyuchil yaponskiy. | Kalau saya punya waktu, saya akan belajar bahasa Jepang.
Если бы мы вышли раньше, мы бы не опоздали. | yesli by my vyshli ran'she, my by ne opozdali. | Kalau kita berangkat lebih awal, kita tidak akan terlambat.
Я бы на твоём месте согласился. | ya by na tvoyom meste soglasilsya. | Kalau saya di posisimu, saya akan setuju.`,
      },
      {
        title: "Partisip: читающий, прочитанный",
        body: "Partisip adalah kata sifat dari kata kerja yang dipakai dalam tulisan untuk menggantikan klausa который. Aktif sekarang berakhiran -ущий/-ющий atau -ащий/-ящий (читающий), aktif lampau -вший (прочитавший), pasif sekarang -емый/-имый, dan pasif lampau -нный atau -тый (прочитанный, принятый). Semuanya mengikuti gender, jumlah, dan kasus kata bendanya. Jebakannya: lupa bahwa frasa partisip yang diletakkan setelah kata bendanya harus diapit koma.",
        examples: `
Студент, читающий книгу, — мой брат. | student, chitayushchiy knigu, — moy brat. | Mahasiswa yang sedang membaca buku itu adalah adik saya.
Это прочитанная книга. | eto prochitannaya kniga. | Ini buku yang sudah dibaca.
Принятый закон вызвал споры. | prinyatyy zakon vyzval spory. | Undang-undang yang disahkan itu memicu perdebatan.`,
      },
      {
        title: "Kalimat tidak langsung: что, ли, чтобы",
        body: "Kabar baiknya, bahasa Rusia tidak menggeser kala: kala ucapan asli dipertahankan, persis seperti bahasa Indonesia. Pernyataan memakai что (она сказала, что устала), pertanyaan ya/tidak memakai ли tepat setelah kata yang ditanyakan (он спросил, приду ли я), dan permintaan memakai чтобы + kata kerja lampau: попросила, чтобы я позвонил. Jebakannya: memakai если untuk 'apakah', padahal если hanya berarti 'kalau'.",
        examples: `
Она сказала, что устала. | ona skazala, chto ustala. | Dia bilang dia lelah.
Он спросил, приду ли я завтра. | on sprosil, pridu li ya zavtra. | Dia bertanya apakah saya akan datang besok.
Мама попросила, чтобы я позвонил. | mama poprosila, chtoby ya pozvonil. | Ibu meminta saya menelepon.`,
      },
    ],
    C1: [
      {
        title: "Gerund (деепричастие) dalam bahasa tulis",
        body: "Деепричастие mirip 'sambil' atau 'setelah': ia menyatakan tindakan sampingan oleh subjek kata kerja utama. Bentuk imperfektif berakhiran -я atau -а (читая, зная) untuk tindakan bersamaan, dan bentuk perfektif berakhiran -в atau -вши (закончив) untuk tindakan yang selesai lebih dulu. Bentuknya tidak berubah dan diapit koma. Jebakannya: memakainya dengan subjek berbeda, misalnya подходя к дому, пошёл дождь, seolah-olah hujanlah yang mendekati rumah.",
        examples: `
Читая статью, я делал заметки. | chitaya stat'yu, ya delal zametki. | Sambil membaca artikel, saya membuat catatan.
Закончив работу, она ушла домой. | zakonchiv rabotu, ona ushla domoy. | Setelah menyelesaikan pekerjaan, dia pulang.
Не зная ответа, он промолчал. | ne znaya otveta, on promolchal. | Karena tidak tahu jawabannya, dia diam.`,
      },
      {
        title: "Gaya resmi: konstruksi pasif dan bentuk -ся",
        body: "Teks resmi memakai dua bentuk pasif. Kata kerja imperfektif memakai -ся untuk proses atau kebiasaan: решение принимается комиссией. Kata kerja perfektif memakai partisip pasif pendek untuk hasil tuntas: закон был принят. Pelaku yang disebut berada dalam kasus instrumental tanpa preposisi (комиссией). Partisip pendek mengikuti gender: принят, принята, принято. Jebakannya: memberi -ся pada perfektif, misalnya закон принялся, yang maknanya lain sama sekali.",
        examples: `
Решение принимается комиссией. | resheniye prinimayetsya komissiyey. | Keputusan diambil oleh komisi.
Закон был принят в прошлом году. | zakon byl prinyat v proshlom godu. | Undang-undang itu disahkan tahun lalu.
Здесь строится новая школа. | zdes' stroitsya novaya shkola. | Di sini sedang dibangun sekolah baru.`,
      },
      {
        title: "Penghubung argumen",
        body: "Esai resmi Rusia mengandalkan penghubung untuk menandai alur logika. Несмотря на то что berarti meskipun, в то время как berarti sementara (kontras), благодаря тому что berarti berkat, тем не менее berarti meskipun demikian, dan таким образом menarik kesimpulan. Dalam lisan cukup хотя, а, поэтому. Jebakannya: memakai благодаря untuk sebab yang buruk, padahal благодаря hanya untuk hasil positif, sedangkan sebab negatif memakai из-за того что.",
        examples: `
Несмотря на то что шёл дождь, матч состоялся. | nesmotrya na to chto shyol dozhd', match sostoyalsya. | Meskipun hujan, pertandingan tetap berlangsung.
Тем не менее проблема остаётся. | tem ne meneye problema ostayotsya. | Meskipun demikian, masalahnya tetap ada.
Таким образом, гипотеза подтвердилась. | takim obrazom, gipoteza podtverdilas'. | Dengan demikian, hipotesis itu terbukti.`,
      },
      {
        title: "Urutan kata untuk penekanan",
        body: "Urutan kata Rusia bebas secara tata bahasa karena kasus sudah menunjukkan pelaku dan objek, tetapi tidak bebas makna. Topik diletakkan di awal, informasi baru atau yang ditekankan di akhir. Книгу написал Толстой menjawab 'siapa yang menulis buku itu?', sedangkan Толстой написал книгу menjawab 'apa yang dilakukan Tolstoy?'. Jebakannya: selalu memakai urutan subjek, predikat, objek, sehingga penekanannya keliru.",
        examples: `
Книгу написал Толстой. | knigu napisal Tolstoy. | Yang menulis buku itu adalah Tolstoy.
Толстой написал книгу. | Tolstoy napisal knigu. | Tolstoy menulis sebuah buku.
В комнату вошла незнакомая женщина. | v komnatu voshla neznakomaya zhenshchina. | Masuklah ke ruangan itu seorang perempuan asing.`,
      },
    ],
    C2: [
      {
        title: "Surat resmi dan gaya kantor (официально-деловой стиль)",
        body: "Gaya kantor Rusia sangat baku: impersonal, penuh kata benda, dan memakai rumus tetap. Настоящим сообщаем berarti dengan ini kami sampaikan, Просим Вас рассмотреть berarti mohon Anda pertimbangkan, dan В связи с вышеизложенным berarti sehubungan dengan hal di atas. Surat ditutup С уважением, lalu nama dan jabatan. Вы dan Ваш ditulis kapital untuk menyapa satu orang. Jebakannya: memakai rumus ini dalam email santai, sehingga terdengar kaku dan birokratis.",
        examples: `
Настоящим сообщаем, что заседание переносится. | nastoyashchim soobshchayem, chto zasedaniye perenositsya. | Dengan ini kami sampaikan bahwa rapat ditunda.
Просим Вас рассмотреть наше предложение. | prosim Vas rassmotret' nashe predlozheniye. | Mohon Anda mempertimbangkan usulan kami.
В связи с вышеизложенным предлагаем изменить сроки. | v svyazi s vysheizlozhennym predlagayem izmenit' sroki. | Sehubungan dengan hal di atas, kami mengusulkan perubahan tenggat.`,
      },
      {
        title: "Nuansa partikel: же, ведь, -то, разве",
        body: "Partikel Rusia tidak mengubah isi kalimat, tetapi nadanya, mirip 'kan', 'sih', dan 'masa'. же menegaskan hal yang seharusnya sudah jelas (я же тебе говорил, kan sudah kubilang), ведь mengingatkan pada fakta yang sama-sama diketahui, -то menyorot topik dengan nada kontras (я-то знаю, saya sih tahu), dan разве membuat pertanyaan bernada heran (masa sih). Jebakannya: memakai же kepada atasan atau orang asing, karena bisa terdengar menggurui.",
        examples: `
Я же тебе говорил! | ya zhe tebe govoril! | Kan sudah kubilang!
Ведь мы договорились. | ved' my dogovorilis'. | Kan kita sudah sepakat.
Разве это возможно? | razve eto vozmozhno? | Masa sih itu mungkin?`,
      },
      {
        title: "Bahasa sastra dan gaya tinggi",
        body: "Gaya tinggi Rusia meminjam kosakata Slavonik Gereja dan kata kuno yang terdengar khidmat, mirip 'sabda' atau 'nan' dalam bahasa Indonesia. Отнюдь не berarti sama sekali bukan, дабы berarti agar (kini terdengar kuno), коль скоро berarti karena atau selama, dan бытие berarti keberadaan. Kata-kata ini muncul dalam sastra klasik, pidato, dan esai, kadang dengan nada ironis. Jebakannya: menaburkannya dalam percakapan biasa, sehingga terdengar sok atau lucu.",
        examples: `
Это отнюдь не простой вопрос. | eto otnyud' ne prostoy vopros. | Ini sama sekali bukan pertanyaan sederhana.
Коль скоро мы начали, надо закончить. | kol' skoro my nachali, nado zakonchit'. | Karena kita sudah mulai, harus diselesaikan.
Он говорил тихо, дабы никого не разбудить. | on govoril tikho, daby nikogo ne razbudit'. | Dia berbicara pelan agar tidak membangunkan siapa pun.`,
      },
      {
        title: "Frazeologisme sehari-hari",
        body: "Frazeologisme adalah ungkapan tetap yang maknanya tidak bisa ditebak dari katanya. Вешать лапшу на уши berarti membohongi, бить баклуши berarti bermalas-malasan, как с гуся вода berarti tidak terpengaruh sedikit pun, dan медвежья услуга berarti bantuan yang justru merugikan. Kata kerjanya dikonjugasi dan kata bendanya berubah kasus: оказать медвежью услугу. Jebakannya: mengganti satu kata dengan sinonim, padahal frazeologisme bersifat beku.",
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
        body: "Bahasa Italia memakai congiuntivo untuk pendapat, keinginan, perasaan, dan ketidakpastian, jadi penso che pun diikuti congiuntivo, begitu juga benché, affinché, dan prima che. Congiuntivo presente untuk hal yang bersamaan atau akan datang (penso che sia), sedangkan congiuntivo passato, dari abbia/sia + participio, untuk yang sudah terjadi (che tu sia venuto). Jebakannya: bila subjeknya sama, lebih wajar di + infinitif: penso di avere ragione.",
        examples: `
Penso che sia una buona idea. | Saya kira itu ide yang bagus.
Benché sia stanco, continua a lavorare. | Walaupun lelah, dia terus bekerja.
Sono contento che tu sia venuto. | Saya senang kamu datang.`,
      },
      {
        title: "Periodo ipotetico tipe 2 dan 3",
        body: "Tipe 2 untuk hal tidak nyata sekarang: se + congiuntivo imperfetto, lalu condizionale presente (se avessi più tempo, imparerei). Tipe 3 untuk masa lalu yang tidak terjadi: se + congiuntivo trapassato (avessi/fossi + participio), lalu condizionale passato (se fossimo partiti prima, non avremmo perso il treno). Lisan santai kadang memakai imperfetto di kedua bagian: se lo sapevo, venivo. Jebakannya: memakai condizionale setelah se, misalnya se avrei.",
        examples: `
Se avessi più tempo, imparerei il giapponese. | Kalau saya punya lebih banyak waktu, saya akan belajar bahasa Jepang.
Se fossimo partiti prima, non avremmo perso il treno. | Kalau kita berangkat lebih awal, kita tidak akan ketinggalan kereta.
Se fossi in te, accetterei. | Kalau saya jadi kamu, saya akan menerima.`,
      },
      {
        title: "Forma passiva dan si passivante",
        body: "Pasif Italia memakai essere atau venire + participio yang mengikuti gender dan jumlah subjek: il ponte è stato inaugurato, la lettera viene spedita. Venire hanya untuk kala sederhana dan menekankan proses, sedangkan essere bisa di semua kala. Bahasa sehari-hari sering memakai si passivante: si + kata kerja orang ketiga yang mengikuti bendanya (si vende una casa, si vendono case). Jebakannya: memakai venire pada kala majemuk, misalnya è venuto inaugurato.",
        examples: `
Il ponte è stato inaugurato dal sindaco. | Jembatan itu diresmikan oleh wali kota.
La lettera viene spedita domani. | Surat itu dikirim besok.
In Italia si mangia molta pasta. | Di Italia orang makan banyak pasta.`,
      },
      {
        title: "Discorso indiretto",
        body: "Bila kata kerja pengantarnya lampau, kala di anak kalimat ikut mundur. Presente menjadi imperfetto (era stanca), passato prossimo menjadi trapassato prossimo (avevo finito), dan futuro menjadi condizionale passato, bukan condizionale presente seperti dalam bahasa Prancis atau Spanyol: verremo menjadi sarebbero venuti. Keterangan juga bergeser: domani menjadi il giorno dopo. Jebakannya: menulis hanno detto che verrebbero.",
        examples: `
Ha detto che era stanca. | Dia bilang dia lelah.
Mi ha chiesto se avevo finito. | Dia bertanya apakah saya sudah selesai.
Hanno detto che sarebbero venuti. | Mereka bilang akan datang.`,
      },
    ],
    C1: [
      {
        title: "Nominalizzazione dan gaya resmi",
        body: "Bahasa resmi Italia memadatkan kalimat dengan mengubah kata kerja menjadi kata benda, seperti bahasa birokrasi Indonesia. Akhiran yang umum adalah -zione (attuare, l'attuazione), -mento (pagare, il pagamento), -ura (chiudere, la chiusura), serta bentuk tanpa akhiran (aumentare, l'aumento). Pelaku atau objeknya disambung dengan di: l'aumento dei prezzi. Jebakannya: menumpuk kata benda sampai kalimat kabur, gaya yang dikritik sebagai burocratese.",
        examples: `
L'aumento dei prezzi preoccupa i consumatori. | Kenaikan harga meresahkan konsumen.
L'attuazione della riforma richiederà tempo. | Penerapan reformasi itu akan memakan waktu.
Chiusura straordinaria della biblioteca lunedì. | Perpustakaan tutup khusus pada hari Senin.`,
      },
      {
        title: "Gerundio dan participio passato assoluto",
        body: "Gerundio (-ando, -endo) menyatakan cara, sebab, atau waktu bersamaan dan tidak berubah bentuk: studiando ogni giorno, ha superato l'esame. Participio passato assoluto, yaitu participio tanpa kata kerja bantu di awal kalimat, menyatakan tindakan yang selesai lebih dulu. Ia mengikuti objek bila kata kerjanya transitif (finita la cena) dan subjek bila intransitif (arrivati a Roma). Jebakannya: memakai gerundio dengan subjek yang berbeda dari kalimat utama.",
        examples: `
Studiando ogni giorno, ha superato l'esame. | Dengan belajar setiap hari, dia lulus ujian.
Finito il lavoro, siamo usciti. | Setelah pekerjaan selesai, kami keluar.
Arrivati a Roma, abbiamo cercato l'albergo. | Setibanya di Roma, kami mencari hotel.`,
      },
      {
        title: "Connettivi argomentativi",
        body: "Sebagian penghubung esai Italia menuntut congiuntivo. Sebbene (walaupun) dan purché (asalkan) selalu diikuti congiuntivo: purché torni entro mezzanotte. Dal momento che (mengingat bahwa) memakai indikatif karena sebabnya dianggap fakta. Ciononostante (meskipun demikian) dan in definitiva (pada akhirnya) biasanya di awal kalimat. Jebakannya: memakai indikatif setelah sebbene, misalnya sebbene è stanco, padahal yang benar sebbene sia stanco.",
        examples: `
Dal momento che manca il budget, il progetto è rinviato. | Mengingat anggaran tidak ada, proyek itu ditunda.
Puoi uscire, purché torni entro mezzanotte. | Kamu boleh keluar, asalkan pulang sebelum tengah malam.
In definitiva, la proposta merita una seconda possibilità. | Pada akhirnya, usulan itu layak mendapat kesempatan kedua.`,
      },
      {
        title: "Frase scissa: è … che",
        body: "Frase scissa memecah kalimat untuk menyorot satu unsur, seperti 'yang … adalah' atau -lah dalam bahasa Indonesia. Polanya essere + unsur yang disorot + che + sisa kalimat: è qui che ci siamo conosciuti. Bila yang disorot subjek, bahasa Italia sering memakai a + infinitif: è stato il prezzo a sorprendermi. Jebakannya: menulis è io che, padahal essere menyesuaikan diri dengan kata gantinya: sono io che pago, sei tu a decidere.",
        examples: `
È stato il prezzo a sorprendermi, non la qualità. | Yang mengejutkan saya adalah harganya, bukan kualitasnya.
È qui che ci siamo conosciuti. | Di sinilah kita berkenalan.
È per questo che ho deciso di partire. | Karena itulah saya memutuskan untuk pergi.`,
      },
    ],
    C2: [
      {
        title: "Passato remoto dan register sastra",
        body: "Passato remoto adalah kala lampau untuk peristiwa yang dirasa jauh dari masa kini. Dalam lisan Italia utara ia sudah digantikan passato prossimo, tetapi tetap menjadi kala utama sastra dan sejarah, dan di sebagian selatan masih hidup dalam percakapan. Bentuk beraturannya parlò, credé, aprì, tetapi banyak yang tak beraturan: fu, ebbe, nacque, disse. Jebakannya: memakainya untuk kejadian yang masih terasa dekat, yang wajarnya memakai passato prossimo.",
        examples: `
Dante nacque a Firenze nel 1265. | Dante lahir di Firenze pada tahun 1265.
Aprì la porta e uscì senza dire una parola. | Dia membuka pintu dan keluar tanpa sepatah kata.
Fu un periodo difficile. | Itu masa yang sulit.`,
      },
      {
        title: "Lettera formale: rumus surat resmi",
        body: "Surat resmi Italia memakai rumus tetap dan kata ganti hormat Lei. Untuk instansi, buka dengan Spettabile (Spett.), dan untuk perorangan dengan Gentile Signora atau Gentile Signor Rossi. Isi dibuka dengan con la presente, harapan balasan dinyatakan dengan resto in attesa di un Suo cortese riscontro, dan penutupnya Distinti saluti. Lei, La, Le, dan Suo sering ditulis kapital. Jebakannya: mencampur Lei dengan tu atau tuo dalam surat yang sama.",
        examples: `
Con la presente La informiamo che la riunione è rinviata. | Dengan surat ini kami memberitahukan bahwa rapat ditunda.
Resto in attesa di un Suo cortese riscontro. | Saya menantikan tanggapan Anda.
La ringrazio anticipatamente per la Sua disponibilità. | Terima kasih sebelumnya atas kesediaan Anda.`,
      },
      {
        title: "Congiuntivo dalam nuansa tinggi",
        body: "Di tingkat mahir, congiuntivo muncul dalam ungkapan tetap. Che io sappia berarti sepengetahuan saya. Qualora berarti seandainya dan bernada resmi: qualora ci fossero problemi. Comunque sia berarti bagaimanapun keadaannya, dan magari + congiuntivo imperfetto menyatakan harapan yang sulit terwujud: magari fosse vero. Jebakannya: memakai indikatif setelah qualora, misalnya qualora ci saranno problemi, padahal qualora menuntut congiuntivo.",
        examples: `
Che io sappia, la riunione è confermata. | Sepengetahuan saya, rapatnya tetap jadi.
Qualora ci fossero problemi, ci contatti. | Seandainya ada masalah, hubungi kami.
Magari fosse vero! | Andai saja itu benar!`,
      },
      {
        title: "Modi di dire",
        body: "Modi di dire adalah ungkapan tetap yang tidak bisa diterjemahkan kata per kata. In bocca al lupo (di mulut serigala) berarti semoga sukses, avere le mani bucate berarti boros, essere al verde berarti tidak punya uang, dan prendere lucciole per lanterne berarti salah paham besar. Kata kerjanya dikonjugasi biasa: sono al verde, hai preso. Jebakannya: menjawab in bocca al lupo dengan grazie, padahal jawaban tradisionalnya crepi atau crepi il lupo.",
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
        body: "Bahasa Indonesia memakai di- untuk semua pasif, tetapi bahasa Thai memilih menurut kesan kejadiannya. ถูก (thuk) untuk hal yang merugikan: กระเป๋าสตางค์ของฉันถูกขโมย, dan pelakunya bisa disisipkan: ถูกแม่ดุ (dimarahi ibu). ได้รับ (dai rap) untuk hal yang menguntungkan atau netral, seperti diundang atau didukung. Jebakannya: menerjemahkan setiap di- menjadi ถูก, padahal bahasa Thai lisan sering memakai kalimat tanpa penanda pasif.",
        examples: `
กระเป๋าสตางค์ของฉันถูกขโมย | krapao satang khong chan thuk khamoi. | Dompet saya dicuri.
เขาได้รับเชิญไปงานแต่งงาน | khao dai rap choen pai ngan taengngan. | Dia diundang ke pesta pernikahan.
โครงการนี้ได้รับการสนับสนุนจากรัฐบาล | khrongkan ni dai rap kan sanapsanun chak ratthaban. | Proyek ini mendapat dukungan pemerintah.`,
      },
      {
        title: "Kalimat pengandaian: ถ้า…ก็, ถ้า…คง…แล้ว",
        body: "Karena kata kerja Thai tidak berubah, pengandaian ditandai dengan kata bantu. Syarat biasa memakai ถ้า dan ก็ (ko) di induk kalimat: ถ้าฝนตก เราก็จะไม่ไป. Untuk pengandaian tidak nyata, induk kalimat memakai คง (khong) yang bernuansa dugaan, dan untuk masa lalu sering ditutup แล้ว: ถ้าออกเร็วกว่านี้ คงไม่พลาดรถไฟแล้ว. หาก dan ถ้าหาก lebih resmi. Jebakannya: menaruh ก็ di depan subjek, padahal ก็ diletakkan setelah subjek: เราก็จะ.",
        examples: `
ถ้าฝนตก เราก็จะไม่ไป | tha fon tok, rao ko cha mai pai. | Kalau hujan, kita tidak akan pergi.
ถ้าออกเร็วกว่านี้ คงไม่พลาดรถไฟแล้ว | tha ok reo kwa ni, khong mai phlat rot fai laeo. | Kalau berangkat lebih awal, pasti tidak ketinggalan kereta.
ถ้าฉันเป็นคุณ ฉันคงรับข้อเสนอนั้น | tha chan pen khun, chan khong rap kho sanoe nan. | Kalau saya jadi kamu, saya akan menerima tawaran itu.`,
      },
      {
        title: "Kata penghubung relatif: ที่ dan ซึ่ง",
        body: "Bahasa Indonesia punya satu kata 'yang', sedangkan bahasa Thai punya dua. ที่ (thi) adalah penghubung relatif umum, diletakkan langsung setelah kata benda: เพื่อนที่ช่วยฉัน. ซึ่ง (sueng) lebih resmi dan banyak dipakai dalam tulisan, terutama untuk keterangan tambahan yang dipisah spasi, mirip anak kalimat berkoma: โครงการนี้ ซึ่งเริ่มเมื่อปีที่แล้ว. Jebakannya: memakai ซึ่ง dalam obrolan santai, yang terdengar seperti membaca berita.",
        examples: `
เพื่อนที่ช่วยฉันมาจากเชียงใหม่ | phuean thi chuai chan ma chak Chiang Mai. | Teman yang membantu saya berasal dari Chiang Mai.
หนังสือที่คุณแนะนำสนุกมาก | nangsue thi khun naenam sanuk mak. | Buku yang kamu sarankan seru sekali.
โครงการนี้ ซึ่งเริ่มเมื่อปีที่แล้ว ประสบความสำเร็จ | khrongkan ni, sueng roem muea pi thi laeo, prasop khwam samret. | Proyek ini, yang dimulai tahun lalu, berhasil.`,
      },
      {
        title: "Kalimat tidak langsung: บอกว่า, ถามว่า",
        body: "Ucapan orang lain dilaporkan dengan ว่า (wa) setelah บอก, พูด, atau ถาม, mirip 'bahwa'. Kala tidak berubah karena kata kerja Thai memang tidak berubah: เขาบอกว่าเหนื่อย. Pertanyaan tidak langsung tetap memakai penanda tanya aslinya, seperti หรือยัง atau ไหม: แม่ถามว่ากินข้าวหรือยัง. Perintah memakai ให้ (hai): หัวหน้าบอกให้ส่งรายงาน. Jebakannya: memakai บอกว่า untuk menyuruh, padahal บอกว่า melaporkan informasi, sedangkan บอกให้ menyuruh.",
        examples: `
เขาบอกว่าเหนื่อย | khao bok wa nueai. | Dia bilang dia lelah.
แม่ถามว่ากินข้าวหรือยัง | mae tham wa kin khao rue yang. | Ibu bertanya apakah saya sudah makan.
หัวหน้าบอกให้ส่งรายงานพรุ่งนี้ | hua na bok hai song rai ngan phrung ni. | Atasan menyuruh menyerahkan laporan besok.`,
      },
    ],
    C1: [
      {
        title: "Bahasa tulis: การ dan ความ",
        body: "Tulisan resmi Thai banyak memakai kata benda abstrak, mirip imbuhan pe-an dan ke-an. การ (kan) diletakkan di depan kata kerja tindakan: การพัฒนา (pembangunan), การตัดสินใจ (keputusan). ความ (khwam) diletakkan di depan kata sifat atau kata kerja keadaan dan perasaan: ความสุข (kebahagiaan), ความปลอดภัย (keselamatan). Hasilnya dipakai seperti kata benda biasa. Jebakannya: memakai การ dengan kata sifat, misalnya การสุข, padahal kata sifat memakai ความ.",
        examples: `
การพัฒนาเศรษฐกิจต้องใช้เวลา | kan phatthana setthakit tong chai wela. | Pembangunan ekonomi membutuhkan waktu.
ความปลอดภัยของประชาชนสำคัญที่สุด | khwam plot phai khong prachachon samkhan thi sut. | Keselamatan rakyat adalah yang terpenting.
การตัดสินใจครั้งนี้มีผลต่ออนาคต | kan tatsin chai khrang ni mi phon to anakhot. | Keputusan kali ini berpengaruh pada masa depan.`,
      },
      {
        title: "Penghubung argumen resmi",
        body: "Esai dan berita Thai memakai penghubung resmi yang jarang terdengar dalam obrolan. อย่างไรก็ตาม berarti namun, เนื่องจาก berarti karena dan sering dipasangkan dengan จึง di induk kalimat (เนื่องจากฝนตกหนัก การแข่งขันจึงถูกยกเลิก), ดังนั้น berarti oleh karena itu, ในขณะที่ berarti sementara, dan กล่าวคือ berarti yaitu. Jebakannya: menaruh จึง di awal kalimat seperti 'maka', padahal จึง diletakkan setelah subjek, di depan kata kerja.",
        examples: `
เนื่องจากฝนตกหนัก การแข่งขันจึงถูกยกเลิก | nueang chak fon tok nak, kan khaeng khan chueng thuk yok loek. | Karena hujan lebat, pertandingan dibatalkan.
ภาคเหนือมีฝนมาก ในขณะที่ภาคอีสานแห้งแล้ง | phak nuea mi fon mak, nai khana thi phak isan haeng laeng. | Utara banyak hujan, sementara timur laut kering.
ปัญหานี้ซับซ้อน กล่าวคือมีหลายฝ่ายเกี่ยวข้อง | panha ni sap son, klao khue mi lai fai kiao khong. | Masalah ini rumit, yaitu melibatkan banyak pihak.`,
      },
      {
        title: "Kata kerja seri dan arah",
        body: "Bahasa Thai merangkai kata kerja tanpa kata sambung, misalnya เดินไปซื้อ (berjalan pergi membeli). Kata kerja arah seperti ไป, มา, ขึ้น, ลง diletakkan setelah kata kerja atau kata sifat untuk nuansa perubahan: ขึ้น umumnya untuk bertambah atau membaik (ดีขึ้น, แพงขึ้น), ลง untuk berkurang atau memburuk (แย่ลง, ถูกลง), dan ไป untuk perubahan dari keadaan semula (เปลี่ยนไป). Jebakannya: 'makin kurus' adalah ผอมลง, bukan ผอมขึ้น, karena beratnya berkurang.",
        examples: `
สถานการณ์ดีขึ้นมาก | sathanakan di khuen mak. | Keadaan jauh membaik.
ราคาสินค้าแพงขึ้นเรื่อยๆ | rakha sinkha phaeng khuen rueai rueai. | Harga barang terus naik.
เมืองนี้เปลี่ยนไปเยอะ | mueang ni plian pai yoe. | Kota ini sudah banyak berubah.`,
      },
      {
        title: "Partikel penahan dan penekanan: ก็, เลย, จึง",
        body: "Ketiga kata ini mengatur sebab akibat dan nada kalimat, dan sebagai penghubung diletakkan setelah subjek, di depan kata kerja. ก็ sangat lentur: juga, maka setelah syarat, atau pelunak jawaban. เลย berarti jadi atau makanya dalam lisan (ไม่มีเวลา เลยไม่ได้ไป), dan di akhir kalimat negatif berarti sama sekali (ไม่เข้าใจเลย). จึง berarti maka, tetapi resmi dan lazim dalam tulisan. Jebakannya: memakai จึง dalam obrolan santai, atau เลย dalam tulisan resmi.",
        examples: `
ไม่มีเวลา เลยไม่ได้ไป | mai mi wela, loei mai dai pai. | Tidak ada waktu, jadi tidak pergi.
เขาป่วย จึงไม่ได้มาประชุม | khao puai, chueng mai dai ma prachum. | Dia sakit, maka tidak datang ke rapat.
ไม่เข้าใจเลย | mai khao chai loei. | Sama sekali tidak mengerti.`,
      },
    ],
    C2: [
      {
        title: "Bahasa kerajaan dan bahasa resmi (ราชาศัพท์)",
        body: "ราชาศัพท์ adalah kosakata khusus untuk raja dan keluarga kerajaan, mirip krama inggil dalam bahasa Jawa. Banyak kata kerja biasa diberi awalan ทรง (song): ทรงงาน (bekerja). Sebagian punya kata khusus sendiri, seperti เสด็จ (pergi atau datang) dan ตรัส (berbicara), dan kata benda diberi พระ atau พระราช: พระราชดำรัส (sabda raja). Jebakannya: menulis ทรงเสด็จ, padahal เสด็จ sudah kata kerja kerajaan dan tidak perlu ทรง lagi.",
        examples: `
พระมหากษัตริย์เสด็จไปเชียงใหม่ | phra maha kasat sadet pai Chiang Mai. | Raja berkunjung ke Chiang Mai.
พระองค์ทรงงานหนักเพื่อประชาชน | phra ong song ngan nak phuea prachachon. | Beliau bekerja keras untuk rakyat.
นายกรัฐมนตรีกล่าวเปิดงาน | nayok ratthamontri klao poet ngan. | Perdana menteri menyampaikan sambutan pembukaan.`,
      },
      {
        title: "Surat resmi: เรียน … ขอแสดงความนับถือ",
        body: "Surat resmi Thai memakai susunan yang sangat baku. Pembukanya เรียน + jabatan penerima, misalnya เรียน ผู้อำนวยการ, dan untuk pejabat sangat tinggi กราบเรียน. Paragraf pertama sering dimulai dengan ตามที่ (sehubungan dengan), paragraf penutup memakai จึงเรียนมาเพื่อโปรดทราบ (untuk diketahui) atau เพื่อโปรดพิจารณา (untuk dipertimbangkan), lalu ditutup ขอแสดงความนับถือ. Jebakannya: membuka dengan สวัสดี, yang wajar di email tetapi tidak dalam surat resmi.",
        examples: `
เรียน ผู้อำนวยการ | rian phu amnuai kan. | Kepada Yth. Bapak/Ibu Direktur
จึงเรียนมาเพื่อโปรดทราบ | chueng rian ma phuea prot sap. | Demikian kami sampaikan untuk diketahui.
จึงเรียนมาเพื่อโปรดพิจารณา | chueng rian ma phuea prot phicharana. | Demikian kami sampaikan untuk dipertimbangkan.`,
      },
      {
        title: "Kata majemuk berima dan berpasangan",
        body: "คำซ้อน adalah gabungan dua kata yang bermakna mirip atau saling melengkapi dan dipakai sebagai satu kata. Maknanya bisa lebih umum (ข้าวของ, barang-barang), lebih utuh (บ้านเรือน, rumah-rumah), atau lebih puitis (เงียบเหงา, sepi sunyi). Banyak pasangan juga berbunyi selaras sehingga memberi irama, mirip 'hiruk-pikuk' dalam bahasa Indonesia. Jebakannya: membalik urutannya atau mengganti salah satu kata dengan sinonim, padahal pasangan คำซ้อน sudah baku.",
        examples: `
หมู่บ้านนี้เงียบเหงามาก | mu ban ni ngiap ngao mak. | Desa ini sangat sepi.
เขาเก็บข้าวของเตรียมย้ายบ้าน | khao kep khao khong triam yai ban. | Dia mengemas barang-barang bersiap pindah rumah.
บ้านเรือนเสียหายจากน้ำท่วม | ban ruean sia hai chak nam thuam. | Rumah-rumah rusak akibat banjir.`,
      },
      {
        title: "Samnuan (สำนวน) sehari-hari",
        body: "สำนวน adalah ungkapan kiasan yang banyak berasal dari kehidupan desa dan alam, mirip peribahasa. ขี่ช้างจับตั๊กแตน (menunggang gajah menangkap belalang) berarti usaha besar untuk hasil kecil. น้ำขึ้นให้รีบตัก (air pasang, cepat timba) berarti manfaatkan kesempatan selagi ada. หัวล้านได้หวี (si botak dapat sisir) berarti mendapat sesuatu yang tidak berguna baginya. Jebakannya: mengartikannya harfiah, atau memakainya dalam tulisan sangat resmi.",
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
        body: "Pasif Hindi dibentuk dari bentuk lampau kata kerja utama diikuti जाना yang dikonjugasi: बनाया गया था (dibangun), घोषित किए जाएँगे (akan diumumkan). Keduanya mengikuti gender dan jumlah subjek. Pelaku jarang disebut; dalam bahasa resmi ditandai द्वारा, dalam bahasa umum से. Pasif negatif dengan से juga berarti tidak sanggup: मुझसे खाया नहीं जाता (saya tak sanggup makan). Jebakannya: memakai ने dalam kalimat pasif, padahal pasif tidak memakai ने.",
        examples: `
यह पुल 1990 में बनाया गया था। | yah pul 1990 meṃ banāyā gayā thā. | Jembatan ini dibangun pada tahun 1990.
नतीजे कल घोषित किए जाएँगे। | natīje kal ghoṣit kie jāeṃge. | Hasilnya akan diumumkan besok.
यह फ़ैसला समिति द्वारा लिया गया। | yah faislā samiti dvārā liyā gayā. | Keputusan ini diambil oleh komite.`,
      },
      {
        title: "Pengandaian: अगर … तो",
        body: "अगर atau यदि membuka syarat dan तो membuka akibatnya, mirip 'kalau … maka'. Untuk syarat nyata di masa depan, anak kalimat bisa memakai bentuk lampau atau subjunctive (अगर बारिश हुई) dan induk kalimat memakai futur. Untuk pengandaian tidak nyata, kedua bagian memakai bentuk -tā/-tī/-te tanpa kata bantu, sesuai gender subjek: अगर मैं जल्दी निकलता, तो ट्रेन नहीं छूटती. Jebakannya: menambahkan था (निकलता था), yang justru berarti kebiasaan lampau.",
        examples: `
अगर बारिश हुई, तो हम नहीं जाएँगे। | agar bāriś huī, to ham nahīṃ jāeṃge. | Kalau hujan, kita tidak akan pergi.
अगर मैं जल्दी निकलता, तो ट्रेन नहीं छूटती। | agar maiṃ jaldī nikaltā, to ṭren nahīṃ chūṭtī. | Kalau saya berangkat lebih awal, saya tidak akan ketinggalan kereta.
अगर मैं तुम्हारी जगह होता, तो मान जाता। | agar maiṃ tumhārī jagah hotā, to mān jātā. | Kalau saya di posisimu, saya akan setuju.`,
      },
      {
        title: "Kalimat relatif: जो … वह",
        body: "Kalimat relatif Hindi tidak memakai satu kata 'yang', tetapi pasangan korelatif: kata ber-j di anak kalimat dan pasangannya di induk kalimat. जो … वह berarti yang … itu, जहाँ … वहाँ berarti di mana … di situ, dan जब … तब berarti ketika … saat itu. Anak kalimat biasanya lebih dulu: जो सहकर्मी मेरी मदद करता है, वह दिल्ली से है. Jebakannya: lupa mengubah जो menjadi जिस- sebelum ने atau posposisi, padahal yang benar जिसने, जिसे, जिससे.",
        examples: `
जो सहकर्मी मेरी मदद करता है, वह दिल्ली से है। | jo sahkarmī merī madad kartā hai, vah dillī se hai. | Rekan kerja yang membantu saya berasal dari Delhi.
जहाँ चाह, वहाँ राह। | jahāṃ cāh, vahāṃ rāh. | Di mana ada kemauan, di situ ada jalan.
जब मैं पहुँचा, तब बैठक शुरू हो चुकी थी। | jab maiṃ pahuṃcā, tab baiṭhak śurū ho cukī thī. | Ketika saya tiba, rapat sudah dimulai.`,
      },
      {
        title: "Kalimat tidak langsung: कहा कि",
        body: "Ucapan dilaporkan dengan कि setelah कहना, बताना, atau पूछना, mirip 'bahwa'. Bahasa Hindi tidak menggeser kala dan sering mempertahankan bentuk ucapan aslinya, termasuk perintah: बॉस ने कहा कि रिपोर्ट कल तक भेज दो. Pertanyaan ya/tidak boleh diberi क्या setelah कि. कहना dan पूछना transitif, jadi subjeknya memakai ने dalam kala lampau: उसने कहा. Jebakannya: memakai ने dengan बोलना, padahal बोलना umumnya tanpa ने: वह बोला कि.",
        examples: `
उसने कहा कि वह थकी हुई है। | usne kahā ki vah thakī huī hai. | Dia bilang dia lelah.
माँ ने पूछा कि क्या मैंने खाना खाया। | māṃ ne pūchā ki kyā maiṃne khānā khāyā. | Ibu bertanya apakah saya sudah makan.
बॉस ने कहा कि रिपोर्ट कल तक भेज दो। | bŏs ne kahā ki riporṭ kal tak bhej do. | Bos bilang kirim laporannya paling lambat besok.`,
      },
    ],
    C1: [
      {
        title: "Kosakata Sanskerta (tatsama) untuk register resmi",
        body: "Hindi punya lapisan kosakata mirip pilihan 'memerlukan' dan 'butuh' dalam bahasa Indonesia. Bahasa sehari-hari banyak memakai kata Persia-Arab atau Inggris (ज़रूरत, मदद, इस्तेमाल), sedangkan Hindi resmi (शुद्ध हिंदी) di pemerintahan, berita, dan buku pelajaran memilih padanan Sanskerta atau tatsama (आवश्यकता, सहायता, प्रयोग). Tata bahasanya sama. Jebakannya: menyelipkan kata tatsama yang sangat formal ke obrolan santai, sehingga terdengar kaku.",
        examples: `
हमें आपकी सहायता की आवश्यकता है। | hameṃ āpkī sahāyatā kī āvaśyaktā hai. | Kami memerlukan bantuan Anda. (resmi)
हमें तुम्हारी मदद की ज़रूरत है। | hameṃ tumhārī madad kī zarūrat hai. | Kami butuh bantuanmu. (santai)
इस उपकरण का प्रयोग सावधानी से करें। | is upkaraṇ kā prayog sāvdhānī se kareṃ. | Gunakan alat ini dengan hati-hati.`,
      },
      {
        title: "Kata kerja majemuk (संयुक्त क्रिया)",
        body: "Kata kerja majemuk menggabungkan batang kata kerja utama dengan kata kerja bantu yang hanya memberi nuansa. जाना menandai perubahan atau tindakan tuntas (खा गया, menghabiskan), देना menandai tindakan yang mengarah ke orang lain (दे दी), लेना menandai tindakan untuk diri sendiri (सीख लिया), dan डालना memberi kesan tiba-tiba atau keras (फाड़ डाली). Jebakannya: memakainya dalam kalimat negatif, padahal kata kerja majemuk biasanya tidak dipakai bersama नहीं.",
        examples: `
वह सारा खाना खा गया। | vah sārā khānā khā gayā. | Dia menghabiskan semua makanan.
मैंने उसे किताब दे दी। | maiṃne use kitāb de dī. | Saya memberikan buku itu kepadanya.
उसने चिट्ठी फाड़ डाली। | usne ciṭṭhī phāṛ ḍālī. | Dia merobek surat itu (begitu saja).`,
      },
      {
        title: "Penghubung argumen resmi",
        body: "Esai Hindi resmi memakai penghubung bernuansa Sanskerta. यद्यपि … तथापि berarti meskipun … namun dan dipakai berpasangan, mirip 'walaupun … namun' dalam bahasa Indonesia resmi. अतः berarti oleh karena itu, इसके विपरीत berarti sebaliknya, जबकि berarti sedangkan, dan अर्थात् berarti yaitu. Padanan sehari-harinya lebih ringan: हालाँकि, इसलिए, यानी. Jebakannya: memakai जबकि untuk 'ketika', padahal जबकि berarti 'sedangkan' atau 'padahal'.",
        examples: `
यद्यपि योजना महँगी है, तथापि आवश्यक है। | yadyapi yojnā mahaṃgī hai, tathāpi āvaśyak hai. | Meskipun rencana ini mahal, namun perlu.
अतः हमें और प्रमाण चाहिए। | ataḥ hameṃ aur pramāṇ cāhie. | Oleh karena itu, kita memerlukan lebih banyak bukti.
उत्तर में बारिश अधिक होती है, जबकि पश्चिम सूखा है। | uttar meṃ bāriś adhik hotī hai, jabki paścim sūkhā hai. | Utara banyak hujan, sedangkan barat kering.`,
      },
      {
        title: "Bentuk partisip: करते हुए, किया हुआ",
        body: "Partisip Hindi dibentuk dengan menambahkan हुआ/हुई/हुए pada bentuk kata kerja. Bentuk -te हुए (गाते हुए) menyatakan tindakan bersamaan, seperti 'sambil'. Bentuk lampau + हुआ (लिखा हुआ, थका हुआ) menyatakan keadaan hasil dan dipakai sebagai kata sifat yang mengikuti gender dan jumlah kata bendanya: थकी हुई औरत. Jebakannya: mengubah गाते हुए menjadi गाती हुई untuk subjek perempuan, padahal sebagai keterangan bentuknya tetap गाते हुए.",
        examples: `
वह गाना गाते हुए काम करती है। | vah gānā gāte hue kām kartī hai. | Dia bekerja sambil bernyanyi.
यह लिखा हुआ नियम है। | yah likhā huā niyam hai. | Ini aturan yang tertulis.
थका हुआ आदमी सो गया। | thakā huā ādmī so gayā. | Laki-laki yang kelelahan itu tertidur.`,
      },
    ],
    C2: [
      {
        title: "Surat resmi (औपचारिक पत्र)",
        body: "Surat resmi Hindi memakai urutan dan rumus yang hampir tetap. Alamat dibuka dengan सेवा में (kepada), lalu jabatan penerima dengan जी sebagai tanda hormat. Setelah baris विषय (perihal), salamnya महोदय atau महोदया, dan isi dimulai dengan सविनय निवेदन है कि (dengan hormat saya sampaikan bahwa). Permohonan memakai pasif sopan: दिया जाए. Penutupnya भवदीय lalu nama. Jebakannya: penulis perempuan memakai भवदीय, padahal bentuk femininnya भवदीया.",
        examples: `
सेवा में, प्रधानाचार्य जी | sevā meṃ, pradhānācārya jī | Kepada Yth. Bapak/Ibu Kepala Sekolah
सविनय निवेदन है कि मुझे दो दिन का अवकाश दिया जाए। | savinay nivedan hai ki mujhe do din kā avkāś diyā jāe. | Dengan hormat, saya mohon diberi cuti dua hari.
धन्यवाद सहित, भवदीय | dhanyavād sahit, bhavdīya | Dengan terima kasih, hormat saya`,
      },
      {
        title: "Muhavare (मुहावरे) sehari-hari",
        body: "Muhavare adalah ungkapan kiasan yang umumnya berupa frasa kata kerja, jadi bisa dikonjugasi. नाक में दम करना berarti membuat sangat jengkel, आँखों का तारा berarti anak kesayangan, हाथ पर हाथ धरे बैठना berarti berpangku tangan, dan ईद का चाँद होना berarti jarang kelihatan. Kata kerjanya berubah seperti biasa: ईद का चाँद हो गए हो. Berbeda dengan लोकोक्ति (peribahasa), muhavara tidak berdiri sendiri sebagai kalimat. Jebakannya: menerjemahkannya harfiah.",
        examples: `
बच्चों ने नाक में दम कर दिया है। | baccoṃ ne nāk meṃ dam kar diyā hai. | Anak-anak membuat saya sangat jengkel.
वह अपनी माँ की आँखों का तारा है। | vah apnī māṃ kī āṃkhoṃ kā tārā hai. | Dia anak kesayangan ibunya.
आजकल तुम ईद का चाँद हो गए हो। | ājkal tum īd kā cāṃd ho gae ho. | Akhir-akhir ini kamu jarang sekali kelihatan.`,
      },
      {
        title: "Register: Hindi, Urdu, dan Hinglish",
        body: "Hindi dan Urdu berbagi tata bahasa yang hampir sama, jadi kosakatalah yang menentukan register. Hindi baku memakai kata Sanskerta (शासन, नीति), bahasa sehari-hari bernuansa Urdu memakai kata Persia-Arab (हुकूमत, क़ानून), dan penutur kota besar mencampur kata Inggris dalam Hinglish (गवर्नमेंट, पॉलिसी). Penutur C2 memilih lapisan sesuai pendengar dan situasi. Jebakannya: mencampur ketiganya dalam satu teks resmi, sehingga gayanya tidak konsisten.",
        examples: `
शासन ने नई नीति लागू की। | śāsan ne naī nīti lāgū kī. | Pemerintah menerapkan kebijakan baru. (resmi)
हुकूमत ने नया क़ानून बनाया। | hukūmat ne nayā qānūn banāyā. | Pemerintah membuat undang-undang baru. (bernuansa Urdu)
गवर्नमेंट ने नई पॉलिसी लॉन्च की। | gavarnmeṃṭ ne naī pŏlisī lŏnc kī. | Pemerintah meluncurkan kebijakan baru. (Hinglish)`,
      },
      {
        title: "Alaṅkār dalam sastra dan pidato",
        body: "Alaṅkār adalah majas dalam puisi dan pidato Hindi. उपमा adalah perumpamaan dengan penanda seperti सा, जैसा, atau समान: उसका मुख चाँद-सा सुंदर है. रूपक adalah metafora yang menyamakan langsung tanpa penanda: जीवन एक संघर्ष है. अनुप्रास adalah pengulangan bunyi konsonan, seperti bunyi c dalam चारु चंद्र की चंचल किरणें. Pidato dan slogan juga sering memakainya. Jebakannya: tertukar antara उपमा dan रूपक; kuncinya, उपमा selalu punya kata pembanding.",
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
