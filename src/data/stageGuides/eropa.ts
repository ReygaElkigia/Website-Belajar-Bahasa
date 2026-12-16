import type { StageGuide } from "./types";

/** Penjelasan tahap untuk bahasa Jerman, Spanyol, Prancis, Italia, Rusia, dan Inggris. */
export const EROPA: Record<string, Record<string, StageGuide>> = {
  jerman: {
    a1: {
      intro:
        "Di tahap pertama kamu belajar pelafalan, salam, perkenalan, dan kalimat dasar. Bahasa Jerman punya tiga gender kata benda, dan kata kerjanya selalu duduk di posisi kedua.",
      points: [
        "Pelafalan: ä, ö, ü, ß, ch, serta beda ei dan ie.",
        "Artikel der, die, das dan bentuk jamak.",
        "Konjugasi kata kerja kala kini, termasuk sein dan haben.",
        "Kata kerja di posisi kedua dalam kalimat berita.",
        "Kata tanya W: wer, was, wo, wann, wie.",
      ],
      tip: "Hafalkan tiap kata benda sekalian dengan artikelnya, misalnya der Tisch, die Lampe, das Buch.",
    },
    a2: {
      intro: "Kamu mulai bercerita tentang masa lalu dan kegiatan sehari-hari, sambil pakai kasus Akkusativ dan Dativ.",
      points: [
        "Perfekt dengan haben dan sein.",
        "Akkusativ dan Dativ beserta preposisinya.",
        "Kata kerja modal: können, müssen, wollen, dürfen.",
        "Kata kerja terpisah: aufstehen, einkaufen.",
        "Anak kalimat dengan weil dan dass, kata kerjanya di akhir.",
      ],
      tip: "Latih preposisi bersama kasusnya sebagai satu paket, misalnya mit + Dativ dan für + Akkusativ.",
    },
    b1: {
      intro:
        "Di tahap menengah kamu bercerita, menjelaskan alasan, dan menyampaikan pendapat. Sertifikat Goethe B1 sering diminta untuk kerja dan izin tinggal.",
      points: [
        "Präteritum untuk bercerita, terutama sein, haben, dan kata kerja modal.",
        "Konjunktiv II untuk harapan dan saran: würde, hätte, wäre.",
        "Kalimat relatif dengan der, die, das.",
        "Infinitif dengan zu dan um…zu.",
        "Deklinasi kata sifat.",
      ],
      tip: "Tulis email pendek tiap minggu, misalnya keluhan, undangan, atau permintaan. Jenis teks ini selalu keluar di Goethe B1.",
    },
    b2: {
      intro: "Targetnya, kamu bisa berdiskusi lancar tentang kerja, media, dan masyarakat, termasuk lewat teks argumentatif.",
      points: [
        "Pasif dengan werden dan pasif keadaan dengan sein.",
        "Kata sambung dua bagian: nicht nur…sondern auch, je…desto.",
        "Nominalisasi: entscheiden → die Entscheidung.",
        "Konjunktiv I untuk ucapan tidak langsung dalam berita.",
        "Menyusun argumen pro dan kontra.",
      ],
      tip: "Kumpulkan Redemittel, yaitu ungkapan siap pakai untuk berpendapat, setuju, dan membantah. Dengan bekal ini, kamu bisa lebih cepat di bagian berbicara dan menulis.",
    },
    c1: {
      intro: "Tahap mahir menyiapkan bahasa Jerman untuk kuliah dan kerja profesional, lengkap dengan teks panjang dan gaya nominal.",
      points: [
        "Gaya nominal dalam tulisan ilmiah dan resmi.",
        "Partizipialattribut: die im Jahr 2020 veröffentlichte Studie.",
        "Kata kerja dengan preposisi tetap: sich beschäftigen mit.",
        "Konektor tulisan: folglich, hingegen, dennoch.",
        "Presentasi dan diskusi akademik.",
      ],
      tip: "Baca artikel media Jerman yang serius, lalu ringkas dalam gaya nominal. Keterampilan inilah yang dinilai di C1.",
    },
    c2: {
      intro: "Di tahap tertinggi, bahasa Jerman-mu hampir setara penutur asli, sampai ke nuansa, idiom, dan ragam regional.",
      points: [
        "Idiom dan ungkapan (Redewendungen).",
        "Nuansa ragam dan gaya.",
        "Teks sastra dan esai.",
        "Ragam Austria dan Swiss.",
        "Menulis dan berbicara tanpa kesalahan berarti.",
      ],
      tip: "Perbanyak sumber asli yang beragam, dari sastra, podcast, sampai diskusi. Di level ini nuansa lebih penting daripada aturan.",
    },
  },

  spanyol: {
    a1: {
      intro: "Tahap pertama bahasa Spanyol berisi pelafalan, salam, dan kalimat dasar. Ejaannya teratur sekali, jadi kamu bakal cepat bisa membaca keras.",
      points: [
        "Pelafalan: ñ, ll, j, r dan rr, serta tekanan kata.",
        "Gender dan jumlah: el, la, los, las.",
        "Ser, estar, dan hay.",
        "Konjugasi kata kerja -ar, -er, -ir kala kini.",
        "Kata tanya: qué, quién, dónde, cuándo, cómo.",
      ],
      tip: "Bedakan ser (sifat tetap) dan estar (keadaan dan lokasi) dari awal, karena keduanya muncul di hampir tiap kalimat.",
    },
    a2: {
      intro: "Sekarang kamu mulai bisa cerita soal masa lalu dan rencana, juga mengurus kebutuhan sehari-hari.",
      points: [
        "Pretérito perfecto: he comido.",
        "Pretérito indefinido: comí, fui.",
        "Rencana dengan ir a + infinitif.",
        "Kata ganti objek: lo, la, le, se lo.",
        "Gustar dan kata kerja sejenis.",
      ],
      tip: "Latih dua bentuk lampau ini berpasangan dengan penanda waktunya: hoy dan esta semana untuk perfecto, ayer dan el año pasado untuk indefinido.",
    },
    b1: {
      intro: "Di tahap menengah kamu bercerita lebih lengkap, memberi saran, dan menyampaikan harapan. Di sinilah subjuntivo mulai dipakai.",
      points: [
        "Imperfecto dan indefinido dalam cerita.",
        "Presente de subjuntivo untuk harapan dan saran.",
        "Imperativo positif dan negatif.",
        "Futuro dan condicional.",
        "Kalimat relatif dengan que, donde, quien.",
      ],
      tip: "Hafalkan pemicu subjuntivo sebagai frasa utuh: quiero que, es importante que, ojalá.",
    },
    b2: {
      intro: "Tahap ini melatihmu berdiskusi lancar tentang kerja, media, dan isu sosial, dengan subjuntivo yang lebih lengkap.",
      points: [
        "Imperfecto de subjuntivo dan kalimat si yang tidak nyata.",
        "Pasif dan se impersonal.",
        "Penghubung argumen: sin embargo, por lo tanto, a pesar de que.",
        "Ucapan tidak langsung dan pergeseran kala.",
        "Menulis teks opini.",
      ],
      tip: "Dengarkan podcast berita berbahasa Spanyol dan biasakan telingamu dengan aksennya. Rekaman di DELE B2 diambil dari berbagai negara.",
    },
    c1: {
      intro: "Di tahap mahir, yang dipelajari adalah bahasa Spanyol akademik dan profesional, teks panjang, dan gaya resmi.",
      points: [
        "Subjuntivo di semua kala beserta nuansanya.",
        "Perífrasis verbal: llevar + gerundio, acabar de.",
        "Gaya resmi dan akademik.",
        "Teks panjang tentang ekonomi, sains, dan budaya.",
        "Presentasi dan debat.",
      ],
      tip: "Ringkas artikel berita berbahasa Spanyol dalam 150 kata. Tugas sintesis di DELE C1 mirip seperti ini.",
    },
    c2: {
      intro: "Di puncak, bahasa Spanyol-mu hampir setara penutur asli, termasuk idiom, ironi, dan ragam regional.",
      points: [
        "Idiom dan ungkapan percakapan.",
        "Ragam Spanyol dan Amerika Latin.",
        "Sastra dan esai.",
        "Nuansa, ironi, dan humor.",
        "Menulis dengan ragam yang tepat untuk tiap situasi.",
      ],
      tip: "Baca sastra berbahasa Spanyol dan tonton serial dari beberapa negara. Dari situ kamu menangkap variasi kosakata dan aksennya.",
    },
  },

  prancis: {
    a1: {
      intro:
        "Bahasa Prancis dimulai dari pelafalan, salam, dan kalimat dasar. Banyak huruf akhir yang tidak dibaca, dan ada liaison antarkata.",
      points: [
        "Pelafalan: vokal sengau, huruf diam, dan liaison.",
        "Artikel le, la, les, un, une, des.",
        "Être, avoir, dan kata kerja -er kala kini.",
        "Negatif ne…pas.",
        "Kata tanya: qui, que, où, quand, comment.",
      ],
      tip: "Dengarkan dulu tiap kata baru sebelum melihat ejaannya. Ejaan Prancis sering menyesatkan pemula.",
    },
    a2: {
      intro: "Kamu mulai bercerita tentang masa lalu dan kegiatan sehari-hari.",
      points: [
        "Passé composé dengan avoir dan être.",
        "Futur proche: aller + infinitif.",
        "Kata ganti objek: le, la, lui, leur, y, en.",
        "Kata kerja refleksif: se lever, s'appeler.",
        "Partitif: du, de la, des.",
      ],
      tip: "Kata kerja yang pakai être di passé composé lebih gampang dihafal sebagai satu kelompok: kata kerja gerak dan refleksif.",
    },
    b1: {
      intro:
        "Tahap menengah melatihmu bercerita, menjelaskan pendapat, dan memberi saran. DELF B1 sering diminta untuk kuliah dan kerja.",
      points: [
        "Imparfait dan passé composé.",
        "Futur simple dan conditionnel.",
        "Subjonctif présent setelah il faut que dan je veux que.",
        "Kata ganti relatif: qui, que, où, dont.",
        "Penghubung: pourtant, donc, parce que, alors que.",
      ],
      tip: "Latih menulis surat pendapat sekitar 160 kata, karena itulah tugas menulis di DELF B1.",
    },
    b2: {
      intro:
        "Di sini kamu berlatih berdiskusi lancar dan berargumen tentang isu sosial. DELF B2 adalah syarat umum untuk kuliah di Prancis.",
      points: [
        "Subjonctif setelah ungkapan perasaan dan keraguan.",
        "Pasif dan gérondif.",
        "Konektor argumen: néanmoins, en revanche, par conséquent.",
        "Ucapan tidak langsung dan concordance des temps.",
        "Esai argumentatif dan debat.",
      ],
      tip: "Biasakan susunan argumen yang jelas: pendahuluan, dua atau tiga argumen, lalu kesimpulan. Penilai DELF B2 melihat susunan ini.",
    },
    c1: {
      intro: "Tahap mahir ini untuk bahasa Prancis akademik dan profesional. DALF C1 menguji sintesis dokumen dan presentasi lisan.",
      points: [
        "Sintesis beberapa dokumen.",
        "Gaya resmi: nominalisasi dan mengenali passé simple.",
        "Kosakata akademik dan profesional.",
        "Presentasi lisan yang terstruktur.",
        "Nuansa kata penghubung dan modalisasi.",
      ],
      tip: "Latih sintesis: baca dua artikel bertema sama, lalu gabungkan isinya tanpa menambahkan pendapat pribadi.",
    },
    c2: {
      intro:
        "Ini tahap tertinggi. Kemampuanmu hampir setara penutur asli, termasuk soal sastra, ironi, dan ragam bahasa Prancis dari berbagai negara.",
      points: [
        "Gaya sastra dan passé simple.",
        "Idiom dan ungkapan percakapan.",
        "Ragam bahasa Prancis dari negara-negara francophone.",
        "Esai panjang dan debat tingkat tinggi.",
        "Nuansa ragam bahasa.",
      ],
      tip: "Rutin baca koran dan sastra Prancis. DALF C2 menuntutmu paham teks panjang dan argumen yang halus.",
    },
  },

  italia: {
    a1: {
      intro: "Bahasa Italia dimulai dengan pelafalan yang jelas, salam, dan kalimat dasar. Ejaannya teratur dan mirip cara bacanya.",
      points: [
        "Pelafalan: c dan g sebelum e/i, gn, gli, serta konsonan ganda.",
        "Gender dan artikel: il, lo, la, i, gli, le.",
        "Essere dan avere, serta kata kerja -are, -ere, -ire.",
        "Kata tanya: chi, che cosa, dove, quando, come.",
        "Angka, jam, dan tanggal.",
      ],
      tip: "Ucapkan konsonan ganda dengan jelas. Dua kata yang cuma beda di konsonan ganda bisa beda arti, misalnya sono dan sonno.",
    },
    a2: {
      intro: "Sekarang kamu mulai bisa menceritakan masa lalu dan kegiatan sehari-hari.",
      points: [
        "Passato prossimo dengan avere dan essere.",
        "Kata kerja refleksif.",
        "Preposisi yang bergabung dengan artikel: del, nel, sul.",
        "Kata ganti objek: lo, la, gli, le.",
        "Futuro semplice.",
      ],
      tip: "Hafalkan preposisi gabungan lewat satu tabel kecil. Bentuk ini muncul di hampir tiap kalimat.",
    },
    b1: {
      intro:
        "Di tahap menengah kamu belajar bercerita, berpendapat, dan menyusun rencana. CILS UNO B1 sering dipakai untuk izin tinggal dan kewarganegaraan.",
      points: [
        "Imperfetto dan passato prossimo.",
        "Condizionale presente.",
        "Congiuntivo presente setelah penso che dan credo che.",
        "Kata ganti ci dan ne.",
        "Kalimat relatif dengan che dan cui.",
      ],
      tip: "Latih congiuntivo lewat ungkapan pendapat yang sering dipakai: penso che sia, credo che abbia.",
    },
    b2: {
      intro: "Tujuannya di sini: bisa berdiskusi lancar tentang kerja dan masyarakat.",
      points: [
        "Congiuntivo imperfetto dan periodo ipotetico.",
        "Pasif dan si impersonale.",
        "Penghubung: tuttavia, quindi, nonostante.",
        "Ucapan tidak langsung.",
        "Teks argumentatif.",
      ],
      tip: "Dengarkan berita berbahasa Italia, lalu catat kata penghubung yang dipakai penyiarnya.",
    },
    c1: {
      intro: "Tahap mahir fokus ke bahasa Italia akademik dan profesional.",
      points: [
        "Semua kala congiuntivo dan condizionale.",
        "Gaya resmi dan birokratis.",
        "Teks panjang dan kompleks.",
        "Presentasi dan debat.",
        "Mengenali passato remoto dalam teks.",
      ],
      tip: "Baca koran berbahasa Italia dan ringkas artikelnya. Kosakata resmi dan kemampuan sintesismu ikut terasah.",
    },
    c2: {
      intro: "Tahap tertinggi ini membawa bahasa Italia-mu hampir setara penutur asli, sampai ke sastra dan ragam regional.",
      points: [
        "Sastra dan esai Italia.",
        "Idiom dan ungkapan.",
        "Ragam regional dan dialek.",
        "Nuansa ragam bahasa.",
        "Menulis teks panjang yang halus.",
      ],
      tip: "Sastra, film, dan podcast berbahasa Italia membantumu menangkap nuansa yang tidak ada di buku pelajaran.",
    },
  },

  rusia: {
    a1: {
      intro: "Tahap pertama bahasa Rusia mengenalkan aksara Kiril dan kalimat dasar. Di kala kini, kata 'adalah' tidak dipakai.",
      points: [
        "Aksara Kiril dan pelafalannya, termasuk tekanan kata.",
        "Gender kata benda: maskulin, feminin, dan netral.",
        "Kalimat tanpa kata 'adalah': Я студент.",
        "Konjugasi kata kerja kala kini.",
        "Kasus prepositif untuk tempat: в Москве.",
      ],
      tip: "Pelajari tekanan tiap kata baru, karena tekanan mengubah bunyi vokal o dan e.",
    },
    a2: {
      intro: "Kamu mulai pakai sistem kasus untuk kebutuhan sehari-hari dan bercerita tentang masa lalu.",
      points: [
        "Kasus akusatif, genitif, datif, dan instrumental dasar.",
        "Kala lampau dengan akhiran gender: был, была, было.",
        "Aspek perfektif dan imperfektif.",
        "Kata kerja gerak: идти/ходить, ехать/ездить.",
        "Angka dan kasus kata benda setelahnya.",
      ],
      tip: "Pelajari kasus lewat pertanyaannya: кто? кого? кому? чем? Tiap kasus menjawab satu pertanyaan.",
    },
    b1: {
      intro: "Tahap menengah berisi cerita yang lebih lengkap, menyampaikan pendapat, dan memahami teks tentang topik umum.",
      points: [
        "Enam kasus dalam bentuk tunggal dan jamak.",
        "Aspek di semua kala.",
        "Kata kerja gerak berawalan: прийти, уйти, войти.",
        "Kalimat relatif dengan который.",
        "Kalimat bersyarat dengan если dan бы.",
      ],
      tip: "Kata kerja gerak berawalan sering sekali muncul di ТРКИ-1. Latih dengan menulis cerita perjalanan pendek.",
    },
    b2: {
      intro:
        "Tahap ini menyiapkanmu berdiskusi lancar tentang kerja, media, dan masyarakat. ТРКИ-2 adalah syarat umum untuk kuliah di Rusia.",
      points: [
        "Partisip dan gerundium (деепричастие).",
        "Kalimat pasif dan impersonal.",
        "Kosakata berita dan masyarakat.",
        "Teks argumentatif.",
        "Nuansa aspek dalam perintah dan larangan.",
      ],
      tip: "Baca berita berbahasa Rusia tiap hari. Partisip dan gerundium paling banyak kamu temui di teks media.",
    },
    c1: {
      intro: "Di tahap mahir kamu bertemu bahasa Rusia akademik dan profesional, teks ilmiah, dan bahasa resmi.",
      points: [
        "Gaya ilmiah dan resmi.",
        "Konstruksi partisip yang panjang.",
        "Kosakata khusus dan istilah.",
        "Presentasi dan debat.",
        "Nuansa sinonim.",
      ],
      tip: "Ringkas artikel ilmiah populer berbahasa Rusia dalam gaya resmi. Kemampuan membaca dan menulismu untuk ТРКИ-3 terasah sekaligus.",
    },
    c2: {
      intro: "Tahap tertinggi bahasa Rusia: hampir setara penutur asli, sampai ke sastra, idiom, dan ragam bahasanya.",
      points: [
        "Sastra Rusia klasik dan modern.",
        "Idiom dan peribahasa.",
        "Bahasa percakapan dan slang.",
        "Nuansa ragam bahasa.",
        "Menulis dan berbicara bebas.",
      ],
      tip: "Baca karya sastra Rusia dalam bahasa aslinya. Cerita pendek Chekhov enak untuk permulaan.",
    },
  },

  inggris: {
    a1: {
      intro:
        "Kita mulai dari salam, perkenalan, dan kalimat dasar sehari-hari. Ejaan dan bunyi bahasa Inggris sering beda, jadi biasakan mendengar dulu sebelum membaca.",
      points: [
        "Pelafalan dasar dan bunyi yang sulit: th, v dan f, akhiran -s.",
        "To be: am, is, are.",
        "Simple present untuk kebiasaan dan fakta.",
        "Kata ganti dan kepemilikan: my, your, his, her.",
        "Kata tanya: what, who, where, when, how.",
      ],
      tip: "Ucapkan tiap kalimat contoh keras-keras, karena ejaan bahasa Inggris tidak selalu menunjukkan bunyinya.",
    },
    a2: {
      intro: "Kamu mulai bercerita tentang masa lalu dan rencana, dan bisa mengurus kebutuhan sehari-hari.",
      points: [
        "Simple past, termasuk kata kerja tak beraturan.",
        "Present continuous untuk saat ini dan rencana.",
        "Going to dan will untuk masa depan.",
        "Comparative dan superlative.",
        "Countable dan uncountable: some, any, much, many.",
      ],
      tip: "Kata kerja tak beraturan lebih gampang dihafal per kelompok bunyi, misalnya sing–sang–sung dan ring–rang–rung.",
    },
    b1: {
      intro:
        "Di tahap menengah kamu bisa bercerita lengkap, menyampaikan pendapat, dan memahami obrolan di tempat kerja. TOEIC dan TOEFL ITP cocok untuk mengukur tahap ini.",
      points: [
        "Present perfect dan simple past.",
        "Conditional tipe 1 dan 2.",
        "Passive voice.",
        "Modal untuk saran dan kewajiban: should, must, have to.",
        "Relative clause: who, which, that.",
      ],
      tip: "Latih present perfect dengan pengalaman pribadi, misalnya I have visited Bali twice. Orang Indonesia sering salah pakai bentuk ini.",
    },
    b2: {
      intro:
        "Di sini kamu berlatih berdiskusi lancar dan menulis teks argumentatif. Cocok untuk persiapan B2 First, Duolingo English Test, atau IELTS sekitar band 5,5–6,5.",
      points: [
        "Conditional tipe 3 dan mixed conditional.",
        "Reported speech.",
        "Linking words: however, therefore, although, whereas.",
        "Phrasal verb yang umum.",
        "Menulis esai opini dan surat resmi.",
      ],
      tip: "Kumpulkan linking words dan pakai di tiap tulisanmu. Penilai IELTS dan B2 First memperhatikan kohesi.",
    },
    c1: {
      intro:
        "Tahap mahir berisi bahasa Inggris akademik dan profesional. Cocok kalau kamu menargetkan IELTS 7 ke atas, TOEFL iBT, atau PTE untuk kuliah dan kerja.",
      points: [
        "Gaya akademik: nominalisasi, hedging, dan bahasa resmi.",
        "Inversi dan cleft sentence untuk penekanan.",
        "Kosakata akademik (Academic Word List).",
        "Menyimak kuliah sambil mencatat.",
        "Menulis esai argumen dan deskripsi data.",
      ],
      tip: "Baca artikel opini berbahasa Inggris, lalu tulis ringkasan 100 kata. Tugas menulis di IELTS dan TOEFL mirip seperti ini.",
    },
    c2: {
      intro: "Ini puncaknya: bahasa Inggris yang hampir setara penutur asli, termasuk idiom, nuansa, dan berbagai aksen.",
      points: [
        "Idiom, kolokasi, dan ungkapan.",
        "Nuansa ragam: resmi, netral, dan akrab.",
        "Aksen Inggris, Amerika, Australia, dan lainnya.",
        "Teks sastra dan opini yang kompleks.",
        "Menulis dan berbicara dengan presisi.",
      ],
      tip: "Perbanyak sumber asli dari berbagai negara. Di level ini, kolokasi dan nuansa lebih menentukan daripada tata bahasa.",
    },
  },
};
