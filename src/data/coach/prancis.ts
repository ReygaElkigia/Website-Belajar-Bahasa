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
  },
};

export default data;
