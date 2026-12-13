import type { DrillFile } from "./parse";

/** Topik tambahan A1–A2 dan latihan tata bahasa bahasa Rusia. */
const data: DrillFile = {
  topics: [
    {
      unit: "angka",
      title: "Angka dan kasus: 2 часа, 5 часов",
      body: "Setelah angka, bentuk kata benda berubah: 1 memakai bentuk dasar, 2–4 memakai genitif tunggal, dan 5 ke atas memakai genitif jamak. Bahasa Indonesia tidak mengubah kata benda setelah angka, jadi pola ini perlu dihafal. Yang menentukan adalah angka terakhir, tetapi 11–14 selalu memakai genitif jamak.",
      examples: `
У меня один брат. | u menya odin brat. | Saya punya satu saudara laki-laki.
Сейчас три часа. | seychas tri chasa. | Sekarang jam tiga.
Это стоит пять рублей. | eto stoit pyat' rubley. | Ini harganya lima rubel.`,
    },
    {
      unit: "keluarga",
      title: "Punya: у меня есть",
      body: "Untuk 'punya', bahasa Rusia biasanya tidak memakai kata kerja, tetapi у + pemilik dalam genitif + есть: у меня есть, у тебя есть, у неё есть. Kalimat Я имею брата memang ada, tetapi terdengar kaku. Untuk 'tidak punya', ganti есть dengan нет dan ubah bendanya ke genitif: у меня нет брата.",
      examples: `
У меня есть сестра. | u menya yest' sestra. | Saya punya saudara perempuan.
У него есть дети? | u nego yest' deti? | Apakah dia punya anak?
У нас нет машины. | u nas net mashiny. | Kami tidak punya mobil.`,
    },
    {
      unit: "makan",
      title: "Objek langsung: akusatif -у/-ю",
      body: "Kata benda yang menjadi objek langsung masuk kasus akusatif: feminin -а menjadi -у dan -я menjadi -ю, sedangkan maskulin dan netral benda mati tidak berubah. Bahasa Indonesia tidak mengubah objek, sehingga pelajar sering lupa mengganti akhiran saat memesan makanan. Jebakannya: maskulin yang merujuk orang atau hewan ikut berubah menjadi -а, misalnya Я вижу брата.",
      examples: `
Я пью воду. | ya p'yu vodu. | Saya minum air.
Мы едим рыбу и рис. | my yedim rybu i ris. | Kami makan ikan dan nasi.
Дайте, пожалуйста, курицу. | dayte, pozhaluysta, kuritsu. | Tolong berikan ayamnya.`,
    },
    {
      unit: "arah",
      title: "Ke mana dan di mana: в школу, в школе",
      body: "Bahasa Rusia membedakan где (di mana) dan куда (ke mana). Untuk tempat, в/на diikuti kasus lokatif (в школе), sedangkan untuk tujuan diikuti kasus akusatif (в школу). Dalam bahasa Indonesia cukup mengganti 'di' dengan 'ke', tetapi di sini akhiran kata bendanya yang berubah, dan где tidak boleh dipakai untuk 'ke mana'.",
      examples: `
Где ты? Я на работе. | gde ty? ya na rabote. | Kamu di mana? Saya di tempat kerja.
Куда ты идёшь? В магазин. | kuda ty idyosh'? v magazin. | Kamu mau ke mana? Ke toko.
Мы едем на вокзал. | my yedem na vokzal. | Kami sedang menuju stasiun.`,
    },
    {
      unit: "transportasi",
      title: "Pergi: идти dan ехать",
      body: "Bahasa Rusia punya dua kata kerja untuk 'pergi': идти untuk berjalan kaki dan ехать untuk naik kendaraan. Kendaraannya disebut dengan на + lokatif: на автобусе, на поезде. Jebakan umum: memakai идти untuk perjalanan ke kota lain, padahal perjalanan dengan kendaraan selalu memakai ехать (я еду, ты едешь).",
      examples: `
Я иду в парк пешком. | ya idu v park peshkom. | Saya berjalan kaki ke taman.
Мы едем в Москву на поезде. | my yedem v Moskvu na poyezde. | Kami pergi ke Moskwa naik kereta.
Ты едешь на автобусе? | ty yedesh' na avtobuse? | Kamu naik bus?`,
    },
    {
      unit: "kegiatan",
      title: "Kata kerja kala kini: читаю, говорю",
      body: "Kata kerja kala kini berubah menurut subjek. Kelompok pertama (читать) berakhiran -ю, -ешь, -ет, -ем, -ете, -ют, sedangkan kelompok kedua (говорить) berakhiran -ю, -ишь, -ит, -им, -ите, -ят. Karena bahasa Indonesia tidak mengubah kata kerja, pelajar sering memakai infinitif seperti я читать. Bentuk ini juga dipakai untuk kebiasaan: Я каждый день работаю.",
      examples: `
Я читаю книгу. | ya chitayu knigu. | Saya membaca buku.
Ты говоришь по-русски? | ty govorish' po-russki? | Kamu bisa berbahasa Rusia?
Они работают каждый день. | oni rabotayut kazhdyy den'. | Mereka bekerja setiap hari.`,
    },
    {
      unit: "hobi",
      title: "Suka: мне нравится dan я люблю",
      body: "Untuk 'suka', bahasa Rusia sering memakai нравиться dengan susunan terbalik: yang menyukai dalam kasus datif (мне, тебе), dan yang disukai menjadi subjek. Karena itu kata kerjanya mengikuti benda yang disukai: мне нравится фильм, tetapi мне нравятся фильмы. Untuk kegemaran dipakai я люблю + akusatif atau infinitif. Jebakan umum: menulis я нравится karena menerjemahkan 'saya suka' kata per kata.",
      examples: `
Мне нравится этот город. | mne nravitsya etot gorod. | Saya suka kota ini.
Ей нравятся цветы. | yey nravyatsya tsvety. | Dia (pr) suka bunga.
Я люблю играть в футбол. | ya lyublyu igrat' v futbol. | Saya suka bermain sepak bola.`,
    },
    {
      unit: "belanja",
      title: "Kata tunjuk: этот, эта, это, эти",
      body: "Kata 'ini' di depan kata benda mengikuti gender dan jumlah: этот (maskulin), эта (feminin), это (netral), эти (jamak). Bedakan dengan это yang berdiri sendiri sebagai 'ini (adalah)': Это сумка berarti 'Ini tas', sedangkan Эта сумка дорогая berarti 'Tas ini mahal'. Untuk 'itu' polanya sama: тот, та, то, те.",
      examples: `
Сколько стоит эта сумка? | skol'ko stoit eta sumka? | Berapa harga tas ini?
Этот хлеб свежий? | etot khleb svezhiy? | Apakah roti ini segar?
Эти яблоки очень дешёвые. | eti yabloki ochen' deshyovyye. | Apel-apel ini sangat murah.`,
    },
  ],
  drills: {
    "Tanpa 'adalah' dan tanpa artikel": `
___ моя сестра. | Это {eto} | Есть {yest'} / Это есть {eto yest'} | Ini saudara perempuan saya. | Untuk 'ini adalah …' cukup это; 'adalah' tidak diucapkan di masa kini. | eto moya sestra.
Вчера мама ___ дома. | была {byla} | есть {yest'} / будет {budet} | Kemarin ibu ada di rumah. | Di masa lampau 'ada/adalah' muncul sebagai был/была; hanya di masa kini kata ini hilang. | vchera mama byla doma.
Завтра я ___ на работе. | буду {budu} | есть {yest'} / был {byl} | Besok saya akan berada di tempat kerja. | Di masa depan 'berada' muncul lagi sebagai буду; masa kini saja yang tanpa kata kerja. | zavtra ya budu na rabote.
Он ___ студент, он учитель. | не {ne} | нет {net} / не есть {ne yest'} | Dia bukan pelajar, dia guru. | 'Bukan' di depan kata benda cukup не; нет berarti 'tidak ada' atau jawaban 'tidak'. | on ne student, on uchitel'.
? | Мой папа врач. {moy papa vrach.} | Мой папа есть врач. {moy papa yest' vrach.} / Мой папа один врач. {moy papa odin vrach.} | Ayah saya dokter. | Tidak ada 'adalah' dan tidak ada artikel 'seorang'; один berarti angka satu. | moy papa vrach.
? | Мой брат сейчас дома. {moy brat seychas doma.} | Мой брат сейчас есть дома. {moy brat seychas yest' doma.} / Мой брат сейчас был дома. {moy brat seychas byl doma.} | Saudara laki-laki saya sekarang di rumah. | Keterangan tempat di masa kini juga tanpa kata kerja; был hanya untuk masa lampau. | moy brat seychas doma.`,

    "Tiga gender dari akhiran kata": `
Это ___ мама. | моя {moya} | мой {moy} / моё {moyo} | Ini ibu saya. | Мама berakhiran -а, jadi feminin; kata 'saya' ikut menjadi моя. | eto moya mama.
Это ___ письмо. | моё {moyo} | мой {moy} / моя {moya} | Ini surat saya. | Письмо berakhiran -о, jadi netral dan memakai моё. | eto moyo pis'mo.
Где мой паспорт? ___ в сумке. | Он {on} | Она {ona} / Оно {ono} | Di mana paspor saya? Paspornya di dalam tas. | Паспорт berakhiran konsonan, jadi maskulin; benda mati maskulin pun dirujuk dengan он. | gde moy pasport? on v sumke.
Это ___ машина. | новая {novaya} | новый {novyy} / новое {novoye} | Ini mobil baru. | Машина berakhiran -а (feminin), jadi kata sifatnya berakhiran -ая. | eto novaya mashina.
? | Моя комната большая. {moya komnata bol'shaya.} | Мой комната большой. {moy komnata bol'shoy.} / Моё комната большое. {moyo komnata bol'shoye.} | Kamar saya besar. | Комната feminin (-а), jadi kata ganti milik dan kata sifatnya ikut bentuk feminin. | moya komnata bol'shaya.
? | Мой папа добрый. {moy papa dobryy.} | Моя папа добрая. {moya papa dobraya.} / Моё папа доброе. {moyo papa dobroye.} | Ayah saya baik hati. | Папа berakhiran -а, tetapi maskulin karena merujuk laki-laki; arti kata mengalahkan akhiran. | moy papa dobryy.`,

    "Kasus: akhiran berubah menurut fungsi": `
Сестра работает в ___. | школе {shkole} | школа {shkola} / школу {shkolu} | Saudara perempuan saya bekerja di sekolah. | Setelah в yang berarti 'di', kata benda masuk kasus lokatif: -а menjadi -е. | sestra rabotayet v shkole.
Книга на ___. | столе {stole} | стол {stol} / стола {stola} | Bukunya ada di atas meja. | Setelah на yang berarti 'di atas', kata benda maskulin mendapat akhiran -е. | kniga na stole.
Мы обедаем в ___. | ресторане {restorane} | ресторан {restoran} / ресторана {restorana} | Kami makan siang di restoran. | Tempat terjadinya kegiatan memakai lokatif: ресторан menjadi ресторане. | my obedayem v restorane.
Это машина ___. | папы {papy} | папа {papa} / папе {pape} | Ini mobil ayah. | Pemilik masuk kasus genitif dan diletakkan setelah bendanya: папа menjadi папы. | eto mashina papy.
? | Я живу в Индонезии. {ya zhivu v Indonezii.} | Я живу в Индонезия. {ya zhivu v Indoneziya.} / Я живу в Индонезие. {ya zhivu v Indoneziye.} | Saya tinggal di Indonesia. | Kata berakhiran -ия berubah menjadi -ии dalam lokatif, bukan -ие. | ya zhivu v Indonezii.
? | Ключи в сумке. {klyuchi v sumke.} | Ключи в сумка. {klyuchi v sumka.} / Ключи в сумки. {klyuchi v sumki.} | Kuncinya ada di dalam tas. | Lokasi setelah в memakai lokatif -е; bentuk dasar atau genitif tidak dipakai di sini. | klyuchi v sumke.`,

    "Tekanan suku kata mengubah bunyi": `
Это ___. | соба́ка {sabáka} | со́бака {sóbaka} / собака́ {sabaká} | Ini anjing. | Tekanan собака ada di suku kedua; о di suku pertama tanpa tekanan dibaca 'a'. | éta sabáka.
У меня болит ___. | голова́ {galavá} | голо́ва {galóva} / го́лова {gólava} | Kepala saya sakit. | Tekanan голова ada di suku terakhir, jadi kedua о sebelumnya dibaca 'a'. | u minyá balít galavá.
___, мама! | Спаси́бо {spasíba} | Спа́сибо {spásiba} / Спасибо́ {spasibó} | Terima kasih, Ma! | Tekanan спасибо ada di suku tengah; о di akhir tanpa tekanan dibaca 'a'. | spasíba, máma!
Какая хорошая ___! | пого́да {pagóda} | по́года {pógada} / погода́ {pagadá} | Cuacanya bagus sekali! | Tekanan погода ada di suku kedua; о lain yang tanpa tekanan dibaca 'a'. | kakáya kharóshaya pagóda!
? | Это моя ко́мната. {éta mayá kómnata.} | Это моя комна́та. {éta mayá kamnáta.} / Это моя комната́. {éta mayá kamnatá.} | Ini kamar saya. | Tekanan комната di suku pertama; jangan otomatis menekan suku kedua dari belakang seperti kebiasaan Indonesia. | éta mayá kómnata.
? | Где ба́бушка? {gde bábushka?} | Где бабу́шка? {gde babúshka?} / Где бабушка́? {gde babushká?} | Nenek di mana? | Tekanan бабушка di suku pertama; menekan suku kedua dari belakang adalah salah umum. | gde bábushka?`,

    "Angka dan kasus: 2 часа, 5 часов": `
Сейчас два ___. | часа {chasa} | час {chas} / часов {chasov} | Sekarang jam dua. | Setelah 2, 3, dan 4 kata benda memakai genitif tunggal: час menjadi часа. | seychas dva chasa.
Билет стоит сто ___. | рублей {rubley} | рубль {rubl'} / рубля {rublya} | Tiketnya seharga seratus rubel. | Setelah 5 ke atas, termasuk 100, kata benda memakai genitif jamak. | bilet stoit sto rubley.
Мне двадцать один ___. | год {god} | года {goda} / лет {let} | Umur saya dua puluh satu tahun. | Angka yang berakhir dengan 1 (kecuali 11) memakai bentuk dasar tunggal: двадцать один год. | mne dvadtsat' odin god.
В группе одиннадцать ___. | студентов {studentov} | студент {student} / студента {studenta} | Di kelompok itu ada sebelas mahasiswa. | 11–14 selalu memakai genitif jamak walaupun angka terakhirnya 1–4. | v gruppe odinnadtsat' studentov.
? | У нас три комнаты. {u nas tri komnaty.} | У нас три комнат. {u nas tri komnat.} / У нас три комната. {u nas tri komnata.} | Kami punya tiga kamar. | Setelah 3, kata feminin memakai genitif tunggal berakhiran -ы. | u nas tri komnaty.
? | Мне пятнадцать лет. {mne pyatnadtsat' let.} | Мне пятнадцать годов. {mne pyatnadtsat' godov.} / Мне пятнадцать года. {mne pyatnadtsat' goda.} | Umur saya lima belas tahun. | Untuk umur 5 tahun ke atas dipakai лет, bukan годов. | mne pyatnadtsat' let.`,

    "Punya: у меня есть": `
У ___ есть старший брат. | меня {menya} | я {ya} / мне {mne} | Saya punya kakak laki-laki. | Setelah у kata ganti masuk genitif: я menjadi меня. | u menya yest' starshiy brat.
У бабушки ___ собаки. | нет {net} | не {ne} / есть не {yest' ne} | Nenek tidak punya anjing. | 'Tidak punya' memakai нет, bukan не, dan bendanya masuk genitif: собака menjadi собаки. | u babushki net sobaki.
У моего друга нет ___. | телефона {telefona} | телефон {telefon} / телефону {telefonu} | Teman saya tidak punya telepon. | Setelah нет benda yang tidak dimiliki selalu dalam genitif. | u moyego druga net telefona.
У ___ есть муж и сын. | неё {neyo} | она {ona} / её {yeyo} | Dia (pr) punya suami dan seorang anak laki-laki. | Setelah preposisi, его/её/их mendapat н- di depan: у него, у неё, у них. | u neyo yest' muzh i syn.
? | У тебя есть кошка? {u tebya yest' koshka?} | У ты есть кошка? {u ty yest' koshka?} / Ты есть кошка? {ty yest' koshka?} | Kamu punya kucing? | Pemilik dinyatakan dengan у + genitif (тебя); ты есть adalah terjemahan kata per kata. | u tebya yest' koshka?
? | У моей сестры есть дети. {u moyey sestry yest' deti.} | Моя сестра имеет дети. {moya sestra imeyet deti.} / У моя сестра есть дети. {u moya sestra yest' deti.} | Saudara perempuan saya punya anak. | Pemilik setelah у berubah ke genitif, termasuk kata gantinya: моя сестра menjadi моей сестры. | u moyey sestry yest' deti.`,

    "Objek langsung: akusatif -у/-ю": `
Мама покупает ___. | рыбу {rybu} | рыба {ryba} / рыбой {ryboy} | Ibu membeli ikan. | Objek feminin berakhiran -а berubah menjadi -у dalam kasus akusatif. | mama pokupayet rybu.
Я возьму ___ и чай. | котлету {kotletu} | котлета {kotleta} / котлетой {kotletoy} | Saya pesan kotlet dan teh. | Objek feminin -а menjadi -у; чай maskulin benda mati, jadi tetap. | ya voz'mu kotletu i chay.
Сын любит ___. | кашу {kashu} | каша {kasha} / кашей {kashey} | Anak laki-laki saya suka bubur. | Каша menjadi objek, jadi akhiran -а berganti -у. | syn lyubit kashu.
Принесите, пожалуйста, ___. | счёт {schyot} | счёта {schyota} / счёту {schyotu} | Tolong bawakan tagihannya. | Maskulin benda mati tidak berubah dalam akusatif: счёт tetap счёт. | prinesite, pozhaluysta, schyot.
? | В кафе я вижу Антона. {v kafe ya vizhu Antona.} | В кафе я вижу Антон. {v kafe ya vizhu Anton.} / В кафе я вижу Антону. {v kafe ya vizhu Antonu.} | Di kafe saya melihat Anton. | Maskulin bernyawa (orang, hewan) dalam akusatif berakhiran -а, sama seperti genitif. | v kafe ya vizhu Antona.
? | Мы заказали пиццу и салат. {my zakazali pitstsu i salat.} | Мы заказали пицца и салат. {my zakazali pitstsa i salat.} / Мы заказали пиццу и салата. {my zakazali pitstsu i salata.} | Kami memesan piza dan salad. | Пицца (feminin) menjadi пиццу, sedangkan салат (maskulin benda mati) tetap. | my zakazali pitstsu i salat.`,

    "Ke mana dan di mana: в школу, в школе": `
___ ты идёшь? | Куда {kuda} | Где {gde} / Откуда {otkuda} | Kamu mau pergi ke mana? | Untuk arah tujuan dipakai куда; где hanya berarti 'di mana'. | kuda ty idyosh'?
Завтра я иду в ___. | школу {shkolu} | школе {shkole} / школа {shkola} | Besok saya pergi ke sekolah. | Tujuan setelah в memakai akusatif: -а menjadi -у. | zavtra ya idu v shkolu.
Мама сейчас на ___. | работе {rabote} | работу {rabotu} / работа {rabota} | Ibu sekarang sedang di tempat kerja. | Lokasi (где) setelah на memakai lokatif berakhiran -е. | mama seychas na rabote.
Вечером мы идём в ___. | театр {teatr} | театре {teatre} / театра {teatra} | Nanti malam kami pergi ke teater. | Akusatif maskulin benda mati sama dengan bentuk dasar, jadi в театр untuk tujuan. | vecherom my idyom v teatr.
? | Я положил ключи в сумку. {ya polozhil klyuchi v sumku.} | Я положил ключи в сумке. {ya polozhil klyuchi v sumke.} / Я положил ключи на сумка. {ya polozhil klyuchi na sumka.} | Saya (lk) memasukkan kunci ke dalam tas. | Menaruh sesuatu ke suatu tempat adalah gerak menuju tujuan, jadi akusatif в сумку. | ya polozhil klyuchi v sumku.
? | Мы гуляем в парке. {my gulyayem v parke.} | Мы гуляем в парк. {my gulyayem v park.} / Мы гуляем на парке. {my gulyayem na parke.} | Kami berjalan-jalan di taman. | Гулять adalah kegiatan di suatu tempat, bukan arah, jadi lokatif в парке. | my gulyayem v parke.`,

    "Pergi: идти dan ехать": `
Сегодня я ___ к бабушке на такси. | еду {yedu} | иду {idu} / ехаю {yekhayu} | Hari ini saya pergi ke rumah nenek naik taksi. | Naik kendaraan memakai ехать, dan bentuk untuk я adalah еду, bukan ехаю. | segodnya ya yedu k babushke na taksi.
Магазин рядом, я ___ пешком. | иду {idu} | еду {yedu} / идёт {idyot} | Tokonya dekat, saya jalan kaki. | Berjalan kaki memakai идти; untuk я bentuknya иду. | magazin ryadom, ya idu peshkom.
Папа едет на работу на ___. | машине {mashine} | машину {mashinu} / машина {mashina} | Ayah pergi ke kantor naik mobil. | Kendaraan yang dinaiki disebut dengan на + lokatif: на машине. | papa yedet na rabotu na mashine.
Дети ___ в школу на автобусе. | едут {yedut} | идут {idut} / едет {yedet} | Anak-anak pergi ke sekolah naik bus. | Naik bus berarti ехать; subjek jamak memakai едут. | deti yedut v shkolu na avtobuse.
? | Мы едем на метро. {my yedem na metro.} | Мы идём на метро. {my idyom na metro.} / Мы едем метром. {my yedem metrom.} | Kami sedang naik metro. | Naik kendaraan memakai ехать + на; идём на метро berarti berjalan menuju metro. | my yedem na metro.
? | Я еду в Казань на поезде. {ya yedu v Kazan' na poyezde.} | Я иду в Казань на поезде. {ya idu v Kazan' na poyezde.} / Я еду в Казань на поезд. {ya yedu v Kazan' na poyezd.} | Saya pergi ke Kazan naik kereta. | Perjalanan ke kota lain dengan kendaraan memakai ехать, dan kendaraannya dalam lokatif. | ya yedu v Kazan' na poyezde.`,

    "Kata kerja kala kini: читаю, говорю": `
Мы ___ русский язык. | изучаем {izuchayem} | изучаю {izuchayu} / изучать {izuchat'} | Kami belajar bahasa Rusia. | Subjek мы memakai akhiran -ем pada kelompok pertama. | my izuchayem russkiy yazyk.
Ты часто ___ маме? | звонишь {zvonish'} | звонит {zvonit} / звонить {zvonit'} | Kamu sering menelepon ibu? | Звонить masuk kelompok kedua; ты memakai akhiran -ишь. | ty chasto zvonish' mame?
Что вы ___ по вечерам? | делаете {delayete} | делаешь {delayesh'} / делают {delayut} | Apa yang kalian lakukan setiap malam? | Subjek вы memakai akhiran -ете; -ешь untuk ты dan -ют untuk они. | chto vy delayete po vecheram?
Мои родители ___ в Казани. | живут {zhivut} | живёт {zhivyot} / живём {zhivyom} | Orang tua saya tinggal di Kazan. | Subjek jamak (они) memakai akhiran -ут/-ют. | moi roditeli zhivut v Kazani.
? | Сестра говорит по-английски. {sestra govorit po-angliyski.} | Сестра говорить по-английски. {sestra govorit' po-angliyski.} / Сестра говорет по-английски. {sestra govoret po-angliyski.} | Saudara perempuan saya bisa berbahasa Inggris. | Kata kerja harus dikonjugasi; говорить masuk kelompok kedua, jadi она говорит. | sestra govorit po-angliyski.
? | Каждое утро я пью кофе. {kazhdoye utro ya p'yu kofe.} | Каждое утро я пить кофе. {kazhdoye utro ya pit' kofe.} / Каждое утро я пьёт кофе. {kazhdoye utro ya p'yot kofe.} | Setiap pagi saya minum kopi. | Kebiasaan memakai kala kini; untuk я bentuknya пью, bukan infinitif. | kazhdoye utro ya p'yu kofe.`,

    "Suka: мне нравится dan я люблю": `
___ нравится музыка. | Мне {mne} | Я {ya} / Меня {menya} | Saya suka musik. | Orang yang menyukai memakai datif: я menjadi мне. | mne nravitsya muzyka.
Мне ___ русские песни. | нравятся {nravyatsya} | нравится {nravitsya} / нравлюсь {nravlyus'} | Saya suka lagu-lagu Rusia. | Нравиться mengikuti benda yang disukai; песни jamak, jadi нравятся. | mne nravyatsya russkiye pesni.
Брат ___ играть в шахматы. | любит {lyubit} | любят {lyubyat} / люблю {lyublyu} | Saudara laki-laki saya suka bermain catur. | Любить + infinitif untuk kegemaran; subjek он memakai любит. | brat lyubit igrat' v shakhmaty.
___ нравится этот фильм? | Тебе {tebe} | Ты {ty} / Тебя {tebya} | Kamu suka film ini? | Penyuka selalu datif: ты menjadi тебе. | tebe nravitsya etot fil'm?
? | Анне нравится рисовать. {Anne nravitsya risovat'.} | Анна нравится рисовать. {Anna nravitsya risovat'.} / Анну нравится рисовать. {Annu nravitsya risovat'.} | Anna suka menggambar. | Penyuka masuk datif: Анна menjadi Анне. | Anne nravitsya risovat'.
? | Я люблю читать. {ya lyublyu chitat'.} | Я люблю читаю. {ya lyublyu chitayu.} / Мне люблю читать. {mne lyublyu chitat'.} | Saya suka membaca. | Люблю memakai subjek я (nominatif), dan kata kerja kedua tetap infinitif. | ya lyublyu chitat'.`,

    "Kata tunjuk: этот, эта, это, эти": `
Сколько стоит ___ шарф? | этот {etot} | эта {eta} / это {eto} | Berapa harga syal ini? | Шарф maskulin (berakhiran konsonan), jadi kata tunjuknya этот. | skol'ko stoit etot sharf?
Я возьму ___ рубашку. | эту {etu} | эта {eta} / этот {etot} | Saya ambil kemeja ini. | Kata tunjuk ikut kasus kata bendanya: objek feminin рубашку memakai эту. | ya voz'mu etu rubashku.
___ платье слишком дорогое. | Это {eto} | Этот {etot} / Эта {eta} | Gaun ini terlalu mahal. | Платье netral (berakhiran -е), jadi kata tunjuknya это. | eto plat'ye slishkom dorogoye.
Сколько стоят ___ туфли? | эти {eti} | этот {etot} / эта {eta} | Berapa harga sepatu ini? | Туфли jamak, jadi эти; kata kerjanya juga jamak: стоят. | skol'ko stoyat eti tufli?
? | Эта сумка очень дорогая. {eta sumka ochen' dorogaya.} | Это сумка очень дорогая. {eto sumka ochen' dorogaya.} / Этот сумка очень дорогая. {etot sumka ochen' dorogaya.} | Tas ini sangat mahal. | 'Ini' yang menempel pada kata benda ikut gender: эта сумка; это saja berarti 'ini adalah'. | eta sumka ochen' dorogaya.
? | Сколько стоит этот сыр? {skol'ko stoit etot syr?} | Сколько стоят этот сыр? {skol'ko stoyat etot syr?} / Сколько стоит это сыр? {skol'ko stoit eto syr?} | Berapa harga keju ini? | Сыр tunggal maskulin: этот сыр dengan kata kerja tunggal стоит. | skol'ko stoit etot syr?`,

    "Bentuk lampau mengikuti gender": `
Вчера Анна ___ книгу. | читала {chitala} | читал {chital} / читали {chitali} | Kemarin Anna membaca buku. | Subjek feminin (Анна) membuat kata kerja lampau berakhiran -ла. | vchera Anna chitala knigu.
Мы ___ в кино в субботу. | ходили {khodili} | ходил {khodil} / ходила {khodila} | Kami pergi ke bioskop hari Sabtu. | Untuk subjek jamak (мы, вы, они) bentuk lampau selalu berakhiran -ли. | my khodili v kino v subbotu.
Папа ___ дома весь день. | был {byl} | была {byla} / было {bylo} | Ayah ada di rumah sepanjang hari. | Папа berakhiran -а, tetapi maskulin karena merujuk laki-laki, jadi lampaunya -л. | papa byl doma ves' den'.
Окно ___ открыто. | было {bylo} | был {byl} / была {byla} | Jendelanya tadi terbuka. | Окно netral (-о), jadi bentuk lampaunya berakhiran -ло. | okno bylo otkryto.
? | Маша, ты уже поела? {Masha, ty uzhe poyela?} | Маша, ты уже поел? {Masha, ty uzhe poyel?} / Маша, ты уже поели? {Masha, ty uzhe poyeli?} | Masha, kamu sudah makan? | Bentuk lampau untuk ты mengikuti gender orangnya; Masha perempuan, jadi -ла. | Masha, ty uzhe poyela?
? | Я забыла ключи. {ya zabyla klyuchi.} | Я забыл ключи. {ya zabyl klyuchi.} / Я забыло ключи. {ya zabylo klyuchi.} | Saya (pr) lupa membawa kunci. | Penutur perempuan memakai -ла walaupun subjeknya я. | ya zabyla klyuchi.`,

    "Masa depan dan aspek": `
Вечером мы ___ смотреть фильм. | будем {budem} | будет {budet} / были {byli} | Nanti malam kami akan menonton film. | Masa depan imperfektif: быть dikonjugasi menurut subjek (мы будем) + infinitif. | vecherom my budem smotret' fil'm.
Я ___ эту книгу до пятницы. | прочитаю {prochitayu} | буду прочитать {budu prochitat'} / прочитать {prochitat'} | Saya akan selesai membaca buku ini paling lambat Jumat. | Perfektif tidak boleh dipakai dengan буду; bentuk kininya sudah bermakna masa depan. | ya prochitayu etu knigu do pyatnitsy.
Завтра она ___ тебе. | позвонит {pozvonit} | будет позвонить {budet pozvonit'} / позвонила {pozvonila} | Besok dia (pr) akan meneleponmu. | Satu tindakan tuntas di masa depan memakai bentuk kini perfektif: позвонит. | zavtra ona pozvonit tebe.
Летом они ___ жить у бабушки. | будут {budut} | будет {budet} / будем {budem} | Musim panas nanti mereka akan tinggal di rumah nenek. | Proses yang berlangsung lama memakai будут + infinitif imperfektif; они memakai будут. | letom oni budut zhit' u babushki.
? | Завтра я куплю хлеб. {zavtra ya kuplyu khleb.} | Завтра я буду купить хлеб. {zavtra ya budu kupit' khleb.} / Завтра я купил хлеб. {zavtra ya kupil khleb.} | Besok saya akan membeli roti. | Купить perfektif, jadi masa depannya cukup куплю tanpa буду. | zavtra ya kuplyu khleb.
? | Весь вечер я буду отдыхать. {ves' vecher ya budu otdykhat'.} | Весь вечер я буду отдохнуть. {ves' vecher ya budu otdokhnut'.} / Весь вечер я будут отдыхать. {ves' vecher ya budut otdykhat'.} | Sepanjang malam nanti saya akan bersantai. | Kegiatan yang berlangsung lama: буду + infinitif imperfektif; perfektif tidak boleh setelah буду. | ves' vecher ya budu otdykhat'.`,

    "Perbandingan: -ее dan чем": `
Сегодня ___, чем вчера. | холоднее {kholodneye} | холодный {kholodnyy} / самый холодный {samyy kholodnyy} | Hari ini lebih dingin daripada kemarin. | 'Lebih …' dibentuk dengan akhiran -ее; самый berarti 'paling'. | segodnya kholodneye, chem vchera.
Эта книга интереснее, ___ фильм. | чем {chem} | как {kak} / что {chto} | Buku ini lebih menarik daripada filmnya. | 'Daripada' dalam perbandingan adalah чем, bukan как atau что. | eta kniga interesneye, chem fil'm.
Это ___ высокое здание в городе. | самое {samoye} | самый {samyy} / самая {samaya} | Ini gedung paling tinggi di kota. | Самый ikut gender kata bendanya: здание netral, jadi самое. | eto samoye vysokoye zdaniye v gorode.
Говорите, пожалуйста, ___. | медленнее {medlenneye} | медленный {medlennyy} / более медленный {boleye medlennyy} | Tolong bicara lebih pelan. | Bentuk -ее juga menjadi keterangan 'lebih …' setelah kata kerja, tanpa чем. | govorite, pozhaluysta, medlenneye.
? | Моя сестра выше, чем я. {moya sestra vyshe, chem ya.} | Моя сестра выше, чем меня. {moya sestra vyshe, chem menya.} / Моя сестра высокее, чем я. {moya sestra vysokeye, chem ya.} | Saudara perempuan saya lebih tinggi daripada saya. | Высокий punya bentuk tak beraturan выше; setelah чем pembanding tetap nominatif (я). | moya sestra vyshe, chem ya.
? | Это самый вкусный торт. {eto samyy vkusnyy tort.} | Это самый вкуснее торт. {eto samyy vkusneye tort.} / Это самая вкусная торт. {eto samaya vkusnaya tort.} | Ini kue paling enak. | Самый + kata sifat biasa, keduanya ikut gender торт (maskulin). | eto samyy vkusnyy tort.`,

    "Kasus instrumental: с другом, работать врачом": `
Я люблю гулять с ___. | собакой {sobakoy} | собака {sobaka} / собаку {sobaku} | Saya suka berjalan-jalan dengan anjing saya. | Setelah с (bersama) dipakai instrumental; kata feminin berakhiran -а menjadi -ой. | ya lyublyu gulyat' s sobakoy.
Мой отец работает ___. | инженером {inzhenerom} | инженер {inzhener} / инженера {inzhenera} | Ayah saya bekerja sebagai insinyur. | Pekerjaan setelah работать memakai instrumental: maskulin + -ом. | moy otets rabotayet inzhenerom.
Ты пойдёшь в кино со ___? | мной {mnoy} | меня {menya} / я {ya} | Kamu mau pergi ke bioskop bersama saya? | Bentuk instrumental я adalah мной; с menjadi со sebelum мной. | ty poydyosh' v kino so mnoy?
Моя сестра интересуется ___. | музыкой {muzykoy} | музыка {muzyka} / музыку {muzyku} | Saudara perempuan saya tertarik pada musik. | интересоваться selalu diikuti instrumental: музыка menjadi музыкой. | moya sestra interesuyetsya muzykoy.
? | Мы ездили на дачу с друзьями. {my yezdili na dachu s druz'yami.} | Мы ездили на дачу с друзья. {my yezdili na dachu s druz'ya.} / Мы ездили на дачу с друзей. {my yezdili na dachu s druzey.} | Kami pergi ke dacha bersama teman-teman. | Instrumental jamak berakhiran -ами/-ями: друзья menjadi друзьями. | my yezdili na dachu s druz'yami.
? | Он хочет стать врачом. {on khochet stat' vrachom.} | Он хочет стать врач. {on khochet stat' vrach.} / Он хочет стать врача. {on khochet stat' vracha.} | Dia (lk) ingin menjadi dokter. | Setelah стать (menjadi), pekerjaan memakai instrumental: врачом. | on khochet stat' vrachom.`,

    "Aspek kata kerja dalam narasi": `
Когда я ___ ужин, пришёл брат. | готовил {gotovil} | приготовил {prigotovil} / готовлю {gotovlyu} | Ketika saya (lk) sedang memasak makan malam, saudara laki-laki saya datang. | Latar yang sedang berlangsung memakai imperfektif; peristiwa yang menyela memakai perfektif. | kogda ya gotovil uzhin, prishyol brat.
Она ___ письмо и пошла на почту. | написала {napisala} | писала {pisala} / пишет {pishet} | Dia (pr) selesai menulis surat lalu pergi ke kantor pos. | Rangkaian tindakan yang tuntas satu per satu memakai perfektif. | ona napisala pis'mo i poshla na pochtu.
В детстве я каждое лето ___ на море. | ездил {yezdil} | поехал {poyekhal} / еду {yedu} | Waktu kecil, setiap musim panas saya (lk) pergi ke laut. | Kebiasaan berulang di masa lalu memakai imperfektif. | v detstve ya kazhdoye leto yezdil na more.
Мы долго ___ автобус, но он так и не пришёл. | ждали {zhdali} | подождали {podozhdali} / дождались {dozhdalis'} | Kami lama menunggu bus, tetapi bus itu tidak datang juga. | Proses panjang tanpa hasil memakai imperfektif; дождаться berarti berhasil menunggu sampai datang. | my dolgo zhdali avtobus, no on tak i ne prishyol.
? | Сегодня утром я позавтракал и пошёл на работу. {segodnya utrom ya pozavtrakal i poshyol na rabotu.} | Сегодня утром я завтракал и шёл на работу. {segodnya utrom ya zavtrakal i shyol na rabotu.} / Сегодня утром я позавтракаю и пошёл на работу. {segodnya utrom ya pozavtrakayu i poshyol na rabotu.} | Tadi pagi saya (lk) sarapan lalu berangkat kerja. | Peristiwa berurutan yang masing-masing selesai memakai perfektif lampau. | segodnya utrom ya pozavtrakal i poshyol na rabotu.
? | Он долго искал ключи и наконец нашёл их. {on dolgo iskal klyuchi i nakonets nashyol ikh.} | Он долго поискал ключи и наконец нашёл их. {on dolgo poiskal klyuchi i nakonets nashyol ikh.} / Он долго нашёл ключи и наконец искал их. {on dolgo nashyol klyuchi i nakonets iskal ikh.} | Dia lama mencari kunci dan akhirnya menemukannya. | Proses panjang (долго) memakai imperfektif, hasil akhir (наконец) memakai perfektif. | on dolgo iskal klyuchi i nakonets nashyol ikh.`,

    "Kalimat pengandaian dengan бы": `
Если бы у меня были деньги, я ___ купил машину. | бы {by} | был {byl} / будет {budet} | Seandainya saya punya uang, saya akan membeli mobil. | Kedua bagian kalimat pengandaian memakai бы + bentuk lampau. | yesli by u menya byli den'gi, ya by kupil mashinu.
Если бы ты ___ раньше, ты бы успел. | пришёл {prishyol} | придёшь {pridyosh'} / прийти {priyti} | Seandainya kamu datang lebih awal, kamu pasti sempat. | Setelah если бы kata kerja selalu dalam bentuk lampau, walau maknanya bisa sekarang atau lampau. | yesli by ty prishyol ran'she, ty by uspel.
Я бы ___ с тобой, но я занят. | пошёл {poshyol} | пойду {poydu} / пойти {poyti} | Saya (lk) sebenarnya mau pergi denganmu, tetapi saya sibuk. | Бы selalu dipakai dengan bentuk lampau, bukan bentuk masa depan atau infinitif. | ya by poshyol s toboy, no ya zanyat.
Если бы она знала ответ, она бы ___ нам. | сказала {skazala} | скажет {skazhet} / сказал {skazal} | Seandainya dia (pr) tahu jawabannya, dia pasti memberi tahu kami. | Bentuk lampau setelah бы tetap ikut gender subjek: она, jadi -ла. | yesli by ona znala otvet, ona by skazala nam.
? | Если бы я был богат, я бы путешествовал. {yesli by ya byl bogat, ya by puteshestvoval.} | Если я был богат, я бы путешествовал. {yesli ya byl bogat, ya by puteshestvoval.} / Если бы я буду богат, я бы путешествовал. {yesli by ya budu bogat, ya by puteshestvoval.} | Seandainya saya (lk) kaya, saya akan berkeliling dunia. | Pengandaian tidak nyata memerlukan бы di kedua bagian dan kata kerja lampau. | yesli by ya byl bogat, ya by puteshestvoval.
? | Я бы выпил чаю. {ya by vypil chayu.} | Я бы выпью чаю. {ya by vyp'yu chayu.} / Я бы выпить чаю. {ya by vypit' chayu.} | Rasanya saya (lk) ingin minum teh. | Keinginan yang sopan memakai бы + bentuk lampau. | ya by vypil chayu.`,

    "Partisip: читающий, прочитанный": `
Я вижу девушку, ___ книгу. | читающую {chitayushchuyu} | читающая {chitayushchaya} / читающий {chitayushchiy} | Saya melihat seorang gadis yang sedang membaca buku. | Partisip ikut gender dan kasus kata yang diterangkannya: девушку (akusatif feminin) menjadi читающую. | ya vizhu devushku, chitayushchuyu knigu.
Это ___ вчера письмо. | полученное {poluchennoye} | получающее {poluchayushcheye} / получивший {poluchivshiy} | Ini surat yang diterima kemarin. | Benda yang dikenai tindakan memakai partisip pasif -нн-, ikut gender netral письмо. | eto poluchennoye vchera pis'mo.
Студенты, ___ экзамен, пошли в кафе. | сдавшие {sdavshiye} | сдающие {sdayushchiye} / сданные {sdannyye} | Para mahasiswa yang sudah lulus ujian pergi ke kafe. | Pelaku tindakan yang sudah selesai memakai partisip aktif lampau -вш-. | studenty, sdavshiye ekzamen, poshli v kafe.
Мы живём в доме, ___ в прошлом веке. | построенном {postroyennom} | построившем {postroivshem} / строящем {stroyashchem} | Kami tinggal di rumah yang dibangun pada abad lalu. | Rumah dikenai tindakan, jadi partisip pasif; kasusnya lokatif mengikuti в доме. | my zhivyom v dome, postroyennom v proshlom veke.
? | Я не знаю человека, сидящего у окна. {ya ne znayu cheloveka, sidyashchego u okna.} | Я не знаю человека, сидящий у окна. {ya ne znayu cheloveka, sidyashchiy u okna.} / Я не знаю человека, сидящая у окна. {ya ne znayu cheloveka, sidyashchaya u okna.} | Saya tidak kenal orang yang sedang duduk di dekat jendela. | Partisip harus sama kasus dan gendernya dengan человека (akusatif maskulin bernyawa). | ya ne znayu cheloveka, sidyashchego u okna.
? | Потерянные ключи нашлись. {poteryannyye klyuchi nashlis'.} | Потерявшие ключи нашлись. {poteryavshiye klyuchi nashlis'.} / Теряющие ключи нашлись. {teryayushchiye klyuchi nashlis'.} | Kunci yang hilang sudah ditemukan. | Kunci dikenai tindakan (dihilangkan), jadi partisip pasif -нн-, bukan aktif. | poteryannyye klyuchi nashlis'.`,

    "Kalimat tidak langsung: что, ли, чтобы": `
Он сказал, ___ придёт завтра. | что {chto} | чтобы {chtoby} / ли {li} | Dia (lk) bilang dia akan datang besok. | Pernyataan dilaporkan dengan что, dan kala aslinya (придёт) tetap dipertahankan. | on skazal, chto pridyot zavtra.
Мама спросила, голоден ___ я. | ли {li} | что {chto} / если {yesli} | Ibu bertanya apakah saya (lk) lapar. | Pertanyaan ya/tidak: kata yang ditanyakan di depan, lalu ли; если tidak dipakai seperti 'if' dalam bahasa Inggris. | mama sprosila, goloden li ya.
Учитель попросил, ___ мы закрыли окно. | чтобы {chtoby} | что {chto} / ли {li} | Guru meminta kami menutup jendela. | Permintaan dilaporkan dengan чтобы + bentuk lampau. | uchitel' poprosil, chtoby my zakryli okno.
Анна сказала, что она ___ в Москве. | живёт {zhivyot} | жила {zhila} / будет жить {budet zhit'} | Anna bilang dia sekarang tinggal di Moskwa. | Kala tidak digeser: kala kini dalam ucapan asli tetap kala kini. | Anna skazala, chto ona zhivyot v Moskve.
? | Я не знаю, придёт ли он. {ya ne znayu, pridyot li on.} | Я не знаю, если он придёт. {ya ne znayu, yesli on pridyot.} / Я не знаю, ли он придёт. {ya ne znayu, li on pridyot.} | Saya tidak tahu apakah dia akan datang. | 'Apakah' dalam kalimat tidak langsung adalah ли, diletakkan setelah kata yang ditanyakan. | ya ne znayu, pridyot li on.
? | Папа хочет, чтобы я учился. {papa khochet, chtoby ya uchilsya.} | Папа хочет, что я учусь. {papa khochet, chto ya uchus'.} / Папа хочет, чтобы я учусь. {papa khochet, chtoby ya uchus'.} | Ayah ingin saya (lk) belajar. | Хотеть dengan subjek lain memakai чтобы + bentuk lampau, bukan что atau kala kini. | papa khochet, chtoby ya uchilsya.`,

    "Gerund (деепричастие) dalam bahasa tulis": `
___ домой, я купил хлеб. | Возвращаясь {vozvrashchayas'} | Возвращаюсь {vozvrashchayus'} / Возвращаться {vozvrashchat'sya} | Dalam perjalanan pulang, saya (lk) membeli roti. | Tindakan sampingan yang bersamaan dengan subjek yang sama memakai gerund imperfektif -я/-ясь. | vozvrashchayas' domoy, ya kupil khleb.
___ письмо, она легла спать. | Написав {napisav} | Написала {napisala} / Пишущая {pishushchaya} | Setelah selesai menulis surat, dia (pr) pergi tidur. | Tindakan yang selesai lebih dulu memakai gerund perfektif berakhiran -в. | napisav pis'mo, ona legla spat'.
Он слушал музыку, ___ в окно. | глядя {glyadya} | глядящий {glyadyashchiy} / глядеть {glyadet'} | Dia mendengarkan musik sambil memandang ke luar jendela. | 'Sambil' dengan subjek yang sama memakai gerund imperfektif -я, bukan partisip atau infinitif. | on slushal muzyku, glyadya v okno.
___ в Москву, я сразу позвонил маме. | Приехав {priyekhav} | Приехавший {priyekhavshiy} / Приехал {priyekhal} | Setelah tiba di Moskwa, saya (lk) langsung menelepon ibu. | Tindakan sebelumnya memakai gerund perfektif -в; partisip -вший adalah kata sifat, bukan keterangan. | priyekhav v Moskvu, ya srazu pozvonil mame.
? | Гуляя по парку, я встретил друга. {gulyaya po parku, ya vstretil druga.} | Гуляя по парку, мне встретился друг. {gulyaya po parku, mne vstretilsya drug.} / Гуляв по парку, я встретил друга. {gulyav po parku, ya vstretil druga.} | Sambil berjalan-jalan di taman, saya (lk) bertemu teman. | Pelaku gerund harus sama dengan subjek kalimat utama (я), bukan мне. | gulyaya po parku, ya vstretil druga.
? | Выйдя из дома, я вспомнил о ключах. {vyydya iz doma, ya vspomnil o klyuchakh.} | Выйдя из дома, мне вспомнились ключи. {vyydya iz doma, mne vspomnilis' klyuchi.} / Выходив из дома, я вспомнил о ключах. {vykhodiv iz doma, ya vspomnil o klyuchakh.} | Setelah keluar dari rumah, saya (lk) teringat soal kunci. | Gerund perfektif dari выйти adalah выйдя, dan subjeknya harus sama dengan subjek utama. | vyydya iz doma, ya vspomnil o klyuchakh.`,

    "Gaya resmi: konstruksi pasif dan bentuk -ся": `
Музей ___ в 1900 году. | был построен {byl postroyen} | был построил {byl postroil} / было построено {bylo postroyeno} | Museum itu dibangun pada tahun 1900. | Pasif lampau: был + partisip pendek yang ikut gender subjek (музей maskulin). | muzey byl postroyen v 1900 godu.
Решение было принято ___. | директором {direktorom} | директор {direktor} / от директора {ot direktora} | Keputusan itu diambil oleh direktur. | Pelaku dalam kalimat pasif memakai instrumental tanpa preposisi; 'oleh' tidak diterjemahkan dengan от. | resheniye bylo prinyato direktorom.
Документы ___ в течение трёх дней. | рассматриваются {rassmatrivayutsya} | рассматривается {rassmatrivayetsya} / рассматривать {rassmatrivat'} | Dokumen diproses dalam waktu tiga hari. | Pasif -ся mengikuti jumlah subjek: документы jamak, jadi -ются. | dokumenty rassmatrivayutsya v techeniye tryokh dney.
Письмо ___ вчера. | было отправлено {bylo otpravleno} | был отправлен {byl otpravlen} / было отправлена {bylo otpravlena} | Surat itu dikirim kemarin. | Partisip pendek pasif mengikuti gender subjek: письмо netral, jadi было отправлено. | pis'mo bylo otpravleno vchera.
? | Заявки принимаются до пятницы. {zayavki prinimayutsya do pyatnitsy.} | Заявки принимается до пятницы. {zayavki prinimayetsya do pyatnitsy.} / Заявки принимаемся до пятницы. {zayavki prinimayemsya do pyatnitsy.} | Pendaftaran diterima sampai hari Jumat. | Kata kerja -ся ikut subjek jamak orang ketiga (заявки): -ются. | zayavki prinimayutsya do pyatnitsy.
? | Договор подписан обеими сторонами. {dogovor podpisan obeimi storonami.} | Договор подписан от обеих сторон. {dogovor podpisan ot obeikh storon.} / Договор подписана обеими сторонами. {dogovor podpisana obeimi storonami.} | Perjanjian itu ditandatangani oleh kedua belah pihak. | Pelaku pasif dalam instrumental tanpa от; partisip ikut gender договор (maskulin). | dogovor podpisan obeimi storonami.`,

    "Penghubung argumen": `
___ на то что было поздно, мы продолжили работу. | Несмотря {nesmotrya} | Благодаря {blagodarya} / Таким образом {takim obrazom} | Meskipun sudah larut, kami melanjutkan pekerjaan. | 'Meskipun' dalam gaya resmi: несмотря на то что + klausa. | nesmotrya na to chto bylo pozdno, my prodolzhili rabotu.
Проект завершён вовремя ___ тому что команда работала слаженно. | благодаря {blagodarya} | несмотря на {nesmotrya na} / в то время как {v to vremya kak} | Proyek selesai tepat waktu berkat kerja tim yang kompak. | Sebab yang positif ('berkat') memakai благодаря тому что, dengan datif тому. | proyekt zavershyon vovremya blagodarya tomu chto komanda rabotala slazhenno.
Цены растут, ___ зарплаты остаются прежними. | в то время как {v to vremya kak} | благодаря тому что {blagodarya tomu chto} / таким образом {takim obrazom} | Harga terus naik, sementara gaji tetap sama. | Pertentangan dua keadaan yang berjalan bersamaan memakai в то время как. | tseny rastut, v to vremya kak zarplaty ostayutsya prezhnimi.
Расходы выросли на двадцать процентов. ___, бюджет нужно пересмотреть. | Таким образом {takim obrazom} | Несмотря на это {nesmotrya na eto} / В то время как {v to vremya kak} | Pengeluaran naik dua puluh persen. Dengan demikian, anggaran perlu ditinjau ulang. | Kesimpulan dari fakta sebelumnya diperkenalkan dengan таким образом. | raskhody vyrosli na dvadtsat' protsentov. takim obrazom, byudzhet nuzhno peresmotret'.
? | Задача сложная, тем не менее мы её решили. {zadacha slozhnaya, tem ne meneye my yeyo reshili.} | Задача сложная, таким образом мы её решили. {zadacha slozhnaya, takim obrazom my yeyo reshili.} / Задача сложная, благодаря тому мы её решили. {zadacha slozhnaya, blagodarya tomu my yeyo reshili.} | Tugasnya sulit, meskipun demikian kami berhasil menyelesaikannya. | Тем не менее menyatakan hasil yang berlawanan dengan dugaan; таким образом berarti 'dengan demikian'. | zadacha slozhnaya, tem ne meneye my yeyo reshili.
? | Несмотря на дождь, мы пошли гулять. {nesmotrya na dozhd', my poshli gulyat'.} | Несмотря дождь, мы пошли гулять. {nesmotrya dozhd', my poshli gulyat'.} / Несмотря на дождя, мы пошли гулять. {nesmotrya na dozhdya, my poshli gulyat'.} | Meskipun hujan, kami tetap pergi jalan-jalan. | Несмотря selalu diikuti на + akusatif. | nesmotrya na dozhd', my poshli gulyat'.`,

    "Urutan kata untuk penekanan": `
? | К нам приехал гость. {k nam priyekhal gost'.} | Гость приехал к нам. {gost' priyekhal k nam.} / Гость к нам приехал. {gost' k nam priyekhal.} | Ada seorang tamu datang ke rumah kami. | Pelaku yang baru diperkenalkan diletakkan di akhir; di awal kalimat ia terbaca 'tamu itu'. | k nam priyekhal gost'.
? | На столе лежит письмо. {na stole lezhit pis'mo.} | Письмо лежит на столе. {pis'mo lezhit na stole.} / Письмо на столе лежит. {pis'mo na stole lezhit.} | Di atas meja ada sebuah surat. | Benda yang baru disebut ('sebuah surat') diletakkan di akhir kalimat. | na stole lezhit pis'mo.
? | Письмо лежит на столе. {pis'mo lezhit na stole.} | На столе лежит письмо. {na stole lezhit pis'mo.} / Лежит на столе письмо. {lezhit na stole pis'mo.} | Surat yang kamu cari itu ada di atas meja. | Surat sudah diketahui, jadi di awal; informasi baru (letaknya) di akhir kalimat. | pis'mo lezhit na stole.
? | Билеты купил папа. {bilety kupil papa.} | Папа купил билеты. {papa kupil bilety.} / Купил папа билеты. {kupil papa bilety.} | Yang membeli tiket itu adalah ayah. | Yang ditekankan (siapa pelakunya) diletakkan di akhir kalimat. | bilety kupil papa.
? | В этом доме жил Пушкин. {v etom dome zhil Pushkin.} | Пушкин жил в этом доме. {Pushkin zhil v etom dome.} / Жил Пушкин в этом доме. {zhil Pushkin v etom dome.} | Yang pernah tinggal di rumah ini adalah Pushkin. | Informasi baru yang menjawab 'siapa' berada di posisi akhir. | v etom dome zhil Pushkin.
? | Эту книгу мне подарила сестра. {etu knigu mne podarila sestra.} | Сестра подарила мне эту книгу. {sestra podarila mne etu knigu.} / Мне сестра подарила эту книгу. {mne sestra podarila etu knigu.} | Yang menghadiahkan buku ini kepada saya adalah saudara perempuan saya. | Pelaku yang ditekankan dipindah ke akhir; objek yang sudah diketahui maju ke depan. | etu knigu mne podarila sestra.`,

    "Surat resmi dan gaya kantor (официально-деловой стиль)": `
___ сообщаем, что офис будет закрыт в понедельник. | Настоящим {nastoyashchim} | Настоящее {nastoyashcheye} / В настоящее {v nastoyashcheye} | Dengan ini kami sampaikan bahwa kantor akan tutup pada hari Senin. | Ungkapan tetap 'dengan ini' adalah настоящим (instrumental). | nastoyashchim soobshchayem, chto ofis budet zakryt v ponedel'nik.
Просим Вас ___ документы до 1 марта. | предоставить {predostavit'} | предоставите {predostavite} / предоставляете {predostavlyayete} | Mohon Anda menyerahkan dokumen sebelum 1 Maret. | Setelah просим Вас kata kerja berikutnya dalam bentuk infinitif. | prosim Vas predostavit' dokumenty do 1 marta.
___ с вышеизложенным предлагаем перенести встречу. | В связи {v svyazi} | Связь {svyaz'} / В связь {v svyaz'} | Sehubungan dengan hal di atas, kami mengusulkan agar pertemuan dipindah. | Ungkapan tetap 'sehubungan dengan' adalah в связи с, dengan связь dalam lokatif. | v svyazi s vysheizlozhennym predlagayem perenesti vstrechu.
С ___, Иван Петров. | уважением {uvazheniyem} | уважение {uvazheniye} / уважения {uvazheniya} | Hormat saya, Ivan Petrov. | Penutup surat resmi adalah С уважением, dengan instrumental setelah с. | s uvazheniyem, Ivan Petrov.
? | Уважаемый Иван Петрович! {uvazhayemyy Ivan Petrovich!} | Уважаемая Иван Петрович! {uvazhayemaya Ivan Petrovich!} / Дорогой Ваня! {dorogoy Vanya!} | Yth. Bapak Ivan Petrovich, | Salam resmi: Уважаемый + nama dan patronimik, ikut gender penerima; Дорогой Ваня terlalu akrab. | uvazhayemyy Ivan Petrovich!
? | Просим Вас сообщить о своём решении. {prosim Vas soobshchit' o svoyom reshenii.} | Просим Вам сообщить о своём решении. {prosim Vam soobshchit' o svoyom reshenii.} / Просим Вас сообщите о своём решении. {prosim Vas soobshchite o svoyom reshenii.} | Mohon Anda memberi tahu keputusan Anda. | Просить menuntut akusatif (Вас), bukan datif (Вам), lalu infinitif. | prosim Vas soobshchit' o svoyom reshenii.`,

    "Nuansa partikel: же, ведь, -то, разве": `
Мы ___ договорились встретиться в шесть! | же {zhe} | ли {li} / бы {by} | Kan kita sudah janji ketemu jam enam! | Же setelah subjek memberi nada 'kan sudah', mengingatkan hal yang semestinya diketahui. | my zhe dogovorilis' vstretit'sya v shest'!
___ ты не знаешь? Об этом все говорят. | Разве {razve} | Ли {li} / Же {zhe} | Masa sih kamu tidak tahu? Semua orang membicarakannya. | Разве di awal pertanyaan menyatakan heran: 'masa sih'. | razve ty ne znayesh'? ob etom vse govoryat.
Возьми зонт, ___ на улице дождь. | ведь {ved'} | разве {razve} / ли {li} | Bawa payung, kan di luar hujan. | Ведь memberi alasan yang dianggap sudah diketahui: 'kan, soalnya'. | voz'mi zont, ved' na ulitse dozhd'.
Работа-___ интересная, но платят мало. | то {to} | же {zhe} / ли {li} | Kalau soal pekerjaannya sih menarik, tetapi gajinya kecil. | -то ditempel dengan tanda hubung untuk menyorot satu hal sebagai kontras: 'kalau soal … sih'. | rabota-to interesnaya, no platyat malo.
? | Ты же обещал! {ty zhe obeshchal!} | Ты ли обещал! {ty li obeshchal!} / Ты разве обещал! {ty razve obeshchal!} | Kamu kan sudah janji! | Же memberi nada protes 'kan'; ли dan разве dipakai dalam pertanyaan. | ty zhe obeshchal!
? | Я-то знаю, а вот он нет. {ya-to znayu, a vot on net.} | Я-ли знаю, а вот он нет. {ya-li znayu, a vot on net.} / Разве я знаю, а вот он нет. {razve ya znayu, a vot on net.} | Kalau saya sih tahu, tetapi dia tidak. | -то menyorot satu pihak sebagai kontras dengan pihak lain. | ya-to znayu, a vot on net.`,

    "Bahasa sastra dan gaya tinggi": `
Его поступок ___ не случаен. | отнюдь {otnyud'} | дабы {daby} / коль скоро {kol' skoro} | Tindakannya sama sekali bukan kebetulan. | Отнюдь не berarti 'sama sekali bukan' dan memperkuat penyangkalan. | yego postupok otnyud' ne sluchayen.
Он работал день и ночь, ___ прокормить семью. | дабы {daby} | отнюдь {otnyud'} / коль скоро {kol' skoro} | Dia bekerja siang dan malam agar dapat menghidupi keluarganya. | Дабы adalah 'agar' bergaya kuno dan tinggi, diikuti infinitif bila subjeknya sama. | on rabotal den' i noch', daby prokormit' sem'yu.
___ ты пришёл, расскажи всё по порядку. | Коль скоро {kol' skoro} | Дабы {daby} / Отнюдь {otnyud'} | Karena kamu sudah datang, ceritakan semuanya dengan runtut. | Коль скоро berarti 'karena, sejauh' dan menyatakan alasan yang sudah terjadi. | kol' skoro ty prishyol, rasskazhi vsyo po poryadku.
Поэт размышлял о смысле ___. | бытия {bytiya} | бытие {bytiye} / бытием {bytiyem} | Sang penyair merenungkan makna keberadaan. | Setelah смысл kata benda masuk genitif: бытие menjadi бытия. | poet razmyshlyal o smysle bytiya.
? | Дабы не опоздать, он вышел рано. {daby ne opozdat', on vyshel rano.} | Дабы не опоздал, он вышел рано. {daby ne opozdal, on vyshel rano.} / Отнюдь не опоздать, он вышел рано. {otnyud' ne opozdat', on vyshel rano.} | Agar tidak terlambat, dia berangkat lebih awal. | Дабы dengan subjek yang sama diikuti infinitif; отнюдь tidak bermakna 'agar'. | daby ne opozdat', on vyshel rano.
? | Это отнюдь не означает, что мы проиграли. {eto otnyud' ne oznachayet, chto my proigrali.} | Это отнюдь означает, что мы проиграли. {eto otnyud' oznachayet, chto my proigrali.} / Это не отнюдь означает, что мы проиграли. {eto ne otnyud' oznachayet, chto my proigrali.} | Ini sama sekali tidak berarti bahwa kami kalah. | Отнюдь selalu berpasangan dengan не dan diletakkan tepat sebelum не. | eto otnyud' ne oznachayet, chto my proigrali.`,

    "Frazeologisme sehari-hari": `
Хватит бить ___, пора работать! | баклуши {baklushi} | лапшу {lapshu} / услугу {uslugu} | Berhenti bermalas-malasan, saatnya bekerja! | Бить баклуши adalah ungkapan tetap untuk 'bermalas-malasan'. | khvatit bit' baklushi, pora rabotat'!
Он мне вешает ___ на уши. | лапшу {lapshu} | баклуши {baklushi} / воду {vodu} | Dia membohongi saya. | Вешать лапшу на уши (menggantung mi di telinga) berarti membohongi. | on mne veshayet lapshu na ushi.
Его ругают, а ему всё как с гуся ___. | вода {voda} | водой {vodoy} / воду {vodu} | Dia dimarahi, tetapi dia sama sekali tidak peduli. | Ungkapan tetap как с гуся вода memakai bentuk dasar вода. | yego rugayut, a yemu vsyo kak s gusya voda.
Помогая без спроса, он оказал нам ___ услугу. | медвежью {medvezh'yu} | волчью {volch'yu} / медвежья {medvezh'ya} | Dengan membantu tanpa diminta, dia justru merugikan kami. | Медвежья услуга berarti bantuan yang merugikan; sebagai objek berubah menjadi медвежью услугу. | pomogaya bez sprosa, on okazal nam medvezh'yu uslugu.
? | Ты опять бьёшь баклуши? {ty opyat' b'yosh' baklushi?} | Ты опять бьёшь баклушей? {ty opyat' b'yosh' baklushey?} / Ты опять бьёшь лапшу? {ty opyat' b'yosh' lapshu?} | Kamu bermalas-malasan lagi? | Frazeologisme tidak boleh diubah: selalu бить баклуши dalam akusatif. | ty opyat' b'yosh' baklushi?
? | Критика ему как с гуся вода. {kritika yemu kak s gusya voda.} | Критика ему как с гусь вода. {kritika yemu kak s gus' voda.} / Критика ему как с утки вода. {kritika yemu kak s utki voda.} | Kritik sama sekali tidak berpengaruh padanya. | Ungkapan tetap: как с гуся вода, dengan гусь dalam genitif dan tidak boleh diganti hewan lain. | kritika yemu kak s gusya voda.`,
  },
};

export default data;
