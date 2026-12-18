import type { DrillFile } from "./parse";

/** Topik tambahan A1–A2 dan latihan tata bahasa bahasa Prancis. */
const data: DrillFile = {
  topics: [
    {
      unit: "angka",
      title: "Umur dengan avoir: j'ai vingt ans",
      body: "Bahasa Prancis menyebut umur dengan avoir (punya), bukan être: j'ai vingt ans, harfiahnya 'saya punya dua puluh tahun'. Kata ans wajib disebut setelah angka. Je suis vingt ans itu salah, dan biasanya terbawa dari bahasa Inggris.",
      examples: `
J'ai dix-huit ans. | Saya berumur delapan belas tahun.
Ma petite sœur a sept ans. | Adik perempuan saya berumur tujuh tahun.
Tu as quel âge ? | Kamu umur berapa?`,
    },
    {
      unit: "keluarga",
      title: "Kata milik: mon, ma, mes",
      body: "Kata milik ditaruh sebelum kata benda dan mengikuti gender serta jumlah benda yang dimiliki, bukan pemiliknya: mon père, ma mère, mes parents. Pola yang sama berlaku untuk ton/ta/tes dan son/sa/ses, jadi sa mère bisa berarti ibu dia (laki-laki atau perempuan). Sebelum kata feminin yang diawali vokal, pakai mon, bukan ma: mon amie.",
      examples: `
Mon père est médecin. | Ayah saya dokter.
Ma sœur habite à Lyon. | Kakak perempuan saya tinggal di Lyon.
Il aime beaucoup ses enfants. | Dia sangat menyayangi anak-anaknya.`,
    },
    {
      unit: "makan",
      title: "Article partitif: du, de la, des",
      body: "Makanan dan minuman yang tidak dihitung pakai du (maskulin), de la (feminin), atau de l' (sebelum vokal): je bois du café. Bahasa Indonesia cukup bilang 'minum kopi', tapi bahasa Prancis tidak boleh tanpa kata sandang. Setelah negasi dan takaran, semuanya berubah jadi de: je ne bois pas de café, un verre d'eau.",
      examples: `
Je voudrais du pain, s'il vous plaît. | Saya mau roti.
Elle boit de l'eau. | Dia minum air.
Nous mangeons de la soupe. | Kami makan sup.`,
    },
    {
      unit: "waktu",
      title: "Jam dan hari: il est … heures, le lundi",
      body: "Jam ditanyakan dengan quelle heure est-il ? dan dijawab il est … heure(s): il est trois heures. Untuk pukul terjadinya sesuatu, pakai à: à huit heures. Nama hari tanpa kata sandang berarti hari itu saja, sedangkan le lundi berarti setiap Senin. Kata heures wajib disebut; il est trois saja tidak cukup.",
      examples: `
Il est sept heures et demie. | Sekarang jam setengah delapan.
Le film commence à vingt heures. | Filmnya mulai jam delapan malam.
Le samedi, je fais du sport. | Setiap Sabtu saya berolahraga.`,
    },
    {
      unit: "arah",
      title: "Gabungan à dan de dengan le: au, du",
      body: "Preposisi à (ke, di) dan de (dari) melebur dengan le dan les: à + le = au, à + les = aux, de + le = du, de + les = des. Dengan la dan l' tidak ada peleburan: à la gare, à l'hôtel. Di depan kata benda, à le dan de le selalu salah.",
      examples: `
Je vais au cinéma. | Saya pergi ke bioskop.
La banque est à côté du supermarché. | Bank ada di sebelah supermarket.
Tournez à gauche au feu. | Belok kiri di lampu lalu lintas.`,
    },
    {
      unit: "belanja",
      title: "Kata tunjuk: ce, cet, cette, ces",
      body: "Ini dan itu di depan kata benda pakai ce (maskulin), cet (maskulin sebelum vokal atau h bisu), cette (feminin), dan ces (jamak). Bahasa Prancis tidak membedakan ini dan itu; kalau perlu, tambahkan -ci atau -là: ce pull-ci, ce pull-là. Cet dan cette diucapkan sama, tapi cet cuma untuk kata maskulin.",
      examples: `
Combien coûte ce pantalon ? | Berapa harga celana ini?
Je prends cette robe. | Saya ambil gaun ini.
Ces chaussures sont trop petites. | Sepatu ini terlalu kecil.`,
    },
    {
      unit: "kegiatan",
      title: "Kata kerja refleksif: je me lève",
      body: "Banyak kegiatan sehari-hari pakai kata kerja refleksif, yaitu kata kerja dengan kata ganti me, te, se, nous, vous: je me lève (saya bangun), il se douche (dia mandi). Kata ganti itu harus sesuai subjek dan ditaruh sebelum kata kerja. Pelajar sering lupa kata gantinya, atau memakai se untuk semua subjek.",
      examples: `
Je me réveille à six heures. | Saya bangun tidur jam enam.
Elle s'habille vite. | Dia berpakaian dengan cepat.
Nous nous couchons tard. | Kami tidur larut malam.`,
    },
    {
      unit: "hobi",
      title: "Suka dan ingin: aimer le …, vouloir + infinitif",
      body: "Untuk kesukaan umum, aimer, adorer, dan détester diikuti le/la/les, bukan du atau de la: j'aime le chocolat. Kalau yang disukai atau diinginkan berupa kegiatan, kata kerja kedua tetap infinitif: j'aime nager, je veux jouer. Dua kesalahan yang sering muncul: kata sandangnya hilang (j'aime football), atau kata kerja kedua ikut dikonjugasi (je veux joue).",
      examples: `
J'aime le football. | Saya suka sepak bola.
Elle adore lire des romans. | Dia sangat suka membaca novel.
Tu veux aller au cinéma samedi ? | Kamu mau ke bioskop hari Sabtu?`,
    },
  ],
  drills: {
    "Dua gender: le dan la": `
___ soleil est chaud aujourd'hui. | Le | La / Les | Matahari panas hari ini. | Soleil maskulin tunggal, jadi memakai le.
Je cherche ___ clé de la voiture. | la | le / les | Saya mencari kunci mobil. | Clé adalah kata benda feminin, jadi memakai la.
Où est ___ ? | l'hôpital | le hôpital / la hôpital | Di mana rumah sakitnya? | Hôpital diawali h bisu, sehingga le menjadi l'.
J'aime beaucoup ___ fleurs de ce jardin. | les | le / la | Saya sangat suka bunga-bunga di taman ini. | Kata benda jamak memakai les, baik maskulin maupun feminin.
? | La voiture de mon père est rouge. | Le voiture de mon père est rouge. / Les voiture de mon père est rouge. | Mobil ayah saya merah. | Voiture feminin tunggal, jadi la; les hanya untuk jamak.
? | L'école est fermée le dimanche. | La école est fermée le dimanche. / Le école est fermée le dimanche. | Sekolah tutup pada hari Minggu. | Sebelum vokal, le dan la menjadi l', meskipun école feminin.`,

    "Kata sifat di belakang kata benda": `
J'habite dans une maison ___. | blanche | blanc / blancs | Saya tinggal di sebuah rumah putih. | Maison feminin, jadi blanc berubah menjadi blanche.
Il porte une chemise ___. | verte | vert / vertes | Dia memakai kemeja hijau. | Kata sifat mengikuti gender kata benda: chemise feminin tunggal, jadi vert + e.
Nous avons des voisins très ___. | gentils | gentil / gentille | Kami punya tetangga-tetangga yang sangat baik. | Voisins maskulin jamak, jadi kata sifatnya ikut jamak dengan -s.
J'ai une ___ voiture. | petite | petit / petites | Saya punya mobil kecil. | Petit termasuk sifat pendek yang diletakkan di depan, tetapi tetap mengikuti gender.
? | Elle a un chat noir. | Elle a un noir chat. / Elle a une chat noire. | Dia punya kucing hitam. | Kata sifat warna diletakkan setelah kata benda, seperti bahasa Indonesia.
? | Je voudrais un café chaud. | Je voudrais un chaud café. / Je voudrais un café chaude. | Saya mau kopi panas. | Chaud diletakkan setelah kata benda, dan café maskulin sehingga tanpa -e.`,

    "Konjugasi kata kerja": `
Nous ___ français à la maison. | parlons | parlez / parle | Kami berbicara bahasa Prancis di rumah. | Subjek nous memakai akhiran -ons.
Vous ___ ici depuis longtemps ? | habitez | habitons / habiter | Anda sudah lama tinggal di sini? | Subjek vous memakai akhiran -ez.
Tu ___ la télévision le soir ? | regardes | regarde / regardez | Kamu menonton televisi pada malam hari? | Subjek tu memakai akhiran -es.
Mes parents ___ dans un restaurant. | travaillent | travaille / travaillons | Orang tua saya bekerja di sebuah restoran. | Subjek jamak (ils/elles) memakai akhiran -ent yang tidak diucapkan.
? | Il mange une pomme. | Il manger une pomme. / Il manges une pomme. | Dia makan sebuah apel. | Kata kerja harus dikonjugasi; untuk il akhirannya -e, bukan infinitif.
? | J'écoute de la musique. | Je écoute de la musique. / J'écoutes de la musique. | Saya mendengarkan musik. | Je menjadi j' sebelum vokal, dan akhirannya -e tanpa s.`,

    "Negasi ne ... pas": `
Je ___ mange pas de viande. | ne | pas / non | Saya tidak makan daging. | Ne diletakkan sebelum kata kerja, pas sesudahnya.
Elle n'aime ___ le café. | pas | ne / non | Dia (pr) tidak suka kopi. | Pas diletakkan tepat setelah kata kerja.
Nous ___ pas à Paris. | n'habitons | ne habitons / habitons non | Kami tidak tinggal di Paris. | Ne menjadi n' sebelum kata kerja yang diawali vokal.
Il n'a pas ___ voiture. | de | des / du | Dia tidak punya mobil. | Setelah negasi, un/une/des/du berubah menjadi de.
? | Je ne comprends pas. | Je pas comprends. / Je ne pas comprends. | Saya tidak mengerti. | Ne dan pas mengapit kata kerja yang dikonjugasi.
? | Ils ne regardent pas la télé. | Ils ne regardent la télé pas. / Ils pas regardent la télé. | Mereka tidak menonton TV. | Pas langsung mengikuti kata kerja, sebelum objek.`,

    "Liaison: huruf akhir yang tiba-tiba dibaca": `
les enfants dibaca ___ | lé-zan-fan | lé-an-fan / lés-an-fan | anak-anak | S pada les dibaca z dan menyambung ke vokal kata berikutnya.
vous êtes dibaca ___ | vu-zèt | vu-èt / vus-èt | Anda adalah | S akhir vous dibaca z karena êtes diawali vokal.
deux heures dibaca ___ | deu-zeur | deu-eur / deuks-eur | dua jam | X pada deux dibaca z sebelum vokal atau h bisu.
ils ont dibaca ___ | il-zon | il-on / ils-on | mereka punya | S pada ils dibaca z; inilah yang membedakan ils ont dari ils sont.
les livres dibaca ___ | lé-livr | lé-zlivr / lés-livr | buku-buku | Kata berikutnya diawali konsonan, jadi s pada les tetap diam.
très utile dibaca ___ | tré-zu-til | tré-u-til / très-u-til | sangat berguna | S pada très dibaca z karena utile diawali vokal.`,

    "Umur dengan avoir: j'ai vingt ans": `
___ vingt-cinq ans. | J'ai | Je suis / Je ai | Saya berumur dua puluh lima tahun. | Umur dinyatakan dengan avoir, dan je menjadi j' sebelum ai.
Mon frère ___ douze ans. | a | est / as | Adik laki-laki saya berumur dua belas tahun. | Umur memakai avoir; untuk il/elle bentuknya a.
Nous ___ trente ans tous les deux. | avons | sommes / avez | Kami berdua berumur tiga puluh tahun. | Subjek nous memakai avons, bentuk dari avoir.
Ma grand-mère a quatre-vingts ___. | ans | années / âge | Nenek saya berumur delapan puluh tahun. | Setelah angka umur selalu dipakai kata ans.
? | Mes enfants ont huit et dix ans. | Mes enfants sont huit et dix ans. / Mes enfants ont huit et dix. | Anak-anak saya berumur delapan dan sepuluh tahun. | Umur memakai avoir (ils ont), dan kata ans tidak boleh dihilangkan.
? | Quel âge avez-vous ? | Quel âge êtes-vous ? / Combien âge avez-vous ? | Berapa umur Anda? | Pertanyaan umur juga memakai avoir dan kata tanya quel âge.`,

    "Kata milik: mon, ma, mes": `
___ mère est infirmière. | Ma | Mon / Mes | Ibu saya perawat. | Mère feminin tunggal, jadi memakai ma.
Paul aime beaucoup ___ sœur. | sa | son / ses | Paul sangat menyayangi saudara perempuannya. | Kata milik mengikuti benda yang dimiliki (sœur feminin), bukan pemiliknya.
Ce sont ___ grands-parents. | mes | mon / ma | Ini kakek-nenek saya. | Benda jamak memakai mes, apa pun gendernya.
Marie parle avec ___ frère. | son | sa / ses | Marie berbicara dengan saudara laki-lakinya. | Frère maskulin, jadi son meskipun pemiliknya perempuan.
? | Je te présente mon amie Julie. | Je te présente ma amie Julie. / Je te présente mes amie Julie. | Kenalkan, ini teman (pr) saya, Julie. | Sebelum kata feminin yang diawali vokal, ma diganti mon agar mudah diucapkan.
? | Tes parents habitent où ? | Ton parents habitent où ? / Ta parents habitent où ? | Orang tuamu tinggal di mana? | Parents jamak, jadi memakai tes.`,

    "Article partitif: du, de la, des": `
Le matin, je bois ___ café. | du | de la / des | Pagi hari saya minum kopi. | Café maskulin dan tidak dihitung, jadi memakai du.
Tu veux ___ ? | de l'eau | du eau / de la eau | Kamu mau air? | Sebelum kata yang diawali vokal, du dan de la menjadi de l'.
Pour le dessert, il y a ___ glace. | de la | du / de | Untuk hidangan penutup ada es krim. | Glace feminin, jadi memakai de la.
Je n'achète pas ___ viande. | de | de la / du | Saya tidak membeli daging. | Setelah negasi, du, de la, dan des berubah menjadi de.
? | Je mange du riz avec du poulet. | Je mange riz avec poulet. / Je mange de riz avec de poulet. | Saya makan nasi dengan ayam. | Makanan tak terhitung wajib memakai kata sandang partitif du.
? | Il mange beaucoup de légumes. | Il mange beaucoup légumes. / Il mange beaucoup du légumes. | Dia makan banyak sayur. | Setelah takaran seperti beaucoup atau un kilo cukup dipakai de.`,

    "Jam dan hari: il est … heures, le lundi": `
Quelle heure ___-il ? | est | a / fait | Jam berapa sekarang? | Pertanyaan jam memakai être yang dibalik: est-il.
Il est dix ___. | heures | heure / ans | Sekarang jam sepuluh. | Kata heures wajib disebut dan memakai -s untuk lebih dari satu jam.
Le cours commence ___ neuf heures. | à | en / de | Pelajarannya mulai jam sembilan. | Untuk menyebut pukul terjadinya sesuatu dipakai à.
___ dimanche, nous allons chez mes grands-parents. | Le | La / En | Setiap hari Minggu kami pergi ke rumah kakek-nenek saya. | Le + nama hari berarti setiap hari itu; nama hari maskulin.
? | Je travaille le mardi et le jeudi. | Je travaille la mardi et la jeudi. / Je travaille en mardi et en jeudi. | Saya bekerja setiap Selasa dan Kamis. | Nama hari maskulin; le + hari berarti setiap hari itu.
? | Il est une heure. | Il est une heures. / Il est un heure. | Sekarang jam satu. | Heure feminin, jadi une heure, tanpa -s karena hanya satu.`,

    "Gabungan à dan de dengan le: au, du": `
La pharmacie est en face ___ musée. | du | de le / de la | Apotek ada di seberang museum. | De + le melebur menjadi du; musée maskulin.
Nous allons ___ parc cet après-midi. | au | à le / à la | Kami pergi ke taman sore ini. | À + le melebur menjadi au.
Excusez-moi, pour aller ___ gare ? | à la | au / à le | Permisi, kalau mau ke stasiun lewat mana? | Gare feminin, dan à + la tidak melebur.
L'hôtel est près ___ magasins. | des | de les / du | Hotelnya dekat toko-toko. | De + les melebur menjadi des.
? | Le musée est au bout de la rue. | Le musée est à le bout de la rue. / Le musée est à la bout de la rue. | Museumnya ada di ujung jalan. | Bout maskulin, jadi à + le melebur menjadi au.
? | Allez tout droit jusqu'à l'église. | Allez tout droit jusqu'au l'église. / Allez tout droit jusqu'à le église. | Jalan lurus terus sampai gereja. | Sebelum vokal dipakai à l', tanpa peleburan.`,

    "Kata tunjuk: ce, cet, cette, ces": `
Combien coûte ___ chemise ? | cette | ce / cet | Berapa harga kemeja ini? | Chemise feminin, jadi memakai cette.
Je voudrais essayer ___ manteau. | ce | cette / cet | Saya mau mencoba mantel ini. | Manteau maskulin dan diawali konsonan, jadi ce.
___ article est en promotion. | Cet | Ce / Cette | Barang ini sedang diskon. | Article maskulin dan diawali vokal, jadi ce menjadi cet.
Combien coûtent ___ pommes ? | ces | ce / cette | Berapa harga apel-apel ini? | Kata benda jamak memakai ces untuk semua gender.
? | Je prends cet ordinateur. | Je prends ce ordinateur. / Je prends cette ordinateur. | Saya ambil komputer ini. | Ordinateur maskulin dan diawali vokal, jadi cet.
? | Ces lunettes sont chères. | Cettes lunettes sont chères. / Ce lunettes sont chères. | Kacamata ini mahal. | Bentuk jamak selalu ces; tidak ada bentuk cettes.`,

    "Kata kerja refleksif: je me lève": `
Tu ___ lèves à quelle heure ? | te | se / toi | Kamu bangun jam berapa? | Kata ganti refleksif mengikuti subjek: tu memakai te.
Mes enfants se ___ à neuf heures. | couchent | couche / coucher | Anak-anak saya tidur jam sembilan. | Setelah se, kata kerja tetap dikonjugasi: subjek jamak memakai -ent.
Nous nous ___ dans la salle de bains. | lavons | lave / lavez | Kami membersihkan diri di kamar mandi. | Kata kerjanya tetap dikonjugasi sesuai subjek: nous memakai -ons.
Il ___ Thomas. | s'appelle | se appelle / s'appelles | Namanya Thomas. | Se menjadi s' sebelum vokal, dan untuk il akhirannya -e.
? | Je m'habille avant le petit-déjeuner. | Je habille avant le petit-déjeuner. / Je se habille avant le petit-déjeuner. | Saya berpakaian sebelum sarapan. | Kata ganti refleksif untuk je adalah me, menjadi m' sebelum vokal.
? | Vous vous reposez le week-end ? | Vous se reposez le week-end ? / Vous reposez le week-end ? | Anda beristirahat pada akhir pekan? | Subjek vous memakai kata ganti refleksif vous, bukan se.`,

    "Suka dan ingin: aimer le …, vouloir + infinitif": `
J'adore ___ musique classique. | la | de la / du | Saya sangat suka musik klasik. | Setelah aimer atau adorer dipakai kata sandang tentu, bukan partitif.
Il aime ___ dans la mer. | nager | nage / nagé | Dia suka berenang di laut. | Kata kerja kedua setelah aimer tetap dalam bentuk infinitif.
Nous voulons ___ une promenade demain. | faire | faisons / fait | Kami ingin jalan-jalan besok. | Setelah vouloir, kata kerja berikutnya tetap infinitif.
Mon père ___ regarder le tennis à la télé. | aime | aimer / aimes | Ayah saya suka menonton tenis di TV. | Kata kerja pertama dikonjugasi sesuai subjek, yang kedua tetap infinitif.
? | Je n'aime pas les films d'horreur. | Je n'aime pas de films d'horreur. / Je n'aime pas des films d'horreur. | Saya tidak suka film horor. | Setelah aimer, kata sandang tentu tetap dipakai meski kalimatnya negatif.
? | Tu veux jouer aux cartes ? | Tu veux joues aux cartes ? / Tu veux à jouer aux cartes ? | Kamu mau main kartu? | Vouloir langsung diikuti infinitif tanpa preposisi.`,

    "Passé composé": `
Hier, ___ un film au cinéma. | j'ai vu | je suis vu / j'ai voir | Kemarin saya menonton film di bioskop. | Kebanyakan kata kerja memakai avoir + participe passé (voir menjadi vu).
Elle ___ partie à huit heures. | est | a / ai | Dia (pr) berangkat jam delapan. | Partir termasuk kata kerja gerak yang memakai être.
Nous sommes ___ en retard ce matin. | arrivés | arrivé / arriver | Kami datang terlambat pagi ini. | Dengan être, participe menyesuaikan subjek: nous jamak, jadi ditambah -s.
Ils ont ___ au restaurant samedi. | mangé | manger / mangent | Mereka makan di restoran hari Sabtu. | Setelah avoir dipakai participe passé (-é), bukan infinitif.
? | Je suis allé à la plage. | J'ai allé à la plage. / Je suis aller à la plage. | Saya (lk) pergi ke pantai. | Aller memakai être, dan participe-nya allé.
? | Tu as fini tes devoirs ? | Tu es fini tes devoirs ? / Tu as finir tes devoirs ? | Kamu sudah menyelesaikan PR-mu? | Finir memakai avoir, dan participe-nya fini.`,

    "Imparfait: kebiasaan dan latar cerita": `
Quand j'avais dix ans, je ___ à la piscine tous les mercredis. | allais | suis allé / vais | Waktu berumur sepuluh tahun, saya pergi ke kolam renang setiap hari Rabu. | Kebiasaan di masa lalu (tous les mercredis) memakai imparfait.
Hier soir, nous ___ un très bon film. | avons vu | voyions / voyons | Tadi malam kami menonton film yang sangat bagus. | Kejadian yang selesai pada waktu tertentu (hier soir) memakai passé composé.
Il ___ très froid quand nous sommes arrivés. | faisait | a fait / fait | Cuacanya sangat dingin ketika kami tiba. | Cuaca sebagai latar memakai imparfait; kedatangan yang terjadi sekali memakai passé composé.
Mes grands-parents ___ à la campagne. | habitaient | habitait / habitions | Kakek-nenek saya dulu tinggal di desa. | Untuk ils/elles, akhiran imparfait adalah -aient.
? | Avant, mon père fumait beaucoup. | Avant, mon père a fumé beaucoup. / Avant, mon père fumais beaucoup. | Dulu ayah saya banyak merokok. | Kebiasaan lama (avant) memakai imparfait; untuk il akhirannya -ait.
? | Je dormais quand le téléphone a sonné. | J'ai dormi quand le téléphone sonnait. / Je dormait quand le téléphone a sonné. | Saya sedang tidur ketika telepon berbunyi. | Kegiatan yang sedang berlangsung memakai imparfait (je dormais); kejadian yang menyela memakai passé composé (a sonné).`,

    "Masa depan: futur proche dan futur simple": `
Demain, je ___ voir ma tante. | vais | va / vas | Besok saya akan menjenguk bibi saya. | Futur proche: aller dikonjugasi sesuai subjek (je vais) + infinitif.
Ce soir, nous allons ___ des pâtes. | préparer | préparons / préparé | Malam ini kami akan memasak pasta. | Setelah aller, kata kerja berikutnya tetap infinitif.
L'été prochain, ils ___ au Canada. | voyageront | voyagerons / voyageras | Musim panas depan mereka akan bepergian ke Kanada. | Futur simple: infinitif + akhiran -ont untuk ils.
Je te ___ demain matin. | téléphonerai | téléphoneras / téléphonerons | Saya akan meneleponmu besok pagi. | Futur simple untuk je berakhiran -ai.
? | Il va pleuvoir cet après-midi. | Il va pleut cet après-midi. / Il vas pleuvoir cet après-midi. | Sore ini akan hujan. | Futur proche: il va + infinitif.
? | Nous finirons ce projet en mai. | Nous finirerons ce projet en mai. / Nous finirez ce projet en mai. | Kami akan menyelesaikan proyek ini pada bulan Mei. | Futur simple: infinitif finir + -ons, tanpa tambahan -er.`,

    "Perbandingan: plus … que": `
Paris est plus grand ___ Lyon. | que | de / comme | Paris lebih besar daripada Lyon. | Perbandingan memakai plus + sifat + que.
Ce film est ___ intéressant que le livre. | moins | peu / moins de | Film ini kurang menarik dibanding bukunya. | Untuk lebih rendah dipakai moins + sifat + que, tanpa de.
Ma sœur est ___ grande que moi. | aussi | autant / même | Kakak perempuan saya sama tinggi dengan saya. | Kesetaraan dengan kata sifat memakai aussi … que.
C'est le ___ gâteau de la boulangerie. | meilleur | plus bon / mieux | Ini kue terenak di toko roti itu. | Bon tidak beraturan: paling baik adalah le meilleur, bukan le plus bon.
? | Le métro est plus rapide que le bus. | Le métro est plus rapide de le bus. / Le métro est plus rapide comme le bus. | Metro lebih cepat daripada bus. | Benda pembanding diperkenalkan dengan que.
? | C'est la plus belle ville du pays. | C'est la ville plus belle du pays. / C'est la plus belle ville de le pays. | Ini kota terindah di negara ini. | Superlatif memakai la plus, dan de + le melebur menjadi du.`,

    "Subjonctif: setelah ungkapan keinginan, perasaan, dan keharusan": `
Il faut que tu ___ à l'heure demain. | sois | es / être | Kamu harus tepat waktu besok. | Setelah il faut que dipakai subjonctif: être menjadi sois.
Je veux que vous ___ la vérité. | disiez | dites / dire | Saya ingin Anda mengatakan yang sebenarnya. | Vouloir que dengan subjek berbeda menuntut subjonctif.
Bien qu'elle ___ malade, elle est venue au bureau. | soit | est / était | Meskipun sakit, dia tetap datang ke kantor. | Bien que selalu diikuti subjonctif.
Je parle lentement pour que tout le monde ___. | comprenne | comprend / comprendre | Saya berbicara pelan agar semua orang mengerti. | Pour que diikuti subjonctif bila subjeknya berbeda.
? | Je voudrais partir avant qu'il fasse nuit. | Je voudrais partir avant qu'il fait nuit. / Je voudrais partir avant qu'il faire nuit. | Saya ingin berangkat sebelum malam tiba. | Avant que diikuti subjonctif: faire menjadi fasse.
? | Je suis contente de pouvoir venir. | Je suis contente que je puisse venir. / Je suis contente que je peux venir. | Saya (pr) senang bisa datang. | Bila subjeknya sama, pakai de + infinitif, bukan que + subjonctif.`,

    "Kalimat pengandaian: si + imparfait / plus-que-parfait": `
Si ___ riche, j'achèterais une grande maison. | j'étais | je serais / je suis | Kalau saya kaya, saya akan membeli rumah besar. | Setelah si dipakai imparfait, lalu conditionnel di klausa utama.
S'il faisait beau, nous ___ à la plage. | irions | irons / allons | Kalau cuacanya cerah, kami akan pergi ke pantai. | Si + imparfait dipasangkan dengan conditionnel présent.
Si tu avais étudié, tu ___ l'examen. | aurais réussi | avais réussi / aurais réussir | Kalau kamu sudah belajar, kamu pasti sudah lulus ujian itu. | Si + plus-que-parfait dipasangkan dengan conditionnel passé.
Si nous ___ le temps, nous t'aiderions. | avions | aurions / avons | Kalau kami punya waktu, kami akan membantumu. | Setelah si tidak pernah dipakai conditionnel; pakai imparfait.
? | Si j'avais su, je serais venu. | Si j'aurais su, je serais venu. / Si j'ai su, je serais venu. | Seandainya saya tahu waktu itu, saya pasti sudah datang. | Masa lalu yang tidak terjadi: si + plus-que-parfait, bukan conditionnel.
? | Si j'étais toi, je lui parlerais. | Si je serais toi, je lui parlerais. / Si j'étais toi, je lui parle. | Kalau saya jadi kamu, saya akan bicara dengannya. | Si + imparfait, lalu conditionnel présent di klausa utama.`,

    "Pronoms relatifs composés: dont, lequel, auquel": `
C'est le film ___ tout le monde parle. | dont | que / qui | Itulah film yang dibicarakan semua orang. | Parler de: dont menggantikan de + kata benda.
Voici l'entreprise pour ___ je travaille. | laquelle | lequel / dont | Inilah perusahaan tempat saya bekerja. | Setelah preposisi pour dipakai lequel; entreprise feminin, jadi laquelle.
Le message ___ je n'ai pas encore répondu vient de mon patron. | auquel | à lequel / que | Pesan yang belum saya balas itu dari bos saya. | Répondre à: à + lequel melebur menjadi auquel. Untuk orang, penutur lebih sering memakai à qui.
Ce sont des vacances ___ je me souviens encore. | dont | que / auxquelles | Itu liburan yang masih saya ingat. | Se souvenir de: de + kata benda digantikan oleh dont.
? | La conférence à laquelle j'ai assisté était passionnante. | La conférence à lequel j'ai assisté était passionnante. / La conférence que j'ai assisté était passionnante. | Konferensi yang saya hadiri sangat menarik. | Assister à + kata benda feminin menjadi à laquelle.
? | J'ai perdu le stylo avec lequel j'écris. | J'ai perdu le stylo avec laquelle j'écris. / J'ai perdu le stylo avec que j'écris. | Saya kehilangan pulpen yang biasa saya pakai menulis. | Setelah preposisi dipakai lequel, bukan que; stylo maskulin, jadi bukan laquelle.`,

    "Discours indirect dan concordance des temps": `
Il a dit qu'il ___ malade. | était | soit / être | Dia bilang waktu itu dia sedang sakit. | Setelah kata kerja pengantar lampau, présent mundur menjadi imparfait.
Elle m'a demandé ___ j'avais faim. | si | que / est-ce que | Dia bertanya apakah saya lapar. | Pertanyaan ya/tidak dalam kalimat tak langsung diperkenalkan dengan si.
Ils ont promis qu'ils ___ le lendemain. | reviendraient | reviendront / reviennent | Mereka berjanji akan kembali keesokan harinya. | Futur dalam kalimat langsung menjadi conditionnel setelah pengantar lampau.
Tu m'as dit que tu ___ ton travail. | avais fini | aies fini / avoir fini | Kamu bilang kepadaku bahwa kamu sudah menyelesaikan pekerjaanmu. | Passé composé dalam kalimat langsung menjadi plus-que-parfait.
? | Il m'a demandé où j'habitais. | Il m'a demandé où est-ce que j'habitais. / Il m'a demandé où habitais-je. | Dia bertanya di mana saya tinggal. | Pertanyaan tak langsung memakai urutan biasa, tanpa inversi atau est-ce que.
? | Elle m'a demandé ce que je voulais. | Elle m'a demandé qu'est-ce que je voulais. / Elle m'a demandé quoi je voulais. | Dia bertanya apa yang saya inginkan. | Qu'est-ce que dalam pertanyaan langsung menjadi ce que dalam kalimat tak langsung.`,

    "Nominalisation dalam tulisan resmi": `
L'___ du nombre de touristes est impressionnante. | augmentation | augmenter / augmenté | Peningkatan jumlah wisatawan sangat mengesankan. | Gaya resmi memakai kata benda sebagai subjek: augmenter menjadi l'augmentation.
La ___ du gouvernement a surpris les citoyens. | décision | décider / décidé | Keputusan pemerintah mengejutkan warga. | Setelah kata sandang la dibutuhkan kata benda: décider menjadi la décision.
Le ministre a annoncé la ___ de trois nouvelles écoles. | construction | construire / construit | Menteri mengumumkan pembangunan tiga sekolah baru. | Construire dinominalkan menjadi la construction, diikuti de + objeknya.
La ___ de la loi est prévue pour janvier. | modification | modifier / modifiant | Perubahan undang-undang itu direncanakan pada bulan Januari. | Kata kerja -er sering dinominalkan dengan akhiran -tion: modifier menjadi modification.
? | La réduction des déchets est une priorité. | Le réduction des déchets est une priorité. / La réduire des déchets est une priorité. | Pengurangan sampah adalah prioritas. | Kata benda berakhiran -tion selalu feminin dan diikuti de + kata benda.
? | Ouverture d'un nouveau musée à Lyon | Ouvrir d'un nouveau musée à Lyon / Ouvert d'un nouveau musée à Lyon | Pembukaan museum baru di Lyon | Judul berita bergaya nominal: ouvrir menjadi ouverture.`,

    "Mise en relief: c'est … qui/que, ce qui … c'est": `
C'est mon frère ___ a cassé la fenêtre. | qui | que / dont | Adik laki-laki sayalah yang memecahkan jendela. | Unsur yang disorot adalah subjek kalimat, jadi dipakai qui.
C'est ce livre ___ je cherchais. | que | qui / dont | Buku inilah yang saya cari. | Unsur yang disorot adalah objek, jadi dipakai que.
___ m'inquiète, c'est son silence. | Ce qui | Ce que / Qu'est-ce qui | Yang membuat saya khawatir adalah diamnya dia. | Ce qui dipakai karena unsur itu menjadi subjek dari inquiéter.
Ce ___ j'aime ici, c'est le calme. | que | qui / dont | Yang saya suka di sini adalah ketenangannya. | Ce que dipakai karena unsur itu menjadi objek dari aimer.
? | C'est à toi que je parle. | C'est à toi qui je parle. / C'est toi que je parle. | Kamulah yang sedang saya ajak bicara. | Preposisi à tetap dipertahankan, lalu dipakai que.
? | Ce dont j'ai besoin, c'est de repos. | Ce que j'ai besoin, c'est de repos. / Ce qui j'ai besoin, c'est de repos. | Yang saya butuhkan adalah istirahat. | Avoir besoin de memerlukan dont, jadi ce dont.`,

    "Participe présent dan gérondif": `
Elle chante ___ cuisinant. | en | à / par | Dia bernyanyi sambil memasak. | Gérondif dibentuk dengan en + -ant untuk dua tindakan bersamaan.
On progresse en ___ régulièrement. | pratiquant | pratiquer / pratiqué | Kita maju dengan berlatih secara teratur. | Setelah en dipakai bentuk -ant, bukan infinitif.
Les étudiants ___ en France doivent avoir une assurance. | résidant | résident / en résidant | Mahasiswa yang tinggal di Prancis harus memiliki asuransi. | Participe présent tanpa en menggantikan klausa relatif qui résident.
___ fini ses études, il a trouvé un emploi. | Ayant | Avoir / Eu | Setelah menyelesaikan kuliahnya, dia mendapat pekerjaan. | Ayant + participe passé menyatakan tindakan yang selesai lebih dulu.
? | Je me suis coupé en préparant le dîner. | Je me suis coupé en préparer le dîner. / Je me suis coupé à préparant le dîner. | Saya teriris saat menyiapkan makan malam. | Gérondif en + bentuk -ant menyatakan waktu bersamaan.
? | Elle est entrée en souriant. | Elle est entrée en sourire. / Elle est entrée en souriante. | Dia (pr) masuk sambil tersenyum. | Gérondif tidak berubah mengikuti gender atau jumlah subjek.`,

    "Connecteurs logiques untuk argumentasi": `
___, ce restaurant est cher, mais la cuisine est excellente. | Certes | En revanche / Or | Memang restoran ini mahal, tetapi masakannya luar biasa. | Certes … mais mengakui satu hal sebelum membantahnya.
La ville est bruyante ; la campagne, ___, est calme. | en revanche | ainsi / certes | Kota itu bising; pedesaan, sebaliknya, tenang. | En revanche mempertentangkan dua hal.
Il dit qu'il n'était pas là. ___, plusieurs témoins l'ont vu. | Or | Ainsi / Certes | Dia bilang dia tidak ada di sana. Padahal, beberapa saksi melihatnya. | Or memperkenalkan fakta yang membantah pernyataan sebelumnya.
Les ventes ont augmenté ; ___, l'entreprise va embaucher. | ainsi | or / certes | Penjualan meningkat; dengan demikian, perusahaan akan merekrut karyawan. | Ainsi menyatakan akibat atau kesimpulan.
? | Ce projet est utile dans la mesure où il crée des emplois. | Ce projet est utile dans la mesure qu'il crée des emplois. / Ce projet est utile dans la mesure de il crée des emplois. | Proyek ini berguna sejauh ia menciptakan lapangan kerja. | Ungkapan tetapnya dans la mesure où, bukan que.
? | Le train est lent ; en revanche, il est confortable. | Le train est lent ; au revanche, il est confortable. / Le train est lent ; à revanche, il est confortable. | Keretanya lambat; sebaliknya, keretanya nyaman. | Ungkapan tetapnya en revanche, dengan preposisi en.`,

    "Passé simple dan register sastra": `
Le roi ___ en 1715. | mourut | mourit / mouru | Raja itu wafat pada tahun 1715. | Mourir punya passé simple tidak beraturan: il mourut.
Elle ___ la lettre et se mit à pleurer. | lut | lisa / lisit | Dia membaca surat itu lalu mulai menangis. | Lire tidak beraturan: passé simple il/elle lut.
Ils ___ la ville à l'aube. | quittèrent | quittirent / quittâmes | Mereka meninggalkan kota itu saat fajar. | Kata kerja -er: passé simple ils/elles berakhiran -èrent.
Soudain, il ___ un bruit étrange. | entendit | entenda / entendut | Tiba-tiba dia mendengar suara aneh. | Kata kerja -re seperti entendre: passé simple il berakhiran -it.
? | Napoléon fut sacré empereur en 1804. | Napoléon fût sacré empereur en 1804. / Napoléon eut sacré empereur en 1804. | Napoleon dinobatkan menjadi kaisar pada tahun 1804. | Passé simple être adalah il fut, tanpa sirkumfleks; fût adalah subjonctif imparfait.
? | Nous arrivâmes enfin au village. | Nous arrivèmes enfin au village. / Nous arrivîmes enfin au village. | Akhirnya kami tiba di desa itu. | Kata kerja -er: passé simple nous berakhiran -âmes.`,

    "Lettre administrative: rumus surat resmi": `
J'ai l'honneur de vous ___ ma candidature au poste de comptable. | adresser | adresse / adressant | Dengan hormat, saya mengajukan lamaran untuk posisi akuntan. | Setelah j'ai l'honneur de, kata kerja dalam bentuk infinitif.
Je vous saurais ___ de bien vouloir me rappeler. | gré | grès / grâce | Saya akan sangat berterima kasih bila Anda berkenan menelepon saya kembali. | Rumus tetapnya savoir gré à quelqu'un de: je vous saurais gré de.
___ agréer, Madame, l'expression de mes salutations distinguées. | Veuillez | Voulez / Veuillent | Terimalah, Ibu, salam hormat saya. | Penutup resmi memakai bentuk perintah sopan veuillez.
Je vous prie de bien vouloir ___ ma demande. | examiner | examinez / examinant | Saya mohon Anda berkenan mempertimbangkan permohonan saya. | Bien vouloir selalu diikuti infinitif.
? | Je vous remercie par avance de votre compréhension. | Je te remercie par avance de ta compréhension. / Merci d'avance pour ta compréhension, bisous. | Atas pengertian Anda, saya ucapkan terima kasih sebelumnya (surat resmi). | Surat resmi selalu memakai vous dan rumus terima kasih yang lengkap.
? | Je vous serais reconnaissant de m'envoyer ce document. | Je vous serais reconnaissant de m'envoie ce document. / Je vous serais reconnaissant que m'envoyer ce document. | Saya akan berterima kasih bila Anda mengirimkan dokumen itu kepada saya. | Je vous serais reconnaissant de diikuti infinitif.`,

    "Ne explétif dan nuansa gaya tinggi": `
Fermez la fenêtre avant qu'il ___ pleuve. | ne | pas / ne pas | Tutup jendelanya sebelum hujan. | Dalam gaya resmi, avant que boleh diikuti ne tanpa makna negatif.
J'ai peur qu'elle ne ___ malade. | tombe | tombera / tomber | Saya khawatir dia (pr) akan jatuh sakit. | Avoir peur que menuntut subjonctif; ne di sini bukan penyangkalan.
Il est plus intelligent qu'il ___ paraît. | ne le | ne pas / le ne | Dia lebih cerdas daripada kelihatannya. | Dalam perbandingan bergaya tinggi, ne explétif diletakkan sebelum le dan kata kerja.
Nous partirons à moins qu'il ___ neige. | ne | pas / non | Kami akan berangkat kecuali turun salju. | À moins que dalam gaya resmi diikuti ne explétif dan subjonctif.
? | Évitez de sortir avant que la tempête ne soit passée. | Évitez de sortir avant que la tempête n'est passée. / Évitez de sortir avant que la tempête ne soit pas passée. | Hindari keluar sebelum badai berlalu. | Ne explétif tidak memakai pas, dan avant que menuntut subjonctif.
? | Je crains qu'il ne vienne pas. | Je crains qu'il ne vient pas. / Je crains qu'il vienne ne pas. | Saya khawatir dia tidak akan datang. | Untuk makna negatif sungguhan tetap dipakai ne … pas; craindre que menuntut subjonctif.`,

    "Expressions idiomatiques": `
Elle m'a posé un ___ : je l'ai attendue une heure. | lapin | chat / lièvre | Dia tidak datang ke janji kami: saya menunggunya satu jam. | Idiom poser un lapin berarti tidak datang ke janji.
Depuis son départ, j'ai le ___. | cafard | lapin / poisson | Sejak dia pergi, saya murung. | Idiom avoir le cafard berarti sedang murung atau sedih.
Ce sac coûte les yeux de la ___. | tête | main / poche | Tas ini mahal sekali. | Idiom coûter les yeux de la tête berarti sangat mahal.
Personne ne lui a demandé son avis, mais il a mis son grain de ___. | sel | sucre / poivre | Tak ada yang meminta pendapatnya, tetapi dia ikut berkomentar. | Idiom mettre son grain de sel berarti ikut campur memberi komentar.
? | J'ai le cafard ce matin. | Je suis le cafard ce matin. / J'ai la cafard ce matin. | Pagi ini saya sedang murung. | Idiomnya memakai avoir dan kata maskulin le cafard.
? | Arrête de mettre ton grain de sel ! | Arrête de poser ton grain de sel ! / Arrête de mettre ton grain du sel ! | Berhentilah ikut campur berkomentar! | Idiomnya memakai mettre dan grain de sel tanpa kata sandang.`,
  },
};

export default data;
