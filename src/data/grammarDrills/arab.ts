import type { DrillFile } from "./parse";

/** Topik tambahan A1–A2 dan latihan tata bahasa bahasa Arab. */
const data: DrillFile = {
  topics: [
    {
      unit: "angka",
      title: "Bilangan 3–10: gender terbalik",
      body: "Angka 3 sampai 10 memakai gender kebalikan dari kata bendanya: kata benda maskulin memakai angka berakhiran ة (ثلاثة كتب), kata benda feminin memakai angka tanpa ة (ثلاث سيارات). Gender dilihat dari bentuk tunggalnya, dan kata bendanya diletakkan sesudah angka dalam bentuk jamak. Jebakannya, pelajar sering memakai bentuk tunggal seperti 'tiga buku', padahal yang benar ثلاثة كتب, bukan ثلاثة كتاب.",
      examples: `
عندي ثلاثة إخوة. | ʿindī thalāthat ikhwa. | Saya punya tiga saudara laki-laki.
اشتريت خمس تفاحات. | ishtaraytu khams tuffāḥāt. | Saya membeli lima buah apel.
في الصف عشرة طلاب. | fī aṣ-ṣaff ʿasharat ṭullāb. | Di kelas ada sepuluh pelajar.`,
    },
    {
      unit: "keluarga",
      title: "Akhiran kepemilikan: ـي, ـك, ـه, ـها",
      body: "Kepemilikan ditempelkan sebagai akhiran pada kata benda: بيتي (rumahku), بيتكَ atau بيتكِ (rumahmu, lk atau pr), بيته (rumahnya, lk), بيتها (rumahnya, pr), بيتنا (rumah kami). Berbeda dengan 'nya' dalam bahasa Indonesia, akhiran ini membedakan gender pemiliknya. Kata berakhiran ة berubah menjadi ت sebelum akhiran (زوجة menjadi زوجتي), dan kata yang sudah berakhiran kepemilikan tidak boleh diberi ال.",
      examples: `
هذه أمي. | hādhihi ummī. | Ini ibu saya.
ما اسم أختكَ؟ | mā ism ukhtika? | Siapa nama saudara perempuanmu? (kepada laki-laki)
زوجها طبيب. | zawjuhā ṭabīb. | Suaminya seorang dokter.`,
    },
    {
      unit: "makan",
      title: "Iḍāfa: كوب شاي dan قائمة الطعام",
      body: "Dua kata benda digabung tanpa kata penghubung untuk makna 'segelas teh' atau 'restoran hotel': كوب شاي, مطعم الفندق. Kata pertama tidak pernah memakai ال dan tidak bertanwin; hanya kata terakhir yang menentukan apakah gabungan itu tentu atau tidak. Jika kata pertama berakhiran ة, bacaannya menjadi -at: قائمة الطعام (qāʾimat aṭ-ṭaʿām). Jebakan umum adalah memberi ال pada kata pertama, misalnya الكوب الشاي.",
      examples: `
أريد كوب شاي. | urīdu kūb shāy. | Saya mau segelas teh.
قائمة الطعام من فضلك. | qāʾimat aṭ-ṭaʿām min faḍlik. | Tolong daftar menunya.
مطعم الفندق مغلق. | maṭʿam al-funduq mughlaq. | Restoran hotel itu tutup.`,
    },
    {
      unit: "waktu",
      title: "Menyebut jam: الساعة الثالثة",
      body: "Jam disebut dengan bilangan urutan feminin yang memakai ال, karena ساعة feminin: الساعة الثالثة (jam tiga), kecuali jam satu: الساعة الواحدة. Menit ditambahkan dengan و (lewat) atau dikurangi dengan إلا (kurang): الخامسة والنصف, الرابعة إلا ربعا. Jebakannya, 'setengah enam' dalam bahasa Indonesia adalah الخامسة والنصف, bukan السادسة والنصف.",
      examples: `
كم الساعة الآن؟ | kam as-sāʿa al-ān? | Jam berapa sekarang?
الساعة الخامسة والنصف. | as-sāʿa al-khāmisa wa-n-niṣf. | Sekarang jam setengah enam (5.30).
يبدأ الدرس في الساعة التاسعة. | yabdaʾu ad-dars fī as-sāʿa at-tāsiʿa. | Pelajaran dimulai pukul sembilan.`,
    },
    {
      unit: "arah",
      title: "Kalimat perintah dan larangan: اذهب, لا تذهب",
      body: "Perintah dibentuk dari kata kerja kini tanpa awalan ت: تذهب menjadi اذهب (pergilah). Bentuknya berubah menurut lawan bicara: اذهب untuk laki-laki, اذهبي untuk perempuan, اذهبوا untuk banyak orang. Larangan tidak memakai bentuk perintah, melainkan لا + kata kerja kini: لا تذهب, لا تذهبي, لا تذهبوا.",
      examples: `
انعطف يمينا عند الإشارة. | inʿaṭif yamīnan ʿinda al-ishāra. | Belok kanan di lampu lalu lintas.
امشي مستقيما يا سارة. | imshī mustaqīman yā sāra. | Sarah, jalan lurus saja.
لا تعبروا الشارع هنا. | lā taʿburū ash-shāriʿ hunā. | Jangan menyeberang jalan di sini (kepada banyak orang).`,
    },
    {
      unit: "belanja",
      title: "Kata tunjuk: هذا, هذه, ذلك, تلك",
      body: "هذا (ini) dan ذلك (itu) dipakai untuk kata benda maskulin, هذه dan تلك untuk feminin; jamak benda tak bernyawa dihitung feminin tunggal, jadi هذه الكتب. Perhatikan bedanya: هذا كتاب berarti 'ini sebuah buku', sedangkan هذا الكتاب berarti 'buku ini'. Untuk menanyakan harga, pakai بكم: بكم هذا؟",
      examples: `
بكم هذه الحقيبة؟ | bikam hādhihi al-ḥaqība? | Berapa harga tas ini?
هذا القميص جميل. | hādhā al-qamīṣ jamīl. | Kemeja ini bagus.
تلك السيارة غالية. | tilka as-sayyāra ghāliya. | Mobil itu mahal.`,
    },
    {
      unit: "kegiatan",
      title: "Kata kerja kini: أدرس, تدرس, يدرس",
      body: "Kata kerja masa kini dan kebiasaan memakai awalan penanda pelaku: أدرس (saya), تدرس (kamu lk, atau dia pr), يدرس (dia lk), ندرس (kami), sedangkan kamu perempuan memakai تدرسين. Karena bentuknya sudah menunjukkan pelaku, kata ganti boleh dihilangkan. Jebakan umum adalah memakai bentuk kamus (lampau) seperti درس untuk kegiatan sehari-hari; untuk menyangkal, cukup tambahkan لا: لا أعمل.",
      examples: `
أعمل في مكتب كل يوم. | aʿmalu fī maktab kull yawm. | Saya bekerja di kantor setiap hari.
أين تدرسين؟ | ayna tadrusīn? | Kamu (pr) belajar di mana?
لا ينام أخي مبكرا. | lā yanāmu akhī mubakkiran. | Saudara laki-laki saya tidak tidur cepat.`,
    },
    {
      unit: "hobi",
      title: "Suka dan ingin: أحب, أريد أن",
      body: "Kesukaan dinyatakan dengan أحب + masdar yang memakai ال (أحب السباحة) atau أحب أن + kata kerja kini. Keinginan memakai أريد أن + kata kerja kini yang juga disesuaikan dengan pelaku: أريد أن أسبح (saya ingin berenang), تريد أن تسبح (dia pr ingin berenang). Berbeda dengan bahasa Indonesia, dua kata kerja tidak boleh berderet langsung: أريد أسبح tanpa أن adalah bahasa lisan, bukan fuṣḥā.",
      examples: `
أحب كرة القدم. | uḥibbu kurat al-qadam. | Saya suka sepak bola.
تحب أختي الطبخ. | tuḥibbu ukhtī aṭ-ṭabkh. | Saudara perempuan saya suka memasak.
نريد أن نشاهد فيلما. | nurīdu an nushāhida fīlman. | Kami ingin menonton film.`,
    },
  ],
  drills: {
    "Kalimat tanpa 'adalah'": `
السيارة ___. | جديدة {jadīda} | الجديدة {al-jadīda} / تكون جديدة {takūnu jadīda} | Mobil itu baru. | Predikat kata sifat tanpa ال dan tanpa 'adalah'; السيارة الجديدة hanya frasa 'mobil baru itu'. | as-sayyāra jadīda.
أبي ___. | طبيب {ṭabīb} | يكون طبيب {yakūnu ṭabīb} / طبيبا {ṭabīban} | Ayah saya seorang dokter. | Kalimat nominal masa kini tidak butuh kata kerja; predikatnya tetap nominatif, bukan طبيبا. | abī ṭabīb.
الطقس ___ اليوم. | حار {ḥārr} | الحار {al-ḥārr} / حارا {ḥārran} | Cuaca hari ini panas. | Predikat berbentuk tak tentu dan nominatif; tanpa kata 'adalah' apa pun. | aṭ-ṭaqs ḥārr al-yawm.
الشاي ___ جدا. | ساخن {sākhin} | الساخن {as-sākhin} / يكون ساخن {yakūnu sākhin} | Tehnya panas sekali. | Kata sifat dengan ال menjadi keterangan, bukan predikat; predikat cukup ساخن. | ash-shāy sākhin jiddan.
? | المدينة جميلة. {al-madīna jamīla.} | المدينة الجميلة. {al-madīna al-jamīla.} / مدينة جميلة. {madīna jamīla.} | Kota itu indah. | Subjek tentu (ال) + predikat tak tentu membentuk kalimat; dua bentuk lain hanya frasa. | al-madīna jamīla.
? | نحن من إندونيسيا. {naḥnu min indūnīsiyā.} | نحن نكون من إندونيسيا. {naḥnu nakūnu min indūnīsiyā.} / كنا من إندونيسيا. {kunnā min indūnīsiyā.} | Kami berasal dari Indonesia. | Masa kini tidak memakai كان atau يكون sebagai 'adalah'; كنا berarti 'dulu kami'. | naḥnu min indūnīsiyā.`,

    "Maskulin dan feminin": `
أمي ___ في مدرسة. | معلمة {muʿallima} | معلم {muʿallim} / معلمات {muʿallimāt} | Ibu saya guru di sebuah sekolah. | Pekerjaan untuk perempuan memakai bentuk feminin berakhiran ة. | ummī muʿallima fī madrasa.
هذه السيارة ___. | صغيرة {ṣaghīra} | صغير {ṣaghīr} / صغار {ṣighār} | Mobil ini kecil. | سيارة feminin dan tunggal, jadi kata sifatnya juga feminin tunggal. | hādhihi as-sayyāra ṣaghīra.
أخي طالب، وأختي ___ أيضا. | طالبة {ṭāliba} | طالب {ṭālib} / طلاب {ṭullāb} | Saudara laki-laki saya pelajar, dan saudara perempuan saya juga pelajar. | Untuk perempuan, طالب menjadi طالبة. | akhī ṭālib, wa-ukhtī ṭāliba ayḍan.
الشمس ___ اليوم. | حارة {ḥārra} | حار {ḥārr} / حارون {ḥārrūn} | Matahari hari ini terik. | شمس feminin walau tanpa ة, jadi kata sifatnya ikut feminin. | ash-shams ḥārra al-yawm.
? | المعلمة سعيدة. {al-muʿallima saʿīda.} | المعلمة سعيد. {al-muʿallima saʿīd.} / المعلم سعيدة. {al-muʿallim saʿīda.} | Ibu guru itu senang. | Kata sifat harus sama gendernya dengan kata benda yang diterangkan. | al-muʿallima saʿīda.
? | مدينتي كبيرة وجميلة. {madīnatī kabīra wa-jamīla.} | مدينتي كبير وجميل. {madīnatī kabīr wa-jamīl.} / مدينتي كبيرة وجميل. {madīnatī kabīra wa-jamīl.} | Kota saya besar dan indah. | مدينة feminin, jadi setiap kata sifatnya berakhiran ة. | madīnatī kabīra wa-jamīla.`,

    "Kata sandang ال": `
اشتريت كتابا. ___ جميل. | الكتاب {al-kitāb} | كتاب {kitāb} / كتابا {kitāban} | Saya membeli sebuah buku. Buku itu bagus. | Benda yang sudah disebut sebelumnya menjadi tentu, jadi memakai ال. | ishtaraytu kitāban. al-kitāb jamīl.
البيت ___ قريب من البحر. | الكبير {al-kabīr} | الكبيرة {al-kabīra} / كبيرا {kabīran} | Rumah besar itu dekat dengan laut. | Kata sifat untuk kata benda ber-ال juga memakai ال dan gendernya sama. | al-bayt al-kabīr qarīb min al-baḥr.
في المدينة ___ جديد. | فندق {funduq} | الفندق {al-funduq} / فندقا {funduqan} | Di kota itu ada sebuah hotel baru. | 'Ada sebuah' memakai kata benda tak tentu tanpa ال. | fī al-madīna funduq jadīd.
رأيت ___ في الحديقة. | قطة {qiṭṭa} | القطة {al-qiṭṭa} / قطط {qiṭaṭ} | Saya melihat seekor kucing di taman. | Benda yang baru disebut pertama kali tidak memakai ال. | raʾaytu qiṭṭa fī al-ḥadīqa.
? | أحب الشاي بالحليب. {uḥibbu ash-shāy bi-l-ḥalīb.} | أحب شاي بالحليب. {uḥibbu shāy bi-l-ḥalīb.} / أحب الشاي الحليب. {uḥibbu ash-shāy al-ḥalīb.} | Saya suka teh susu. | Benda yang dibicarakan secara umum memakai ال, berbeda dengan bahasa Indonesia. | uḥibbu ash-shāy bi-l-ḥalīb.
? | الولد الصغير في المدرسة. {al-walad aṣ-ṣaghīr fī al-madrasa.} | ولد الصغير في المدرسة. {walad aṣ-ṣaghīr fī al-madrasa.} / الولد صغير في المدرسة. {al-walad ṣaghīr fī al-madrasa.} | Anak laki-laki kecil itu ada di sekolah. | Kata benda dan kata sifatnya sama-sama memakai ال; tanpa ال, صغير menjadi predikat. | al-walad aṣ-ṣaghīr fī al-madrasa.`,

    "Akar tiga huruf": `
أدرس في ___ قريبة من بيتي. | مدرسة {madrasa} | درس {dars} / دارس {dāris} | Saya belajar di sekolah yang dekat dengan rumah saya. | Pola مفعلة dari akar د ر س menunjukkan tempat belajar. | adrusu fī madrasa qarība min baytī.
يعمل أبي في ___ كبير. | مكتب {maktab} | كاتب {kātib} / كتاب {kitāb} | Ayah saya bekerja di kantor yang besar. | Pola مفعل dari akar ك ت ب menunjukkan tempat, yaitu kantor. | yaʿmalu abī fī maktab kabīr.
هذا الرجل ___ مشهور، كتب كتبا كثيرة. | كاتب {kātib} | مكتوب {maktūb} / مكتب {maktab} | Laki-laki ini penulis terkenal; ia menulis banyak buku. | Pola فاعل dari akar ك ت ب menunjukkan pelaku, yaitu penulis. | hādhā ar-rajul kātib mashhūr, kataba kutuban kathīra.
نأكل الغداء في ___ الجامعة. | مطعم {maṭʿam} | طعام {ṭaʿām} / مطعوم {maṭʿūm} | Kami makan siang di restoran kampus. | Pola مفعل dari akar ط ع م menunjukkan tempat makan. | naʾkulu al-ghadāʾ fī maṭʿam al-jāmiʿa.
? | يلعب الأطفال في الملعب. {yalʿabu al-aṭfāl fī al-malʿab.} | يلعب الأطفال في اللاعب. {yalʿabu al-aṭfāl fī al-lāʿib.} / يلعب الأطفال في الملعوب. {yalʿabu al-aṭfāl fī al-malʿūb.} | Anak-anak bermain di lapangan. | Dari akar ل ع ب, pola مفعل berarti tempat; لاعب adalah pemain. | yalʿabu al-aṭfāl fī al-malʿab.
? | يصلي المسلمون في المسجد يوم الجمعة. {yuṣallī al-muslimūn fī al-masjid yawm al-jumuʿa.} | يصلي المسلمون في الساجد يوم الجمعة. {yuṣallī al-muslimūn fī as-sājid yawm al-jumuʿa.} / يصلي المسلمون في المسجود يوم الجمعة. {yuṣallī al-muslimūn fī al-masjūd yawm al-jumuʿa.} | Umat Islam salat di masjid pada hari Jumat. | Dari akar س ج د, مسجد adalah tempat sujud; ساجد adalah orang yang sujud. | yuṣallī al-muslimūn fī al-masjid yawm al-jumuʿa.`,

    "Bilangan 3–10: gender terbalik": `
عندي ___ أقلام. | ثلاثة {thalātha} | ثلاث {thalāth} / ثالث {thālith} | Saya punya tiga pulpen. | قلم maskulin, jadi angkanya memakai ة. | ʿindī thalāthat aqlām.
في البيت ___ غرف. | أربع {arbaʿ} | أربعة {arbaʿa} / رابعة {rābiʿa} | Di rumah ada empat kamar. | غرفة feminin, jadi angkanya tanpa ة. | fī al-bayt arbaʿ ghuraf.
اشتريت خمسة ___. | كتب {kutub} | كتاب {kitāb} / كتابين {kitābayn} | Saya membeli lima buku. | Setelah angka 3–10, kata bendanya jamak, bukan tunggal. | ishtaraytu khamsat kutub.
تعمل أختي ___ أيام في الأسبوع. | ستة {sitta} | ست {sitt} / سادس {sādis} | Saudara perempuan saya bekerja enam hari seminggu. | يوم maskulin, jadi angkanya memakai ة. | taʿmalu ukhtī sittat ayyām fī al-usbūʿ.
? | عندنا سبع دجاجات. {ʿindanā sabʿ dajājāt.} | عندنا سبعة دجاجات. {ʿindanā sabʿat dajājāt.} / عندنا سبع دجاجة. {ʿindanā sabʿ dajāja.} | Kami punya tujuh ekor ayam. | دجاجة feminin, jadi angkanya tanpa ة, dan kata bendanya jamak. | ʿindanā sabʿ dajājāt.
? | سكنت هنا عشر سنوات. {sakantu hunā ʿashr sanawāt.} | سكنت هنا عشرة سنوات. {sakantu hunā ʿasharat sanawāt.} / سكنت هنا عشر سنة. {sakantu hunā ʿashr sana.} | Saya tinggal di sini selama sepuluh tahun. | سنة feminin, jadi angkanya عشر tanpa ة, diikuti jamak سنوات. | sakantu hunā ʿashr sanawāt.`,

    "Akhiran kepemilikan: ـي, ـك, ـه, ـها": `
أحمد مهندس، و___ ممرضة. | زوجته {zawjatuhu} | زوجتها {zawjatuhā} / الزوجته {az-zawjatuhu} | Ahmad seorang insinyur, dan istrinya seorang perawat. | Pemiliknya laki-laki, jadi ـه; ة pada زوجة berubah menjadi ت. | aḥmad muhandis, wa-zawjatuhu mumarriḍa.
هذه ___، اسمها سارة. | أختي {ukhtī} | أخت أنا {ukht anā} / الأختي {al-ukhtī} | Ini saudara perempuan saya, namanya Sarah. | 'Saya' sebagai pemilik menjadi akhiran ـي, bukan kata أنا, dan tanpa ال. | hādhihi ukhtī, ismuhā sāra.
هذه ___ الجديدة. | سيارتي {sayyāratī} | سيارة أنا {sayyārat anā} / السيارتي {as-sayyāratī} | Ini mobil baru saya. | ة berubah menjadi ت sebelum akhiran ـي, dan kata berakhiran milik tidak memakai ال. | hādhihi sayyāratī al-jadīda.
يا عمر، أين ___؟ | حقيبتكَ {ḥaqībatuka} | حقيبتكِ {ḥaqībatuki} / حقيبتها {ḥaqībatuhā} | Umar, di mana tasmu? | Untuk 'mu' kepada laki-laki dipakai ـكَ (-ka); ـكِ (-ki) untuk perempuan. | yā ʿumar, ayna ḥaqībatuka?
? | بيتنا قريب من المدرسة. {baytunā qarīb min al-madrasa.} | البيتنا قريب من المدرسة. {al-baytunā qarīb min al-madrasa.} / بيت نحن قريب من المدرسة. {bayt naḥnu qarīb min al-madrasa.} | Rumah kami dekat dengan sekolah. | 'Kami' sebagai pemilik menjadi akhiran ـنا, tanpa ال dan tanpa kata نحن. | baytunā qarīb min al-madrasa.
? | السيدة مريم معلمة، وابنها طالب. {as-sayyida maryam muʿallima, wa-ibnuhā ṭālib.} | السيدة مريم معلمة، وابنه طالب. {as-sayyida maryam muʿallima, wa-ibnuhu ṭālib.} / السيدة مريم معلمة، وابن هي طالب. {as-sayyida maryam muʿallima, wa-ibn hiya ṭālib.} | Bu Mariam seorang guru, dan putranya seorang pelajar. | Pemiliknya perempuan (Mariam), jadi 'nya' memakai ـها. | as-sayyida maryam muʿallima, wa-ibnuhā ṭālib.`,

    "Iḍāfa: كوب شاي dan قائمة الطعام": `
أريد ___ قهوة، من فضلك. | فنجان {finjān} | الفنجان {al-finjān} / فنجانا {finjānan} | Saya mau secangkir kopi. | Kata pertama dalam iḍāfa tidak memakai ال dan tidak bertanwin. | urīdu finjān qahwa, min faḍlik.
هذا ___ أمي. | مطبخ {maṭbakh} | المطبخ {al-maṭbakh} / مطبخي {maṭbakhī} | Ini dapur ibu saya. | Kata pertama iḍāfa tanpa ال dan tanpa akhiran milik; pemiliknya kata kedua. | hādhā maṭbakh ummī.
أين ___ الطعام؟ | قائمة {qāʾimat} | القائمة {al-qāʾima} / قائمتي {qāʾimatī} | Di mana daftar menunya? | Kata pertama iḍāfa tanpa ال; ة di kata pertama dibaca -at. | ayna qāʾimat aṭ-ṭaʿām?
___ البرتقال طازج. | عصير {ʿaṣīr} | العصير {al-ʿaṣīr} / عصيرا {ʿaṣīran} | Jus jeruk ini segar. | Hanya kata terakhir yang memakai ال; kata pertama tetap tanpa ال. | ʿaṣīr al-burtuqāl ṭāzaj.
? | طعام أمي لذيذ جدا. {ṭaʿām ummī ladhīdh jiddan.} | الطعام أمي لذيذ جدا. {aṭ-ṭaʿām ummī ladhīdh jiddan.} / طعام الأمي لذيذ جدا. {ṭaʿām al-ummī ladhīdh jiddan.} | Masakan ibu saya enak sekali. | Iḍāfa: kata pertama tanpa ال, kata kedua sudah tentu karena akhiran ـي. | ṭaʿām ummī ladhīdh jiddan.
? | نأكل في مطعم الجامعة. {naʾkulu fī maṭʿam al-jāmiʿa.} | نأكل في المطعم الجامعة. {naʾkulu fī al-maṭʿam al-jāmiʿa.} / نأكل في المطعم جامعة. {naʾkulu fī al-maṭʿam jāmiʿa.} | Kami makan di kantin kampus. | 'Restoran kampus' adalah iḍāfa: مطعم tanpa ال, الجامعة dengan ال. | naʾkulu fī maṭʿam al-jāmiʿa.`,

    "Menyebut jam: الساعة الثالثة": `
الساعة ___ الآن. | الثالثة {ath-thālitha} | ثلاثة {thalātha} / الثالث {ath-thālith} | Sekarang jam tiga. | Jam memakai bilangan urutan feminin dengan ال karena ساعة feminin. | as-sāʿa ath-thālitha al-ān.
يبدأ عملي في الساعة ___. | الثامنة {ath-thāmina} | الثمانية {ath-thamāniya} / ثامنة {thāmina} | Pekerjaan saya mulai pukul delapan. | Pakai bilangan urutan feminin ber-ال: الثامنة, bukan angka biasa. | yabdaʾu ʿamalī fī as-sāʿa ath-thāmina.
أنام في الساعة ___ والنصف. | العاشرة {al-ʿāshira} | الحادية عشرة {al-ḥādiya ʿashra} / عشرة {ʿashara} | Saya tidur pukul setengah sebelas (10.30). | Bahasa Arab menyebut jam yang sudah lewat lalu والنصف; 'setengah sebelas' = العاشرة والنصف. | anāmu fī as-sāʿa al-ʿāshira wa-n-niṣf.
يصل القطار في الساعة الخامسة ___ ربعا. | إلا {illā} | و {wa} / قبل {qabla} | Kereta tiba pukul lima kurang seperempat. | 'Kurang' memakai إلا + ربعا; 'lewat seperempat' memakai والربع. | yaṣilu al-qiṭār fī as-sāʿa al-khāmisa illā rubʿan.
? | الساعة الواحدة ظهرا. {as-sāʿa al-wāḥida ẓuhran.} | الساعة الأولى ظهرا. {as-sāʿa al-ūlā ẓuhran.} / الساعة واحد ظهرا. {as-sāʿa wāḥid ẓuhran.} | Sekarang jam satu siang. | Jam satu adalah pengecualian: الواحدة, bukan الأولى. | as-sāʿa al-wāḥida ẓuhran.
? | موعدنا في الساعة السابعة مساء. {mawʿidunā fī as-sāʿa as-sābiʿa masāʾan.} | موعدنا في الساعة سبعة مساء. {mawʿidunā fī as-sāʿa sabʿa masāʾan.} / موعدنا في الساعة السابع مساء. {mawʿidunā fī as-sāʿa as-sābiʿ masāʾan.} | Janji kita pukul tujuh malam. | Bilangan urutan harus feminin seperti ساعة: السابعة. | mawʿidunā fī as-sāʿa as-sābiʿa masāʾan.`,

    "Kalimat perintah dan larangan: اذهب, لا تذهب": `
يا أولاد، ___ يسارا بعد المسجد. | انعطفوا {inʿaṭifū} | انعطف {inʿaṭif} / انعطفي {inʿaṭifī} | Anak-anak, belok kiri setelah masjid. | Perintah kepada banyak orang memakai akhiran ـوا. | yā awlād, inʿaṭifū yasāran baʿda al-masjid.
يا مريم، ___ مستقيما حتى البنك. | امشي {imshī} | امشِ {imshi} / امشوا {imshū} | Mariam, jalan lurus sampai bank. | Perintah kepada perempuan berakhiran ـي; امشِ untuk laki-laki. | yā maryam, imshī mustaqīman ḥattā al-bank.
يا سارة، ___ الحافلة رقم خمسة. | خذي {khudhī} | خذ {khudh} / تأخذي {taʾkhudhī} | Sarah, naiklah bus nomor lima. | Perintah untuk perempuan: خذي; bentuk تأخذي tanpa لا bukan perintah. | yā sāra, khudhī al-ḥāfila raqm khamsa.
يا أولاد، لا ___ الشارع وحدكم. | تعبروا {taʿburū} | اعبروا {uʿburū} / تعبر {taʿbur} | Anak-anak, jangan menyeberang jalan sendirian. | Larangan = لا + kata kerja kini, bukan لا + bentuk perintah. | yā awlād, lā taʿburū ash-shāriʿ waḥdakum.
? | لا تدخل من هذا الباب. {lā tadkhul min hādhā al-bāb.} | لا ادخل من هذا الباب. {lā udkhul min hādhā al-bāb.} / ما ادخل من هذا الباب. {mā udkhul min hādhā al-bāb.} | Jangan masuk lewat pintu ini. | Bentuk perintah ادخل tidak bisa dinegasikan; larangan memakai لا تدخل. | lā tadkhul min hādhā al-bāb.
? | اسألوا الشرطي عن الطريق. {isʾalū ash-shurṭī ʿan aṭ-ṭarīq.} | اسأل الشرطي عن الطريق. {isʾal ash-shurṭī ʿan aṭ-ṭarīq.} / تسألوا الشرطي عن الطريق. {tasʾalū ash-shurṭī ʿan aṭ-ṭarīq.} | (Kalian) tanyakan jalannya kepada polisi. | Kepada banyak orang: اسألوا; تسألوا tanpa لا bukan perintah. | isʾalū ash-shurṭī ʿan aṭ-ṭarīq.`,

    "Kata tunjuk: هذا, هذه, ذلك, تلك": `
بكم ___ الساعة؟ | هذه {hādhihi} | هذا {hādhā} / ذلك {dhālika} | Berapa harga jam tangan ini? | ساعة feminin dan dekat, jadi memakai هذه. | bikam hādhihi as-sāʿa?
___ الكتاب رخيص. | هذا {hādhā} | هذه {hādhihi} / ذلك {dhālika} | Buku ini murah. | كتاب maskulin dan dekat (ini), jadi هذا. | hādhā al-kitāb rakhīṣ.
أريد ___ الحذاء الأسود هناك. | ذلك {dhālika} | تلك {tilka} / هذا {hādhā} | Saya mau sepatu hitam itu, yang di sana. | حذاء maskulin dan jauh (itu), jadi ذلك. | urīdu dhālika al-ḥidhāʾ al-aswad hunāka.
هل ___ الخضروات طازجة؟ | هذه {hādhihi} | هؤلاء {hāʾulāʾi} / هذا {hādhā} | Apakah sayuran ini segar? | Jamak benda tak bernyawa memakai هذه; هؤلاء hanya untuk orang. | hal hādhihi al-khuḍrawāt ṭāzaja?
? | هذا الهاتف رخيص. {hādhā al-hātif rakhīṣ.} | هذا هاتف رخيص. {hādhā hātif rakhīṣ.} / هذه الهاتف رخيص. {hādhihi al-hātif rakhīṣ.} | Ponsel ini murah. | 'Ponsel ini' = هذا + kata benda ber-ال; هذا هاتف رخيص berarti 'ini ponsel murah'. | hādhā al-hātif rakhīṣ.
? | بكم ذلك الكتاب؟ {bikam dhālika al-kitāb?} | بكم ذلك كتاب؟ {bikam dhālika kitāb?} / بكم تلك الكتاب؟ {bikam tilka al-kitāb?} | Berapa harga buku itu? | ذلك untuk maskulin, dan kata bendanya harus memakai ال. | bikam dhālika al-kitāb?`,

    "Kata kerja kini: أدرس, تدرس, يدرس": `
أنا ___ في المكتبة كل مساء. | أقرأ {aqraʾu} | يقرأ {yaqraʾu} / قرأ {qaraʾa} | Saya membaca di perpustakaan setiap sore. | Pelaku 'saya' memakai awalan أ; kebiasaan memakai bentuk kini. | anā aqraʾu fī al-maktaba kull masāʾ.
أختي ___ في مستشفى. | تعمل {taʿmalu} | يعمل {yaʿmalu} / أعمل {aʿmalu} | Saudara perempuan saya bekerja di rumah sakit. | Dia perempuan memakai awalan ت, sama dengan 'kamu' laki-laki. | ukhtī taʿmalu fī mustashfā.
نحن ___ العربية في الجامعة. | ندرس {nadrusu} | يدرسون {yadrusūna} / ندرسون {nadrusūna} | Kami belajar bahasa Arab di universitas. | 'Kami' memakai awalan ن tanpa akhiran. | naḥnu nadrusu al-ʿarabiyya fī al-jāmiʿa.
يا ليلى، ماذا ___ في الصباح؟ | تشربين {tashrabīna} | تشرب {tashrabu} / يشرب {yashrabu} | Laila, kamu minum apa di pagi hari? | 'Kamu' perempuan memakai awalan ت dan akhiran ـين. | yā laylā, mādhā tashrabīna fī aṣ-ṣabāḥ?
? | هل تسكنين في جاكرتا يا فاطمة؟ {hal taskunīna fī jākartā yā fāṭima?} | هل تسكن في جاكرتا يا فاطمة؟ {hal taskunu fī jākartā yā fāṭima?} / هل سكن في جاكرتا يا فاطمة؟ {hal sakana fī jākartā yā fāṭima?} | Fatimah, apakah kamu tinggal di Jakarta? | Kepada perempuan, 'kamu' memakai تـ…ين; سكن adalah bentuk lampau 'dia'. | hal taskunīna fī jākartā yā fāṭima?
? | أنا لا أشرب القهوة في المساء. {anā lā ashrabu al-qahwa fī al-masāʾ.} | أنا ليس أشرب القهوة في المساء. {anā laysa ashrabu al-qahwa fī al-masāʾ.} / أنا لا شربت القهوة في المساء. {anā lā sharibtu al-qahwa fī al-masāʾ.} | Saya tidak minum kopi pada malam hari. | Kata kerja kini disangkal dengan لا, bukan ليس, dan tetap dalam bentuk kini. | anā lā ashrabu al-qahwa fī al-masāʾ.`,

    "Suka dan ingin: أحب, أريد أن": `
أريد أن ___ إلى البحر يوم السبت. | أذهب {adhhaba} | ذهبت {dhahabtu} / الذهاب {adh-dhahāb} | Saya ingin pergi ke laut hari Sabtu. | Setelah أن dipakai kata kerja kini yang sesuai pelaku. | urīdu an adhhaba ilā al-baḥr yawm as-sabt.
أخي يحب ___ كثيرا. | السباحة {as-sibāḥa} | يسبح {yasbaḥu} / سباحة {sibāḥa} | Saudara laki-laki saya sangat suka berenang. | Setelah أحب tanpa أن, pakai masdar dengan ال. | akhī yuḥibbu as-sibāḥa kathīran.
تريد أختي أن ___ طبيبة. | تصبح {tuṣbiḥa} | يصبح {yuṣbiḥa} / أصبحت {aṣbaḥat} | Saudara perempuan saya ingin menjadi dokter. | Kata kerja setelah أن ikut pelaku (dia pr: تـ) dan berbentuk kini. | turīdu ukhtī an tuṣbiḥa ṭabība.
هل ___ الرسم يا خالد؟ | تحب {tuḥibbu} | تحبين {tuḥibbīna} / يحب {yuḥibbu} | Khalid, apakah kamu suka menggambar? | 'Kamu' laki-laki memakai تحب; تحبين untuk perempuan. | hal tuḥibbu ar-rasm yā khālid?
? | نريد أن نلعب كرة السلة. {nurīdu an nalʿaba kurat as-salla.} | نريد نلعب كرة السلة. {nurīdu nalʿabu kurat as-salla.} / نريد أن لعبنا كرة السلة. {nurīdu an laʿibnā kurat as-salla.} | Kami ingin bermain bola basket. | Dalam fuṣḥā, أريد + kata kerja butuh أن, lalu kata kerja kini. | nurīdu an nalʿaba kurat as-salla.
? | تحب أمي القراءة في المساء. {tuḥibbu ummī al-qirāʾa fī al-masāʾ.} | تحب أمي تقرأ في المساء. {tuḥibbu ummī taqraʾu fī al-masāʾ.} / يحب أمي القراءة في المساء. {yuḥibbu ummī al-qirāʾa fī al-masāʾ.} | Ibu saya suka membaca pada sore hari. | Pakai masdar ber-ال atau أن + kata kerja; kata kerjanya feminin untuk أمي. | tuḥibbu ummī al-qirāʾa fī al-masāʾ.`,

    "Kata kerja lampau (al-māḍī)": `
أمس ___ إلى المطعم مع أصدقائي. | ذهبتُ {dhahabtu} | أذهب {adhhabu} / ذهب {dhahaba} | Kemarin saya pergi ke restoran bersama teman-teman saya. | Lampau untuk 'saya' memakai akhiran ـتُ. | ams dhahabtu ilā al-maṭʿam maʿa aṣdiqāʾī.
في الصيف الماضي ___ جدتنا في القرية. | زرنا {zurnā} | زاروا {zārū} / نزور {nazūru} | Musim panas lalu kami mengunjungi nenek kami di desa. | Lampau untuk 'kami' memakai akhiran ـنا. | fī aṣ-ṣayf al-māḍī zurnā jaddatanā fī al-qarya.
___ سلمى رسالة إلى أمها أمس. | كتبت {katabat} | كتب {kataba} / تكتب {taktubu} | Salma menulis surat untuk ibunya kemarin. | Pelaku perempuan memakai akhiran ـت walau kata kerjanya di depan. | katabat salmā risāla ilā ummihā ams.
هل ___ الدرس يا أولاد؟ | فهمتم {fahimtum} | فهمتَ {fahimta} / فهموا {fahimū} | Anak-anak, apakah kalian sudah paham pelajarannya? | 'Kalian' (lk atau campuran) memakai akhiran ـتم. | hal fahimtum ad-dars yā awlād?
? | شربنا الشاي في المقهى. {sharibnā ash-shāy fī al-maqhā.} | نحن شرب الشاي في المقهى. {naḥnu shariba ash-shāy fī al-maqhā.} / شربتُ نحن الشاي في المقهى. {sharibtu naḥnu ash-shāy fī al-maqhā.} | Kami minum teh di kafe. | Akhiran kata kerja harus sesuai pelaku: kami = ـنا. | sharibnā ash-shāy fī al-maqhā.
? | سافر أبي إلى مكة الشهر الماضي. {sāfara abī ilā makka ash-shahr al-māḍī.} | يسافر أبي إلى مكة الشهر الماضي. {yusāfiru abī ilā makka ash-shahr al-māḍī.} / سافرت أبي إلى مكة الشهر الماضي. {sāfarat abī ilā makka ash-shahr al-māḍī.} | Ayah saya bepergian ke Makkah bulan lalu. | Kejadian bulan lalu memakai lampau; pelaku laki-laki tanpa akhiran ـت. | sāfara abī ilā makka ash-shahr al-māḍī.`,

    "Negasi: لا, لم, dan ليس": `
أنا ___ أحب القهوة. | لا {lā} | لم {lam} / ليس {laysa} | Saya tidak suka kopi. | Kata kerja kini disangkal dengan لا; لم untuk lampau dan ليس untuk kalimat tanpa kata kerja. | anā lā uḥibbu al-qahwa.
___ أشاهد التلفاز أمس. | لم {lam} | لا {lā} / لن {lan} | Saya tidak menonton televisi kemarin. | Kejadian lampau (أمس) disangkal dengan لم + kata kerja kini; لن berarti 'tidak akan'. | lam ushāhid at-tilfāz ams.
الطلاب لم ___ واجبهم. | يكتبوا {yaktubū} | يكتبون {yaktubūna} / كتبوا {katabū} | Para murid tidak mengerjakan tugas tertulis mereka. | Setelah لم dipakai kata kerja kini bentuk majzūm, jadi akhiran ـون kehilangan nūn: يكتبوا. | aṭ-ṭullāb lam yaktubū wājibahum.
أختي ___ في البيت الآن. | ليست {laysat} | ليس {laysa} / لا {lā} | Saudara perempuan saya tidak ada di rumah sekarang. | Kalimat tanpa kata kerja disangkal dengan ليس; subjek perempuan memakai ليست. | ukhtī laysat fī al-bayt al-ān.
? | لم أفهم الدرس. {lam afham ad-dars.} | لم فهمت الدرس. {lam fahimtu ad-dars.} / لا فهمت الدرس. {lā fahimtu ad-dars.} | Saya tidak paham pelajarannya. | لم selalu diikuti kata kerja kini, tidak pernah kata kerja lampau. | lam afham ad-dars.
? | لسنا من مصر. {lasnā min miṣr.} | ليس نحن من مصر. {laysa naḥnu min miṣr.} / لا نحن من مصر. {lā naḥnu min miṣr.} | Kami bukan dari Mesir. | ليس dikonjugasi menurut subjek; untuk 'kami' bentuknya لسنا. | lasnā min miṣr.`,

    "Masa depan dengan سـ dan سوف": `
غدا ___ إلى المكتبة. | سأذهب {sa-adhhabu} | سذهبت {sa-dhahabtu} / سوف ذهبت {sawfa dhahabtu} | Besok saya akan pergi ke perpustakaan. | سـ dan سوف hanya dipasang pada kata kerja bentuk kini, bukan lampau. | ghadan sa-adhhabu ilā al-maktaba.
سوف ___ جدنا يوم الأحد. | نزور {nazūru} | زرنا {zurnā} / نزورون {nazūrūna} | Kami akan mengunjungi kakek kami hari Minggu. | Setelah سوف dipakai kata kerja kini; 'kami' memakai awalan ن. | sawfa nazūru jaddanā yawm al-aḥad.
أنا ___ أسافر هذا الصيف، عندي عمل كثير. | لن {lan} | لم {lam} / ليس {laysa} | Saya tidak akan bepergian musim panas ini; pekerjaan saya banyak. | 'Tidak akan' memakai لن + kata kerja kini; لم untuk lampau. | anā lan usāfira hādhā aṣ-ṣayf, ʿindī ʿamal kathīr.
هل ___ معنا إلى الحفلة يا سارة؟ | ستأتين {sa-taʾtīna} | ستأتي {sa-taʾtī} / أتيتِ {atayti} | Sarah, apakah kamu akan ikut bersama kami ke pesta? | Masa depan = سـ + kata kerja kini; 'kamu' perempuan berakhiran ـين. | hal sa-taʾtīna maʿanā ilā al-ḥafla yā sāra?
? | لن نذهب إلى المدرسة غدا. {lan nadhhaba ilā al-madrasa ghadan.} | لن سنذهب إلى المدرسة غدا. {lan sa-nadhhabu ilā al-madrasa ghadan.} / لا سنذهب إلى المدرسة غدا. {lā sa-nadhhabu ilā al-madrasa ghadan.} | Kami tidak akan pergi ke sekolah besok. | لن sudah bermakna 'tidak akan', jadi سـ tidak dipakai lagi. | lan nadhhaba ilā al-madrasa ghadan.
? | سيصل القطار بعد ساعة. {sa-yaṣilu al-qiṭār baʿda sāʿa.} | سوصل القطار بعد ساعة. {sa-waṣala al-qiṭār baʿda sāʿa.} / سوف وصل القطار بعد ساعة. {sawfa waṣala al-qiṭār baʿda sāʿa.} | Kereta akan tiba satu jam lagi. | سـ dan سوف diikuti kata kerja kini (يصل), bukan lampau (وصل). | sa-yaṣilu al-qiṭār baʿda sāʿa.`,

    "Perbandingan pola أفعل": `
القاهرة ___ من دمشق. | أكبر {akbar} | كبرى {kubrā} / أكثر كبير {akthar kabīr} | Kairo lebih besar daripada Damaskus. | Bentuk أفعل + من tidak berubah untuk kata benda feminin. | al-qāhira akbar min dimashq.
أختي أطول ___ أخي. | من {min} | عن {ʿan} / مثل {mithl} | Saudara perempuan saya lebih tinggi daripada saudara laki-laki saya. | 'Daripada' dalam perbandingan selalu من. | ukhtī aṭwal min akhī.
الشاي ___ من القهوة. | أرخص {arkhaṣ} | رخيص {rakhīṣ} / أكثر رخيص {akthar rakhīṣ} | Teh lebih murah daripada kopi. | Kata sifat satu kata diubah ke pola أفعل, bukan ditambah أكثر. | ash-shāy arkhaṣ min al-qahwa.
هذا ___ مطعم في المدينة. | أفضل {afḍal} | الأفضل {al-afḍal} / جيد {jayyid} | Ini restoran terbaik di kota. | Untuk 'paling', أفعل diletakkan di depan kata benda tak tentu tanpa ال. | hādhā afḍal maṭʿam fī al-madīna.
? | الصيف أحر من الشتاء. {aṣ-ṣayf aḥarr min ash-shitāʾ.} | الصيف حار من الشتاء. {aṣ-ṣayf ḥārr min ash-shitāʾ.} / الصيف أكثر حار من الشتاء. {aṣ-ṣayf akthar ḥārr min ash-shitāʾ.} | Musim panas lebih panas daripada musim dingin. | 'Lebih panas' = أحر من; kata sifat dasar tidak bisa langsung diikuti من. | aṣ-ṣayf aḥarr min ash-shitāʾ.
? | سارة أصغر طالبة في الصف. {sāra aṣghar ṭāliba fī aṣ-ṣaff.} | سارة صغرى طالبة في الصف. {sāra ṣughrā ṭāliba fī aṣ-ṣaff.} / سارة أصغر من طالبة في الصف. {sāra aṣghar min ṭāliba fī aṣ-ṣaff.} | Sarah murid termuda di kelas. | Superlatif = أفعل + kata benda tak tentu, tetap أصغر walau untuk perempuan. | sāra aṣghar ṭāliba fī aṣ-ṣaff.`,

    "Pasif: الفعل المبني للمجهول": `
___ هذا الكتاب في القرن التاسع عشر. | كُتِبَ {kutiba} | كَتَبَ {kataba} / يَكتُب {yaktubu} | Buku ini ditulis pada abad ke-19. | Pasif lampau berpola فُعِلَ (u-i-a); كَتَبَ butuh pelaku dan objek. | kutiba hādhā al-kitāb fī al-qarn at-tāsiʿ ʿashar.
___ المتحف كل يوم جمعة. | يُغلَق {yughlaqu} | أَغلَقَ {aghlaqa} / مغلوق {maghlūq} | Museum ditutup setiap hari Jumat. | Kebiasaan memakai pasif bentuk kini يُفعَل; أَغلَقَ aktif lampau dan مغلوق bukan bentuk fuṣḥā. | yughlaqu al-matḥaf kull yawm jumuʿa.
تمّ ___ الجسر الجديد العام الماضي. | بناء {bināʾ} | بنى {banā} / يبني {yabnī} | Jembatan baru itu dibangun tahun lalu. | Setelah تمّ selalu masdar, bukan kata kerja. | tamma bināʾ al-jisr al-jadīd al-ʿām al-māḍī.
___ الرسالة أمس. | أُرسِلَت {ursilat} | يُرسَل {yursalu} / أَرسَلَت {arsalat} | Surat itu dikirim kemarin. | Pasif lampau أُرسِلَت, berakhiran ـت karena الرسالة feminin. | ursilat ar-risāla ams.
? | تُباع الصحف هنا كل صباح. {tubāʿu aṣ-ṣuḥuf hunā kull ṣabāḥ.} | يَبيع الصحف هنا كل صباح. {yabīʿu aṣ-ṣuḥuf hunā kull ṣabāḥ.} / باعَ الصحف هنا كل صباح. {bāʿa aṣ-ṣuḥuf hunā kull ṣabāḥ.} | Koran-koran dijual di sini setiap pagi. | Pasif kini تُباع (tubāʿu); يَبيع dan باعَ aktif, artinya 'dia menjual'. | tubāʿu aṣ-ṣuḥuf hunā kull ṣabāḥ.
? | تمّ إلغاء الرحلة بسبب المطر. {tamma ilghāʾ ar-riḥla bi-sabab al-maṭar.} | تمّ ألغى الرحلة بسبب المطر. {tamma alghā ar-riḥla bi-sabab al-maṭar.} / تمّ يُلغي الرحلة بسبب المطر. {tamma yulghī ar-riḥla bi-sabab al-maṭar.} | Perjalanan itu dibatalkan karena hujan. | Pola تمّ + masdar: إلغاء, bukan kata kerja ألغى atau يلغي. | tamma ilghāʾ ar-riḥla bi-sabab al-maṭar.`,

    "Kalimat pengandaian: إذا, إن, لو": `
___ كنت غنيا لاشتريت بيتا كبيرا. | لو {law} | إذا {idhā} / إن {in} | Seandainya saya kaya, saya pasti membeli rumah besar. | Pengandaian tak nyata memakai لو, dengan jawaban berawalan لَـ. | law kuntu ghaniyyan la-shtaraytu baytan kabīran.
إذا ___ المطر فسنبقى في البيت. | نزل {nazala} | سينزل {sa-yanzilu} / نزول {nuzūl} | Kalau hujan turun, kami akan tetap di rumah. | Setelah إذا biasanya dipakai kata kerja lampau walau maknanya akan datang. | idhā nazala al-maṭar fa-sa-nabqā fī al-bayt.
يا أحمد، إن ___ إلينا نساعدك. | تأتِ {taʾti} | تأتي {taʾtī} / ستأتي {sa-taʾtī} | Ahmad, jika kamu datang kepada kami, kami akan membantumu. | Setelah إن kata kerja kini berbentuk jussive; huruf ي di akhir تأتي gugur. | yā aḥmad, in taʾti ilaynā nusāʿidka.
___ وصلتَ إلى الفندق فاتصل بي. | إذا {idhā} | لو {law} / هل {hal} | Kalau kamu sudah sampai di hotel, telepon saya. | Syarat yang mungkin dan diharapkan terjadi memakai إذا; لو untuk yang tak nyata. | idhā waṣalta ilā al-funduq fa-ttaṣil bī.
? | لو درستُ أكثر لنجحتُ في الامتحان. {law darastu akthar la-najaḥtu fī al-imtiḥān.} | إذا درستُ أكثر لنجحتُ في الامتحان. {idhā darastu akthar la-najaḥtu fī al-imtiḥān.} / لو درستُ أكثر سأنجح في الامتحان. {law darastu akthar sa-anjaḥu fī al-imtiḥān.} | Seandainya dulu saya belajar lebih giat, saya pasti lulus ujian. | Pengandaian tak nyata: لو + lampau, jawabannya لَـ + lampau, bukan سـ. | law darastu akthar la-najaḥtu fī al-imtiḥān.
? | إذا تأخرتَ فلن تجد مقعدا. {idhā taʾakhkharta fa-lan tajida maqʿadan.} | إذا تأخرتَ لن تجد مقعدا. {idhā taʾakhkharta lan tajida maqʿadan.} / لو تأخرتَ فلن تجد مقعدا. {law taʾakhkharta fa-lan tajida maqʿadan.} | Kalau kamu terlambat, kamu tidak akan mendapat tempat duduk. | Jawaban syarat yang diawali لن wajib diberi فـ; لو tidak dipakai untuk kemungkinan nyata. | idhā taʾakhkharta fa-lan tajida maqʿadan.`,

    "Kata sambung relatif: الذي, التي, الذين": `
الفتاة ___ تجلس هناك أختي. | التي {allatī} | الذي {alladhī} / الذين {alladhīna} | Gadis yang duduk di sana adalah saudara perempuan saya. | الفتاة feminin tunggal, jadi kata sambungnya التي. | al-fatāt allatī tajlisu hunāka ukhtī.
أين الكتاب ___ اشتريته أمس؟ | الذي {alladhī} | التي {allatī} / ما {mā} | Di mana buku yang saya beli kemarin? | الكتاب maskulin tunggal dan tentu, jadi الذي; ـه merujuk kembali ke buku. | ayna al-kitāb alladhī ishtaraytuhu ams?
الطلاب ___ نجحوا سيحصلون على جائزة. | الذين {alladhīna} | الذي {alladhī} / التي {allatī} | Para pelajar yang lulus akan mendapat hadiah. | Untuk jamak orang laki-laki dipakai الذين. | aṭ-ṭullāb alladhīna najaḥū sa-yaḥṣulūna ʿalā jāʾiza.
المعلمتان ___ تدرّسان العربية من مصر. | اللتان {allatāni} | التي {allatī} / الذين {alladhīna} | Dua guru perempuan yang mengajar bahasa Arab itu berasal dari Mesir. | Untuk dua orang perempuan (dual) dipakai اللتان. | al-muʿallimatān allatāni tudarrisāni al-ʿarabiyya min miṣr.
? | عندي صديق يسكن في دبي. {ʿindī ṣadīq yaskunu fī dubayy.} | عندي صديق الذي يسكن في دبي. {ʿindī ṣadīq alladhī yaskunu fī dubayy.} / عندي الصديق يسكن في دبي. {ʿindī aṣ-ṣadīq yaskunu fī dubayy.} | Saya punya teman yang tinggal di Dubai. | Kata benda tak tentu tidak diikuti الذي; anak kalimatnya langsung menyusul. | ʿindī ṣadīq yaskunu fī dubayy.
? | هذه هي الشركة التي عملتُ فيها. {hādhihi hiya ash-sharika allatī ʿamiltu fīhā.} | هذه هي الشركة التي عملتُ. {hādhihi hiya ash-sharika allatī ʿamiltu.} / هذه هي الشركة الذي عملتُ فيها. {hādhihi hiya ash-sharika alladhī ʿamiltu fīhā.} | Inilah perusahaan tempat saya dulu bekerja. | Kata ganti rujukan فيها wajib ada, dan الشركة feminin memakai التي. | hādhihi hiya ash-sharika allatī ʿamiltu fīhā.`,

    "Kalimat tidak langsung: قال إنّ dan سأل عن/إذا": `
قال أحمد ___ مشغول اليوم. | إنه {innahu} | أنه {annahu} / هو {huwa} | Ahmad bilang bahwa dia sibuk hari ini. | Setelah قال dipakai إنّ (dengan kasra), bukan أنّ. | qāla aḥmad innahu mashghūl al-yawm.
ذكرت الصحيفة ___ الأسعار ارتفعت. | أنّ {anna} | إنّ {inna} / أنْ {an} | Surat kabar itu menyebutkan bahwa harga-harga naik. | Setelah kata kerja selain قال, seperti ذكر, dipakai أنّ. | dhakarat aṣ-ṣaḥīfa anna al-asʿār irtafaʿat.
سألتني المعلمة ___ أنهيتُ الواجب. | هل {hal} | إنّ {inna} / أنّ {anna} | Guru itu bertanya kepada saya apakah saya sudah menyelesaikan PR. | Pertanyaan ya/tidak yang dilaporkan memakai سأل + هل atau إذا. | saʾalatnī al-muʿallima hal anhaytu al-wājib.
سألنا الموظف ___ يغادر القطار. | متى {matā} | أنّ {anna} / إنّ {inna} | Kami bertanya kepada petugas kapan kereta berangkat. | Pertanyaan tidak langsung memakai kata tanya aslinya (متى), bukan أنّ. | saʾalnā al-muwaẓẓaf matā yughādiru al-qiṭār.
? | أكد المدير أنّ الاجتماع سيكون غدا. {akkada al-mudīr anna al-ijtimāʿ sa-yakūnu ghadan.} | أكد المدير إنّ الاجتماع سيكون غدا. {akkada al-mudīr inna al-ijtimāʿ sa-yakūnu ghadan.} / أكد المدير أنه الاجتماع سيكون غدا. {akkada al-mudīr annahu al-ijtimāʿ sa-yakūnu ghadan.} | Direktur menegaskan bahwa rapat akan diadakan besok. | Setelah أكد dipakai أنّ langsung diikuti subjeknya. | akkada al-mudīr anna al-ijtimāʿ sa-yakūnu ghadan.
? | قالت لي أختي إنها ستتأخر. {qālat lī ukhtī innahā sa-tataʾakhkhar.} | قالت لي أختي إنه ستتأخر. {qālat lī ukhtī innahu sa-tataʾakhkhar.} / قالت لي أختي هي ستتأخر. {qālat lī ukhtī hiya sa-tataʾakhkhar.} | Saudara perempuan saya bilang kepada saya bahwa dia akan terlambat. | Setelah قال dipakai إنّ + kata ganti yang sesuai: إنها untuk perempuan. | qālat lī ukhtī innahā sa-tataʾakhkhar.`,

    "Masdar dalam gaya resmi": `
تسعى الوزارة إلى ___ الخدمات الصحية. | تحسين {taḥsīn} | يحسّن {yuḥassinu} / حسّن {ḥassana} | Kementerian berupaya meningkatkan layanan kesehatan. | Setelah kata depan إلى dipakai masdar, bukan kata kerja. | tasʿā al-wizāra ilā taḥsīn al-khadamāt aṣ-ṣiḥḥiyya.
يهدف المشروع إلى ___ فرص عمل للشباب. | توفير {tawfīr} | يوفّر {yuwaffiru} / وفّر {waffara} | Proyek ini bertujuan menyediakan lapangan kerja bagi kaum muda. | يهدف إلى diikuti masdar; gaya resmi memadatkan kalimat dengan masdar. | yahdifu al-mashrūʿ ilā tawfīr furaṣ ʿamal li-sh-shabāb.
من الضروري ___ على الموارد الطبيعية. | الحفاظ {al-ḥifāẓ} | يحافظ {yuḥāfiẓu} / حافظ {ḥāfaẓa} | Menjaga sumber daya alam itu sangat penting. | Pola من الضروري diikuti masdar sebagai subjek, atau أن + kata kerja. | min aḍ-ḍarūrī al-ḥifāẓ ʿalā al-mawārid aṭ-ṭabīʿiyya.
أعلنت الشركة عن ___ فرع جديد في جدة. | افتتاح {iftitāḥ} | افتتحت {iftataḥat} / تفتتح {taftatiḥu} | Perusahaan itu mengumumkan pembukaan cabang baru di Jeddah. | Setelah kata depan عن dipakai masdar افتتاح. | aʿlanat ash-sharika ʿan iftitāḥ farʿ jadīd fī jidda.
? | قررت الحكومة رفع الحد الأدنى للأجور. {qarrarat al-ḥukūma rafʿ al-ḥadd al-adnā li-l-ujūr.} | قررت الحكومة يرفع الحد الأدنى للأجور. {qarrarat al-ḥukūma yarfaʿu al-ḥadd al-adnā li-l-ujūr.} / قررت الحكومة رفعت الحد الأدنى للأجور. {qarrarat al-ḥukūma rafaʿat al-ḥadd al-adnā li-l-ujūr.} | Pemerintah memutuskan untuk menaikkan upah minimum. | قرر diikuti masdar (atau أن + kata kerja), bukan kata kerja langsung. | qarrarat al-ḥukūma rafʿ al-ḥadd al-adnā li-l-ujūr.
? | يجب الالتزام بالتعليمات. {yajib al-iltizām bi-t-taʿlīmāt.} | يجب يلتزم بالتعليمات. {yajib yaltazimu bi-t-taʿlīmāt.} / يجب التزم بالتعليمات. {yajib iltazama bi-t-taʿlīmāt.} | Petunjuk-petunjuk harus dipatuhi. | Setelah يجب dipakai masdar atau أن + kata kerja, tidak langsung kata kerja. | yajib al-iltizām bi-t-taʿlīmāt.`,

    "Penghubung argumen: إذ, حيث, بينما, غير أنّ": `
ارتفعت المبيعات، ___ أنّ الأرباح انخفضت. | غير {ghayra} | بينما {baynamā} / إذ {idh} | Penjualan meningkat, namun keuntungan menurun. | غير أنّ berarti 'namun'; بينما tidak diikuti أنّ. | irtafaʿat al-mabīʿāt, ghayra anna al-arbāḥ inkhafaḍat.
يعمل الأب في الصباح، ___ تعمل الأم في المساء. | بينما {baynamā} | غير أنّ {ghayra anna} / لذلك {li-dhālika} | Ayah bekerja pada pagi hari, sementara ibu bekerja pada malam hari. | بينما (sementara) membandingkan dua keadaan; أنّ tidak boleh langsung diikuti kata kerja. | yaʿmalu al-ab fī aṣ-ṣabāḥ, baynamā taʿmalu al-umm fī al-masāʾ.
أُجّلت الرحلة، ___ كان الطقس سيئا. | إذ {idh} | غير أنّ {ghayra anna} / ومن ثَمّ {wa-min thamma} | Perjalanan itu ditunda, sebab cuacanya buruk. | إذ (sebab) memperkenalkan alasan; ومن ثَمّ justru menyatakan akibat. | ujjilat ar-riḥla, idh kāna aṭ-ṭaqs sayyiʾan.
زادت تكاليف النقل، ___ ارتفعت أسعار الغذاء. | ومن ثَمّ {wa-min thamma} | بينما {baynamā} / غير أنّ {ghayra anna} | Biaya transportasi naik, oleh karena itu harga pangan meningkat. | ومن ثَمّ (oleh karena itu) menyatakan akibat dari kalimat sebelumnya. | zādat takālīf an-naql, wa-min thamma irtafaʿat asʿār al-ghidhāʾ.
? | لم أشارك في النقاش، حيث لم أكن مستعدا. {lam ushārik fī an-niqāsh, ḥaythu lam akun mustaʿiddan.} | لم أشارك في النقاش، غير أنّ لم أكن مستعدا. {lam ushārik fī an-niqāsh, ghayra anna lam akun mustaʿiddan.} / لم أشارك في النقاش، بينما لم أكن مستعدا. {lam ushārik fī an-niqāsh, baynamā lam akun mustaʿiddan.} | Saya tidak ikut berdiskusi, karena saya belum siap. | حيث di sini bermakna 'karena'; غير أنّ tidak boleh diikuti kata kerja. | lam ushārik fī an-niqāsh, ḥaythu lam akun mustaʿiddan.
? | المدينة جميلة، إلا أنّ المواصلات فيها صعبة. {al-madīna jamīla, illā anna al-muwāṣalāt fīhā ṣaʿba.} | المدينة جميلة، إلا المواصلات فيها صعبة. {al-madīna jamīla, illā al-muwāṣalāt fīhā ṣaʿba.} / المدينة جميلة، إذ أنّ المواصلات فيها صعبة. {al-madīna jamīla, idh anna al-muwāṣalāt fīhā ṣaʿba.} | Kotanya indah, hanya saja transportasinya sulit. | 'Namun/hanya saja' = إلا أنّ, lengkap dengan أنّ; إذ menyatakan sebab. | al-madīna jamīla, illā anna al-muwāṣalāt fīhā ṣaʿba.`,

    "Kata kerja kāna dan saudara-saudaranya": `
كان الجو ___ أمس. | باردا {bāridan} | بارد {bārid} / البارد {al-bārid} | Kemarin cuacanya dingin. | Predikat كان menjadi akusatif: باردا. | kāna al-jaww bāridan ams.
أصبح أخي ___ في شركة كبيرة. | مهندسا {muhandisan} | مهندس {muhandis} / مهندسون {muhandisūn} | Saudara laki-laki saya menjadi insinyur di sebuah perusahaan besar. | Predikat أصبح akusatif dan tunggal sesuai subjeknya. | aṣbaḥa akhī muhandisan fī sharika kabīra.
ما زال المطر ___. | غزيرا {ghazīran} | غزير {ghazīr} / الغزير {al-ghazīr} | Hujan masih deras. | ما زال (masih) termasuk saudara كان; predikatnya akusatif. | mā zāla al-maṭar ghazīran.
ليس الطريق ___ من هنا. | بعيدا {baʿīdan} | بعيد {baʿīd} / البعيد {al-baʿīd} | Jalannya tidak jauh dari sini. | ليس juga membuat predikat akusatif. | laysa aṭ-ṭarīq baʿīdan min hunā.
? | صار الطلاب مستعدين للامتحان. {ṣāra aṭ-ṭullāb mustaʿiddīna li-l-imtiḥān.} | صار الطلاب مستعدون للامتحان. {ṣāra aṭ-ṭullāb mustaʿiddūna li-l-imtiḥān.} / صار الطلاب مستعد للامتحان. {ṣāra aṭ-ṭullāb mustaʿidd li-l-imtiḥān.} | Para pelajar sudah siap menghadapi ujian. | Predikat jamak maskulin dalam akusatif berakhiran ـين. | ṣāra aṭ-ṭullāb mustaʿiddīna li-l-imtiḥān.
? | لستُ متأكدا من الموعد. {lastu mutaʾakkidan min al-mawʿid.} | ليس أنا متأكدا من الموعد. {laysa anā mutaʾakkidan min al-mawʿid.} / لستُ متأكد من الموعد. {lastu mutaʾakkid min al-mawʿid.} | Saya tidak yakin dengan jadwalnya. | ليس dikonjugasi seperti kata kerja lampau (لستُ), dan predikatnya akusatif. | lastu mutaʾakkidan min al-mawʿid.`,

    "Inna dan saudara-saudaranya untuk penekanan": `
إنّ ___ يعملون بجد. | المهندسين {al-muhandisīna} | المهندسون {al-muhandisūna} / هم {hum} | Sesungguhnya para insinyur itu bekerja keras. | Subjek setelah إنّ akusatif: jamak maskulin menjadi ـين. | inna al-muhandisīna yaʿmalūna bi-jidd.
___ يصل اليوم. | لعلّه {laʿallahu} | لعلّ هو {laʿalla huwa} / لعلّهم {laʿallahum} | Mungkin dia (lk) tiba hari ini. | Kata ganti setelah لعلّ ditempelkan sebagai akhiran (ـه), bukan هو. | laʿallahu yaṣilu al-yawm.
العمل كثير، لكنّ ___ قليلون. | الموظفين {al-muwaẓẓafīna} | الموظفون {al-muwaẓẓafūna} / الموظفات {al-muwaẓẓafāt} | Pekerjaannya banyak, tetapi pegawainya sedikit. | Subjek لكنّ akusatif (ـين); predikat قليلون tetap nominatif. | al-ʿamal kathīr, lākinna al-muwaẓẓafīna qalīlūn.
يتكلم بثقة ___ خبير. | كأنه {kaʾannahu} | كأنّ هو {kaʾanna huwa} / كأنها {kaʾannahā} | Dia berbicara dengan yakin seakan-akan dia seorang ahli. | كأنّ + akhiran ـه untuk dia laki-laki; kata ganti lepas هو tidak dipakai. | yatakallamu bi-thiqa kaʾannahu khabīr.
? | إنّ في الصبر خيرا كثيرا. {inna fī aṣ-ṣabr khayran kathīran.} | إنّ في الصبر خير كثير. {inna fī aṣ-ṣabr khayr kathīr.} / أنّ في الصبر خيرا كثيرا. {anna fī aṣ-ṣabr khayran kathīran.} | Sesungguhnya dalam kesabaran ada banyak kebaikan. | Subjek إنّ tetap akusatif walau diletakkan di belakang; awal kalimat memakai إنّ. | inna fī aṣ-ṣabr khayran kathīran.
? | علمتُ أنّ القطار قد غادر. {ʿalimtu anna al-qiṭār qad ghādar.} | علمتُ إنّ القطار قد غادر. {ʿalimtu inna al-qiṭār qad ghādar.} / علمتُ أنه القطار قد غادر. {ʿalimtu annahu al-qiṭār qad ghādar.} | Saya mengetahui bahwa kereta sudah berangkat. | Di tengah kalimat setelah kata kerja seperti علم dipakai أنّ, langsung diikuti subjek. | ʿalimtu anna al-qiṭār qad ghādar.`,

    "Surat resmi dan bahasa diplomasi": `
___ أن نرحب بكم في مؤتمرنا السنوي. | يسرّنا {yasurrunā} | يسرّ نحن {yasurru naḥnu} / نحن يسرّ {naḥnu yasurru} | Dengan senang hati kami menyambut Anda di konferensi tahunan kami. | Rumus يسرّنا أن: kata ganti 'kami' menempel sebagai objek ـنا. | yasurrunā an nuraḥḥiba bikum fī muʾtamarinā as-sanawī.
___ طيبة وبعد، | تحية {taḥiyya} | سلام {salām} / شكرا {shukran} | Salam hormat. (pembuka surat resmi) | Pembuka baku surat resmi adalah تحية طيبة وبعد. | taḥiyya ṭayyiba wa-baʿd,
نودّ إحاطتكم ___ بأن المكتب سيغلق يوم الخميس. | علما {ʿilman} | علم {ʿilm} / بالعلم {bi-l-ʿilm} | Kami ingin memberitahukan kepada Anda bahwa kantor akan tutup hari Kamis. | Ungkapan tetap إحاطتكم علما memakai علما akusatif. | nawaddu iḥāṭatakum ʿilman bi-anna al-maktab sa-yughlaq yawm al-khamīs.
نرجو ___ بالرد في أقرب وقت ممكن. | التكرم {at-takarrum} | يتكرم {yatakarramu} / كريم {karīm} | Kami mohon kesediaan Anda untuk membalas secepat mungkin. | Rumus sopan نرجو التكرم بـ memakai masdar التكرم. | narjū at-takarrum bi-r-radd fī aqrab waqt mumkin.
? | يرجى الاطلاع على الوثائق المرفقة. {yurjā al-iṭṭilāʿ ʿalā al-wathāʾiq al-murfaqa.} | يرجى يطلع على الوثائق المرفقة. {yurjā yaṭṭaliʿu ʿalā al-wathāʾiq al-murfaqa.} / يرجى اطلعوا على الوثائق المرفقة. {yurjā iṭṭaliʿū ʿalā al-wathāʾiq al-murfaqa.} | Mohon periksa dokumen terlampir. | Pasif يرجى (dimohon) diikuti masdar, bukan kata kerja. | yurjā al-iṭṭilāʿ ʿalā al-wathāʾiq al-murfaqa.
? | نشكركم على حسن تعاونكم. {nashkurukum ʿalā ḥusn taʿāwunikum.} | نشكر أنتم على حسن تعاونكم. {nashkuru antum ʿalā ḥusn taʿāwunikum.} / نشكركم على الحسن تعاونكم. {nashkurukum ʿalā al-ḥusn taʿāwunikum.} | Kami berterima kasih atas kerja sama Anda yang baik. | Objek menempel sebagai ـكم; حسن تعاونكم adalah iḍāfa tanpa ال. | nashkurukum ʿalā ḥusn taʿāwunikum.`,

    "Balāgha: tasybih, istiʿārah, dan kināyah": `
الكتاب ___ صديق لا يخون. | مثل {mithl} | مثلا {mathalan} / كأنّ {kaʾanna} | Buku itu seperti sahabat yang tidak pernah berkhianat. (tasybih) | Tasybih memakai alat seperti مثل atau كـ; كأنّ menuntut kata benda akusatif. | al-kitāb mithl ṣadīq lā yakhūn.
طار ___ في المدينة بسرعة. | الخبر {al-khabar} | الطائر {aṭ-ṭāʾir} / الطائرة {aṭ-ṭāʾira} | Kabar itu cepat 'terbang' (menyebar) di kota. (istiʿārah) | Istiʿārah meminjam kata 'terbang' untuk kabar; burung yang terbang bukan kiasan. | ṭāra al-khabar fī al-madīna bi-surʿa.
بعد أن خسر كل ماله، ___ كفّيه ندما. | قلّب {qallaba} | فتح {fataḥa} / غسل {ghasala} | Setelah kehilangan seluruh hartanya, ia membolak-balik kedua telapak tangannya karena menyesal. (kināyah) | قلّب كفّيه adalah kināyah tetap untuk penyesalan yang dalam. | baʿda an khasira kull mālihi, qallaba kaffayhi nadaman.
هذا الوزير ___ اليد، لم يأخذ رشوة قط. | نظيف {naẓīf} | مغلول {maghlūl} / قصير {qaṣīr} | Menteri ini bersih tangannya (jujur); ia tidak pernah menerima suap. (kināyah) | نظيف اليد = jujur; مغلول اليد = pelit, قصير اليد = tak berdaya. | hādhā al-wazīr naẓīf al-yad, lam yaʾkhudh rashwa qaṭṭ.
? | كأنّ القمر مصباح في السماء. {kaʾanna al-qamar miṣbāḥ fī as-samāʾ.} | كأنّ القمر مصباحا في السماء. {kaʾanna al-qamar miṣbāḥan fī as-samāʾ.} / كأنه القمر مصباح في السماء. {kaʾannahu al-qamar miṣbāḥ fī as-samāʾ.} | Seakan-akan bulan itu lampu di langit. (tasybih) | Dalam tasybih dengan كأنّ, kata yang diumpamakan akusatif dan perumpamaannya nominatif. | kaʾanna al-qamar miṣbāḥ fī as-samāʾ.
? | وقف مكتوف اليدين أمام المشكلة. {waqafa maktūf al-yadayn amāma al-mushkila.} | وقف مكتوف اليدان أمام المشكلة. {waqafa maktūf al-yadān amāma al-mushkila.} / وقف مكتوفة اليدين أمام المشكلة. {waqafa maktūfat al-yadayn amāma al-mushkila.} | Ia hanya berdiri tak berdaya (dengan tangan terikat) menghadapi masalah itu. (kināyah) | مكتوف اليدين: dual dalam iḍāfa berakhiran ـين, dan gendernya ikut pelaku laki-laki. | waqafa maktūf al-yadayn amāma al-mushkila.`,

    "Kalimat penekanan: ما … إلا dan إنما": `
ما الحياة ___ رحلة قصيرة. | إلا {illā} | لكن {lākin} / فقط {faqaṭ} | Hidup tidak lain hanyalah sebuah perjalanan singkat. | Pembatasan ما … إلا: penyangkalan diikuti إلا sebelum bagian yang ditekankan. | mā al-ḥayāt illā riḥla qaṣīra.
___ المؤمنون إخوة. | إنما {innamā} | إنّ {inna} / ما {mā} | Sesungguhnya orang-orang mukmin itu bersaudara. | إنما tidak mengubah kasus (المؤمنون tetap nominatif); إنّ menuntut المؤمنين. | innamā al-muʾminūn ikhwa.
لا ينجح ___ المجتهد. | إلا {illā} | لكن {lākin} / إنما {innamā} | Tidak ada yang berhasil kecuali orang yang bersungguh-sungguh. | Setelah penyangkalan لا, pembatasan memakai إلا. | lā yanjaḥu illā al-mujtahid.
ما قلتُ ___ الحقيقة. | إلا {illā} | لا {lā} / إنما {innamā} | Saya tidak mengatakan apa pun selain kebenaran. | Pola ما + kata kerja + إلا membatasi objek: hanya kebenaran. | mā qultu illā al-ḥaqīqa.
? | ما أنا إلا طالب مبتدئ. {mā anā illā ṭālib mubtadiʾ.} | ما أنا إلا طالبا مبتدئا. {mā anā illā ṭāliban mubtadiʾan.} / أنا إلا طالب مبتدئ. {anā illā ṭālib mubtadiʾ.} | Saya ini hanyalah seorang pelajar pemula. | إلا butuh penyangkalan sebelumnya, dan predikat setelahnya tetap nominatif. | mā anā illā ṭālib mubtadiʾ.
? | لم يحضر الحفل إلا عشرة أشخاص. {lam yaḥḍur al-ḥafl illā ʿasharat ashkhāṣ.} | لم يحضر الحفل إلا عشر أشخاص. {lam yaḥḍur al-ḥafl illā ʿashr ashkhāṣ.} / حضر الحفل إلا عشرة أشخاص. {ḥaḍara al-ḥafl illā ʿasharat ashkhāṣ.} | Hanya sepuluh orang yang menghadiri pesta itu. | Makna 'hanya' butuh penyangkalan + إلا; شخص maskulin, jadi angkanya عشرة. | lam yaḥḍur al-ḥafl illā ʿasharat ashkhāṣ.`,

    "Fuṣḥā dan ʿāmmiyya: memilih register": `
___ أن أشكركم جميعا على حضوركم. | أودّ {awaddu} | بدّي {biddī} / عايز {ʿāyiz} | Saya ingin berterima kasih kepada Anda semua atas kehadiran Anda. (pidato resmi) | Pidato resmi memakai fuṣḥā أودّ أن; بدّي dan عايز adalah dialek. | awaddu an ashkurakum jamīʿan ʿalā ḥuḍūrikum.
___ تريد أن تشرب؟ | ماذا {mādhā} | شو {shū} / إيش {ēsh} | Kamu ingin minum apa? (fuṣḥā) | Kata tanya 'apa' sebelum kata kerja dalam fuṣḥā adalah ماذا. | mādhā turīdu an tashrab?
هذا الكلام ___ صحيحا. | ليس {laysa} | مش {mish} / مو {mū} | Ucapan ini tidak benar. (fuṣḥā) | Fuṣḥā menyangkal kalimat nominal dengan ليس + predikat akusatif. | hādhā al-kalām laysa ṣaḥīḥan.
___ تأخرت عن الاجتماع؟ | لماذا {limādhā} | ليش {lēsh} / ليه {lēh} | Mengapa kamu terlambat datang ke rapat? (fuṣḥā) | 'Mengapa' dalam fuṣḥā adalah لماذا; ليش dan ليه adalah dialek. | limādhā taʾakhkharta ʿan al-ijtimāʿ?
? | ليس عندي وقت الآن. {laysa ʿindī waqt al-ān.} | ما عندي وقت هلّق. {mā ʿindī waʾt halla.} / معنديش وقت دلوقتي. {maʿandīsh waʾt dilwaʾtī.} | Sekarang saya tidak punya waktu. (fuṣḥā) | الآن adalah fuṣḥā; هلّق (Syam) dan دلوقتي (Mesir) adalah dialek. | laysa ʿindī waqt al-ān.
? | كيف حالك؟ {kayfa ḥāluka?} | إزيك؟ {izzayyak?} / شلونك؟ {shlōnak?} | Bagaimana kabarmu? (fuṣḥā, kepada laki-laki) | كيف حالك adalah fuṣḥā; إزيك (Mesir) dan شلونك (Irak, Teluk) adalah dialek. | kayfa ḥāluka?`,
  },
};

export default data;
