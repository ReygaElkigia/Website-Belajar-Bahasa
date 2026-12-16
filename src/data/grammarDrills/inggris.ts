import type { DrillFile } from "./parse";

/** Topik tambahan A1–A2 dan latihan tata bahasa bahasa Inggris. */
const data: DrillFile = {
  topics: [
    {
      unit: "kenalan",
      title: "Kalimat tanya dan negatif dengan do/does",
      body: "Bahasa Indonesia cukup menambah 'apakah' atau 'tidak'. Bahasa Inggris pakai do/does di depan subjek untuk bertanya, dan don't/doesn't sebelum kata kerja untuk menyangkal. Setelah does dan doesn't, kata kerjanya kembali ke bentuk dasar: She doesn't like tea, bukan She doesn't likes tea.",
      examples: `
Do you speak English? | Apakah kamu bisa berbahasa Inggris?
Where do you live? | Kamu tinggal di mana?
He doesn't eat meat. | Dia tidak makan daging.`,
    },
    {
      unit: "angka",
      title: "Bentuk jamak: -s, -es, dan tak beraturan",
      body: "Dalam bahasa Indonesia, kata benda setelah angka tidak berubah (dua buku). Bahasa Inggris wajib menambah -s atau -es kalau jumlahnya lebih dari satu: two books, three boxes. Ada juga kata tak beraturan yang perlu dihafal, misalnya child → children, man → men, dan person → people.",
      examples: `
I have two brothers. | Saya punya dua saudara laki-laki.
She bought three boxes. | Dia membeli tiga kotak.
They have four children. | Mereka punya empat anak.`,
    },
    {
      unit: "keluarga",
      title: "Kepemilikan: my, his, her, dan 's",
      body: "Dalam bahasa Indonesia pemilik ditaruh di belakang (buku saya), dalam bahasa Inggris di depan (my book). Untuk nama atau orang, tambahkan 's: Rina's mother artinya ibu Rina. Satu lagi, 'nya' tidak membedakan jenis kelamin, tapi bahasa Inggris membedakan his (laki-laki) dan her (perempuan).",
      examples: `
This is my brother. | Ini kakak laki-laki saya.
Andi's wife is a doctor. | Istri Andi seorang dokter.
She loves her father. | Dia menyayangi ayahnya.`,
    },
    {
      unit: "makan",
      title: "Benda tak terhitung: some, any, much, many",
      body: "Bahasa Inggris membedakan benda yang bisa dihitung (apple, egg) dan yang tidak (water, rice, milk). Benda tak terhitung tidak pakai a/an dan tidak diberi -s, jadi a rice dan rices itu keliru. Many untuk benda terhitung, much untuk yang tak terhitung. Some untuk kalimat positif, any untuk kalimat negatif atau pertanyaan.",
      examples: `
I'd like some water, please. | Saya mau air, ya.
We don't have any milk. | Kami tidak punya susu.
How many eggs do you need? | Kamu butuh berapa butir telur?`,
    },
    {
      unit: "waktu",
      title: "Preposisi waktu: at, on, in",
      body: "Bahasa Indonesia pakai 'pada' untuk hampir semua waktu, sedangkan bahasa Inggris punya tiga kata. At untuk jam (at 7 o'clock), on untuk hari dan tanggal (on Monday), in untuk bulan, tahun, dan bagian hari (in July, in the morning). Ada satu pengecualian yang sering terlupa: in the evening, tapi at night.",
      examples: `
The class starts at nine o'clock. | Kelasnya mulai jam sembilan.
I don't work on Sunday. | Saya tidak bekerja pada hari Minggu.
My birthday is in May. | Ulang tahun saya bulan Mei.`,
    },
    {
      unit: "arah",
      title: "There is dan there are",
      body: "Untuk bilang 'ada' benda di suatu tempat, bahasa Inggris pakai there is (tunggal) dan there are (jamak), bukan have. In the park have a café itu terjemahan kata per kata yang keliru. Untuk bertanya, tukar saja urutannya: Is there …? dan Are there …?",
      examples: `
There is a bank near the station. | Ada bank di dekat stasiun.
There are two hotels on this street. | Ada dua hotel di jalan ini.
Is there a pharmacy around here? | Apakah ada apotek di sekitar sini?`,
    },
    {
      unit: "kegiatan",
      title: "Present continuous: am/is/are + -ing",
      body: "Untuk kegiatan yang sedang berlangsung, bahasa Indonesia cukup menambah 'sedang', sedangkan bahasa Inggris pakai am/is/are + kata kerja -ing. Untuk kebiasaan, tetap pakai present simple (I work every day). Hati-hati jangan sampai to be-nya hilang (I working) atau kata kerjanya tetap bentuk dasar (I am work).",
      examples: `
I am cooking dinner now. | Saya sedang memasak makan malam.
She is talking on the phone. | Dia sedang menelepon.
They aren't working today. | Mereka tidak bekerja hari ini.`,
    },
    {
      unit: "hobi",
      title: "Suka dan ingin: like -ing, want to, would like",
      body: "Setelah like, love, dan enjoy, kata kerja kedua biasanya pakai -ing (I like swimming). Setelah want dan would like, kata kerja kedua pakai to + bentuk dasar (I want to swim). Banyak pelajar menempelkan dua kata kerja langsung seperti di bahasa Indonesia: I like swim, I want go. Dua-duanya salah.",
      examples: `
I like cooking. | Saya suka memasak.
We want to visit Lombok. | Kami ingin berkunjung ke Lombok.
Would you like to dance? | Maukah kamu berdansa?`,
    },
  ],
  drills: {
    "Urutan kata sama: subjek, predikat, objek": `
My mother ___ every morning. | cooks rice | rice cooks / is cook rice | Ibu saya memasak nasi setiap pagi. | Urutannya subjek, kata kerja, lalu objek. Jangan menambah is di depan kata kerja biasa.
? | They play football after school. | They football play after school. / Play they football after school. | Mereka bermain sepak bola sepulang sekolah. | Kata kerja langsung mengikuti subjek, lalu objek dan keterangan.
I have a ___. | new phone | phone new / phone is new | Saya punya ponsel baru. | Berbeda dari bahasa Indonesia, kata sifat diletakkan sebelum kata benda.
? | We watch TV in the evening. | We in the evening watch TV. / We watch in the evening TV. | Kami menonton TV pada malam hari. | Kata kerja dan objek tidak dipisah; keterangan waktu biasanya di akhir kalimat.
He reads ___ before bed. | a short story | a story short / short a story | Dia membaca cerita pendek sebelum tidur. | Kata sifat berada di antara artikel dan kata benda: a short story.
? | Anna loves her cat. | Her cat loves Anna. / Anna her cat loves. | Anna menyayangi kucingnya. | Pelaku di depan kata kerja, yang dikenai di belakangnya. Menukar posisi mengubah arti.`,

    "Kata kerja berubah menurut waktu": `
I ___ fried rice yesterday. | ate | eat / will eat | Saya makan nasi goreng kemarin. | Yesterday menunjukkan masa lalu, jadi eat berubah menjadi bentuk lampau ate.
We ___ our grandmother next week. | will visit | visited / visiting | Kami akan mengunjungi nenek minggu depan. | Untuk masa depan pakai will + bentuk dasar; bentuk -ing saja tidak bisa menjadi predikat.
? | I watched a film last night. | I watch a film last night. / I will watch a film last night. | Saya menonton film tadi malam. | Last night adalah masa lalu, jadi watch menjadi watched.
Tomorrow I ___ you after work. | will call | called / calling | Besok saya akan meneleponmu sepulang kerja. | Tomorrow menunjuk masa depan, jadi kata kerjanya memakai will + bentuk dasar.
They ___ in Surabaya two years ago. | lived | live / will live | Mereka tinggal di Surabaya dua tahun lalu. | Ago menandai masa lampau, jadi kata kerja beraturan mendapat -ed.
? | My brother works at a bank now. | My brother worked at a bank now. / My brother will work at a bank now. | Kakak laki-laki saya sekarang bekerja di bank. | Keadaan sekarang memakai present simple, bukan bentuk lampau atau masa depan.`,

    "'To be' wajib ada": `
My sister ___ a nurse. | is | are / am | Kakak perempuan saya perawat. | Kalimat tanpa kata kerja tetap perlu to be; subjek tunggal orang ketiga memakai is.
We ___ very tired today. | are | is / be | Kami sangat lelah hari ini. | We memakai are. Bentuk dasar be tidak dipakai langsung setelah subjek.
? | The food is delicious. | The food delicious. / The food be delicious. | Makanannya enak. | Kata sifat sebagai predikat tetap memerlukan to be, di sini is.
I ___ from Indonesia. | am | is / are | Saya berasal dari Indonesia. | Subjek I selalu memakai am.
? | They are at home now. | They at home now. / They is at home now. | Mereka sedang di rumah sekarang. | Sebelum keterangan tempat tetap perlu to be; they memakai are.
___ your father a doctor? | Is | Are / Does | Apakah ayahmu dokter? | Pertanyaan dengan to be dibuat dengan memindahkan is ke depan, tanpa do/does.`,

    "Artikel a, an, dan the": `
I eat ___ apple every day. | an | a / the | Saya makan sebuah apel setiap hari. | Apple diawali bunyi vokal, jadi memakai an.
She is ___ teacher. | a | an / the | Dia seorang guru. | Untuk menyebut profesi seseorang dipakai a; teacher diawali bunyi konsonan.
Can you close ___ door, please? | the | a / an | Tolong tutup pintunya. | Pintu yang dimaksud sudah jelas bagi pendengar, jadi memakai the.
He waited for ___ hour. | an | a / the | Dia menunggu selama satu jam. | Huruf h pada hour tidak dibaca, jadi bunyinya vokal dan memakai an.
? | I bought a book. The book is very good. | I bought the book. A book is very good. / I bought an book. The book is very good. | Saya membeli sebuah buku. Buku itu sangat bagus. | Benda yang baru disebut memakai a; saat disebut lagi memakai the.
? | She is a university student. | She is an university student. / She is university student. | Dia seorang mahasiswa. | University diawali bunyi /ju/ (konsonan), jadi memakai a. Artikel juga tidak boleh hilang.`,

    "Akhiran -s untuk dia": `
My father ___ coffee every morning. | drinks | drink / drinking | Ayah saya minum kopi setiap pagi. | My father sama dengan he, jadi kata kerja present simple mendapat -s.
She ___ TV in the evening. | watches | watchs / watch | Dia menonton TV pada malam hari. | Kata kerja berakhiran -ch, -sh, -s, -x, atau -o mendapat -es.
They ___ in Bandung. | live | lives / living | Mereka tinggal di Bandung. | Akhiran -s hanya untuk he, she, dan it; they memakai bentuk dasar.
Our cat ___ on the sofa every afternoon. | sleeps | sleep / sleeping | Kucing kami tidur di sofa setiap sore. | Our cat sama dengan it, jadi kata kerjanya mendapat -s.
? | My brother studies English. | My brother study English. / My brother studys English. | Kakak laki-laki saya belajar bahasa Inggris. | Konsonan + y berubah menjadi -ies: study menjadi studies.
? | Rina has two cats. | Rina have two cats. / Rina haves two cats. | Rina punya dua kucing. | Have untuk dia berubah menjadi has, bukan haves.`,

    "Kalimat tanya dan negatif dengan do/does": `
___ you speak Indonesian? | Do | Are / Does | Apakah kamu bisa berbahasa Indonesia? | Pertanyaan dengan kata kerja biasa memakai do untuk you, bukan are.
Where ___ your sister work? | does | do / is | Kakak perempuanmu bekerja di mana? | Subjek orang ketiga tunggal (your sister) memakai does.
I ___ like spicy food. | don't | not / am not | Saya tidak suka makanan pedas. | Kata kerja biasa disangkal dengan don't, bukan not saja atau am not.
He doesn't ___ in Jakarta. | live | lives / living | Dia tidak tinggal di Jakarta. | Setelah doesn't, kata kerja kembali ke bentuk dasar tanpa -s.
? | What do you do? | What are you do? / What you do? | Apa pekerjaanmu? | Pertanyaan dengan kata kerja biasa perlu do sebelum subjek; are tidak dipakai bersama kata kerja dasar.
? | Does she have a brother? | Does she has a brother? / Is she have a brother? | Apakah dia punya saudara laki-laki? | Setelah does, has kembali menjadi have.`,

    "Bentuk jamak: -s, -es, dan tak beraturan": `
I have three ___. | sisters | sister / sisteres | Saya punya tiga saudara perempuan. | Setelah angka lebih dari satu, kata benda wajib mendapat -s.
Can we have two ___ of water? | glasses | glass / glasss | Boleh kami minta dua gelas air? | Kata benda berakhiran -s, -sh, -ch, atau -x mendapat -es.
Ten ___ came to the party. | people | peoples / person | Sepuluh orang datang ke pesta. | Jamak dari person adalah people, tanpa -s.
She has two ___. | children | childs / child | Dia punya dua anak. | Child adalah kata tak beraturan; jamaknya children.
? | I bought six eggs. | I bought six egg. / I bought sixes eggs. | Saya membeli enam butir telur. | Hanya kata bendanya yang mendapat -s; angkanya tidak berubah.
? | I visited three cities last year. | I visited three citys last year. / I visited three city last year. | Saya mengunjungi tiga kota tahun lalu. | Konsonan + y menjadi -ies: city menjadi cities.`,

    "Kepemilikan: my, his, her, dan 's": `
Sari lives with ___ grandmother. | her | his / she | Sari tinggal bersama neneknya. | Pemiliknya Sari (perempuan), jadi memakai her.
Budi and ___ wife have two sons. | his | her / he | Budi dan istrinya punya dua anak laki-laki. | Pemiliknya Budi (laki-laki), jadi memakai his.
This is ___ car. | my father's | father my / my father | Ini mobil ayah saya. | Pemilik diletakkan di depan benda dan mendapat 's.
What is ___ name? | your | you / you're | Siapa namamu? | Kata kepemilikan untuk you adalah your. You're adalah singkatan you are.
? | Our house is near the school. | House our is near the school. / We house is near the school. | Rumah kami dekat sekolah. | Kata kepemilikan (our) ditaruh sebelum kata benda, bukan sesudahnya.
? | My sister's husband is from Bali. | My sister husband is from Bali. / Husband my sister is from Bali. | Suami kakak perempuan saya berasal dari Bali. | Pemilik (my sister) di depan dan mendapat 's, lalu diikuti bendanya.`,

    "Benda tak terhitung: some, any, much, many": `
Could I have ___ water, please? | some | an / many | Boleh saya minta air? | Water tak terhitung, jadi tidak memakai a/an atau many; dalam permintaan dipakai some.
We don't have ___ bread. | any | some / many | Kami tidak punya roti sama sekali. | Kalimat negatif memakai any; bread tak terhitung sehingga tidak memakai many.
How ___ sugar do you want? | much | many / lot | Kamu mau gula seberapa banyak? | Sugar tak terhitung, jadi bertanya dengan how much.
How ___ apples did you buy? | many | much / lot | Berapa buah apel yang kamu beli? | Apples terhitung dan jamak, jadi bertanya dengan how many.
? | I usually eat rice for lunch. | I usually eat a rice for lunch. / I usually eat rices for lunch. | Saya biasanya makan nasi untuk makan siang. | Rice tak terhitung: tanpa a dan tanpa -s.
? | She doesn't drink much coffee. | She doesn't drink many coffee. / She doesn't drink much coffees. | Dia tidak banyak minum kopi. | Coffee di sini tak terhitung, jadi memakai much dan tanpa -s.`,

    "Preposisi waktu: at, on, in": `
The film starts ___ 8 p.m. | at | on / in | Filmnya mulai jam 8 malam. | Jam memakai at.
Let's meet ___ Friday. | on | at / in | Ayo bertemu hari Jumat. | Nama hari memakai on.
We usually go to Bali ___ August. | in | on / at | Kami biasanya pergi ke Bali pada bulan Agustus. | Bulan dan tahun memakai in.
I drink tea ___ the afternoon. | in | on / at | Saya minum teh pada sore hari. | Bagian hari (the morning, the afternoon, the evening) memakai in.
? | My father works at night. | My father works in night. / My father works on night. | Ayah saya bekerja pada malam hari. | Night adalah pengecualian: at night, bukan in night.
? | She was born on 5 May 2010. | She was born in 5 May 2010. / She was born at 5 May 2010. | Dia lahir pada tanggal 5 Mei 2010. | Tanggal memakai on, walaupun disertai bulan dan tahun.`,

    "There is dan there are": `
There ___ a supermarket next to the school. | is | are / have | Ada supermarket di sebelah sekolah. | Satu benda memakai there is; 'ada' tidak diterjemahkan dengan have.
There ___ many restaurants in this area. | are | is / have | Ada banyak restoran di daerah ini. | Benda jamak (many restaurants) memakai there are.
___ there a toilet on this floor? | Is | Are / Has | Apakah ada toilet di lantai ini? | Untuk bertanya, is dipindah ke depan there; toilet tunggal.
There ___ any taxis at the airport. | aren't | isn't / don't have | Tidak ada taksi di bandara. | Taxis jamak, jadi negatifnya there aren't, bukan don't have.
? | There is a park behind the hospital. | Behind the hospital have a park. / There have a park behind the hospital. | Ada taman di belakang rumah sakit. | 'Ada' di suatu tempat diterjemahkan there is, bukan have.
? | Are there any banks near here? | Is there any banks near here? / There are any banks near here? | Apakah ada bank di dekat sini? | Banks jamak, jadi pertanyaannya Are there; are dipindah ke depan there.`,

    "Present continuous: am/is/are + -ing": `
Shh, the baby ___. | is sleeping | sleeping / is sleep | Sst, bayinya sedang tidur. | Kegiatan yang sedang berlangsung memakai is + -ing; to be tidak boleh hilang.
We ___ for the bus right now. | are waiting | waiting / are wait | Kami sedang menunggu bus sekarang. | We memakai are, lalu kata kerja mendapat -ing.
Look! It ___ outside. | is raining | rains / raining | Lihat! Di luar sedang hujan. | Look! menunjukkan hal yang terjadi saat ini, jadi memakai is + -ing.
My mother ___ in the kitchen at the moment. | is cooking | cooks / cook | Ibu saya sedang memasak di dapur saat ini. | At the moment menandai kegiatan yang sedang berlangsung, bukan kebiasaan.
? | I go to the gym every Monday. | I am go to the gym every Monday. / I going to the gym every Monday. | Saya pergi ke pusat kebugaran setiap Senin. | Kebiasaan memakai present simple. Am + bentuk dasar dan -ing tanpa am sama-sama keliru.
? | What are you doing now? | What do you doing now? / What you are doing now? | Kamu sedang apa sekarang? | Pertanyaan present continuous memakai are di depan subjek, bukan do.`,

    "Suka dan ingin: like -ing, want to, would like": `
My brother enjoys ___ football. | playing | play / to play | Kakak saya senang bermain sepak bola. | Enjoy selalu diikuti kata kerja -ing, tidak pernah to + kata kerja.
I want ___ a guitar. | to buy | buy / buying | Saya ingin membeli gitar. | Setelah want, kata kerja kedua memakai to + bentuk dasar.
Would you like ___ with us on Saturday? | to come | come / coming | Mau ikut dengan kami hari Sabtu? | Would like diikuti to + bentuk dasar.
She loves ___ novels. | reading | read / reads | Dia suka sekali membaca novel. | Setelah love, kata kerja kedua tidak boleh bentuk dasar atau -s; pakai -ing.
? | We like watching films at home. | We like watch films at home. / We like watches films at home. | Kami suka menonton film di rumah. | Dua kata kerja tidak ditempel langsung; setelah like pakai -ing.
? | He wants to learn Japanese. | He wants learn Japanese. / He wants learning Japanese. | Dia ingin belajar bahasa Jepang. | Setelah want, pakai to + bentuk dasar, bukan bentuk dasar saja atau -ing.`,

    "Past simple: -ed dan kata kerja tak beraturan": `
We ___ to the beach last Sunday. | went | goed / go | Kami pergi ke pantai hari Minggu lalu. | Go tak beraturan; bentuk lampaunya went, bukan goed.
I ___ my grandparents yesterday. | visited | visit / visitted | Saya mengunjungi kakek dan nenek kemarin. | Visit beraturan, cukup ditambah -ed tanpa menggandakan t.
Did you ___ the news? | see | saw / seen | Apakah kamu melihat beritanya? | Setelah did, kata kerja kembali ke bentuk dasar.
She ___ come to class yesterday. | didn't | doesn't / wasn't | Dia tidak masuk kelas kemarin. | Negatif past simple untuk kata kerja biasa memakai didn't + bentuk dasar.
? | They bought a new house last year. | They buyed a new house last year. / They buy a new house last year. | Mereka membeli rumah baru tahun lalu. | Buy tak beraturan; bentuk lampaunya bought.
? | Where did you stay in Bali? | Where did you stayed in Bali? / Where you stayed in Bali? | Kamu menginap di mana di Bali? | Pertanyaan lampau memakai did + subjek + bentuk dasar; -ed tidak dipakai dua kali.`,

    "Present perfect untuk pernah dan sudah": `
I have never ___ sushi. | eaten | ate / eat | Saya belum pernah makan sushi. | Present perfect memakai have + bentuk ketiga; bentuk ketiga eat adalah eaten.
___ you ever been to Lombok? | Have | Did / Are | Apakah kamu pernah ke Lombok? | Been adalah bentuk ketiga, jadi pertanyaannya memakai have.
She ___ already finished her work. | has | have / is | Dia sudah menyelesaikan pekerjaannya. | Subjek she memakai has + bentuk ketiga.
We ___ that film last week. | saw | have seen / seen | Kami menonton film itu minggu lalu. | Waktu lampau yang jelas (last week) memakai past simple, bukan present perfect.
? | I have lost my keys. | I have lose my keys. / I have losted my keys. | Saya kehilangan kunci (dan belum menemukannya). | Setelah have pakai bentuk ketiga; lose tak beraturan menjadi lost.
? | Have you cleaned your room yet? | Did you cleaned your room yet? / Have you clean your room yet? | Apakah kamu sudah membersihkan kamarmu? | Have + subjek + bentuk ketiga (cleaned); setelah did tidak boleh -ed.`,

    "Masa depan: will dan going to": `
I ___ help you with your bag. | will | will to / am going | Saya akan membantumu membawa tas. | Will langsung diikuti bentuk dasar tanpa to; am going perlu to.
We are going ___ our uncle in Medan next month. | to visit | visit / visiting | Kami akan mengunjungi paman di Medan bulan depan. | Be going diikuti to + bentuk dasar.
Look at those dark clouds! It ___ rain. | is going to | will to / going to | Lihat awan gelap itu! Sebentar lagi hujan. | Ramalan dari bukti yang terlihat memakai be going to; is tidak boleh hilang.
She ___ be twenty next year. | will | is / wills | Tahun depan dia akan berumur dua puluh tahun. | Will tidak pernah mendapat -s dan langsung diikuti bentuk dasar.
? | I'm going to study medicine next year. | I going to study medicine next year. / I'm going to studying medicine next year. | Saya akan kuliah kedokteran tahun depan. | Rencana memakai am/is/are + going to + bentuk dasar.
? | Don't worry, I won't tell anyone. | Don't worry, I will not to tell anyone. / Don't worry, I don't will tell anyone. | Tenang, saya tidak akan memberi tahu siapa pun. | Negatif will adalah won't atau will not + bentuk dasar, tanpa to dan tanpa don't.`,

    "Perbandingan: -er than dan more … than": `
My brother is ___ than me. | taller | more tall / tallest | Kakak saya lebih tinggi daripada saya. | Kata sifat pendek mendapat -er; -est berarti paling.
This bag is ___ than that one. | more expensive | expensiver / most expensive | Tas ini lebih mahal daripada yang itu. | Kata sifat panjang memakai more, bukan -er.
Today is ___ than yesterday. | hotter | hoter / more hot | Hari ini lebih panas daripada kemarin. | Konsonan akhir setelah satu vokal pendek digandakan: hot menjadi hotter.
This is the ___ restaurant in town. | best | goodest / better | Ini restoran terbaik di kota. | Good tak beraturan: better (lebih), best (paling).
? | My English is worse than my sister's. | My English is badder than my sister's. / My English is more bad than my sister's. | Bahasa Inggris saya lebih buruk daripada bahasa Inggris kakak saya. | Bad tak beraturan: worse (lebih), worst (paling).
? | Trains are faster than buses. | Trains are more fast than buses. / Trains are faster from buses. | Kereta lebih cepat daripada bus. | 'Daripada' diterjemahkan than, bukan from; fast cukup ditambah -er.`,

    "Kalimat pengandaian tipe 2 dan 3": `
If I ___ rich, I would travel around the world. | were | am / will be | Seandainya saya kaya, saya akan keliling dunia. | Pengandaian tidak nyata sekarang memakai bentuk lampau; gaya baku memakai were.
If she had studied harder, she ___ the exam. | would have passed | would passed / will pass | Kalau dia belajar lebih giat, dia pasti sudah lulus ujian itu. | Tipe 3 memakai if + past perfect, lalu would have + bentuk ketiga.
If we ___ a car, we could drive to Bandung. | had | have / would have | Seandainya kami punya mobil, kami bisa menyetir ke Bandung. | Tipe 2 memakai past simple di anak kalimat if; would tidak dipakai setelah if.
What would you do if you ___ the lottery? | won | win / would win | Apa yang akan kamu lakukan kalau kamu menang lotre? | Bila induk kalimat memakai would, anak kalimat if memakai past simple.
? | If I had known, I would have told you. | If I had knew, I would have told you. / If I would have known, I would have told you. | Kalau waktu itu saya tahu, saya pasti sudah memberitahumu. | Past perfect memakai had + bentuk ketiga (known); would tidak dipakai di anak kalimat if.
? | I wouldn't do that if I were you. | I won't do that if I were you. / I wouldn't do that if I am you. | Kalau saya jadi kamu, saya tidak akan melakukan itu. | Nasihat tipe 2: would di induk kalimat dan if I were you.`,

    "Kalimat pasif di berbagai kala": `
The road ___ repaired at the moment. | is being | is / has being | Jalan itu sedang diperbaiki saat ini. | Pasif yang sedang berlangsung memakai is being + bentuk ketiga.
This house ___ in 1950. | was built | built / is built | Rumah ini dibangun pada tahun 1950. | Pasif lampau memakai was/were + bentuk ketiga; tanpa was artinya menjadi aktif.
The winners ___ announced tomorrow. | will be | will / will been | Para pemenang akan diumumkan besok. | Pasif masa depan memakai will be + bentuk ketiga.
The documents have ___ signed by the director. | been | be / being | Dokumen-dokumen itu telah ditandatangani oleh direktur. | Pasif present perfect memakai have/has been + bentuk ketiga.
? | English is spoken in many countries. | English is speak in many countries. / English speaks in many countries. | Bahasa Inggris dituturkan di banyak negara. | Pasif memakai be + bentuk ketiga (spoken), bukan bentuk dasar.
? | My phone was stolen last night. | My phone stolen last night. / My phone was stole last night. | Ponsel saya dicuri tadi malam. | Pasif lampau perlu was dan bentuk ketiga stolen, bukan bentuk lampau stole.`,

    "Kalimat tidak langsung (reported speech)": `
Yesterday Tom said that he ___ hungry. | was | is / were | Kemarin Tom bilang bahwa dia lapar. | Ucapan kemarin dilaporkan dengan kala mundur: is menjadi was; he memakai was.
She asked me where I ___. | lived | did I live / do I live | Dia bertanya kepada saya di mana saya tinggal. | Pertanyaan yang dilaporkan memakai susunan kalimat biasa, tanpa did/do.
He told me he ___ call me the next day. | would | will / is | Dia bilang dia akan menelepon saya keesokan harinya. | Will mundur menjadi would saat dilaporkan dari sudut pandang lampau.
They asked me ___ I liked spicy food. | if | that / do | Mereka bertanya apakah saya suka makanan pedas. | Pertanyaan ya/tidak yang dilaporkan memakai if atau whether.
? | She asked me what time it was. | She asked me what time was it. / She asked me what time is it. | Dia bertanya kepada saya jam berapa saat itu. | Dalam pertanyaan tidak langsung subjek mendahului kata kerja, dan kalanya mundur.
? | He said that he had finished the report. | He said me that he had finished the report. / He told that he had finished the report. | Dia bilang bahwa dia sudah menyelesaikan laporannya. | Said tidak langsung diikuti orang; told wajib diikuti orang (told me).`,

    "Klausa relatif: who, which, that, whose": `
The woman ___ lives next door is a doctor. | who | which / whose | Perempuan yang tinggal di sebelah adalah dokter. | Untuk orang dipakai who; which untuk benda dan whose untuk kepemilikan.
I lost the book ___ you gave me. | that | who / whose | Saya menghilangkan buku yang kamu berikan kepada saya. | Untuk benda dalam klausa penentu dipakai that atau which, bukan who.
That's the boy ___ father owns the café. | whose | who / who's | Itu anak laki-laki yang ayahnya pemilik kafe itu. | Whose menyatakan kepemilikan ('yang ... -nya'); who's adalah singkatan who is.
Jakarta, ___ is the capital, is very crowded. | which | that / who | Jakarta, yang merupakan ibu kota, sangat padat. | Klausa tambahan dengan koma tidak boleh memakai that; untuk tempat dan benda dipakai which.
? | My brother, who lives in Bali, is a chef. | My brother, that lives in Bali, is a chef. / My brother, which lives in Bali, is a chef. | Kakak saya, yang tinggal di Bali, seorang koki. | Klausa tambahan dengan koma untuk orang memakai who; that tidak boleh dipakai di sini.
? | The car that I bought last year is already broken. | The car that I bought it last year is already broken. / The car who I bought last year is already broken. | Mobil yang saya beli tahun lalu sudah rusak. | Objek tidak diulang dengan it seperti '-nya'; untuk benda pakai that atau which.`,

    "Inversi untuk penekanan": `
Never ___ such a beautiful sunset. | have I seen | I have seen / I saw | Belum pernah saya melihat matahari terbenam seindah itu. | Setelah never di awal kalimat, kata kerja bantu mendahului subjek.
Rarely ___ she complain about her work. | does | she does / is | Jarang sekali dia mengeluh tentang pekerjaannya. | Rarely di awal memicu inversi; kalimat present simple memakai does + subjek + bentuk dasar.
Not only ___ late, but he also forgot the documents. | was he | he was / he did be | Dia tidak hanya terlambat, tetapi juga lupa membawa dokumennya. | Not only di awal kalimat diikuti kata kerja bantu lalu subjek: was he.
No sooner had we sat down ___ the phone rang. | than | when / then | Begitu kami duduk, telepon langsung berdering. | Pasangan no sooner selalu than, bukan when atau then.
? | Only then did I realise my mistake. | Only then I realised my mistake. / Only then I did realise my mistake. | Baru saat itulah saya menyadari kesalahan saya. | Only then di awal kalimat memicu inversi: did + subjek + bentuk dasar.
? | Under no circumstances should you open this door. | Under no circumstances you should open this door. / Under no circumstances should you to open this door. | Dalam keadaan apa pun, Anda tidak boleh membuka pintu ini. | Ungkapan negatif di awal kalimat diikuti inversi; should tidak diikuti to.`,

    "Kalimat cleft: It is … that dan What … is": `
It was my sister ___ broke the window, not me. | who | which / what | Yang memecahkan jendela itu kakak saya, bukan saya. | Dalam cleft It was … yang menyorot orang, dipakai who atau that.
___ I need is a long holiday. | What | That / It | Yang saya butuhkan adalah liburan panjang. | Cleft yang menyorot benda atau gagasan dibuka dengan What … is.
It was in 2015 ___ we first met. | that | which / what | Pada tahun 2015-lah kami pertama kali bertemu. | Keterangan waktu yang disorot dengan It was … diikuti that.
What surprised me most ___ the price. | was | were / it was | Yang paling mengejutkan saya adalah harganya. | Bagian What … dianggap tunggal dan langsung diikuti was, tanpa it.
? | It is the teacher who decides, not the students. | It is the teacher decides, not the students. / It is the teacher which decides, not the students. | Yang memutuskan adalah gurunya, bukan murid-muridnya. | Cleft It is … wajib memakai who/that, dan untuk orang tidak dipakai which.
? | What she did was call the police immediately. | What she did was she called the police immediately. / What she did it was call the police immediately. | Yang dia lakukan adalah langsung menelepon polisi. | Setelah What … did was, tindakan ditulis dengan bentuk dasar tanpa mengulang subjek.`,

    "Nominalisasi dalam tulisan akademik": `
The ___ of the new airport took five years. | construction | construct / constructing | Pembangunan bandara baru itu memakan waktu lima tahun. | Setelah the dan sebelum of diperlukan kata benda: construct menjadi construction.
The committee made a final ___ yesterday. | decision | decide / decided | Komite membuat keputusan akhir kemarin. | Make a … memerlukan kata benda; bentuk benda dari decide adalah decision.
There has been a rapid ___ in online shopping. | growth | grow / grown | Terjadi pertumbuhan pesat dalam belanja daring. | Setelah a rapid diperlukan kata benda: grow menjadi growth.
A careful ___ of the data is required. | analysis | analyse / analysing | Analisis data yang cermat diperlukan. | Setelah a careful diperlukan kata benda: analyse menjadi analysis.
? | The failure of the project led to job losses. | The fail of the project led to job losses. / The failed of the project led to job losses. | Kegagalan proyek itu menyebabkan hilangnya lapangan kerja. | Kata benda dari fail adalah failure; fail dan failed tidak bisa menjadi subjek setelah the.
? | The introduction of the new policy reduced costs. | The introduce of the new policy reduced costs. / The introducing the new policy reduced costs. | Penerapan kebijakan baru itu menekan biaya. | Kata benda dari introduce adalah introduction, diikuti of + objek.`,

    "Modal untuk dugaan di masa lalu": `
The streets are wet. It must ___ rained last night. | have | has / had | Jalanan basah. Pasti tadi malam hujan. | Dugaan tentang masa lalu memakai modal + have + bentuk ketiga; have tidak berubah.
She can't have ___ the email; she has no internet. | received | receive / receiving | Dia tidak mungkin sudah menerima surelnya; dia tidak punya internet. | Setelah can't have dipakai bentuk ketiga.
You ___ have told me earlier; now it's too late. | should | must / can | Seharusnya kamu memberi tahu saya lebih awal; sekarang sudah terlambat. | Should have menyatakan hal yang seharusnya terjadi tetapi tidak; must have berarti pasti sudah.
He ___ have taken the wrong bus; I'm not sure. | might | must / should | Mungkin dia salah naik bus; saya tidak yakin. | Might have untuk dugaan yang tidak pasti; must have berarti yakin.
? | They must have forgotten about the meeting. | They must forgot about the meeting. / They must had forgotten about the meeting. | Mereka pasti lupa tentang rapat itu. | Modal tidak diikuti bentuk lampau; dugaan lampau memakai must have + bentuk ketiga.
? | I shouldn't have eaten so much. | I shouldn't eat so much yesterday. / I shouldn't have ate so much. | Seharusnya saya tidak makan sebanyak itu. | Penyesalan masa lalu memakai shouldn't have + bentuk ketiga (eaten), bukan bentuk lampau.`,

    "Subjunctive dan bentuk resmi": `
The doctor recommended that he ___ smoking. | stop | to stop / stopping | Dokter menyarankan agar dia berhenti merokok. | Setelah recommend that, dipakai subjek + bentuk dasar, tanpa to atau -ing.
It is essential that every student ___ the form by Friday. | submit | to submit / submitting | Sangat penting setiap siswa menyerahkan formulir paling lambat hari Jumat. | Setelah it is essential that, kata kerja memakai bentuk dasar untuk semua subjek.
? | The manager insisted that she be present. | The manager insisted that she to be present. / The manager insisted that she being present. | Manajer bersikeras agar dia hadir. | Subjunctive memakai be untuk semua subjek, tanpa to dan tanpa -ing.
___ that as it may, the decision is final. | Be | Being / It is | Walau demikian, keputusannya sudah final. | Be that as it may adalah ungkapan baku dengan bentuk dasar be di awal.
The board demanded that the report ___ rewritten. | be | to be / been | Dewan menuntut agar laporan itu ditulis ulang. | Setelah demand that, pasif subjunctive memakai be + bentuk ketiga.
? | If need be, we can postpone the launch. | If need is, we can postpone the launch. / If needs to be, we can postpone the launch. | Kalau perlu, kita bisa menunda peluncurannya. | If need be adalah ungkapan baku subjunctive dengan bentuk dasar be.`,

    "Hedging: menahan klaim dalam tulisan ilmiah": `
The results ___ to support this theory. | appear | appears / appearing | Hasilnya tampak mendukung teori ini. | Subjek jamak memakai appear; appear to menahan klaim agar tidak mutlak.
Young people tend ___ more time online. | to spend | spending / spend | Anak muda cenderung menghabiskan lebih banyak waktu di internet. | Tend selalu diikuti to + bentuk dasar.
This method is, ___, the most efficient option available. | arguably | arguable / argue | Metode ini bisa dibilang pilihan paling efisien yang tersedia. | Kata keterangan arguably menahan klaim; arguable adalah kata sifat.
The data suggest that the effect ___ be temporary. | may | must / is | Data menunjukkan bahwa efeknya mungkin sementara. | May menyatakan kemungkinan; must terlalu yakin, dan is tidak bisa diikuti be.
? | To some extent, the policy has been successful. | To some extents, the policy has been successful. / In some extent, the policy has been successful. | Sampai batas tertentu, kebijakan itu berhasil. | Ungkapan bakunya to some extent: preposisi to dan extent tunggal.
? | It could be argued that the study is too small. | It could be argue that the study is too small. / It could argued that the study is too small. | Dapat dikatakan bahwa penelitian itu terlalu kecil. | Pasif setelah modal memakai be + bentuk ketiga: could be argued.`,

    "Register: formal, netral, dan santai": `
Please ___ the attached form and return it by Friday. | complete | fill / fill up | Mohon lengkapi formulir terlampir dan kembalikan paling lambat hari Jumat. | Dalam surat resmi dipakai complete. Fill perlu in/out, dan fill up berarti mengisi penuh.
Customers may ___ further information from our website. | obtain | get on / gets | Pelanggan dapat memperoleh informasi lebih lanjut dari situs web kami. | Obtain adalah padanan resmi get; setelah may dipakai bentuk dasar.
? | Dear Sir or Madam, I am writing to apply for the position. | Hey Sir or Madam, I am writing to apply for the position. / Dear Sir or Madam, I write you for apply the position. | Dengan hormat, saya menulis untuk melamar posisi tersebut. | Surat resmi dibuka dengan Dear dan memakai I am writing to + bentuk dasar.
Please do not ___ to contact us if you have any questions. | hesitate | hesitating / be hesitate | Jangan ragu menghubungi kami jika ada pertanyaan. | Ungkapan baku surat resmi: do not hesitate to; setelah do not dipakai bentuk dasar.
? | Smoking is prohibited in this building. | Smoking is prohibit in this building. / Smoking is no allowed in this building. | Dilarang merokok di gedung ini. | Pengumuman resmi memakai pasif is prohibited; bentuk ketiga wajib dan negatifnya not, bukan no.
? | Could you let me know when you are available? | Could you let me know when are you available? / Could you let me known when you are available? | Bisakah Anda memberi tahu saya kapan Anda ada waktu? | Permintaan netral yang sopan; dalam pertanyaan tidak langsung subjek mendahului kata kerja.`,

    "Ellipsis dan substitusi": `
Will it rain tomorrow? I hope ___. | not | no / don't | Apakah besok akan hujan? Semoga tidak. | Jawaban negatif yang menggantikan seluruh klausa memakai not: I hope not.
Is she coming to the party? I think ___. | so | it / that | Apakah dia datang ke pesta? Saya rasa iya. | So menggantikan klausa yang sudah disebut setelah think, hope, dan believe.
I wanted to call you, but I forgot ___. | to | it / to do | Saya ingin meneleponmu, tetapi saya lupa. | Kata kerja setelah to dihilangkan karena sudah jelas; to tetap ditulis.
These shoes are too small. Do you have bigger ___? | ones | one / it | Sepatu ini terlalu kecil. Ada yang lebih besar? | Ones menggantikan kata benda jamak (shoes) yang sudah disebut.
? | She can speak French, and so can her brother. | She can speak French, and so does her brother. / She can speak French, and so her brother can. | Dia bisa berbahasa Prancis, begitu juga kakaknya. | So + kata kerja bantu yang sama (can) + subjek, dengan susunan terbalik.
? | I haven't finished the report, but I will do so tomorrow. | I haven't finished the report, but I will do it so tomorrow. / I haven't finished the report, but I will so tomorrow. | Saya belum menyelesaikan laporannya, tetapi akan melakukannya besok. | Do so menggantikan seluruh tindakan yang sudah disebut, tanpa tambahan it.`,
  },
};

export default data;
