import type { DrillFile } from "./parse";

/** Topik tambahan A1–A2 dan latihan tata bahasa bahasa Korea. */
const data: DrillFile = {
  topics: [
    {
      unit: "kenalan",
      title: "Adalah dan bukan: 이에요/예요, 아니에요",
      body: "Bahasa Indonesia sering tidak pakai kata 'adalah', tapi kalimat kata benda dalam bahasa Korea harus ditutup dengan 이에요 (setelah konsonan) atau 예요 (setelah vokal). Negatifnya 아니에요, dan kata benda di depannya diberi 이/가: 학생이 아니에요. Lihat dulu huruf terakhirnya sebelum memilih. 학생예요 itu salah karena 학생 berakhiran konsonan.",
      examples: `
저는 인도네시아 사람이에요. | jeoneun Indonesia saramieyo. | Saya orang Indonesia.
제 언니는 의사예요. | je eonnineun uisayeyo. | Kakak perempuan saya dokter.
저는 일본 사람이 아니에요. | jeoneun ilbon sarami anieyo. | Saya bukan orang Jepang.`,
    },
    {
      unit: "angka",
      title: "Penggolong: 개, 명, 마리, 잔",
      body: "Saat menghitung, urutannya kata benda, angka, lalu penggolong: 사과 두 개 (dua buah apel), terbalik dari bahasa Indonesia. Penggolong yang umum: 개 untuk benda, 명 untuk orang, 마리 untuk hewan, 잔 untuk gelas atau cangkir, dan 권 untuk buku. Yang sering terlupa: 하나, 둘, 셋, 넷, 스물 berubah jadi 한, 두, 세, 네, 스무 di depan penggolong.",
      examples: `
고양이 두 마리가 있어요. | goyangi du mariga isseoyo. | Ada dua ekor kucing.
학생이 다섯 명 왔어요. | haksaengi daseot myeong wasseoyo. | Lima orang pelajar datang.
물 한 잔 주세요. | mul han jan juseyo. | Tolong minta air satu gelas.`,
    },
    {
      unit: "makan",
      title: "Meminta: 주세요 dan -아/어 주세요",
      body: "Untuk meminta barang, cukup kata benda + 주세요: 물 주세요 (tolong minta air). Untuk meminta orang melakukan sesuatu, ubah kata kerjanya ke bentuk -아/어 dulu, baru tambahkan 주세요: 기다려 주세요 (tolong tunggu). 주세요 tidak bisa langsung ditempel ke batang kata kerja, jadi 기다리 주세요 itu keliru.",
      examples: `
김치찌개 하나 주세요. | gimchi jjigae hana juseyo. | Tolong satu kimchi jjigae.
물 좀 주세요. | mul jom juseyo. | Tolong minta air.
계산해 주세요. | gyesanhae juseyo. | Tolong hitung tagihannya.`,
    },
    {
      unit: "arah",
      title: "Partikel 에 dan 에서",
      body: "에 menandai tempat tujuan (가다, 오다), tempat keberadaan (있다, 없다), dan waktu (세 시에, 월요일에). 에서 menandai tempat berlangsungnya kegiatan (공부하다, 먹다) atau titik asal (dari). Karena bahasa Indonesia pakai 'di' untuk keduanya, banyak yang menulis 학교에 공부해요, padahal yang benar 학교에서 공부해요.",
      examples: `
은행이 어디에 있어요? | eunhaengi eodie isseoyo? | Bank ada di mana?
저는 주말에 공원에 가요. | jeoneun jumare gongwone gayo. | Akhir pekan saya pergi ke taman.
카페에서 친구를 만나요. | kapeeseo chingureul mannayo. | Saya bertemu teman di kafe.`,
    },
    {
      unit: "belanja",
      title: "Kata tunjuk: 이, 그, 저",
      body: "이 berarti ini (dekat pembicara), 그 berarti itu (dekat lawan bicara atau sudah disebut), dan 저 berarti itu di sana (jauh dari keduanya). Kata tunjuk ditaruh di depan kata benda, kebalikan dari bahasa Indonesia: 이 옷 (baju ini). Kalau tanpa kata benda, pakai 이거, 그거, 저거. Jangan tulis 이거 옷 atau 옷 이.",
      examples: `
이거 얼마예요? | igeo eolmayeyo? | Ini berapa harganya?
저 가방 좀 보여 주세요. | jeo gabang jom boyeo juseyo. | Tolong perlihatkan tas yang di sana itu.
그 신발은 너무 비싸요. | geu sinbareun neomu bissayo. | Sepatu itu terlalu mahal.`,
    },
    {
      unit: "kegiatan",
      title: "Bentuk sekarang: -아요, -어요, -해요",
      body: "Buang -다 dari bentuk kamus, lalu tambahkan -아요 kalau vokal terakhirnya ㅏ atau ㅗ, dan -어요 untuk vokal lain. Semua kata kerja 하다 menjadi 해요. Vokalnya sering melebur: 가다 → 가요, 오다 → 와요, 마시다 → 마셔요. Bentuk ini juga dipakai untuk kebiasaan. Hindari bentuk keliru seperti 하요 atau 가아요.",
      examples: `
저는 매일 아침 운동해요. | jeoneun maeil achim undonghaeyo. | Saya berolahraga setiap pagi.
형은 은행에서 일해요. | hyeongeun eunhaengeseo ilhaeyo. | Kakak laki-laki saya bekerja di bank.
보통 일곱 시에 집에 와요. | botong ilgop sie jibe wayo. | Biasanya saya pulang pukul tujuh.`,
    },
    {
      unit: "kesehatan",
      title: "Kalimat negatif: 안, -지 않아요, dan 못",
      body: "Untuk 'tidak', taruh 안 tepat sebelum kata kerja (안 가요) atau tambahkan -지 않아요 ke batang kata (가지 않아요). Kalau tidak bisa karena keadaan, pakai 못 (못 자요). Pada kata kerja kata benda + 하다, 안 dan 못 diletakkan sebelum 하다: 운동 안 해요, bukan 안 운동해요.",
      examples: `
오늘은 머리가 안 아파요. | oneureun meoriga an apayo. | Hari ini kepala saya tidak sakit.
감기 때문에 운동을 못 해요. | gamgi ttaemune undongeul mot haeyo. | Karena flu, saya tidak bisa berolahraga.
요즘 술을 마시지 않아요. | yojeum sureul masiji anayo. | Belakangan ini saya tidak minum alkohol.`,
    },
    {
      unit: "hobi",
      title: "Ingin dan suka: -고 싶어요, 좋아해요",
      body: "Untuk 'ingin melakukan sesuatu', tempelkan -고 싶어요 ke batang kata kerja: 가다 → 가고 싶어요. 'Suka' bisa pakai 좋아해요 (kata kerja, yang disukai diberi 을/를) atau 좋아요 (kata sifat, yang disukai diberi 이/가). Keduanya sering tercampur jadi 축구가 좋아해요 atau 축구를 좋아요, jadi pasangkan partikelnya dengan benar.",
      examples: `
저는 축구를 좋아해요. | jeoneun chukgureul joahaeyo. | Saya suka sepak bola.
이 노래가 좋아요. | i noraega joayo. | Saya suka lagu ini.
주말에 등산하고 싶어요. | jumare deungsanhago sipeoyo. | Akhir pekan saya ingin mendaki gunung.`,
    },
  ],
  drills: {
    // ---------- A1 (catatan dasar) ----------
    "Kata kerja di akhir kalimat": `
매일 아침 ___. | 동생이 우유를 마셔요 {dongsaengi uyureul masyeoyo} | 동생이 마셔요 우유를 {dongsaengi masyeoyo uyureul} / 마셔요 동생이 우유를 {masyeoyo dongsaengi uyureul} | Setiap pagi adik saya minum susu. | Urutannya subjek, objek, lalu kata kerja; kata kerja selalu di paling akhir. | maeil achim dongsaengi uyureul masyeoyo.
우리는 ___. | 식당에서 점심을 먹어요 {sikdangeseo jeomsimeul meogeoyo} | 먹어요 점심을 식당에서 {meogeoyo jeomsimeul sikdangeseo} / 점심을 먹어요 식당에서 {jeomsimeul meogeoyo sikdangeseo} | Kami makan siang di restoran. | Keterangan tempat dan objek datang sebelum kata kerja, bukan sesudahnya seperti bahasa Indonesia. | urineun sikdangeseo jeomsimeul meogeoyo.
언니가 ___. | 친구에게 편지를 써요 {chinguege pyeonjireul sseoyo} | 써요 편지를 친구에게 {sseoyo pyeonjireul chinguege} / 편지를 써요 친구에게 {pyeonjireul sseoyo chinguege} | Kakak perempuan saya menulis surat untuk temannya. | Semua objek dan keterangan diletakkan di depan kata kerja. | eonniga chinguege pyeonjireul sseoyo.
아버지는 ___? | 뭐 읽어요 {mwo ilgeoyo} | 읽어요 뭐 {ilgeoyo mwo} / 읽어요 무엇을 {ilgeoyo mueoseul} | Ayah membaca apa? | Kata tanya menempati posisi objek, tetap sebelum kata kerja. | abeojineun mwo ilgeoyo?
? | 저는 주말에 영화를 봐요. {jeoneun jumare yeonghwareul bwayo.} | 저는 주말에 봐요 영화를. {jeoneun jumare bwayo yeonghwareul.} / 저는 봐요 영화를 주말에. {jeoneun bwayo yeonghwareul jumare.} | Saya menonton film pada akhir pekan. | Kata kerja 봐요 menutup kalimat; objek 영화를 ada di depannya. | jeoneun jumare yeonghwareul bwayo.
? | 형이 버스를 타요. {hyeongi beoseureul tayo.} | 형이 타요 버스를. {hyeongi tayo beoseureul.} / 타요 형이 버스를. {tayo hyeongi beoseureul.} | Kakak laki-laki saya naik bus. | Urutan bahasa Korea adalah subjek, objek, kata kerja, bukan subjek, kata kerja, objek. | hyeongi beoseureul tayo.`,

    "Partikel subjek, topik, dan objek": `
저___ 대학생이에요. | 는 {neun} | 은 {eun} / 를 {reul} | Saya mahasiswa. | 저 berakhir vokal, jadi penanda topiknya 는; 을/를 hanya untuk objek. | jeoneun daehaksaengieyo.
동생이 빵___ 먹어요. | 을 {eul} | 를 {reul} / 이 {i} | Adik saya makan roti. | 빵 berakhir konsonan ㅇ, jadi penanda objeknya 을. | dongsaengi ppangeul meogeoyo.
누가 왔어요? 민수___ 왔어요. | 가 {ga} | 는 {neun} / 를 {reul} | Siapa yang datang? Minsu yang datang. | Jawaban untuk 누가 (siapa) memakai penanda subjek 이/가, bukan penanda topik. | nuga wasseoyo? Minsuga wasseoyo.
오빠는 매일 물___ 많이 마셔요. | 을 {eul} | 를 {reul} / 이 {i} | Kakak laki-laki saya minum banyak air setiap hari. | 물 berakhir konsonan ㄹ, jadi objeknya ditandai 을. | oppaneun maeil mureul mani masyeoyo.
? | 이 사람은 제 친구예요. {i sarameun je chinguyeyo.} | 이 사람는 제 친구예요. {i saramneun je chinguyeyo.} / 이 사람을 제 친구예요. {i sarameul je chinguyeyo.} | Orang ini teman saya. | 사람 berakhir konsonan, jadi topiknya 은; 을 menandai objek, bukan topik. | i sarameun je chinguyeyo.
? | 날씨가 좋아요. {nalssiga joayo.} | 날씨이 좋아요. {nalssii joayo.} / 날씨를 좋아요. {nalssireul joayo.} | Cuacanya bagus. | 날씨 berakhir vokal, jadi subjeknya 가; kata sifat 좋다 tidak punya objek. | nalssiga joayo.`,

    "Akhiran -요 untuk sopan sehari-hari": `
처음 뵙겠습니다. 만나서 ___. | 반가워요 {bangawoyo} | 반가워 {bangawo} / 반갑다요 {bangapdayo} | Senang bertemu dengan Anda. (sopan, kepada orang yang baru dikenal) | Kepada orang yang baru dikenal pakai -요; 반가워 hanya untuk teman akrab. | cheoeum boepgetseumnida. mannaseo bangawoyo.
나 지금 ___. | 바빠 {bappa} | 바빠요 {bappayo} / 바쁩니다 {bappeumnida} | Aku sedang sibuk. (akrab, kepada teman) | Kata 나 dipakai dalam gaya akrab, jadi kalimatnya juga tanpa -요. | na jigeum bappa.
오늘 서울에 비가 ___. | 옵니다 {omnida} | 와 {wa} / 오요 {oyo} | Hari ini di Seoul turun hujan. (formal, siaran berita) | Berita memakai bentuk formal -ㅂ니다; 오요 bukan bentuk yang benar. | oneul Seoure biga omnida.
선생님, 정말 감사___. | 합니다 {hamnida} | 해 {hae} / 하요 {hayo} | Bapak guru, terima kasih banyak. (formal) | Kepada guru pakai bentuk sopan; 감사하다 menjadi 감사합니다, bukan 하요. | seonsaengnim, jeongmal gamsahamnida.
? | 이거 맛있어요. {igeo masisseoyo.} | 이거 맛있어. {igeo masisseo.} / 이거 맛있다요. {igeo masitdayo.} | Ini enak. (sopan, kepada pemilik restoran) | -요 ditempel pada bentuk -아/어 (맛있어), bukan pada bentuk kamus -다. | igeo masisseoyo.
? | 저는 회사원이에요. {jeoneun hoesawonieyo.} | 저는 회사원이야. {jeoneun hoesawoniya.} / 저는 회사원이다요. {jeoneun hoesawonidayo.} | Saya pegawai kantor. (sopan, saat berkenalan) | 저 adalah kata rendah hati, jadi harus berpasangan dengan bentuk sopan -요. | jeoneun hoesawonieyo.`,

    "Dua sistem angka": `
사과 ___ 개 주세요. | 세 {se} | 삼 {sam} / 셋 {set} | Tolong minta tiga buah apel. | Menghitung benda memakai angka asli; 셋 menjadi 세 di depan penggolong. | sagwa se gae juseyo.
이 가방은 ___ 원이에요. | 오만 {oman} | 다섯만 {daseotman} / 다섯 {daseot} | Tas ini harganya lima puluh ribu won. | Uang memakai angka Sino-Korea: 오만 원 berarti 50.000 won. | i gabangeun oman wonieyo.
저는 ___ 살이에요. | 스무 {seumu} | 이십 {isip} / 스물 {seumul} | Saya berumur dua puluh tahun. | Umur memakai angka asli, dan 스물 menjadi 스무 di depan 살. | jeoneun seumu sarieyo.
지금 두 시 ___ 분이에요. | 삼십 {samsip} | 서른 {seoreun} / 삼 {sam} | Sekarang pukul dua lewat tiga puluh menit. | Jam memakai angka asli, tetapi menit memakai angka Sino-Korea. | jigeum du si samsip bunieyo.
? | 제 생일은 사월 팔 일이에요. {je saengireun sawol pal irieyo.} | 제 생일은 넷월 여덟 일이에요. {je saengireun netwol yeodeol irieyo.} / 제 생일은 사월 여덟 일이에요. {je saengireun sawol yeodeol irieyo.} | Ulang tahun saya tanggal 8 April. | Bulan dan tanggal memakai angka Sino-Korea: 사월, 팔 일. | je saengireun sawol pal irieyo.
? | 수업은 아홉 시에 시작해요. {sueobeun ahop sie sijakaeyo.} | 수업은 구 시에 시작해요. {sueobeun gu sie sijakaeyo.} / 수업은 아홉 시간에 시작해요. {sueobeun ahop sigane sijakaeyo.} | Pelajaran dimulai pukul sembilan. | Jam memakai angka asli + 시; 시간 berarti durasi jam, bukan pukul. | sueobeun ahop sie sijakaeyo.`,

    // ---------- A1–A2 (topik baru) ----------
    "Adalah dan bukan: 이에요/예요, 아니에요": `
제 동생은 학생___. | 이에요 {ieyo} | 예요 {yeyo} / 이다요 {idayo} | Adik saya pelajar. | 학생 berakhir konsonan, jadi memakai 이에요. | je dongsaengeun haksaengieyo.
우리 아버지는 가수___. | 예요 {yeyo} | 이예요 {iyeyo} / 이다요 {idayo} | Ayah saya penyanyi. | 가수 berakhir vokal, jadi cukup 예요; 이예요 adalah salah tulis yang umum. | uri abeojineun gasuyeyo.
저는 한국 사람이 ___. | 아니에요 {anieyo} | 아니예요 {aniyeyo} / 없어요 {eopseoyo} | Saya bukan orang Korea. | Bukan memakai 아니에요; ejaan bakunya bukan 아니예요, dan 없어요 berarti tidak ada. | jeoneun hanguk sarami anieyo.
이건 커피___ 아니에요. 차예요. | 가 {ga} | 를 {reul} / 이 {i} | Ini bukan kopi. Ini teh. | Kata benda sebelum 아니에요 diberi 이/가; 커피 berakhir vokal, jadi 가. | igeon keopiga anieyo. chayeyo.
? | 여기는 도서관이에요. {yeogineun doseogwanieyo.} | 여기는 도서관예요. {yeogineun doseogwanyeyo.} / 여기는 도서관이다요. {yeogineun doseogwanidayo.} | Ini perpustakaan. | 도서관 berakhir konsonan ㄴ, jadi memakai 이에요. | yeogineun doseogwanieyo.
? | 저는 의사가 아니에요. {jeoneun uisaga anieyo.} | 저는 의사를 아니에요. {jeoneun uisareul anieyo.} / 저는 의사이 아니에요. {jeoneun uisai anieyo.} | Saya bukan dokter. | 아니에요 memakai 이/가, bukan 을/를; 의사 berakhir vokal, jadi 가. | jeoneun uisaga anieyo.`,

    "Penggolong: 개, 명, 마리, 잔": `
우리 집에는 개가 세 ___ 있어요. | 마리 {mari} | 명 {myeong} / 개 {gae} | Di rumah kami ada tiga ekor anjing. | Hewan dihitung dengan 마리; 명 untuk orang dan 개 untuk benda. | uri jibeneun gaega se mari isseoyo.
교실에 학생이 ___ 명 있어요. | 네 {ne} | 넷 {net} / 사 {sa} | Di kelas ada empat orang pelajar. | Orang dihitung dengan angka asli, dan 넷 berubah menjadi 네 di depan penggolong. | gyosire haksaengi ne myeong isseoyo.
커피 두 ___ 주세요. | 잔 {jan} | 명 {myeong} / 권 {gwon} | Tolong minta dua cangkir kopi. | Minuman dalam gelas atau cangkir dihitung dengan 잔. | keopi du jan juseyo.
책을 ___ 권 샀어요. | 한 {han} | 하나 {hana} / 일 {il} | Saya membeli satu buku. | Di depan penggolong, 하나 berubah menjadi 한. | chaegeul han gwon sasseoyo.
? | 친구 세 명이 와요. {chingu se myeongi wayo.} | 세 친구 명이 와요. {se chingu myeongi wayo.} / 친구 셋 명이 와요. {chingu set myeongi wayo.} | Tiga orang teman datang. | Urutannya kata benda, angka, penggolong; 셋 menjadi 세 di depan 명. | chingu se myeongi wayo.
? | 사과 다섯 개를 샀어요. {sagwa daseot gaereul sasseoyo.} | 다섯 사과 개를 샀어요. {daseot sagwa gaereul sasseoyo.} / 사과 다섯 명을 샀어요. {sagwa daseot myeongeul sasseoyo.} | Saya membeli lima buah apel. | Angka dan penggolong datang setelah kata benda; benda dihitung dengan 개. | sagwa daseot gaereul sasseoyo.`,

    "Meminta: 주세요 dan -아/어 주세요": `
잠깐만 ___ 주세요. | 기다려 {gidaryeo} | 기다리 {gidari} / 기다리다 {gidarida} | Tolong tunggu sebentar. | Sebelum 주세요, kata kerja diubah ke bentuk -아/어: 기다리다 → 기다려. | jamkkanman gidaryeo juseyo.
여기서 사진 좀 ___ 주세요. | 찍어 {jjigeo} | 찍 {jjik} / 찍다 {jjikda} | Tolong fotokan kami di sini. | 주세요 tidak menempel pada batang atau bentuk kamus; 찍다 → 찍어 주세요. | yeogiseo sajin jom jjigeo juseyo.
저기요, 계산___ 주세요. | 해 {hae} | 하 {ha} / 하고 {hago} | Permisi, tolong hitung tagihannya. | Kata kerja 하다 berubah menjadi 해 sebelum 주세요. | jeogiyo, gyesanhae juseyo.
고기 좀 ___ 주세요. | 잘라 {jalla} | 자르 {jareu} / 잘라요 {jallayo} | Tolong potongkan dagingnya. | 자르다 tidak beraturan: bentuk -아/어-nya 잘라; -요 tidak dipakai di tengah. | gogi jom jalla juseyo.
? | 천천히 말해 주세요. {cheoncheonhi malhae juseyo.} | 천천히 말하 주세요. {cheoncheonhi malha juseyo.} / 천천히 말하다 주세요. {cheoncheonhi malhada juseyo.} | Tolong bicara pelan-pelan. | 말하다 → 말해, lalu ditambah 주세요. | cheoncheonhi malhae juseyo.
? | 메뉴판 좀 보여 주세요. {menyupan jom boyeo juseyo.} | 메뉴판 좀 보이 주세요. {menyupan jom boi juseyo.} / 메뉴판 좀 보여요 주세요. {menyupan jom boyeoyo juseyo.} | Tolong perlihatkan menunya. | 보이다 → 보여 + 주세요; akhiran -요 hanya di akhir kalimat. | menyupan jom boyeo juseyo.`,

    "Partikel 에 dan 에서": `
화장실은 저기___ 있어요. | 에 {e} | 에서 {eseo} / 를 {reul} | Toiletnya ada di sana. | Tempat keberadaan dengan 있다 memakai 에, bukan 에서. | hwajangsireun jeogie isseoyo.
저는 도서관___ 책을 읽어요. | 에서 {eseo} | 에 {e} / 을 {eul} | Saya membaca buku di perpustakaan. | Tempat berlangsungnya kegiatan memakai 에서. | jeoneun doseogwaneseo chaegeul ilgeoyo.
내일 부산___ 가요. | 에 {e} | 에서 {eseo} / 를 {reul} | Besok saya pergi ke Busan. | Tempat tujuan dengan 가다 memakai 에. | naeil Busane gayo.
저는 아침 여덟 시에 집___ 나와요. | 에서 {eseo} | 에 {e} / 를 {reul} | Saya keluar dari rumah pukul delapan pagi. | 에서 juga berarti dari, menandai titik asal. | jeoneun achim yeodeol sie jibeseo nawayo.
? | 저는 일곱 시에 일어나요. {jeoneun ilgop sie ireonayo.} | 저는 일곱 시에서 일어나요. {jeoneun ilgop sieseo ireonayo.} / 저는 일곱 시를 일어나요. {jeoneun ilgop sireul ireonayo.} | Saya bangun pukul tujuh. | Waktu kejadian ditandai 에. | jeoneun ilgop sie ireonayo.
? | 친구가 식당에서 일해요. {chinguga sikdangeseo ilhaeyo.} | 친구가 식당에 일해요. {chinguga sikdange ilhaeyo.} / 친구가 식당을 일해요. {chinguga sikdangeul ilhaeyo.} | Teman saya bekerja di restoran. | 일하다 adalah kegiatan, jadi tempatnya ditandai 에서. | chinguga sikdangeseo ilhaeyo.`,

    "Kata tunjuk: 이, 그, 저": `
___ 옷은 얼마예요? | 이 {i} | 저 {jeo} / 이거 {igeo} | Baju ini (yang saya pegang) berapa harganya? | Benda dekat pembicara memakai 이; di depan kata benda dipakai 이, bukan 이거. | i oseun eolmayeyo?
___ 건물이 은행이에요. | 저 {jeo} | 이 {i} / 저거 {jeogeo} | Gedung yang jauh di sana itu bank. | Benda yang jauh dari pembicara dan lawan bicara memakai 저 di depan kata benda. | jeo geonmuri eunhaengieyo.
친구가 책을 줬어요. ___ 책은 재미있어요. | 그 {geu} | 저 {jeo} / 그거 {geugeo} | Teman memberi saya buku. Buku itu menarik. | Benda yang sudah disebut sebelumnya ditunjuk dengan 그. | chinguga chaegeul jwosseoyo. geu chaegeun jaemiisseoyo.
이거 말고 ___ 주세요. | 그거 {geugeo} | 그 {geu} / 저 {jeo} | Bukan yang ini, tolong yang itu (yang Anda pegang). | Tanpa kata benda dipakai 그거; 그 harus diikuti kata benda. | igeo malgo geugeo juseyo.
? | 이 신발 얼마예요? {i sinbal eolmayeyo?} | 신발 이 얼마예요? {sinbal i eolmayeyo?} / 이거 신발 얼마예요? {igeo sinbal eolmayeyo?} | Sepatu ini berapa harganya? | Kata tunjuk 이 diletakkan di depan kata benda, tidak di belakangnya. | i sinbal eolmayeyo?
? | 저 사람은 누구예요? {jeo sarameun nuguyeyo?} | 사람 저는 누구예요? {saram jeoneun nuguyeyo?} / 저거 사람은 누구예요? {jeogeo sarameun nuguyeyo?} | Orang yang di sana itu siapa? | Di depan kata benda dipakai 저, bukan 저거, dan urutannya kata tunjuk lalu kata benda. | jeo sarameun nuguyeyo?`,

    "Bentuk sekarang: -아요, -어요, -해요": `
저는 매일 버스를 ___. (타다) | 타요 {tayo} | 타아요 {taayo} / 터요 {teoyo} | Setiap hari saya naik bus. | Vokal ㅏ mendapat -아요, dan 타 + 아요 melebur menjadi 타요. | jeoneun maeil beoseureul tayo.
동생은 학교에서 영어를 ___. (배우다) | 배워요 {baewoyo} | 배우아요 {baeuayo} / 배와요 {baewayo} | Adik saya belajar bahasa Inggris di sekolah. | Vokal ㅜ mendapat -어요, dan 우 + 어 melebur menjadi 워. | dongsaengeun hakgyoeseo yeongeoreul baewoyo.
아버지는 회사에서 ___. (일하다) | 일해요 {ilhaeyo} | 일하요 {ilhayo} / 일하아요 {ilhaayo} | Ayah saya bekerja di kantor. | Semua kata kerja berakhiran 하다 berubah menjadi 해요. | abeojineun hoesaeseo ilhaeyo.
저는 저녁에 책을 ___. (읽다) | 읽어요 {ilgeoyo} | 읽아요 {ilgayo} / 읽다요 {ikdayo} | Saya membaca buku pada malam hari. | Vokal terakhir ㅣ mendapat -어요; -요 tidak ditempel pada bentuk kamus. | jeoneun jeonyeoge chaegeul ilgeoyo.
? | 친구가 우리 집에 자주 와요. {chinguga uri jibe jaju wayo.} | 친구가 우리 집에 자주 오아요. {chinguga uri jibe jaju oayo.} / 친구가 우리 집에 자주 와어요. {chinguga uri jibe jaju waeoyo.} | Teman saya sering datang ke rumah kami. | 오다 mendapat -아요, dan 오 + 아요 wajib melebur menjadi 와요. | chinguga uri jibe jaju wayo.
? | 언니는 아침에 커피를 마셔요. {eonnineun achime keopireul masyeoyo.} | 언니는 아침에 커피를 마시아요. {eonnineun achime keopireul masiayo.} / 언니는 아침에 커피를 마시요. {eonnineun achime keopireul masiyo.} | Kakak perempuan saya minum kopi di pagi hari. | Vokal ㅣ mendapat -어요, dan 시 + 어 melebur menjadi 셔: 마셔요. | eonnineun achime keopireul masyeoyo.`,

    "Kalimat negatif: 안, -지 않아요, dan 못": `
저는 오늘 병원에 ___ 가요. | 안 {an} | 아니 {ani} / 없어 {eopseo} | Hari ini saya tidak pergi ke rumah sakit. | Untuk tidak, 안 diletakkan tepat sebelum kata kerja; 아니 bukan kata negasi kata kerja. | jeoneun oneul byeongwone an gayo.
목이 아파서 말을 ___ 해요. | 못 {mot} | 안 {an} / 아니 {ani} | Tenggorokan saya sakit, jadi saya tidak bisa bicara. | Tidak bisa karena keadaan memakai 못; 안 berarti tidak mau atau memang tidak. | mogi apaseo mareul mot haeyo.
요즘 바빠서 ___. | 운동을 못 해요 {undongeul mot haeyo} | 못 운동해요 {mot undonghaeyo} / 운동해요 못 {undonghaeyo mot} | Belakangan ini saya sibuk, jadi tidak bisa berolahraga. | Pada kata kerja kata benda + 하다, 못 diletakkan tepat sebelum 하다. | yojeum bappaseo undongeul mot haeyo.
저는 매운 음식을 먹___ 않아요. | 지 {ji} | 고 {go} / 어 {eo} | Saya tidak makan makanan pedas. | Bentuk panjangnya batang kata + -지 않아요. | jeoneun maeun eumsigeul meokji anayo.
? | 오늘은 열이 안 나요. {oneureun yeori an nayo.} | 오늘은 안 열이 나요. {oneureun an yeori nayo.} / 오늘은 열이 나요 안. {oneureun yeori nayo an.} | Hari ini saya tidak demam. | 안 harus berada tepat di depan kata kerja 나요. | oneureun yeori an nayo.
? | 동생은 약을 먹지 않아요. {dongsaengeun yageul meokji anayo.} | 동생은 약을 먹어 않아요. {dongsaengeun yageul meogeo anayo.} / 동생은 약을 먹지 아니에요. {dongsaengeun yageul meokji anieyo.} | Adik saya tidak minum obat. | Negasi kata kerja memakai -지 않아요; 아니에요 hanya untuk kata benda. | dongsaengeun yageul meokji anayo.`,

    "Ingin dan suka: -고 싶어요, 좋아해요": `
저는 피아노를 배우___ 싶어요. | 고 {go} | 지 {ji} / 어 {eo} | Saya ingin belajar piano. | Ingin dibentuk dengan batang kata kerja + -고 싶어요. | jeoneun pianoreul baeugo sipeoyo.
언니는 영화___ 좋아해요. | 를 {reul} | 가 {ga} / 에 {e} | Kakak perempuan saya suka film. | 좋아하다 adalah kata kerja, jadi yang disukai ditandai 을/를. | eonnineun yeonghwareul joahaeyo.
저는 여름___ 좋아요. | 이 {i} | 을 {eul} / 를 {reul} | Saya suka musim panas. | 좋다 adalah kata sifat, jadi yang disukai ditandai 이/가; 여름 berakhir konsonan. | jeoneun yeoreumi joayo.
주말에 친구랑 ___ 싶어요. | 놀고 {nolgo} | 놀아 {nora} / 놀다 {nolda} | Akhir pekan saya ingin main dengan teman. | -고 싶어요 menempel ke batang kata kerja: 놀다 → 놀고. | jumare chingurang nolgo sipeoyo.
? | 저는 등산을 좋아해요. {jeoneun deungsaneul joahaeyo.} | 저는 등산이 좋아해요. {jeoneun deungsani joahaeyo.} / 저는 등산을 좋아요. {jeoneun deungsaneul joayo.} | Saya suka mendaki gunung. | 좋아해요 berpasangan dengan 을/를, sedangkan 좋아요 berpasangan dengan 이/가. | jeoneun deungsaneul joahaeyo.
? | 저는 한국에 가고 싶어요. {jeoneun hanguge gago sipeoyo.} | 저는 한국에 가 싶어요. {jeoneun hanguge ga sipeoyo.} / 저는 한국에 가는 싶어요. {jeoneun hanguge ganeun sipeoyo.} | Saya ingin pergi ke Korea. | 싶어요 selalu didahului batang kata kerja + -고. | jeoneun hanguge gago sipeoyo.`,

    // ---------- A2–B1 ----------
    "Bentuk lampau -았/었어요": `
어제 공원에서 친구를 ___. (만나다) | 만났어요 {mannasseoyo} | 만나었어요 {mannaeosseoyo} / 만나요 {mannayo} | Kemarin saya bertemu teman di taman. | Vokal ㅏ mendapat -았어요, dan 나 + 았 melebur menjadi 났. | eoje gongwoneseo chingureul mannasseoyo.
지난주에 김치를 ___. (먹다) | 먹었어요 {meogeosseoyo} | 먹았어요 {meogasseoyo} / 먹어요 {meogeoyo} | Minggu lalu saya makan kimchi. | Vokal ㅓ mendapat -었어요. | jinanjue gimchireul meogeosseoyo.
지난 주말에 집을 ___. (청소하다) | 청소했어요 {cheongsohaesseoyo} | 청소하았어요 {cheongsohaasseoyo} / 청소했요 {cheongsohaetyo} | Akhir pekan lalu saya membersihkan rumah. | Kata kerja 하다 menjadi 했어요 dalam bentuk lampau. | jinan jumare jibeul cheongsohaesseoyo.
아침에 우유를 ___. (마시다) | 마셨어요 {masyeosseoyo} | 마시았어요 {masiasseoyo} / 마셔요 {masyeoyo} | Tadi pagi saya minum susu. | 마시 + 었어요 melebur menjadi 마셨어요. | achime uyureul masyeosseoyo.
? | 작년에 한국에 왔어요. {jangnyeone hanguge wasseoyo.} | 작년에 한국에 오었어요. {jangnyeone hanguge oeosseoyo.} / 작년에 한국에 와요. {jangnyeone hanguge wayo.} | Tahun lalu saya datang ke Korea. | 오다 mendapat -았어요 dan melebur menjadi 왔어요; 작년 menuntut bentuk lampau. | jangnyeone hanguge wasseoyo.
? | 어제 친구들과 사진을 찍었어요. {eoje chingudeulgwa sajineul jjigeosseoyo.} | 어제 친구들과 사진을 찍았어요. {eoje chingudeulgwa sajineul jjigasseoyo.} / 어제 친구들과 사진을 찍어었어요. {eoje chingudeulgwa sajineul jjigeoeosseoyo.} | Kemarin saya berfoto dengan teman-teman. | Vokal ㅣ bukan ㅏ/ㅗ, jadi 찍다 mendapat -었어요. | eoje chingudeulgwa sajineul jjigeosseoyo.`,

    "Pernah: -(으)ㄴ 적이 있다": `
저는 제주도에 가 본 적이 ___. | 있어요 {isseoyo} | 했어요 {haesseoyo} / 봤어요 {bwasseoyo} | Saya pernah pergi ke Pulau Jeju. | Pernah dinyatakan dengan -(으)ㄴ 적이 있어요. | jeoneun Jejudoe ga bon jeogi isseoyo.
저는 한복을 입어 본 ___ 없어요. | 적이 {jeogi} | 적을 {jeogeul} / 적에 {jeoge} | Saya belum pernah mencoba memakai hanbok. | 적 adalah subjek 있다/없다, jadi diberi 이. | jeoneun hanbogeul ibeo bon jeogi eopseoyo.
저는 막걸리를 마셔 ___ 적이 없어요. | 본 {bon} | 보는 {boneun} / 볼 {bol} | Saya belum pernah mencoba minum makgeolli. | Pengalaman memakai bentuk lampau -(으)ㄴ: 보다 → 본 적. | jeoneun makgeollireul masyeo bon jeogi eopseoyo.
서울에서 지하철을 ___ 적이 있어요. | 탄 {tan} | 타는 {taneun} / 탈 {tal} | Saya pernah naik kereta bawah tanah di Seoul. | Batang berakhir vokal mendapat -ㄴ: 타다 → 탄 적이 있어요. | Seoureseo jihacheoreul tan jeogi isseoyo.
? | 저는 그 책을 읽은 적이 있어요. {jeoneun geu chaegeul ilgeun jeogi isseoyo.} | 저는 그 책을 읽는 적이 있어요. {jeoneun geu chaegeul ingneun jeogi isseoyo.} / 저는 그 책을 읽을 적이 있어요. {jeoneun geu chaegeul ilgeul jeogi isseoyo.} | Saya pernah membaca buku itu. | Batang berakhir konsonan memakai -은: 읽다 → 읽은 적. | jeoneun geu chaegeul ilgeun jeogi isseoyo.
? | 한국 음식을 만들어 본 적이 없어요. {hanguk eumsigeul mandeureo bon jeogi eopseoyo.} | 한국 음식을 만들어 본 적이 안 있어요. {hanguk eumsigeul mandeureo bon jeogi an isseoyo.} / 한국 음식을 만들어 본 적을 없어요. {hanguk eumsigeul mandeureo bon jeogeul eopseoyo.} | Saya belum pernah mencoba membuat masakan Korea. | Belum pernah memakai 적이 없어요; 있다 tidak dinegasikan dengan 안. | hanguk eumsigeul mandeureo bon jeogi eopseoyo.`,

    "Masa depan -(으)ㄹ 거예요": `
다음 주에 제주도에 ___ 거예요. | 갈 {gal} | 가 {ga} / 가는 {ganeun} | Minggu depan saya akan pergi ke Pulau Jeju. | Batang berakhir vokal + ㄹ 거예요: 가다 → 갈 거예요. | daeum jue Jejudoe gal geoyeyo.
오늘 저녁에 불고기를 ___ 거예요. | 먹을 {meogeul} | 먹 {meok} / 먹어 {meogeo} | Malam ini saya akan makan bulgogi. | Batang berakhir konsonan + 을 거예요: 먹다 → 먹을 거예요. | oneul jeonyeoge bulgogireul meogeul geoyeyo.
내일은 비가 ___. | 올 거예요 {ol geoyeyo} | 오을 거예요 {oeul geoyeyo} / 와 거예요 {wa geoyeyo} | Besok sepertinya akan hujan. | -(으)ㄹ 거예요 juga dipakai untuk dugaan; 오다 berakhir vokal jadi 올. | naeireun biga ol geoyeyo.
걱정 마세요. 제가 내일 전화___. | 할게요 {halgeyo} | 하게요 {hageyo} / 하을게요 {haeulgeyo} | Jangan khawatir. Besok saya akan menelepon (saya janji). | Janji kepada lawan bicara memakai -(으)ㄹ게요; 하다 menjadi 할게요. | geokjeong maseyo. jega naeil jeonhwahalgeyo.
? | 방학에 수영을 배울 거예요. {banghage suyeongeul baeul geoyeyo.} | 방학에 수영을 배우을 거예요. {banghage suyeongeul baeueul geoyeyo.} / 방학에 수영을 배울 거이에요. {banghage suyeongeul baeul geoieyo.} | Saat liburan saya akan belajar berenang. | 배우다 berakhir vokal, jadi + ㄹ; 거 berakhir vokal sehingga diikuti 예요. | banghage suyeongeul baeul geoyeyo.
? | 내년에 대학교를 졸업할 거예요. {naenyeone daehakgyoreul joreopal geoyeyo.} | 내년에 대학교를 졸업하을 거예요. {naenyeone daehakgyoreul joreophaeul geoyeyo.} / 내년에 대학교를 졸업하 거예요. {naenyeone daehakgyoreul joreopha geoyeyo.} | Tahun depan saya akan lulus kuliah. | Kata kerja 하다 menjadi 할 거예요. | naenyeone daehakgyoreul joreopal geoyeyo.`,

    "Perbandingan: 보다 dan 제일": `
오늘은 어제___ 더 추워요. | 보다 {boda} | 부터 {buteo} / 처럼 {cheoreom} | Hari ini lebih dingin daripada kemarin. | Pembanding (daripada) ditandai 보다 yang menempel pada kata benda. | oneureun eojeboda deo chuwoyo.
지하철이 택시보다 ___ 빨라요. | 더 {deo} | 제일 {jeil} / 가장 {gajang} | Kereta bawah tanah lebih cepat daripada taksi. | Bersama 보다 dipakai 더 (lebih); 제일 dan 가장 berarti paling. | jihacheori taeksiboda deo ppallayo.
우리 반에서 민호가 키가 ___ 커요. | 제일 {jeil} | 더 {deo} / 보다 {boda} | Di kelas kami Minho yang paling tinggi. | Paling dinyatakan dengan 제일 atau 가장 di depan kata sifat. | uri baneseo Minhoga kiga jeil keoyo.
저는 사과___ 바나나를 더 좋아해요. | 보다 {boda} | 를 {reul} / 가 {ga} | Saya lebih suka pisang daripada apel. | 보다 menempel pada hal yang dibandingkan dan bisa diletakkan sebelum objek. | jeoneun sagwaboda bananareul deo joahaeyo.
? | 서울이 부산보다 커요. {Seouri Busanboda keoyo.} | 서울보다 부산이 커요. {Seoulboda Busani keoyo.} / 서울이 부산을 보다 커요. {Seouri Busaneul boda keoyo.} | Seoul lebih besar daripada Busan. | 보다 menempel pada pembanding (부산), bukan pada hal yang lebih besar. | Seouri Busanboda keoyo.
? | 이 식당에서 비빔밥이 제일 맛있어요. {i sikdangeseo bibimbabi jeil masisseoyo.} | 이 식당에서 비빔밥이 맛있어요 제일. {i sikdangeseo bibimbabi masisseoyo jeil.} / 이 식당에서 비빔밥이 제일보다 맛있어요. {i sikdangeseo bibimbabi jeilboda masisseoyo.} | Di restoran ini bibimbap yang paling enak. | 제일 diletakkan langsung di depan kata sifat dan tidak digabung dengan 보다. | i sikdangeseo bibimbabi jeil masisseoyo.`,

    // ---------- B2 ----------
    "Kalimat tidak langsung: -다고 하다, -냐고 하다": `
민수가 오늘 피곤하___ 했어요. | 다고 {dago} | 냐고 {nyago} / 자고 {jago} | Minsu bilang hari ini dia lelah. | Pernyataan dengan kata sifat dilaporkan dengan -다고 하다. | Minsuga oneul pigonhadago haesseoyo.
친구가 주말에 같이 영화를 보___ 했어요. | 자고 {jago} | 다고 {dago} / 라고 {rago} | Teman saya mengajak menonton film bersama akhir pekan ini. | Ajakan dilaporkan dengan -자고 하다. | chinguga jumare gachi yeonghwareul bojago haesseoyo.
선생님이 숙제를 내일까지 내___ 하셨어요. | 라고 {rago} | 자고 {jago} / 냐고 {nyago} | Guru menyuruh kami mengumpulkan PR paling lambat besok. | Perintah dilaporkan dengan -(으)라고 하다; batang berakhir vokal memakai -라고. | seonsaengnimi sukjereul naeilkkaji naerago hasyeosseoyo.
동생이 저에게 몇 시에 오___ 물었어요. | 냐고 {nyago} | 다고 {dago} / 라고 {rago} | Adik bertanya kepada saya jam berapa saya datang. | Pertanyaan dilaporkan dengan -냐고 묻다 atau -냐고 하다. | dongsaengi jeoege myeot sie onyago mureosseoyo.
? | 뉴스에서 내일 눈이 온대요. {nyuseueseo naeil nuni ondaeyo.} | 뉴스에서 내일 눈이 오대요. {nyuseueseo naeil nuni odaeyo.} / 뉴스에서 내일 눈이 온래요. {nyuseueseo naeil nuni ollaeyo.} | Kata berita, besok akan turun salju. | Pernyataan dengan kata kerja memakai -ㄴ다고 하다, disingkat -ㄴ대요. | nyuseueseo naeil nuni ondaeyo.
? | 엄마가 밥 먹으래요. {eommaga bap meogeuraeyo.} | 엄마가 밥 먹재요. {eommaga bap meokjaeyo.} / 엄마가 밥 먹는대요. {eommaga bap meongneundaeyo.} | Ibu menyuruh (kita) makan. | Perintah disingkat -(으)래요; -재요 untuk ajakan dan -는대요 untuk pernyataan. | eommaga bap meogeuraeyo.`,

    "Pasif: -이/히/리/기- dan -아/어지다": `
문이 갑자기 ___. | 닫혔어요 {dachyeosseoyo} | 닫았어요 {dadasseoyo} / 닫게 됐어요 {datge dwaesseoyo} | Pintunya tiba-tiba tertutup. | 닫다 punya bentuk pasif dengan sisipan -히-: 닫히다. | muni gapjagi dachyeosseoyo.
여기서 바다가 잘 ___. | 보여요 {boyeoyo} | 봐요 {bwayo} / 보아요 {boayo} | Dari sini laut terlihat jelas. | Pasif dari 보다 adalah 보이다 (terlihat); 봐요 berarti melihat. | yeogiseo badaga jal boyeoyo.
이 책은 요즘 많이 ___. | 팔려요 {pallyeoyo} | 팔아요 {parayo} / 팔아져요 {parajyeoyo} | Buku ini laris terjual belakangan ini. | 팔다 menjadi pasif dengan sisipan -리-: 팔리다 (terjual). | i chaegeun yojeum mani pallyeoyo.
이 컴퓨터는 한국에서 ___. | 만들어졌어요 {mandeureojyeosseoyo} | 만들렸어요 {mandeullyeosseoyo} / 만들혔어요 {mandeulhyeosseoyo} | Komputer ini dibuat di Korea. | 만들다 tidak punya sisipan pasif, jadi memakai -아/어지다. | i keompyuteoneun hangugeseo mandeureojyeosseoyo.
? | 전화가 갑자기 끊겼어요. {jeonhwaga gapjagi kkeunkyeosseoyo.} | 전화가 갑자기 끊었어요. {jeonhwaga gapjagi kkeuneosseoyo.} / 전화가 갑자기 끊혔어요. {jeonhwaga gapjagi kkeunhyeosseoyo.} | Teleponnya tiba-tiba terputus. | 끊다 menjadi pasif dengan sisipan -기-: 끊기다. | jeonhwaga gapjagi kkeunkyeosseoyo.
? | 쥐가 고양이에게 잡혔어요. {jwiga goyangiege japyeosseoyo.} | 쥐가 고양이에게 잡았어요. {jwiga goyangiege jabasseoyo.} / 쥐가 고양이에게 잡혀졌어요. {jwiga goyangiege japyeojyeosseoyo.} | Tikus itu ditangkap kucing. | Pasif 잡다 adalah 잡히다; 잡혀지다 adalah pasif ganda yang tidak baku. | jwiga goyangiege japyeosseoyo.`,

    "Pengandaian masa lalu: -았/었더라면": `
우산을 가져왔___ 비를 안 맞았을 거예요. | 더라면 {deoramyeon} | 더니 {deoni} / 지만 {jiman} | Kalau tadi saya membawa payung, saya tidak akan kehujanan. | Pengandaian masa lalu yang tidak terjadi memakai -았/었더라면. | usaneul gajyeowatdeoramyeon bireul an majasseul geoyeyo.
조금만 더 일찍 왔더라면 그 사람을 ___ 거예요. | 만났을 {mannasseul} | 만날 {mannal} / 만나는 {mannaneun} | Kalau saya datang sedikit lebih awal, saya pasti sudah bertemu orang itu. | Akibat dari pengandaian masa lalu memakai -았/었을 거예요. | jogeumman deo iljjik watdeoramyeon geu sarameul mannasseul geoyeyo.
그때 한국어를 배웠___ 좋았을 텐데요. | 더라면 {deoramyeon} | 으면서 {eumyeonseo} / 지만 {jiman} | Andai dulu saya belajar bahasa Korea. | -았/었더라면 좋았을 텐데요 menyatakan penyesalan tentang masa lalu. | geuttae hangugeoreul baewotdeoramyeon joasseul tendeyo.
지도를 ___ 길을 잃지 않았을 거예요. | 봤더라면 {bwatdeoramyeon} | 보더라면 {bodeoramyeon} / 봤더니 {bwatdeoni} | Kalau tadi saya melihat peta, saya tidak akan tersesat. | -더라면 menempel pada bentuk lampau -았/었-: 봤더라면. | jidoreul bwatdeoramyeon gireul ilchi anasseul geoyeyo.
? | 미리 예약했더라면 자리가 있었을 거예요. {miri yeyakaetdeoramyeon jariga isseosseul geoyeyo.} | 미리 예약했더라면 자리가 있을 거예요. {miri yeyakaetdeoramyeon jariga isseul geoyeyo.} / 미리 예약하더라면 자리가 있었을 거예요. {miri yeyakadeoramyeon jariga isseosseul geoyeyo.} | Kalau kami memesan lebih dulu, pasti masih ada tempat. | Kedua bagian memakai bentuk lampau: -았/었더라면 … -았/었을 거예요. | miri yeyakaetdeoramyeon jariga isseosseul geoyeyo.
? | 알람을 맞췄더라면 늦잠을 안 잤을 거예요. {allameul matchwotdeoramyeon neutjameul an jasseul geoyeyo.} | 알람을 맞췄더니 늦잠을 안 잤을 거예요. {allameul matchwotdeoni neutjameul an jasseul geoyeyo.} / 알람을 맞추더라면 늦잠을 안 잤을 거예요. {allameul matchudeoramyeon neutjameul an jasseul geoyeyo.} | Kalau saya memasang alarm, saya tidak akan kesiangan. | Pengandaian memakai -았/었더라면; -더니 menceritakan hal yang benar terjadi. | allameul matchwotdeoramyeon neutjameul an jasseul geoyeyo.`,

    "Perbandingan: -(으)ㄴ/는 반면(에)": `
이 휴대폰은 가격이 싼 ___ 배터리가 빨리 닳아요. | 반면에 {banmyeone} | 반면이 {banmyeoni} / 반대로 {bandaero} | Ponsel ini murah, tetapi baterainya cepat habis. | Pola bakunya -(으)ㄴ/는 반면(에), dengan partikel 에 atau tanpa partikel. | i hyudaeponeun gagyeogi ssan banmyeone baeteoriga ppalli darayo.
언니는 말이 많___ 반면 오빠는 말이 적어요. | 은 {eun} | 는 {neun} / 을 {eul} | Kakak perempuan saya banyak bicara, sementara kakak laki-laki saya pendiam. | 많다 adalah kata sifat berakhir konsonan, jadi memakai -은 반면. | eonnineun mari maneun banmyeon oppaneun mari jeogeoyo.
그 학생은 수학은 잘하___ 반면에 영어는 못해요. | 는 {neun} | 은 {eun} / 을 {eul} | Murid itu pandai matematika, sementara bahasa Inggrisnya lemah. | 잘하다 adalah kata kerja, jadi memakai -는 반면에. | geu haksaengeun suhageun jalhaneun banmyeone yeongeoneun motaeyo.
도시 생활은 편리___ 반면에 스트레스가 많아요. | 한 {han} | 하는 {haneun} / 할 {hal} | Kehidupan kota memang praktis, tetapi stresnya banyak. | 편리하다 adalah kata sifat, jadi memakai -ㄴ: 편리한 반면에. | dosi saenghwareun pyeollihan banmyeone seuteureseuga manayo.
? | 시골은 조용한 반면에 가게가 별로 없어요. {sigoreun joyonghan banmyeone gagega byeollo eopseoyo.} | 시골은 조용하는 반면에 가게가 별로 없어요. {sigoreun joyonghaneun banmyeone gagega byeollo eopseoyo.} / 시골은 조용한 반면을 가게가 별로 없어요. {sigoreun joyonghan banmyeoneul gagega byeollo eopseoyo.} | Desa itu tenang, tetapi tokonya tidak banyak. | Kata sifat memakai -(으)ㄴ 반면에; 반면 tidak diberi 을. | sigoreun joyonghan banmyeone gagega byeollo eopseoyo.
? | 형은 운동을 좋아하는 반면 저는 독서를 좋아해요. {hyeongeun undongeul joahaneun banmyeon jeoneun dokseoreul joahaeyo.} | 형은 운동을 좋아하은 반면 저는 독서를 좋아해요. {hyeongeun undongeul joahaeun banmyeon jeoneun dokseoreul joahaeyo.} / 형은 운동을 좋아하는 반면을 저는 독서를 좋아해요. {hyeongeun undongeul joahaneun banmyeoneul jeoneun dokseoreul joahaeyo.} | Kakak laki-laki saya suka olahraga, sementara saya suka membaca. | Kata kerja memakai -는 반면, tanpa partikel 을. | hyeongeun undongeul joahaneun banmyeon jeoneun dokseoreul joahaeyo.`,

    // ---------- C1 ----------
    "Gaya tulis -(ㄴ/는)다": `
최근 혼자 사는 사람이 꾸준히 ___. | 늘고 있다 {neulgo itda} | 늘고 있어요 {neulgo isseoyo} / 늘고 있는다 {neulgo inneunda} | Belakangan ini jumlah orang yang tinggal sendiri terus bertambah. (gaya tulis) | Gaya tulis tidak memakai -요, dan -고 있다 tetap 있다, bukan 있는다. | choegeun honja saneun sarami kkujunhi neulgo itda.
많은 학생들이 방학에 아르바이트를 ___. | 한다 {handa} | 하다 {hada} / 해요 {haeyo} | Banyak pelajar bekerja paruh waktu saat liburan. (gaya tulis) | Kata kerja bentuk sekarang dalam gaya tulis memakai -ㄴ/는다: 하다 → 한다. | maneun haksaengdeuri banghage areubaiteureul handa.
환경 문제는 우리 모두의 ___. | 책임이다 {chaegimida} | 책임이요 {chaegimiyo} / 책임인다 {chaeginminda} | Masalah lingkungan adalah tanggung jawab kita semua. (gaya tulis) | Kata benda + 이다 tetap -이다 dalam gaya tulis, tidak menjadi -인다. | hwangyeong munjeneun uri moduui chaegimida.
이 지역은 여름에 비가 많이 ___. | 내린다 {naerinda} | 내리다 {naerida} / 내리는다 {naerineunda} | Di daerah ini banyak turun hujan pada musim panas. (gaya tulis) | Batang kata kerja berakhir vokal mendapat -ㄴ다: 내리다 → 내린다. | i jiyeogeun yeoreume biga mani naerinda.
? | 서울의 집값은 매우 비싸다. {Seourui jipgapseun maeu bissada.} | 서울의 집값은 매우 비싼다. {Seourui jipgapseun maeu bissanda.} / 서울의 집값은 매우 비싸는다. {Seourui jipgapseun maeu bissaneunda.} | Harga rumah di Seoul sangat mahal. (gaya tulis) | Kata sifat dalam gaya tulis tetap berbentuk kamus -다, tanpa -ㄴ/는-. | Seourui jipgapseun maeu bissada.
? | 그는 매일 아침 신문을 읽는다. {geuneun maeil achim sinmuneul ingneunda.} | 그는 매일 아침 신문을 읽다. {geuneun maeil achim sinmuneul ikda.} / 그는 매일 아침 신문을 읽은다. {geuneun maeil achim sinmuneul ilgeunda.} | Dia membaca koran setiap pagi. (gaya tulis) | Batang kata kerja berakhir konsonan mendapat -는다: 읽다 → 읽는다. | geuneun maeil achim sinmuneul ingneunda.`,

    "-(으)ㅁ에도 불구하고 dan -기는 하지만": `
많은 반대가 있었___에도 불구하고 계획은 그대로 진행되었다. | 음 {eum} | 기 {gi} / 는 {neun} | Meskipun ada banyak penolakan, rencana itu tetap dijalankan. | Konsesi resmi memakai bentuk kata benda -(으)ㅁ + 에도 불구하고. | maneun bandaega isseosseumedo bulguhago gyehoegeun geudaero jinhaengdoeeotda.
그는 몸이 아팠음에도 ___ 회의에 참석했다. | 불구하고 {bulguhago} | 불과하고 {bulgwahago} / 불구해서 {bulguhaeseo} | Meskipun sedang sakit, dia tetap menghadiri rapat. | Bentuk bakunya -(으)ㅁ에도 불구하고; 불과하다 berarti hanya. | geuneun momi apasseumedo bulguhago hoeuie chamseokaetda.
이 영화는 재미있___ 하지만 너무 길다. | 기는 {gineun} | 기를 {gireul} / 지는 {jineun} | Film ini memang menarik, tetapi terlalu panjang. | Mengakui satu hal lalu membantah sebagian memakai -기는 하지만. | i yeonghwaneun jaemiitgineun hajiman neomu gilda.
경제가 성장했___ 불구하고 실업률은 여전히 높다. | 음에도 {eumedo} | 지만 {jiman} / 으니까 {eunikka} | Meskipun ekonomi tumbuh, angka pengangguran masih tinggi. | 불구하고 didahului -(으)ㅁ에도; -지만 dan -으니까 tidak bisa bergabung dengannya. | gyeongjega seongjanghaesseumedo bulguhago sireomnyureun yeojeonhi nopda.
? | 그 식당은 맛있기는 하지만 서비스가 불친절하다. {geu sikdangeun masitgineun hajiman seobiseuga bulchinjeolhada.} | 그 식당은 맛있기는 하니까 서비스가 불친절하다. {geu sikdangeun masitgineun hanikka seobiseuga bulchinjeolhada.} / 그 식당은 맛있기가 하지만 서비스가 불친절하다. {geu sikdangeun masitgiga hajiman seobiseuga bulchinjeolhada.} | Restoran itu memang enak, tetapi pelayanannya tidak ramah. | Pola pengakuan adalah -기는 하지만; -니까 menyatakan sebab, bukan pertentangan. | geu sikdangeun masitgineun hajiman seobiseuga bulchinjeolhada.
? | 경고에도 불구하고 그는 계속 운전했다. {gyeonggoedo bulguhago geuneun gyesok unjeonhaetda.} | 경고인에도 불구하고 그는 계속 운전했다. {gyeonggoinedo bulguhago geuneun gyesok unjeonhaetda.} / 경고해도 불구하고 그는 계속 운전했다. {gyeonggohaedo bulguhago geuneun gyesok unjeonhaetda.} | Meskipun sudah diperingatkan, dia terus menyetir. | Kata benda langsung diikuti 에도 불구하고, tanpa -(으)ㅁ. | gyeonggoedo bulguhago geuneun gyesok unjeonhaetda.`,

    "Merujuk sumber: -에 따르면, -에 의하면": `
기상청 발표에 ___ 내일은 전국에 비가 온다고 한다. | 따르면 {ttareumyeon} | 대하면 {daehamyeon} / 의해서 {uihaeseo} | Menurut pengumuman badan meteorologi, besok akan hujan di seluruh negeri. | Sumber informasi ditandai -에 따르면 (menurut). | gisangcheong balpyoe ttareumyeon naeireun jeonguge biga ondago handa.
한 연구에 의하면 커피가 건강에 좋다___ 한다. | 고 {go} | 는 {neun} / 를 {reul} | Menurut sebuah penelitian, kopi baik untuk kesehatan. | Isi yang dikutip dari sumber ditutup dengan -다고 한다. | han yeongue uihamyeon keopiga geongange jotago handa.
보도에 의하___ 사고 원인은 아직 밝혀지지 않았다. | 면 {myeon} | 고 {go} / 서 {seo} | Menurut laporan berita, penyebab kecelakaan belum terungkap. | Bentuk bakunya -에 의하면 (menurut). | bodoe uihamyeon sago wonineun ajik balkyeojiji anatda.
통계청 자료___ 따르면 출생아 수가 크게 줄었다. | 에 {e} | 이 {i} / 에서 {eseo} | Menurut data badan statistik, jumlah kelahiran turun tajam. | 따르다 dalam arti menurut selalu memakai partikel 에. | tonggyecheong jaryoe ttareumyeon chulsaenga suga keuge jureotda.
? | 전문가들에 따르면 집값이 더 오를 것이라고 한다. {jeonmungadeure ttareumyeon jipgapsi deo oreul geosirago handa.} | 전문가들에게 따르면 집값이 더 오를 것이라고 한다. {jeonmungadeurege ttareumyeon jipgapsi deo oreul geosirago handa.} / 전문가들에 따라면 집값이 더 오를 것이라고 한다. {jeonmungadeure ttaramyeon jipgapsi deo oreul geosirago handa.} | Menurut para ahli, harga rumah akan naik lagi. | Bentuknya tetap -에 따르면, termasuk untuk sumber berupa orang. | jeonmungadeure ttareumyeon jipgapsi deo oreul geosirago handa.
? | 조사 결과 응답자 대부분이 찬성하는 것으로 나타났다. {josa gyeolgwa eungdapja daebubuni chanseonghaneun geoseuro natanatda.} | 조사 결과 응답자 대부분이 찬성하는 것을 나타났다. {josa gyeolgwa eungdapja daebubuni chanseonghaneun geoseul natanatda.} / 조사 결과 응답자 대부분이 찬성하는 것으로 나타냈다. {josa gyeolgwa eungdapja daebubuni chanseonghaneun geoseuro natanaetda.} | Survei menunjukkan bahwa sebagian besar responden setuju. | Hasil penelitian dilaporkan dengan -는 것으로 나타났다 (intransitif). | josa gyeolgwa eungdapja daebubuni chanseonghaneun geoseuro natanatda.`,

    "-기 마련이다 dan -(으)ㄹ 수밖에 없다": `
사람은 누구나 나이가 들면 ___ 마련이다. | 늙기 {neulkki} | 늙는 {neungneun} / 늙을 {neulgeul} | Siapa pun pasti menua seiring bertambahnya usia. | 마련이다 didahului batang kata kerja + -기. | sarameun nuguna naiga deulmyeon neulkki maryeonida.
막차를 놓쳐서 택시를 ___ 수밖에 없었다. | 탈 {tal} | 타는 {taneun} / 타기 {tagi} | Karena ketinggalan kereta terakhir, mau tidak mau saya naik taksi. | Mau tidak mau memakai -(으)ㄹ 수밖에 없다; 타다 → 탈. | makchareul nochyeoseo taeksireul tal subakke eopseotda.
열심히 준비하면 좋은 결과가 나오___ 마련이다. | 기 {gi} | 게 {ge} / 는 {neun} | Kalau bersiap dengan sungguh-sungguh, hasil yang baik pasti datang. | Hal yang wajar terjadi dinyatakan dengan batang kata + -기 마련이다. | yeolsimhi junbihamyeon joeun gyeolgwaga naogi maryeonida.
돈이 없어서 여행을 포기할 ___ 없었다. | 수밖에 {subakke} | 수가 {suga} / 수만 {suman} | Karena tidak punya uang, saya terpaksa membatalkan perjalanan. | -(으)ㄹ 수밖에 없다 berarti tidak ada pilihan lain; -(으)ㄹ 수가 없다 berarti tidak bisa. | doni eopseoseo yeohaengeul pogihal subakke eopseotda.
? | 좋은 일이 있으면 나쁜 일도 있기 마련이다. {joeun iri isseumyeon nappeun ildo itgi maryeonida.} | 좋은 일이 있으면 나쁜 일도 있기 마련하다. {joeun iri isseumyeon nappeun ildo itgi maryeonhada.} / 좋은 일이 있으면 나쁜 일도 있는 마련이다. {joeun iri isseumyeon nappeun ildo inneun maryeonida.} | Kalau ada hal baik, wajar ada pula hal buruk. | Polanya tetap -기 마련이다; 마련하다 berarti menyiapkan. | joeun iri isseumyeon nappeun ildo itgi maryeonida.
? | 비가 너무 많이 와서 경기를 취소할 수밖에 없었다. {biga neomu mani waseo gyeonggireul chwisohal subakke eopseotda.} | 비가 너무 많이 와서 경기를 취소할 수밖에 있었다. {biga neomu mani waseo gyeonggireul chwisohal subakke isseotda.} / 비가 너무 많이 와서 경기를 취소하기 수밖에 없었다. {biga neomu mani waseo gyeonggireul chwisohagi subakke eopseotda.} | Karena hujan terlalu deras, pertandingan terpaksa dibatalkan. | Polanya -(으)ㄹ 수밖에 없다, selalu dengan 없다. | biga neomu mani waseo gyeonggireul chwisohal subakke eopseotda.`,

    // ---------- C2 ----------
    "Bahasa surat resmi: -하오니, -하시기 바랍니다": `
회의 자료를 미리 확인하시기 ___. | 바랍니다 {baramnida} | 바래요 {baraeyo} / 원합니다 {wonhamnida} | Mohon periksa bahan rapat terlebih dahulu. (surat resmi) | Permohonan resmi yang baku adalah -(으)시기 바랍니다. | hoeui jaryoreul miri hwaginhasigi baramnida.
공사가 진행 중이오니 다른 출입구를 이용하여 주시___ 바랍니다. | 기 {gi} | 고 {go} / 게 {ge} | Karena sedang ada pekerjaan konstruksi, mohon gunakan pintu masuk lain. | Sebelum 바랍니다 dipakai bentuk kata benda -기: 주시기 바랍니다. | gongsaga jinhaeng jungioni dareun churipgureul iyonghayeo jusigi baramnida.
신청 기간이 연장되었사___ 많은 참여 바랍니다. | 오니 {oni} | 니까 {nikka} / 아서 {aseo} | Masa pendaftaran telah diperpanjang, maka kami mengharapkan partisipasi Anda. | -사오니 adalah bentuk karena yang sangat hormat, khas surat resmi. | sincheong gigani yeonjangdoeeotsaoni maneun chamyeo baramnida.
문의 사항은 아래 번호로 연락___ 주시기 바랍니다. | 하여 {hayeo} | 해서 {haeseo} / 하고 {hago} | Untuk pertanyaan, mohon hubungi nomor di bawah ini. | Dalam surat resmi, -아/어 주다 ditulis -하여 주시기; -해서 dan -하고 tidak bisa. | munui sahangeun arae beonhoro yeollakayeo jusigi baramnida.
? | 참석 여부를 금요일까지 알려 주시기 바랍니다. {chamseok yeobureul geumyoilkkaji allyeo jusigi baramnida.} | 참석 여부를 금요일까지 알려 주시게 바랍니다. {chamseok yeobureul geumyoilkkaji allyeo jusige baramnida.} / 참석 여부를 금요일까지 알려 주시기 바래요. {chamseok yeobureul geumyoilkkaji allyeo jusigi baraeyo.} | Mohon beri tahu kehadiran Anda paling lambat hari Jumat. (surat resmi) | Pola bakunya -시기 바랍니다; 바래요 tidak baku dan tidak resmi. | chamseok yeobureul geumyoilkkaji allyeo jusigi baramnida.
? | 시스템 점검이 예정되어 있사오니 이용에 참고하시기 바랍니다. {siseutem jeomgeomi yejeongdoeeo itsaoni iyonge chamgohasigi baramnida.} | 시스템 점검이 예정되어 있사오니 이용에 참고하시게 바랍니다. {siseutem jeomgeomi yejeongdoeeo itsaoni iyonge chamgohasige baramnida.} / 시스템 점검이 예정되어 있사오니 이용에 참고하시기 바라오니. {siseutem jeomgeomi yejeongdoeeo itsaoni iyonge chamgohasigi baraoni.} | Pemeliharaan sistem telah dijadwalkan, mohon perhatikan saat menggunakan layanan. | Kalimat resmi ditutup dengan -시기 바랍니다; -오니 hanya menyambung kalimat. | siseutem jeomgeomi yejeongdoeeo itsaoni iyonge chamgohasigi baramnida.`,

    "Ungkapan halus: -(으)ㄹ 듯하다, -지 않을까 싶다": `
내일은 날씨가 맑을 ___. | 듯합니다 {deutamnida} | 듯입니다 {deusimnida} / 듯이 합니다 {deusi hamnida} | Tampaknya besok cuaca akan cerah. | Dugaan halus memakai -(으)ㄹ 듯하다; 듯 langsung diikuti 하다. | naeireun nalssiga malgeul deutamnida.
이 방법이 더 효과적이지 않을까 ___. | 싶습니다 {sipseumnida} | 싶어합니다 {sipeohamnida} / 좋습니다 {jotseumnida} | Saya kira cara ini mungkin lebih efektif. | Pendapat halus memakai -지 않을까 싶다; 싶어하다 untuk keinginan orang lain. | i bangbeobi deo hyogwajeogiji aneulkka sipseumnida.
회의를 다음 주로 미루는 게 어떨___ 싶습니다. | 까 {kka} | 지 {ji} / 게 {ge} | Bagaimana kalau rapatnya diundur ke minggu depan. | Usul halus memakai -는 게 어떨까 싶다. | hoeuireul daeum juro miruneun ge eotteolkka sipseumnida.
그 의견에도 일리가 있지 않___ 싶어요. | 을까 {eulkka} | 는지 {neunji} / 아서 {aseo} | Saya rasa pendapat itu pun ada benarnya. | Polanya -지 않을까 싶다, dengan -을까 sebelum 싶다. | geu uigyeonedo illiga itji aneulkka sipeoyo.
? | 그분은 벌써 퇴근하신 듯합니다. {geubuneun beolsseo toegeunhasin deutamnida.} | 그분은 벌써 퇴근하신 듯습니다. {geubuneun beolsseo toegeunhasin deutseumnida.} / 그분은 벌써 퇴근하신 듯입니다. {geubuneun beolsseo toegeunhasin deusimnida.} | Tampaknya beliau sudah pulang kerja. | 듯 adalah kata benda terikat yang diikuti 하다: 듯합니다. | geubuneun beolsseo toegeunhasin deutamnida.
? | 지금 출발하면 늦지 않을까 싶어요. {jigeum chulbalhamyeon neutji aneulkka sipeoyo.} | 지금 출발하면 늦지 않을까 싶어해요. {jigeum chulbalhamyeon neutji aneulkka sipeohaeyo.} / 지금 출발하면 늦지 않을지 싶어요. {jigeum chulbalhamyeon neutji aneulji sipeoyo.} | Saya khawatir kalau berangkat sekarang, kita akan terlambat. | Kekhawatiran halus memakai -지 않을까 싶다, bukan -을지 atau 싶어하다. | jigeum chulbalhamyeon neutji aneulkka sipeoyo.`,

    "Kosakata Sino-Korea untuk register tinggi": `
이번 사고로 세 명이 ___했다. | 사망 {samang} | 죽 {juk} / 돌아가 {doraga} | Tiga orang meninggal dalam kecelakaan ini. (berita) | Berita memakai kata Sino-Korea 사망하다; 죽다 tidak bisa + 하다. | ibeon sagoro se myeongi samanghaetda.
경찰은 사고 원인을 ___하고 있다. | 조사 {josa} | 알아보 {arabo} / 찾아보 {chajabo} | Polisi sedang menyelidiki penyebab kecelakaan. (berita) | Gaya berita memakai kata Sino-Korea 조사하다, bukan 알아보다. | gyeongchareun sago wonineul josahago itda.
태풍 때문에 행사가 다음 달로 ___되었다. | 연기 {yeongi} | 늦추 {neutchu} / 미루 {miru} | Karena topan, acara itu ditunda ke bulan depan. | Kata Sino-Korea 연기 bisa + -되다 (pasif); 늦추다 dan 미루다 tidak bisa. | taepung ttaemune haengsaga daeum dallo yeongidoeeotda.
이 약은 반드시 식후에 ___하십시오. | 복용 {bogyong} | 먹 {meok} / 마시 {masi} | Obat ini harus diminum setelah makan. (petunjuk resmi) | Petunjuk resmi memakai 복용하다 (Sino-Korea) untuk minum obat. | i yageun bandeusi sikue bogyonghasipsio.
? | 회의 일정이 변경되었습니다. {hoeui iljeongi byeongyeongdoeeotseumnida.} | 회의 일정이 바꿔되었습니다. {hoeui iljeongi bakkwodoeeotseumnida.} / 회의 일정이 변경해졌습니다. {hoeui iljeongi byeongyeonghaejyeotseumnida.} | Jadwal rapat telah diubah. (pengumuman resmi) | Kata benda Sino-Korea 변경 + -되다 membentuk pasif resmi. | hoeui iljeongi byeongyeongdoeeotseumnida.
? | 시민들의 의견을 수렴하여 정책에 반영하였다. {simindeurui uigyeoneul suryeomhayeo jeongchaege banyeonghayeotda.} | 시민들의 의견을 모아하여 정책에 반영하였다. {simindeurui uigyeoneul moahayeo jeongchaege banyeonghayeotda.} / 시민들의 의견을 수렴되어 정책에 반영하였다. {simindeurui uigyeoneul suryeomdoeeo jeongchaege banyeonghayeotda.} | Pendapat warga dihimpun lalu dicerminkan dalam kebijakan. | 수렴하다 (menghimpun) aktif dan butuh objek; 모으다 tidak bisa + 하여. | simindeurui uigyeoneul suryeomhayeo jeongchaege banyeonghayeotda.`,

    "Sajaseong-eo (사자성어) dan peribahasa": `
출퇴근하면서 영어 공부도 하니 ___이다. | 일석이조 {ilseogijo} | 동문서답 {dongmunseodap} / 유비무환 {yubimuhwan} | Pergi-pulang kerja sambil belajar bahasa Inggris, sekali dayung dua pulau terlampaui. | 일석이조 berarti satu usaha menghasilkan dua keuntungan. | chultoegeunhamyeonseo yeongeo gongbudo hani ilseogijoida.
태풍이 오기 전에 미리 대비해야 한다. ___이라는 말도 있지 않은가. | 유비무환 {yubimuhwan} | 일석이조 {ilseogijo} / 작심삼일 {jaksimsamil} | Kita harus bersiap sebelum topan datang. Bukankah ada ungkapan sedia payung sebelum hujan? | 유비무환 berarti kalau sudah bersiap, tidak ada yang perlu dikhawatirkan. | taepungi ogi jeone miri daebihaeya handa. yubimuhwaniraneun maldo itji aneunga.
새해마다 운동을 결심하지만 늘 ___로 끝난다. | 작심삼일 {jaksimsamil} | 유비무환 {yubimuhwan} / 일석이조 {ilseogijo} | Setiap tahun baru saya bertekad berolahraga, tetapi selalu hanya bertahan tiga hari. | 작심삼일 berarti tekad yang hanya bertahan tiga hari. | saehaemada undongeul gyeolsimhajiman neul jaksimsamillo kkeunnanda.
질문은 날씨에 관한 것이었는데 그는 음식 이야기를 했다. 완전히 ___이었다. | 동문서답 {dongmunseodap} | 일석이조 {ilseogijo} / 작심삼일 {jaksimsamil} | Pertanyaannya tentang cuaca, tetapi dia bercerita tentang makanan. Benar-benar jawaban yang tidak nyambung. | 동문서답 berarti jawaban yang tidak sesuai dengan pertanyaan. | jilmuneun nalssie gwanhan geosieonneunde geuneun eumsik iyagireul haetda. wanjeonhi dongmunseodabieotda.
? | 그는 우물 안 개구리처럼 바깥세상을 모른다. {geuneun umul an gaeguricheoreom bakkatsesangeul moreunda.} | 그는 우물 밖 개구리처럼 바깥세상을 모른다. {geuneun umul bak gaeguricheoreom bakkatsesangeul moreunda.} / 그는 바다 안 개구리처럼 바깥세상을 모른다. {geuneun bada an gaeguricheoreom bakkatsesangeul moreunda.} | Dia seperti katak dalam tempurung, tidak tahu dunia luar. | Peribahasanya 우물 안 개구리 (katak di dalam sumur); kata-katanya tidak boleh diganti. | geuneun umul an gaeguricheoreom bakkatsesangeul moreunda.
? | 고생 끝에 낙이 온다고 하잖아요. 힘내세요. {gosaeng kkeute nagi ondago hajanayo. himnaeseyo.} | 고생 끝에 낙이 간다고 하잖아요. 힘내세요. {gosaeng kkeute nagi gandago hajanayo. himnaeseyo.} / 낙 끝에 고생이 온다고 하잖아요. 힘내세요. {nak kkeute gosaengi ondago hajanayo. himnaeseyo.} | Kan katanya bersakit-sakit dahulu, bersenang-senang kemudian. Semangat! | Peribahasa 고생 끝에 낙이 온다: setelah susah, datang kesenangan. | gosaeng kkeute nagi ondago hajanayo. himnaeseyo.`,
  },
};

export default data;
