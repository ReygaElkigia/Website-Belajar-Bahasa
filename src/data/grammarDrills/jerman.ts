import type { DrillFile } from "./parse";

/** Topik tambahan A1–A2 dan latihan tata bahasa bahasa Jerman. */
const data: DrillFile = {
  topics: [
    {
      unit: "keluarga",
      title: "Kata ganti milik: mein, dein, sein, ihr",
      body: "Kata ganti milik diletakkan di depan kata benda dan berakhiran seperti ein: mein Vater, meine Mutter, mein Kind. Berbeda dengan -nya dalam bahasa Indonesia, pemiliknya menentukan katanya: sein untuk milik laki-laki, ihr untuk milik perempuan. Jebakan umum: lupa menambah -e untuk kata benda feminin dan jamak, misalnya meine Eltern.",
      examples: `
Das ist meine Schwester. | Ini saudara perempuan saya.
Wie heißt dein Bruder? | Siapa nama saudara laki-lakimu?
Lisa und ihr Mann wohnen in Köln. | Lisa dan suaminya tinggal di Köln.`,
    },
    {
      unit: "makan",
      title: "Akusatif: einen dan den untuk objek",
      body: "Kata benda yang menjadi objek langsung memakai kasus akusatif. Hanya artikel maskulin yang berubah: der menjadi den, ein menjadi einen; artikel feminin, netral, dan jamak tetap. Bahasa Indonesia tidak mengubah kata apa pun untuk objek, jadi jebakan umumnya adalah berkata Ich möchte ein Kaffee.",
      examples: `
Ich möchte einen Tee, bitte. | Saya mau teh, tolong.
Wir nehmen den Fisch und die Suppe. | Kami pesan ikan dan supnya.
Hast du einen Löffel? | Apakah kamu punya sendok?`,
    },
    {
      unit: "waktu",
      title: "Keterangan waktu: um, am, im",
      body: "Untuk jam dipakai um (um acht Uhr), untuk hari dan bagian hari dipakai am (am Montag, am Abend), untuk bulan dan musim dipakai im (im Mai, im Sommer). Bahasa Indonesia cukup memakai pada, atau bahkan tanpa kata depan. Jebakan umum: menerjemahkan pada hari Senin menjadi in Montag, padahal yang benar am Montag.",
      examples: `
Der Kurs beginnt um neun Uhr. | Kursusnya mulai pukul sembilan.
Am Samstag habe ich frei. | Hari Sabtu saya libur.
Im Juli fahren wir nach Bali. | Pada bulan Juli kami pergi ke Bali.`,
    },
    {
      unit: "arah",
      title: "Imperatif untuk Sie dan du",
      body: "Perintah sopan memakai infinitif di depan lalu Sie: Gehen Sie geradeaus! Untuk du, pakai batang kata kerja tanpa du dan tanpa akhiran -st: Geh!, Warte!; kata kerja yang berubah e menjadi i juga berubah di sini: nimm, lies. Jebakan umum: menghilangkan Sie seperti dalam bahasa Indonesia, misalnya Gehen geradeaus!",
      examples: `
Gehen Sie geradeaus und dann links. | Jalan lurus, lalu belok kiri.
Nehmen Sie die zweite Straße rechts. | Ambil jalan kedua di sebelah kanan.
Geh über die Brücke! | Seberangi jembatannya!`,
    },
    {
      unit: "transportasi",
      title: "Datif setelah mit, zu, nach, bei",
      body: "Preposisi mit, zu, nach, bei, von, dan aus selalu diikuti kasus datif: der dan das menjadi dem, die menjadi der. Bentuk singkat sangat sering dipakai: zu dem menjadi zum, zu der menjadi zur. Jebakan umum: nach hanya untuk kota dan negara tanpa artikel (nach Berlin), sedangkan ke tempat seperti stasiun memakai zu (zum Bahnhof).",
      examples: `
Ich fahre mit dem Zug nach Hamburg. | Saya pergi ke Hamburg naik kereta.
Wie komme ich zum Flughafen? | Bagaimana saya bisa ke bandara?
Sie fährt mit der U-Bahn zur Arbeit. | Dia (perempuan) naik kereta bawah tanah ke tempat kerja.`,
    },
    {
      unit: "belanja",
      title: "Negasi: nicht dan kein",
      body: "kein menyangkal kata benda tanpa artikel atau dengan ein, dan berakhiran seperti ein: kein Geld, keine Milch, keinen Hund. nicht menyangkal kata kerja, kata sifat, atau kata benda dengan artikel tertentu: Das ist nicht teuer. Pembagiannya berbeda dengan tidak dan bukan dalam bahasa Indonesia; jebakan umum adalah berkata Ich habe nicht Geld.",
      examples: `
Das ist nicht teuer. | Itu tidak mahal.
Wir haben keine Tomaten mehr. | Kami tidak punya tomat lagi.
Ich brauche keine Tüte, danke. | Saya tidak perlu kantong, terima kasih.`,
    },
    {
      unit: "kegiatan",
      title: "Kata kerja terpisah: aufstehen, einkaufen",
      body: "Banyak kata kerja punya awalan yang terpisah: dalam kalimat biasa, awalannya pindah ke akhir kalimat (Ich stehe um sieben Uhr auf). Setelah kata kerja modal, kata kerja itu muncul utuh di akhir (Ich muss früh aufstehen). Jebakan umum: membiarkan awalan menempel seperti kata kerja Indonesia, misalnya Ich aufstehe um sieben.",
      examples: `
Ich stehe jeden Tag um sechs Uhr auf. | Saya bangun setiap hari pukul enam.
Nach der Arbeit kaufe ich ein. | Sepulang kerja saya berbelanja.
Der Unterricht fängt um acht an. | Pelajaran dimulai pukul delapan.`,
    },
    {
      unit: "hobi",
      title: "Kata kerja modal: können, wollen, möchten",
      body: "Kata kerja modal dikonjugasi di posisi kedua, sedangkan kata kerja utama berbentuk infinitif di akhir kalimat: Ich kann gut schwimmen. Bentuk ich dan er/sie sama dan tanpa akhiran: ich kann, er kann; ich will, sie will. Jebakan umum: ikut mengonjugasi kata kerja kedua, misalnya Ich kann spiele Gitarre.",
      examples: `
Ich kann ein bisschen Gitarre spielen. | Saya bisa sedikit bermain gitar.
Willst du am Samstag Fußball spielen? | Kamu mau main sepak bola hari Sabtu?
Meine Tochter möchte tanzen lernen. | Putri saya ingin belajar menari.`,
    },
  ],
  drills: {
    // ── A1 (catatan yang sudah ada) ──
    "Tiga gender kata benda": `
___ Tisch ist neu. | Der | Die / Das | Meja itu baru. | Tisch maskulin, jadi artikelnya der.
___ Lampe ist kaputt. | Die | Der / Das | Lampu itu rusak. | Lampe feminin; banyak kata berakhiran -e berjenis feminin.
___ Mädchen spielt im Garten. | Das | Die / Der | Anak perempuan itu bermain di kebun. | Kata berakhiran -chen selalu netral, walaupun artinya perempuan.
Wo ist ___ Zeitung? | die | der / das | Di mana korannya? | Kata berakhiran -ung selalu feminin.
? | Das Auto ist rot. | Der Auto ist rot. / Die Auto ist rot. | Mobil itu merah. | Auto berjenis netral: das Auto.
? | Die Sonne scheint heute. | Der Sonne scheint heute. / Das Sonne scheint heute. | Matahari bersinar hari ini. | Sonne berjenis feminin dalam bahasa Jerman: die Sonne.`,

    "Kata benda selalu berhuruf kapital": `
Das ___ ist heute sehr schön. | Wetter | wetter | Cuacanya sangat bagus hari ini. | Wetter adalah kata benda, jadi selalu diawali huruf kapital.
Das ist ein ___ Haus. | großes | Großes / groß | Itu rumah yang besar. | Kata sifat di depan kata benda tetap huruf kecil dan diberi akhiran.
Ich gehe heute ins ___. | Kino | kino | Hari ini saya pergi ke bioskop. | Kino kata benda, jadi kapital walaupun ada di tengah kalimat.
Am ___ arbeite ich nicht. | Sonntag | sonntag | Pada hari Minggu saya tidak bekerja. | Nama hari setelah am adalah kata benda, jadi ditulis kapital.
? | Meine Schwester trinkt gern Tee. | meine schwester trinkt gern tee. / Meine Schwester Trinkt Gern Tee. | Saudara perempuan saya suka minum teh. | Hanya awal kalimat dan kata benda (Schwester, Tee) yang kapital.
? | Mein Freund wohnt in einem kleinen Dorf. | Mein Freund wohnt in einem Kleinen Dorf. / Mein freund wohnt in einem kleinen dorf. | Teman saya tinggal di sebuah desa kecil. | Kata benda Freund dan Dorf kapital; kata sifat kleinen tetap huruf kecil.`,

    "Kata kerja di posisi kedua": `
Heute ___ Pizza. | essen wir | wir essen / essen | Hari ini kami makan pizza. | Bila kalimat diawali keterangan, kata kerja tetap kedua dan subjek pindah ke belakangnya.
Jetzt ___ sehr müde. | bin ich | ich bin / bin | Sekarang saya sangat capek. | Jetzt menempati posisi pertama, jadi kata kerja bin langsung menyusul, lalu subjek.
Im Sommer ___ oft. | regnet es | es regnet / regnet | Pada musim panas sering hujan. | Setelah keterangan Im Sommer, kata kerja di posisi kedua, lalu subjek es.
Am Wochenende ___ Fußball. | spiele ich | ich spiele / spielen ich | Pada akhir pekan saya bermain sepak bola. | Keterangan waktu di depan, jadi urutannya kata kerja lalu subjek.
? | Nach dem Essen trinken wir Kaffee. | Nach dem Essen wir trinken Kaffee. / Nach dem Essen Kaffee trinken wir. | Setelah makan kami minum kopi. | Nach dem Essen dihitung satu unsur, jadi kata kerja trinken harus di posisi kedua.
? | Leider habe ich keine Zeit. | Leider ich habe keine Zeit. / Leider keine Zeit habe ich. | Sayangnya saya tidak punya waktu. | Leider menempati posisi pertama, jadi kata kerja habe di posisi kedua.`,

    "Konjugasi menurut subjek": `
Wir ___ in Jakarta. | wohnen | wohnt / wohnst | Kami tinggal di Jakarta. | Untuk wir, kata kerja berakhiran -en.
Du ___ jeden Tag Deutsch. | lernst | lernt / lernen | Kamu belajar bahasa Jerman setiap hari. | Untuk du, akhirannya -st.
Mein Opa ___ gern Kaffee. | trinkt | trinkst / trinken | Kakek saya suka minum kopi. | Untuk er, sie, dan es, akhirannya -t.
Ihr ___ zu spät! | kommt | kommen / kommst | Kalian datang terlambat! | Untuk ihr (kalian), akhirannya -t.
? | Er arbeitet in einem Hotel. | Er arbeit in einem Hotel. / Er arbeiten in einem Hotel. | Dia (laki-laki) bekerja di sebuah hotel. | Bila batang kata berakhir -t, disisipkan -e- sebelum akhiran: er arbeitet.
? | Meine Freundin heißt Lena. | Meine Freundin heißen Lena. / Meine Freundin heißst Lena. | Nama teman perempuan saya Lena. | Subjek orang ketiga tunggal memakai akhiran -t: sie heißt.`,

    "du dan Sie": `
Frau Müller, ___ Sie Kaffee? | möchten | möchtest / möchte | Bu Müller, Anda mau kopi? | Sie formal memakai bentuk kata kerja berakhiran -en, sama seperti wir.
Hallo Tim, wie geht es ___? | dir | Ihnen / Sie | Halo Tim, apa kabar? (akrab) | Kepada teman dipakai du; bentuk datifnya dir.
Herr Schmidt, woher kommen ___? | Sie | du / sie | Pak Schmidt, Anda berasal dari mana? | Kepada orang yang disapa Herr + nama keluarga dipakai Sie, selalu kapital.
Mama, ___ du mir helfen? | kannst | können / kann | Ma, bisakah Mama membantuku? | Dengan keluarga dipakai du, dan kata kerjanya berakhiran -st.
? | Entschuldigung, sprechen Sie Englisch? | Entschuldigung, sprichst Sie Englisch? / Entschuldigung, sprechen sie Englisch? | Permisi, apakah Anda bisa berbahasa Inggris? (kepada orang asing) | Sie formal ditulis kapital dan memakai bentuk -en; sie kecil berarti mereka.
? | Wie alt bist du, Paul? | Wie alt sind du, Paul? / Wie alt bist Sie, Paul? | Paul, umurmu berapa? (kepada anak) | Kepada anak dipakai du dengan bentuk bist.`,

    // ── A1–A2 (topik baru) ──
    "Kata ganti milik: mein, dein, sein, ihr": `
Das ist ___ Mutter. | meine | mein / meinen | Ini ibu saya. | Mutter feminin, jadi kata ganti milik mendapat akhiran -e.
Das ist Herr Braun und das ist ___ Frau. | seine | ihre / sein | Ini Pak Braun dan ini istrinya. | Pemiliknya laki-laki, jadi sein; Frau feminin, jadi seine.
Wie alt ist ___ Sohn, Frau Lang? | Ihr | dein / Ihre | Berapa umur putra Anda, Bu Lang? | Untuk Sie, kata ganti miliknya Ihr (kapital); Sohn maskulin, jadi tanpa -e.
Sind das ___ Eltern, Jonas? | deine | dein / deinen | Apakah itu orang tuamu, Jonas? | Untuk kata benda jamak, kata ganti milik berakhiran -e: deine Eltern.
? | Unser Sohn heißt Max. | Unsere Sohn heißt Max. / Unseren Sohn heißt Max. | Putra kami bernama Max. | Sohn maskulin dan menjadi subjek, jadi unser tanpa akhiran.
? | Ist das euer Hund? | Ist das eure Hund? / Ist das euren Hund? | Apakah itu anjing kalian? | Hund maskulin dan berfungsi sebagai subjek, jadi euer tanpa akhiran.`,

    "Akusatif: einen dan den untuk objek": `
Ich möchte ___ Kaffee mit Milch. | einen | ein / einem | Saya mau kopi dengan susu. | Kaffee maskulin dan menjadi objek, jadi ein berubah menjadi einen.
Wir nehmen ___ Salat. | den | der / dem | Kami pesan saladnya. | Salat maskulin dan menjadi objek, jadi der berubah menjadi den.
Ich esse ___ Apfel. | einen | ein / eine | Saya makan sebuah apel. | Apfel maskulin; sebagai objek, artikelnya einen.
Nimmst du ___ Suppe? | die | den / der | Kamu pesan supnya? | Suppe feminin; artikel feminin tidak berubah di akusatif.
? | Ich trinke einen Saft und ein Wasser. | Ich trinke ein Saft und ein Wasser. / Ich trinke einen Saft und einen Wasser. | Saya minum jus dan air. | Saft maskulin menjadi einen; Wasser netral tetap ein.
? | Der Kellner bringt den Wein. | Der Kellner bringt der Wein. / Den Kellner bringt den Wein. | Pelayan membawakan anggurnya. | Subjek der Kellner tetap nominatif; objek der Wein menjadi den Wein.`,

    "Keterangan waktu: um, am, im": `
Der Film beginnt ___ 20 Uhr. | um | am / im | Filmnya mulai pukul 20.00. | Untuk jam selalu dipakai um.
Wir treffen uns ___ Freitag. | am | um / im | Kita bertemu hari Jumat. | Untuk nama hari dipakai am (an dem).
Meine Schwester hat ___ März Geburtstag. | im | am / um | Saudara perempuan saya berulang tahun pada bulan Maret. | Untuk nama bulan dipakai im (in dem).
Ich lerne ___ Abend Deutsch. | am | im / um | Saya belajar bahasa Jerman pada malam hari. | Untuk bagian hari seperti Morgen dan Abend dipakai am; pengecualian: in der Nacht.
? | Es ist Viertel vor zehn. | Es ist Viertel nach zehn. / Es ist halb zehn. | Sekarang pukul sepuluh kurang seperempat. | Viertel vor berarti kurang seperempat; Viertel nach berarti lewat seperempat.
? | Am Sonntag schlafe ich lange. | Im Sonntag schlafe ich lange. / Um Sonntag schlafe ich lange. | Hari Minggu saya tidur sampai siang. | Untuk nama hari dipakai am, bukan im atau um.`,

    "Imperatif untuk Sie dan du": `
___ Sie bitte geradeaus! | Gehen | Geht / Gehst | Silakan jalan lurus! (formal) | Imperatif Sie memakai infinitif di depan, lalu Sie.
___ die U-Bahn, das ist schneller! | Nimm | Nehmen / Nimmst | Naik kereta bawah tanah saja, itu lebih cepat! (kepada teman) | Imperatif du dari nehmen: e menjadi i dan tanpa akhiran -st.
___ hier, ich hole das Auto! | Warte | Wartest / Warten | Tunggu di sini, aku ambil mobilnya! (kepada teman) | Imperatif du memakai batang kata kerja; batang yang berakhir -t mendapat -e.
Gehen ___ bitte die Treppe hoch. | Sie | Ihnen / du | Silakan naik tangga. (formal) | Imperatif formal selalu memakai Sie setelah kata kerja.
? | Geh bis zur Ampel und dann rechts! | Gehst bis zur Ampel und dann rechts! / Gehen bis zur Ampel und dann rechts! | Jalan sampai lampu lalu lintas, lalu ke kanan! (kepada teman) | Imperatif du tanpa du dan tanpa akhiran -st; gehen tanpa Sie tidak lengkap.
? | Nehmen Sie den Bus Nummer 5. | Nehmen den Bus Nummer 5. / Nimm Sie den Bus Nummer 5. | Naiklah bus nomor 5. (formal) | Imperatif formal: infinitif + Sie; bentuk du (nimm) tidak dipakai dengan Sie.`,

    "Datif setelah mit, zu, nach, bei": `
Ich fahre mit ___ Bus. | dem | den / der | Saya naik bus. | mit selalu diikuti datif; Bus maskulin, jadi der menjadi dem.
Wir fahren mit ___ Straßenbahn. | der | die / dem | Kami naik trem. | Setelah mit dipakai datif; artikel feminin die menjadi der.
Wie komme ich ___ Bahnhof? | zum | nach / zu | Bagaimana cara ke stasiun? | Ke tempat seperti stasiun dipakai zu + datif; zu dem disingkat zum.
Der Zug fährt ___ Wien. | nach | zu / zum | Kereta itu menuju Wina. | Untuk nama kota dan negara tanpa artikel dipakai nach.
? | Fährst du mit dem Fahrrad zur Schule? | Fährst du mit das Fahrrad zur Schule? / Fährst du mit dem Fahrrad zum Schule? | Apakah kamu ke sekolah naik sepeda? | mit dan zu menuntut datif: das menjadi dem, die Schule menjadi zur Schule.
? | Am Wochenende fahre ich nach Hause. | Am Wochenende fahre ich zu Hause. / Am Wochenende fahre ich zum Hause. | Pada akhir pekan saya pulang ke rumah. | Pulang ke rumah: nach Hause; berada di rumah: zu Hause.`,

    "Negasi: nicht dan kein": `
Ich habe ___ Bargeld dabei. | kein | nicht / keine | Saya tidak membawa uang tunai. | Kata benda tanpa artikel disangkal dengan kein; Bargeld netral, jadi tanpa akhiran.
Die Schuhe sind ___ teuer. | nicht | kein / keine | Sepatu itu tidak mahal. | Kata sifat disangkal dengan nicht, bukan kein.
Tut mir leid, wir haben heute ___ Milch. | keine | kein / nicht | Maaf, hari ini kami tidak punya susu. | Milch feminin, jadi kein mendapat akhiran -e.
Ich kaufe den Pullover ___. | nicht | kein / keinen | Saya tidak membeli sweter itu. | Kata benda dengan artikel tertentu (den) disangkal dengan nicht.
Er braucht ___ Regenschirm. | keinen | kein / nicht | Dia (laki-laki) tidak butuh payung. | Regenschirm maskulin dan menjadi objek, jadi keinen.
? | Das ist kein Supermarkt, das ist eine Apotheke. | Das ist nicht Supermarkt, das ist eine Apotheke. / Das ist keine Supermarkt, das ist eine Apotheke. | Itu bukan supermarket, itu apotek. | Pengganti ein Supermarkt adalah kein Supermarkt; maskulin tanpa akhiran -e.`,

    "Kata kerja terpisah: aufstehen, einkaufen": `
Mein Vater ___ jeden Abend fern. | sieht | fernsieht / sehen | Ayah saya menonton TV setiap malam. | Awalan fern- pindah ke akhir; kata kerjanya dikonjugasi: er sieht.
Wir ___ am Samstag die Wohnung auf. | räumen | aufräumen / räumt | Kami membereskan apartemen pada hari Sabtu. | Bagian kata kerja di posisi kedua dan dikonjugasi; awalan auf- di akhir.
Um wie viel Uhr ___ der Zug an? | kommt | ankommt / kommen | Pukul berapa keretanya tiba? | Dalam pertanyaan, bagian kata kerja di posisi kedua, awalan an- di akhir.
Ich muss morgen früh ___. | aufstehen | stehen auf / aufstehe | Besok saya harus bangun pagi. | Setelah kata kerja modal, kata kerja terpisah muncul utuh sebagai infinitif.
? | Der Film fängt um acht Uhr an. | Der Film anfängt um acht Uhr. / Der Film fangt um acht Uhr an. | Filmnya mulai pukul delapan. | Awalan an- pindah ke akhir; anfangen untuk er menjadi fängt dengan umlaut.
? | Wann stehst du am Wochenende auf? | Wann aufstehst du am Wochenende? / Wann stehst auf du am Wochenende? | Kapan kamu bangun pada akhir pekan? | Kata kerja stehst di posisi kedua, awalan auf- di akhir kalimat.`,

    "Kata kerja modal: können, wollen, möchten": `
Mein Bruder ___ sehr gut kochen. | kann | könnt / kannt | Saudara laki-laki saya bisa memasak dengan sangat baik. | Modal untuk er/sie/es tidak berakhiran -t: er kann.
Wir wollen am Sonntag ins Kino ___. | gehen | gehe / geht | Kami mau ke bioskop hari Minggu. | Kata kerja utama setelah modal selalu infinitif di akhir kalimat.
___ du schwimmen? | Kannst | Kann / Könnst | Apakah kamu bisa berenang? | Modal untuk du berakhiran -st: du kannst.
Sie ___ nächstes Jahr Spanisch lernen. | will | wollt / willt | Dia (perempuan) ingin belajar bahasa Spanyol tahun depan. | Modal untuk sie (dia) tanpa akhiran: sie will.
? | Ich möchte heute Abend lesen. | Ich möchte heute Abend lese. / Ich möchte heute Abend zu lesen. | Saya ingin membaca nanti malam. | Setelah modal, kata kerja utama berbentuk infinitif tanpa zu.
? | Kannst du Klavier spielen? | Kannst du spielen Klavier? / Kannst du Klavier spielst? | Apakah kamu bisa main piano? | Infinitif spielen diletakkan di akhir kalimat dan tidak dikonjugasi.`,

    // ── A2–B1 ──
    "Perfekt untuk bercerita": `
Gestern ___ ich Pizza gegessen. | habe | bin / hat | Kemarin saya makan pizza. | essen bukan kata kerja gerak atau perubahan keadaan, jadi memakai haben.
Wir ___ nach Italien geflogen. | sind | haben / seid | Kami terbang ke Italia. | fliegen adalah kata kerja gerak, jadi memakai sein: wir sind.
Hast du das Buch schon ___? | gelesen | gelest / lesen | Apakah kamu sudah membaca buku itu? | Partizip II kata kerja tak beraturan berakhiran -en: gelesen.
Er hat den ganzen Tag ___. | gearbeitet | gearbeit / arbeitet | Dia (laki-laki) bekerja sepanjang hari. | Kata kerja beraturan: ge- + batang + -t; batang berakhir -t mendapat -et.
? | Ich bin um sieben Uhr aufgestanden. | Ich habe um sieben Uhr aufgestanden. / Ich bin um sieben Uhr geaufstanden. | Saya bangun pukul tujuh. | Perubahan keadaan memakai sein; pada kata kerja terpisah, ge- disisipkan: aufgestanden.
? | Sie hat ihre Freundin angerufen. | Sie ist ihre Freundin angerufen. / Sie hat ihre Freundin angeruft. | Dia (perempuan) menelepon temannya. | anrufen memakai haben, dan Partizip II-nya angerufen.`,

    "Masa depan: Präsens atau werden": `
Nächsten Sommer ___ wir nach Österreich reisen. | werden | wird / werdet | Musim panas depan kami akan berlibur ke Austria. | Untuk wir dipakai werden; infinitif reisen di akhir kalimat.
Morgen ___ es bestimmt regnen. | wird | werden / werdet | Besok pasti akan hujan. | Untuk es, bentuk werden adalah wird.
Ich werde dich morgen ___. | anrufen | rufe an / anrufe | Saya akan meneleponmu besok. | Setelah werden, kata kerja utama berbentuk infinitif utuh di akhir kalimat.
Am Freitag ___ ich zu meiner Oma. | fahre | werde / fahren | Hari Jumat saya pergi ke rumah nenek. | Dengan keterangan waktu, Präsens sudah cukup; werde butuh infinitif di akhir.
? | Du wirst die Prüfung bestimmt bestehen. | Du wirst die Prüfung bestimmt bestehst. / Du wird die Prüfung bestimmt bestehen. | Kamu pasti akan lulus ujian. | Untuk du: wirst, dan kata kerja utama tetap infinitif di akhir.
? | Er wird wohl noch im Büro sein. | Er wird wohl noch im Büro ist. / Er werden wohl noch im Büro sein. | Mungkin dia (laki-laki) masih di kantor. | werden + infinitif juga dipakai untuk dugaan tentang saat ini.`,

    "Perbandingan: -er als dan am -sten": `
Berlin ist größer ___ München. | als | wie / dann | Berlin lebih besar daripada München. | Setelah bentuk -er, pembandingnya memakai als.
Meine Schwester ist ___ als ich. | jünger | junger / mehr jung | Saudara perempuan saya lebih muda daripada saya. | Banyak kata sifat pendek mendapat umlaut: jung, jünger.
Ich trinke ___ Tee als Kaffee. | lieber | gerner / mehr gern | Saya lebih suka teh daripada kopi. | gern tidak beraturan: gern, lieber, am liebsten.
Im Winter ist es hier am ___. | kältesten | kälter / kaltesten | Di sini paling dingin pada musim dingin. | Superlatif am …-sten; kalt mendapat umlaut dan -e- sebelum -sten.
? | Dieses Handy ist besser als das alte. | Dieses Handy ist guter als das alte. / Dieses Handy ist mehr gut als das alte. | HP ini lebih bagus daripada yang lama. | gut tidak beraturan: besser, am besten; mehr gut tidak dipakai.
? | Mein Bruder ist so groß wie mein Vater. | Mein Bruder ist so groß als mein Vater. / Mein Bruder ist so größer wie mein Vater. | Saudara laki-laki saya sama tinggi dengan ayah saya. | Untuk kesamaan dipakai so … wie dengan bentuk dasar; als hanya setelah -er.`,

    "Anak kalimat: weil, dass, wenn": `
Ich komme heute nicht, ___ ich krank bin. | weil | denn / deshalb | Saya tidak datang hari ini karena saya sakit. | Kata kerja bin ada di akhir, jadi penghubungnya weil; denn dan deshalb tidak memindahkan kata kerja ke akhir.
Ich weiß, dass du morgen Geburtstag ___. | hast | haben / hat | Saya tahu bahwa besok kamu berulang tahun. | Kata kerja di akhir anak kalimat tetap dikonjugasi menurut subjek: du hast.
___ ich Zeit habe, gehe ich ins Kino. | Wenn | Dass / Denn | Kalau saya punya waktu, saya pergi ke bioskop. | wenn berarti kalau atau setiap kali; anak kalimat di depan membuat kalimat induk dimulai dengan kata kerja (gehe).
Wenn es morgen regnet, ___ zu Hause. | bleiben wir | wir bleiben / bleibt wir | Kalau besok hujan, kami tinggal di rumah. | Setelah anak kalimat di depan, kata kerja kalimat induk berada di posisi pertama, lalu subjek.
? | Er sagt, dass er keine Zeit hat. | Er sagt, dass er hat keine Zeit. / Er sagt, dass hat er keine Zeit. | Dia (laki-laki) bilang bahwa dia tidak punya waktu. | Dalam anak kalimat dengan dass, kata kerja hat pindah ke akhir.
? | Ich bin müde, weil ich lange gearbeitet habe. | Ich bin müde, weil ich habe lange gearbeitet. / Ich bin müde, weil habe ich lange gearbeitet. | Saya lelah karena saya bekerja lama. | Pada Perfekt dalam anak kalimat, kata kerja bantu habe berada paling akhir, setelah Partizip II.`,

    // ── B2 ──
    "Passiv: werden, Zustandspassiv, dan Passiv dengan modal": `
Das Museum ___ im Moment renoviert. | wird | ist / hat | Museum itu sedang direnovasi saat ini. | Proses yang sedang berlangsung memakai Vorgangspassiv: werden + Partizip II.
Die Tür ___ schon geöffnet, du kannst reingehen. | ist | wird / hat | Pintunya sudah terbuka, kamu bisa masuk. | Keadaan hasil memakai Zustandspassiv: sein + Partizip II.
Die Formulare müssen bis Montag ausgefüllt ___. | werden | worden / wird | Formulir-formulir itu harus diisi paling lambat Senin. | Passiv dengan modal: modal + Partizip II + werden (infinitif) di akhir.
Das Paket ___ gestern abgeholt. | wurde | wird / hat | Paket itu diambil kemarin. | Kejadian lampau dalam Passiv memakai wurde + Partizip II.
? | In diesem Restaurant wird nicht geraucht. | In diesem Restaurant ist nicht geraucht. / In diesem Restaurant wird nicht rauchen. | Di restoran ini orang tidak merokok. | Passiv tanpa subjek tetap memakai werden + Partizip II.
? | Der Fehler kann leicht korrigiert werden. | Der Fehler kann leicht korrigiert wird. / Der Fehler kann leicht werden korrigiert. | Kesalahan itu bisa diperbaiki dengan mudah. | Setelah modal: Partizip II lalu werden dalam bentuk infinitif di akhir.`,

    "Konjunktiv II untuk pengandaian dan kesopanan": `
Wenn ich reich ___, würde ich ein Haus kaufen. | wäre | bin / würde | Seandainya saya kaya, saya akan membeli rumah. | Pengandaian yang tidak nyata memakai Konjunktiv II: wäre untuk sein.
___ Sie mir bitte das Salz geben? | Könnten | Könnt / Konnten | Bisakah Anda tolong ambilkan garamnya? | Permintaan sopan memakai Konjunktiv II könnten; konnten adalah bentuk lampau.
Wenn wir mehr Zeit gehabt ___, wären wir länger geblieben. | hätten | wären / würden | Seandainya waktu itu kami punya lebih banyak waktu, kami akan tinggal lebih lama. | Pengandaian masa lalu: hätte/wäre + Partizip II; haben memakai hätten.
An deiner Stelle ___ ich zum Arzt gehen. | würde | werde / wäre | Kalau aku jadi kamu, aku akan pergi ke dokter. | Saran pengandaian memakai würde + infinitif.
? | Ich hätte gern ein Glas Wasser. | Ich habe gern ein Glas Wasser. / Ich würde gern ein Glas Wasser. | Saya mau segelas air. (memesan dengan sopan) | Ich hätte gern adalah rumus sopan untuk memesan; würde butuh infinitif.
? | Wenn es nicht regnen würde, könnten wir draußen essen. | Wenn es nicht regnen würde, können wir draußen essen. / Wenn es nicht regnet würde, könnten wir draußen essen. | Seandainya tidak hujan, kita bisa makan di luar. | Kedua bagian pengandaian memakai Konjunktiv II; würde + infinitif.`,

    "Relativsatz dengan preposisi": `
Das ist der Freund, mit ___ ich in den Urlaub fahre. | dem | den / der | Itu teman yang pergi berlibur bersama saya. | mit menuntut datif; Freund maskulin, jadi dem.
Die Firma, für ___ sie arbeitet, ist sehr groß. | die | der / den | Perusahaan tempat dia bekerja sangat besar. | für menuntut akusatif; Firma feminin, jadi die.
Das Haus, in ___ wir wohnen, ist alt. | dem | das / den | Rumah tempat kami tinggal sudah tua. | in untuk posisi (di mana) menuntut datif; Haus netral, jadi dem.
Die Leute, mit ___ ich spreche, kommen aus Polen. | denen | den / die | Orang-orang yang saya ajak bicara berasal dari Polandia. | Kata ganti relatif datif jamak adalah denen, bukan den.
? | Das ist das Thema, über das wir gestern gesprochen haben. | Das ist das Thema, das wir gestern über gesprochen haben. / Das ist das Thema, über das wir haben gestern gesprochen. | Itu topik yang kemarin kita bicarakan. | Preposisi di depan kata ganti relatif, kata kerja terkonjugasi di akhir.
? | Die Frau, von der ich das Buch habe, ist Ärztin. | Die Frau, von die ich das Buch habe, ist Ärztin. / Die Frau, der ich das Buch von habe, ist Ärztin. | Perempuan yang memberi saya buku itu adalah dokter. | von menuntut datif (der untuk feminin) dan harus berada di depan kata ganti relatif.`,

    "Kata penghubung dua bagian: zwar … aber, je … desto": `
Das Hotel war zwar teuer, ___ sehr schön. | aber | sondern / oder | Hotelnya memang mahal, tetapi sangat bagus. | zwar selalu berpasangan dengan aber.
Je länger ich in Berlin wohne, ___ besser gefällt es mir. | desto | als / dann | Makin lama saya tinggal di Berlin, makin saya suka. | je + komparatif berpasangan dengan desto (atau umso) + komparatif.
Sie spricht nicht nur Englisch, ___ auch Französisch. | sondern | aber / und | Dia tidak hanya berbahasa Inggris, tetapi juga Prancis. | nicht nur berpasangan dengan sondern auch.
Wir fahren entweder mit dem Zug ___ mit dem Auto. | oder | als / noch | Kami pergi naik kereta atau naik mobil. | entweder berpasangan dengan oder; noch berpasangan dengan weder.
? | Je mehr du übst, desto sicherer wirst du. | Je mehr du übst, desto sicherer du wirst. / Je mehr übst du, desto sicherer wirst du. | Makin banyak kamu berlatih, makin percaya diri kamu. | Setelah je kata kerja di akhir; setelah desto + komparatif kata kerja langsung menyusul.
? | Der Film war zwar lang, aber nie langweilig. | Der Film war zwar lang, sondern nie langweilig. / Der Film war zwar lang, und nie langweilig. | Filmnya memang panjang, tetapi tidak pernah membosankan. | zwar berpasangan dengan aber; sondern hanya setelah penyangkalan.`,

    // ── C1 ──
    "Nominalstil dalam bahasa resmi": `
___ des schlechten Wetters wurde das Konzert abgesagt. | Wegen | Weil / Trotz | Karena cuaca buruk, konser dibatalkan. | wegen + genitif menggantikan anak kalimat weil; weil adalah konjungsi.
Nach ___ des Studiums arbeitete sie bei einer Bank. | Abschluss | abschließen / abgeschlossen | Setelah menyelesaikan studinya, dia bekerja di sebuah bank. | Gaya nominal mengubah kata kerja abschließen menjadi kata benda Abschluss.
Bei ___ des Alarms müssen alle das Gebäude verlassen. | Ertönen | ertönen / Ertönung | Saat alarm berbunyi, semua orang harus meninggalkan gedung. | Infinitif bisa dijadikan kata benda netral berhuruf kapital: das Ertönen.
Zur ___ eines Kontos benötigen Sie Ihren Ausweis. | Eröffnung | eröffnen / eröffnet | Untuk membuka rekening, Anda memerlukan kartu identitas. | zur menuntut kata benda feminin; eröffnen dinominalkan menjadi die Eröffnung.
? | Aufgrund der hohen Nachfrage wurden die Preise erhöht. | Aufgrund die hohe Nachfrage wurden die Preise erhöht. / Weil der hohen Nachfrage wurden die Preise erhöht. | Karena tingginya permintaan, harga dinaikkan. | aufgrund adalah preposisi dengan genitif; weil adalah konjungsi.
? | Nach Eingang der Zahlung wird die Ware versandt. | Nach Eingang die Zahlung wird die Ware versandt. / Nachdem Eingang der Zahlung wird die Ware versandt. | Setelah pembayaran diterima, barang akan dikirim. | nach adalah preposisi + kata benda; nachdem adalah konjungsi yang butuh anak kalimat.`,

    "Konjunktiv I untuk kalimat tidak langsung": `
Die Ministerin erklärte, sie ___ mit dem Ergebnis zufrieden. | sei | seie / sind | Menteri (perempuan) menyatakan bahwa dia puas dengan hasilnya. | Konjunktiv I dari sein untuk orang ketiga tunggal adalah sei, tanpa akhiran.
Der Trainer sagte, die Mannschaft ___ hart trainiert. | habe | haben / sei | Pelatih mengatakan tim sudah berlatih keras. | Lampau dalam Konjunktiv I: habe + Partizip II; Mannschaft tunggal dan trainieren memakai haben.
Die Polizei berichtet, der Täter ___ geflohen. | sei | habe / seien | Polisi melaporkan bahwa pelaku telah melarikan diri. | fliehen memakai sein, jadi Konjunktiv I-nya sei + Partizip II.
Die Zeugen sagten, sie ___ nichts gehört. | hätten | habest / hättet | Para saksi mengatakan mereka tidak mendengar apa pun. | sie haben (Konj. I) sama dengan indikatif, jadi diganti Konjunktiv II hätten.
? | Er behauptet, er wisse nichts davon. | Er behauptet, er wisst nichts davon. / Er behauptet, er wissen nichts davon. | Dia (laki-laki) mengaku tidak tahu apa-apa tentang itu. | Konjunktiv I dibentuk dari batang infinitif + -e: wissen menjadi er wisse.
? | Sie sagte, sie komme morgen später. | Sie sagte, sie kömme morgen später. / Sie sagte, sie kommest morgen später. | Dia (perempuan) bilang besok dia datang lebih lambat. | Konjunktiv I orang ketiga tunggal: batang + -e, jadi sie komme.`,

    "Partizipialattribut: atribut partisip yang panjang": `
Nehmen Sie die vom Arzt ___ Tabletten regelmäßig. | verschriebenen | verschrieben / verschreibenden | Minumlah tablet yang diresepkan dokter secara teratur. | Partizip II bermakna pasif dan, sebagai atribut, mendapat akhiran kata sifat.
Die ständig ___ Energiekosten belasten viele Familien. | steigenden | steigende / gestiegen | Biaya energi yang terus naik membebani banyak keluarga. | Partizip I (-end) untuk proses berlangsung; setelah die jamak akhirannya -en.
Der gestern ___ Bericht enthält neue Zahlen. | veröffentlichte | veröffentlicht / veröffentlichende | Laporan yang diterbitkan kemarin memuat angka-angka baru. | Laporan diterbitkan (pasif), jadi Partizip II; setelah der akhirannya -e.
Die im Jahr 2020 ___ Firma hat jetzt 500 Mitarbeiter. | gegründete | gegründet / gründende | Perusahaan yang didirikan pada tahun 2020 kini punya 500 karyawan. | Perusahaan didirikan (pasif), jadi Partizip II dengan akhiran -e setelah die.
? | Das ist ein schnell wachsender Markt. | Das ist ein schnell gewachsen Markt. / Das ist ein schnell wachsend Markt. | Itu pasar yang tumbuh dengan cepat. | Partizip I menyatakan proses aktif dan mendapat akhiran kata sifat: wachsender.
? | Die von uns getroffene Entscheidung ist endgültig. | Die von uns treffende Entscheidung ist endgültig. / Die von uns getroffen Entscheidung ist endgültig. | Keputusan yang kami ambil sudah final. | Keputusan diambil (pasif), jadi Partizip II dengan akhiran: getroffene.`,

    "Modalpartikeln: doch, ja, eben, wohl": `
Komm ___ mit, das wird lustig! | doch | ja / wohl | Ayo ikut saja, pasti seru! | doch dalam ajakan melunakkan dan mendorong; ja dalam perintah terdengar seperti ancaman.
Du kennst ___ meinen Bruder, er war auf deiner Party. | ja | wohl / eben | Kamu kan sudah kenal saudara laki-lakiku, dia datang ke pestamu. | ja menandai hal yang sudah diketahui bersama.
Er ist nicht gekommen, er ist ___ krank. | wohl | ja / eben | Dia tidak datang; barangkali dia sakit. | wohl menyatakan dugaan (barangkali).
Das ist ___ so, da kann man nichts machen. | eben | wohl / etwa | Memang begitu adanya, tidak ada yang bisa dilakukan. | eben menyatakan keadaan yang harus diterima apa adanya.
? | Du hast ja einen neuen Haarschnitt! | Du hast wohl einen neuen Haarschnitt! / Du hast eben einen neuen Haarschnitt! | Wah, potongan rambutmu baru! (heran melihatnya) | ja juga dipakai untuk rasa heran terhadap hal yang baru terlihat.
? | Setz dich doch! | Setz dich wohl! / Setz dich ja! | Silakan duduk! (dengan ramah) | doch membuat perintah terdengar ramah; ja dalam perintah terdengar mengancam.`,

    // ── C2 ──
    "Funktionsverbgefüge": `
Kritiker haben die Pläne in Frage ___. | gestellt | gesetzt / gebracht | Para kritikus mempertanyakan rencana itu. | Gabungan tetapnya in Frage stellen; kata kerjanya tidak bisa diganti.
In der Sitzung hat sie das Problem zur Sprache ___. | gebracht | gestellt / genommen | Dalam rapat dia mengangkat masalah itu. | zur Sprache bringen berarti mengangkat atau membahas suatu hal.
Der Chef hat gestern eine Entscheidung ___. | getroffen | gemacht / genommen | Atasan itu mengambil keputusan kemarin. | Pasangan tetapnya eine Entscheidung treffen, bukan machen seperti dalam bahasa Inggris.
Wir nehmen Ihre Kritik gern ___ Kenntnis. | zur | in / auf | Kami dengan senang hati mencatat kritik Anda. | Gabungan tetapnya zur Kenntnis nehmen (mencatat, memperhatikan).
? | Er hat großen Wert auf Pünktlichkeit gelegt. | Er hat großen Wert auf Pünktlichkeit gemacht. / Er hat großen Wert auf Pünktlichkeit gestellt. | Dia (laki-laki) sangat mementingkan ketepatan waktu. | Gabungan tetapnya Wert auf etwas legen.
? | Die Opposition übte scharfe Kritik an dem Gesetz. | Die Opposition machte scharfe Kritik an dem Gesetz. / Die Opposition übte scharfe Kritik über das Gesetz. | Pihak oposisi melontarkan kritik tajam terhadap undang-undang itu. | Gabungan tetapnya Kritik an etwas üben, dengan preposisi an.`,

    "Surat resmi dan gaya kantor": `
Sehr ___ Damen und Herren, | geehrte | geehrter / liebe | Dengan hormat, | Sapaan resmi umum: Sehr geehrte Damen und Herren; geehrter hanya untuk Herr.
Mit freundlichen ___ | Grüßen | Gruß / Grüße | Hormat saya, | mit menuntut datif jamak: freundlichen Grüßen.
Ich ___ mich hiermit um die Stelle als Buchhalter. | bewerbe | bewirbe / bewerben | Dengan ini saya melamar posisi sebagai akuntan. | sich bewerben um; untuk ich batangnya tetap bewerb-, perubahan e ke i hanya untuk du dan er.
Vielen Dank für Ihre E-Mail ___ 12. Juni. | vom | am / von | Terima kasih atas email Anda tertanggal 12 Juni. | Tanggal surat dirujuk dengan vom (von dem) + tanggal.
? | Sehr geehrter Herr Wagner, vielen Dank für Ihre Nachricht. | Sehr geehrter Herr Wagner, Vielen Dank für Ihre Nachricht. / Sehr geehrte Herr Wagner, vielen Dank für Ihre Nachricht. | Bapak Wagner yang terhormat, terima kasih atas pesan Anda. | Setelah koma sapaan, kalimat dimulai huruf kecil; untuk Herr dipakai geehrter.
? | Ich freue mich auf Ihre Antwort. | Ich freue mich für Ihre Antwort. / Ich freue mich an Ihre Antwort. | Saya menantikan jawaban Anda. | sich freuen auf berarti menantikan sesuatu yang akan datang.`,

    "Hedging dan sikap hati-hati dalam tulisan akademik": `
Die Ergebnisse ___ auf einen Zusammenhang hindeuten. | dürften | dürfen / durften | Hasilnya kemungkinan besar menunjukkan adanya hubungan. | dürfte (Konjunktiv II) menyatakan dugaan kuat; dürfen berarti boleh.
Es ist ___, dass die Kosten weiter steigen. | anzunehmen | angenommen / annehmen | Dapat diduga bahwa biaya akan terus naik. | sein + zu + infinitif bermakna dapat atau harus: es ist anzunehmen.
Diese Lösung ist ___ ideal, denn sie hat mehrere Nachteile. | keineswegs | gewissermaßen / durchaus | Solusi ini sama sekali tidak ideal, karena punya beberapa kekurangan. | keineswegs menyangkal dengan tegas (sama sekali tidak).
Die Daten legen die Vermutung ___, dass das Medikament wirkt. | nahe | vor / auf | Data itu mengarah pada dugaan bahwa obat itu bekerja. | nahelegen (mengisyaratkan) adalah kata kerja terpisah; nahe pindah ke belakang.
? | Man kann davon ausgehen, dass die Zahlen stimmen. | Man kann darauf ausgehen, dass die Zahlen stimmen. / Man kann davon ausgehen, dass die Zahlen stimmt. | Dapat diasumsikan bahwa angka-angkanya benar. | ausgehen von berarti mengasumsikan, jadi davon; Zahlen jamak, jadi stimmen.
? | Dies lässt vermuten, dass der Effekt nur kurzfristig ist. | Dies lässt zu vermuten, dass der Effekt nur kurzfristig ist. / Dies lässt vermutet, dass der Effekt nur kurzfristig ist. | Hal ini mengisyaratkan bahwa efeknya hanya jangka pendek. | lassen diikuti infinitif tanpa zu: lässt vermuten.`,

    "Redewendungen sehari-hari": `
Fußball ist nicht mein ___. | Ding | Tasse Tee / Kaffee | Sepak bola bukan seleraku. | Idiom Jerman: nicht mein Ding; Tasse Tee adalah terjemahan dari bahasa Inggris.
Mit dieser Aussage hat er den Nagel auf den ___ getroffen. | Kopf | Punkt / Hammer | Dengan pernyataan itu dia tepat sasaran. | Idiom tetap: den Nagel auf den Kopf treffen.
Ich verstehe nur ___. | Bahnhof | Bus / Zug | Saya sama sekali tidak mengerti. | Idiom tetap: nur Bahnhof verstehen berarti tidak paham apa-apa.
Das ist mir ___. | Wurst | Käse / Brot | Aku tidak peduli soal itu. | Idiom santai: Das ist mir Wurst berarti tidak peduli.
? | Er hat Schwein gehabt. | Er hat Schwein bekommen. / Er ist Schwein gewesen. | Dia (laki-laki) beruntung. | Idiom tetap: Schwein haben berarti beruntung.
? | Du gehst mir auf die Nerven! | Du gehst mir auf den Nerven! / Du gehst mich auf die Nerven! | Kamu menyebalkan sekali! | Idiom: jemandem (datif) auf die Nerven gehen; auf + akusatif karena ada gerak.`,
  },
};

export default data;
