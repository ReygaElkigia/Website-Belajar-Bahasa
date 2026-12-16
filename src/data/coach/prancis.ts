import type { CoachFile } from "./types";

/** Trik guru les bahasa Prancis. */
const data: CoachFile = {
  intro: {
    "Kata benda maskulin dan feminin": {
      analogy:
        "Bayangkan tiap kata benda Prancis datang bersama pasangannya: le untuk maskulin, la untuk feminin. Jangan pisahkan mereka waktu menghafal, karena pasangannya tidak bisa ditebak dari arti.",
      formula: "le/la/l' + kata benda",
      steps: [
        "Hafalkan bersama artikelnya: le livre, la table.",
        "Kata bendanya diawali vokal? Le atau la jadi l': l'école.",
        "Jamak? Le dan la sama-sama jadi les.",
      ],
      parse: `La table : S : la untuk feminin / est grande : P : grande ikut feminin => Meja itu : S / besar : P`,
    },
    "Susunan kalimat mirip bahasa Indonesia": {
      analogy:
        "Kalimat Prancis jalan di jalur yang sama dengan bahasa Indonesia: subjek, kata kerja, objek. Bedanya di kalimat negatif, kata kerjanya dijepit ne dan pas seperti baju di tali jemuran.",
      formula: "S + ne + P + pas + O",
      steps: [
        "Susun seperti bahasa Indonesia: Je parle anglais.",
        "Mau bilang 'tidak'? Taruh ne sebelum kata kerja.",
        "Taruh pas tepat sesudah kata kerja: Je ne parle pas anglais.",
      ],
      parse: `Je : S / ne parle pas : P : ne … pas = tidak / anglais : O => Saya : S / tidak berbicara : P / bahasa Inggris : O`,
    },
    "Kata kerja berubah menurut pelaku": {
      analogy:
        "Akhiran kata kerja Prancis seperti nama yang ditulis di gelas kopi: beda orang, beda tulisan. Untungnya, untuk je, tu, dan il tulisannya beda tapi bunyinya sama.",
      formula: "batang + akhiran",
      steps: [
        "Ambil kata kerjanya: parler. Buang -er, jadi parl.",
        "Tempel akhiran: je parle, tu parles, nous parlons, vous parlez.",
        "Ucapkan parle dan parles sama saja, karena -e dan -es tidak dibaca.",
      ],
      parse: `Nous : S / parlons : P : -ons untuk nous / français : O => Kami : S / berbicara : P / bahasa Prancis : O`,
    },
    "Vous dan tu": {
      analogy:
        "Mirip pilihan 'Bapak' atau 'Ibu' dan 'kamu' di bahasa Indonesia. Vous untuk orang yang belum akrab atau lebih tua, tu untuk teman dan keluarga.",
      formula: "vous + kata kerja-ez",
      steps: [
        "Belum akrab atau lebih tua? Pakai vous.",
        "Teman dan keluarga? Pakai tu.",
        "Sesuaikan kata kerjanya: vous parlez, tu parles.",
      ],
      parse: `Vous : S : sopan / parlez : P : -ez untuk vous / français : O => Anda : S / berbicara : P / bahasa Prancis : O
Tu : S : akrab / parles : P : -es untuk tu / français : O => Kamu : S / berbicara : P / bahasa Prancis : O`,
    },
  },
  topics: {
    "Dua gender: le dan la": {
      analogy:
        "Anggap kata sandang itu seperti KTP kata benda: le atau la sudah tertulis di sana, dan tidak bisa ditebak dari arti. Hafalkan la voiture, jangan cuma voiture.",
      formula: "le/la/l'/les + kata benda",
      steps: [
        "Catat kata baru bersama kata sandangnya: la voiture.",
        "Sebelum vokal atau h bisu, pakai l': l'eau, l'hôpital.",
        "Jamak, maskulin maupun feminin, sama-sama les: les amis.",
      ],
      parse: `Le livre : S : le untuk maskulin / est : P / sur la table : K : la untuk feminin => Buku itu : S / ada : P / di atas meja : K`,
    },
    "Kata sifat di belakang kata benda": {
      analogy:
        "Kata sifat Prancis seperti bunglon yang ikut warna kata bendanya: feminin dapat -e, jamak dapat -s. Letaknya biasanya di belakang, sama seperti 'rumah putih'.",
      formula: "kata benda + kata sifat",
      steps: [
        "Taruh kata sifat di belakang kata benda: un café noir.",
        "Bendanya feminin? Tambah -e: vert jadi verte. Ada juga yang berubah lebih banyak: blanc jadi blanche.",
        "Petit, grand, dan bon tetap di depan: une petite voiture.",
      ],
      parse: `Nous : S / avons : P / une maison blanche : O : blanc jadi blanche => Kami : S / punya : P / sebuah rumah putih : O`,
    },
    "Konjugasi kata kerja": {
      analogy:
        "Kata kerja -er Prancis seperti cetakan kue: adonannya parl-, cetakannya beda tiap pelaku. Untungnya, -e, -es, dan -ent bunyinya sama, jadi telingamu cukup menghafal sedikit.",
      formula: "batang + akhiran",
      steps: [
        "Buang -er dari infinitifnya: parler jadi parl.",
        "Tempel akhiran: je -e, tu -es, il -e, nous -ons, vous -ez, ils -ent.",
        "Jangan pakai bentuk dasar setelah subjek: il mange, bukan il manger.",
      ],
      parse: `Il : S / mange : P : bukan il manger / du pain : O => Dia : S / makan : P / roti : O
Vous : S / parlez : P : -ez untuk vous / français : O => Kalian : S / berbicara : P / bahasa Prancis : O`,
    },
    "Negasi ne ... pas": {
      analogy:
        "Ne dan pas itu seperti dua tangkup roti lapis, kata kerjanya jadi isinya. Pas wajib langsung sesudah kata kerja, bukan sebelumnya.",
      formula: "S + ne + P + pas + O",
      steps: [
        "Cari kata kerjanya: aime.",
        "Taruh ne di depannya, jadi n' sebelum vokal: je n'aime.",
        "Taruh pas sesudahnya: je n'aime pas.",
        "Ada un, une, du, atau des? Ganti jadi de: pas de voiture.",
      ],
      parse: `Je : S / ne parle pas : P : ne … pas mengapit parle / français : O => Saya : S / tidak berbicara : P / bahasa Prancis : O
Il : S / n'a pas : P : ne jadi n' / de voiture : O : une jadi de => Dia : S / tidak punya : P / mobil : O`,
    },
    "Liaison: huruf akhir yang tiba-tiba dibaca": {
      analogy:
        "Liaison itu seperti gerbong kereta yang disambung: huruf akhir yang biasanya diam ikut tersambung ke vokal di kata berikutnya. Les amis dibaca lé-za-mi.",
      formula: "huruf akhir + vokal",
      steps: [
        "Cek kata berikutnya: diawali vokal atau h bisu?",
        "Kalau ya, baca huruf akhir yang biasanya diam. S dan x berbunyi z.",
        "Diawali konsonan? Huruf akhirnya tetap diam: les livres.",
      ],
      parse: `Les amis : S : dibaca lé-za-mi / arrivent : P => Teman-teman : S / datang : P
Nous : S : s disambung ke aimons / aimons : P / les livres : O : s diam sebelum l => Kami : S / suka : P / buku : O`,
    },
    "Umur dengan avoir: j'ai vingt ans": {
      analogy:
        "Di bahasa Prancis, umur itu seperti tabungan: kamu 'punya' dua puluh tahun, bukan 'adalah' dua puluh tahun. Makanya pakai avoir, dan kata ans jangan sampai ketinggalan.",
      formula: "S + avoir + angka + ans",
      steps: [
        "Pakai avoir, bukan être: j'ai, tu as, il a.",
        "Sebut angkanya, lalu wajib tambah ans.",
        "Je suis vingt ans itu salah.",
      ],
      parse: `Ma petite sœur : S / a : P : a dari avoir / sept ans : Pel : ans wajib disebut => Adik perempuan saya : S / berumur : P / tujuh tahun : Pel`,
    },
    "Kata milik: mon, ma, mes": {
      analogy:
        "Bayangkan mon, ma, mes seperti tutup panci: ukurannya mengikuti pancinya, bukan orang yang memasak. Benda maskulin pakai mon, feminin pakai ma, jamak pakai mes.",
      formula: "mon/ma/mes + kata benda",
      steps: [
        "Lihat bendanya, bukan pemiliknya: père maskulin, mère feminin.",
        "Pilih mon, ma, atau mes. Polanya sama untuk ton/ta/tes dan son/sa/ses.",
        "Benda feminin diawali vokal? Pakai mon: mon amie.",
      ],
      parse: `Ma sœur : S : ma karena sœur feminin / habite : P / à Lyon : K => Kakak perempuan saya : S / tinggal : P / di Lyon : K
Il : S / aime beaucoup : P / ses enfants : O : ses karena jamak => Dia : S / sangat menyayangi : P / anak-anaknya : O`,
    },
    "Article partitif: du, de la, des": {
      analogy:
        "Anggap du dan de la seperti kata 'sebagian' yang selalu ikut saat kamu menyebut makanan atau minuman yang tidak dihitung. 'Minum kopi' di Prancis jadi je bois du café.",
      formula: "S + P + du/de la + kata benda",
      steps: [
        "Makanan atau minuman tak terhitung? Pakai du, de la, atau de l'.",
        "Pilih sesuai gender: du café, de la soupe, de l'eau.",
        "Setelah negasi atau takaran, ganti jadi de: pas de café, un verre d'eau.",
      ],
      parse: `Elle : S / boit : P / de l'eau : O : de l' sebelum vokal => Dia : S / minum : P / air : O
Nous : S / mangeons : P / de la soupe : O : de la untuk feminin => Kami : S / makan : P / sup : O`,
    },
    "Jam dan hari: il est … heures, le lundi": {
      analogy:
        "Le di depan nama hari itu seperti alarm yang diulang tiap minggu. Le samedi berarti setiap Sabtu, sedangkan samedi saja berarti Sabtu yang itu saja.",
      formula: "il est + angka + heures",
      steps: [
        "Menyebut jam sekarang: il est … heures. Kata heures wajib.",
        "Menyebut kapan sesuatu terjadi: à + jam, misalnya à huit heures.",
        "Kebiasaan tiap minggu? Pakai le + hari: le samedi.",
      ],
      parse: `Le film : S / commence : P / à vingt heures : K : à untuk pukul => Filmnya : S / mulai : P / jam delapan malam : K
Le samedi : K : le = setiap / je : S / fais du sport : P => Setiap Sabtu : K / saya : S / berolahraga : P`,
    },
    "Gabungan à dan de dengan le: au, du": {
      analogy:
        "Mirip singkatan di chat, tapi yang ini wajib: à dan le selalu dilebur jadi au, de dan le jadi du. Dengan la dan l', tidak ada singkatan.",
      formula: "S + P + au/à la + tempat",
      steps: [
        "Ada à atau de di depan le? Gabungkan jadi au atau du.",
        "Di depan les: aux dan des.",
        "Di depan la dan l', biarkan terpisah: à la gare, à l'hôtel.",
      ],
      parse: `Je : S / vais : P / au cinéma : K : à + le jadi au => Saya : S / pergi : P / ke bioskop : K
La banque : S / est : P / à côté du supermarché : K : de + le jadi du => Bank : S / ada : P / di sebelah supermarket : K`,
    },
    "Kata tunjuk: ce, cet, cette, ces": {
      analogy:
        "Ce, cet, cette, ces itu seperti jari telunjuk yang ganti sarung tangan mengikuti bendanya. Satu kata untuk 'ini' dan 'itu'. Kalau perlu, tambah -ci untuk dekat dan -là untuk jauh.",
      formula: "ce/cet/cette/ces + kata benda",
      steps: [
        "Maskulin: ce. Maskulin diawali vokal atau h bisu: cet.",
        "Feminin: cette. Jamak: ces.",
        "Mau tegas dekat atau jauh? Tambah -ci atau -là: ce pull-ci.",
      ],
      parse: `Je : S / prends : P / cette robe : O : cette untuk feminin => Saya : S / ambil : P / gaun ini : O
Ces chaussures : S : ces untuk jamak / sont trop petites : P => Sepatu ini : S / terlalu kecil : P`,
    },
    "Kata kerja refleksif: je me lève": {
      analogy:
        "Kata kerja refleksif itu seperti bercermin: perbuatannya kembali ke diri sendiri. Je me lève kira-kira berarti 'saya membangunkan diri saya', jadi me wajib ikut.",
      formula: "S + me/te/se + P",
      steps: [
        "Pilih kata ganti sesuai subjek: je me, tu te, il se, nous nous, vous vous.",
        "Taruh kata gantinya tepat sebelum kata kerja.",
        "Sebelum vokal, me dan se jadi m' dan s': elle s'habille.",
      ],
      parse: `Je : S / me réveille : P : me = diri saya / à six heures : K => Saya : S / bangun tidur : P / jam enam : K
Nous : S / nous couchons : P : nous kedua kata ganti refleksif / tard : K => Kami : S / tidur : P / larut malam : K`,
    },
    "Suka dan ingin: aimer le …, vouloir + infinitif": {
      analogy:
        "Setelah aimer, benda yang disukai selalu membawa le, la, atau les, seperti tiket masuk. Kalau yang disukai kegiatan, kata kerja keduanya cukup bentuk dasar: j'aime nager.",
      formula: "aimer + le/la/les + kata benda",
      steps: [
        "Suka benda secara umum? Pakai le, la, les: j'aime le football.",
        "Suka atau ingin kegiatan? Kata kerja kedua tetap infinitif: je veux jouer.",
        "Jangan buang kata sandangnya, dan jangan konjugasi kata kerja kedua: je veux joue itu salah.",
      ],
      parse: `Mon frère : S / aime : P / le football : O : le wajib ada => Kakak laki-laki saya : S / suka : P / sepak bola : O
Elle : S / adore lire : P : lire tetap infinitif / des romans : O => Dia : S / sangat suka membaca : P / novel : O`,
    },

    // A2–B1
    "Passé composé": {
      analogy:
        "Passé composé itu seperti centang di daftar belanja: barangnya sudah dibeli, urusannya selesai. Centangnya selalu dua bagian: avoir atau être sebagai pena, dan participe passé sebagai tandanya.",
      formula: "S + avoir/être + participe passé + O",
      steps: [
        "Kejadian sudah selesai? Pakai passé composé.",
        "Kebanyakan kata kerja pakai avoir: j'ai mangé.",
        "Kata kerja gerak seperti aller, partir, dan arriver pakai être.",
        "Dengan être, participe ikut subjek: elle est allée. J'ai allé itu salah.",
      ],
      parse: `J' : S / ai visité : P : avoir + participe passé / le musée : O => Saya : S / mengunjungi : P / museum : O
Elle : S / est allée : P : être, -e karena elle / à Lyon : K => Dia : S / pergi : P / ke Lyon : K`,
    },
    "Imparfait: kebiasaan dan latar cerita": {
      analogy:
        "Bayangkan cerita sebagai film. Imparfait itu latar panggungnya: cuaca dan kebiasaan yang terus berjalan. Passé composé adalah aksi yang tiba-tiba terjadi, seperti telepon yang berbunyi di tengah adegan.",
      formula: "S + batang nous + -ais/-ait + O",
      steps: [
        "Kebiasaan, keadaan, atau latar di masa lalu? Pakai imparfait.",
        "Ambil batang dari bentuk nous: nous parlons jadi parl-.",
        "Tambah akhiran -ais, -ais, -ait, -ions, -iez, -aient. être jadi ét-: j'étais.",
        "Kejadian yang menyela tetap passé composé: quand le téléphone a sonné.",
      ],
      parse: `Je : S / regardais : P : imparfait, latar / la télé : O / quand le téléphone a sonné : K : anak kalimat waktu, passé composé => Saya : S / sedang menonton : P / TV : O / ketika telepon berbunyi : K
Il : S / faisait beau : P : cuaca, imparfait => Cuacanya : S / cerah : P`,
    },
    "Masa depan: futur proche dan futur simple": {
      analogy:
        "Futur proche itu seperti tas yang sudah disiapkan di depan pintu: je vais partir, rencananya dekat. Futur simple seperti janji yang dicatat di kalender tahun depan, lebih jauh dan lebih resmi: j'étudierai.",
      formula: "S + aller + infinitif + K",
      steps: [
        "Rencana dekat? Konjugasikan aller, lalu infinitif: je vais partir.",
        "Rencana jauh atau ramalan? Infinitif + -ai, -as, -a, -ons, -ez, -ont: j'étudierai.",
        "Di futur proche, kata kerja kedua tetap infinitif. Il va pleut itu salah.",
      ],
      parse: `Je : S / vais partir : P : vais + infinitif / demain : K => Saya : S / akan berangkat : P / besok : K
L'année prochaine : K / j' : S / étudierai : P : étudier + -ai / en France : K => Tahun depan : K / saya : S / akan kuliah : P / di Prancis : K`,
    },
    "Perbandingan: plus … que": {
      analogy:
        "Plus, moins, dan aussi itu seperti tiga tombol di timbangan: lebih berat, lebih ringan, dan seimbang. Que selalu jadi kata 'daripada', apa pun tombol yang kamu tekan.",
      formula: "S + est + plus/moins + sifat + que + K",
      steps: [
        "Lebih? plus + sifat + que. Kurang? moins. Sama? aussi.",
        "Kata sifat tetap ikut gender: ma sœur est plus grande.",
        "'Daripada' selalu que, bukan de atau comme.",
        "Paling? le/la plus + sifat + de. bon jadi meilleur.",
      ],
      parse: `Le train : S / est plus rapide : P : plus = lebih / que le bus : K : que = daripada => Kereta : S / lebih cepat : P / daripada bus : K
Ce livre : S / est moins cher : P : moins = kurang / que l'autre : K => Buku ini : S / lebih murah : P / daripada yang lain : K`,
    },

    // B2
    "Subjonctif: setelah ungkapan keinginan, perasaan, dan keharusan": {
      analogy:
        "Subjonctif itu seperti daftar harapan di papan tulis kelas: isinya keinginan atau keharusan, belum tentu kenyataan. Begitu muncul il faut que atau je veux que, kata kerja sesudahnya ganti baju jadi subjonctif.",
      formula: "Il faut que + S + P + O",
      steps: [
        "Ada il faut que, vouloir que, content que, bien que, atau pour que? Siapkan subjonctif.",
        "Ambil batang dari bentuk ils: ils finissent jadi finiss-.",
        "Tambah -e, -es, -e, -ions, -iez, -ent. être jadi soit, pouvoir jadi puisse.",
        "Subjeknya sama? Cukup infinitif: je veux partir, bukan je veux que je parte.",
      ],
      parse: `Il faut que : P : keharusan, memicu subjonctif / tu : S / finisses : P : subjonctif dari finir / ce rapport : O / aujourd'hui : K => Kamu : S / harus menyelesaikan : P / laporan ini : O / hari ini : K
Bien qu'il soit fatigué : K : soit dari être / il : S / continue à travailler : P => Meskipun lelah : K / dia : S / terus bekerja : P`,
    },
    "Kalimat pengandaian: si + imparfait / plus-que-parfait": {
      analogy:
        "Pengandaian Prancis itu seperti pasangan dansa yang tetap: si + imparfait selalu berdansa dengan conditionnel présent. Kalau menoleh ke masa lalu, pasangannya plus-que-parfait dan conditionnel passé, ala 'kalau tadi…'.",
      formula: "Si + S + imparfait, S + conditionnel + O",
      steps: [
        "Tidak nyata sekarang? si + imparfait, lalu conditionnel: j'apprendrais.",
        "Masa lalu yang tidak terjadi? si + plus-que-parfait, lalu conditionnel passé: nous n'aurions pas raté.",
        "Urutan dua bagiannya boleh dibalik.",
        "Jangan pakai conditionnel setelah si: si j'avais, bukan si j'aurais.",
      ],
      parse: `Si j'avais plus de temps : K : anak kalimat pengandaian, imparfait / j' : S / apprendrais : P : conditionnel / le japonais : O => Kalau saya punya lebih banyak waktu : K / saya : S / akan belajar : P / bahasa Jepang : O
Si j'étais toi : K / j' : S / accepterais : P : conditionnel => Kalau saya jadi kamu : K / saya : S / akan menerima : P`,
    },
    "Pronoms relatifs composés: dont, lequel, auquel": {
      analogy:
        "Memilih kata ganti relatif itu seperti memilih kunci pas untuk baut tertentu: lihat dulu preposisi yang dibawa kata kerjanya. Parler de butuh dont, participer à butuh auquel, pour butuh laquelle.",
      formula: "Kata benda + dont/lequel + S + P",
      steps: [
        "Cek preposisi kata kerjanya: parler de, participer à, pour.",
        "de + benda? Pakai dont: le livre dont je t'ai parlé.",
        "Preposisi lain? Pakai lequel, laquelle, lesquels, atau lesquelles sesuai gender dan jumlah.",
        "à + lequel jadi auquel, de + lequel jadi duquel. Jangan pakai que untuk parler de.",
      ],
      parse: `C' : S / est : P / le livre dont je t'ai parlé : Pel : parler de, jadi dont => Itu : S / (adalah) : P / buku yang saya ceritakan kepadamu : Pel
Le projet auquel je participe : S : participer à, jadi auquel / est passionnant : P => Proyek yang saya ikuti : S / sangat menarik : P`,
    },
    "Discours indirect dan concordance des temps": {
      analogy:
        "Discours indirect itu seperti meneruskan cerita teman lewat chat: 'Tadi dia bilang dia capek.' Karena pengantarnya sudah lampau, kala di dalamnya ikut mundur satu langkah, seperti antrean yang bergeser.",
      formula: "S + a dit + que + S + P",
      steps: [
        "Pengantarnya lampau seperti il a dit? Mundurkan kalanya.",
        "Présent jadi imparfait, futur jadi conditionnel, passé composé jadi plus-que-parfait.",
        "Pertanyaan ya/tidak pakai si, tanpa est-ce que dan tanpa inversi.",
        "Pengantarnya présent (il dit)? Kalanya tidak berubah.",
      ],
      parse: `Elle : S / a dit : P / qu'elle était fatiguée : O : anak kalimat sebagai objek, est jadi était => Dia : S / bilang : P / dia lelah : O
Il : S / m'a demandé : P : m' = kepada saya / si j'avais fini : O : si untuk ya atau tidak => Dia : S / bertanya : P / apakah saya sudah selesai : O`,
    },

    // C1
    "Nominalisation dalam tulisan resmi": {
      analogy:
        "Nominalisation itu seperti judul berita di koran: 'Kenaikan harga meresahkan warga', bukan 'Harga naik, jadi warga resah'. Kata kerjanya dibungkus jadi kata benda supaya kalimatnya padat dan resmi.",
      formula: "kata benda + de + pelaku + P + O",
      steps: [
        "Cari kata kerja yang bisa jadi kata benda: augmenter jadi l'augmentation.",
        "Kenali akhirannya: -tion, -ment, -ure. Tetap hafalkan tiap kata, misalnya décider jadi la décision.",
        "Sambungkan pelaku atau objeknya dengan de: l'augmentation des prix.",
        "Lalu pasang kata kerja utamanya: inquiète, prendra.",
      ],
      parse: `L'augmentation des prix : S : augmenter jadi augmentation / inquiète : P / les consommateurs : O => Kenaikan harga : S / meresahkan : P / konsumen : O
La mise en place de cette réforme : S : mettre en place jadi mise en place / prendra : P / du temps : O => Penerapan reformasi ini : S / akan memakan : P / waktu : O`,
    },
    "Mise en relief: c'est … qui/que, ce qui … c'est": {
      analogy:
        "Mise en relief itu seperti stabilo di catatan: satu bagian kalimat diberi bingkai c'est … qui supaya langsung menonjol. Mirip akhiran -lah: 'harganyalah yang mengejutkan saya'.",
      formula: "Ce qui + P + c'est + Pel",
      steps: [
        "Pilih bagian yang mau disorot.",
        "Subjek? Pakai c'est … qui: c'est le prix qui m'a surpris.",
        "Unsur lain? Pakai c'est … que: c'est demain que je pars.",
        "Kata kerja setelah qui ikut kata gantinya: c'est moi qui ai raison.",
      ],
      parse: `Ce qui compte : S : ce qui = yang / c'est : P / la persévérance : Pel => Yang penting : S / adalah : P / ketekunan : Pel
C'est le prix : S : disorot, qui karena subjek / qui m'a surpris : P => Harganyalah : S : -lah = sorotan / yang mengejutkan saya : P`,
    },
    "Participe présent dan gérondif": {
      analogy:
        "Gérondif itu seperti makan sambil nonton TV: dua kegiatan dikerjakan orang yang sama pada waktu yang sama. Penanda 'sambil' atau 'dengan cara'-nya adalah en + -ant: en se trompant.",
      formula: "S + P + en + -ant",
      steps: [
        "Buat bentuk -ant dari batang nous: nous faisons jadi faisant.",
        "Cara atau waktu bersamaan, pelakunya sama dengan subjek? Pakai en + -ant.",
        "Menerangkan kata benda, pengganti qui? Pakai -ant tanpa en: les candidats souhaitant postuler.",
        "Participe présent tidak berubah: souhaitant, bukan souhaitantes.",
      ],
      parse: `On : S / apprend : P / en se trompant : K : gérondif, cara => Kita : S / belajar : P / dengan berbuat salah : K
Les candidats souhaitant postuler : S : souhaitant = yang ingin / doivent envoyer : P / un CV : O => Pelamar yang ingin melamar : S / harus mengirim : P / CV : O`,
    },
    "Connecteurs logiques untuk argumentasi": {
      analogy:
        "Connecteurs itu seperti rambu lalu lintas di esai: certes … mais berarti 'belok sebentar, lalu kembali', en revanche berarti 'jalur sebaliknya', dan ainsi berarti 'sampai di tujuan'. Pembaca jadi tidak tersesat.",
      formula: "Certes + S + P + mais + S + P",
      steps: [
        "Mau mengakui lalu membantah? Certes …, mais ….",
        "Mau mengontraskan? Pakai en revanche, boleh disisipkan dengan koma: le sud, en revanche, est sec.",
        "Mau menyimpulkan? Pakai ainsi. Mau membalik argumen dengan fakta? Pakai or.",
        "Jangan artikan or sebagai 'atau'. 'Atau' itu ou.",
      ],
      parse: `Certes : K : mengakui dulu / ce projet : S / est coûteux : P / mais il est nécessaire : K : lalu membantah => Memang : K / proyek ini : S / mahal : P / tetapi perlu : K
Le sud : S / en revanche : K : sebaliknya / est sec : P => Selatan : S / sebaliknya : K / kering : P`,
    },

    // C2
    "Passé simple dan register sastra": {
      analogy:
        "Passé simple itu seperti suara narator dongeng: 'Lalu sang raja membuka pintu.' Dalam obrolan kamu pakai passé composé, tapi di novel dan buku sejarah, passé simple yang bercerita.",
      formula: "S + batang + -a/-it/-ut + O",
      steps: [
        "Ketemu di novel atau buku sejarah? Kenali sebagai kejadian lampau yang selesai.",
        "Kata kerja -er memakai -a dan -èrent (il parla). Lainnya sering -it atau -ut (il sortit, il put).",
        "Hafalkan yang tak beraturan: il fut, il naquit, ils vinrent.",
        "Latar cerita tetap imparfait. Passé simple hanya untuk peristiwanya.",
      ],
      parse: `Il : S / ouvrit : P : ouvrir, passé simple / la porte : O => Dia : S / membuka : P / pintu : O
Victor Hugo : S / naquit : P : naître jadi naquit / en 1802 : K => Victor Hugo : S / lahir : P / pada tahun 1802 : K`,
    },
    "Lettre administrative: rumus surat resmi": {
      analogy:
        "Lettre administrative itu seperti seragam upacara: semua orang memakai potongan yang sama, yang beda cuma orangnya. Pembuka, permintaan, dan penutup surat sudah punya rumus baku yang tinggal kamu isi.",
      formula: "J'ai l'honneur de + infinitif + O",
      steps: [
        "Buka dengan Madame, Monsieur, tanpa cher.",
        "Isi dibuka dengan J'ai l'honneur de + infinitif.",
        "Haluskan permintaan: Je vous saurais gré de bien vouloir + infinitif.",
        "Tutup dengan rumus panjang salutations distinguées. Cordialement terlalu santai di sini.",
      ],
      parse: `J' : S / ai l'honneur de solliciter : P : j'ai l'honneur = dengan hormat / un rendez-vous : O => Dengan hormat : K / saya : S / memohon : P / sebuah pertemuan : O`,
    },
    "Ne explétif dan nuansa gaya tinggi": {
      analogy:
        "Ne explétif itu seperti dasi di acara resmi: tidak mengubah siapa kamu, cuma membuat penampilan lebih rapi. Avant qu'il ne pleuve tetap berarti 'sebelum hujan', bukan 'sebelum tidak hujan'.",
      formula: "avant que + S + ne + P",
      steps: [
        "Ada ne tanpa pas setelah avant que, à moins que, de peur que, atau craindre que? Itu ne explétif.",
        "Artikan kalimatnya tetap positif. Ne ini boleh dihilangkan tanpa mengubah makna.",
        "Jangan terjemahkan jadi 'tidak', dan jangan pakai setelah sans que.",
      ],
      parse: `Partons : P : nous tidak diucapkan / avant qu'il ne pleuve : K : ne tidak menyangkal => (Kita) : S : tidak diucapkan / ayo berangkat : P / sebelum hujan : K
Je : S / crains : P / qu'il ne soit trop tard : O : anak kalimat sebagai objek, ne bukan 'tidak' => Saya : S / khawatir : P / sudah terlambat : O`,
    },
    "Expressions idiomatiques": {
      analogy:
        "Idiom Prancis itu seperti 'buah tangan': tidak ada buah, tidak ada tangan, tapi semua orang paham artinya oleh-oleh. Poser un lapin juga bukan soal kelinci, tapi soal janji yang tidak ditepati.",
      formula: "S + poser un lapin + à + O",
      steps: [
        "Hafalkan idiomnya sebagai satu paket: poser un lapin à quelqu'un.",
        "Konjugasikan kata kerjanya seperti biasa: il m'a posé un lapin.",
        "Terjemahkan maknanya, bukan kata per kata.",
        "Kebanyakan bernada santai, jadi simpan untuk obrolan, bukan surat resmi.",
      ],
      parse: `Il : S / m'a posé un lapin : P : idiom, harfiah 'menaruh kelinci' / hier soir : K => Semalam : K / dia : S / tidak datang ke janji kami : P
Cette voiture : S / coûte les yeux de la tête : P : idiom, mahal sekali => Mobil ini : S / mahal sekali : P`,
    },
  },
};

export default data;
