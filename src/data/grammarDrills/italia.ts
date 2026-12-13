import type { DrillFile } from "./parse";

/** Topik tambahan A1–A2 dan latihan tata bahasa bahasa Italia. */
const data: DrillFile = {
  topics: [
    {
      unit: "angka",
      title: "Ungkapan dengan avere: ho … anni",
      body: "Umur dinyatakan dengan avere (punya), bukan essere: ho vent'anni, harfiahnya 'saya punya dua puluh tahun'. Lapar, haus, dingin, dan takut juga memakai avere + kata benda: ho fame, ho sete, ho freddo, ho paura. Jebakan umum pelajar Indonesia adalah menerjemahkan 'saya lapar' menjadi sono fame.",
      examples: `
Ho ventidue anni. | Umur saya dua puluh dua tahun.
Quanti anni ha tua sorella? | Berapa umur saudara perempuanmu?
Abbiamo fame e sete. | Kami lapar dan haus.`,
    },
    {
      unit: "keluarga",
      title: "Kata ganti milik: mio, mia, miei, mie",
      body: "Kata ganti milik diletakkan sebelum kata benda dan biasanya didahului artikel: il mio libro, la mia casa. Bentuknya mengikuti gender dan jumlah benda yang dimiliki, bukan pemiliknya. Untuk anggota keluarga tunggal tanpa sifat tambahan, artikel dihilangkan (mia madre, tuo fratello), tetapi tetap dipakai untuk jamak (i miei genitori) dan untuk loro (la loro figlia).",
      examples: `
Mia madre è insegnante. | Ibu saya seorang guru.
I miei fratelli abitano a Milano. | Saudara-saudara laki-laki saya tinggal di Milano.
Questa è la nostra casa. | Ini rumah kami.`,
    },
    {
      unit: "makan",
      title: "Meminta dengan sopan: vorrei, posso avere",
      body: "Saat memesan, pakai vorrei (saya ingin), bentuk sopan dari volere; voglio terdengar seperti menuntut. Kepada pelayan juga bisa bertanya Posso avere …? atau Mi porta …? dengan bentuk Lei. Setelah vorrei dan posso langsung kata benda atau infinitif, jadi vorrei di ordinare adalah kesalahan yang umum.",
      examples: `
Vorrei un cappuccino, per favore. | Saya mau satu cappuccino.
Posso avere il menù? | Boleh saya minta menunya?
Ci porta il conto, per favore? | Tolong bawakan tagihannya untuk kami.`,
    },
    {
      unit: "waktu",
      title: "Menyebut jam: è l'una, sono le tre",
      body: "Jam disebut dengan artikel feminin jamak karena kata ore dihilangkan: sono le tre (pukul tiga). Pukul satu tunggal sehingga menjadi è l'una, begitu juga è mezzogiorno dan è mezzanotte tanpa artikel. Untuk 'pada pukul' pakai alle (a + le), tetapi all'una. Menit ditambah dengan e dan dikurangi dengan meno: le cinque meno un quarto (pukul lima kurang seperempat).",
      examples: `
Che ore sono? Sono le dieci e mezza. | Jam berapa? Pukul setengah sebelas.
Il treno parte all'una. | Keretanya berangkat pukul satu.
Ci vediamo alle sette e un quarto. | Kita bertemu pukul tujuh lewat seperempat.`,
    },
    {
      unit: "arah",
      title: "Preposisi + artikel: al, nella, sul",
      body: "Preposisi a, di, da, in, dan su melebur dengan artikel tertentu: a + il = al, in + la = nella, su + il = sul, in + lo = nello. Bahasa Indonesia cukup memakai 'di' atau 'ke', sedangkan bahasa Italia memilih preposisi dan artikel sekaligus. Jebakannya, nama kota dan beberapa tempat umum dipakai tanpa artikel: a Roma, in banca, in centro, a casa.",
      examples: `
Le chiavi sono sul tavolo. | Kuncinya ada di atas meja.
Vado alla stazione. | Saya pergi ke stasiun.
Il museo è vicino al parco. | Museumnya dekat taman.`,
    },
    {
      unit: "belanja",
      title: "Questo, quello, dan quanto costa",
      body: "questo (ini) dan quello (itu) berubah mengikuti gender dan jumlah: questa borsa, questi libri, quelle scarpe. Di depan kata benda, quello berubah seperti artikel: quel vestito, quello zaino, quell'orologio, quei pantaloni, quegli occhiali. Untuk harga, pakai Quanto costa? untuk satu barang dan Quanto costano? untuk barang jamak; memakai costa untuk barang jamak adalah kesalahan yang umum.",
      examples: `
Quanto costa questa maglietta? | Berapa harga kaus ini?
Quelle scarpe costano cinquanta euro. | Sepatu itu harganya lima puluh euro.
Prendo quel cappello. | Saya ambil topi itu.`,
    },
    {
      unit: "kegiatan",
      title: "Kata kerja refleksif: mi alzo, ti lavi",
      body: "Banyak kegiatan harian memakai kata kerja refleksif dengan kata ganti mi, ti, si, ci, vi, si di depan kata kerja: mi alzo (saya bangun), si chiama (namanya). Bahasa Indonesia tidak memakai 'diri' di sini, sehingga pelajar sering lupa kata gantinya. Kata ganti dan akhiran kata kerja harus sama-sama cocok dengan subjek: io mi alzo, noi ci alziamo.",
      examples: `
Mi sveglio alle sette. | Saya bangun pukul tujuh.
Come ti chiami? | Siapa namamu?
Ci vestiamo e usciamo. | Kami berpakaian lalu keluar.`,
    },
    {
      unit: "hobi",
      title: "Mi piace dan mi piacciono",
      body: "Untuk menyatakan suka, bahasa Italia membalik strukturnya: yang disukai menjadi subjek, sedangkan orang yang menyukai memakai mi, ti, gli, le, ci, vi. Pakai mi piace untuk kata benda tunggal atau infinitif dan mi piacciono untuk kata benda jamak. Kesalahan umum adalah io piace atau mi piace i film; yang benar mi piacciono i film.",
      examples: `
Mi piace leggere. | Saya suka membaca.
Ti piacciono gli sport? | Kamu suka olahraga?
A Marco piace il calcio. | Marco suka sepak bola.`,
    },
  ],
  drills: {
    "Dua gender dari akhiran": `
___ casa è grande. | La | Il / Lo | Rumah itu besar. | Kata berakhiran -a seperti casa umumnya feminin, jadi artikelnya la.
Compro ___ libro. | il | la / lo | Saya membeli buku itu. | libro berakhiran -o sehingga maskulin; di depan konsonan biasa artikelnya il.
La pizza è ___. | buona | buono / buone | Pizzanya enak. | Kata sifat menyesuaikan kata bendanya: pizza feminin tunggal, jadi buona.
Ho ___ macchina rossa. | una | un / uno | Saya punya mobil merah. | macchina berakhiran -a sehingga feminin; artikel tak tentu feminin adalah una.
? | La finestra è aperta. | Il finestra è aperta. / La finestra è aperto. | Jendela itu terbuka. | finestra berakhiran -a, jadi artikel dan kata sifatnya ikut bentuk feminin.
? | Il ragazzo è alto. | La ragazzo è alto. / Il ragazzo è alta. | Anak laki-laki itu tinggi. | ragazzo maskulin: artikelnya il dan kata sifatnya berakhiran -o.`,

    "Jamak dengan mengganti vokal akhir": `
Ho due ___. | libri | libro / libre | Saya punya dua buku. | Kata benda maskulin berakhiran -o menjadi -i dalam bentuk jamak.
Le ___ sono bianche. | case | casa / casi | Rumah-rumah itu putih. | Kata benda feminin berakhiran -a menjadi -e dalam bentuk jamak.
I ragazzi sono ___. | alti | alto / alte | Anak-anak laki-laki itu tinggi. | Kata sifat ikut jamak: maskulin -o menjadi -i.
Compro tre ___. | banane | banana / banani | Saya membeli tiga pisang. | banana feminin berakhiran -a, jadi jamaknya -e. Angka tidak menghapus bentuk jamak.
? | Le ragazze sono italiane. | Le ragazza sono italiana. / Le ragazzi sono italiani. | Gadis-gadis itu orang Italia. | Feminin jamak: kata benda dan kata sifat sama-sama berakhiran -e.
? | Sul tavolo ci sono tre piatti. | Sul tavolo ci sono tre piatto. / Sul tavolo ci sono tre piattos. | Di atas meja ada tiga piring. | Jamak dibentuk dengan mengganti -o menjadi -i, bukan menambah -s.`,

    "Konjugasi dan subjek yang dihilangkan": `
___ inglese e italiano. | Parlo | Parla / Parli | Saya berbicara bahasa Inggris dan Italia. | Akhiran -o sudah menunjukkan pelaku io (saya), jadi kata io tidak perlu.
Dove ___ tu? | abiti | abito / abita | Kamu tinggal di mana? | Untuk tu, kata kerja berakhiran -i: abiti.
Marco ___ in banca. | lavora | lavoro / lavori | Marco bekerja di bank. | Orang ketiga tunggal dari kata kerja -are berakhiran -a.
Stasera ___ la pizza. | mangiamo | mangiano / mangio | Malam ini kami makan pizza. | Akhiran -iamo menunjukkan noi (kami) tanpa perlu menyebut noi.
? | Leggo un libro. | Io legge un libro. / Io leggere un libro. | Saya membaca buku. | Untuk io kata kerja berakhiran -o; legge milik orang ketiga dan leggere bentuk dasar.
? | Dormono fino alle nove. | Dorme fino alle nove. / Dormire fino alle nove. | Mereka tidur sampai pukul sembilan. | Untuk loro (mereka), kata kerja -ire berakhiran -ono.`,

    "Tu dan Lei": `
Signora, come ___? | sta | stai / state | Apa kabar, Bu? (formal) | Lei memakai bentuk kata kerja orang ketiga tunggal: sta.
Ciao Luca, di dove ___? | sei | è / siete | Halo Luca, kamu dari mana? | Kepada teman dipakai tu, dan bentuk essere untuk tu adalah sei.
Scusi, mi ___ aiutare? | può | puoi / posso | Permisi, bisakah Anda membantu saya? | Scusi menandakan sapaan formal, jadi kata kerjanya bentuk Lei: può.
Come si ___, signore? | chiama | chiami / chiamo | Siapa nama Anda, Pak? | Dengan Lei, chiamarsi memakai si dan bentuk orang ketiga: si chiama.
? | Buongiorno dottore, come sta? | Buongiorno dottore, come stai? / Buongiorno dottore, come state? | Selamat pagi, Dok, apa kabar Anda? | Kepada dokter atau orang yang dihormati dipakai Lei dengan kata kerja orang ketiga.
? | Mamma, hai fame? | Mamma, ha fame? / Mamma, avete fame? | Ma, kamu lapar? | Kepada keluarga sendiri dipakai tu, jadi bentuk avere-nya hai.`,

    "Ungkapan dengan avere: ho … anni": `
Mio figlio ___ dieci anni. | ha | è / sta | Anak laki-laki saya berumur sepuluh tahun. | Umur dinyatakan dengan avere, bukan essere.
Quanti anni ___? | hai | sei / stai | Umurmu berapa? | Pertanyaan umur juga memakai avere: quanti anni hai.
Non mangio da stamattina, ___ fame! | ho | sono / faccio | Saya belum makan sejak pagi, saya lapar! | Lapar dinyatakan dengan avere fame, bukan essere.
Chiudi la finestra, ___ freddo. | abbiamo | siamo / facciamo | Tutup jendelanya, kami kedinginan. | Rasa dingin yang dirasakan orang memakai avere freddo.
? | Hai sete? | Sei sete? / Hai la sete? | Kamu haus? | Haus memakai avere sete, tanpa artikel.
? | Mia nonna ha ottant'anni. | Mia nonna è ottant'anni. / Mia nonna è ottant'anni vecchia. | Nenek saya berumur delapan puluh tahun. | Umur memakai avere + angka + anni, tanpa kata 'tua'.`,

    "Kata ganti milik: mio, mia, miei, mie": `
___ padre lavora in ospedale. | Mio | Il mio / Mia | Ayah saya bekerja di rumah sakit. | Anggota keluarga tunggal memakai kata ganti milik tanpa artikel.
Giulia cerca ___ telefono. | il suo | la sua / suo | Giulia mencari teleponnya. | Kata ganti milik mengikuti benda (telefono, maskulin), bukan pemiliknya; benda tetap berartikel.
___ genitori abitano a Napoli. | I miei | Miei / Le mie | Orang tua saya tinggal di Napoli. | Anggota keluarga jamak tetap memakai artikel: i miei genitori.
Anna, questa è ___ borsa? | la tua | tua / il tuo | Anna, apakah ini tasmu? | borsa feminin tunggal dan bukan anggota keluarga, jadi pakai artikel: la tua.
? | Mia sorella si chiama Giulia. | La mia sorella si chiama Giulia. / Mio sorella si chiama Giulia. | Saudara perempuan saya bernama Giulia. | sorella feminin tunggal: mia, tanpa artikel karena anggota keluarga.
? | La loro figlia studia a Bologna. | Loro figlia studia a Bologna. / La sua figlia studia a Bologna. | Putri mereka kuliah di Bologna. | loro selalu memakai artikel, bahkan untuk anggota keluarga tunggal.`,

    "Meminta dengan sopan: vorrei, posso avere": `
Buonasera, ___ un tavolo per due. | vorrei | voglio / vorrebbe | Selamat malam, saya ingin meja untuk dua orang (sopan). | vorrei adalah cara sopan untuk 'saya ingin'; voglio terdengar menuntut.
Scusi, ci ___ portare un po' di pane? | può | puoi / posso | Permisi, bisakah Anda membawakan kami sedikit roti? | Kepada pelayan dipakai Lei, jadi potere menjadi può.
Vorrei ___ il risotto ai funghi. | ordinare | di ordinare / ordino | Saya ingin memesan risotto jamur. | Setelah vorrei langsung infinitif, tanpa di.
Mi ___ un altro caffè, per favore? | porta | portare / porto | Tolong bawakan saya satu kopi lagi? | Pertanyaan sopan kepada pelayan memakai bentuk Lei: Mi porta …?
? | Vorremmo due pizze margherita. | Vorriamo due pizze margherita. / Volemmo due pizze margherita. | Kami ingin dua pizza margherita. | Bentuk sopan volere untuk noi adalah vorremmo; vorriamo tidak ada.
? | Posso avere il menù, per favore? | Posso di avere il menù, per favore? / Posso ho il menù, per favore? | Boleh saya minta menunya? | Setelah posso, kata kerja berikutnya infinitif tanpa di.`,

    "Menyebut jam: è l'una, sono le tre": `
Che ore sono? ___ le quattro. | Sono | È / Ha | Jam berapa? Pukul empat. | Jam selain pukul satu memakai sono le karena jamak.
Adesso ___ l'una e dieci. | è | sono / ha | Sekarang pukul satu lewat sepuluh. | Pukul satu tunggal, jadi kata kerjanya è.
Il negozio chiude ___. | all'una | alle una / a una | Toko itu tutup pukul satu. | 'Pada pukul satu' memakai a + l' menjadi all'una.
Sono le otto ___ un quarto. | meno | e / più | Pukul delapan kurang seperempat. | Menit yang dikurangi memakai meno; e berarti lewat.
? | La lezione comincia alle nove. | La lezione comincia a nove. / La lezione comincia nelle nove. | Pelajaran mulai pukul sembilan. | 'Pada pukul' memakai a + le yang melebur menjadi alle.
? | È mezzogiorno. | Sono mezzogiorno. / Sono le mezzogiorno. | Sekarang pukul dua belas siang. | mezzogiorno tunggal dan tanpa artikel, jadi è mezzogiorno.`,

    "Preposisi + artikel: al, nella, sul": `
Il gatto dorme ___ divano. | sul | su il / nel | Kucing itu tidur di atas sofa. | su + il melebur menjadi sul; nel berarti di dalam.
Andiamo ___ cinema stasera? | al | a il / in il | Malam ini kita ke bioskop? | a + il selalu melebur menjadi al.
Il latte è ___ frigorifero. | nel | in il / sul | Susunya ada di dalam kulkas. | in + il melebur menjadi nel; sul berarti di atas.
La farmacia è vicino ___ stazione. | alla | a la / della | Apotek itu dekat stasiun. | vicino diikuti a, dan a + la melebur menjadi alla.
? | Abito a Roma, vicino al Colosseo. | Abito alla Roma, vicino al Colosseo. / Abito in Roma, vicino a il Colosseo. | Saya tinggal di Roma, dekat Colosseum. | Nama kota memakai a tanpa artikel, sedangkan a + il melebur menjadi al.
? | I libri sono nello zaino. | I libri sono nel zaino. / I libri sono in lo zaino. | Buku-bukunya ada di dalam ransel. | Di depan z artikelnya lo, jadi in + lo melebur menjadi nello.`,

    "Questo, quello, dan quanto costa": `
Quanto ___ queste arance? | costano | costa / costi | Berapa harga jeruk-jeruk ini? | Barang jamak memakai costano.
Quanto costa ___ borsa? | questa | questo / queste | Berapa harga tas ini? | borsa feminin tunggal, jadi questa.
Mi piace ___ vestito rosso. | quel | quello / quella | Saya suka baju merah itu. | Di depan konsonan biasa, quello menjadi quel seperti artikel il.
Prendo ___ pomodori. | questi | queste / questo | Saya ambil tomat-tomat ini. | pomodori maskulin jamak, jadi questi.
? | Quanto costano quegli occhiali? | Quanto costano quei occhiali? / Quanto costa quegli occhiali? | Berapa harga kacamata itu? | Di depan vokal, quello jamak maskulin menjadi quegli; occhiali jamak, jadi costano.
? | Quell'orologio è caro. | Quello orologio è caro. / Quel orologio è caro. | Jam tangan itu mahal. | Di depan vokal, quello disingkat menjadi quell'.`,

    "Kata kerja refleksif: mi alzo, ti lavi": `
La mattina ___ alzo alle sei. | mi | io / si | Pagi hari saya bangun pukul enam. | Kata ganti refleksif harus sesuai subjek: io memakai mi.
Mia sorella ___ chiama Sara. | si | lei / se | Saudara perempuan saya bernama Sara. | Orang ketiga memakai kata ganti refleksif si.
Di solito a che ora ___ addormenti? | ti | te / si | Biasanya kamu tertidur pukul berapa? | addormenti adalah bentuk tu, jadi kata gantinya ti.
Il sabato ci ___ tardi. | alziamo | alzamo / alzare | Pada hari Sabtu kami bangun siang. | Kata kerjanya juga dikonjugasi sesuai subjek: noi ci alziamo.
? | I bambini si lavano i denti. | I bambini si lava i denti. / I bambini ci lavano i denti. | Anak-anak menyikat gigi mereka. | Untuk loro dipakai si dengan kata kerja berakhiran -ano.
? | Mi chiamo Andrea. | Io chiamo Andrea. / Mi chiama Andrea. | Nama saya Andrea. | Menyebut nama memakai chiamarsi: mi + bentuk io, chiamo.`,

    "Mi piace dan mi piacciono": `
Mi ___ i film italiani. | piacciono | piace / piaccio | Saya suka film-film Italia. | Yang disukai jamak, jadi kata kerjanya piacciono.
___ piace nuotare? | Ti | Tu / Te | Kamu suka berenang? | Orang yang menyukai memakai kata ganti ti, bukan tu.
A Giulia ___ la musica jazz. | piace | piacciono / piaci | Giulia suka musik jazz. | Yang disukai tunggal (la musica), jadi piace.
Marco? ___ piace molto il calcio. | Gli | Le / Lo | Marco? Dia sangat suka sepak bola. | Untuk 'dia' laki-laki kata gantinya gli; le untuk perempuan.
? | Mi piacciono i gatti. | Io piaccio i gatti. / Mi piace i gatti. | Saya suka kucing. | Yang disukai (i gatti) menjadi subjek jamak, jadi mi piacciono.
? | Ci piace cucinare insieme. | Ci piacciono cucinare insieme. / Noi piace cucinare insieme. | Kami suka memasak bersama. | Infinitif dianggap tunggal, jadi tetap piace walaupun yang menyukai adalah kami.`,

    "Passato prossimo": `
Ieri ___ mangiato al ristorante. | ho | sono / ha | Kemarin saya makan di restoran. | mangiare memakai avere; untuk io bentuknya ho.
Maria è ___ a Venezia. | andata | andato / andati | Maria pergi ke Venezia. | Dengan essere, participio menyesuaikan subjek: Maria feminin tunggal.
Sabato scorso ___ arrivati tardi. | siamo | abbiamo / sono | Sabtu lalu kami tiba terlambat. | arrivare adalah kata kerja gerak, jadi memakai essere: siamo.
Hai ___ la lettera? | scritto | scrivuto / scriveto | Apakah kamu sudah menulis suratnya? | Participio scrivere tidak beraturan: scritto.
? | I ragazzi sono partiti stamattina. | I ragazzi hanno partito stamattina. / I ragazzi sono partito stamattina. | Anak-anak itu berangkat tadi pagi. | partire memakai essere, dan participio-nya jamak maskulin -i.
? | Abbiamo visto un bel film. | Siamo visto un bel film. / Abbiamo vedere un bel film. | Kami menonton film yang bagus. | vedere memakai avere, dan participio-nya visto.`,

    "Imperfetto: kebiasaan dan latar cerita": `
Quando avevo dieci anni, ___ sempre al mare d'estate. | andavo | sono andato / vado | Waktu berumur sepuluh tahun, saya selalu pergi ke pantai saat musim panas. | Kebiasaan di masa lalu (sempre, d'estate) memakai imperfetto.
Ieri sera ___ una pizza con gli amici. | abbiamo mangiato | mangiavamo / mangiamo | Tadi malam kami makan pizza bersama teman-teman. | Kejadian sekali yang selesai (ieri sera) memakai passato prossimo.
Mentre io ___ la cena, è arrivata mia sorella. | preparavo | ho preparato / preparo | Saat saya sedang menyiapkan makan malam, saudara perempuan saya datang. | Kegiatan yang sedang berlangsung saat kejadian lain terjadi memakai imperfetto.
Da piccola Giulia ___ molto timida. | era | è stata / ero | Waktu kecil Giulia sangat pemalu. | Keadaan atau sifat di masa lalu memakai imperfetto; essere untuk lei adalah era.
? | Quando sono uscito, pioveva. | Quando uscivo, è piovuto. / Quando sono uscito, piovevo. | Ketika saya keluar, hari sedang hujan. | Cuaca sebagai latar memakai imperfetto (pioveva); kejadian sekali memakai passato prossimo (sono uscito).
? | Prima mio nonno faceva una passeggiata ogni mattina. | Prima mio nonno ha fatto una passeggiata ogni mattina. / Prima mio nonno fava una passeggiata ogni mattina. | Dulu kakek saya berjalan-jalan setiap pagi. | Kebiasaan (ogni mattina) memakai imperfetto; fare memakai batang fac-: faceva.`,

    "Futuro semplice": `
Domani ___ a mia madre. | telefonerò | telefonarò / telefonerà | Besok saya akan menelepon ibu saya. | Pada futuro, -are berubah menjadi -er-; akhiran untuk io adalah -ò.
L'estate prossima ___ in Sicilia. | andremo | anderemo / andaremo | Musim panas depan kami akan pergi ke Sisilia. | andare tidak beraturan di futuro: andr- + -emo.
Secondo me, domani ___. | pioverà | pioverò / piovrà | Menurut saya, besok akan hujan. | Hujan memakai orang ketiga tunggal: piovere menjadi pioverà.
Quando ___ in Italia? | tornerai | tornarai / tornerà | Kapan kamu akan kembali ke Italia? | Akhiran futuro untuk tu adalah -ai, dan -are menjadi -er-.
? | I miei amici arriveranno sabato. | I miei amici arrivaranno sabato. / I miei amici arriverà sabato. | Teman-teman saya akan tiba hari Sabtu. | Untuk loro akhirannya -anno, dan -are menjadi -er-.
? | Stasera finirò i compiti. | Stasera finiscerò i compiti. / Stasera finirà i compiti. | Malam ini saya akan menyelesaikan PR. | Hapus -e dari finire lalu tambah -ò; sisipan -isc- tidak dipakai di futuro.`,

    "Perbandingan: più … di": `
Milano è più grande ___ Bologna. | di | che / come | Milano lebih besar daripada Bologna. | Sebelum nama atau kata benda, 'daripada' adalah di.
Luca è più alto ___ me. | di | che / da | Luca lebih tinggi daripada saya. | Sebelum kata ganti, 'daripada' juga di.
È più divertente ballare ___ cantare. | che | di / come | Menari lebih menyenangkan daripada menyanyi. | Membandingkan dua kata kerja memakai che.
Questo è il ristorante ___ della città. | migliore | meglio / più migliore | Ini restoran terbaik di kota. | buono tidak beraturan: migliore; meglio adalah kata keterangan.
? | Il treno è più veloce dell'autobus. | Il treno è più veloce che l'autobus. / Il treno è veloce più dell'autobus. | Kereta lebih cepat daripada bus. | Sebelum kata benda pakai di, dan di + l' melebur menjadi dell'.
? | Anna è la più brava della classe. | Anna è più brava della classe. / Anna è la brava più della classe. | Anna murid paling pintar di kelas. | 'Paling' memakai la/il più + sifat, lalu di untuk kelompoknya.`,

    "Congiuntivo presente dan passato": `
Penso che Marco ___ ragione. | abbia | ha / avere | Saya kira Marco benar. | Setelah penso che, kata kerja memakai congiuntivo: abbia.
Voglio che tu ___ subito. | venga | vieni / venire | Saya ingin kamu segera datang. | voglio che + subjek lain memerlukan congiuntivo.
Benché ___ tardi, restiamo ancora un po'. | sia | è / fosse | Walaupun sudah larut, kami masih tinggal sebentar. | benché selalu diikuti congiuntivo; kalimat utama sekarang, jadi presente.
Sono felice che voi ___ arrivati. | siate | siete / siano | Saya senang kalian sudah tiba. | Perasaan + che memakai congiuntivo; hal yang sudah terjadi memakai congiuntivo passato.
? | Credo che abbiano già mangiato. | Credo che hanno già mangiato. / Credo che abbiano già mangiare. | Saya kira mereka sudah makan. | Hal yang sudah terjadi setelah credo che memakai congiuntivo passato.
? | Ti presto il libro affinché tu possa studiare. | Ti presto il libro affinché tu puoi studiare. / Ti presto il libro affinché tu potessi studiare. | Saya pinjamkan buku ini supaya kamu bisa belajar. | affinché diikuti congiuntivo presente bila kalimat utamanya sekarang.`,

    "Periodo ipotetico tipe 2 dan 3": `
Se ___ ricco, comprerei una casa al mare. | fossi | ero / sarei | Kalau saya kaya, saya akan membeli rumah di tepi pantai. | Setelah se untuk hal tidak nyata dipakai congiuntivo imperfetto, bukan condizionale.
Se avessi tempo, ___ con voi. | verrei | venissi / verrò | Kalau saya punya waktu, saya akan ikut dengan kalian. | Kalimat utama untuk hal tidak nyata memakai condizionale presente.
Se avessimo studiato, ___ l'esame. | avremmo superato | avessimo superato / avremo superato | Kalau dulu kami belajar, kami pasti lulus ujian. | Untuk masa lalu yang tidak terjadi, kalimat utama memakai condizionale passato.
Se ___ partiti prima, saremmo arrivati in tempo. | fossimo | saremmo / eravamo | Kalau dulu kami berangkat lebih awal, kami akan tiba tepat waktu. | Anak kalimat se untuk masa lalu memakai congiuntivo trapassato.
? | Se piovesse, resterei a casa. | Se pioverebbe, resterei a casa. / Se piovesse, restassi a casa. | Kalau hujan, saya akan tinggal di rumah. | Se + congiuntivo imperfetto, lalu condizionale; condizionale tidak dipakai setelah se.
? | Se mi avessi chiamato, ti avrei aiutato. | Se mi avresti chiamato, ti avrei aiutato. / Se mi avessi chiamato, ti avessi aiutato. | Kalau dulu kamu menelepon saya, saya akan membantumu. | Se + congiuntivo trapassato, lalu condizionale passato di kalimat utama.`,

    "Forma passiva dan si passivante": `
In questo negozio si ___ biciclette usate. | vendono | vende / venduto | Di toko ini dijual sepeda bekas. | Dengan si passivante, kata kerja mengikuti benda jamak: si vendono.
Il museo è stato ___ nel 1900. | costruito | costruita / costruendo | Museum itu dibangun pada tahun 1900. | Participio pasif menyesuaikan subjek: museo maskulin tunggal.
La cena ___ servita alle otto. | viene | ha / fa | Makan malam disajikan pukul delapan. | Pasif proses dibentuk dengan venire + participio.
Le lettere sono state ___ ieri. | spedite | spedito / spediti | Surat-surat itu dikirim kemarin. | Participio pasif mengikuti subjek: lettere feminin jamak.
? | Il libro è stato scritto da un medico. | Il libro è stato scritto per un medico. / Il libro ha stato scritto da un medico. | Buku itu ditulis oleh seorang dokter. | Pelaku dalam kalimat pasif ditandai da, dan pasif memakai essere.
? | In Italia si beve molto caffè. | In Italia si bevono molto caffè. / In Italia se beve molto caffè. | Di Italia orang minum banyak kopi. | caffè tunggal, jadi si beve; kata gantinya si, bukan se.`,

    "Discorso indiretto": `
Marco ha detto che ___ stanco. | era | sia / essere | Marco bilang dia lelah. | Bila kata kerja pengantar lampau, presente mundur menjadi imperfetto.
Mi ha chiesto se ___ già mangiato. | avevo | abbia / avere | Dia bertanya apakah saya sudah makan. | Passato prossimo dalam ucapan asli mundur menjadi trapassato prossimo.
Giulia ha detto che ___ il giorno dopo. | sarebbe venuta | verrà / venisse | Giulia bilang dia akan datang keesokan harinya. | Futuro dalam ucapan asli menjadi condizionale passato.
Il professore ci ha detto di ___ il libro. | leggere | leggiamo / leggete | Guru menyuruh kami membaca buku itu. | Perintah dalam kalimat tak langsung menjadi di + infinitif.
? | Ha detto che abitava a Torino. | Ha detto che abito a Torino. / Ha detto che abitasse a Torino. | Dia bilang dia tinggal di Torino. | Pernyataan memakai indikatif; kata kerjanya mundur ke imperfetto dan menjadi orang ketiga.
? | Paolo ha detto che il giorno prima aveva lavorato molto. | Paolo ha detto che il giorno prima ha lavorato molto. / Paolo ha detto che il giorno prima lavorerebbe molto. | Paolo bilang sehari sebelumnya dia bekerja keras. | Tindakan yang terjadi sebelum ucapan memakai trapassato prossimo.`,

    "Nominalizzazione dan gaya resmi": `
___ del museo è prevista per maggio. | L'apertura | L'aprimento / L'aperta | Pembukaan museum dijadwalkan pada bulan Mei. | Nomina dari aprire adalah apertura.
Il governo ha annunciato ___ delle tasse. | la riduzione | il riducimento / la riducenza | Pemerintah mengumumkan penurunan pajak. | Kata kerja seperti ridurre membentuk nomina berakhiran -zione: riduzione.
___ del contratto è avvenuta ieri. | La firma | Il firmamento / La firmazione | Penandatanganan kontrak dilakukan kemarin. | Nomina dari firmare adalah firma; firmamento berarti cakrawala.
Si prevede ___ della disoccupazione. | un aumento | un aumentazione / un aumentare | Diperkirakan pengangguran akan meningkat. | Nomina dari aumentare adalah aumento, maskulin.
? | La costruzione del nuovo ponte durerà due anni. | La costruitura del nuovo ponte durerà due anni. / Il costruire del nuovo ponte durerà due anni. | Pembangunan jembatan baru itu akan berlangsung dua tahun. | Nomina dari costruire adalah costruzione.
? | Arresto del sindaco per corruzione. | Arrestazione del sindaco per corruzione. / Arrestaggio del sindaco per corruzione. | Wali kota ditangkap karena korupsi (judul berita). | Nomina dari arrestare adalah arresto; judul berita memakai bentuk nominal.`,

    "Gerundio dan participio passato assoluto": `
___ la radio, ho imparato molte parole. | Ascoltando | Ascoltato / Ascoltare | Dengan mendengarkan radio, saya belajar banyak kata. | Gerundio menyatakan cara: ascoltare menjadi ascoltando.
___ la cena, siamo andati a fare una passeggiata. | Finita | Finito / Finendo | Setelah makan malam selesai, kami pergi berjalan-jalan. | Participio assoluto menyesuaikan kata bendanya: cena feminin, jadi finita.
___ stanco, sono rimasto a casa. | Essendo | Stando / Essere | Karena lelah, saya tinggal di rumah. | Gerundio dari essere adalah essendo, di sini menyatakan sebab.
___ i documenti, il direttore ha firmato il contratto. | Letti | Letto / Leggendo | Setelah dokumen-dokumen itu dibaca, direktur menandatangani kontrak. | Participio assoluto mengikuti kata bendanya: documenti maskulin jamak, jadi letti.
? | Camminando per il centro, ho incontrato Luca. | Camminato per il centro, ho incontrato Luca. / Camminare per il centro, ho incontrato Luca. | Sambil berjalan di pusat kota, saya bertemu Luca. | Gerundio menyatakan tindakan yang terjadi bersamaan.
? | Partiti gli ospiti, abbiamo pulito la casa. | Partito gli ospiti, abbiamo pulito la casa. / Partite gli ospiti, abbiamo pulito la casa. | Setelah para tamu pergi, kami membersihkan rumah. | Participio assoluto menyesuaikan kata bendanya: ospiti maskulin jamak, jadi partiti.`,

    "Connettivi argomentativi": `
___ il progetto sia costoso, il comune lo approverà. | Sebbene | Purché / Dal momento che | Walaupun proyek itu mahal, pemerintah kota akan menyetujuinya. | sebbene menyatakan pertentangan dan diikuti congiuntivo.
Ti presto la macchina, ___ tu guidi con prudenza. | purché | sebbene / ciononostante | Saya pinjamkan mobilnya, asalkan kamu menyetir dengan hati-hati. | purché berarti asalkan dan diikuti congiuntivo.
___ i fondi sono limitati, dobbiamo scegliere le priorità. | Dal momento che | Sebbene / Purché | Mengingat dana terbatas, kita harus memilih prioritas. | dal momento che menyatakan alasan yang sudah diketahui dan diikuti indikatif.
Il piano era rischioso; ___, l'azienda ha deciso di provarci. | ciononostante | purché / sebbene | Rencana itu berisiko; meskipun demikian, perusahaan memutuskan untuk mencobanya. | ciononostante menghubungkan dua kalimat yang bertentangan, bukan anak kalimat.
? | In definitiva, la riforma ha portato più vantaggi che svantaggi. | Purché, la riforma ha portato più vantaggi che svantaggi. / Sebbene, la riforma ha portato più vantaggi che svantaggi. | Pada akhirnya, reformasi itu membawa lebih banyak keuntungan daripada kerugian. | in definitiva menyimpulkan; sebbene dan purché harus diikuti anak kalimat.
? | Sebbene abbia studiato molto, non ha superato l'esame. | Sebbene ha studiato molto, non ha superato l'esame. / Sebbene avere studiato molto, non ha superato l'esame. | Walaupun sudah belajar keras, dia tidak lulus ujian. | sebbene selalu diikuti congiuntivo, di sini congiuntivo passato.`,

    "Frase scissa: è … che": `
È stata Giulia ___ rompere il vaso. | a | che / di | Giulia-lah yang memecahkan vas itu. | Bila subjek yang disorot, pakai a + infinitif.
È a Roma ___ ho conosciuto mia moglie. | che | dove / a | Di Romalah saya berkenalan dengan istri saya. | Keterangan tempat yang disorot diikuti che, bukan dove.
___ per questo motivo che ho cambiato lavoro. | È | Sono / C'è | Karena alasan inilah saya pindah kerja. | Di depan keterangan, frase scissa memakai essere orang ketiga tunggal: è.
___ stati i ragazzi a vincere la partita. | Sono | È / Hanno | Anak-anak itulah yang memenangkan pertandingan. | Bila subjek yang disorot jamak, essere ikut jamak: sono stati.
? | È stato il rumore a svegliarmi. | È stato il rumore che svegliarmi. / È stato il rumore di svegliarmi. | Suara bising itulah yang membangunkan saya. | Subjek yang disorot diikuti a + infinitif.
? | È domani che parte Marco, non oggi. | È domani quando parte Marco, non oggi. / Domani è che parte Marco, non oggi. | Besoklah Marco berangkat, bukan hari ini. | Keterangan waktu yang disorot diletakkan setelah è lalu diikuti che, bukan quando.`,

    "Passato remoto dan register sastra": `
Garibaldi ___ a Nizza nel 1807. | nacque | nascé / nascì | Garibaldi lahir di Nizza pada tahun 1807. | nascere tidak beraturan di passato remoto: nacque.
Quando lo vide, la donna ___ qualcosa sottovoce. | disse | dicette / dicé | Saat melihatnya, perempuan itu mengucapkan sesuatu dengan pelan. | dire tidak beraturan di passato remoto: disse.
Per l'Italia la guerra ___ nel 1915. | cominciò | cominciù / comincio | Bagi Italia, perang dimulai pada tahun 1915. | Kata kerja -are untuk orang ketiga tunggal berakhiran -ò dengan tekanan.
I soldati ___ la città all'alba. | lasciarono | lasciorono / lasciammo | Para tentara meninggalkan kota itu saat fajar. | Kata kerja -are untuk loro berakhiran -arono.
? | Fu un inverno lunghissimo. | Fue un inverno lunghissimo. / Fosse un inverno lunghissimo. | Itu musim dingin yang sangat panjang. | Passato remoto essere untuk orang ketiga tunggal adalah fu.
? | Dopo la guerra, i miei nonni vennero in città. | Dopo la guerra, i miei nonni vennerono in città. / Dopo la guerra, i miei nonni venirono in città. | Setelah perang, kakek-nenek saya datang ke kota. | venire tidak beraturan: bentuk loro adalah vennero.`,

    "Lettera formale: rumus surat resmi": `
___ Ditta Rossi, | Spettabile | Gentilissimo / Caro | Kepada Yth. Perusahaan Rossi, | Spettabile dipakai untuk menyapa perusahaan atau lembaga.
La ringrazio per la ___ disponibilità. | Sua | Tua / Loro | Saya berterima kasih atas kesediaan Anda. | Surat resmi memakai Lei, jadi kata ganti miliknya Sua dengan huruf kapital.
Con la ___ Le comunico che la riunione è annullata. | presente | presenza / presentazione | Dengan surat ini saya memberitahukan kepada Anda bahwa rapat dibatalkan. | Rumus baku 'dengan surat ini' adalah con la presente.
In attesa di un Suo cortese ___, porgo distinti saluti. | riscontro | risposto / riscontrare | Sambil menantikan tanggapan Anda, saya sampaikan salam hormat. | riscontro adalah kata benda baku untuk tanggapan dalam surat resmi.
? | Le scrivo per chiedere informazioni sul corso. | Ti scrivo per chiedere informazioni sul corso. / Gli scrivo per chiedere informazioni sul corso. | Saya menulis kepada Anda untuk menanyakan informasi tentang kursus itu. | Dalam surat resmi, penerima disapa dengan Lei, jadi Le scrivo.
? | Distinti saluti. | Distinte saluti. / Distinti saluto. | Hormat saya. | saluti maskulin jamak, jadi kata sifatnya distinti.`,

    "Congiuntivo dalam nuansa tinggi": `
Che io ___, il museo è chiuso il lunedì. | sappia | so / saprei | Sepengetahuan saya, museum itu tutup pada hari Senin. | Ungkapan baku che io sappia memakai congiuntivo presente.
Chiunque ___, non aprire la porta. | sia | essere / sarebbe | Siapa pun dia, jangan buka pintunya. | Kata seperti chiunque (siapa pun) diikuti congiuntivo.
Magari ___ più tempo libero! | avessi | ho / avrei | Andai saja saya punya lebih banyak waktu luang! | magari untuk harapan yang sulit terwujud memakai congiuntivo imperfetto.
Comunque ___, ti sosterrò. | vada | va / andare | Apa pun yang terjadi, saya akan mendukungmu. | comunque dalam arti 'apa pun' diikuti congiuntivo: comunque vada.
? | Magari fossimo in vacanza! | Magari siamo in vacanza! / Magari saremmo in vacanza! | Andai saja kita sedang berlibur! | Harapan dengan magari memakai congiuntivo imperfetto, bukan indikatif atau condizionale.
? | Qualora il volo fosse cancellato, Le rimborseremo il biglietto. | Qualora il volo sarebbe cancellato, Le rimborseremo il biglietto. / Qualora il volo è cancellato, Le rimborseremo il biglietto. | Seandainya penerbangan dibatalkan, kami akan mengembalikan uang tiket Anda. | qualora selalu diikuti congiuntivo, tidak pernah indikatif atau condizionale.`,

    "Modi di dire": `
Domani hai l'esame? In bocca al ___! | lupo | leone / gatto | Besok kamu ujian? Semoga sukses! | Ungkapan ini tetap: in bocca al lupo, dan jawabannya crepi.
Non posso uscire stasera, sono al ___. | verde | rosso / nero | Saya tidak bisa keluar malam ini, saya sedang bokek. | essere al verde berarti tidak punya uang.
Spende tutto subito: ha le mani ___. | bucate | rotte / aperte | Dia langsung menghabiskan semua uangnya: dia sangat boros. | avere le mani bucate (tangan berlubang) berarti boros.
Hai preso lucciole per ___: non ho mai detto questo. | lanterne | candele / stelle | Kamu salah paham besar: saya tidak pernah bilang begitu. | prendere lucciole per lanterne berarti salah paham besar.
? | In bocca al lupo per il colloquio! | In bocca del lupo per il colloquio! / Nella bocca al lupo per il colloquio! | Semoga sukses untuk wawancaranya! | Idiom bersifat tetap: preposisi dan artikelnya tidak boleh diubah.
? | Questo mese sono proprio al verde. | Questo mese sono proprio in verde. / Questo mese ho proprio al verde. | Bulan ini saya benar-benar bokek. | Idiom ini memakai essere + al verde.`,
  },
};

export default data;
